// Oxirgi yuklangan videolarni ko'rsatadi (private ham).
//   node scripts/yt-recent.mjs [count]
import fs from 'node:fs/promises';

const SECRET = 'C:/Users/UZLIDER/.config/opencode/skills/youtube-autopilot/client_secret.json';
const TOKEN = process.env.YOUTUBE_TOKEN_PATH || 'C:/Users/UZLIDER/.config/opencode/skills/youtube-autopilot/youtube-token.json';
const count = Number(process.argv[2] ?? 10);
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
const auth = {authorization: `Bearer ${token.access_token}`};

const ch = await (await fetch('https://www.googleapis.com/youtube/v3/channels?part=contentDetails,snippet&mine=true', {headers: auth})).json();
if (!ch.items?.length) throw new Error('channel not found: ' + JSON.stringify(ch).slice(0, 300));
const uploads = ch.items[0].contentDetails.relatedPlaylists.uploads;
const pl = await (await fetch(`https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&maxResults=${count}&playlistId=${uploads}`, {headers: auth})).json();
if (!pl.items) throw new Error('playlist failed: ' + JSON.stringify(pl).slice(0, 300));
const ids = pl.items.map(i => i.snippet.resourceId.videoId).join(',');
const vids = await (await fetch(`https://www.googleapis.com/youtube/v3/videos?part=snippet,status,contentDetails&id=${ids}`, {headers: auth})).json();
console.log(`CHANNEL: ${ch.items[0].snippet.title}`);
for (const v of vids.items ?? []) {
  console.log(`${v.id}  ${v.status.privacyStatus.padEnd(7)}  ${v.contentDetails.duration.padEnd(7)}  ${v.snippet.title}`);
}
