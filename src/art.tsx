import React from 'react';
import {spring, useVideoConfig} from 'remotion';
import {evolvePath} from '@remotion/paths';
import {noise2D} from '@remotion/noise';
import {P} from './theme';

// Barcha rasmlar: viewBox 760x520, yer chizig'i y=520. Qog'oz-kesma uslubi: yassi qatlamlar.
export const clamp = (x: number) => Math.min(1, Math.max(0, x));
export const prog = (f: number, a: number, b: number) => clamp((f - a) / (b - a));
export const ease = (x: number) => 1 - Math.pow(1 - clamp(x), 3);
const G = 520;

const Fig: React.FC<{x: number; s?: number; c?: string; y?: number; o?: number}> = ({x, s = 1, c = P.cream, y = G, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <path d="M-26,0 Q-26,-62 0,-72 Q26,-62 26,0 Z" fill={c} />
    <circle cx={0} cy={-98} r={18} fill={c} />
  </g>
);
const Glow: React.FC<{x: number; y: number; r: number; o?: number; c?: string}> = ({x, y, r, o = 0.5, c = P.saffron}) => (
  <circle cx={x} cy={y} r={r} fill={c} opacity={o} />
);
const Arch: React.FC<{x: number; w: number; h: number; fill: string; y?: number}> = ({x, w, h, fill, y = G}) => (
  <path d={`M${x},${y} V${y - h + w / 2} A${w / 2},${w / 2} 0 0 1 ${x + w},${y - h + w / 2} V${y} Z`} fill={fill} />
);
const Dome: React.FC<{cx: number; y: number; r: number; fill: string; k?: number}> = ({cx, y, r, fill, k = 1.05}) => (
  <path d={`M${cx - r},${y} A${r},${r * k} 0 0 1 ${cx + r},${y} Z`} fill={fill} />
);
const Moon: React.FC<{x: number; y: number; r: number; bg?: string}> = ({x, y, r}) => {
  const r2 = r * 0.85, d = r * 0.45, px = (d * d + r * r - r2 * r2) / (2 * d), py = Math.sqrt(r * r - px * px);
  return (
    <g transform={`translate(${x},${y})`}>
      <circle r={r * 1.6} fill={P.cream} opacity={0.08} />
      <path d={`M${px},${-py} A${r},${r} 0 1 0 ${px},${py} A${r2},${r2} 0 1 1 ${px},${-py} Z`} fill={P.cream} />
    </g>
  );
};
const Minaret: React.FC<{x: number; h: number; w?: number; body?: string; cap?: string}> = ({x, h, w = 34, body = P.sand, cap = P.saffron}) => (
  <g>
    <rect x={x - w / 2} y={G - h} width={w} height={h} fill={body} />
    <rect x={x - w / 2 - 6} y={G - h + 70} width={w + 12} height={10} fill={P.terra} />
    <path d={`M${x - w / 2 - 4},${G - h} L${x},${G - h - 52} L${x + w / 2 + 4},${G - h} Z`} fill={cap} />
    <rect x={x - 1.5} y={G - h - 78} width={3} height={28} fill={cap} />
  </g>
);
const Arcade: React.FC<{x0: number; n: number; gap: number; w: number; h: number; lit?: number; fill?: string; litFill?: string}> = ({x0, n, gap, w, h, lit = -1, fill = P.tealD, litFill = '#F7D58A'}) => (
  <g>{Array.from({length: n}, (_, i) => <Arch key={i} x={x0 + i * gap} w={w} h={h} fill={i === lit ? litFill : fill} />)}</g>
);

type A = {n: number};

export const Kaaba: React.FC<A> = ({n}) => (
  <g>
    <polygon points="230,250 300,224 540,224 470,250" fill="#2B313B" />
    <rect x={230} y={250} width={240} height={270} fill={P.ink} />
    <polygon points="470,250 540,224 540,494 470,520" fill="#232932" />
    <rect x={230} y={282} width={240} height={30} fill={P.saffron} />
    <polygon points="470,282 540,257 540,285 470,312" fill="#C98E27" />
    {Array.from({length: 9}, (_, i) => <rect key={i} x={244 + i * 26} y={290} width={12} height={14} rx={2} fill="#F7D58A" opacity={0.9} />)}
    <path d="M320,520 V420 A30,30 0 0 1 380,420 V520 Z" fill={P.saffron} />
    <path d="M332,520 V424 A18,18 0 0 1 368,424 V520 Z" fill="#F7D58A" opacity={0.8 + 0.2 * Math.sin(n / 12)} />
  </g>
);

export const Prophet: React.FC<A> = ({n}) => (
  <g>
    <Minaret x={130} h={340} body={P.cream} />
    <Minaret x={630} h={340} body={P.cream} />
    <rect x={150} y={400} width={460} height={120} fill={P.sand} />
    <Dome cx={380} y={400} r={108} fill={P.green} />
    <Dome cx={380} y={400} r={108} fill="#2BA58F" k={0.4} />
    <rect x={377} y={262} width={6} height={36} fill={P.saffron} />
    <circle cx={380} cy={254} r={10} fill={P.saffron} />
    <Arcade x0={176} n={6} gap={72} w={46} h={96} lit={2} fill={P.terraD} />
    <Glow x={380} y={470} r={60} o={0.18 + 0.06 * Math.sin(n / 14)} />
  </g>
);

export const Aqsa: React.FC<A> = ({n}) => (
  <g>
    <rect x={60} y={420} width={640} height={100} fill={P.cream} />
    {Array.from({length: 17}, (_, i) => <rect key={i} x={60 + i * 40} y={408} width={22} height={14} fill={P.cream} />)}
    <rect x={290} y={330} width={180} height={92} fill={P.sand} />
    <Dome cx={380} y={330} r={96} fill={P.sage} />
    <Dome cx={380} y={330} r={96} fill="#B7C6D6" k={0.38} />
    <rect x={377} y={218} width={6} height={30} fill={P.saffron} />
    <Arcade x0={86} n={9} gap={68} w={42} h={78} lit={4} fill={P.tealD} />
    <Glow x={380} y={480} r={50} o={0.15 + 0.06 * Math.sin(n / 14)} />
  </g>
);

export const Quba: React.FC<A> = ({n}) => (
  <g>
    <Minaret x={110} h={400} w={22} body={P.cream} />
    <Minaret x={190} h={360} w={22} body={P.cream} />
    <Minaret x={570} h={360} w={22} body={P.cream} />
    <Minaret x={650} h={400} w={22} body={P.cream} />
    <rect x={150} y={430} width={460} height={90} fill={P.cream} />
    <Dome cx={270} y={430} r={62} fill={P.sand} />
    <Dome cx={380} y={430} r={84} fill={P.cream} />
    <Dome cx={490} y={430} r={62} fill={P.sand} />
    <rect x={377} y={330} width={6} height={22} fill={P.saffron} />
    <Arcade x0={176} n={6} gap={72} w={42} h={70} lit={-1} fill="#F7D58A" />
    <Glow x={380} y={480} r={60} o={0.12 + 0.05 * Math.sin(n / 14)} c="#F7D58A" />
  </g>
);

export const Scales: React.FC<A> = ({n}) => {
  const tilt = -7 + 2.5 * Math.sin(n / 24) + 6 * (1 - ease(prog(n, 0, 28)));
  const rad = (tilt * Math.PI) / 180;
  const lx = 380 - 215 * Math.cos(rad), ly = 120 - 215 * Math.sin(rad);
  const rx = 380 + 215 * Math.cos(rad), ry = 120 + 215 * Math.sin(rad);
  return (
    <g>
      <polygon points="300,520 460,520 380,470" fill={P.terraD} />
      <rect x={370} y={120} width={20} height={390} fill={P.saffron} />
      <circle cx={380} cy={120} r={20} fill={P.saffron} />
      <line x1={lx} y1={ly} x2={rx} y2={ry} stroke={P.saffron} strokeWidth={12} strokeLinecap="round" />
      {/* iplar nur uchidan chiqib, pallaning chetlariga aniq ulanadi */}
      {[[lx, ly, 200], [rx, ry, 170]].map(([x, y, h]) => (
        <g key={x}>
          <line x1={x} y1={y} x2={x - 66} y2={y + h} stroke={P.cream} strokeWidth={3} />
          <line x1={x} y1={y} x2={x + 66} y2={y + h} stroke={P.cream} strokeWidth={3} />
        </g>
      ))}
      <g transform={`translate(${lx},${ly + 90})`}>
        <circle cy={58} r={52} fill="#1E7A9C" />
        <path d="M-30,38 q14,-22 36,-8 q6,18 -8,26 q-20,8 -28,-18 Z M12,66 q24,-4 26,16 q-12,14 -26,-2 Z" fill="#6FBF73" />
        <path d="M-70,110 A70,34 0 0 0 70,110 Z" fill={P.saffron} />
      </g>
      <g transform={`translate(${rx},${ry + 60})`}>
        <path d="M-70,110 A70,34 0 0 0 70,110 Z" fill={P.saffron} />
        {[-24, 0, 24].map((dx, i) => <circle key={i} cx={dx} cy={101} r={8} fill="#F7D58A" opacity={0.7 + 0.3 * Math.sin(n / 8 + i)} />)}
      </g>
    </g>
  );
};

export const SunArc: React.FC<A> = ({n}) => {
  const p = ease(prog(n, 6, 90)) * 0.94;
  const th = Math.PI * p;
  const x = 380 - 310 * Math.cos(th), y = 520 - 430 * Math.sin(th);
  return (
    <g>
      <path d="M70,520 A310,430 0 0 1 690,520" fill="none" stroke={P.cream} strokeWidth={4} opacity={0.25} strokeDasharray="2 12" strokeLinecap="round" />
      <path d="M70,520 A310,430 0 0 1 690,520" fill="none" stroke={P.saffron} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
      <g transform={`translate(${x},${y}) rotate(${n * 1.2})`}>
        {Array.from({length: 12}, (_, i) => <rect key={i} x={-3} y={-58} width={6} height={20} rx={3} fill={P.saffron} transform={`rotate(${i * 30})`} />)}
        <circle r={36} fill={P.saffron} />
        <circle r={22} fill="#F7D58A" />
      </g>
      {[200, 300, 460, 560].map((sx, i) => <g key={i} transform={`translate(${sx},500) rotate(${n * 0.8 + i * 20})`} opacity={0.5 + 0.5 * Math.sin(n / 10 + i)}><rect x={-3} y={-14} width={6} height={28} fill={P.cream} /><rect x={-14} y={-3} width={28} height={6} fill={P.cream} /></g>)}
    </g>
  );
};

export const Stairs: React.FC<A> = ({n}) => (
  <g>
    {Array.from({length: 7}, (_, i) => {
      const a = ease(prog(n, 4 + i * 4, 18 + i * 4));
      return <g key={i} opacity={a} transform={`translate(0,${(1 - a) * 30})`}><rect x={90 + i * 66} y={G - (i + 1) * 46} width={560 - i * 66} height={(i + 1) * 46} fill={i % 2 ? P.sand : P.cream} /><rect x={90 + i * 66} y={G - (i + 1) * 46} width={560 - i * 66} height={8} fill={P.saffron} /></g>;
    })}
    <rect x={540} y={60} width={150} height={142} fill={P.terra} />
    <path d="M565,200 V120 A50,50 0 0 1 665,120 V200 Z" fill={P.saffron} />
    <path d="M580,200 V124 A35,35 0 0 1 650,124 V200 Z" fill="#F7D58A" opacity={0.85 + 0.15 * Math.sin(n / 10)} />
    <Glow x={615} y={150} r={120} o={0.14} />
  </g>
);

export const Mihrab: React.FC<A> = ({n}) => (
  <g>
    <path d="M150,520 V250 Q150,60 380,10 Q610,60 610,250 V520 Z" fill={P.terraD} />
    <path d="M190,520 V260 Q190,100 380,56 Q570,100 570,260 V520 Z" fill={P.tealD} />
    <path d="M228,520 V268 Q228,140 380,100 Q532,140 532,268 V520 Z" fill={P.teal} />
    <line x1={380} y1={60} x2={380} y2={150 + 6 * Math.sin(n / 18)} stroke={P.saffron} strokeWidth={3} />
    <polygon points={`380,${150 + 6 * Math.sin(n / 18)} 366,${176 + 6 * Math.sin(n / 18)} 380,${202 + 6 * Math.sin(n / 18)} 394,${176 + 6 * Math.sin(n / 18)}`} fill={P.saffron} />
    <Glow x={380} y={420} r={120} o={0.2 + 0.05 * Math.sin(n / 14)} />
    <path d="M250,520 L270,492 H490 L510,520 Z" fill={P.terra} />
    <path d="M320,492 V458 Q320,396 380,384 Q440,396 440,458 V492 Z" fill={P.cream} />
    <circle cx={380} cy={352} r={24} fill={P.cream} />
  </g>
);

export const Rows: React.FC<A> = ({n}) => (
  <g>
    {[0, 1, 2].map((r) => (
      <g key={r}>
        {Array.from({length: 8 - r * 0}, (_, i) => <Fig key={i} x={80 + i * 85 + (r % 2) * 40} y={G - (2 - r) * 0 - r * 46} s={1 - r * 0.15} c={r === 0 ? P.cream : P.sand} o={r === 0 ? 1 : 0.55 - r * 0.15} />).reverse()}
      </g>
    )).reverse()}
    {Array.from({length: 8}, (_, i) => <Glow key={i} x={80 + i * 85} y={G - 40} r={46} o={0.12 + 0.06 * Math.sin(n / 10 + i)} />)}
  </g>
);

export const Jamaat: React.FC<A> = ({n}) => (
  <g>
    <polygon points="250,0 510,0 700,520 60,520" fill={P.cream} opacity={0.09 + 0.03 * Math.sin(n / 12)} />
    {Array.from({length: 7}, (_, i) => {
      const a = ease(prog(n, 4 + i * 3, 20 + i * 3));
      return <g key={i}><Glow x={110 + i * 90} y={G - 50} r={54} o={0.2 * a} /><Fig x={110 + i * 90} y={G + (1 - a) * 40} o={a} c={i === 3 ? '#F7D58A' : P.cream} /></g>;
    })}
  </g>
);

const Orb: React.FC<{p: number; sun?: boolean}> = ({p, sun}) => {
  const t = p, x = (1 - t) * (1 - t) * 70 + 2 * (1 - t) * t * 600 + t * t * 690, y = (1 - t) * (1 - t) * 40 + 2 * (1 - t) * t * 20 + t * t * 400;
  return <g><circle cx={x} cy={y} r={44} fill={P.cream} opacity={0.18} /><circle cx={x} cy={y} r={26} fill={sun ? P.saffron : P.cream} /></g>;
};
const Trail: React.FC<{p: number}> = ({p}) => <path d="M70,40 Q600,20 690,400" fill="none" stroke={P.cream} strokeWidth={4} opacity={0.5} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} strokeLinecap="round" />;
export const Fajr: React.FC<A> = ({n}) => {
  const p = ease(prog(n, 6, 80)) * 1;
  return <g><Trail p={p} /><Orb p={p} />{Array.from({length: 5}, (_, i) => <g key={i}><Glow x={150 + i * 85} y={G - 45} r={44} o={0.16} /><Fig x={150 + i * 85} c={i % 2 ? P.sand : P.cream} /></g>)}</g>;
};
export const Isha: React.FC<A> = ({n}) => {
  const p = ease(prog(n, 6, 80)) * 0.5;
  return <g><Trail p={p} /><Orb p={p} />{Array.from({length: 5}, (_, i) => <g key={i}><Glow x={150 + i * 85} y={G - 45} r={44} o={0.16} /><Fig x={150 + i * 85} c={i % 2 ? P.sand : P.cream} /></g>)}</g>;
};

