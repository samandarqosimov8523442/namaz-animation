// Search my own channel uploads by keyword.
//   node scripts/yt-search-mine.mjs phone mother
import fs from 'node:fs/promises';

const SECRET = 'C:/Users/UZLIDER/.config/opencode/skills/youtube-autopilot/client_secret.json';
const TOKEN = process.env.YOUTUBE_TOKEN_PATH || 'C:/Users/UZLIDER/.config/opencode/skills/youtube-autopilot/youtube-token.json';
const secret = JSON.parse(await fs.readFile(SECRET, 'utf8'));
const oauth = secret.installed ?? secret.web;
let token = JSON.parse(await fs.readFile(TOKEN, 'utf8'));
const res = await fetch('https://oauth2.googleapis.com/token', {
  method: 'POST',
  headers: {'content-type': 'application/x-www-form-urlencoded'},
  body: new URLSearchParams({client_id: oauth.client_id, client_secret: oauth.client_secret, refresh_token: token.refresh_token, grant_type: 'refresh_token'}),
});
const body = await res.json();
if (!res.ok) throw new Error('refresh failed: ' + JSON.stringify(body));
token = {...token, ...body, expiry_date: Date.now() + body.expires_in * 1000};
await fs.writeFile(TOKEN, JSON.stringify(token, null, 2), {mode: 0o600});

const queries = process.argv.slice(2);
for (const q of queries) {
  const r = await fetch('https://www.googleapis.com/youtube/v3/search?part=snippet&forMine=true&type=video&maxResults=10&q=' + encodeURIComponent(q), {
    headers: {authorization: `Bearer ${token.access_token}`},
  });
  const j = await r.json();
  if (!r.ok) throw new Error(`${q} -> ${r.status} ${JSON.stringify(j).slice(0, 300)}`);
  console.log(`--- ${q}`);
  for (const it of j.items ?? []) {
    console.log(`${it.id.videoId}  ${it.snippet.publishedAt.slice(0, 10)}  ${it.snippet.title}`);
  }
}
