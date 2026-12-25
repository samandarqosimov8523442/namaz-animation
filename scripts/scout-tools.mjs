// Hourly tool/plugin scout for Soma Studio. No installs, no secrets. Writes out/tool-scout-report.md
import {mkdir, writeFile} from 'node:fs/promises';

const repos = [
  {repo: 'remotion-dev/remotion', why: 'Remotion core/plugins'},
  {repo: 'heygen-com/hyperframes', why: 'HyperFrames renderer'},
  {repo: 'resemble-ai/chatterbox', why: 'Chatterbox TTS'},
  {repo: 'Ming-H/voice-studio', why: 'Local voice studio (Qwen3-TTS)'},
  {repo: 'msrbuilds/voice-studio', why: 'Local voice studio alt'},
  {repo: 'BtbN/FFmpeg-Builds', why: 'FFmpeg Windows builds'},
  {repo: 'porjo/youtubeuploader', why: 'YouTube upload CLI'},
  {repo: 'slhck/ffmpeg-normalize', why: 'Loudness batch normalize'},
];

const npmPkgs = ['remotion', '@remotion/cli', '@remotion/media', '@remotion/luts', '@remotion/captions'];
const pypiPkgs = ['chatterbox-tts', 'ffmpeg-normalize'];

const H = {
  'User-Agent': 'soma-tool-scout',
  Accept: 'application/vnd.github+json',
  ...(process.env.GITHUB_TOKEN ? {Authorization: `Bearer ${process.env.GITHUB_TOKEN}`} : {}),
};

async function j(url, headers = H) {
  const res = await fetch(url, {headers});
  const text = await res.text();
  if (!res.ok) return {error: `${res.status} ${res.statusText}`, body: text.slice(0, 200)};
  try { return JSON.parse(text); } catch { return {raw: text.slice(0, 500)}; }
}

async function ghRepo(repo) {
  const r = await j(`https://api.github.com/repos/${repo}`);
  if (r.error) return {repo, error: r.error};
  return {
    repo,
    stars: r.stargazers_count,
    forks: r.forks_count,
    open_issues: r.open_issues_count,
    pushed: r.pushed_at,
    license: r.license?.spdx_id || '-',
    archived: r.archived,
    desc: (r.description || '').slice(0, 140),
    url: r.html_url,
  };
}

async function ghLatest(repo) {
  const r = await j(`https://api.github.com/repos/${repo}/releases/latest`);
  if (r.error) return {repo, error: r.error};
  return {
    repo,
    tag: r.tag_name,
    name: r.name,
    published: r.published_at,
    url: r.html_url,
    assets: (r.assets || []).slice(0, 5).map((a) => ({name: a.name, sizeMB: +(a.size / 1048576).toFixed(1), downloads: a.download_count})),
    body: (r.body || '').slice(0, 600),
  };
}

async function ghCommits(repo) {
  const r = await j(`https://api.github.com/repos/${repo}/commits?per_page=3`);
  if (r.error) return [];
  return (Array.isArray(r) ? r : []).map((c) => ({sha: c.sha?.slice(0, 7), date: c.commit?.author?.date, msg: (c.commit?.message || '').split('\n')[0].slice(0, 120)}));
}

async function npmLatest(pkg) {
  const r = await j(`https://registry.npmjs.org/${encodeURIComponent(pkg)}/latest`, {'User-Agent': 'soma-tool-scout'});
  if (r.error) return {pkg, error: r.error};
  return {pkg, version: r.version, date: r.time?.[r.version] || r._npmOperationalInternal?.tmp || '-', license: r.license || '-'};
}

async function pypiLatest(pkg) {
  const r = await j(`https://pypi.org/pypi/${pkg}/json`, {'User-Agent': 'soma-tool-scout'});
  if (r.error) return {pkg, error: r.error};
  return {pkg, version: r.info?.version, released: (r.urls?.[0]?.upload_time_iso_8601 || r.info?.version && '-'), license: (r.info?.license || '-').slice(0, 60), summary: (r.info?.summary || '').slice(0, 140)};
}

const now = new Date().toISOString();
const repoInfos = [];
const releases = [];
const commits = [];
for (const t of repos) {
  repoInfos.push({...(await ghRepo(t.repo)), why: t.why});
  releases.push({...(await ghLatest(t.repo)), why: t.why});
  commits.push({repo: t.repo, commits: await ghCommits(t.repo)});
}
const npm = [];
for (const p of npmPkgs) npm.push(await npmLatest(p));
const pypi = [];
for (const p of pypiPkgs) pypi.push(await pypiLatest(p));

const lines = [];
lines.push(`# Tool Scout Report`);
lines.push(``);
lines.push(`Generated: ${now}`);
lines.push(``);
lines.push(`## Repos (status)`);
lines.push(`| Repo | Stars | Forks | Open issues | Pushed | License | Archived | Why |`);
lines.push(`|---|---:|---:|---:|---|---|---|---|`);
for (const r of repoInfos) lines.push(`| ${r.repo} | ${r.stars ?? '-'} | ${r.forks ?? '-'} | ${r.open_issues ?? '-'} | ${r.pushed || r.error || '-'} | ${r.license || '-'} | ${r.archived ?? '-'} | ${r.why} |`);
lines.push(``);
lines.push(`## Latest releases`);
for (const r of releases) {
  lines.push(`### ${r.repo}`);
  if (r.error) { lines.push(`- Error: ${r.error}`); lines.push(''); continue; }
  lines.push(`- Tag: ${r.tag} | Published: ${r.published} | ${r.url}`);
  if (r.assets?.length) {
    lines.push(`- Assets:`);
    for (const a of r.assets) lines.push(`  - ${a.name} (${a.sizeMB} MB, downloads: ${a.downloads})`);
  }
  if (r.body) lines.push(`- Notes: ${r.body.replace(/\s+/g, ' ').slice(0, 500)}`);
  lines.push('');
}
lines.push(`## Recent commits`);
for (const c of commits) {
  lines.push(`### ${c.repo}`);
  if (!c.commits.length) { lines.push('- none / error'); continue; }
  for (const x of c.commits) lines.push(`- ${x.date} ${x.sha} ${x.msg}`);
  lines.push('');
}
lines.push(`## npm latest`);
lines.push(`| Package | Version | Date | License |`);
lines.push(`|---|---|---|---|`);
for (const n of npm) lines.push(`| ${n.pkg} | ${n.version || n.error || '-'} | ${n.date || '-'} | ${n.license || '-'} |`);
lines.push(``);
lines.push(`## PyPI latest`);
lines.push(`| Package | Version | Released | License | Summary |`);
lines.push(`|---|---|---|---|---|`);
for (const p of pypi) lines.push(`| ${p.pkg} | ${p.version || p.error || '-'} | ${p.released || '-'} | ${p.license || '-'} | ${(p.summary || '').replace(/\|/g, '/')} |`);
lines.push(``);
lines.push(`## Action hints (no auto-install)`);
lines.push(`- Remotion: bump only if patch/minor is useful; run \`npx.cmd tsc --noEmit\` after.`);
lines.push(`- Chatterbox: retired upstream; do not auto-upgrade.`);
lines.push(`- FFmpeg: only replace if build fixes needed bug; verify \`ffmpeg -version\`.`);
lines.push(`- New tools: install only after license/safety review and explicit approval.`);

await mkdir('out', {recursive: true});
await writeFile('out/tool-scout-report.md', lines.join('\n'));
console.log(`wrote out/tool-scout-report.md repos=${repoInfos.length} npm=${npm.length} pypi=${pypi.length}`);
