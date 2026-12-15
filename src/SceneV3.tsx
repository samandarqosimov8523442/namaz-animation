import React from 'react';
import {AbsoluteFill, useCurrentFrame, Img, staticFile} from 'remotion';
import {ease, prog} from './art';

// ——— V3: «3 AM ANSWERS» — inglizcha kanal uchun yangi uslub.
// Tungi xona: deraza, yomg'ir, soat 03:00, telefon yuz tuban, chiroq nuri.
// Har sahnada boshqa rakurs, matn boshqa joyda. Logo faqat oxirgi kadrda.

const hash = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

const NIGHT = '#05070D';
const WARM = '#FFB86B';
const COLD = '#8FC2FF';
const TEXT = '#F2F5FA';

const Rain: React.FC<{f: number; n?: number; o?: number; w?: number; speed?: number}> = ({f, n = 60, o = 0.22, w = 1.2, speed = 16}) => (
  <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
    {Array.from({length: n}, (_, i) => {
      const x = hash(i + 3) * 1200 - 60;
      const y = ((hash(i + 1) * 2100 + f * speed * (0.6 + hash(i + 2) * 0.9)) % 2100) - 90;
      return <line key={i} x1={x} y1={y} x2={x - 8} y2={y + 46} stroke="#BFD8FF" strokeWidth={w} opacity={o * (0.4 + hash(i + 4) * 0.8)} />;
    })}
  </svg>
);

const Grain: React.FC<{f: number}> = ({f}) => (
  <AbsoluteFill style={{opacity: 0.055, mixBlendMode: 'overlay', backgroundImage: `url(${staticFile('grain.png')})`, backgroundPosition: `${(f * 7) % 512}px ${(f * 11) % 512}px`}} />
);

// —— Deraza: shahar chiroqlari, yomg'ir, oynadagi tomchilar
const WindowBg: React.FC<{f: number; p: number}> = ({f, p}) => (
  <AbsoluteFill>
    <div style={{position: 'absolute', inset: 0, background: `linear-gradient(180deg, #060A16 0%, #0B1730 46%, #16294B 78%, #22385C 100%)`}} />
    <div style={{position: 'absolute', left: -80, right: -80, bottom: 0, height: 700, background: 'radial-gradient(ellipse at 50% 100%, rgba(255,176,100,0.30), rgba(255,170,90,0) 66%)'}} />
    {/* uzoq shahar */}
    <svg width={1080} height={760} style={{position: 'absolute', bottom: 300, left: 0}}>
      <g fill="#060B17" opacity={0.95}>
        <rect x={-10} y={430} width={150} height={330} />
        <rect x={130} y={360} width={110} height={400} />
        <rect x={228} y={470} width={120} height={290} />
        <rect x={336} y={320} width={130} height={440} />
        <rect x={458} y={420} width={100} height={340} />
        <rect x={608} y={300} width={70} height={460} />
        <rect x={668} y={400} width={120} height={360} />
        <rect x={800} y={350} width={100} height={410} />
        <rect x={890} y={460} width={200} height={300} />
      </g>
      {Array.from({length: 46}, (_, i) => {
        const x = 20 + hash(i) * 1040, y = 360 + hash(i + 2) * 380;
        const on = 0.25 + 0.5 * Math.abs(Math.sin(f / (40 + hash(i) * 60) + i));
        return <rect key={i} x={x} y={y} width={7} height={10} fill={i % 5 === 0 ? WARM : COLD} opacity={on * 0.75} />;
      })}
    </svg>
    {/* oyna ramkasi */}
    <div style={{position: 'absolute', left: 0, right: 0, top: 560, height: 22, background: '#03060C'}} />
    <div style={{position: 'absolute', top: 520, bottom: 260, left: 520, width: 22, background: '#03060C'}} />
    <div style={{position: 'absolute', top: 520, bottom: 260, left: 0, width: 24, background: '#03060C'}} />
    <div style={{position: 'absolute', top: 520, bottom: 260, right: 0, width: 24, background: '#03060C'}} />
    {/* oynadagi tomchilar */}
    <svg width={1080} height={1300} style={{position: 'absolute', top: 520, left: 0}}>
      {Array.from({length: 34}, (_, i) => {
        const x = hash(i + 7) * 1040, y = hash(i + 9) * 900;
        const r = 2 + hash(i + 11) * 5;
        return (
          <g key={i} opacity={0.4 + hash(i) * 0.4}>
            <circle cx={x} cy={y} r={r} fill="#9CC4FF" opacity={0.5} />
            <circle cx={x - r * 0.3} cy={y - r * 0.35} r={r * 0.35} fill="#FFFFFF" opacity={0.6} />
          </g>
        );
      })}
    </svg>
    <Rain f={f} n={70} o={0.26} w={1.4} speed={20} />
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 300, background: 'linear-gradient(180deg, rgba(5,7,13,0) 0%, rgba(5,7,13,0.92) 70%, #05070D 100%)'}} />
    <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 40%, rgba(0,0,0,0) 30%, rgba(3,5,10,${0.5 + p * 0.1}) 100%)`}} />
  </AbsoluteFill>
);

// —— Shift: panjurdan tushgan chiziqlar
const CeilingBg: React.FC<{f: number; p: number}> = ({f, p}) => (
  <AbsoluteFill style={{background: 'linear-gradient(160deg, #080C16 0%, #0C1424 60%, #070A12 100%)'}}>
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      <g opacity={0.5}>
        {Array.from({length: 6}, (_, i) => (
          <polygon key={i} points={`${-200 + i * 250},0 ${-40 + i * 250},0 ${320 + i * 250},1920 ${80 + i * 250},1920`} fill="#7FA8E8" opacity={0.045 + i * 0.006} />
        ))}
      </g>
    </svg>
    <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 62% 24%, rgba(143,194,255,0.16) 0%, rgba(143,194,255,0) 55%)`}} />
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      {Array.from({length: 26}, (_, i) => {
        const x = hash(i + 4) * 1080;
        const y = ((hash(i + 6) * 1920 + f * (0.25 + hash(i) * 0.5)) % 1920);
        return <circle key={i} cx={x} cy={y} r={0.9 + hash(i + 2) * 2.1} fill="#DCEAFF" opacity={0.18 + hash(i + 8) * 0.35} />;
      })}
    </svg>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 620, background: 'linear-gradient(180deg, rgba(5,7,13,0) 0%, rgba(5,7,13,0.8) 60%, #05070D 100%)'}} />
  </AbsoluteFill>
);

