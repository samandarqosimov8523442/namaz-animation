// Ruscha "Ona" versiyasi (Speko klon) kliplarini yig'adi va taymlaynni hisoblaydi.
// TransitionSeries overlap = 20 kadr: starts = cumulative(slots) - i*TRANS, total = sum - 7*TRANS.
// Kliplar: out/ru-mother/voice-0.wav .. voice-7.wav
// Natija: public/voice-ru-mother.mp3 + src/motherTiming.ts (RU_SLOTS, RU_CUTS, RU_TOTAL, RU_TRANS)
import {execFile} from 'node:child_process';
import {promises as fs} from 'node:fs';
import path from 'node:path';

const FPS = 30;
const GAP = 0.65;
const MIN_FRAMES = 105;
const TRANS = 20;
const FFMPEG = 'C:/Users/UZLIDER/.config/opencode/video-studio/node_modules/ffmpeg-static/ffmpeg.exe';

const run = (args) => new Promise((resolve, reject) => {
  execFile(FFMPEG, args, {windowsHide: true, maxBuffer: 64 * 1024 * 1024}, (err, stdout, stderr) => {
    if (err) reject(Object.assign(err, {stderr}));
    else resolve({stdout, stderr});
  });
});

const durationOf = async (file) => {
  let stderr = '';
  try { ({stderr} = await run(['-hide_banner', '-i', file])); } catch (e) { stderr = e.stderr ?? ''; }
  const m = stderr.match(/Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)/);
  if (!m) throw new Error(`Davomiylik aniqlanmadi: ${file}`);
  return Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]);
};

const durations = [];
for (let i = 0; i < 8; i++) {
  const file = path.resolve(`out/ru-mother/voice-${i}.wav`);
  await fs.access(file);
  durations.push(await durationOf(file));
  console.log(`  ${i}: ${durations[i].toFixed(2)}s`);
}

const slots = durations.map((d) => Math.max(MIN_FRAMES, Math.ceil((d + GAP) * FPS)));
const cuts = [];
let acc = 0;
for (let i = 0; i < slots.length; i++) {
  cuts.push(acc - i * TRANS);
  acc += slots[i];
}
const total = acc - (slots.length - 1) * TRANS;

const ts = `// Avtomatik yaratilgan: scripts/assemble-ru-mother.mjs (${new Date().toISOString()})
// TransitionSeries overlap ${TRANS} kadr; RU_CUTS — ovoz boshlanish kadrlari.
export const RU_SLOTS = [${slots.join(', ')}];
export const RU_CUTS = [${cuts.join(', ')}];
export const RU_TOTAL = ${total};
export const RU_TRANS = ${TRANS};
`;
await fs.writeFile('src/motherTiming.ts', ts, 'utf8');

const inputs = ['-f', 'lavfi', '-t', (total / FPS).toFixed(3), '-i', 'anullsrc=r=44100:cl=stereo'];
const filters = ['[0:a]atrim=0:' + (total / FPS).toFixed(3) + ',asetpts=PTS-STARTPTS[base]'];
for (let i = 0; i < durations.length; i++) {
  inputs.push('-i', path.resolve(`out/ru-mother/voice-${i}.wav`));
  const ms = Math.round((cuts[i] / FPS) * 1000);
  filters.push(`[${i + 1}:a]adelay=${ms}|${ms},volume=1.0[a${i}]`);
}
const mix = durations.map((_, i) => `[a${i}]`).join('');
filters.push(`[base]${mix}amix=inputs=${durations.length + 1}:normalize=0:duration=first[out]`);

const output = path.resolve('public/voice-ru-mother.mp3');
await run([
  '-y', '-hide_banner', '-loglevel', 'error',
  ...inputs,
  '-filter_complex', filters.join(';'),
  '-map', '[out]', '-c:a', 'libmp3lame', '-b:a', '192k', '-ar', '44100', output,
]);

console.log(`\nTayyor: ${output}`);
console.log(`Slots: [${slots.join(', ')}]`);
console.log(`Kesimlar (kadr): [${cuts.join(', ')}], jami ${total} kadr = ${(total / FPS).toFixed(1)}s`);
