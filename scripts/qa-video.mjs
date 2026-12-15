// QA-проверка готового вертикального видео: контейнер, кадры, звук, чёрные/зависшие
// участки, стиллы на каждом кате и контактный лист для визуального критика.
// Запуск:
//   node scripts/qa-video.mjs --video out/names30-ru-1080x1920.mp4 \
//     --timing src/names30Timing.ts --prefix NM30 --out out/qa/names30
import {execFile} from 'node:child_process';
import {promises as fs} from 'node:fs';
import path from 'node:path';

const FFMPEG = 'C:/Users/UZLIDER/.config/opencode/video-studio/node_modules/ffmpeg-static/ffmpeg.exe';

const argv = process.argv.slice(2);
const arg = (name, def = '') => {
  const i = argv.indexOf(name);
  return i >= 0 && argv[i + 1] ? argv[i + 1] : def;
};
const has = (name) => argv.includes(name);

const video = path.resolve(arg('--video'));
const timingPath = arg('--timing') ? path.resolve(arg('--timing')) : null;
const prefix = arg('--prefix');
const fps = Number(arg('--fps', '30'));
const expectedW = Number(arg('--width', '1080'));
const expectedH = Number(arg('--height', '1920'));
const outDir = path.resolve(arg('--out', `out/qa/${path.basename(video).replace(/\.mp4$/i, '')}`));

const checks = [];
const add = (level, id, message, detail = '') => checks.push({level, id, message, detail});

const run = (args, timeoutMs = 480000) => new Promise((resolve) => {
  execFile(FFMPEG, ['-y', '-nostdin', ...args], {windowsHide: true, maxBuffer: 256 * 1024 * 1024, timeout: timeoutMs}, (err, stdout, stderr) => {
    if (err && err.killed) console.log(`[qa] ffmpeg timeout after ${Math.round(timeoutMs / 1000)}s: ${args.slice(-3).join(' ')}`);
    resolve({code: err ? (typeof err.code === 'number' ? err.code : 1) : 0, stdout: stdout ?? '', stderr: stderr ?? ''});
  });
});

const fmtTime = (s) => {
  const m = Math.floor(s / 60);
  const r = (s % 60).toFixed(2).padStart(5, '0');
  return `${m}:${r}`;
};

const mergeRanges = (ranges, gap = 0.15) => {
  const sorted = ranges.slice().sort((a, b) => a[0] - b[0]);
  const out = [];
  for (const [s, e] of sorted) {
    const last = out[out.length - 1];
    if (last && s - last[1] <= gap) last[1] = Math.max(last[1], e);
    else out.push([s, e]);
  }
  return out;
};

if (!(await fs.stat(video).catch(() => null))) {
  console.error(`Нет файла: ${video}`);
  process.exit(2);
}
await fs.mkdir(outDir, {recursive: true});
// Старые кадры удаляются: иначе при сбое ffmpeg отчёт показывал бы прошлый рендер
for (const f of await fs.readdir(outDir)) if (/^(still-\d+\.jpg|sheet\.png)$/.test(f)) await fs.rm(path.join(outDir, f));
const base = path.basename(video);
const stat = await fs.stat(video);
add('info', 'file', `Файл: ${base}`, `${(stat.size / 1048576).toFixed(2)} МБ`);

// ——— 1. Контейнер и потоки ———
console.log('[qa] probe');
const probe = await run(['-hide_banner', '-i', video], 90000);
const info = probe.stderr;
const dMatch = info.match(/Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)/);
const duration = dMatch ? Number(dMatch[1]) * 3600 + Number(dMatch[2]) * 60 + Number(dMatch[3]) : 0;
const vLine = info.split(/\r?\n/).find((l) => l.includes('Video:')) ?? '';
const aLine = info.split(/\r?\n/).find((l) => l.includes('Audio:')) ?? '';
const dims = vLine.match(/(\d{2,5})x(\d{2,5})/);
const vFps = vLine.match(/([\d.]+)\s+fps/);
const vCodec = vLine.match(/Video:\s*([a-z0-9_]+)/i)?.[1] ?? '';
const aCodec = aLine.match(/Audio:\s*([a-z0-9_]+)/i)?.[1] ?? '';
const sampleRate = aLine.match(/(\d+)\s*Hz/)?.[1] ?? '';
const channels = aLine.match(/Hz,\s*([^,]+)/)?.[1]?.trim() ?? '';
const brMatch = info.match(/bitrate:\s*(\d+)\s*kb\/s/);

