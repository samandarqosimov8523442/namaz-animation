export const W = 1080;
export const H = 1920;
export const FPS = 30;
export const GROUND = 1160; // qog'oz panel yuqori chizig'i
export const P = {
  cream: '#F3E9D2', sand: '#E2D2AE', terra: '#C8553D', terraD: '#9C3F2C',
  teal: '#14505C', tealD: '#0F2E36', skyTop: '#0A2730', skyBot: '#14505C',
  saffron: '#E9A93B', ink: '#14181F', green: '#1F8A78', sage: '#8FA3B8',
};

// Namunadagi kesim vaqtlari (soniya) — audio shu bilan sinxron. 0 = sarlavha, 16 = CTA.
export const CUT_SEC = [0, 1.9, 6.4, 12.5, 18.3333, 23.6, 27.7, 33.4, 38.3667, 45.5333, 50.3, 55, 58.9, 62.4667, 65.7667, 72.3, 80.5333];
export const END_SEC = 86.7729;
export const CUTS = CUT_SEC.map((s) => Math.round(s * FPS));
export const TOTAL = Math.round(END_SEC * FPS);
export const TR = 10; // o'tish uzunligi (kadr)
export const D = 8; // o'tish kesim vaqtidan keyin tugaydi (ovozga moslash uchun kechiktirish)

export type Scene = {
  idx: number; art: string;
  kicker?: string; big?: string | string[]; hero?: string; accent?: string; button?: string; counter?: {pre?: string; to: number; post?: string}; label?: string; after?: string;
  title?: string; text?: string; src?: string;
  arabic?: string; tone?: string; total?: number; part?: string;
};

export const SCENES: Scene[] = [
  {idx: 0, art: 'rug', hero: '15', big: 'НАМАЗОВ\nС ОСОБОЙ\nНАГРАДОЙ'},
  {idx: 1, art: 'kaaba', counter: {pre: '×', to: 100000}, label: 'НАМАЗОВ', title: 'МАСДЖИД АЛЬ-ХАРАМ', text: 'Один намаз здесь лучше 100 000 в других местах', src: 'Ахмад 14694, Ибн Маджа 1406'},
  {idx: 2, art: 'prophet', counter: {pre: '×', to: 1000}, label: 'НАМАЗОВ', title: 'МЕЧЕТЬ ПРОРОКА ﷺ', text: 'Один намаз здесь лучше 1 000 в других мечетях, кроме Масджид аль-Харам', src: 'аль-Бухари 1190, Муслим 1394'},
  {idx: 3, art: 'aqsa', counter: {pre: '×', to: 250}, label: 'НАМАЗОВ', title: 'МЕЧЕТЬ АЛЬ-АКСА', text: 'По одной из достоверных передач, намаз здесь превосходит 250 обычных', src: 'аль-Хаким 8553'},
  {idx: 4, art: 'quba', kicker: 'НАГРАДА КАК ЗА', big: 'УМРА', title: 'МЕЧЕТЬ КУБА', text: 'Совершив омовение дома и помолись в ней — награда как за умру', src: 'Ибн Маджа 1412'},
  {idx: 5, art: 'scales', big: 'ЛУЧШЕ МИРА', after: 'И ВСЕГО, ЧТО В НЁМ', title: '2 РАКААТА ПЕРЕД ФАДЖРОМ', text: 'Они лучше этого мира и всего, что в нём', src: 'Муслим 725'},
  {idx: 6, art: 'sunarc', kicker: 'ЗАБОТА АЛЛАХА', big: 'ДО КОНЦА ДНЯ', title: '4 РАКААТА В НАЧАЛЕ ДНЯ', text: 'Соверши их ради Аллаха — и Он позаботится о тебе до конца дня', src: 'ат-Тирмизи 475'},
  {idx: 7, art: 'stairs', big: '+1 СТЕПЕНЬ\n−1 ГРЕХ', title: 'ШАГИ К МЕЧЕТИ', text: 'Каждый шаг возвышает на одну степень и стирает один грех', src: 'аль-Бухари 647'},
  {idx: 8, art: 'mihrab', kicker: 'НАГРАДА', big: 'МОЛЯЩЕГОСЯ', title: 'ОЖИДАНИЕ НАМАЗА', text: 'Пока ждёшь молитву, тебе пишется награда молящегося. А ангелы просят для тебя прощения и милости', src: 'аль-Бухари 647, Муслим 649'},
  {idx: 9, art: 'rows', kicker: 'БРОСАЛИ БЫ', big: 'ЖРЕБИЙ', after: 'ЗА МЕСТО В НЁМ', title: 'ПЕРВЫЙ РЯД', text: 'Знали бы люди о его награде — бросали бы жребий за место в нём', src: 'аль-Бухари 615, Муслим 437'},
  {idx: 10, art: 'jamaat', counter: {pre: '+', to: 27}, label: 'СТЕПЕНЕЙ', title: 'НАМАЗ С ДЖАМААТОМ', text: 'Он превосходит одиночный на 27 степеней', src: 'аль-Бухари 645, Муслим 650'},
  {idx: 11, art: 'fajr', kicker: 'НАГРАДА КАК ЗА', big: 'ВСЮ НОЧЬ', after: 'В МОЛИТВЕ', title: 'ФАДЖР С ДЖАМААТОМ', text: 'Награда — словно молился всю ночь', src: 'Муслим 656'},
  {idx: 12, art: 'isha', kicker: 'НАГРАДА КАК ЗА', big: 'ПОЛОВИНУ НОЧИ', after: 'В МОЛИТВЕ', title: 'ИША С ДЖАМААТОМ', text: 'Награда — словно молился половину ночи', src: 'Муслим 656'},
  {idx: 13, art: 'night', big: 'ЛУЧШИЙ НАМАЗ', after: 'ПОСЛЕ ОБЯЗАТЕЛЬНЫХ', title: 'НОЧНОЙ НАМАЗ', text: 'Это лучший намаз после обязательных', src: 'Муслим 1163'},
  {idx: 14, art: 'janaza', big: ['1 КИРАТ', '2 КИРАТА'], after: 'КАК ДВЕ ОГРОМНЫЕ ГОРЫ', title: 'ДЖАНАЗА-НАМАЗ', text: 'За молитву — один кират. Остался до погребения — два, подобные двум огромным горам', src: 'аль-Бухари 1325, Муслим 945'},
  {idx: 15, art: 'qadr', counter: {pre: '>', to: 1000}, label: 'МЕСЯЦЕВ', title: 'НОЧЬ ПРЕДОПРЕДЕЛЕНИЯ', text: 'Она лучше тысячи месяцев. Кто проведёт её в молитве с верой и надеждой на награду, тому простятся прежние грехи', src: 'Коран 97:3 · аль-Бухари 1901, Муслим 760'},
  {idx: 16, art: 'cta', big: 'А КАКИЕ ЕЩЁ\nНАМАЗЫ\nС ОСОБОЙ\nНАГРАДОЙ\nТЫ ЗНАЕШЬ?', accent: 'С ОСОБОЙ\nНАГРАДОЙ', button: 'ТЫ С НАМИ', text: 'Напиши в комментариях'},
];

// ——— O'zbekcha qisqa versiya (8 sahna: sarlavha + 6 fakt + CTA) ———
export const UZ_SCENES: Scene[] = [
  {idx: 0, art: 'rug', hero: '6', big: 'NAMOZ\nALOHIDA AJR\nBILAN', kicker: 'ISLOM AKADEMIYASI'},
  {idx: 1, art: 'kaaba', counter: {pre: '×', to: 100000}, label: 'NAMOZ', title: 'MASJID AL-HAROM', text: 'Bu yerdagi bir namoz boshqa joylardagi 100 000 namozdan afzal', src: 'Ahmad 14694, Ibn Moja 1406'},
  {idx: 2, art: 'prophet', counter: {pre: '×', to: 1000}, label: 'NAMOZ', title: 'MASJID AN-NABIY ﷺ', text: 'Bu yerdagi bir namoz boshqa masjidlardagi 1 000 namozdan afzal — Masjid al-Haromdan tashqari', src: 'al-Buxoriy 1190, Muslim 1394'},
  {idx: 3, art: 'aqsa', counter: {pre: '×', to: 250}, label: 'NAMOZ', title: 'MASJID AL-AQSO', text: 'Ishonchli rivoyatlardan biriga ko‘ra, bu yerdagi namoz 250 ta oddiy namozdan afzal', src: 'al-Hokim 8553'},
  {idx: 4, art: 'quba', kicker: 'AJRI', big: 'UMRA', title: 'QUBA MASJIDI', text: 'Uyda tahorat olib, unda namoz o‘qigan kishiga umra ajri beriladi', src: 'Ibn Moja 1412'},
  {idx: 5, art: 'jamaat', counter: {pre: '+', to: 27}, label: 'DARAJAGA', title: 'JAMAAT BILAN NAMOZ', text: 'U yolg‘iz o‘qilgan namozdan 27 daraja afzal', src: 'al-Buxoriy 645, Muslim 650'},
  {idx: 6, art: 'fajr', kicker: 'AJRI', big: 'BUTUN TUN', after: 'IBODATDA O‘TGANDEK', title: 'FAJR JAMAAT BILAN', text: 'Ajri — go‘yo butun tunni ibodatda o‘tkazgandek', src: 'Muslim 656'},
  {idx: 7, art: 'cta', big: 'YANA QAYSI\nNAMOZLAR\nALOHIDA AJR\nBILAN?', accent: 'ALOHIDA AJR\nBILAN', button: 'MEN BILAMAN', text: 'Izohlarda yozing'},
];

