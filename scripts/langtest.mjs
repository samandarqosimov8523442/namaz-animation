// Klon ovoz turli tillarda ishlayaptimi - 1 satrdan sinov.
// Ishlatish: $env:SPEKO_API_KEY='...'; node scripts/langtest.mjs
import {execFileSync} from 'node:child_process';
import {promises as fs} from 'node:fs';

const VOICE = '839f7c65-af92-47b1-8088-8524770ebad0';
const tests = JSON.parse(await fs.readFile('out/langtest.json', 'utf8'));
for (const [lang, sentence] of Object.entries(tests)) {
  const dir = `out/langtest-${lang}`;
  const script = `out/langtest-${lang}.txt`;
  await fs.writeFile(script, `1 | ${sentence}\n`, 'utf8');
  try {
    const out = execFileSync(process.execPath, ['scripts/tts-speko.mjs', '--script', script, '--out', dir, '--voice', VOICE, '--provider', 'cartesia', '--language', lang, '--concurrency', '1'], {encoding: 'utf8', env: process.env});
    const line = out.split(/\r?\n/).find((l) => l.includes('voice-01')) || out.split(/\r?\n/).filter(Boolean).at(-1);
    console.log(`${lang}: OK ${line.trim()}`);
  } catch (e) {
    console.log(`${lang}: FAIL ${String(e.stderr || e.message).split(/\r?\n/).filter((l) => l.includes('HTTP') || l.includes('Error')).slice(0, 2).join(' | ')}`);
  }
}
