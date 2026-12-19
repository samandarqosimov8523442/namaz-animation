# STUDIO MEMORY — Islam Academy (namaz-animation)

Qoidalar: har muvaffaqiyat va har xatodan keyin shu yerga sana bilan saboq yoziladi.
Bu ro'yxat **majburiy** — takrorlangan ma'lum-xato yondashuv qaytarilmaydi.

## 2026-12-14

### Xato: premyerani API bilan yaratib bo'lmaydi (403 liveStreamingNotEnabled)
- `liveBroadcasts.insert` → `403 "The user is not enabled for live streaming"`.
  Sinov dalili: `out/premiere-cap.txt`, `out/premiere-probe.txt`.
- Demak: premyera **faqat** kanalda live ruxsati yoqilgandan keyin mumkin
  (Studio → Create → Go Live → telefon tasdiqlash, ~24 soatgacha kuchga kiradi).
- Saboq: "premyera qilib yukla" topshirig'ini olishdan oldin **avval** `liveBroadcasts` ni
  sinab ko'rish; imkonsiz bo'lsa, videoni **private** yuklab qo'yish — keyin `bind` bilan
  premyeraga aylantirish mumkin, qayta yuklash kerak emas.
- Muhim: `status.publishAt` bilan rejalashtirilgan videoni premyeraga aylantirib bo'lmaydi —
  premyera uchun video private va publishAt'siz bo'lishi shart.

### Muvaffaqiyat: rus kanalga yuklash ishladi (fayl ichidagi ovoz bilan)
- `YOUTUBE_TOKEN_PATH` env o'zgaruvchisi `yt-upload-batch.mjs` da qo'llab-quvvatlanadi (7-qator).
- 6 video yuklandi, hammasi `Islam Akademy ru` (`UCWSur8IovJCs0NLwzBH9fVQ`), cat=27, lang=ru,
  processing=succeeded. Hisobot: `out/ru-verify-all.txt`.
- Saboq: rus/ingliz master MP4 larida ovoz **ichida** bo'ladi → Speko TTS shart emas.
  Yuklashdan oldin faqat `ffprobe` bilan audio oqimi va 3-4 kadrni ko'zdan kechirish kifoya
  (`out/ru-masters-probe.txt`, `out/ru-check/*.png`).

