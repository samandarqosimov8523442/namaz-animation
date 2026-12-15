import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
const serveUrl = await bundle({entryPoint: 'src/index.ts'});
const comp = await selectComposition({serveUrl, id: 'Main', browserExecutable: '/tmp/chromium', chromeMode: 'headless-shell'});
const cuts = [0,57,192,375,550,708,831,1002,1151,1366,1509,1650,1767,1874,1973,2169,2416];
const pick = (process.argv[2] || '0,1,2,3,4,5').split(',').map(Number);
for (const i of pick) {
  const frame = i === 0 ? 60 : cuts[i] + 8 + 75;
  await renderStill({composition: comp, serveUrl, frame, scale: 0.5, output: `out/s${String(i).padStart(2,'0')}.png`, browserExecutable: '/tmp/chromium', chromeMode: 'headless-shell', chromiumOptions: {gl: 'swangle'}});
  console.log('done', i, frame);
}
