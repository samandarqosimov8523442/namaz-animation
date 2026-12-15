import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {ART, clamp, ease, prog} from './art';
import {P, type Scene} from './theme';

// 16:9 gorizontal «long format» sahna. Har sahna turi o'z joylashuvi bilan:
//  - split: chapda/o'ngda illyustratsiya + matn ustuni (juft/toq almashinadi)
//  - ayah: markazda arabcha xattotlik + medalyon + tarjima
//  - quote: markazda ulkan sarlavha
//  - title: katta hero so'z
//  - cta: yakuniy chaqiriq
export const LW = 1920;
export const LH = 1080;

type Tone = 'gold' | 'teal' | 'rose' | 'violet';
const PALETTES: Record<Tone, {bg: string; accent: string; soft: string}> = {
  gold: {bg: 'linear-gradient(120deg, #0A2730 0%, #14505C 55%, #1B2A4A 100%)', accent: P.saffron, soft: 'rgba(233,169,59,0.16)'},
  teal: {bg: 'linear-gradient(120deg, #07222B 0%, #0F4A52 50%, #123A4A 100%)', accent: '#7FD8C8', soft: 'rgba(73,199,184,0.18)'},
  rose: {bg: 'linear-gradient(120deg, #1B0F2E 0%, #3D1F4A 50%, #1E2A4A 100%)', accent: '#E8A6D8', soft: 'rgba(217,140,180,0.2)'},
  violet: {bg: 'linear-gradient(120deg, #050E24 0%, #0E2350 55%, #1A1440 100%)', accent: '#A8C8FF', soft: 'rgba(137,168,255,0.2)'},
};

// «Night» varianti: chuqur tungi fon, sovuqroq urg'u ranglari - inglizcha versiya uchun.
const NIGHT_PALETTES: Record<Tone, {bg: string; accent: string; soft: string}> = {
  gold: {bg: 'linear-gradient(135deg, #060B1C 0%, #101A38 55%, #1B1030 100%)', accent: '#F4C15D', soft: 'rgba(244,193,93,0.14)'},
  teal: {bg: 'linear-gradient(135deg, #04140F 0%, #0B2B22 50%, #101A38 100%)', accent: '#8AE0C9', soft: 'rgba(138,224,201,0.15)'},
  rose: {bg: 'linear-gradient(135deg, #150618 0%, #33102E 50%, #101A38 100%)', accent: '#F0A8C8', soft: 'rgba(240,168,200,0.16)'},
  violet: {bg: 'linear-gradient(135deg, #04060F 0%, #0C1230 55%, #171034 100%)', accent: '#A9BCFF', soft: 'rgba(169,188,255,0.16)'},
};

const starPts = (r: number) =>
  Array.from({length: 16}, (_, i) => {
    const a = ((i * 22.5 - 90) * Math.PI) / 180,
      rr = i % 2 ? r * 0.55 : r;
    return `${Math.cos(a) * rr},${Math.sin(a) * rr}`;
  }).join(' ');

const fit = (t: string, max: number, base: number) =>
  Math.min(base, max / (Math.max(...t.split('\n').map((l) => l.length)) * 0.62));

// Islomiy girih naqshi - fonga ingichka oltin to'r
const Girih: React.FC<{id: string; color: string; opacity: number}> = ({id, color, opacity}) => (
  <svg width={LW} height={LH} style={{position: 'absolute', inset: 0, pointerEvents: 'none', opacity}}>
    <defs>
      <pattern id={id} width="180" height="180" patternUnits="userSpaceOnUse">
        <g fill="none" stroke={color} strokeWidth="1.1">
          <rect x="45" y="45" width="90" height="90" transform="rotate(45 90 90)" />
          <rect x="55" y="90" width="70" height="70" />
          <circle cx="90" cy="90" r="28" />
          <path d="M90 0 L90 180 M0 90 L180 90" strokeOpacity="0.35" />
        </g>
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill={`url(#${id})`} />
  </svg>
);

