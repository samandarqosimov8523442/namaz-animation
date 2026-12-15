import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig, Img, staticFile} from 'remotion';
import {ease, prog} from './art';
import type {Scene} from './theme';

// ——— V2: art-led scenes. Har mavzu uchun o'z fon rasmi, o'z kompozitsiyasi.
// Matn hech qachon bir joyda qolmaydi: sahnalar almashib turadi.

type V = 'shukr' | 'tavba' | 'duo' | 'sabr';

const hash = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

const Sky: React.FC<{from: string; mid: string; to: string}> = ({from, mid, to}) => (
  <div style={{position: 'absolute', inset: 0, background: `linear-gradient(180deg, ${from} 0%, ${mid} 55%, ${to} 100%)`}} />
);

// —— Shukr: bug'doy dala, past quyosh, uchayotgan urug'lar
const ShukrBg: React.FC<{f: number; dur: number}> = ({f, dur}) => {
  const p = ease(prog(f, 0, Math.max(1, dur)));
  const sunY = 860 - p * 26;
  return (
    <AbsoluteFill>
      <Sky from="#1B0F04" mid="#7A3F0C" to="#F2B45C" />
      {/* quyosh gardishi */}
      <div style={{position: 'absolute', left: '50%', top: sunY, width: 760, height: 760, marginLeft: -380, borderRadius: '50%', background: 'radial-gradient(circle, #FFF0C8 0%, #FFCE7C 26%, rgba(255,170,70,0.35) 48%, rgba(255,150,60,0) 72%)', filter: 'blur(3px)'}} />
      <div style={{position: 'absolute', left: '50%', top: sunY + 40, width: 260, height: 260, marginLeft: -130, borderRadius: '50%', background: '#FFE9B8', opacity: 0.95}} />
      {/* gorizont tumani */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 830, height: 300, background: 'linear-gradient(180deg, rgba(255,196,110,0.55), rgba(255,170,80,0) 70%)'}} />
      <svg width={1080} height={1000} style={{position: 'absolute', top: 420, left: 0}}>
        <path d="M0 660 C 200 590, 380 700, 560 640 C 740 580, 900 700, 1080 640 L1080 1000 L0 1000 Z" fill="#4A2A08" opacity={0.7} />
        <path d="M0 740 C 240 690, 460 790, 680 720 C 860 664, 980 770, 1080 730 L1080 1000 L0 1000 Z" fill="#2E1804" opacity={0.92} />
      </svg>
      {/* uzoq daraxtlar */}
      <svg width={1080} height={260} style={{position: 'absolute', top: 600, left: 0, opacity: 0.55}}>
        {Array.from({length: 9}, (_, i) => {
          const x = 40 + i * 128 + hash(i) * 40;
          return <path key={i} d={`M${x} 250 q 6 -70 2 -110 q -8 -10 4 -22 q 12 12 4 22 q -2 50 4 110 Z`} fill="#3A1E04" />;
        })}
      </svg>
      {/* bug'doy — uch qatlam */}
      {[{y: 1180, n: 40, h: 300, c: '#6B3C0A', o: 0.55, sp: 1.0}, {y: 1400, n: 34, h: 460, c: '#3D2105', o: 0.8, sp: 1.35}, {y: 1650, n: 26, h: 620, c: '#1E1002', o: 1, sp: 1.9}].map((L, li) => (
        <svg key={li} width={1080} height={760} style={{position: 'absolute', bottom: 0, left: 0, transform: `translateY(${(1 - p) * (30 - li * 8)}px)`}}>
          {Array.from({length: L.n}, (_, i) => {
            const x = (i / (L.n - 1)) * 1080 + hash(i + li * 31) * 20;
            const h = L.h * (0.7 + hash(i + li * 7) * 0.6);
            const sway = Math.sin(f / (30 - li * 4) + i * 0.6) * (8 + li * 7);
            const base = 760 + (li === 2 ? 40 : 0);
            const tipX = x + sway, tipY = base - h;
            return (
              <g key={i} opacity={L.o}>
                <path d={`M${x} ${base} Q ${x + sway * 0.4} ${base - h * 0.5} ${tipX} ${tipY}`} stroke={L.c} strokeWidth={2.4 + li * 0.9} fill="none" />
                {Array.from({length: 8}, (_, k) => {
                  const t = 0.5 + (k / 8) * 0.5;
                  const gx = x + sway * (t * t), gy = base - h * t;
                  return <ellipse key={k} cx={gx} cy={gy} rx={5 + li * 2} ry={10 + li * 4} fill={li === 2 ? '#F2C173' : '#C98F3F'} opacity={0.5 + li * 0.15} transform={`rotate(${sway * 0.5 + 10} ${gx} ${gy})`} />;
                })}
              </g>
            );
          })}
        </svg>
      ))}
      {/* qushlar */}
      <svg width={1080} height={400} style={{position: 'absolute', top: 470, left: 0, opacity: 0.6}}>
        {Array.from({length: 7}, (_, i) => {
          const x = 120 + hash(i) * 800 + Math.sin(f / 60 + i) * 20;
          const y = 80 + hash(i + 3) * 180 + Math.cos(f / 70 + i) * 10;
          const s = 0.6 + hash(i + 5) * 0.6;
          return <path key={i} d={`M${x} ${y} q ${10 * s} ${-8 * s} ${20 * s} 0 q ${10 * s} ${-8 * s} ${20 * s} 0`} stroke="#2A1603" strokeWidth={2.4 * s} fill="none" />;
        })}
      </svg>
      {/* urug'lar */}
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        {Array.from({length: 30}, (_, i) => {
          const x = hash(i) * 1080 + Math.sin(f / 50 + i) * 34;
          const y = 1920 - ((hash(i + 1) * 1920 + f * (0.5 + hash(i + 2) * 1.2)) % 1920);
          return <circle key={i} cx={x} cy={y} r={1.6 + hash(i + 4) * 3.4} fill="#FFE2A8" opacity={0.22 + hash(i) * 0.45} />;
        })}
      </svg>
    </AbsoluteFill>
  );
};

