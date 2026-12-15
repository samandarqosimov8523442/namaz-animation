# Tahlil — ikki namuna va yaxshilangan versiya

Manbalar:

- `#ислам.mp4` — 66,13 s, 720×1280, 30 fps, H.264 640 kb/s + AAC 128 kb/s.
- `99 ism allax.mp4` — 68,99 s, 720×1280, 30 fps, H.264 664 kb/s + AAC 128 kb/s.

O‘lchovlar `ffmpeg` bilan olindi; vizual tahlil 1–65 s oralig‘idagi kadrlar bo‘yicha.

## 1. Birinchi video — “yuk / sinov” hikoyasi

Hikoya arki:

1. **Hook**: «Тебе кажется, что ты не вывезешь?» — katta xalta ko‘tarib
   zinadan chiqayotgan odam, devorda ulkan soya.
2. **Dalil**: Qur’on 2:286 — «Аллах не возлагает на человека сверх его
   возможностей» (ochiq, nur sochayotgan kitob vizualda).
3. **O‘lchov**: sinov imonga qarab — payg‘ambarlar, eng yaxshi insonlar,
   ularga ergashganlar (tik chiziq shkalasi, at-Tirmiziy 2398).
4. **Hadis**: musulmonga yetadigan har bir narsa (charchoq/kasallik/qayg‘u)
   haqida Payg‘ambar ﷺ so‘zi (al-Buxoriy 1541).
5. **Ajr**: «Ты не знаешь, какая награда там…» — ko‘rinmas mukofot.
6. **Yomg‘ir / qayg‘u** sahnasi.
7. **Yechim**: Qur’on 94:5–6 — «за каждой тягостью наступает облегчение»;
   soya oltin tusga o‘tadi, zinapoya oxirida gullar paydo bo‘ladi.
8. **Duo yakuni**: «Пусть Аллах облегчит каждому».

Kuchli tomonlari:

- bitta uzluksiz metafora (yuk + zinapoya + soya) — tomoshabin oxirigacha
  bitta xayolotni kuzatadi;
- qattiq kesimlar deyarli yo‘q: `scene > 0.25` bilan aniqlangan kesim
  topilmadi, hamma narsa yumshoq morph bilan o‘tadi;
- devordagi ulkan soya — “odam o‘z yukidan kattaroq tuyuladi” g‘oyasini
  bir qarashda yetkazadi;
- soya ohista qora → oltin rangga o‘zgarishi hikoyaning issiq/ sovuq
  kontrastini beradi.

Zaif tomonlari:

- 720p, past bitreyt (640 kb/s) — harflar va soya konturi xiralaydi;
- pastdagi kichik subtitrlar (masalan, «Значит, если испытание пришло
  к тебе,») o‘qishga qiyin, kontrast past;
- odam butun videoda bir xil harakatda — 40 s dan keyin vizual charchoq;
- brend/logotip va progress indikatori yo‘q;
- tarjima faqat ruscha.

Ovoz: integratsiya qilingan loudness **−14,47 LUFS**, LRA 3,6 — bir tekis
diktor, pauzasiz (silence topilmadi). Sifat yaxshi, dinamika cheklangan.

## 2. Ikkinchi video — “99 ism, 1-qism”

Tuzilma:

1. **Hook**: kartalar to‘ridan zoom bilan ulkan oltin “99”.
2. **Har ism uchun karta**: yuqori sarlavha «99 имён Аллаха · Часть 1»,
   arabcha shkala (oltin kaligrafiya), raqamli yulduz badge, ruscha
   translit, ma’no matni (birinchi so‘z oltin), pastda tematik illyustratsiya
   (yulduzlar doirasi, galaktikalar, bulutlar, shahar vaqt chizig‘i…).
3. **Yakun**: hadis (al-Buxoriy 2736) + “keyingi seriyada boshqa ismlar”.

Kuchli tomonlari:

- seriya tizimi: har kartada bir xil shablon — tomoshabin serialni taniydi;
- arabcha asl matn + translit + ma’no uch qatlami;
- har ismga o‘z vizual metaforasi (kosmos, shahar, osmonda qushlar…);
- yakunda aniq CTA va keyingi qism va’dasi.

Zaif tomonlari:

