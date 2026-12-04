"""Music + SFX, all synthesised in code, placed on the voice-over word timings. Writes audio/mix.wav.
Synth helpers adapted from claude-animation-skills (MIT, see LICENSE-engine.txt)."""
import json
import numpy as np, soundfile as sf
from scipy import signal
SR = 44100
D = json.load(open('audio/words.json')); WD = D['words']; VO_DUR = D['dur']
wd = lambda i: WD[i]['s']
we = lambda i: WD[i]['e']
B = [0, wd(7) - .1, wd(18) - .1, wd(22) - .1, wd(29) - .1, wd(38) - .1, wd(47) - .1, wd(57) - .1, wd(66) - .1, wd(75) - .1, wd(80) - .1, VO_DUR + .7]
DUR = B[-1]; N = int(DUR * SR)
rng = np.random.default_rng(3)
def T(n): return np.arange(n) / SR
def place(buf, x, at, g=1.0):
    i = int(at * SR); j = min(len(buf), i + len(x))
    if 0 <= i < len(buf): buf[i:j] += x[:j - i] * g
def bp(x, lo, hi, o=2): b, a = signal.butter(o, [lo / (SR / 2), min(hi / (SR / 2), .99)], 'band'); return signal.lfilter(b, a, x)
def lp(x, f, o=2): b, a = signal.butter(o, f / (SR / 2), 'low'); return signal.lfilter(b, a, x)
def hp(x, f, o=2): b, a = signal.butter(o, f / (SR / 2), 'high'); return signal.lfilter(b, a, x)
def whoosh(dur=.35, up=True):
    n = int(dur * SR); x = rng.standard_normal(n); t = T(n); k = np.linspace(0, 1, n) if up else np.linspace(1, 0, n)
    return (bp(x, 250, 1200) * (1 - k) + bp(x, 1500, 6000) * k) * np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 1.5 * 1.6
def thud(f0=70, dur=.35, g=1):
    n = int(dur * SR); t = T(n); f = f0 * (1 + 1.5 * np.exp(-t * 30))
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 12) + lp(rng.standard_normal(n), 900) * np.exp(-t * 40) * .6) * g
def pluck(f, dur=.5):
    n = int(dur * SR); p = int(SR / f); buf = rng.uniform(-1, 1, p); out = np.zeros(n)
    for i in range(n): out[i] = buf[i % p]; buf[i % p] = .5 * (buf[i % p] + buf[(i + 1) % p]) * .995
    return out
def chime(f=1760, dur=.8):
    t = T(int(dur * SR)); return (np.sin(2 * np.pi * f * t) + .5 * np.sin(2 * np.pi * f * 2.01 * t) + .3 * np.sin(2 * np.pi * f * 3 * t)) * np.exp(-t * 6) * np.minimum(1, t / .003) * .5
def sparkle_sfx():
    out = np.zeros(int(.7 * SR))
    for i, f in enumerate([2093, 2637, 3136, 4186]): place(out, chime(f, .5) * .5, i * .05)
    return out
def tick(): t = T(int(.04 * SR)); return hp(rng.standard_normal(len(t)), 3000) * np.exp(-t * 200) * .8 + np.sin(2 * np.pi * 2400 * t) * np.exp(-t * 150) * .4
def pop(f=600): t = T(int(.12 * SR)); return np.sin(2 * np.pi * np.cumsum(f * (1 + 20 * t)) / SR) * np.exp(-t * 40)
def boing(f=220, dur=.5): t = T(int(dur * SR)); fr = f * (1 + .35 * np.sin(2 * np.pi * 9 * t) * np.exp(-t * 3)) * (1 + t); return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 5) * .6
def scribble(dur=.18): t = T(int(dur * SR)); return bp(rng.standard_normal(len(t)), 1500, 6000) * (.5 + .5 * np.sin(2 * np.pi * 30 * t)) * np.sin(np.pi * t / dur) * .5
def splat(g=1.0):
    t = T(int(.25 * SR)); return (bp(rng.standard_normal(len(t)), 400, 4000) * np.exp(-t * 25) + np.sin(2 * np.pi * 180 * t * (1 - t)) * np.exp(-t * 30) * .6) * g
def bloop(f=300): t = T(int(.15 * SR)); return np.sin(2 * np.pi * np.cumsum(f * (1 + 6 * t)) / SR) * np.sin(np.pi * t / .15) * .6
def stamp(): return thud(120, .25, 1.2) + np.concatenate([hp(rng.standard_normal(int(.05 * SR)), 1500) * .4, np.zeros(int(.2 * SR))])[:int(.25 * SR)]
def fanfare():
    out = np.zeros(int(1.4 * SR))
    for k, m in enumerate([67, 72, 76, 79]): t = T(int(.5 * SR)); f = 440 * 2 ** ((m - 69) / 12); place(out, lp(2 * ((f * t) % 1) - 1, 2500) * np.exp(-t * 3) * .35, k * .12)
    return out
