// Klon kliplarini bitta trekka yig'adi va taymlaynni hisoblaydi.
//   node scripts/assemble-clone-lang.mjs --lang id --dir out/sabr-id-clone
import {execFile} from 'node:child_process';
import {promises as fs} from 'node:fs';
import path from 'node:path';

const FPS = 30;
const GAP = 0.65;
const MIN_FRAMES = 105;
const FFMPEG = 'C:/Users/UZLIDER/.config/opencode/video-studio/node_modules/ffmpeg-static/ffmpeg.exe';

const argv = process.argv.slice(2);
const opt = (name, fallback) => (argv.includes(`--${name}`) ? argv[argv.indexOf(`--${name}`) + 1] : fallback);
const lang = opt('lang');
const dir = opt('dir');
if (!lang || !dir) throw new Error('--lang va --dir kerak');
const LANG = lang.toUpperCase();
const count = Number(opt('count', 8));
const start = Number(opt('start', 0));
const prefix = opt('prefix', `SABR_${LANG}`);
const timingPath = opt('timing', `src/sabr${lang[0].toUpperCase()}${lang.slice(1)}Timing.ts`);
const outPath = opt('out', `public/voice-${lang}-sabr.mp3`);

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
for (let i = 0; i < count; i++) {
  const file = path.resolve(`${dir}/voice-${String(i + start).padStart(2, '0')}.wav`);
  await fs.access(file);
  durations.push(await durationOf(file));
  console.log(`  ${i}: ${durations[i].toFixed(2)}s`);
}

const slots = durations.map((d) => Math.max(MIN_FRAMES, Math.ceil((d + GAP) * FPS)));
const cuts = [];
let acc = 0;
for (let i = 0; i < slots.length; i++) { cuts.push(i === 0 ? 0 : acc); acc += slots[i]; }
const total = acc;

const ts = `// Avtomatik yaratilgan: scripts/assemble-clone-lang.mjs (${new Date().toISOString()})
// ${lang}: klon kliplari + ${GAP}s pauzadan hisoblangan kadrlar.
export const ${prefix}_SLOTS = [${slots.join(', ')}];
export const ${prefix}_TRANS = 20;
export const ${prefix}_CUTS = [${cuts.join(', ')}];
// TransitionSeries: jami = slots yig'indisi - (n-1) ta o'tish
export const ${prefix}_TOTAL = ${total - (count - 1) * 20};
`;
await fs.writeFile(timingPath, ts, 'utf8');

const inputs = ['-f', 'lavfi', '-t', (total / FPS).toFixed(3), '-i', 'anullsrc=r=44100:cl=stereo'];
const filters = ['[0:a]atrim=0:' + (total / FPS).toFixed(3) + ',asetpts=PTS-STARTPTS[base]'];
for (let i = 0; i < durations.length; i++) {
  inputs.push('-i', path.resolve(`${dir}/voice-${String(i + start).padStart(2, '0')}.wav`));
  const ms = Math.round((cuts[i] / FPS) * 1000);
  filters.push(`[${i + 1}:a]adelay=${ms}|${ms},volume=1.0[a${i}]`);
}
const mix = durations.map((_, i) => `[a${i}]`).join('');
filters.push(`[base]${mix}amix=inputs=${durations.length + 1}:normalize=0:duration=first[out]`);
const output = path.resolve(outPath);
await run(['-y', '-hide_banner', '-loglevel', 'error', ...inputs, '-filter_complex', filters.join(';'), '-map', '[out]', '-c:a', 'libmp3lame', '-b:a', '192k', '-ar', '44100', output]);
console.log(`Tayyor: ${output}, jami ${total} kadr = ${(total / FPS).toFixed(1)}s`);
