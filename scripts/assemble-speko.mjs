#!/usr/bin/env node
// Собирает любое количество клипов voice-NN.(wav|mp3) в один mp3 и (опционально)
// пишет тайминг для Remotion: PREFIX_SLOTS / PREFIX_CUTS / PREFIX_TOTAL / PREFIX_TRANS.
//
// Пример:
//   node scripts/assemble-speko.mjs --dir out/ru-names-30 --out public/voice-ru-names-30.mp3 --prefix NM30 --timing src/names30Timing.ts
//
// Логика та же, что в assemble-names.mjs: TransitionSeries overlap = TRANS кадров,
// cuts[i] = сумма предыдущих slots - i * TRANS, total = сумма slots - (n-1) * TRANS.

import {execFile} from 'node:child_process';
import {promises as fs} from 'node:fs';
import path from 'node:path';

const args = parseArgs(process.argv.slice(2));
if (args.help || !args.dir || !args.out) {
  console.log(`Использование:
  node scripts/assemble-speko.mjs --dir <папка с клипами> --out <mp3> [опции]

Опции:
  --prefix <NAME>   префикс констант тайминга, по умолчанию SP
  --timing <file>   куда записать .ts с таймингом (необязательно)
  --fps <n>         кадров в секунду, по умолчанию 30
  --gap <sec>       пауза после клипа, по умолчанию 0.65
  --min <frames>    минимальная длина слота, по умолчанию 105
  --trans <frames>  overlap переходов, по умолчанию 20
  --help            эта справка`);
  process.exit(args.help ? 0 : 1);
}

const FPS = Number(args.fps || 30);
const GAP = Number(args.gap || 0.65);
const MIN_FRAMES = Number(args.min || 105);
const TRANS = Number(args.trans || 20);
const PREFIX = (args.prefix || 'SP').replace(/[^A-Za-z0-9_]/g, '');
const FFMPEG =
  process.env.FFMPEG ||
  'C:/Users/UZLIDER/.config/opencode/video-studio/node_modules/ffmpeg-static/ffmpeg.exe';

const dir = path.resolve(args.dir);
const out = path.resolve(args.out);
const files = await listClips(dir);
if (files.length === 0) throw new Error(`В ${dir} нет клипов voice-*.wav|mp3`);
await fs.mkdir(path.dirname(out), {recursive: true});

const durations = [];
for (const file of files) {
  durations.push(await durationOf(file));
  console.log(`  ${path.basename(file)}: ${durations.at(-1).toFixed(2)} с`);
}

const slots = durations.map((d) => Math.max(MIN_FRAMES, Math.ceil((d + GAP) * FPS)));
const cuts = [];
let acc = 0;
for (let i = 0; i < slots.length; i++) {
  cuts.push(acc - i * TRANS);
  acc += slots[i];
}
const total = acc - (slots.length - 1) * TRANS;

if (args.timing) {
  const ts = `// Автоматически: scripts/assemble-speko.mjs (${new Date().toISOString()})
// TransitionSeries overlap ${TRANS} кадров; ${PREFIX}_CUTS — начало озвучки в кадрах.
export const ${PREFIX}_SLOTS = [${slots.join(', ')}];
export const ${PREFIX}_CUTS = [${cuts.join(', ')}];
export const ${PREFIX}_TOTAL = ${total};
export const ${PREFIX}_TRANS = ${TRANS};
`;
  await fs.writeFile(path.resolve(args.timing), ts, 'utf8');
  console.log(`Тайминг: ${path.resolve(args.timing)}`);
}

const inputs = ['-f', 'lavfi', '-t', (total / FPS).toFixed(3), '-i', 'anullsrc=r=44100:cl=stereo'];
const filters = [`[0:a]atrim=0:${(total / FPS).toFixed(3)},asetpts=PTS-STARTPTS[base]`];
for (let i = 0; i < files.length; i++) {
  inputs.push('-i', files[i]);
  const ms = Math.round((cuts[i] / FPS) * 1000);
  filters.push(`[${i + 1}:a]adelay=${ms}|${ms},volume=1.0[a${i}]`);
}
const mix = files.map((_, i) => `[a${i}]`).join('');
filters.push(`[base]${mix}amix=inputs=${files.length + 1}:normalize=0:duration=first[out]`);

await run([
  '-y', '-hide_banner', '-loglevel', 'error',
  ...inputs,
  '-filter_complex', filters.join(';'),
  '-map', '[out]', '-c:a', 'libmp3lame', '-b:a', '192k', '-ar', '44100', '-ac', '2', out,
]);

console.log(`\nГотово: ${out}`);
console.log(`Клипов: ${files.length}`);
console.log(`Slots: [${slots.join(', ')}]`);
console.log(`Cuts (кадры): [${cuts.join(', ')}], всего ${total} кадр = ${(total / FPS).toFixed(1)} с`);

async function listClips(folder) {
  const entries = await fs.readdir(folder, {withFileTypes: true});
  return entries
    .filter((e) => e.isFile() && /^voice-\d+\.(wav|mp3)$/i.test(e.name))
    .map((e) => ({name: e.name, id: Number(e.name.match(/^voice-(\d+)/i)[1])}))
    .sort((a, b) => a.id - b.id)
    .map((e) => path.join(folder, e.name));
}

async function durationOf(file) {
  let stderr = '';
  try {
    ({stderr} = await run(['-hide_banner', '-i', file]));
  } catch (error) {
    stderr = error.stderr ?? '';
  }
  const match = stderr.match(/Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)/);
  if (!match) throw new Error(`Не удалось определить длительность: ${file}`);
  return Number(match[1]) * 3600 + Number(match[2]) * 60 + Number(match[3]);
}

function run(argv) {
  return new Promise((resolve, reject) => {
    execFile(FFMPEG, argv, {windowsHide: true, maxBuffer: 64 * 1024 * 1024}, (error, stdout, stderr) => {
      if (error) reject(Object.assign(error, {stderr}));
      else resolve({stdout, stderr});
    });
  });
}

function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (!arg.startsWith('--')) throw new Error(`Неизвестный аргумент: ${arg}`);
    const key = arg.slice(2);
    if (key === 'help') out.help = true;
    else {
      const value = argv[++i];
      if (value === undefined) throw new Error(`У ${arg} нет значения`);
      out[key] = value;
    }
  }
  return out;
}
