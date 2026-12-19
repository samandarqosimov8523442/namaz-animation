// «QIBLA» — tungi osmon + oltin siyoh uslubidagi 16:9 hikoya (35 sahna, ~4.5 daqiqa).
// Har sahna o'z satri boshlanishida ochiladi (QIBLA_SLOTS ovoz vaqtlaridan).
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Audio, Img, continueRender, delayRender, staticFile, useCurrentFrame} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import {dissolve} from '@remotion/transitions/dissolve';
import {wipe} from '@remotion/transitions/wipe';
import {iris} from '@remotion/transitions/iris';
import {clockWipe} from '@remotion/transitions/clock-wipe';
import {crosswarp} from '@remotion/transitions/crosswarp';
import {zoomBlur} from '@remotion/transitions/zoom-blur';
import {QIBLA_ART} from './qiblaArt';
import {QIBLA_SCENES, QIBLA_SLOTS, QIBLA_TRANS, type QScene} from './qiblaEnScenes';
import {QIBLA_TOTAL} from './qiblaEnTiming';

const W = 1920;
const H = 1080;
const CREAM = '#F5ECD8';
const GOLD_TXT = '#F7D488';

type Tone = 'gold' | 'blue' | 'teal' | 'rose';
const TONES: Record<Tone, {bg: string; accent: string; soft: string}> = {
  gold: {bg: 'linear-gradient(135deg,#05081A 0%,#0D1738 55%,#1B1232 100%)', accent: '#F4C15D', soft: 'rgba(244,193,93,0.15)'},
  blue: {bg: 'linear-gradient(135deg,#030616 0%,#081638 50%,#101B3E 100%)', accent: '#8FB4FF', soft: 'rgba(143,180,255,0.15)'},
  teal: {bg: 'linear-gradient(135deg,#030E14 0%,#082230 52%,#0C1838 100%)', accent: '#7FD8C8', soft: 'rgba(127,216,200,0.14)'},
  rose: {bg: 'linear-gradient(135deg,#0E0618 0%,#22102E 50%,#0E1838 100%)', accent: '#F0A8C8', soft: 'rgba(240,168,200,0.15)'},
};

const LAT = 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+2074,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD';
const AR = 'U+0600-06FF,U+200C-200E,U+2010-2011,U+204F,U+2E41,U+FB50-FDFF,U+FE80-FEFC';
const QFACES: [string, string, string, string][] = [
  ['Inter', 'inter-latin-400-normal.woff2', '400', LAT],
  ['Inter', 'inter-latin-700-normal.woff2', '700', LAT],
  ['Playfair Display', 'playfair-display-latin-700-normal.woff2', '700', LAT],
  ['Amiri', 'amiri-arabic-400-normal.woff2', '400', AR],
];

// Shriftlarni yuklashni kafolatlaydi (still va render ikkalasi uchun).
const QFonts: React.FC<{children: React.ReactNode}> = ({children}) => {
  const [handle] = useState(() => delayRender('qibla-fonts'));
  useEffect(() => {
    Promise.all(QFACES.map(([fam, file, w, ur]) => new FontFace(fam, `url(${staticFile('fonts/' + file)})`, {weight: w, unicodeRange: ur}).load().then((f) => document.fonts.add(f))))
      .then(() => continueRender(handle))
      .catch(() => continueRender(handle));
  }, [handle]);
  return <>{children}</>;
};

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const prog = (f: number, a: number, b: number) => clamp01((f - a) / (b - a));
const easeOut = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);

const star4 = (r: number) =>
  Array.from({length: 8}, (_, i) => {
    const a = ((i * 45 - 90) * Math.PI) / 180;
    const rr = i % 2 ? r * 0.3 : r;
    return `${(Math.cos(a) * rr).toFixed(1)},${(Math.sin(a) * rr).toFixed(1)}`;
  }).join(' ');