// —— Karavot yonidagi stol: chiroq, ochiq Kitob, choy bug'i
const BedsideBg: React.FC<{f: number; p: number}> = ({f, p}) => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg, #070A12 0%, #0A0F1C 55%, #05070D 100%)'}}>
    <div style={{position: 'absolute', left: '50%', top: 780, width: 900, height: 900, marginLeft: -450, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,190,120,0.55) 0%, rgba(255,170,90,0.18) 42%, rgba(255,160,80,0) 70%)', filter: 'blur(6px)'}} />
    {/* stol */}
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 620, background: 'linear-gradient(180deg, #2A1B10 0%, #1A1008 45%, #0C0703 100%)'}} />
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 600, height: 14, background: '#3A2614', opacity: 0.8}} />
    {/* chiroq */}
    <svg width={1080} height={900} style={{position: 'absolute', bottom: 560, left: 0}}>
      <g>
        <rect x={790} y={430} width={16} height={300} fill="#20140A" />
        <rect x={700} y={722} width={200} height={16} rx={6} fill="#241608" />
        <path d="M720 430 L 876 430 L 840 350 L 756 350 Z" fill="#3A2513" />
        <ellipse cx={798} cy={432} rx={78} ry={16} fill="#FFD9A0" opacity={0.95} />
      </g>
    </svg>
    {/* ochiq kitob */}
    <svg width={1080} height={700} style={{position: 'absolute', bottom: 150, left: 0}}>
      <g transform="translate(250 430)">
        <path d="M-10 90 q 90 -34 190 -6 l 0 -150 q -100 -26 -190 4 Z" fill="#F5EAD2" opacity={0.92} />
        <path d="M370 84 q -90 -30 -190 -6 l 0 -150 q 100 -24 190 4 Z" fill="#EFE2C6" opacity={0.9} />
        <path d="M180 -70 l 0 -150 q 22 -8 20 40 l 0 110 Z" fill="#FFE6BC" opacity={0.5} />
        {Array.from({length: 9}, (_, i) => (
          <rect key={i} x={10} y={8 + i * 12} width={150} height={2} fill="#8A7550" opacity={0.35} />
        ))}
        {Array.from({length: 9}, (_, i) => (
          <rect key={'b' + i} x={200} y={6 + i * 12} width={150} height={2} fill="#8A7550" opacity={0.35} />
        ))}
      </g>
    </svg>
    {/* choy bug'i */}
    <svg width={1080} height={900} style={{position: 'absolute', bottom: 500, left: 60}}>
      <rect x={150} y={250} width={110} height={90} rx={10} fill="#1C1207" />
      <ellipse cx={205} cy={250} rx={55} ry={12} fill="#3A2614" />
      {Array.from({length: 5}, (_, i) => {
        const t = f / 40 + i * 1.2;
        return <path key={i} d={`M${200 + Math.sin(t) * 16} ${240} q ${Math.sin(t + 1) * 20} -60 ${Math.sin(t + 2) * 10} -120`} stroke="#E8D6BC" strokeWidth={3} fill="none" opacity={0.18} />;
      })}
    </svg>
    <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 55%, rgba(0,0,0,0) 26%, rgba(3,4,8,${0.55 + p * 0.1}) 100%)`}} />
  </AbsoluteFill>
);

// —— Telefon yuz tuban: sovuq nur, choyshab burmalari
const PhoneBg: React.FC<{f: number; p: number}> = ({f, p}) => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg, #05070D 0%, #0A1020 60%, #04060B 100%)'}}>
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      <path d="M0 1180 C 260 1100, 420 1260, 640 1180 C 840 1110, 980 1230, 1080 1180 L1080 1920 L0 1920 Z" fill="#0B1220" />
      <path d="M0 1420 C 220 1340, 470 1480, 700 1400 C 880 1336, 1000 1440, 1080 1400 L1080 1920 L0 1920 Z" fill="#080D18" />
      <path d="M0 1660 C 260 1600, 520 1700, 760 1640 C 920 1600, 1010 1680, 1080 1660 L1080 1920 L0 1920 Z" fill="#05080F" />
      {Array.from({length: 7}, (_, i) => (
        <path key={i} d={`M${120 + i * 130} 1330 q 40 120 -10 250`} stroke="#16233A" strokeWidth={2} fill="none" opacity={0.7} />
      ))}
    </svg>
    {/* telefon, yuz tuban */}
    <div style={{position: 'absolute', left: '50%', top: 1000, width: 330, height: 640, marginLeft: -165, borderRadius: 44, background: 'linear-gradient(150deg, #1A2436 0%, #0E1522 55%, #070B12 100%)', boxShadow: `0 0 90px rgba(127,184,255,${0.22 + 0.06 * Math.sin(f / 24)}), inset 0 2px 0 rgba(190,215,255,0.16)`, transform: `rotate(-6deg) translateY(${(1 - p) * 10}px)`}}>
      <div style={{position: 'absolute', left: 22, top: 22, right: 22, height: 120, borderRadius: 28, background: 'linear-gradient(160deg, #223048, #101826)'}} />
      <div style={{position: 'absolute', left: 46, top: 34, width: 46, height: 46, borderRadius: 12, background: '#0A0F18', boxShadow: 'inset 0 0 0 2px rgba(140,180,240,0.18)'}} />
      <div style={{position: 'absolute', left: 108, top: 46, width: 150, height: 10, borderRadius: 6, background: 'rgba(180,205,240,0.16)'}} />
      <div style={{position: 'absolute', left: 108, top: 66, width: 96, height: 8, borderRadius: 5, background: 'rgba(180,205,240,0.10)'}} />
    </div>
    {/* ekran nuri polga */}
    <div style={{position: 'absolute', left: '50%', top: 1580, width: 620, height: 260, marginLeft: -310, background: `radial-gradient(ellipse at 50% 0%, rgba(127,184,255,${0.26 + 0.05 * Math.sin(f / 30)}), rgba(127,184,255,0) 70%)`}} />
    <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 26%, rgba(2,4,9,${0.6 + p * 0.08}) 100%)`}} />
  </AbsoluteFill>
);

