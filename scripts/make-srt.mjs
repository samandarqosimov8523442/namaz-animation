// Build a line-level SRT from a voice script + a Remotion timing file.
//   node scripts/make-srt.mjs --script voice/script-fall-ru.txt --timing src/fallEnTiming.ts --prefix FALL_EN --out out/captions/ep02-ru.srt
import {promises as fs} from 'node:fs';

const arg = (n, d = '') => {
  const i = process.argv.indexOf(`--${n}`);
  return i >= 0 && process.argv[i + 1] !== undefined ? process.argv[i + 1] : d;
};
const script = arg('script');
const timing = arg('timing');
const prefix = arg('prefix');
const out = arg('out');
if (!script || !timing || !prefix || !out) throw new Error('--script --timing --prefix --out kerak');

const FPS = 30;
const t = await fs.readFile(timing, 'utf8');
const grab = (name) => {
  const m = t.match(new RegExp(`${name}_${prefix.includes('_') ? prefix.split('_').slice(-1)[0] : prefix}_${name} = \\[([^\\]]+)\\]`));
  if (!m) throw new Error(`${name} topilmadi`);
  return m[1].split(',').map((v) => Number(v.trim()));
};
const slots = t.match(new RegExp(`${prefix}_SLOTS = \\[([^\\]]+)\\]`))?.[1]?.split(',').map(Number);
const cuts = t.match(new RegExp(`${prefix}_CUTS = \\[([^\\]]+)\\]`))?.[1]?.split(',').map(Number);
const total = Number(t.match(new RegExp(`${prefix}_TOTAL = (\\d+)`))?.[1]);
if (!slots || !cuts || !total) throw new Error('timing parse failed');

const lines = (await fs.readFile(script, 'utf8'))
  .split(/\r?\n/)
  .filter((l) => /^\d\d\|/.test(l))
  .map((l) => l.slice(l.indexOf('|') + 1).trim())
  .filter(Boolean);
if (lines.length !== cuts.length) throw new Error(`script ${lines.length} lines, timing ${cuts.length} cuts`);

const pad = (n, w = 2) => String(n).padStart(w, '0');
const ts = (frames) => {
  const ms = Math.round((frames / FPS) * 1000);
  const h = Math.floor(ms / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  const r = ms % 1000;
  return `${pad(h)}:${pad(m)}:${pad(s)},${pad(r, 3)}`;
};
const wrap = (text, max) => {
  const words = text.split(/\s+/);
  const outLines = [];
  let cur = '';
  for (const w of words) {
    if (!cur) cur = w;
    else if ((cur + ' ' + w).length <= max) cur += ' ' + w;
    else { outLines.push(cur); cur = w; }
  }
  if (cur) outLines.push(cur);
  return outLines.join('\n');
};

const blocks = [];
for (let i = 0; i < lines.length; i++) {
  const start = cuts[i];
  const end = Math.max(start + 30, (i + 1 < cuts.length ? cuts[i + 1] : total) - 2);
  blocks.push(`${i + 1}\n${ts(start)} --> ${ts(end)}\n${wrap(lines[i], 38)}\n`);
}

await fs.mkdir(out.replace(/[\\/][^\\/]+$/, ''), {recursive: true});
await fs.writeFile(out, blocks.join('\n'), 'utf8');
console.log(`${out}: ${blocks.length} cues, ${total} frames`);