// «Night» uslubi uchun nozik yulduz-to'r naqshi
const StarLattice: React.FC<{id: string; color: string; opacity: number}> = ({id, color, opacity}) => (
  <svg width={LW} height={LH} style={{position: 'absolute', inset: 0, pointerEvents: 'none', opacity}}>
    <defs>
      <pattern id={id} width="140" height="140" patternUnits="userSpaceOnUse">
        <g fill={color} stroke={color} strokeWidth="1">
          <circle cx="70" cy="70" r="2.6" stroke="none" />
          <circle cx="0" cy="0" r="2.6" stroke="none" />
          <circle cx="140" cy="0" r="2.6" stroke="none" />
          <circle cx="0" cy="140" r="2.6" stroke="none" />
          <circle cx="140" cy="140" r="2.6" stroke="none" />
          <path d="M70 44 L70 96 M44 70 L96 70" fill="none" strokeOpacity="0.45" />
        </g>
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill={`url(#${id})`} />
  </svg>
);

// Islomiy arch ramka (illyustratsiya atrofida)
const ArchFrame: React.FC<{color: string; left: number; top: number; w: number; h: number}> = ({color, left, top, w, h}) => {
  const r = w / 2;
  return (
    <svg width={w + 60} height={h + 60} style={{position: 'absolute', left: left - 30, top: top - 30, pointerEvents: 'none', opacity: 0.4}}>
      <path
        d={`M30 ${h + 30} L30 ${r + 30} Q30 30 ${r + 30} 30 Q${w + 30} 30 ${w + 30} ${r + 30} L${w + 30} ${h + 30}`}
        fill="none"
        stroke={color}
        strokeWidth="2.5"
      />
      <path
        d={`M44 ${h + 30} L44 ${r + 38} Q44 44 ${r + 30} 44 Q${w + 16} 44 ${w + 16} ${r + 38} L${w + 16} ${h + 30}`}
        fill="none"
        stroke={color}
        strokeWidth="1"
        strokeDasharray="6 10"
      />
    </svg>
  );
};

// Aylanadigan medalyon - arabcha oyat ortida
const Medallion: React.FC<{color: string; size: number; f: number}> = ({color, size, f}) => (
  <svg width={size} height={size} style={{position: 'absolute', left: LW / 2 - size / 2, top: 400 - size / 2, opacity: 0.3, pointerEvents: 'none'}}>
    {[0, 1, 2].map((i) => (
      <polygon
        key={i}
        points={starPts(size / 2 - i * 46)}
        fill="none"
        stroke={color}
        strokeWidth={i === 1 ? 2 : 1}
        transform={`translate(${size / 2},${size / 2}) rotate(${i * 15 + f / (70 + i * 45)})`}
        opacity={0.55 - i * 0.14}
        strokeDasharray={i === 1 ? '16 20' : undefined}
      />
    ))}
  </svg>
);

// Oyat va tarjima orasidagi bezak chiziq
const Divider: React.FC<{color: string}> = ({color}) => (
  <svg width={420} height={40} style={{margin: '18px auto'}}>
    <line x1="0" y1="20" x2="170" y2="20" stroke={color} strokeWidth="1.4" opacity="0.7" />
    <line x1="250" y1="20" x2="420" y2="20" stroke={color} strokeWidth="1.4" opacity="0.7" />
    <polygon points={starPts(13)} transform="translate(210,20)" fill="none" stroke={color} strokeWidth="1.6" />
  </svg>
);

