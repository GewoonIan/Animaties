"""Dutch voice-over with Piper + word timings from Piper's phoneme alignments.
Writes audio/vo.wav (44.1 kHz mono), web/words.js and audio/words.json (scene start times included).
Run:  python tts.py <path-to-voices-dir>
"""
import json, sys, os
import numpy as np, soundfile as sf
from scipy import signal
from piper import PiperVoice, SynthesisConfig

HERE = os.path.dirname(os.path.abspath(__file__))
cfg = json.load(open(os.path.join(HERE, 'script.json')))
vdir = sys.argv[1]
voice = PiperVoice.load(os.path.join(vdir, cfg['voice'] + '.onnx'), include_alignments=True)
syn = SynthesisConfig(length_scale=cfg.get('length_scale', 1.0))

SR_OUT = 44100
out, words, scenes = [], [], {}
t = 0.0
for li, line in enumerate(cfg['lines']):
    audio, phon = [], []
    for ch in voice.synthesize(line['say'], syn_config=syn, include_alignments=True):
        sr = ch.sample_rate
        audio.append(ch.audio_int16_array.astype(np.float32) / 32768)
        phon += [(a.phoneme, int(a.num_samples)) for a in ch.phoneme_alignments]
    a = np.concatenate(audio)
    # phoneme spans in samples
    pos, spans = 0, []
    for p, n in phon:
        spans.append((p, pos, pos + n)); pos += n
    lead = next(e for p, s, e in spans if p == '^')
    tail = [s for p, s, e in spans if p == '$']
    tail = tail[-1] if tail else len(a)
    cut0, cut1 = max(0, lead - int(.03 * sr)), min(len(a), tail + int(.06 * sr))
    # words = runs of phonemes between spaces (ignoring ^ $ and punctuation)
    groups, cur = [], None
    for p, s, e in spans:
        if p in '^$' or p == ' ':
            if cur: groups.append(cur); cur = None
            continue
        if p in ',.?!:;…':
            continue
        cur = [s, e] if cur is None else [cur[0], e]
    if cur: groups.append(cur)
    show = line['show'].split()
    if len(groups) != len(show):
        print(f'line {li}: {len(groups)} spoken groups vs {len(show)} words, falling back to proportional timing')
        L = sum(len(w) for w in show); acc = lead; groups = []
        for w in show:
            d = (tail - lead) * len(w) / L; groups.append([acc, acc + d]); acc += d
    seg = a[cut0:cut1]
    if li and cfg['lines'][li]['scene'] != cfg['lines'][li - 1]['scene'] or li == 0:
        scenes[cfg['lines'][li]['scene']] = round(t, 3)
    for w, (s, e) in zip(show, groups):
        words.append({'w': w, 's': round(t + (s - cut0) / sr, 3), 'e': round(t + (e - cut0) / sr, 3), 'line': li, **({'nocap': True} if line.get('nocap') else {})})
    out.append(seg); t += len(seg) / sr
    pad = np.zeros(int(line['pause'] * sr), np.float32); out.append(pad); t += len(pad) / sr

vo = np.concatenate(out)
vo = signal.resample_poly(vo, SR_OUT, sr).astype(np.float32)
vo *= .9 / max(1e-6, np.abs(vo).max())
os.makedirs(os.path.join(HERE, 'audio'), exist_ok=True)
sf.write(os.path.join(HERE, 'audio', 'vo.wav'), vo, SR_OUT)
json.dump({'words': words, 'scenes': scenes, 'dur': round(t, 3)}, open(os.path.join(HERE, 'audio', 'words.json'), 'w'), ensure_ascii=False, indent=1)
with open(os.path.join(HERE, 'web', 'words.js'), 'w') as f:
    f.write('const WORDS=' + json.dumps(words, ensure_ascii=False) + ';\nconst SCENES=' + json.dumps(scenes) + ';\nconst VO_DUR=' + str(round(t, 3)) + ';\nwindow.WARP=null;\n')
print('voice-over', round(t, 2), 's; scenes', scenes)