// —— Bir stakan suv, issiq nur, tomchilar
const GlassBg: React.FC<{f: number; p: number}> = ({f, p}) => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg, #06080F 0%, #0B111C 58%, #05070C 100%)'}}>
    <div style={{position: 'absolute', left: '56%', top: 560, width: 780, height: 780, marginLeft: -390, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,186,112,0.40) 0%, rgba(255,170,90,0.10) 44%, rgba(255,160,80,0) 72%)', filter: 'blur(7px)'}} />
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 560, background: 'linear-gradient(180deg, #1B1208 0%, #0D0804 60%, #05070C 100%)'}} />
    <svg width={1080} height={900} style={{position: 'absolute', bottom: 420, left: 0}}>
      <g transform="translate(330 0)">
        <path d="M0 60 L 40 520 q 4 40 60 40 l 60 0 q 56 0 60 -40 L 260 60 Z" fill="#BFD6F0" opacity={0.14} />
        <path d="M12 60 L 48 508 q 4 34 52 34 l 56 0 q 48 0 52 -34 L 244 60 Z" fill="#8FB8E8" opacity={0.12} />
        <rect x={0} y={60} width={260} height={8} fill="#CFE2F8" opacity={0.35} />
        <path d="M40 300 L 60 508 q 2 22 36 22 l 70 0 q 34 0 36 -22 L 220 300 Z" fill="#E8F2FF" opacity={0.20} />
        <path d="M150 80 L 168 500" stroke="#FFE0B0" strokeWidth={7} opacity={0.22} />
        {Array.from({length: 14}, (_, i) => (
          <circle key={i} cx={30 + hash(i) * 200} cy={100 + hash(i + 3) * 380} r={1.4 + hash(i + 5) * 3} fill="#FFFFFF" opacity={0.16 + hash(i) * 0.2} />
        ))}
      </g>
    </svg>
    <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 30%, rgba(3,5,10,${0.5 + p * 0.1}) 100%)`}} />
  </AbsoluteFill>
);

// —— Chiroq yaqindan: issiq doira, qorong'i atrof
const LampBg: React.FC<{f: number; p: number}> = ({f, p}) => (
  <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 44%, #3A2410 0%, #16100A 34%, #07090F 72%, #04060B 100%)'}}>
    <div style={{position: 'absolute', left: '50%', top: 700, width: 1000, height: 1000, marginLeft: -500, borderRadius: '50%', background: `radial-gradient(circle, rgba(255,200,130,${0.5 + 0.05 * Math.sin(f / 30)}) 0%, rgba(255,170,90,0.14) 34%, rgba(255,160,80,0) 68%)`, filter: 'blur(10px)'}} />
    <div style={{position: 'absolute', left: '50%', top: 810, width: 230, height: 230, marginLeft: -115, borderRadius: '50%', background: '#FFE0B2', boxShadow: `0 0 120px 60px rgba(255,196,126,${0.4 + 0.06 * Math.sin(f / 26)})`}} />
    <div style={{position: 'absolute', left: '50%', top: 1030, width: 12, height: 420, marginLeft: -6, background: '#1A1108'}} />
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 420, background: 'linear-gradient(180deg, rgba(5,7,13,0) 0%, rgba(5,7,13,0.85) 60%, #05070D 100%)'}} />
    <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 28%, rgba(2,3,7,${0.55 + p * 0.1}) 100%)`}} />
  </AbsoluteFill>
);

// —— Soat 03:00 yaqindan
const ClockBg: React.FC<{f: number; p: number}> = ({f, p}) => (
  <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 42%, #101826 0%, #080C15 46%, #04060B 100%)'}}>
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      <circle cx={540} cy={820} r={380} fill="#0A0F1A" stroke="#26374F" strokeWidth={10} />
      <circle cx={540} cy={820} r={340} fill="#070B13" />
      {Array.from({length: 60}, (_, i) => {
        const a = (i / 60) * Math.PI * 2 - Math.PI / 2;
        const big = i % 5 === 0;
        return <line key={i} x1={540 + Math.cos(a) * (big ? 292 : 312)} y1={820 + Math.sin(a) * (big ? 292 : 312)} x2={540 + Math.cos(a) * 330} y2={820 + Math.sin(a) * 330} stroke={big ? '#C9DAF0' : '#4A5C78'} strokeWidth={big ? 5 : 2} opacity={big ? 0.9 : 0.6} />;
      })}
      {/* millar: 03:00 */}
      <line x1={540} y1={820} x2={540} y2={560} stroke="#F2F5FA" strokeWidth={13} strokeLinecap="round" />
      <line x1={540} y1={820} x2={760} y2={820} stroke="#F2F5FA" strokeWidth={9} strokeLinecap="round" />
      <line x1={540} y1={820} x2={540} y2={520} stroke={WARM} strokeWidth={3} strokeLinecap="round" opacity={0.55} transform={`rotate(${(f * 0.6) % 360} 540 820)`} />
      <circle cx={540} cy={820} r={16} fill={WARM} />
      <circle cx={540} cy={820} r={290} fill="none" stroke={WARM} strokeWidth={2} opacity={0.18} />
    </svg>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 560, background: 'linear-gradient(180deg, rgba(5,7,13,0) 0%, rgba(5,7,13,0.8) 55%, #05070D 100%)'}} />
    <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 42%, rgba(0,0,0,0) 30%, rgba(2,3,7,${0.55 + p * 0.1}) 100%)`}} />
  </AbsoluteFill>
);

const CtaBg: React.FC<{f: number; p: number}> = ({f, p}) => (
  <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 62%, #241708 0%, #0C0A09 38%, #05070D 78%)'}}>
    <div style={{position: 'absolute', left: '50%', bottom: 120, width: 900, height: 700, marginLeft: -450, background: `radial-gradient(ellipse at 50% 100%, rgba(255,184,107,${0.22 + 0.04 * Math.sin(f / 34)}), rgba(255,184,107,0) 70%)`}} />
    <Rain f={f} n={40} o={0.12} w={1.1} speed={13} />
    <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 30%, rgba(2,3,7,${0.6 + p * 0.08}) 100%)`}} />
  </AbsoluteFill>
);

// ——————————————— EP02 uslubi: BO'RON ———————————————
// Boshqa rang, boshqa yorug'lik, boshqa harakat: chaqmoq, sham, singan oyna, nurga chiqadigan zinapoya.
const EMBER = '#FF8A5B';

