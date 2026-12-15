import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {ART, clamp, ease, prog} from './art';
import {GROUND, H, P, Scene, W} from './theme';

const DISPLAY = '"Playfair Display", "Noto Sans Devanagari", "Inter", serif';
const BODY = 'Inter, "Noto Sans Devanagari", "Amiri", sans-serif';
const fmt = (v: number) => String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const fit = (t: string, max: number, base: number, k = 0.74) => Math.min(base, max / (Math.max(...t.split('\n').map((l) => l.length)) * k));

const star = (r: number) => Array.from({length: 16}, (_, i) => {
  const a = ((i * 22.5 - 90) * Math.PI) / 180, rr = i % 2 ? r * 0.55 : r;
  return `${Math.cos(a) * rr},${Math.sin(a) * rr}`;
}).join(' ');

// Matn ichidagi urg'u qismini za'faron rangda ajratib ko'rsatadi
const Accent: React.FC<{text: string; accent?: string; color?: string}> = ({text, accent, color = P.saffron}) => {
  if (!accent || !text.includes(accent)) return <>{text}</>;
  const i = text.indexOf(accent);
  return <>{text.slice(0, i)}<span style={{color}}>{accent}</span>{text.slice(i + accent.length)}</>;
};

// Imzo effekti: osmon qog'oziga yulduz shaklida teshiklar, ular orqali za'faron nur o'tadi
const Backdrop: React.FC<{n: number; idx: number}> = ({n, idx}) => {
  const holes = Array.from({length: 26}, (_, i) => {
    const r1 = (Math.sin(i * 91.7) + 1) / 2, r2 = (Math.sin(i * 53.3 + 2) + 1) / 2, r3 = (Math.sin(i * 17.1 + 5) + 1) / 2;
    return {x: 60 + r1 * 960, y: 90 + r2 * 900, s: 8 + r3 * 14, ph: i};
  });
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, background: `linear-gradient(180deg, ${P.skyTop}, ${P.skyBot} ${GROUND}px)`}} />
      <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
        <g transform={`translate(${-n * 0.12},0)`}>
          <path d={`M-60,${GROUND} L-60,980 Q120,900 300,990 T660,960 T1000,1000 T1300,950 L1300,${GROUND} Z`} fill="#0D3A44" />
        </g>
        <g transform={`translate(${-n * 0.3},0)`}>
          <path d={`M-60,${GROUND} L-60,1040 Q160,990 340,1060 T700,1030 T1040,1070 T1300,1020 L1300,${GROUND} Z`} fill="#0B2F38" />
        </g>
        {holes.map((h, i) => (
          <g key={i} transform={`translate(${h.x},${h.y})`}>
            <polygon points={star(h.s * 1.5)} fill="#000" opacity={0.28} />
            <polygon points={star(h.s)} fill={P.saffron} opacity={0.55 + 0.45 * Math.sin(n / 14 + h.ph)} />
          </g>
        ))}
      </svg>
    </AbsoluteFill>
  );
};

const Panel: React.FC = () => (
  <AbsoluteFill>
    <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
      <rect x={0} y={GROUND + 6} width={W} height={H - GROUND} fill={P.cream} />
      <path d={`M0,${GROUND - 4} ${Array.from({length: 14}, (_, i) => `Q${i * 80 + 40},${GROUND + 34} ${i * 80 + 80},${GROUND - 4}`).join(' ')} V${GROUND + 14} H0 Z`} fill={P.terra} />
      <rect x={0} y={GROUND + 4} width={W} height={8} fill={P.terraD} />
      {Array.from({length: 6}, (_, r) => Array.from({length: 7}, (_, c) => (
        <polygon key={`${r}-${c}`} transform={`translate(${c * 160 + (r % 2) * 80},${1560 + r * 70})`} points={star(26)} fill={P.sand} opacity={0.65} />
      )))}
    </svg>
  </AbsoluteFill>
);

// Sekin ko'tarilayotgan oltin chang — chuqurlik va "premium" hissi
const DUST = Array.from({length: 34}, (_, i) => {
  const r1 = (Math.sin(i * 91.7) + 1) / 2, r2 = (Math.sin(i * 53.3 + 2) + 1) / 2, r3 = (Math.sin(i * 17.1 + 5) + 1) / 2;
  return {x: r1 * W, y: r2 * H, s: 1 + r3 * 3, sp: 0.12 + r3 * 0.5, ph: i};
});

const Particles: React.FC<{n: number}> = ({n}) => (
  <AbsoluteFill style={{pointerEvents: 'none'}}>
    <svg width={W} height={H}>
      {DUST.map((d, i) => {
        const y = (((d.y - n * d.sp) % H) + H) % H;
        const x = d.x + Math.sin(n / 46 + d.ph) * 16;
        const o = 0.08 + 0.2 * (0.5 + 0.5 * Math.sin(n / 18 + d.ph));
        return <circle key={i} cx={x} cy={y} r={d.s} fill={P.saffron} opacity={o} />;
      })}
    </svg>
  </AbsoluteFill>
);

const Vignette: React.FC = () => (
  <AbsoluteFill style={{pointerEvents: 'none', background: 'radial-gradient(ellipse at 50% 42%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.34) 100%)'}} />
);