const star16 = (r: number) =>
  Array.from({length: 32}, (_, i) => {
    const a = ((i * 11.25 - 90) * Math.PI) / 180;
    const rr = i % 2 ? r * 0.52 : r;
    return `${(Math.cos(a) * rr).toFixed(1)},${(Math.sin(a) * rr).toFixed(1)}`;
  }).join(' ');

const fitFont = (t: string, maxW: number, base: number, k = 0.58) => {
  const longest = Math.max(...t.split('\n').map((l) => l.length), 1);
  return Math.min(base, maxW / (longest * k));
};

// Yulduzlar maydoni — deterministik "random"
const STARS = Array.from({length: 96}, (_, i) => {
  const r1 = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
  const r2 = Math.abs(Math.sin(i * 78.233) * 12543.123) % 1;
  const r3 = Math.abs(Math.sin(i * 39.425) * 9341.77) % 1;
  const x = 30 + r1 * (W - 60);
  const y = 20 + r2 * (H - 40);
  // Katta yulduzlar faqat hoshiya zonasida — matn ustiga tushmasin
  const inText = x > 280 && x < 1640 && y > 96 && y < 930;
  return {x, y, r: 0.9 + r3 * 2.1, ph: r1 * 6.28, big: i % 8 === 0 && !inText, blue: i % 5 === 0};
});

const Kicker: React.FC<{t?: string; c: string; f: number; center?: boolean}> = ({t, c, f, center}) => {
  if (!t) return null;
  const a = easeOut(prog(f, 5, 25));
  const line = <div style={{width: 44, height: 3, borderRadius: 2, background: c, boxShadow: `0 0 14px ${c}`}} />;
  return (
    <div style={{display: 'flex', alignItems: 'center', justifyContent: center ? 'center' : 'flex-start', gap: 16, opacity: a, transform: `translateY(${(1 - a) * 14}px)`, marginBottom: 22}}>
      {line}
      <div style={{fontFamily: 'Inter, sans-serif', fontWeight: 700, fontSize: 25, letterSpacing: 5, color: c, textTransform: 'uppercase', whiteSpace: 'nowrap'}}>{t}</div>
      {center ? line : null}
    </div>
  );
};

const Headline: React.FC<{t?: string; f: number; size: number; align?: 'left' | 'center'; color?: string; delay?: number}> = ({t, f, size, align = 'left', color = CREAM, delay = 10}) => {
  if (!t) return null;
  const lines = t.split('\n');
  return (
    <div style={{fontFamily: '"Playfair Display", serif', fontWeight: 700, fontSize: size, lineHeight: 1.12, color, whiteSpace: 'pre-line', textAlign: align, textShadow: '0 6px 36px rgba(0,0,0,0.55)'}}>
      {lines.map((ln, i) => {
        const a = easeOut(prog(f, delay + i * 7, delay + 22 + i * 7));
        return (
          <div key={i} style={{opacity: a, transform: `translateY(${(1 - a) * 30}px)`}}>
            {ln}
          </div>
        );
      })}
    </div>
  );
};

const Body: React.FC<{t?: string; f: number; size?: number; align?: 'left' | 'center'; delay?: number; maxW?: number; color?: string}> = ({t, f, size = 32, align = 'left', delay = 26, maxW, color = 'rgba(245,236,216,0.88)'}) => {
  if (!t) return null;
  const words = t.split(' ');
  return (
    <div style={{marginTop: 26, maxWidth: maxW, fontFamily: 'Inter, sans-serif', fontWeight: 500, fontSize: size, lineHeight: 1.48, textAlign: align, color}}>
      {words.map((w, i) => {
        const a = easeOut(prog(f, delay + Math.min(i, 22) * 2.1, delay + 14 + Math.min(i, 22) * 2.1));
        return (
          <span key={i} style={{opacity: 0.26 + 0.74 * a}}>
            {w}{' '}
          </span>
        );
      })}
    </div>
  );
};

