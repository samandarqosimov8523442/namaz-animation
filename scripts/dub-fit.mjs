// Mavjud til ovozini asosiy (EN) video taymlayniga moslab qayta yasaydi.
//   node scripts/dub-fit.mjs --lang ru
// Manba: public/voice-<lang>-sabr.mp3 + src/sabr<Lang>Timing.ts
// Natija: public/dub-<lang>-sabr-fit.mp3 (EN video davomiyligida)
import {execFile} from 'node:child_process';
import {promises as fs} from 'node:fs';
import path from 'node:path';

const FFMPEG = 'C:/Users/UZLIDER/.config/opencode/video-studio/node_modules/ffmpeg-static/ffmpeg.exe';
const FPS = 30;

const argv = process.argv.slice(2);
const lang = argv[argv.indexOf('--lang') + 1];
const topic = argv.includes('--topic') ? argv[argv.indexOf('--topic') + 1] : 'sabr';
if (!['ru', 'hi', 'id', 'ar', 'fa'].includes(lang)) throw new Error('--lang ru|hi|id|ar|fa kerak');
const LANG = lang.toUpperCase();
const TOPIC = topic.toUpperCase();

const run = (args) => new Promise((resolve, reject) => {
  execFile(FFMPEG, args, {windowsHide: true, maxBuffer: 64 * 1024 * 1024}, (err, stdout, stderr) => {
    if (err) reject(Object.assign(err, {stderr}));
    else resolve({stdout, stderr});
  });
});

const parse = async (file, prefix) => {
  const txt = await fs.readFile(file, 'utf8');
  const cuts = (txt.match(new RegExp(`${prefix}_CUTS = \\[([^\\]]+)\\]`))?.[1] ?? '').split(',').map((v) => Number(v.trim())).filter(Number.isFinite);
  const total = Number(txt.match(new RegExp(`${prefix}_TOTAL = (\\d+)`))?.[1] ?? 0);
  if (!cuts.length || !total) throw new Error(`${file}: timing topilmadi`);
  return {cuts, total};
};

const en = await parse(`src/${topic}EnTiming.ts`, `${TOPIC}_EN`);
const src = await parse(`src/${topic}${LANG[0]}${LANG.slice(1).toLowerCase()}Timing.ts`, `${TOPIC}_${LANG}`);
const voice = path.resolve(`public/voice-${lang}-${topic}.mp3`);
await fs.access(voice);

const DUR = en.total / FPS;
const inputs = ['-f', 'lavfi', '-t', DUR.toFixed(3), '-i', 'anullsrc=r=44100:cl=stereo', '-i', voice];
const filters = [`[0:a]atrim=0:${DUR.toFixed(3)},asetpts=PTS-STARTPTS[base]`];
const mixLabels = [];
for (let i = 0; i < en.cuts.length; i++) {
  const s0 = src.cuts[i] / FPS;
  const s1 = (i < src.cuts.length - 1 ? src.cuts[i + 1] : src.total) / FPS;
  const t0 = en.cuts[i] / FPS;
  const t1 = (i < en.cuts.length - 1 ? en.cuts[i + 1] : en.total) / FPS;
  const segDur = s1 - s0;
  const tgtDur = t1 - t0;
  const tempo = segDur > tgtDur + 0.05 ? Math.min(2.0, segDur / tgtDur) : 1;
  const ms = Math.round(t0 * 1000);
  filters.push(`[1:a]atrim=${s0.toFixed(3)}:${s1.toFixed(3)},asetpts=PTS-STARTPTS,atempo=${tempo.toFixed(3)},adelay=${ms}|${ms}[a${i}]`);
  mixLabels.push(`[a${i}]`);
  console.log(`  satr ${i}: manba ${segDur.toFixed(2)}s -> joy ${tgtDur.toFixed(2)}s, tempo ${tempo.toFixed(2)} @ ${t0.toFixed(2)}s`);
}
filters.push(`[base]${mixLabels.join('')}amix=inputs=${mixLabels.length + 1}:normalize=0:duration=first[mixed]`);
filters.push(`[mixed]loudnorm=I=-14:TP=-1.2:LRA=11,alimiter=limit=0.92[out]`);

const out = path.resolve(`public/dub-${lang}-${topic}-fit.mp3`);
await run(['-y', '-hide_banner', '-loglevel', 'error', ...inputs, '-filter_complex', filters.join(';'), '-map', '[out]', '-c:a', 'libmp3lame', '-b:a', '192k', '-ar', '44100', out]);
console.log(`Tayyor: ${out} (${DUR.toFixed(1)}s)`);
