"""Music + SFX, all synthesised in code, placed on the voice-over word timings. Writes audio/mix.wav.
Synth helpers adapted from claude-animation-skills (MIT, see LICENSE-engine.txt)."""
import json
import numpy as np, soundfile as sf
from scipy import signal
SR = 44100
D = json.load(open('audio/words.json')); WD = D['words']; VO_DUR = D['dur']
wd = lambda i: WD[i]['s']
B = [0, wd(17) - .1, wd(20) - .1, wd(33) - .1, wd(46) - .1, wd(54) - .1, wd(61) - .1, wd(75) - .1, wd(83) - .1, wd(94) - .1, wd(110) - .1, VO_DUR + 1.0]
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
def rainbed(dur, heavy=1.0):
    n = int(dur * SR); x = rng.standard_normal(n)
    hiss = bp(x, 1500, 9000) * .5 + bp(x, 300, 1500) * .25
    pat = np.zeros(n)
    for _ in range(int(dur * 60 * heavy)):  # individual drops
        i = rng.integers(0, max(1, n - 900)); pat[i:i + 600] += np.exp(-T(600) * 120) * rng.uniform(.2, 1) * np.sin(2 * np.pi * rng.uniform(1500, 4500) * T(600))
    return (hiss * heavy + pat * .6) * .5
def env_in_out(x, a=.2, r=.2):
    n = len(x); e = np.ones(n); ai, ri = int(a * SR), int(r * SR); e[:ai] = np.linspace(0, 1, ai); e[n - ri:] = np.linspace(1, 0, ri); return x * e

sfx = np.zeros(N)
def synthwave(dur, g=1.0):
    n = int(dur * SR); t = T(n); out = np.zeros(n)
    for k, f in enumerate([110, 110, 130.8, 98]):
        s0 = int(k * dur / 4 * SR); s1 = int((k + 1) * dur / 4 * SR); tt = T(s1 - s0)
        out[s0:s1] += lp(2 * ((f * tt) % 1) - 1, 900) * .4 + np.sin(2 * np.pi * f * 2 * tt) * .2
    for b in np.arange(0, dur, .5): place(out, thud(60, .3, .9), b)
    return out * g