if (!duration) add('error', 'duration', 'Не удалось определить длительность');
if (!vLine) add('error', 'video', 'Нет видеопотока');
else {
  const [w, h] = dims ? [Number(dims[1]), Number(dims[2])] : [0, 0];
  if (w !== expectedW || h !== expectedH) add('error', 'resolution', `Размер ${w}x${h}, ожидался ${expectedW}x${expectedH}`);
  if (!vFps || Math.abs(Number(vFps[1]) - fps) > 0.01) add('error', 'fps', `FPS ${vFps?.[1] ?? '?'}, ожидался ${fps}`);
  add('ok', 'video', `Видео: ${vCodec} ${w}x${h} @ ${vFps?.[1] ?? '?'} fps`);
}
if (!aLine) add('error', 'audio', 'Нет аудиопотока');
else add('ok', 'audio', `Звук: ${aCodec} ${sampleRate} Hz ${channels}`);

const bitrate = brMatch ? Number(brMatch[1]) : 0;
if (bitrate && bitrate < 1500) add('warn', 'bitrate', `Низкий битрейт: ${bitrate} kb/s`);
else if (bitrate) add('ok', 'bitrate', `Битрейт: ${bitrate} kb/s`);

// ——— 2. Тайминг ———
let cuts = [];
let totalFrames = 0;
if (timingPath && prefix) {
  const src = await fs.readFile(timingPath, 'utf8');
  const cutsRaw = src.match(new RegExp(`${prefix}_CUTS\\s*=\\s*\\[([^\\]]+)\\]`))?.[1] ?? '';
  cuts = cutsRaw.split(',').map((v) => Number(v.trim())).filter(Number.isFinite);
  totalFrames = Number(src.match(new RegExp(`${prefix}_TOTAL\\s*=\\s*(\\d+)`))?.[1] ?? 0);
  if (!totalFrames) add('error', 'timing', `В ${path.basename(timingPath)} нет ${prefix}_TOTAL`);
  else {
    const expected = totalFrames / fps;
    const delta = Math.abs(duration - expected);
    if (delta > 0.5) add('error', 'duration', `Длительность ${duration.toFixed(2)}s, по таймингу ${expected.toFixed(2)}s (Δ ${delta.toFixed(2)}s)`);
    else add('ok', 'duration', `Длительность ${fmtTime(duration)} совпадает с таймингом (${totalFrames} кадров)`);
  }
  add('info', 'scenes', `Сцен по таймингу: ${cuts.length}`);
} else {
  add('info', 'duration', `Длительность: ${fmtTime(duration)}`);
}

// ——— 3. Громкость и тишина ———
console.log('[qa] loudness');
const audioPass = await run(['-hide_banner', '-nostats', '-i', video, '-map', '0:a:0', '-af', 'ebur128=peak=true,silencedetect=noise=-45dB:d=3', '-f', 'null', '-']);
const loudMatches = [...audioPass.stderr.matchAll(/I:\s*(-?[\d.]+)\s*LUFS/g)];
const peakMatches = [...audioPass.stderr.matchAll(/Peak:\s*(-?[\d.]+)\s*dBFS/g)];
const lraMatches = [...audioPass.stderr.matchAll(/LRA:\s*(-?[\d.]+)\s*LU/g)];
const loud = loudMatches.length ? loudMatches[loudMatches.length - 1] : null;
const peak = peakMatches.length ? peakMatches[peakMatches.length - 1] : null;
const lra = lraMatches.length ? lraMatches[lraMatches.length - 1] : null;
if (loud) {
  const i = Number(loud[1]);
  const p = peak ? Number(peak[1]) : 0;
  const l = lra ? Number(lra[1]) : 0;
  add('info', 'loudness', `Громкость: I=${i} LUFS, LRA=${l} LU, peak=${p} dBFS`);
  if (i < -17 || i > -11.5) add('warn', 'loudness', `Интегральная громкость ${i} LUFS вне цели −14…−15`);
  if (p > -0.3) add('error', 'clipping', `Пик ${p} dBFS — риск клиппинга`);
  if (p < -6) add('warn', 'quiet', `Пик ${p} dBFS — звук тихий`);
} else if (aLine) add('warn', 'loudness', 'Не удалось измерить громкость');

