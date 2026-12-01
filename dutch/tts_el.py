"""Dutch voice-over with ElevenLabs (one request, so the delivery flows), word timings from its character alignment.
Each line is then cut out and re-spaced with the pauses from script.json.
Writes audio/vo.wav, audio/words.json, web/words.js (same format as tts.py).
Run:  ELEVENLABS_API_KEY=... python tts_el.py [voice_id] [out-prefix]
(In the cloud session the key is injected by the network proxy; any placeholder works.)
"""
import json, os, sys, base64, io, subprocess, urllib.request
import numpy as np, soundfile as sf

HERE = os.path.dirname(os.path.abspath(__file__))
cfg = json.load(open(os.path.join(HERE, 'script.json')))
VOICE = sys.argv[1] if len(sys.argv) > 1 else cfg.get('el_voice', 'TX3LPaxmHKxFdv7VOQHJ')
OUT = sys.argv[2] if len(sys.argv) > 2 else None
lines = cfg['lines']
text, spans = '', []
for ln in lines:
    if text: text += ' '
    words = []
    for w in ln.get('say_el', ln['say']).split():
        words.append((len(text), len(text) + len(w))); text += w + ' '
    text = text.rstrip(); spans.append(words)
body = json.dumps({'text': text, 'model_id': cfg.get('el_model', 'eleven_multilingual_v2'), 'language_code': 'nl',
                   'voice_settings': cfg.get('el_settings', {'stability': .45, 'similarity_boost': .8, 'style': .35, 'use_speaker_boost': True})}).encode()
req = urllib.request.Request(f'https://api.elevenlabs.io/v1/text-to-speech/{VOICE}/with-timestamps?output_format=mp3_44100_128', data=body,
                             headers={'xi-api-key': os.environ.get('ELEVENLABS_API_KEY', 'proxy-injected'), 'Content-Type': 'application/json'})
import hashlib
cache = os.path.join(HERE, 'audio', 'el_' + hashlib.sha1(body + VOICE.encode()).hexdigest()[:12] + '.json')
if os.path.exists(cache): r = json.load(open(cache))
else:
    r = json.load(urllib.request.urlopen(req)); json.dump(r, open(cache, 'w'))
mp3 = base64.b64decode(r['audio_base64'])
TEMPO = cfg.get('el_tempo', 1.0)  # pitch-preserving speed-up after generation
wav = subprocess.run(['ffmpeg', '-v', 'error', '-i', '-', '-ac', '1', '-ar', '44100', '-af', f'atempo={TEMPO}', '-f', 'wav', '-'], input=mp3, capture_output=True).stdout
a, SR = sf.read(io.BytesIO(wav)); a = a.astype(np.float32)
al = r['alignment']; cs, ce = [x / TEMPO for x in al['character_start_times_seconds']], [x / TEMPO for x in al['character_end_times_seconds']]
assert ''.join(al['characters']) == text, 'alignment text differs from input'

out, words, scenes, t = [], [], {}, 0.0
for li, ln in enumerate(lines):
    ws = spans[li]
    s0 = cs[ws[0][0]]; e0 = ce[ws[-1][1] - 1]
    nxt = cs[spans[li + 1][0][0]] if li + 1 < len(lines) else len(a) / SR
    a0 = max(0, s0 - .04); a1 = min(e0 + .12, (e0 + nxt) / 2) if li + 1 < len(lines) else min(len(a) / SR, e0 + .25)
    seg = a[int(a0 * SR):int(a1 * SR)].copy()
    f = int(.01 * SR); seg[:f] *= np.linspace(0, 1, f); seg[-f:] *= np.linspace(1, 0, f)
    if li == 0 or ln['scene'] != lines[li - 1]['scene']: scenes[ln['scene']] = round(t, 3)
    for w, (c0, c1) in zip(ln['show'].split(), ws):
        words.append({'w': w, 's': round(t + cs[c0] - a0, 3), 'e': round(t + ce[c1 - 1] - a0, 3), 'line': li, **({'nocap': True} if ln.get('nocap') else {})})
    out.append(seg); t += len(seg) / SR
    pad = np.zeros(int(ln['pause'] * SR), np.float32); out.append(pad); t += len(pad) / SR

vo = np.concatenate(out); vo *= .9 / np.abs(vo).max()
pre = OUT or os.path.join(HERE, 'audio', 'vo')
sf.write(pre + '.wav', vo, SR)
if OUT: print(OUT, 'dur', round(t, 2)); sys.exit()
json.dump({'words': words, 'scenes': scenes, 'dur': round(t, 3)}, open(os.path.join(HERE, 'audio', 'words.json'), 'w'), ensure_ascii=False, indent=1)
with open(os.path.join(HERE, 'web', 'words.js'), 'w') as fh:
    fh.write('const WORDS=' + json.dumps(words, ensure_ascii=False) + ';\nconst SCENES=' + json.dumps(scenes) + ';\nconst VO_DUR=' + str(round(t, 3)) + ';\nwindow.WARP=null;\n')
print('voice-over', round(t, 2), 's; scenes', scenes)
