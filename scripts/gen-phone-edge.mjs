// Edge TTS bilan <lang> klip ovozlarini yasaydi (Cartesia qo'llamagan tillar uchun).
//   node scripts/gen-phone-edge.mjs --lang fa
// Chiqish: out/phone-<lang>/voice-XX.wav (fit-lang.mjs kutadigan nom)
import {EdgeTTS} from '@andresaya/edge-tts';
import {execFile} from 'node:child_process';
import {promises as fs} from 'node:fs';
import path from 'node:path';

const FFMPEG = 'C:/Users/UZLIDER/.config/opencode/video-studio/node_modules/ffmpeg-static/ffmpeg.exe';
const VOICE = {fa: 'fa-IR-FaridNeural', ha: 'ha-NG-AbeoNeural'};
const argv = process.argv.slice(2);
const i = argv.indexOf('--lang');
const lang = i >= 0 ? argv[i + 1] : '';
if (!VOICE[lang]) throw new Error('--lang fa|ha kerak');

const scriptFile = path.resolve(`voice/script-phone-${lang}.txt`);
const lines = (await fs.readFile(scriptFile, 'utf8')).split(/\r?\n/)
  .map((l) => l.trim()).filter((l) => l && !l.startsWith('#'))
  .map((l) => l.replace(/^\d+\s*\|\s*/, ''));
console.log(`${lang}: ${lines.length} satr, ovoz ${VOICE[lang]}`);

const dir = path.resolve(`out/phone-${lang}`);
await fs.mkdir(dir, {recursive: true});
const tts = new EdgeTTS();
const run = (args) => new Promise((resolve, reject) => execFile(FFMPEG, args, {windowsHide: true}, (e) => e ? reject(e) : resolve()));

for (let n = 0; n < lines.length; n++) {
  const nn = String(n + 1).padStart(2, '0');
  const wav = path.join(dir, `voice-${nn}.wav`);
  try { await fs.access(wav); console.log(`${nn}: bor, skip`); continue; } catch {}
  const mp3 = path.join(dir, `raw-${nn}.mp3`);
  await tts.synthesize(lines[n], VOICE[lang], {rate: '+0%'});
  await tts.toFile(mp3);
  await run(['-y', '-hide_banner', '-loglevel', 'error', '-i', mp3, '-ar', '44100', '-ac', '1', wav]);
  console.log(`${nn}: tayyor`);
}
console.log('DONE');
