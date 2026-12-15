// Local bridge: accepts audio from Code Mode and writes it to disk.
// POST /clip/NN with raw audio bytes (or JSON {base64}) -> out dir/voice-NN.wav
import http from 'node:http';
import {promises as fs} from 'node:fs';
import path from 'node:path';

const outDir = path.resolve(process.argv[2] || 'out/ru-names-60');
await fs.mkdir(outDir, {recursive: true});

const server = http.createServer(async (req, res) => {
  const m = (req.url || '').match(/^\/clip\/(\d{1,2})$/);
  if (req.method !== 'POST' || !m) {
    res.writeHead(404).end('not found');
    return;
  }
  try {
    const chunks = [];
    for await (const c of req) chunks.push(c);
    const body = Buffer.concat(chunks);
    let data = body;
    if ((req.headers['content-type'] || '').includes('application/json')) {
      const j = JSON.parse(body.toString('utf8'));
      data = Buffer.from(j.base64, 'base64');
    }
    if (data.length < 44 || data.subarray(0, 4).toString('ascii') !== 'RIFF') {
      res.writeHead(400).end('not RIFF');
      return;
    }
    const id = String(m[1]).padStart(2, '0');
    const file = path.join(outDir, `voice-${id}.wav`);
    await fs.writeFile(file, data);
    res.writeHead(200, {'content-type': 'text/plain'}).end(`${file} ${data.length}`);
    console.log(`${id} ${data.length}`);
  } catch (e) {
    res.writeHead(500).end(String(e));
  }
});

server.listen(8787, '127.0.0.1', () => console.log(`ready on 8787 -> ${outDir}`));
