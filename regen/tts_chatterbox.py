"""Natural Dutch voice-over with Chatterbox Multilingual (MIT), word timings from faster-whisper.
Per line it makes TAKES takes and keeps the one Whisper understands best.
Writes audio/vo.wav, audio/words.json and web/words.js (same format as tts.py).
Run:  python tts_chatterbox.py <reference-voice.wav>   (env TAKES=3)
"""
import json, os, sys, re, difflib
import numpy as np, soundfile as sf, torch
from scipy.signal import resample_poly
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
from faster_whisper import WhisperModel

HERE = os.path.dirname(os.path.abspath(__file__))
cfg = json.load(open(os.path.join(HERE, 'script.json')))
REF = sys.argv[1] if len(sys.argv) > 1 else None
TAKES = int(os.environ.get('TAKES', 3))
tts = ChatterboxMultilingualTTS.from_pretrained(device='cpu')
asr = WhisperModel('small', device='cpu', compute_type='int8')
SR = tts.sr
norm = lambda s: re.sub(r'[^a-zà-ÿ0-9 ]', '', s.lower().replace('ë', 'e')).split()

def transcribe(a):
    segs, _ = asr.transcribe(resample_poly(a, 16000, SR).astype(np.float32), language='nl', word_timestamps=True)
    return [(w.word.strip(), w.start, w.end) for s in segs for w in s.words]

def trim(a, thr=.012):
    idx = np.where(np.abs(a) > thr)[0]
    if not len(idx): return a, 0
    s, e = max(0, idx[0] - int(.03 * SR)), min(len(a), idx[-1] + int(.08 * SR))
    return a[s:e], s

out, words, scenes, t = [], [], {}, 0.0
for li, line in enumerate(cfg['lines']):
    target = norm(line['say'])
    best = None
    for k in range(TAKES):
        torch.manual_seed(1000 * li + k)
        wav = tts.generate(line['say'], language_id='nl', audio_prompt_path=REF,
                           exaggeration=line.get('exag', .55), cfg_weight=.5, temperature=.75)
        a = wav.squeeze(0).numpy().astype(np.float32)
        a, off = trim(a)
        hyp = transcribe(a)
        score = difflib.SequenceMatcher(None, ' '.join(target), ' '.join(norm(' '.join(w for w, _, _ in hyp)))).ratio()
        print(f'line {li} take {k}: {score:.3f}  {" ".join(w for w, _, _ in hyp)}', flush=True)
        if best is None or score > best[0]: best = (score, a, hyp)
        if score > .97: break
    score, a, hyp = best
    # cut to what Whisper heard (drops hallucinated tails and breaths)
    if hyp:
        s0, e0 = max(0, int((hyp[0][1] - .05) * SR)), min(len(a), int((hyp[-1][2] + .15) * SR))
        a = a[s0:e0]; hyp = [(w, s - s0 / SR, e - s0 / SR) for w, s, e in hyp]
    show = line['show'].split()
    # word times: whisper words matched to the script words by position (counts usually agree)
    if len(hyp) == len(show):
        times = [(s, e) for _, s, e in hyp]
    else:
        print(f'line {li}: {len(hyp)} heard vs {len(show)} words, spreading by length')
        s0 = hyp[0][1] if hyp else 0; e0 = hyp[-1][2] if hyp else len(a) / SR
        L = sum(len(w) for w in show); acc = s0; times = []
        for w in show: d = (e0 - s0) * len(w) / L; times.append((acc, acc + d)); acc += d
    if li == 0 or line['scene'] != cfg['lines'][li - 1]['scene']: scenes[line['scene']] = round(t, 3)
    for w, (s, e) in zip(show, times):
        words.append({'w': w, 's': round(t + s, 3), 'e': round(t + e, 3), 'line': li, **({'nocap': True} if line.get('nocap') else {})})
    out.append(a); t += len(a) / SR
    pad = np.zeros(int(line['pause'] * SR), np.float32); out.append(pad); t += len(pad) / SR

vo = np.concatenate(out); vo = resample_poly(vo, 44100, SR).astype(np.float32); vo *= .9 / np.abs(vo).max()
sf.write(os.path.join(HERE, 'audio', 'vo.wav'), vo, 44100)
json.dump({'words': words, 'scenes': scenes, 'dur': round(t, 3)}, open(os.path.join(HERE, 'audio', 'words.json'), 'w'), ensure_ascii=False, indent=1)
with open(os.path.join(HERE, 'web', 'words.js'), 'w') as f:
    f.write('const WORDS=' + json.dumps(words, ensure_ascii=False) + ';\nconst SCENES=' + json.dumps(scenes) + ';\nconst VO_DUR=' + str(round(t, 3)) + ';\nwindow.WARP=null;\n')
print('voice-over', round(t, 2), 's; scenes', scenes)
