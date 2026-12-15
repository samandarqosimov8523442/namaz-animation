// Yangi til uchun "Sabr" ovozini yasaydi: TTS kliplar -> bitta trek + timing.
//   node scripts/gen-sabr-lang.mjs --lang id
// Natija: public/voice-<lang>-sabr.mp3 + src/sabr<Lang>Timing.ts
import {EdgeTTS} from '@andresaya/edge-tts';
import {execFile} from 'node:child_process';
import {promises as fs} from 'node:fs';
import path from 'node:path';

const FFMPEG = 'C:/Users/UZLIDER/.config/opencode/video-studio/node_modules/ffmpeg-static/ffmpeg.exe';
const FPS = 30;
const GAP = 0.65;
const MIN_FRAMES = 105;

const LINES = {
  id: [
    'Sulit? Maka bersabarlah. Inilah sabar.',
    'Sabar. Kesabaran yang Allah cintai.',
    'Allah bersama orang-orang yang sabar. Dia tidak akan membiarkanmu sendirian.',
    'Nabi bersabda: kemenangan datang bersama kesabaran.',
    'Sabar bukan diam dalam rasa sakit. Sabar adalah menjaga hatimu kepada Allah saat itu sulit.',
    'Setiap hari yang kau lewati dengan sabar menghapus dosa dan mengangkatmu satu derajat.',
    'Sungguh, bersama kesulitan ada kemudahan. Setelah setiap kesulitan, Allah memberi kelapangan.',
    'Bersabarlah. Pahala sabar itu tanpa batas. Allah mencintai orang-orang yang sabar. Simpan dan bagikan.',
  ],
  ar: [
    'هل الأمر صعب؟ فاصبر. هذا هو الصبر.',
    'الصبر. الصبر الذي يحبه الله.',
    'الله مع الصابرين. لن يتركك وحدك.',
    'قال النبي صلى الله عليه وسلم: النصر مع الصبر.',
    'الصبر ليس صمتا في الألم. بل هو تثبيت قلبك على الله حين يشتد الأمر.',
    'كل يوم تصبر فيه تكفر عنك خطاياك وترفع به درجة.',
    'إن مع العسر يسرا. بعد كل شدة يمنح الله الفرج.',
    'اصبر. أجر الصبر بغير حساب. والله يحب الصابرين. احفظ وانشر.',
  ],
  fa: [
    'سخت است؟ پس صبر کن. این است صبر.',
    'صبر. همان صبری که خدا دوست دارد.',
    'خدا با صبرکنندگان است. تو را تنها نمی‌گذارد.',
    'پیامبر فرمود: پیروزی با صبر می‌آید.',
    'صبر سکوت در درد نیست. صبر نگه‌داشتن قلب تو بر خدا در سختی است.',
    'هر روزی که تحمل کنی گناهانت پاک می‌شود و یک درجه بالاتر می‌روی.',
    'همانا با سختی آسانی است. پس از هر سختی، خدا گشایش می‌دهد.',
    'صبر کن. پاداش صبر بی‌اندازه است. خدا صابران را دوست دارد. ذخیره و به اشتراک بگذار.',
  ],
};
const VOICE = {id: 'id-ID-ArdiNeural', ar: 'ar-SA-HamedNeural', fa: 'fa-IR-FaridNeural'};

const argv = process.argv.slice(2);
const lang = argv[argv.indexOf('--lang') + 1];
if (!LINES[lang]) throw new Error('--lang id|ar|fa kerak');
const lines = LINES[lang];
const LANG = lang.toUpperCase();

const run = (args) => new Promise((resolve, reject) => {
  execFile(FFMPEG, args, {windowsHide: true, maxBuffer: 64 * 1024 * 1024}, (err, stdout, stderr) => {
    if (err) reject(Object.assign(err, {stderr}));
    else resolve({stdout, stderr});
  });
});

const dir = `out/sabr-${lang}`;
await fs.mkdir(dir, {recursive: true});

const tts = new EdgeTTS();
const durations = [];
for (let i = 0; i < lines.length; i++) {
  const file = path.resolve(`${dir}/voice-${i}.mp3`);
  try { await fs.access(file); } catch {
    await tts.synthesize(lines[i], VOICE[lang], {rate: '+0%'});
    await tts.toFile(file);
  }
  let stderr = '';
  try { ({stderr} = await run(['-hide_banner', '-i', file])); } catch (e) { stderr = e.stderr ?? ''; }
  const m = stderr.match(/Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)/);
  if (!m) throw new Error(`Davomiylik aniqlanmadi: ${file}`);
  durations.push(Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]));
  console.log(`  ${i}: ${durations[i].toFixed(2)}s`);
}

const slots = durations.map((d) => Math.max(MIN_FRAMES, Math.ceil((d + GAP) * FPS)));
const cuts = [];
let acc = 0;
for (let i = 0; i < slots.length; i++) { cuts.push(i === 0 ? 0 : acc); acc += slots[i]; }
const total = acc;

const ts = `// Avtomatik yaratilgan: scripts/gen-sabr-lang.mjs (${new Date().toISOString()})
// sabr / ${lang}: har bir klip davomiyligi + ${GAP}s pauzadan hisoblangan kadrlar.
export const SABR_${LANG}_SLOTS = [${slots.join(', ')}];
export const SABR_${LANG}_TRANS = 20;
export const SABR_${LANG}_CUTS = [${cuts.join(', ')}];
export const SABR_${LANG}_TOTAL = ${total};
`;
await fs.writeFile(`src/sabr${lang[0].toUpperCase()}${lang.slice(1)}Timing.ts`, ts, 'utf8');

const inputs = ['-f', 'lavfi', '-t', (total / FPS).toFixed(3), '-i', 'anullsrc=r=44100:cl=stereo'];
const filters = ['[0:a]atrim=0:' + (total / FPS).toFixed(3) + ',asetpts=PTS-STARTPTS[base]'];
for (let i = 0; i < durations.length; i++) {
  inputs.push('-i', path.resolve(`${dir}/voice-${i}.mp3`));
  const ms = Math.round((cuts[i] / FPS) * 1000);
  filters.push(`[${i + 1}:a]adelay=${ms}|${ms},volume=1.0[a${i}]`);
}
const mix = durations.map((_, i) => `[a${i}]`).join('');
filters.push(`[base]${mix}amix=inputs=${durations.length + 1}:normalize=0:duration=first[out]`);
const output = path.resolve(`public/voice-${lang}-sabr.mp3`);
await run(['-y', '-hide_banner', '-loglevel', 'error', ...inputs, '-filter_complex', filters.join(';'), '-map', '[out]', '-c:a', 'libmp3lame', '-b:a', '192k', '-ar', '44100', output]);
console.log(`Tayyor: ${output}, jami ${total} kadr = ${(total / FPS).toFixed(1)}s`);
