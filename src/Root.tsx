import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Audio, Composition, Img, Sequence, continueRender, delayRender, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {TransitionSeries, springTiming, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import {blurSlide} from '@remotion/transitions/blur-slide';
import {crossZoom} from '@remotion/transitions/cross-zoom';
import {filmBurn} from '@remotion/transitions/film-burn';
import {pushCut} from '@remotion/transitions/push-cut';
import {zoomBlur} from '@remotion/transitions/zoom-blur';
import {zoomInOut} from '@remotion/transitions/zoom-in-out';
import {dreamyZoom} from '@remotion/transitions/dreamy-zoom';
import {dissolve} from '@remotion/transitions/dissolve';
import {linearBlur} from '@remotion/transitions/linear-blur';
import {iris} from '@remotion/transitions/iris';
import {crosswarp} from '@remotion/transitions/crosswarp';
import {clockWipe} from '@remotion/transitions/clock-wipe';
import {bookFlip} from '@remotion/transitions/book-flip';
import {wipe} from '@remotion/transitions/wipe';
import {ART, NameOrnament, clamp, ease, prog} from './art';
import {SceneView} from './Scene';
import {BURDEN_EN_SCENES, BURDEN_HI_SCENES, BURDEN_SCENES, CUTS, D, FPS, H, P, NAMES30_SCENES, NAMES60_SCENES, NAMES90_SCENES, NAMES_SCENES, PHONE_SCENES, PHONE_EN_SCENES, PHONE_HI_SCENES, PHONE_ID_SCENES, RU_MOTHER_SCENES, RU_SCENES, SABR_EN_SCENES, SABR_HI_SCENES, SABR_RU_SCENES, SCENES, SHUKR_EN_SCENES, SHUKR_HI_SCENES, SHUKR_ID_SCENES, SHUKR_RU_SCENES, TAVBA_EN_SCENES, TAVBA_HI_SCENES, TAVBA_RU_SCENES, DUO_EN_SCENES, DUO_HI_SCENES, DUO_RU_SCENES, NAMOZ_EN_SCENES, NAMOZ_HI_SCENES, NAMOZ_RU_SCENES, TOTAL, TR, UZ_SCENES, W, type Scene} from './theme';
import {RU_SLOTS, RU_TRANS, RU_CUTS as MOTHER_CUTS, RU_TOTAL as MOTHER_TOTAL} from './motherTiming';
import {FATIHA_RU_SLOTS as FAT_RU_SLOTS, FATIHA_RU_TOTAL as FAT_RU_TOTAL, FATIHA_RU_TRANS as FAT_RU_TRANS} from './fatihaRuTiming';
import {FATIHA_EN_SLOTS, FATIHA_EN_TOTAL, FATIHA_EN_TRANS} from './fatihaEnTiming';
import {FATIHA_RU_SCENES, FATIHA_EN_SCENES} from './fatihaLang';
import {LongScene} from './LongScene';import {PH_SLOTS, PH_TOTAL, PH_TRANS} from './phoneTiming';
import {PHONE_EN_SLOTS, PHONE_EN_TRANS, PHONE_EN_TOTAL} from './phoneEnTiming';
import {PHONE_HI_SLOTS, PHONE_HI_TRANS, PHONE_HI_TOTAL} from './phoneHiTiming';
import {PHONE_ID_SLOTS, PHONE_ID_TRANS, PHONE_ID_TOTAL} from './phoneIdTiming';
import {NM_SLOTS, NM_TOTAL, NM_TRANS} from './namesTiming';
import {NM30_SLOTS, NM30_TOTAL, NM30_TRANS} from './names30Timing';
import {NM60_SLOTS, NM60_TOTAL, NM60_TRANS} from './names60Timing';
import {NM90_SLOTS, NM90_TOTAL, NM90_TRANS} from './names90Timing';
import {BURDEN_CUTS, BURDEN_TOTAL} from './burdenTiming';
import {EN_CUTS, EN_TOTAL} from './enTiming';
import {HI_CUTS, HI_TOTAL} from './hiTiming';
import {NAMES30_EN_SCENES, NAMES30_HI_SCENES, NAMES60_EN_SCENES, NAMES60_HI_SCENES, NAMES90_EN_SCENES, NAMES90_HI_SCENES} from './namesLang';
import {SABR_RU_SLOTS, SABR_RU_TRANS, SABR_RU_TOTAL} from './sabrRuTiming';
import {TAWAKKUL_EN_SCENES, TAWAKKUL_EN_SLOTS, TAWAKKUL_EN_TRANS, TAWAKKUL_EN_TOTAL} from './tawakkulEn';import {SABR_EN_SLOTS, SABR_EN_TRANS, SABR_EN_TOTAL} from './sabrEnTiming';
import {SABR_HI_SLOTS, SABR_HI_TRANS, SABR_HI_TOTAL} from './sabrHiTiming';
import {SHUKR_RU_SLOTS, SHUKR_RU_TRANS, SHUKR_RU_TOTAL} from './shukrRuTiming';
import {SHUKR_EN_SLOTS, SHUKR_EN_TRANS, SHUKR_EN_TOTAL} from './shukrEnTiming';
import {SHUKR_HI_SLOTS, SHUKR_HI_TRANS, SHUKR_HI_TOTAL} from './shukrHiTiming';
import {TAVBA_RU_SLOTS, TAVBA_RU_TRANS, TAVBA_RU_TOTAL} from './tavbaRuTiming';
import {TAVBA_EN_SLOTS, TAVBA_EN_TRANS, TAVBA_EN_TOTAL} from './tavbaEnTiming';
import {TAVBA_HI_SLOTS, TAVBA_HI_TRANS, TAVBA_HI_TOTAL} from './tavbaHiTiming';
import {DUO_RU_SLOTS, DUO_RU_TRANS, DUO_RU_TOTAL} from './duoRuTiming';
import {DUO_EN_SLOTS, DUO_EN_TRANS, DUO_EN_TOTAL} from './duoEnTiming';
import {DUO_HI_SLOTS, DUO_HI_TRANS, DUO_HI_TOTAL} from './duoHiTiming';
import {NAMOZ_RU_SLOTS, NAMOZ_RU_TRANS, NAMOZ_RU_TOTAL} from './namozRuTiming';
import {NAMOZ_EN_SLOTS, NAMOZ_EN_TRANS, NAMOZ_EN_TOTAL} from './namozEnTiming';
import {NAMOZ_HI_SLOTS, NAMOZ_HI_TRANS, NAMOZ_HI_TOTAL} from './namozHiTiming';
import {natural, squashStretch, followThrough, breathe} from './motion';
import {cineTransition, driftGradient} from './cineTransitions';
import {GradientTransition} from 'remotion-bits';
import {NamozThree} from './NamozThree';
import {SceneV2} from './SceneV2';
import {SceneV3, EMPTY_EN_SCENES, EMPTY_RU_SCENES, EMPTY_HI_SCENES, EMPTY_ID_SCENES, FALL_EN_SCENES, FALL_RU_SCENES} from './SceneV3';
import {SceneScreen, PHONE_EN_SCREEN, PHONE_RU_SCREEN, type ScreenScene} from './SceneScreen';
import {SceneSky} from './SceneSky';
import {NAMES99_SLOTS, NAMES99_TOTAL} from './names99Timing';
import {SceneMom, MOM_EN_SCENES, type MomScene} from './SceneMom';
import {EMPTY_EN_SLOTS, EMPTY_EN_TOTAL} from './emptyEnTiming';
import {FALL_EN_SLOTS, FALL_EN_TOTAL} from './fallEnTiming';
import {FALL_RU_SLOTS, FALL_RU_TOTAL} from './fallRuTiming';
import {MOTHER_EN_SLOTS, MOTHER_EN_TOTAL} from './motherEnTiming';
import {EMPTY_RU_SLOTS, EMPTY_RU_TOTAL} from './emptyRuTiming';
import {EMPTY_HI_SLOTS, EMPTY_HI_TOTAL} from './emptyHiTiming';
import {EMPTY_ID_SLOTS, EMPTY_ID_TOTAL} from './emptyIdTiming';
import {RU_CUTS, RU_TOTAL} from './ruTiming';
import {UZ_CUTS, UZ_TOTAL} from './uzTiming';

const LAT = 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+2074,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD';
const CYR = 'U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116';
const DEVA = 'U+0900-097F,U+1CD0-1CF6,U+1CF8-1CF9,U+200C-200D,U+20A8,U+20B9,U+25CC,U+A830-A839,U+A8E0-A8FB';
const FACES: [string, string, string, string][] = [
  ['Inter', 'inter-latin-400-normal.woff2', '400', LAT], ['Inter', 'inter-cyrillic-400-normal.woff2', '400', CYR],
  ['Inter', 'inter-latin-700-normal.woff2', '700', LAT], ['Inter', 'inter-cyrillic-700-normal.woff2', '700', CYR],
  ['Playfair Display', 'playfair-display-latin-700-normal.woff2', '700', LAT], ['Playfair Display', 'playfair-display-cyrillic-700-normal.woff2', '700', CYR],
  ['Amiri', 'amiri-arabic-400-normal.woff2', '400', 'U+0600-06FF,U+200C-200E,U+2010-2011,U+204F,U+2E41,U+FB50-FDFF,U+FE80-FEFC'],
  ['Noto Sans Devanagari', 'noto-devanagari-400-normal.woff2', '400', DEVA], ['Noto Sans Devanagari', 'noto-devanagari-700-normal.woff2', '700', DEVA],
];

const Fonts: React.FC<{children: React.ReactNode}> = ({children}) => {
  const [handle] = useState(() => delayRender('fonts'));
  useEffect(() => {
    Promise.all(FACES.map(([fam, file, w, ur]) => new FontFace(fam, `url(${staticFile('fonts/' + file)})`, {weight: w, unicodeRange: ur}).load().then((f) => document.fonts.add(f))))
      .then(() => continueRender(handle)).catch(() => continueRender(handle));
  }, [handle]);
  return <>{children}</>;
};

// Namunadagi o'tish: yangi sahna o'ngdan sirpanib kiradi, eskisi chapga siljib xiralashadi (~0.33 s)
const Slide: React.FC<{scenes: Scene[]; i: number; dur: number; steps: number; trans?: number}> = ({scenes, i, dur, steps, trans = TR}) => {
  const f = useCurrentFrame();
  const last = i === scenes.length - 1;
  const enter = i === 0 ? 1 : ease(prog(f, 0, trans));
  const exit = last ? 0 : ease(prog(f, dur - trans, dur));
  const x = (1 - enter) * W * 0.55 - exit * W * 0.3;
  const fade = i === 0 || last ? 1 : 0.35 + 0.65 * Math.min(enter, exit > 0 ? 1 - exit * 0.4 : 1);
  return (
    <AbsoluteFill style={{transform: `translateX(${x}px) scale(${0.96 + 0.04 * enter})`, opacity: fade, boxShadow: enter < 1 ? '-40px 0 70px rgba(0,0,0,0.55)' : undefined, filter: exit > 0 ? `brightness(${1 - 0.45 * exit}) blur(${exit * 3}px)` : undefined}}>
      <SceneView s={scenes[i]} n={f - (i === 0 ? 0 : trans)} dur={dur - (i === 0 ? 0 : trans)} steps={steps} isCta={last} />
    </AbsoluteFill>
  );
};

type TrackProps = {scenes: Scene[]; cuts: number[]; total: number; steps: number; audio?: string; trans?: number};

const Track: React.FC<TrackProps> = ({scenes, cuts, total, steps, audio, trans = TR}) => (
  <AbsoluteFill style={{background: P.skyTop}}>
    {audio && <Audio src={staticFile(audio)} />}
    {scenes.map((_, i) => {
      const from = i === 0 ? 0 : cuts[i] + D - trans;
      const end = i === scenes.length - 1 ? total : cuts[i + 1] + D;
      return (
        <Sequence key={i} from={from} durationInFrames={end - from}>
          <Slide scenes={scenes} i={i} dur={end - from} steps={steps} trans={trans} />
        </Sequence>
      );
    })}
  </AbsoluteFill>
);

const Main: React.FC = () => (
  <Fonts>
    <Track scenes={SCENES} cuts={CUTS} total={TOTAL} steps={15} audio="voice.aac" />
  </Fonts>
);

const Uzbek: React.FC = () => (
  <Fonts>
    <Track scenes={UZ_SCENES} cuts={UZ_CUTS} total={UZ_TOTAL} steps={6} audio="voice-uz.mp3" />
  </Fonts>
);

const Rus: React.FC = () => (
  <Fonts>
    <Track scenes={RU_SCENES} cuts={RU_CUTS} total={RU_TOTAL} steps={6} audio="voice-ru.mp3" />
  </Fonts>
);

const Burden: React.FC = () => (
  <Fonts>
    <Track scenes={BURDEN_SCENES} cuts={BURDEN_CUTS} total={BURDEN_TOTAL} steps={6} trans={18} audio="voice-burden-mix.mp3" />
  </Fonts>
);

const BurdenEn: React.FC = () => (
  <Fonts>
    <Track scenes={BURDEN_EN_SCENES} cuts={EN_CUTS} total={EN_TOTAL} steps={6} trans={18} audio="voice-en-mix.mp3" />
  </Fonts>
);

const BurdenHi: React.FC = () => (
  <Fonts>
    <Track scenes={BURDEN_HI_SCENES} cuts={HI_CUTS} total={HI_TOTAL} steps={6} trans={18} audio="voice-hi-mix.mp3" />
  </Fonts>
);

const RuScene: React.FC<{s: Scene; dur: number; steps: number; isCta?: boolean}> = ({s, dur, steps, isCta}) => {
  const f = useCurrentFrame();
  const flash = 1 - ease(prog(f, 0, 16));
  return (
    <AbsoluteFill>
      <SceneView s={s} n={f} dur={dur} steps={steps} isCta={isCta} />
      <AbsoluteFill style={{
        pointerEvents: 'none',
        opacity: flash * 0.32,
        background: 'linear-gradient(115deg, transparent 25%, rgba(255,242,201,0.95) 50%, transparent 75%)',
        transform: `translateX(${(ease(prog(f, 0, 16)) - 0.5) * 60}%)`,
      }} />
    </AbsoluteFill>
  );
};

// ——— Kinematografik to'liq ekranli versiya: katta sahna, kamera, karaoke subtitr ———
const starPts = (r: number) => Array.from({length: 16}, (_, i) => {
  const a = ((i * 22.5 - 90) * Math.PI) / 180, rr = i % 2 ? r * 0.55 : r;
  return `${Math.cos(a) * rr},${Math.sin(a) * rr}`;
}).join(' ');

const fitCine = (t: string, max: number, base: number) => Math.min(base, max / (Math.max(...t.split('\n').map((l) => l.length)) * 0.9));

const CINE_L10N = {
  ru: {namesLabel: '99 ИМЁН АЛЛАХА', part: (p: number) => `ЧАСТЬ ${p}`, srcStrip: '99 ИМЁН · '},
  en: {namesLabel: '99 NAMES OF ALLAH', part: (p: number) => `PART ${p}`, srcStrip: '99 NAMES · '},
  hi: {namesLabel: 'अल्लाह के 99 नाम', part: (p: number) => `भाग ${p}`, srcStrip: '99 नाम · '},
};

// Har mavzu uchun o'z kreativ uslubi: fon, urg'u rangi, motiv va o'tishlar
type CineVariant = 'names' | 'sabr' | 'shukr' | 'tavba' | 'duo' | 'namoz' | 'phone' | 'tawakkul';
const CINE_STYLE: Record<CineVariant, {bg: string; accent: string; soft: string; motif: 'none' | 'orbit' | 'rays' | 'rain' | 'stars' | 'diamond'}> = {
  names: {bg: 'linear-gradient(180deg, #0A2730 0%, #14505C 55%, #1B2A4A 100%)', accent: P.saffron, soft: 'rgba(233,169,59,0.16)', motif: 'none'},
  sabr: {bg: 'linear-gradient(180deg, #07222B 0%, #0F4A52 50%, #123A4A 100%)', accent: '#7FD8C8', soft: 'rgba(73,199,184,0.18)', motif: 'orbit'},
  shukr: {bg: 'linear-gradient(180deg, #2A1B08 0%, #5C3A12 52%, #2B2240 100%)', accent: '#FFD98A', soft: 'rgba(233,169,59,0.24)', motif: 'rays'},
  tavba: {bg: 'linear-gradient(180deg, #1B0F2E 0%, #3D1F4A 50%, #1E2A4A 100%)', accent: '#E8A6D8', soft: 'rgba(217,140,180,0.2)', motif: 'rain'},
  duo: {bg: 'linear-gradient(180deg, #050E24 0%, #0E2350 55%, #1A1440 100%)', accent: '#A8C8FF', soft: 'rgba(137,168,255,0.2)', motif: 'stars'},
  namoz: {bg: 'linear-gradient(180deg, #071F1C 0%, #0E3A2E 52%, #122E3A 100%)', accent: '#9FE8B8', soft: 'rgba(120,220,160,0.18)', motif: 'diamond'},
  phone: {bg: 'linear-gradient(180deg, #0A1430 0%, #1E2A5C 52%, #101828 100%)', accent: '#8FB8FF', soft: 'rgba(120,150,255,0.22)', motif: 'stars'},
  tawakkul: {bg: 'linear-gradient(180deg, #0E1B33 0%, #1E3A5C 52%, #0B1F2E 100%)', accent: '#F2C879', soft: 'rgba(242,200,121,0.18)', motif: 'stars'},
};

// Mavzu yorlig'i (titul ostida) va yakuniy ekrandagi xattotlik so'zi.
// "99 ism" seriyasi yorlig'ini sahnaning o'zidan (s.part) oladi.
const TOPIC: Partial<Record<CineVariant, {ru: string; en: string; hi: string; arabic: string}>> = {
  sabr: {ru: 'САБР', en: 'SABR', hi: 'सब्र', arabic: 'صبر'},
  shukr: {ru: 'ШУКР', en: 'SHUKR', hi: 'शुक्र', arabic: 'شكر'},
  tavba: {ru: 'ТАУБА', en: 'TAWBAH', hi: 'तौबा', arabic: 'توبة'},
  duo: {ru: 'ДУА', en: 'DUA', hi: 'दुआ', arabic: 'دعاء'},
  namoz: {ru: 'НАМАЗ', en: 'SALAH', hi: 'नमाज़', arabic: 'صلاة'},
  tawakkul: {ru: 'ТАВАККУЛЬ', en: 'TAWAKKUL', hi: 'तवक्कुल', arabic: 'توكل'},
};

// Yeri (tepalik, zamin) kadr pastigacha boradigan rasmlar: ko'tarilsa, pasti kesilib qoladi
const GROUNDED = new Set(['climberFlowers', 'carryMother']);

const variantOf = (audio: string): CineVariant => {
  for (const v of ['sabr', 'shukr', 'tavba', 'duo', 'namoz', 'phone', 'tawakkul'] as CineVariant[]) if (audio.includes(`-${v}-`)) return v;
  return 'names';
};

const transFor = (v: CineVariant, i: number) => cineTransition(v, i);

const Motif: React.FC<{kind: CineVariant; f: number; color: string}> = ({kind, f, color}) => {
  const motif = CINE_STYLE[kind].motif;
  if (motif === 'none') return null;
  return (
    <svg width={W} height={H} style={{position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.75}}>
      {motif === 'orbit' && [300, 380, 460].map((r, i) => (
        <circle key={r} cx={W / 2} cy={620} r={r} fill="none" stroke={color} strokeWidth={i === 1 ? 2 : 1} strokeDasharray={i === 1 ? '18 26' : '6 18'} strokeDashoffset={-f * (1.2 + i * 0.5)} opacity={0.35 - i * 0.06} />
      ))}
      {motif === 'orbit' && <circle cx={W / 2 + 380 * Math.cos(f / 40)} cy={620 + 380 * Math.sin(f / 40)} r={7} fill={color} opacity={0.7} />}
      {motif === 'rays' && Array.from({length: 9}, (_, i) => {
        const a = (i / 9) * Math.PI * 2 + f / 240;
        return <line key={i} x1={W / 2 + Math.cos(a) * 190} y1={560 + Math.sin(a) * 190} x2={W / 2 + Math.cos(a) * 760} y2={560 + Math.sin(a) * 760} stroke={color} strokeWidth={1.5} opacity={0.22} />;
      })}
      {motif === 'rain' && Array.from({length: 16}, (_, i) => {
        const x = 40 + ((i * 137) % 1000);
        const y = ((i * 211 + f * (2 + (i % 3))) % (H + 120)) - 60;
        return <line key={i} x1={x} y1={y} x2={x - 14} y2={y + 46} stroke={color} strokeWidth={1.6} opacity={0.28} />;
      })}
      {motif === 'stars' && Array.from({length: 18}, (_, i) => {
        const x = 50 + ((i * 173) % 980), y = 80 + ((i * 311) % 1700);
        return <polygon key={i} transform={`translate(${x},${y})`} points={starPts(4 + (i % 3) * 2)} fill={color} opacity={0.25 + 0.5 * Math.abs(Math.sin(f / 20 + i))} />;
      })}
      {motif === 'diamond' && <>
        <rect x={W / 2 - 330} y={300} width={660} height={660} fill="none" stroke={color} strokeWidth={2} opacity={0.3} transform={`rotate(45 ${W / 2} 630)`} />
        <rect x={W / 2 - 250} y={380} width={500} height={500} fill="none" stroke={color} strokeWidth={1.5} opacity={0.24} transform={`rotate(45 ${W / 2} 630)`} />
      </>}
    </svg>
  );
};

const CineRuScene: React.FC<{s: Scene; dur: number; isCta?: boolean; lang?: 'ru' | 'en' | 'hi'; naturalMotion?: boolean; variant?: CineVariant; names99?: boolean}> = ({s, dur, isCta, lang = 'ru', naturalMotion = false, variant = 'names', names99 = variant === 'names'}) => {
  const topic = TOPIC[variant];
  const partLabel = s.part ?? topic?.[lang];
  const ghost = isCta ? (names99 ? '99' : topic?.arabic) : s.arabic;
  const artW = names99 ? 1320 : 1150, artH = (artW * 520) / 760;
  const lift = names99 || GROUNDED.has(s.art) ? 0 : 150;
  const L = CINE_L10N[lang];
  const st = CINE_STYLE[variant];
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const Art = s.art ? ART[s.art] : undefined;
  const title = s.idx === 0;
  const camZoom = 1 + 0.07 * ease(prog(f, 0, Math.max(1, dur)));
  const camPan = (ease(prog(f, 0, Math.max(1, dur))) - 0.5) * 50;
  const flash = 1 - ease(prog(f, 0, 16));
  const topA = naturalMotion ? Math.min(1.07, natural(f, fps, 'soft', 10)) : ease(prog(f, 12, 32));
  const subA = naturalMotion ? Math.min(1.07, natural(f, fps, 'soft', 22)) : ease(prog(f, 26, 46));
  const big = s.big ? String(s.big) : '';
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <GradientTransition gradient={[st.bg, driftGradient(st.bg)]} frames={[0, Math.max(1, dur)]} easing="easeInOut" />
      {variant === 'namoz' && <NamozThree f={f} />}
      {/* osmon yulduzlari — ikki qatlamli parallaks */}
      <div style={{position: 'absolute', inset: 0, transform: `translateY(${camPan * 0.18}px) scale(${1 + 0.015 * ease(prog(f, 0, Math.max(1, dur)))})`, transformOrigin: '50% 40%'}}>
        <svg width={W} height={H}>
          {Array.from({length: 22}, (_, i) => {
            const r1 = (Math.sin(i * 91.7) + 1) / 2, r2 = (Math.sin(i * 53.3 + 2) + 1) / 2, r3 = (Math.sin(i * 17.1 + 5) + 1) / 2;
            return <polygon key={i} transform={`translate(${60 + r1 * 960},${90 + r2 * 850})`} points={starPts(7 + r3 * 13)} fill={P.saffron} opacity={0.3 + 0.5 * (0.5 + 0.5 * Math.sin(f / 14 + i))} />;
          })}
          {Array.from({length: 14}, (_, i) => {
            const x = 70 + ((i * 173) % 940), y = 60 + ((i * 311) % 1780), r = 0.9 + (i % 3) * 0.5;
            return <circle key={`s${i}`} cx={x} cy={y} r={r} fill={i % 3 === 0 ? P.saffron : '#FFF2C9'} opacity={0.28 + 0.38 * Math.abs(Math.sin(f / 22 + i))} />;
          })}
        </svg>
      </div>
      {/* yorug'lik nurlari — yumshoq, sarlavhani kesmaydi */}
      <div style={{position: 'absolute', inset: 0, pointerEvents: 'none', mixBlendMode: 'screen', opacity: 0.32, filter: 'blur(38px)', transform: `rotate(${-13 + Math.sin(f / 80) * 1.6}deg)`, transformOrigin: '50% -8%'}}>
        <div style={{position: 'absolute', left: 225, top: -240, width: 150, height: 2200, background: 'linear-gradient(180deg, rgba(255,233,176,0.55), rgba(255,233,176,0.14) 42%, rgba(255,233,176,0) 88%)'}} />
        <div style={{position: 'absolute', left: 455, top: -240, width: 80, height: 2200, background: 'linear-gradient(180deg, rgba(255,233,176,0.75), rgba(255,233,176,0.2) 45%, rgba(255,233,176,0) 90%)'}} />
        <div style={{position: 'absolute', left: 615, top: -240, width: 200, height: 2200, background: 'linear-gradient(180deg, rgba(255,233,176,0.42), rgba(255,233,176,0.11) 42%, rgba(255,233,176,0) 88%)'}} />
      </div>
      {/* chang zarralari */}
      <svg width={W} height={H} style={{position: 'absolute', inset: 0, opacity: 0.5, pointerEvents: 'none'}}>
        {Array.from({length: 18}, (_, i) => {
          const sp = 0.18 + ((i * 7) % 11) / 34;
          const y = H - ((i * 211 + f * sp) % (H + 80));
          const x = 70 + ((i * 137) % 940) + Math.sin(f / 42 + i) * 16;
          const r = 1.2 + (i % 3) * 0.8;
          return <circle key={i} cx={x} cy={y} r={r} fill={i % 4 === 0 ? '#FFF2C9' : st.accent} opacity={0.25 + 0.25 * Math.sin(f / 26 + i)} />;
        })}
      </svg>
      <Motif kind={variant} f={f} color={st.accent} />
      {/* orqa fonda ulkan arabcha ism va oltin nur */}
      {ghost && (
        <>
          <div style={{position: 'absolute', left: 40, top: 380, width: 1000, height: 1000, borderRadius: '50%', background: `radial-gradient(circle, ${st.soft} 0%, rgba(233,169,59,0.05) 42%, rgba(233,169,59,0) 68%)`, opacity: 0.85 + 0.15 * Math.sin(f / 38)}} />
          <div style={{position: 'absolute', left: 0, top: title ? 700 : isCta ? 600 : 470, width: W, textAlign: 'center', fontFamily: '"Amiri", serif', fontSize: isCta ? 380 : 430, lineHeight: 1, color: P.saffron, opacity: title ? 0.055 : isCta ? 0.085 : 0.07, transform: `rotate(-8deg) translateY(${Math.sin(f / 50) * 10}px) scale(${1 + 0.015 * Math.sin(f / 44)})`, whiteSpace: 'nowrap', pointerEvents: 'none'}}>
            {ghost}
          </div>
        </>
      )}
      {/* sahna */}
      {(Art || s.arabic) && (
        <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, transform: `translateX(${camPan}px) scale(${camZoom})`, transformOrigin: '50% 72%'}}>
          <svg viewBox="0 0 760 520" width={artW} height={artH} style={{position: 'absolute', left: (W - artW) / 2, top: H - artH - lift, overflow: 'visible', filter: 'drop-shadow(0 22px 26px rgba(0,0,0,0.45))'}}>
            {s.arabic ? <NameOrnament n={f} arabic={s.arabic} index={s.idx} tone={s.tone} /> : Art ? <Art n={f} /> : null}
          </svg>
        </div>
      )}
      {/* yuqori matn */}
      <div style={{position: 'absolute', left: 90, width: 900, top: title ? 120 : isCta ? 240 : 205, textAlign: 'center', opacity: topA, transform: `translateY(${(1 - topA) * 36}px) scale(${0.92 + 0.08 * topA})`, fontFamily: '"Playfair Display","Noto Sans Devanagari","Inter",serif', fontWeight: 700, color: P.cream, textShadow: '0 6px 40px rgba(0,0,0,0.55), 0 0 36px rgba(233,169,59,0.35)'}}>
        {title && s.hero && <div style={{fontSize: 230, lineHeight: 1, color: P.saffron}}>{s.hero}</div>}
        {!title && s.total && (
          <div style={{fontFamily: 'Inter,"Noto Sans Devanagari",sans-serif', fontSize: 24, fontWeight: 600, letterSpacing: lang === 'hi' ? 0 : 8, color: 'rgba(243,233,210,0.62)', marginBottom: 14}}>{L.namesLabel}</div>
        )}
        {big && (
          <div style={{fontSize: title ? 88 : fitCine(big, 880, isCta ? 82 : 118), lineHeight: 1.1, whiteSpace: 'pre-line', color: isCta ? P.cream : st.accent}}>
            {isCta && s.accent ? <>{big.split(s.accent)[0]}<span style={{color: st.accent}}>{s.accent}</span>{big.split(s.accent)[1] ?? ''}</> : big}
          </div>
        )}
        {title && partLabel && (
          <div style={{fontFamily: 'Inter,"Noto Sans Devanagari",sans-serif', fontSize: names99 ? 30 : 38, fontWeight: 700, letterSpacing: lang === 'hi' ? 0 : 7, color: 'rgba(243,233,210,0.78)', marginTop: 30}}>{partLabel}</div>
        )}
      </div>
      {/* progress: 30 имён — полоса, остальные — звёзды */}
      {!title && s.total && (
        <div style={{position: 'absolute', left: 110, top: 118, width: 860, height: 6, borderRadius: 3, background: 'rgba(255,246,224,0.16)', opacity: ease(prog(f, 2, 14)), overflow: 'hidden'}}>
          <div style={{width: `${Math.min(100, (s.idx / s.total) * 100)}%`, height: '100%', borderRadius: 3, background: `linear-gradient(90deg, ${st.accent}, #FFF2C9)`, boxShadow: '0 0 16px rgba(233,169,59,0.8)'}} />
        </div>
      )}
      {!title && !s.total && (
        <svg width={W} height={40} style={{position: 'absolute', left: 0, top: isCta ? 640 : 118, opacity: ease(prog(f, 2, 14))}}>
          {Array.from({length: 6}, (_, i) => {
            const on = i + 1 <= (isCta ? 6 : s.idx);
            const pop = i + 1 === s.idx ? 1 + 0.45 * Math.max(0, Math.sin(Math.PI * prog(f, 6, 24))) : 1;
            return <polygon key={i} transform={`translate(${W / 2 - 100 + i * 40},20) scale(${pop})`} points={starPts(11)} fill={on ? P.saffron : 'none'} stroke={on ? P.saffron : P.cream} strokeWidth={on ? 0 : 1.5} opacity={on ? 1 : 0.4} />;
          })}
        </svg>
      )}
      {/* subtitr — doim bir xil kenglik, avto-o'lcham, Shorts UI zonasidan yuqorida */}
      {!isCta && s.text && (() => {
        const longest = Math.max(...s.text.split('\n').map((l) => l.length));
        const fs = names99 ? Math.min(38, Math.max(24, 780 / (longest * 0.54))) : 44;
        const part = s.total === 30 ? L.part(1) : s.idx > 60 ? L.part(3) : L.part(2);
        return (
          <div style={{position: 'absolute', left: 100, width: 880, ...(names99 ? {bottom: 165} : {top: title ? 640 : 560}), textAlign: 'center', opacity: subA, transform: `translateY(${(1 - subA) * 18}px)`}}>
            <div style={{background: 'rgba(6,26,33,0.78)', borderRadius: 22, padding: '16px 24px', backdropFilter: 'blur(6px)', fontFamily: 'Inter,"Noto Sans Devanagari","Amiri",sans-serif', fontSize: fs, lineHeight: 1.28, color: '#FFF6E0', fontWeight: 600, whiteSpace: 'pre-line'}}>
              {s.text.split(' ').map((w, i) => {
                const a = clamp(ease(prog(f, 30 + i * 5, 42 + i * 5)));
                return <span key={i} style={{opacity: (names99 ? 0.35 : 0.6) + (names99 ? 0.65 : 0.4) * a, color: a > 0.55 && a < 0.98 ? P.saffron : undefined}}>{w} </span>;
              })}
              {s.src && <div style={{marginTop: 8, fontFamily: 'Inter,"Noto Sans Devanagari",sans-serif', fontSize: names99 ? 23 : 28, letterSpacing: lang === 'hi' ? 0 : 1.5, color: P.saffron, opacity: 0.95}}>{s.total ? `${s.src.replace(L.srcStrip, '')} · ${part}` : s.src}</div>}
            </div>
          </div>
        );
      })()}
      {isCta && (
        <div style={{position: 'absolute', left: 110, width: 860, top: 1060, textAlign: 'center', opacity: subA, transform: `scale(${1 + 0.03 * ease(prog(f, 0, Math.max(1, dur)))})`, transformOrigin: '50% 40%'}}>
          <div style={{fontFamily: 'Inter,"Noto Sans Devanagari",sans-serif', fontSize: 33, lineHeight: 1.55, color: P.cream, marginBottom: 26, padding: '0 10px', whiteSpace: 'pre-line'}}>{s.text}</div>
          <div style={{display: 'inline-flex', alignItems: 'center', gap: 14, border: `3px solid ${P.saffron}`, background: 'rgba(233,169,59,0.16)', borderRadius: 999, padding: '20px 44px', fontFamily: 'Inter,"Noto Sans Devanagari",sans-serif', fontWeight: 700, fontSize: 36, color: P.saffron, transform: `scale(${0.92 + 0.08 * subA + 0.025 * Math.sin(f / 10)})`, boxShadow: '0 0 46px rgba(233,169,59,0.28)'}}>
            {s.button}
          </div>
        </div>
      )}
      <div style={{position: 'absolute', left: 54, top: 120, width: 112, height: 112, borderRadius: '50%', overflow: 'hidden', border: `3px solid ${P.saffron}`, boxShadow: '0 8px 22px rgba(0,0,0,0.45)', background: '#001a4d'}}>
        <Img src={staticFile('logo.png')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </div>
      {/* kinoplyonka: dona, yorug'lik yugurishi, chuqurlik */}
      <AbsoluteFill style={{pointerEvents: 'none', opacity: 0.06, mixBlendMode: 'overlay', backgroundImage: `url(${staticFile('grain.png')})`, backgroundRepeat: 'repeat', backgroundPosition: `${(f * 13) % 512}px ${(f * 17) % 512}px`}} />
      <AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'screen', opacity: 0.09, background: 'linear-gradient(104deg, transparent 44%, #FFE9B0 50%, transparent 56%)', backgroundSize: '230% 100%', backgroundPosition: `${(((f % 210) / 210) * 230) - 65}% 0`}} />
      <AbsoluteFill style={{pointerEvents: 'none', background: 'linear-gradient(180deg, rgba(3,18,24,0.32) 0%, rgba(3,18,24,0) 16%, rgba(3,18,24,0) 76%, rgba(3,18,24,' + (names99 ? 0.5 : 0.25) + ') 100%)'}} />
      <AbsoluteFill style={{pointerEvents: 'none', background: 'radial-gradient(ellipse at 50% 42%, rgba(0,0,0,0) 42%, rgba(0,0,0,' + (names99 ? 0.38 : 0.24) + ') 100%)'}} />
      <AbsoluteFill style={{pointerEvents: 'none', opacity: flash * 0.3, background: 'linear-gradient(115deg, transparent 25%, rgba(255,242,201,0.95) 50%, transparent 75%)', transform: `translateX(${(ease(prog(f, 0, 16)) - 0.5) * 60}%)`}} />
    </AbsoluteFill>
  );
};

