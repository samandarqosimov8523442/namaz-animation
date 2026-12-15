// node tools/edge-synth.mjs --script <NN|text file> --out <dir> --voice <edge voice>
// Edge TTS bilan klip ovozlarini yasaydi: out/voice-NN.wav
import {EdgeTTS} from '@andresaya/edge-tts';
import {execFile} from 'node:child_process';
import {promises as fs} from 'node:fs';
import path from 'node:path';

const FFMPEG = 'C:/Users/UZLIDER/.config/opencode/video-studio/node_modules/ffmpeg-static/ffmpeg.exe';
const argv = process.argv.slice(2);
const arg = (n) => { const i = argv.indexOf(n); return i >= 0 ? argv[i + 1] : ''; };
const scriptFile = path.resolve(arg('--script'));
const outDir = path.resolve(arg('--out'));
const voice = arg('--voice');
if (!scriptFile || !outDir || !voice) throw new Error('--script --out --voice kerak');
const root = 'C:/Users/UZLIDER/.config/opencode/namaz-animation';
process.chdir(root);

const lines = (await fs.readFile(scriptFile, 'utf8')).split(/\r?\n/)
  .map((l) => l.trim()).filter((l) => l && !l.startsWith('#'))
  .map((l) => l.replace(/^\d+\s*\|\s*/, ''));
await fs.mkdir(outDir, {recursive: true});
const tts = new EdgeTTS();
const run = (args) => new Promise((res, rej) => execFile(FFMPEG, args, {windowsHide: true}, (e) => e ? rej(e) : res()));
for (let n = 0; n < lines.length; n++) {
  const nn = String(n + 1).padStart(2, '0');
  const wav = path.join(outDir, `voice-${nn}.wav`);
  try { await fs.access(wav); console.log(`${nn}: bor, skip`); continue; } catch {}
  const mp3 = path.join(outDir, `raw-${nn}.mp3`);
  await tts.synthesize(lines[n], voice, {rate: '+0%'});
  await tts.toFile(mp3);
  await run(['-y', '-hide_banner', '-loglevel', 'error', '-i', mp3, '-ar', '44100', '-ac', '1', wav]);
  await fs.unlink(mp3).catch(() => {});
  console.log(`${nn}: tayyor`);
}
console.log('DONE');
