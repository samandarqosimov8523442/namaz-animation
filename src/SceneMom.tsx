import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {ease, prog} from './art';

// ——— «WHERE IS PARADISE?» — yangi uslub: TONG / QOG'OZ XOTIRA ———
// Iliq krem fon, terrakota va oltin, katta arch-deraza, sekin yaqinlashuvchi kamera,
// yumshoq gul barglari. EP01 (sovuq tun), EP02 (bo'ron) va PHONE (siyan UI) dan
// butunlay boshqa olam. Har sahnada logo ko'rinadi.

const CREAM = '#F7EADC';
const CREAM2 = '#EED6BE';
const TERRA = '#B85C38';
const GOLD = '#C99A4B';
const INK = '#3B2A21';
const SOFT = 'rgba(59,42,33,0.74)';

export type MomScene = {
  bg: 'door' | 'heart' | 'steps' | 'trees' | 'carry' | 'shield' | 'ayah' | 'feet' | 'cta';
  kicker?: string;
  big: string;
  sub?: string;
  quote?: string;
  ar?: string;
  src?: string;
  button?: string;
  layout: 'hook' | 'bottom' | 'quote' | 'cta';
};

export const MOM_EN_SCENES: MomScene[] = [
  {bg: 'door', kicker: 'A QUESTION FOR EVERY CHILD', big: 'WHERE IS\nPARADISE?', layout: 'hook'},
  {bg: 'heart', kicker: 'BEFORE YOUR FIRST BREATH', big: '9 MONTHS\nSHE CARRIED YOU', sub: 'Her heart beat for two — before you took a single breath.', layout: 'bottom'},
  {bg: 'steps', kicker: 'THE FIRST YEARS', big: 'YOUR FIRST STEP\nWAS TO HER.', sub: 'You walked into arms that never once got tired.', layout: 'bottom'},
  {bg: 'trees', kicker: 'TIME', big: 'YOU GREW TALLER.\nSHE GREW QUIETER.', sub: 'You called it growing up. She called it waiting.', layout: 'bottom'},
  {bg: 'carry', kicker: 'YOUR TURN', big: 'NOW YOU\nCARRY HER.', sub: 'Same stairs. Same love. The weight just changed hands.', layout: 'bottom'},
  {bg: 'shield', kicker: 'THE UNSEEN WALL', big: 'HER DUA\nIS YOUR SHIELD.', sub: 'Even when she sleeps, she is still praying for you.', layout: 'bottom'},
  {bg: 'ayah', kicker: 'ALLAH SAYS', quote: '«We have enjoined upon man care for his parents. His mother carried him in weakness upon weakness.»', ar: 'وَوَصَّيْنَا الْإِنسَانَ بِوَالِدَيْهِ', src: 'QURAN 31:14', big: '', layout: 'quote'},
  {bg: 'feet', kicker: 'THE PROPHET SAID', big: 'PARADISE IS AT\nHER FEET.', sub: '«Paradise lies at the feet of your mothers.»', src: "AN-NASA'I 3104", layout: 'bottom'},
  {bg: 'cta', big: 'CALL HER\nTODAY.', sub: 'One message. One dua. Right now.', button: 'I WILL CALL HER', layout: 'cta'}
];

const hash = (i: number) => {
  const x = Math.sin(i * 73.9 + 19.7) * 24634.6345;
  return x - Math.floor(x);
};

const Petals: React.FC<{f: number; count?: number; warm?: boolean}> = ({f, count = 20, warm = false}) => (
  <>
    {Array.from({length: count}, (_, i) => {
      const x = hash(i) * 1080 + Math.sin(f / 60 + i) * 26;
      const y = 1920 - ((hash(i + 4) * 2100 + f * (0.55 + hash(i) * 0.9)) % 2100);
      const s = 5 + hash(i + 7) * 11;
      return (
        <ellipse
          key={i}
          cx={x}
          cy={y}
          rx={s}
          ry={s * 0.52}
          fill={warm ? (i % 3 === 0 ? '#E9B98C' : GOLD) : i % 3 === 0 ? TERRA : GOLD}
          opacity={0.16 + hash(i + 2) * 0.3}
          transform={`rotate(${-30 + hash(i + 5) * 80} ${x} ${y})`}
        />
      );
    })}
  </>
);

