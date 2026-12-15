// Mavjud (private) videolarga publishAt qo'yib rejalashtiradi — qayta yuklamasdan.
//   node scripts/yt-schedule.mjs --manifest out/sched.json --start "+1h" --every 60
// manifest: [{ "id": "...", "start": "+2h" (ixtiyoriy) }]
// Token: YOUTUBE_TOKEN_PATH (default EN kanal).
import fs from 'node:fs/promises';

const SECRET = 'C:/Users/UZLIDER/.config/opencode/skills/youtube-autopilot/client_secret.json';
const TOKEN = process.env.YOUTUBE_TOKEN_PATH || 'C:/Users/UZLIDER/.config/opencode/skills/youtube-autopilot/youtube-token.json';
const arg = (n, d = '') => {
  const i = process.argv.indexOf(`--${n}`);
  return i >= 0 && process.argv[i + 1] !== undefined ? process.argv[i + 1] : d;
};

const parseWhen = (raw, offsetMinutes = 0) => {
  if (!raw) throw new Error('--start kerak');
  let d;
  const m = raw.match(/^\+(\d+(?:\.\d+)?)([mh])$/i);
  if (m) d = new Date(Date.now() + Number(m[1]) * (m[2].toLowerCase() === 'h' ? 3600e3 : 60e3));
  else d = new Date(raw);
  if (Number.isNaN(d.getTime())) throw new Error(`start noto'g'ri: ${raw}`);
  return new Date(d.getTime() + offsetMinutes * 60e3).toISOString();
};

const secret = JSON.parse(await fs.readFile(SECRET, 'utf8'));
const oauth = secret.installed ?? secret.web;
let token = JSON.parse(await fs.readFile(TOKEN, 'utf8'));

const refresh = async () => {
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: {'content-type': 'application/x-www-form-urlencoded'},
    body: new URLSearchParams({
      client_id: oauth.client_id,
      client_secret: oauth.client_secret,
      refresh_token: token.refresh_token,
      grant_type: 'refresh_token',
    }),
  });
  const body = await res.json();
  if (!res.ok) throw new Error('refresh failed: ' + JSON.stringify(body));
  token = {...token, ...body, expiry_date: Date.now() + body.expires_in * 1000};
  await fs.writeFile(TOKEN, JSON.stringify(token, null, 2), {mode: 0o600});
};
if (!token.access_token || (token.expiry_date && Date.now() > token.expiry_date - 60000)) await refresh();

const H = {authorization: `Bearer ${token.access_token}`, 'content-type': 'application/json'};
const items = JSON.parse(await fs.readFile(arg('manifest'), 'utf8'));
const every = Number(arg('every', '60'));
const out = [];

let i = 0;
for (const it of items) {
  const when = parseWhen(it.start ?? arg('start'), i * every);
  const r = await fetch('https://www.googleapis.com/youtube/v3/videos?part=status', {
    method: 'PUT',
    headers: H,
    body: JSON.stringify({id: it.id, status: {privacyStatus: 'private', publishAt: when, selfDeclaredMadeForKids: false}}),
  });
  const b = await r.json();
  if (!r.ok) {
    console.log(`FAIL ${it.id} ${r.status} ${JSON.stringify(b).slice(0, 200)}`);
  } else {
    console.log(`SCHEDULED ${it.id} -> ${when}`);
    out.push({id: it.id, publishAt: when});
  }
  i += 1;
}
console.log(JSON.stringify(out, null, 2));