// —— Tavba: yomg'ir, shahar tomorqlari, bitta yongan deraza
const TavbaBg: React.FC<{f: number; dur: number}> = ({f, dur}) => {
  const p = ease(prog(f, 0, Math.max(1, dur)));
  return (
    <AbsoluteFill>
      <Sky from="#0A0414" mid="#241038" to="#563058" />
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        {Array.from({length: 6}, (_, i) => (
          <ellipse key={i} cx={90 + i * 220 + Math.sin(f / 150 + i) * 46} cy={260 + hash(i) * 300} rx={300} ry={104} fill="#3D2056" opacity={0.3} />
        ))}
      </svg>
      {/* uzoq ufq */}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 520, height: 260, background: 'linear-gradient(180deg, rgba(120,70,150,0) 0%, rgba(90,50,120,0.5) 100%)'}} />
      {/* shahar silueti */}
      <svg width={1080} height={900} style={{position: 'absolute', bottom: 0, left: 0}} viewBox="0 0 1080 900">
        <g fill="#0C0518">
          <rect x={-20} y={520} width={170} height={400} />
          <rect x={135} y={430} width={120} height={490} />
          <rect x={240} y={570} width={100} height={350} />
          <rect x={325} y={380} width={150} height={540} />
          <rect x={462} y={490} width={110} height={430} />
          <path d="M570 540 q 70 -110 140 0 l0 380 l-140 0 Z" />
          <rect x={700} y={330} width={60} height={590} />
          <rect x={742} y={280} width={16} height={66} />
          <path d="M742 280 q 8 -30 16 0 Z" />
          <rect x={805} y={450} width={140} height={470} />
          <rect x={935} y={510} width={170} height={410} />
        </g>
        {/* yongan deraza + nur */}
        <rect x={724} y={398} width={30} height={46} rx={3} fill="#FFC978" opacity={0.8 + 0.2 * Math.sin(f / 22)} />
        <rect x={714} y={388} width={50} height={66} rx={6} fill="#FFB25E" opacity={0.18} />
        <rect x={704} y={378} width={70} height={86} rx={10} fill="#FFB25E" opacity={0.08} />
      </svg>
      {/* yomg'ir — ikki qatlam */}
      {[{n: 70, w: 1.1, sp: 14, o: 0.22}, {n: 45, w: 1.9, sp: 26, o: 0.34}].map((L, li) => (
        <svg key={li} width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
          {Array.from({length: L.n}, (_, i) => {
            const x = (hash(i + li * 91) * 1200) - 60;
            const y = ((hash(i + 1) * 2100 + f * L.sp * (0.6 + hash(i + 2) * 0.8)) % 2100) - 90;
            return <line key={i} x1={x} y1={y} x2={x - 10} y2={y + 54} stroke="#D6B4F0" strokeWidth={L.w} opacity={L.o * (0.5 + hash(i + 3) * 0.6)} />;
          })}
        </svg>
      ))}
      {/* ko'lmak aksi */}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 220, background: 'linear-gradient(180deg, rgba(255,190,110,0.10), rgba(255,190,110,0.02) 40%, rgba(10,4,20,0.6))'}} />
      <div style={{position: 'absolute', left: 660, bottom: 0, width: 200, height: 300, background: 'radial-gradient(ellipse at 50% 100%, rgba(255,201,120,0.24), rgba(255,201,120,0) 70%)', transform: `scaleY(${0.9 + p * 0.1})`}} />
    </AbsoluteFill>
  );
};

