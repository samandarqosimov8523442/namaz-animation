// Ramadan EN master (video oqimi o'zgarmaydi) + har tilning klon ovozi -> out/ramadan-<lang>-1080p.mp4
// Ishlatish: node scripts/mux-ramadan-langs.mjs [--langs en,ar,fr] [--force] [--master out/ramadan-en-1920x1080.mp4]
// Video -c:v copy (qayta render YO'Q), ovoz AAC 192k. Har fayl ffprobe bilan tekshiriladi.
import {execFile} from 'node:child_process';
import {promises as fs} from 'node:fs';
import path from 'node:path';
import {promisify} from 'node:util';

const run = promisify(execFile);
const FFMPEG = process.env.FFMPEG || 'C:/Users/UZLIDER/ffmpeg/ffmpeg-9.1-full_build/bin/ffmpeg.exe';
const FFPROBE = FFMPEG.replace(/ffmpeg\.exe$/i, 'ffprobe.exe');

const arg = (n, d) => {
  const i = process.argv.indexOf(`--${n}`);
  return i >= 0 && process.argv[i + 1] !== undefined ? process.argv[i + 1] : d;
};
const flag = (n) => process.argv.includes(`--${n}`);

const master = arg('master', 'out/ramadan-en-1920x1080.mp4');
const force = flag('force');
const outDir = 'out';

if (!(await fs.stat(master).catch(() => null))) {
  console.error(`Master yo'q: ${master}`);
  console.error('Avval render tugashi kerak: out/ramadan-en-1920x1080.mp4');
  process.exit(1);
}

const probe = async (file) => {
  const {stdout} = await run(FFPROBE, [
    '-v', 'error', '-show_entries', 'format=duration:stream=codec_type,width,height',
    '-of', 'json', file,
  ]);
  const j = JSON.parse(stdout);
  return {
    duration: Number(j.format?.duration || 0),
    video: (j.streams || []).find((s) => s.codec_type === 'video'),
    audio: (j.streams || []).find((s) => s.codec_type === 'audio'),
  };
};

const masterMeta = await probe(master);
if (!masterMeta.video) throw new Error(`Masterda video oqim yo'q: ${master}`);
console.log(`Master: ${master} — ${masterMeta.duration.toFixed(1)} s, ${masterMeta.video.width}x${masterMeta.video.height}, ovoz: ${masterMeta.audio ? 'bor (almashtiriladi)' : "yo'q (qo'shiladi)"}`);

let langs = (arg('langs', '') || '').split(',').map((s) => s.trim()).filter(Boolean);
if (!langs.length) {
  const files = (await fs.readdir('public')).filter((f) => /^voice-[a-z]{2}-ramadan\.mp3$/.test(f));
  langs = files.map((f) => f.slice(6, 8)).sort();
}
if (!langs.length) throw new Error('Til topilmadi: public/voice-<lang>-ramadan.mp3 fayllari yo\'q');

const results = [];
for (const lang of langs) {
  const voice = `public/voice-${lang}-ramadan.mp3`;
  const out = path.join(outDir, `ramadan-${lang}-1080p.mp4`);
  const voiceMeta = await fs.stat(voice).catch(() => null);
  if (!voiceMeta) {
    results.push({lang, status: 'FAIL', reason: `ovoz yo'q: ${voice}`});
    console.log(`${lang}: FAIL — ovoz yo'q (${voice})`);
    continue;
  }
  if (!force && (await fs.stat(out).catch(() => null)) && (await probe(out)).duration > masterMeta.duration - 2) {
    const already = await probe(out);
    results.push({lang, status: 'SKIP', file: out, duration: already.duration, sizeMB: +((await fs.stat(out)).size / 1048576).toFixed(1)});
    console.log(`${lang}: SKIP — ${out} allaqachon tayyor (${already.duration.toFixed(1)} s)`);
    continue;
  }
  const voiceDur = (await probe(voice)).duration;
  const t0 = Date.now();
  try {
    const args = ['-y', '-hide_banner', '-loglevel', 'error', '-i', master, '-i', voice,
      '-map', '0:v:0', '-map', '1:a:0', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k',
      '-shortest', '-movflags', '+faststart', out];
    await run(FFMPEG, args, {maxBuffer: 1024 * 1024 * 32});
  } catch (e) {
    results.push({lang, status: 'FAIL', reason: String(e.stderr || e.message).slice(0, 200)});
    console.log(`${lang}: FAIL ffmpeg`);
    continue;
  }
  const meta = await probe(out);
  const sizeMB = +((await fs.stat(out)).size / 1048576).toFixed(1);
  const okAudio = Boolean(meta.audio);
  const okDur = Math.abs(meta.duration - Math.min(masterMeta.duration, voiceDur)) < 2.5;
  const status = okAudio && okDur ? 'OK' : 'CHECK';
  results.push({lang, status, file: out, duration: +meta.duration.toFixed(2), voiceSec: +voiceDur.toFixed(2), sizeMB, sec: +((Date.now() - t0) / 1000).toFixed(1)});
  console.log(`${lang}: ${status} -> ${out} (${meta.duration.toFixed(1)} s, ovoz ${voiceDur.toFixed(1)} s, ${sizeMB} MB, ${((Date.now() - t0) / 1000).toFixed(1)} s)`);
}

await fs.writeFile(path.join(outDir, 'ramadan-lang-variants.json'), JSON.stringify({master, generatedAt: new Date().toISOString(), results}, null, 2), 'utf8');
const ok = results.filter((r) => r.status === 'OK' || r.status === 'SKIP').length;
console.log(`\nJami: ${ok}/${results.length} tayyor. Hisobot: out/ramadan-lang-variants.json`);