// ——— Русская версия: 8 сцен, более кинематографичная подача ———
export const RU_SCENES: Scene[] = [
  {idx: 0, art: 'rug', hero: '6', big: 'НАМАЗОВ\nС ОСОБОЙ\nНАГРАДОЙ', kicker: 'ISLAM ACADEMY'},
  {idx: 1, art: 'kaaba', counter: {pre: '×', to: 100000}, label: 'НАМАЗОВ', title: 'МАСДЖИД АЛЬ-ХАРАМ', text: 'Один намаз здесь лучше 100 000 намазов в других местах', src: 'Ахмад 14694, Ибн Маджа 1406'},
  {idx: 2, art: 'prophet', counter: {pre: '×', to: 1000}, label: 'НАМАЗОВ', title: 'МЕЧЕТЬ ПРОРОКА ﷺ', text: 'Один намаз здесь лучше 1 000 в других мечетях, кроме Масджид аль-Харам', src: 'аль-Бухари 1190, Муслим 1394'},
  {idx: 3, art: 'aqsa', counter: {pre: '×', to: 250}, label: 'НАМАЗОВ', title: 'МЕЧЕТЬ АЛЬ-АКСА', text: 'По одной из достоверных передач, намаз здесь превосходит 250 обычных', src: 'аль-Хаким 8553'},
  {idx: 4, art: 'quba', kicker: 'НАГРАДА КАК ЗА', big: 'УМРА', title: 'МЕЧЕТЬ КУБА', text: 'Совершив омовение дома и помолившись в ней — награда как за умру', src: 'Ибн Маджа 1412'},
  {idx: 5, art: 'jamaat', counter: {pre: '+', to: 27}, label: 'СТЕПЕНЕЙ', title: 'НАМАЗ С ДЖАМААТОМ', text: 'Он превосходит одиночный на 27 степеней', src: 'аль-Бухари 645, Муслим 650'},
  {idx: 6, art: 'fajr', kicker: 'НАГРАДА КАК ЗА', big: 'ВСЮ НОЧЬ', after: 'В МОЛИТВЕ', title: 'ФАДЖР С ДЖАМААТОМ', text: 'Награда — словно молился всю ночь', src: 'Муслим 656'},
  {idx: 7, art: 'cta', big: 'А КАКИЕ ЕЩЁ\nНАМАЗЫ\nС ОСОБОЙ\nНАГРАДОЙ\nТЫ ЗНАЕШЬ?', accent: 'С ОСОБОЙ\nНАГРАДОЙ', button: 'Я С ВАМИ', text: 'Напиши в комментариях'},
];

// ——— "Yuking yengillashadi" — ikkita video tahlili asosida yaxshilangan hikoya ———
export const BURDEN_SCENES: Scene[] = [
  {idx: 0, art: 'climber', hero: '?', big: 'YUKING\nOG‘IRMI?', kicker: 'ISLOM AKADEMIYASI'},
  {idx: 1, art: 'climberBook', big: 'QUVVATINGDAN\nORTIQ EMAS', title: 'BAQARA SURASI', text: '«Alloh hech bir jonni qudrati yetmaydigan yuk bilan sinamaydi» — har sinov kuchingga mos keladi', src: 'Qur’on 2:286'},
  {idx: 2, art: 'climberGlow', big: 'SINOV —\nIMONGA QARAB', title: 'ENG OG‘IRI — PAYG‘AMBARLARGA', text: 'Eng og‘ir sinov payg‘ambarlarga, keyin ularga eng yaqin insonlarga keladi', src: 'at-Tirmiziy 2398'},
  {idx: 3, art: 'climber', big: 'HAR CHARCHOQ\nKAFFARAT', title: 'PAYG‘AMBAR ﷺ AYTDILAR', text: 'Musulmonga yetadigan charchoq, kasallik va qayg‘u gunohlariga kaffarat bo‘ladi', src: 'al-Buxoriy 1541'},
  {idx: 4, art: 'climberGlow', big: 'AJRINGNI\nBILMAYSAN', title: 'HAR QADAM — PILLAPOYA', text: 'Og‘ir yukning ortida yashiringan ajrni sen hali bilmaysan', src: 'at-Tirmiziy 2398'},
  {idx: 5, art: 'climberRain', big: 'YOMG‘IR\nO‘TADI', title: 'QAYG‘U HAM O‘TADI', text: 'Qiyin tun ham, og‘ir yuk ham abadiy emas'},
  {idx: 6, art: 'climberFlowers', big: 'HAR QIYINLIK\nBILAN YENGILLIK', title: 'SHARH SURASI', text: '«Albatta, har bir qiyinchilik bilan yengillik bor» — yengillik keladi, va’da shunday berilgan', src: 'Qur’on 94:5–6'},
  {idx: 7, art: '', big: 'ALLOH HAR\nKIMGA\nYENGILLIK\nBERSIN', accent: 'YENGILLIK\nBERSIN', button: 'AMIN', text: 'Izohlarda «AMIN» yozing'},
];

// ——— English version of "Burden" (voice: Speko) ———
export const BURDEN_EN_SCENES: Scene[] = [
  {idx: 0, art: 'climber', hero: '?', big: 'IS YOUR\nBURDEN HEAVY?', kicker: 'ISLAM ACADEMY'},
  {idx: 1, art: 'climberBook', big: 'NOT MORE\nTHAN YOU CAN BEAR', title: 'SURAH AL-BAQARAH', text: '“Allah does not burden any soul beyond its capacity” — every trial fits your strength', src: 'Qur’an 2:286'},
  {idx: 2, art: 'climberGlow', big: 'BY THE MEASURE\nOF YOUR FAITH', title: 'THE HEAVIEST — FOR THE PROPHETS', text: 'The heaviest trial came to the prophets, then to those closest to them', src: 'at-Tirmidhi 2398'},
  {idx: 3, art: 'climber', big: 'FATIGUE IS\nEXPIATION', title: 'THE PROPHET ﷺ SAID', text: 'Every fatigue, illness and grief that reaches a Muslim expiates his sins', src: 'al-Bukhari 1541'},
  {idx: 4, art: 'climberGlow', big: 'YOU DON’T KNOW\nYOUR REWARD', title: 'EVERY STEP — A STAIR', text: 'Behind the heavy burden hides a reward you do not yet know', src: 'at-Tirmidhi 2398'},
  {idx: 5, art: 'climberRain', big: 'THE RAIN\nWILL PASS', title: 'SO WILL SORROW', text: 'Neither the hard night nor the heavy burden is forever'},
  {idx: 6, art: 'climberFlowers', big: 'WITH HARDSHIP\nCOMES EASE', title: 'SURAH ASH-SHARH', text: '“Indeed, with hardship comes ease” — relief is promised', src: 'Qur’an 94:5–6'},
  {idx: 7, art: '', big: 'MAY ALLAH\nBRING EASE\nTO EVERYONE', accent: 'BRING EASE\nTO EVERYONE', button: 'AMEEN', text: 'Write “Ameen” in the comments'},
];

// ——— Hindi version of "Burden" (voice: Burden Narrator Clone on cartesia, hi-IN) ———
export const BURDEN_HI_SCENES: Scene[] = [
  {idx: 0, art: 'climber', hero: '?', big: 'तुम्हारा\nबोझ\nभारी है?', kicker: 'इस्लाम अकादमी'},
  {idx: 1, art: 'climberBook', big: 'नहीं\nसह सकने से\nअधिक', title: 'सुराहा अल-बक्कर', text: 'ईस्लाम में कोई भी भीड़ अपनी क्षमता से ज़्यादा नहीं बोझी जाती — हर परीक्षा आपकी शक्ति से मेल खाती है', src: 'कुरान 2:286'},
  {idx: 2, art: 'climberGlow', big: 'विश्वास\nके अनुसार', title: 'सबसे भारी\nप्रवचनों के लिए', text: 'सबसे भारी परीक्षा प्रवचनों पर आई, फिर उनके सबसे निकट आम लोगों पर आई'},
  {idx: 3, art: 'climber', big: 'कष्ट\nही\nअपरायण है', title: 'प्रवचन ने\nकहा', text: 'हर कष्ट, बीमारी और शोक को मुसलमानों में से जाता है तो वह पाप से मुक्त करता है'},
  {idx: 4, art: 'climberGlow', big: 'अपने\nइनाम\nको न जान', title: 'हर कदम\nएक सीढ़ी', text: 'भारी बोझ के पीछे ऐसा इनाम छिपा है जिसे तुम जानते नहीं'},
  {idx: 5, art: 'climberRain', big: 'बरसात\nभी जाएगी', title: 'और शोक\nभी जाएगा', text: 'नरमर और भारी बोझ सदा नहीं रहते'},
  {idx: 6, art: 'climberFlowers', big: 'कष्ट के\nसाथ आसानी', title: 'सुराहा अश-शरख', text: 'निश्चित रूप से, कष्ट के साथ आसानी आती है — राहत का वादा है', src: 'कुरान 94:5–6'},
  {idx: 7, art: '', big: 'अल्लाह\nसभी को\nआसानी\nदे', accent: 'आसानी\nदे', button: 'अमीन', text: 'टिप्पणियों में अमीन लिखें।'},
];

// ——— "Рай под ногами матерей" — русская версия с клон-голосом и сильной анимацией ———
export const RU_MOTHER_SCENES: Scene[] = [
  {idx: 0, art: 'motherHeart', hero: '?', big: 'ГДЕ НАЙТИ\nРАЙ?', kicker: 'ISLAM ACADEMY'},
  {idx: 1, art: 'motherHeart', big: '9 МЕСЯЦЕВ\nОНА НЕСЛА ТЕБЯ', title: 'МАМА ДЕРЖАЛА ТЕБЯ', text: 'Её сердце билось за двоих — ещё до твоего первого вздоха'},
  {idx: 2, art: 'firstSteps', big: 'ПЕРВЫЙ ШАГ —\nК НЕЙ', title: 'ТЫ ШЁЛ К НЕЙ', text: 'Первый шаг в жизни ты сделал, идя на её протянутые руки'},
  {idx: 3, art: 'growing', big: 'ТЫ РОС —\nОНА СТАРЕЛА', title: 'ВРЕМЯ ШЛО', text: 'Ты становился выше. А она — тише и медленнее.'},
  {idx: 4, art: 'carryMother', big: 'ТЕПЕРЬ ТЫ\nНЕСЁШЬ ЕЁ', title: 'ТВОЯ ОЧЕРЕДЬ', text: 'Та же лестница, та же любовь. Только теперь несёшь её ты.'},
  {idx: 5, art: 'dua', big: 'ЕЁ ДУА —\nТВОЯ ЗАЩИТА', title: 'ДУА МАТЕРИ', text: 'Дуа матери — стена между тобой и бедой'},
  {idx: 6, art: '', big: '99 ИМЁН\nАЛЛАХА', text: 'У Аллаха девяносто девять имён. Узнай их — и любовь к Аллаху станет ближе.', arabic: 'الله', tone: 'gold'},
  {idx: 7, art: 'paradise', big: 'РАЙ — ПОД НОГАМИ\nМАТЕРЕЙ', title: 'СЛОВА ПРОРОКА ﷺ', text: '«Рай находится под ногами ваших матерей»', src: 'ан-Насаи 3104 · Ибн Маджа 2781'},
  {idx: 8, art: '', big: 'ПОЗВОНИ\nМАМЕ\nСЕГОДНЯ', accent: 'СЕГОДНЯ', button: 'СДЕЛАЙ ДУА', text: 'Напиши маме сейчас'},
];

