// YouTube video metadata update (title / description / tags / language).
// Uses raw REST + the existing OAuth token from youtube-autopilot.
//   node scripts/yt-update.mjs --id VIDEO_ID --title "..." --desc-file desc.txt --tags "a,b,c"
import fs from 'node:fs/promises';

const SECRET = 'C:/Users/UZLIDER/.config/opencode/skills/youtube-autopilot/client_secret.json';
const TOKEN = process.env.YOUTUBE_TOKEN_PATH || 'C:/Users/UZLIDER/.config/opencode/skills/youtube-autopilot/youtube-token.json';

const arg = (n, d = '') => { const i = process.argv.indexOf(`--${n}`); return i >= 0 && process.argv[i + 1] !== undefined ? process.argv[i + 1] : d; };
const id = arg('id');
if (!id) { console.error('--id kerak'); process.exit(1); }

const secret = JSON.parse(await fs.readFile(SECRET, 'utf8'));
const oauth = secret.installed ?? secret.web;
let token = JSON.parse(await fs.readFile(TOKEN, 'utf8'));

async function refresh() {
  if (!token.refresh_token) throw new Error('refresh_token yoq');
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
const auth = () => ({authorization: `Bearer ${token.access_token}`, 'content-type': 'application/json'});

// 1) joriy snippet
let res = await fetch(`https://www.googleapis.com/youtube/v3/videos?part=snippet&id=${id}`, {headers: auth()});
if (res.status === 401) { await refresh(); res = await fetch(`https://www.googleapis.com/youtube/v3/videos?part=snippet&id=${id}`, {headers: auth()}); }
const cur = await res.json();
if (!res.ok) throw new Error('videos.list: ' + JSON.stringify(cur));
const item = cur.items?.[0];
if (!item) throw new Error('video topilmadi: ' + id);

const descFile = arg('desc-file');
const desc = descFile ? await fs.readFile(descFile, 'utf8') : item.snippet.description;
const tags = arg('tags') ? arg('tags').split(',').map((s) => s.trim()).filter(Boolean) : item.snippet.tags;
const title = arg('title', item.snippet.title);
const lang = arg('lang', item.snippet.defaultLanguage ?? 'en');

const snippet = {
  ...item.snippet,
  title,
  description: desc,
  tags,
  categoryId: arg('category', item.snippet.categoryId ?? '22'),
  defaultLanguage: lang,
  defaultAudioLanguage: lang,
};

res = await fetch('https://www.googleapis.com/youtube/v3/videos?part=snippet', {method: 'PUT', headers: auth(), body: JSON.stringify({id, snippet})});
const upd = await res.json();
if (!res.ok) throw new Error('videos.update: ' + JSON.stringify(upd));
console.log(JSON.stringify({id: upd.id, title: upd.snippet.title, tags: upd.snippet.tags, descLen: upd.snippet.description.length}, null, 2));