def creak(dur):  # wooden stick-slip creak: irregular pulse train through resonances
    n = int(dur * SR); x = np.zeros(n); pos = 0.0
    while pos < n:
        x[int(pos)] = rng.uniform(.5, 1); pos += SR / (38 + 25 * np.sin(pos / SR * 9) + rng.uniform(-6, 6))
    y = bp(x, 400, 900, 2) * 3 + bp(x, 1400, 2600, 2) * 1.5 + bp(x, 150, 300, 2) * 2
    t = T(n); return y * (.6 + .4 * np.sin(np.pi * t / dur)) * .8
def sniff(): n = int(.12 * SR); t = T(n); return bp(rng.standard_normal(n), 1500, 5000) * np.sin(np.pi * t / .12) * .45
def plop(): x = splat(.8); x[:int(.15 * SR)] += bloop(160)[:int(.15 * SR)] * 1.2; return x
def strings(ms, dur, g=1.0):
    n = int(dur * SR); t = T(n); x = np.zeros(n)
    for m in ms:
        for d in (-.004, 0, .005):
            ph = np.cumsum(440 * 2 ** ((m - 69) / 12) * (1 + d) * (1 + .003 * np.sin(2 * np.pi * 5 * t))) / SR; x += 2 * (ph % 1) - 1
    x = lp(x / (len(ms) * 3), 1100); e = np.minimum(1, t / .5) * np.minimum(1, (dur - t) / .5)
    return x * e * g
def midi(m): return 440 * 2 ** ((m - 69) / 12)
cache = {}
def pizz(m, dur=.45, g=1.0):
    k = (m, dur)
    if k not in cache:
        x = pluck(midi(m), dur); t = T(len(x)); x = bp(x, 180, 3500) * np.exp(-t * 7); cache[k] = x / (np.abs(x).max() + 1e-9)
    return cache[k] * g
def glock(m, dur=1.0, g=1.0):
    t = T(int(dur * SR)); f = midi(m)
    return (np.sin(2 * np.pi * f * t) + .35 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 6)) * np.exp(-t * 3.5) * .5 * g
sfx = np.zeros(N); music = np.zeros(N)
for b in B[1:-1]: place(sfx, whoosh(.25), b - .12, .3)
# ---- 0 hook: low drone, slow creak while the spoon rises, BAM, stamp ----
T_BAM = wd(5) - .05
place(music, strings((38, 45, 50), T_BAM + .1, .5), 0); music[int((T_BAM + .02) * SR):int((T_BAM + .1) * SR)] *= 0
place(sfx, creak(T_BAM), 0, .9)
place(sfx, thud(55, .6, 1.6), T_BAM); place(sfx, stamp(), T_BAM, .8); place(sfx, whoosh(.3, True), T_BAM + .02, .6)
place(sfx, stamp(), wd(6) - .12, .9)
# ---- 1–3 warm kitchen: bag thump, dog trot + sniffs, certificate sparkle, spoon tips over, question pop ----
place(sfx, thud(90, .25, .7), B[1] + .3)
for k in range(8): place(sfx, tick(), B[1] + .15 + k * .08, .25)
for k in range(5): place(sfx, sniff(), B[1] + .85 + k * .22, .6)
place(sfx, sparkle_sfx(), wd(10) - .1, .45)
place(sfx, boing(300, .4), wd(12) - .1, .35)
place(sfx, pop(700), wd(15) - .05, .5); place(sfx, creak(.5), wd(15) + .3, .5); place(sfx, thud(150, .2, .7), wd(15) + .85)
place(sfx, pop(600), wd(22), .5); place(sfx, stamp(), wd(28) - .05, .7)
# ---- 4–7 lab: plops, glitter, '=' pop, stamp; cooling clock ticks, creak + snap, crown sparkle ----
for t0 in (wd(35) - .2, wd(37) - .2): place(sfx, plop(), t0 + .28, .9)
place(sfx, sparkle_sfx(), wd(40) - .1, .6); place(sfx, sparkle_sfx(), wd(43), .45)
place(sfx, pop(800), wd(43) - .05, .6); place(sfx, stamp(), wd(43) - .05, .7)
for k in range(int((B[7] - B[6]) / .12)): place(sfx, tick(), B[6] + k * .12, .2)
place(sfx, creak(wd(53) + .1 - (wd(50) - .1)), wd(50) - .1, .7); place(sfx, thud(80, .4, 1.0), wd(53) + .1); place(sfx, sparkle_sfx(), wd(53) + .15, .4)
place(sfx, creak(.5), B[7] + .35, .4); place(sfx, thud(130, .2, .6), B[7] + .85)
place(sfx, thud(80, .4, 1.0), wd(62) - .1); place(sfx, stamp(), wd(62) - .1, .8); place(sfx, sparkle_sfx(), wd(62), .5); place(sfx, pop(900), wd(65), .5)
# ---- 8 night watch: clock flips, sneaky tiptoe; 9 cheer; 10 happy trot ----
T3, T7 = wd(71) - .05, we(74) + .35
for tt in (T3, T7): place(sfx, whoosh(.35), tt - .15, .6); place(sfx, chime(1568, .5), tt, .5)
place(sfx, fanfare(), wd(75) - .05, .6); place(sfx, sparkle_sfx(), wd(75), .5); place(sfx, stamp(), wd(75) - .05, .6)
for k in range(9): place(sfx, tick(), B[10] + k * .13, .3)
# ---- music ----
BEAT = 60 / 124
def playful(t0, t1, prog, g=1.0, mel=None, staccato=False):
    t = t0; bar = 0
    while t < t1 - .05:
        root, ch = prog[bar % 4]
        place(music, pizz(root, .5, .9), t, g); place(music, pizz(root + 7, .5, .7), t + 2 * BEAT, g)
        for bt in (1, 3):
            for m in ch:
                if t + bt * BEAT < t1: place(music, pizz(m - 12, .3, .25), t + bt * BEAT, g)
        if mel:
            for bt, m in mel:
                if t + bt * BEAT < t1: place(music, glock(m, 1.0, .3), t + bt * BEAT, g)
        t += 4 * BEAT; bar += 1
