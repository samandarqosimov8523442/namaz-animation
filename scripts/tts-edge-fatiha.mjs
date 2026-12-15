// Inglizcha «Al-Fatiha» ovozi: Edge TTS (bepul) -> out/en-fatiha/voice-NN.mp3
// Ishlatish: node scripts/tts-edge-fatiha.mjs
import {EdgeTTS} from '@andresaya/edge-tts';
import {promises as fs} from 'node:fs';
import path from 'node:path';

const VOICE = process.env.EDGE_VOICE || 'en-GB-RyanNeural';
const dir = 'out/en-fatiha';
await fs.mkdir(dir, {recursive: true});

const src = await fs.readFile('voice/script-fatiha-en.txt', 'utf8');
const lines = src
  .split(/\r?\n/)
  .map((l) => l.trim())
  .filter((l) => l && !l.startsWith('#'))
  .map((l) => {
    const m = l.match(/^(\d+)\s*\|\s*(.+)$/);
    if (!m) throw new Error(`Format xato: ${l.slice(0, 50)}`);
    return {id: m[1], text: m[2].trim()};
  });

const tts = new EdgeTTS();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
for (const {id, text} of lines) {
  const file = path.resolve(`${dir}/voice-${id}.mp3`);
  try {
    await fs.access(file);
    console.log(`voice-${id}: bor, o'tkazib yuborildi`);
    continue;
  } catch {}
  let ok = false;
  for (let attempt = 1; attempt <= 6 && !ok; attempt++) {
    try {
      await tts.synthesize(text, VOICE, {rate: '+0%'});
      await tts.toFile(file);
      ok = true;
    } catch (e) {
      console.log(`voice-${id}: urinish ${attempt} xato (${String(e.message).slice(0, 60)}) - kutish...`);
      await sleep(Math.min(60000, 8000 * attempt));
    }
  }
  if (!ok) throw new Error(`voice-${id}: 6 urinishdan keyin ham bo'lmadi`);
  console.log(`voice-${id}.mp3`);
  await sleep(1500);
}
console.log(`Tayyor: ${lines.length} klip (${VOICE}) -> ${dir}`);