// ——— "Телефон или ангел?" — русская версия, клон-голос, кино-формат ———
export const PHONE_SCENES: Scene[] = [
  {idx: 0, art: 'phoneHero', hero: '?', big: 'ТЕЛЕФОН\nИЛИ АНГЕЛ?', kicker: 'ISLAM ACADEMY'},
  {idx: 1, art: 'phoneScroll', big: '4 ЧАСА\nВ ЭКРАНЕ', title: 'ТВОЙ ДЕНЬ СЕГОДНЯ', text: 'Часы листаешь ленту — а день уходит'},
  {idx: 2, art: 'angelWrite', big: 'АНГЕЛЫ ПИШУТ', title: 'ВСЁ ЗАПИСАНО', text: 'Два ангела записывают каждое слово и каждое дело', src: 'Коран 50:17–18'},
  {idx: 3, art: 'deedsScale', big: 'КАЖДОЕ ДЕЛО —\nВЕСОМ', title: 'ВЕСЫ ДЕЛ', text: 'Даже пылинка добра — и пылинка зла — будет взвешена', src: 'Коран 99:7–8'},
  {idx: 4, art: 'nightPhone', big: 'НОЧЬЮ ТЕЛЕФОН\nСВЕТИТСЯ', title: 'ПОСЛЕДНЕЕ СЛОВО', text: 'Последнее, что видят глаза перед сном, — ленту, а не дуа'},
  {idx: 5, art: 'duaMoment', big: 'ОДНА МИНУТА —\nДУА', title: 'ВЕРНИ ВРЕМЯ', text: 'Одна минута дуа дороже часа в ленте'},
  {idx: 6, art: 'hourglass', big: 'ВРЕМЯ — ЭТО\nТВОЯ ЖИЗНЬ', title: 'КАЖДЫЙ ЧАС — КАПИТАЛ', text: 'Часы, ушедшие в экран, уже не вернутся'},
  {idx: 7, art: '', big: 'ВЫБЕРИ\nСЕГОДНЯ', accent: 'СЕГОДНЯ', button: 'Я ВЫБИРАЮ ДУА', text: 'Отложи телефон на пять минут'},
];

// ——— "Phone or Angel?" — English / Hindi / Indonesian (same scenes, localized text) ———
export const PHONE_EN_SCENES: Scene[] = [
  {idx: 0, art: 'phoneHero', hero: '?', big: 'PHONE\nOR ANGEL?', kicker: 'ISLAM ACADEMY'},
  {idx: 1, art: 'phoneScroll', big: '4 HOURS\nON SCREEN', title: 'YOUR DAY TODAY', text: 'You scroll the feed — and the day slips away'},
  {idx: 2, art: 'angelWrite', big: 'ANGELS\nARE WRITING', title: 'EVERYTHING IS RECORDED', text: 'Two angels record every word and every deed', src: 'Quran 50:17–18'},
  {idx: 3, art: 'deedsScale', big: 'EVERY DEED\nHAS WEIGHT', title: 'THE SCALES OF DEEDS', text: 'Even a speck of good — and a speck of evil — will be weighed', src: 'Quran 99:7–8'},
  {idx: 4, art: 'nightPhone', big: 'AT NIGHT THE\nPHONE GLOWS', title: 'THE LAST WORD', text: 'The last thing the eyes see before sleep is the feed, not dua'},
  {idx: 5, art: 'duaMoment', big: 'ONE MINUTE —\nDUA', title: 'TAKE TIME BACK', text: 'One minute of dua is worth more than an hour in the feed'},
  {idx: 6, art: 'hourglass', big: 'TIME IS\nYOUR LIFE', title: 'EVERY HOUR IS CAPITAL', text: 'The hours lost to the screen will never come back'},
  {idx: 7, art: '', big: 'CHOOSE\nTODAY', accent: 'TODAY', button: 'I CHOOSE DUA', text: 'Put the phone down for five minutes'},
];

export const PHONE_HI_SCENES: Scene[] = [
  {idx: 0, art: 'phoneHero', hero: '?', big: 'फ़ोन\nया फ़रिश्ता?', kicker: 'ISLAM ACADEMY'},
  {idx: 1, art: 'phoneScroll', big: 'स्क्रीन पर\n4 घंटे', title: 'आज का तुम्हारा दिन', text: 'फ़ीड स्क्रॉल करते हो — और दिन निकल जाता है'},
  {idx: 2, art: 'angelWrite', big: 'फ़रिश्ते\nलिख रहे हैं', title: 'सब कुछ दर्ज है', text: 'दो फ़रिश्ते हर शब्द और हर अमल लिखते हैं', src: 'क़ुरआन 50:17–18'},
  {idx: 3, art: 'deedsScale', big: 'हर अमल का\nवज़न है', title: 'अमल का तराज़ू', text: 'भलाई का ज़र्रा — और बुराई का ज़र्रा — भी तौला जाएगा', src: 'क़ुरआन 99:7–8'},
  {idx: 4, art: 'nightPhone', big: 'रात में फ़ोन\nचमकता है', title: 'आख़िरी बात', text: 'सोने से पहले आँखें फ़ीड देखती हैं, दुआ नहीं'},
  {idx: 5, art: 'duaMoment', big: 'एक मिनट —\nदुआ', title: 'वक़्त वापस लो', text: 'दुआ का एक मिनट फ़ीड के एक घंटे से बेहतर है'},
  {idx: 6, art: 'hourglass', big: 'वक़्त ही\nतुम्हारी ज़िंदगी', title: 'हर घंटा — पूँजी', text: 'स्क्रीन में गए घंटे कभी नहीं लौटेंगे'},
  {idx: 7, art: '', big: 'आज\nचुनो', accent: 'आज', button: 'मैं दुआ चुनता हूँ', text: 'फ़ोन पाँच मिनट के लिए रख दो'},
];

export const PHONE_ID_SCENES: Scene[] = [
  {idx: 0, art: 'phoneHero', hero: '?', big: 'PONSEL\nATAU MALAIKAT?', kicker: 'ISLAM ACADEMY'},
  {idx: 1, art: 'phoneScroll', big: '4 JAM\nDI LAYAR', title: 'HARIMU HARI INI', text: 'Kamu menggulir feed — dan hari berlalu'},
  {idx: 2, art: 'angelWrite', big: 'MALAIKAT\nMENCATAT', title: 'SEMUA TERCATAT', text: 'Dua malaikat mencatat setiap kata dan setiap perbuatan', src: 'Al-Quran 50:17–18'},
  {idx: 3, art: 'deedsScale', big: 'SETIAP AMAL\nBERTIMBANG', title: 'TIMBANGAN AMAL', text: 'Sekecil apa pun kebaikan — dan keburukan — akan ditimbang', src: 'Al-Quran 99:7–8'},
  {idx: 4, art: 'nightPhone', big: 'MALAM PONSEL\nMENYALA', title: 'KATA TERAKHIR', text: 'Yang terakhir dilihat mata sebelum tidur adalah feed, bukan doa'},
  {idx: 5, art: 'duaMoment', big: 'SATU MENIT —\nDOA', title: 'AMBIL WAKTU KEMBALI', text: 'Satu menit doa lebih berharga dari satu jam di feed'},
  {idx: 6, art: 'hourglass', big: 'WAKTU ADALAH\nHIDUPMU', title: 'SETIAP JAM BERHARGA', text: 'Jam yang hilang di layar tidak akan kembali'},
  {idx: 7, art: '', big: 'PILIH\nHARI INI', accent: 'HARI INI', button: 'AKU PILIH DOA', text: 'Letakkan ponsel lima menit'},
];

// ——— "99 имён Аллаха" — русская версия 1: первые шесть имён, клон-голос ———
export const NAMES_SCENES: Scene[] = [
  {idx: 0, art: 'nameAllah', hero: '99', big: 'ИМЁН\nАЛЛАХА', kicker: 'ISLAM ACADEMY'},
  {idx: 1, art: 'nameAllah', big: 'АЛЛАХ', text: 'Единственный истинный Бог, достойный поклонения', src: '1 · АЛЛАХ'},
  {idx: 2, art: 'nameRahman', big: 'АР-РАХМАН', text: 'Милостивый — Его милость охватывает всё вокруг', src: '2 · АР-РАХМАН'},
  {idx: 3, art: 'nameRahim', big: 'АР-РАХИМ', text: 'Милосердный к тем, кто уверовал и обратился к Нему', src: '3 · АР-РАХИМ'},
  {idx: 4, art: 'nameMalik', big: 'АЛЬ-МАЛИК', text: 'Властелин всего сущего, Царь вселенной', src: '4 · АЛЬ-МАЛИК'},
  {idx: 5, art: 'nameQuddus', big: 'АЛЬ-КУДДУС', text: 'Святейший, полностью свободный от недостатков', src: '5 · АЛЬ-КУДДУС'},
  {idx: 6, art: 'nameSalam', big: 'АС-САЛАМ', text: 'Источник мира и безопасности для ищущих Его', src: '6 · АС-САЛАМ'},
  {idx: 7, art: '', big: 'КТО СОЧТЁТ ИХ —\nВОЙДЁТ В РАЙ', accent: 'ВОЙДЁТ В РАЙ', button: 'ДАЛЬШЕ →', text: 'аль-Бухари 2736 · В следующей части — другие имена'},
];