const silences = [];
for (const m of audioPass.stderr.matchAll(/silence_start:\s*(-?[\d.]+)[\s\S]*?silence_end:\s*(-?[\d.]+)/g)) silences.push([Number(m[1]), Number(m[2])]);
const longSil = mergeRanges(silences).filter(([s, e]) => e - s > 3);
for (const [s, e] of longSil) add('warn', 'silence', `Тишина ${fmtTime(s)}–${fmtTime(e)} (${(e - s).toFixed(1)}s)`);

// ——— 4. Чёрные и зависшие кадры ———
console.log('[qa] black/freeze');
const motionPass = await run(['-hide_banner', '-nostats', '-i', video, '-an', '-vf', 'scale=270:480,blackdetect=d=0.12:pix_th=0.12,freezedetect=n=0.002:d=2', '-f', 'null', '-']);
const blacks = [];
for (const m of motionPass.stderr.matchAll(/black_start:\s*([\d.]+)\s+black_end:\s*([\d.]+)/g)) blacks.push([Number(m[1]), Number(m[2])]);
const blackRanges = mergeRanges(blacks);
for (const [s, e] of blackRanges) {
  if (e - s > 0.35) add('error', 'black', `Чёрный кадр ${fmtTime(s)}–${fmtTime(e)} (${(e - s).toFixed(2)}s)`);
  else add('warn', 'black', `Короткое затемнение ${fmtTime(s)}–${fmtTime(e)}`);
}
if (!blackRanges.length) add('ok', 'black', 'Чёрных кадров нет');

const freezes = [];
for (const m of motionPass.stderr.matchAll(/freeze_start:\s*([\d.]+)/g)) freezes.push(Number(m[1]));
for (const s of freezes) add('warn', 'freeze', `Возможный статичный кадр с ${fmtTime(s)}`);
if (!freezes.length) add('ok', 'freeze', 'Зависших кадров нет');

// ——— 5. Стиллы на катах ———
const stills = [];
console.log(`[qa] stills ${cuts.length || 12}`);
const times = cuts.length
  ? cuts.map((c, i) => {
      const next = i + 1 < cuts.length ? cuts[i + 1] : totalFrames || c + 90;
      const slot = Math.max(40, next - c);
      return {t: Math.min(Math.max((c + Math.min(70, slot * 0.45)) / fps, 0), Math.max(0, duration - 0.15)), label: `#${i}`};
    })
  : Array.from({length: 12}, (_, i) => ({t: Math.min((duration * (i + 0.5)) / 12, duration - 0.15), label: `#${i}`}));
for (let i = 0; i < times.length; i++) {
  const name = `still-${String(i).padStart(2, '0')}.jpg`;
  const file = path.join(outDir, name);
  await run(['-hide_banner', '-loglevel', 'error', '-nostdin', '-i', video, '-ss', times[i].t.toFixed(3), '-frames:v', '1', '-vf', 'scale=540:960', '-q:v', '3', file]);
  if (await fs.stat(file).catch(() => null)) stills.push({file: name, time: Number(times[i].t.toFixed(2)), scene: times[i].label});
}
if (stills.length) add('ok', 'stills', `Стиллы: ${stills.length} → ${path.relative(process.cwd(), outDir)}`);
if (stills.length < times.length) add('error', 'stills', `Извлечено стиллов: ${stills.length} из ${times.length}`);

// ——— 6. Контактный лист ———
const count = duration > 170 ? 25 : 20;
const cols = 5;
const rows = Math.ceil(count / cols);
const step = Math.max(1, Math.floor((totalFrames || duration * fps) / count));
const sheet = path.join(outDir, 'sheet.png');
console.log('[qa] sheet');
await run(['-hide_banner', '-loglevel', 'error', '-i', video, '-vf',
  `select='not(mod(n\\,${step}))',scale=216:384,tile=${cols}x${rows}:padding=4:margin=4`,
  '-frames:v', '1', '-vsync', 'vfr', sheet]);
if (await fs.stat(sheet).catch(() => null)) add('ok', 'sheet', 'Контактный лист: sheet.png');
else add('error', 'sheet', 'Контактный лист не создан');

// ——— 7. Отчёт ———
const errors = checks.filter((c) => c.level === 'error');
const warns = checks.filter((c) => c.level === 'warn');
const verdict = errors.length ? 'FAIL' : 'PASS';

