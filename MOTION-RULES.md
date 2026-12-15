# MOTION RULES — harakat va o'tishlar tizimi

Bu qoidalar barcha cine kompozitsiyalarga (`makeLangCine`, `CINE_TRANS`) tegishli.
Kod: `src/cineTransitions.ts`, yordamchi funksiyalar: `src/motion.ts`.

## 1. O'tish tanlash

- Har video o'z mavzu to'plamidan (`CINE_TRANS`) foydalanadi: sabr, shukr, tavba, duo, namoz, phone, names.
- Bitta videoda bir xil o'tish **ketma-ket ikki marta** ishlatilmaydi (indeks aylana bo'ylab suriladi).
- O'tish davomiyligi: 16–20 kadr (30 fps). 24 kadrdan oshirilmaydi — pauza bo'lib tuyuladi.
- Xotima (CTA) oldidan faqat bitta "kuchli" o'tish: `iris` yoki `bookFlip`.

## 2. Uslub → o'tish mosligi

| Uslub | Ruxsat etilgan | Taqiqlangan |
|---|---|---|
| sabr (sukunat) | dissolve, blurSlide, linearBlur, filmBurn | whip-pan, clockWipe |
| shukr (iliqlik) | filmBurn, dreamyZoom, blurSlide | pushCut |
| tavba (tun) | dissolve, crosswarp, blurSlide | dreamyZoom |
| duo (qo'llar) | zoomBlur, blurSlide, crossZoom, pushCut | clockWipe |
| namoz (harakat) | blurSlide, pushCut, crossZoom | filmBurn |
| phone (ekran) | zoomBlur, iris, clockWipe | filmBurn |
| names (tinch) | dissolve, blurSlide, crossZoom, fade | pushCut |

## 3. Harakat (motion) qoidalari

- Har sahna: kirish → tinch holat → chiqish. Kirish `natural()` spring bilan, overshoot 1.07 dan oshmaydi.
- Katta matn birdan paydo bo'lmaydi: kamida 8 kadr stagger.
- Kamera har doim sekin harakat qiladi (zoom yoki pan), statik kadrdan qochish.
- Squash & stretch faqat kichik elementlarga; matnni deformatsiya qilish taqiqlanadi.
- 3D sahnalarda post-processing (bloom, DOF, grain, vignette) blur o'tish bilan birga og'ir bo'ladi: blur qiymati ≤ 10.

## 4. Xavfsiz zona va tipografika

- Yuqori 180 px: logotip/kicker zonasidan tashqari.
- Pastki plakka ustidan matn chiqmaydi.
- Uzun ism: bitta qator, avtomatik kichraytirish; 14 belgidan uzun bo'lsa ikki qator.

## 5. Tekshiruv (har o'zgarishdan keyin)

1. `npx.cmd tsc --noEmit` — 0 xato.
2. O'tish o'rtasidagi kadrni still qilib ko'r: `remotion still src/index.ts <Comp> out/check-<name>.png --frame=<cut+trans/2>`.
3. Kadrda: matn kesilmagan, ikki sahna bir-biriga xalaqit bermaydi, qora/bo'sh kadr yo'q.
4. Yakuniy videoda `qa-video.mjs` PASS bo'lmaguncha tayyor emas.

## 6. Yangi o'tish qo'shish

- `src/cineTransitions.ts` ga qo'sh, `CINE_TRANS` dagi tegishli to'plamga joylashtir.
- Bir marta ishlatib ko'r, still tekshiradigan kadrni render qil.
- Agar render vaqti sezilarli sekinlashsa yoki kadr qorashtirsa, olib tashla.