// —— Duo: tun sahrosi, katta yarim oy, qo'l ko'targan inson silueti
const DuoBg: React.FC<{f: number; dur: number}> = ({f, dur}) => {
  const p = ease(prog(f, 0, Math.max(1, dur)));
  return (
    <AbsoluteFill>
      <Sky from="#02040C" mid="#081428" to="#182B4E" />
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <g transform="rotate(-18 540 620)" opacity={0.55}>
          {Array.from({length: 260}, (_, i) => {
            const x = 40 + hash(i) * 1010, y = 200 + hash(i + 1) * 820;
            return <circle key={i} cx={x} cy={y} r={0.6 + hash(i + 2) * 1.6} fill="#CFE0FF" opacity={0.08 + hash(i + 3) * 0.34} />;
          })}
        </g>
        {Array.from({length: 70}, (_, i) => {
          const x = hash(i + 7) * 1080, y = hash(i + 11) * 1350;
          const tw = 0.3 + 0.7 * Math.abs(Math.sin(f / (22 + hash(i) * 34) + i));
          return <circle key={i} cx={x} cy={y} r={1 + hash(i + 2) * 2.4} fill="#EAF1FF" opacity={tw} />;
        })}
        <g transform={`translate(770 300) translate(${p * 8} ${p * -14})`}>
          <circle r={150} fill="#F6E7C0" opacity={0.2} transform="scale(1.5)" />
          <circle r={132} fill="#F8ECC9" />
          <circle cx={58} cy={-18} r={118} fill="#081428" />
        </g>
        <path d="M0 1330 C 260 1210, 470 1370, 690 1286 C 860 1218, 990 1350, 1080 1290 L1080 1920 L0 1920 Z" fill="#0A1226" />
        <path d="M0 1560 C 280 1470, 540 1600, 790 1516 C 920 1478, 1020 1560, 1080 1532 L1080 1920 L0 1920 Z" fill="#050A18" />
        {/* qo'l ko'targan inson silueti */}
        <g transform={`translate(540 1880) scale(1.55) translate(-540 -1880) translate(0 ${(1 - p) * 12})`} fill="#02050C">
          <path d="M540 1920 L 540 1700 q 0 -26 22 -30 q 22 -4 24 24 l 0 226 Z" />
          <ellipse cx={563} cy={1642} rx={34} ry={38} />
          <path d="M556 1680 q -26 -30 -40 -74 q -8 -26 6 -30 q 14 -4 24 20 q 12 34 26 56 Z" />
          <path d="M570 1680 q 26 -30 40 -74 q 8 -26 -6 -30 q -14 -4 -24 20 q -12 34 -26 56 Z" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// —— Sabr: tog'lar, tuman, halqalar
const SabrBg: React.FC<{f: number; dur: number}> = ({f, dur}) => {
  const p = ease(prog(f, 0, Math.max(1, dur)));
  return (
    <AbsoluteFill>
      <Sky from="#0D3F4A" mid="#175E68" to="#3E9E9C" />
      {/* tong yorug'i — ufqda yumshoq nur */}
      <div style={{position: 'absolute', left: '50%', top: 980, width: 900, height: 900, marginLeft: -450, borderRadius: '50%', background: 'radial-gradient(circle, rgba(190,245,235,0.42) 0%, rgba(140,215,205,0.18) 40%, rgba(120,200,190,0) 72%)', filter: 'blur(4px)'}} />
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        {Array.from({length: 40}, (_, i) => {
          const x = hash(i + 11) * 1080, y = 120 + hash(i + 5) * 760;
          const tw = 0.25 + 0.6 * Math.abs(Math.sin(f / (26 + hash(i) * 30) + i));
          return <circle key={i} cx={x} cy={y} r={0.8 + hash(i + 2) * 1.8} fill="#DFFFFA" opacity={tw * 0.8} />;
        })}
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={540} cy={860} r={230 + i * 140} fill="none" stroke="#B8F5EA" strokeWidth={1.4} opacity={0.34 - i * 0.08} strokeDasharray={i === 1 ? '14 30' : '4 22'} strokeDashoffset={-f * (1 + i * 0.4)} />
        ))}
        <path d="M0 1270 L 240 880 L 400 1110 L 580 820 L 770 1100 L 920 980 L 1080 1200 L1080 1920 L0 1920 Z" fill="#1E6A72" opacity={0.95} transform={`translateY(${(1 - p) * 30}px)`} />
        <path d="M0 1500 L 210 1220 L 400 1420 L 620 1160 L 830 1420 L 1000 1290 L 1080 1380 L1080 1920 L0 1920 Z" fill="#12474F" />
        {/* tuman qatlamlari */}
        <rect x={0} y={1180} width={1080} height={120} fill="#D9FBF5" opacity={0.10} />
        <rect x={0} y={1380} width={1080} height={150} fill="#E8FFFB" opacity={0.14} />
        <rect x={0} y={1560} width={1080} height={180} fill="#CFF6EF" opacity={0.10} />
      </svg>
    </AbsoluteFill>
  );
};