export const Night: React.FC<A> = ({n}) => (
  <g>
    <Moon x={560} y={110} r={50} bg={P.skyBot} />
    <path d="M150,520 L190,486 H570 L610,520 Z" fill={P.terra} />
    <path d="M150,520 L190,486 H570 L610,520 Z" fill="none" stroke={P.saffron} strokeWidth={3} />
    <Glow x={300} y={380} r={190} o={0.16 + 0.05 * Math.sin(n / 14)} />
    <g transform={`translate(300,486) scale(2.5)`}>
      <path d="M-34,0 Q-40,-50 -6,-64 Q20,-60 34,-26 L40,0 Z" fill="#F7D58A" />
      <circle cx={-2} cy={-84} r={19} fill="#F7D58A" />
      <path d="M-4,-52 q24,-14 34,-34 l8,6 q-8,34 -34,48 Z" fill={P.cream} />
    </g>
  </g>
);

export const Janaza: React.FC<A> = ({n}) => {
  const a = ease(prog(n, 4, 26));
  return (
    <g>
      <polygon points="60,520 240,170 420,520" fill={P.terra} opacity={a} />
      <polygon points="240,170 290,262 240,248 206,284" fill={P.cream} opacity={a} />
      <polygon points="260,520 470,100 680,520" fill={P.saffron} opacity={a} />
      <polygon points="470,100 530,208 470,196 428,244" fill={P.cream} opacity={a} />
      <polygon points="470,100 680,520 470,520" fill="#C98E27" opacity={0.55 * a} />
      {Array.from({length: 7}, (_, i) => <Fig key={i} x={190 + i * 63} s={0.62} c={P.cream} y={G - 4} o={a} />)}
      <rect x={160} y={494} width={440} height={22} rx={8} fill="#FFFFFF" opacity={a} />
      <rect x={160} y={494} width={440} height={6} rx={3} fill={P.sand} opacity={a} />
    </g>
  );
};

export const Qadr: React.FC<A> = ({n}) => (
  <g>
    {[80, 190, 300, 460, 570, 650].map((x, i) => (
      <polygon key={i} points={`${x - 12},0 ${x + 12},0 ${x + 46 + (i % 2) * 14},520 ${x - 46 - (i % 2) * 14},520`} fill={P.saffron} opacity={0.10 + 0.05 * Math.sin(n / 16 + i)} />
    ))}
    <Moon x={540} y={110} r={44} bg={P.skyBot} />
    {Array.from({length: 7}, (_, i) => {
      const y = ((n * 3 + i * 90) % 520);
      return <rect key={i} x={90 + i * 95} y={y} width={3} height={26} fill={P.cream} opacity={0.5} />;
    })}
    <path d="M250,520 L270,500 H490 L510,520 Z" fill={P.terra} />
    <Glow x={380} y={420} r={90} o={0.2} />
    <Fig x={380} y={G - 18} s={1.15} c="#F7D58A" />
  </g>
);

export const Rug: React.FC<A> = ({n}) => (
  <g>
    <polygon points="140,0 620,0 700,520 60,520" fill={P.cream} opacity={0.12 + 0.03 * Math.sin(n / 10)} />
    <polygon points="110,520 650,520 590,380 170,380" fill={P.terra} />
    <polygon points="130,508 630,508 580,392 180,392" fill="none" stroke={P.saffron} strokeWidth={3} />
    <path d="M300,508 V450 Q300,410 380,396 Q460,410 460,450 V508 Z" fill={P.terraD} />
    <path d="M326,508 V454 Q326,424 380,414 Q434,424 434,454 V508 Z" fill="#F7D58A" opacity={0.85} />
    {[160, 220, 540, 600].map((x, i) => <circle key={i} cx={x} cy={450} r={7} fill={P.saffron} />)}
  </g>
);

// ——— "Yuk" hikoyasi: zinadan chiqayotgan odam, xalta va ulkan soya ———
type ClimberMode = 'shadow' | 'glow' | 'book' | 'rain' | 'flowers';

