// Bulutda bo'laklab render: Remotion -> parts -> concat + audio mux -> OUT
// Lokalda ham ishlaydi: node scripts/render-cloud.mjs --composition RamadanEn --audio public/voice-en-ramadan.mp3 --out out/ramadan-en-cloud.mp4
import {spawn} from 'node:child_process';
import {promises as fs} from 'node:fs';
import path from 'node:path';

const arg = (n, d) => {
  const i = process.argv.indexOf(`--${n}`);
  return i >= 0 && process.argv[i + 1] !== undefined ? process.argv[i + 1] : d;
};

const composition = arg('composition', process.env.COMPOSITION || 'RamadanEn');
const audio = arg('audio', process.env.AUDIO || 'public/voice-en-ramadan.mp3');
const out = arg('out', process.env.OUT || 'out/cloud-render.mp4');
const totalFrames = Number(arg('frames', process.env.TOTAL_FRAMES || 0)) || await readTotalFrames();
const step = Number(arg('step', process.env.CHUNK || 126));
const concurrency = Number(arg('concurrency', process.env.REMOTION_CONCURRENCY || 4));
// Sokin kadrlarda sahna 33s (standart) dan uzoq chizilishi mumkin — runner sekin (GPU yo'q).
const frameTimeout = arg('timeout', process.env.FRAME_TIMEOUT || '180000');
const partsDir = path.join('out', `cloud-parts-${composition}`);

const FFMPEG = process.env.FFMPEG || 'ffmpeg';

async function readTotalFrames() {
  // src/*Timing.ts ichidan RAM_TOTAL / TOTAL ni topadi
  const dir = 'src';
  const files = (await fs.readdir(dir)).filter((f) => /Timing\.ts$/.test(f));
  for (const f of files) {
    const t = await fs.readFile(path.join(dir, f), 'utf8');
    const m = t.match(/(?:RAM_TOTAL|TOTAL)\s*=\s*(\d+)/);
    if (m && f.toLowerCase().includes(composition.toLowerCase().slice(0, 4))) return Number(m[1]);
  }
  const t = await fs.readFile(path.join(dir, 'ramadanEnTiming.ts'), 'utf8');
  return Number(t.match(/RAM_TOTAL\s*=\s*(\d+)/)?.[1] || 0);
}

const run = (cmd, args, opts = {}) =>
  new Promise((resolve, reject) => {
    const p = spawn(cmd, args, {stdio: ['ignore', 'inherit', 'inherit'], shell: process.platform === 'win32', ...opts});
    p.on('close', (code) => (code === 0 ? resolve() : reject(new Error(`${cmd} exit ${code}`))));
  });

const probeFrames = async (file) => {
  const {execFile} = await import('node:child_process');
  const {promisify} = await import('node:util');
  const exec = promisify(execFile);
  const probe = FFMPEG.replace(/ffmpeg(\.exe)?$/i, 'ffprobe$1');
  let stdout;
  try {
    ({stdout} = await exec(probe, [
      '-v', 'error', '-count_frames', '-select_streams', 'v:0', '-show_entries', 'stream=nb_read_frames', '-of', 'csv=p=0', file,
    ]));
  } catch (e) {
    throw new Error(`${probe} ishlamadi (${e.code || e.message}) - ffmpeg/ffprobe o'rnatilganini tekshiring`);
  }
  const n = Number(String(stdout).trim());
  if (!Number.isFinite(n) || n <= 0) {
    throw new Error(`${probe} kadr sonini qaytarmadi (stdout=${JSON.stringify(String(stdout).trim())})`);
  }
  return n;
};

console.log(`render-cloud: ${composition}, kadr=${totalFrames}, chunk=${step}, concurrency=${concurrency}`);
if (!totalFrames) throw new Error('Kadr soni aniqlanmadi (TOTAL/RAM_TOTAL topilmadi)');
await fs.mkdir(partsDir, {recursive: true});

const chunks = [];
for (let start = 0; start < totalFrames; start += step) {
  chunks.push({start, end: Math.min(start + step - 1, totalFrames - 1)});
}

for (const {start, end} of chunks) {
  const file = path.join(partsDir, `part-${String(start).padStart(4, '0')}.mp4`);
  const want = end - start + 1;
  if (await fs.stat(file).catch(() => null)) {
    const got = await probeFrames(file).catch(() => 0);
    if (got === want) {
      console.log(`skip ${file} (${got}/${want})`);
      continue;
    }
    await fs.rm(file, {force: true});
  }
  console.log(`chunk ${start}-${end}`);
  let ok = false;
  for (let attempt = 1; attempt <= 3 && !ok; attempt++) {
    try {
      await run('npx', ['remotion', 'render', composition, file, `--frames=${start}-${end}`, '--muted', '--image-format=jpeg', '--jpeg-quality=95', `--concurrency=${concurrency}`, '--codec=h264', `--timeout=${frameTimeout}`]);
      const n = await probeFrames(file).catch(() => -1);
      if (n === want) ok = true;
      else console.log(`chunk ${start}: ${n}/${want}, qayta urinish ${attempt}`);
    } catch (e) {
      console.log(`chunk ${start}: urinish ${attempt} xato: ${e.message}`);
    }
    if (!ok) await fs.rm(file, {force: true}).catch(() => {});
  }
  if (!ok) throw new Error(`chunk ${start}: 3 urinishdan keyin ham bo'lmadi`);
}

const listFile = path.join(partsDir, 'list.txt');
const files = (await fs.readdir(partsDir)).filter((f) => /^part-\d+\.mp4$/.test(f)).sort();
await fs.writeFile(listFile, files.map((f) => `file '${path.resolve(partsDir, f).replace(/\\/g, '/')}'`).join('\n') + '\n', 'utf8');
console.log(`concat: ${files.length} bo'lak`);
await fs.mkdir(path.dirname(out), {recursive: true});
const hasAudio = audio && (await fs.stat(audio).catch(() => null));
if (hasAudio) {
  await run(FFMPEG, ['-y', '-hide_banner', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', listFile, '-i', audio, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', out]);
} else {
  console.log(`ovoz yo'q (${audio || 'berilmagan'}) - ovozsiz yig'iladi`);
  await run(FFMPEG, ['-y', '-hide_banner', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', listFile, '-c', 'copy', '-movflags', '+faststart', out]);
}
const sizeMB = (await fs.stat(out)).size / 1048576;
console.log(`DONE ${out} ${sizeMB.toFixed(1)} MB`);
