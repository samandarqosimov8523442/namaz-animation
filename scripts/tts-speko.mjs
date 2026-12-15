#!/usr/bin/env node
// Генератор озвучки клонированным голосом через Speko REST API.
//
// Пример:
//   $env:SPEKO_API_KEY="sk_..."
//   node scripts/tts-speko.mjs --script voice/script-names-1.txt --out out/ru-names-30
//
// Формат сценария: NN|текст (одна строка = один клип), строки с # пропускаются.
// Голос по умолчанию берётся из voice/voice-profile.json.
//
// Скрипт идемпотентен: уже готовые voice-NN.wav пропускаются, если не указан --overwrite.
// --dry-run печатает запросы и ничего не отправляет (ключ не нужен).

import {promises as fs} from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const ROOT = process.cwd();
const DEFAULT_PROFILE = path.join(ROOT, 'voice', 'voice-profile.json');
const API_BASE = (process.env.SPEKO_API_URL || 'https://api.speko.dev').replace(/\/+$/, '');

const args = parseArgs(process.argv.slice(2));
if (args.help) {
  console.log(`Использование:
  node scripts/tts-speko.mjs [опции]

Опции:
  --script <file>       сценарий NN|текст (по умолчанию voice/script-names-1.txt)
  --out <dir>           папка для voice-NN.wav (по умолчанию out/ru-names-30)
  --voice <id>          voice_id (по умолчанию из voice/voice-profile.json)
  --language <code>     язык, например ru-RU (по умолчанию из профиля)
  --provider <name>     провайдер клона, по умолчанию cartesia
  --optimize <mode>     balanced | accuracy | latency | cost (по умолчанию accuracy)
  --concurrency <n>     параллельных запросов, по умолчанию 2
  --overwrite           перезаписать уже существующие клипы
  --dry-run             показать запросы без отправки
  --help                эта справка

Ключ: переменная окружения SPEKO_API_KEY (создаётся в кабинете Speko → API keys).
`);
  process.exit(0);
}

const profile = await readJson(DEFAULT_PROFILE).catch(() => null);
const cfg = {
  script: path.resolve(ROOT, args.script || 'voice/script-names-1.txt'),
  outDir: path.resolve(ROOT, args.out || 'out/ru-names-30'),
  voice: args.voice || process.env.SPEKO_VOICE_ID || profile?.voice_id,
  language: args.language || profile?.language || 'ru-RU',
  provider: args.provider || profile?.provider || 'cartesia',
  optimize: args.optimize || profile?.optimize_for || 'accuracy',
  sampleRate: Number(args['sample-rate'] || profile?.sample_rate || 24000),
  concurrency: Math.max(1, Number(args.concurrency || 2)),
  overwrite: Boolean(args.overwrite),
  dryRun: Boolean(args['dry-run']),
};

if (!cfg.voice) throw new Error('Не найден voice_id: заполните voice/voice-profile.json или передайте --voice');
if (!cfg.dryRun && !process.env.SPEKO_API_KEY) {
  throw new Error('Нет SPEKO_API_KEY. Задайте переменную окружения или запустите с --dry-run.');
}

const lines = await readScript(cfg.script);
if (lines.length === 0) throw new Error(`В сценарии нет строк: ${cfg.script}`);
await fs.mkdir(cfg.outDir, {recursive: true});

console.log(`Голос: ${cfg.voice} (${cfg.provider})`);
console.log(`Сценарий: ${cfg.script} — ${lines.length} клипов`);
console.log(`Куда: ${cfg.outDir}`);
if (cfg.dryRun) console.log('Режим: dry-run\n');

let cursor = 0;
const results = new Array(lines.length);

const worker = async () => {
  while (true) {
    const index = cursor++;
    if (index >= lines.length) return;
    results[index] = await makeClip(lines[index]);
  }
};

await Promise.all(
  Array.from({length: Math.min(cfg.concurrency, lines.length)}, () => worker()),
);