### Cheklov: Speko klon ovoz boshqa workspace'da
- Yangi kalit ($5) klon `c0272b97-...` ni ko'rmaydi → `403 custom voice clone that belongs to
  another workspace`. Tarjima (fr/ur/ms/bn/ha/fa) shu sababli to'xtagan.
- Saboq: yangi Speko akkauntga o'tishdan oldin **klon egaligini** tekshirish; klon workspace'ga
  bog'langan, kalitga emas.

### Eslatma: `read` tool null-baytli fayllarni o'qimaydi
- `out/yt-manifest-ru-old.json` (0x00 bilan to'ldirilgan) o'qilmadi → ASCII-escape dump ham
  ishlamadi. Saboq: shikastlangan JSON bilan vaqt yo'qotmasdan, metadata manbasini
  `out/yt-manifest.json` kabi toza fayllardan ol.

### Rus kanal to'ldirildi (18 video)
- 9 yangi video 1 soat farq bilan rejalashtirildi (`scripts/yt-schedule.mjs`, +1h dan 60 daq).
- `-V2` fayllar (Sabr/Shukr/Tavba/Duo) — **eski «02/08» bo'lim uslubi**, logosiz.
  Yakuniy versiyalar `-V2` siz fayllar. Saboq: `-V2` ni «yaxshilangan» deb qabul qilmasdan
  avval kadr olib solishtirish kerak.
- Rus kanalda `pxfFwXeSUEk` («5 ta ustun») — o'zbekcha sarlavhali video. Saboq: yuklashdan
  oldin `defaultAudioLanguage` va sarlavha tilini kanal tiliga solishtirish.
- Eski ruscha ona ovozi (`voice-ru-mother.mp3`, 43.87 s) yangi 48.9 s taymlaynga sig'maydi:
  sahna 7 (oyat) 3.5 s ↔ 9.5 s farq qiladi. Saboq: bunday holatda ovozni cho'zish emas,
  **qayta ovozlash** yoki eski 43.9 s video kesimini qoldirish kerak.

### Cheklov: rus kanalda kunlik yuklash limiti (uploadLimitExceeded)
- `videos.insert` → `400 "The user has exceeded the number of videos they may upload."`
  (`out/yt-fatiha-ru.log`). Bugun kanalga 10+ video ketgani uchun.
- Saboq: bitta kanalga bir kunda ~10 tagacha yuklash; limit tugasa ertaga davom etish.
  Qayta urinish `aut_274663c80001nFJ6Q6kUr0zL6k` vazifasi orqali 2026-12-15 14:10 ga qo'yildi.

### Muvaffaqiyat: RU videoning matnini YouTube subtitridan olish
- `1208 (1).mp4` (232 s, 2560x1440) = rus kanaldagi `xQS2RHZxIvQ` («РАМАДАН за 4 минуты»).
- `captions.download` `tfmt=srv3` ba'zi treklarda `400 couldNotConvert` beradi; `tfmt=srt`
  yoki `vtt` ishlaydi. Saboq: avval srt/vtt so'rab ko'r.
- EN tarjima skripti `voice/script-ramadan-en.txt`, ovoz sinxroni `scripts/build-ramadan-en.mjs`
  (Edge TTS en-GB-RyanNeural), kompozitsiya `RamadanEn` (16:9, LongScene, 6968 kadr).

### Xato: PowerShell `Set-Content -Encoding UTF8` BOM qo'shadi
- Node'da `JSON.parse` `Unexpected token '﻿'` beradi. Saboq: JSON fayllarni `write` tool bilan
  yozish yoki o'qishda `replace(/^\uFEFF/, '')` qilish.
- Edge TTS tez-tez `429` qaytaradi → har satrga retry+backoff kerak (skriptda bor).

### Xato: sahnalar ro'yxati qisqa bo'lsa, video oxiri bo'sh qoladi
- `RamadanEn` da 30 satr ovoz, lekin 29 sahna yozilgan edi → TransitionSeries 6778-kadrda tugab, oxirgi ~6 s faqat qora fon. Sahnalar ham ovozdan bitta satrga siljigan.
- Saboq: renderdan oldin `ROWS.length == RAM_LINES.length` ni tekshir. Belgisi: oxirgi kadrlar avgRGB ≈ (5,7,13) = wrapper foni.

### Xato: `springTiming` aniq TRANS kadr bermaydi
- `springTiming({durationInFrames: 20})` amalda uzunroq cho'ziladi → har o'tish qo'shimcha kadr yeydi, TS jami taymlayndan qisqa bo'ladi.
- Saboq: exact sinxron kerak bo'lsa `linearTiming({durationInFrames})`.

### Kadrlarni ko'ra olmasam - piksel statistikasi
- Rasm mazmunini idrok qila olmaydigan sessiyada `read` bilan still ko'rsa bo'lmaydi. Tekshirish: `ffmpeg -vf scale=1:1 -f rawvideo -pix_fmt rgb24` bilan o'rtacha rang va PNG hajmi (10 KB ≈ bo'sh, 600-750 KB ≈ kontent).

### Disk bosimi: Remotion keshlari
- `node_modules\.cache` (910 MB) va `%TEMP%\remotion-webpack-bundle-*` (~1.2 GB) joy egallaydi; renderdan oldin tozalash kerak. Chunkli render har bo'lakdan keyin vaqtinchalik fayllarni bo'shatadi.

## 2026-12-14 (kechqurun) — Phone 20 til, Tawakkul 20 til, tizim tuzatishlari

### Muvaffaqiyat: Phone EN videosiga 20 til audio
- Tillar: ru hi id ar tr ur ms bn fa pa fr ja de nl es pt it ko pl uk. Skriptlar: `voice\script-phone-<lang>.txt`; manbalar: `out\phone-<lang>\voice-NN.wav`; fitted: `public\voice-<lang>-phone-fit.mp3`.
- Ovoz: yangi workspace kloni `839f7c65-af92-47b1-8088-8524770ebad0` (Speko kaliti `opencode.jsonc` da). Eski `c0272b97...` endi `403 VOICE_NOT_AVAILABLE` (boshqa workspace).
- Qo'llanmagan tillar: `ha` (edge ham, Cartesia ham rad etdi), `sq-AL`, `bs-BA`.
- YouTube audio qatori har tilda ko'rinmasligi mumkin; API bilan audio dorojka qo'shib bo'lmaydi - faqat Studio UI.
- 20 MP3 `TARJIMALAR\Phone-EN\` da yasalib, foydalanuvchi yuklab bo'lgach o'chirildi (README qoldi).

### Xato tuzatildi: fit-lang.mjs
- 1-asosli `voice-01..08` papkalarida fallback yana `voice-01` ni olib, 1-gap 2 marta aytilardi va `voice-08` tashlanardi. Endi nomlash bir marta aniqlanadi (`voice-00.wav` bormi?).
- TransitionSeries o'tishlari (`PREFIX_TRANS`) cuts'da hisobga olinmagan edi: adelay `i*TRANS` kadrga siljirdi (Tawakkul'da oxirida 4.7s xato). Endi `startFr=cuts[i]-i*trans`, `gap=(cuts[i+1]-(i+1)*trans)-startFr`.

### Xato: noto'g'ri kodlash
- PowerShell 5.1 da `Get-Content -Raw` UTF-8 JSON ni cp1251 deb o'qiydi → skriptlar buzilib, TTS ma'nosiz matn o'qidi (ar/fa/ja/ko/hi/ur/bn...). Saboq: `[IO.File]::ReadAllText($p,[Text.Encoding]::UTF8)` ishlat; .NET metodlariga ABSOLYUT yo'l kerak.
- Dalil: `script-tawakkul-fa.txt` da `ШЄЩ€Ъ©Ш...` (U+0428...) - mojibake.

### Xato: TTS API ba'zan MP3 qaytaradi
- `voice-04.mp3` kabi fayllar «Header missing» - buzilgan. Saboq: faylni o'chirib qayta sintez qil; ffmpeg bilan konvert qilish foydasiz.

### Muvaffaqiyat: Tawakkul 20 til
- Manba: `voice\tawakkul-langs.json` (20 til × 8 qator). Fitted: `public\voice-<lang>-tawakkul-fit.mp3`. Tayyor: `TARJIMALAR\Tawakkul-EN\1-RU...20-UK` (36.24s). `9-FA` hozircha yo'q - edge 429.
- Timing: `src\tawakkulEnTiming.ts` (`TAWAKKUL_EN`, TRANS=20, TOTAL=1086).

### Xato: Remotion Version mismatch
- `@remotion/google-fonts` 4.0.549 bo'lib qolgan → render ishlamaydi. 4.0.548 qotirilishi shart (`package.json` da pin). node_modules dagi paket 4.0.548 ga almashtirildi.

### Render holati
- `out\tawakkul-en-1080x1920.mp4` 8.38s edi (1086 kadrdan 250). Chunked render `tools\render-taw-chunks.ps1` (250 kadr, concurrency=1, resumable) - `part-0000` tayyor, qolgani davom etmoqda.

### Disk
- Bir necha marta to'ldi («No space left on device»): `fatiha-en-seq` (112 MB) o'chirildi, chrome profil nusxasi, temp mp3lar. `out\` 3.1 GB (`archive` 397 MB).

- 2026-12-15: Foydalanuvchi haqli tanbeh berdi: yangi imkoniyat (tool-scout skauting, Kaggle/Colab bilan tezlashtirish) borligini o'zim taklif qilmadim, faqat savol bergandan keyin aytdim. Dars: har yangi ish boshida "buni nima tezlashtiradi / qaysi asbob yordam beradi" variantlarini o'zim birinchi bo'lib aytish.

- 2026-12-15: `Stop-Process` bilan pattern bo'yicha (`render-ramadan-en|remotion`) jarayon o'ldirish o'z shell'imning buyruq satriga ham mos tushdi va shell + render birga o'ldi. Dars: jarayonlarni faqat PID fayli orqali o'ldirish; pattern'ni buyruq matnida yozmaslik (bo'lib yozish ham yetarli emas — o'z command line'ga tushadi).
- 2026-12-15: Remotion bo'lagi "o'z-o'zidan" yiqilgandek ko'rinsa, avval ikki nusxa ishlayaptimi va tashqi kill bo'lganmi — tekshirish. Chunk 756-881 yakka holda 126/126 kadr bilan muvaffaqiyatli chiqdi; sabab kod emas, ikki parallel render + tashqi kill edi.

## 2026-12-15/16 (kech) - Tawakkul EN va Fatiha EN yuklandi, render tezlashuvi

### Muvaffaqiyat: GPU bilan render 10x tez
- `remotion render ... --gl=angle` qo'shildi: o'lchangan 5.4 s/kadr (bench 8 kadr = 43 s). Avval software GL (swangle) bilan ~54 s/kadr edi.
- Saboq: Windows + Radeon RX 580 kabi mashinada har doim `--gl=angle` ishlatilsin. Concurrency 4x 4 yadroda `timeout` beradi - `--concurrency=2 --timeout=180000` optimal.
- Dalil: Tawakkul 1086 kadr GPU bilan ~8 daqiqada (36.29s, 1080x1920, audio bilan, ffprobe tekshirilgan).

### Muvaffaqiyat: Tawakkul EN yuklandi
- YouTube: `-N1Z8S4KLRU` (private), EN kanal UC6BWLKlKibh_o_b5xLjo_Gg. QA: 1086 kadr, 36.29s, faqat fps 29.97 ogohlantirishi (xato emas).

### Muvaffaqiyat: Fatiha EN yuklandi
- `out\fatiha-en-long.mp4` (119.2 MB, 2:35.44, 1920x1080, 30fps, h264+aac), kritik PASS (7/10).
- YouTube: `aVZxBZOWjds` (private), EN kanal.
- P1 qoldi: 20-40s va 80s kadrlarida الرحمن الرحيم ismi ikki xil tarjima va katta-kichik harf bilan. Sabab: render qilingan mp4 eski manbadan, hozirgi src dagi sahnada bu satr umuman yo'q - bitta tahrir bilan tuzatib bo'lmaydi, qayta render videoni o'zgartirib yuborishi mumkin. Kelgusi safar: renderdan oldin manba va mp4 bir xil versiyada ekanini tekshirish.

### Xato: fon jarayonlari server restartida o'ladi
- `shell background` buyruqlari server qayta ishga tushganda bekor bo'ladi (render jarayoni ba'zan omon qoladi, ba'zan yo'q).
- Task Scheduler zanjiri bu mashinada ishlamadi (`schtasks` task `-1073741510` bilan tugaydi, `wscript`/VBS o'chirilgan - Windows Script Host xato beradi).
- Ishlagan usul: `cmd /c start "" /min <script.cmd>` bilan alohida oynada ishga tushirish + log fayl. Render chunked va resumable bo'lgani uchun restartdan keyin davom ettirish mumkin.

### Saboq: yarim render kadrlari va manba drifti
- Yarim kadrlarni o'chirmaslik kerak (Remotion ularsiz 0 dan boshlaydi).
- Eski mp4 ni "tayyor" deb qabul qilishdan oldin ffprobe bilan kadr sonini tekshirish: `out\tawakkul-en-1080x1920.mp4` bir marta 8.38s (250/1086 kadr) bo'lib qolgan edi.

## 2026-12-16 - Koma 2.5D skill, HyperFrames uslub kloni (Fil voqeasi)

### Muvaffaqiyat: Koma 2.5D pipeline o'rnatildi va ishladi
- To'liq link: https://github.com/code-frames/codeframes-anime-25d-character (MIT). Skill: `skills\anime-25d-character`; loyiha: `anime-25d\project`.
- Namuna personaj (Maru, kod bilan chizilgan test figura): 38 qism -> `rig_build` (ko'z/og'iz maskalari, bosh burilishi, soch fizikasi) -> `hello.mp4` (13 s) va `clearing.mp4` (78 s, sakura sahnasi).
- Muhim: bu Python skriptlar uchun `C:\Users\UZLIDER\soma ai studio\tools\blender-5.3.1\5.3\python\bin\python.exe` ishlatiladi (numpy+PIL bor); `where python` topadigan WindowsApps nusxasi ishlamaydi.

### Muvaffaqiyat: #ислам uslubi HyperFrames'da klonlandi
- `islamic-animation\fil-episode`: `fil-episode.mp4` - 720x1280, 30 fps, 38 s, 1140 kadr, H.264+AAC (3.9 MB). Uslub: to'q feruza fon, oltin ramka, arabcha sarlavha, tekis illustratsiya, pastki subtitr, crossfade + sekin zoom.
- Reference: `#ислам (2).mp4` (91 s, 720x1280) - uslub kadrlari bo'yicha o'lchandi.

