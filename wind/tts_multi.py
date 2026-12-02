"""Multi-voice voice-over with ElevenLabs: narrator + character voices.
Consecutive lines with the same voice go in one request (natural flow); each request is cached in audio/el_*.json.
Word timings from ElevenLabs' character alignment. Lines are re-spaced with the pauses in script.json.
Writes audio/vo.wav, audio/words.json, web/words.js. Each word carries `spk` (narrator/tim/sanne) for caption colours.
Run:  python tts_multi.py   (in the cloud session the key is injected by the network proxy)
"""
import json, os, base64, io, subprocess, urllib.request, hashlib
import numpy as np, soundfile as sf

HERE = os.path.dirname(os.path.abspath(__file__))
cfg = json.load(open(os.path.join(HERE, 'script.json')))
VOICES, lines = cfg['voices'], cfg['lines']
TEMPO = cfg.get('el_tempo', 1.0)

def synth(text, voice):
    vs = cfg.get('voice_settings', {}).get(voice, cfg['el_settings'])
    body = json.dumps({'text': text, 'model_id': cfg.get('el_model', 'eleven_multilingual_v2'), 'language_code': 'nl', 'voice_settings': vs}).encode()
    cache = os.path.join(HERE, 'audio', 'el_' + hashlib.sha1(body + VOICES[voice].encode()).hexdigest()[:12] + '.json')
    if os.path.exists(cache): return json.load(open(cache))
    req = urllib.request.Request(f'https://api.elevenlabs.io/v1/text-to-speech/{VOICES[voice]}/with-timestamps?output_format=mp3_44100_128', data=body,
                                 headers={'xi-api-key': os.environ.get('ELEVENLABS_API_KEY', 'proxy-injected'), 'Content-Type': 'application/json'})
    r = json.load(urllib.request.urlopen(req)); json.dump(r, open(cache, 'w')); return r

# group consecutive lines by voice
# group consecutive lines by voice; a line with "solo": true is synthesised on its own and skipped
# when grouping its neighbours (so their cached audio can be reused)
groups = []
for i, ln in enumerate(lines):
    v = ln.get('voice', 'narrator')
    if ln.get('solo'): groups.append([v, [i]]); continue
    last = next((g for g in reversed(groups) if not lines[g[1][0]].get('solo')), None)
    prev = max((j for j in range(i) if not lines[j].get('solo')), default=None)
    if last and last[0] == v and prev is not None and last[1][-1] == prev: last[1].append(i)
    else: groups.append([v, [i]])

out, words, scenes, t = [], [], {}, 0.0
SR = 44100
segs = {}
for v, idx in groups:
    text, spans = '', {}
    for i in idx:
        if text: text += ' '
        ws = []
        for w in lines[i].get('say_el', lines[i]['say']).split(): ws.append((len(text), len(text) + len(w))); text += w + ' '
        text = text.rstrip(); spans[i] = ws
    r = synth(text, v)
    wav = subprocess.run(['ffmpeg', '-v', 'error', '-i', '-', '-ac', '1', '-ar', str(SR), '-af', f'atempo={TEMPO}', '-f', 'wav', '-'], input=base64.b64decode(r['audio_base64']), capture_output=True).stdout
    a, _ = sf.read(io.BytesIO(wav)); a = a.astype(np.float32)
    al = r['alignment']; assert ''.join(al['characters']) == text, 'alignment mismatch'
    cs = [x / TEMPO for x in al['character_start_times_seconds']]; ce = [x / TEMPO for x in al['character_end_times_seconds']]
    for j, i in enumerate(idx):
        ln, ws = lines[i], spans[i]
        s0, e0 = cs[ws[0][0]], ce[ws[-1][1] - 1]
        nxt = cs[spans[idx[j + 1]][0][0]] if j + 1 < len(idx) else len(a) / SR
        a0 = max(0, s0 - .04); a1 = min(e0 + .12, (e0 + nxt) / 2) if j + 1 < len(idx) else min(len(a) / SR, e0 + .2)
        seg = a[int(a0 * SR):int(a1 * SR)].copy(); f = int(.01 * SR); seg[:f] *= np.linspace(0, 1, f); seg[-f:] *= np.linspace(1, 0, f)
        segs[i] = (seg, [(w, cs[c0] - a0, ce[c1 - 1] - a0) for w, (c0, c1) in zip(ln['show'].split(), ws)], v, np.abs(a).max())
ref = max(p for _, _, _, p in segs.values())
for i, ln in enumerate(lines):
    seg, ws, v, peak = segs[i]
    if ln.get('solo'): seg = seg * (ref / peak) * .92   # match loudness of a solo take to the rest
    seg = seg * ln.get('gain', 1.0)
    if ln.get('gap'): # insert silence before the n-th word of this line (no new synthesis needed)
        k, dur = ln['gap']; cut = max(0, int((ws[k][1] - .03) * SR)); seg = np.concatenate([seg[:cut], np.zeros(int(dur * SR), np.float32), seg[cut:]])
        ws = [(w, s_ + (dur if j >= k else 0), e_ + (dur if j >= k else 0)) for j, (w, s_, e_) in enumerate(ws)]
    if i == 0 or ln['scene'] != lines[i - 1]['scene']: scenes[ln['scene']] = round(t, 3)
    for w, s_, e_ in ws: words.append({'w': w, 's': round(t + s_, 3), 'e': round(t + e_, 3), 'line': i, 'spk': v, **({'nocap': True} if ln.get('nocap') else {})})
    out.append(seg); t += len(seg) / SR
    pad = np.zeros(int(ln['pause'] * SR), np.float32); out.append(pad); t += len(pad) / SR

vo = np.concatenate(out); vo *= .9 / np.abs(vo).max()
sf.write(os.path.join(HERE, 'audio', 'vo.wav'), vo, SR)
json.dump({'words': words, 'scenes': scenes, 'dur': round(t, 3)}, open(os.path.join(HERE, 'audio', 'words.json'), 'w'), ensure_ascii=False, indent=1)
with open(os.path.join(HERE, 'web', 'words.js'), 'w') as fh:
    fh.write('const WORDS=' + json.dumps(words, ensure_ascii=False) + ';\nconst SCENES=' + json.dumps(scenes) + ';\nconst VO_DUR=' + str(round(t, 3)) + ';\nwindow.WARP=null;\n')
print('voice-over', round(t, 2), 's; groups', len(groups), '; scenes', scenes)
