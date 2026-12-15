import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {ease, prog} from './art';

// ——— «PHONE OR ANGEL?» — yangi uslub: EKRAN OLAMI ———
// Sovuq indigo fon, cyan nur, UI kartochkalar, skanirlar, HUD, progress-bar.
// EP01 (tungi xona) va EP02 (bo'ron) dan butunlay boshqa: shrift Inter, cyan aksent,
// matn chapdan "kesib" chiqadi, kamera sekin yon siljiydi.

const BG0 = '#060A14';
const CYAN = '#5FE3D0';
const VIOLET = '#8B7BFF';
const TXT = '#F2F5FA';

const hash = (i: number) => {
  const x = Math.sin(i * 91.7 + 47.3) * 24634.6345;
  return x - Math.floor(x);
};

const Grain: React.FC<{f: number}> = ({f}) => (
  <AbsoluteFill style={{opacity: 0.05, mixBlendMode: 'overlay', backgroundImage: `url(${staticFile('grain.png')})`, backgroundPosition: `${(f * 5) % 512}px ${(f * 9) % 512}px`}} />
);

const StatusBar: React.FC<{f: number}> = ({f}) => (
  <>
    <div style={{position: 'absolute', left: 54, right: 54, top: 40, display: 'flex', justifyContent: 'space-between', fontFamily: 'Inter,sans-serif', fontSize: 20, fontWeight: 700, letterSpacing: 2, color: 'rgba(242,245,250,0.5)'}}>
      <span>{`0${3}:${String(12 + Math.floor((f / 30) % 47)).padStart(2, '0')}`}</span>
      <span>ISLAM ACADEMY</span>
    </div>
    <div style={{position: 'absolute', left: 54, top: 78, width: 10, height: 10, borderRadius: '50%', background: CYAN, opacity: 0.4 + 0.5 * Math.abs(Math.sin(f / 22))}} />
  </>
);

// ——— Fonlar ———

const FeedBg: React.FC<{f: number; p: number}> = ({f, p}) => (
  <AbsoluteFill style={{background: `linear-gradient(180deg, #070B16 0%, #0A1122 48%, #05080F 100%)`}}>
    <div style={{position: 'absolute', left: -120, top: 220, width: 900, height: 900, borderRadius: '50%', background: 'radial-gradient(circle, rgba(139,123,255,0.20), rgba(139,123,255,0) 66%)', filter: 'blur(30px)'}} />
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      {Array.from({length: 7}, (_, i) => {
        const y = ((i * 340 - f * 3.2) % 2380 + 2380) % 2380 - 220;
        const x = 120 + (i % 2) * 44;
        return (
          <g key={i} opacity={0.55}>
            <rect x={x} y={y} width={840} height={300} rx={34} fill="#0C1322" stroke="#1B2740" strokeWidth={2} />
            <rect x={x + 26} y={y + 26} width={62} height={62} rx={31} fill={i % 3 === 0 ? CYAN : '#22304A'} opacity={0.55} />
            <rect x={x + 106} y={y + 40} width={300} height={12} rx={6} fill="#2A3A58" />
            <rect x={x + 106} y={y + 64} width={180} height={10} rx={5} fill="#1E2B44" />
            <rect x={x + 26} y={y + 118} width={788} height={120} rx={18} fill={i % 2 === 0 ? '#101A2E' : '#0E1626'} />
            <rect x={x + 26} y={y + 258} width={120} height={10} rx={5} fill="#22304A" />
            <rect x={x + 170} y={y + 258} width={80} height={10} rx={5} fill="#1B2740" />
          </g>
        );
      })}
    </svg>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 700, background: 'linear-gradient(180deg, rgba(5,8,15,0) 0%, rgba(5,8,15,0.8) 58%, #05080F 100%)'}} />
    <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 44%, rgba(0,0,0,0) 24%, rgba(3,6,12,${0.55 + p * 0.1}) 100%)`}} />
  </AbsoluteFill>
);

const GlowBg: React.FC<{f: number; p: number}> = ({f, p}) => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg, #05080F 0%, #080E1B 60%, #04070C 100%)'}}>
    <div style={{position: 'absolute', left: '50%', top: 640, width: 760, height: 760, marginLeft: -380, borderRadius: '50%', background: `radial-gradient(circle, rgba(95,227,208,${0.24 + 0.05 * Math.sin(f / 30)}), rgba(95,227,208,0) 68%)`, filter: 'blur(24px)'}} />
    <div style={{position: 'absolute', left: '50%', top: 760, width: 420, height: 720, marginLeft: -210, borderRadius: 56, background: 'linear-gradient(150deg, #182240 0%, #0C1424 60%, #070C16 100%)', transform: `rotate(-9deg) translateY(${8 * Math.sin(f / 60)}px)`, boxShadow: `0 0 120px rgba(95,227,208,0.18), inset 0 2px 0 rgba(180,220,255,0.12)`}}>
      <div style={{position: 'absolute', left: 30, top: 130, right: 30, bottom: 60, borderRadius: 32, background: 'linear-gradient(160deg, rgba(95,227,208,0.14), rgba(139,123,255,0.08) 60%, rgba(0,0,0,0) 100%)', boxShadow: 'inset 0 0 60px rgba(95,227,208,0.18)'}} />
      <div style={{position: 'absolute', left: '50%', top: 54, width: 110, height: 12, marginLeft: -55, borderRadius: 8, background: '#0A101D'}} />
    </div>
    <div style={{position: 'absolute', left: '50%', top: 1420, width: 700, height: 200, marginLeft: -350, background: `radial-gradient(ellipse at 50% 0%, rgba(95,227,208,${0.2 + 0.04 * Math.sin(f / 40)}), rgba(95,227,208,0) 70%)`}} />
    <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 22%, rgba(2,5,10,${0.6 + p * 0.08}) 100%)`}} />
  </AbsoluteFill>
);

