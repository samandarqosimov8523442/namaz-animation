// ID ovozni RU videoning taymlayniga sig'diradi (drop-in).
// Har bir indonez klip RU kesimiga joylashadi; slotga sig'masa atempo bilan tezlashtiriladi.
//   node scripts/fit-lang.mjs --topic sabr --lang id --ref src/sabrRuTiming.ts --prefix SABR_RU
import {execFile} from 'node:child_process';
import {promises as fs} from 'node:fs';

const FFMPEG = 'C:/Users/UZLIDER/.config/opencode/video-studio/node_modules/ffmpeg-static/ffmpeg.exe';
const FPS = 30;
const run = (args) => new Promise((resolve, reject) => {
  execFile(FFMPEG, args, {windowsHide: true, maxBuffer: 64 * 1024 * 1024}, (err, stdout, stderr) => {
    if (err) reject(Object.assign(err, {stderr}));
    else resolve({stdout, stderr});
  });
});
const argv = process.argv.slice(2);
const arg = (n, d = '') => { const i = argv.indexOf(n); return i >= 0 && argv[i + 1] ? argv[i + 1] : d; };
const topic = arg('--topic'), lang = arg('--lang'), ref = arg('--ref'), prefix = arg('--prefix');
if (!topic || !lang || !ref || !prefix) throw new Error('--topic --lang --ref --prefix kerak');

const t = await fs.readFile(ref, 'utf8');
const slots = t.match(new RegExp(`${prefix}_SLOTS = \\[([^\\]]+)\\]`))[1].split(',').map((v) => Number(v.trim()));
const cuts = t.match(new RegExp(`${prefix}_CUTS = \\[([^\\]]+)\\]`))[1].split(',').map((v) => Number(v.trim()));
const total = Number(t.match(new RegExp(`${prefix}_TOTAL = (\\d+)`))[1]);
const trans = Number((t.match(new RegExp(`${prefix}_TRANS = (\\d+)`)) || [])[1] || 0);

const durOf = async (f) => {
  // WAV uchun to'g'ridan-to'g'ri headerdan (ffmpeg chiqishiga bog'liq emas)
  try {
    const b = await fs.readFile(f);
    if (b.slice(0, 4).toString() === 'RIFF') {
      const byteRate = b.readUInt32LE(28);
      const dataSize = b.readUInt32LE(40);
      if (byteRate > 0) return dataSize / byteRate;
    }
  } catch {}
  let se = '';
  try { ({stderr: se} = await run(['-hide_banner', '-i', f])); } catch (e) { se = e.stderr ?? ''; }
  if (Buffer.isBuffer(se)) se = se.toString();
  const m = String(se).match(/Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)/);
  if (!m) throw new Error(`Davomiylik aniqlanmadi: ${f}`);
  return Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]);
};

const sec = (total / FPS).toFixed(3);
const pad = (v) => String(v).padStart(2, '0');
// Papkadagi nomlashni bir marta aniqlaymiz: voice-00.wav bo'lsa 0-asosli, aks holda 1-asosli.
let langBase = 1;
try { await fs.access(`out/${topic}-${lang}/voice-00.wav`); langBase = 0; } catch {}
const inputs = ['-f', 'lavfi', '-t', sec, '-i', 'anullsrc=r=44100:cl=stereo'];
const filters = [`[0:a]atrim=0:${sec},asetpts=PTS-STARTPTS[base]`];
const labels = [];
const report = [];
for (let i = 0; i < slots.length; i++) {
  let f = `out/${topic}-${lang}/voice-${pad(i + langBase)}.wav`;
  try { await fs.access(f); } catch {
    f = `out/${topic}-${lang}/voice-${i + langBase}.wav`;
    try { await fs.access(f); } catch { throw new Error(`Klip topilmadi: ${i} (${topic}/${lang})`); }
  }
  const d = await durOf(f);
  const slotSec = slots[i] / FPS;
  // TransitionSeries: har o'tish oldingi va keyingi klipni 20 kadrga qisqartiradi.
  const startFr = cuts[i] - i * trans;
  const endFr = i < cuts.length - 1 ? cuts[i + 1] - (i + 1) * trans : total;
  const gapSec = (endFr - startFr) / FPS;
  const tempo = Math.min(1.8, Math.max(1, (d + 0.1) / gapSec));
  inputs.push('-i', f);
  const chain = [];
  let rem = tempo;
  while (rem > 2) { chain.push('atempo=2.0'); rem /= 2; }
  if (rem > 1.001) chain.push(`atempo=${rem.toFixed(3)}`);
  chain.push(`adelay=${Math.round((startFr / FPS) * 1000)}|${Math.round((startFr / FPS) * 1000)}`, 'volume=1.0');
  filters.push(`[${i + 1}:a]${chain.join(',')}[a${i}]`);
  labels.push(`[a${i}]`);
  report.push(`${i}: ${d.toFixed(2)}s / slot ${slotSec.toFixed(2)}s -> tempo ${tempo.toFixed(2)}`);
}
filters.push(`[base]${labels.join('')}amix=inputs=${slots.length + 1}:normalize=0:duration=first[out]`);
const output = `public/voice-${lang}-${topic}-fit.mp3`;
await run(['-y', '-hide_banner', '-loglevel', 'error', ...inputs, '-filter_complex', filters.join(';'), '-map', '[out]', '-c:a', 'libmp3lame', '-b:a', '192k', '-ar', '44100', output]);
console.log(`Tayyor: ${output} (${sec}s, ${total} kadr)`);
for (const r of report) console.log('  ' + r);
