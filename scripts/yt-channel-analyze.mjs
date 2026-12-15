// Analyze the English YouTube channel: stats, uploads, top videos, title/duration patterns.
//   node scripts/yt-channel-analyze.mjs [--channel UC...] [--out out/calibration/channel-en.json]
import fs from 'node:fs/promises';

const SECRET = 'C:/Users/UZLIDER/.config/opencode/skills/youtube-autopilot/client_secret.json';
const TOKEN = process.env.YOUTUBE_TOKEN_PATH || 'C:/Users/UZLIDER/.config/opencode/skills/youtube-autopilot/youtube-token.json';
const arg = (n, d = '') => {
  const i = process.argv.indexOf(`--${n}`);
  return i >= 0 && process.argv[i + 1] !== undefined ? process.argv[i + 1] : d;
};
const channelId = arg('channel', 'UC6BWLKlKibh_o_b5xLjo_Gg');
const outPath = arg('out', 'out/calibration/channel-en.json');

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

const api = async (path) => {
  const r = await fetch('https://www.googleapis.com/youtube/v3/' + path, {headers: {authorization: `Bearer ${token.access_token}`}});
  const j = await r.json();
  if (!r.ok) throw new Error(`${path} -> ${r.status} ${JSON.stringify(j).slice(0, 300)}`);
  return j;
};

const ch = await api(`channels?part=snippet,statistics,contentDetails&id=${channelId}`);
const c = ch.items?.[0];
if (!c) throw new Error('channel not found');

const uploads = c.contentDetails.relatedPlaylists.uploads;
const ids = [];
let pageToken = '';
do {
  const p = await api(`playlistItems?part=contentDetails&playlistId=${uploads}&maxResults=50${pageToken ? '&pageToken=' + pageToken : ''}`);
  for (const it of p.items ?? []) ids.push(it.contentDetails.videoId);
  pageToken = p.nextPageToken ?? '';
} while (pageToken && ids.length < 200);

const videos = [];
for (let i = 0; i < ids.length; i += 50) {
  const chunk = ids.slice(i, i + 50).join(',');
  const v = await api(`videos?part=snippet,statistics,contentDetails,status&id=${chunk}`);
  for (const it of v.items ?? []) {
    const sec = parseDur(it.contentDetails.duration);
    videos.push({
      id: it.id,
      title: it.snippet.title,
      publishedAt: it.snippet.publishedAt,
      tags: it.snippet.tags ?? [],
      durationSec: sec,
      views: Number(it.statistics.viewCount ?? 0),
      likes: Number(it.statistics.likeCount ?? 0),
      comments: Number(it.statistics.commentCount ?? 0),
      privacy: it.status.privacyStatus,
      publishAt: it.status.publishAt ?? null,
    });
  }
}

const published = videos.filter((v) => v.privacy === 'public');
const byViews = [...published].sort((a, b) => b.views - a.views);
const avg = published.length ? Math.round(published.reduce((s, v) => s + v.views, 0) / published.length) : 0;
const tagCount = new Map();
for (const v of published) for (const t of v.tags) tagCount.set(t, (tagCount.get(t) ?? 0) + 1);
const tags = [...tagCount.entries()].sort((a, b) => b[1] - a[1]).slice(0, 25).map(([tag, n]) => ({tag, n}));

const summary = {
  channel: {
    id: channelId,
    title: c.snippet.title,
    description: c.snippet.description,
    country: c.snippet.country ?? null,
    subscribers: Number(c.statistics.subscriberCount ?? 0),
    videos: Number(c.statistics.videoCount ?? 0),
    views: Number(c.statistics.viewCount ?? 0),
  },
  analyzedAt: new Date().toISOString(),
  uploadsAnalyzed: videos.length,
  publicVideos: published.length,
  avgViews: avg,
  medianViews: median(published.map((v) => v.views)),
  avgDurationSec: published.length ? Math.round(published.reduce((s, v) => s + v.durationSec, 0) / published.length) : 0,
  top: byViews.slice(0, 12),
  recent: [...published].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).slice(0, 12),
  all: [...published].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).map((v) => ({id: v.id, title: v.title, publishedAt: v.publishedAt, views: v.views, durationSec: v.durationSec})),
  durations: published.map((v) => v.durationSec),
  tags,
  titlePatterns: {
    question: published.filter((v) => v.title.includes('?')).length,
    withPipe: published.filter((v) => v.title.includes('|')).length,
    allCapsWords: published.filter((v) => /\b[A-Z]{3,}\b/.test(v.title)).length,
    avgTitleLength: published.length ? Math.round(published.reduce((s, v) => s + v.title.length, 0) / published.length) : 0,
  },
  unscheduled: videos.filter((v) => v.privacy !== 'public').map((v) => ({id: v.id, title: v.title, privacy: v.privacy, publishAt: v.publishAt})),
};

function parseDur(d) {
  const m = String(d).match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  return m ? Number(m[1] ?? 0) * 3600 + Number(m[2] ?? 0) * 60 + Number(m[3] ?? 0) : 0;
}
function median(arr) {
  if (!arr.length) return 0;
  const s = [...arr].sort((a, b) => a - b);
  return s[Math.floor(s.length / 2)];
}

await fs.mkdir('out/calibration', {recursive: true});
await fs.writeFile(outPath, JSON.stringify(summary, null, 2), 'utf8');

console.log(`CHANNEL: ${summary.channel.title} · ${summary.channel.subscribers} subs · ${summary.channel.videos} videos · ${summary.channel.views} views`);
console.log(`PUBLIC: ${summary.publicVideos} · avg ${summary.avgViews} views · median ${summary.medianViews} · avg ${summary.avgDurationSec}s`);
console.log('TOP:');
for (const v of summary.top.slice(0, 6)) console.log(`  ${v.views}  ${v.durationSec}s  ${v.title}`);
console.log('RECENT:');
for (const v of summary.recent.slice(0, 5)) console.log(`  ${v.publishedAt.slice(0, 10)}  ${v.views}  ${v.title}`);
console.log('TAGS: ' + tags.slice(0, 10).map((t) => t.tag).join(', '));
console.log('PENDING: ' + summary.unscheduled.map((v) => `${v.id} ${v.privacy} ${v.publishAt ?? ''} ${v.title}`).join(' | '));
console.log('SAVED ' + outPath);
