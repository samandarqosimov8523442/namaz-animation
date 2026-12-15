import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {ease, prog} from './art';
import type {Scene} from './theme';

// ——— 99 NAMES · «SAMOVIY QO'LYOZMA» uslubi ———
// Tungi ko'k fon, oltin siyoh, astrolyabiya halqalari, yulduz changa.
// Oldingi qismlardan (CINE_STYLE), telefon («ekran olami») va ona («tong»)
// uslublaridan butunlay boshqa: Playfair nomlar, Amiri arabcha medalyon,
// 99 nuqtali yurish chizig'i, sekin aylanadigan halqalar.

const BG0 = '#050815';
const BG1 = '#0A1026';
const GOLD = '#E8C877';
const CREAM = '#F6ECD2';
const LAV = '#A9B3D6';

const TONES: Record<string, string> = {gold: '#E8C877', teal: '#7FE0CF', rose: '#F0A6B8', violet: '#B4A6FF'};

const hash = (i: number) => {
  const x = Math.sin(i * 91.7 + 47.3) * 24634.6345;
  return x - Math.floor(x);
};

const Stars: React.FC<{f: number; w: number; h: number}> = ({f, w, h}) => (
  <>
    {Array.from({length: 46}, (_, i) => {
      const x = hash(i) * w;
      const y = h - ((hash(i + 9) * h + f * (0.15 + hash(i + 3) * 0.35)) % h);
      const r = 1 + hash(i + 5) * 2.2;
      const tw = 0.25 + 0.6 * Math.abs(Math.sin(f / (26 + i) + i));
      return <div key={i} style={{position: 'absolute', left: x, top: y, width: r, height: r, borderRadius: '50%', background: i % 6 === 0 ? GOLD : '#CFD8F2', opacity: tw * 0.7}} />;
    })}
  </>
);

const Medallion: React.FC<{f: number; idx: number; arabic?: string; hero?: string; accent: string; size?: number; x?: number; y?: number}> = ({f, idx, arabic, hero, accent, size = 560, x = 540, y = 430}) => {
  const rot = f * 0.22 + idx * 7;
  const r = size / 2;
  const arabicLen = (arabic ?? '').length;
  const af = arabic ? Math.min(120, 360 / Math.max(3, arabicLen) * 3.2) : 0;
  return (
    <div style={{position: 'absolute', left: x - r, top: y, width: size, height: size}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: '50%', background: `radial-gradient(circle, ${accent}22 0%, rgba(10,16,38,0) 68%)`}} />
      <svg width={size} height={size} style={{position: 'absolute', inset: 0, transform: `rotate(${rot}deg)`}}>
        <circle cx={r} cy={r} r={r - 10} fill="none" stroke={GOLD} strokeWidth={1.5} opacity={0.45} />
        <circle cx={r} cy={r} r={r - 34} fill="none" stroke={GOLD} strokeWidth={1} opacity={0.22} strokeDasharray="2 10" />
        {Array.from({length: 60}, (_, i) => {
          const a = (i / 60) * Math.PI * 2;
          const big = i % 5 === 0;
          return <line key={i} x1={r + Math.cos(a) * (r - 26)} y1={r + Math.sin(a) * (r - 26)} x2={r + Math.cos(a) * (r - (big ? 46 : 36))} y2={r + Math.sin(a) * (r - (big ? 46 : 36))} stroke={big ? GOLD : '#4A5680'} strokeWidth={big ? 2 : 1} opacity={big ? 0.7 : 0.5} />;
        })}
      </svg>
      <svg width={size} height={size} style={{position: 'absolute', inset: 0, transform: `rotate(${-rot * 0.6}deg)`}}>
        <circle cx={r} cy={r} r={r - 70} fill="none" stroke={accent} strokeWidth={1} opacity={0.35} strokeDasharray="1 14" />
        <circle cx={r} cy={r} r={r - 108} fill="none" stroke={GOLD} strokeWidth={0.8} opacity={0.18} />
      </svg>
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center'}}>
        {hero ? (
          <div style={{fontFamily: '"Playfair Display",serif', fontWeight: 700, fontSize: 250, lineHeight: 0.9, color: GOLD, textShadow: `0 0 90px ${GOLD}66`}}>{hero}</div>
        ) : (
          <div dir="rtl" style={{fontFamily: 'Amiri,serif', fontSize: af, lineHeight: 1.25, color: CREAM, padding: '0 70px', textShadow: `0 0 70px ${accent}88`}}>{arabic}</div>
        )}
      </div>
    </div>
  );
};