const SrcChip: React.FC<{t?: string; c: string; soft: string; f: number; delay?: number}> = ({t, c, soft, f, delay = 36}) => {
  if (!t) return null;
  const a = easeOut(prog(f, delay, delay + 18));
  return (
    <div style={{marginTop: 26, display: 'inline-flex', alignItems: 'center', gap: 12, fontFamily: 'Inter, sans-serif', fontWeight: 700, fontSize: 23, letterSpacing: 1.6, color: c, background: 'rgba(5,8,26,0.6)', border: `2px solid ${c}`, borderRadius: 999, padding: '10px 26px', opacity: a, transform: `translateY(${(1 - a) * 12}px)`}}>
      <svg width={18} height={18} viewBox="-10 -10 20 20" style={{flex: '0 0 auto'}}><polygon points="0,-9 2.6,-2.6 9,0 2.6,2.6 0,9 -2.6,2.6 -9,0 -2.6,-2.6" fill={c} /></svg>
      {t}
    </div>
  );
};

const ArtBlock: React.FC<{Art?: React.FC<{n: number}>; left: number; top: number; w: number; f: number; delay?: number; plain?: boolean}> = ({Art, left, top, w, f, delay = 4, plain}) => {
  if (!Art) return null;
  const a = plain ? 1 : easeOut(prog(f, delay, delay + 28));
  const h = (w * 520) / 760;
  return (
    <div style={{position: 'absolute', left, top, width: w, height: h, opacity: plain ? 0.6 : a, transform: plain ? undefined : `translateY(${(1 - a) * 46 + Math.sin(f / 36) * 5}px) scale(${0.93 + 0.07 * a})`, transformOrigin: '50% 60%'}}>
      <svg viewBox="0 0 760 520" width={w} height={h} style={{overflow: 'visible', filter: plain ? undefined : 'drop-shadow(0 22px 26px rgba(0,0,0,0.5))'}}>
        <Art n={f} />
      </svg>
    </div>
  );
};

const Halo: React.FC<{cx: number; cy: number; r: number; soft: string}> = ({cx, cy, r, soft}) => (
  <div style={{position: 'absolute', left: cx - r, top: cy - r, width: r * 2, height: r * 2, borderRadius: '50%', background: `radial-gradient(closest-side, ${soft}, transparent)`, pointerEvents: 'none'}} />
);

const Divider: React.FC<{c: string; w?: number}> = ({c, w = 460}) => (
  <svg width={w} height={40} viewBox={`0 0 ${w} 40`} style={{margin: '14px 0 10px'}}>
    <line x1="0" y1="20" x2={w / 2 - 34} y2="20" stroke={c} strokeWidth="1.6" opacity={0.7} />
    <line x1={w / 2 + 34} y1="20" x2={w} y2="20" stroke={c} strokeWidth="1.6" opacity={0.7} />
    <polygon points={star4(13)} transform={`translate(${w / 2},20)`} fill="none" stroke={c} strokeWidth="1.8" />
    <circle cx={w / 2 - 26} cy="20" r="2.6" fill={c} />
    <circle cx={w / 2 + 26} cy="20" r="2.6" fill={c} />
  </svg>
);

// Mutlaq markazdagi medalyon (oyat ortida)
const Medallion: React.FC<{c: string; f: number}> = ({c, f}) => (
  <svg width={820} height={820} viewBox="-410 -410 820 820" style={{position: 'absolute', left: W / 2 - 410, top: 118, opacity: 0.13, pointerEvents: 'none'}}>
    {[0, 1, 2].map((i) => (
      <polygon key={i} points={star16(372 - i * 58)} fill="none" stroke={c} strokeWidth={i === 1 ? 2.2 : 1.2} transform={`rotate(${i * 11 + f / (68 + i * 44)})`} opacity={0.75 - i * 0.16} strokeDasharray={i === 1 ? '18 22' : undefined} />
    ))}
  </svg>
);

