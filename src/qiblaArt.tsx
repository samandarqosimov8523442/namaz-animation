// «Qibla» uslubi: tungi osmon + oltin siyoh. Barcha rasmlar SVG, viewBox 0 0 760 520.
import React from 'react';

export const GOLD = '#E9B44C';
export const GOLD2 = '#F7D488';
export const CREAM = '#F5ECD8';
export const BLUE = '#8FB4FF';
export const TEAL = '#6FD8C6';
export const ROSE = '#E8A2B8';
export const INK = '#070B1E';

export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
export const prog = (f: number, a: number, b: number) => clamp01((f - a) / (b - a));
export const ease = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);

type A = {n: number};

const starPts = (r: number, points = 8, inner = 0.42) =>
  Array.from({length: points * 2}, (_, i) => {
    const a = (i * Math.PI) / points - Math.PI / 2;
    const rr = i % 2 ? r * inner : r;
    return `${(Math.cos(a) * rr).toFixed(2)},${(Math.sin(a) * rr).toFixed(2)}`;
  }).join(' ');

const Star8: React.FC<{x: number; y: number; r: number; c?: string; o?: number; rot?: number}> = ({x, y, r, c = GOLD2, o = 1, rot = 0}) => (
  <polygon points={starPts(r)} transform={`translate(${x},${y}) rotate(${rot})`} fill={c} opacity={o} />
);

const Label: React.FC<{x: number; y: number; c?: string; size?: number; anchor?: 'start' | 'middle' | 'end'; ls?: number; o?: number; children: React.ReactNode}> = ({x, y, c = GOLD2, size = 22, anchor = 'middle', ls = 3, o = 0.95, children}) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily="Inter, sans-serif" fontWeight={700} fontSize={size} letterSpacing={ls} fill={c} opacity={o}>
    {children}
  </text>
);

const KaabaMini: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = GOLD2}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <polygon points="-27,-42 25,-42 37,-54 -15,-54" fill="rgba(233,180,76,0.3)" stroke={c} strokeWidth={2} />
    <rect x={-27} y={-42} width={54} height={54} fill="#0B0F22" stroke={c} strokeWidth={3} />
    <rect x={-27} y={-31} width={54} height={8} fill={c} />
    <rect x={-9} y={-20} width={18} height={20} fill="none" stroke={c} strokeWidth={2} />
  </g>
);

const Person: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = CREAM}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} fill={c}>
    <circle cy={-64} r={15} />
    <path d="M-20,0 Q-20,-46 0,-52 Q20,-46 20,0 Z" />
    <path d="M-20,-38 L-34,-8 M20,-38 L34,-8" stroke={c} strokeWidth={7} strokeLinecap="round" fill="none" />
  </g>
);

const polar = (cx: number, cy: number, r: number, deg: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)] as const;
};
const arcPath = (cx: number, cy: number, r: number, from: number, to: number) => {
  const [x1, y1] = polar(cx, cy, r, from);
  const [x2, y2] = polar(cx, cy, r, to);
  const large = Math.abs(to - from) > 180 ? 1 : 0;
  const sweep = to > from ? 1 : 0;
  return `M${x1.toFixed(1)},${y1.toFixed(1)} A${r},${r} 0 ${large} ${sweep} ${x2.toFixed(1)},${y2.toFixed(1)}`;
};

// Kompas shkalasi: igna `angle` — shimoldan soat yo'nalishi bo'yicha gradus.
const Dial: React.FC<{cx: number; cy: number; r: number; angle: number; c?: string; label?: string; p?: number; letters?: boolean; needleC?: string}> = ({cx, cy, r, angle, c = GOLD, label, p = 1, letters = true, needleC = GOLD2}) => (
  <g transform={`translate(${cx},${cy})`}>
    <circle r={r} fill="rgba(8,14,40,0.6)" stroke={c} strokeWidth={2.5} />
    <circle r={r * 0.87} fill="none" stroke={c} strokeWidth={1} strokeDasharray="3 7" opacity={0.55} />
    {Array.from({length: 36}, (_, i) => {
      const a = (i * 10 * Math.PI) / 180;
      const l = i % 9 === 0 ? r * 0.16 : i % 3 === 0 ? r * 0.1 : r * 0.05;
      return <line key={i} x1={Math.sin(a) * (r - 4)} y1={-Math.cos(a) * (r - 4)} x2={Math.sin(a) * (r - 4 - l)} y2={-Math.cos(a) * (r - 4 - l)} stroke={c} strokeWidth={i % 9 === 0 ? 3 : 1.2} opacity={0.7} />;
    })}
    {letters && ['N', 'E', 'S', 'W'].map((L, i) => {
      const a = (i * Math.PI) / 2;
      return (
        <text key={L} x={Math.sin(a) * r * 0.68} y={-Math.cos(a) * r * 0.68 + r * 0.06} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={700} fontSize={r * 0.18} fill={i === 0 ? GOLD2 : 'rgba(245,236,216,0.7)'}>
          {L}
        </text>
      );
    })}
    <g transform={`rotate(${angle})`} opacity={p}>
      <polygon points={`0,${-r * 0.82} ${-r * 0.075},0 0,${r * 0.16} ${r * 0.075},0`} fill={needleC} />
      <polygon points={`0,${r * 0.82} ${-r * 0.075},0 0,${-r * 0.16} ${r * 0.075},0`} fill="rgba(245,236,216,0.4)" />
      <circle r={r * 0.065} fill={INK} stroke={GOLD} strokeWidth={2.5} />
    </g>
    {label && <Label x={0} y={r + 34} size={21}>{label}</Label>}
  </g>
);

const ArrowLine: React.FC<{x1: number; y1: number; x2: number; y2: number; c?: string; w?: number; p?: number; o?: number; dash?: string; head?: number}> = ({x1, y1, x2, y2, c = GOLD, w = 4, p = 1, o = 1, dash, head = 16}) => {
  const t = clamp01(p);
  const ex = x1 + (x2 - x1) * t;
  const ey = y1 + (y2 - y1) * t;
  const ang = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  return (
    <g opacity={o}>
      <line x1={x1} y1={y1} x2={ex} y2={ey} stroke={c} strokeWidth={w} strokeLinecap="round" strokeDasharray={dash} />
      {t > 0.08 && <polygon points={`0,0 ${-head},${-head * 0.45} ${-head},${head * 0.45}`} fill={c} transform={`translate(${ex.toFixed(1)},${ey.toFixed(1)}) rotate(${ang.toFixed(1)})`} />}
    </g>
  );
};

// 1. Globus: dunyo bir nuqtaga buriladi
export const GlobeMecca: React.FC<A> = ({n}) => {
  const cx = 380, cy = 268, r = 170, mx = 448, my = 174;
  const rot = Math.sin(n / 90) * 10;
  return (
    <g>
      <circle cx={cx} cy={cy} r={r + 62} fill="rgba(143,180,255,0.06)" />
      <circle cx={cx} cy={cy} r={r + 30} fill="none" stroke={BLUE} strokeWidth={1.2} strokeDasharray="2 10" opacity={0.4} />
      <circle cx={cx} cy={cy} r={r} fill="#0B1840" stroke={GOLD} strokeWidth={2.6} />
      {[0.35, 0.68, 1].map((k, i) => (
        <ellipse key={i} cx={cx} cy={cy} rx={r * k} ry={r} fill="none" stroke={GOLD} strokeWidth={1.1} opacity={0.32} transform={`rotate(${rot * (i + 1) * 0.45} ${cx} ${cy})`} />
      ))}
      {[-0.66, -0.33, 0, 0.33, 0.66].map((k, i) => (
        <ellipse key={i} cx={cx} cy={cy + k * r} rx={r * Math.sqrt(1 - k * k)} ry={r * 0.09} fill="none" stroke={GOLD} strokeWidth={1} opacity={0.3} />
      ))}
      {[0, 1, 2].map((p) => {
        const t = (n / 48 + p / 3) % 1;
        return <circle key={p} cx={mx} cy={my} r={8 + t * 44} fill="none" stroke={GOLD2} strokeWidth={2} opacity={(1 - t) * 0.42} />;
      })}
      <circle cx={mx} cy={my} r={15} fill={GOLD2} opacity={0.18 + 0.08 * Math.sin(n / 12)} />
      <KaabaMini x={mx} y={my - 6} s={0.3} />
      {Array.from({length: 16}, (_, i) => {
        const a = (i / 16) * Math.PI * 2 + 0.18;
        const x = cx + Math.cos(a) * (r + 96), y = cy + Math.sin(a) * (r + 96) * 0.8;
        const k = ease(prog(n, 6 + i * 2, 26 + i * 2));
        const dx = mx - x, dy = my - y, d = Math.hypot(dx, dy);
        const ux = dx / d, uy = dy / d;
        const x1 = x + ux * 26, y1 = y + uy * 26;
        const x2 = x1 + ux * 44 * k, y2 = y1 + uy * 44 * k;
        const ang = (Math.atan2(uy, ux) * 180) / Math.PI;
        const col = i % 2 ? BLUE : GOLD;
        return (
          <g key={i} opacity={0.3 + 0.6 * k}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={col} strokeWidth={3.2} strokeLinecap="round" />
            <polygon points="4,0 -12,-6 -12,6" fill={col} transform={`translate(${x2.toFixed(1)},${y2.toFixed(1)}) rotate(${ang.toFixed(1)})`} />
            <circle cx={x} cy={y} r={5} fill={i % 2 ? BLUE : GOLD2} />
          </g>
        );
      })}
    </g>
  );
};

// 2. Kaaba atrofida yo'nalish halqalari
export const KaabaArrow: React.FC<A> = ({n}) => (
  <g>
    {[1, 0.72, 0.45].map((k, i) => (
      <ellipse key={i} cx={380} cy={396} rx={258 * k} ry={86 * k} fill="none" stroke={GOLD} strokeWidth={1.6} opacity={0.5 - i * 0.08} strokeDasharray={i === 1 ? '2 10' : undefined} />
    ))}
    {Array.from({length: 24}, (_, i) => {
      const a = (i / 24) * Math.PI * 2;
      const x1 = 380 + Math.cos(a) * 258, y1 = 396 + Math.sin(a) * 86;
      const x2 = 380 + Math.cos(a) * 196, y2 = 396 + Math.sin(a) * 65;
      return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={GOLD} strokeWidth={2} opacity={0.45} />;
    })}
    {[0, 1, 2].map((p) => {
      const t = (n / 54 + p / 3) % 1;
      return <ellipse key={p} cx={380} cy={396} rx={258 + t * 70} ry={86 + t * 24} fill="none" stroke={GOLD2} strokeWidth={2.4} opacity={(1 - t) * 0.55} />;
    })}
    <g transform="translate(380,396)">
      <polygon points="-96,-108 94,-108 124,-146 -66,-146" fill="#1B2138" stroke={GOLD} strokeWidth={2.5} />
      <rect x={-96} y={-108} width={190} height={108} fill="#070B1E" stroke={GOLD} strokeWidth={3} />
      <rect x={-96} y={-85} width={190} height={20} fill={GOLD} />
      {Array.from({length: 7}, (_, i) => <rect key={i} x={-82 + i * 25} y={-79} width={11} height={9} rx={2} fill={GOLD2} />)}
      <rect x={-34} y={-46} width={68} height={46} fill="none" stroke={GOLD2} strokeWidth={2.5} />
    </g>
    {Array.from({length: 8}, (_, i) => {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      const k = 1.2 + 0.05 * Math.sin(n / 20 + i);
      const x = 380 + Math.cos(a) * 258 * k, y = 396 + Math.sin(a) * 86 * k;
      const ang = (Math.atan2(396 - y, 380 - x) * 180) / Math.PI;
      const col = i % 2 ? BLUE : GOLD2;
      return (
        <g key={i} transform={`translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${ang.toFixed(1)})`} opacity={0.8}>
          <polygon points="18,0 -12,-9 -12,9" fill={col} />
        </g>
      );
    })}
  </g>
);