const MotherRuCine: React.FC = () => (
  <Fonts>
    <AbsoluteFill style={{background: P.skyTop}}>
      <Audio src={staticFile('voice-ru-mother-mix.mp3')} />
      <TransitionSeries>
        {RU_MOTHER_SCENES.map((s, i) => (
          <React.Fragment key={s.idx}>
            <TransitionSeries.Sequence durationInFrames={RU_SLOTS[i]}>
              <CineRuScene s={s} dur={RU_SLOTS[i]} names99={false} isCta={i === RU_MOTHER_SCENES.length - 1} />
            </TransitionSeries.Sequence>
            {i < RU_MOTHER_SCENES.length - 1 && (
              <TransitionSeries.Transition
                presentation={i % 2 === 0 ? fade() : slide({direction: 'from-right'})}
                timing={springTiming({durationInFrames: RU_TRANS, config: {damping: 180, stiffness: 110, mass: 0.9}})}
              />
            )}
          </React.Fragment>
        ))}
      </TransitionSeries>
    </AbsoluteFill>
  </Fonts>
);

const PhoneRuCine: React.FC = () => (
  <Fonts>
    <AbsoluteFill style={{background: P.skyTop}}>
      <Audio src={staticFile('voice-ru-phone-mix.mp3')} />
      <TransitionSeries>
        {PHONE_SCENES.map((s, i) => (
          <React.Fragment key={s.idx}>
            <TransitionSeries.Sequence durationInFrames={PH_SLOTS[i]}>
              <CineRuScene s={s} dur={PH_SLOTS[i]} names99={false} isCta={i === PHONE_SCENES.length - 1} variant="phone" naturalMotion />
            </TransitionSeries.Sequence>
            {i < PHONE_SCENES.length - 1 && (
              <TransitionSeries.Transition
                presentation={i % 2 === 0 ? fade() : slide({direction: 'from-right'})}
                timing={springTiming({durationInFrames: PH_TRANS, config: {damping: 180, stiffness: 110, mass: 0.9}})}
              />
            )}
          </React.Fragment>
        ))}
      </TransitionSeries>
    </AbsoluteFill>
  </Fonts>
);

