// MotherRuCine with an extra silent scene inserted at index 6 («99 имён Аллаха»).
// Re-assembles per-scene voice + silence into public/voice-ru-mother.mp3 + src/motherTiming.ts (9 scenes).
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

// PCM16 mono silence
function writeSilenceWav(file, sec, sr = 44100) {
  const dataSize = Math.ceil(sec * sr) * 2;
  const buf = Buffer.alloc(44 + dataSize);
  buf.write('RIFF', 0); buf.writeUInt32LE(36 + dataSize, 4); buf.write('WAVE', 8);
  buf.write('fmt ', 12); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(1, 22);
  buf.writeUInt32LE(sr, 24); buf.writeUInt32LE(sr * 2, 28); buf.writeUInt16LE(2, 32); buf.writeUInt16LE(16, 34);
  buf.write('data', 36); buf.writeUInt32LE(dataSize, 40);
  return fs.writeFile(file, buf);
}

const srcDir = 'out/ru-mother';
const voiceBefore = [0, 1, 2, 3, 4, 5].map((i) => path.resolve(`${srcDir}/voice-${i}.wav`));
const voiceAfter = [6, 7].map((i) => path.resolve(`${srcDir}/voice-${i}.wav`));
const silence = path.resolve(`${srcDir}/silence-99.wav`);
await writeSilenceWav(silence, 3.5);

const clips = [...voiceBefore, silence, ...voiceAfter]; // insert at index 6
const N = clips.length; // 9

const durations = [];
for (let i = 0; i < N; i++) {
  await fs.access(clips[i]);
  durations.push(await durationOf(clips[i]));
  console.log(`  ${i}: ${durations[i].toFixed(2)}s ${path.basename(clips[i])}`);
}

const slots = durations.map((d) => Math.max(MIN_FRAMES, Math.ceil((d + GAP) * FPS)));
const cuts = [];
let acc = 0;
for (let i = 0; i < N; i++) {
  cuts.push(acc - i * TRANS);
  acc += slots[i];
}
const total = acc - (N - 1) * TRANS;

const ts = `// Re-generated with inserted scene 6 (99 names), N=${N}\n// TransitionSeries overlap ${TRANS}; RU_CUTS - voice start frames.\nexport const RU_SLOTS = [${slots.join(', ')}];\nexport const RU_CUTS = [${cuts.join(', ')}];\nexport const RU_TOTAL = ${total};\nexport const RU_TRANS = ${TRANS};\n`;
await fs.writeFile('src/motherTiming.ts', ts, 'utf8');

const inputs = ['-f', 'lavfi', '-t', (total / FPS).toFixed(3), '-i', 'anullsrc=r=44100:cl=stereo'];
const filters = ['[0:a]atrim=0:' + (total / FPS).toFixed(3) + ',asetpts=PTS-STARTPTS[base]'];
for (let i = 0; i < N; i++) {
  inputs.push('-i', clips[i]);
  const ms = Math.round((cuts[i] / FPS) * 1000);
  filters.push(`[${i + 1}:a]adelay=${ms}|${ms},volume=1.0[a${i}]`);
}
const mix = durations.map((_, i) => `[a${i}]`).join('');
filters.push(`[base]${mix}amix=inputs=${N + 1}:normalize=0:duration=first[out]`);

const output = path.resolve('public/voice-ru-mother.mp3');
await run([
  '-y', '-hide_banner', '-loglevel', 'error',
  ...inputs, '-filter_complex', filters.join(';'),
  '-map', '[out]', '-c:a', 'libmp3lame', '-b:a', '192k', '-ar', '44100', output,
]);

console.log(`\nTayyor: ${output}`);
console.log(`Slots: [${slots.join(', ')}]`);
console.log(`Cuts: [${cuts.join(', ')}], total ${total} frames = ${(total / FPS).toFixed(1)}s, N=${N}`);
