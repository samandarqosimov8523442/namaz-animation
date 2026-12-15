// Cine o'tishlar tizimi: har mavzu (variant) uchun o'z o'tish to'plami.
// Qoida: bir xil o'tish ketma-ket ikki marta takrorlanmaydi; har video o'z uslubida.
// Manba: @remotion/transitions (o'rnatilgan) + STYLE-BANK.md taqsimoti.
import {filmBurn} from '@remotion/transitions/film-burn';
import {crossZoom} from '@remotion/transitions/cross-zoom';
import {blurSlide} from '@remotion/transitions/blur-slide';
import {pushCut} from '@remotion/transitions/push-cut';
import {zoomBlur} from '@remotion/transitions/zoom-blur';
import {dreamyZoom} from '@remotion/transitions/dreamy-zoom';
import {dissolve} from '@remotion/transitions/dissolve';
import {linearBlur} from '@remotion/transitions/linear-blur';
import {iris} from '@remotion/transitions/iris';
import {crosswarp} from '@remotion/transitions/crosswarp';
import {clockWipe} from '@remotion/transitions/clock-wipe';
import {bookFlip} from '@remotion/transitions/book-flip';
import {fade} from '@remotion/transitions/fade';

export type CineVariant = 'names' | 'sabr' | 'shukr' | 'tavba' | 'duo' | 'namoz' | 'phone' | 'tawakkul';

type Maker = () => any;

const W = 1080;
const H = 1920;

// Har variant uchun 3-4 xil o'tish: silliq boshlanish, kuchli o'rta, yumshoq yakun.
export const CINE_TRANS: Record<CineVariant, Maker[]> = {
  // 99 ism: sahna tinch, matn o'zgaradi -> yumshoq dissolve + blur + zoom
  names: [() => dissolve({intensity: 0.8}), () => blurSlide({direction: 'from-right', blur: 14}), () => crossZoom({strength: 0.5}), () => fade()],
  // Sabr: sabr, sukunat -> sekin blur-dissolve, grain, kamdan-kam film-burn
  sabr: [() => dissolve({intensity: 0.7}), () => blurSlide({direction: 'from-left', blur: 12}), () => linearBlur({intensity: 0.7}), () => filmBurn({seed: 7})],
  // Shukr: iliq, minnatdor -> film-burn, dreamy zoom
  shukr: [() => filmBurn({seed: 21}), () => dreamyZoom({rotation: 40, scale: 1.35}), () => blurSlide({direction: 'from-right', blur: 10}), () => dissolve({intensity: 0.8})],
  // Tavba: tungi, burilish -> grain-cross uslubi, crosswarp
  tavba: [() => dissolve({intensity: 0.9}), () => crosswarp({}), () => blurSlide({direction: 'from-bottom', blur: 12}), () => filmBurn({seed: 33})],
  // Duo: duo, qo'llar -> zoom-through, whip-pan
  duo: [() => zoomBlur({rotation: 6}), () => blurSlide({direction: 'from-top', blur: 16}), () => crossZoom({strength: 0.7}), () => pushCut({flashOpacity: 0.12})],
  // Namoz: harakat, yo'nalish -> yon blur-slide, push-cut
  namoz: [
    () => blurSlide({direction: 'from-left', blur: 12}),
    () => pushCut({flashOpacity: 0.1}),
    () => blurSlide({direction: 'from-right', blur: 12}),
    () => crossZoom({strength: 0.5}),
  ],
  // Telefon: ekran olami -> zoom-blur, iris, clock-wipe
  phone: [() => zoomBlur({rotation: 10}), () => iris({width: W, height: H}), () => clockWipe({width: W, height: H}), () => blurSlide({direction: 'from-right', blur: 10})],
  // Tavakkul: ishonch, sukut -> film-burn, blur, dissolve
  tawakkul: [() => filmBurn({seed: 5}), () => blurSlide({direction: 'from-bottom', blur: 12}), () => dissolve({intensity: 0.8}), () => crossZoom({strength: 0.5})],
};

// i-chi sahna o'tishi. Takrorlanmasligi uchun indeks aylana bo'ylab suriladi.
export const cineTransition = (v: CineVariant, i: number) => {
  const set = CINE_TRANS[v];
  return set[i % set.length]();
};

// Yakuniy CTA oldidan: bookFlip yoki iris bilan "appear" effekti (ixtiyoriy).
export const finalTransition = (v: CineVariant) => (v === 'namoz' ? bookFlip({}) : iris({width: W, height: H}));

// Fon gradientini sekin "nafas oldiradigan" variantga aylantiradi:
// burchak 180 -> 200, rang nuqtalari teskari tartibda.
export const driftGradient = (bg: string) => {
  const m = bg.match(/^linear-gradient\((\d+)deg,\s*(.+)\)$/);
  if (!m) return bg;
  const angle = Number(m[1]);
  const stops = m[2].split(/,\s*(?=#[0-9a-fA-F]{3,8}|rgba?\()/);
  const reversed = [...stops].reverse().join(', ');
  return `linear-gradient(${angle + 20}deg, ${reversed})`;
};