const MakePhoneCine = (scenes: Scene[], slots: number[], trans: number, audio: string): React.FC => () => (
  <Fonts>
    <AbsoluteFill style={{background: P.skyTop}}>
      <Audio src={staticFile(audio)} />
      <TransitionSeries>
        {scenes.map((s, i) => (
          <React.Fragment key={s.idx}>
            <TransitionSeries.Sequence durationInFrames={slots[i]}>
              <CineRuScene s={s} dur={slots[i]} names99={false} isCta={i === scenes.length - 1} variant="phone" naturalMotion />
            </TransitionSeries.Sequence>
            {i < scenes.length - 1 && (
              <TransitionSeries.Transition
                presentation={i % 2 === 0 ? fade() : slide({direction: 'from-right'})}
                timing={springTiming({durationInFrames: trans, config: {damping: 180, stiffness: 110, mass: 0.9}})}
              />
            )}
          </React.Fragment>
        ))}
      </TransitionSeries>
    </AbsoluteFill>
  </Fonts>
);

const PhoneEnCine = MakePhoneCine(PHONE_EN_SCENES, PHONE_EN_SLOTS, PHONE_EN_TRANS, 'voice-en-phone-mix.mp3');
const PhoneHiCine = MakePhoneCine(PHONE_HI_SCENES, PHONE_HI_SLOTS, PHONE_HI_TRANS, 'voice-hi-phone-mix.mp3');
const PhoneIdCine = MakePhoneCine(PHONE_ID_SCENES, PHONE_ID_SLOTS, PHONE_ID_TRANS, 'voice-id-phone-mix.mp3');

