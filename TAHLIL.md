# Tahlil — “15 namoz” Remotion animatsiyasi

Manba: `namaz-short-remotion.zip` (Remotion 4, React 18, TypeScript).
Bu hujjat namunani qanday ishlashini, keyin nima o‘zgartirilganini tushuntiradi.

## 1. Umumiy parametrlar

| Parametr | Qiymat |
|---|---|
| Kadr | 1080 × 1920 (9:16, vertikal) |
| FPS | 30 |
| Davomiylik | 2603 kadr = 86.77 s |
| Sahnalar | 17 ta: sarlavha + 15 fakt + CTA |
| Stack | `remotion`, `@remotion/cli`, React, TypeScript |
| Ovoz | `public/voice.aac` (asl loyihada ulanmagan) |

Asosiy fayllar:

- `src/theme.ts` — palitra, vaqt kesimlari, barcha sahna matnlari;
- `src/Scene.tsx` — bitta sahnaning kompozitsiyasi (matn, rasm, progress);
- `src/art.tsx` — 16 ta SVG illyustratsiya;
- `src/Root.tsx` — timeline, o‘tishlar, shriftlar, kompozitsiyalar.

## 2. Timeline va o‘tishlar

Vaqt audio bilan sinxronlangan. `theme.ts` da:

```ts
CUT_SEC = [0, 1.9, 6.4, ... 80.5333]   // har bir sahna boshlanishi (soniya)
TOTAL   = 2603                          // kadr
TR      = 10                            // kirish animatsiyasi, kadr
D       = 8                             // kesimdan keyingi kechikish, kadr
```

`Root.tsx` har bir sahna uchun `Sequence` yasaydi:

```ts
from = i === 0 ? 0 : CUTS[i] + D - TR;
end  = i === last ? TOTAL : CUTS[i + 1] + D;
```

Ya’ni yangi sahna kesimdan 2 kadr oldin boshlanadi va 10 kadr ichida o‘ngdan
to‘liq kiradi; vizual o‘tish kesimdan 8 kadr keyin tugaydi (narratsiya shu
paytda allaqachon boshlangan bo‘ladi).
Eski sahna oxirgi 10 kadrda chapga 30% siljib, yorqinligi 45% gacha tushadi —
natijada “qog‘oz varaqlari almashayotgan”dek taassurot qoladi.

## 3. Vizual til

Palitra (`P`): to‘q feruza osmon (`#0A2730` → `#14505C`), krem qog‘oz
(`#F3E9D2`), za’faron (`#E9A93B`), terrakota (`#C8553D`), qum (`#E2D2AE`).

Uch qatlam:

1. **Backdrop** — gradient osmon, ikki qavat to‘lqinli tepalik (parallaks:
   `-n*0.12` va `-n*0.3`) va 26 ta yulduz shaklidagi “teshik”. Teshiklardan
   za’faron nur o‘tadi, har biri `sin(n/14 + i)` bilan pulsatsiya qiladi.
2. **Panel** — `GROUND = 1160` dan pastda krem “qog‘oz”. Chegarada terrakota
   tishli qirra va 6×7 za’faron yulduz naqshi.
3. **Kontent** — yuqorida katta matn/ counter, o‘rtada SVG rasm, pastda
   sarlavha, izoh va manba.

Shriftlar: **Playfair Display** (sarlavhalar), **Inter** (matn),
**Amiri** (arabcha ﷺ). Shriftlar `FontFace` orqali `delayRender` bilan
yuklanadi — render paytida matn “sakrab” ketmaydi.

## 4. Sahna anatomiyasi

`SceneView` ichida barcha elementlar `prog()` va `ease()` bilan kadrga bog‘langan:

- katta matn: `prog(n, 14, 34)` — pastdan 30 px ko‘tarilib, 0.94 → 1 scale;
- counter: `16–66` kadrda 0 dan maqsad songacha sanaydi (`fmt()` bilan probel);
- rasm: `-4…18` kadrda pastdan 150 px chiqadi va `sin(n/26)` bilan nafas oladi;
- sarlavha: `4–22`, chiziq: `10–26`, izoh: `30–50`, manba: `44–62`;
- progress: 15 yulduz, joriy yulduz `1 + 0.5*sin(...)` bilan “pop” qiladi;
- CTA: matn `24–44`, tugma `40–60`, tugma `sin(n/8)` bilan pulsatsiya qiladi.

Sarlavha sahnasida 300 px “15” va 84 px matn, logotip pastda kattaroq
ko‘rinishda chiqadi. CTA’da matn 92 px, za’faron urg‘u va “ТЫ С НАМИ” tugmasi.