// 3. Namoz o'qiyotgan qomat — yuzi qiblaga burilgan
export const PrayerFigure: React.FC<A> = ({n}) => {
  const br = Math.sin(n / 26) * 2.2;
  const p = ease(prog(n, 18, 62));
  return (
    <g>
      {/* shafaq yulduzi — nurlar halo ichida */}
      <circle cx={560} cy={150} r={94} fill="rgba(247,212,136,0.10)" />
      {Array.from({length: 8}, (_, i) => {
        const a = (i / 8) * Math.PI * 2 + n / 90;
        const l1 = 78 + 5 * Math.sin(n / 16 + i);
        return <line key={i} x1={560 + Math.cos(a) * 54} y1={150 + Math.sin(a) * 54} x2={560 + Math.cos(a) * l1} y2={150 + Math.sin(a) * l1} stroke={GOLD2} strokeWidth={3.6} strokeLinecap="round" opacity={0.5} />;
      })}
      <Star8 x={560} y={150} r={38} c={GOLD} o={0.92} rot={n * 0.45} />
      <circle cx={560} cy={150} r={13} fill={GOLD2} opacity={0.85 + 0.15 * Math.sin(n / 14)} />
      {/* qibla yo'nalishi */}
      <ArrowLine x1={386} y1={306} x2={498} y2={306} c={GOLD} w={4} p={p} o={0.85} dash="2 12" head={17} />
      {/* yer chizig'i va halqalar */}
      <line x1={64} y1={452} x2={700} y2={452} stroke={GOLD} strokeWidth={2.6} opacity={0.6} />
      {[0, 1, 2].map((r) => (
        <ellipse key={r} cx={270} cy={452} rx={180 - r * 36} ry={28 - r * 6} fill="none" stroke={GOLD} strokeWidth={1.4} opacity={0.34 - r * 0.07} />
      ))}
      {/* qomat: xalat, salla, buklangan qo'llar */}
      <g transform="translate(270,452)">
        <ellipse cx={0} cy={4} rx={82} ry={12} fill="rgba(0,0,0,0.45)" />
        <path d={`M-62,0 Q-58,-116 -34,-186 Q-16,-214 0,-216 Q16,-214 34,-186 Q58,-116 62,0 Z`} fill={CREAM} opacity={0.95} />
        <path d="M-34,-174 Q-40,-134 -30,-112 M34,-174 Q40,-134 30,-112" fill="none" stroke={INK} strokeWidth={5} opacity={0.22} strokeLinecap="round" />
        <path d="M-30,-112 Q0,-98 30,-112" fill="none" stroke={INK} strokeWidth={5} opacity={0.22} strokeLinecap="round" />
        <circle cy={-244 + br} r={28} fill={CREAM} />
        <g transform={`translate(0,${-250 + br}) rotate(4)`}>
          <ellipse cx={0} cy={-14} rx={37} ry={24} fill={CREAM} />
          <path d="M-36,-22 Q0,-40 36,-22 L36,-12 Q0,-28 -36,-12 Z" fill={GOLD} opacity={0.92} />
          <rect x={27} y={-18} width={11} height={34} rx={5} fill={GOLD} opacity={0.82} transform="rotate(-14 32 -1)" />
        </g>
      </g>
    </g>
  );
};

// 4-oyat uchun orqa fon ramkasi (ayah layoutda renderer chizadi) — bu yerda hech narsa yo'q.
export const AyahOrnament: React.FC<A> = ({n}) => (
  <g>
    <Star8 x={120} y={120} r={14 + 2 * Math.sin(n / 16)} c={GOLD} o={0.5} rot={n * 0.4} />
    <Star8 x={640} y={120} r={14 + 2 * Math.sin(n / 16 + 1)} c={GOLD} o={0.5} rot={-n * 0.4} />
    <Star8 x={120} y={400} r={10 + 2 * Math.sin(n / 16 + 2)} c={GOLD} o={0.4} rot={n * 0.3} />
    <Star8 x={640} y={400} r={10 + 2 * Math.sin(n / 16 + 3)} c={GOLD} o={0.4} rot={-n * 0.3} />
  </g>
);

// 5. Savol: yulduzlardan savol belgisi
export const Question: React.FC<A> = ({n}) => {
  const dots: Array<[number, number]> = [
    [470, 112], [452, 150], [430, 190], [398, 224], [356, 246], [340, 284], [358, 320], [396, 340], [384, 382], [384, 420],
  ];
  return (
    <g>
      <path d="M36,470 Q250,396 420,468 T724,468 L724,520 L36,520 Z" fill="rgba(15,25,60,0.9)" stroke={GOLD} strokeWidth={1.4} opacity={0.85} />
      {dots.slice(1).map(([x, y], i) => {
        const [px, py] = dots[i];
        const a = ease(prog(n, 4 + i * 5, 20 + i * 5));
        return <line key={i} x1={px} y1={py} x2={px + (x - px) * a} y2={py + (y - py) * a} stroke={GOLD} strokeWidth={2} strokeDasharray="3 8" opacity={0.75} />;
      })}
      {dots.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={24} fill={GOLD2} opacity={0.1 + 0.07 * Math.sin(n / 14 + i)} />
          <Star8 x={x} y={y} r={12 + 2 * Math.sin(n / 12 + i)} c={GOLD2} o={0.95} rot={n * 0.4 + i * 20} />
        </g>
      ))}
      <Person x={190} y={452} s={1.15} />
      <line x1={208} y1={400} x2={250} y2={352} stroke={CREAM} strokeWidth={8} strokeLinecap="round" />
      <Star8 x={636} y={84} r={10} c={BLUE} o={0.85} rot={n} />
      <Star8 x={80} y={110} r={8} c={GOLD} o={0.6} rot={n * 0.5} />
      <Star8 x={300} y={70} r={6} c={CREAM} o={0.5} rot={n * 0.7} />
    </g>
  );
};

// 6. Quyosh va tayoq: eng sodda asbob
export const SunStick: React.FC<A> = ({n}) => {
  const p = ease(prog(n, 4, 76));
  const sx = 566, sy = 116;
  return (
    <g>
      <path d="M80,440 A300,330 0 0 1 680,440" fill="none" stroke={GOLD} strokeWidth={2.4} opacity={0.3} strokeDasharray="2 12" />
      <path d="M80,440 A300,330 0 0 1 680,440" fill="none" stroke={GOLD2} strokeWidth={5} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
      <g transform={`translate(${sx},${sy})`}>
        <circle r={74} fill="rgba(247,212,136,0.13)" />
        {Array.from({length: 12}, (_, i) => (
          <line key={i} x1={0} y1={-46} x2={0} y2={-66} stroke={GOLD2} strokeWidth={5} strokeLinecap="round" transform={`rotate(${i * 30 + n * 0.8})`} />
        ))}
        <circle r={30} fill={GOLD2} />
      </g>
      <line x1={56} y1={440} x2={704} y2={440} stroke={GOLD} strokeWidth={2.6} opacity={0.6} />
      <polygon points="334,440 226,468 244,492 354,454" fill="rgba(143,180,255,0.26)" stroke={BLUE} strokeWidth={2} opacity={0.5 + 0.4 * p} />
      <line x1={334} y1={440} x2={334} y2={176} stroke={CREAM} strokeWidth={8} strokeLinecap="round" />
      <circle cx={334} cy={440} r={10} fill={GOLD2} />
      <line x1={334} y1={176} x2={sx} y2={sy} stroke={GOLD} strokeWidth={1.6} strokeDasharray="4 8" opacity={0.45} />
      <Label x={300} y={486} size={18} c={BLUE} anchor="end">SHADOW</Label>
    </g>
  );
};

// 7. Tush payti: soya quyoshdan teskari tomonga
export const SunStickNoon: React.FC<A> = ({n}) => {
  const p = ease(prog(n, 4, 70));
  const sx = 400, sy = 96;
  return (
    <g>
      <path d="M100,440 A300,330 0 0 1 660,440" fill="none" stroke={GOLD} strokeWidth={2.4} opacity={0.3} strokeDasharray="2 12" />
      <path d="M100,440 A300,330 0 0 1 660,440" fill="none" stroke={GOLD2} strokeWidth={5} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - (0.35 + 0.3 * p)} />
      <g transform={`translate(${sx},${sy})`}>
        <circle r={70} fill="rgba(247,212,136,0.14)" />
        {Array.from({length: 12}, (_, i) => (
          <line key={i} x1={0} y1={-44} x2={0} y2={-62} stroke={GOLD2} strokeWidth={5} strokeLinecap="round" transform={`rotate(${i * 30 + n * 0.8})`} />
        ))}
        <circle r={28} fill={GOLD2} />
      </g>
      <line x1={56} y1={440} x2={704} y2={440} stroke={GOLD} strokeWidth={2.6} opacity={0.6} />
      <line x1={400} y1={440} x2={400} y2={182} stroke={CREAM} strokeWidth={8} strokeLinecap="round" />
      <circle cx={400} cy={440} r={10} fill={GOLD2} />
      {/* tushdagi qisqa soya — quyoshdan teskari (janubga quyosh → soya shimolga) */}
      <polygon points="390,444 366,496 380,504 412,450" fill="rgba(143,180,255,0.32)" stroke={BLUE} strokeWidth={2} opacity={0.55 + 0.4 * p} />
      <line x1={400} y1={182} x2={sx} y2={sy} stroke={GOLD} strokeWidth={1.8} strokeDasharray="4 8" opacity={0.5} />
      <Label x={388} y={500} size={22} c={BLUE}>N</Label>
    </g>
  );
};

// 8. Tayoq soyasi — shimolni ko'rsatadi
export const SunMiddayShadow: React.FC<A> = ({n}) => {
  const p = ease(prog(n, 4, 64));
  const glow = 0.55 + 0.3 * Math.sin(n / 14);
  return (
    <g>
      <ellipse cx={380} cy={392} rx={292} ry={104} fill="rgba(12,24,62,0.9)" stroke={GOLD} strokeWidth={2} opacity={0.8} />
      <ellipse cx={380} cy={392} rx={220} ry={74} fill="none" stroke={GOLD} strokeWidth={1} strokeDasharray="2 10" opacity={0.4} />
      {/* cardinal directions */}
      {([
        ['N', 380, 282],
        ['S', 380, 506],
        ['E', 682, 400],
        ['W', 78, 400],
      ] as Array<[string, number, number]>).map(([L, x, y], i) => (
        <text key={L} x={x} y={y} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={700} fontSize={i === 0 ? 40 : 28} fill={i === 0 ? GOLD2 : 'rgba(245,236,216,0.6)'} opacity={i === 0 ? glow : 0.8}>
          {L}
        </text>
      ))}
      {/* tayoq va soya */}
      <line x1={380} y1={392} x2={380} y2={168} stroke={CREAM} strokeWidth={9} strokeLinecap="round" />
      <circle cx={380} cy={392} r={11} fill={GOLD2} />
      <ArrowLine x1={380} y1={392} x2={380} y2={300} c={BLUE} w={9} p={p} head={22} />
      <circle cx={380} cy={392} r={26} fill={GOLD2} opacity={0.16 + 0.14 * glow} />
      {/* quyosh — janub tomonda (yuqorida emas, pastda ko'rinmasin): kichik belgi */}
      <g transform={`translate(574,168)`}>
        {Array.from({length: 10}, (_, i) => (
          <line key={i} x1={0} y1={-30} x2={0} y2={-44} stroke={GOLD2} strokeWidth={4} strokeLinecap="round" transform={`rotate(${i * 36 + n * 0.7})`} />
        ))}
        <circle r={19} fill={GOLD2} />
      </g>
      <Label x={574} y={226} size={18} c={GOLD2}>SUN · SOUTH</Label>
    </g>
  );
};

