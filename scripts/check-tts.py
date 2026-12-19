# Chatterbox natijalarini obyektiv tekshirish:
#  1) faster-whisper transkripsiyasi (matn to'g'ri o'qilganini tekshiradi)
#  2) VoiceEncoder cosine — klon ovozga o'xshashlik (ref bilan)
# Ishlatish: python scripts/check-tts.py --wav out\local-tts-test.wav --text "..." --lang en
import argparse
import glob
import os

import librosa
import numpy as np
import torch

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def snapshot_dir():
    base = os.path.join(os.path.expanduser('~'), '.cache', 'huggingface', 'hub', 'models--ResembleAI--chatterbox', 'snapshots')
    for d in glob.glob(os.path.join(base, '*')):
        if os.path.exists(os.path.join(d, 've.pt')):
            return d
    raise SystemExit('ve.pt topilmadi')


def embed(ve, path):
    wav, _ = librosa.load(os.path.join(ROOT, path), sr=16000, mono=True)
    e = ve.embeds_from_wavs([wav[: 16000 * 30]], sample_rate=16000)
    return torch.from_numpy(np.asarray(e, dtype=np.float32)).reshape(-1, 256).mean(0)


def main():
    p = argparse.ArgumentParser()
    p.add_argument('--wav', required=True)
    p.add_argument('--text', default='')
    p.add_argument('--lang', default='en')
    p.add_argument('--ref', default='out/clone-ref.wav')
    p.add_argument('--model', default='small')
    p.add_argument('--no-speaker', action='store_true')
    a = p.parse_args()

    from faster_whisper import WhisperModel
    wav, _ = librosa.load(a.wav, sr=16000, mono=True)
    wav = np.ascontiguousarray(wav, dtype=np.float32)
    m = WhisperModel(a.model, device='cpu', compute_type='int8', cpu_threads=4)
    segs, info = m.transcribe(wav, language=None if a.lang == 'auto' else a.lang, beam_size=5, vad_filter=False)
    txt = ' '.join(s.text.strip() for s in segs).strip()
    print('TRANSCRIPT:', txt, flush=True)
    if a.text:
        print('EXPECTED  :', a.text, flush=True)
    print('DURATION  : %.2fs' % info.duration, flush=True)

    if not a.no_speaker:
        from chatterbox.models.voice_encoder import VoiceEncoder
        ve = VoiceEncoder()
        ve.load_state_dict(torch.load(os.path.join(snapshot_dir(), 've.pt'), map_location='cpu', weights_only=True))
        ve.eval()
        with torch.inference_mode():
            e_ref = embed(ve, a.ref)
            e_gen = embed(ve, a.wav)
        cos = float(torch.nn.functional.cosine_similarity(e_ref.unsqueeze(0), e_gen.unsqueeze(0)).item())
        print('SPEAKER_COSINE: %.3f (ref bilan)' % cos, flush=True)


if __name__ == '__main__':
    main()
