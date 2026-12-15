// Railway uchun yengil server: render holatini ko'rsatadi va tugagan MP4 ni yuklab berish imkonini beradi.
// Reja: 1) render fonda boshlanadi  2) / holat  3) /file final mp4  4) /healthz
import http from 'node:http';
import {spawn} from 'node:child_process';
import {createReadStream, promises as fs} from 'node:fs';

const PORT = Number(process.env.PORT || 8080);
const OUT = process.env.OUT || 'out/cloud-render.mp4';
const composition = process.env.COMPOSITION || 'RamadanEn';
const audio = process.env.AUDIO || 'public/voice-en-ramadan.mp3';
const logFile = 'out/cloud-render.log';

const state = {status: 'starting', startedAt: new Date().toISOString(), finishedAt: null, error: null, sizeMB: null};

async function startRender() {
  await fs.mkdir('out', {recursive: true});
  const log = await fs.open(logFile, 'a');
  const p = spawn('node', ['scripts/render-cloud.mjs', '--composition', composition, '--audio', audio, '--out', OUT], {
    env: {...process.env},
    stdio: ['ignore', log.fd, log.fd],
  });
  state.status = 'rendering';
  p.on('close', async (code) => {
    state.finishedAt = new Date().toISOString();
    if (code === 0) {
      state.status = 'done';
      state.sizeMB = +((await fs.stat(OUT)).size / 1048576).toFixed(1);
    } else {
      state.status = 'failed';
      state.error = `render exit ${code}`;
    }
  });
  p.on('error', (e) => {
    state.status = 'failed';
    state.error = String(e.message || e);
  });
}

const json = (res, code, body) => {
  res.writeHead(code, {'content-type': 'application/json; charset=utf-8'});
  res.end(JSON.stringify(body, null, 2));
};

startRender().catch((e) => {
  state.status = 'failed';
  state.error = String(e.message || e);
});

http
  .createServer(async (req, res) => {
    const url = new URL(req.url, `http://localhost:${PORT}`);
    if (url.pathname === '/healthz') return json(res, 200, {ok: true});
    if (url.pathname === '/status') {
      const tail = await fs.readFile(logFile, 'utf8').then((t) => t.split(/\r?\n/).slice(-25)).catch(() => []);
      return json(res, 200, {...state, logTail: tail});
    }
    if (url.pathname === '/file') {
      const st = await fs.stat(OUT).catch(() => null);
      if (!st) return json(res, 404, {error: 'fayl hali tayyor emas', status: state.status});
      res.writeHead(200, {'content-type': 'video/mp4', 'content-length': st.size, 'content-disposition': 'attachment; filename="video.mp4"'});
      return createReadStream(OUT).pipe(res);
    }
    if (url.pathname === '/') {
      const tail = await fs.readFile(logFile, 'utf8').then((t) => t.split(/\r?\n/).slice(-12).join('\n')).catch(() => '');
      res.writeHead(200, {'content-type': 'text/plain; charset=utf-8'});
      return res.end(`status: ${state.status}\nstarted: ${state.startedAt}\nfinished: ${state.finishedAt || '-'}\nsize: ${state.sizeMB ? state.sizeMB + ' MB' : '-'}\n\n${tail}\n`);
    }
    return json(res, 404, {error: 'yo\'q'});
  })
  .listen(PORT, () => console.log(`listening on ${PORT}`));