const RecordBg: React.FC<{f: number; p: number}> = ({f, p}) => (
  <AbsoluteFill style={{background: 'linear-gradient(160deg, #050912 0%, #0A1220 52%, #04070D 100%)'}}>
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      {Array.from({length: 30}, (_, i) => {
        const x = 96 + (i % 2) * 520;
        const y = 180 + Math.floor(i / 2) * 108;
        const w = 300 + hash(i) * 120;
        return <rect key={i} x={x} y={y} width={w} height={3} rx={2} fill={i % 5 === 0 ? CYAN : '#2B4560'} opacity={0.18 + hash(i + 3) * 0.5} />;
      })}
      {Array.from({length: 2}, (_, i) => {
        const x = 170 + i * 560;
        return (
          <g key={'w' + i} opacity={0.16}>
            <path d={`M${x} 1560 q 180 -260 420 -300 q -240 40 -420 300 Z`} fill={i === 0 ? VIOLET : CYAN} />
            <path d={`M${x} 1560 q 140 -200 330 -240 q -190 40 -330 240 Z`} fill={i === 0 ? CYAN : VIOLET} opacity={0.5} />
          </g>
        );
      })}
    </svg>
    <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 26%, rgba(2,5,10,${0.55 + p * 0.1}) 100%)`}} />
  </AbsoluteFill>
);

const ScaleBg: React.FC<{f: number; p: number}> = ({f, p}) => {
  const tilt = Math.sin(f / 40) * 4;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 46%, #0B1424 0%, #070C16 56%, #04070C 100%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <g transform={`rotate(${tilt} 540 900)`}>
          <rect x={530} y={520} width={20} height={620} rx={8} fill="#1B2B44" />
          <rect x={250} y={512} width={580} height={18} rx={9} fill="#243753" />
          <line x1={270} y1={530} x2={270} y2={860} stroke="#2C405F" strokeWidth={4} />
          <line x1={810} y1={530} x2={810} y2={860} stroke="#2C405F" strokeWidth={4} />
          <ellipse cx={270} cy={880} rx={150} ry={26} fill="#0E1A2A" stroke={CYAN} strokeWidth={2} opacity={0.65} />
          <ellipse cx={810} cy={880} rx={150} ry={26} fill="#0E1A2A" stroke={VIOLET} strokeWidth={2} opacity={0.65} />
          <circle cx={540} cy={1080} r={16} fill={CYAN} opacity={0.7} />
        </g>
        {Array.from({length: 26}, (_, i) => (
          <circle key={i} cx={200 + hash(i) * 680} cy={300 + ((hash(i + 2) * 1200 + f * (0.3 + hash(i) * 0.7)) % 1200)} r={1.6 + hash(i + 4) * 3} fill={i % 3 === 0 ? CYAN : '#9FB8D8'} opacity={0.2 + hash(i + 6) * 0.45} />
        ))}
      </svg>
      <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 26%, rgba(2,4,9,${0.55 + p * 0.1}) 100%)`}} />
    </AbsoluteFill>
  );
};