// ——— "99 имён" — часть 1: 30 имён, ~2:23, клон-голос ———
export const NAMES30_SCENES: Scene[] = [
  {idx: 0, art: '', hero: '99', big: 'ИМЁН\nАЛЛАХА', kicker: 'ISLAM ACADEMY', arabic: 'الله', tone: 'gold', part: 'ЧАСТЬ 1 · 30 ИМЁН'},
  {idx: 1, art: '', big: 'АЛЛАХ', text: 'Единственный Бог, достойный поклонения', src: '99 ИМЁН · 1/30', arabic: 'الله', tone: 'gold', total: 30},
  {idx: 2, art: '', big: 'АР-РАХМАН', text: 'Милостивый, чья милость объемлет всё', src: '99 ИМЁН · 2/30', arabic: 'الرحمن', tone: 'teal', total: 30},
  {idx: 3, art: '', big: 'АР-РАХИМ', text: 'Милосердный к верующим', src: '99 ИМЁН · 3/30', arabic: 'الرحيم', tone: 'rose', total: 30},
  {idx: 4, art: '', big: 'АЛЬ-МАЛИК', text: 'Властелин всего сущего', src: '99 ИМЁН · 4/30', arabic: 'الملك', tone: 'violet', total: 30},
  {idx: 5, art: '', big: 'АЛЬ-КУДДУС', text: 'Святейший, чуждый всяких недостатков', src: '99 ИМЁН · 5/30', arabic: 'القدوس', tone: 'gold', total: 30},
  {idx: 6, art: '', big: 'АС-САЛАМ', text: 'Источник мира и безопасности', src: '99 ИМЁН · 6/30', arabic: 'السلام', tone: 'teal', total: 30},
  {idx: 7, art: '', big: 'АЛЬ-МУМИН', text: 'Дарующий веру и безопасность', src: '99 ИМЁН · 7/30', arabic: 'المؤمن', tone: 'rose', total: 30},
  {idx: 8, art: '', big: 'АЛЬ-МУХАЙМИН', text: 'Хранитель, наблюдающий за всем', src: '99 ИМЁН · 8/30', arabic: 'المهيمن', tone: 'violet', total: 30},
  {idx: 9, art: '', big: 'АЛЬ-АЗИЗ', text: 'Всемогущий, непобедимый', src: '99 ИМЁН · 9/30', arabic: 'العزيز', tone: 'gold', total: 30},
  {idx: 10, art: '', big: 'АЛЬ-ДЖАББАР', text: 'Подчиняющий Своей воле', src: '99 ИМЁН · 10/30', arabic: 'الجبار', tone: 'teal', total: 30},
  {idx: 11, art: '', big: 'АЛЬ-МУТАКАББИР', text: 'Превознесённый над всем творением', src: '99 ИМЁН · 11/30', arabic: 'المتكبر', tone: 'rose', total: 30},
  {idx: 12, art: '', big: 'АЛЬ-ХАЛИК', text: 'Творец, создающий из ничего', src: '99 ИМЁН · 12/30', arabic: 'الخالق', tone: 'violet', total: 30},
  {idx: 13, art: '', big: 'АЛЬ-БАРИ', text: 'Создатель, придающий форму', src: '99 ИМЁН · 13/30', arabic: 'البارئ', tone: 'gold', total: 30},
  {idx: 14, art: '', big: 'АЛЬ-МУСАВВИР', text: 'Дающий облик всему созданному', src: '99 ИМЁН · 14/30', arabic: 'المصور', tone: 'teal', total: 30},
  {idx: 15, art: '', big: 'АЛЬ-ГАФФАР', text: 'Многократно Прощающий', src: '99 ИМЁН · 15/30', arabic: 'الغفار', tone: 'rose', total: 30},
  {idx: 16, art: '', big: 'АЛЬ-КАХХАР', text: 'Всепобеждающий', src: '99 ИМЁН · 16/30', arabic: 'القهار', tone: 'violet', total: 30},
  {idx: 17, art: '', big: 'АЛЬ-ВАХХАБ', text: 'Щедро Дарующий без счёта', src: '99 ИМЁН · 17/30', arabic: 'الوهاب', tone: 'gold', total: 30},
  {idx: 18, art: '', big: 'АР-РАЗЗАК', text: 'Наделяющий уделом каждое создание', src: '99 ИМЁН · 18/30', arabic: 'الرزاق', tone: 'teal', total: 30},
  {idx: 19, art: '', big: 'АЛЬ-ФАТТАХ', text: 'Открывающий двери милости', src: '99 ИМЁН · 19/30', arabic: 'الفتاح', tone: 'rose', total: 30},
  {idx: 20, art: '', big: 'АЛЬ-АЛИМ', text: 'Всезнающий: явное и скрытое', src: '99 ИМЁН · 20/30', arabic: 'العليم', tone: 'violet', total: 30},
  {idx: 21, art: '', big: 'АЛЬ-КАБИД', text: 'Сжимающий удел, кому пожелает', src: '99 ИМЁН · 21/30', arabic: 'القابض', tone: 'gold', total: 30},
  {idx: 22, art: '', big: 'АЛЬ-БАСИТ', text: 'Расширяющий удел и дарующий простор', src: '99 ИМЁН · 22/30', arabic: 'الباسط', tone: 'teal', total: 30},
  {idx: 23, art: '', big: 'АЛЬ-ХАФИД', text: 'Понижающий гордых', src: '99 ИМЁН · 23/30', arabic: 'الخافض', tone: 'rose', total: 30},
  {idx: 24, art: '', big: 'АР-РАФИ', text: 'Возвышающий праведных', src: '99 ИМЁН · 24/30', arabic: 'الرافع', tone: 'violet', total: 30},
  {idx: 25, art: '', big: 'АЛЬ-МУИЗЗ', text: 'Дарующий силу и почёт', src: '99 ИМЁН · 25/30', arabic: 'المعز', tone: 'gold', total: 30},
  {idx: 26, art: '', big: 'АЛЬ-МУЗИЛЛЬ', text: 'Лишающий силы, кого пожелает', src: '99 ИМЁН · 26/30', arabic: 'المذل', tone: 'teal', total: 30},
  {idx: 27, art: '', big: 'АС-САМИ', text: 'Всеслышащий, слышащий каждый шёпот', src: '99 ИМЁН · 27/30', arabic: 'السميع', tone: 'rose', total: 30},
  {idx: 28, art: '', big: 'АЛЬ-БАСИР', text: 'Всевидящий, видящий всё', src: '99 ИМЁН · 28/30', arabic: 'البصير', tone: 'violet', total: 30},
  {idx: 29, art: '', big: 'АЛЬ-ХАКАМ', text: 'Судья, чей приговор справедлив', src: '99 ИМЁН · 29/30', arabic: 'الحكم', tone: 'gold', total: 30},
  {idx: 30, art: '', big: 'АЛЬ-АДЛЬ', text: 'Абсолютно справедливый', src: '99 ИМЁН · 30/30', arabic: 'العدل', tone: 'teal', total: 30},
  {idx: 31, art: '', big: 'КТО СОЧТЁТ ИХ —\nВОЙДЁТ В РАЙ', accent: 'ВОЙДЁТ В РАЙ', button: 'ДАЛЬШЕ →', text: 'аль-Бухари 2736\nВо второй части — следующие имена'},
];

