// O'zbekcha versiya uchun ovoz va taymlaynni yig'adi:
// 1) har bir sahna matnini Edge TTS bilan o'qiydi;
// 2) audio davomiyligidan kadrlar bo'yicha kesimlar hisoblaydi;
// 3) src/uzTiming.ts va public/voice-uz.mp3 fayllarini yozadi.
import {EdgeTTS} from '@andresaya/edge-tts';
import {execFile} from 'node:child_process';
import {promises as fs} from 'node:fs';
import path from 'node:path';

const FPS = 30;
const GAP = 0.6;
const MIN_FRAMES = 100;
const VOICE = 'uz-UZ-SardorNeural';
const FFMPEG = 'C:/Users/UZLIDER/.config/opencode/video-studio/node_modules/ffmpeg-static/ffmpeg.exe';

const TEXTS = [
  'Olti namoz — ular uchun alohida ajr va’da qilingan.',
  'Masjid al-Haromda o‘qilgan bir namoz, boshqa joylardagi yuz ming namozdan afzal.',
  'Masjid an-Nabiyda o‘qilgan bir namoz, boshqa masjidlardagi ming namozdan afzal. Faqat Masjid al-Harom bundan mustasno.',
  'Masjid al-Aqsoda o‘qilgan namoz, ishonchli rivoyatlardan biriga ko‘ra, ikki yuz ellik namozdan afzal.',
  'Quba masjidida namoz o‘qish — umra ajri kabidir.',
  'Jamaat bilan o‘qilgan namoz, yolg‘iz o‘qilgan namozdan yigirma yetti daraja afzal.',
  'Fajrni jamaat bilan o‘qish — go‘yo butun tunni ibodatda o‘tkazgandek ajr.',
  'Yana qaysi namozlar alohida ajr bilan e’tirof etilgan? Izohlarda yozing.',
];

const run = (args) => new Promise((resolve, reject) => {
  execFile(FFMPEG, args, {windowsHide: true, maxBuffer: 64 * 1024 * 1024}, (err, stdout, stderr) => {
    if (err) reject(Object.assign(err, {stderr}));
    else resolve({stdout, stderr});
  });
});

const durationOf = async (file) => {
  // ffmpeg output fayli ko'rsatilmaganda 1-kod bilan chiqadi, lekin stderr'da davomiylik bor
  let stderr = '';
  try {
    ({stderr} = await run(['-hide_banner', '-i', file]));
  } catch (e) {
    stderr = e.stderr ?? '';
  }
  const m = stderr.match(/Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)/);
  if (!m) throw new Error(`Davomiylik aniqlanmadi: ${file}`);
  return Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]);
};

const outDir = path.resolve('out/uz');
await fs.mkdir(outDir, {recursive: true});

const force = process.argv.includes('--force');
const durations = [];
for (let i = 0; i < TEXTS.length; i++) {
  const file = path.join(outDir, `voice-${i}.mp3`);
  let exists = false;
  try { await fs.access(file); exists = true; } catch {}
  if (!exists || force) {
    process.stdout.write(`TTS ${i + 1}/${TEXTS.length} ... `);
    let lastErr;
    for (let attempt = 1; attempt <= 5; attempt++) {
      try {
        const tts = new EdgeTTS();
        await tts.synthesize(TEXTS[i], VOICE, {rate: '+0%'});
        await tts.toFile(file);
        lastErr = undefined;
        break;
      } catch (e) {
        lastErr = e;
        console.log(`\n  urinish ${attempt} xato (${e.code ?? e.message}), 8s kutamiz...`);
        await new Promise((r) => setTimeout(r, 8000));
      }
    }
    if (lastErr) throw lastErr;
    console.log('ok');
  }
  durations.push(await durationOf(file));
  console.log(`  ${i}: ${durations[i].toFixed(2)}s`);
}

const slots = durations.map((d) => Math.max(MIN_FRAMES, Math.ceil((d + GAP) * FPS)));
const cuts = [];
let acc = 0;
for (let i = 0; i < slots.length; i++) {
  cuts.push(i === 0 ? 0 : acc);
  acc += slots[i];
}
const total = acc;

const ts = `// Avtomatik yaratilgan: scripts/build-uz.mjs (${new Date().toISOString()})
// Har bir sahna audio davomiyligi + ${GAP}s pauzadan hisoblangan kadrlar.
export const UZ_CUTS = [${cuts.join(', ')}];
export const UZ_TOTAL = ${total};
`;
await fs.writeFile('src/uzTiming.ts', ts, 'utf8');

// Barcha kliplarni aniq offsetlarga joylab, bitta trekka yig'ish
const inputs = ['-f', 'lavfi', '-t', (total / FPS).toFixed(3), '-i', 'anullsrc=r=44100:cl=stereo'];
const filters = ['[0:a]atrim=0:' + (total / FPS).toFixed(3) + ',asetpts=PTS-STARTPTS[base]'];
for (let i = 0; i < durations.length; i++) {
  inputs.push('-i', path.join(outDir, `voice-${i}.mp3`));
  const ms = Math.round((cuts[i] / FPS) * 1000);
  filters.push(`[${i + 1}:a]adelay=${ms}|${ms},volume=1.0[a${i}]`);
}
const mix = durations.map((_, i) => `[a${i}]`).join('');
filters.push(`[base]${mix}amix=inputs=${durations.length + 1}:normalize=0:duration=first[out]`);

const output = path.resolve('public/voice-uz.mp3');
await run([
  '-y', '-hide_banner', '-loglevel', 'error',
  ...inputs,
  '-filter_complex', filters.join(';'),
  '-map', '[out]', '-c:a', 'libmp3lame', '-b:a', '192k', '-ar', '44100', output,
]);

console.log(`\nTayyor: ${output}`);
console.log(`Kesimlar (kadr): [${cuts.join(', ')}], jami ${total} kadr = ${(total / FPS).toFixed(1)}s`);
