// gh run log'idan kadrlar tezligini chiqarish: node scripts/log-speed.mjs out\gh-run-fail3.log
import {readFileSync} from 'node:fs';
const raw = readFileSync(process.argv[2] || 'out/gh-run-fail3.log');
let txt = raw[0] === 0xff && raw[1] === 0xfe ? raw.toString('utf16le') : raw.toString('utf8');
txt = txt.replace(/\0/g, '');
const L = txt.split(/\r?\n/);
let last = '';
for (const l of L) {
  const clean = l.replace(/\x1b\[[0-9;]*m/g, '');
  const m = clean.match(/T(\d\d:\d\d:\d\d)\.\d+Z\s+(Rendered (\d+)\/126(?:, time remaining: ([^,]+(?:\s\S+)?))?|Encoded (\d+)\/126|chunk (\S+)|.*TimeoutError.*)/);
  if (!m) continue;
  const key = m[2].replace(/, time remaining.*/, '');
  if (key !== last) {
    last = key;
    console.log(m[1], '|', m[2]);
  }
}