DMAJ = [(38, (62, 66, 69)), (43, (62, 67, 71)), (45, (61, 64, 69)), (38, (62, 66, 69))]
GMAJ = [(43, (67, 71, 74)), (48, (67, 72, 76)), (50, (66, 69, 74)), (43, (67, 71, 74))]
playful(B[1], B[4], DMAJ, .55, mel=[(0, 78), (2, 81)])
playful(B[4], B[6], GMAJ, .5, mel=[(0, 79), (.5, 83), (1, 86), (2, 83), (3, 79)])
# cooling + night: soft glock lullaby
for i, m in enumerate([74, 77, 81, 77, 72, 76, 79, 76, 74, 77, 81, 86]): place(music, glock(m, 1.4, .5), B[6] + i * .36)
place(music, strings((50, 57, 62, 65), B[8] - B[6], .3), B[6])
playful(B[7], B[8], DMAJ, .45, mel=[(0, 81), (1, 86)])
# night watch: slow ticking bass, sneaky staccato at 03:00
for k in range(int((T3 - B[8]) / BEAT)): place(music, pizz(38 if k % 2 == 0 else 45, .3, .6), B[8] + k * BEAT)
sneak = [50, 53, 55, 56, 55, 53, 50, 48]
for k, m in enumerate(sneak):
    if T3 + k * BEAT / 2 < T7: place(music, pizz(m - 12, .25, .9), T3 + k * BEAT / 2)
# morning cheer + happy trot to the end
playful(T7, B[10], DMAJ, .6, mel=[(0, 81), (.5, 83), (1, 86), (2, 86)])
trot = [74, 78, 81, 78, 74, 78, 81, 86, 85, 81, 78, 74]
for k, m in enumerate(trot):
    if B[10] + k * BEAT / 2 < B[11] - .2: place(music, pizz(m - 12, .3, .9), B[10] + k * BEAT / 2); place(music, pizz(50 if k % 2 == 0 else 45, .3, .6), B[10] + k * BEAT / 2)
place(music, glock(86, 1.5, .6), B[11] - .6)
music *= np.minimum(1, np.maximum(0, (B[11] - T(N)) / .25))
# ---- VO + mix ----
vo, vsr = sf.read('audio/vo.wav')
if vo.ndim > 1: vo = vo.mean(1)
if vsr != SR: vo = signal.resample_poly(vo, SR, vsr)
vo = hp(vo, 90); vo = vo / np.abs(vo).max() * .9
VO = np.zeros(N); VO[:min(N, len(vo))] = vo[:N]
env = np.clip(lp(np.abs(VO), 6) / .05, 0, 1)
mix = VO + music * .22 * (1 - .55 * env) + sfx * .55 * (1 - .35 * env)
mix = mix / np.abs(mix).max() * .89
sf.write('audio/mix.wav', np.stack([mix, mix], 1), SR)
print('mix', round(DUR, 2), 's')