## 5. SVG illyustratsiyalar

Barchasi `viewBox="0 0 760 520"`, yer chizig‘i `y = 520`. Uslub — qog‘oz
kesma (paper-cut): yassi rangli qatlamlar, soyasiz, minimal detallar.

| Kalit | Sahna |
|---|---|
| `kaaba` | Masjid al-Haram |
| `prophet` | Masjid an-Nabi |
| `aqsa` | Masjid al-Aqsa |
| `quba` | Quba masjidi |
| `scales` | 2 rakaat bomdod |
| `sunarc` | kun boshidagi 4 rakaat |
| `stairs` | masjidga qadamlar |
| `mihrab` | namozni kutish |
| `rows` | birinchi qator |
| `jamaat` | jamaat |
| `fajr`, `isha` | tungi orbita |
| `night` | tungi namoz |
| `janaza` | janaza |
| `qadr` | Qadr kechasi |
| `rug` | sarlavha gilami |

Har bir rasm `n` (lokal kadr) oladi va mayda animatsiyalarni o‘zi bajaradi:
chiroq pulsatsiyasi, tarozi tebranishi, quyosh yoyi, zinapoyalar ketma-ket
paydo bo‘lishi va h.k.

## 6. Ovoz

Asl loyihada `public/voice.aac` bor, lekin `Root.tsx` uni ishlatmagan —
video jim chiqardi. Tuzatildi:

```tsx
<Audio src={staticFile('voice.aac')} />
```

## 7. Nima qilindi

1. Loyiha ishga tushirildi, Remotion 4.0.548 va bog‘liqliklar o‘rnatildi.
2. Asl kompozitsiya `Main` saqlanib, ovoz ulandi.
3. `SceneView` umumlashtirildi: `steps` (progress yulduzlari soni),
   `isCta`, `hero`, `accent`, `button` parametrlari qo‘shildi.
4. **Yangi `Uzbek` kompozitsiyasi** yasaldi — 8 sahna, 49.63 s:
   sarlavha + 6 fakt + CTA. Matnlar o‘zbek tilida, manbalar bilan.
5. Ovoz **Edge TTS** (`uz-UZ-SardorNeural`) bilan generatsiya qilindi.
   `scripts/build-uz.mjs` har bir sahna audiosini o‘lchab, kadrlar bo‘yicha
   kesimlarni hisoblaydi va `src/uzTiming.ts` ni avtomatik yozadi.
6. `public/voice-uz.mp3` — barcha 8 parcha aniq offsetlarga qo‘yilgan yagona
   trek.
7. **Yangi `Rus` kompozitsiyasi** yasaldi — 8 sahna, 48.43 s, ruscha matn va
   `ru-RU-DmitryNeural` ovozi. `scripts/build-ru.mjs` xuddi shu tarzda
   `src/ruTiming.ts` va `public/voice-ru.mp3` ni yig‘adi.
8. Vizual kuchaytirishlar barcha sahnalarga qo‘shildi:
   - 34 ta sekin suzuvchi oltin chang zarrasi (`Particles`);
   - chetlarni qoraytiruvchi kinematografik `Vignette`;
   - matn paydo bo‘lishida yumshoq `blur` va scale;
   - counter orqasida nafas oluvchi oltin halo;
   - counter raqamlarida gradient (yorqin oltindan to‘q oltin rangga).

Yangi fayllar:

- `src/uzTiming.ts`, `src/ruTiming.ts` — avtomatik kesimlar;
- `scripts/build-uz.mjs`, `scripts/build-ru.mjs` — TTS + taymlayn + mix;
- `public/voice-uz.mp3`, `public/voice-ru.mp3` — narratsiya;
- `out/namaz-uz-1080x1920.mp4`, `out/namaz-ru-1080x1920.mp4` — videolar;
- `out/preview.html`, `out/preview-ru.html` — brauzerda ijro etish.

## 8. Qanday o‘zgartirish

- Matn/rasm/tartib: `src/theme.ts` → `UZ_SCENES`, `RU_SCENES` (yoki `SCENES`).
- Yangi SVG rasm: `src/art.tsx` da komponent yozing va `ART` obyektiga qo‘shing.
- Ovozni qayta yig‘ish: `scripts/build-uz.mjs` ichidagi `TEXTS` ni tahrirlab,
  `npm run build:uz` bajaring (kesimlar avtomatik yangilanadi).
- Tezlik/pauza: `build-uz.mjs` da `GAP`, `MIN_FRAMES`; vizual o‘tish:
  `theme.ts` da `TR`, `D`.
- Render: `npm run render:uz` yoki `npm run render:main`.