const ClimberFigure: React.FC<{n: number; shadow?: boolean; glow?: boolean}> = ({n, shadow, glow}) => {
  const p = n / 7;
  const bob = -Math.abs(Math.sin(p)) * 6 + Math.sin(p * 2) * 1.5;
  const lean = Math.sin(p * 0.5) * 1.6;
  const sackLag = Math.sin(p - 0.8);
  const foot = (bx: number, by: number, ph: number) => {
    const s = Math.sin(ph);
    return {x: bx + s * 24, y: by - Math.max(0, s) * 27, s};
  };
  const f1 = foot(528, 374, p);
  const f2 = foot(368, 406, p + Math.PI);
  const hipF = {x: 432, y: 340 + bob * 0.6};
  const hipB = {x: 400, y: 342 + bob * 0.6};
  const knee = (h: {x: number; y: number}, f: {x: number; y: number}, bend: number) => ({
    x: (h.x + f.x) / 2 + bend,
    y: (h.y + f.y) / 2 - 14,
  });
  const k1 = knee(hipF, f1, 20);
  const k2 = knee(hipB, f2, 8);
  const leg1 = `M${hipF.x},${hipF.y.toFixed(1)} Q${k1.x.toFixed(1)},${k1.y.toFixed(1)} ${f1.x.toFixed(1)},${f1.y.toFixed(1)}`;
  const leg2 = `M${hipB.x},${hipB.y.toFixed(1)} Q${k2.x.toFixed(1)},${k2.y.toFixed(1)} ${f2.x.toFixed(1)},${f2.y.toFixed(1)}`;
  const puff = (ph: number) => Math.max(0, Math.sin(ph + 2.3));
  const torsoD = 'M388,348 L468,238 L502,258 L460,355 L412,370 Z';
  if (glow) {
    return (
      <g fill="#FFD98A" opacity={0.42 + 0.08 * Math.sin(n / 18)} stroke="#FFE9B0" strokeWidth={4}>
        <g transform={`translate(0 ${bob * 0.7})`}>
          <ellipse cx={335} cy={245} rx={86} ry={104} transform={`rotate(${-14 + sackLag * 2} 335 245)`} />
          <path d={torsoD} transform={`rotate(${lean} 420 345)`} />
          <circle cx={515} cy={205} r={35} />
        </g>
        <path d={leg1} fill="none" strokeWidth={27} strokeLinecap="round" />
        <path d={leg2} fill="none" strokeWidth={25} strokeLinecap="round" />
      </g>
    );
  }
  if (shadow) {
    return (
      <g fill="#17102B" opacity={0.94}>
        <g transform={`translate(0 ${bob * 0.7})`}>
          <ellipse cx={335} cy={245} rx={86} ry={104} transform={`rotate(${-14 + sackLag * 1.5} 335 245)`} />
          <path d={torsoD} transform={`rotate(${lean} 420 345)`} />
          <circle cx={515} cy={205} r={35} />
        </g>
        <path d={leg1} fill="none" stroke="#17102B" strokeWidth={27} strokeLinecap="round" />
        <path d={leg2} fill="none" stroke="#17102B" strokeWidth={25} strokeLinecap="round" />
      </g>
    );
  }
  return (
    <g>
      {/* xalta — yelkada, gavda orqasida */}
      <g transform={`translate(0 ${bob * 0.85 + sackLag * 3}) rotate(${sackLag * 2.5} 335 245)`}>
        <g transform="rotate(-14 335 245)">
          <ellipse cx={335} cy={245} rx={78} ry={96} fill="#EBD9A8" stroke="#C7A96F" strokeWidth={3} />
          <path d="M268,205 Q335,228 402,205 M262,258 Q335,284 408,258 M335,158 Q325,245 335,332" fill="none" stroke="#C7A96F" strokeWidth={3} opacity={0.85} />
          <polygon points="322,154 348,154 339,132" fill="#C7A96F" />
        </g>
      </g>
      <path d={leg2} fill="none" stroke="#262A47" strokeWidth={25} strokeLinecap="round" />
      <path d={leg1} fill="none" stroke="#1D2038" strokeWidth={27} strokeLinecap="round" />
      <circle cx={f2.x + 4} cy={f2.y + 10} r={5 + puff(p + Math.PI) * 9} fill="#F3E9D2" opacity={puff(p + Math.PI) * 0.45} />
      <circle cx={f1.x + 4} cy={f1.y + 10} r={5 + puff(p) * 9} fill="#F3E9D2" opacity={puff(p) * 0.45} />
      <g transform={`translate(0 ${bob}) rotate(${lean} 420 345)`}>
        <circle cx={462} cy={250} r={24} fill="#3E6EA8" />
        <path d={torsoD} fill="#4C83C3" />
        <path d="M340,154 Q438,202 500,336" fill="none" stroke="#C7A96F" strokeWidth={5} opacity={0.9} />
        <path d="M478,272 Q508,302 500,336" fill="none" stroke="#4C83C3" strokeWidth={23} strokeLinecap="round" />
        <circle cx={500} cy={340} r={11} fill="#EDBE96" />
      </g>
      <g transform={`translate(2 ${bob * 0.9 + Math.sin(p - 0.4) * 2}) rotate(${Math.sin(p - 0.4) * 2.5} 515 205)`}>
        <circle cx={515} cy={205} r={31} fill="#EDBE96" />
        <polygon points="540,198 556,211 541,219" fill="#EDBE96" />
        <path d="M484,193 A31,31 0 0 1 542,190 L540,202 Q514,180 486,206 Z" fill="#2B2118" />
        <path d="M530,220 Q522,240 500,240 Q488,234 490,218 Q508,230 530,220 Z" fill="#2B2118" />
        <path d="M502,199 L518,199" stroke="#2B2118" strokeWidth={4} strokeLinecap="round" />
      </g>
      <ellipse cx={f2.x + 10} cy={f2.y + 5} rx={28} ry={10} fill="#FFFFFF" />
      <ellipse cx={f1.x + 10} cy={f1.y + 5} rx={29} ry={10} transform={`rotate(-6 ${f1.x + 10} ${f1.y + 5})`} fill="#FFFFFF" />
    </g>
  );
};

const ClimberBase: React.FC<{n: number; mode: ClimberMode}> = ({n, mode}) => {
  const glow = mode === 'glow' || mode === 'flowers';
  const camP = ease(prog(n, 0, 240));
  const camX = camP * 140;
  const camY = camP * 52;
  const stairPath = 'M-80,580 L-80,470 L110,470 L110,438 L300,438 L300,406 L490,406 L490,374 L680,374 L680,342 L900,342 L900,580 Z';
  return (
    <g>
      <g transform={`translate(${-camX.toFixed(1)} ${-camY.toFixed(1)})`}>
      <g transform={glow ? 'translate(420,300) scale(1.4) translate(-420,-300)' : 'translate(420,300) scale(1.28) translate(-420,-300)'}>
        {glow ? <ClimberFigure n={n} glow /> : <ClimberFigure n={n} shadow />}
      </g>
      <path d={stairPath} fill="#332A5E" />
      <path d={stairPath} fill="none" stroke={P.saffron} strokeWidth={3} opacity={0.55} />
      {mode === 'book' && (
        <g transform="translate(0,-42)">
          <circle cx={380} cy={104} r={104} fill={P.saffron} opacity={0.2 + 0.05 * Math.sin(n / 12)} />
          {Array.from({length: 7}, (_, i) => <line key={i} x1={380} y1={118} x2={150 + i * 76} y2={250 + (i % 3) * 26} stroke={P.saffron} strokeWidth={3} opacity={0.35 + 0.2 * Math.sin(n / 9 + i)} />)}
          <path d="M380,132 C330,96 258,92 206,116 L206,188 C258,164 330,168 380,204 Z" fill="#FFF6D8" stroke={P.saffron} strokeWidth={3} transform={`rotate(${Math.sin(n / 13) * 2.4} 380 160)`} />
          <path d="M380,132 C430,96 502,92 554,116 L554,188 C502,164 430,168 380,204 Z" fill="#FFF1C4" stroke={P.saffron} strokeWidth={3} transform={`rotate(${Math.sin(n / 13 + 0.5) * -2.4} 380 160)`} />
          {Array.from({length: 10}, (_, i) => {
            const yy = 190 - ((n * 1.8 + i * 43) % 130);
            return <circle key={i} cx={280 + ((i * 97) % 200)} cy={yy} r={3 + (i % 3)} fill="#FFE9B0" opacity={0.25 + 0.45 * (1 - (190 - yy) / 130)} />;
          })}
          <path d="M232,132 C280,118 326,120 356,136 M232,154 C280,140 326,142 356,158 M404,136 C434,120 480,118 528,132 M404,158 C434,142 480,140 528,154" fill="none" stroke="#C98E27" strokeWidth={3} opacity={0.8} />
          <line x1={380} y1={132} x2={380} y2={204} stroke="#C98E27" strokeWidth={3} />
        </g>
      )}
      {mode === 'rain' && (
        <g stroke="#BFE8FF" strokeWidth={3} strokeLinecap="round" opacity={0.8}>
          {Array.from({length: 30}, (_, i) => {
            const x = 24 + ((i * 173) % 720);
            const y = ((i * 91 + n * 17) % 540) - 20;
            const gy = 486 - (x / 760) * 150;
            const rr = ((n * 1.4 + i * 9) % 18) + 4;
            return (
              <g key={i}>
                <line x1={x} y1={y} x2={x - 10} y2={y + 34} />
                <ellipse cx={x - 14} cy={gy} rx={rr} ry={rr * 0.32} fill="none" strokeWidth={2} opacity={0.55 * (1 - rr / 24)} />
              </g>
            );
          })}
        </g>
      )}
      {mode === 'flowers' && (
        <g>
          {[{x: 150, y: 440}, {x: 255, y: 408}, {x: 320, y: 376}, {x: 610, y: 344}, {x: 720, y: 312}].map((f, i) => {
            const bloom = ease(prog(n, 2 + i * 5, 18 + i * 5)) * (1 + 0.06 * Math.sin(n / 10 + i));
            return (
              <g key={i} transform={`translate(${f.x},${f.y}) rotate(${Math.sin(n / 9 + i) * 5}) scale(${bloom.toFixed(3)})`}>
                <line x1={0} y1={10} x2={0} y2={32} stroke="#57B06B" strokeWidth={4} />
                {[-12, 0, 12].map((dx, j) => <circle key={j} cx={dx} cy={j % 2 ? -8 : 2} r={8} fill={j === 1 ? P.saffron : '#F2A7BB'} />)}
                <circle r={6} fill="#FFF3C4" />
              </g>
            );
          })}
        </g>
      )}
      <ClimberFigure n={n} />
      </g>
      {mode === 'glow' && (
        <g>
          <line x1={64} y1={86} x2={64} y2={474} stroke={P.saffron} strokeWidth={4} />
          {[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={64} y1={96 + i * 72} x2={i % 2 ? 92 : 108} y2={96 + i * 72} stroke={P.saffron} strokeWidth={4} />)}
          {[96, 240, 384].map((y, i) => <circle key={i} cx={64} cy={y} r={8} fill={P.saffron} opacity={0.95 - i * 0.22} />)}
        </g>
      )}
    </g>
  );
};

export const Climber: React.FC<A> = ({n}) => <ClimberBase n={n} mode="shadow" />;
export const ClimberGlow: React.FC<A> = ({n}) => <ClimberBase n={n} mode="glow" />;
export const ClimberBook: React.FC<A> = ({n}) => <ClimberBase n={n} mode="book" />;
export const ClimberRain: React.FC<A> = ({n}) => <ClimberBase n={n} mode="rain" />;
export const ClimberFlowers: React.FC<A> = ({n}) => <ClimberBase n={n} mode="flowers" />;

// ——— "Ona" hikoyasi: kuchli animatsiya (spring, evolvePath, noise) ———
const HEART = 'M0,34 C-46,-2 -30,-52 0,-30 C30,-52 46,-2 0,34 Z';
const HEART_PATH = 'M425,321 C388,288 402,242 425,262 C448,242 462,288 425,321 Z';

const HeartsField: React.FC<{n: number; count?: number; color?: string}> = ({n, count = 9, color = P.saffron}) => (
  <g>
    {Array.from({length: count}, (_, i) => {
      const speed = 1.1 + (i % 3) * 0.45;
      const yy = 520 - ((n * speed + i * 97) % 500);
      const xx = 70 + ((i * 197) % 620) + noise2D(i * 7.3, n / 55, i) * 22;
      const sc = 0.35 + ((i * 37) % 10) / 14;
      const op = Math.min(0.85, Math.max(0, (520 - yy) / 90)) * Math.min(1, Math.max(0, (yy - 30) / 90));
      return (
        <g key={i} transform={`translate(${xx} ${yy}) scale(${sc}) rotate(${noise2D(i * 3.1 + 40, n / 70, i) * 18} 0 0)`} opacity={op * 0.8}>
          <path d={HEART} fill={color} />
        </g>
      );
    })}
  </g>
);

const useSpringIn = () => {
  const {fps} = useVideoConfig();
  return (n: number, delay = 0) => spring({frame: Math.max(0, n - delay), fps, config: {damping: 13, stiffness: 95, mass: 0.9}});
};

