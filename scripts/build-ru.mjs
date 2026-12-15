// Русская версия: озвучка + автоматический таймлайн.
// 1) читает каждый текст через Edge TTS;
// 2) считает кадры по длительности аудио;
// 3) пишет src/ruTiming.ts и public/voice-ru.mp3.
import {EdgeTTS} from '@andresaya/edge-tts';
import {execFile} from 'node:child_process';
import {promises as fs} from 'node:fs';
import path from 'node:path';

const FPS = 30;
const GAP = 0.62;
const MIN_FRAMES = 100;
const VOICE = 'ru-RU-DmitryNeural';
const FFMPEG = 'C:/Users/UZLIDER/.config/opencode/video-studio/node_modules/ffmpeg-static/ffmpeg.exe';

const TEXTS = [
  'Шесть намазов, за которые обещана особая награда.',
  'Один намаз в Заповедной мечети лучше ста тысяч намазов в других местах.',
  'Один намаз в мечети Пророка лучше тысячи намазов в других мечетях, кроме Заповедной.',
  'По одному из достоверных преданий, намаз в мечети Аль-Акса превосходит двести пятьдесят обычных намазов.',
  'Кто совершит омовение дома и помолится в мечети Куба, получит награду как за умру.',
  'Намаз с джамаатом превосходит одиночный на двадцать семь степеней.',
  'Фаджр с джамаатом — награда, словно молился всю ночь.',
  'А какие ещё намазы с особой наградой ты знаешь? Напиши в комментариях.',
];

const run = (args) => new Promise((resolve, reject) => {
  execFile(FFMPEG, args, {windowsHide: true, maxBuffer: 64 * 1024 * 1024}, (err, stdout, stderr) => {
    if (err) reject(Object.assign(err, {stderr}));
    else resolve({stdout, stderr});
  });
});

const durationOf = async (file) => {
  let stderr = '';
  try {
    ({stderr} = await run(['-hide_banner', '-i', file]));
  } catch (e) {
    stderr = e.stderr ?? '';
  }
  const m = stderr.match(/Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)/);
  if (!m) throw new Error(`Не удалось определить длительность: ${file}`);
  return Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]);
};

const outDir = path.resolve('out/ru');
await fs.mkdir(outDir, {recursive: true});

const force = process.argv.includes('--force');
const durations = [];
for (let i = 0; i < TEXTS.length; i++) {
  const file = path.join(outDir, `voice-${i}.mp3`);
  let exists = false;
  try { await fs.access(file); exists = true; } catch {}
  if (!exists || force) {
    process.stdout.write(`TTS ${i + 1}/${TEXTS.length} ... `);
    let lastErr;
    for (let attempt = 1; attempt <= 5; attempt++) {
      try {
        const tts = new EdgeTTS();
        await tts.synthesize(TEXTS[i], VOICE, {rate: '+4%'});
        await tts.toFile(file);
        lastErr = undefined;
        break;
      } catch (e) {
        lastErr = e;
        console.log(`\n  попытка ${attempt} ошибка (${e.code ?? e.message}), ждём 8с...`);
        await new Promise((r) => setTimeout(r, 8000));
      }
    }
    if (lastErr) throw lastErr;
    console.log('ok');
  }
  durations.push(await durationOf(file));
  console.log(`  ${i}: ${durations[i].toFixed(2)}s`);
}

const slots = durations.map((d) => Math.max(MIN_FRAMES, Math.ceil((d + GAP) * FPS)));
const cuts = [];
let acc = 0;
for (let i = 0; i < slots.length; i++) {
  cuts.push(i === 0 ? 0 : acc);
  acc += slots[i];
}
const total = acc;

const ts = `// Автоматически создано: scripts/build-ru.mjs (${new Date().toISOString()})
// Длительность аудио каждой сцены + ${GAP}s паузы, в кадрах.
export const RU_CUTS = [${cuts.join(', ')}];
export const RU_TOTAL = ${total};
`;
await fs.writeFile('src/ruTiming.ts', ts, 'utf8');

const inputs = ['-f', 'lavfi', '-t', (total / FPS).toFixed(3), '-i', 'anullsrc=r=44100:cl=stereo'];
const filters = ['[0:a]atrim=0:' + (total / FPS).toFixed(3) + ',asetpts=PTS-STARTPTS[base]'];
for (let i = 0; i < durations.length; i++) {
  inputs.push('-i', path.join(outDir, `voice-${i}.mp3`));
  const ms = Math.round((cuts[i] / FPS) * 1000);
  filters.push(`[${i + 1}:a]adelay=${ms}|${ms},volume=1.0[a${i}]`);
}
const mix = durations.map((_, i) => `[a${i}]`).join('');
filters.push(`[base]${mix}amix=inputs=${durations.length + 1}:normalize=0:duration=first[out]`);

const output = path.resolve('public/voice-ru.mp3');
await run([
  '-y', '-hide_banner', '-loglevel', 'error',
  ...inputs,
  '-filter_complex', filters.join(';'),
  '-map', '[out]', '-c:a', 'libmp3lame', '-b:a', '192k', '-ar', '44100', output,
]);

console.log(`\nГотово: ${output}`);
console.log(`Кадры: [${cuts.join(', ')}], всего ${total} = ${(total / FPS).toFixed(1)}s`);
