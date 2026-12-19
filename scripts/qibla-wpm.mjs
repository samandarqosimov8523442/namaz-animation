// Qibla: har klip uchun raw/eff so'z tezligi (wpm) hisoboti
import {execFileSync} from 'node:child_process';
import {readFileSync, existsSync} from 'node:fs';
const FF = 'node_modules/@remotion/compositor-win32-x64-msvc/ffprobe.exe';
const lines = JSON.parse(readFileSync('voice/qibla-en.json', 'utf8')).en;
const rowz = [];
for (let i = 0; i < lines.length; i++) {
  const f = `out/qibla-en-voice/voice-${String(i + 1).padStart(2, '0')}.wav`;
  if (!existsSync(f)) continue;
  const d = Number(execFileSync(FF, ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], {encoding: 'utf8'}).trim());
  const words = lines[i].trim().split(/\s+/).length;
  rowz.push({i: i + 1, words, d, rawWpm: (words / d) * 60, effWpm: ((words / d) * 60) * 0.76});
}
for (const r of rowz) console.log(`${String(r.i).padStart(2)} w=${String(r.words).padStart(2)} dur=${r.d.toFixed(2)}s raw=${r.rawWpm.toFixed(0)}wpm eff@0.76=${r.effWpm.toFixed(0)}wpm`);
const avg = rowz.reduce((a, r) => a + r.words, 0) / rowz.reduce((a, r) => a + r.d, 0) * 60;
console.log(`avg raw=${avg.toFixed(0)} wpm; fast (>165 eff): ${rowz.filter((r) => r.effWpm > 165).map((r) => r.i + ':' + r.effWpm.toFixed(0)).join(' ')}`);