export const MotherHeart: React.FC<A> = ({n}) => {
  const springIn = useSpringIn();
  const s = springIn(n, 4);
  const pulse = 1 + 0.07 * Math.pow(Math.max(0, Math.sin(n / 8)), 3) + 0.03 * Math.pow(Math.max(0, Math.sin(n / 8 + 1.2)), 3);
  const evolved = evolvePath(prog(n, 12, 75), HEART_PATH);
  return (
    <g>
      <circle cx={380} cy={260} r={185} fill={P.saffron} opacity={0.13 + 0.04 * Math.sin(n / 16)} />
      {Array.from({length: 12}, (_, i) => {
        const a = (i * 30 * Math.PI) / 180 + n * 0.0022;
        return <line key={i} x1={425 + Math.cos(a) * 70} y1={285 + Math.sin(a) * 70} x2={425 + Math.cos(a) * 105} y2={285 + Math.sin(a) * 105} stroke={P.saffron} strokeWidth={3} opacity={0.35 + 0.2 * Math.sin(n / 9 + i)} strokeLinecap="round" />;
      })}
      {Array.from({length: 3}, (_, i) => {
        const rr = ((n * 1.8 + i * 30) % 90) + 24;
        return <circle key={i} cx={425} cy={285} r={rr} fill="none" stroke={P.saffron} strokeWidth={3} opacity={(1 - (rr - 24) / 90) * 0.45} />;
      })}
      <defs>
        <linearGradient id="mhDress" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1B6B7A" />
          <stop offset="55%" stopColor={P.teal} />
          <stop offset="100%" stopColor={P.tealD} />
        </linearGradient>
        <linearGradient id="mhHeart" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF2C9" />
          <stop offset="45%" stopColor={P.saffron} />
          <stop offset="100%" stopColor="#B8741E" />
        </linearGradient>
      </defs>
      <g transform={`translate(380 520) scale(${s}) translate(-380 -520)`}>
        <ellipse cx={380} cy={512} rx={150} ry={14} fill="#000" opacity={0.25} />
        <path d="M298,520 L328,302 Q334,248 380,238 Q426,248 432,302 L462,520 Z" fill="url(#mhDress)" />
        <path d="M380,238 L380,520" stroke={P.tealD} strokeWidth={4} opacity={0.5} />
        <path d="M340,340 Q336,420 330,500 M420,340 Q424,420 430,500 M356,300 Q352,380 348,470" fill="none" stroke={P.tealD} strokeWidth={3} opacity={0.45} />
        <path d="M312,470 Q380,492 448,470 L462,520 L298,520 Z" fill={P.saffron} opacity={0.85} />
        <circle cx={352} cy={166} r={17} fill="#2B2118" />
        <circle cx={380} cy={196} r={34} fill="#EDBE96" />
        <path d="M346,190 A34,34 0 0 1 414,190 L412,204 Q380,182 348,204 Z" fill="#2B2118" />
        <path d="M350,196 Q348,220 354,238 M362,202 L378,202" stroke="#2B2118" strokeWidth={4} strokeLinecap="round" fill="none" />
        <circle cx={362} cy={216} r={7} fill="#E8917B" opacity={0.55} />
        <path d="M386,214 Q398,220 388,228" fill="none" stroke="#C97B5A" strokeWidth={3} strokeLinecap="round" />
        <path d="M356,292 Q398,326 446,308" fill="none" stroke="#EDBE96" strokeWidth={20} strokeLinecap="round" />
      </g>
      <g transform={`translate(425 285) scale(${pulse * Math.min(1, s + 0.2)})`}>
        <path d={HEART} fill="url(#mhHeart)" stroke="#FFF2C9" strokeWidth={3} />
        <path d="M-22,-18 Q-10,-30 2,-22" fill="none" stroke="#FFF8E6" strokeWidth={5} strokeLinecap="round" opacity={0.8} />
      </g>
      <path d={HEART_PATH} fill="none" stroke="#FFF2C9" strokeWidth={4} strokeLinecap="round" strokeDasharray={evolved.strokeDasharray} strokeDashoffset={evolved.strokeDashoffset} opacity={0.9} />
      <HeartsField n={n} count={8} />
    </g>
  );
};

export const FirstSteps: React.FC<A> = ({n}) => {
  const springIn = useSpringIn();
  const s = springIn(n, 6);
  const p = n / 6;
  const tx = 190 + ease(prog(n, 12, 150)) * 175;
  const bob = -Math.abs(Math.sin(p)) * 9;
  const evolved = evolvePath(prog(n, 16, 95), 'M215,472 Q360,432 498,418');
  return (
    <g>
      <ellipse cx={380} cy={508} rx={280} ry={16} fill="#000" opacity={0.18} />
      <path d="M215,472 Q360,432 498,418" fill="none" stroke={P.saffron} strokeWidth={5} strokeDasharray={evolved.strokeDasharray} strokeDashoffset={evolved.strokeDashoffset} strokeLinecap="round" opacity={0.95} />
      {Array.from({length: 6}, (_, i) => {
        const fx = 175 + i * 52;
        const fy = i % 2 ? 486 : 500;
        const a = ease(prog(n, 12 + i * 11, 24 + i * 11));
        return <ellipse key={i} cx={fx} cy={fy} rx={17} ry={8} fill={P.saffron} opacity={0.25 + 0.75 * a} transform={`rotate(-14 ${fx} ${fy})`} />;
      })}
      <g transform={`translate(575 500) scale(${s * 1.55}) translate(-575 -500)`}>
        <path d="M498,500 L528,362 Q556,328 592,362 L642,500 Z" fill={P.teal} />
        <path d="M545,390 Q540,440 536,492 M600,390 Q605,440 610,492" fill="none" stroke={P.tealD} strokeWidth={3} opacity={0.45} />
        <ellipse cx={570} cy={434} rx={26} ry={10} fill={P.saffron} opacity={0.5} />
        <circle cx={603} cy={322} r={15} fill="#2B2118" />
        <circle cx={575} cy={348} r={30} fill="#EDBE96" />
        <path d="M545,342 A30,30 0 0 1 605,342 L603,354 Q575,334 547,354 Z" fill="#2B2118" />
        <path d="M548,388 Q505,408 472,422" fill="none" stroke="#EDBE96" strokeWidth={17} strokeLinecap="round" />
        <path d="M552,404 Q515,430 488,438" fill="none" stroke="#E8B48C" strokeWidth={15} strokeLinecap="round" />
      </g>
      <g transform={`translate(${tx} 500) scale(1.5) translate(${-tx} ${-500 + bob})`}>
        <path d={`M-6,448 Q-16,472 ${-14 + Math.sin(p) * 16},486`} fill="none" stroke="#262A47" strokeWidth={15} strokeLinecap="round" />
        <path d={`M10,448 Q26,466 ${24 + Math.sin(p + Math.PI) * 16},484`} fill="none" stroke="#1D2038" strokeWidth={15} strokeLinecap="round" />
        <path d="M-22,448 L-16,392 Q0,380 18,392 L24,448 Z" fill="#8FA3B8" />
        <rect x={-2} y={416} width={16} height={14} rx={3} fill="#6E87A3" />
        <path d="M12,362 Q20,350 26,360" fill="none" stroke="#2B2118" strokeWidth={4} strokeLinecap="round" />
        <path d="M14,402 Q40,392 48,410" fill="none" stroke="#EDBE96" strokeWidth={12} strokeLinecap="round" />
        <circle cx={2} cy={362} r={24} fill="#EDBE96" />
        <path d="M-20,352 A24,24 0 0 1 24,352 L23,360 Q2,346 -19,360 Z" fill="#2B2118" />
        <ellipse cx={-6} cy={490} rx={16} ry={7} fill="#FFF" />
        <ellipse cx={34} cy={488} rx={16} ry={7} fill="#FFF" />
      </g>
      <HeartsField n={n} count={5} />
    </g>
  );
};

export const Growing: React.FC<A> = ({n}) => {
  const springIn = useSpringIn();
  const s = springIn(n, 4);
  const grow = ease(prog(n, 16, 145));
  const childScale = 0.52 + 0.52 * grow;
  const markerY = 357 - grow * 135;
  return (
    <g>
      <line x1={560} y1={120} x2={560} y2={500} stroke={P.saffron} strokeWidth={4} />
      {Array.from({length: 7}, (_, i) => <line key={i} x1={560} y1={140 + i * 58} x2={i % 2 ? 588 : 604} y2={140 + i * 58} stroke={P.saffron} strokeWidth={4} />)}
      <circle cx={560} cy={markerY} r={12} fill={P.saffron} stroke="#FFF2C9" strokeWidth={4} />
      {Array.from({length: 14}, (_, i) => {
        const lx = 40 + ((i * 173) % 560);
        const ly = ((n * (1.6 + (i % 3) * 0.5) + i * 67) % 540) - 10;
        return <ellipse key={i} cx={lx + noise2D(i * 5.7 + 90, n / 46, i) * 20} cy={ly} rx={10} ry={6} fill="#57B06B" opacity={0.75} transform={`rotate(${n * (1 + (i % 3))} ${lx} ${ly})`} />;
      })}
      <g transform={`translate(238 500) rotate(${grow * 6} 238 500) scale(${s * 1.35},${s * 1.35 * (1 - grow * 0.05)}) translate(-238 -500)`}>
        <path d="M186,500 L206,330 Q214,282 252,274 Q290,282 298,330 L318,500 Z" fill={P.teal} />
        <path d="M252,274 L252,500" stroke={P.tealD} strokeWidth={3} opacity={0.5} />
        <path d="M224,350 Q252,362 280,350 M220,410 Q252,422 284,410" fill="none" stroke={P.tealD} strokeWidth={3} opacity={0.4} />
        <circle cx={258} cy={236} r={15} fill="#CFC8BC" />
        <circle cx={252} cy={262} r={31} fill="#EDBE96" />
        <path d="M221,256 A31,31 0 0 1 283,256 L281,268 Q252,248 223,268 Z" fill="#CFC8BC" />
        <path d="M278,330 Q318,360 340,398" fill="none" stroke="#EDBE96" strokeWidth={17} strokeLinecap="round" />
        <ellipse cx={222} cy={504} rx={24} ry={8} fill="#FFF" />
        <ellipse cx={292} cy={504} rx={24} ry={8} fill="#FFF" />
      </g>
      <g transform={`translate(468 500) scale(${childScale * s * 1.3}) translate(-468 -500)`}>
        <path d="M438,500 L452,392 Q458,360 482,354 Q506,360 512,392 L526,500 Z" fill="#8FA3B8" />
        <path d="M452,402 Q482,412 512,402 M448,432 Q482,442 516,432" fill="none" stroke="#5F7896" strokeWidth={4} opacity={0.7} />
        <circle cx={482} cy={318} r={29} fill="#EDBE96" />
        <path d="M453,310 A29,29 0 0 1 511,310 L509,320 Q482,300 455,320 Z" fill="#2B2118" />
        <path d="M458,386 Q424,398 402,420" fill="none" stroke="#EDBE96" strokeWidth={15} strokeLinecap="round" />
        <ellipse cx={458} cy={504} rx={22} ry={8} fill="#FFF" />
        <ellipse cx={512} cy={504} rx={22} ry={8} fill="#FFF" />
      </g>
    </g>
  );
};