def buzz(dur=.6): t = T(int(dur * SR)); return np.sign(np.sin(2 * np.pi * 180 * t)) * (np.sin(2 * np.pi * 12 * t) > 0) * .25
def crunch(): n = int(.12 * SR); return bp(rng.standard_normal(n), 1200, 6000) * np.exp(-T(n) * 30)
def rewind(dur): t = T(int(dur * SR)); return np.sin(2 * np.pi * np.cumsum(800 + 1600 * t / dur) / SR) * .25 + bp(rng.standard_normal(len(t)), 2000, 8000) * .2
# 0 synthwave from the tv, muffled as we pull back
x = synthwave(B[1] + .1); x[int(.6 * SR):] = lp(x[int(.6 * SR):], 700); place(sfx, x, 0, .5)
# 1a clock beep + party horn
place(sfx, chime(1760, .4), wd(17), .5); place(sfx, sparkle_sfx(), wd(17) + .05, .45); place(sfx, pop(500), wd(18), .3)
# 1b chips rustle, calendar flip ticks
for k in np.arange(B[2] + .2, wd(27), .35): place(sfx, crunch(), k, .3)
for k in np.arange(wd(27) - .1, wd(27) + .8, .07): place(sfx, scribble(.05), k, .35)
# 2 game sounds, finger pop, clock fast-forward ticks
place(sfx, lp(synthwave(B[4] - B[3]), 600), B[3], .25); place(sfx, pop(800), wd(40), .45)
for k in np.arange(wd(43) - .1, wd(43) + .7, .05): place(sfx, tick(), k, .3)
# 3 phone buzz
place(sfx, buzz(.7), wd(49), .5); place(sfx, pop(600), wd(51) + .2, .3)
# 4 magnifier
place(sfx, whoosh(.5), wd(55), .3); place(sfx, chime(1320, .5), wd(57), .2)
# 5 zoom into head, loading beeps stuck, psychologist ding
place(sfx, whoosh(.5), B[6], .45)
for k in np.arange(B[6] + .5, B[7], .5): place(sfx, chime(990, .15), k, .12)
place(sfx, chime(1568, .8), wd(72), .35); place(sfx, boing(260, .4), wd(73), .3)
# 6 mission markers popping
for j in range(16): place(sfx, pop(500 + j * 40), wd(76) + j * (wd(82) - wd(76) + .2) / 16, .25)
# 7 chips eating itself
for k in np.arange(wd(86), wd(93) + .2, .16): place(sfx, crunch(), k, .55)
place(sfx, boing(200, .4), wd(93), .35)
# 8 rewind, then muffled old-tv game, "Naar bed"
place(sfx, rewind(wd(101) + .1 - B[9]), B[9], .5)
place(sfx, lp(synthwave(B[10] - wd(101)), 400) * .6 + bp(rng.standard_normal(int((B[10] - wd(101)) * SR)), 3000, 8000)[:len(lp(synthwave(B[10] - wd(101)), 400))] * .05, wd(101) + .1, .35)
place(sfx, pop(700), wd(109) + .1, .45)
# 9 finger pop, freeze-frame flash
place(sfx, lp(synthwave(B[11] - B[10]), 600), B[10], .25); place(sfx, pop(800), wd(118) - .1, .45)
place(sfx, thud(80, .3, .8), wd(119) + .05, .5); place(sfx, chime(2093, .6), wd(119) + .05, .3)

# ---- music: light pizzicato underscore, Dm-ish while it rains, D major in the sun ----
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
music = np.zeros(N); BEAT = 60 / 108
def playful(t0, t1, prog, g=1.0, mel=None):
    t = t0; bar = 0
    while t < t1 - .05:
        root, ch = prog[bar % 4]
        place(music, pizz(root, .5, .9), t, g); place(music, pizz(root + 7, .5, .7), t + 2 * BEAT, g)
        for bt in (1, 3):
            for m in ch: place(music, pizz(m - 12, .3, .25), t + bt * BEAT, g)
        if mel and bar % 2 == 1:
            for bt, m in mel:
                if t + bt * BEAT < t1: place(music, glock(m, 1.0, .3), t + bt * BEAT, g)
        t += 4 * BEAT; bar += 1
DM = [(38, (62, 65, 69)), (46, (62, 65, 70)), (43, (62, 67, 70)), (45, (61, 64, 69))]
DMAJ = [(38, (62, 66, 69)), (43, (62, 67, 71)), (45, (61, 64, 69)), (38, (62, 66, 69))]



BEAT = 60 / 140
playful(B[3], B[6], DM, .55)
playful(B[6], B[9], DMAJ, .7, mel=[(0, 74), (.5, 78), (1, 81), (2, 79), (3, 78)])
music = lp(music, 6000)

# ---- VO + mix ----
vo, vsr = sf.read('audio/vo.wav')
if vo.ndim > 1: vo = vo.mean(1)
if vsr != SR: vo = signal.resample_poly(vo, SR, vsr)
vo = hp(vo, 90); vo = vo / np.abs(vo).max() * .9
VO = np.zeros(N); VO[:min(N, len(vo))] = vo[:N]
duck = 1 - .55 * np.clip(lp(np.abs(VO), 6) / .05, 0, 1)
mix = VO + music * .22 * duck + sfx * .55 * (1 - .35 * np.clip(lp(np.abs(VO), 6) / .05, 0, 1))
mix = mix / np.abs(mix).max() * .89
sf.write('audio/mix.wav', np.stack([mix, mix], 1), SR)
print('mix', round(DUR, 2), 's')