### Xato: osilib qolgan ffmpeg butun mashinani band qildi
- Sahna-deteksiya buyrug'i vaqt limitidan oshgach jarayon fonda qoldi (~11 GB RAM). Keyingi har bir buyruq timeout bo'ldi, hatto `tasklist`.
- Saboq: og'ir video analizdan oldin jarayonlarni tekshirish va faqat PID bo'yicha o'ldirish; ikkita ffmpeg'ni bitta buyruqda zanjir qilmaslik; `-an` va kichik `scale` bilan ishlash.

### Xato: brauzer '#' li fayl nomini ocha olmaydi
- `#ислам (2).mp4` brauzerda xato berdi: `#` URL'da fragment boshlaydi. Saboq: faylni ASCII nomli nusxaga ko'chirib ochish (`islam_reference.mp4`).

### Eslatma: hyperframes render va check "exit code 1" bilan tugaydi
- Muvaffaqiyatli render ham exit 1 qaytaradi - natijani satrlar bo'yicha baholash: "Render complete", "100%", MP4 yo'li. Xuddi shu Blender'da ham shunday.

### Yangilandi: premyera endi API bilan ISHLAYDI
- 2026-12-16: EN kanalda live ruxsati yoqilgan - `liveBroadcasts.insert` + `bind` muvaffaqiyatli o'tdi (avval 403 liveStreamingNotEnabled edi).
- Fatiha EN (`aVZxBZOWjds`) premyera `oJGnt2uSkGc`, Tawakkul EN (`-N1Z8S4KLRU`) premyera `UBvQP_7ln0M`.
- publishAt ni tozalash: `videos.update` da `status.publishAt: null` yuborilsa tozalanadi (`scripts\yt-clear-publishat.mjs`). Javob eski qiymatni ko'rsatishi mumkin - keyin GET bilan tekshirish kerak.
- Bir kanalda bir vaqtda bitta live bo'ladi: premyeralarni kamida video davomiyligicha farq bilan qo'yish kerak.

