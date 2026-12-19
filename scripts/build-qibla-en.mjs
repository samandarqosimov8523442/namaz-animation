// «Qibla» EN ovozini yig'ish: 35 ta Chatterbox klip -> bitta mp3 + timing.
// Har klip sekinlashtiriladi (asosiy tempo 0.76), juda tez o'qilgan satrlar (eff > --maxwpm)
// yana biroz sekinlashtiriladi (atempo >= 0.60). Satrlar ketma-ket: LEAD -> klip -> GAP ... -> TAIL.
// Natija: public/voice-en-qibla.mp3, src/qiblaEnTiming.ts
// Ishlatish: node scripts/build-qibla-en.mjs [--tempo 0.76] [--maxwpm 165] [--clips out/qibla-en-voice]
import {execFile} from 'node:child_process';
import {existsSync, promises as fs} from 'node:fs';
import path from 'node:path';

const FPS = 30;
const COUNT = 35;
const LEAD = 30; // 1.00 s — sahna ochilib, ovoz boshlanadi
const GAP = 21; // 0.70 s — satrlar orasi
const TAIL = 120; // 4.00 s — CTA ushlab turiladi

const arg = (n, d) => {
  const i = process.argv.indexOf(`--${n}`);
  return i >= 0 && process.argv[i + 1] !== undefined ? process.argv[i + 1] : d;
};
const FFMPEG =
  process.env.FFMPEG ||
  ['C:/Users/UZLIDER/ffmpeg/ffmpeg-9.1-full_build/bin/ffmpeg.exe', 'node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe'].find((p) => existsSync(p)) ||
  'ffmpeg';
const FFPROBE = process.env.FFPROBE || FFMPEG.replace(/ffmpeg(\.exe)?$/i, 'ffprobe$1');

const TEMPO = Number(arg('tempo', '0.76'));
const MAX_WPM = Number(arg('maxwpm', '165'));
const CLIPS_DIR = arg('clips', 'out/qibla-en-voice');
const OUT_MP3 = arg('out', 'public/voice-en-qibla.mp3');
const TIMING = arg('timing', 'src/qiblaEnTiming.ts');

const clips = [];
const missing = [];
for (let i = 1; i <= COUNT; i++) {
  const f = path.join(CLIPS_DIR, `voice-${String(i).padStart(2, '0')}.wav`);
  if (existsSync(f)) clips.push(f);
  else missing.push(i);
}
if (missing.length) {
  console.error(`YETISHMAYAPTI: ${missing.length} ta klip yo'q -> ${missing.join(', ')}`);
  process.exit(1);
}

const durSec = [];
for (const c of clips) durSec.push(await durationOf(c));
// So'z soni (agar voice/qibla-en.json bo'lsa) — tez o'qilgan satrlarni aniqlash uchun
let scriptWords = null;
try {
  scriptWords = JSON.parse(await fs.readFile('voice/qibla-en.json', 'utf8')).en;
} catch {}
const tempoOf = durSec.map((d, i) => {
  let t = TEMPO;
  const txt = scriptWords && scriptWords[i];
  if (txt) {
    const wpm = (txt.trim().split(/\s+/).length / d) * 60 * t;
    if (wpm > MAX_WPM) t = Math.max(0.6, t * (MAX_WPM / wpm));
  }
  return t;
});
const eff = durSec.map((d, i) => d / tempoOf[i]);

const lines = [];
let cursor = LEAD;
for (let i = 0; i < COUNT; i++) {
  const durFrames = Math.max(1, Math.round(eff[i] * FPS));
  lines.push({start: cursor, end: cursor + durFrames});
  cursor += durFrames + GAP;
}
const lastEnd = lines[COUNT - 1].end;
const TOTAL = lastEnd + TAIL;
const totalSec = TOTAL / FPS;

// 1) timing fayli
const timingSrc = `// Avtomatik yaratildi: scripts/build-qibla-en.mjs — qo'lda tahrirlamang.
// Ovoz: ${COUNT} satr (Chatterbox en), tempo ${TEMPO}x (tez satrlar ${Math.min(...tempoOf).toFixed(2)}x gacha), lead ${LEAD} kadr, gap ${GAP} kadr, tail ${TAIL} kadr.
export const QIBLA_TOTAL = ${TOTAL};
export const QIBLA_LINES = [
${lines.map((l) => `  {start: ${l.start}, end: ${l.end}},`).join('\n')}
];
`;
await fs.writeFile(TIMING, timingSrc, 'utf8');

// 2) ffmpeg miksing
const inputs = ['-f', 'lavfi', '-t', totalSec.toFixed(3), '-i', 'anullsrc=r=44100:cl=stereo'];
const filters = [`[0:a]atrim=0:${totalSec.toFixed(3)},asetpts=PTS-STARTPTS[base]`];
clips.forEach((c, i) => {
  inputs.push('-i', c);
  const ms = Math.round((lines[i].start / FPS) * 1000);
  filters.push(`[${i + 1}:a]atempo=${tempoOf[i].toFixed(3)},volume=0.86,adelay=${ms}|${ms}[a${i}]`);
});
filters.push(
  `[base]${clips.map((_, i) => `[a${i}]`).join('')}amix=inputs=${clips.length + 1}:normalize=0:duration=first,loudnorm=I=-16:TP=-1.5:LRA=11[out]`,
);
await fs.mkdir(path.dirname(OUT_MP3), {recursive: true});
await run(FFMPEG, ['-y', '-hide_banner', '-loglevel', 'error', ...inputs, '-filter_complex', filters.join(';'), '-map', '[out]', '-c:a', 'libmp3lame', '-b:a', '192k', '-ar', '44100', '-ac', '2', OUT_MP3]);

const size = (await fs.stat(OUT_MP3)).size;
const audioSec = eff.reduce((a, b) => a + b, 0);
console.log(`OK: ${OUT_MP3} (${(size / 1048576).toFixed(2)} MB)`);
console.log(`TOTAL=${TOTAL} frames = ${totalSec.toFixed(1)} s (${Math.floor(totalSec / 60)}:${String(Math.round(totalSec % 60)).padStart(2, '0')})`);
console.log(`ovoz: ${audioSec.toFixed(1)} s (xom ${durSec.reduce((a, b) => a + b, 0).toFixed(1)} s @ tempo ${TEMPO}, min ${Math.min(...tempoOf).toFixed(3)}), eng uzun klip ${Math.max(...eff).toFixed(1)} s, eng qisqa ${Math.min(...eff).toFixed(1)} s`);
console.log(`sekinlashtirilgan satrlar: ${tempoOf.map((t, i) => (t < TEMPO - 0.001 ? `${i + 1}:${t.toFixed(2)}` : '')).filter(Boolean).join(', ') || 'yo\u2019q'}`);
console.log(`timing: ${TIMING}`);

function run(bin, args) {
  return new Promise((res, rej) =>
    execFile(bin, args, {windowsHide: true, maxBuffer: 64 * 1024 * 1024}, (e, so, se) => (e ? rej(Object.assign(e, {stderr: se})) : res({stdout: so}))),
  );
}
async function durationOf(file) {
  const {stdout} = await run(FFPROBE, ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file]);
  return Number(String(stdout).trim());
}
