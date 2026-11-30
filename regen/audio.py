"""Music + SFX, all synthesised in code, placed on the voice-over word timings. Writes audio/mix.wav.
Synth helpers adapted from claude-animation-skills (MIT, see LICENSE-engine.txt)."""
import json
import numpy as np, soundfile as sf
from scipy import signal
SR = 44100
D = json.load(open('audio/words.json')); WD = D['words']; VO_DUR = D['dur']
wd = lambda i: WD[i]['s']
B = [0, wd(6) - .1, wd(7) - .12, wd(17) - .12, wd(27) - .1, wd(35) - .1, wd(46) - .1, wd(55) - .1, VO_DUR + .8]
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
# rain bed per shot: loud outside, muffled indoors (calendar), gone in the sun
beds = [(B[0], B[2], 1.3, None), (B[2], B[3], .6, 900), (B[3], B[5], 1.0, None), (B[5], B[6], 1.1, None), (B[6], wd(51) + .6, 1.0, None), (VO_DUR - .1, B[8], 1.2, None)]
for a, b, g, cut in beds:
    x = rainbed(b - a + .4, g)
    if cut: x = lp(x, cut)
    place(sfx, env_in_out(x, .15, .3), a - .1, .45 * g)
# whips between shots (and over the loop seam)
for i in (1, 2, 3, 6): place(sfx, whoosh(.36), B[i] - .22, .4)
place(sfx, whoosh(.36), B[8] - .22, .4); place(sfx, whoosh(.3, False), 0, .3)
# 0: face slaps
for k in np.arange(0, B[1], .55): place(sfx, splat(), k + .1, .35)
# 1: finger up
place(sfx, pop(700), B[1] + .05, .4)
# 2: marker scribbles while the calendar fills, ding on the total
for k in np.arange(wd(7), wd(14) + .2, .19): place(sfx, scribble(), k, .35)
for k in np.arange(wd(7), wd(14), .09): place(sfx, tick(), k, .12)
place(sfx, chime(1320, 1.0), wd(14), .35)
# 3: tap pouring + bloops
pour = bp(rng.standard_normal(int((B[4] - B[3]) * SR)), 200, 2500) * .5
place(sfx, env_in_out(pour, .2, .3), B[3], .4)
for k in np.arange(B[3] + .3, B[4], .33): place(sfx, bloop(250 + 80 * np.sin(k * 7)), k, .25)
# 4: boing on 85 cm
place(sfx, boing(260, .5), wd(31), .45); place(sfx, pop(900), wd(31) + .05, .35)
# like tap (shot 4) and bell tap (shot 7)
place(sfx, pop(900), wd(34) - .05, .55); place(sfx, chime(2093, .4), wd(34), .2); place(sfx, sparkle_sfx(), wd(34) + .05, .3)
tBell = (wd(55) + .55) + ((VO_DUR - .1) - (wd(55) + .55)) * .45
place(sfx, tick(), tBell, .5); place(sfx, chime(1568, 1.2), tBell, .45); place(sfx, chime(1975, 1.0), tBell + .12, .3)
# 5: big drops then the smash
for k in np.arange(wd(43), wd(45), .14): place(sfx, splat(.7), k, .3)
place(sfx, thud(55, .5, 1), wd(45) + .2, .7); place(sfx, splat(1.3), wd(45) + .22, .6)
# 6: umbrella flips (whoosh + pop), flies off, sun sparkle
place(sfx, whoosh(.5), B[6] + .25, .5); place(sfx, pop(380), B[6] + .37, .55); place(sfx, whoosh(.6, False), wd(47), .45)
place(sfx, sparkle_sfx(), wd(51), .45); place(sfx, sparkle_sfx(), wd(52) + .1, .35)
# 7: days fly by (tick per sunrise), sign pop, thunder when the rain returns
c0, c1 = wd(55) + .55, VO_DUR - .1
for d in range(3): place(sfx, chime(1046 + d * 262, .6), c0 + d * (c1 - c0) / 3, .25)
place(sfx, pop(600), wd(56), .45)
thunder = lp(rng.standard_normal(int(1.5 * SR)), 180) * np.exp(-T(int(1.5 * SR)) * 2.5) * 3
place(sfx, thunder, VO_DUR - .05, .55)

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
playful(0, wd(51) - .2, DM, .8, mel=[(0, 74), (.5, 72), (1, 69), (2, 70), (3, 69)])
playful(wd(51) - .2, B[7], DMAJ, 1.0, mel=[(0, 74), (.5, 78), (1, 81), (2, 79), (3, 78)])
# waiting: just a slow clock-like pizz, then a minor drop as the rain returns
for k, m in enumerate(np.arange(B[7] + .1, VO_DUR - .1, BEAT)): place(music, pizz([50, 57][k % 2], .4, .6), m)
place(music, pizz(38, .8, 1.0), VO_DUR - .05); place(music, pizz(41, .8, .7), VO_DUR + .2)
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
