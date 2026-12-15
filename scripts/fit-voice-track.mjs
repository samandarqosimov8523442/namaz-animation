// Tarjima ovozlarini EN taymlaynga moslab (fit) bitta trekka yig'adi.
//   node scripts/fit-voice-track.mjs --urls out/tr-mother-ru/urls.json --timing src/motherEnTiming.ts \
//     --prefix MOTHER_EN --dir out/tr-mother-ru --out public/voice-ru-mother-en-fit.mp3 \
//     --dest "C:/Users/UZLIDER/Desktop/Islam Academy/Ona-EN-RU-ovoz.mp3"
import {execFile} from 'node:child_process';
import {promises as fs} from 'node:fs';
import path from 'node:path';

const FF = 'C:/Users/UZLIDER/ffmpeg/ffmpeg-9.1-full_build/bin/ffmpeg.exe';
const FP = 'C:/Users/UZLIDER/ffmpeg/ffmpeg-9.1-full_build/bin/ffprobe.exe';
const FPS = 30;
const arg = (n, d = '') => { const i = process.argv.indexOf(`--${n}`); return i >= 0 && process.argv[i + 1] !== undefined ? process.argv[i + 1] : d; };
const run = (bin, args) => new Promise((res, rej) => execFile(bin, args, {windowsHide: true, maxBuffer: 64 * 1024 * 1024}, (e, so, se) => (e ? rej(Object.assign(e, {stderr: se})) : res({so, se}))));

const urls = JSON.parse(await fs.readFile(arg('urls'), 'utf8'));
const timing = await fs.readFile(arg('timing'), 'utf8');
const prefix = arg('prefix');
const dir = path.resolve(arg('dir'));
const out = path.resolve(arg('out'));
const dest = arg('dest');
const slots = (timing.match(new RegExp(`${prefix}_SLOTS = \\[([^\\]]+)\\]`))?.[1] ?? '').split(',').map((v) => Number(v.trim())).filter(Number.isFinite);
const total = Number(timing.match(new RegExp(`${prefix}_TOTAL = (\\d+)`))?.[1]);
if (!slots.length || !total) throw new Error('timing parse failed');
await fs.mkdir(dir, {recursive: true});

const cuts = [0];
for (let i = 1; i < slots.length; i++) cuts.push(cuts[i - 1] + slots[i - 1] - 20);

const clips = [];
for (const entry of urls) {
  const {i} = entry;
  const raw = path.join(dir, `${String(i).padStart(2, '0')}-raw.wav`);
  if (entry.file) {
    await fs.copyFile(entry.file, raw);
  } else {
    const res = await fetch(entry.url);
    if (!res.ok) throw new Error(`download ${i}: ${res.status}`);
    await fs.writeFile(raw, Buffer.from(await res.arrayBuffer()));
  }
  const {so} = await run(FP, ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=nw=1:nk=1', raw]);
  const dur = Number(String(so).trim());
  const target = slots[i] / FPS;
  const tempo = Math.min(1.55, Math.max(0.8, dur / target));
  const fitted = path.join(dir, `${String(i).padStart(2, '0')}-fit.wav`);
  await run(FF, ['-y', '-hide_banner', '-loglevel', 'error', '-i', raw, '-af', `atempo=${tempo.toFixed(4)},apad`, '-t', target.toFixed(3), '-ar', '44100', '-ac', '2', fitted]);
  clips.push({i, file: fitted, startMs: Math.round(((cuts[i] + 20) / FPS) * 1000)});
  console.log(`${i}: ${dur.toFixed(2)}s -> ${target.toFixed(2)}s (tempo ${tempo.toFixed(2)}) @ ${clips[clips.length - 1].startMs}ms`);
}

const args = ['-y', '-hide_banner', '-loglevel', 'error', '-f', 'lavfi', '-i', `anullsrc=r=44100:cl=stereo`, '-t', (total / FPS).toFixed(3)];
for (const c of clips) args.push('-i', c.file);
const filt = [`[0:a]atrim=0:${(total / FPS).toFixed(3)},asetpts=PTS-STARTPTS[base]`];
clips.forEach((c, k) => filt.push(`[${k + 1}:a]adelay=${c.startMs}|${c.startMs}[c${k}]`));
filt.push(`[base]${clips.map((_, k) => `[c${k}]`).join('')}amix=inputs=${clips.length + 1}:normalize=0[out]`);
args.push('-filter_complex', filt.join(';'), '-map', '[out]', '-c:a', 'libmp3lame', '-b:a', '192k', '-ar', '44100', '-ac', '2', out);
await run(FF, args);
if (dest) { await fs.copyFile(out, dest); console.log(`copied -> ${dest}`); }
console.log(`done: ${out}`);