export const CarryMother: React.FC<A> = ({n}) => {
  const springIn = useSpringIn();
  const s = springIn(n, 4);
  const p = n / 7;
  const bob = -Math.abs(Math.sin(p)) * 6;
  const foot = (bx: number, by: number, ph: number) => {
    const sn = Math.sin(ph);
    return {x: bx + sn * 24, y: by - Math.max(0, sn) * 26};
  };
  const f1 = foot(528, 374, p);
  const f2 = foot(368, 406, p + Math.PI);
  const leg1 = `M432,340 Q${(432 + f1.x) / 2 + 20},${(340 + f1.y) / 2 - 14} ${f1.x},${f1.y}`;
  const leg2 = `M400,342 Q${(400 + f2.x) / 2 + 8},${(342 + f2.y) / 2 - 14} ${f2.x},${f2.y}`;
  const camX = ease(prog(n, 0, 240)) * 130;
  const camY = ease(prog(n, 0, 240)) * 48;
  const dang = Math.sin(p + 1) * 14;
  return (
    <g>
      <g transform={`translate(${-camX} ${-camY}) translate(440 470) scale(1.22) translate(-440 -470)`}>
        {Array.from({length: 9}, (_, r) => Array.from({length: 11}, (_, c) => (
          <rect key={`${r}-${c}`} x={-30 + c * 76 + (r % 2) * 38} y={24 + r * 36} width={68} height={28} rx={6} fill="none" stroke="#F3E9D2" strokeOpacity={r % 2 ? 0.05 : 0.03} strokeWidth={2} />
        )))}
        <path d="M-80,580 L-80,470 L110,470 L110,438 L300,438 L300,406 L490,406 L490,374 L680,374 L680,342 L900,342 L900,580 Z" fill="#332A5E" />
        <path d="M-80,470 L110,470 L110,438 L300,438 L300,406 L490,406 L490,374 L680,374 L680,342 L900,342" fill="none" stroke={P.saffron} strokeWidth={3} opacity={0.55} />
        {[{x: 150, y: 440}, {x: 255, y: 408}, {x: 610, y: 344}, {x: 720, y: 312}].map((f, i) => {
          const bloom = springIn(n, 12 + i * 10);
          return (
            <g key={i} transform={`translate(${f.x} ${f.y}) rotate(${Math.sin(n / 9 + i) * 5}) scale(${bloom.toFixed(3)})`}>
              <line x1={0} y1={10} x2={0} y2={32} stroke="#57B06B" strokeWidth={4} />
              {[-12, 0, 12].map((dx, j) => <circle key={j} cx={dx} cy={j % 2 ? -8 : 2} r={8} fill={j === 1 ? P.saffron : '#F2A7BB'} />)}
              <circle r={6} fill="#FFF3C4" />
            </g>
          );
        })}
        <g transform={`translate(0 ${bob * 0.7}) scale(${s})`}>
          <g transform={`rotate(${-4 + Math.sin(p) * 3} 420 300)`}>
            <path d="M352,298 L392,208 Q432,188 462,228 L474,322 Q412,348 352,330 Z" fill={P.terra} />
            {[[385, 240], [415, 260], [375, 280], [440, 300], [405, 315]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={5} fill="#F3E9D2" opacity={0.55} />)}
            <path d="M380,300 Q410,318 450,306" fill="none" stroke="#9C3F2C" strokeWidth={3} opacity={0.5} />
            <circle cx={436} cy={184} r={13} fill="#CFC8BC" />
            <circle cx={458} cy={208} r={27} fill="#EDBE96" />
            <path d="M432,200 A27,27 0 0 1 484,202 L482,212 Q458,194 434,212 Z" fill="#CFC8BC" />
            <path d={`M392,326 Q382,362 ${372 + dang * 0.4},392`} fill="none" stroke="#EDBE96" strokeWidth={16} strokeLinecap="round" />
            <path d={`M420,334 Q416,368 ${408 + dang},396`} fill="none" stroke="#E8B48C" strokeWidth={16} strokeLinecap="round" />
            <ellipse cx={374 + dang * 0.4} cy={396} rx={20} ry={8} fill="#FFF" />
            <ellipse cx={410 + dang} cy={400} rx={20} ry={8} fill="#FFF" />
          </g>
        </g>
        <path d={leg2} fill="none" stroke="#262A47" strokeWidth={25} strokeLinecap="round" />
        <path d={leg1} fill="none" stroke="#1D2038" strokeWidth={27} strokeLinecap="round" />
        <ellipse cx={f2.x + 10} cy={f2.y + 5} rx={28} ry={10} fill="#FFFFFF" />
        <ellipse cx={f1.x + 10} cy={f1.y + 5} rx={29} ry={10} fill="#FFFFFF" />
        <circle cx={f1.x + 6} cy={f1.y + 10} r={5 + Math.max(0, Math.sin(p + 2.3)) * 10} fill="#F3E9D2" opacity={Math.max(0, Math.sin(p + 2.3)) * 0.5} />
        <circle cx={f2.x + 6} cy={f2.y + 10} r={5 + Math.max(0, Math.sin(p + Math.PI + 2.3)) * 10} fill="#F3E9D2" opacity={Math.max(0, Math.sin(p + Math.PI + 2.3)) * 0.5} />
        <g transform={`translate(0 ${bob}) rotate(${Math.sin(p * 0.5) * 1.6} 420 345)`}>
          <path d="M388,348 L468,238 L502,258 L460,355 L412,370 Z" fill="#4C83C3" />
          <path d="M425,282 Q432,318 428,352 M448,272 Q454,306 450,340" fill="none" stroke={P.tealD} strokeWidth={3} opacity={0.4} />
          <path d="M462,252 Q490,300 484,338" fill="none" stroke="#EDBE96" strokeWidth={18} strokeLinecap="round" />
          <path d="M486,226 Q500,250 496,282" fill="none" stroke="#EDBE96" strokeWidth={15} strokeLinecap="round" />
        </g>
        <g transform={`translate(2 ${bob * 0.9 + Math.sin(p - 0.4) * 2}) rotate(${Math.sin(p - 0.4) * 2.5} 515 205)`}>
          <circle cx={515} cy={205} r={31} fill="#EDBE96" />
          <polygon points="540,198 556,211 541,219" fill="#EDBE96" />
          <path d="M484,193 A31,31 0 0 1 542,190 L540,202 Q514,180 486,206 Z" fill="#2B2118" />
          <path d="M530,220 Q522,240 500,240 Q488,234 490,218 Q508,230 530,220 Z" fill="#2B2118" />
          <path d="M502,199 L518,199" stroke="#2B2118" strokeWidth={4} strokeLinecap="round" />
        </g>
      </g>
      <HeartsField n={n} count={6} />
    </g>
  );
};

export const Dua: React.FC<A> = ({n}) => {
  const springIn = useSpringIn();
  const s = springIn(n, 4);
  const evolved = evolvePath(prog(n, 8, 85), 'M380,120 A120,120 0 1 1 379.9,120 Z');
  return (
    <g>
      <circle cx={380} cy={245} r={150} fill={P.saffron} opacity={0.12 + 0.05 * Math.sin(n / 18)} />
      <g transform={`rotate(${n * 0.15} 380 245)`} opacity={0.5}>
        {Array.from({length: 12}, (_, i) => {
          const a = (i * 30 * Math.PI) / 180;
          return <line key={i} x1={380 + Math.cos(a) * 130} y1={245 + Math.sin(a) * 130} x2={380 + Math.cos(a) * 168} y2={245 + Math.sin(a) * 168} stroke={P.saffron} strokeWidth={4} strokeLinecap="round" opacity={0.4 + 0.25 * Math.sin(n / 10 + i)} />;
        })}
      </g>
      <path d="M380,120 A120,120 0 1 1 379.9,120 Z" fill="none" stroke={P.saffron} strokeWidth={5} strokeLinecap="round" strokeDasharray={evolved.strokeDasharray} strokeDashoffset={evolved.strokeDashoffset} />
      <g transform={`translate(380 500) scale(${s}) translate(-380 -500)`}>
        <path d="M300,500 L330,370 Q345,335 380,332 Q415,335 430,370 L460,500 Z" fill={P.tealD} />
        <path d="M352,360 Q322,300 306,238" fill="none" stroke="#EDBE96" strokeWidth={15} strokeLinecap="round" />
        <path d="M408,360 Q438,300 454,238" fill="none" stroke="#EDBE96" strokeWidth={15} strokeLinecap="round" />
        <circle cx={304} cy={232} r={10} fill="#EDBE96" />
        <circle cx={456} cy={232} r={10} fill="#EDBE96" />
        <circle cx={304} cy={232} r={17} fill={P.saffron} opacity={0.35 + 0.15 * Math.sin(n / 9)} />
        <circle cx={456} cy={232} r={17} fill={P.saffron} opacity={0.35 + 0.15 * Math.sin(n / 9 + 1)} />
        <circle cx={380} cy={292} r={31} fill="#EDBE96" />
        <path d="M349,286 A31,31 0 0 1 411,286 L409,298 Q380,278 351,298 Z" fill="#2B2118" />
        <path d="M364,296 L384,296" stroke="#2B2118" strokeWidth={4} strokeLinecap="round" />
      </g>
      <HeartsField n={n} count={7} />
    </g>
  );
};

export const Paradise: React.FC<A> = ({n}) => {
  const springIn = useSpringIn();
  const s = springIn(n, 4);
  const bob = Math.sin(n / 7) * 4;
  return (
    <g>
      <circle cx={380} cy={250} r={190} fill={P.saffron} opacity={0.14 + 0.04 * Math.sin(n / 15)} />
      <g transform={`translate(380 500) scale(${s}) translate(-380 -500)`}>
        <path d="M240,500 L240,270 A140,140 0 0 1 520,270 L520,500 Z" fill={P.cream} />
        <path d="M268,500 L268,282 A112,112 0 0 1 492,282 L492,500 Z" fill={P.saffron} />
        <path d="M294,500 L294,296 A86,86 0 0 1 466,296 L466,500 Z" fill="#FFF3C4" opacity={0.95} />
        <path d="M294,500 L330,500 L420,400 L466,400 L510,470 L520,500 Z" fill="#F7D58A" opacity={0.55} />
      </g>
      {Array.from({length: 8}, (_, i) => {
        const side = i % 2 ? 1 : -1;
        const fx = 380 + side * (92 + Math.floor(i / 2) * 34);
        const fy = 452 - Math.floor(i / 2) * 6 + (i % 2) * 10;
        const bloom = springIn(n, 14 + i * 7);
        return (
          <g key={i} transform={`translate(${fx} ${fy}) rotate(${Math.sin(n / 9 + i) * 6}) scale(${bloom.toFixed(3)})`}>
            <line x1={0} y1={10} x2={0} y2={34} stroke="#57B06B" strokeWidth={4} />
            {[-13, 0, 13].map((dx, j) => <circle key={j} cx={dx} cy={j % 2 ? -9 : 2} r={9} fill={j === 1 ? P.saffron : '#F2A7BB'} />)}
            <circle r={6} fill="#FFF3C4" />
          </g>
        );
      })}
      <g transform={`translate(0 ${bob}) translate(380 500) scale(1.3) translate(-380 -500)`}>
        <path d="M356,500 L366,430 Q380,418 394,430 L404,500 Z" fill={P.tealD} />
        <circle cx={380} cy={402} r={20} fill="#EDBE96" />
        <path d="M362,396 A20,20 0 0 1 398,396 L397,402 Q380,390 363,402 Z" fill="#2B2118" />
        <path d="M368,448 Q352,462 344,504" fill="none" stroke="#EDBE96" strokeWidth={11} strokeLinecap="round" />
        <path d="M392,448 Q408,462 416,504" fill="none" stroke="#EDBE96" strokeWidth={11} strokeLinecap="round" />
      </g>
      {[{dx: 0, dy: 0, sc: 1}, {dx: -52, dy: 22, sc: 0.7}].map((b, i) => {
        const bx = -60 + ease(prog(n, 15 + i * 18, 150 + i * 18)) * 900 + b.dx;
        const by = 128 + b.dy + Math.sin(n / 11 + i * 2) * 12;
        const flap = Math.sin(n / 5 + i) * 6;
        return (
          <g key={i} transform={`translate(${bx} ${by}) scale(${b.sc})`} opacity={0.9}>
            <path d={`M-16,0 Q-8,${-8 - flap} 0,0 Q8,${-8 - flap} 16,0`} fill="none" stroke={P.cream} strokeWidth={3.5} strokeLinecap="round" />
          </g>
        );
      })}
      <HeartsField n={n} count={8} />
    </g>
  );
};

