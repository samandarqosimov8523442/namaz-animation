import fs from 'node:fs/promises';
const TOKEN = 'C:/Users/UZLIDER/.config/opencode/skills/youtube-autopilot/youtube-token.json';
const SECRET = 'C:/Users/UZLIDER/.config/opencode/skills/youtube-autopilot/client_secret.json';
const secret = JSON.parse(await fs.readFile(SECRET, 'utf8'));
const oauth = secret.installed ?? secret.web;
let token = JSON.parse(await fs.readFile(TOKEN, 'utf8'));
if (!token.access_token || (token.expiry_date && Date.now() > token.expiry_date - 60000)) {
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ client_id: oauth.client_id, client_secret: oauth.client_secret, refresh_token: token.refresh_token, grant_type: 'refresh_token' }),
  });
  const body = await res.json();
  if (!res.ok) throw new Error('refresh: ' + JSON.stringify(body));
  token = { ...token, ...body, expiry_date: Date.now() + body.expires_in * 1000 };
}
const h = { authorization: 'Bearer ' + token.access_token };
const v = await (await fetch('https://www.googleapis.com/youtube/v3/videos?part=snippet,status&id=aVZxBZOWjds', { headers: h })).json();
for (const it of v.items ?? []) {
  console.log('channelId:', it.snippet.channelId, '| channel:', it.snippet.channelTitle, '| privacy:', it.status.privacyStatus, '| title:', it.snippet.title);
}
const ch = await (await fetch('https://www.googleapis.com/youtube/v3/channels?part=snippet&mine=true', { headers: h })).json();
for (const c of ch.items ?? []) console.log('token kanali:', c.id, c.snippet.title);