const StormBg: React.FC<{f: number; p: number}> = ({f, p}) => {
  const flash = Math.pow(Math.max(0, Math.sin(f / 62 + 0.6)), 26);
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #04070C 0%, #0A1622 42%, #122430 74%, #05080D 100%)'}}>
      {Array.from({length: 7}, (_, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: `${-12 + i * 17}%`,
            top: 120 + hash(i) * 420,
            width: 520 + hash(i + 1) * 420,
            height: 200 + hash(i + 3) * 160,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(58,86,110,0.55), rgba(20,34,48,0) 70%)',
            filter: 'blur(18px)',
            transform: `translateX(${Math.sin(f / 90 + i) * 12}px)`
          }}
        />
      ))}
      <svg width={1080} height={1200} style={{position: 'absolute', top: 0, left: 0, opacity: flash}}>
        <path d="M600 40 L520 300 L600 300 L480 620 L560 620 L430 980" stroke="#CFE6FF" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.9} />
        <path d="M600 40 L520 300 L600 300 L480 620 L560 620 L430 980" stroke="#FFFFFF" strokeWidth={3} fill="none" />
      </svg>
      <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 52% 26%, rgba(190,220,255,${flash * 0.45}) 0%, rgba(120,170,220,0) 46%)`}} />
      <Rain f={f} n={130} o={0.34} w={1.5} speed={34} />
      <svg width={1080} height={520} style={{position: 'absolute', bottom: 0, left: 0}}>
        <g fill="#03060A">
          <rect x={0} y={300} width={210} height={220} />
          <rect x={190} y={230} width={150} height={290} />
          <rect x={320} y={340} width={240} height={180} />
          <rect x={540} y={250} width={130} height={270} />
          <rect x={650} y={330} width={200} height={190} />
          <rect x={830} y={210} width={250} height={310} />
        </g>
        {Array.from({length: 22}, (_, i) => (
          <rect key={i} x={24 + hash(i) * 1020} y={300 + hash(i + 4) * 190} width={6} height={9} fill={i % 4 === 0 ? WARM : COLD} opacity={0.2 + hash(i + 7) * 0.45} />
        ))}
      </svg>
      <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 22%, rgba(2,4,8,${0.62 + p * 0.08}) 100%)`}} />
    </AbsoluteFill>
  );
};

const RainGlassBg: React.FC<{f: number; p: number}> = ({f, p}) => (
  <AbsoluteFill style={{background: 'linear-gradient(170deg, #060A11 0%, #0B1720 55%, #04070C 100%)'}}>
    {Array.from({length: 9}, (_, i) => {
      const x = 60 + hash(i + 2) * 960;
      const y = 420 + hash(i + 5) * 900;
      const r = 40 + hash(i + 8) * 90;
      return (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: x,
            top: y + Math.sin(f / 70 + i) * 8,
            width: r,
            height: r,
            marginLeft: -r / 2,
            borderRadius: '50%',
            background: `radial-gradient(circle, rgba(255,${170 + Math.round(hash(i) * 50)},110,0.3), rgba(255,160,90,0) 70%)`,
            filter: 'blur(6px)'
          }}
        />
      );
    })}
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      {Array.from({length: 46}, (_, i) => {
        const x = hash(i + 11) * 1080;
        const len = 40 + hash(i + 3) * 240;
        const y = ((hash(i + 6) * 2100 + f * (0.6 + hash(i) * 2.2)) % 2100) - 120;
        return <line key={i} x1={x} y1={y} x2={x + 2} y2={y + len} stroke="#B9D6FF" strokeWidth={1 + hash(i + 9) * 1.6} opacity={0.14 + hash(i + 1) * 0.26} strokeLinecap="round" />;
      })}
      {Array.from({length: 26}, (_, i) => {
        const x = hash(i + 21) * 1080;
        const y = hash(i + 33) * 1920;
        const r = 4 + hash(i + 4) * 14;
        return (
          <g key={i} opacity={0.5}>
            <circle cx={x} cy={y} r={r} fill="#9CC4FF" opacity={0.2} />
            <circle cx={x - r * 0.3} cy={y - r * 0.35} r={r * 0.4} fill="#EAF3FF" opacity={0.5} />
          </g>
        );
      })}
    </svg>
    <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 40%, rgba(0,0,0,0) 26%, rgba(2,4,8,${0.64 + p * 0.08}) 100%)`}} />
  </AbsoluteFill>
);

const CandleBg: React.FC<{f: number; p: number}> = ({f, p}) => {
  const fl = 0.86 + 0.08 * Math.sin(f / 5.5) + 0.05 * Math.sin(f / 2.3 + 1);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 32%, #2A1608 0%, #150D06 34%, #07090E 70%, #04060A 100%)'}}>
      <div style={{position: 'absolute', left: '50%', top: 220, width: 800, height: 800, marginLeft: -400, borderRadius: '50%', background: `radial-gradient(circle, rgba(255,190,120,${0.4 * fl}) 0%, rgba(255,150,70,0.10) 40%, rgba(255,140,60,0) 72%)`, filter: 'blur(12px)'}} />
      <div style={{position: 'absolute', left: '50%', top: 620, width: 110, height: 300, marginLeft: -55, borderRadius: '10px 10px 6px 6px', background: 'linear-gradient(90deg, #C9B48C 0%, #F3E7CB 38%, #DCC9A3 62%, #8F7C58 100%)', boxShadow: 'inset 0 -40px 60px rgba(120,90,50,0.35)'}} />
      <div style={{position: 'absolute', left: '50%', top: 596, width: 12, height: 32, marginLeft: -6, background: '#2A1B10'}} />
      <div style={{position: 'absolute', left: '50%', top: 470, width: 58, height: 126, marginLeft: -29, borderRadius: '50% 50% 46% 46%', background: 'linear-gradient(180deg, rgba(255,250,220,0.98) 0%, #FFD489 38%, #FF9B4A 72%, rgba(255,120,50,0.4) 100%)', transform: `scale(${1 + 0.05 * Math.sin(f / 4)}) translateY(${Math.sin(f / 6) * 4}px)`, filter: 'blur(0.6px)', boxShadow: `0 0 70px 26px rgba(255,180,100,${0.5 * fl})`}} />
      {Array.from({length: 4}, (_, i) => {
        const t = f / 46 + i * 1.1;
        return <div key={i} style={{position: 'absolute', left: '50%', top: 360, width: 120, height: 240, marginLeft: -60 + Math.sin(t) * 26, borderRadius: '50%', background: 'radial-gradient(circle, rgba(220,210,200,0.13), rgba(220,210,200,0) 68%)', filter: 'blur(16px)'}} />;
      })}
      <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 55%, rgba(0,0,0,0) 22%, rgba(2,3,6,${0.6 + p * 0.08}) 100%)`}} />
    </AbsoluteFill>
  );
};

