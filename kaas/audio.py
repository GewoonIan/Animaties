"""Music + SFX, all synthesised in code, placed on the voice-over word timings. Writes audio/mix.wav.
Synth helpers adapted from claude-animation-skills (MIT, see LICENSE-engine.txt)."""
import json
import numpy as np, soundfile as sf
from scipy import signal
SR = 44100
D = json.load(open('audio/words.json')); WD = D['words']; VO_DUR = D['dur']
wd = lambda i: WD[i]['s']
B = [0, wd(7) - .1, wd(19) - .1, wd(34) - .1, wd(48) - .1, wd(59) - .1, wd(70) - .1, wd(84) - .1, wd(98) - .1, VO_DUR + .25]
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
def murmur(dur):
    n = int(dur * SR); x = bp(rng.standard_normal(n), 250, 1600) * (.6 + .4 * np.sin(2 * np.pi * T(n) * .7) ** 2) * .35
    for _ in range(int(dur * 3)): place(x, chime(rng.uniform(2500, 3500), .2) * .15, rng.uniform(0, dur - .2))  # cutlery
    return x
def snip(): n = int(.08 * SR); return hp(rng.standard_normal(n), 2500) * np.exp(-T(n) * 70) * .8 + np.sin(2 * np.pi * 3200 * T(n)) * np.exp(-T(n) * 90) * .4
def cannon(): n = int(1.2 * SR); return lp(rng.standard_normal(n), 300) * np.exp(-T(n) * 4) * 2.5 + thud(45, 1.2, 1.2)[:n]
def stamp(): return thud(120, .25, 1.2) + np.concatenate([hp(rng.standard_normal(int(.05 * SR)), 1500) * .4, np.zeros(int(.2 * SR))])[:int(.25 * SR)]
def gulp(): out = np.zeros(int(.6 * SR)); [place(out, bloop(220 + k * 30), k * .17) for k in range(3)]; return out
def fanfare():
    out = np.zeros(int(1.4 * SR))
    for k, m in enumerate([67, 72, 76, 79]): t = T(int(.5 * SR)); f = 440 * 2 ** ((m - 69) / 12); place(out, lp(2 * ((f * t) % 1) - 1, 2500) * np.exp(-t * 3) * .35, k * .12)
    return out

def crunch(g=1.0): n = int(.12 * SR); return bp(rng.standard_normal(n), 1200, 6000) * np.exp(-T(n) * 30) * g
def rustle(dur): n = int(dur * SR); return bp(rng.standard_normal(n), 2000, 9000) * (np.abs(np.sin(2 * np.pi * 6 * T(n))) ** 2) * .5
def crackle(dur):
    out = np.zeros(int(dur * SR))
    for _ in range(int(dur * 12)): place(out, tick() * rng.uniform(.2, .7), rng.uniform(0, dur - .05))
    return out + lp(rng.standard_normal(len(out)), 400) * .05
def squish(): n = int(.35 * SR); t = T(n); return lp(rng.standard_normal(n), 700) * np.sin(np.pi * t / .35) * .6 + np.sin(2 * np.pi * np.cumsum(180 - 120 * t) / SR) * np.sin(np.pi * t / .35) * .3
def clink(): return chime(2800, .3) * .6

def owl(): n = int(.9 * SR); t = T(n); x = np.zeros(n); place(x, np.sin(2 * np.pi * 420 * T(int(.3 * SR))) * np.sin(np.pi * T(int(.3 * SR)) / .3) * .3, 0); place(x, np.sin(2 * np.pi * 380 * T(int(.45 * SR))) * np.sin(np.pi * T(int(.45 * SR)) / .45) * .3, .4); return x
def cough(): out = np.zeros(int(.8 * SR)); [place(out, bp(rng.standard_normal(int(.18 * SR)), 300, 2500) * np.exp(-T(int(.18 * SR)) * 15), d) for d in (0, .22, .45)]; return out
def jingle(): out = np.zeros(int(.8 * SR)); [place(out, chime(f, .5) * .5, i * .06) for i, f in enumerate([2637, 3136, 2349, 2794, 3520])]; return out
def horn(dur=.9, f=180):
    t = T(int(dur * SR)); x = sum(np.sin(2 * np.pi * f * k * t) / k for k in (1, 2, 3, 4))
    return lp(x, 1800) * np.minimum(1, t / .05) * np.minimum(1, (dur - t) / .15) * .35