const qa = {
  video: base,
  verdict,
  generated: new Date().toISOString(),
  duration: Number(duration.toFixed(3)),
  frames: totalFrames || Math.round(duration * fps),
  fps,
  sizeMB: Number((stat.size / 1048576).toFixed(2)),
  streams: {video: vCodec, audio: aCodec, width: dims ? Number(dims[1]) : 0, height: dims ? Number(dims[2]) : 0, sampleRate, channels, bitrate},
  loudness: loud ? {integrated: Number(loud[1]), peak: peak ? Number(peak[1]) : null, lra: lra ? Number(lra[1]) : null} : null,
  blackRanges: blackRanges.map(([s, e]) => [Number(s.toFixed(2)), Number(e.toFixed(2))]),
  freezeStarts: freezes,
  silences: longSil.map(([s, e]) => [Number(s.toFixed(2)), Number(e.toFixed(2))]),
  checks,
  stills,
  sheet: (await fs.stat(sheet).catch(() => null)) ? 'sheet.png' : null,
};
await fs.writeFile(path.join(outDir, 'qa.json'), JSON.stringify(qa, null, 2), 'utf8');

const md = [
  `# QA: ${base}`,
  '',
  `**Вердикт: ${verdict}** · ${fmtTime(duration)} · ${qa.sizeMB} МБ · ${errors.length} ошибок, ${warns.length} предупреждений`,
  '',
  '| Уровень | Проверка | Результат |',
  '|---|---|---|',
  ...checks.map((c) => `| ${c.level === 'error' ? 'ERROR' : c.level === 'warn' ? 'WARN' : 'OK'} | ${c.id} | ${c.message}${c.detail ? ` — ${c.detail}` : ''} |`),
  '',
  qa.sheet ? '![Контактный лист](sheet.png)' : '',
  '',
];
await fs.writeFile(path.join(outDir, 'report.md'), md.join('\n'), 'utf8');

const html = `<!doctype html><html lang="ru"><head><meta charset="utf-8"><title>QA ${base}</title>
<style>body{margin:0;background:#0A2730;color:#F3E9D2;font:14px system-ui}main{max-width:1100px;margin:0 auto;padding:32px}
h1{font-size:26px}table{border-collapse:collapse;width:100%;margin:18px 0}td,th{border-bottom:1px solid #1e4b56;padding:7px 10px;text-align:left}
.err{color:#ff8d8d}.warn{color:#ffcf6b}.ok{color:#7fe0c3}img{max-width:100%;border-radius:14px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:10px}.grid figure{margin:0}.grid img{width:100%}
figcaption{font-size:12px;color:#9fb5b2;padding:4px 0}</style></head><body><main>
<h1>QA: ${base} — <span class="${verdict === 'PASS' ? 'ok' : 'err'}">${verdict}</span></h1>
<p>${fmtTime(duration)} · ${qa.frames} кадров · ${qa.sizeMB} МБ · ${errors.length} ошибок · ${warns.length} предупреждений</p>
<table><thead><tr><th>Уровень</th><th>Проверка</th><th>Результат</th></tr></thead><tbody>
${checks.map((c) => `<tr><td class="${c.level === 'error' ? 'err' : c.level === 'warn' ? 'warn' : 'ok'}">${c.level.toUpperCase()}</td><td>${c.id}</td><td>${c.message}${c.detail ? ` — ${c.detail}` : ''}</td></tr>`).join('')}
</tbody></table>
${qa.sheet ? `<h2>Контактный лист</h2><img src="${qa.sheet}" alt="sheet">` : ''}
<h2>Стиллы</h2><div class="grid">${stills.map((s) => `<figure><img src="${s.file}" alt="${s.file}"><figcaption>${fmtTime(s.time)} · ${s.scene}</figcaption></figure>`).join('')}</div>
</main></body></html>`;
await fs.writeFile(path.join(outDir, 'index.html'), html, 'utf8');

console.log(`QA ${base}: ${verdict} (${errors.length} ошибок, ${warns.length} предупреждений)`);
for (const c of checks) {
  const mark = c.level === 'error' ? '✗' : c.level === 'warn' ? '!' : '✓';
  console.log(`  ${mark} ${c.message}`);
}
console.log(`  Стиллы: ${path.relative(process.cwd(), outDir)}`);
process.exit(errors.length ? 1 : 0);