// V2 — art-led uslub (yangi): fon rasmi butun ekran, matn har sahnada boshqa joyda
const MakeV2 = (scenes: Scene[], slots: number[], variant: 'shukr' | 'tavba' | 'duo' | 'sabr', audio: string): React.FC => () => (
  <Fonts>
    <AbsoluteFill style={{background: '#07090F'}}>
      <Audio src={staticFile(audio)} />
      <TransitionSeries>
        {scenes.map((s, i) => (
          <React.Fragment key={s.idx}>
            <TransitionSeries.Sequence durationInFrames={slots[i]}>
              <SceneV2 s={s} dur={slots[i]} variant={variant} isCta={i === scenes.length - 1} />
            </TransitionSeries.Sequence>
            {i < scenes.length - 1 && (
              <TransitionSeries.Transition presentation={fade()} timing={springTiming({durationInFrames: 20, config: {damping: 200, stiffness: 120, mass: 0.8}})} />
            )}
          </React.Fragment>
        ))}
      </TransitionSeries>
    </AbsoluteFill>
  </Fonts>
);

// V3 — «3 AM ANSWERS»: tungi xona. Har til uchun o'z o'tishlar to'plami (takrorlanmasin).
type V3Lang = 'en' | 'ru' | 'hi' | 'id';
const V3_TRANS: Record<V3Lang, Array<() => ReturnType<typeof fade>>> = {
  en: [() => blurSlide({direction: 'from-right'}) as any, () => zoomBlur({} as any) as any, () => crossZoom({} as any) as any],
  ru: [() => filmBurn({} as any) as any, () => blurSlide({direction: 'from-left'}) as any, () => pushCut() as any],
  hi: [() => zoomInOut({} as any) as any, () => filmBurn({} as any) as any, () => blurSlide({direction: 'from-top'}) as any],
  id: [() => pushCut() as any, () => crossZoom({} as any) as any, () => filmBurn({} as any) as any]
};
const MakeV3 = (scenes: typeof EMPTY_EN_SCENES, slots: number[], audio: string, lang: V3Lang, theme: 'night' | 'storm' = 'night', transSet?: Array<() => any>): React.FC => {
  const set = transSet ?? (V3_TRANS[lang] as Array<() => any>);
  return () => (
    <Fonts>
      <AbsoluteFill style={{background: '#05070D'}}>
        <Audio src={staticFile(audio)} />
        <TransitionSeries>
          {scenes.map((s, i) => (
            <React.Fragment key={i}>
              <TransitionSeries.Sequence durationInFrames={slots[i]}>
                <SceneV3 scenes={scenes} i={i} dur={slots[i]} theme={theme} />
              </TransitionSeries.Sequence>
              {i < scenes.length - 1 && (
                <TransitionSeries.Transition presentation={set[i % set.length]()} timing={springTiming({durationInFrames: 20, config: {damping: 200, stiffness: 120, mass: 0.8}})} />
              )}
            </React.Fragment>
          ))}
        </TransitionSeries>
      </AbsoluteFill>
    </Fonts>
  );
};

