// Qaysi YouTube kanal ulanganini ko'rsatadi: node scripts/yt-channel.mjs [tokenPath]
import fs from 'node:fs/promises';
const SECRET = 'C:/Users/UZLIDER/.config/opencode/skills/youtube-autopilot/client_secret.json';
const TOKEN = process.argv[2] || process.env.YOUTUBE_TOKEN_PATH || 'C:/Users/UZLIDER/.config/opencode/skills/youtube-autopilot/youtube-token.json';
const secret = JSON.parse(await fs.readFile(SECRET, 'utf8'));
const oauth = secret.installed ?? secret.web;
let token = JSON.parse(await fs.readFile(TOKEN, 'utf8'));
const res = await fetch('https://oauth2.googleapis.com/token', {method: 'POST', headers: {'content-type': 'application/x-www-form-urlencoded'}, body: new URLSearchParams({client_id: oauth.client_id, client_secret: oauth.client_secret, refresh_token: token.refresh_token, grant_type: 'refresh_token'})});
const body = await res.json();
token = {...token, ...body};
const r = await fetch('https://www.googleapis.com/youtube/v3/channels?part=snippet&mine=true', {headers: {authorization: `Bearer ${token.access_token}`}});
const j = await r.json();
const c = j.items?.[0];
console.log(c ? `${c.id} | ${c.snippet.title}` : JSON.stringify(j));
