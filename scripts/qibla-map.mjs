// Yordamchi: Qibla timing -> sahnalar jadvali (still kadrlari uchun global/local frame hisoblash)
import {readFileSync} from 'node:fs';
const t = readFileSync('src/qiblaEnTiming.ts', 'utf8');
const total = Number(/QIBLA_TOTAL = (\d+)/.exec(t)[1]);
const st = [...t.matchAll(/start:\s*(\d+),\s*end:\s*(\d+)/g)].map((m) => [+m[1], +m[2]]);
const rows = readFileSync('src/qiblaEnScenes.ts', 'utf8');
const arts = [...rows.matchAll(/\{art: '([^']+)', layout: '([^']+)'/g)].map((m) => [m[1], m[2]]);
const unit = process.argv[2]; // 'frames' | 'ms'
const d = (n) => (unit === 'ms' ? ((n / 30) * 1000).toFixed(0) + 'ms' : String(n));
for (let i = 0; i < 35; i++) {
  const slot = (i < 34 ? st[i + 1][0] - st[i][0] : total - st[i][0]) + 20;
  const tl = st[i][0] - 30;
  console.log(
    `${String(i + 1).padStart(2)} ${arts[i][0].padEnd(15)} ${arts[i][1].padEnd(7)} lineDur=${String(st[i][1] - st[i][0]).padStart(3)} slot=${String(slot).padStart(3)} tlStart=${tl} end=${tl + slot} lineStart=${st[i][0]}`,
  );
}