// ——— "99 имён" — часть 2: имена 31–60, ~2:25, клон-голос ———
export const NAMES60_SCENES: Scene[] = [
  {idx: 0, art: '', hero: '99', big: 'ИМЁН\nАЛЛАХА', kicker: 'ISLAM ACADEMY', arabic: 'الله', tone: 'gold', part: 'ЧАСТЬ 2 · 30 ИМЁН'},
  {idx: 31, art: '', big: 'АЛЬ-ЛАТИФ', text: 'Проницательный, добрый к Своим созданиям', src: '99 ИМЁН · 31/99', arabic: 'اللطيف', tone: 'gold', total: 99},
  {idx: 32, art: '', big: 'АЛЬ-ХАБИР', text: 'Знающий сокровенное, осведомлённый о всём', src: '99 ИМЁН · 32/99', arabic: 'الخبير', tone: 'teal', total: 99},
  {idx: 33, art: '', big: 'АЛЬ-ХАЛИМ', text: 'Терпеливый, не спешащий с наказанием', src: '99 ИМЁН · 33/99', arabic: 'الحليم', tone: 'rose', total: 99},
  {idx: 34, art: '', big: 'АЛЬ-АЗИМ', text: 'Великий, обладатель величия', src: '99 ИМЁН · 34/99', arabic: 'العظيم', tone: 'violet', total: 99},
  {idx: 35, art: '', big: 'АЛЬ-ГАФУР', text: 'Всепрощающий, скрывающий грехи', src: '99 ИМЁН · 35/99', arabic: 'الغفور', tone: 'gold', total: 99},
  {idx: 36, art: '', big: 'АШ-ШАКУР', text: 'Благодарный, дарующий награду за малое', src: '99 ИМЁН · 36/99', arabic: 'الشكور', tone: 'teal', total: 99},
  {idx: 37, art: '', big: 'АЛЬ-АЛИ', text: 'Высочайший, превознесённый над творением', src: '99 ИМЁН · 37/99', arabic: 'العلي', tone: 'rose', total: 99},
  {idx: 38, art: '', big: 'АЛЬ-КАБИР', text: 'Величайший, превыше всякого сравнения', src: '99 ИМЁН · 38/99', arabic: 'الكبير', tone: 'violet', total: 99},
  {idx: 39, art: '', big: 'АЛЬ-ХАФИЗ', text: 'Хранитель, оберегающий Свои создания', src: '99 ИМЁН · 39/99', arabic: 'الحفيظ', tone: 'gold', total: 99},
  {idx: 40, art: '', big: 'АЛЬ-МУКИТ', text: 'Дающий пропитание и поддерживающий', src: '99 ИМЁН · 40/99', arabic: 'المقيت', tone: 'teal', total: 99},
  {idx: 41, art: '', big: 'АЛЬ-ХАСИБ', text: 'Считающий всё и достаточный для рабов', src: '99 ИМЁН · 41/99', arabic: 'الحسيب', tone: 'rose', total: 99},
  {idx: 42, art: '', big: 'АЛЬ-ДЖАЛИЛЬ', text: 'Величественный, обладатель славы', src: '99 ИМЁН · 42/99', arabic: 'الجليل', tone: 'violet', total: 99},
  {idx: 43, art: '', big: 'АЛЬ-КАРИМ', text: 'Щедрый, дарующий без просьбы', src: '99 ИМЁН · 43/99', arabic: 'الكريم', tone: 'gold', total: 99},
  {idx: 44, art: '', big: 'АР-РАКИБ', text: 'Наблюдающий за каждым созданием', src: '99 ИМЁН · 44/99', arabic: 'الرقيب', tone: 'teal', total: 99},
  {idx: 45, art: '', big: 'АЛЬ-МУДЖИБ', text: 'Отвечающий на мольбу просящего', src: '99 ИМЁН · 45/99', arabic: 'المجيب', tone: 'rose', total: 99},
  {idx: 46, art: '', big: 'АЛЬ-ВАСИ', text: 'Объемлющий всё Своим знанием и милостью', src: '99 ИМЁН · 46/99', arabic: 'الواسع', tone: 'violet', total: 99},
  {idx: 47, art: '', big: 'АЛЬ-ХАКИМ', text: 'Мудрый, чьи решения совершенны', src: '99 ИМЁН · 47/99', arabic: 'الحكيم', tone: 'gold', total: 99},
  {idx: 48, art: '', big: 'АЛЬ-ВАДУД', text: 'Любящий Своих праведных рабов', src: '99 ИМЁН · 48/99', arabic: 'الودود', tone: 'teal', total: 99},
  {idx: 49, art: '', big: 'АЛЬ-МАДЖИД', text: 'Славный, обладатель высшего почёта', src: '99 ИМЁН · 49/99', arabic: 'المجيد', tone: 'rose', total: 99},
  {idx: 50, art: '', big: 'АЛЬ-БАИС', text: 'Воскрешающий мёртвых в Судный день', src: '99 ИМЁН · 50/99', arabic: 'الباعث', tone: 'violet', total: 99},
  {idx: 51, art: '', big: 'АШ-ШАХИД', text: 'Свидетель всего, что происходит', src: '99 ИМЁН · 51/99', arabic: 'الشهيد', tone: 'gold', total: 99},
  {idx: 52, art: '', big: 'АЛЬ-ХАКК', text: 'Истина, которая не меняется', src: '99 ИМЁН · 52/99', arabic: 'الحق', tone: 'teal', total: 99},
  {idx: 53, art: '', big: 'АЛЬ-ВАКИЛЬ', text: 'Попечитель, устраивающий дела рабов', src: '99 ИМЁН · 53/99', arabic: 'الوكيل', tone: 'rose', total: 99},
  {idx: 54, art: '', big: 'АЛЬ-КАВИЙ', text: 'Сильный, обладатель полной мощи', src: '99 ИМЁН · 54/99', arabic: 'القوي', tone: 'violet', total: 99},
  {idx: 55, art: '', big: 'АЛЬ-МАТИН', text: 'Крепкий, непоколебимый в Своей силе', src: '99 ИМЁН · 55/99', arabic: 'المتين', tone: 'gold', total: 99},
  {idx: 56, art: '', big: 'АЛЬ-ВАЛИ', text: 'Покровитель верующих', src: '99 ИМЁН · 56/99', arabic: 'الولي', tone: 'teal', total: 99},
  {idx: 57, art: '', big: 'АЛЬ-ХАМИД', text: 'Достохвальный, заслуживающий всякой хвалы', src: '99 ИМЁН · 57/99', arabic: 'الحميد', tone: 'rose', total: 99},
  {idx: 58, art: '', big: 'АЛЬ-МУХСИ', text: 'Считающий всё до мельчайшей частицы', src: '99 ИМЁН · 58/99', arabic: 'المحصي', tone: 'violet', total: 99},
  {idx: 59, art: '', big: 'АЛЬ-МУБДИ', text: 'Начинающий творение из ничего', src: '99 ИМЁН · 59/99', arabic: 'المبدئ', tone: 'gold', total: 99},
  {idx: 60, art: '', big: 'АЛЬ-МУИД', text: 'Возвращающий творение после смерти', src: '99 ИМЁН · 60/99', arabic: 'المعيد', tone: 'teal', total: 99},
  {idx: 61, art: '', big: 'КТО СОЧТЁТ ИХ —\nВОЙДЁТ В РАЙ', accent: 'ВОЙДЁТ В РАЙ', button: 'ДАЛЬШЕ →', text: 'аль-Бухари 2736\nВ третьей части — имена 61–99'},
];

// ——— "99 имён" — часть 3: имена 61–99, ~2:50, клон-голос ———
export const NAMES90_SCENES: Scene[] = [
  {idx: 0, art: '', hero: '99', big: 'ИМЁН\nАЛЛАХА', kicker: 'ISLAM ACADEMY', arabic: 'الله', tone: 'gold', part: 'ЧАСТЬ 3 · 39 ИМЁН'},
  {idx: 61, art: '', big: 'АЛЬ-МУХИЙ', text: 'Оживляющий, дающий жизнь всему живому', src: '99 ИМЁН · 61/99', arabic: 'المحيي', tone: 'gold', total: 99},
  {idx: 62, art: '', big: 'АЛЬ-МУМИТ', text: 'Умерщвляющий, посылающий смерть каждому созданию', src: '99 ИМЁН · 62/99', arabic: 'المميت', tone: 'teal', total: 99},
  {idx: 63, art: '', big: 'АЛЬ-ХАЙЙ', text: 'Живой, вечно живой и не умирающий', src: '99 ИМЁН · 63/99', arabic: 'الحي', tone: 'rose', total: 99},
  {idx: 64, art: '', big: 'АЛЬ-КАЙЮМ', text: 'Сущий, поддерживающий всё существующее', src: '99 ИМЁН · 64/99', arabic: 'القيوم', tone: 'violet', total: 99},
  {idx: 65, art: '', big: 'АЛЬ-ВАДЖИД', text: 'Находящий всё, ни в чём не нуждающийся', src: '99 ИМЁН · 65/99', arabic: 'الواجد', tone: 'gold', total: 99},
  {idx: 66, art: '', big: 'АЛЬ-КАФИ', text: 'Достаточный для Своих рабов, покрывающий их нужды', src: '99 ИМЁН · 66/99', arabic: 'الكافي', tone: 'teal', total: 99},
  {idx: 67, art: '', big: 'АЛЬ-ВАХИД', text: 'Единственный, не имеющий равных', src: '99 ИМЁН · 67/99', arabic: 'الواحد', tone: 'rose', total: 99},
  {idx: 68, art: '', big: 'АС-САМАД', text: 'Самодостаточный, к Которому обращаются все', src: '99 ИМЁН · 68/99', arabic: 'الصمد', tone: 'violet', total: 99},
  {idx: 69, art: '', big: 'АЛЬ-КАДИР', text: 'Всемогущий, способный на всё', src: '99 ИМЁН · 69/99', arabic: 'القادر', tone: 'gold', total: 99},
  {idx: 70, art: '', big: 'АЛЬ-МУКТАДИР', text: 'Могущественный, располагающий полной силой', src: '99 ИМЁН · 70/99', arabic: 'المقتدر', tone: 'teal', total: 99},
  {idx: 71, art: '', big: 'АЛЬ-МУКАДДИМ', text: 'Выдвигающий вперёд, приближающий к Себе', src: '99 ИМЁН · 71/99', arabic: 'المقدم', tone: 'rose', total: 99},
  {idx: 72, art: '', big: 'АЛЬ-МУАХХИР', text: 'Отодвигающий, откладывающий по Своей мудрости', src: '99 ИМЁН · 72/99', arabic: 'المؤخر', tone: 'violet', total: 99},
  {idx: 73, art: '', big: 'АЛЬ-АВВАЛЬ', text: 'Первый, до Которого ничего не было', src: '99 ИМЁН · 73/99', arabic: 'الأول', tone: 'gold', total: 99},
  {idx: 74, art: '', big: 'АЛЬ-АХИР', text: 'Последний, после Которого ничего не будет', src: '99 ИМЁН · 74/99', arabic: 'الآخر', tone: 'teal', total: 99},
  {idx: 75, art: '', big: 'АЗ-ЗАХИР', text: 'Явный, очевидный Своими знамениями', src: '99 ИМЁН · 75/99', arabic: 'الظاهر', tone: 'rose', total: 99},
  {idx: 76, art: '', big: 'АЛЬ-БАТИН', text: 'Скрытый, непостижимый взорам', src: '99 ИМЁН · 76/99', arabic: 'الباطن', tone: 'violet', total: 99},
  {idx: 77, art: '', big: 'АЛЬ-ВАФИ', text: 'Верный, исполняющий обещанное', src: '99 ИМЁН · 77/99', arabic: 'الوافي', tone: 'gold', total: 99},
  {idx: 78, art: '', big: 'АЛЬ-МУТААЛИ', text: 'Превознесённый, выше всякого недостатка', src: '99 ИМЁН · 78/99', arabic: 'المتعالي', tone: 'teal', total: 99},
  {idx: 79, art: '', big: 'АЛЬ-БАРР', text: 'Благостный, делающий добро Своим созданиям', src: '99 ИМЁН · 79/99', arabic: 'البر', tone: 'rose', total: 99},
  {idx: 80, art: '', big: 'АТ-ТАВВАБ', text: 'Принимающий покаяние обращающихся к Нему', src: '99 ИМЁН · 80/99', arabic: 'التواب', tone: 'violet', total: 99},
  {idx: 81, art: '', big: 'АЛЬ-МУНТАКЫМ', text: 'Мстящий несправедливым, защищающий угнетённых', src: '99 ИМЁН · 81/99', arabic: 'المنتقم', tone: 'gold', total: 99},
  {idx: 82, art: '', big: 'АЛЬ-АФУВ', text: 'Прощающий, стирающий грехи', src: '99 ИМЁН · 82/99', arabic: 'العفو', tone: 'teal', total: 99},
  {idx: 83, art: '', big: 'АР-РАУФ', text: 'Сострадающий, милосердный к рабам', src: '99 ИМЁН · 83/99', arabic: 'الرؤوف', tone: 'rose', total: 99},
  {idx: 84, art: '', big: 'МАЛИК АЛЬ-МУЛЬК', text: 'Владыка царства, всё в Его власти', src: '99 ИМЁН · 84/99', arabic: 'مالك الملك', tone: 'violet', total: 99},
  {idx: 85, art: '', big: 'ЗУЛЬ-ДЖАЛЯЛИ\nВАЛЬ-ИКРАМ', text: 'Обладатель величия и щедрости', src: '99 ИМЁН · 85/99', arabic: 'ذو الجلال والإكرام', tone: 'gold', total: 99},
  {idx: 86, art: '', big: 'АЛЬ-МУКСИТ', text: 'Справедливый, дающий каждому по справедливости', src: '99 ИМЁН · 86/99', arabic: 'المقسط', tone: 'teal', total: 99},
  {idx: 87, art: '', big: 'АЛЬ-ДЖАМИ', text: 'Собирающий всех в Судный день', src: '99 ИМЁН · 87/99', arabic: 'الجامع', tone: 'rose', total: 99},
  {idx: 88, art: '', big: 'АЛЬ-ГАНИЙ', text: 'Богатый, не нуждающийся ни в чём', src: '99 ИМЁН · 88/99', arabic: 'الغني', tone: 'violet', total: 99},
  {idx: 89, art: '', big: 'АЛЬ-МУГНИ', text: 'Обогащающий, дающий достаток', src: '99 ИМЁН · 89/99', arabic: 'المغني', tone: 'gold', total: 99},
  {idx: 90, art: '', big: 'АЛЬ-МАНИ', text: 'Удерживающий, препятствующий вреду', src: '99 ИМЁН · 90/99', arabic: 'المانع', tone: 'teal', total: 99},
  {idx: 91, art: '', big: 'АД-ДАРР', text: 'Посылающий испытания, отвращающий зло', src: '99 ИМЁН · 91/99', arabic: 'الضار', tone: 'rose', total: 99},
  {idx: 92, art: '', big: 'АН-НАФИ', text: 'Приносящий пользу, дающий благо', src: '99 ИМЁН · 92/99', arabic: 'النافع', tone: 'violet', total: 99},
  {idx: 93, art: '', big: 'АН-НУР', text: 'Свет небес и земли', src: '99 ИМЁН · 93/99', arabic: 'النور', tone: 'gold', total: 99},
  {idx: 94, art: '', big: 'АЛЬ-ХАДИ', text: 'Ведущий по прямому пути', src: '99 ИМЁН · 94/99', arabic: 'الهادي', tone: 'teal', total: 99},
  {idx: 95, art: '', big: 'АЛЬ-БАДИ', text: 'Творец, создающий без образца', src: '99 ИМЁН · 95/99', arabic: 'البديع', tone: 'rose', total: 99},
  {idx: 96, art: '', big: 'АЛЬ-БАКИ', text: 'Вечный, не исчезающий', src: '99 ИМЁН · 96/99', arabic: 'الباقي', tone: 'violet', total: 99},
  {idx: 97, art: '', big: 'АЛЬ-ВАРИС', text: 'Наследующий всё, остающийся после творения', src: '99 ИМЁН · 97/99', arabic: 'الوارث', tone: 'gold', total: 99},
  {idx: 98, art: '', big: 'АР-РАШИД', text: 'Наставляющий на верный путь', src: '99 ИМЁН · 98/99', arabic: 'الرشيد', tone: 'teal', total: 99},
  {idx: 99, art: '', big: 'АС-САБУР', text: 'Терпеливый, не спешащий с воздаянием', src: '99 ИМЁН · 99/99', arabic: 'الصبور', tone: 'rose', total: 99},
  {idx: 100, art: '', big: '99 ИМЁН\nЗАВЕРШЕНЫ', accent: 'ЗАВЕРШЕНЫ', button: 'СОХРАНИТЬ', text: 'аль-Бухари 2736\nКто сочтёт их — войдёт в Рай'},
];