// ——— "Телефон или ангел" — telefon sahnalari ———
const starPts = (r: number) => Array.from({length: 16}, (_, i) => {
  const a = ((i * 22.5 - 90) * Math.PI) / 180, rr = i % 2 ? r * 0.55 : r;
  return `${Math.cos(a) * rr},${Math.sin(a) * rr}`;
}).join(' ');
const PhoneBody: React.FC<{x: number; y: number; rot?: number; w?: number; h?: number; glow?: boolean}> = ({x, y, rot = 0, w = 190, h = 380, glow}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    {glow && <rect x={-w / 2 - 26} y={-h / 2 - 26} width={w + 52} height={h + 52} rx={44} fill={P.saffron} opacity={0.22} />}
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={34} fill="#14181F" stroke="#3A4356" strokeWidth={5} />
    <rect x={-w / 2 + 12} y={-h / 2 + 12} width={w - 24} height={h - 38} rx={24} fill="#0E2233" />
    <rect x={-14} y={-h / 2 + 22} width={28} height={9} rx={4.5} fill="#3A4356" />
  </g>
);

export const PhoneHero: React.FC<A> = ({n}) => {
  const springIn = useSpringIn();
  const s = springIn(n, 4);
  const feedOff = (n * 1.6) % 132;
  const flap = Math.sin(n / 9) * 5;
  return (
    <g>
      <circle cx={380} cy={265} r={195} fill={P.saffron} opacity={0.14 + 0.04 * Math.sin(n / 16)} />
      <g transform={`translate(380 270) scale(${s})`}>
        <g transform={`rotate(${flap - 6} -90 0)`}>
          {[0, 1, 2].map((i) => <path key={i} d={`M-80,${-30 + i * 34} Q-190,${-52 + i * 40} -255,${-16 + i * 36} Q-180,${10 + i * 36} -84,${22 + i * 32} Z`} fill={i === 1 ? P.saffron : P.cream} opacity={0.95 - i * 0.12} />)}
        </g>
        <g transform={`rotate(${-flap + 6} 90 0)`}>
          {[0, 1, 2].map((i) => <path key={i} d={`M80,${-30 + i * 34} Q190,${-52 + i * 40} 255,${-16 + i * 36} Q180,${10 + i * 36} 84,${22 + i * 32} Z`} fill={i === 1 ? P.saffron : P.cream} opacity={0.95 - i * 0.12} />)}
        </g>
        <PhoneBody x={0} y={0} rot={-4} glow />
        <g>
          {[0, 1, 2, 3].map((i) => (
            <g key={i} transform={`translate(0 ${-150 + i * 66 - feedOff + ((n * 1.6) % 66)})`}>
              <rect x={-72} y={-26} width={144} height={52} rx={12} fill={i % 2 ? '#1D3A52' : '#274B66'} />
              <circle cx={-48} cy={0} r={13} fill={i % 2 ? '#F2A7BB' : P.saffron} />
              <rect x={-26} y={-9} width={76} height={8} rx={4} fill="#BFE8FF" opacity={0.8} />
              <rect x={-26} y={5} width={52} height={8} rx={4} fill="#BFE8FF" opacity={0.45} />
            </g>
          ))}
        </g>
      </g>
      <HeartsField n={n} count={7} />
    </g>
  );
};

export const PhoneScroll: React.FC<A> = ({n}) => {
  const springIn = useSpringIn();
  const s = springIn(n, 4);
  const scroll = (n * 2.2) % 150;
  const thumbY = 430 - ((n * 2.2) % 150);
  return (
    <g>
      <circle cx={300} cy={270} r={200} fill={P.saffron} opacity={0.1 + 0.03 * Math.sin(n / 15)} />
      <g transform={`translate(300 270) scale(${s})`}>
        <PhoneBody x={0} y={0} rot={-3} w={210} h={400} />
        <g>
          {[0, 1, 2, 3].map((i) => (
            <g key={i} transform={`translate(0 ${-168 + i * 84 - scroll + ((n * 2.2) % 84)})`}>
              <rect x={-80} y={-34} width={160} height={68} rx={14} fill={i % 2 ? '#1D3A52' : '#2A5478'} />
              <rect x={-66} y={-20} width={132} height={26} rx={8} fill={i % 2 ? P.saffron : '#F2A7BB'} opacity={0.85} />
              <rect x={-66} y={12} width={90} height={8} rx={4} fill="#BFE8FF" opacity={0.7} />
              <rect x={-66} y={24} width={64} height={8} rx={4} fill="#BFE8FF" opacity={0.4} />
            </g>
          ))}
        </g>
        <circle cx={52} cy={thumbY - 270} r={17} fill="#EDBE96" stroke="#C97B5A" strokeWidth={3} />
      </g>
      {[0, 1, 2].map((i) => {
        const pop = springIn(n, 20 + i * 16);
        return (
          <g key={i} transform={`translate(${500 + i * 70} ${300 - i * 52}) scale(${pop.toFixed(3)})`}>
            <circle r={30} fill={i === 1 ? '#F2A7BB' : P.saffron} stroke="#FFF2C9" strokeWidth={4} />
            <path d={HEART} fill="#FFF6E0" transform="scale(0.55) translate(0 -6)" />
          </g>
        );
      })}
      <HeartsField n={n} count={6} />
    </g>
  );
};

export const AngelWrite: React.FC<A> = ({n}) => {
  const springIn = useSpringIn();
  const s = springIn(n, 4);
  const evolved = evolvePath(prog(n, 20, 130), 'M300,430 Q380,415 460,430 M320,455 Q380,442 440,455');
  const writeBob = Math.sin(n / 6) * 5;
  return (
    <g>
      <circle cx={380} cy={250} r={190} fill={P.saffron} opacity={0.13 + 0.04 * Math.sin(n / 16)} />
      <g transform={`translate(0 -115) translate(380 500) scale(${s * 1.18}) translate(-380 -500)`}>
        <path d="M200,500 L214,386 Q222,340 256,332 Q290,340 298,386 L312,500 Z" fill={P.cream} />
        <path d="M214,386 Q160,360 138,300 Q186,306 208,340 Q196,320 196,296 Q232,330 228,392 Z" fill={P.saffron} opacity={0.9} />
        <circle cx={256} cy={302} r={27} fill="#EDBE96" />
        <path d="M230,296 A27,27 0 0 1 282,296 L280,306 Q256,288 232,306 Z" fill="#E8C86B" />
        <path d="M548,500 L562,386 Q570,340 604,332 Q638,340 646,386 L660,500 Z" fill={P.cream} />
        <path d="M646,386 Q700,360 722,300 Q674,306 652,340 Q664,320 664,296 Q628,330 632,392 Z" fill={P.saffron} opacity={0.9} />
        <circle cx={604} cy={302} r={27} fill="#EDBE96" />
        <path d="M578,296 A27,27 0 0 1 630,296 L628,306 Q604,288 580,306 Z" fill="#E8C86B" />
        <path d="M282,392 Q320,420 352,432" fill="none" stroke="#EDBE96" strokeWidth={16} strokeLinecap="round" />
        <path d="M578,392 Q540,420 508,432" fill="none" stroke="#EDBE96" strokeWidth={16} strokeLinecap="round" />
        <line x1={352 + writeBob} y1={432} x2={330 + writeBob} y2={396} stroke="#8A6A3B" strokeWidth={6} strokeLinecap="round" />
        <line x1={508 - writeBob} y1={432} x2={530 - writeBob} y2={396} stroke="#8A6A3B" strokeWidth={6} strokeLinecap="round" />
        <path d="M380,500 L380,452 C330,420 270,414 228,436 L228,492 C270,470 330,474 380,500 Z" fill="#FFF6D8" stroke={P.saffron} strokeWidth={3} transform={`rotate(${Math.sin(n / 13) * 1.6} 380 470)`} />
        <path d="M380,500 L380,452 C430,420 490,414 532,436 L532,492 C490,470 430,474 380,500 Z" fill="#FFF1C4" stroke={P.saffron} strokeWidth={3} transform={`rotate(${Math.sin(n / 13 + 0.5) * -1.6} 380 470)`} />
        <path d="M300,430 Q380,415 460,430 M320,455 Q380,442 440,455" fill="none" stroke="#C98E27" strokeWidth={4} strokeLinecap="round" strokeDasharray={evolved.strokeDasharray} strokeDashoffset={evolved.strokeDashoffset} />
      </g>
      <HeartsField n={n} count={7} />
    </g>
  );
};