const MirrorBg: React.FC<{f: number; p: number}> = ({f, p}) => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg, #05080D 0%, #0A121B 52%, #04070B 100%)'}}>
    <div style={{position: 'absolute', left: '50%', top: 420, width: 720, height: 1040, marginLeft: -360, borderRadius: 26, background: 'linear-gradient(160deg, #1B2734 0%, #0E1722 58%, #080E15 100%)', boxShadow: '0 0 0 12px #05090F, 0 0 0 15px #22303F, 0 40px 120px rgba(0,0,0,0.7)'}} />
    <div style={{position: 'absolute', left: '50%', top: 448, width: 664, height: 984, marginLeft: -332, borderRadius: 16, overflow: 'hidden', background: 'linear-gradient(150deg, #14202C 0%, #0A1219 45%, #1D2A36 100%)'}}>
      <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 68% 30%, rgba(160,200,240,${0.16 + 0.05 * Math.sin(f / 40)}), rgba(120,170,220,0) 60%)`}} />
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(115deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0) 42%)'}} />
      <div style={{position: 'absolute', left: '50%', top: 640, width: 240, height: 520, marginLeft: -120, borderRadius: '50% 50% 40% 40%', background: 'radial-gradient(ellipse, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 72%)', filter: 'blur(10px)'}} />
    </div>
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      <g stroke="#DDE9F5" fill="none" strokeLinecap="round" opacity={0.5}>
        <path d="M540 900 L470 760 L495 690 L420 610" strokeWidth={2.4} />
        <path d="M540 900 L600 800 L660 786 L720 700" strokeWidth={2} />
        <path d="M540 900 L520 1020 L560 1120 L500 1240" strokeWidth={2.2} />
        <path d="M540 900 L640 950 L700 1040 L800 1080" strokeWidth={1.6} />
        <path d="M540 900 L452 960 L360 960 L300 900" strokeWidth={1.5} />
        <path d="M540 900 L566 830 L610 820" strokeWidth={1.2} />
      </g>
      <circle cx={540} cy={900} r={5} fill="#EAF3FF" opacity={0.7} />
    </svg>
    <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 52%, rgba(0,0,0,0) 18%, rgba(2,4,8,${0.55 + p * 0.1}) 100%)`}} />
  </AbsoluteFill>
);

const StairsBg: React.FC<{f: number; p: number}> = ({f, p}) => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg, #0B1622 0%, #071019 46%, #04070C 100%)'}}>
    <div style={{position: 'absolute', left: '50%', top: 230, width: 330, height: 620, marginLeft: -165, borderRadius: '160px 160px 8px 8px', background: 'linear-gradient(180deg, #FFF3D6 0%, #FFD08A 42%, #FFA45C 100%)', boxShadow: `0 0 160px 70px rgba(255,190,120,${0.4 + 0.05 * Math.sin(f / 40)})`, opacity: 0.92}} />
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      {Array.from({length: 11}, (_, i) => {
        const y = 900 + i * 96;
        const inset = 330 - i * 26;
        const w = 1080 - inset * 2;
        return (
          <g key={i}>
            <rect x={inset} y={y + 16} width={w} height={84} fill={`hsl(210 26% ${5 + i * 0.4}%)`} />
            <rect x={inset} y={y} width={w} height={16} rx={2} fill={`hsl(210 24% ${15 - i * 0.5}%)`} />
            <rect x={inset} y={y} width={w} height={2} fill="#9FC3E8" opacity={0.16} />
          </g>
        );
      })}
      {Array.from({length: 10}, (_, i) => {
        const y = 892 + i * 96;
        const inset = 336 - i * 26;
        return <rect key={'e' + i} x={inset} y={y} width={1080 - inset * 2} height={3} fill="#8FB8E8" opacity={0.08} />;
      })}
    </svg>
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      {Array.from({length: 40}, (_, i) => {
        const x = 300 + hash(i) * 480;
        const y = ((hash(i + 3) * 900 + f * (0.3 + hash(i) * 0.7)) % 900) + 240;
        return <circle key={i} cx={x + Math.sin(f / 50 + i) * 10} cy={y} r={1.4 + hash(i + 5) * 2.6} fill="#FFE9C8" opacity={0.24 + hash(i + 7) * 0.4} />;
      })}
    </svg>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 900, background: 'linear-gradient(180deg, rgba(4,7,12,0) 0%, rgba(4,7,12,0.55) 42%, rgba(4,7,12,0.95) 78%, #04070C 100%)'}} />
    <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 34%, rgba(0,0,0,0) 20%, rgba(2,4,8,${0.55 + p * 0.1}) 100%)`}} />
  </AbsoluteFill>
);

const BeamBg: React.FC<{f: number; p: number}> = ({f, p}) => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg, #05080E 0%, #0A1119 56%, #04070B 100%)'}}>
    <div style={{position: 'absolute', left: -260, top: -160, width: 1500, height: 1200, background: 'linear-gradient(104deg, rgba(255,238,205,0) 34%, rgba(255,232,190,0.2) 46%, rgba(255,226,180,0.06) 58%, rgba(255,220,170,0) 66%)', transform: `translateX(${Math.sin(f / 70) * 8}px)`, filter: 'blur(3px)'}} />
    <div style={{position: 'absolute', left: '46%', top: '58%', width: 900, height: 420, marginLeft: -450, borderRadius: '50%', background: `radial-gradient(ellipse, rgba(255,226,180,${0.16 + 0.03 * Math.sin(f / 36)}), rgba(255,220,170,0) 70%)`, filter: 'blur(16px)'}} />
    {Array.from({length: 34}, (_, i) => {
      const x = 140 + hash(i) * 800;
      const y = ((hash(i + 4) * 1400 + f * (0.2 + hash(i) * 0.6)) % 1400) + 340;
      return <div key={i} style={{position: 'absolute', left: x + Math.sin(f / 60 + i) * 14, top: y, width: 3 + hash(i + 2) * 4, height: 3 + hash(i + 2) * 4, borderRadius: '50%', background: '#FFE9C8', opacity: 0.2 + hash(i + 9) * 0.5, filter: 'blur(0.5px)'}} />;
    })}
    <svg width={1080} height={700} style={{position: 'absolute', top: 0, left: 0}}>
      <path d="M0 0 L1080 0 L1080 180 L880 210 L700 120 L520 200 L300 110 L120 190 L0 150 Z" fill="#060A10" opacity={0.96} />
      <g stroke="#31414F" strokeWidth={3} opacity={0.5}>
        <path d="M700 120 L760 60" />
        <path d="M520 200 L560 130" />
        <path d="M300 110 L340 50" />
      </g>
    </svg>
    <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 24%, rgba(2,3,7,${0.58 + p * 0.1}) 100%)`}} />
  </AbsoluteFill>
);

