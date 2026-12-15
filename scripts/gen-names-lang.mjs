// RU sahna massivlaridan EN/HI tarjima sahnalarini yasaydi.
// Matn manbai: voice/script-names-{1,2,3}-{en,hi}.txt (har bir klip = bitta sahna).
// Natija: src/namesLang.ts
import {promises as fs} from 'node:fs';

const theme = await fs.readFile('src/theme.ts', 'utf8');
const parts = [
  {part: 30, script: 1, ru: 'NAMES30_SCENES'},
  {part: 60, script: 2, ru: 'NAMES60_SCENES'},
  {part: 90, script: 3, ru: 'NAMES90_SCENES'},
];

const CTA = {
  30: {
    en: {big: 'WHO COUNTS THEM\nENTERS PARADISE', accent: 'ENTERS PARADISE', button: 'NEXT →', text: 'al-Bukhari 2736\nPart two: the next names'},
    hi: {big: 'जो इन्हें गिने\nवह जन्नत में', accent: 'जन्नत में', button: 'आगे →', text: 'अल-बुख़ारी 2736\nदूसरे भाग में: अगले नाम'},
  },
  60: {
    en: {big: 'WHO COUNTS THEM\nENTERS PARADISE', accent: 'ENTERS PARADISE', button: 'NEXT →', text: 'al-Bukhari 2736\nPart three: names 61–99'},
    hi: {big: 'जो इन्हें गिने\nवह जन्नत में', accent: 'जन्नत में', button: 'आगे →', text: 'अल-बुख़ारी 2736\nतीसरे भाग में: नाम 61–99'},
  },
  90: {
    en: {big: 'ALL 99 NAMES\nARE COMPLETE', accent: 'ARE COMPLETE', button: 'SAVE', text: 'al-Bukhari 2736\nWhoever counts them enters Paradise'},
    hi: {big: 'सभी 99 नाम\nपूरे हुए', accent: 'पूरे हुए', button: 'सहेजें', text: 'अल-बुख़ारी 2736\nजो इन्हें गिने वह जन्नत में'},
  },
};

const parseScenes = (src, name) => {
  const m = src.match(new RegExp(`export const ${name}: Scene\\[\\] = \\[\\r?\\n([\\s\\S]*?)\\r?\\n\\];`));
  if (!m) throw new Error(`${name} topilmadi`);
  return m[1].split(/\r?\n/).filter((l) => l.trim().startsWith('{idx:')).map((l) => eval(`(${l.trim().replace(/,$/, '')})`));
};

const parseScript = async (file) => {
  const raw = await fs.readFile(file, 'utf8');
  return raw.split(/\r?\n/).filter((l) => /^\d{2}\|/.test(l)).map((l) => l.slice(l.indexOf('|') + 1));
};

const splitName = (text, sep) => {
  const i = text.indexOf(sep);
  if (i < 0) return [text, ''];
  return [text.slice(0, i).trim(), text.slice(i + sep.length).trim().replace(/[.।]\s*$/, '')];
};

const breakBig = (name, limit, upper) => {
  const s = upper ? name.toUpperCase() : name;
  if (s.length <= limit || !s.includes(' ')) return s;
  const mid = s.length / 2;
  const spaces = [...s.matchAll(/ /g)].map((m) => m.index);
  const best = spaces.reduce((a, b) => (Math.abs(b - mid) < Math.abs(a - mid) ? b : a));
  return s.slice(0, best) + '\n' + s.slice(best + 1);
};

const INTRO = {
  en: {big: 'NAMES OF\nALLAH', from: 'ЧАСТЬ', to: 'PART', names: 'NAMES'},
  hi: {big: 'अल्लाह\nके नाम', from: 'ЧАСТЬ', to: 'भाग', names: 'नाम'},
};

const out = [];
out.push(`// Avtomatik yaratilgan: scripts/gen-names-lang.mjs (${new Date().toISOString()})`);
out.push(`// Manba: src/theme.ts NAMES*_SCENES + voice/script-names-*-{en,hi}.txt`);
out.push(`import type {Scene} from './theme';`);
out.push('');

for (const {part, script, ru} of parts) {
  const ruScenes = parseScenes(theme, ru);
  for (const lang of ['en', 'hi']) {
    const lines = await parseScript(`voice/script-names-${script}-${lang}.txt`);
    if (lines.length !== ruScenes.length) throw new Error(`part ${part} ${lang}: ${lines.length} qator != ${ruScenes.length} sahna`);
    const scenes = ruScenes.map((s, i) => {
      let big, text, src, partLabel, accent, button;
      if (i === 0) {
        big = INTRO[lang].big;
        partLabel = (s.part ?? '').replace(INTRO[lang].from, INTRO[lang].to).replace('ИМЁН', INTRO[lang].names);
      } else if (i === ruScenes.length - 1) {
        ({big, accent, button, text} = CTA[part][lang]);
      } else {
        const [name, desc] = splitName(lines[i], lang === 'en' ? '. ' : '।');
        big = breakBig(name, lang === 'en' ? 14 : 20, lang === 'en');
        text = desc;
        src = (s.src ?? '').replace('ИМЁН', lang === 'en' ? 'NAMES' : 'नाम');
      }
      const obj = {};
      for (const [k, v] of Object.entries(s)) {
        obj[k] = k === 'big' ? big
          : k === 'text' ? text
          : k === 'src' ? src
          : k === 'part' ? partLabel
          : k === 'accent' ? accent
          : k === 'button' ? button
          : v;
      }
      return obj;
    });
    const constName = `NAMES${part}_${lang.toUpperCase()}_SCENES`;
    out.push(`export const ${constName}: Scene[] = [`);
    for (const o of scenes) out.push(`  {${Object.entries(o).map(([k, v]) => `${k}: ${JSON.stringify(v)}`).join(', ')}},`);
    out.push('];');
    out.push('');
  }
}

await fs.writeFile('src/namesLang.ts', out.join('\n'), 'utf8');
console.log('src/namesLang.ts yozildi');
