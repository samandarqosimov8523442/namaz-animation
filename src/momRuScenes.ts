import type {MomScene} from './SceneMom';

// «ГДЕ РАЙ?» — ruscha versiya (Ona / MomEn bilan bir xil 9 sahna, bir xil uslub).
// Ovoz: public/voice-ru-mother-mix.mp3 (yangi EN versiya bilan bir xil 1467 kadr taymlayn).
export const MOM_RU_SCENES: MomScene[] = [
  {bg: 'door', kicker: 'ВОПРОС КАЖДОМУ РЕБЁНКУ', big: 'ГДЕ РАЙ?', layout: 'hook'},
  {
    bg: 'heart',
    kicker: 'ДО ТВОЕГО ПЕРВОГО ВДОХА',
    big: '9 МЕСЯЦЕВ\nОНА НОСИЛА ТЕБЯ',
    sub: 'Её сердце билось за двоих — ещё до твоего первого вздоха.',
    layout: 'bottom',
  },
  {
    bg: 'steps',
    kicker: 'ПЕРВЫЕ ГОДЫ',
    big: 'ТВОЙ ПЕРВЫЙ ШАГ —\nК НЕЙ.',
    sub: 'Ты шёл в руки, которые ни разу не устали.',
    layout: 'bottom',
  },
  {
    bg: 'trees',
    kicker: 'ВРЕМЯ',
    big: 'ТЫ СТАЛ ВЫШЕ.\nОНА СТАЛА ТИШЕ.',
    sub: 'Ты называл это взрослением. Она называла это ожиданием.',
    layout: 'bottom',
  },
  {
    bg: 'carry',
    kicker: 'ТВОЙ ЧЕРЕД',
    big: 'ТЕПЕРЬ ТЫ\nНЕСЁШЬ ЕЁ.',
    sub: 'Те же лестницы. Та же любовь. Просто вес поменял руки.',
    layout: 'bottom',
  },
  {
    bg: 'shield',
    kicker: 'НЕВИДИМАЯ СТЕНА',
    big: 'ЕЁ ДУА —\nТВОЙ ЩИТ.',
    sub: 'Даже когда она спит, она молится за тебя.',
    layout: 'bottom',
  },
  {
    bg: 'ayah',
    kicker: 'АЛЛАХ ГОВОРИТ',
    quote: '«Мы заповедали человеку добро к родителям. Его мать носила его, терпя слабость за слабостью.»',
    ar: 'وَوَصَّيْنَا الْإِنسَانَ بِوَالِدَيْهِ',
    src: 'КОРАН 31:14',
    big: '',
    layout: 'quote',
  },
  {
    bg: 'feet',
    kicker: 'ПРОРОК СКАЗАЛ',
    big: 'РАЙ —\nУ ЕЁ НОГ.',
    sub: '«Рай — под ногами ваших матерей.»',
    src: 'АН-НАСАИ 3104',
    layout: 'bottom',
  },
  {
    bg: 'cta',
    big: 'ПОЗВОНИ ЕЙ\nСЕГОДНЯ.',
    sub: 'Одно сообщение. Одна дуа. Прямо сейчас.',
    button: 'Я ПОЗВОНЮ',
    layout: 'cta',
  },
];
