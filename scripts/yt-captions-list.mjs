// List captions + language fields for videos.
//   node scripts/yt-captions-list.mjs 9sg1D9GP1-8 rY_P-Vu636M XFXbLkMjsdo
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

const ids = process.argv.slice(2);
const api = async (path) => {
  const r = await fetch('https://www.googleapis.com/youtube/v3/' + path, {headers: {authorization: `Bearer ${token.access_token}`}});
  const j = await r.json();
  if (!r.ok) throw new Error(`${path} -> ${r.status} ${JSON.stringify(j).slice(0, 300)}`);
  return j;
};

for (const id of ids) {
  const v = await api(`videos?part=snippet&id=${id}`);
  const s = v.items?.[0]?.snippet;
  console.log(`=== ${id}  ${s?.title}`);
  console.log(`  defaultLanguage: ${s?.defaultLanguage ?? '-'}  defaultAudioLanguage: ${s?.defaultAudioLanguage ?? '-'}`);
  try {
    const c = await api(`captions?part=snippet&videoId=${id}`);
    if (!c.items?.length) console.log('  captions: NONE');
    for (const it of c.items ?? []) {
      console.log(`  caption: ${it.snippet.language}  ${it.snippet.name ?? ''}  track=${it.snippet.trackKind}  audio=${it.snippet.audioTrackType ?? '-'}  ${it.snippet.isAutoSynced ? 'auto' : 'manual'}`);
    }
  } catch (e) {
    console.log('  captions: ' + String(e.message).slice(0, 160));
  }
}