const ArchInner: React.FC<{f: number; p: number; variant: MomScene['bg']}> = ({f, p, variant}) => {
  const pulse = 1 + 0.05 * Math.sin(f / 16);
  const rays = Array.from({length: 14}, (_, i) => {
    const a = (i / 14) * Math.PI * 2 + f / 620;
    return (
      <line
        key={i}
        x1={540 + Math.cos(a) * 90}
        y1={902 + Math.sin(a) * 90}
        x2={540 + Math.cos(a) * 760}
        y2={902 + Math.sin(a) * 760}
        stroke="#FFE6C4"
        strokeWidth={i % 2 === 0 ? 4 : 2}
        opacity={0.07 + 0.03 * Math.sin(f / 40 + i)}
      />
    );
  });

  return (
    <g clipPath="url(#archClip)">
      <rect x={170} y={340} width={740} height={1270} fill="url(#sky)" />
      {rays}
      <circle cx={540} cy={860} r={150} fill="url(#sun)" opacity={0.9} />
      <circle cx={540} cy={860} r={64} fill="#FFF1D6" opacity={0.95} />
      {/* ufq / tepaliklar */}
      <path d="M 170 1420 Q 360 1310 540 1400 Q 720 1480 910 1360 L 910 1610 L 170 1610 Z" fill="#C97A55" opacity={0.5} />
      <path d="M 170 1490 Q 380 1400 600 1480 Q 780 1540 910 1450 L 910 1610 L 170 1610 Z" fill="#A85234" opacity={0.55} />

      {variant === 'heart' && (
        <g transform={`translate(540 900) scale(${pulse}) translate(-540 -900)`} opacity={0.92}>
          <circle cx={540} cy={900} r={188} fill="none" stroke="#FFF1D6" strokeWidth={2} opacity={0.5} />
          <circle cx={540} cy={900} r={150} fill="none" stroke="#FFF1D6" strokeWidth={2} opacity={0.35} />
          <path
            d="M 540 992 C 494 948 444 910 444 862 C 444 829 470 808 500 808 C 517 808 531 817 540 830 C 549 817 563 808 580 808 C 610 808 636 829 636 862 C 636 910 586 948 540 992 Z"
            fill="#FFF3E2"
            opacity={0.9}
          />
        </g>
      )}

      {variant === 'steps' && (
        <g opacity={0.9}>
          {Array.from({length: 6}, (_, i) => {
            const w = 250 - i * 18;
            const y = 1470 - i * 78;
            return <rect key={i} x={540 - w / 2} y={y} width={w} height={76} rx={6} fill={i % 2 === 0 ? '#FBE5CB' : '#F6D6B3'} opacity={0.55 + i * 0.07} />;
          })}
          <circle cx={540} cy={940} r={110} fill="#FFF3DC" opacity={0.55} />
        </g>
      )}

      {variant === 'trees' && (
        <g opacity={0.88}>
          {/* baland daraxt */}
          <line x1={430} y1={1520} x2={430} y2={1080} stroke="#7A3E27" strokeWidth={14} strokeLinecap="round" />
          <circle cx={430} cy={1010} r={150} fill="#8F4A2E" opacity={0.55} />
          <circle cx={372} cy={1062} r={96} fill="#A85834" opacity={0.45} />
          <circle cx={494} cy={1058} r={88} fill="#C97A55" opacity={0.45} />
          {/* kichik, egilgan daraxt */}
          <path d="M 670 1520 Q 690 1360 646 1236" stroke="#8A4A30" strokeWidth={10} fill="none" strokeLinecap="round" />
          <circle cx={636} cy={1196} r={86} fill="#C97A55" opacity={0.5} />
          <circle cx={600} cy={1240} r={56} fill="#D9946C" opacity={0.45} />
        </g>
      )}

      {variant === 'carry' && (
        <g opacity={0.9}>
          <circle cx={498} cy={900} r={132} fill="#FFF1D8" opacity={0.55} />
          <circle cx={620} cy={812} r={74} fill="#FFE3BC" opacity={0.8} />
          <path d="M 498 1032 Q 560 1100 636 900" stroke="#7A3E27" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.55} />
          <path d="M 366 900 Q 430 840 486 880" stroke="#7A3E27" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.55} />
        </g>
      )}

      {variant === 'shield' && (
        <g opacity={0.9}>
          <path d="M 540 640 L 720 760 L 720 1010 Q 720 1180 540 1240 Q 360 1180 360 1010 L 360 760 Z" fill="none" stroke="#FFF1D6" strokeWidth={4} opacity={0.6} />
          <path d="M 540 720 L 668 806 L 668 1006 Q 668 1120 540 1170 Q 412 1120 412 1006 L 412 806 Z" fill="#FFF1D6" opacity={0.16} />
          <circle cx={540} cy={920} r={12} fill="#FFF6E6" opacity={0.95} />
          {Array.from({length: 22}, (_, i) => {
            const a = (i / 22) * Math.PI * 2;
            const r1 = 250 + (i % 3) * 26;
            return <circle key={i} cx={540 + Math.cos(a) * r1} cy={960 + Math.sin(a) * r1} r={3 + (i % 2) * 2} fill="#FFF1D6" opacity={0.35 + 0.25 * Math.sin(f / 30 + i)} />;
          })}
        </g>
      )}

      {variant === 'ayah' && (
        <g opacity={0.75}>
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={540} cy={920} r={150 + i * 54} fill="none" stroke="#FFF1D6" strokeWidth={2} opacity={0.5 - i * 0.12} />
          ))}
          {Array.from({length: 8}, (_, i) => {
            const a = (i / 8) * Math.PI * 2;
            return <line key={i} x1={540 + Math.cos(a) * 96} y1={920 + Math.sin(a) * 96} x2={540 + Math.cos(a) * 170} y2={920 + Math.sin(a) * 170} stroke="#FFF1D6" strokeWidth={3} opacity={0.4} />;
          })}
          <circle cx={540} cy={920} r={64} fill="none" stroke="#FFF1D6" strokeWidth={2} opacity={0.5} />
        </g>
      )}

      {variant === 'feet' && (
        <g opacity={0.9}>
          <line x1={250} y1={1362} x2={830} y2={1362} stroke="#FFF3DC" strokeWidth={4} opacity={0.8} />
          <ellipse cx={540} cy={1362} rx={330} ry={40} fill="#FFF3DC" opacity={0.28} />
          {Array.from({length: 7}, (_, i) => {
            const x = 330 + i * 70;
            const h = 60 + hash(i) * 150;
            return <rect key={i} x={x} y={1362 - h} width={3} height={h} fill="#FFF3DC" opacity={0.28 + hash(i + 1) * 0.3} />;
          })}
        </g>
      )}

      {variant === 'cta' && (
        <g>
          <circle cx={540} cy={980} r={300} fill="#FFF3DC" opacity={0.35} />
          <circle cx={540} cy={980} r={190} fill="#FFE7C2" opacity={0.45} />
          <path d="M 330 1610 L 330 900 A 210 210 0 0 1 750 900 L 750 1610 Z" fill="#FFF6E6" opacity={0.28} />
        </g>
      )}
    </g>
  );
};

