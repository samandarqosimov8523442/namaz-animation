// Mavzu ovozlarini yig'adi: out/<topic>-<lang>/voice-N.wav -> public/voice-<lang>-<topic>.mp3 + src/<topic><Lang>Timing.ts
//   node scripts/assemble-topic.mjs --topic sabr --lang ru
import {execFile} from 'node:child_process';
import {promises as fs} from 'node:fs';
import path from 'node:path';

const FPS = 30;
const GAP = 0.65;
const MIN_FRAMES = 105;
const FFMPEG = 'C:/Users/UZLIDER/.config/opencode/video-studio/node_modules/ffmpeg-static/ffmpeg.exe';

const argv = process.argv.slice(2);
const arg = (name, def = '') => {
  const i = argv.indexOf(name);
  return i >= 0 && argv[i + 1] ? argv[i + 1] : def;
};
const topic = arg('--topic');
const lang = arg('--lang');
if (!topic || !lang) throw new Error('--topic va --lang kerak');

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

const dir = path.resolve(`out/${topic}-${lang}`);
const entries = (await fs.readdir(dir)).filter((f) => /^voice-\d+\.wav$/.test(f))
  .sort((a, b) => Number(a.match(/\d+/)[0]) - Number(b.match(/\d+/)[0]));
if (!entries.length) throw new Error(`${dir}: kliplar topilmadi`);

const files = entries.map((f) => path.join(dir, f));
const durations = [];
for (const f of files) durations.push(await durationOf(f));

const slots = durations.map((d) => Math.max(MIN_FRAMES, Math.ceil((d + GAP) * FPS)));
const TRANS = 20;
const cuts = [];
for (let i = 0; i < slots.length; i++) cuts.push(i === 0 ? 0 : cuts[i - 1] + slots[i - 1] - TRANS);
const total = cuts[cuts.length - 1] + slots[slots.length - 1];

const PREFIX = `${topic.toUpperCase()}_${lang.toUpperCase()}`;
const ts = `// Avtomatik yaratilgan: scripts/assemble-topic.mjs (${new Date().toISOString()})
// ${topic} / ${lang}: har bir klip davomiyligi + ${GAP}s pauzadan hisoblangan kadrlar.
export const ${PREFIX}_SLOTS = [${slots.join(', ')}];
export const ${PREFIX}_TRANS = ${TRANS};
export const ${PREFIX}_CUTS = [${cuts.join(', ')}];
export const ${PREFIX}_TOTAL = ${total};
`;
await fs.writeFile(`src/${topic}${lang[0].toUpperCase()}${lang.slice(1)}Timing.ts`, ts, 'utf8');

const inputs = ['-f', 'lavfi', '-t', (total / FPS).toFixed(3), '-i', 'anullsrc=r=44100:cl=stereo'];
const filters = ['[0:a]atrim=0:' + (total / FPS).toFixed(3) + ',asetpts=PTS-STARTPTS[base]'];
for (let i = 0; i < files.length; i++) {
  inputs.push('-i', files[i]);
  const ms = Math.round((cuts[i] / FPS) * 1000);
  filters.push(`[${i + 1}:a]adelay=${ms}|${ms},volume=1.0[a${i}]`);
}
const mix = files.map((_, i) => `[a${i}]`).join('');
filters.push(`[base]${mix}amix=inputs=${files.length + 1}:normalize=0:duration=first[out]`);

const output = path.resolve(`public/voice-${lang}-${topic}.mp3`);
await run([
  '-y', '-hide_banner', '-loglevel', 'error',
  ...inputs,
  '-filter_complex', filters.join(';'),
  '-map', '[out]', '-c:a', 'libmp3lame', '-b:a', '192k', '-ar', '44100', output,
]);

console.log(`${PREFIX}: ${files.length} klip, ${total} kadr = ${(total / FPS).toFixed(1)}s -> ${output}`);
console.log(`Kesimlar: [${cuts.join(', ')}]`);