# 0 hook: KLAP, rrrits (flag ripped), NIET NEDERLANDS stamp
place(sfx, whoosh(.2, False), 0, .4); place(sfx, thud(70, .35, 1.2), .14, .9); place(sfx, splat(.8), .14, .4)
place(sfx, bp(rng.standard_normal(int(.35 * SR)), 1500, 7000) * np.linspace(1, .2, int(.35 * SR)) * .6, wd(3) - .05, .6)
place(sfx, thud(110, .25, 1.0), wd(5) - .05, .6)
for i in (2, 3, 5, 6, 8): place(sfx, whoosh(.36), B[i] - .22, .4)
# 1 breakfast: indignant huff, TYPISCH NL stamp
place(sfx, pop(400), wd(12) - .1, .3); place(sfx, thud(110, .2, .9), wd(16) - .05, .5)
# 2 VHS rewind, map pin, knife chops
place(sfx, env_in_out(bp(rng.standard_normal(int(.7 * SR)), 300, 4000) * .4, .02, .1), B[2], .5)
for k in np.arange(B[2], B[2] + .7, .09): place(sfx, tick(), k, .3)
place(sfx, pop(700), B[2] + .9, .4)
for c in (27, 31, 32): place(sfx, thud(180, .1, .8), wd(c), .55); place(sfx, thud(260, .06, .4), wd(c) + .3, .35)
place(sfx, thud(110, .2, .9), wd(31), .45)
# 3 planing swishes, light bulb ding, equation pops
for k in np.arange(B[3], wd(42) + .2, .45): place(sfx, bp(rng.standard_normal(int(.3 * SR)), 2000, 8000) * np.sin(np.pi * T(int(.3 * SR)) / .3) * .4, k, .4)
place(sfx, chime(1568, .8), wd(42), .45); place(sfx, sparkle_sfx(), wd(42) + .05, .3)
place(sfx, pop(500), wd(45) - .1, .4); place(sfx, pop(650), wd(46), .4); place(sfx, thud(100, .25, 1.0), wd(47) - .05, .6); place(sfx, sparkle_sfx(), wd(47), .35)
# 4 fanfare-ish sparkle, patent slide, stamp, word flip
place(sfx, sparkle_sfx(), B[4] + .05, .4); place(sfx, whoosh(.4), wd(50) - .1, .4); place(sfx, stamp(), wd(52), .7); place(sfx, pop(600), wd(56) - .05, .35); place(sfx, whoosh(.2), wd(58) - .05, .4)
# 5 WACHT, map pop, slicer flies
place(sfx, thud(80, .3, 1.0), wd(59), .7); place(sfx, pop(500), wd(60), .35); place(sfx, whoosh(.9, False), wd(63), .35); place(sfx, sparkle_sfx(), wd(69), .3)
# 6 knife thuds vs slicer swishes
n6 = B[7] - B[6]
for j in range(5): place(sfx, thud(170, .1, .7), B[6] + .2 + j * (n6 - .4) / 5, .45)
for j in range(12): place(sfx, bp(rng.standard_normal(int(.12 * SR)), 3000, 9000) * np.sin(np.pi * T(int(.12 * SR)) / .12) * .35, B[6] + .2 + j * (n6 - .4) / 12, .4)
place(sfx, thud(110, .2, .9), wd(77) - .05, .5)
# 7 cheese blocks drop, counter ticks
for i in range(11): place(sfx, thud(200, .08, .6), wd(88) + i * .1 + .2, .4)
for j in range(14): place(sfx, tick(), wd(88) + j * (wd(97) - wd(88)) / 14, .3)
place(sfx, chime(1046, .8), wd(90), .3)
# 8 slicer shaves the budget, stamp, shrug boing
for c in (110, 111, 113): place(sfx, bp(rng.standard_normal(int(.3 * SR)), 2500, 9000) * np.sin(np.pi * T(int(.3 * SR)) / .3) * .5, wd(c), .5)
place(sfx, stamp(), wd(109) - .05, .6); place(sfx, boing(200, .4), wd(110) - .2, .3)

def strings(ms, dur, g=1.0):
    n = int(dur * SR); t = T(n); x = np.zeros(n)
    for m in ms:
        for d in (-.004, 0, .005):
            ph = np.cumsum(440 * 2 ** ((m - 69) / 12) * (1 + d) * (1 + .003 * np.sin(2 * np.pi * 5 * t))) / SR; x += 2 * (ph % 1) - 1
    x = lp(x / (len(ms) * 3), 1100); e = np.minimum(1, t / .5) * np.minimum(1, (dur - t) / .5)
    return x * e * g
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
playful(0, B[2], DMAJ, .55, mel=[(0, 74), (.5, 78), (1, 81), (2, 79), (3, 78)])
place(music, strings((50, 57, 62, 66), B[5] - B[2], .3), B[2])
playful(B[5], B[9], DMAJ, .6)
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