// ——— «Сабыр» (терпение) — 3 языка: RU / EN / HI ———
export const SABR_RU_SCENES: Scene[] = [
  {idx: 0, art: 'hourglass', hero: '?', big: 'ТЯЖЕЛО?\nТЕРПИ', kicker: 'ISLAM ACADEMY'},
  {idx: 1, art: 'dua', big: 'САБУР', text: 'Терпение, которым доволен Аллах', src: 'ISLAM ACADEMY'},
  {idx: 2, art: 'hourglass', big: 'АЛЛАХ С\nТЕРПЕЛИВЫМИ', text: '«Аллах с терпеливыми» — Он не оставит тебя одного', src: 'Куръан 2:153'},
  {idx: 3, art: 'stairs', big: 'ПОБЕДА\nС ТЕРПЕНИЕМ', text: 'Пророк ﷺ сказал: «Победа приходит с терпением»', src: 'ат-Тирмизий 2516'},
  {idx: 4, art: 'hourglass', big: 'ЭТО НЕ\nМОЛЧАНИЕ', text: 'Сабур — держать сердце у Аллаха, когда трудно'},
  {idx: 5, art: 'stairs', big: 'ДЕНЬ ЗА\nДНЁМ', text: 'Каждый выдержанный день стирает грехи и поднимает на степень выше', src: 'аль-Бухари 5641'},
  {idx: 6, art: 'climberFlowers', big: 'ПОСЛЕ\nТРУДНОСТИ', text: '«Инна ма\'аль-усри юсра» — с каждой трудностью облегчение', src: 'Куръан 94:5–6'},
  {idx: 7, art: '', big: 'АЛЛАХ ДАСТ\nСАБР ВСЕМ', accent: 'САБР ВСЕМ', button: 'АМИНЬ', text: 'Пишите «Аминь» в комментариях'},
];

export const SABR_EN_SCENES: Scene[] = [
  {idx: 0, art: 'hourglass', hero: '?', big: 'HARD?\nBE PATIENT', kicker: 'ISLAM ACADEMY'},
  {idx: 1, art: 'dua', big: 'SABR', text: 'The patience that Allah loves', src: 'ISLAM ACADEMY'},
  {idx: 2, art: 'hourglass', big: 'ALLAH IS WITH\nTHE PATIENT', text: '“Allah is with the patient” — He will not leave you alone', src: 'Qur’an 2:153'},
  {idx: 3, art: 'stairs', big: 'VICTORY COMES\nWITH PATIENCE', text: 'The Prophet ﷺ said: “Victory comes with patience”', src: 'at-Tirmidhi 2516'},
  {idx: 4, art: 'hourglass', big: 'NOT\nSILENCE', text: 'Sabr is holding your heart to Allah when it is hard'},
  {idx: 5, art: 'stairs', big: 'DAY AFTER\nDAY', text: 'Every day you endure erases sins and raises you a degree', src: 'al-Bukhari 5641'},
  {idx: 6, art: 'climberFlowers', big: 'AFTER\nHARDSHIP', text: '“Indeed, with hardship comes ease”', src: 'Qur’an 94:5–6'},
  {idx: 7, art: '', big: 'MAY ALLAH GIVE\nSABR TO ALL', accent: 'SABR TO ALL', button: 'AMEEN', text: 'Write “Ameen” in the comments'},
];

export const SABR_HI_SCENES: Scene[] = [
  {idx: 0, art: 'hourglass', hero: '?', big: 'कठिन है?\nसब्र करो', kicker: 'ISLAM ACADEMY'},
  {idx: 1, art: 'dua', big: 'सब्र', text: 'वह धैर्य जो अल्लाह को पसंद है', src: 'ISLAM ACADEMY'},
  {idx: 2, art: 'hourglass', big: 'अल्लाह सब्र\nवालों के साथ', text: '“अल्लाह सब्र करने वालों के साथ है”', src: 'क़ुरान 2:153'},
  {idx: 3, art: 'stairs', big: 'जीत सब्र\nके साथ', text: 'नबी ﷺ ने कहा: “जीत सब्र के साथ आती है”', src: 'तिरमिज़ी 2516'},
  {idx: 4, art: 'hourglass', big: 'यह चुप्पी\nनहीं', text: 'सब्र: मुश्किल में दिल को अल्लाह के पास रखना'},
  {idx: 5, art: 'stairs', big: 'दिन ब दिन', text: 'हर सब्र का दिन गुनाह मिटाता है और दर्जा ऊँचा करता है', src: 'बुख़ारी 5641'},
  {idx: 6, art: 'climberFlowers', big: 'कठिनाई\nके बाद', text: '“बेशक मुश्किल के साथ आसानी है”', src: 'क़ुरान 94:5–6'},
  {idx: 7, art: '', big: 'अल्लाह सबको\nसब्र दे', accent: 'सब्र दे', button: 'आमीन', text: 'कमेंट में “आमीन” लिखें'},
];

