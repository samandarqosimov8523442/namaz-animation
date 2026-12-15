// Ramadan EN skriptini turli tillarga klon ovoz bilan yozib, asl vaqtlarga joylash.
// Manba: voice/ramadan-translations.json  { "<lang>": ["1-satr", "... 30 ta"] }
// Natija: public/voice-<lang>-ramadan.mp3
// Ishlatish: $env:SPEKO_API_KEY='...'; node scripts/build-ramadan-multilang.mjs --langs hi,id,ar
import {execFile} from 'node:child_process';
import {promises as fs} from 'node:fs';
import path from 'node:path';

const VOICE = '839f7c65-af92-47b1-8088-8524770ebad0';
const FPS = 30;
const FFMPEG = process.env.FFMPEG || 'C:/Users/UZLIDER/ffmpeg/ffmpeg-9.1-full_build/bin/ffmpeg.exe';
const FFPROBE = FFMPEG.replace(/ffmpeg\.exe$/i, 'ffprobe.exe');
const CODES = {
  ar: 'ar-SA', bn: 'bn-BD', de: 'de-DE', en: 'en-US', es: 'es-ES', fa: 'fa-IR', fr: 'fr-FR',
  hi: 'hi-IN', id: 'id-ID', it: 'it-IT', ja: 'ja-JP', ko: 'ko-KR', ms: 'ms-MY', nl: 'nl-NL',
  pa: 'pa-IN', pl: 'pl-PL', pt: 'pt-BR', ru: 'ru-RU', tr: 'tr-TR', uk: 'uk-UA', ur: 'ur-PK', uz: 'uz-UZ',
};

const arg = (n, d) => {
  const i = process.argv.indexOf(`--${n}`);
  return i >= 0 && process.argv[i + 1] !== undefined ? process.argv[i + 1] : d;
};
if (!process.env.SPEKO_API_KEY) throw new Error('SPEKO_API_KEY yo\'q');

const all = JSON.parse(await fs.readFile('voice/ramadan-translations.json', 'utf8'));
const langs = (arg('langs', Object.keys(all).join(',')) || '').split(',').map((s) => s.trim()).filter(Boolean);

const timing = await fs.readFile('src/ramadanEnTiming.ts', 'utf8');
const starts = [...timing.matchAll(/\{start: (\d+), end: (\d+)\}/g)].map((m) => Number(m[1]));
const totalFrames = Number(timing.match(/RAM_TOTAL = (\d+)/)[1]);
const totalSec = totalFrames / FPS;

for (const lang of langs) {
  const lines = all[lang];
  if (!lines || lines.length !== starts.length) {
    console.log(`${lang}: SKIP (${lines ? lines.length : 0} satr, ${starts.length} kerak)`);
    continue;
  }
  const code = CODES[lang] || lang;
  const voicesDir = `out/ramadan-${lang}-voice`;
  const scriptFile = `out/ramadan-${lang}-script.txt`;
  await fs.mkdir(voicesDir, {recursive: true});
  await fs.writeFile(scriptFile, lines.map((t, i) => `${i + 1} | ${t}`).join('\n') + '\n', 'utf8');
  console.log(`\n=== ${lang} (${code}) ===`);
  try {
    await runNode(['scripts/tts-speko.mjs', '--script', scriptFile, '--out', voicesDir, '--voice', VOICE, '--provider', 'cartesia', '--language', code, '--concurrency', '2']);
  } catch (e) {
    console.log(`${lang}: TTS FAIL ${String(e.stderr || e.message).split(/\r?\n/).filter((l) => l.includes('HTTP') || l.includes('Error')).slice(0, 2).join(' | ')}`);
    continue;
  }
  const entries = await fs.readdir(voicesDir);
  const clips = starts.map((_, i) => {
    const base = `voice-${String(i + 1).padStart(2, '0')}`;
    const f = entries.find((e) => e.startsWith(base + '.') && /\.(wav|mp3)$/i.test(e));
    return f ? path.join(voicesDir, f) : null;
  });
  const missing = clips.map((c, i) => (c ? null : i + 1)).filter(Boolean);
  if (missing.length) { console.log(`${lang}: yetishmayapti ${missing.join(', ')}`); continue; }
  const durations = [];
  for (const c of clips) durations.push(await durationOf(c));
  const inputs = ['-f', 'lavfi', '-t', totalSec.toFixed(3), '-i', 'anullsrc=r=44100:cl=stereo'];
  const filters = [`[0:a]atrim=0:${totalSec.toFixed(3)},asetpts=PTS-STARTPTS[base]`];
  clips.forEach((c, i) => {
    inputs.push('-i', c);
    const slotSec = ((i < starts.length - 1 ? starts[i + 1] : totalFrames) - starts[i]) / FPS;
    const tempo = Math.min(1.3, Math.max(1, durations[i] / Math.max(0.5, slotSec - 0.15)));
    const ms = Math.round((starts[i] / FPS) * 1000);
    const speed = tempo > 1.01 ? `atempo=${tempo.toFixed(3)},` : '';
    filters.push(`[${i + 1}:a]${speed}adelay=${ms}|${ms},volume=1.0[a${i}]`);
  });
  filters.push(`[base]${clips.map((_, i) => `[a${i}]`).join('')}amix=inputs=${clips.length + 1}:normalize=0:duration=first[out]`);
  const outFile = `public/voice-${lang}-ramadan.mp3`;
  await runFfmpeg(['-y', '-hide_banner', '-loglevel', 'error', ...inputs, '-filter_complex', filters.join(';'), '-map', '[out]', '-c:a', 'libmp3lame', '-b:a', '192k', '-ar', '44100', '-ac', '2', outFile]);
  console.log(`${lang}: OK -> ${outFile}`);
}

function runNode(args) {
  return new Promise((res, rej) => execFile(process.execPath, args, {windowsHide: true, maxBuffer: 64 * 1024 * 1024}, (e, so, se) => (e ? rej(Object.assign(e, {stderr: se})) : res({stdout: so}))));
}
function runFfmpeg(args) {
  return new Promise((res, rej) => execFile(FFMPEG, args, {windowsHide: true, maxBuffer: 64 * 1024 * 1024}, (e, so, se) => (e ? rej(Object.assign(e, {stderr: se})) : res({stdout: so}))));
}
async function durationOf(file) {
  const {stdout} = await new Promise((res, rej) => execFile(FFPROBE, ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file], (e, so, se) => (e ? rej(Object.assign(e, {stderr: se})) : res({stdout: so}))));
  return Number(String(stdout).trim());
}