const Backdrop: React.FC<{v: V; f: number; dur: number}> = ({v, f, dur}) => {
  if (v === 'shukr') return <ShukrBg f={f} dur={dur} />;
  if (v === 'tavba') return <TavbaBg f={f} dur={dur} />;
  if (v === 'duo') return <DuoBg f={f} dur={dur} />;
  return <SabrBg f={f} dur={dur} />;
};

const ACCENT: Record<V, string> = {shukr: '#FFD98A', tavba: '#E8A6D8', duo: '#A8C8FF', sabr: '#7FD8C8'};

// Matn kenglik va balandlikka sig'adigan eng katta o'lcham
function fitSize(text: string, width: number, height: number, start: number, min: number, lineHeight = 1.06) {
  const lines = text.split('\n');
  const longest = Math.max(...lines.map((l) => l.length), 1);
  const byWidth = width / (longest * 0.56);
  const byHeight = height / (lines.length * lineHeight);
  return Math.max(min, Math.min(start, byWidth, byHeight));
}

type Layout = 'hero' | 'bottom' | 'topLeft' | 'poster' | 'topRight' | 'cta';
const LAYOUT: Record<number, Layout> = {0: 'hero', 1: 'bottom', 2: 'topLeft', 3: 'poster', 4: 'bottom', 5: 'topRight', 6: 'bottom', 7: 'cta'};