// 9. Yulduz izlari (qutb atrofida aylanish)
export const StarField: React.FC<A> = ({n}) => {
  const cx = 310, cy = 214;
  return (
    <g>
      <circle cx={cx} cy={cy} r={252} fill="rgba(8,14,40,0.5)" stroke={BLUE} strokeWidth={1.2} strokeDasharray="2 10" opacity={0.5} />
      <g transform={`rotate(${n * 0.28} ${cx} ${cy})`}>
        {Array.from({length: 52}, (_, i) => {
          const r = 26 + ((i * 47) % 226);
          const a0 = ((i * 137) % 360) * (Math.PI / 180);
          const len = 0.35 + (r / 230) * 0.95;
          const x1 = cx + Math.cos(a0) * r, y1 = cy + Math.sin(a0) * r;
          const x2 = cx + Math.cos(a0 + len) * r, y2 = cy + Math.sin(a0 + len) * r;
          const col = i % 5 === 0 ? BLUE : i % 7 === 0 ? GOLD2 : CREAM;
          return <path key={i} d={`M${x1.toFixed(1)},${y1.toFixed(1)} A${r},${r} 0 0 1 ${x2.toFixed(1)},${y2.toFixed(1)}`} fill="none" stroke={col} strokeWidth={i % 6 === 0 ? 3 : 1.6} strokeLinecap="round" opacity={0.3 + 0.35 * Math.abs(Math.sin(n / 30 + i))} />;
        })}
        <Star8 x={cx} y={cy} r={11} c={GOLD2} o={0.95} rot={n} />
      </g>
      {[[600, 96], [666, 300], [580, 440], [90, 80], [120, 420]].map(([x, y], i) => (
        <Star8 key={i} x={x} y={y} r={7 + (i % 3) * 3} c={i % 2 ? BLUE : GOLD2} o={0.4 + 0.35 * Math.sin(n / 18 + i)} rot={n * 0.4 + i * 17} />
      ))}
      <Label x={600} y={492} size={20} c={BLUE}>CIRCUMPOLAR TRAILS</Label>
    </g>
  );
};

// 10. Polaris — Katta Ayiq yordamida shimol
export const Polaris: React.FC<A> = ({n}) => {
  const dip: Array<[number, number]> = [
    [128, 356], [122, 420], [190, 430], [198, 366], // kosacha: Dubhe, Merak, Phecda, Megrez
    [256, 346], [312, 372], [368, 396], // dastasi
  ];
  const links: Array<[number, number]> = [
    [0, 1], [1, 2], [2, 3], [3, 0], [3, 4], [4, 5], [5, 6],
  ];
  const pol = {x: 150, y: 196};
  const p = ease(prog(n, 10, 50));
  const cas: Array<[number, number]> = [
    [470, 150], [520, 232], [572, 166], [628, 240], [686, 158],
  ];
  return (
    <g>
      {links.map(([a, b], i) => (
        <line key={i} x1={dip[a][0]} y1={dip[a][1]} x2={dip[b][0]} y2={dip[b][1]} stroke={BLUE} strokeWidth={2} opacity={0.5} />
      ))}
      {cas.slice(1).map(([x, y], i) => (
        <line key={i} x1={cas[i][0]} y1={cas[i][1]} x2={x} y2={y} stroke={BLUE} strokeWidth={2} opacity={0.4} />
      ))}
      {dip.map(([x, y], i) => (
        <Star8 key={i} x={x} y={y} r={i < 4 ? 11 : 9} c={CREAM} o={0.75 + 0.2 * Math.sin(n / 15 + i)} rot={n * 0.3 + i * 11} />
      ))}
      {cas.map(([x, y], i) => (
        <Star8 key={i} x={x} y={y} r={8} c={CREAM} o={0.6 + 0.25 * Math.sin(n / 17 + i)} rot={n * 0.25 + i * 9} />
      ))}
      {/* pointer line: Merak(1) -> Dubhe(0) -> Polaris */}
      <line x1={dip[1][0]} y1={dip[1][1]} x2={dip[0][0] + (pol.x - dip[0][0]) * p} y2={dip[0][1] + (pol.y - dip[0][1]) * p} stroke={GOLD2} strokeWidth={3} strokeDasharray="8 8" opacity={0.85} />
      <circle cx={pol.x} cy={pol.y} r={34} fill={GOLD2} opacity={0.14 + 0.08 * Math.sin(n / 12)} />
      <Star8 x={pol.x} y={pol.y} r={20 + 3 * Math.sin(n / 10)} c={GOLD2} o={1} rot={n * 0.5} />
      <Label x={pol.x} y={pol.y - 44} size={22}>POLARIS</Label>
      <Label x={266} y={488} size={19} c={BLUE}>THE BIG DIPPER</Label>
      <Label x={578} y={300} size={19} c={BLUE}>CASSIOPEIA</Label>
      <line x1={pol.x} y1={pol.y + 30} x2={pol.x} y2={430} stroke={GOLD2} strokeWidth={2} strokeDasharray="2 9" opacity={0.55} />
      <Label x={pol.x} y={462} size={26}>NORTH</Label>
    </g>
  );
};

// 11. Janubiy Xoch
export const Crux: React.FC<A> = ({n}) => {
  const p = ease(prog(n, 8, 54));
  const stars: Array<[number, number, number]> = [
    [372, 112, 15], [398, 420, 13], [286, 268, 11], [476, 300, 11], [360, 232, 6],
  ];
  return (
    <g>
      <line x1={372} y1={112} x2={398} y2={420} stroke={GOLD} strokeWidth={2.4} opacity={0.6} />
      <line x1={286} y1={268} x2={476} y2={300} stroke={GOLD} strokeWidth={2.4} opacity={0.6} />
      {stars.map(([x, y, r], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={r + 16} fill={BLUE} opacity={0.1 + 0.05 * Math.sin(n / 14 + i)} />
          <Star8 x={x} y={y} r={r + 2 * Math.sin(n / 11 + i)} c={i === 0 ? CREAM : BLUE} o={0.95} rot={n * 0.4 + i * 23} />
        </g>
      ))}
      {/* pointer stars (Centaurus) */}
      <Star8 x={118} y={334} r={9} c={CREAM} o={0.8} rot={n * 0.3} />
      <Star8 x={158} y={296} r={9} c={CREAM} o={0.8} rot={n * 0.3 + 20} />
      <line x1={158} y1={296} x2={372} y2={112} stroke={BLUE} strokeWidth={1.6} strokeDasharray="4 8" opacity={0.5} />
      {/* south pole direction: through top->bottom */}
      <line x1={398} y1={420} x2={398 + (430 - 420) * 0.4 * p + 40 * p} y2={420 + 70 * p} stroke={GOLD2} strokeWidth={2.6} strokeDasharray="8 8" opacity={0.8} />
      <circle cx={438} cy={490} r={20} fill="none" stroke={GOLD2} strokeWidth={2.4} opacity={p} />
      <line x1={420} y1={490} x2={456} y2={490} stroke={GOLD2} strokeWidth={2} opacity={p} />
      <line x1={438} y1={472} x2={438} y2={508} stroke={GOLD2} strokeWidth={2} opacity={p} />
      <Label x={596} y={480} size={24}>SOUTH</Label>
      <Label x={372} y={76} size={18} c={BLUE}>CRUX</Label>
    </g>
  );
};

// 12. Shimol ma'lum — Makkaga yo'nalish (birinchi taxminlar)
export const Bearing: React.FC<A> = ({n}) => {
  const p = ease(prog(n, 8, 64));
  const cx = 300, cy = 310, r = 186;
  const [ax, ay] = polar(cx, cy, r, 40); // sayohatchi nuqtasi
  const [bx, by] = polar(cx, cy, r, 332); // Kaaba nuqtasi
  const qx = (ax + bx) / 2 + 46, qy = (ay + by) / 2 - 28;
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#0B1840" stroke={GOLD} strokeWidth={2.4} />
      {[0.4, 0.72, 1].map((k, i) => (
        <ellipse key={i} cx={cx} cy={cy} rx={r * k} ry={r} fill="none" stroke={GOLD} strokeWidth={1} opacity={0.3} transform={`rotate(${i * 24 - 14} ${cx} ${cy})`} />
      ))}
      {[-0.55, 0, 0.55].map((k, i) => (
        <ellipse key={i} cx={cx} cy={cy + k * r} rx={r * Math.sqrt(1 - k * k)} ry={r * 0.08} fill="none" stroke={GOLD} strokeWidth={1} opacity={0.3} />
      ))}
      {/* great-circle path A -> B */}
      <path d={`M${ax.toFixed(1)},${ay.toFixed(1)} Q${qx.toFixed(1)},${qy.toFixed(1)} ${bx.toFixed(1)},${by.toFixed(1)}`} fill="none" stroke={GOLD2} strokeWidth={4.5} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
      {/* north arrow at A */}
      <ArrowLine x1={ax} y1={ay} x2={ax + 4} y2={ay - 92} c={BLUE} w={4.5} p={1} />
      <Label x={ax + 30} y={ay - 96} size={20} c={BLUE}>N</Label>
      <circle cx={ax} cy={ay} r={15} fill={GOLD2} />
      <Person x={ax} y={ay + 4} s={0.5} c={INK} />
      <circle cx={bx} cy={by} r={30} fill={GOLD2} opacity={0.18 + 0.08 * Math.sin(n / 12)} />
      <KaabaMini x={bx} y={by + 6} s={0.42} />
      <Label x={bx} y={by - 46} size={20}>KAABA</Label>
      <Star8 x={640} y={110} r={9} c={BLUE} o={0.8} rot={n * 0.4} />
      <Star8 x={678} y={400} r={7} c={GOLD} o={0.6} rot={n * 0.3} />
      <Label x={620} y={470} size={20} c={BLUE}>FIRST ESTIMATE</Label>
    </g>
  );
};