const manifest = {
  voice_id: cfg.voice,
  provider: cfg.provider,
  language: cfg.language,
  optimize_for: cfg.optimize,
  generated_at: new Date().toISOString(),
  script: path.relative(ROOT, cfg.script),
  clips: results,
};
const manifestPath = path.join(cfg.outDir, 'manifest.json');
await fs.writeFile(manifestPath, JSON.stringify(manifest, null, 2), 'utf8');

const bytes = results.reduce((sum, r) => sum + (r?.bytes || 0), 0);
console.log(`\nГотово: ${results.length} клипов, ${(bytes / 1024 / 1024).toFixed(1)} MB`);
console.log(`Манифест: ${manifestPath}`);

async function makeClip(line) {
  const base = `voice-${String(line.id).padStart(2, '0')}`;
  const existing = await findExisting(cfg.outDir, base);
  if (existing && !cfg.overwrite) {
    console.log(`  ${base}: уже есть, пропускаю`);
    return {id: line.id, file: path.relative(ROOT, existing), text: line.text, skipped: true};
  }

  const body = {
    text: line.text,
    intent: {language: cfg.language, optimizeFor: cfg.optimize},
    voice: cfg.voice,
    constraints: {allowedProviders: {tts: [cfg.provider]}},
    spokenForm: true,
  };

  if (cfg.dryRun) {
    console.log(`  ${base}: POST ${API_BASE}/v1/synthesize`);
    console.log(`    ${JSON.stringify(body)}`);
    return {id: line.id, text: line.text, dry_run: true};
  }

  const response = await requestWithRetry(body, base);
  const contentType = (response.headers.get('content-type') || '').toLowerCase();
  const raw = Buffer.from(await response.arrayBuffer());
  if (raw.length === 0) throw new Error(`${base}: пустой ответ`);

  const saved = normalizeAudio(raw, contentType, cfg.sampleRate);
  const ext = saved.ext;
  const file = path.join(cfg.outDir, base + ext);
  await fs.writeFile(file, saved.data);

  const duration = estimateDuration(saved.data, ext, saved.sampleRate);
  console.log(
    `  ${base}: ${(saved.data.length / 1024).toFixed(0)} KB` +
      (duration ? `, ~${duration.toFixed(1)} с` : '') +
      ` [${contentType || 'unknown'}]`,
  );

  return {
    id: line.id,
    file: path.relative(ROOT, file),
    text: line.text,
    bytes: saved.data.length,
    content_type: contentType,
    provider: response.headers.get('x-speko-provider') || cfg.provider,
    model: response.headers.get('x-speko-model') || null,
  };
}