export const DeedsScale: React.FC<A> = ({n}) => {
  const springIn = useSpringIn();
  const s = springIn(n, 4);
  const tilt = Math.sin(n / 34) * 9 - 4;
  const rad = (tilt * Math.PI) / 180;
  const lx = 380 - Math.cos(rad) * 200, ly = 150 + Math.sin(rad) * -200;
  const rx2 = 380 + Math.cos(rad) * 200, ry2 = 150 + Math.sin(rad) * 200;
  return (
    <g>
      <circle cx={380} cy={250} r={200} fill={P.saffron} opacity={0.12 + 0.04 * Math.sin(n / 15)} />
      <g transform={`translate(380 500) scale(${s}) translate(-380 -500)`}>
        <polygon points="318,500 442,500 380,440" fill="#8A6A3B" />
        <rect x={368} y={150} width={24} height={310} fill={P.saffron} />
        <circle cx={380} cy={150} r={20} fill={P.saffron} stroke="#FFF2C9" strokeWidth={4} />
        <line x1={lx} y1={ly} x2={rx2} y2={ry2} stroke={P.saffron} strokeWidth={10} strokeLinecap="round" />
        <line x1={lx} y1={ly} x2={lx - 42} y2={ly + 92} stroke="#FFF2C9" strokeWidth={3} />
        <line x1={lx} y1={ly} x2={lx + 42} y2={ly + 92} stroke="#FFF2C9" strokeWidth={3} />
        <path d={`M${lx - 72},${ly + 92} A72,34 0 0 0 ${lx + 72},${ly + 92} Z`} fill={P.saffron} />
        <line x1={rx2} y1={ry2} x2={rx2 - 42} y2={ry2 + 92} stroke="#FFF2C9" strokeWidth={3} />
        <line x1={rx2} y1={ry2} x2={rx2 + 42} y2={ry2 + 92} stroke="#FFF2C9" strokeWidth={3} />
        <path d={`M${rx2 - 72},${ry2 + 92} A72,34 0 0 0 ${rx2 + 72},${ry2 + 92} Z`} fill="#3A4356" />
        {[-32, -10, 14, 36].map((dx, i) => <circle key={i} cx={lx + dx} cy={ly + 82 - Math.abs(dx) * 0.24} r={11} fill="#FFF2C9" stroke={P.saffron} strokeWidth={3} />)}
        {[-30, -6, 20].map((dx, i) => <polygon key={i} points={`${rx2 + dx},${ry2 + 66} ${rx2 + dx + 16},${ry2 + 88} ${rx2 + dx - 16},${ry2 + 88}`} fill="#232932" />)}
      </g>
      <HeartsField n={n} count={6} />
    </g>
  );
};

export const NightPhone: React.FC<A> = ({n}) => {
  const springIn = useSpringIn();
  const s = springIn(n, 4);
  const flick = 0.75 + 0.25 * Math.sin(n / 3.2) * Math.sin(n / 7.7);
  return (
    <g>
      <circle cx={620} cy={120} r={52} fill={P.cream} opacity={0.9} />
      <circle cx={600} cy={108} r={44} fill="#14505C" opacity={0.92} />
      {Array.from({length: 10}, (_, i) => <polygon key={i} transform={`translate(${60 + ((i * 173) % 640)},${40 + ((i * 97) % 180)})`} points={starPts(4 + (i % 3) * 3)} fill="#FFF6E0" opacity={0.4 + 0.4 * Math.abs(Math.sin(n / 12 + i))} />)}
      <g transform={`translate(380 500) scale(${s}) translate(-380 -500)`}>
        <path d="M120,500 L150,420 Q380,360 610,420 L640,500 Z" fill="#274B66" />
        <path d="M120,500 L150,420 Q380,360 610,420 L640,500 Z" fill="none" stroke="#1D3A52" strokeWidth={5} />
        <ellipse cx={215} cy={405} rx={62} ry={30} fill={P.cream} />
        <circle cx={205} cy={382} r={30} fill="#EDBE96" />
        <path d="M176,376 A30,30 0 0 1 234,376 L232,388 Q205,368 178,388 Z" fill="#2B2118" />
        <path d="M245,412 Q320,428 372,410" fill="none" stroke="#EDBE96" strokeWidth={18} strokeLinecap="round" />
        <rect x={372} y={368} width={92} height={128} rx={16} transform="rotate(14 418 432)" fill="#AEE3FF" opacity={0.35 * flick + 0.25} />
        <g transform="rotate(14 418 432)">
          <rect x={382} y={378} width={72} height={108} rx={12} fill="#DFF6FF" opacity={0.65 * flick + 0.3} />
          <rect x={392} y={392} width={52} height={34} rx={7} fill="#7FC8F8" opacity={0.8 * flick} />
          <rect x={392} y={434} width={52} height={7} rx={3.5} fill="#3A7CA5" opacity={0.7} />
          <rect x={392} y={447} width={38} height={7} rx={3.5} fill="#3A7CA5" opacity={0.45} />
        </g>
        {Array.from({length: 5}, (_, i) => <circle key={i} cx={440 + Math.sin(n / 9 + i) * 8} cy={380 + i * 22 + Math.sin(n / 7 + i) * 3} r={4} fill="#DFF6FF" opacity={0.7 * flick} />)}
      </g>
      <HeartsField n={n} count={4} />
    </g>
  );
};

export const DuaMoment: React.FC<A> = ({n}) => {
  const springIn = useSpringIn();
  const s = springIn(n, 4);
  return (
    <g>
      <circle cx={380} cy={240} r={170} fill={P.saffron} opacity={0.13 + 0.04 * Math.sin(n / 16)} />
      <g transform={`translate(380 500) scale(${s}) translate(-380 -500)`}>
        <rect x={190} y={470} width={380} height={34} rx={10} fill={P.terra} />
        <rect x={210} y={478} width={340} height={7} rx={3.5} fill={P.saffron} opacity={0.8} />
        <rect x={210} y={491} width={340} height={7} rx={3.5} fill={P.saffron} opacity={0.5} />
        <path d="M310,500 L340,392 Q352,356 380,352 Q408,356 420,392 L450,500 Z" fill={P.tealD} />
        <path d="M356,392 Q336,350 330,312" fill="none" stroke="#EDBE96" strokeWidth={16} strokeLinecap="round" />
        <path d="M404,392 Q424,350 430,312" fill="none" stroke="#EDBE96" strokeWidth={16} strokeLinecap="round" />
        <circle cx={330} cy={306} r={11} fill="#EDBE96" />
        <circle cx={430} cy={306} r={11} fill="#EDBE96" />
        <circle cx={380} cy={322} r={30} fill="#EDBE96" />
        <path d="M350,314 A30,30 0 0 1 410,314 L408,326 Q380,306 352,326 Z" fill="#2B2118" />
        <path d="M360,330 L376,330" stroke="#2B2118" strokeWidth={4} strokeLinecap="round" />
        <g transform="rotate(178 520 488)">
          <rect x={492} y={440} width={56} height={96} rx={12} fill="#14181F" stroke="#3A4356" strokeWidth={4} />
          <rect x={500} y={450} width={40} height={66} rx={8} fill="#0E2233" />
        </g>
        <circle cx={520} cy={440} r={16} fill={P.saffron} opacity={0.3} />
      </g>
      <HeartsField n={n} count={8} />
    </g>
  );
};

export const Hourglass: React.FC<A> = ({n}) => {
  const springIn = useSpringIn();
  const s = springIn(n, 4);
  const sandY = (n * 2.4) % 150;
  return (
    <g>
      <circle cx={380} cy={260} r={185} fill={P.saffron} opacity={0.12 + 0.04 * Math.sin(n / 15)} />
      <g transform={`translate(380 500) scale(${s}) translate(-380 -500)`}>
        <path d="M308,150 L452,150 L402,285 L452,420 L308,420 L358,285 Z" fill="#DFF6FF" opacity={0.22} stroke="#FFF2C9" strokeWidth={5} />
        <path d="M308,150 L452,150 L402,285 L358,285 Z" fill={P.saffron} opacity={0.85} />
        <path d="M340,420 L420,420 L402,285 L358,285 Z" fill={P.saffron} opacity={0.55} />
        <rect x={292} y={128} width={176} height={24} rx={10} fill="#8A6A3B" />
        <rect x={292} y={418} width={176} height={24} rx={10} fill="#8A6A3B" />
        <line x1={380} y1={285} x2={380} y2={285 + sandY} stroke={P.saffron} strokeWidth={5} strokeLinecap="round" />
        {Array.from({length: 12}, (_, i) => {
          const yy = 292 + ((n * 3 + i * 23) % 120);
          return <circle key={i} cx={380 + Math.sin(i * 7.3) * 5} cy={yy} r={3.2} fill={P.saffron} opacity={0.9} />;
        })}
        <circle cx={380} cy={285} r={10} fill="#FFF2C9" />
      </g>
      <HeartsField n={n} count={6} />
    </g>
  );
};

// ——— "99 имён" — arabcha kaligrafiya kartalari ———
type NameMotif = 'allah' | 'rahman' | 'rahim' | 'malik' | 'quddus' | 'salam';

