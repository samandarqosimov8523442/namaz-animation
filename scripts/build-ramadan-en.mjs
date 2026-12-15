// Ramadan EN: TTS (Edge) per line -> absolute-time audio mix -> timing TS.
// Usage: node scripts/build-ramadan-en.mjs
import {EdgeTTS} from '@andresaya/edge-tts';
import {execFile} from 'node:child_process';
import {promises as fs} from 'node:fs';
import path from 'node:path';

const VOICE = process.env.EDGE_VOICE || 'en-GB-RyanNeural';
const FPS = 30;
const FFMPEG = process.env.FFMPEG || 'C:/Users/UZLIDER/ffmpeg/ffmpeg-9.1-full_build/bin/ffmpeg.exe';
const SCRIPT = 'voice/script-ramadan-en.txt';
const CUES = 'out/ramadan-ru-cues.json';
const CLIPS = 'out/ramadan-en-voice';
const OUT_MP3 = 'public/voice-en-ramadan.mp3';
const TIMING = 'src/ramadanEnTiming.ts';

// Script line NN covers cue indexes [from, to] (1-based, inclusive).
const MAP = {
  1: [1, 6], 2: [7, 7], 3: [8, 15], 4: [16, 18], 5: [19, 21], 6: [22, 24],
  7: [25, 26], 8: [27, 28], 9: [28, 31], 10: [30, 31], 11: [32, 34], 12: [35, 35],
  13: [36, 39], 14: [40, 44], 15: [45, 48], 16: [49, 51], 17: [52, 54], 18: [55, 56],
  19: [56, 57], 20: [58, 59], 21: [60, 60], 22: [61, 63], 23: [63, 67], 24: [67, 71],
  25: [72, 72], 26: [73, 75], 27: [76, 79], 28: [80, 82], 29: [83, 86], 30: [86, 88],
};

await fs.mkdir(CLIPS, {recursive: true});

const cues = JSON.parse((await fs.readFile(CUES, 'utf8')).replace(/^\uFEFF/, ''));
const lines = (await fs.readFile(SCRIPT, 'utf8'))
  .split(/\r?\n/)
  .map((l) => l.trim())
  .filter((l) => l && !l.startsWith('#'))
  .map((l) => {
    const m = l.match(/^(\d+)\s*\|\s*(.+)$/);
    if (!m) throw new Error(`Format xato: ${l.slice(0, 60)}`);
    return {id: Number(m[1]), text: m[2].trim()};
  });

const tts = new EdgeTTS();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const spans = [];
for (const {id, text} of lines) {
  const [a, b] = MAP[id] ?? [id, id];
  const startMs = cues[a - 1].startMs;
  const endMs = cues[b - 1].endMs;
  const file = path.resolve(`${CLIPS}/voice-${String(id).padStart(2, '0')}.mp3`);
  try {
    await fs.access(file);
    console.log(`voice-${id}: bor, o'tkazib yuborildi`);
  } catch {
    let ok = false;
    for (let attempt = 1; attempt <= 6 && !ok; attempt++) {
      try {
        await tts.synthesize(text, VOICE, {rate: '+0%'});
        await tts.toFile(file);
        ok = true;
      } catch (e) {
        console.log(`voice-${id}: urinish ${attempt} xato (${String(e.message).slice(0, 60)})`);
        await sleep(Math.min(60000, 8000 * attempt));
      }
    }
    if (!ok) throw new Error(`voice-${id}: 6 urinishdan keyin ham bo'lmadi`);
    console.log(`voice-${id}.mp3`);
    await sleep(1500);
  }
  spans.push({id, startMs, endMs, file});
}

const totalMs = cues.at(-1).endMs;
const totalSec = (totalMs / 1000).toFixed(3);
const inputs = ['-f', 'lavfi', '-t', totalSec, '-i', 'anullsrc=r=44100:cl=stereo'];
const filters = [`[0:a]atrim=0:${totalSec},asetpts=PTS-STARTPTS[base]`];
spans.forEach((s, i) => {
  inputs.push('-i', s.file);
  filters.push(`[${i + 1}:a]adelay=${s.startMs}|${s.startMs},volume=1.0[a${i}]`);
});
filters.push(`[base]${spans.map((_, i) => `[a${i}]`).join('')}amix=inputs=${spans.length + 1}:normalize=0:duration=first[out]`);

await run([
  '-y', '-hide_banner', '-loglevel', 'error',
  ...inputs,
  '-filter_complex', filters.join(';'),
  '-map', '[out]', '-c:a', 'libmp3lame', '-b:a', '192k', '-ar', '44100', '-ac', '2', OUT_MP3,
]);

const totalFrames = Math.round((totalMs / 1000) * FPS);
const ts = `// Avtomatik: scripts/build-ramadan-en.mjs
// Har satr uchun boshlanish/tugash kadri (${FPS} fps).
export const RAM_TOTAL = ${totalFrames};
export const RAM_LINES = [
${spans.map((s) => `  {start: ${Math.round((s.startMs / 1000) * FPS)}, end: ${Math.round((s.endMs / 1000) * FPS)}},`).join('\n')}
];
`;
await fs.writeFile(TIMING, ts, 'utf8');
console.log(`\nAudio: ${OUT_MP3}`);
console.log(`Timing: ${TIMING}, jami ${totalFrames} kadr = ${(totalFrames / FPS).toFixed(1)} s`);

function run(argv) {
  return new Promise((resolve, reject) => {
    execFile(FFMPEG, argv, {windowsHide: true, maxBuffer: 64 * 1024 * 1024}, (error, stdout, stderr) => {
      if (error) reject(Object.assign(error, {stderr}));
      else resolve({stdout, stderr});
    });
  });
}