const EmptyEn = MakeV3(EMPTY_EN_SCENES, EMPTY_EN_SLOTS, 'voice-en-empty-mix.mp3', 'en');
const EmptyRu = MakeV3(EMPTY_RU_SCENES, EMPTY_RU_SLOTS, 'voice-ru-empty-mix.mp3', 'ru');
const EmptyHi = MakeV3(EMPTY_HI_SCENES, EMPTY_HI_SLOTS, 'voice-hi-empty-mix.mp3', 'hi');
const EmptyId = MakeV3(EMPTY_ID_SCENES, EMPTY_ID_SLOTS, 'voice-id-empty-mix.mp3', 'id');

// EP02 — BO'RON: butunlay boshqa o'tishlar to'plami (EP01 bilan takrorlanmaydi).
const FALL_TRANS: Array<() => any> = [
  () => dreamyZoom({scale: 1.6, rotation: 4}),
  () => dissolve({intensity: 1.4, lineWidth: 1.2}),
  () => linearBlur({intensity: 1.8})
];
const FallEn = MakeV3(FALL_EN_SCENES, FALL_EN_SLOTS, 'voice-en-fall-mix.mp3', 'en', 'storm', FALL_TRANS);

// EP02 RU — bir xil olam, boshqa o'tishlar (en: dreamy/dissolve/blur · ru: iris/linear/crosswarp).
const FALL_RU_TRANS_SET: Array<() => any> = [
  () => iris({width: 1080, height: 1920}),
  () => linearBlur({intensity: 2.4}),
  () => crosswarp({})
];
const FallRu = MakeV3(FALL_RU_SCENES, FALL_RU_SLOTS, 'voice-ru-fall-mix.mp3', 'ru', 'storm', FALL_RU_TRANS_SET);

// PHONE — «ekran olami»: siyan UI, HUD, skanirlar. O'tishlar: swap / ripple / clock-wipe.
const PHONE_SCREEN_TRANS: Array<() => any> = [
  () => clockWipe({width: W, height: H}),
  () => wipe({direction: 'from-top-left'}),
  () => slide({direction: 'from-right'})
];
const MakePhoneScreen = (scenes: ScreenScene[], slots: number[], audio: string): React.FC => () => (
  <Fonts>
    <AbsoluteFill style={{background: '#060A14'}}>
      <Audio src={staticFile(audio)} />
      <TransitionSeries>
        {scenes.map((s, i) => (
          <React.Fragment key={i}>
            <TransitionSeries.Sequence durationInFrames={slots[i]}>
              <SceneScreen scenes={scenes} i={i} dur={slots[i]} />
            </TransitionSeries.Sequence>
            {i < scenes.length - 1 && (
              <TransitionSeries.Transition
                presentation={PHONE_SCREEN_TRANS[i % PHONE_SCREEN_TRANS.length]()}
                timing={springTiming({durationInFrames: 20, config: {damping: 200, stiffness: 120, mass: 0.8}})}
              />
            )}
          </React.Fragment>
        ))}
      </TransitionSeries>
    </AbsoluteFill>
  </Fonts>
);
const PhoneEnScreen = MakePhoneScreen(PHONE_EN_SCREEN, PHONE_EN_SLOTS, 'voice-en-phone-mix.mp3');

// MOTHER — «tong / qog'oz xotira»: iliq krem, arch-deraza, Playfair. O'tishlar: book-flip / fade / push-cut.
const MOM_TRANS: Array<() => any> = [
  () => bookFlip({direction: 'from-right'}),
  () => fade(),
  () => pushCut({flashColor: '#F7EADC', flashOpacity: 0.22})
];
const MakeMom = (scenes: MomScene[], slots: number[], audio: string): React.FC => () => (
  <Fonts>
    <AbsoluteFill style={{background: '#F7EADC'}}>
      <Audio src={staticFile(audio)} />
      <TransitionSeries>
        {scenes.map((s, i) => (
          <React.Fragment key={i}>
            <TransitionSeries.Sequence durationInFrames={slots[i]}>
              <SceneMom scenes={scenes} i={i} dur={slots[i]} />
            </TransitionSeries.Sequence>
            {i < scenes.length - 1 && (
              <TransitionSeries.Transition
                presentation={MOM_TRANS[i % MOM_TRANS.length]()}
                timing={springTiming({durationInFrames: 20, config: {damping: 200, stiffness: 120, mass: 0.8}})}
              />
            )}
          </React.Fragment>
        ))}
      </TransitionSeries>
    </AbsoluteFill>
  </Fonts>
);
const MomEn = MakeMom(MOM_EN_SCENES, MOTHER_EN_SLOTS, 'voice-en-mother-mix.mp3');

