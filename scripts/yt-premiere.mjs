// YouTube PREMIERE (jonli premyera) yaratish: private video ni broadcast ga bog'laydi.
// Talab: kanalda live streaming yoqilgan bo'lishi shart, aks holda API 403 liveStreamingNotEnabled qaytaradi.
//   node scripts/yt-premiere.mjs --video <ID> --start "+1h"
//   node scripts/yt-premiere.mjs --video <ID> --start "2026-12-15T18:00:00+05:00" --privacy public
//   node scripts/yt-premiere.mjs --manifest out/yt-manifest-premiere.json --every 60   (nechchi daqiqa farq bilan)
// Token: YOUTUBE_TOKEN_PATH (default EN kanal tokeni).
import fs from 'node:fs/promises';

const SECRET = 'C:/Users/UZLIDER/.config/opencode/skills/youtube-autopilot/client_secret.json';
const TOKEN = process.env.YOUTUBE_TOKEN_PATH || 'C:/Users/UZLIDER/.config/opencode/skills/youtube-autopilot/youtube-token.json';
const arg = (n, d = '') => {
  const i = process.argv.indexOf(`--${n}`);
  return i >= 0 && process.argv[i + 1] !== undefined ? process.argv[i + 1] : d;
};

const parseWhen = (raw, offsetMinutes = 0) => {
  if (!raw) throw new Error('--start kerak ("+1h" yoki ISO)');
  let d;
  const m = raw.match(/^\+(\d+(?:\.\d+)?)([mh])$/i);
  if (m) d = new Date(Date.now() + Number(m[1]) * (m[2].toLowerCase() === 'h' ? 3600e3 : 60e3));
  else d = new Date(raw);
  if (Number.isNaN(d.getTime())) throw new Error(`--start noto'g'ri: ${raw}`);
  return new Date(d.getTime() + offsetMinutes * 60e3);
};

const secret = JSON.parse(await fs.readFile(SECRET, 'utf8'));
const oauth = secret.installed ?? secret.web;
let token = JSON.parse(await fs.readFile(TOKEN, 'utf8'));

async function auth() {
  if (token.access_token && token.expiry_date && Date.now() < token.expiry_date - 60000) return token.access_token;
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
  return token.access_token;
}

const at = await auth();
const H = {authorization: `Bearer ${at}`, 'content-type': 'application/json'};

const videoInfo = async (id) => {
  const r = await fetch(`https://www.googleapis.com/youtube/v3/videos?part=snippet,status&id=${id}`, {headers: H});
  const j = await r.json();
  const v = j.items?.[0];
  if (!v) throw new Error('video topilmadi: ' + id + ' ' + JSON.stringify(j).slice(0, 200));
  return v;
};

const premiere = async (videoId, startIso, privacy) => {
  const v = await videoInfo(videoId);
  if (v.status.publishAt) {
    console.log(`WARN ${videoId} publishAt=${v.status.publishAt} — premyera uchun publishAt NULL bo'lishi kerak`);
  }
  const ins = await fetch('https://www.googleapis.com/youtube/v3/liveBroadcasts?part=snippet,status,contentDetails', {
    method: 'POST',
    headers: H,
    body: JSON.stringify({
      snippet: {title: v.snippet.title, description: v.snippet.description, scheduledStartTime: startIso},
      status: {privacyStatus: privacy, selfDeclaredMadeForKids: false},
      contentDetails: {
        enableAutoStart: true,
        enableAutoStop: true,
        recordFromStart: true,
        monitorStream: {enableMonitorStream: false},
        latencyPreference: 'normal',
      },
    }),
  });
  const b = await ins.json();
  if (!ins.ok) throw new Error(`insert FAIL ${ins.status} ${JSON.stringify(b).slice(0, 300)}`);
  const bid = b.id;
  const bind = await fetch(`https://www.googleapis.com/youtube/v3/liveBroadcasts/bind?part=id,contentDetails&id=${bid}&videoId=${videoId}`, {
    method: 'POST',
    headers: H,
  });
  const bb = await bind.json();
  if (!bind.ok) {
    await fetch(`https://www.googleapis.com/youtube/v3/liveBroadcasts?id=${bid}`, {method: 'DELETE', headers: H});
    throw new Error(`bind FAIL ${bind.status} ${JSON.stringify(bb).slice(0, 300)}`);
  }
  return {broadcastId: bid, videoId, startIso, url: `https://www.youtube.com/watch?v=${videoId}`};
};

const single = arg('video');
const manifestPath = arg('manifest');
const start = arg('start', '');
const privacy = arg('privacy', 'public');
const every = Number(arg('every', '60'));

const out = [];
if (single) {
  out.push(await premiere(single, parseWhen(start).toISOString(), privacy));
} else if (manifestPath) {
  const items = JSON.parse(await fs.readFile(manifestPath, 'utf8'));
  let i = 0;
  for (const it of items) {
    const when = it.start ? parseWhen(it.start, i * every).toISOString() : parseWhen(start, i * every).toISOString();
    try {
      out.push(await premiere(it.id, when, it.privacy ?? privacy));
      console.log(`OK ${it.id} premiere @ ${when}`);
    } catch (e) {
      console.log(`FAIL ${it.id} ${String(e.message).slice(0, 200)}`);
    }
    i += 1;
  }
} else {
  throw new Error('--video yoki --manifest kerak');
}
console.log(JSON.stringify(out, null, 2));
