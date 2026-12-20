import type {Scene} from './theme';
import {RAM_LINES, RAM_TOTAL} from './ramadanEnTiming';

// «RAМADAN» - inglizcha uzun format (16:9). Har sahna o'z satri boshlanishida
// ochiladi: slotlar ovoz vaqtlaridan hisoblanadi (TransitionSeries overlap bilan).
type Row = {
  art?: string;
  kicker?: string;
  big?: string;
  hero?: string;
  arabic?: string;
  text?: string;
  src?: string;
  tone?: string;
  accent?: string;
  button?: string;
};

const ROWS: Row[] = [
  {art: 'rug', hero: 'RAMADAN', kicker: 'ISLAM ACADEMY', big: 'A MONTH WITHOUT\nFOOD AND WATER?', text: 'What happens to the body, week by week', tone: 'gold'},
  {art: 'night', kicker: 'CALMLY, WITHOUT MYTHS', big: 'WHAT DOES\nSCIENCE SAY?', text: "Let's go through it together", tone: 'teal'},
  {art: 'fajr', kicker: 'WHAT IS RAMADAN', big: 'DAWN TO\nSUNSET', text: 'The ninth month of the lunar calendar: Fajr to Maghrib', src: 'Quran 2:185', tone: 'violet'},
  {art: 'sunarc', kicker: 'THE FIRST HOURS', big: 'AFTER\nSUHOOR', text: 'Blood sugar holds at its usual level', tone: 'gold'},
  {art: 'hourglass', kicker: 'ENERGY', big: 'GLUCOSE,\nTHEN GLYCOGEN', text: 'When glucose runs low, the liver reserve takes over', tone: 'rose'},
  {art: 'hourglass', big: 'ABOUT A DAY\nOF RESERVE', text: 'A day of fasting does not drain it completely', tone: 'teal'},
  {art: 'night', kicker: 'BY EVENING', big: 'TIREDNESS\nCOMES IN WAVES', text: 'Hunger rises at your usual mealtime, then fades', tone: 'violet'},
  {art: 'sunarc', big: 'HUNGER PEAKS,\nTHEN FADES', text: 'Strongest at lunch time, gone an hour later', tone: 'gold'},
  {art: 'sunarc', big: 'THIRST IS\nHARDER', text: 'Mild dehydration is one of the most common complaints', tone: 'gold'},
  {art: 'hourglass', big: 'HEADACHE\nAND DIZZINESS', text: 'Urine becomes more concentrated', tone: 'rose'},
  {art: 'sunarc', kicker: 'DOCTORS ADVISE', big: 'WATER BETWEEN\nIFTAR AND SUHOOR', text: 'Plus vegetables and fruit: they hold a lot of water', tone: 'teal'},
  {art: 'sunarc', big: 'HOT SUMMER?\nEXTRA CARE', text: 'Heat makes dehydration come faster', tone: 'violet'},
  {art: 'night', kicker: 'THE FIRST DAYS', big: 'THE HARDEST\n3-4 DAYS', text: 'New routine, broken sleep, caffeine withdrawal', tone: 'gold'},
  {art: 'fajr', kicker: 'ONE WEEK IN', big: 'THE BODY\nADAPTS', text: 'Not a miracle - adaptation, and it differs per person', tone: 'teal'},
  {art: 'scales', kicker: 'WEEKS 2-3', big: '1-2 KG\nON AVERAGE', text: 'Often comes back after the month if old habits return', src: 'Several studies', tone: 'rose'},
  {art: 'night', big: 'SLEEP AND\nHORMONES SHIFT', text: 'Regular sleep and meals between iftar and suhoor make it easier', tone: 'violet'},
  {art: 'rows', big: 'SCIENCE IS\nSTILL STUDYING', text: 'No conclusions that apply to everyone', tone: 'gold'},
  {art: 'rug', kicker: 'THE MAIN MEAL', big: 'BREAKING\nTHE FAST', text: 'Traditionally with dates and water', tone: 'teal'},
  {art: 'rug', big: 'DATES:\nENERGY, GENTLY', text: 'Quick energy and a soft start for digestion', tone: 'rose'},
  {art: 'scales', kicker: 'COMMON MISTAKE', big: 'FRIED AND\nSWEET FOOD', text: 'The worst thing to reach for first', tone: 'violet'},
  {art: 'night', big: 'A HEAVY IFTAR\nCOSTS YOU', text: 'It leaves you sluggish and interferes with night prayer', tone: 'gold'},
  {art: 'fajr', kicker: 'SUHOOR', big: "DON'T\nSKIP IT", text: 'A hadith says there is blessing in it', src: 'al-Bukhari, Muslim', tone: 'teal'},
  {art: 'dua', kicker: 'RAMADAN IS NOT A DIET', arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا كُتِبَ عَلَيْكُمُ الصِّيَامُ كَمَا كُتِبَ عَلَى الَّذِينَ مِن قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ', big: 'A TRAINING\nOF THE HEART', text: '"Fasting is prescribed for you as it was for those before you, that you may become God-conscious"', src: 'Quran 2:183', tone: 'gold'},
  {art: 'mihrab', big: 'PATIENCE,\nDISCIPLINE, MERCY', text: 'Compassion for those who go hungry not by choice, and generosity', tone: 'rose'},
  {art: 'jamaat', kicker: 'A CAVEAT', big: 'NOT AT\nANY COST', text: 'Islam does not require fasting at any price', tone: 'violet'},
  {art: 'jamaat', big: 'WHO IS\nEXEMPT', text: 'The sick, travellers, pregnant and nursing women, children, the elderly', tone: 'teal'},
  {art: 'mihrab', big: 'CONSULT\nFIRST', text: 'With a doctor and a scholar if you have diabetes or a chronic condition', tone: 'gold'},
  {art: 'stairs', kicker: 'AFTER A MONTH', big: 'BODY: ADJUSTED.\nHEART: CHANGED?', text: 'Many describe the main change not in weight but in the heart', tone: 'rose'},
  {art: 'duaMoment', big: 'WHAT IS\nHARDEST?', text: 'Hunger, thirst, or sleepless nights? Write in the comments', tone: 'violet'},
  {art: '', big: 'SUBSCRIBE\nTO ISLAM\nACADEMY', accent: 'ISLAM\nACADEMY', button: 'SUBSCRIBE', text: 'New videos every week', tone: 'gold'},
];

export const RAM_TRANS = 10;

// Har sahna o'z satri boshlanishida ochilishi uchun slot uzunliklari:
// start[i+1] = start[i] + slot[i] - TRANS  =>  slot[i] = start[i+1] - start[i] + TRANS
export const RAM_SLOTS: number[] = RAM_LINES.map((l, i) =>
  i < RAM_LINES.length - 1 ? RAM_LINES[i + 1].start - l.start + RAM_TRANS : RAM_TOTAL - l.start + RAM_LINES[0].start,
);

export const RAM_SCENES: Scene[] = ROWS.map((r, i) => ({idx: i, total: ROWS.length, ...r}) as Scene);
