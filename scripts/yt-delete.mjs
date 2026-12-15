// Delete videos from the current channel (scope youtube).
//   node scripts/yt-delete.mjs ID1 ID2 ...
import fs from 'node:fs/promises';

const SECRET = 'C:/Users/UZLIDER/.config/opencode/skills/youtube-autopilot/client_secret.json';
const TOKEN = process.env.YOUTUBE_TOKEN_PATH || 'C:/Users/UZLIDER/.config/opencode/skills/youtube-autopilot/youtube-token.json';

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

for (const id of process.argv.slice(2)) {
  const res = await fetch(`https://www.googleapis.com/youtube/v3/videos?id=${id}`, {method: 'DELETE', headers: {authorization: `Bearer ${token.access_token}`}});
  console.log(`${id} -> ${res.status} ${res.ok ? 'deleted' : await res.text()}`);
}