// 13. Astrolyabiya
export const Astrolabe: React.FC<A> = ({n}) => {
  const cx = 380, cy = 292, r = 196;
  const rot = n * 0.35;
  return (
    <g>
      <circle cx={cx} cy={52} r={22} fill="none" stroke={GOLD} strokeWidth={5} />
      <rect x={cx - 7} y={68} width={14} height={32} rx={3} fill={GOLD} />
      <circle cx={cx} cy={cy} r={r} fill="#0A1538" stroke={GOLD} strokeWidth={5} />
      <circle cx={cx} cy={cy} r={r - 16} fill="none" stroke={GOLD} strokeWidth={1.4} opacity={0.7} />
      {Array.from({length: 72}, (_, i) => {
        const a = (i * 5 * Math.PI) / 180;
        const l = i % 9 === 0 ? 16 : i % 3 === 0 ? 10 : 5;
        return <line key={i} x1={cx + Math.sin(a) * (r - 4)} y1={cy - Math.cos(a) * (r - 4)} x2={cx + Math.sin(a) * (r - 4 - l)} y2={cy - Math.cos(a) * (r - 4 - l)} stroke={GOLD} strokeWidth={i % 9 === 0 ? 2.6 : 1.2} opacity={0.75} />;
      })}
      {/* rete */}
      <g transform={`rotate(${rot} ${cx} ${cy})`}>
        <circle cx={cx} cy={cy} r={r * 0.74} fill="none" stroke={GOLD2} strokeWidth={2.6} strokeDasharray="46 12 8 12" opacity={0.85} />
        <circle cx={cx + 36} cy={cy - 22} r={r * 0.44} fill="none" stroke={BLUE} strokeWidth={2.4} opacity={0.75} />
        {Array.from({length: 9}, (_, i) => {
          const a = (i / 9) * Math.PI * 2;
          const rr = r * (0.5 + 0.26 * ((i * 37) % 10) / 10);
          const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr;
          const tx = cx + Math.cos(a + 0.32) * (rr - 36), ty = cy + Math.sin(a + 0.32) * (rr - 36);
          return (
            <g key={i}>
              <path d={`M${x.toFixed(1)},${y.toFixed(1)} Q${(x + 18).toFixed(1)},${(y - 22).toFixed(1)} ${tx.toFixed(1)},${ty.toFixed(1)}`} fill="none" stroke={GOLD} strokeWidth={3} />
              <circle cx={tx.toFixed(1)} cy={ty.toFixed(1)} r={6} fill={GOLD2} />
            </g>
          );
        })}
      </g>
      {/* alidade */}
      <g transform={`rotate(${-n * 0.6 + 28} ${cx} ${cy})`}>
        <rect x={cx - r + 24} y={cy - 4} width={2 * r - 48} height={8} rx={4} fill={CREAM} opacity={0.6} />
        <circle cx={cx - r + 28} cy={cy} r={6} fill={GOLD2} />
        <circle cx={cx + r - 28} cy={cy} r={6} fill={GOLD2} />
      </g>
      <circle cx={cx} cy={cy} r={13} fill={GOLD} stroke={INK} strokeWidth={3} />
      <Star8 x={680} y={100} r={9} c={BLUE} o={0.75} rot={n * 0.4} />
      <Star8 x={80} y={430} r={8} c={GOLD} o={0.6} rot={-n * 0.3} />
    </g>
  );
};

// 14. Astronomlar: jadvallar, kvadrant
export const Observatory: React.FC<A> = ({n}) => {
  const rows: Array<[string, string, string]> = [
    ['GHAZNI', '33°33′ N', '68°25′ E'],
    ['BAGHDAD', '33°19′ N', '44°22′ E'],
    ['CAIRO', '30°02′ N', '31°14′ E'],
    ['SAMARKAND', '39°39′ N', '66°58′ E'],
    ['CORDOVA', '37°53′ N', '4°46′ W'],
  ];
  return (
    <g>
      <rect x={36} y={48} width={470} height={330} rx={18} fill="rgba(8,14,40,0.86)" stroke={GOLD} strokeWidth={2.6} />
      <rect x={50} y={62} width={442} height={302} rx={12} fill="none" stroke={GOLD} strokeWidth={1} strokeDasharray="4 8" opacity={0.6} />
      <Label x={261} y={104} size={22}>TABLES OF DIRECTIONS</Label>
      <line x1={66} y1={120} x2={476} y2={120} stroke={GOLD} strokeWidth={1.6} opacity={0.6} />
      {['CITY', 'LAT', 'LON'].map((h, i) => (
        <Label key={h} x={[116, 296, 414][i]} y={148} size={16} c={BLUE} ls={2}>{h}</Label>
      ))}
      {rows.map(([city, lat, lon], i) => {
        const a = ease(prog(n, 6 + i * 6, 20 + i * 6));
        return (
          <g key={city} opacity={a} transform={`translate(${(1 - a) * -16},0)`}>
            <text x={72} y={186 + i * 38} fontFamily="Inter, sans-serif" fontWeight={700} fontSize={20} fill={CREAM} letterSpacing={1.5}>{city}</text>
            <text x={296} y={186 + i * 38} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={600} fontSize={19} fill={GOLD2}>{lat}</text>
            <text x={414} y={186 + i * 38} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={600} fontSize={19} fill={GOLD2}>{lon}</text>
          </g>
        );
      })}
      {/* kvadrant */}
      <g transform="translate(560,360)">
        <path d="M0,80 A150,150 0 0 0 150,-70 L0,-70 Z" fill="rgba(8,14,40,0.86)" stroke={GOLD} strokeWidth={2.6} />
        {Array.from({length: 10}, (_, i) => {
          const a = ((90 - i * 9) * Math.PI) / 180;
          return <line key={i} x1={0} y1={-70} x2={Math.cos(a) * (i % 3 === 0 ? 118 : 132)} y2={-70 + Math.sin(a) * (i % 3 === 0 ? 118 : 132)} stroke={GOLD} strokeWidth={i % 3 === 0 ? 2.4 : 1.2} opacity={0.7} />;
        })}
        <line x1={0} y1={-70} x2={62} y2={58} stroke={GOLD2} strokeWidth={3} strokeDasharray="5 6" transform={`rotate(${Math.sin(n / 30) * 6} 0 -70)`} />
        <circle cx={0} cy={-70} r={8} fill={GOLD2} />
      </g>
    </g>
  );
};

// 15. Al-Biruni: sferik trigonometriya
export const Biruni: React.FC<A> = ({n}) => {
  const p = ease(prog(n, 8, 60));
  const cx = 300, cy = 300, r = 148;
  const [ax, ay] = polar(cx, cy, r, 318);
  const [bx, by] = polar(cx, cy, r, 28);
  // tangent at A (perpendicular to OA) direction: rotate radial by 90°
  const ux = (ax - cx) / r, uy = (ay - cy) / r;
  const tx = -uy, ty = ux;
  const t1x = ax - tx * 90, t1y = ay - ty * 90;
  const t2x = ax + tx * 110, t2y = ay + ty * 110;
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#0B1840" stroke={GOLD} strokeWidth={2.6} />
      <ellipse cx={cx} cy={cy} rx={r * 0.45} ry={r} fill="none" stroke={GOLD} strokeWidth={1} opacity={0.35} />
      <line x1={cx} y1={cy} x2={ax} y2={ay} stroke={GOLD} strokeWidth={1.4} strokeDasharray="4 7" opacity={0.6} />
      <line x1={cx} y1={cy} x2={bx} y2={by} stroke={GOLD} strokeWidth={1.4} strokeDasharray="4 7" opacity={0.6} />
      {/* tangent (local horizon at A) */}
      <line x1={t1x} y1={t1y} x2={t2x} y2={t2y} stroke={BLUE} strokeWidth={2.6} opacity={0.8} />
      {/* chord A -> B */}
      <line x1={ax} y1={ay} x2={ax + (bx - ax) * p} y2={ay + (by - ay) * p} stroke={GOLD2} strokeWidth={4.5} strokeLinecap="round" />
      <circle cx={ax} cy={ay} r={12} fill={GOLD2} />
      <circle cx={bx} cy={by} r={10} fill={GOLD2} />
      <circle cx={cx} cy={cy} r={6} fill={GOLD} />
      <Label x={ax - 30} y={ay - 16} size={24} c={CREAM} ls={0}>A</Label>
      <Label x={bx + 28} y={by + 8} size={24} c={CREAM} ls={0}>B</Label>
      <Label x={cx - 22} y={cy + 28} size={20} c={GOLD} ls={0}>O</Label>
      <Label x={t2x - 66} y={t2y + 30} size={15} c={BLUE} ls={1}>HORIZON</Label>
      {/* q angle label */}
      <Label x={(ax + bx) / 2 + 78} y={(ay + by) / 2 + 44} size={30} ls={0}>q</Label>
      <Label x={250} y={496} size={22} c={GOLD2}>GHAZNI · KAABA</Label>
      <Label x={640} y={110} size={22} c={BLUE}>≈ 1000 CE</Label>
      <Star8 x={660} y={430} r={10} c={BLUE} o={0.75} rot={n * 0.4} />
      <Star8 x={70} y={90} r={8} c={GOLD} o={0.6} rot={-n * 0.3} />
    </g>
  );
};

// 16. Katta aylana yoyi
export const GreatCircle: React.FC<A> = ({n}) => {
  const p = ease(prog(n, 8, 64));
  const cx = 380, cy = 262, r = 180;
  const [ax, ay] = polar(cx, cy, r * 0.92, 145);
  const [bx, by] = polar(cx, cy, r * 0.92, 55);
  return (
    <g>
      <circle cx={cx} cy={cy} r={r + 26} fill="none" stroke={BLUE} strokeWidth={1.2} strokeDasharray="2 10" opacity={0.5} />
      <circle cx={cx} cy={cy} r={r} fill="#0B1840" stroke={GOLD} strokeWidth={2.6} />
      {[0.36, 0.7, 1].map((k, i) => (
        <ellipse key={i} cx={cx} cy={cy} rx={r * k} ry={r} fill="none" stroke={GOLD} strokeWidth={1} opacity={0.3} transform={`rotate(${i * 28 - 16} ${cx} ${cy})`} />
      ))}
      {[-0.55, 0, 0.55].map((k, i) => (
        <ellipse key={i} cx={cx} cy={cy + k * r} rx={r * Math.sqrt(1 - k * k)} ry={r * 0.08} fill="none" stroke={GOLD} strokeWidth={1} opacity={0.3} />
      ))}
      {/* yoyning "qutb" nuqtasi va katta aylana tekisligi */}
      <ellipse cx={cx} cy={cy} rx={r} ry={r * 0.34} fill="none" stroke={BLUE} strokeWidth={2} opacity={0.55} transform={`rotate(-26 ${cx} ${cy})`} />
      <path d={`M${ax.toFixed(1)},${ay.toFixed(1)} Q${(cx + 10).toFixed(1)},${(cy - r * 1.02).toFixed(1)} ${bx.toFixed(1)},${by.toFixed(1)}`} fill="none" stroke={GOLD2} strokeWidth={5.5} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
      <circle cx={ax} cy={ay} r={11} fill={GOLD2} />
      <circle cx={bx} cy={by} r={11} fill={GOLD2} />
      <Label x={ax + 28} y={ay + 40} size={22} c={CREAM} ls={0}>A</Label>
      <Label x={bx + 28} y={by - 22} size={22} c={CREAM} ls={0}>B</Label>
      <Label x={380} y={494} size={24} c={BLUE}>GREAT-CIRCLE ARC</Label>
    </g>
  );
};