export const LongScene: React.FC<{s: Scene; dur: number; isCta?: boolean; lang?: 'ru' | 'en' | 'hi' | 'id'; variant?: 'classic' | 'night'}> = ({s, dur, isCta, lang = 'ru', variant = 'classic'}) => {
  const f = useCurrentFrame();
  const tone = (s.tone as Tone) ?? 'gold';
  const night = variant === 'night';
  const st = (night ? NIGHT_PALETTES : PALETTES)[tone] ?? PALETTES.gold;
  const Art = s.art ? ART[s.art] : undefined;
  const title = Boolean(s.hero);
  const enter = ease(prog(f, 8, 34));
  const textIn = ease(prog(f, 18, 40));
  const cam = ease(prog(f, 0, Math.max(1, dur)));
  const flash = 1 - ease(prog(f, 0, 14));
  const big = s.big ? (Array.isArray(s.big) ? s.big.join('\n') : s.big) : '';
  const letterSpacing = lang === 'hi' ? 0 : 6;
  const mode = isCta ? 'cta' : title ? 'title' : s.arabic ? 'ayah' : Art ? (s.idx % 2 === 0 ? 'split' : 'split-r') : 'quote';
  const artSize = 820;

  return (
    <AbsoluteFill style={{background: st.bg, overflow: 'hidden'}}>
      {/* yulduzlar - parallaks */}
      <div style={{position: 'absolute', inset: 0, transform: `translateY(${(cam - 0.5) * 22}px) scale(${1 + 0.012 * cam})`, transformOrigin: '50% 45%'}}>
        <svg width={LW} height={LH}>
          {Array.from({length: 26}, (_, i) => {
            const r1 = (Math.sin(i * 91.7) + 1) / 2,
              r2 = (Math.sin(i * 53.3 + 2) + 1) / 2,
              r3 = (Math.sin(i * 17.1 + 5) + 1) / 2;
            return <polygon key={i} transform={`translate(${60 + r1 * 1800},${60 + r2 * 960})`} points={starPts(6 + r3 * 10)} fill={P.saffron} opacity={0.22 + 0.4 * (0.5 + 0.5 * Math.sin(f / 14 + i))} />;
          })}
          {Array.from({length: 20}, (_, i) => {
            const x = 70 + ((i * 173) % 1780),
              y = 60 + ((i * 311) % 980),
              r = 0.9 + (i % 3) * 0.6;
            return <circle key={`s${i}`} cx={x} cy={y} r={r} fill={i % 3 === 0 ? P.saffron : '#FFF2C9'} opacity={0.2 + 0.3 * Math.abs(Math.sin(f / 22 + i))} />;
          })}
        </svg>
      </div>

      {/* girih naqshi / tungi yulduz-to'r */}
      {night ? (
        <StarLattice id={`lattice-${s.idx}`} color={st.accent} opacity={mode === 'ayah' || mode === 'quote' ? 0.1 : 0.06} />
      ) : (
        <Girih id={`girih-${s.idx}`} color={st.accent} opacity={mode === 'ayah' || mode === 'quote' ? 0.09 : 0.05} />
      )}

      {/* yorug'lik nurlari */}
      <div style={{position: 'absolute', inset: 0, pointerEvents: 'none', mixBlendMode: 'screen', opacity: 0.3, filter: 'blur(34px)', transform: `rotate(${-12 + Math.sin(f / 80) * 1.4}deg)`, transformOrigin: '50% -10%'}}>
        <div style={{position: 'absolute', left: 480, top: -240, width: 180, height: 1800, background: 'linear-gradient(180deg, rgba(255,233,176,0.5), rgba(255,233,176,0.12) 42%, rgba(255,233,176,0) 88%)'}} />
        <div style={{position: 'absolute', left: 900, top: -240, width: 90, height: 1800, background: 'linear-gradient(180deg, rgba(255,233,176,0.7), rgba(255,233,176,0.18) 45%, rgba(255,233,176,0) 90%)'}} />
        <div style={{position: 'absolute', left: 1320, top: -240, width: 220, height: 1800, background: 'linear-gradient(180deg, rgba(255,233,176,0.4), rgba(255,233,176,0.1) 42%, rgba(255,233,176,0) 88%)'}} />
      </div>

      {/* chang zarralari */}
      <svg width={LW} height={LH} style={{position: 'absolute', inset: 0, opacity: 0.5, pointerEvents: 'none'}}>
        {Array.from({length: 24}, (_, i) => {
          const sp = 0.18 + ((i * 7) % 11) / 34;
          const y = LH - ((i * 211 + f * sp) % (LH + 80));
          const x = 70 + ((i * 137) % 1760) + Math.sin(f / 42 + i) * 16;
          const r = 1.2 + (i % 3) * 0.8;
          return <circle key={i} cx={x} cy={y} r={r} fill={i % 4 === 0 ? '#FFF2C9' : st.accent} opacity={0.22 + 0.22 * Math.sin(f / 26 + i)} />;
        })}
      </svg>

      {/* ulkan arabcha ghost */}
      {s.arabic && mode !== 'ayah' && (
        <div style={{position: 'absolute', left: 40, top: 300, width: 1100, fontFamily: '"Amiri", serif', fontSize: 300, lineHeight: 1.2, color: st.accent, opacity: 0.06, textAlign: 'center', transform: `rotate(-6deg) translateY(${Math.sin(f / 50) * 8}px)`, whiteSpace: 'nowrap', pointerEvents: 'none'}}>
          {s.arabic}
        </div>
      )}

      {/* logo */}
      <div style={{position: 'absolute', left: 58, top: 52, width: 92, height: 92, borderRadius: '50%', overflow: 'hidden', border: `3px solid ${P.saffron}`, boxShadow: '0 8px 22px rgba(0,0,0,0.45)', background: '#001a4d'}}>
        <Img src={staticFile('logo.png')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </div>

      {/* progress */}
      {s.total ? (
        <div style={{position: 'absolute', left: 190, top: 88, width: 1580, height: 6, borderRadius: 3, background: 'rgba(255,246,224,0.14)', opacity: ease(prog(f, 2, 14)), overflow: 'hidden'}}>
          <div style={{width: `${Math.min(100, (s.idx / Math.max(1, s.total - 1)) * 100)}%`, height: '100%', borderRadius: 3, background: `linear-gradient(90deg, ${st.accent}, #FFF2C9)`, boxShadow: '0 0 16px rgba(233,169,59,0.8)'}} />
        </div>
      ) : null}

      {/* SPLIT: illyustratsiya + matn (juft: art chapda, toq: art o'ngda) */}
      {(mode === 'split' || mode === 'split-r') && Art && (
        <>
          <div style={{position: 'absolute', left: mode === 'split' ? 60 : LW - 60 - artSize, top: 120, width: artSize, height: 840, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: enter, transform: `translateY(${(cam - 0.5) * -34}px) scale(${1 + 0.05 * cam})`, transformOrigin: '50% 72%'}}>
            <svg viewBox="0 0 760 520" width={artSize} height={(artSize * 520) / 760} style={{overflow: 'visible', filter: 'drop-shadow(0 26px 30px rgba(0,0,0,0.5))'}}>
              <Art n={f} />
            </svg>
          </div>
          <ArchFrame color={st.accent} left={mode === 'split' ? 60 : LW - 60 - artSize} top={210} w={artSize} h={620} />
          <div style={{position: 'absolute', left: mode === 'split' ? 1060 : 100, width: 760, top: 180, textAlign: 'left', display: 'flex', flexDirection: 'column', opacity: enter, transform: `translateY(${(1 - enter) * 30}px)`}}>
            {s.kicker && (
              <div style={{fontFamily: 'Inter,"Noto Sans Devanagari",sans-serif', fontSize: 27, fontWeight: 600, letterSpacing, color: st.accent, opacity: 0.9, marginBottom: 22, textTransform: 'uppercase'}}>
                {s.kicker}
              </div>
            )}
            {big && (
              <div style={{fontFamily: '"Playfair Display","Noto Sans Devanagari","Inter",serif', fontWeight: 700, fontSize: fit(big, 740, 104), lineHeight: 1.12, color: P.cream, whiteSpace: 'pre-line', textShadow: '0 6px 40px rgba(0,0,0,0.5)'}}>
                {big}
              </div>
            )}
            {s.text && (
              <div style={{marginTop: 30, fontFamily: 'Inter,"Noto Sans Devanagari",sans-serif', fontSize: 36, lineHeight: 1.4, color: 'rgba(243,233,210,0.85)', fontWeight: 500}}>
                {s.text.split(' ').map((w, i) => {
                  const a = clamp(ease(prog(f, 20 + i * 3, 32 + i * 3)));
                  return (
                    <span key={i} style={{opacity: 0.35 + 0.65 * a}}>
                      {w}{' '}
                    </span>
                  );
                })}
              </div>
            )}
            {s.src && (
              <div style={{marginTop: 22, display: 'inline-flex', alignSelf: 'flex-start', fontFamily: 'Inter,"Noto Sans Devanagari",sans-serif', fontSize: 25, fontWeight: 600, letterSpacing: lang === 'hi' ? 0 : 1.2, color: st.accent, background: 'rgba(6,26,33,0.55)', borderRadius: 999, padding: '10px 22px', opacity: textIn}}>
                {s.src}
              </div>
            )}
          </div>
        </>
      )}

      {/* AYAH: markazda arabcha xattotlik + medalyon + tarjima */}
      {mode === 'ayah' && (
        <>
          {night ? (
            <svg width={1240} height={560} style={{position: 'absolute', left: 340, top: 140, pointerEvents: 'none', opacity: 0.32}}>
              <rect x="6" y="6" width="1228" height="548" fill="none" stroke={st.accent} strokeWidth="1.4" />
              <rect x="20" y="20" width="1200" height="520" fill="none" stroke={st.accent} strokeWidth="0.8" strokeDasharray="10 9" />
              {[
                [6, 6],
                [1234, 6],
                [6, 554],
                [1234, 554],
              ].map(([x, y], i) => (
                <polygon key={i} points={starPts(10)} transform={`translate(${x},${y})`} fill="none" stroke={st.accent} strokeWidth="1.3" />
              ))}
            </svg>
          ) : (
            <Medallion color={st.accent} size={640} f={f} />
          )}
          <div style={{position: 'absolute', left: 160, width: LW - 320, top: 200, textAlign: 'center', opacity: enter, transform: `translateY(${(1 - enter) * 24}px)`}}>
            {s.kicker && (
              <div style={{fontFamily: 'Inter,"Noto Sans Devanagari",sans-serif', fontSize: 26, fontWeight: 600, letterSpacing, color: st.accent, opacity: 0.85, marginBottom: 26, textTransform: 'uppercase'}}>
                {s.kicker}
              </div>
            )}
            <div style={{fontFamily: '"Amiri", serif', fontSize: fit(s.arabic ?? '', 1380, 130), lineHeight: 1.5, color: st.accent, direction: 'rtl', textShadow: '0 0 38px rgba(233,169,59,0.35)'}}>
              {s.arabic}
            </div>
            <Divider color={st.accent} />
            {big && (
              <div style={{fontFamily: '"Playfair Display","Noto Sans Devanagari",serif', fontWeight: 700, fontSize: fit(big, 1300, 96), lineHeight: 1.1, color: P.cream, whiteSpace: 'pre-line'}}>
                {big}
              </div>
            )}
            {s.text && (
              <div style={{margin: '26px auto 0', maxWidth: 1200, fontFamily: 'Inter,"Noto Sans Devanagari",sans-serif', fontSize: 36, lineHeight: 1.4, color: 'rgba(243,233,210,0.85)', fontWeight: 500}}>
                {s.text.split(' ').map((w, i) => {
                  const a = clamp(ease(prog(f, 20 + i * 3, 32 + i * 3)));
                  return (
                    <span key={i} style={{opacity: 0.35 + 0.65 * a}}>
                      {w}{' '}
                    </span>
                  );
                })}
              </div>
            )}
            {s.src && (
              <div style={{marginTop: 22, display: 'inline-flex', fontFamily: 'Inter,"Noto Sans Devanagari",sans-serif', fontSize: 25, fontWeight: 600, letterSpacing: lang === 'hi' ? 0 : 1.2, color: st.accent, background: 'rgba(6,26,33,0.55)', borderRadius: 999, padding: '10px 22px', opacity: textIn}}>
                {s.src}
              </div>
            )}
          </div>
        </>
      )}

      {/* QUOTE: markazda ulkan sarlavha */}
      {mode === 'quote' && (
        <div style={{position: 'absolute', left: 240, width: LW - 480, top: 260, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: enter, transform: `translateY(${(1 - enter) * 26}px)`}}>
          {s.kicker && (
            <div style={{fontFamily: 'Inter,"Noto Sans Devanagari",sans-serif', fontSize: 27, fontWeight: 600, letterSpacing, color: st.accent, opacity: 0.9, marginBottom: 26, textTransform: 'uppercase'}}>
              {s.kicker}
            </div>
          )}
          {big && (
            <div style={{fontFamily: '"Playfair Display","Noto Sans Devanagari","Inter",serif', fontWeight: 700, fontSize: fit(big, 1400, 120), lineHeight: 1.1, color: P.cream, whiteSpace: 'pre-line', textShadow: '0 6px 40px rgba(0,0,0,0.5)'}}>
              {big}
            </div>
          )}
          {s.text && (
            <div style={{marginTop: 30, maxWidth: 1200, fontFamily: 'Inter,"Noto Sans Devanagari",sans-serif', fontSize: 37, lineHeight: 1.4, color: 'rgba(243,233,210,0.85)', fontWeight: 500}}>
              {s.text.split(' ').map((w, i) => {
                const a = clamp(ease(prog(f, 20 + i * 3, 32 + i * 3)));
                return (
                  <span key={i} style={{opacity: 0.35 + 0.65 * a}}>
                    {w}{' '}
                  </span>
                );
              })}
            </div>
          )}
          {s.src && (
            <div style={{marginTop: 22, display: 'inline-flex', fontFamily: 'Inter,"Noto Sans Devanagari",sans-serif', fontSize: 25, fontWeight: 600, letterSpacing: lang === 'hi' ? 0 : 1.2, color: st.accent, background: 'rgba(6,26,33,0.55)', borderRadius: 999, padding: '10px 22px', opacity: textIn}}>
              {s.src}
            </div>
          )}
        </div>
      )}

      {/* TITLE: katta hero so'z */}
      {mode === 'title' && (
        <div style={{position: 'absolute', left: 160, width: LW - 320, top: 210, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: enter, transform: `translateY(${(1 - enter) * 24}px)`}}>
          {s.kicker && (
            <div style={{fontFamily: 'Inter,"Noto Sans Devanagari",sans-serif', fontSize: 30, fontWeight: 600, letterSpacing: 10, color: st.accent, marginBottom: 30, textTransform: 'uppercase'}}>
              {s.kicker}
            </div>
          )}
          <div style={{fontFamily: '"Playfair Display","Noto Sans Devanagari",serif', fontWeight: 700, fontSize: fit(s.hero ?? '', 1300, 250), lineHeight: 1, color: P.saffron, whiteSpace: 'pre-line', textShadow: '0 0 70px rgba(233,169,59,0.35)'}}>
            {s.hero}
          </div>
          {big && (
            <div style={{marginTop: 28, fontFamily: '"Playfair Display","Noto Sans Devanagari",serif', fontWeight: 700, fontSize: fit(big, 1100, 78), lineHeight: 1.15, color: P.cream, whiteSpace: 'pre-line'}}>
              {big}
            </div>
          )}
          {s.text && (
            <div style={{marginTop: 22, fontFamily: 'Inter,"Noto Sans Devanagari",sans-serif', fontSize: 36, color: 'rgba(243,233,210,0.85)', fontWeight: 500}}>
              {s.text}
            </div>
          )}
          {s.src && (
            <div style={{marginTop: 24, fontFamily: 'Inter,"Noto Sans Devanagari",sans-serif', fontSize: 25, fontWeight: 600, letterSpacing: 1.2, color: st.accent, background: 'rgba(6,26,33,0.55)', borderRadius: 999, padding: '10px 22px', opacity: textIn}}>
              {s.src}
            </div>
          )}
        </div>
      )}

      {/* CTA */}
      {mode === 'cta' && (
        <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 42, padding: '0 240px', textAlign: 'center'}}>
          <div style={{fontFamily: '"Playfair Display","Noto Sans Devanagari",serif', fontWeight: 700, fontSize: fit(big, 1320, 130), lineHeight: 1.1, color: P.cream, whiteSpace: 'pre-line', opacity: enter, transform: `scale(${0.95 + 0.05 * enter})`}}>
            {s.accent && big.includes(s.accent) ? (
              <>
                {big.split(s.accent)[0]}
                <span style={{color: st.accent}}>{s.accent}</span>
                {big.split(s.accent)[1] ?? ''}
              </>
            ) : (
              big
            )}
          </div>
          {s.button && (
            <div style={{display: 'inline-flex', alignItems: 'center', gap: 14, border: `3px solid ${st.accent}`, background: 'rgba(233,169,59,0.16)', borderRadius: 999, padding: '22px 52px', fontFamily: 'Inter,"Noto Sans Devanagari",sans-serif', fontWeight: 700, fontSize: 38, color: st.accent, transform: `scale(${0.92 + 0.08 * textIn + 0.025 * Math.sin(f / 10)})`, boxShadow: '0 0 46px rgba(233,169,59,0.28)'}}>
              {s.button}
            </div>
          )}
          {s.text && (
            <div style={{fontFamily: 'Inter,"Noto Sans Devanagari",sans-serif', fontSize: 34, lineHeight: 1.5, color: 'rgba(243,233,210,0.85)', opacity: textIn}}>
              {s.text}
            </div>
          )}
        </div>
      )}

      {/* tartib raqami - tungi uslubda */}
      {night && s.total ? (
        <div style={{position: 'absolute', right: 64, bottom: 48, fontFamily: 'Inter,sans-serif', fontSize: 24, fontWeight: 600, letterSpacing: 6, color: st.accent, opacity: 0.75}}>
          {String(s.idx + 1).padStart(2, '0')} / {s.total}
        </div>
      ) : null}

      {/* kinoplyonka qatlamlari */}
      <AbsoluteFill style={{pointerEvents: 'none', opacity: 0.06, mixBlendMode: 'overlay', backgroundImage: `url(${staticFile('grain.png')})`, backgroundRepeat: 'repeat', backgroundPosition: `${(f * 13) % 512}px ${(f * 17) % 512}px`}} />
      <AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'screen', opacity: 0.08, background: 'linear-gradient(104deg, transparent 44%, #FFE9B0 50%, transparent 56%)', backgroundSize: '230% 100%', backgroundPosition: `${((f % 210) / 210) * 230 - 65}% 0`}} />
      <AbsoluteFill style={{pointerEvents: 'none', background: 'linear-gradient(180deg, rgba(3,18,24,0.3) 0%, rgba(3,18,24,0) 16%, rgba(3,18,24,0) 78%, rgba(3,18,24,0.3) 100%)'}} />
      <AbsoluteFill style={{pointerEvents: 'none', background: 'radial-gradient(ellipse at 50% 42%, rgba(0,0,0,0) 46%, rgba(0,0,0,0.3) 100%)'}} />
      <AbsoluteFill style={{pointerEvents: 'none', opacity: flash * 0.3, background: 'linear-gradient(115deg, transparent 25%, rgba(255,242,201,0.95) 50%, transparent 75%)', transform: `translateX(${(ease(prog(f, 0, 16)) - 0.5) * 60}%)`}} />
    </AbsoluteFill>
  );
};
