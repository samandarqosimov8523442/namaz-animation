# Chatterbox multilingual (MIT) klon TTS — satrma-satr, resume bilan.
# Ishlatish:
#   C:\Users\UZLIDER\.local\tts-venv\Scripts\python.exe scripts\local-tts-batch.py --lang es --ref out\clone-ref.wav
# Natija: out\chatterbox-<lang>\voice-01.wav ... voice-30.wav (mavjudlari qayta yozilmaydi).
import argparse
import json
import os
import sys
import time

import torch
import torchaudio
from chatterbox.mtl_tts import ChatterboxMultilingualTTS, SUPPORTED_LANGUAGES

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def log(msg):
    line = time.strftime('%H:%M:%S ') + msg
    print(line, flush=True)


def main():
    p = argparse.ArgumentParser()
    p.add_argument('--lang', required=True)
    p.add_argument('--ref', default='out/clone-ref.wav')
    p.add_argument('--json', default='voice/ramadan-translations.json')
    p.add_argument('--clips', default=None)
    p.add_argument('--threads', type=int, default=4)
    p.add_argument('--exaggeration', type=float, default=0.5)
    p.add_argument('--cfg-weight', type=float, default=0.5)
    p.add_argument('--redo', default='')  # masalan "3,7" — shu satrlarni qayta yozish
    p.add_argument('--expect', type=int, default=0)  # 0 = tekshiruvsiz (qibla 35 satr kabi)
    a = p.parse_args()

    lang = a.lang.lower()
    if lang not in SUPPORTED_LANGUAGES:
        raise SystemExit(f'Chatterbox {lang} tilini qo\'llamaydi. Qo\'llaydi: {", ".join(SUPPORTED_LANGUAGES)}')
    data = json.load(open(os.path.join(ROOT, a.json), encoding='utf-8-sig'))
    lines = data[lang]
    if not lines or (a.expect and len(lines) != a.expect):
        raise SystemExit(f'{lang}: {len(lines)} satr ({a.expect or "?"} kerak)')
    clips_dir = a.clips or os.path.join(ROOT, 'out', f'chatterbox-{lang}')
    os.makedirs(clips_dir, exist_ok=True)
    redo = {int(s) for s in a.redo.split(',') if s.strip()}

    todo = [i for i in range(len(lines)) if i + 1 in redo or not valid_clip(os.path.join(clips_dir, f'voice-{i + 1:02d}.wav'))]
    log(f'[{lang}] satrlar={len(lines)} bajarilmagan={len(todo)} -> {clips_dir}')
    if not todo:
        log(f'[{lang}] DONE')
        return

    torch.set_num_threads(a.threads)
    t0 = time.time()
    model = ChatterboxMultilingualTTS.from_pretrained(device='cpu')
    model.prepare_conditionals(os.path.join(ROOT, a.ref), exaggeration=a.exaggeration)
    log(f'[{lang}] model yuklandi {time.time() - t0:.1f}s; ref={a.ref} sr={model.sr}')

    total_gen = 0.0
    total_audio = 0.0
    for i in todo:
        out = os.path.join(clips_dir, f'voice-{i + 1:02d}.wav')
        tmp = out + '.tmp.wav'
        t = time.time()
        try:
            wav = model.generate(lines[i], language_id=lang, exaggeration=a.exaggeration, cfg_weight=a.cfg_weight)
        except Exception as e:  # bir satr yiqilsa, qolganlari davom etadi
            log(f'[{lang}] {i + 1:02d} XATO: {type(e).__name__}: {e}')
            continue
        gen = time.time() - t
        torchaudio.save(tmp, wav.cpu(), model.sr)
        os.replace(tmp, out)
        sec = wav.shape[-1] / model.sr
        total_gen += gen
        total_audio += sec
        log(f'[{lang}] {i + 1:02d}/{len(lines)} gen={gen:.1f}s audio={sec:.1f}s ratio={sec / gen:.2f}x matn={lines[i][:48]!r}')
    missing = [i + 1 for i in range(len(lines)) if not valid_clip(os.path.join(clips_dir, f'voice-{i + 1:02d}.wav'))]
    log(f'[{lang}] TUGADI gen={total_gen:.0f}s audio={total_audio:.0f}s; yetishmayapti: {missing}')


def valid_clip(path):
    try:
        return os.path.getsize(path) > 8000
    except OSError:
        return False


if __name__ == '__main__':
    main()
