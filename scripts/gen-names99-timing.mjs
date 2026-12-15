// 3 qism (30+30+39) ni bitta uzun video uchun birlashtiradi.
// 1 va 2-qismning oxirgi CTA sahnalari kesiladi (ovoz ham shu joyda kesiladi).
// 3-qismning intro sahnalari ustma-ust tushishi uchun birinchi sahna +20 kadr uzaytiriladi.
import {promises as fs} from 'node:fs';

const read = async (file) => {
  const t = await fs.readFile(file, 'utf8');
  const arr = (n) => (t.match(new RegExp(`${n}\\s*=\\s*\\[([^\\]]+)\\]`))?.[1] ?? '').split(',').map((v) => Number(v.trim())).filter(Number.isFinite);
  return {slots: arr('[A-Z0-9]+_SLOTS'), total: Number(t.match(/_TOTAL\s*=\s*(\d+)/)?.[1] ?? 0)};
};

const p1 = await read('src/names30Timing.ts');
const p2 = await read('src/names60Timing.ts');
const p3 = await read('src/names90Timing.ts');
const TRANS = 20;

const p1keep = p1.slots.slice(0, -1);
const p2keep = p2.slots.slice(0, -1).map((v, i) => (i === 0 ? v + TRANS : v));
const p3keep = p3.slots.map((v, i) => (i === 0 ? v + TRANS : v));
const slots = [...p1keep, ...p2keep, ...p3keep];

const cuts = [0];
for (let i = 1; i < slots.length; i++) cuts.push(cuts[i - 1] + slots[i - 1] - TRANS);
const total = slots.reduce((a, b) => a + b, 0) - TRANS * (slots.length - 1);

// Ovoz kesim nuqtalari: 1 va 2-qism CTA ovozi boshlanadigan kadr (frames).
const audio1 = p1.total - p1.slots[p1.slots.length - 1] + TRANS;
const audio2 = p2.total - p2.slots[p2.slots.length - 1] + TRANS;

const out = `// Avtomatik: scripts/gen-names99-timing.mjs
// 99 ism · bitta uzun video. 1-2 qism CTA'siz, ovoz ${audio1}/${audio2} kadrda kesiladi.
export const NAMES99_SLOTS = [${slots.join(', ')}];
export const NAMES99_CUTS = [${cuts.join(', ')}];
export const NAMES99_TOTAL = ${total};
export const NAMES99_TRANS = ${TRANS};
export const NAMES99_AUDIO_CUTS = [${audio1}, ${audio2}];
`;
await fs.writeFile('src/names99Timing.ts', out, 'utf8');
console.log(`slots ${slots.length}, total ${total}, audio cuts ${audio1}/${audio2}, audio total ${audio1 + (audio2)} + ${p3.total} = ${audio1 + audio2 + p3.total}`);
