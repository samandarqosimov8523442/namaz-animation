// «QIBLA» — inglizcha uzun format (16:9), uslub: tungi osmon + oltin siyoh.
// 35 satr ovozga mos: har sahna o'z satri boshlanishida ochiladi.
import {QIBLA_LINES, QIBLA_TOTAL} from './qiblaEnTiming';

export type QLayout = 'hero' | 'split' | 'split-r' | 'center' | 'ayah' | 'cta';
export type QRow = {
  art: string;
  layout: QLayout;
  kicker?: string;
  hero?: string;
  big?: string;
  text?: string;
  src?: string;
  arabic?: string;
  button?: string;
  accent?: string;
  tone?: 'gold' | 'blue' | 'teal' | 'rose';
};

export const QIBLA_TRANS = 20;

export const QIBLA_ROWS: QRow[] = [
  {art: 'globeMecca', layout: 'hero', kicker: 'ISLAM ACADEMY · SHORT FILM', hero: 'THE QIBLA', big: 'ONE POINT\nON EARTH', text: 'Every day, about two billion people turn toward the same point — not north, not east.', tone: 'gold'},
  {art: 'kaabaArrow', layout: 'split', kicker: 'WHAT IS THE QIBLA', big: 'A DIRECTION,\nNOT A PLACE', text: 'Long before GPS, people found it with stars, shadows and mathematics.', tone: 'blue'},
  {art: 'prayerFigure', layout: 'split-r', kicker: 'WHY DIRECTION MATTERS', big: 'PRAYER IS\nA BODY TURNED', text: 'In Islam, prayer is not only words — a body faces something.', tone: 'teal'},
  {art: 'kaabaArrow', layout: 'ayah', kicker: 'QURAN · SURAH AL-BAQARAH', arabic: 'قَدْ نَرَىٰ تَقَلُّبَ وَجْهِكَ فِي السَّمَاءِ\nفَلَنُوَلِّيَنَّكَ قِبْلَةً تَرْضَاهَا ۚ\nفَوَلِّ وَجْهَكَ شَطْرَ الْمَسْجِدِ الْحَرَامِ', big: 'TURN YOUR FACE TOWARD\nAL-MASJID AL-HARAM', text: '“So turn your face toward al-Masjid al-Haram.”', src: 'Quran 2:144', tone: 'gold'},
  {art: 'question', layout: 'split', kicker: 'FOURTEEN CENTURIES', big: 'WHICH WAY\nFROM HERE?', text: 'One sentence carried a practical question with it.', tone: 'rose'},
  {art: 'sunStick', layout: 'split-r', kicker: 'INSTRUMENT ONE', big: 'THE SUN', text: 'The simplest instrument there is — and the oldest.', tone: 'gold'},
  {art: 'sunStickNoon', layout: 'split', kicker: 'AT NOON', big: 'THE SHADOW\nPOINTS AWAY', text: 'If you know the season, you know the cardinal directions.', tone: 'gold'},
  {art: 'sunMiddayShadow', layout: 'split-r', kicker: 'NORTHERN HEMISPHERE', big: 'THE OLDEST\nCOMPASS', text: 'A vertical stick, its midday shadow — and north.', tone: 'teal'},
  {art: 'starField', layout: 'split', kicker: 'AFTER SUNSET', big: 'THE STARS\nTAKE OVER', text: 'When the sun goes down, the sky becomes the map.', tone: 'blue'},
  {art: 'polaris', layout: 'split-r', kicker: 'IN THE NORTH', big: 'POLARIS\nBARELY MOVES', text: 'Find it, and north is fixed.', tone: 'blue'},
  {art: 'crux', layout: 'split', kicker: 'IN THE SOUTH', big: 'THE SOUTHERN\nCROSS', text: 'In the southern sky, it does the same job.', tone: 'blue'},
  {art: 'bearing', layout: 'split-r', kicker: 'THE FIRST BEARINGS', big: 'NORTH FOUND.\nMECCA ESTIMATED.', text: 'A traveller could estimate the direction to Mecca — crudely at first, then with growing precision.', tone: 'gold'},
  {art: 'astrolabe', layout: 'split', kicker: 'PRECISION', big: 'PRECISION CAME\nFROM MATHEMATICS', text: 'Not sharper eyes — better numbers.', tone: 'gold'},
  {art: 'observatory', layout: 'split-r', kicker: 'ISLAMIC ASTRONOMERS', big: 'THEY MEASURED,\nMAPPED, TABULATED', text: 'Greek geometry, pushed further: the size of the Earth, the coordinates of cities, tables of directions.', tone: 'teal'},
  {art: 'biruni', layout: 'split', kicker: 'AROUND THE YEAR 1000', big: 'AL-BIRUNI\nCALCULATES GHAZNI', text: 'Spherical trigonometry — the same geometry satellites use today.', tone: 'gold'},
  {art: 'greatCircle', layout: 'center', kicker: 'SPHERICAL GEOMETRY', big: 'ON A SPHERE, DIRECTION\nIS NOT A STRAIGHT LINE', text: 'The shortest path between two points is an arc of a great circle.', tone: 'blue'},
  {art: 'flatVsGlobe', layout: 'split', kicker: 'FLAT MAP vs GLOBE', big: 'LOOKS BENT.\nIS AN ARC.', text: 'From Jakarta to Mecca, the shortest path bends on a flat map — on the globe it is a great-circle arc.', tone: 'rose'},
  {art: 'bearingAngle', layout: 'split-r', kicker: 'THE DEFINITION', big: 'QIBLA IS THE BEARING\nOF THAT ARC', text: 'The angle between north and the great-circle path to the Kaaba.', tone: 'gold'},
  {art: 'twoCities', layout: 'split', kicker: 'ONE BUILDING, TWO ANGLES', big: 'NEW YORK 58° NE\nJAKARTA 295° NW', text: 'The same Kaaba — almost opposite directions on the compass.', tone: 'teal'},
  {art: 'opposite', layout: 'split-r', kicker: 'OPPOSITE SIDES', big: 'ALMOST\nBACK TO BACK', text: 'Two people facing the same building can stand almost opposite each other.', tone: 'rose'},
  {art: 'equation', layout: 'center', kicker: 'NO PICTURE TO MEMORISE', big: 'TWO COORDINATES →\nONE ANGLE', text: 'You feed two coordinates into one equation, and the equation returns a direction.', tone: 'gold'},
  {art: 'instruments', layout: 'split', kicker: 'INSTRUMENTS', big: 'ASTROLABE.\nCOMPASS. QIBLA ROSE.', text: 'And maps with a small rose marking the qibla.', tone: 'gold'},
  {art: 'mihrab', layout: 'split-r', kicker: 'IN STONE', big: 'THE MIHRAB', text: 'Mosques wrote the answer in stone: a niche in the wall.', tone: 'teal'},
  {art: 'twoMihrabs', layout: 'split', kicker: 'IN MEDINA', big: 'TWO MIHRABS\nIN ONE MOSQUE', text: 'The direction changed within the Prophet’s lifetime — from Jerusalem to Mecca.', tone: 'gold'},
  {art: 'qiblatayn', layout: 'split-r', kicker: 'MASJID AL-QIBLATAYN', big: 'THE MOSQUE OF\nTHE TWO QIBLAS', text: 'A building that remembers a change of direction.', tone: 'teal'},
  {art: 'phoneQibla', layout: 'split', kicker: 'TODAY', big: 'A LINE OF TILES.\nA NUMBER. A NEEDLE.', text: 'The mihrab is now a line of tiles, a number in an app, or a needle in a phone.', tone: 'blue'},
  {art: 'sphereAngle', layout: 'center', kicker: 'WHAT HAS NOT CHANGED', big: 'A SPHERE. TWO POINTS.\nAN ANGLE.', text: 'The same arithmetic runs from the astrolabe to the satellite.', tone: 'gold'},
  {art: 'space', layout: 'split-r', kicker: 'ABOVE THE EARTH', big: 'WHAT ABOUT\nIN SPACE?', text: 'Orbit changes the question — not the geometry.', tone: 'blue'},
  {art: 'bestEffort', layout: 'split', kicker: 'PRAYER IN SPACE', big: 'WHEN DIRECTION\nIS NOT CERTAIN', text: 'Scholars addressed it; the principle is consistent: where exact direction cannot be determined, a person uses their best effort.', tone: 'teal'},
  {art: 'effortCone', layout: 'split-r', kicker: 'A QUIETLY MODERN IDEA', big: 'THE RULE ASSUMES\nEFFORT, NOT CERTAINTY', text: 'Certainty is not the condition. Sincere effort is.', tone: 'gold'},
  {art: 'sentenceScience', layout: 'split', kicker: 'THE WHOLE STORY', big: 'ONE SENTENCE →\nCENTURIES OF SCIENCE', text: 'Astronomy, geography and craft — all grown from one clear instruction.', tone: 'gold'},
  {art: 'share', layout: 'split-r', kicker: 'A DIRECTION YOU CAN SHARE', big: 'THE SAME NUMBERS\nEVERYWHERE', text: 'Cairo, Tokyo, a village with no electricity — the same equation works.', tone: 'teal'},
  {art: 'lineFromYou', layout: 'split', kicker: 'THE REAL POINT', big: 'NOT A PLACE\nON THE MAP', text: 'The qibla is a line drawn to one point — from wherever you are.', tone: 'gold'},
  {art: 'skyOnly', layout: 'split-r', kicker: 'YOUR TURN', big: 'NO PHONE.\nNO COMPASS. ONLY SKY.', text: 'How would you find the qibla? Tell us in the comments.', tone: 'blue'},
  {art: 'cta', layout: 'cta', kicker: 'ISLAM ACADEMY', big: 'SUBSCRIBE TO\nISLAM ACADEMY', accent: 'ISLAM ACADEMY', button: 'SUBSCRIBE', text: 'Next: how the lunar calendar decides when Ramadan begins.', tone: 'gold'},
];

export const QIBLA_SCENES = QIBLA_ROWS.map((r, idx) => ({...r, idx, total: QIBLA_ROWS.length}));
export type QScene = (typeof QIBLA_SCENES)[number];

// Har sahna o'z satri boshlanishida ochilishi uchun slot uzunliklari:
export const QIBLA_SLOTS: number[] = QIBLA_LINES.map((l, i) =>
  i < QIBLA_LINES.length - 1 ? QIBLA_LINES[i + 1].start - l.start + QIBLA_TRANS : QIBLA_TOTAL - l.start + QIBLA_LINES[0].start,
);