// 17. Yassi xarita vs globus
export const FlatVsGlobe: React.FC<A> = ({n}) => {
  const p = ease(prog(n, 8, 60));
  return (
    <g>
      {[36, 400].map((x, i) => (
        <rect key={i} x={x} y={48} width={324} height={396} rx={18} fill="rgba(8,14,40,0.82)" stroke={GOLD} strokeWidth={2.4} />
      ))}
      {/* FLAT MAP */}
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} opacity={0.28}>
          <line x1={62} y1={110 + i * 62} x2={334} y2={110 + i * 62} stroke={GOLD} strokeWidth={1} />
          <line x1={62 + i * 62} y1={84} x2={62 + i * 62} y2={382} stroke={GOLD} strokeWidth={1} />
        </g>
      ))}
      <polyline points="110,344 206,290 262,214 318,132" fill="none" stroke={GOLD2} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1" pathLength={1} strokeDashoffset={1 - p} opacity={0.95} />
      <line x1={110} y1={344} x2={318} y2={132} stroke={ROSE} strokeWidth={2.4} strokeDasharray="5 7" opacity={0.8} />
      <circle cx={110} cy={344} r={9} fill={GOLD2} />
      <circle cx={318} cy={132} r={9} fill={GOLD2} />
      <Label x={198} y={420} size={19}>FLAT MAP</Label>
      <Label x={198} y={78} size={15} c={ROSE} ls={1}>“LOOKS BENT”</Label>
      {/* GLOBE */}
      <circle cx={562} cy={252} r={108} fill="#0B1840" stroke={GOLD} strokeWidth={2.4} />
      <ellipse cx={562} cy={252} rx={40} ry={108} fill="none" stroke={GOLD} strokeWidth={1} opacity={0.35} />
      <ellipse cx={562} cy={252} rx={108} ry={34} fill="none" stroke={GOLD} strokeWidth={1} opacity={0.35} />
      <path d="M496,318 Q562,160 640,196" fill="none" stroke={GOLD2} strokeWidth={5} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
      <circle cx={496} cy={318} r={9} fill={GOLD2} />
      <circle cx={640} cy={196} r={9} fill={GOLD2} />
      <Label x={562} y={420} size={19}>GLOBE</Label>
      <Label x={562} y={78} size={15} c={TEAL} ls={1}>ONE ARC</Label>
      <Label x={380} y={492} size={19} c={BLUE}>JAKARTA → MECCA</Label>
    </g>
  );
};

// 18. Qibla — yoyning azimuti (gradus)
export const BearingAngle: React.FC<A> = ({n}) => {
  const cx = 380, cy = 276, r = 172;
  const bearing = 58;
  const p = ease(prog(n, 10, 64));
  const cur = bearing * p;
  const [kx, ky] = polar(cx, cy, r * 0.82, cur);
  return (
    <g>
      <Dial cx={cx} cy={cy} r={r} angle={cur} p={1} />
      <path d={arcPath(cx, cy, r * 0.56, 0, Math.max(0.01, cur))} fill="none" stroke={GOLD2} strokeWidth={6} strokeLinecap="round" />
      <Label x={cx + 108} y={cy - 66} size={34} ls={0} o={p}>{Math.round(cur)}°</Label>
      <Label x={cx + 138} y={cy - 30} size={17} c={BLUE} ls={2} o={p}>BEARING</Label>
      <KaabaMini x={kx} y={ky} s={0.42} />
      <Label x={cx} y={cy + r + 62} size={18} c={BLUE}>ANGLE FROM NORTH TO THE ARC</Label>
      <Star8 x={84} y={100} r={9} c={BLUE} o={0.7} rot={n * 0.4} />
      <Star8 x={682} y={430} r={8} c={GOLD} o={0.6} rot={-n * 0.3} />
    </g>
  );
};

// 19. Ikki shahar — ikki xil yo'nalish
export const TwoCities: React.FC<A> = ({n}) => {
  const p = ease(prog(n, 8, 58));
  return (
    <g>
      <KaabaMini x={380} y={104} s={0.62} />
      <circle cx={380} cy={72} r={44} fill={GOLD2} opacity={0.12 + 0.06 * Math.sin(n / 12)} />
      <line x1={236} y1={150} x2={300} y2={150} stroke={GOLD} strokeWidth={1.6} strokeDasharray="4 7" opacity={0.6} />
      <line x1={460} y1={150} x2={524} y2={150} stroke={GOLD} strokeWidth={1.6} strokeDasharray="4 7" opacity={0.6} />
      <Dial cx={186} cy={306} r={126} angle={58 * p} label="NEW YORK · 58°" />
      <Dial cx={574} cy={306} r={126} angle={295 * p} label="JAKARTA · 295°" />
      <Label x={380} y={490} size={18} c={BLUE}>SAME KAABA · ALMOST OPPOSITE BEARINGS</Label>
      <Star8 x={380} y={300} r={12} c={BLUE} o={0.7} rot={n * 0.4} />
    </g>
  );
};

// 20. Deyarli orqama-orqa
export const Opposite: React.FC<A> = ({n}) => {
  const cx = 380, cy = 264, r = 166;
  const p = ease(prog(n, 6, 50));
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#0B1840" stroke={GOLD} strokeWidth={2.6} />
      <ellipse cx={cx} cy={cy} rx={r * 0.42} ry={r} fill="none" stroke={GOLD} strokeWidth={1} opacity={0.35} />
      <ellipse cx={cx} cy={cy} rx={r} ry={r * 0.3} fill="none" stroke={GOLD} strokeWidth={1} opacity={0.35} />
      <KaabaMini x={380} y={cy + 4} s={0.62} />
      <circle cx={380} cy={cy} r={52} fill="none" stroke={GOLD2} strokeWidth={1.6} strokeDasharray="4 8" opacity={0.5} />
      {/* A — tepada, pastga qarab */}
      <Person x={380} y={84} s={0.78} c={CREAM} />
      <ArrowLine x1={380} y1={128} x2={380} y2={128 + 50 * p} c={GOLD2} w={6} p={p} head={18} />
      {/* B — pastda, tepaga qarab */}
      <g transform="translate(380,452) scale(1,-1)">
        <Person x={0} y={0} s={0.78} c={BLUE} />
      </g>
      <ArrowLine x1={380} y1={410} x2={380} y2={410 - 50 * p} c={BLUE} w={6} p={p} head={18} />
      <Label x={270} y={92} size={24} c={CREAM} ls={0}>A</Label>
      <Label x={270} y={462} size={24} c={BLUE} ls={0}>B</Label>
      <Star8 x={92} y={110} r={9} c={BLUE} o={0.7} rot={n * 0.4} />
      <Star8 x={684} y={420} r={8} c={GOLD} o={0.6} rot={-n * 0.3} />
    </g>
  );
};

// 21. Ikki koordinata → bir burchak
export const Equation: React.FC<A> = ({n}) => {
  const s1 = ease(prog(n, 4, 20)), s2 = ease(prog(n, 14, 30)), s3 = ease(prog(n, 26, 44)), s4 = ease(prog(n, 40, 58));
  return (
    <g>
      {[
        {y: 176, t: 'A · φ₁, λ₁', c: GOLD2},
        {y: 282, t: 'B · φ₂, λ₂', c: BLUE},
      ].map(({y, t, c}, i) => (
        <g key={i} opacity={i === 0 ? s1 : s2} transform={`translate(${(1 - (i === 0 ? s1 : s2)) * -18},0)`}>
          <rect x={30} y={y - 36} width={232} height={72} rx={36} fill="rgba(8,14,40,0.85)" stroke={c} strokeWidth={2.6} />
          <circle cx={72} cy={y} r={13} fill="none" stroke={c} strokeWidth={2.4} />
          <line x1={72} y1={y - 22} x2={72} y2={y + 22} stroke={c} strokeWidth={2.4} />
          <line x1={50} y1={y} x2={94} y2={y} stroke={c} strokeWidth={2.4} />
          <text x={108} y={y + 9} fontFamily="Inter, sans-serif" fontWeight={700} fontSize={25} fill={CREAM}>{t}</text>
        </g>
      ))}
      <ArrowLine x1={280} y1={229} x2={368} y2={229} c={GOLD} w={4} p={s2} o={0.9} />
      <g opacity={s3}>
        <circle cx={442} cy={229} r={66} fill="rgba(8,14,40,0.9)" stroke={GOLD2} strokeWidth={4} />
        <circle cx={442} cy={229} r={78} fill="none" stroke={GOLD2} strokeWidth={1.6} strokeDasharray="3 9" opacity={0.6} />
        <text x={442} y={252} textAnchor="middle" fontFamily="'Playfair Display', serif" fontWeight={700} fontSize={74} fill={GOLD2}>θ</text>
      </g>
      <ArrowLine x1={524} y1={229} x2={606} y2={229} c={GOLD} w={4} p={s4} o={0.9} />
      <g opacity={s4}>
        <Dial cx={676} cy={229} r={78} angle={58 * s4} p={s4} />
      </g>
      <Label x={140} y={384} size={20} c={BLUE}>TWO COORDINATES</Label>
      <Label x={442} y={384} size={20} c={GOLD2}>ONE EQUATION</Label>
      <Label x={670} y={384} size={20} c={GOLD2}>ONE DIRECTION</Label>
    </g>
  );
};