// 99 NAMES · bitta uzun video (8:43) · «samoviy qo'lyozma» uslubi: oltin siyoh, astrolyabiya halqalari.
const NAMES99_TRANS_SET: Array<() => any> = [
  () => fade(),
  () => dissolve({intensity: 1.2, lineWidth: 1.4}),
  () => linearBlur({intensity: 1.6})
];
const NAMES99_EN_SCENES: Scene[] = [...NAMES30_EN_SCENES.slice(0, -1), ...NAMES60_EN_SCENES.slice(0, -1), ...NAMES90_EN_SCENES];
const Names99En: React.FC = () => (
  <Fonts>
    <AbsoluteFill style={{background: '#050815'}}>
      <Audio src={staticFile('voice-en-names99-mix.mp3')} />
      <TransitionSeries>
        {NAMES99_EN_SCENES.map((s, i) => (
          <React.Fragment key={i}>
            <TransitionSeries.Sequence durationInFrames={NAMES99_SLOTS[i]}>
              <SceneSky scenes={NAMES99_EN_SCENES} i={i} dur={NAMES99_SLOTS[i]} />
            </TransitionSeries.Sequence>
            {i < NAMES99_EN_SCENES.length - 1 && (
              <TransitionSeries.Transition presentation={NAMES99_TRANS_SET[i % NAMES99_TRANS_SET.length]()} timing={springTiming({durationInFrames: 20, config: {damping: 200, stiffness: 120, mass: 0.8}})} />
            )}
          </React.Fragment>
        ))}
      </TransitionSeries>
    </AbsoluteFill>
  </Fonts>
);

const ShukrRuV2 = MakeV2(SHUKR_RU_SCENES, SHUKR_RU_SLOTS, 'shukr', 'voice-ru-shukr-mix.mp3');
const TavbaRuV2 = MakeV2(TAVBA_RU_SCENES, TAVBA_RU_SLOTS, 'tavba', 'voice-ru-tavba-mix.mp3');
const DuoRuV2 = MakeV2(DUO_RU_SCENES, DUO_RU_SLOTS, 'duo', 'voice-ru-duo-mix.mp3');
const SabrRuV2 = MakeV2(SABR_RU_SCENES, SABR_RU_SLOTS, 'sabr', 'voice-ru-sabr-mix.mp3');
const ShukrIdV2 = MakeV2(SHUKR_ID_SCENES, SHUKR_RU_SLOTS, 'shukr', 'voice-id-shukr-mix.mp3');

const NamesRuCine: React.FC = () => (
  <Fonts>
    <AbsoluteFill style={{background: P.skyTop}}>
      <Audio src={staticFile('voice-ru-names-mix.mp3')} />
      <TransitionSeries>
        {NAMES_SCENES.map((s, i) => (
          <React.Fragment key={s.idx}>
            <TransitionSeries.Sequence durationInFrames={NM_SLOTS[i]}>
              <CineRuScene s={s} dur={NM_SLOTS[i]} isCta={i === NAMES_SCENES.length - 1} />
            </TransitionSeries.Sequence>
            {i < NAMES_SCENES.length - 1 && (
              <TransitionSeries.Transition
                presentation={i % 2 === 0 ? fade() : slide({direction: 'from-right'})}
                timing={springTiming({durationInFrames: NM_TRANS, config: {damping: 180, stiffness: 110, mass: 0.9}})}
              />
            )}
          </React.Fragment>
        ))}
      </TransitionSeries>
    </AbsoluteFill>
  </Fonts>
);

const Names30RuCine: React.FC = () => (
  <Fonts>
    <AbsoluteFill style={{background: P.skyTop}}>
      <Audio src={staticFile('voice-ru-names-30-mix.mp3')} />
      <TransitionSeries>
        {NAMES30_SCENES.map((s, i) => (
          <React.Fragment key={s.idx}>
            <TransitionSeries.Sequence durationInFrames={NM30_SLOTS[i]}>
              <CineRuScene s={s} dur={NM30_SLOTS[i]} isCta={i === NAMES30_SCENES.length - 1} />
            </TransitionSeries.Sequence>
            {i < NAMES30_SCENES.length - 1 && (
              <TransitionSeries.Transition
                presentation={i % 2 === 0 ? fade() : slide({direction: 'from-right'})}
                timing={springTiming({durationInFrames: NM30_TRANS, config: {damping: 180, stiffness: 110, mass: 0.9}})}
              />
            )}
          </React.Fragment>
        ))}
      </TransitionSeries>
    </AbsoluteFill>
  </Fonts>
);

const Names60RuCine: React.FC = () => (
  <Fonts>
    <AbsoluteFill style={{background: P.skyTop}}>
      <Audio src={staticFile('voice-ru-names-60-mix.mp3')} />
      <TransitionSeries>
        {NAMES60_SCENES.map((s, i) => (
          <React.Fragment key={s.idx}>
            <TransitionSeries.Sequence durationInFrames={NM60_SLOTS[i]}>
              <CineRuScene s={s} dur={NM60_SLOTS[i]} isCta={i === NAMES60_SCENES.length - 1} />
            </TransitionSeries.Sequence>
            {i < NAMES60_SCENES.length - 1 && (
              <TransitionSeries.Transition
                presentation={i % 2 === 0 ? fade() : slide({direction: 'from-right'})}
                timing={springTiming({durationInFrames: NM60_TRANS, config: {damping: 180, stiffness: 110, mass: 0.9}})}
              />
            )}
          </React.Fragment>
        ))}
      </TransitionSeries>
    </AbsoluteFill>
  </Fonts>
);

const Names90RuCine: React.FC = () => (
  <Fonts>
    <AbsoluteFill style={{background: P.skyTop}}>
      <Audio src={staticFile('voice-ru-names-90-mix.mp3')} />
      <TransitionSeries>
        {NAMES90_SCENES.map((s, i) => (
          <React.Fragment key={s.idx}>
            <TransitionSeries.Sequence durationInFrames={NM90_SLOTS[i]}>
              <CineRuScene s={s} dur={NM90_SLOTS[i]} isCta={i === NAMES90_SCENES.length - 1} />
            </TransitionSeries.Sequence>
            {i < NAMES90_SCENES.length - 1 && (
              <TransitionSeries.Transition
                presentation={i % 2 === 0 ? fade() : slide({direction: 'from-right'})}
                timing={springTiming({durationInFrames: NM90_TRANS, config: {damping: 180, stiffness: 110, mass: 0.9}})}
              />
            )}
          </React.Fragment>
        ))}
      </TransitionSeries>
    </AbsoluteFill>
  </Fonts>
);

// ——— Tarjima qilingan "99 ism" seriyasi: EN/HI ovoz + matn, RU taymlayni bilan aynan mos ———
const makeLangCine = (scenes: Scene[], slots: number[], trans: number, audio: string, lang: 'ru' | 'en' | 'hi', nat = false, silent = false): React.FC => () => {
  const variant = variantOf(audio);
  return (
  <Fonts>
    <AbsoluteFill style={{background: P.skyTop}}>
      {silent ? null : <Audio src={staticFile(audio)} />}
      <TransitionSeries>
        {scenes.map((s, i) => (
          <React.Fragment key={s.idx}>
            <TransitionSeries.Sequence durationInFrames={slots[i]}>
              <CineRuScene s={s} dur={slots[i]} isCta={i === scenes.length - 1} lang={lang} naturalMotion={nat || variant !== 'names'} variant={variant} />
            </TransitionSeries.Sequence>
            {i < scenes.length - 1 && (
              <TransitionSeries.Transition
                presentation={transFor(variant, i)}
                timing={springTiming({durationInFrames: trans, config: {damping: 180, stiffness: 110, mass: 0.9}})}
              />
            )}
          </React.Fragment>
        ))}
      </TransitionSeries>
    </AbsoluteFill>
  </Fonts>
  );
};