const EmberCtaBg: React.FC<{f: number; p: number}> = ({f, p}) => (
  <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 74%, #2A1206 0%, #120B07 40%, #05070C 78%)'}}>
    <div style={{position: 'absolute', left: '50%', bottom: 0, width: 1100, height: 900, marginLeft: -550, background: `radial-gradient(ellipse at 50% 100%, rgba(255,138,91,${0.26 + 0.05 * Math.sin(f / 34)}), rgba(255,120,70,0) 68%)`}} />
    {Array.from({length: 46}, (_, i) => {
      const x = hash(i + 2) * 1080 + Math.sin(f / 50 + i) * 26;
      const y = 1920 - ((hash(i + 5) * 1900 + f * (1.1 + hash(i) * 1.8)) % 1900);
      const s = 2 + hash(i + 7) * 5;
      return <div key={i} style={{position: 'absolute', left: x, top: y, width: s, height: s, borderRadius: '50%', background: i % 4 === 0 ? '#FFD9A0' : '#FF8A5B', opacity: 0.16 + hash(i) * 0.5, boxShadow: '0 0 12px 2px rgba(255,140,90,0.45)'}} />;
    })}
    <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 26%, rgba(3,4,9,${0.6 + p * 0.08}) 100%)`}} />
  </AbsoluteFill>
);

const BG: Record<string, React.FC<{f: number; p: number}>> = {
  window: WindowBg,
  ceiling: CeilingBg,
  bedside: BedsideBg,
  phone: PhoneBg,
  glass: GlassBg,
  lamp: LampBg,
  clock: ClockBg,
  cta: CtaBg,
  // EP02
  storm: StormBg,
  rainglass: RainGlassBg,
  candle: CandleBg,
  mirror: MirrorBg,
  stairs: StairsBg,
  beam: BeamBg,
  ember: EmberCtaBg
};

type Scene3 = {
  bg: keyof typeof BG;
  label?: string;
  kicker?: string;
  big: string;
  sub?: string;
  quote?: string;
  ar?: string;
  src?: string;
  button?: string;
  layout: 'hook' | 'top' | 'ayah' | 'bottom' | 'center' | 'fact' | 'cta';
};

export const EMPTY_EN_SCENES: Scene3[] = [
  {bg: 'window', kicker: '3 AM ANSWERS · EP 01', big: '3 A.M.\nAND YOU\nFEEL EMPTY.', layout: 'hook'},
  {bg: 'ceiling', label: '01 / 08', big: "YOU'RE NOT\nBROKEN.", sub: "You're just disconnected from the One who made you.", layout: 'top'},
  {bg: 'bedside', label: 'ALLAH SAYS', quote: '“Verily, in the remembrance of Allah do hearts find rest.”', ar: 'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ', src: 'QURAN 13:28', big: '', layout: 'ayah'},
  {bg: 'phone', label: '02 / 08', big: 'FED YOUR EYES.\nSTARVED\nYOUR HEART.', sub: 'All day long. Every day.', layout: 'bottom'},
  {bg: 'glass', label: '03 / 08', big: "EMPTY ISN'T\nABOUT YOUR LIFE.\nIT'S ABOUT\nYOUR DAY.", layout: 'center'},
  {bg: 'lamp', label: 'TONIGHT', big: 'PUT THE\nPHONE DOWN.', sub: 'Say: Allah, You are enough for me.', layout: 'bottom'},
  {bg: 'clock', label: '04 / 08', big: '1 MINUTE\nOF DHIKR', sub: 'is worth more than 1 hour of scrolling', layout: 'fact'},
  {bg: 'cta', big: 'ALHAMDULILLAH', sub: 'Comment it if you are still breathing. Still His.', button: 'SAVE FOR 3 A.M.', layout: 'cta'}
];

export const EMPTY_RU_SCENES: Scene3[] = [
  {bg: 'window', kicker: 'ОТВЕТЫ В 3 ЧАСА НОЧИ · EP 01', big: '3 ЧАСА НОЧИ.\nИ ТЫ\nПУСТОЙ.', layout: 'hook'},
  {bg: 'ceiling', label: '01 / 08', big: 'ТЫ НЕ СЛОМАН.', sub: 'Ты просто оторван от Того, кто тебя создал.', layout: 'top'},
  {bg: 'bedside', label: 'АЛЛАХ ГОВОРИТ', quote: '«Разве не поминанием Аллаха успокаиваются сердца?»', ar: 'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ', src: 'КУРЪАН 13:28', big: '', layout: 'ayah'},
  {bg: 'phone', label: '02 / 08', big: 'КОРМИЛ ГЛАЗА.\nМОРИЛ\nСЕРДЦЕ.', sub: 'Весь день. Каждый день.', layout: 'bottom'},
  {bg: 'glass', label: '03 / 08', big: 'ПУСТОТА НЕ О\nТВОЕЙ ЖИЗНИ.\nО ТВОЁМ ДНЕ.', layout: 'center'},
  {bg: 'lamp', label: 'СЕГОДНЯ НОЧЬЮ', big: 'ОТЛОЖИ\nТЕЛЕФОН.', sub: 'Скажи: Аллах, Ты — достаточен для меня.', layout: 'bottom'},
  {bg: 'clock', label: '04 / 08', big: '1 МИНУТА\nЗИКРА', sub: 'дороже 1 часа ленты', layout: 'fact'},
  {bg: 'cta', big: 'АЛЬХАМДУЛИЛЛЯХ', sub: 'Напиши, если ты ещё дышишь и ты Его.', button: 'СОХРАНИ НА 3 НОЧИ', layout: 'cta'}
];

export const EMPTY_HI_SCENES: Scene3[] = [
  {bg: 'window', kicker: 'रात 3 बजे के जवाब · EP 01', big: 'रात 3 बजे।\nऔर तुम\nखाली हो।', layout: 'hook'},
  {bg: 'ceiling', label: '01 / 08', big: 'तुम टूटे नहीं हो।', sub: 'तुम बस उससे दूर हो जिसने तुम्हें बनाया।', layout: 'top'},
  {bg: 'bedside', label: 'अल्लाह कहता है', quote: '“क्या दिल अल्लाह की याद से सुकून नहीं पाते?”', ar: 'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ', src: 'क़ुरआन 13:28', big: '', layout: 'ayah'},
  {bg: 'phone', label: '02 / 08', big: 'आँखों को खिलाया।\nदिल को\nभूखा रखा।', sub: 'पूरा दिन। हर दिन।', layout: 'bottom'},
  {bg: 'glass', label: '03 / 08', big: 'खालीपन तुम्हारी\nज़िंदगी की बात\nनहीं। तुम्हारे\nदिन की बात है।', layout: 'center'},
  {bg: 'lamp', label: 'आज रात', big: 'फ़ोन\nरख दो।', sub: 'कहो: अल्लाह, तुम मेरे लिए काफ़ी हो।', layout: 'bottom'},
  {bg: 'clock', label: '04 / 08', big: '1 मिनट\nज़िक्र', sub: '1 घंटे स्क्रॉल से बेहतर है', layout: 'fact'},
  {bg: 'cta', big: 'अल्हमदुलिल्लाह', sub: 'लिखो अगर तुम अब भी साँस ले रहे हो, अब भी उसके हो।', button: '3 बजे के लिए सेव करो', layout: 'cta'}
];

export const EMPTY_ID_SCENES: Scene3[] = [
  {bg: 'window', kicker: 'JAWABAN JAM 3 · EP 01', big: 'JAM 3 PAGI.\nDAN KAMU\nMERASA KOSONG.', layout: 'hook'},
  {bg: 'ceiling', label: '01 / 08', big: 'KAMU TIDAK RUSAK.', sub: 'Kamu hanya terputus dari Yang menciptakanmu.', layout: 'top'},
  {bg: 'bedside', label: 'ALLAH BERFIRMAN', quote: '“Bukankah dengan mengingat Allah hati menjadi tenang?”', ar: 'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ', src: 'AL-QURAN 13:28', big: '', layout: 'ayah'},
  {bg: 'phone', label: '02 / 08', big: 'MEMBERI MAKAN MATA.\nMENAHAN LAPAR\nHATI.', sub: 'Sepanjang hari. Setiap hari.', layout: 'bottom'},
  {bg: 'glass', label: '03 / 08', big: 'KOSONG BUKAN\nTENTANG HIDUPMU.\nTAPI HARIMU.', layout: 'center'},
  {bg: 'lamp', label: 'MALAM INI', big: 'LETAKKAN\nTELEPON.', sub: 'Ucapkan: Ya Allah, Engkau cukup untukku.', layout: 'bottom'},
  {bg: 'clock', label: '04 / 08', big: '1 MENIT\nZIKIR', sub: 'lebih berharga dari 1 jam menggulir layar', layout: 'fact'},
  {bg: 'cta', big: 'ALHAMDULILLAH', sub: 'Tulis jika kamu masih bernapas, masih milik-Nya.', button: 'SIMPAN UNTUK JAM 3', layout: 'cta'}
];

export const FALL_EN_SCENES: Scene3[] = [
  {bg: 'storm', kicker: '3 AM ANSWERS · EP 02', big: 'YOU SAID\nNEVER AGAIN.', layout: 'hook'},
  {bg: 'rainglass', label: '01 / 08', big: 'He is not\ntired of you.', sub: 'You are tired of yourself. That is different.', layout: 'top'},
  {bg: 'candle', label: 'ALLAH SAYS', quote: '“Do not despair of the mercy of Allah.”', ar: 'لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ', src: 'QURAN 39:53', big: '', layout: 'ayah'},
  {bg: 'mirror', label: "SHAYTAN'S ONLY GOAL", big: 'That you\nstop\ncoming back.', layout: 'center'},
  {bg: 'beam', label: 'REMEMBER', big: 'A sin that humbles you\nbeats a good deed\nthat makes you proud.', layout: 'bottom'},
  {bg: 'stairs', label: 'TONIGHT', big: "Don't wait\nto be perfect.", sub: 'Pray because you are not.', layout: 'fact'},
  {bg: 'storm', label: 'GET UP', big: 'Say it again.', sub: 'Astaghfirullah, ya Allah. One more time.', layout: 'bottom'},
  {bg: 'ember', big: 'ASTAGHFIRULLAH', sub: 'Comment it. Save this for the night you fall again.', button: 'SAVE FOR 3 A.M.', layout: 'cta'}
];

export const FALL_RU_SCENES: Scene3[] = [
  {bg: 'storm', kicker: 'ОТВЕТЫ В 3 НОЧИ · EP 02', big: 'ТЫ СКАЗАЛ:\nБОЛЬШЕ НИКОГДА.', layout: 'hook'},
  {bg: 'rainglass', label: '01 / 08', big: 'Он не устал\nот тебя.', sub: 'Это ты устал от себя. Это другое.', layout: 'top'},
  {bg: 'candle', label: 'АЛЛАХ ГОВОРИТ', quote: '«Не отчаивайтесь в милости Аллаха»', ar: 'لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ', src: 'КУРЪАН 39:53', big: '', layout: 'ayah'},
  {bg: 'mirror', label: 'ЦЕЛЬ ШАЙТАНА', big: 'Чтобы ты\nперестал\nвозвращаться.', layout: 'center'},
  {bg: 'beam', label: 'ЗАПОМНИ', big: 'Грех, который смиряет,\nлучше добра,\nкоторое гордит.', layout: 'bottom'},
  {bg: 'stairs', label: 'СЕГОДНЯ', big: 'Не жди\nсовершенства.', sub: 'Молись, потому что ты не совершенен.', layout: 'fact'},
  {bg: 'storm', label: 'ВСТАНЬ', big: 'Скажи ещё раз.', sub: 'Астагфируллах, йа Аллах.', layout: 'bottom'},
  {bg: 'ember', big: 'АСТАГФИРУЛЛАХ', sub: 'Напиши это. Сохрани на ночь, когда снова упадёшь.', button: 'СОХРАНИ НА 3 НОЧИ', layout: 'cta'}
];

function fit(text: string, width: number, height: number, start: number, min: number, lh = 1.06) {
  const lines = text.split('\n');
  const longest = Math.max(...lines.map((l) => l.length), 1);
  return Math.max(min, Math.min(start, width / (longest * 0.55), height / (lines.length * lh)));
}

export const SceneV3: React.FC<{scenes: Scene3[]; i: number; dur: number; theme?: 'night' | 'storm'}> = ({scenes, i, dur, theme = 'night'}) => {
  const f = useCurrentFrame();
  const s = scenes[i];
  const Bg = BG[s.bg];
  const p = ease(prog(f, 0, Math.max(1, dur)));
  const enter = (d: number) => ease(prog(f, d, d + 18));
  const drift = (1 - ease(prog(f, 0, Math.max(1, dur)))) * 18;
  const big = s.big ?? '';
  const isHi = /[\u0900-\u097F]/.test(big + (s.sub ?? '') + (s.quote ?? ''));
  const font = isHi ? 'Inter,"Noto Sans Devanagari",sans-serif' : 'Inter,sans-serif';
  const storm = theme === 'storm';
  const accent = storm ? EMBER : WARM;
  const headFont = storm && !isHi ? '"Playfair Display",serif' : font;
  const camera = storm ? `scale(${1.055 - 0.045 * p}) translateY(${-12 * p}px)` : `scale(${1.02 + 0.045 * p})`;

  const Head: React.FC<{w: number; start: number; align?: 'left' | 'center'; weight?: number}> = ({w, start, align = 'left', weight = 800}) => (
    <div style={{fontFamily: headFont, fontWeight: storm ? 700 : weight, fontSize: fit(big, w, start * 3.4, start, 40), lineHeight: storm ? 1.08 : 1.03, letterSpacing: isHi ? 0 : storm ? '-0.01em' : '-0.03em', color: TEXT, textAlign: align, whiteSpace: 'pre-line', textShadow: '0 10px 50px rgba(0,0,0,0.65)', transform: `translateY(${drift}px)`}}>
      {big}
    </div>
  );

  const Label: React.FC<{align?: 'left' | 'center'}> = ({align = 'left'}) => (
    <div style={{display: 'flex', alignItems: 'center', gap: 16, justifyContent: align === 'center' ? 'center' : 'flex-start', opacity: enter(4), marginBottom: 22}}>
      <div style={{width: 40, height: 2, background: accent}} />
      <div style={{fontFamily: font, fontSize: 20, fontWeight: 600, letterSpacing: isHi ? 2 : 6, color: 'rgba(242,245,250,0.66)', textTransform: 'uppercase'}}>{s.label}</div>
    </div>
  );

  return (
    <AbsoluteFill style={{overflow: 'hidden', background: NIGHT, transform: camera, transformOrigin: '50% 48%'}}>
      <Bg f={f} p={p} />
      {/* brend belgisi — har sahnada ko'rinib turadi */}
      {s.layout !== 'cta' && (
        <Img src={staticFile('logo.png')} style={{position: 'absolute', top: 54, right: 44, width: 46, height: 46, borderRadius: '50%', opacity: 0.72}} />
      )}

      {s.layout === 'hook' && (
        <div style={{position: 'absolute', left: 72, right: 72, bottom: 250, opacity: enter(2)}}>
          {s.kicker && <div style={{fontFamily: font, fontSize: 22, fontWeight: 700, letterSpacing: 8, color: accent, marginBottom: 30, opacity: 0.9}}>{s.kicker}</div>}
          <Head w={936} start={118} />
        </div>
      )}

      {s.layout === 'top' && (
        <div style={{position: 'absolute', left: 72, right: 72, top: 250}}>
          <Label />
          <div style={{opacity: enter(0), marginBottom: 24}}><Head w={936} start={112} /></div>
          {s.sub && <div style={{fontFamily: font, fontSize: 35, lineHeight: 1.45, color: 'rgba(242,245,250,0.86)', maxWidth: 820, opacity: enter(16)}}>{s.sub}</div>}
        </div>
      )}

      {s.layout === 'ayah' && (
        <div style={{position: 'absolute', left: 80, right: 80, bottom: 260, textAlign: 'center'}}>
          {s.label && <div style={{fontFamily: font, fontSize: 20, fontWeight: 700, letterSpacing: 9, color: accent, marginBottom: 26, opacity: enter(0)}}>{s.label}</div>}
          {s.ar && <div style={{fontFamily: font, fontSize: 38, lineHeight: 1.9, color: 'rgba(255,224,178,0.9)', marginBottom: 26, opacity: enter(4)}}>{s.ar}</div>}
          <div style={{fontFamily: isHi ? font : '"Playfair Display", serif', fontSize: 62, lineHeight: 1.22, color: TEXT, opacity: enter(8)}}>{s.quote}</div>
          {s.src && <div style={{fontFamily: font, fontSize: 22, fontWeight: 600, letterSpacing: 4, color: 'rgba(242,245,250,0.5)', marginTop: 28, opacity: enter(14)}}>{s.src}</div>}
        </div>
      )}

      {s.layout === 'bottom' && (
        <div style={{position: 'absolute', left: 72, right: 72, bottom: 240}}>
          <Label />
          <div style={{opacity: enter(0), marginBottom: 22}}><Head w={936} start={104} /></div>
          {s.sub && <div style={{fontFamily: font, fontSize: 36, lineHeight: 1.45, color: 'rgba(242,245,250,0.88)', maxWidth: 840, opacity: enter(14)}}>{s.sub}</div>}
        </div>
      )}

      {s.layout === 'center' && (
        <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 72px'}}>
          <div style={{opacity: enter(0)}}><Head w={936} start={94} /></div>
          <div style={{width: 96, height: 3, background: accent, marginTop: 34, opacity: enter(10)}} />
        </div>
      )}

      {s.layout === 'fact' && (
        <div style={{position: 'absolute', left: 72, right: 72, bottom: 250}}>
          <Label />
          <div style={{opacity: enter(0)}}><Head w={936} start={120} /></div>
          {s.sub && <div style={{fontFamily: font, fontSize: 34, lineHeight: 1.4, color: 'rgba(242,245,250,0.72)', marginTop: 18, opacity: enter(14)}}>{s.sub}</div>}
        </div>
      )}

      {s.layout === 'cta' && (
        <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 72px', textAlign: 'center'}}>
          <div style={{opacity: enter(0), transform: `scale(${0.95 + 0.05 * enter(0)})`, fontFamily: headFont, fontWeight: 900, fontSize: fit(big, 900, 320, 104, 44), letterSpacing: storm ? '-0.005em' : '-0.03em', lineHeight: 1, color: accent}}>{big}</div>
          <div style={{fontFamily: font, fontSize: 34, lineHeight: 1.5, color: 'rgba(242,245,250,0.9)', marginTop: 34, maxWidth: 800, opacity: enter(10)}}>{s.sub}</div>
          {s.button && (
            <div style={{marginTop: 46, opacity: enter(18), padding: '20px 48px', borderRadius: 999, border: `2px solid ${accent}`, background: storm ? 'rgba(255,138,91,0.10)' : 'rgba(255,184,107,0.10)', fontFamily: font, fontWeight: 700, fontSize: 28, letterSpacing: 3, color: accent}}>{s.button}</div>
          )}
          <Img src={staticFile('logo.png')} style={{position: 'absolute', bottom: 110, width: 58, height: 58, borderRadius: '50%', opacity: 0.85 * enter(22)}} />
        </div>
      )}

      <Grain f={f} />
    </AbsoluteFill>
  );
};