// ——— «Шукр» (благодарность) — 3 языка: RU / EN / HI ———
export const SHUKR_RU_SCENES: Scene[] = [
  {idx: 0, art: 'deedsScale', hero: '?', big: 'ВСЁ ЕСТЬ?\nА БЛАГОДАРЕН?', kicker: 'ISLAM ACADEMY'},
  {idx: 1, art: 'deedsScale', big: 'ШУКР', text: 'Благодарность, которой доволен Аллах', src: 'ISLAM ACADEMY'},
  {idx: 2, art: 'scales', big: 'АЛЛАХ УВЕЛИЧИТ', text: '«Если вы будете благодарны, Я увеличу вам»', src: 'Куръан 14:7'},
  {idx: 3, art: 'dua', big: 'УДИВИТЕЛЬНО\nДЕЛО ВЕРУЮЩЕГО', text: 'Пророк ﷺ сказал: за всё верующему благо', src: 'Муслим 2999'},
  {idx: 4, art: 'deedsScale', big: 'ЭТО НЕ\nТОЛЬКО СЛОВА', text: 'Сердце, которое видит дар в каждой мелочи'},
  {idx: 5, art: 'scales', big: 'БАРАКАТ\nРАСТЁТ', text: 'Неблагодарность стирает баракат, а шукр его умножает'},
  {idx: 6, art: 'paradise', big: 'ДАЖЕ\nТРУДНОСТЬ', text: 'Трудность тоже может быть даром. Благодарный не беден'},
  {idx: 7, art: '', big: 'АЛЬ-ХАМДУ\nЛИЛЛЯХ', accent: 'ЛИЛЛЯХ', button: 'АМИНЬ', text: 'Пишите «Альхамдулиллях» в комментариях'},
];

export const SHUKR_EN_SCENES: Scene[] = [
  {idx: 0, art: 'deedsScale', hero: '?', big: 'HAVE EVERYTHING?\nGRATEFUL?', kicker: 'ISLAM ACADEMY'},
  {idx: 1, art: 'deedsScale', big: 'SHUKR', text: 'The gratitude that Allah loves', src: 'ISLAM ACADEMY'},
  {idx: 2, art: 'scales', big: 'ALLAH WILL\nINCREASE YOU', text: '“If you are grateful, I will surely increase you”', src: 'Qur’an 14:7'},
  {idx: 3, art: 'dua', big: 'WONDERFUL IS\nTHE BELIEVER', text: 'The Prophet ﷺ said: all is good for the believer', src: 'Muslim 2999'},
  {idx: 4, art: 'deedsScale', big: 'NOT ONLY\nWORDS', text: 'A heart that sees the gift in every detail'},
  {idx: 5, art: 'scales', big: 'BLESSING\nGROWS', text: 'Ingratitude wipes it out, shukr multiplies it'},
  {idx: 6, art: 'paradise', big: 'EVEN\nHARDSHIP', text: 'Hardship can be a gift. The grateful is never poor'},
  {idx: 7, art: '', big: 'ALHAMDULILLAH', accent: 'ALHAMDULILLAH', button: 'AMEEN', text: 'Write “Alhamdulillah” in the comments'},
];

export const SHUKR_HI_SCENES: Scene[] = [
  {idx: 0, art: 'deedsScale', hero: '?', big: 'सब कुछ है?\nशुक्र है?', kicker: 'ISLAM ACADEMY'},
  {idx: 1, art: 'deedsScale', big: 'शुक्र', text: 'वह कृतज्ञता जो अल्लाह को पसंद है', src: 'ISLAM ACADEMY'},
  {idx: 2, art: 'scales', big: 'अल्लाह और देगा', text: '“अगर शुक्र करो, मैं और दूँगा”', src: 'क़ुरान 14:7'},
  {idx: 3, art: 'dua', big: 'मोमिन का\nमामला अच्छा', text: 'नबी ﷺ ने कहा: मोमिन के लिए हर हाल भला', src: 'मुस्लिम 2999'},
  {idx: 4, art: 'deedsScale', big: 'सिर्फ\nशब्द नहीं', text: 'वह दिल जो हर छोटी चीज़ में नेमत देखता है'},
  {idx: 5, art: 'scales', big: 'बरकत\nबढ़ती है', text: 'नाशुक्री मिटाती है, शुक्र बढ़ाता है'},
  {idx: 6, art: 'paradise', big: 'कठिनाई\nभी नेमत', text: 'शुक्र करने वाला कभी गरीब नहीं'},
  {idx: 7, art: '', big: 'अल्हम्दु-\nलिल्लाह', accent: 'लिल्लाह', button: 'आमीन', text: 'कमेंट में “अल्हम्दुलिल्लाह” लिखें'},
];

// ——— «Шукр» — индонезийская версия (голос: voice-id-shukr-mix.mp3) ———
export const SHUKR_ID_SCENES: Scene[] = [
  {idx: 0, art: 'deedsScale', hero: '?', big: 'SEMUA ADA?\nBERSYUKUR?', kicker: 'ISLAM ACADEMY'},
  {idx: 1, art: 'deedsScale', big: 'SYUKUR', text: 'Rasa terima kasih yang diridhai Allah', src: 'ISLAM ACADEMY'},
  {idx: 2, art: 'scales', big: 'ALLAH AKAN\nMENAMBAH', text: '“Jika kamu bersyukur, Aku akan menambah untukmu”', src: 'Al-Quran 14:7'},
  {idx: 3, art: 'dua', big: 'MENAKJUBKAN\nORANG BERIMAN', text: 'Nabi ﷺ bersabda: segala hal baginya baik', src: 'Muslim 2999'},
  {idx: 4, art: 'deedsScale', big: 'BUKAN\nHANYA KATA', text: 'Hati yang melihat karunia di setiap hal kecil'},
  {idx: 5, art: 'scales', big: 'BERKAH\nBERTAMBAH', text: 'Kufur nikmat menghapusnya, syukur melipatgandakannya'},
  {idx: 6, art: 'paradise', big: 'BAHKAN\nKESULITAN', text: 'Kesulitan bisa menjadi karunia. Yang bersyukur tidak miskin'},
  {idx: 7, art: '', big: 'ALHAMDULILLAH', accent: 'ALHAMDULILLAH', button: 'AMIN', text: 'Tulis “Alhamdulillah” di komentar'},
];
export const TAVBA_RU_SCENES: Scene[] = [
  {idx: 0, art: 'dua', hero: '?', big: 'ОШИБСЯ?\nУПАЛ?', kicker: 'ISLAM ACADEMY'},
  {idx: 1, art: 'dua', big: 'ТАУБА', text: 'Возвращение к Аллаху после ошибки', src: 'ISLAM ACADEMY'},
  {idx: 2, art: 'dua', big: 'АЛЛАХ ЛЮБИТ\nКАЮЩИХСЯ', text: '«Аллах любит кающихся» — Он ждёт твоего возвращения', src: 'Куръан 2:222'},
  {idx: 3, art: 'deedsScale', big: 'ЛУЧШИЕ —\nКАЮЩИЕСЯ', text: 'Пророк ﷺ сказал: каждый сын Адама ошибается', src: 'ат-Тирмизий 2499'},
  {idx: 4, art: 'dua', big: 'ЭТО НЕ ТОЛЬКО\n«ПРОСТИ»', text: 'Оставить грех и повернуть сердце к Аллаху'},
  {idx: 5, art: 'hourglass', big: 'НЕ\nОТКЛАДЫВАЙ', text: 'Дверь таубы открыта, пока не взошло солнце с запада', src: 'Муслим 2707'},
  {idx: 6, art: 'paradise', big: 'АЛЛАХ\nРАДУЕТСЯ', text: 'Твоему возвращению Он радуется больше, чем ты', src: 'Муслим 2675'},
  {idx: 7, art: '', big: 'АЛЛАХ\nПРОЩАЕТ', accent: 'ПРОЩАЕТ', button: 'АМИНЬ', text: 'Пишите «Аминь» в комментариях'},
];

export const TAVBA_EN_SCENES: Scene[] = [
  {idx: 0, art: 'dua', hero: '?', big: 'WRONG?\nFALLEN?', kicker: 'ISLAM ACADEMY'},
  {idx: 1, art: 'dua', big: 'TAWBA', text: 'Returning to Allah after a mistake', src: 'ISLAM ACADEMY'},
  {idx: 2, art: 'dua', big: 'ALLAH LOVES\nTHOSE WHO REPENT', text: '“Allah loves those who repent”', src: 'Qur’an 2:222'},
  {idx: 3, art: 'deedsScale', big: 'THE BEST ARE\nTHE REPENTANT', text: 'The Prophet ﷺ said: every son of Adam errs', src: 'at-Tirmidhi 2499'},
  {idx: 4, art: 'dua', big: 'NOT ONLY\n“FORGIVE ME”', text: 'Leaving the sin and turning the heart to Allah'},
  {idx: 5, art: 'hourglass', big: 'DON’T\nDELAY', text: 'The door of tawba is open until the sun rises from the west', src: 'Muslim 2707'},
  {idx: 6, art: 'paradise', big: 'ALLAH\nREJOICES', text: 'In your return more than you do', src: 'Muslim 2675'},
  {idx: 7, art: '', big: 'ALLAH\nFORGIVES', accent: 'FORGIVES', button: 'AMEEN', text: 'Write “Ameen” in the comments'},
];

export const TAVBA_HI_SCENES: Scene[] = [
  {idx: 0, art: 'dua', hero: '?', big: 'गलती हुई?\nगिरे?', kicker: 'ISLAM ACADEMY'},
  {idx: 1, art: 'dua', big: 'तौबा', text: 'गलती के बाद अल्लाह की ओर लौटना', src: 'ISLAM ACADEMY'},
  {idx: 2, art: 'dua', big: 'अल्लाह तौबा\nवालों से प्यार', text: '“अल्लाह तौबा करने वालों से मुहब्बत करता है”', src: 'क़ुरान 2:222'},
  {idx: 3, art: 'deedsScale', big: 'सबसे अच्छे\nतौबा वाले', text: 'नबी ﷺ ने कहा: हर इंसान गलती करता है', src: 'तिरमिज़ी 2499'},
  {idx: 4, art: 'dua', big: 'सिर्फ “माफ़\nकरो” नहीं', text: 'गुनाह छोड़कर दिल को अल्लाह की ओर मोड़ना'},
  {idx: 5, art: 'hourglass', big: 'देर मत\nकरो', text: 'तौबा का दरवाज़ा खुला है, सूरज पश्चिम से निकलने तक', src: 'मुस्लिम 2707'},
  {idx: 6, art: 'paradise', big: 'अल्लाह\nखुश होता है', text: 'तुम्हारे लौटने पर तुमसे ज़्यादा', src: 'मुस्लिम 2675'},
  {idx: 7, art: '', big: 'अल्लाह\nमाफ़ करता', accent: 'माफ़ करता', button: 'आमीन', text: 'कमेंट में “आमीन” लिखें'},
];