const Names30EnCine = makeLangCine(NAMES30_EN_SCENES, NM30_SLOTS, NM30_TRANS, 'voice-en-names-30-mix.mp3', 'en');
const Names60EnCine = makeLangCine(NAMES60_EN_SCENES, NM60_SLOTS, NM60_TRANS, 'voice-en-names-60-mix.mp3', 'en');
const Names90EnCine = makeLangCine(NAMES90_EN_SCENES, NM90_SLOTS, NM90_TRANS, 'voice-en-names-90-mix.mp3', 'en');
const Names30HiCine = makeLangCine(NAMES30_HI_SCENES, NM30_SLOTS, NM30_TRANS, 'voice-hi-names-30-mix.mp3', 'hi');
const Names60HiCine = makeLangCine(NAMES60_HI_SCENES, NM60_SLOTS, NM60_TRANS, 'voice-hi-names-60-mix.mp3', 'hi');
const Names90HiCine = makeLangCine(NAMES90_HI_SCENES, NM90_SLOTS, NM90_TRANS, 'voice-hi-names-90-mix.mp3', 'hi');
const SabrRuCine = makeLangCine(SABR_RU_SCENES, SABR_RU_SLOTS, SABR_RU_TRANS, 'voice-ru-sabr-mix.mp3', 'ru');
const SabrEnCine = makeLangCine(SABR_EN_SCENES, SABR_EN_SLOTS, SABR_EN_TRANS, 'voice-en-sabr-mix.mp3', 'en');
const SabrHiCine = makeLangCine(SABR_HI_SCENES, SABR_HI_SLOTS, SABR_HI_TRANS, 'voice-hi-sabr-mix.mp3', 'hi');
const ShukrRuCine = makeLangCine(SHUKR_RU_SCENES, SHUKR_RU_SLOTS, SHUKR_RU_TRANS, 'voice-ru-shukr-mix.mp3', 'ru');
const ShukrEnCine = makeLangCine(SHUKR_EN_SCENES, SHUKR_EN_SLOTS, SHUKR_EN_TRANS, 'voice-en-shukr-mix.mp3', 'en');
const ShukrHiCine = makeLangCine(SHUKR_HI_SCENES, SHUKR_HI_SLOTS, SHUKR_HI_TRANS, 'voice-hi-shukr-mix.mp3', 'hi');
const TavbaRuCine = makeLangCine(TAVBA_RU_SCENES, TAVBA_RU_SLOTS, TAVBA_RU_TRANS, 'voice-ru-tavba-mix.mp3', 'ru', true);
const TavbaEnCine = makeLangCine(TAVBA_EN_SCENES, TAVBA_EN_SLOTS, TAVBA_EN_TRANS, 'voice-en-tavba-mix.mp3', 'en', true);
const TavbaHiCine = makeLangCine(TAVBA_HI_SCENES, TAVBA_HI_SLOTS, TAVBA_HI_TRANS, 'voice-hi-tavba-mix.mp3', 'hi', true);
const DuoRuCine = makeLangCine(DUO_RU_SCENES, DUO_RU_SLOTS, DUO_RU_TRANS, 'voice-ru-duo-mix.mp3', 'ru', true);
const DuoEnCine = makeLangCine(DUO_EN_SCENES, DUO_EN_SLOTS, DUO_EN_TRANS, 'voice-en-duo-mix.mp3', 'en', true);
const DuoHiCine = makeLangCine(DUO_HI_SCENES, DUO_HI_SLOTS, DUO_HI_TRANS, 'voice-hi-duo-mix.mp3', 'hi', true);
const NamozRuCine = makeLangCine(NAMOZ_RU_SCENES, NAMOZ_RU_SLOTS, NAMOZ_RU_TRANS, 'voice-ru-namoz-mix.mp3', 'ru', true);
const NamozEnCine = makeLangCine(NAMOZ_EN_SCENES, NAMOZ_EN_SLOTS, NAMOZ_EN_TRANS, 'voice-en-namoz-mix.mp3', 'en', true);
const NamozHiCine = makeLangCine(NAMOZ_HI_SCENES, NAMOZ_HI_SLOTS, NAMOZ_HI_TRANS, 'voice-hi-namoz-mix.mp3', 'hi', true);
// Tawakkul: klon ovoz bilan (voice-en-tawakkul-mix.mp3).
const TawakkulEnCine = makeLangCine(TAWAKKUL_EN_SCENES, TAWAKKUL_EN_SLOTS, TAWAKKUL_EN_TRANS, 'voice-en-tawakkul-mix.mp3', 'en', true);

const MotherRu: React.FC = () => (
  <Fonts>
    <AbsoluteFill style={{background: P.skyTop}}>
      <Audio src={staticFile('voice-ru-mother-mix.mp3')} />
      <TransitionSeries>
        {RU_MOTHER_SCENES.map((s, i) => (
          <React.Fragment key={s.idx}>
            <TransitionSeries.Sequence durationInFrames={RU_SLOTS[i]}>
              <RuScene s={s} dur={RU_SLOTS[i]} steps={6} isCta={i === RU_MOTHER_SCENES.length - 1} />
            </TransitionSeries.Sequence>
            {i < RU_MOTHER_SCENES.length - 1 && (
              <TransitionSeries.Transition
                presentation={i % 2 === 0 ? fade() : slide({direction: 'from-right'})}
                timing={springTiming({durationInFrames: RU_TRANS, config: {damping: 180, stiffness: 110, mass: 0.9}})}
              />
            )}
          </React.Fragment>
        ))}
      </TransitionSeries>
    </AbsoluteFill>
  </Fonts>
);

// «Аль-Фатиха» - длинный формат 16:9 (горизонтальный): разговор с Аллахом.
const FAT_TRANS_SET: Array<() => any> = [
  () => fade(),
  () => slide({direction: 'from-right'}),
  () => dissolve({intensity: 1.2, lineWidth: 1.2}),
  () => zoomBlur({} as any),
  () => iris({width: 1920, height: 1080}),
  () => crosswarp({} as any),
  () => filmBurn({} as any),
  () => clockWipe({width: 1920, height: 1080}),
  () => bookFlip({direction: 'from-right'} as any),
];
const FatihaRuLong: React.FC = () => (
  <Fonts>
    <AbsoluteFill style={{background: '#05070D'}}>
      <Audio src={staticFile('voice-ru-fatiha-mix.mp3')} />
      <TransitionSeries>
        {FATIHA_RU_SCENES.map((s, i) => (
          <React.Fragment key={i}>
            <TransitionSeries.Sequence durationInFrames={FAT_RU_SLOTS[i]}>
              <LongScene s={s} dur={FAT_RU_SLOTS[i]} isCta={i === FATIHA_RU_SCENES.length - 1} />
            </TransitionSeries.Sequence>
            {i < FATIHA_RU_SCENES.length - 1 && (
              <TransitionSeries.Transition
                presentation={FAT_TRANS_SET[i % FAT_TRANS_SET.length]()}
                timing={springTiming({durationInFrames: FAT_RU_TRANS, config: {damping: 180, stiffness: 110, mass: 0.9}})}
              />
            )}
          </React.Fragment>
        ))}
      </TransitionSeries>
    </AbsoluteFill>
  </Fonts>
);

// Inglizcha versiya - o'z o'tishlar to'plami va «tungi» uslubi bilan (STYLE-BANK qoidasi).
const FAT_EN_TRANS_SET: Array<() => any> = [
  () => dreamyZoom({scale: 1.5, rotation: 3} as any),
  () => linearBlur({intensity: 1.6} as any),
  () => wipe({direction: 'from-top-left'} as any),
  () => pushCut(),
  () => zoomInOut({} as any),
  () => crossZoom({} as any),
  () => dissolve({intensity: 1.4, lineWidth: 1.1}),
];
const FatihaEnLong: React.FC = () => (
  <Fonts>
    <AbsoluteFill style={{background: '#04060F'}}>
      <Audio src={staticFile('voice-en-fatiha-mix.mp3')} />
      <TransitionSeries>
        {FATIHA_EN_SCENES.map((s, i) => (
          <React.Fragment key={i}>
            <TransitionSeries.Sequence durationInFrames={FATIHA_EN_SLOTS[i]}>
              <LongScene s={s} dur={FATIHA_EN_SLOTS[i]} isCta={i === FATIHA_EN_SCENES.length - 1} lang="en" variant="night" />
            </TransitionSeries.Sequence>
            {i < FATIHA_EN_SCENES.length - 1 && (
              <TransitionSeries.Transition
                presentation={FAT_EN_TRANS_SET[i % FAT_EN_TRANS_SET.length]()}
                timing={springTiming({durationInFrames: FATIHA_EN_TRANS, config: {damping: 180, stiffness: 110, mass: 0.9}})}
              />
            )}
          </React.Fragment>
        ))}
      </TransitionSeries>
    </AbsoluteFill>
  </Fonts>
);

// «Ramadan» - inglizcha uzun format 16:9; sahnalar ovoz vaqtlariga moslangan.
import {RAM_SCENES, RAM_SLOTS, RAM_TRANS} from './ramadanEnScenes';
import {RAM_TOTAL} from './ramadanEnTiming';
import {QiblaEnLong} from './QiblaEn';
import {QIBLA_TOTAL} from './qiblaEnTiming';

