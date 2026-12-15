// Ramadan EN: bizning klon ovozdagi klip(lar)ni asl vaqtlarga joylab, bitta mp3 yasaydi.
// Har klip o'z satrining boshlanishiga qo'yiladi; slotga sig'masa atempo bilan tezlashtiriladi.
// Ishlatish: node scripts/assemble-ramadan-speko.mjs [--clips <dir>] [--out <mp3>]
import {execFile} from 'node:child_process';
import {promises as fs} from 'node:fs';
import path from 'node:path';

const arg = (n, d) => {
  const i = process.argv.indexOf(`--${n}`);
  return i >= 0 && process.argv[i + 1] !== undefined ? process.argv[i + 1] : d;
};
const FPS = 30;
const FFMPEG = process.env.FFMPEG || 'C:/Users/UZLIDER/ffmpeg/ffmpeg-9.1-full_build/bin/ffmpeg.exe';
const FFPROBE = FFMPEG.replace(/ffmpeg\.exe$/i, 'ffprobe.exe');
const clipsDir = path.resolve(arg('clips', 'out/ramadan-en-voice-speko'));
const out = path.resolve(arg('out', 'public/voice-en-ramadan-speko.mp3'));

const timing = await fs.readFile('src/ramadanEnTiming.ts', 'utf8');
const starts = [...timing.matchAll(/\{start: (\d+), end: (\d+)\}/g)].map((m) => Number(m[1]));
const totalFrames = Number(timing.match(/RAM_TOTAL = (\d+)/)[1]);
const totalSec = totalFrames / FPS;

const entries = await fs.readdir(clipsDir);
const clipFor = (id) => {
  const base = `voice-${String(id).padStart(2, '0')}`;
  const f = entries.find((e) => e.startsWith(base + '.') && /\.(wav|mp3)$/i.test(e));
  return f ? path.join(clipsDir, f) : null;
};
const clips = starts.map((_, i) => clipFor(i + 1));
const missing = clips.map((c, i) => (c ? null : i + 1)).filter(Boolean);
if (missing.length) throw new Error(`Yetishmayapti: ${missing.join(', ')}`);

const durations = [];
for (const c of clips) durations.push(await durationOf(c));

const inputs = ['-f', 'lavfi', '-t', totalSec.toFixed(3), '-i', 'anullsrc=r=44100:cl=stereo'];
const filters = [`[0:a]atrim=0:${totalSec.toFixed(3)},asetpts=PTS-STARTPTS[base]`];
clips.forEach((c, i) => {
  inputs.push('-i', c);
  const slotSec = ((i < starts.length - 1 ? starts[i + 1] : totalFrames) - starts[i]) / FPS;
  const tempo = Math.min(1.3, Math.max(1, durations[i] / Math.max(0.5, slotSec - 0.15)));
  const ms = Math.round((starts[i] / FPS) * 1000);
  const speed = tempo > 1.01 ? `atempo=${tempo.toFixed(3)},` : '';
  filters.push(`[${i + 1}:a]${speed}adelay=${ms}|${ms},volume=1.0[a${i}]`);
  if (tempo > 1.01) console.log(`  voice-${i + 1}: ${durations[i].toFixed(1)} s > slot ${slotSec.toFixed(1)} s -> atempo ${tempo.toFixed(2)}`);
});
filters.push(`[base]${clips.map((_, i) => `[a${i}]`).join('')}amix=inputs=${clips.length + 1}:normalize=0:duration=first[out]`);

await run(['-y', '-hide_banner', '-loglevel', 'error', ...inputs, '-filter_complex', filters.join(';'), '-map', '[out]', '-c:a', 'libmp3lame', '-b:a', '192k', '-ar', '44100', '-ac', '2', out]);
console.log(`Tayyor: ${out} (${totalSec.toFixed(1)} s, ${clips.length} klip)`);

async function durationOf(file) {
  const {stdout} = await new Promise((res, rej) =>
    execFile(FFPROBE, ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file], (e, so, se) => (e ? rej(Object.assign(e, {stderr: se})) : res({stdout: so}))),
  );
  return Number(String(stdout).trim());
}

function run(argv) {
  return new Promise((res, rej) => {
    execFile(FFMPEG, argv, {windowsHide: true, maxBuffer: 64 * 1024 * 1024}, (e, so, se) => (e ? rej(Object.assign(e, {stderr: se})) : res({stdout: so, stderr: se})));
  });
}