const RingBg: React.FC<{f: number; p: number}> = ({f, p}) => {
  const r = 300;
  const circ = 2 * Math.PI * r;
  const t = (f % 300) / 300;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 40%, #0A1322 0%, #060B14 58%, #04070C 100%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <circle cx={540} cy={760} r={r} fill="none" stroke="#16233A" strokeWidth={18} />
        <circle cx={540} cy={760} r={r} fill="none" stroke={CYAN} strokeWidth={18} strokeLinecap="round" strokeDasharray={`${circ * t} ${circ}`} transform="rotate(-90 540 760)" opacity={0.85} />
        {Array.from({length: 60}, (_, i) => {
          const a = (i / 60) * Math.PI * 2 - Math.PI / 2;
          const big = i % 5 === 0;
          return <line key={i} x1={540 + Math.cos(a) * (r + 26)} y1={760 + Math.sin(a) * (r + 26)} x2={540 + Math.cos(a) * (r + (big ? 56 : 42))} y2={760 + Math.sin(a) * (r + (big ? 56 : 42))} stroke={big ? '#5A7396' : '#263650'} strokeWidth={big ? 4 : 2} opacity={big ? 0.7 : 0.5} />;
        })}
        <circle cx={540} cy={760} r={r - 60} fill="none" stroke="#1A2740" strokeWidth={2} opacity={0.6} />
      </svg>
      <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 24%, rgba(2,4,9,${0.55 + p * 0.1}) 100%)`}} />
    </AbsoluteFill>
  );
};

const CtaScreenBg: React.FC<{f: number; p: number}> = ({f, p}) => (
  <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 70%, #0B2030 0%, #071019 46%, #04070C 80%)'}}>
    <div style={{position: 'absolute', left: '50%', bottom: 0, width: 1100, height: 900, marginLeft: -550, background: `radial-gradient(ellipse at 50% 100%, rgba(95,227,208,${0.22 + 0.05 * Math.sin(f / 34)}), rgba(95,227,208,0) 68%)`}} />
    {Array.from({length: 40}, (_, i) => {
      const x = hash(i + 3) * 1080 + Math.sin(f / 50 + i) * 18;
      const y = 1920 - ((hash(i + 6) * 1900 + f * (0.9 + hash(i) * 1.6)) % 1900);
      const s = 2 + hash(i + 8) * 4;
      return <div key={i} style={{position: 'absolute', left: x, top: y, width: s, height: s, borderRadius: '50%', background: i % 4 === 0 ? '#BFF6EC' : CYAN, opacity: 0.14 + hash(i) * 0.4}} />;
    })}
    <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 28%, rgba(2,4,9,${0.6 + p * 0.08}) 100%)`}} />
  </AbsoluteFill>
);

const BG: Record<string, React.FC<{f: number; p: number}>> = {
  feed: FeedBg,
  glow: GlowBg,
  record: RecordBg,
  scale: ScaleBg,
  ring: RingBg,
  cta: CtaScreenBg
};

export type ScreenScene = {
  bg: keyof typeof BG;
  eyebrow?: string;
  big: string;
  sub?: string;
  quote?: string;
  src?: string;
  stat?: string;
  button?: string;
  layout: 'hook' | 'stat' | 'quote' | 'line' | 'fact' | 'cta';
};

export const PHONE_EN_SCREEN: ScreenScene[] = [
  {bg: 'feed', eyebrow: 'ISLAM ACADEMY · 03:00', big: 'PHONE\nOR ANGEL?', layout: 'hook'},
  {bg: 'feed', stat: '4', big: 'HOURS\nON SCREEN', sub: 'You scroll the feed — and the day slips away', layout: 'stat'},
  {bg: 'record', eyebrow: 'EVERYTHING IS RECORDED', quote: '“Two angels record every word and every deed.”', src: 'QURAN 50:17–18', big: '', layout: 'quote'},
  {bg: 'scale', eyebrow: 'THE SCALES OF DEEDS', big: 'EVERY DEED\nHAS WEIGHT.', sub: 'Even a speck of good — and a speck of evil — will be weighed.', src: 'QURAN 99:7–8', layout: 'line'},
  {bg: 'glow', eyebrow: 'THE LAST WORD', big: 'AT NIGHT THE\nPHONE GLOWS', sub: 'The last thing the eyes see before sleep is the feed, not dua.', layout: 'line'},
  {bg: 'ring', stat: '1', big: 'MINUTE OF DUA', sub: 'worth more than an hour in the feed', layout: 'stat'},
  {bg: 'ring', eyebrow: 'TIME IS YOUR LIFE', big: 'THE HOURS\nDON’T COME BACK.', layout: 'fact'},
  {bg: 'cta', big: 'CHOOSE\nTODAY', sub: 'Put the phone down for five minutes.', button: 'I CHOOSE DUA', layout: 'cta'}
];