const NameBase: React.FC<{n: number; motif: NameMotif; arabic: string}> = ({n, motif, arabic}) => {
  const springIn = useSpringIn();
  const s = springIn(n, 2);
  const evolved = evolvePath(prog(n, 24, 100), 'M238,346 Q380,360 522,346');
  const gid = 'ng' + motif;
  const motifLayer = (() => {
    if (motif === 'allah') {
      return (
        <g transform={`rotate(${n * 0.25} 380 262)`}>
          {Array.from({length: 24}, (_, i) => {
            const a = (i * 15 * Math.PI) / 180;
            return <polygon key={i} transform={`translate(${380 + Math.cos(a) * 150} ${262 + Math.sin(a) * 150})`} points={starPts(10)} fill={P.saffron} opacity={0.5 + 0.4 * Math.sin(n / 10 + i)} />;
          })}
        </g>
      );
    }
    if (motif === 'rahman') {
      return (
        <g>
          {[0, 1, 2].map((r) => (
            <g key={r} transform={`translate(${noise2D(r * 9.1, n / 60, r) * 22} ${36 + r * 50})`} opacity={0.85 - r * 0.18}>
              <ellipse cx={212} cy={0} rx={72} ry={26} fill={P.cream} />
              <ellipse cx={172} cy={9} rx={48} ry={21} fill={P.cream} />
              <ellipse cx={255} cy={9} rx={52} ry={22} fill={P.cream} />
            </g>
          ))}
          {Array.from({length: 26}, (_, i) => {
            const x = 90 + ((i * 173) % 580);
            const y = ((n * 14 + i * 61) % 380) + 60;
            return <line key={i} x1={x} y1={y} x2={x - 5} y2={y + 22} stroke="#BFE8FF" strokeWidth={3} strokeLinecap="round" opacity={0.65} />;
          })}
        </g>
      );
    }
    if (motif === 'rahim') {
      return (
        <g>
          {Array.from({length: 3}, (_, i) => {
            const rr = ((n * 1.7 + i * 34) % 110) + 30;
            return <circle key={i} cx={380} cy={262} r={rr} fill="none" stroke={P.saffron} strokeWidth={3} opacity={(1 - (rr - 30) / 110) * 0.5} />;
          })}
          <g transform={`translate(380 262) scale(${1 + 0.07 * Math.pow(Math.max(0, Math.sin(n / 8)), 3)})`}>
            <path d={HEART} fill={P.terra} opacity={0.9} />
          </g>
        </g>
      );
    }
    if (motif === 'malik') {
      return (
        <g>
          <polygon points="316,160 316,102 350,132 380,88 410,132 444,102 444,160" fill={P.saffron} stroke="#FFF2C9" strokeWidth={4} strokeLinejoin="round" />
          <circle cx={380} cy={82} r={10} fill="#FFF2C9" />
          <circle cx={318} cy={98} r={8} fill="#FFF2C9" />
          <circle cx={442} cy={98} r={8} fill="#FFF2C9" />
          <rect x={330} y={158} width={100} height={16} rx={8} fill="#B8741E" />
          {Array.from({length: 5}, (_, i) => <rect key={i} x={230 + i * 20} y={430 - i * 22} width={300 - i * 40} height={18} rx={8} fill="#274B66" stroke={P.saffron} strokeWidth={2} opacity={0.9} />)}
          {Array.from({length: 8}, (_, i) => <polygon key={i} transform={`translate(${180 + i * 58} ${150 + (i % 3) * 46})`} points={starPts(9)} fill="#FFF2C9" opacity={0.4 + 0.4 * Math.abs(Math.sin(n / 11 + i))} />)}
        </g>
      );
    }
    if (motif === 'quddus') {
      return (
        <g>
          <g transform={`rotate(${n * 0.18} 380 262)`}>
            {Array.from({length: 12}, (_, i) => {
              const a = (i * 30 * Math.PI) / 180;
              return <line key={i} x1={380 + Math.cos(a) * 118} y1={262 + Math.sin(a) * 118} x2={380 + Math.cos(a) * 178} y2={262 + Math.sin(a) * 178} stroke="#FFF6E0" strokeWidth={4} strokeLinecap="round" opacity={0.55 + 0.3 * Math.sin(n / 9 + i)} />;
            })}
          </g>
          {Array.from({length: 10}, (_, i) => {
            const x = 140 + ((i * 149) % 480), y = 120 + ((i * 83) % 300);
            const sc = 0.7 + 0.5 * Math.abs(Math.sin(n / 10 + i));
            return <g key={i} transform={`translate(${x} ${y}) scale(${sc})`} opacity={0.85}><path d="M0,-14 L3,-3 L14,0 L3,3 L0,14 L-3,3 L-14,0 L-3,-3 Z" fill="#FFF6E0" /></g>;
          })}
        </g>
      );
    }
    const bx = -60 + ease(prog(n, 10, 150)) * 880;
    const by = 150 + Math.sin(n / 13) * 16;
    const flap = Math.sin(n / 5) * 8;
    return (
      <g>
        {Array.from({length: 3}, (_, i) => {
          const yy = 400 + i * 26 + Math.sin(n / 12 + i) * 5;
          return <path key={i} d={`M60,${yy} Q380,${yy - 22} 700,${yy}`} fill="none" stroke="#7FC8F8" strokeWidth={4} opacity={0.55 - i * 0.12} strokeLinecap="round" />;
        })}
        <g transform={`translate(${bx} ${by})`}>
          <ellipse cx={0} cy={0} rx={34} ry={20} fill={P.cream} />
          <circle cx={30} cy={-12} r={14} fill={P.cream} />
          <polygon points="42,-12 58,-8 42,-3" fill={P.saffron} />
          <path d={`M-6,-6 Q-30,${-26 - flap} -52,${-8 - flap} Q-28,${8 - flap * 0.4} -2,4 Z`} fill={P.saffron} />
          <path d="M46,-6 Q62,0 54,8" fill="none" stroke="#57B06B" strokeWidth={4} strokeLinecap="round" />
          <circle cx={56} cy={2} r={5} fill="#57B06B" />
          <circle cx={63} cy={6} r={4} fill="#57B06B" />
        </g>
      </g>
    );
  })();
  return (
    <g>
      <circle cx={380} cy={262} r={185} fill={P.saffron} opacity={0.12 + 0.04 * Math.sin(n / 15)} />
      {motifLayer}
      <g transform={`translate(380 262) scale(${s}) translate(-380 -262)`}>
        <text x={380} y={292} textAnchor="middle" fontSize={118} fontFamily='"Amiri", serif' fill={`url(#${gid})`} stroke="#FFF2C9" strokeWidth={1.2}>{arabic}</text>
      </g>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF6D8" />
          <stop offset="48%" stopColor={P.saffron} />
          <stop offset="100%" stopColor="#A86A14" />
        </linearGradient>
      </defs>
      <path d="M238,346 Q380,360 522,346" fill="none" stroke={P.saffron} strokeWidth={4} strokeLinecap="round" strokeDasharray={evolved.strokeDasharray} strokeDashoffset={evolved.strokeDashoffset} />
      <HeartsField n={n} count={5} />
    </g>
  );
};

export const NameAllah: React.FC<A> = ({n}) => <NameBase n={n} motif="allah" arabic="الله" />;
export const NameRahman: React.FC<A> = ({n}) => <NameBase n={n} motif="rahman" arabic="الرحمن" />;
export const NameRahim: React.FC<A> = ({n}) => <NameBase n={n} motif="rahim" arabic="الرحيم" />;
export const NameMalik: React.FC<A> = ({n}) => <NameBase n={n} motif="malik" arabic="الملك" />;
export const NameQuddus: React.FC<A> = ({n}) => <NameBase n={n} motif="quddus" arabic="القدوس" />;
export const NameSalam: React.FC<A> = ({n}) => <NameBase n={n} motif="salam" arabic="السَّلَام" />;

// ——— "99 имён" — универсальная золотая карточка имени (30 имён) ———
type NameTone = 'gold' | 'teal' | 'rose' | 'violet';
const NAME_TONES: Record<NameTone, {glow: string; accent: string}> = {
  gold: {glow: '#E9A93B', accent: '#FFD98A'},
  teal: {glow: '#49C7B8', accent: '#A8F0E4'},
  rose: {glow: '#D98C8C', accent: '#FFD3C4'},
  violet: {glow: '#9B8AD9', accent: '#D8CCFF'},
};

const SparkField: React.FC<{n: number; count?: number; color?: string}> = ({n, count = 12, color = P.saffron}) => (
  <g>
    {Array.from({length: count}, (_, i) => {
      const x = 80 + ((i * 173) % 600) + noise2D(i * 9.1, n / 70, i) * 18;
      const y = 48 + ((n * 0.9 + i * 61) % 430);
      const sc = 0.35 + ((i * 29) % 10) / 14;
      return (
        <g key={i} transform={`translate(${x} ${y}) scale(${sc})`} opacity={0.3 + 0.5 * Math.abs(Math.sin(n / 16 + i))}>
          <path d="M0,-8 L2,-2 L8,0 L2,2 L0,8 L-2,2 L-8,0 L-2,-2 Z" fill={color} />
        </g>
      );
    })}
  </g>
);

export const NameOrnament: React.FC<{n: number; arabic: string; index: number; tone?: string}> = ({n, arabic, index, tone}) => {
  const springIn = useSpringIn();
  const s = springIn(n, 2);
  const t = NAME_TONES[(tone as NameTone) || 'gold'] ?? NAME_TONES.gold;
  const gid = `ng${index}`;
  const arch = 'M170,430 L170,250 Q170,118 380,86 Q590,118 590,250 L590,430';
  const evolved = evolvePath(prog(n, 6, 36), arch);
  const underline = evolvePath(prog(n, 20, 48), 'M250,354 Q380,368 510,354');
  const fs = Math.min(170, (820 / Math.max(5, arabic.length)) * 1.15);
  return (
    <g>
      <ellipse cx={380} cy={272} rx={252} ry={162} fill={t.glow} opacity={0.1 + 0.03 * Math.sin(n / 18)} />
      <g transform={`rotate(${n * 0.18} 380 262)`} opacity={0.2}>
        {Array.from({length: 8}, (_, i) => (
          <rect key={i} x={330} y={212} width={100} height={100} fill="none" stroke={t.accent} strokeWidth={2} transform={`rotate(${i * 45} 380 262)`} />
        ))}
      </g>
      <g transform={`rotate(${-n * 0.12} 380 262)`}>
        {Array.from({length: 28}, (_, i) => {
          const a = ((i * 360) / 28) * (Math.PI / 180);
          const rr = 208 + Math.sin(n / 14 + i) * 4;
          return <circle key={i} cx={380 + Math.cos(a) * rr} cy={262 + Math.sin(a) * rr} r={i % 4 === 0 ? 3.5 : 1.8} fill={i % 4 === 0 ? P.saffron : t.accent} opacity={0.45 + 0.35 * Math.sin(n / 10 + i)} />;
        })}
      </g>
      <path d={arch} fill="none" stroke={P.saffron} strokeWidth={4} strokeLinecap="round" strokeDasharray={evolved.strokeDasharray} strokeDashoffset={evolved.strokeDashoffset} opacity={0.95} />
      <path d="M196,430 L196,255 Q196,140 380,112 Q564,140 564,255 L564,430" fill="none" stroke={t.accent} strokeWidth={2} opacity={0.42} strokeDasharray="6 10" />
      {[250, 510].map((x, i) => (
        <g key={x} opacity={0.9}>
          <line x1={x} y1={88} x2={x} y2={126 + i * 6} stroke={P.saffron} strokeWidth={2} />
          <path d={`M${x - 12},${126 + i * 6} L${x + 12},${126 + i * 6} L${x + 8},${144 + i * 6} L${x - 8},${144 + i * 6} Z`} fill={t.accent} opacity={0.8} />
          <circle cx={x} cy={148 + i * 6} r={4} fill="#FFF2C9" opacity={0.9} />
        </g>
      ))}
      <g transform={`translate(380 286) scale(${s}) translate(-380 -286)`}>
        <text x={380} y={300} textAnchor="middle" fontSize={fs} fontFamily='"Amiri", serif' fill={`url(#${gid})`} stroke="#FFF2C9" strokeWidth={1.1}>{arabic}</text>
      </g>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF6D8" />
          <stop offset="48%" stopColor={P.saffron} />
          <stop offset="100%" stopColor="#A86A14" />
        </linearGradient>
      </defs>
      <path d="M250,354 Q380,368 510,354" fill="none" stroke={P.saffron} strokeWidth={3} strokeLinecap="round" strokeDasharray={underline.strokeDasharray} strokeDashoffset={underline.strokeDashoffset} opacity={index === 0 ? 0 : 0.9} />
      {index > 0 && (
        <g transform="translate(380 40)" opacity={0.95}>
          <circle r={22} fill="rgba(6,26,33,0.65)" stroke={P.saffron} strokeWidth={2} />
          <text y={7} textAnchor="middle" fontSize={19} fontFamily='"Inter", sans-serif' fontWeight={700} fill={P.saffron}>{String(index).padStart(2, '0')}</text>
        </g>
      )}
      <SparkField n={n} count={12} color={t.accent} />
    </g>
  );
};

export const ART: Record<string, React.FC<A>> = {
  kaaba: Kaaba, prophet: Prophet, aqsa: Aqsa, quba: Quba, scales: Scales, sunarc: SunArc, stairs: Stairs, mihrab: Mihrab,
  rows: Rows, jamaat: Jamaat, fajr: Fajr, isha: Isha, night: Night, janaza: Janaza, qadr: Qadr, rug: Rug,
  climber: Climber, climberGlow: ClimberGlow, climberBook: ClimberBook, climberRain: ClimberRain, climberFlowers: ClimberFlowers,
  motherHeart: MotherHeart, firstSteps: FirstSteps, growing: Growing, carryMother: CarryMother, dua: Dua, paradise: Paradise,
  phoneHero: PhoneHero, phoneScroll: PhoneScroll, angelWrite: AngelWrite, deedsScale: DeedsScale, nightPhone: NightPhone, duaMoment: DuaMoment, hourglass: Hourglass,
  nameAllah: NameAllah, nameRahman: NameRahman, nameRahim: NameRahim, nameMalik: NameMalik, nameQuddus: NameQuddus, nameSalam: NameSalam,
};
