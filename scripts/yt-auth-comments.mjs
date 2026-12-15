// Auth for the English channel with youtube.force-ssl (upload + comments).
//   node scripts/yt-auth-comments.mjs
// Saves to skills/youtube-autopilot/youtube-token.json (same file the uploader uses).
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import os from 'node:os';
import {randomBytes} from 'node:crypto';

const SCOPE = 'https://www.googleapis.com/auth/youtube.force-ssl';
const base = path.join(os.homedir(), '.config', 'opencode', 'skills', 'youtube-autopilot');
const secretPath = path.join(base, 'client_secret.json');
const tokenPath = process.env.YOUTUBE_TOKEN_PATH || path.join(base, 'youtube-token.json');

const secret = JSON.parse(await fs.readFile(secretPath, 'utf8'));
const oauth = secret.installed ?? secret.web;

const port = Number(process.env.YOUTUBE_OAUTH_PORT ?? 43817);
const redirectUri = `http://127.0.0.1:${port}/callback`;
const state = randomBytes(16).toString('hex');
const url =
  'https://accounts.google.com/o/oauth2/v2/auth?' +
  new URLSearchParams({
    client_id: oauth.client_id,
    redirect_uri: redirectUri,
    response_type: 'code',
    scope: SCOPE,
    access_type: 'offline',
    prompt: 'consent',
    state,
  });

console.log('AUTH_URL::' + url);
const server = http.createServer();
const code = await new Promise((resolve, reject) => {
  const timer = setTimeout(() => reject(new Error('OAuth callback timed out (5 min)')), 5 * 60 * 1000);
  server.on('request', (req, res) => {
    const u = new URL(req.url ?? '/', redirectUri);
    if (u.pathname !== '/callback' || u.searchParams.get('state') !== state) {
      res.writeHead(404);
      res.end();
      return;
    }
    const c = u.searchParams.get('code');
    const err = u.searchParams.get('error');
    res.writeHead(200, {'Content-Type': 'text/plain; charset=utf-8'});
    res.end(c ? 'Authorization received. You can close this window.' : 'Authorization failed: ' + err);
    clearTimeout(timer);
    server.close();
    if (c) resolve(c);
    else reject(new Error('Authorization failed: ' + err));
  });
  server.listen(port, '127.0.0.1', () => console.error(`Waiting for OAuth callback on ${redirectUri}`));
});

const res = await fetch('https://oauth2.googleapis.com/token', {
  method: 'POST',
  headers: {'Content-Type': 'application/x-www-form-urlencoded'},
  body: new URLSearchParams({
    code,
    client_id: oauth.client_id,
    client_secret: oauth.client_secret,
    redirect_uri: redirectUri,
    grant_type: 'authorization_code',
  }),
});
const body = await res.json();
if (!res.ok) throw new Error('Token exchange failed: ' + JSON.stringify(body));
const token = {...body, expiry_date: Date.now() + body.expires_in * 1000};
await fs.mkdir(path.dirname(tokenPath), {recursive: true});
await fs.writeFile(tokenPath, JSON.stringify(token, null, 2), {mode: 0o600});
console.log('TOKEN_SAVED::' + tokenPath);
process.exit(0);