// Asosiy sahna
export const QiblaScene: React.FC<{s: QScene; dur: number}> = ({s, dur}) => {
  const f = useCurrentFrame();
  const tone = TONES[(s.tone as Tone) ?? 'gold'] ?? TONES.gold;
  const c = tone.accent;
  const Art = QIBLA_ART[s.art];
  const cam = easeOut(prog(f, 0, Math.max(1, dur)));
  const enter = easeOut(prog(f, 4, 30));
  const textIn = easeOut(prog(f, 12, 32));
  const flash = 1 - easeOut(prog(f, 0, 16));
  const progFrac = clamp01((s.idx + prog(f, 0, Math.max(1, dur))) / Math.max(1, s.total - 1));

  // yulduz otilishi (har ~6.3 s da)
  const st = f % 190;
  const shoot = st < 26 ? st / 26 : -1;

  let content: React.ReactNode = null;

  if (s.layout === 'hero') {
    const size = fitFont(s.hero ?? '', 880, 172, 0.58);
    content = (
      <>
        <Halo cx={1440} cy={452} r={430} soft={tone.soft} />
        <ArtBlock Art={Art} left={1040} top={168} w={800} f={f} />
        <div style={{position: 'absolute', left: 120, top: 236, width: 880}}>
          <Kicker t={s.kicker} c={c} f={f} />
          <div style={{fontFamily: '"Playfair Display", serif', fontWeight: 700, fontSize: size, lineHeight: 1.02, color: GOLD_TXT, textShadow: `0 0 60px ${tone.soft}, 0 8px 30px rgba(0,0,0,0.5)`, opacity: enter, transform: `translateY(${(1 - enter) * 36}px) scale(${0.96 + 0.04 * enter})`, transformOrigin: '0% 50%', whiteSpace: 'nowrap', letterSpacing: 2}}>
            {s.hero}
          </div>
          <div style={{height: 5, width: 150, background: `linear-gradient(90deg, ${c}, transparent)`, margin: '24px 0 22px', borderRadius: 3, opacity: enter}} />
          <Headline t={s.big} f={f} size={fitFont(s.big ?? '', 800, 70, 0.6)} delay={14} />
          <Body t={s.text} f={f} size={33} delay={30} maxW={770} />
        </div>
      </>
    );
  } else if (s.layout === 'split' || s.layout === 'split-r') {
    const leftArt = s.layout === 'split';
    const artL = leftArt ? 64 : W - 64 - 820;
    const txtL = leftArt ? 1020 : 122;
    content = (
      <>
        <Halo cx={artL + 410} cy={470} r={430} soft={tone.soft} />
        <ArtBlock Art={Art} left={artL} top={190} w={820} f={f} />
        <div style={{position: 'absolute', left: txtL, top: 218, width: 790}}>
          <Kicker t={s.kicker} c={c} f={f} />
          <Headline t={s.big} f={f} size={fitFont(s.big ?? '', 790, 88)} />
          <Body t={s.text} f={f} size={32} delay={28} />
          <SrcChip t={s.src} c={c} soft={tone.soft} f={f} />
        </div>
      </>
    );
  } else if (s.layout === 'center') {
    content = (
      <>
        <Halo cx={960} cy={700} r={400} soft={tone.soft} />
        <div style={{position: 'absolute', left: 200, top: 124, width: 1520, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center'}}>
          <Kicker t={s.kicker} c={c} f={f} center />
          <Headline t={s.big} f={f} size={fitFont(s.big ?? '', 1420, 86)} align="center" />
          <Body t={s.text} f={f} size={32} align="center" delay={28} maxW={1280} />
          <SrcChip t={s.src} c={c} soft={tone.soft} f={f} />
        </div>
        <ArtBlock Art={Art} left={570} top={452} w={780} f={f} delay={10} />
      </>
    );
  } else if (s.layout === 'ayah') {
    const lines = (s.arabic ?? '').split('\n');
    const maxLen = Math.max(...lines.map((l) => l.length), 1);
    const arSize = Math.min(70, 1500 / (maxLen * 0.5));
    const bigSize = fitFont(s.big ?? '', 1400, 64);
    content = (
      <>
        <Medallion c={c} f={f} />
        <svg width={1580} height={840} viewBox="0 0 1580 840" style={{position: 'absolute', left: 170, top: 122, opacity: 0.4 * enter, pointerEvents: 'none'}}>
          <rect x="5" y="5" width="1570" height="830" fill="none" stroke={c} strokeWidth="1.6" />
          <rect x="20" y="20" width="1540" height="800" fill="none" stroke={c} strokeWidth="0.9" strokeDasharray="12 10" />
          {[
            [5, 5],
            [1575, 5],
            [5, 835],
            [1575, 835],
          ].map(([x, y], i) => (
            <polygon key={i} points={star4(15)} transform={`translate(${x},${y})`} fill="none" stroke={c} strokeWidth="1.6" />
          ))}
        </svg>
        <div style={{position: 'absolute', left: 210, width: 1500, top: 142, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center'}}>
          <Kicker t={s.kicker} c={c} f={f} center />
          <div style={{direction: 'rtl', fontFamily: '"Amiri", serif', fontSize: arSize, lineHeight: 1.72, color: GOLD_TXT, textShadow: '0 0 34px rgba(244,193,93,0.4)', opacity: enter, transform: `scale(${0.95 + 0.05 * enter})`}}>
            {lines.map((ln, i) => (
              <div key={i} style={{opacity: easeOut(prog(f, 8 + i * 8, 28 + i * 8)), whiteSpace: 'nowrap'}}>
                {ln}
              </div>
            ))}
          </div>
          <Divider c={c} />
          <Headline t={s.big} f={f} size={bigSize} align="center" delay={22} />
          <Body t={s.text} f={f} size={33} align="center" delay={34} />
          <SrcChip t={s.src} c={c} soft={tone.soft} f={f} delay={44} />
        </div>
      </>
    );
  } else if (s.layout === 'cta') {
    const gi = s.accent ?? '';
    const parts = gi && s.big && s.big.includes(gi) ? s.big.split(gi) : null;
    const ctaSize = fitFont(s.big ?? '', 1340, 128, 0.56);
    content = (
      <>
        <Halo cx={960} cy={520} r={520} soft={tone.soft} />
        <ArtBlock Art={Art} left={400} top={140} w={1120} f={f} plain />
        <div style={{position: 'absolute', left: 160, width: 1600, top: 0, height: H, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 18, marginBottom: 28, opacity: enter}}>
            <div style={{width: 70, height: 2.5, background: c, boxShadow: `0 0 12px ${c}`}} />
            <div style={{fontFamily: 'Inter, sans-serif', fontWeight: 700, fontSize: 27, letterSpacing: 9, color: c}}>{s.kicker}</div>
            <div style={{width: 70, height: 2.5, background: c, boxShadow: `0 0 12px ${c}`}} />
          </div>
          <div style={{fontFamily: '"Playfair Display", serif', fontWeight: 700, fontSize: ctaSize, lineHeight: 1.08, color: CREAM, whiteSpace: 'pre-line', opacity: enter, transform: `scale(${0.95 + 0.05 * enter})`, textShadow: '0 8px 40px rgba(0,0,0,0.55)'}}>
            {parts ? (
              <>
                {parts[0]}
                <span style={{color: c, textShadow: `0 0 54px ${tone.soft}`}}>{gi}</span>
                {parts[1] ?? ''}
              </>
            ) : (
              s.big
            )}
          </div>
          <div style={{marginTop: 44, display: 'inline-flex', alignItems: 'center', gap: 16, border: `3px solid ${c}`, background: tone.soft, borderRadius: 999, padding: '22px 58px', fontFamily: 'Inter, sans-serif', fontWeight: 700, fontSize: 38, letterSpacing: 3, color: c, boxShadow: `0 0 46px ${tone.soft}`, opacity: textIn, transform: `scale(${0.92 + 0.08 * textIn + 0.02 * Math.sin(f / 9)})`}}>
            <svg width={24} height={28} viewBox="0 0 24 28">
              <polygon points="0,0 24,14 0,28" fill={c} />
            </svg>
            {s.button}
          </div>
          <Body t={s.text} f={f} size={34} align="center" delay={40} maxW={1100} color="rgba(245,236,216,0.96)" />
        </div>
      </>
    );
  }

  return (
    <AbsoluteFill style={{background: tone.bg, overflow: 'hidden'}}>
      {/* rangli nurlanish */}
      <AbsoluteFill style={{background: `radial-gradient(ellipse 62% 52% at 76% 10%, ${tone.soft}, transparent 70%), radial-gradient(ellipse 55% 55% at 12% 94%, rgba(143,180,255,0.10), transparent 70%)`, opacity: 0.78 + 0.22 * Math.sin(f / 48)}} />

      {/* yulduzlar (parallaks) */}
      <svg width={W} height={H} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
        <g transform={`translate(0,${(cam - 0.5) * -16})`}>
          {STARS.map((st, i) =>
            st.big ? (
              <polygon key={i} points={star4(4.5 + st.r * 2.2)} transform={`translate(${st.x.toFixed(1)},${st.y.toFixed(1)}) rotate(${(f * 0.3 + i * 17) % 360})`} fill={st.blue ? '#8FB4FF' : GOLD_TXT} opacity={0.3 + 0.5 * Math.abs(Math.sin(f / 22 + st.ph))} />
            ) : (
              <circle key={i} cx={st.x} cy={st.y} r={st.r} fill={st.blue ? '#B9CCFF' : '#FFF2C9'} opacity={0.22 + 0.4 * Math.abs(Math.sin(f / 26 + st.ph))} />
            ),
          )}
        </g>
      </svg>

      {/* orbita halqalari */}
      <svg width={W} height={H} style={{position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.75}}>
        <g transform={`rotate(${f * 0.1 + s.idx * 9} 960 540)`}>
          <ellipse cx={960} cy={540} rx={790} ry={300} fill="none" stroke={c} strokeWidth={1.2} strokeDasharray="3 14" opacity={0.22} />
          <ellipse cx={960} cy={540} rx={650} ry={470} fill="none" stroke={c} strokeWidth={1} strokeDasharray="2 12" opacity={0.14} />
          <circle cx={1750} cy={540} r={4.5} fill={c} opacity={0.75} />
        </g>
      </svg>

      {/* yulduz otilishi */}
      {shoot >= 0 && (
        <svg width={W} height={H} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
          <g transform={`translate(${(1904 - shoot * 190).toFixed(1)},${(108 + shoot * 44).toFixed(1)}) rotate(13)`} opacity={Math.sin(shoot * Math.PI)}>
            <line x1={0} y1={0} x2={-100} y2={0} stroke="#FFF2C9" strokeWidth={3} strokeLinecap="round" />
            <polygon points={star4(8)} fill="#FFF2C9" />
          </g>
        </svg>
      )}

      {/* oltin chang zarralari */}
      <svg width={W} height={H} style={{position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.62}}>
        {Array.from({length: 22}, (_, i) => {
          const sp = 0.6 + ((i * 7) % 11) / 10;
          const y = H + 40 - ((i * 197 + f * sp) % (H + 120));
          const x = 40 + ((i * 163) % 1840) + Math.sin(f / 44 + i) * 20;
          const r = 1.4 + (i % 4) * 0.7;
          return <circle key={i} cx={x} cy={y} r={r} fill={i % 3 === 0 ? c : GOLD_TXT} opacity={0.14 + 0.2 * Math.abs(Math.sin(f / 26 + i))} />;
        })}
      </svg>

      {/* kamera sekin push-in */}
      <AbsoluteFill style={{transform: `scale(${1 + 0.022 * cam})`, transformOrigin: '50% 50%'}}>{content}</AbsoluteFill>

      {/* logo + jarayon chizig'i + sanoq */}
      <div style={{position: 'absolute', left: 58, top: 52, width: 92, height: 92, borderRadius: '50%', overflow: 'hidden', border: `3px solid ${c}`, boxShadow: `0 8px 22px rgba(0,0,0,0.45), 0 0 26px ${tone.soft}`, background: '#001a4d'}}>
        <Img src={staticFile('logo.png')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </div>
      <div style={{position: 'absolute', left: 190, top: 88, width: 1440, height: 6, borderRadius: 3, background: 'rgba(255,246,224,0.14)', overflow: 'hidden'}}>
        <div style={{width: `${progFrac * 100}%`, height: '100%', borderRadius: 3, background: `linear-gradient(90deg, ${c}, #FFF2C9)`, boxShadow: `0 0 16px ${c}`}} />
      </div>
      <div style={{position: 'absolute', right: 64, top: 74, fontFamily: 'Inter, sans-serif', fontSize: 21, fontWeight: 700, letterSpacing: 6, color: c, opacity: 0.82}}>THE QIBLA</div>
      <div style={{position: 'absolute', left: 64, bottom: 44, fontFamily: 'Inter, sans-serif', fontSize: 18, fontWeight: 600, letterSpacing: 5, color: CREAM, opacity: 0.42}}>ISLAM ACADEMY</div>
      <div style={{position: 'absolute', right: 64, bottom: 40, fontFamily: 'Inter, sans-serif', fontSize: 24, fontWeight: 600, letterSpacing: 5, color: c, opacity: 0.82}}>
        {String(s.idx + 1).padStart(2, '0')} / {s.total}
      </div>

      {/* kino qatlamlari */}
      <AbsoluteFill style={{pointerEvents: 'none', opacity: 0.065, mixBlendMode: 'overlay', backgroundImage: `url(${staticFile('grain.png')})`, backgroundRepeat: 'repeat', backgroundPosition: `${(f * 13) % 512}px ${(f * 17) % 512}px`}} />
      <AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'screen', opacity: 0.07, background: 'linear-gradient(104deg, transparent 44%, #FFE9B0 50%, transparent 56%)', backgroundSize: '230% 100%', backgroundPosition: `${((f % 210) / 210) * 230 - 65}% 0`}} />
      <AbsoluteFill style={{pointerEvents: 'none', background: 'radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 48%, rgba(0,0,0,0.34) 100%)'}} />
      <AbsoluteFill style={{pointerEvents: 'none', opacity: flash * 0.26, background: 'linear-gradient(115deg, transparent 25%, rgba(255,242,201,0.9) 50%, transparent 75%)', transform: `translateX(${(easeOut(prog(f, 0, 16)) - 0.5) * 60}%)`}} />
    </AbsoluteFill>
  );
};

const QIBLA_TRANS_SET: Array<() => any> = [
  () => dissolve({intensity: 1.2, lineWidth: 1.1}),
  () => zoomBlur({} as any),
  () => fade(),
  () => crosswarp({} as any),
  () => slide({direction: 'from-right'}),
  () => iris({width: 1920, height: 1080}),
  () => clockWipe({width: 1920, height: 1080}),
  () => wipe({direction: 'from-left'}),
];

export const QiblaEnLong: React.FC = () => (
  <QFonts>
    <AbsoluteFill style={{background: '#05081A'}}>
      <Audio src={staticFile('voice-en-qibla.mp3')} />
      <TransitionSeries>
        {QIBLA_SCENES.map((s, i) => (
          <React.Fragment key={i}>
            <TransitionSeries.Sequence durationInFrames={QIBLA_SLOTS[i]}>
              <QiblaScene s={s as QScene} dur={QIBLA_SLOTS[i]} />
            </TransitionSeries.Sequence>
            {i < QIBLA_SCENES.length - 1 && (
              <TransitionSeries.Transition presentation={QIBLA_TRANS_SET[i % QIBLA_TRANS_SET.length]()} timing={linearTiming({durationInFrames: QIBLA_TRANS})} />
            )}
          </React.Fragment>
        ))}
      </TransitionSeries>
    </AbsoluteFill>
  </QFonts>
);

export {QIBLA_TOTAL};
