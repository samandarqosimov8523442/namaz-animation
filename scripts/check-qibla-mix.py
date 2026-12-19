# Yakuniy miksing (public/voice-en-qibla.mp3) ni tanlangan satrlar bo'yicha tekshirish:
# timing faylidan vaqt oralig'ini olib, Whisper bilan transkripsiya qiladi va matnga o'xshatadi.
# Ishlatish (tts-venv python): python scripts/check-qibla-mix.py --lines 1,4,23,33,34
import argparse
import difflib
import json
import os
import re

import librosa
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FPS = 30


def norm(s):
    s = s.lower().replace('’', "'").replace('“', '"').replace('”', '"')
    return re.sub(r'[^a-z0-9\' ]+', ' ', s).split()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--mp3', default='public/voice-en-qibla.mp3')
    ap.add_argument('--timing', default='src/qiblaEnTiming.ts')
    ap.add_argument('--script', default='voice/qibla-en.json')
    ap.add_argument('--lines', default='1,4,23,33,34')
    a = ap.parse_args()

    t = open(os.path.join(ROOT, a.timing), encoding='utf-8').read()
    spans = [(int(m.group(1)), int(m.group(2))) for m in re.finditer(r'start:\s*(\d+),\s*end:\s*(\d+)', t)]
    script = json.load(open(os.path.join(ROOT, a.script), encoding='utf-8'))['en']
    y, sr = librosa.load(os.path.join(ROOT, a.mp3), sr=16000, mono=True)

    from faster_whisper import WhisperModel

    model = WhisperModel('small', device='cpu', compute_type='int8')
    for n in [int(x) for x in a.lines.split(',')]:
        st, en = spans[n - 1]
        seg = y[max(0, int((st / FPS - 0.05) * sr)): int((en / FPS + 0.15) * sr)]
        seg = seg / max(1e-6, np.max(np.abs(seg))) * 0.9
        segs, _ = model.transcribe(seg, language='en', beam_size=3)
        heard = ' '.join(s.text.strip() for s in segs)
        ref = norm(script[n - 1])
        hyp = norm(heard)
        ratio = difflib.SequenceMatcher(None, ref, hyp).ratio()
        missing = [w for w in ref if w not in hyp]
        extra = [w for w in hyp if w not in ref]
        print(f'[{n:02}] match={ratio:.2f} dur={(en - st) / FPS:.1f}s')
        print('   REF :', ' '.join(ref))
        print('   HEARD:', ' '.join(hyp))
        if missing:
            print('   missing:', missing)
        if extra:
            print('   extra  :', extra)


if __name__ == '__main__':
    main()
