// Batch YouTube upload from a UTF-8 JSON manifest (no shell encoding issues).
//   node scripts/yt-upload-batch.mjs --manifest out/yt-manifest.json --privacy private --log out/yt-batch.log
//   --publish-at "+1h" | "2026-12-11T20:00:00+05:00"  -> schedule: private now, public at that time
import fs from 'node:fs/promises';

const SECRET = 'C:/Users/UZLIDER/.config/opencode/skills/youtube-autopilot/client_secret.json';
const TOKEN = process.env.YOUTUBE_TOKEN_PATH || 'C:/Users/UZLIDER/.config/opencode/skills/youtube-autopilot/youtube-token.json';
const arg = (n, d = '') => { const i = process.argv.indexOf(`--${n}`); return i >= 0 && process.argv[i + 1] !== undefined ? process.argv[i + 1] : d; };

const manifestPath = arg('manifest', 'out/yt-manifest.json');
const privacy = arg('privacy', 'private');
const logPath = arg('log');
const onlyLang = arg('lang');
const onlyFile = arg('only');

// --publish-at "+1h" (relative) yoki ISO sana
const parsePublishAt = (raw) => {
  if (!raw) return '';
  const m = raw.match(/^\+(\d+(?:\.\d+)?)([mh])$/i);
  if (m) return new Date(Date.now() + Number(m[1]) * (m[2].toLowerCase() === 'h' ? 3600e3 : 60e3)).toISOString();
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) throw new Error(`publish-at noto'g'ri: ${raw}`);
  return d.toISOString();
};
const publishAt = parsePublishAt(arg('publish-at', ''));

const manifest = JSON.parse(await fs.readFile(manifestPath, 'utf8'));
const out = [];
const logLine = async (s) => { console.log(s); if (logPath) await fs.appendFile(logPath, s + '\n'); };

const secret = JSON.parse(await fs.readFile(SECRET, 'utf8'));
const oauth = secret.installed ?? secret.web;
let token = JSON.parse(await fs.readFile(TOKEN, 'utf8'));

async function refresh() {
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: {'content-type': 'application/x-www-form-urlencoded'},
    body: new URLSearchParams({client_id: oauth.client_id, client_secret: oauth.client_secret, refresh_token: token.refresh_token, grant_type: 'refresh_token'}),
  });
  const body = await res.json();
  if (!res.ok) throw new Error('refresh failed: ' + JSON.stringify(body));
  token = {...token, ...body, expiry_date: Date.now() + body.expires_in * 1000};
  await fs.writeFile(TOKEN, JSON.stringify(token, null, 2), {mode: 0o600});
}
if (!token.access_token || (token.expiry_date && Date.now() > token.expiry_date - 60000)) await refresh();

for (const item of manifest) {
  if (onlyLang && item.lang !== onlyLang) continue;
  if (onlyFile && !item.file.includes(onlyFile)) continue;
  const stat = await fs.stat(item.file).catch(() => null);
  if (!stat?.isFile() || !stat.size) { await logLine('MISSING ' + item.file); continue; }

  const meta = {
    snippet: {
      title: item.title,
      description: item.description,
      tags: item.tags ?? [],
      categoryId: String(item.categoryId ?? '22'),
      defaultLanguage: item.lang,
      defaultAudioLanguage: item.lang,
    },
    status: publishAt
      ? {privacyStatus: 'private', publishAt, selfDeclaredMadeForKids: false}
      : {privacyStatus: privacy, selfDeclaredMadeForKids: false},
  };

  const init = await fetch('https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status', {
    method: 'POST',
    headers: {
      authorization: `Bearer ${token.access_token}`,
      'content-type': 'application/json',
      'x-upload-content-type': 'video/mp4',
      'x-upload-content-length': String(stat.size),
    },
    body: JSON.stringify(meta),
  });
  if (!init.ok) {
    const err = await init.text();
    await logLine(`INIT FAIL ${item.file} ${init.status} ${err.slice(0, 300)}`);
    continue;
  }
  const location = init.headers.get('location');
  const bytes = await fs.readFile(item.file);
  const up = await fetch(location, {method: 'PUT', headers: {'content-type': 'video/mp4'}, body: bytes});
  const body = await up.json().catch(() => ({}));
  if (!up.ok) { await logLine(`UPLOAD FAIL ${item.file} ${up.status} ${JSON.stringify(body).slice(0, 300)}`); continue; }
  await logLine(`OK ${item.lang} ${body.id} ${item.title}`);
  out.push({lang: item.lang, id: body.id, url: `https://www.youtube.com/watch?v=${body.id}`, title: item.title});
}
if (logPath) await fs.writeFile(logPath + '.json', JSON.stringify(out, null, 2), 'utf8');
console.log(JSON.stringify(out, null, 2));
