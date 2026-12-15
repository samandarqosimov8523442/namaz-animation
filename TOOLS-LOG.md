# TOOLS-LOG

Bir qatorda bitta yozuv. Sana — tekshirilgan kun.

## 2026-12-15 — Skaut raundi (TTS blokirovkasi + Remotion + YouTube)

- 2026-12-15 Speko: balans **−$0.0206** (oylik sarf $5.02, cap yo'q) → 402 ning sababi tasdiqlandi; `billing_top_up_link_create` bilan to'ldirish mumkin.
- 2026-12-15 Coqui XTTS-v2 — **foydalanmaymiz**: vaznlari CPML 1.0.0, faqat non-commercial; Coqui 2024-yanvarda yopilgan, commercial litsenziya sotib olish imkoni yo'q (kod MPL-2.0, lekin vaznlar emas).
- 2026-12-15 F5-TTS — **foydalanmaymiz**: ochiq vaznlar CC-BY-NC-4.0 (non-commercial).
- 2026-12-15 Fish Speech / OpenAudio S1-mini — **foydalanmaymiz**: CC-BY-NC-SA-4.0, HF'da "non-commercial only" gate; 13 til, uzbek yo'q.
- 2026-12-15 IndexTTS-2.5 — **foydalanmaymiz**: bilibili Model Use License (OSI emas, PRC huquqi, Shanxay arbitraji); zh/en/ja/es/ar, rus/hind/uzbek yo'q.
- 2026-12-15 CosyVoice2-0.5B / Fun-CosyVoice3 — **o'rnatishga tayyor**: Apache-2.0 (kod + vaznlar); 9 til (ru bor), uzbek/hind yo'q; LLM-based, CPU'da ~0.1× realtime.
- 2026-12-15 Qwen3-TTS-12Hz-0.6B-Base — **o'rnatishga tayyor (eng yaxshi nomzod)**: Apache-2.0, 3-soniya klonlash, 10 til (ru, de, fr, es, it, pt, zh, en, ja, ko); hind LoRA (aguken-ai, Apache-2.0) va uzbek fine-tune (mrmuminov, Apache-2.0, gated) mavjud. ~1.8 GB fp16.
- 2026-12-15 Chatterbox Multilingual V3 (Resemble) — **o'rnatishga tayyor**: MIT, 500M, 23 til (rus + hind bor, uzbek yo'q), zero-shot klonlash; 2026-08dan "retired research" (arxiv, MIT qoladi). Uzbek uchun MIT fine-tune'lar bor: `Abduqayum/uzbek-tts-natural-speech-chatterbox`, `Tohirju/chatterbox-mtl-central-asian` (gated).
- 2026-12-15 Kokoro-82M — **foydalanmaymiz (bizning talabga)**: Apache-2.0 va CPU'da 2.77× realtime, lekin **klonlash yo'q**.
- 2026-12-15 CPU tekshiruvi: 4 core / 16 GB / **Radeon RX 580 4 GB (NVIDIA emas)** → barcha klonlash modellari CPU'da ~0.1× realtime (1 daqiqa audio ≈ 9–10 daqiqa hisoblash); 20 til uchun amaliy emas.
- 2026-12-15 Remotion: o'rnatilgan **4.0.548**, npm'da **4.0.550** (2026-12-14). 4.0.549 da `@remotion/cli` "implicit `--no-*` negation" olib tashlandi — render skriptlaridagi `--no-*` flaglarini tekshirish kerak. 5.0 kelmoqda (noma'lum flaglarni rad etadi).
- 2026-12-15 Remotion NVENC: Windows x64 da 4.0.484dan bor (`--hardware-acceleration if-possible`), lekin **faqat NVIDIA** kerak — bizda AMD, shuning uchun yo'q. AMD AMF qo'llanmaydi. Parallel encoding 4.0.534dan default — bizda allaqachon bor.
- 2026-12-15 googleapis 191.0.0 (o'rnatilgan bilan bir xil). YouTube: 2026-06-01dan `videos.insert` alohida bucket — kuniga 100 upload (avval 10 000 unitdan ~6 ta). `uploadLimitExceeded` = **kanal** limiti, API kvotasi emas; 24 soatda tiklanadi, telefon tasdiqlash limitni oshiradi.
- 2026-12-15 animejs: o'rnatilgan 3.2.2, npm'da **5.0.1** — 2 major sakrash, API buziladi → tegilmadi.
