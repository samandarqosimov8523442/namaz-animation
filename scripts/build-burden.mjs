// "Yuking yengillashadi" uchun ovoz va taymlaynni yig'adi:
// 1) har bir sahna matnini Edge TTS bilan o'qiydi;
// 2) audio davomiyligidan kadrlar bo'yicha kesimlar hisoblaydi;
// 3) src/burdenTiming.ts va public/voice-burden.mp3 fayllarini yozadi.
import {EdgeTTS} from '@andresaya/edge-tts';
import {execFile} from 'node:child_process';
import {promises as fs} from 'node:fs';
import path from 'node:path';

const FPS = 30;
const GAP = 0.65;
const MIN_FRAMES = 105;
const VOICE = 'uz-UZ-SardorNeural';
const FFMPEG = 'C:/Users/UZLIDER/.config/opencode/video-studio/node_modules/ffmpeg-static/ffmpeg.exe';

const TEXTS = [
  'Yuking og‘ir tuyulyaptimi? Zinadan chiqolmayotgandek his qilyapsanmi?',
  'Alloh hech bir jonni qudrati yetmaydigan yuk bilan sinamaydi. Qur’on, Baqara surasi, ikki yuz sakson oltinchi oyat.',
  'Demak, sinov kuchingga qarab keladi. Payg‘ambarlarga eng og‘ir sinov kelgan, keyin ularga eng yaqin insonlarga, keyin ularga ergashganlarga.',
  'Payg‘ambarimiz sollallohu alayhi vasallam aytdilar: musulmonga yetadigan har bir charchoq, kasallik va qayg‘u uning gunohlariga kaffarat bo‘ladi.',
  'Sen bu yukning ortidagi ajringni bilmaysan. Har qadam — darajang ko‘tarilayotgan bir pillapoya.',
  'Yomg‘ir o‘tib ketadi. Qayg‘u ham o‘tadi. Muhimi, yukni yolg‘iz ko‘tarma.',
  'Albatta, har bir qiyinchilik bilan birga yengillik bor. Qur’on, Sharh surasi.',
  'Alloh har kimga yengillik bersin. Izohlarda amin yozing.',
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

const outDir = path.resolve('out/burden');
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

const ts = `// Avtomatik yaratilgan: scripts/build-burden.mjs (${new Date().toISOString()})
// Har bir sahna audio davomiyligi + ${GAP}s pauzadan hisoblangan kadrlar.
export const BURDEN_CUTS = [${cuts.join(', ')}];
export const BURDEN_TOTAL = ${total};
`;
await fs.writeFile('src/burdenTiming.ts', ts, 'utf8');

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

const output = path.resolve('public/voice-burden.mp3');
await run([
  '-y', '-hide_banner', '-loglevel', 'error',
  ...inputs,
  '-filter_complex', filters.join(';'),
  '-map', '[out]', '-c:a', 'libmp3lame', '-b:a', '192k', '-ar', '44100', output,
]);

console.log(`\nTayyor: ${output}`);
console.log(`Kesimlar (kadr): [${cuts.join(', ')}], jami ${total} kadr = ${(total / FPS).toFixed(1)}s`);
