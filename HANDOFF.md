# HANDOFF — hozirgi ish holati

Yangilangan: 2026-12-13 (mahalliy vaqt, Tashkent UTC+5)

Bu fayl model limitga yaqinlashganda yoki boshqa model/sessiya ishni davom ettirsa, holatni yo'qotmaslik uchun.
Ishni davom ettirishdan oldin bu faylni o'qib chiq.

## 2026-12-15 holat (eng yangi)

- **Ramadan EN 16:9 render**: `out/ramadan-parts` = **7/56 bo'lak** (part-0000 … part-0756), har biri `ffprobe -count_frames` bilan 126/126 kadr. 8-bo'lak (756-881) yakka holda muammosiz o'tdi.
  - Ishga tushirish: `powershell -NoProfile -ExecutionPolicy Bypass -File scripts\start-render-ramadan.ps1` (bitta nusxa kafolatlanadi, PID `out\render-ramadan-en.pid`).
  - Script: `scripts/render-ramadan-en.ps1` — har bo'lakni kadr soni bo'yicha tekshiradi, nomukammal faylni o'chirib qayta render qiladi; oxirida concat + `public/voice-en-ramadan.mp3` mux → `out/ramadan-en-1920x1080.mp4`.
- **Tarjimalar**: `voice/ramadan-translations.json` — **17 til × 30 satr**: hi, id, ar, tr, ur, ms, bn, de, fr, es, it, ja, ko, nl, pa, pl, pt, uk.
- **Klon ovoz tayyor (232.3 s)**: en, hi, id, ar, ur, tr, ms, bn, de, fr (`public/voice-<lang>-ramadan.mp3`).
- **Speko blokirovkasi**: balans `-$0.0206` → `HTTP 402 INSUFFICIENT_CREDITS`. Qolgan tillar (es dan boshlab) to'lovdan keyin: `node scripts\build-ramadan-multilang.mjs --langs es,it,ja,ko,nl,pa,pl,pt,uk`.
- **Fatiha RU yuklandi**: `LmwThyyXhTY` (avtomatika 14:10 dagi qayta urinishda o'tdi).
- **Skaut**: `TOOLS-LOG.md` — XTTS-v2/F5/Fish/IndexTTS litsenziya sabab rad; Qwen3-TTS-0.6B (Apache-2.0) zaxira; Remotion 4.0.548 → 4.0.550 (render tugagach yangilanadi, `--no-*` flaglar ishlatilmaydi); YouTube `videos.insert` — kuniga 100 upload, `uploadLimitExceeded` = kanal limiti (token emas).

## Hozir nima qilinyapti

- **Ramadan EN · uzun 16:9** (2026-12-14): `1208 (1).mp4` (232 s) = rus kanaldagi `xQS2RHZxIvQ` («РАМАДАН за 4 минуты») nusxasi.
  - Manba matn: YouTube subtitri → `out/caps-ramadan-srt.txt`, vaqtlar → `out/ramadan-ru-cues.json` (88 satr).
  - EN skript: `voice/script-ramadan-en.txt` (30 satr). Ovoz: `node scripts/build-ramadan-en.mjs` → `public/voice-en-ramadan.mp3` + `src/ramadanEnTiming.ts` (`RAM_TOTAL=6968` kadr, 30 fps).
  - Sahnalar: `src/ramadanEnScenes.ts` (`RAM_SCENES/SLOTS/TRANS`, slotlar ovoz vaqtlaridan hisoblanadi), kompozitsiya `RamadanEn` (`Root.tsx`, 1920x1080). Stills: `out/ramadan-check/`.
- **Fatiha RU**: `out/fatiha-ru-long.mp4` → `out/fatiha-ru-upload.mp4` (142.8 MB, 145 s, 1920x1080, audio bor).
  Yuklash bugun `400 uploadLimitExceeded` bilan rad etildi (rus kanal kunlik limiti).
  `aut_274663c80001nFJ6Q6kUr0zL6k` 2026-12-15 14:10 (Tashkent) da qayta uradi, `publishAt=2026-12-15T10:00Z`. Log: `out/yt-fatiha-ru-retry.log`.

- **99 NAMES · bitta uzun EN video** (`Names99En` kompozitsiyasi) render + QA jarayonida.
  - Uslub: yangi `src/SceneSky.tsx` («samoviy qo'lyozma»: oltin siyoh, astrolyabiya halqalari, 99 nuqta).
  - Ovoz: `public/voice-en-names99-mix.mp3` (3 qism birlashtirilgan, CTA'lar kesilgan, 522.77 s).
  - Taymlayn: `src/names99Timing.ts` (`NAMES99_SLOTS/CUTS/TOTAL=15683/TRANS=20`).
  - Natija: `out/names99-en-1080x1920.mp4`, QA → `out/qa/names99-en`.
  - Log: `out/render-names99-en.log` (oxirida `=== QA exit 0 ===` bo'lishi kerak).

## Keyingi qadamlar (tartib bilan)

1. Render tugashini kutish; QA PASS bo'lsa davom etish, FAIL bo'lsa `out/qa/names99-en/report.md` ni o'qish.
2. `out/yt-manifest-names99.json` yozildi (categoryId 27, tags, manba: al-Bukhari 2736).
3. ✅ Yuklandi: `gE1Xu76Lq9M` (https://www.youtube.com/watch?v=gE1Xu76Lq9M), +1 soatga rejalashtirilgan, QA PASS.
4. Savol-kommentariya uchun avtomatika: `aut_26e865d35001dsA26m14bFvfzq` (14:35 da ishga tushadi). Ona videosi `4GoUVL-qQes` ga kommentariya yozildi.
5. Telefon videosi (`PhoneEnScreen`) QA'da 2.87–3.50 s qora kadr bilan FAIL bo'lgan (stills toza chiqadi, faqat videoda). Hal qilinmagan.
   - Tekshirildi: frames 80–110 ni alohida render qilsa qora kadr YO'Q → muammo to'liq renderda (concurrency/encoder). Keyingi urinish: `--concurrency=1` yoki bo'laklab render qilib concat.
   - names99 QA PASS bo'ldi (112 warning: loudness, silence, freeze). Ovoz loudnorm bilan -14 LUFS ga keltirildi va mp4 qayta remux qilindi.
6. Ona videosi `4GoUVL-qQes` (+1 soatga rejalashtirilgan). Public bo'lgach savol-kommentariya yozish kerak.
   Yetim qadam: `node scripts/yt-comment.mjs 4GoUVL-qQes "..."`.

## Muhim qoidalar

- EN kanalga faqat inglizcha video. Kanal ID: `UC6BWLKlKibh_o_b5xLjo_Gg`, token `skills/youtube-autopilot/youtube-token.json`.
- Har video yangi uslub. Logotip har sahnada ko'rinadi. QA PASS bo'lmaguncha video «tayyor» emas.
- Disk C: da joy kam (~3.7 GB) — renderlarni ketma-ket qilish.

## 99 NAMES ni qayta qilish (16:9 long format)

- Foydalanuvchi vertikal (shorts birlashmasi) emas, **16:9 gorizontal long video** xohladi.
- `SceneSky` endi `useVideoConfig()` bilan moslashadi (wide: medalyon chapda, matn o'ngda). Kompozitsiya: `Names99EnWide` 1920x1080, `src/names99Timing.ts` bilan.
- Render: `out\names99-en-wide-1920x1080.mp4`, QA → `out/qa/names99-en-wide` (log `out/render-names99-en-wide.log`).
- Vertikal `gE1Xu76Lq9M` publishAt bekor qilindi (private). Yuklash uchun `out/yt-manifest-names99.json` dagi faylni wide faylga almashtirish kerak.

## Keyingi video: TAWAKKUL (ONE WORD seriyasi)

- Skript tayyor: `voice/script-tawakkul-en.txt` (8 qator, EN).
- Qadamlar: ovoz (Speko klon) → `assemble-topic.mjs` → timing → yangi uslub → render → QA → yuklash.
- Ketma-ket render qilish kerak (disk ~3 GB).

## Tawakkul (ovozsiz) va rus kanali (2026-12-13)

- `TawakkulEn` kompozitsiyasi qo'shildi: `src/tawakkulEn.ts` (8 sahna, taxminiy SLOTS, TOTAL=1276). Ovoz hali yo'q → `makeLangCine(..., silent=true)`.
- Ovoz tayyor bo'lganda: `TAWAKKUL_EN_SLOTS` ni haqiqiy taymlayn bilan almashtirish, `silent` ni false qilish (`voice-en-tawakkul-mix.mp3`).
- Rus kanali uchun alohida Cloud loyiha yaratildi: `soma-upload-ru` (`islamakademyrus@gmail.com` egasi), YouTube Data API v3 yoqilgan. OAuth consent + Desktop klient hali sozlanmagan.
- Cine o'tishlar tizimi: `src/cineTransitions.ts` + `MOTION-RULES.md`; fon `GradientTransition` (remotion-bits) bilan.
- Render muammosi: `write EOF` xatosi ~15-kadrda; `--concurrency=1 --gl=swiftshader` yordam bermadi; tekshiruv `tools/test-*.log`.

## Navbatda: yangi videolarning ovozli tarjimalari
- Ona (MomEn) va telefon (PhoneEnScreen) videolarining RU/HI/ID ovozlari hali YO'Q (ular yangi EN matn asosida; eski versiyalarning tarjimalari `Islam Academy` papkasida bor).
- Kerak: Speko klon bilan 3 tilda sintez → EN taymlaynga fit qilish (`*-fit.mp3` na'munalari bor) → `Islam Academy` ga nusxalash.
- 99 ism uchun RU/HI/ID ovozlari birlashtirilib, papkaga qo'yildi (`99NAMES-*-ovoz.mp3`).

## Rus kanal ulandi

- `youtube-token-ru.json` (skills/youtube-autopilot) — kanal «Islam Akademy ru», `UCWSur8IovJCs0NLwzBH9fVQ`.
- ✅ `scripts/yt-upload-batch.mjs` `YOUTUBE_TOKEN_PATH` env o'zgaruvchisini o'qiydi (7-qator) — rus yuklash ishlaydi.

## Rus kanalga yuklash (2026-12-14)

Dalil: `out/ru-verify-all.txt` (hammasi `Islam Akademy ru`, cat=27, lang=ru, processing=succeeded).

| video | id | reja (UTC) | davomiylik |
|---|---|---|---|
| 99 имён Аллаха — Часть 3 | `q5lRJQzo4EY` | 10:54 | 3:00 |
| Телефон | `TcBpmh9WEGw` | 11:38 | 50 s |
| Она (Позвони матери) | `qb_xeaTqyoE` | 12:38 | 44 s |
| Намаз | `9JESEKK1ckE` | 13:38 | 26 s |
| Дуа | `MNHYmqXWvMI` | 14:38 | 27 s |
| Тауба | `A2G1HJqPsJk` | 15:38 | 29 s |
| Шукр | `zWvn6E0VyC0` | 16:38 | 29 s |
| Сабр (Победа с терпением) | `iiYWslisd60` | 17:38 | 30 s |
| 3 часа ночи (EP01) | `s0FreEIpn-Y` | 18:38 | 37 s |
| Ты сказал «больше никогда» (EP02) | `d09JV3MImSA` | 19:38 | 36 s |

Kanaldagi jami: **18 video** (7 public, 10 rejalashtirilgan, 1 eski private `pxfFwXeSUEk` — sarlavhasi o'zbekcha «5 ta ustun», rus kanalga tushib qolgan; o'chirish yoki tuzatish kerak). Dalil: `out/ru-final-state.txt`.

- **Premyera API orqali imkonsiz**: `403 liveStreamingNotEnabled` (`out/premiere-cap.txt`).
  Yoqish: Studio → Create → Go Live → telefon tasdiqlash. Keyin `liveBroadcasts.insert` + `bind`.
- Metadata manbasi: `out/yt-manifest.json` (RU yozuvlari) → `out/yt-manifest-ru-stage.json`.
- Ona-RU papkadagi master **eski 43.9 s** kesim; yangi EN versiya + tuzatilgan rus ovozi (48.9 s)
  uchun `MOM_RU_SCENES` + `MomRu` kompozitsiyasi hali yozilmagan.
- Qolgan yuklanmagan RU masterlar: 3AM-EP01/EP02, Duo/Namoz/Sabr/Shukr/Tavba variantlari
  (`-V2` versiyalar ham bor — qaysi biri yakuniy ekani aniqlanishi kerak).
- RU masterlar `Islam Academy` da: `3AM-EP01-RU`, `3AM-EP02-RU`, `Ona-RU`, `Telefon-RU` va h.k.

## Tarjimalar (klon ovoz) holati

- Til sinovi (Speko, klon c0272b97): ar, tr, fr, ur, ms, bn, ha, fa - hammasi ovoz chiqardi (model tildan tilga farq qiladi). en/ru/hi/id tasdiqlangan.
- `Islam Academy` da tayyor: Ona-EN-{RU,HI,ID,AR}-ovoz, Telefon-EN-{RU,HI,ID}-ovoz, 99NAMES-{RU,HI,ID}-ovoz.
- Jarayon: `execute` da audio_synthesize → bridge `http://127.0.0.1:8787/clip/NN` (server: `scripts/switch-server.ps1 <dir>`) → `scripts/fit-voice-track.mjs --urls clips.json --timing src/motherEnTiming.ts --prefix MOTHER_EN --dir out/x --out public/x.mp3 --dest ...`.
- Qoldi: mother tr (74–78), fr (80–88), ur (90–98), ms/bn/ha/fa; phone ar/tr/fr/ur/ms/bn/ha/fa. Klip indekslari: ar 60, tr 70, fr 80, ur 90, ms 100, bn 110, ha 120, fa 130; telefon uchun +40 bloklari ishlatilgan (RU 30, HI 40, ID 50).
- 16:9 wide 99 ism yuklandi: `_JBWVX5RgyU` (+1 soatga), papkada `99NAMES-WIDE-EN-1920x1080.mp4`.

## Limit / model almashish haqida

Modelni sub-sessiyada o'zim almashtira olmayman. Agar limit yaqin bo'lsa:
- OpenCode'da modelni qo'lda almashtirish (model tanlash menyusi) — sessiya va fayllar saqlanadi,
- yoki yangi sessiya ochib, bu faylni o'qish va davom ettirish.
