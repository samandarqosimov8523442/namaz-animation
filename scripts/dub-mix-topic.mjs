// Mavjud til kliplarini asosiy (EN) "namoz" video taymlayniga moslab bitta trek qiladi.
//   node scripts/dub-mix-topic.mjs --lang id --topic namoz --dir out/namoz-id-clone
// Manba: <dir>/voice-NN.wav|mp3, master: src/<topic>EnTiming.ts
// Natija: public/dub-<lang>-<topic>-fit.mp3
import {execFile} from 'node:child_process';
import {promises as fs} from 'node:fs';
import path from 'node:path';

const FFMPEG = 'C:/Users/UZLIDER/.config/opencode/video-studio/node_modules/ffmpeg-static/ffmpeg.exe';
const FPS = 30;

const argv = process.argv.slice(2);
const opt = (k) => argv[argv.indexOf(`--${k}`) + 1];
const lang = opt('lang');
const topic = opt('topic');
const dir = opt('dir');
if (!lang || !topic || !dir) throw new Error('--lang --topic --dir kerak');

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

const masterTxt = await fs.readFile(`src/${topic}EnTiming.ts`, 'utf8');
const P = `${topic.toUpperCase()}_EN`;
const cuts = (masterTxt.match(new RegExp(`${P}_CUTS = \\[([^\\]]+)\\]`))[1]).split(',').map((v) => Number(v.trim()));
const total = Number(masterTxt.match(new RegExp(`${P}_TOTAL = (\\d+)`))[1]);
const DUR = total / FPS;

const clips = [];
for (let i = 0; i < cuts.length; i++) {
  let file = null;
  for (const ext of ['wav', 'mp3']) {
    const f = path.resolve(`${dir}/voice-${String(i).padStart(2, '0')}.${ext}`);
    try { await fs.access(f); file = f; break; } catch {}
  }
  if (!file) throw new Error(`Klip topilmadi: ${dir}/voice-${String(i).padStart(2, '0')}.(wav|mp3)`);
  clips.push({file, dur: await durationOf(file)});
}

const inputs = ['-f', 'lavfi', '-t', DUR.toFixed(3), '-i', 'anullsrc=r=44100:cl=stereo'];
const filters = [`[0:a]atrim=0:${DUR.toFixed(3)},asetpts=PTS-STARTPTS[base]`];
const mixLabels = [];
for (let i = 0; i < clips.length; i++) {
  const t0 = cuts[i] / FPS;
  const t1 = (i < clips.length - 1 ? cuts[i + 1] : total) / FPS;
  const tgtDur = t1 - t0;
  const tempo = clips[i].dur > tgtDur + 0.05 ? Math.min(2.0, clips[i].dur / tgtDur) : 1;
  inputs.push('-i', clips[i].file);
  filters.push(`[${i + 1}:a]asetpts=PTS-STARTPTS,atempo=${tempo.toFixed(3)},adelay=${Math.round(t0 * 1000)}|${Math.round(t0 * 1000)}[a${i}]`);
  mixLabels.push(`[a${i}]`);
  console.log(`  satr ${i}: klip ${clips[i].dur.toFixed(2)}s -> joy ${tgtDur.toFixed(2)}s, tempo ${tempo.toFixed(2)} @ ${t0.toFixed(2)}s`);
}
filters.push(`[base]${mixLabels.join('')}amix=inputs=${mixLabels.length + 1}:normalize=0:duration=first[mixed]`);
filters.push('[mixed]loudnorm=I=-14:TP=-1.2:LRA=11,alimiter=limit=0.92[out]');

const out = path.resolve(`public/dub-${lang}-${topic}-fit.mp3`);
await run(['-y', '-hide_banner', '-loglevel', 'error', ...inputs, '-filter_complex', filters.join(';'), '-map', '[out]', '-c:a', 'libmp3lame', '-b:a', '192k', '-ar', '44100', out]);
console.log(`Tayyor: ${out} (${DUR.toFixed(1)}s)`);