// ——— «Дуо» (мольба) — 3 языка: RU / EN / HI ———
export const DUO_RU_SCENES: Scene[] = [
  {idx: 0, art: 'duaMoment', hero: '?', big: 'ПРОСИШЬ?\nНЕ ПОЛУЧАЕШЬ?', kicker: 'ISLAM ACADEMY'},
  {idx: 1, art: 'dua', big: 'ДУА', text: 'Разговор с Аллахом без посредников', src: 'ISLAM ACADEMY'},
  {idx: 2, art: 'duaMoment', big: 'АЛЛАХ БЛИЗОК', text: 'Он отвечает, когда зовут', src: 'Куръан 2:186'},
  {idx: 3, art: 'dua', big: 'ДУА —\nЭТО ПОКЛОНЕНИЕ', text: 'Пророк ﷺ сказал: дуа — это поклонение', src: 'ат-Тирмизий 2969'},
  {idx: 4, art: 'duaMoment', big: 'НЕ ТОЛЬКО\nПРОСЬБА', text: 'Признание, что всё в Его руках'},
  {idx: 5, art: 'hourglass', big: 'НЕ СПЕШИ', text: 'Иногда ответ позже, потому что Он знает лучше', src: 'Муслим 2735'},
  {idx: 6, art: 'dua', big: 'ОН НЕ\nУСТАЁТ', text: 'Слушать. Проси снова и снова'},
  {idx: 7, art: '', big: 'ЙА РАББИ', accent: 'РАББИ', button: 'АМИНЬ', text: 'Пишите «Йа Рабби» в комментариях'},
];

export const DUO_EN_SCENES: Scene[] = [
  {idx: 0, art: 'duaMoment', hero: '?', big: 'YOU ASK?\nNO ANSWER?', kicker: 'ISLAM ACADEMY'},
  {idx: 1, art: 'dua', big: 'DUA', text: 'A conversation with Allah, with no mediator', src: 'ISLAM ACADEMY'},
  {idx: 2, art: 'duaMoment', big: 'ALLAH IS NEAR', text: 'He answers when you call', src: 'Qur’an 2:186'},
  {idx: 3, art: 'dua', big: 'DUA IS\nWORSHIP', text: 'The Prophet ﷺ said: dua is worship', src: 'at-Tirmidhi 2969'},
  {idx: 4, art: 'duaMoment', big: 'NOT ONLY\nA REQUEST', text: 'Admitting everything is in His hands'},
  {idx: 5, art: 'hourglass', big: 'DON’T RUSH', text: 'Sometimes the answer comes later, because He knows best', src: 'Muslim 2735'},
  {idx: 6, art: 'dua', big: 'HE NEVER\nTIRES', text: 'Of listening. Ask again and again'},
  {idx: 7, art: '', big: 'YA RABBI', accent: 'RABBI', button: 'AMEEN', text: 'Write “Ya Rabbi” in the comments'},
];

export const DUO_HI_SCENES: Scene[] = [
  {idx: 0, art: 'duaMoment', hero: '?', big: 'माँगते हो?\nनहीं मिलता?', kicker: 'ISLAM ACADEMY'},
  {idx: 1, art: 'dua', big: 'दुआ', text: 'अल्लाह से बात, बिना किसी वसीले के', src: 'ISLAM ACADEMY'},
  {idx: 2, art: 'duaMoment', big: 'अल्लाह करीब है', text: 'वह पुकारने पर जवाब देता है', src: 'क़ुरान 2:186'},
  {idx: 3, art: 'dua', big: 'दुआ ही\nइबादत', text: 'नबी ﷺ ने कहा: दुआ ही इबादत है', src: 'तिरमिज़ी 2969'},
  {idx: 4, art: 'duaMoment', big: 'सिर्फ\nमाँगना नहीं', text: 'यह मानना कि सब कुछ उसके हाथ में है'},
  {idx: 5, art: 'hourglass', big: 'जल्दी मत\nकरो', text: 'कभी जवाब देर से आता है, वह बेहतर जानता है', src: 'मुस्लिम 2735'},
  {idx: 6, art: 'dua', big: 'वह कभी\nनहीं थकता', text: 'सुनने से। बार-बार माँगो'},
  {idx: 7, art: '', big: 'या रब्बी', accent: 'रब्बी', button: 'आमीन', text: 'कमेंट में “या रब्बी” लिखें'},
];

// ——— «Намоз» (молитва) — 3 языка: RU / EN / HI ———
export const NAMOZ_RU_SCENES: Scene[] = [
  {idx: 0, art: 'mihrab', hero: '?', big: 'НЕ ЧИТАЕШЬ?\nОТКЛАДЫВАЕШЬ?', kicker: 'ISLAM ACADEMY'},
  {idx: 1, art: 'mihrab', big: 'НАМАЗ', text: 'Первое, о чём спросят в Судный день', src: 'ат-Тирмизий 413'},
  {idx: 2, art: 'kaaba', big: 'АЛЛАХ НЕ\nНУЖДАЕТСЯ', text: 'В тебе. Это ты нуждаешься в Нём', src: 'Куръан 35:15'},
  {idx: 3, art: 'fajr', big: 'НАМАЗ — СВЕТ', text: 'Пророк ﷺ сказал: намаз — свет', src: 'Муслим 223'},
  {idx: 4, art: 'rug', big: 'ЭТО ВСТРЕЧА', text: 'С Господом пять раз в день, а не список дел'},
  {idx: 5, art: 'stairs', big: 'НАЧНИ С ОДНОГО', text: 'Даже если пропустил годы'},
  {idx: 6, art: 'fajr', big: 'НЕ ПОЗДНО', text: 'Дверь открыта всегда'},
  {idx: 7, art: '', big: 'ВСТАНЬ.\nАЛЛАХУ АКБАР', accent: 'АЛЛАХУ АКБАР', button: 'АМИНЬ', text: 'Пишите «Амин» в комментариях'},
];

export const NAMOZ_EN_SCENES: Scene[] = [
  {idx: 0, art: 'mihrab', hero: '?', big: 'DON’T PRAY?\nDELAY?', kicker: 'ISLAM ACADEMY'},
  {idx: 1, art: 'mihrab', big: 'SALAH', text: 'The first thing asked about on the Day of Judgment', src: 'at-Tirmidhi 413'},
  {idx: 2, art: 'kaaba', big: 'ALLAH DOES\nNOT NEED', text: 'You. You need Him', src: 'Qur’an 35:15'},
  {idx: 3, art: 'fajr', big: 'SALAH IS LIGHT', text: 'The Prophet ﷺ said: prayer is light', src: 'Muslim 223'},
  {idx: 4, art: 'rug', big: 'IT IS A MEETING', text: 'With your Lord, five times a day, not a checklist'},
  {idx: 5, art: 'stairs', big: 'START WITH ONE', text: 'Even if you missed years'},
  {idx: 6, art: 'fajr', big: 'NOT TOO LATE', text: 'The door is always open'},
  {idx: 7, art: '', big: 'STAND UP.\nALLAHU AKBAR', accent: 'ALLAHU AKBAR', button: 'AMEEN', text: 'Write “Ameen” in the comments'},
];

export const NAMOZ_HI_SCENES: Scene[] = [
  {idx: 0, art: 'mihrab', hero: '?', big: 'नमाज़ नहीं\nपढ़ते?', kicker: 'ISLAM ACADEMY'},
  {idx: 1, art: 'mihrab', big: 'नमाज़', text: 'क़यामत के दिन सबसे पहले इसी का सवाल', src: 'तिरमिज़ी 413'},
  {idx: 2, art: 'kaaba', big: 'अल्लाह को\nज़रूरत नहीं', text: 'तुम्हारी। तुम्हें उसकी ज़रूरत है', src: 'क़ुरान 35:15'},
  {idx: 3, art: 'fajr', big: 'नमाज़ नूर है', text: 'नबी ﷺ ने कहा: नमाज़ नूर है', src: 'मुस्लिम 223'},
  {idx: 4, art: 'rug', big: 'यह मुलाक़ात है', text: 'रब से दिन में पाँच बार, कोई सूची नहीं'},
  {idx: 5, art: 'stairs', big: 'एक से शुरू', text: 'चाहे सालों छूटी हों'},
  {idx: 6, art: 'fajr', big: 'देर नहीं हुई', text: 'दरवाज़ा हमेशा खुला है'},
  {idx: 7, art: '', big: 'खड़े हो जाओ।\nअल्लाहु अकबर', accent: 'अल्लाहु अकबर', button: 'आमीन', text: 'कमेंट में “आमीन” लिखें'},
];

export const UZ_VOICE: string[] = [
  'Olti namoz — ular uchun alohida ajr va’da qilingan.',
  'Masjid al-Haromda o‘qilgan bir namoz, boshqa joylardagi yuz ming namozdan afzal.',
  'Masjid an-Nabiyda o‘qilgan bir namoz, boshqa masjidlardagi ming namozdan afzal. Faqat Masjid al-Harom bundan mustasno.',
  'Masjid al-Aqsoda o‘qilgan namoz, ishonchli rivoyatlardan biriga ko‘ra, ikki yuz ellik namozdan afzal.',
  'Quba masjidida namoz o‘qish — umra ajri kabidir.',
  'Jamaat bilan o‘qilgan namoz, yolg‘iz o‘qilgan namozdan yigirma yetti daraja afzal.',
  'Fajrni jamaat bilan o‘qish — go‘yo butun tunni ibodatda o‘tkazgandek ajr.',
  'Yana qaysi namozlar alohida ajr bilan e’tirof etilgan? Izohlarda yozing.',
];