- 720p, 664 kb/s — ma’no matni kichik, o‘qish qiyin;
- ekran pastining ~35–40% bo‘sh qorong‘u maydon;
- barcha kartalar bir xil kompozitsiya — oddiy intro/anchor dan keyin monoton;
- o‘zbekcha versiya yo‘q, brend belgisi ko‘rinmaydi.

Ovoz: **−14,22 LUFS**, LRA 2,9 — bir tekis, pauzasiz.

## 3. Bizning yaxshilangan versiya — “Yuking yengillashadi”

Ikkala videoning eng kuchli tomonlari birlashtirildi:

| Element | Namuna | Bizniki |
|---|---|---|
| Metafora | yuk + zinapoya + soya | saqlandi, SVG’da chizildi |
| Hook | savol | «YUKING OG‘IRMI?» + ulkan «?» |
| Dalil | Qur’on kitob vizual | nurli ochiq kitob (ClimberBook) |
| O‘lchov | chiziq shkalasi | oltin chiziq + soya nuri (ClimberGlow) |
| Qayg‘u | yomg‘ir sahnasi | jonli yomg‘ir chiziqlari (ClimberRain) |
| Yechim | gullar, oltin soya | gullar + oltin soya (ClimberFlowers) |
| Kartalar | arabcha + ma’no | bizning shablonimiz: katta matn + sarlavha + izoh + manba + progress yulduzlari |
| Sifat | 720p | **1080×1920**, CRF 18 |
| Til | ruscha | **o‘zbekcha** (Sardor ovozi) |
| Brend | yo‘q | Islom Akademiyasi logotipi (kichik + katta yakunda) |
| Davomiylik | 66 s | 61,9 s (8 sahna) |

Yangi animatsiya komponentlari (`src/art.tsx`):

- `Climber` — qora ulkan soya fonida xalta ko‘tarayotgan odam;
- `ClimberGlow` — oltin nurli soya + imon shkalasi;
- `ClimberBook` — tepasida nurli ochiq Qur’on;
- `ClimberRain` — harakatdagi yomg‘ir;
- `ClimberFlowers` — zinapoya bo‘ylab gullar, oltin soya.

Matnlar `BURDEN_SCENES` da (`src/theme.ts`), ovoz va taymlayn
`scripts/build-burden.mjs` orqali avtomatik yig‘iladi:

```powershell
npm run build:burden -- --force
npm run render:burden
```

## 3+. V2 — tabiiy harakat va ovoz (foydalanuvchi izohidan keyin)

Birinchi tayyor versiyada odam deyarli qotib turardi. V2 da harakat
tabiiylashtirildi:

- **Yurish sikli**: oyoqlar navbat bilan ko‘tarilib qo‘yiladi (tizza
  egilishi bilan), gavda engashib tebranadi, bosh kichik irg‘aydi,
  xalta kechikib (lag bilan) sakraydi, qo‘l xaltani ushlab turadi;
- **Harakatdagi zinapoya**: zinapoya chapga siljiydi — odam joyida
  chiqayotgandek emas, ko‘tarilayotgandek ko‘rinadi;
- **Mayda hayot**: qadam changi, yomg‘ir sachrash halqalari, gul
  ochilishi va tebranishi, kitob sahifalarining flapirashi va yuqoriga
  uchayotgan uchqunlar, soya pulsatsiyasi;
- **Kamera**: har sahnada sekin zoom (1.00 → 1.035), sahna o‘tishi
  uzunroq (18 kadr) crossfade + blur bilan;
- **Karaoke matn**: paneldagi izoh so‘zma-so‘z paydo bo‘ladi, hozir
  o‘qilayotgan so‘z ajratib ko‘rsatiladi.

Ovoz: quruq TTS ustiga `scripts/mix-burden.mjs` orqali sokin fon
musiqasi (Am–F–C–G pad, Node bilan generatsiya) va har sahna
kesimida yumshoq bell ohangi qo‘shildi; yakuniy trek
`public/voice-burden-mix.mp3` (−14,6 LUFS).

## 4. Xulosa

Namuna videolar g‘oya jihatida kuchli, lekin texnik ijro (720p, kichik
matn, brend yo‘qligi, bir xil harakat) o‘rtacha. Bizning versiya shu
g‘oyani 1080p, o‘zbekcha ovoz, progress tizimi va har sahnaga mos
metafora bilan qayta ishladi — shuning uchun “zorroq” deb aytish mumkin:
bir xil hikoya, to‘liqroq paket.
