// Forscha (edge TTS) "namoz" kliplarini yasaydi - klon fors tilini qo'llamagani uchun.
import {EdgeTTS} from '@andresaya/edge-tts';
import {promises as fs} from 'node:fs';

const LINES = [
  'نماز نمی‌خوانی؟ تأخیر می‌اندازی؟ این درباره نماز است.',
  'نماز. نخستین چیزی که روز قیامت از آن می‌پرسند.',
  'خدا به تو نیاز ندارد. تو به او نیاز داری.',
  'پیامبر فرمود: نماز نور است.',
  'نماز چک‌لیست نیست. دیدار با پروردگارت است، پنج بار در روز.',
  'از یکی شروع کن. حتی اگر سال‌ها از دست داده باشی.',
  'فکر نکن دیر شده. در همیشه باز است.',
  'بایست. بگو: الله اکبر. ذخیره و به اشتراک بگذار.',
];
const out = 'out/namoz-fa-edge';
await fs.mkdir(out, {recursive: true});
const tts = new EdgeTTS();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
for (let i = 0; i < LINES.length; i++) {
  const file = `${out}/voice-${String(i).padStart(2, '0')}.mp3`;
  try { await fs.access(file); continue; } catch {}
  let done = false;
  for (let attempt = 1; attempt <= 4 && !done; attempt++) {
    try {
      await tts.synthesize(LINES[i], 'fa-IR-FaridNeural', {rate: '+0%'});
      await tts.toFile(file);
      done = true;
      console.log(`saved ${file}`);
    } catch (e) {
      console.log(`  ${i} attempt ${attempt} failed: ${e.message}`);
      await sleep(attempt * 6000);
    }
  }
  if (!done) { console.log(`GIVE UP ${i}`); break; }
  await sleep(1500);
}