export const SceneV2: React.FC<{s: Scene; dur: number; variant: V; isCta?: boolean}> = ({s, dur, variant, isCta = false}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const a = ACCENT[variant];
  const big = String(s.big ?? '');
  const layout: Layout = isCta ? 'cta' : LAYOUT[s.idx] ?? 'bottom';
  const enter = (delay: number) => ease(prog(f, delay, delay + 20));
  const drift = (1 - ease(prog(f, 0, Math.max(1, dur)))) * 22;
  const isHi = /[\u0900-\u097F]/.test(big + (s.text ?? ''));
  const font = isHi ? 'Inter,"Noto Sans Devanagari",sans-serif' : '"Playfair Display",Inter,serif';
  const num = String(s.idx + 1).padStart(2, '0');

  const Head: React.FC<{w: number; start: number; align?: React.CSSProperties['textAlign']}> = ({w, start, align = 'left'}) => (
    <div style={{fontFamily: font, fontWeight: 700, fontSize: fitSize(big, w, start * 3, start, 46), lineHeight: 1.04, letterSpacing: isHi ? 0 : -1.6, color: '#FFF7E6', whiteSpace: 'pre-line', textAlign: align, textShadow: '0 8px 44px rgba(0,0,0,0.6)', transform: `translateY(${drift}px)`}}>
      {s.accent && big.includes(s.accent) ? <>{big.split(s.accent)[0]}<span style={{color: a}}>{s.accent}</span>{big.split(s.accent)[1] ?? ''}</> : big}
    </div>
  );

  const Sub: React.FC<{align?: React.CSSProperties['textAlign']; max?: number}> = ({align = 'left', max = 840}) => (
    <div style={{opacity: enter(18), transform: `translateY(${(1 - enter(18)) * 14}px)`, textAlign: align}}>
      {s.title && <div style={{fontFamily: 'Inter,sans-serif', fontSize: 25, fontWeight: 700, letterSpacing: 7, textTransform: 'uppercase', color: a, marginBottom: 14}}>{s.title}</div>}
      {s.text && <div style={{fontFamily: 'Inter,"Noto Sans Devanagari",sans-serif', fontSize: 37, fontWeight: 400, lineHeight: 1.42, color: 'rgba(255,247,230,0.92)', maxWidth: max}}>{s.text}</div>}
      {s.src && <div style={{fontFamily: 'Inter,sans-serif', fontSize: 23, letterSpacing: 2.5, color: 'rgba(255,247,230,0.5)', marginTop: 18}}>{s.src}</div>}
    </div>
  );

  const Rule: React.FC = () => (
    <div style={{display: 'flex', alignItems: 'center', gap: 18, opacity: enter(6), marginBottom: 24}}>
      <div style={{width: 54, height: 2, background: a}} />
      <div style={{fontFamily: 'Inter,sans-serif', fontSize: 22, letterSpacing: 6, color: 'rgba(255,247,230,0.62)'}}>{num} / 08</div>
    </div>
  );

  return (
    <AbsoluteFill style={{overflow: 'hidden', transform: `scale(${1.02 + 0.05 * ease(prog(f, 0, Math.max(1, dur)))})`, transformOrigin: '50% 46%'}}>
      <Backdrop v={variant} f={f} dur={dur} />
      {/* matn ostidagi yumshoq qoraytirish */}
      {(layout === 'bottom' || layout === 'hero' || layout === 'poster' || layout === 'cta') && (
        <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0) 26%, rgba(0,0,0,0.55) 62%, rgba(0,0,0,0.88) 100%)', pointerEvents: 'none'}} />
      )}
      {layout === 'topLeft' || layout === 'topRight' ? (
        <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.45) 30%, rgba(0,0,0,0) 54%)', pointerEvents: 'none'}} />
      ) : null}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 42%, rgba(0,0,0,0) 38%, rgba(0,0,0,0.5) 100%)', pointerEvents: 'none'}} />
      <AbsoluteFill style={{opacity: 0.05, mixBlendMode: 'overlay', backgroundImage: `url(${staticFile('grain.png')})`, backgroundPosition: `${(f * 9) % 512}px ${(f * 13) % 512}px`}} />

      {layout === 'hero' && (
        <div style={{position: 'absolute', left: 76, right: 76, bottom: 200, opacity: enter(2)}}>
          {s.kicker && <div style={{fontFamily: 'Inter,sans-serif', fontSize: 25, letterSpacing: 9, color: 'rgba(255,247,230,0.66)', marginBottom: 26}}>{s.kicker}</div>}
          <Head w={928} start={128} />
        </div>
      )}

      {layout === 'bottom' && (
        <div style={{position: 'absolute', left: 76, right: 76, bottom: 190}}>
          <Rule />
          <div style={{opacity: enter(0), marginBottom: 20}}><Head w={928} start={104} /></div>
          <Sub />
        </div>
      )}

      {layout === 'topLeft' && (
        <div style={{position: 'absolute', left: 76, right: 76, top: 230}}>
          <Rule />
          <div style={{opacity: enter(0), marginBottom: 24}}><Head w={928} start={98} /></div>
          <Sub />
        </div>
      )}

      {layout === 'topRight' && (
        <div style={{position: 'absolute', right: 76, left: 76, top: 230, textAlign: 'right'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 18, justifyContent: 'flex-end', opacity: enter(6), marginBottom: 24}}>
            <div style={{fontFamily: 'Inter,sans-serif', fontSize: 22, letterSpacing: 6, color: 'rgba(255,247,230,0.62)'}}>{num} / 08</div>
            <div style={{width: 54, height: 2, background: a}} />
          </div>
          <div style={{opacity: enter(0), marginBottom: 24, textAlign: 'right'}}><Head w={928} start={98} align="right" /></div>
          <Sub align="right" />
        </div>
      )}

      {layout === 'poster' && (
        <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', padding: '0 76px 260px', textAlign: 'center'}}>
          <div style={{opacity: enter(0), transform: `scale(${0.95 + 0.05 * enter(0)})`}}><Head w={880} start={132} align="center" /></div>
          <div style={{width: 110, height: 3, background: a, margin: '32px 0', opacity: enter(10)}} />
          <div style={{opacity: enter(14), maxWidth: 780}}><Sub align="center" max={780} /></div>
        </div>
      )}

      {layout === 'cta' && (
        <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 76px', textAlign: 'center'}}>
          <div style={{opacity: enter(0), transform: `scale(${0.96 + 0.04 * enter(0)})`}}><Head w={880} start={134} align="center" /></div>
          {s.text && <div style={{fontFamily: 'Inter,"Noto Sans Devanagari",sans-serif', fontSize: 35, lineHeight: 1.5, color: 'rgba(255,247,230,0.92)', marginTop: 32, maxWidth: 800, opacity: enter(12)}}>{s.text}</div>}
          {s.button && (
            <div style={{marginTop: 44, opacity: enter(20), display: 'inline-flex', alignItems: 'center', padding: '22px 54px', borderRadius: 999, border: `3px solid ${a}`, background: 'rgba(255,255,255,0.06)', fontFamily: 'Inter,sans-serif', fontWeight: 700, fontSize: 33, letterSpacing: 3, color: a}}>{s.button}</div>
          )}
          <Img src={staticFile('logo.png')} style={{position: 'absolute', bottom: 104, width: 62, height: 62, borderRadius: '50%', opacity: 0.9 * enter(24)}} />
        </div>
      )}
    </AbsoluteFill>
  );
};