const MomBg: React.FC<{f: number; p: number; variant: MomScene['bg']}> = ({f, p, variant}) => (
  <AbsoluteFill style={{background: `linear-gradient(170deg, ${CREAM} 0%, #F3E1CD 52%, ${CREAM2} 100%)`}}>
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F9D7A9" />
          <stop offset="44%" stopColor="#F2B383" />
          <stop offset="78%" stopColor="#DF9166" />
          <stop offset="100%" stopColor="#C97A55" />
        </linearGradient>
        <radialGradient id="sun">
          <stop offset="0%" stopColor="#FFF6E2" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#FFE3B8" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#FFE3B8" stopOpacity="0" />
        </radialGradient>
        <clipPath id="archClip">
          <path d="M 170 1610 L 170 760 A 370 370 0 0 1 910 760 L 910 1610 Z" />
        </clipPath>
      </defs>

      {/* tashqi qog'oz tuzilishi */}
      <rect x={0} y={0} width={1080} height={1920} fill="url(#paper)" opacity={0} />
      <line x1={116} y1={180} x2={116} y2={1740} stroke={GOLD} strokeWidth={1.5} opacity={0.35} />
      <line x1={964} y1={180} x2={964} y2={1740} stroke={GOLD} strokeWidth={1.5} opacity={0.35} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i} opacity={0.4}>
          <line x1={104} y1={180 + i * 520} x2={128} y2={180 + i * 520} stroke={GOLD} strokeWidth={2} />
          <line x1={952} y1={180 + i * 520} x2={976} y2={180 + i * 520} stroke={GOLD} strokeWidth={2} />
        </g>
      ))}

      {/* arch oynasi */}
      <path d="M 170 1610 L 170 760 A 370 370 0 0 1 910 760 L 910 1610 Z" fill="#E3C3A4" opacity={0.55} />
      <ArchInner f={f} p={p} variant={variant} />
      <path d="M 170 1610 L 170 760 A 370 370 0 0 1 910 760 L 910 1610 Z" fill="none" stroke={GOLD} strokeWidth={5} opacity={0.75} />
      <path d="M 198 1610 L 198 766 A 342 342 0 0 1 882 766 L 882 1610 Z" fill="none" stroke="#FFF6E6" strokeWidth={2} opacity={0.5} />

      <Petals f={f} />
    </svg>
    <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 38%, rgba(255,246,230,0) 30%, rgba(90,50,30,${0.16 + p * 0.08}) 100%)`}} />
    <div style={{position: 'absolute', inset: 0, opacity: 0.07, mixBlendMode: 'multiply', backgroundImage: `url(${staticFile('grain.png')})`, backgroundPosition: `${(f * 3) % 512}px ${(f * 5) % 512}px`}} />
  </AbsoluteFill>
);

const fitMom = (text: string, width: number, max: number, min: number, maxH = 330, lh = 1.04) => {
  const lines = text.split('\n');
  const longest = Math.max(...lines.map((l) => l.length), 1);
  return Math.max(min, Math.min(max, width / (longest * 0.64), maxH / (lines.length * lh)));
};

export const SceneMom: React.FC<{scenes: MomScene[]; i: number; dur: number}> = ({scenes, i, dur}) => {
  const f = useCurrentFrame();
  const s = scenes[i];
  const p = ease(prog(f, 0, Math.max(1, dur)));
  const enter = (d: number) => ease(prog(f, d, d + 16));
  const rise = (d: number, dist = 26): React.CSSProperties => ({
    opacity: enter(d),
    transform: `translateY(${(1 - enter(d)) * dist}px)`
  });
  const bigSize = fitMom(s.big, 912, 118, 56);

  const Kicker: React.FC = () => (s.kicker ? (
    <div style={{...rise(2), display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24}}>
      <div style={{width: 38 + 30 * enter(2), height: 3, background: TERRA, boxShadow: '0 2px 10px rgba(184,92,56,0.35)'}} />
      <div style={{fontFamily: 'Inter,sans-serif', fontSize: 19, fontWeight: 700, letterSpacing: 4.5, color: TERRA, textTransform: 'uppercase'}}>{s.kicker}</div>
    </div>
  ) : null);

  const Logo = () => (
    <Img src={staticFile('logo.png')} style={{position: 'absolute', top: 104, right: 46, width: 46, height: 46, borderRadius: '50%', opacity: 0.82}} />
  );

  return (
    <AbsoluteFill style={{background: CREAM, overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `scale(${1.015 + 0.035 * p}) translateY(${-8 * p}px)`, transformOrigin: '50% 58%'}}>
        <MomBg f={f} p={p} variant={s.bg} />
      </AbsoluteFill>

      <Logo />

      {s.layout === 'hook' && (
        <div style={{position: 'absolute', left: 84, right: 84, bottom: 300}}>
          <Kicker />
          <div style={{...rise(0, 34), fontFamily: '"Playfair Display",serif', fontWeight: 700, fontSize: fitMom(s.big, 912, 150, 60, 420), lineHeight: 0.98, letterSpacing: '-0.015em', color: INK, whiteSpace: 'pre-line', textShadow: '0 10px 40px rgba(255,246,230,0.55)'}}>{s.big}</div>
          <div style={{width: `${36 + 220 * enter(14)}px`, height: 4, background: GOLD, marginTop: 32}} />
        </div>
      )}

      {s.layout === 'bottom' && (
        <div style={{position: 'absolute', left: 84, right: 84, bottom: 236}}>
          <Kicker />
          <div style={{...rise(0, 34), fontFamily: '"Playfair Display",serif', fontWeight: 700, fontSize: bigSize, lineHeight: 1.02, letterSpacing: '-0.012em', color: INK, whiteSpace: 'pre-line', textShadow: '0 10px 36px rgba(255,246,230,0.5)'}}>{s.big}</div>
          <div style={{width: `${30 + 150 * enter(10)}px`, height: 3, background: TERRA, marginTop: 24, opacity: 0.85}} />
          {s.sub && <div style={{...rise(12), fontFamily: 'Inter,sans-serif', fontSize: 31, lineHeight: 1.5, color: SOFT, marginTop: 22, maxWidth: 840}}>{s.sub}</div>}
          {s.src && <div style={{...rise(16), fontFamily: 'Inter,sans-serif', fontSize: 18, fontWeight: 700, letterSpacing: 3.5, color: TERRA, marginTop: 20, opacity: 0.85}}>{s.src}</div>}
        </div>
      )}

      {s.layout === 'quote' && (
        <div style={{position: 'absolute', left: 72, right: 72, top: 610, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center'}}>
          <div style={{...rise(0), fontFamily: '"Playfair Display",serif', fontSize: 20, fontWeight: 700, letterSpacing: 7, color: TERRA, textTransform: 'uppercase'}}>{s.kicker}</div>
          {s.ar && <div style={{...rise(4), fontFamily: 'Amiri,serif', fontSize: 62, lineHeight: 1.5, color: INK, marginTop: 22, opacity: 0.92}}>{s.ar}</div>}
          <div style={{...rise(8), width: 90, height: 2, background: GOLD, margin: '18px 0 22px'}} />
          <div style={{...rise(10), fontFamily: '"Playfair Display",serif', fontWeight: 700, fontSize: 44, lineHeight: 1.36, color: INK, maxWidth: 900, textShadow: '0 8px 30px rgba(255,246,230,0.65)'}}>{s.quote}</div>
          {s.src && <div style={{...rise(16), fontFamily: 'Inter,sans-serif', fontSize: 19, fontWeight: 700, letterSpacing: 4, color: TERRA, marginTop: 26}}>{s.src}</div>}
        </div>
      )}

      {s.layout === 'cta' && (
        <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 70px', textAlign: 'center'}}>
          <div style={{...rise(0, 30), fontFamily: '"Playfair Display",serif', fontWeight: 700, fontSize: fitMom(s.big, 900, 154, 66, 360), lineHeight: 0.96, letterSpacing: '-0.02em', color: TERRA, textShadow: '0 12px 44px rgba(255,246,230,0.65)'}}>{s.big}</div>
          <div style={{...rise(10), fontFamily: 'Inter,sans-serif', fontSize: 32, lineHeight: 1.5, color: SOFT, marginTop: 26, maxWidth: 780}}>{s.sub}</div>
          {s.button && <div style={{...rise(16), marginTop: 40, padding: '22px 54px', borderRadius: 999, border: `2px solid ${TERRA}`, background: 'rgba(255,248,240,0.6)', fontFamily: 'Inter,sans-serif', fontWeight: 700, fontSize: 26, letterSpacing: 3, color: TERRA}}>{s.button}</div>}
          <Img src={staticFile('logo.png')} style={{position: 'absolute', bottom: 118, width: 54, height: 54, borderRadius: '50%', opacity: 0.85 * enter(18)}} />
        </div>
      )}

      {/* progress */}
      <div style={{position: 'absolute', left: 0, bottom: 0, width: `${Math.max(0.4, p * 100)}%`, height: 4, background: `linear-gradient(90deg, ${GOLD}, ${TERRA})`, boxShadow: '0 0 16px rgba(184,92,56,0.4)'}} />
    </AbsoluteFill>
  );
};
