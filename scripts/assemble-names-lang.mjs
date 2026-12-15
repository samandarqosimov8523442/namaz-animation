// Builds a translated voice track matched to the RU video timing (drop-in audio).
// Fits each clip into its RU slot; if a clip is longer than the slot, time-compresses
// it with atempo (capped at 1.45x) so the track keeps the exact RU duration.
//
//   node scripts/assemble-names-lang.mjs --lang en --part 30
//   node scripts/assemble-names-lang.mjs --lang hi --parts 30,60,90
import {execFile} from 'node:child_process';
import {promises as fs} from 'node:fs';
import path from 'node:path';

const FFMPEG = 'C:/Users/UZLIDER/.config/opencode/video-studio/node_modules/ffmpeg-static/ffmpeg.exe';
const FPS = 30;

const argv = process.argv.slice(2);
const arg = (name, def = '') => {
  const i = argv.indexOf(name);
  return i >= 0 && argv[i + 1] ? argv[i + 1] : def;
};
const lang = arg('--lang', 'en');
const parts = arg('--parts', arg('--part', '30')).split(',').map((v) => v.trim()).filter(Boolean);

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

for (const part of parts) {
  const timingFile = `src/names${part}Timing.ts`;
  const timing = await fs.readFile(timingFile, 'utf8');
  const prefix = `NM${part}`;
  const slots = (timing.match(new RegExp(`${prefix}_SLOTS = \\[([^\\]]+)\\]`))?.[1] ?? '').split(',').map((v) => Number(v.trim())).filter(Number.isFinite);
  const cuts = (timing.match(new RegExp(`${prefix}_CUTS = \\[([^\\]]+)\\]`))?.[1] ?? '').split(',').map((v) => Number(v.trim())).filter(Number.isFinite);
  const total = Number(timing.match(new RegExp(`${prefix}_TOTAL = (\\d+)`))?.[1] ?? 0);
  if (!slots.length || !cuts.length || !total) throw new Error(`${timingFile}: timing topilmadi`);

  const dir = `out/${lang}-names-${part}`;
  const files = [];
  for (let i = 0; i < slots.length; i++) {
    const f = path.resolve(`${dir}/voice-${String(i).padStart(2, '0')}.wav`);
    await fs.access(f);
    files.push(f);
  }

  const inputs = ['-f', 'lavfi', '-t', (total / FPS).toFixed(3), '-i', 'anullsrc=r=44100:cl=stereo'];
  const filters = ['[0:a]atrim=0:' + (total / FPS).toFixed(3) + ',asetpts=PTS-STARTPTS[base]'];
  const labels = [];
  const report = [];
  for (let i = 0; i < files.length; i++) {
    const dur = await durationOf(files[i]);
    const needed = Math.ceil((dur + 0.2) * FPS);
    let tempo = 1;
    if (needed > slots[i]) tempo = Math.min(1.45, needed / slots[i]);
    inputs.push('-i', files[i]);
    const ms = Math.round((cuts[i] / FPS) * 1000);
    const chain = [];
    if (tempo > 1.001) chain.push(`atempo=${tempo.toFixed(3)}`);
    chain.push(`adelay=${ms}|${ms}`, 'volume=1.0');
    filters.push(`[${i + 1}:a]${chain.join(',')}[a${i}]`);
    labels.push(`[a${i}]`);
    if (needed > slots[i]) report.push(`${i}: ${dur.toFixed(2)}s > slot ${(slots[i] / FPS).toFixed(2)}s -> tempo ${tempo.toFixed(2)}`);
  }
  filters.push(`[base]${labels.join('')}amix=inputs=${files.length + 1}:normalize=0:duration=first[out]`);

  const output = path.resolve(`public/voice-${lang}-names-${part}-mix.mp3`);
  await run([
    '-y', '-hide_banner', '-loglevel', 'error',
    ...inputs,
    '-filter_complex', filters.join(';'),
    '-map', '[out]', '-c:a', 'libmp3lame', '-b:a', '192k', '-ar', '44100', output,
  ]);
  console.log(`${prefix} ${lang}: ${files.length} klip, ${(total / FPS).toFixed(2)}s -> ${output}`);
  for (const r of report) console.log(`  tempo ${r}`);
}
