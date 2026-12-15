# Namaz Short — paper-cut animatsiya

Vertikal (1080×1920, 30 fps) Islamic mini-Short. Ikki kompozitsiya:

| ID | Tavsif | Davomiylik |
|---|---|---|
| `Main` | Asl “15 namoz” versiyasi (ruscha matn, `voice.aac`) | 86.77 s |
| `Uzbek` | O‘zbekcha 6 faktli versiya (Edge TTS ovozi bilan) | 49.63 s |
| `Rus` | Ruscha 6 faktli versiya, kuchaytirilgan vizual effektlar | 48.43 s |
| `Burden` | “Yuking yengillashadi” — ikkita video tahlili asosidagi hikoya | 61.9 s |

Batafsil tahlil: [`TAHLIL.md`](./TAHLIL.md).

## Tez boshlash

```powershell
npm install
npm run studio          # Remotion Studio: http://localhost:3000
```

Render:

```powershell
npm run render:uz       # out/namaz-uz.mp4
npm run render:ru       # out/namaz-ru.mp4
npm run render:burden   # out/namaz-burden.mp4
npm run render:main     # out/namaz-main.mp4
```

Agar Chrome topilmasa, Remotion headless shellni o‘zi yuklaydi. Tayyor
browser bilan render qilish:

```powershell
npx remotion render src/index.ts Uzbek out/namaz-uz.mp4 `
  --browser-executable="C:\Program Files\Google\Chrome\Application\chrome.exe" `
  --chrome-mode=chrome-for-testing --concurrency=4
```

## Versiyani o‘zgartirish

**O‘zbekcha:** `src/theme.ts` → `UZ_SCENES`, `scripts/build-uz.mjs` → `TEXTS`.

```powershell
npm run build:uz -- --force
npm run render:uz
```

**“Yuking yengillashadi”:** `src/theme.ts` → `BURDEN_SCENES`, `scripts/build-burden.mjs` → `TEXTS`. Tahlil: `TAHLIL-YUK.md`.

```powershell
npm run build:burden -- --force
node scripts/mix-burden.mjs   # fon musiqasi + bell + ovoz aralashtirish
npm run render:burden
```

**Ruscha:** `src/theme.ts` → `RU_SCENES`, `scripts/build-ru.mjs` → `TEXTS`.

```powershell
npm run build:ru -- --force
npm run render:ru
```

`build-*.mjs`:
- har bir parchani Edge TTS bilan o‘qiydi (`uz-UZ-SardorNeural` / `ru-RU-DmitryNeural`);
- davomiylikni o‘lchaydi;
- `src/*Timing.ts` (kesimlar) ni yozadi;
- `public/voice-*.mp3` ni yig‘adi.

Ovozsiz variant kerak bo‘lsa, `Root.tsx` da `audio` prop’ini olib tashlang.

## Tuzilma

```
src/
  art.tsx       — 16 ta paper-cut SVG illyustratsiya
  theme.ts      — palitra, taymlayn, sahnalar
  Scene.tsx     — sahna qatlamlari va reveal animatsiyalari
  Root.tsx      — Sequence timeline, o‘tishlar, shriftlar, audio
  uzTiming.ts   — avtomatik hisoblangan o‘zbekcha kesimlar
  ruTiming.ts   — avtomatik hisoblangan ruscha kesimlar
public/
  logo.png, voice.aac, voice-uz.mp3, voice-ru.mp3, fonts/
scripts/
  build-uz.mjs  — o‘zbekcha TTS + taymlayn + audio mix
  build-ru.mjs  — ruscha TTS + taymlayn + audio mix
```
