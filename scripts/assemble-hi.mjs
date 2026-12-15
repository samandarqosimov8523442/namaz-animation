// Hindi (Speko) kliplarni bitta trekka yig'adi va taymlaynni hisoblaydi.
// Kliplar: out/burden-hi/voice-0.wav .. voice-7.wav (Speko audio.synthesize bilan olingan)
// Natija: public/voice-hi.mp3 + src/hiTiming.ts
import {execFile} from 'node:child_process';
import {promises as fs} from 'node:fs';
import path from 'node:path';

const FPS = 30;
const GAP = 0.65;
const MIN_FRAMES = 105;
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
  const file = path.resolve(`out/burden-hi/voice-${i}.wav`);
  await fs.access(file);
  durations.push(await durationOf(file));
  console.log(`  ${i}: ${durations[i].toFixed(2)}s`);
}

const slots = durations.map((d) => Math.max(MIN_FRAMES, Math.ceil((d + GAP) * FPS)));
const cuts = [];
let acc = 0;
for (let i = 0; i < slots.length; i++) { cuts.push(i === 0 ? 0 : acc); acc += slots[i]; }
const total = acc;

const ts = `// Avtomatik yaratilgan: scripts/assemble-hi.mjs (${new Date().toISOString()})
// Har bir sahna audio davomiyligi + ${GAP}s pauzadan hisoblangan kadrlar.
export const HI_CUTS = [${cuts.join(', ')}];
export const HI_TOTAL = ${total};
`;
await fs.writeFile('src/hiTiming.ts', ts, 'utf8');

const inputs = ['-f', 'lavfi', '-t', (total / FPS).toFixed(3), '-i', 'anullsrc=r=44100:cl=stereo'];
const filters = ['[0:a]atrim=0:' + (total / FPS).toFixed(3) + ',asetpts=PTS-STARTPTS[base]'];
for (let i = 0; i < durations.length; i++) {
  inputs.push('-i', path.resolve(`out/burden-hi/voice-${i}.wav`));
  const ms = Math.round((cuts[i] / FPS) * 1000);
  filters.push(`[${i + 1}:a]adelay=${ms}|${ms},volume=1.0[a${i}]`);
}
const mix = durations.map((_, i) => `[a${i}]`).join('');
filters.push(`[base]${mix}amix=inputs=${durations.length + 1}:normalize=0:duration=first[out]`);

const output = path.resolve('public/voice-hi.mp3');
await run([
  '-y', '-hide_banner', '-loglevel', 'error',
  ...inputs,
  '-filter_complex', filters.join(';'),
  '-map', '[out]', '-c:a', 'libmp3lame', '-b:a', '192k', '-ar', '44100', output,
]);

console.log(`\nTayyor: ${output}`);
console.log(`Kesimlar (kadr): [${cuts.join(', ')}], jami ${total} kadr = ${(total / FPS).toFixed(1)}s`);