export const SceneSky: React.FC<{scenes: Scene[]; i: number; dur: number}> = ({scenes, i, dur}) => {
  const f = useCurrentFrame();
  const s = scenes[i];
  const accent = TONES[s.tone ?? 'gold'] ?? GOLD;
  const p = ease(prog(f, 0, Math.max(1, dur)));
  const enter = (d: number) => ease(prog(f, d, d + 18));
  const big = Array.isArray(s.big) ? s.big.join('\n') : (s.big ?? '');
  const isCta = Boolean(s.button);
  const isIntro = Boolean(s.hero) && !s.text;
  const idx = s.idx ?? 0;
  const {width, height} = useVideoConfig();
  const wide = width > height;
  const pad = wide ? 72 : 80;
  const mX = wide ? width * 0.28 : width / 2;
  const mY = wide ? height * 0.5 - (isIntro ? 310 : 280) : 430;
  const mSize = wide ? 520 : isIntro ? 620 : 560;
  const tLeft = wide ? width * 0.5 : pad;
  const tTop = wide ? height * 0.5 - 290 : isIntro ? 1150 : 1120;
  const tAlign: 'left' | 'center' = wide ? 'left' : 'center';
  const fitW = Math.min(920, width - tLeft - pad);

  const fit = (text: string, width: number, start: number, min: number) => {
    const lines = text.split('\n');
    const longest = Math.max(...lines.map((l) => l.length), 1);
    return Math.max(min, Math.min(start, width / (longest * 0.58), (start * 3.4) / lines.length));
  };

  return (
    <AbsoluteFill style={{overflow: 'hidden', background: `linear-gradient(180deg, ${BG0} 0%, ${BG1} 55%, ${BG0} 100%)`}}>
      <div style={{position: 'absolute', left: mX - 550, top: mY - 250, width: 1100, height: 1100, borderRadius: '50%', background: `radial-gradient(circle, ${accent}1E 0%, rgba(5,8,21,0) 66%)`}} />
      <div style={{position: 'absolute', left: -60, right: -60, bottom: -420, height: 720, borderRadius: '50%', border: `1px solid ${GOLD}33`, boxShadow: `inset 0 60px 120px rgba(232,200,119,0.06)`}} />
      <Stars f={f} w={width} h={height} />

      {/* qo'lyozma ramkasi */}
      <div style={{position: 'absolute', inset: 34, border: `1px solid ${GOLD}3D`}} />
      <div style={{position: 'absolute', inset: 46, border: `1px solid ${GOLD}1A`}} />

      <Img src={staticFile('logo.png')} style={{position: 'absolute', top: 92, right: pad, width: 54, height: 54, borderRadius: '50%', opacity: 0.85}} />
      <div style={{position: 'absolute', top: 104, left: pad, fontFamily: 'Inter,sans-serif', fontSize: 19, fontWeight: 700, letterSpacing: 6, color: `${GOLD}AA`, textTransform: 'uppercase'}}>Islam Academy</div>

      <Medallion f={f} idx={idx} arabic={s.arabic} hero={isIntro ? s.hero : undefined} accent={accent} size={mSize} x={mX} y={mY} />

      {isIntro && (
        <div style={{position: 'absolute', left: tLeft, right: pad, top: tTop, textAlign: tAlign}}>
          <div style={{fontFamily: '"Playfair Display",serif', fontWeight: 700, fontSize: fit(big, fitW, 128, 54), lineHeight: 1.04, color: CREAM, whiteSpace: 'pre-line', opacity: enter(4), transform: `translateY(${(1 - enter(4)) * 26}px)`}}>{big}</div>
          <div style={{margin: '38px auto 0', width: 220, height: 1, background: `linear-gradient(90deg, rgba(232,200,119,0), ${GOLD}, rgba(232,200,119,0))`}} />
          {s.part && <div style={{marginTop: 30, fontFamily: 'Inter,sans-serif', fontSize: 22, fontWeight: 700, letterSpacing: 7, color: `${GOLD}CC`, opacity: enter(14)}}>{s.part}</div>}
        </div>
      )}

      {!isIntro && !isCta && (
        <div style={{position: 'absolute', left: tLeft, right: pad, top: tTop, textAlign: tAlign}}>
          <div style={{fontFamily: '"Playfair Display",serif', fontWeight: 700, fontSize: fit(big, fitW, 118, 46), lineHeight: 1.05, color: CREAM, whiteSpace: 'pre-line', opacity: enter(0), transform: `translateY(${(1 - enter(0)) * 22}px)`, textShadow: '0 14px 60px rgba(0,0,0,0.55)'}}>{big}</div>
          <div style={{margin: '34px auto 0', width: 160, height: 1, background: `linear-gradient(90deg, rgba(232,200,119,0), ${accent}, rgba(232,200,119,0))`}} />
          {s.text && <div style={{marginTop: 30, fontFamily: 'Inter,sans-serif', fontSize: 34, lineHeight: 1.45, color: LAV, maxWidth: 860, marginLeft: 'auto', marginRight: 'auto', opacity: enter(8)}}>{s.text}</div>}
          {s.src && <div style={{marginTop: 30, fontFamily: 'Inter,sans-serif', fontSize: 20, fontWeight: 700, letterSpacing: 5, color: `${GOLD}99`, opacity: enter(14)}}>{s.src}</div>}
        </div>
      )}

      {isCta && (
        <div style={{position: 'absolute', left: tLeft, right: pad, top: tTop, textAlign: tAlign}}>
          <div style={{fontFamily: '"Playfair Display",serif', fontWeight: 700, fontSize: fit(big, fitW, 112, 48), lineHeight: 1.06, color: CREAM, whiteSpace: 'pre-line', opacity: enter(0)}}>{big}</div>
          <div style={{margin: '36px auto 0', width: 200, height: 1, background: `linear-gradient(90deg, rgba(232,200,119,0), ${GOLD}, rgba(232,200,119,0))`}} />
          {s.text && <div style={{marginTop: 30, fontFamily: 'Inter,sans-serif', fontSize: 32, lineHeight: 1.5, color: LAV, whiteSpace: 'pre-line', opacity: enter(8)}}>{s.text}</div>}
          {s.button && <div style={{display: 'inline-block', marginTop: 42, padding: '20px 54px', borderRadius: 999, border: `1.5px solid ${GOLD}`, background: 'rgba(232,200,119,0.08)', fontFamily: 'Inter,sans-serif', fontWeight: 700, fontSize: 26, letterSpacing: 4, color: GOLD, opacity: enter(14)}}>{s.button}</div>}
        </div>
      )}

      {/* 99 nuqtali yurish chizig'i */}
      {!isIntro && !isCta && (
        <div style={{position: 'absolute', left: pad, right: pad, bottom: 150, display: 'flex', justifyContent: 'space-between'}}>
          {Array.from({length: 99}, (_, k) => (
            <div key={k} style={{width: 5, height: 5, borderRadius: '50%', background: k < idx ? GOLD : '#2A3450', opacity: k < idx ? 0.9 : 0.6}} />
          ))}
        </div>
      )}

      <div style={{position: 'absolute', left: 0, bottom: 0, width: `${Math.max(0.4, p * 100)}%`, height: 4, background: `linear-gradient(90deg, rgba(232,200,119,0), ${GOLD})`, boxShadow: `0 0 20px ${GOLD}77`}} />
      <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 42%, rgba(0,0,0,0) 30%, rgba(2,4,12,0.55) 100%)'}} />
      <AbsoluteFill style={{opacity: 0.045, mixBlendMode: 'overlay', backgroundImage: `url(${staticFile('grain.png')})`, backgroundPosition: `${(f * 5) % 512}px ${(f * 9) % 512}px`}} />
    </AbsoluteFill>
  );
};