const RAM_TRANS_SET: Array<() => any> = [
  () => dissolve({intensity: 1.3, lineWidth: 1.2}),
  () => zoomBlur({} as any),
  () => fade(),
  () => crosswarp({} as any),
  () => slide({direction: 'from-left'}),
  () => iris({width: 1920, height: 1080}),
  () => clockWipe({width: 1920, height: 1080}),
  () => filmBurn({} as any),
];
const RamadanEnLong: React.FC = () => {
  const f = useCurrentFrame();
  const zoom = 1 + 0.05 * (f / RAM_TOTAL); // sekin global zoom: sahna "muzlab" qolmaydi
  const ty = -12 * (f / RAM_TOTAL);
  const Drift: React.FC<{dur: number; seed: number; children: React.ReactNode}> = ({dur, seed, children}) => {
    const lf = useCurrentFrame(); // TransitionSeries.Sequence ichida lokal kadr
    const k = Math.min(1, Math.max(0, lf / Math.max(1, dur)));
    const s = seed % 2 === 0 ? 1 + 0.035 * k : 1.035 - 0.035 * k;
    return <AbsoluteFill style={{transform: `scale(${s.toFixed(5)})`, transformOrigin: seed % 3 === 0 ? '40% 45%' : '60% 50%'}}>{children}</AbsoluteFill>;
  };
  return (
    <Fonts>
      <AbsoluteFill style={{background: '#05070D'}}>
        <Audio src={staticFile('voice-en-ramadan.mp3')} />
        <AbsoluteFill style={{transform: `scale(${zoom.toFixed(5)}) translateY(${ty.toFixed(2)}px)`, transformOrigin: '50% 50%'}}>
          <TransitionSeries>
            {RAM_SCENES.map((s, i) => (
              <React.Fragment key={i}>
                <TransitionSeries.Sequence durationInFrames={RAM_SLOTS[i]}>
                  <Drift dur={RAM_SLOTS[i]} seed={i}>
                    <LongScene s={s} dur={RAM_SLOTS[i]} isCta={i === RAM_SCENES.length - 1} lang="en" />
                  </Drift>
                </TransitionSeries.Sequence>
                {i < RAM_SCENES.length - 1 && (
                  <TransitionSeries.Transition
                    presentation={RAM_TRANS_SET[i % RAM_TRANS_SET.length]()}
                    timing={linearTiming({durationInFrames: RAM_TRANS})}
                  />
                )}
              </React.Fragment>
            ))}
          </TransitionSeries>
        </AbsoluteFill>
      </AbsoluteFill>
    </Fonts>
  );
};

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Main" component={Main} durationInFrames={TOTAL} fps={FPS} width={W} height={H} />
    <Composition id="Uzbek" component={Uzbek} durationInFrames={UZ_TOTAL} fps={FPS} width={W} height={H} />
    <Composition id="Rus" component={Rus} durationInFrames={RU_TOTAL} fps={FPS} width={W} height={H} />
    <Composition id="Burden" component={Burden} durationInFrames={BURDEN_TOTAL} fps={FPS} width={W} height={H} />
    <Composition id="BurdenEn" component={BurdenEn} durationInFrames={EN_TOTAL} fps={FPS} width={W} height={H} />
    <Composition id="BurdenHi" component={BurdenHi} durationInFrames={HI_TOTAL} fps={FPS} width={W} height={H} />
    <Composition id="MotherRu" component={MotherRu} durationInFrames={MOTHER_TOTAL} fps={FPS} width={W} height={H} />
    <Composition id="MotherRuCine" component={MotherRuCine} durationInFrames={MOTHER_TOTAL} fps={FPS} width={W} height={H} />
    <Composition id="PhoneRu" component={PhoneRuCine} durationInFrames={PH_TOTAL} fps={FPS} width={W} height={H} />
    <Composition id="PhoneEn" component={PhoneEnCine} durationInFrames={PHONE_EN_TOTAL} fps={FPS} width={W} height={H} />
    <Composition id="PhoneHi" component={PhoneHiCine} durationInFrames={PHONE_HI_TOTAL} fps={FPS} width={W} height={H} />
    <Composition id="PhoneId" component={PhoneIdCine} durationInFrames={PHONE_ID_TOTAL} fps={FPS} width={W} height={H} />
    <Composition id="NamesRu" component={NamesRuCine} durationInFrames={NM_TOTAL} fps={FPS} width={W} height={H} />
    <Composition id="Names30Ru" component={Names30RuCine} durationInFrames={NM30_TOTAL} fps={FPS} width={W} height={H} />
    <Composition id="Names60Ru" component={Names60RuCine} durationInFrames={NM60_TOTAL} fps={FPS} width={W} height={H} />
    <Composition id="Names90Ru" component={Names90RuCine} durationInFrames={NM90_TOTAL} fps={FPS} width={W} height={H} />
    <Composition id="Names30En" component={Names30EnCine} durationInFrames={NM30_TOTAL} fps={FPS} width={W} height={H} />
    <Composition id="Names60En" component={Names60EnCine} durationInFrames={NM60_TOTAL} fps={FPS} width={W} height={H} />
    <Composition id="Names90En" component={Names90EnCine} durationInFrames={NM90_TOTAL} fps={FPS} width={W} height={H} />
    <Composition id="Names30Hi" component={Names30HiCine} durationInFrames={NM30_TOTAL} fps={FPS} width={W} height={H} />
    <Composition id="Names60Hi" component={Names60HiCine} durationInFrames={NM60_TOTAL} fps={FPS} width={W} height={H} />
    <Composition id="Names90Hi" component={Names90HiCine} durationInFrames={NM90_TOTAL} fps={FPS} width={W} height={H} />
    <Composition id="SabrRu" component={SabrRuCine} durationInFrames={SABR_RU_TOTAL} fps={FPS} width={W} height={H} />
    <Composition id="SabrEn" component={SabrEnCine} durationInFrames={SABR_EN_TOTAL} fps={FPS} width={W} height={H} />
    <Composition id="SabrHi" component={SabrHiCine} durationInFrames={SABR_HI_TOTAL} fps={FPS} width={W} height={H} />
    <Composition id="ShukrRu" component={ShukrRuCine} durationInFrames={SHUKR_RU_TOTAL} fps={FPS} width={W} height={H} />
    <Composition id="ShukrEn" component={ShukrEnCine} durationInFrames={SHUKR_EN_TOTAL} fps={FPS} width={W} height={H} />
    <Composition id="ShukrHi" component={ShukrHiCine} durationInFrames={SHUKR_HI_TOTAL} fps={FPS} width={W} height={H} />
    <Composition id="TavbaRu" component={TavbaRuCine} durationInFrames={TAVBA_RU_TOTAL} fps={FPS} width={W} height={H} />
    <Composition id="TavbaEn" component={TavbaEnCine} durationInFrames={TAVBA_EN_TOTAL} fps={FPS} width={W} height={H} />
    <Composition id="TavbaHi" component={TavbaHiCine} durationInFrames={TAVBA_HI_TOTAL} fps={FPS} width={W} height={H} />
    <Composition id="DuoRu" component={DuoRuCine} durationInFrames={DUO_RU_TOTAL} fps={FPS} width={W} height={H} />
    <Composition id="DuoEn" component={DuoEnCine} durationInFrames={DUO_EN_TOTAL} fps={FPS} width={W} height={H} />
    <Composition id="DuoHi" component={DuoHiCine} durationInFrames={DUO_HI_TOTAL} fps={FPS} width={W} height={H} />
    <Composition id="NamozRu" component={NamozRuCine} durationInFrames={NAMOZ_RU_TOTAL} fps={FPS} width={W} height={H} />
    <Composition id="NamozEn" component={NamozEnCine} durationInFrames={NAMOZ_EN_TOTAL} fps={FPS} width={W} height={H} />
    <Composition id="NamozHi" component={NamozHiCine} durationInFrames={NAMOZ_HI_TOTAL} fps={FPS} width={W} height={H} />
    <Composition id="TawakkulEn" component={TawakkulEnCine} durationInFrames={TAWAKKUL_EN_TOTAL} fps={FPS} width={W} height={H} />
    <Composition id="ShukrRuV2" component={ShukrRuV2} durationInFrames={SHUKR_RU_TOTAL} fps={FPS} width={W} height={H} />
    <Composition id="FatihaRu" component={FatihaRuLong} durationInFrames={FAT_RU_TOTAL} fps={FPS} width={1920} height={1080} />
    <Composition id="FatihaEn" component={FatihaEnLong} durationInFrames={FATIHA_EN_TOTAL} fps={FPS} width={1920} height={1080} />
    <Composition id="RamadanEn" component={RamadanEnLong} durationInFrames={RAM_TOTAL} fps={FPS} width={1920} height={1080} />
    <Composition id="QiblaEn" component={QiblaEnLong} durationInFrames={QIBLA_TOTAL} fps={FPS} width={1920} height={1080} />
    <Composition id="TavbaRuV2" component={TavbaRuV2} durationInFrames={TAVBA_RU_TOTAL} fps={FPS} width={W} height={H} />
    <Composition id="DuoRuV2" component={DuoRuV2} durationInFrames={DUO_RU_TOTAL} fps={FPS} width={W} height={H} />
    <Composition id="SabrRuV2" component={SabrRuV2} durationInFrames={SABR_RU_TOTAL} fps={FPS} width={W} height={H} />
    <Composition id="ShukrIdV2" component={ShukrIdV2} durationInFrames={SHUKR_RU_TOTAL} fps={FPS} width={W} height={H} />
    <Composition id="EmptyEn" component={EmptyEn} durationInFrames={EMPTY_EN_TOTAL} fps={FPS} width={W} height={H} />
    <Composition id="EmptyRu" component={EmptyRu} durationInFrames={EMPTY_RU_TOTAL} fps={FPS} width={W} height={H} />
    <Composition id="EmptyHi" component={EmptyHi} durationInFrames={EMPTY_HI_TOTAL} fps={FPS} width={W} height={H} />
    <Composition id="EmptyId" component={EmptyId} durationInFrames={EMPTY_ID_TOTAL} fps={FPS} width={W} height={H} />
    <Composition id="FallEn" component={FallEn} durationInFrames={FALL_EN_TOTAL} fps={FPS} width={W} height={H} />
    <Composition id="FallRu" component={FallRu} durationInFrames={FALL_RU_TOTAL} fps={FPS} width={W} height={H} />
    <Composition id="PhoneEnScreen" component={PhoneEnScreen} durationInFrames={PHONE_EN_TOTAL} fps={FPS} width={W} height={H} />
    <Composition id="MomEn" component={MomEn} durationInFrames={MOTHER_EN_TOTAL} fps={FPS} width={W} height={H} />
    <Composition id="Names99En" component={Names99En} durationInFrames={NAMES99_TOTAL} fps={FPS} width={W} height={H} />
    <Composition id="Names99EnWide" component={Names99En} durationInFrames={NAMES99_TOTAL} fps={FPS} width={1920} height={1080} />
  </>
);
