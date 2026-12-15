# STYLE BANK — animatsiya uslublari

Manba: 2026-dagi motion-design resurs saytlari (Rive, LottieFiles, GSAP, Motion Canvas, Manim, Spline, Theatre.js, Motionographer, Behance Motion, Dribbble, Eyecandy, Art of the Title, Vimeo Staff Picks, BUCK/Oddfellows/Gunner/ManvsMachine kabi studiyalar). Bu hujjatdan har video uchun uslub tanlanadi va `SceneV3`/`SceneV2`da qo'llanadi.

## Qoidalar

1. **Har video — o'z uslubi.** Ikki video bir xil uslub + bir xil o'tishlar bilan chiqmasin.
2. Uslub tanlanganda `CINE_STYLE` yozuviga emas, quyidagi ro'yxatdagi nom + 1-3 xususiyat yozib qo'yiladi.
3. Har videoda kamida bitta "sifatsiz" harakat bo'lsin: sekin zoom, suzuvchi narsa yoki chiziq chizilishi.

## Uslublar (nomi → nima qiladi)

| Uslub | Manba uslubi | Bizda qo'llanilishi |
|---|---|---|
| `draw-on` | GSAP DrawSVG | Oyat ostidagi ingichka chiziq chapdan o'ngga chiziladi; arabcha harflar asta ko'rinadi |
| `morph-line` | GSAP MorphSVG | Bo'lim chizig'i bir shakldan boshqasiga aylanadi (sahna almashganda) |
| `path-float` | GSAP MotionPath | Urug'lar, yomg'ir tomchilari, qushlar egri yo'l bo'ylab suzadi |
| `state-machine` | Rive | Har sahna 2-3 holatdan iborat: kirish → tinch turish → chiqish (holatlar orasida silliq o'tish) |
| `micro-loop` | Lottie | CTA atrofida kichik takrorlanuvchi halqa (nafas olayotgan nur, puls) |
| `explainer-beat` | Motion Canvas | Matn va grafika navbat bilan "ritmda" chiqadi: 1 gap → 1 harakat |
| `math-reveal` | Manim | Raqamlar (13:28, 1 daqiqa, 4 soat) sanab chiqadi yoki qismlarga bo'linib yig'iladi |
| `3d-depth` | Spline / Three.js | Fon qatlamlari parallaks bilan chuqurlik beradi (yaqin kuchliroq, uzoq sekin) |
| `timeline-scrub` | Theatre.js | Butun video bo'ylab bitta "kamera" sekin harakatlanadi (zoom-in, pan) |
| `kinetic-type` | BUCK / Oddfellows | Kalit so'zlar har xil og'irlik/o'lchamda, biri boshqasini itarib chiqaradi |
| `film-burn` | Eyecandy | O'tishda issiq nur chizig'i kadr bo'ylab o'tadi |
| `whip-pan` | Dribbble UI loops | Sahnalar orasida tez yon siljish + blur (yo'nalish har safar almashadi) |
| `blur-dissolve` | Art of the Title | Eski sahna xiralashib kattalashadi, yangisi xiralikdan aniqlashadi |
| `zoom-through` | Vimeo Staff Picks | Kamera eski sahnadan "ichkariga" kirib, yangi sahna oldidan chiqadi |
| `grain-cross` | Motionographer | Ikkala sahna ustida don qatlami almashadi, rang esa sust o'tadi |

## Video → uslub taqsimoti (takrorlanmaslik uchun)

| Video | O'tishlar | Asosiy uslub |
|---|---|---|
| 3AM EP01 EN | blur-dissolve, whip-pan, zoom-through | state-machine + explainer-beat |
| 3AM EP02 EN | dreamy-zoom, dissolve, linear-blur | storm + serif type + slow pull-back |
| 3AM EP02 RU | iris, linear-blur, crosswarp | storm + draw-on light |
| 3AM EP01 RU | film-burn, blur-dissolve, whip-pan | draw-on + timeline-scrub |
| 3AM EP01 HI | zoom-through, film-burn, blur-dissolve | kinetic-type + micro-loop |
| 3AM EP01 ID | whip-pan, zoom-through, film-burn | path-float + 3d-depth |
| PHONE EN | swap, ripple, clock-wipe | ekran olami: HUD/UIs, siyan nur, skanirlar |
| MOTHER EN | book-flip, fade, push-cut | tong/qog'oz: krem-terrakota, arch-deraza, Playfair |
| Shukr RU V2 | draw-on, morph-line | draw-on |
| Tavba RU V2 | grain-cross, blur-dissolve | film-burn |
| Duo RU V2 | zoom-through, whip-pan | 3d-depth |
| Sabr RU V2 | blur-dissolve, grain-cross | timeline-scrub |

## Kanal kalibratsiyasi (havolalar kelganda)

3 ta kanal havolasi berilganda har kanal uchun alohida kalibrlash:
- kanal tili, sarlavha uslubi (emoji? harflar? savol?), video davomiyligi, tegish mavzulari
- eng ko'p ko'rilgan videolar tahlili → shu kanal uchun uslub tanlash
- natija: `out/calibration/<channel>.json` + qisqa hisobot