async function requestWithRetry(body, label) {
  const url = `${API_BASE}/v1/synthesize`;
  let lastError;
  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.SPEKO_API_KEY}`,
          'Content-Type': 'application/json',
          'Idempotency-Key': crypto.randomUUID(),
        },
        body: JSON.stringify(body),
      });
      if (response.ok) return response;

      const text = await response.text().catch(() => '');
      const error = new Error(`${label}: HTTP ${response.status} ${text.slice(0, 300)}`);
      error.status = response.status;
      if (response.status !== 429 && response.status < 500) throw error;
      lastError = error;
      const retryAfter = Number(response.headers.get('retry-after') || 0);
      await sleep((retryAfter || attempt * 1.5) * 1000);
    } catch (error) {
      if (error.status && error.status !== 429 && error.status < 500) throw error;
      lastError = error;
      if (attempt < 4) await sleep(attempt * 1500);
    }
  }
  throw lastError;
}

function normalizeAudio(raw, contentType, fallbackRate) {
  // PCM javob ba'zan tasodifan MP3 sarlavhasiga o'xshaydi -> contentType bo'yicha aniqlaymiz.
  if (/pcm/i.test(contentType)) {
    const pcmRate = contentType.match(/rate=(\d+)/);
    const sampleRate = pcmRate ? Number(pcmRate[1]) : fallbackRate;
    return {data: pcmToWav(raw, sampleRate), ext: '.wav', sampleRate};
  }
  const isRiff = raw.subarray(0, 4).toString('ascii') === 'RIFF';
  const isMp3 = raw.subarray(0, 3).toString('ascii') === 'ID3' || (raw[0] === 0xff && (raw[1] & 0xe0) === 0xe0);

  if (isRiff) return {data: raw, ext: '.wav', sampleRate: readWavRate(raw) || fallbackRate};
  if (isMp3 || contentType.includes('mpeg') || contentType.includes('mp3')) {
    return {data: raw, ext: '.mp3', sampleRate: fallbackRate};
  }

  const rateMatch = contentType.match(/rate=(\d+)/);
  const sampleRate = rateMatch ? Number(rateMatch[1]) : fallbackRate;
  return {data: pcmToWav(raw, sampleRate), ext: '.wav', sampleRate};
}

function pcmToWav(pcm, sampleRate, channels = 1, bitDepth = 16) {
  const header = Buffer.alloc(44);
  const byteRate = (sampleRate * channels * bitDepth) / 8;
  const blockAlign = (channels * bitDepth) / 8;
  header.write('RIFF', 0);
  header.writeUInt32LE(36 + pcm.length, 4);
  header.write('WAVE', 8);
  header.write('fmt ', 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(channels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitDepth, 34);
  header.write('data', 36);
  header.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([header, pcm]);
}

function readWavInfo(buffer) {
  if (buffer.length < 44 || buffer.subarray(0, 4).toString('ascii') !== 'RIFF') return null;
  const info = {sampleRate: 0, channels: 1, bits: 16, dataSize: 0};
  let offset = 12;
  while (offset + 8 <= buffer.length) {
    const id = buffer.subarray(offset, offset + 4).toString('ascii');
    const size = buffer.readUInt32LE(offset + 4);
    if (id === 'fmt ' && offset + 24 <= buffer.length) {
      info.channels = buffer.readUInt16LE(offset + 10);
      info.sampleRate = buffer.readUInt32LE(offset + 12);
      info.bits = buffer.readUInt16LE(offset + 22);
    }
    if (id === 'data') {
      info.dataSize = Math.min(size, buffer.length - offset - 8);
      break;
    }
    offset += 8 + size + (size % 2);
  }
  return info.sampleRate ? info : null;
}

function readWavRate(buffer) {
  return readWavInfo(buffer)?.sampleRate || 0;
}

function estimateDuration(buffer, ext, sampleRate) {
  if (ext !== '.wav') return 0;
  const info = readWavInfo(buffer);
  if (!info) return 0;
  const bytesPerSample = Math.max(1, (info.bits / 8) * info.channels);
  return info.dataSize / (info.sampleRate * bytesPerSample);
}

async function readScript(file) {
  const text = await fs.readFile(file, 'utf8');
  const lines = [];
  const seen = new Set();
  for (const [index, raw] of text.split(/\r?\n/).entries()) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const match = line.match(/^(\d+)\s*\|\s*(.+)$/);
    if (!match) throw new Error(`${path.basename(file)}:${index + 1}: ожидается формат NN|текст`);
    const id = match[1];
    if (seen.has(id)) throw new Error(`${path.basename(file)}:${index + 1}: повтор id ${id}`);
    seen.add(id);
    lines.push({id, text: match[2].trim()});
  }
  return lines;
}

async function findExisting(dir, base) {
  for (const ext of ['.wav', '.mp3']) {
    const file = path.join(dir, base + ext);
    try {
      await fs.access(file);
      return file;
    } catch {
      // нет файла — проверяем следующий формат
    }
  }
  return null;
}

async function readJson(file) {
  return JSON.parse(await fs.readFile(file, 'utf8'));
}

function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (!arg.startsWith('--')) throw new Error(`Неизвестный аргумент: ${arg}`);
    const key = arg.slice(2);
    if (['help', 'overwrite', 'dry-run'].includes(key)) {
      out[key] = true;
    } else {
      const value = argv[++i];
      if (value === undefined) throw new Error(`У ${arg} нет значения`);
      out[key] = value;
    }
  }
  return out;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
