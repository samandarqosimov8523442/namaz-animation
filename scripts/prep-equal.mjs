// Equalizes the three parts to one target duration T frames (>3 min each).
// 30/30/39 name split kept. For each part: assemble at a chosen min, then pad the
// last slot (CTA hold) and pad the voice mp3 with silence to T, then remix music.
import {execFile} from 'node:child_process';
import {promises as fs} from 'node:fs';

const FF = 'C:/Users/UZLIDER/.config/opencode/video-studio/node_modules/ffmpeg-static/ffmpeg.exe';
const NODE = process.execPath;
const FPS = 30, GAP = 0.65, TRANS = 20;
const T = Number(process.env.TARGET_FRAMES || 5380); // target frames (default 179.33 s = 2:59.33, under 3 min)

const run = (cmd, args) => new Promise((res, rej) => {
  execFile(cmd, args, {windowsHide: true, maxBuffer: 1 << 28}, (e, so, se) => e ? rej(Object.assign(e, {stderr: se})) : res({so, se}));
});

async function durations(dir) {
  const files = (await fs.readdir(dir)).filter((f) => /^voice-\d+\.wav$/i.test(f))
    .sort((a, b) => parseInt(a.match(/\d+/)[0], 10) - parseInt(b.match(/\d+/)[0], 10));
  const out = [];
  for (const f of files) {
    let st = '';
    try { ({stderr: st} = await run(FF, ['-hide_banner', '-i', `${dir}/${f}`])); } catch (e) { st = e.stderr ?? ''; }
    const m = st.match(/Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)/);
    out.push(m ? Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]) : 0);
  }
  return out;
}

const total = (durs, min) => durs.reduce((a, d) => a + Math.max(min, Math.ceil((d + GAP) * FPS)), 0) - (durs.length - 1) * TRANS;

const p3dir = await durations('out/ru-names-90');
let p3min = 100, p3best = total(p3dir, 100);
for (let min = 100; min <= 240; min++) {
  const t = total(p3dir, min);
  if (t <= T && t > p3best) { p3best = t; p3min = min; }
}
console.log(`P3: min=${p3min} total=${p3best} (target ${T})`);

const bestMin = async (dir) => {
  const d = await durations(dir);
  let best = 60, bestT = total(d, 60);
  for (let min = 60; min <= 240; min++) {
    const t = total(d, min);
    if (t <= T && t > bestT) { bestT = t; best = min; }
  }
  return {min: best, total: bestT};
};
const p1 = await bestMin('out/ru-names-30');
const p2 = await bestMin('out/ru-names-60');
console.log(`P1: min=${p1.min} total=${p1.total}  P2: min=${p2.min} total=${p2.total}`);

const jobs = [
  {dir: 'out/ru-names-30', out: 'public/voice-ru-names-30.mp3', prefix: 'NM30', timing: 'src/names30Timing.ts', mix: 'scripts/mix-names30.mjs', min: p1.min},
  {dir: 'out/ru-names-60', out: 'public/voice-ru-names-60.mp3', prefix: 'NM60', timing: 'src/names60Timing.ts', mix: 'scripts/mix-names60.mjs', min: p2.min},
  {dir: 'out/ru-names-90', out: 'public/voice-ru-names-90.mp3', prefix: 'NM90', timing: 'src/names90Timing.ts', mix: 'scripts/mix-names90.mjs', min: p3min},
];

for (const j of jobs) {
  await run(NODE, ['scripts/assemble-speko.mjs', '--dir', j.dir, '--out', j.out, '--prefix', j.prefix, '--timing', j.timing, '--min', String(j.min)]);

  let ts = await fs.readFile(j.timing, 'utf8');
  const slots = ts.match(new RegExp(`${j.prefix}_SLOTS = \\[([^\\]]+)\\]`))[1].split(',').map((v) => Number(v.trim()));
  let tot = Number(ts.match(new RegExp(`${j.prefix}_TOTAL = (\\d+)`))[1]);
  const pad = T - tot;
  if (pad !== 0) {
    if (pad < 0) throw new Error(`${j.prefix}: total ${tot} exceeds target ${T}`);
    slots[slots.length - 1] += pad;
    tot = T;
    ts = ts.replace(new RegExp(`${j.prefix}_SLOTS = \\[[^\\]]+\\]`), `${j.prefix}_SLOTS = [${slots.join(', ')}]`)
           .replace(new RegExp(`${j.prefix}_TOTAL = \\d+`), `${j.prefix}_TOTAL = ${tot}`);
    await fs.writeFile(j.timing, ts, 'utf8');

    const tmp = j.out.replace(/\.mp3$/, '-padded.mp3');
    await run(FF, ['-y', '-hide_banner', '-loglevel', 'error', '-i', j.out, '-af', 'apad', '-t', (T / FPS).toFixed(3), '-c:a', 'libmp3lame', '-b:a', '192k', tmp]);
    await fs.rename(tmp, j.out);
  }
  console.log(`${j.prefix}: min=${j.min} total=${tot} pad=${pad}`);

  await run(NODE, [j.mix]);
}
console.log('prep done');