// 22. Asboblar: astrolyabiya, kompas, qibla gulchambari
export const Instruments: React.FC<A> = ({n}) => {
  const tiles = ['ASTROLABE', 'COMPASS', 'QIBLA ROSE'];
  return (
    <g>
      {tiles.map((t, i) => {
        const a = ease(prog(n, 4 + i * 8, 22 + i * 8));
        const x = 32 + i * 238;
        return (
          <g key={t} opacity={a} transform={`translate(0,${(1 - a) * 20})`}>
            <rect x={x} y={84} width={220} height={316} rx={20} fill="rgba(8,14,40,0.82)" stroke={GOLD} strokeWidth={2.4} />
            <Label x={x + 110} y={376} size={19} ls={2}>{t}</Label>
            {i === 0 && (
              <g transform={`translate(${x + 110},216)`}>
                <circle r={76} fill="none" stroke={GOLD2} strokeWidth={4} />
                <circle r={56} fill="none" stroke={BLUE} strokeWidth={2.4} strokeDasharray="28 8 6 8" transform={`rotate(${n * 0.5})`} />
                <line x1={-76} y1={0} x2={76} y2={0} stroke={CREAM} strokeWidth={4} opacity={0.6} transform={`rotate(${n * 0.8})`} />
                <circle r={9} fill={GOLD} />
                {Array.from({length: 12}, (_, k) => {
                  const p = polar(0, 0, 76, k * 30);
                  return <circle key={k} cx={p[0]} cy={p[1]} r={3} fill={GOLD2} />;
                })}
              </g>
            )}
            {i === 1 && <Dial cx={x + 110} cy={216} r={78} angle={n * 0.6} letters />}
            {i === 2 && (
              <g transform={`translate(${x + 110},216)`}>
                <rect x={-80} y={-80} width={160} height={160} rx={10} fill="rgba(12,24,62,0.9)" stroke={GOLD} strokeWidth={2} />
                {[0, 1, 2].map((k) => (
                  <g key={k} opacity={0.35}><line x1={-80} y1={-40 + k * 40} x2={80} y2={-40 + k * 40} stroke={GOLD} strokeWidth={1} /><line x1={-40 + k * 40} y1={-80} x2={-40 + k * 40} y2={80} stroke={GOLD} strokeWidth={1} /></g>
                ))}
                {Array.from({length: 16}, (_, k) => {
                  const a2 = (k * 22.5 * Math.PI) / 180;
                  const rr = k % 2 ? 22 : k % 4 === 0 ? 62 : 40;
                  return <line key={k} x1={0} y1={0} x2={Math.cos(a2) * rr} y2={Math.sin(a2) * rr} stroke={k % 4 === 0 ? GOLD2 : GOLD} strokeWidth={k % 4 === 0 ? 4 : 2.4} opacity={0.85} transform={`rotate(${n * 0.25})`} />;
                })}
                <circle r={12} fill={INK} stroke={GOLD2} strokeWidth={3} />
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
};

// 23. Mihrab — devordagi ravoq
export const Mihrab: React.FC<A> = ({n}) => {
  const glow = 0.6 + 0.3 * Math.sin(n / 16);
  return (
    <g>
      <rect x={110} y={40} width={540} height={440} rx={8} fill="rgba(9,16,44,0.85)" stroke={GOLD} strokeWidth={2.4} />
      {Array.from({length: 5}, (_, i) => <line key={i} x1={110} y1={120 + i * 78} x2={650} y2={120 + i * 78} stroke={GOLD} strokeWidth={1} opacity={0.16} />)}
      {/* outer frame */}
      <path d="M228,470 V236 Q380,54 532,236 V470 Z" fill="rgba(4,8,24,0.95)" stroke={GOLD} strokeWidth={5} />
      <path d="M252,458 V242 Q380,92 508,242 V458 Z" fill="none" stroke={GOLD2} strokeWidth={2} strokeDasharray="7 9" opacity={0.8} />
      {/* inner niche */}
      <path d="M276,470 V250 Q380,128 484,250 V470 Z" fill="#0A1436" stroke={GOLD} strokeWidth={2} opacity={0.9} />
      {/* lamp */}
      <line x1={380} y1={150} x2={380} y2={250} stroke={GOLD} strokeWidth={2.5} />
      <path d="M352,250 Q380,232 408,250 L400,300 Q380,316 360,300 Z" fill={GOLD2} opacity={0.85} />
      <circle cx={380} cy={282} r={86} fill={GOLD2} opacity={0.1 + 0.06 * glow} />
      {/* steps */}
      <rect x={290} y={438} width={180} height={16} rx={4} fill="rgba(233,180,76,0.35)" />
      <rect x={304} y={458} width={152} height={14} rx={4} fill="rgba(233,180,76,0.22)" />
      {/* side columns */}
      {[150, 610].map((x) => (
        <g key={x}>
          <rect x={x - 12} y={70} width={24} height={410} fill="rgba(233,180,76,0.22)" />
          <rect x={x - 20} y={70} width={40} height={14} rx={4} fill={GOLD} opacity={0.75} />
        </g>
      ))}
      <Label x={380} y={508} size={20} c={GOLD2}>MIHRAB · THE NICHE IN THE WALL</Label>
    </g>
  );
};

// 24. Ikkita mihrab: Quddus → Makka
export const TwoMihrabs: React.FC<A> = ({n}) => {
  const p = ease(prog(n, 14, 54));
  return (
    <g>
      <rect x={50} y={60} width={660} height={400} rx={8} fill="rgba(9,16,44,0.85)" stroke={GOLD} strokeWidth={2.4} />
      <rect x={64} y={74} width={632} height={372} rx={4} fill="none" stroke={GOLD} strokeWidth={1} strokeDasharray="5 9" opacity={0.4} />
      {[0, 1].map((i) => {
        const cx = i === 0 ? 190 : 570;
        const active = i === 1;
        const c = active ? GOLD2 : GOLD;
        return (
          <g key={cx}>
            <path d={`M${cx - 108},436 V244 Q${cx},118 ${cx + 108},244 V436 Z`} fill={active ? '#102350' : '#0C1836'} stroke={c} strokeWidth={active ? 5 : 3.2} />
            <path d={`M${cx - 84},430 V250 Q${cx},160 ${cx + 84},250 V430 Z`} fill="none" stroke={c} strokeWidth={2} strokeDasharray="6 8" opacity={0.6} />
            <circle cx={cx} cy={292} r={56} fill={active ? GOLD2 : GOLD} opacity={active ? 0.13 + 0.05 * Math.sin(n / 14) : 0.07} />
            {/* yo'nalish strelkasi: chap mihrab chapga, o'ng mihrab o'ngga */}
            {active ? (
              <ArrowLine x1={cx - 52} y1={330} x2={cx + 56} y2={330} c={GOLD2} w={5} p={p} head={18} />
            ) : (
              <ArrowLine x1={cx + 52} y1={330} x2={cx - 56} y2={330} c={GOLD} w={4.5} p={p} head={18} />
            )}
            <rect x={cx - 70} y={408} width={140} height={14} rx={4} fill="rgba(233,180,76,0.3)" />
          </g>
        );
      })}
      <Label x={190} y={102} size={20} c={GOLD}>JERUSALEM</Label>
      <Label x={570} y={102} size={20} c={GOLD2}>MECCA</Label>
      <line x1={380} y1={112} x2={380} y2={430} stroke={GOLD} strokeWidth={1.4} strokeDasharray="3 10" opacity={0.5} />
      <Label x={380} y={496} size={20} c={BLUE}>JERUSALEM → MECCA</Label>
    </g>
  );
};

// 25. Masjid al-Qiblatayn — ikki gumbaz
export const Qiblatayn: React.FC<A> = ({n}) => {
  const glow = 0.55 + 0.25 * Math.sin(n / 15);
  return (
    <g>
      <line x1={30} y1={428} x2={730} y2={428} stroke={GOLD} strokeWidth={2.6} opacity={0.6} />
      <rect x={140} y={330} width={480} height={98} fill="rgba(10,18,48,0.95)" stroke={GOLD} strokeWidth={2.6} rx={6} />
      {/* two domes */}
      {[260, 500].map((cx, i) => (
        <g key={cx}>
          <path d={`M${cx - 86},330 Q${cx},222 ${cx + 86},330 Z`} fill="rgba(233,180,76,${i === 0 ? 0.2 : 0.32})" stroke={GOLD} strokeWidth={3} />
          <line x1={cx} y1={222} x2={cx} y2={200} stroke={GOLD2} strokeWidth={3} />
          <Star8 x={cx} y={196} r={9} c={GOLD2} o={glow} rot={n * 0.5} />
        </g>
      ))}
      {/* facade arches = two mihrabs */}
      {[240, 520].map((cx, i) => (
        <path key={cx} d={`M${cx - 34},428 V392 Q${cx},352 ${cx + 34},392 V428 Z`} fill="#0A1436" stroke={i ? GOLD2 : GOLD} strokeWidth={i ? 4 : 2.6} />
      ))}
      {/* minaret */}
      <rect x={92} y={196} width={40} height={232} fill="rgba(10,18,48,0.95)" stroke={GOLD} strokeWidth={2.6} />
      <path d="M84,196 L112,150 L140,196 Z" fill={GOLD} opacity={0.75} />
      <rect x={84} y={244} width={56} height={10} fill={GOLD} opacity={0.6} />
      <Label x={380} y={486} size={21} c={GOLD2}>MASJID AL-QIBLATAYN</Label>
      <Label x={380} y={70} size={18} c={BLUE}>THE MOSQUE OF THE TWO QIBLAS</Label>
    </g>
  );
};

// 26. Bugun: telefon, plitkalar chizig'i, strelka
export const PhoneQibla: React.FC<A> = ({n}) => {
  return (
    <g>
      {/* floor tile lines */}
      {[70, 130, 190].map((y, i) => (
        <line key={i} x1={30} y1={200 + y} x2={330} y2={200 + y} stroke={GOLD} strokeWidth={i === 1 ? 3 : 1.4} opacity={i === 1 ? 0.8 : 0.35} />
      ))}
      <line x1={176} y1={240} x2={176} y2={470} stroke={GOLD2} strokeWidth={4} opacity={0.85} />
      <path d="M148,470 V430 Q176,398 204,430 V470 Z" fill="rgba(4,8,24,0.9)" stroke={GOLD2} strokeWidth={3} />
      <Label x={176} y={222} size={17} c={GOLD2} ls={2}>MIHRAB LINE</Label>
      {/* phone */}
      <g transform="translate(398,248) rotate(6)">
        <rect x={-96} y={-190} width={192} height={384} rx={30} fill="#0B1026" stroke={GOLD} strokeWidth={4} />
        <rect x={-82} y={-172} width={164} height={344} rx={20} fill="#0A1538" stroke={GOLD} strokeWidth={1.4} opacity={0.9} />
        <Dial cx={0} cy={-20} r={66} angle={17 + 4 * Math.sin(n / 22)} letters />
        <text x={0} y={100} textAnchor="middle" fontFamily="'Playfair Display', serif" fontWeight={700} fontSize={46} fill={GOLD2}>17°</text>
        <Label x={0} y={130} size={15} c={BLUE} ls={3}>QIBLA</Label>
        <rect x={-20} y={-184} width={40} height={7} rx={3.5} fill={GOLD} opacity={0.6} />
      </g>
      {/* signal arcs */}
      {[0, 1, 2].map((i) => (
        <path key={i} d={arcPath(590, 248, 70 + i * 30, 40, 140)} fill="none" stroke={BLUE} strokeWidth={3} opacity={0.25 + 0.45 * Math.abs(Math.sin(n / 22 - i * 0.7))} />
      ))}
      <Star8 x={670} y={110} r={9} c={BLUE} o={0.75} rot={n * 0.4} />
      <Star8 x={70} y={90} r={8} c={GOLD} o={0.6} rot={-n * 0.3} />
    </g>
  );
};

// 27. Sfera + ikki nuqta + burchak
export const SphereAngle: React.FC<A> = ({n}) => {
  const cx = 380, cy = 266, r = 170;
  const p = ease(prog(n, 8, 60));
  const [ax, ay] = polar(cx, cy, r, 318);
  const [bx, by] = polar(cx, cy, r, 62);
  const ux = (ax - cx) / r, uy = (ay - cy) / r;
  const dx = bx - ax, dy = by - ay, dl = Math.hypot(dx, dy);
  const n1x = ux, n1y = uy, n2x = dx / dl, n2y = dy / dl;
  const a1 = Math.atan2(n1y, n1x) * (180 / Math.PI), a2 = Math.atan2(n2y, n2x) * (180 / Math.PI);
  const mid = ((a1 + a2) / 2) * (Math.PI / 180);
  const consoleSign = Math.cos(a2 - a1);
  const arcR = 56;
  const sp = Math.sign((a2 - a1 + 540) % 360 - 180);
  const e1 = polar(ax, ay, arcR, sp > 0 ? a1 : a2);
  const e2 = polar(ax, ay, arcR, sp > 0 ? a2 : a1);
  return (
    <g>
      <circle cx={cx} cy={cy} r={r + 24} fill="none" stroke={BLUE} strokeWidth={1.2} strokeDasharray="2 10" opacity={0.45} />
      <circle cx={cx} cy={cy} r={r} fill="#0B1840" stroke={GOLD} strokeWidth={2.6} />
      {[0.38, 0.72, 1].map((k, i) => (
        <ellipse key={i} cx={cx} cy={cy} rx={r * k} ry={r} fill="none" stroke={GOLD} strokeWidth={1} opacity={0.3} transform={`rotate(${i * 26 - 12} ${cx} ${cy})`} />
      ))}
      <ellipse cx={cx} cy={cy} rx={r} ry={r * 0.3} fill="none" stroke={GOLD} strokeWidth={1} opacity={0.3} />
      <line x1={cx} y1={cy} x2={ax} y2={ay} stroke={GOLD} strokeWidth={1.4} strokeDasharray="4 7" opacity={0.6} />
      <line x1={cx} y1={cy} x2={bx} y2={by} stroke={GOLD} strokeWidth={1.4} strokeDasharray="4 7" opacity={0.6} />
      <path d={`M${ax.toFixed(1)},${ay.toFixed(1)} Q${(cx + 20).toFixed(1)},${(cy - r * 1.04).toFixed(1)} ${bx.toFixed(1)},${by.toFixed(1)}`} fill="none" stroke={GOLD2} strokeWidth={5} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
      <line x1={ax} y1={ay} x2={ax + ux * 96} y2={ay + uy * 96} stroke={BLUE} strokeWidth={2.6} opacity={0.85} />
      <path d={`M${e1[0].toFixed(1)},${e1[1].toFixed(1)} A${arcR},${arcR} 0 0 ${sp > 0 ? 1 : 0} ${e2[0].toFixed(1)},${e2[1].toFixed(1)}`} fill="none" stroke={GOLD2} strokeWidth={5} strokeLinecap="round" opacity={p} />
      <Label x={ax + Math.cos(mid) * 86} y={ay + Math.sin(mid) * 86 + 8} size={30} ls={0} o={p}>θ</Label>
      <circle cx={ax} cy={ay} r={11} fill={GOLD2} />
      <circle cx={bx} cy={by} r={11} fill={GOLD2} />
      <Label x={ax - 34} y={ay + 30} size={22} c={CREAM} ls={0}>A</Label>
      <Label x={bx + 32} y={by - 16} size={22} c={CREAM} ls={0}>B</Label>
      <Label x={cx + 26} y={cy + 30} size={18} c={GOLD} ls={0}>O</Label>
      <Label x={380} y={496} size={19} c={BLUE}>SPHERE · TWO POINTS · AN ANGLE</Label>
      <Star8 x={680} y={96} r={8} c={BLUE} o={0.7} rot={n * 0.4} />
      <Star8 x={76} y={430} r={8} c={GOLD} o={0.6} rot={-n * 0.3} />
    </g>
  );
};

// 28. Kosmosdan ko'rinish
export const Space: React.FC<A> = ({n}) => {
  const t = -2.5 + n * 0.004;
  const ex = 190, ey = 470, er = 176;
  const sx = ex + Math.cos(t) * 430, sy = ey + Math.sin(t) * 230;
  const ang = (Math.atan2(Math.cos(t) * 230, -Math.sin(t) * 430) * 180) / Math.PI;
  return (
    <g>
      {[[80, 60, 8], [250, 96, 6], [430, 52, 9], [610, 84, 7], [700, 170, 6], [540, 150, 5], [330, 170, 5], [90, 180, 6]].map(([x, y, r], i) => (
        <Star8 key={i} x={x} y={y} r={r} c={i % 2 ? BLUE : GOLD2} o={0.4 + 0.35 * Math.sin(n / 16 + i * 1.7)} rot={n * 0.4 + i * 13} />
      ))}
      <ellipse cx={ex} cy={ey} rx={430} ry={230} fill="none" stroke={BLUE} strokeWidth={1.6} strokeDasharray="3 10" opacity={0.55} />
      <circle cx={ex} cy={ey} r={er} fill="#0B1840" stroke={GOLD} strokeWidth={2.6} />
      <ellipse cx={ex} cy={ey} rx={er * 0.4} ry={er} fill="none" stroke={GOLD} strokeWidth={1.1} opacity={0.35} />
      <ellipse cx={ex} cy={ey} rx={er} ry={er * 0.32} fill="none" stroke={GOLD} strokeWidth={1.1} opacity={0.35} />
      <ellipse cx={ex} cy={ey} rx={er} ry={er * 0.34} fill="none" stroke={GOLD2} strokeWidth={3} opacity={0.8} transform={`rotate(-30 ${ex} ${ey})`} />
      <circle cx={ex + 150} cy={ey - 86} r={13} fill={GOLD2} />
      <circle cx={ex + 150} cy={ey - 86} r={34} fill={GOLD2} opacity={0.18 + 0.08 * Math.sin(n / 12)} />
      {/* satellite */}
      <g transform={`translate(${sx.toFixed(1)},${sy.toFixed(1)}) rotate(${ang.toFixed(1)})`}>
        <rect x={-16} y={-11} width={32} height={22} rx={4} fill={CREAM} />
        <rect x={-58} y={-9} width={38} height={18} fill="rgba(143,180,255,0.65)" stroke={BLUE} strokeWidth={1.6} />
        <rect x={20} y={-9} width={38} height={18} fill="rgba(143,180,255,0.65)" stroke={BLUE} strokeWidth={1.6} />
      </g>
      <ArrowLine x1={sx} y1={sy} x2={ex + 150} y2={ey - 86} c={GOLD2} w={2.6} p={1} o={0.7} />
      <Label x={430} y={70} size={19} c={BLUE}>ORBIT</Label>
      <Label x={318} y={432} size={19} c={GOLD2}>EARTH</Label>
    </g>
  );
};

// 29. Eng yaxshi harakat: aniq yo'nalish noma'lum bo'lganda
export const BestEffort: React.FC<A> = ({n}) => {
  const cx = 380, cy = 262, r = 158;
  const wob = Math.sin(n / 24) * 10;
  const spread = 26;
  const [bx1, by1] = polar(cx, cy, r * 0.86, 52 - spread);
  const [bx2, by2] = polar(cx, cy, r * 0.86, 52 + spread);
  return (
    <g>
      <Dial cx={cx} cy={cy} r={r} angle={52 + wob} p={1} />
      {/* cone */}
      <path d={`M${cx},${cy} L${bx1.toFixed(1)},${by1.toFixed(1)} A${(r * 0.86).toFixed(1)},${(r * 0.86).toFixed(1)} 0 0 1 ${bx2.toFixed(1)},${by2.toFixed(1)} Z`} fill="rgba(247,212,136,0.2)" />
      <line x1={cx} y1={cy} x2={bx1} y2={by1} stroke={GOLD2} strokeWidth={2.4} strokeDasharray="6 7" opacity={0.8} />
      <line x1={cx} y1={cy} x2={bx2} y2={by2} stroke={GOLD2} strokeWidth={2.4} strokeDasharray="6 7" opacity={0.8} />
      <text x={cx} y={cy + 132} textAnchor="middle" fontFamily="'Playfair Display', serif" fontWeight={700} fontSize={72} fill={GOLD2} opacity={0.9}>?</text>
      <Label x={cx} y={cy + r + 56} size={21}>BEST EFFORT</Label>
      <Label x={cx} y={cy - r - 26} size={17} c={BLUE}>EXACT DIRECTION UNKNOWN</Label>
      <Star8 x={72} y={96} r={8} c={BLUE} o={0.7} rot={n * 0.4} />
      <Star8 x={690} y={420} r={8} c={GOLD} o={0.6} rot={-n * 0.3} />
    </g>
  );
};

// 30. Harakat — ishonch emas
export const EffortCone: React.FC<A> = ({n}) => {
  const ox = 120, oy = 330, tx = 630, ty = 210;
  const base = (Math.atan2(ty - oy, tx - ox) * 180) / Math.PI;
  const spread = 24 + 3 * Math.sin(n / 20);
  const [e1x, e1y] = [ox + Math.cos(((base - spread) * Math.PI) / 180) * 520, oy + Math.sin(((base - spread) * Math.PI) / 180) * 520];
  const [e2x, e2y] = [ox + Math.cos(((base + spread) * Math.PI) / 180) * 520, oy + Math.sin(((base + spread) * Math.PI) / 180) * 520];
  const p = ease(prog(n, 6, 46));
  return (
    <g>
      <path d={`M${ox},${oy} L${e1x.toFixed(1)},${e1y.toFixed(1)} A520,520 0 0 1 ${e2x.toFixed(1)},${e2y.toFixed(1)} Z`} fill="rgba(247,212,136,0.13)" />
      <line x1={ox} y1={oy} x2={e1x} y2={e1y} stroke={GOLD2} strokeWidth={2.4} strokeDasharray="6 8" opacity={0.7} />
      <line x1={ox} y1={oy} x2={e2x} y2={e2y} stroke={GOLD2} strokeWidth={2.4} strokeDasharray="6 8" opacity={0.7} />
      <ArrowLine x1={ox} y1={oy} x2={tx} y2={ty} c={GOLD2} w={8} p={p} head={26} />
      <circle cx={ox} cy={oy} r={14} fill={CREAM} />
      <Person x={ox} y={oy + 4} s={0.7} c={CREAM} />
      <Star8 x={tx} y={ty} r={20} c={GOLD2} o={0.95} rot={n * 0.5} />
      <circle cx={tx} cy={ty} r={40} fill={GOLD2} opacity={0.12 + 0.06 * Math.sin(n / 12)} />
      <Label x={tx} y={ty - 56} size={19}>QIBLA</Label>
      <Label x={320} y={430} size={22}>SINCERE EFFORT</Label>
      <Label x={320} y={462} size={16} c={BLUE} ls={2}>NOT CERTAINTY</Label>
      <Star8 x={690} y={80} r={8} c={BLUE} o={0.7} rot={n * 0.4} />
    </g>
  );
};

// 31. Bir jumla → asrlar ilm-fani
export const SentenceScience: React.FC<A> = ({n}) => {
  const p = ease(prog(n, 4, 56));
  const nodes: Array<{x: number; y: number; t: string}> = [
    {x: 112, y: 128, t: 'ASTRONOMY'},
    {x: 380, y: 112, t: 'GEOGRAPHY'},
    {x: 648, y: 128, t: 'CRAFT'},
  ];
  return (
    <g>
      <path d="M40,330 C150,120 300,380 420,250 S620,120 720,300" fill="none" stroke={GOLD} strokeWidth={4.5} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} opacity={0.9} />
      {nodes.map(({x, y, t}, i) => {
        const a = ease(prog(n, 14 + i * 10, 34 + i * 10));
        return (
          <g key={t} opacity={a} transform={`translate(0,${(1 - a) * 16})`}>
            <circle cx={x} cy={y} r={62} fill="rgba(8,14,40,0.9)" stroke={GOLD} strokeWidth={2.6} />
            {i === 0 && (
              <g transform={`translate(${x},${y})`}>
                <circle r={24} fill="none" stroke={GOLD2} strokeWidth={3} />
                <ellipse rx={46} ry={15} fill="none" stroke={BLUE} strokeWidth={2.4} transform={`rotate(-24)`} />
                <circle cx={40} cy={-16} r={6} fill={BLUE} />
                <circle r={7} fill={GOLD2} />
              </g>
            )}
            {i === 1 && (
              <g transform={`translate(${x},${y})`}>
                <circle r={30} fill="none" stroke={GOLD2} strokeWidth={3} />
                <ellipse rx={12} ry={30} fill="none" stroke={BLUE} strokeWidth={2.2} />
                <line x1={-30} y1={0} x2={30} y2={0} stroke={BLUE} strokeWidth={2.2} />
              </g>
            )}
            {i === 2 && (
              <g transform={`translate(${x},${y})`}>
                <circle r={32} fill="none" stroke={GOLD2} strokeWidth={3} />
                {Array.from({length: 12}, (_, k) => {
                  const a2 = (k * 30 * Math.PI) / 180;
                  return <line key={k} x1={Math.sin(a2) * 26} y1={-Math.cos(a2) * 26} x2={Math.sin(a2) * 32} y2={-Math.cos(a2) * 32} stroke={GOLD2} strokeWidth={2} />;
                })}
                <polygon points="0,-26 -5,0 0,10 5,0" fill={GOLD2} transform={`rotate(${38 + 5 * Math.sin(n / 18)})`} />
                <circle r={5} fill={INK} stroke={GOLD} strokeWidth={2} />
              </g>
            )}
            <Label x={x} y={y + 96} size={19}>{t}</Label>
          </g>
        );
      })}
      <path d="M60,420 Q380,380 700,420" fill="none" stroke={GOLD} strokeWidth={2} opacity={0.35} strokeDasharray="2 10" />
      <Label x={380} y={470} size={21} c={GOLD2}>“TURN YOUR FACE TOWARD AL-MASJID AL-HARAM”</Label>
      <Label x={380} y={500} size={15} c={BLUE} ls={2}>ONE SENTENCE → CENTURIES OF SCIENCE</Label>
    </g>
  );
};

// 32. Bir xil raqamlar — hamma joyda
export const Share: React.FC<A> = ({n}) => {
  const chips = [
    {x: 130, t: 'CAIRO', icon: 'minaret'},
    {x: 380, t: 'TOKYO', icon: 'tower'},
    {x: 630, t: 'A VILLAGE', icon: 'hut'},
  ];
  return (
    <g>
      <rect x={140} y={36} width={480} height={70} rx={35} fill="rgba(8,14,40,0.85)" stroke={GOLD} strokeWidth={2.6} />
      <text x={380} y={84} textAnchor="middle" fontFamily="'Playfair Display', serif" fontWeight={700} fontSize={38} fill={GOLD2}>θ = f(φ₁, λ₁, φ₂, λ₂)</text>
      {chips.map(({x, t, icon}, i) => {
        const a = ease(prog(n, 8 + i * 8, 26 + i * 8));
        return (
          <g key={t} opacity={a} transform={`translate(0,${(1 - a) * 18})`}>
            <line x1={380} y1={106} x2={x} y2={196} stroke={GOLD} strokeWidth={1.8} strokeDasharray="4 8" opacity={0.55} />
            <rect x={x - 104} y={196} width={208} height={228} rx={20} fill="rgba(8,14,40,0.85)" stroke={GOLD} strokeWidth={2.4} />
            {icon === 'minaret' && (
              <g transform={`translate(${x},300)`}>
                <rect x={-16} y={-52} width={32} height={92} fill="none" stroke={GOLD2} strokeWidth={3} />
                <path d="M-22,-52 L0,-92 L22,-52 Z" fill={GOLD} opacity={0.8} />
                <rect x={-26} y={-14} width={52} height={9} fill={GOLD} opacity={0.7} />
              </g>
            )}
            {icon === 'tower' && (
              <g transform={`translate(${x},300)`}>
                <path d="M-16,40 L-8,-50 L8,-50 L16,40 Z" fill="none" stroke={GOLD2} strokeWidth={3} />
                <line x1={-22} y1={-22} x2={22} y2={-22} stroke={GOLD} strokeWidth={4} opacity={0.8} />
                <rect x={-5} y={-88} width={10} height={38} fill={GOLD2} />
                <line x1={0} y1={-88} x2={0} y2={-106} stroke={GOLD2} strokeWidth={3} />
              </g>
            )}
            {icon === 'hut' && (
              <g transform={`translate(${x},300)`}>
                <path d="M-46,0 L0,-54 L46,0 Z" fill="none" stroke={GOLD2} strokeWidth={3} />
                <rect x={-32} y={0} width={64} height={40} fill="none" stroke={GOLD2} strokeWidth={3} />
                <rect x={-9} y={12} width={18} height={28} fill={GOLD} opacity={0.6} />
              </g>
            )}
            <Label x={x} y={398} size={20}>{t}</Label>
          </g>
        );
      })}
      <Label x={380} y={476} size={19} c={BLUE}>THE SAME EQUATION · THREE DIFFERENT LIVES</Label>
      <Label x={380} y={504} size={16} c={GOLD2} ls={2}>NO ELECTRICITY NEEDED</Label>
      <Star8 x={70} y={80} r={8} c={BLUE} o={0.7} rot={n * 0.4} />
      <Star8 x={700} y={70} r={8} c={GOLD} o={0.6} rot={-n * 0.3} />
    </g>
  );
};

// 33. Xarita nuqtasi emas — sizdan boshlangan chiziq
export const LineFromYou: React.FC<A> = ({n}) => {
  const p = ease(prog(n, 8, 58));
  const ox = 300, oy = 300, kx = 606, ky = 126;
  return (
    <g>
      <Dial cx={380} cy={510} r={230} angle={-34 + 3 * Math.sin(n / 22)} letters={false} p={0.9} />
      {/* you are here */}
      <circle cx={ox} cy={oy} r={52} fill={GOLD2} opacity={0.12 + 0.06 * Math.sin(n / 14)} />
      <Person x={ox} y={oy + 6} s={0.95} c={CREAM} />
      <Label x={ox - 96} y={oy + 14} size={17} c={BLUE} anchor="end">YOU</Label>
      {/* bearing line */}
      <line x1={ox} y1={oy - 56} x2={ox + (kx - ox) * p} y2={oy - 56 + (ky - (oy - 56)) * p} stroke={GOLD2} strokeWidth={5} strokeLinecap="round" />
      {[0.25, 0.5, 0.75].map((t) => (
        <circle key={t} cx={ox + (kx - ox) * t} cy={oy - 56 + (ky - (oy - 56)) * t} r={6} fill={CREAM} opacity={p > t ? 0.85 : 0} />
      ))}
      <KaabaMini x={kx} y={ky} s={0.6} />
      <circle cx={kx} cy={ky - 14} r={44} fill={GOLD2} opacity={0.12 + 0.06 * Math.sin(n / 12)} />
      <Label x={kx} y={ky + 46} size={20}>KAABA</Label>
      <Label x={200} y={486} size={19} c={GOLD2}>A LINE DRAWN FROM WHEREVER YOU ARE</Label>
      <Star8 x={70} y={80} r={8} c={BLUE} o={0.7} rot={n * 0.4} />
      <Star8 x={700} y={420} r={8} c={GOLD} o={0.6} rot={-n * 0.3} />
    </g>
  );
};

// 34. Faqat osmon: telefonsiz, kompassiz
export const SkyOnly: React.FC<A> = ({n}) => {
  const stars: Array<[number, number, number]> = [
    [90, 90, 8], [220, 60, 6], [370, 110, 9], [540, 70, 7], [660, 120, 8], [480, 190, 6], [140, 200, 6],
    [300, 210, 7], [610, 230, 6], [420, 60, 5], [70, 320, 6], [700, 330, 7], [240, 320, 5], [560, 320, 6],
  ];
  return (
    <g>
      <path d="M20,420 Q380,300 740,420" fill="none" stroke={GOLD} strokeWidth={2.4} opacity={0.5} strokeDasharray="2 10" />
      {stars.map(([x, y, r], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={r + 12} fill={BLUE} opacity={0.08 + 0.05 * Math.sin(n / 15 + i * 1.3)} />
          <Star8 x={x} y={y} r={r + 2 * Math.sin(n / 12 + i)} c={i % 3 === 0 ? GOLD2 : CREAM} o={0.85} rot={n * 0.35 + i * 19} />
        </g>
      ))}
      {/* constellation line: question shape made of stars (simple zigzag) */}
      <polyline points="220,60 370,110 480,190 300,210 90,90" fill="none" stroke={GOLD} strokeWidth={1.8} strokeDasharray="3 8" opacity={0.55} />
      {/* figure on the ground looking up, staff in hand */}
      <Person x={372} y={470} s={1.25} c={CREAM} />
      <line x1={414} y1={460} x2={468} y2={352} stroke={CREAM} strokeWidth={7} strokeLinecap="round" />
      {/* crossed-out phone & compass */}
      <g transform="translate(96,446)">
        <rect x={-26} y={-42} width={52} height={84} rx={10} fill="none" stroke={ROSE} strokeWidth={3} />
        <line x1={-27} y1={-43} x2={27} y2={43} stroke={INK} strokeWidth={11} strokeLinecap="round" />
        <line x1={-27} y1={-43} x2={27} y2={43} stroke={ROSE} strokeWidth={5} strokeLinecap="round" />
        <Label x={0} y={80} size={19} c={ROSE} ls={2}>NO PHONE</Label>
      </g>
      <g transform="translate(664,446)">
        <circle r={34} fill="none" stroke={ROSE} strokeWidth={3} />
        <polygon points="0,-24 -5,0 0,8 5,0" fill={ROSE} opacity={0.8} />
        <line x1={-29} y1={-29} x2={29} y2={29} stroke={INK} strokeWidth={11} strokeLinecap="round" />
        <line x1={-29} y1={-29} x2={29} y2={29} stroke={ROSE} strokeWidth={5} strokeLinecap="round" />
        <Label x={0} y={72} size={19} c={ROSE} ls={2}>NO COMPASS</Label>
      </g>
    </g>
  );
};

// 35. CTA uchun bezak
export const CtaOrnament: React.FC<A> = ({n}) => (
  <g>
    {[0, 1, 2].map((i) => (
      <ellipse key={i} cx={380} cy={260} rx={300 - i * 60} ry={120 - i * 26} fill="none" stroke={GOLD} strokeWidth={1.6} opacity={0.35 - i * 0.08} transform={`rotate(${-14 + i * 14} 380 260)`} />
    ))}
    <Star8 x={96} y={110} r={12 + 2 * Math.sin(n / 14)} c={GOLD2} o={0.7} rot={n * 0.4} />
    <Star8 x={664} y={110} r={12 + 2 * Math.sin(n / 14 + 1)} c={GOLD2} o={0.7} rot={-n * 0.4} />
    <Star8 x={96} y={420} r={9} c={BLUE} o={0.6} rot={n * 0.3} />
    <Star8 x={664} y={420} r={9} c={BLUE} o={0.6} rot={-n * 0.3} />
  </g>
);

export const QIBLA_ART: Record<string, React.FC<A>> = {
  globeMecca: GlobeMecca,
  kaabaArrow: KaabaArrow,
  prayerFigure: PrayerFigure,
  ayahOrnament: AyahOrnament,
  question: Question,
  sunStick: SunStick,
  sunStickNoon: SunStickNoon,
  sunMiddayShadow: SunMiddayShadow,
  starField: StarField,
  polaris: Polaris,
  crux: Crux,
  bearing: Bearing,
  astrolabe: Astrolabe,
  observatory: Observatory,
  biruni: Biruni,
  greatCircle: GreatCircle,
  flatVsGlobe: FlatVsGlobe,
  bearingAngle: BearingAngle,
  twoCities: TwoCities,
  opposite: Opposite,
  equation: Equation,
  instruments: Instruments,
  mihrab: Mihrab,
  twoMihrabs: TwoMihrabs,
  qiblatayn: Qiblatayn,
  phoneQibla: PhoneQibla,
  sphereAngle: SphereAngle,
  space: Space,
  bestEffort: BestEffort,
  effortCone: EffortCone,
  sentenceScience: SentenceScience,
  share: Share,
  lineFromYou: LineFromYou,
  skyOnly: SkyOnly,
  cta: CtaOrnament,
};