// Kino donasi (film grain) — arzon va jonli: nuqtali naqsh har kadrda siljiydi
const FilmGrain: React.FC<{n: number}> = ({n}) => (
  <AbsoluteFill style={{
    pointerEvents: 'none',
    opacity: 0.05,
    backgroundImage: 'radial-gradient(rgba(255,255,255,0.85) 1px, transparent 1.4px)',
    backgroundSize: '4px 4px',
    backgroundPosition: `${(n * 7) % 120}px ${(n * 11) % 120}px`,
  }} />
);

const Logo: React.FC<{size: number; style?: React.CSSProperties}> = ({size, style}) => (
  <div style={{position: 'absolute', width: size, height: size, borderRadius: '50%', overflow: 'hidden', border: `${Math.max(3, size / 40)}px solid ${P.saffron}`, boxShadow: '0 8px 22px rgba(0,0,0,0.45)', background: '#001a4d', ...style}}>
    <Img src={staticFile('logo.png')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
  </div>
);

export const SceneView: React.FC<{s: Scene; n: number; dur: number; steps?: number; isCta?: boolean}> = ({s, n, dur, steps = 15, isCta}) => {
  const art = clamp(ease(prog(n, -4, 18)));
  const Art = ART[s.art];
  const cta = isCta ?? s.idx === 16, title = s.idx === 0;
  const topA = ease(prog(n, 14, 34));
  const bigText = Array.isArray(s.big) ? (n < dur * 0.42 ? s.big[0] : s.big[1]) : s.big;
  const counter = s.counter ? fmt(s.counter.to * ease(prog(n, 16, 66))) : null;
  const bigBase = s.counter ? 170 : 120;
  const show = (a: number, b: number) => ease(prog(n, a, b));
  const lit = s.idx;
  const zoom = 1 + 0.055 * ease(prog(n, 0, Math.max(1, dur)));
  return (
    <AbsoluteFill style={{transform: `scale(${zoom})`}}>
      <Backdrop n={n} idx={s.idx} />
      <Panel />
      <Particles n={n} />
      <Vignette />
      {!title && !cta && (
        <div style={{position: 'absolute', left: 0, width: W, top: 262, textAlign: 'center', fontFamily: BODY, fontWeight: 700, fontSize: 30, letterSpacing: 4, color: P.saffron, opacity: show(2, 14)}}>
          {String(s.idx).padStart(2, '0')}<span style={{color: P.cream, opacity: 0.6, fontSize: 22}}> / {steps}</span>
        </div>
      )}
      {!title && (
        <svg width={W} height={60} style={{position: 'absolute', left: 0, top: 305, opacity: show(0, 12)}}>
          {Array.from({length: steps}, (_, i) => {
            const on = i + 1 <= (cta ? steps : lit);
            const pop = i + 1 === lit ? 1 + 0.5 * Math.max(0, Math.sin(Math.PI * prog(n, 6, 24))) : 1;
            return <polygon key={i} transform={`translate(${W / 2 - ((steps - 1) * 40) / 2 + i * 40},30) scale(${pop})`} points={star(12)} fill={on ? P.saffron : 'none'} stroke={on ? P.saffron : P.cream} strokeWidth={on ? 0 : 1.5} opacity={on ? 1 : 0.35} />;
          })}
        </svg>
      )}
      {/* yumshoq oltin halo — matn orqasida nafas oladi */}
      <div style={{position: 'absolute', left: 120, width: 840, top: title ? 300 : cta ? 370 : 365, height: 420, pointerEvents: 'none', opacity: topA, background: `radial-gradient(ellipse at 50% 48%, rgba(233,169,59,${0.13 + 0.045 * Math.sin(n / 22)}) 0%, rgba(233,169,59,0.045) 38%, transparent 68%)`, filter: 'blur(10px)'}} />
      {/* yuqori blok */}
      <div style={{position: 'absolute', left: 150, width: 780, top: title ? 195 : cta ? 400 : 395, textAlign: 'center', opacity: topA, transform: `translateY(${(1 - topA) * 30}px) scale(${(0.94 + 0.06 * topA) * (1 + 0.012 * Math.sin(n / 24))})`, filter: topA < 0.999 ? `blur(${(1 - topA) * 7}px)` : undefined, color: P.cream, fontFamily: DISPLAY, fontWeight: 700, textShadow: `0 0 36px rgba(233,169,59,0.45)`}}>
        {s.kicker && <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 32, letterSpacing: 8, color: P.cream, opacity: 0.8, marginBottom: 14, textShadow: 'none'}}>{s.kicker}</div>}
        {counter !== null && (
          <>
            <div style={{fontSize: 170, lineHeight: 1.05, color: P.saffron}}>
              <span style={{fontSize: 100, verticalAlign: 'top', color: P.cream}}>{s.counter?.pre}</span>
              <span style={{display: 'inline-block', background: `linear-gradient(180deg, #FFF2C9 0%, ${P.saffron} 46%, #B8741E 100%)`, WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>{counter}</span>
            </div>
            <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 36, letterSpacing: 12, color: P.cream, opacity: 0.85, textShadow: 'none'}}>{s.label}</div>
          </>
        )}
        {bigText && counter === null && (
          title ? (
            <>
              <div style={{fontSize: 300, lineHeight: 1, color: P.saffron}}>{s.hero ?? '15'}</div>
              <div style={{fontSize: 84, lineHeight: 1.12, whiteSpace: 'pre-line'}}><Accent text={String(bigText)} accent={s.accent} /></div>
            </>
          ) : (
            <div style={{fontSize: cta ? 92 : fit(String(bigText), 760, bigBase), lineHeight: 1.12, whiteSpace: 'pre-line', color: cta ? P.cream : P.saffron}}>
              {cta
                ? <Accent text={String(bigText)} accent={s.accent} />
                : String(bigText).split('\n').map((line, i) => {
                    const a = ease(prog(n, 14 + i * 8, 32 + i * 8));
                    return (
                      <div key={i} style={{opacity: a, transform: `translateY(${(1 - a) * 30}px) scale(${0.92 + 0.08 * a})`, filter: a < 0.99 ? `blur(${(1 - a) * 7}px)` : undefined}}>
                        {line}
                      </div>
                    );
                  })}
            </div>
          )
        )}
        {s.after && <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 32, letterSpacing: 7, color: P.cream, opacity: 0.85 * show(34, 50), marginTop: 12, textShadow: 'none'}}>{s.after}</div>}
      </div>
      {/* rasm */}
      {Art && (
        <svg viewBox="0 0 760 520" width={760} height={520} style={{position: 'absolute', left: 160, top: GROUND - 520, opacity: art, transform: `translateY(${(1 - art) * 150 + Math.sin(n / 26) * 5}px) translateX(${Math.sin(n / 31) * 5}px)`, filter: 'drop-shadow(0 14px 14px rgba(0,0,0,0.38))', overflow: 'visible'}}>
          <Art n={n} />
        </svg>
      )}
      {/* panel matni */}
      {s.title && (
        <div style={{position: 'absolute', left: 150, width: 780, top: 1210, textAlign: 'center', fontFamily: DISPLAY, fontWeight: 700, fontSize: fit(s.title.replace('ﷺ', 'XX'), 780, 66), color: P.tealD, opacity: show(4, 22), transform: `translateY(${(1 - show(4, 22)) * 24}px)`, filter: show(4, 22) < 0.999 ? `blur(${(1 - show(4, 22)) * 5}px)` : undefined}}>
          {s.title.split('ﷺ')[0]}{s.title.includes('ﷺ') && <span style={{fontFamily: '"Amiri", serif', color: P.terra}}>ﷺ</span>}
        </div>
      )}
      {s.title && <div style={{position: 'absolute', left: 440, width: 200, top: 1296, height: 4, background: P.terra, opacity: show(10, 26), transform: `scaleX(${show(10, 26)})`}} />}
      {s.text && !cta && (
        <div style={{position: 'absolute', left: 150, width: 780, top: 1322, textAlign: 'center', fontFamily: BODY, fontSize: 36, lineHeight: 1.28, color: '#2F4549', opacity: show(30, 50), transform: `translateY(${(1 - show(30, 50)) * 16}px)`}}>
          {s.text.split(' ').map((w, i) => {
            const a = clamp(ease(prog(n, 32 + i * 5, 44 + i * 5)));
            return <span key={i} style={{opacity: 0.38 + 0.62 * a, color: a > 0.55 && a < 0.98 ? P.terra : undefined}}>{w} </span>;
          })}
        </div>
      )}
      {s.src && <div style={{position: 'absolute', left: 150, width: 780, top: 1488, textAlign: 'center', fontFamily: BODY, fontSize: 26, color: P.terraD, opacity: 0.9 * show(44, 62)}}>{s.src}</div>}
      {cta && (
        <>
          <div style={{position: 'absolute', left: 150, width: 780, top: 960, textAlign: 'center', fontFamily: BODY, fontSize: 42, color: P.cream, opacity: show(24, 44)}}>{s.text}</div>
          <div style={{position: 'absolute', left: 290, top: 1030, width: 500, height: 96, borderRadius: 48, border: `3px solid ${P.saffron}`, background: 'rgba(233,169,59,0.14)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, fontFamily: BODY, fontWeight: 700, fontSize: 38, color: P.saffron, opacity: show(40, 60), transform: `scale(${0.9 + 0.1 * show(40, 60) + 0.015 * Math.sin(n / 8)})`}}>
            <svg width={34} height={34} viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6.5" fill="none" stroke={P.saffron} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" /></svg>
            {s.button ?? 'ТЫ С НАМИ'}
          </div>
        </>
      )}
      <Logo size={112} style={{left: 54, top: 120, opacity: 0.95}} />
      {(title || cta) && <Logo size={250} style={{left: (W - 250) / 2, top: 1212, opacity: show(cta ? 30 : 10, cta ? 54 : 34), transform: `scale(${0.85 + 0.15 * show(cta ? 30 : 10, cta ? 54 : 34)})`}} />}
    </AbsoluteFill>
  );
};