### 2026-12-19: Qibla EN (16:9) — Chatterbox klon ovoz + QA 1-bosqich saboqlari
- Chatterbox batch (`scripts/local-tts-batch.py`) 35 satr / 608 so'z: jami gen 2364 s (39 daq), xom audio 188.1 s (o'rtacha 194 wpm). Surf: `--expect 35`, resume mavjud >8 KB wavlardan; har faqat server restartida `scripts/start-qibla-tts.ps1` qayta ishga tushiradi (guard automation).
- Miks uslubi (`scripts/build-qibla-en.mjs`): LEAD 30 kadr (1.0 s) + GAP 21 kadr (0.7 s) + TAIL 120 kadr (4.0 s), asosiy `atempo 0.76` → 147 wpm; eff tezligi >165 wpm bo'lgan satrlar avtomatik yana sekinlashtiriladi (33: 0.63, 34: 0.70, 23: 0.74) → 8355 kadr = 4:39. Natijani `scripts/check-qibla-mix.py` (Whisper) bilan tekshirish: match 0.85–0.97 (farqlar ASR imlosi: qibla→kebla/keyblow, mihrab→mirab).
- XATO (topildi va tuzatildi): `useCurrentFrame()` TransitionSeries.Sequence ichida LOKAL kadr qaytaradi — "yulduz otilishi" (shooting star) markaziy sahnada sarlavha ustidan chiqib ketgan edi. Yechim: yulduz otilishini faqat yuqori-o'ng hoshiya zonasida (y 105–165, x 1610–1900) uchirish.
- XATO: deterministik katta yulduzlar (`STARS`) markaziy zonada matn ustiga tushardi (kicker "M", CTA kicker). Yechim: `big` faqat x<280 || x>1640 || y<96 || y>930 da.
- Vizual QA: `critic` subagent 2 bosqichda (v1→v2) 12 still bo'yicha; tuzatildi: TwoMihrabs (dublikat matn, kesilgan ikonkalar, xira doira), PrayerFigure (salla+qo'l+yoy strelka), Opposite (B bosh uzilishi, EARTH/QIBLA yorliqlari), Astrolabe (alidadasi obod ichida, osma halqa bo'yni), ayah (lineHeight 1.72, arSize 70, manba chipida romb yulduz), center ArtBlock 780px, SkyOnly (taqiq chiziqlari ikonka ichida), SrcChip.
- Disk: render paytida `%TEMP%\remotion-webpack-bundle-*` har safar ~366 MB yig'ib boradi — bulutsiz lokalda har partiyadan oldin o'chirish kerak (ENOSPC saboqlari: `out\ramadan-en-dub*.mp4` 778 MB × 2 o'chirildi, 1.7 GB bo'shadi).
- QA 2-iteratsiya (v3): `critic` P1 #1 — Opposite sahnasidagi B figurasi `scale(1,-1)` bilan teskari qilinganda «qadah/kubok» bo'lib ko'ringan; yechim: B ni ag'darmasdan globus OSTIDA tik qilib qo'yish (A tepada, B pastda, ikki strelka Kaaba tomon). P1 #2 — GreatCircle yoyi uchlari 0.92r da obodga tegib turgan; yechim: A/B 0.84r, kontrol nuqta `cy-r*0.9`, nuqta r=10. `check-qibla-mix.py`: 5 satr tekshirildi, match 0.85–0.97.
- Muhim: bulutli render ishga tushgach kod o'zgartirilsa — runni bekor qilib (`gh run cancel`), pushdan keyin qayta `gh workflow run render.yml --ref master` qilish kerak (aks holda eski commit render bo'ladi).