export const PHONE_RU_SCREEN: ScreenScene[] = [
  {bg: 'feed', eyebrow: 'ISLAM ACADEMY · 03:00', big: 'ТЕЛЕФОН\nИЛИ АНГЕЛ?', layout: 'hook'},
  {bg: 'feed', stat: '4', big: 'ЧАСА\nВ ЭКРАНЕ', sub: 'Ты листаешь ленту — а день уходит.', layout: 'stat'},
  {bg: 'record', eyebrow: 'ВСЁ ЗАПИСАНО', quote: '«Два ангела записывают каждое слово и каждое дело».', src: 'КУРЪАН 50:17–18', big: '', layout: 'quote'},
  {bg: 'scale', eyebrow: 'ВЕСЫ ДЕЛ', big: 'КАЖДОЕ ДЕЛО\nИМЕЕТ ВЕС.', sub: 'Даже пылинка добра — и пылинка зла — будет взвешена.', src: 'КУРЪАН 99:7–8', layout: 'line'},
  {bg: 'glow', eyebrow: 'ПОСЛЕДНЕЕ СЛОВО', big: 'НОЧЬЮ ТЕЛЕФОН\nСВЕТИТСЯ.', sub: 'Последнее, что видят глаза перед сном, — лента, а не дуа.', layout: 'line'},
  {bg: 'ring', stat: '1', big: 'МИНУТА ДУА', sub: 'дороже часа в ленте', layout: 'stat'},
  {bg: 'ring', eyebrow: 'ВРЕМЯ — ЭТО ЖИЗНЬ', big: 'ЧАСЫ НЕ\nВОЗВРАЩАЮТСЯ.', layout: 'fact'},
  {bg: 'cta', big: 'ВЫБЕРИ\nСЕГОДНЯ', sub: 'Отложи телефон на пять минут.', button: 'Я ВЫБИРАЮ ДУА', layout: 'cta'}
];

const fit = (text: string, width: number, height: number, start: number, min: number, lh = 1.02) => {
  const lines = text.split('\n');
  const longest = Math.max(...lines.map((l) => l.length), 1);
  return Math.max(min, Math.min(start, width / (longest * 0.56), height / (lines.length * lh)));
};

