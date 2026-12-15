// "Yuking yengillashadi" ovozi ustiga sokin fon musiqasi va jiringlash qo'shadi.
// 1) Node bilan pad-akant (AmвЂ“FвЂ“CвЂ“G) + cuts joylariga bell ohanglari generatsiya qiladi (music.wav);
// 2) ffmpeg bilan ovoz + musiqa aralashtiradi, loudnorm qiladi -> public/voice-ru-names-90-mix.mp3.
import {execFile} from 'node:child_process';
import {promises as fs} from 'node:fs';
import path from 'node:path';

const FFMPEG = 'C:/Users/UZLIDER/.config/opencode/video-studio/node_modules/ffmpeg-static/ffmpeg.exe';
const run = (args) => new Promise((resolve, reject) => {
  execFile(FFMPEG, args, {windowsHide: true, maxBuffer: 64 * 1024 * 1024}, (err, stdout, stderr) => {
    if (err) reject(Object.assign(err, {stderr}));
    else resolve({stdout, stderr});
  });
});

// Kesimlar (soniya) вЂ” names90Timing.ts bilan sinxron bo'lishi uchun fayldan o'qiladi
const timing = await fs.readFile('src/names90Timing.ts', 'utf8');
const cutsFrames = (timing.match(/NM90_CUTS = \[([^\]]+)\]/)?.[1] ?? '').split(',').map((v) => Number(v.trim())).filter(Number.isFinite);
const totalFrames = Number(timing.match(/NM90_TOTAL = (\d+)/)?.[1] ?? 1856);
const DURATION = totalFrames / 30;
const bellTimes = cutsFrames.slice(1).map((f) => f / 30);
console.log(`Davomiylik: ${DURATION.toFixed(1)}s, bell vaqtlar: ${bellTimes.map((t) => t.toFixed(1)).join(', ')}`);

const SR = 44100;
const samples = new Float32Array(Math.ceil(DURATION * SR));
const CHORDS = [
  [110.0, 130.81, 164.81, 220.0],        // Am
  [87.31, 110.0, 130.81, 174.61],        // F
  [98.0, 123.47, 146.83, 196.0],         // G
  [130.81, 164.81, 196.0, 261.63],       // C
];
const SEG = DURATION / 24;
const smooth = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };

const chordVal = (idx, t) => {
  const chord = CHORDS[idx % CHORDS.length];
  let v = 0;
  for (let c = 0; c < chord.length; c++) {
    const f = chord[c];
    const trem = 0.85 + 0.15 * Math.sin(2 * Math.PI * 0.07 * t + c);
    v += (Math.sin(2 * Math.PI * f * t) + 0.35 * Math.sin(4 * Math.PI * f * t) + 0.12 * Math.sin(6 * Math.PI * f * t)) * trem;
  }
  return v / 4;
};

for (let s = 0; s < samples.length; s++) {
  const t = s / SR;
  const seg = Math.min(23, Math.floor(t / SEG));
  const local = (t - seg * SEG) / SEG;
  const fadeIn = smooth(local / 0.12);
  const fadeOut = 1 - smooth((local - 0.95) / 0.05);
  const env = Math.min(fadeIn, fadeOut);
  const cross = smooth((local - 0.8) / 0.2);
  let v = chordVal(seg, t) * (1 - cross) + chordVal(seg + 1, t) * cross;
  v = v * env * 0.5;
  // Sekin "nafas" вЂ” butun trek bo'ylab yumshoq o'zgarish
  v *= 0.85 + 0.15 * Math.sin(2 * Math.PI * 0.05 * t);
  samples[s] = v;
}

// Bell ohanglari + whoosh: har kesimda pentatonik nota va havo shovqini
const NOTES = [523.25, 587.33, 659.25, 783.99, 880.0, 783.99, 659.25];
let seed = 1234567;
const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
bellTimes.forEach((bt, idx) => {
  const f = NOTES[idx % NOTES.length];
  const start = Math.floor((bt + 0.15) * SR);
  const len = Math.floor(1.6 * SR);
  for (let i = 0; i < len && start + i < samples.length; i++) {
    const t = i / SR;
    const dec = Math.exp(-t * 3.2);
    samples[start + i] += (Math.sin(2 * Math.PI * f * t) * 0.5 + Math.sin(4 * Math.PI * f * t) * 0.18) * dec * 0.22;
  }
  // Whoosh: kesimdan biroz oldin boshlanadigan yumshoq shovqin to'lqini
  const wStart = Math.floor(Math.max(0, bt - 0.12) * SR);
  const wLen = Math.floor(0.55 * SR);
  let lp = 0;
  for (let i = 0; i < wLen && wStart + i < samples.length; i++) {
    const t = i / SR;
    const env = Math.sin(Math.PI * Math.min(1, t / 0.55));
    lp += 0.12 * ((rnd() * 2 - 1) - lp);
    samples[wStart + i] += lp * env * 0.35;
  }
});

// PCM16 WAV yozish
const dataSize = samples.length * 2;
const buf = Buffer.alloc(44 + dataSize);
buf.write('RIFF', 0); buf.writeUInt32LE(36 + dataSize, 4); buf.write('WAVE', 8);
buf.write('fmt ', 12); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(1, 22);
buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 2, 28); buf.writeUInt16LE(2, 32); buf.writeUInt16LE(16, 34);
buf.write('data', 36); buf.writeUInt32LE(dataSize, 40);
for (let i = 0; i < samples.length; i++) {
  const v = Math.max(-1, Math.min(1, samples[i]));
  buf.writeInt16LE(Math.round(v * 32767), 44 + i * 2);
}
const musicPath = path.resolve('out/ru-names-90/music.wav');
await fs.mkdir(path.dirname(musicPath), {recursive: true});
await fs.writeFile(musicPath, buf);
console.log(`Musiqa yozildi: ${musicPath} (${(buf.length / 1024 / 1024).toFixed(1)} MB)`);

const voicePath = path.resolve('public/voice-ru-names-90.mp3');
try { await fs.access(voicePath); } catch { throw new Error(`Avval assemble-ru-mother ni ishga tushiring: ${voicePath} topilmadi`); }
const outPath = path.resolve('public/voice-ru-names-90-mix.mp3');
await run([
  '-y', '-hide_banner', '-loglevel', 'error',
  '-i', voicePath,
  '-i', musicPath,
  '-filter_complex',
  '[1:a]volume=0.45[music];[0:a]volume=1.15[voice];[voice][music]amix=inputs=2:normalize=0:duration=first[mixed];[mixed]loudnorm=I=-14:TP=-1.2:LRA=11,alimiter=limit=0.92[out]',
  '-map', '[out]', '-c:a', 'libmp3lame', '-b:a', '192k', '-ar', '44100', '-ac', '2', outPath,
]);
console.log(`Aralash tayyor: ${outPath}`);