export const SceneScreen: React.FC<{scenes: ScreenScene[]; i: number; dur: number}> = ({scenes, i, dur}) => {
  const f = useCurrentFrame();
  const s = scenes[i];
  const Bg = BG[s.bg];
  const p = ease(prog(f, 0, Math.max(1, dur)));
  const enter = (d: number) => ease(prog(f, d, d + 16));
  const isHi = /[\u0900-\u097F]/.test(s.big + (s.sub ?? ''));
  const font = isHi ? 'Inter,"Noto Sans Devanagari",sans-serif' : 'Inter,sans-serif';
  const wipe = (d: number) => ({
    clipPath: `inset(0 ${(1 - enter(d)) * 100}% 0 0)`,
    WebkitClipPath: `inset(0 ${(1 - enter(d)) * 100}% 0 0)`
  } as React.CSSProperties);

  const Head: React.FC<{w: number; start: number; align?: 'left' | 'center'}> = ({w, start, align = 'left'}) => (
    <div style={{fontFamily: font, fontWeight: 700, fontSize: fit(s.big, w, start * 3.2, start, 38), lineHeight: 1.0, letterSpacing: isHi ? 0 : '-0.035em', color: TXT, textAlign: align, whiteSpace: 'pre-line', textShadow: '0 12px 50px rgba(0,0,0,0.6)'}}>
      {s.big}
    </div>
  );

  const Eyebrow: React.FC = () => (s.eyebrow ? <div style={{...wipe(2), display: 'flex', alignItems: 'center', gap: 14, marginBottom: 26}}>
    <div style={{width: 34, height: 3, background: CYAN, boxShadow: `0 0 18px ${CYAN}`}} />
    <div style={{fontFamily: font, fontSize: 20, fontWeight: 700, letterSpacing: isHi ? 1 : 5, color: 'rgba(191,246,236,0.86)', textTransform: 'uppercase'}}>{s.eyebrow}</div>
  </div> : null);

  return (
    <AbsoluteFill style={{overflow: 'hidden', background: BG0, transform: `translateX(${-10 * p}px) scale(${1.02 + 0.02 * p})`, transformOrigin: '50% 50%'}}>
      <Bg f={f} p={p} />
      <StatusBar f={f} />
      {s.layout !== 'cta' && <Img src={staticFile('logo.png')} style={{position: 'absolute', top: 116, right: 46, width: 46, height: 46, borderRadius: '50%', opacity: 0.7}} />}

      {s.layout === 'hook' && (
        <div style={{position: 'absolute', left: 66, right: 66, bottom: 300}}>
          <Eyebrow />
          <div style={{...wipe(0)}}><Head w={948} start={132} /></div>
          <div style={{width: `${18 + 246 * enter(14)}px`, height: 4, background: CYAN, marginTop: 38, boxShadow: `0 0 26px ${CYAN}`}} />
        </div>
      )}

      {s.layout === 'stat' && (
        <div style={{position: 'absolute', left: 66, right: 66, top: 420}}>
          {s.stat && <div style={{...wipe(0), fontFamily: font, fontWeight: 700, fontSize: 300, lineHeight: 0.86, color: CYAN, letterSpacing: '-0.06em', textShadow: `0 0 90px rgba(95,227,208,0.45)`}}>{s.stat}</div>}
          <div style={{...wipe(6), marginTop: 12}}><Head w={948} start={104} /></div>
          {s.sub && <div style={{...wipe(14), fontFamily: font, fontSize: 33, lineHeight: 1.42, color: 'rgba(242,245,250,0.84)', marginTop: 22, maxWidth: 820}}>{s.sub}</div>}
        </div>
      )}

      {s.layout === 'quote' && (
        <div style={{position: 'absolute', left: 76, right: 76, top: 620, textAlign: 'center'}}>
          <div style={{...wipe(0), fontFamily: font, fontSize: 20, fontWeight: 700, letterSpacing: 8, color: CYAN, marginBottom: 30}}>{s.eyebrow}</div>
          <div style={{...wipe(6), fontFamily: font, fontWeight: 700, fontSize: 56, lineHeight: 1.26, letterSpacing: '-0.02em', color: TXT}}>{s.quote}</div>
          {s.src && <div style={{...wipe(12), fontFamily: font, fontSize: 21, fontWeight: 700, letterSpacing: 4, color: 'rgba(191,246,236,0.62)', marginTop: 30}}>{s.src}</div>}
        </div>
      )}

      {s.layout === 'line' && (
        <div style={{position: 'absolute', left: 66, right: 66, bottom: 320}}>
          <Eyebrow />
          <div style={{...wipe(0)}}><Head w={948} start={112} /></div>
          {s.sub && <div style={{...wipe(12), fontFamily: font, fontSize: 32, lineHeight: 1.44, color: 'rgba(242,245,250,0.8)', marginTop: 24, maxWidth: 830}}>{s.sub}</div>}
          {s.src && <div style={{...wipe(16), fontFamily: font, fontSize: 19, fontWeight: 700, letterSpacing: 4, color: 'rgba(191,246,236,0.55)', marginTop: 20}}>{s.src}</div>}
        </div>
      )}

      {s.layout === 'fact' && (
        <div style={{position: 'absolute', left: 66, right: 66, top: 1140}}>
          <Eyebrow />
          <div style={{...wipe(0)}}><Head w={948} start={104} /></div>
        </div>
      )}

      {s.layout === 'cta' && (
        <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 66px', textAlign: 'center'}}>
          <div style={{...wipe(0), fontFamily: font, fontWeight: 700, fontSize: fit(s.big, 900, 330, 108, 44), lineHeight: 1, letterSpacing: '-0.04em', color: CYAN, textShadow: '0 0 80px rgba(95,227,208,0.35)'}}>{s.big}</div>
          <div style={{...wipe(8), fontFamily: font, fontSize: 33, lineHeight: 1.45, color: 'rgba(242,245,250,0.88)', marginTop: 30, maxWidth: 800}}>{s.sub}</div>
          {s.button && <div style={{...wipe(14), marginTop: 42, padding: '22px 52px', borderRadius: 999, border: `2px solid ${CYAN}`, background: 'rgba(95,227,208,0.10)', fontFamily: font, fontWeight: 700, fontSize: 27, letterSpacing: 3, color: CYAN}}>{s.button}</div>}
          <Img src={staticFile('logo.png')} style={{position: 'absolute', bottom: 120, width: 56, height: 56, borderRadius: '50%', opacity: 0.85 * enter(20)}} />
        </div>
      )}

      {/* progress bar + skanirlar */}
      <div style={{position: 'absolute', left: 0, bottom: 0, width: `${Math.max(0.5, p * 100)}%`, height: 5, background: `linear-gradient(90deg, ${VIOLET}, ${CYAN})`, boxShadow: `0 0 22px ${CYAN}`}} />
      <div style={{position: 'absolute', inset: 0, opacity: 0.16, background: 'repeating-linear-gradient(180deg, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 1px, rgba(0,0,0,0) 2px, rgba(0,0,0,0) 4px)'}} />
      <Grain f={f} />
    </AbsoluteFill>
  );
};
