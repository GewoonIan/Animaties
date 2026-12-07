"""Music + SFX, all synthesised in code, placed on the voice-over word timings. Writes audio/mix.wav.
Synth helpers adapted from claude-animation-skills (MIT, see LICENSE-engine.txt)."""
import json
import numpy as np, soundfile as sf
from scipy import signal
SR = 44100
D = json.load(open('audio/words.json')); WD = D['words']; VO_DUR = D['dur']
wd = lambda i: WD[i]['s']
we = lambda i: WD[i]['e']
B = [0, wd(12) - .1, wd(25) - .1, wd(34) - .1, wd(36) - .1, wd(58) - .1, wd(65) - .1, wd(72) - .1, wd(82) - .1, VO_DUR + .5]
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
def rainbed(dur, heavy=1.0):
    n = int(dur * SR); x = rng.standard_normal(n)
    hiss = bp(x, 1500, 9000) * .5 + bp(x, 300, 1500) * .25
    pat = np.zeros(n)
    for _ in range(int(dur * 60 * heavy)):  # individual drops
        i = rng.integers(0, max(1, n - 900)); pat[i:i + 600] += np.exp(-T(600) * 120) * rng.uniform(.2, 1) * np.sin(2 * np.pi * rng.uniform(1500, 4500) * T(600))
    return (hiss * heavy + pat * .6) * .5
def env_in_out(x, a=.2, r=.2):
    n = len(x); e = np.ones(n); ai, ri = int(a * SR), int(r * SR); e[:ai] = np.linspace(0, 1, ai); e[n - ri:] = np.linspace(1, 0, ri); return x * e
def jingle(): out = np.zeros(int(.8 * SR)); [place(out, chime(f, .5) * .5, i * .06) for i, f in enumerate([2637, 3136, 2349, 2794, 3520])]; return out
def static(dur): n = int(dur * SR); return bp(rng.standard_normal(n), 800, 6000) * (.4 + .6 * (np.sin(2 * np.pi * 13 * T(n)) > 0)) * .5
def crumple_sfx(dur=.4): n = int(dur * SR); x = bp(rng.standard_normal(n), 1500, 8000) * (np.abs(np.sin(2 * np.pi * 14 * T(n))) ** 3) * np.sin(np.pi * T(n) / dur); return x * .7
def step(): n = int(.12 * SR); t = T(n); return (lp(rng.standard_normal(n), 900) * np.exp(-t * 40) + bp(rng.standard_normal(n), 2000, 6000) * np.exp(-t * 60) * .5) * .8
def doorbell(): out = np.zeros(int(1.0 * SR)); place(out, chime(2637, .8) * .8, 0); place(out, chime(2093, .8) * .7, .12); return out
def beep(): t = T(int(.18 * SR)); return np.sin(2 * np.pi * 2900 * t) * np.minimum(1, (.18 - t) / .02) * .45
def synth80(m, dur, g=1.0):  # bright 80s saw pad stab
    t = T(int(dur * SR)); f = midi(m); x = sum(2 * ((f * (1 + d) * t) % 1) - 1 for d in (-.006, 0, .007)) / 3
    return lp(x, 2400) * np.minimum(1, t / .01) * np.exp(-t * 2.5) * g
def engine(dur): n = int(dur * SR); t = T(n); x = lp(rng.standard_normal(n), 180) * (1 + .6 * np.sin(2 * np.pi * 24 * t)) * 3 + np.sin(2 * np.pi * 55 * t) * .25 * (1 + .5 * np.sin(2 * np.pi * 24 * t)); return x * np.minimum(1, t / .05) * np.minimum(1, (dur - t) / .2)
def chop(): n = int(.05 * SR); t = T(n); return bp(rng.standard_normal(n), 800, 5000) * np.exp(-t * 90)
def drop(f0=1400, f1=300, dur=.9): t = T(int(dur * SR)); f = f0 * (f1 / f0) ** (t / dur); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / dur) * .35
def hum(dur): n = int(dur * SR); t = T(n); return (np.sin(2 * np.pi * 100 * t) * .3 + lp(rng.standard_normal(n), 400) * .6) * np.minimum(1, t / .3) * np.minimum(1, (dur - t) / .3)
def icy(dur=.6): n = int(dur * SR); t = T(n); return hp(rng.standard_normal(n), 3000) * np.sin(np.pi * t / dur) * .4
def boom(g=1.0): n = int(1.2 * SR); t = T(n); return (lp(rng.standard_normal(n), 300) * np.exp(-t * 4) * 2.5 + np.sin(2 * np.pi * 50 * t) * np.exp(-t * 6)) * g
def crackle(dur=1.0): n = int(dur * SR); x = np.zeros(n); [x.__setitem__(slice(i, i + 200), hp(rng.standard_normal(200), 3000) * rng.uniform(.3, 1)) for i in rng.integers(0, n - 200, 60)]; return x * np.linspace(1, .2, n)
def krak(): n = int(.5 * SR); t = T(n); return hp(rng.standard_normal(n), 1500) * np.exp(-t * 25) * 1.6 + lp(rng.standard_normal(n), 500) * np.exp(-t * 15) * 1.2
def rattle(dur=1.2): n = int(dur * SR); x = np.zeros(n); [x.__setitem__(slice(i, i + 400), bp(rng.standard_normal(400), 2000, 7000) * np.exp(-np.arange(400) / 80) * rng.uniform(.2, .8)) for i in (rng.random(70) ** 1.8 * (n - 400)).astype(int)]; return x
def hiss(dur): n = int(dur * SR); t = T(n); return hp(rng.standard_normal(n), 4000) * np.minimum(1, t / .1) * np.minimum(1, (dur - t) / .2) * .35
def clocktick(): return tick() * .9
sfx = np.zeros(N); music = np.zeros(N)
for b in B[1:-1]: place(sfx, whoosh(.25), b - .12, .3)
# 0 hook: box rattles, lid creaks, tangle springs out (boing), Tim falls (thud), zoom on 'knoop'
place(sfx, rattle(.2), 0, .6)
place(sfx, boing(160, .7), .15, .9); place(sfx, whoosh(.3), .1, .6); place(sfx, boom(.5), .15, .5); place(sfx, sparkle_sfx(), .2, .4); place(sfx, thud(70, .35), .55, .8)
place(sfx, stamp(), wd(6) - .05, .5); place(sfx, sparkle_sfx(), wd(6), .3); place(sfx, pop(500), wd(9), .3)
# 1 scissors snip-snap, Sanne steps in
for k in range(4): place(sfx, chop(), wd(12) + .1 + k * .22, .7)
place(sfx, whoosh(.3, False), wd(17) - .3, .6); place(sfx, step(), wd(17) - .1, .5)
# 2 sad blinking bulb, question pop; 3 goeie vraag: question marks pop
for k in range(5): place(sfx, beep() * .5, B[2] + .3 + k * .45, .25)
place(sfx, pop(700), wd(32) - .1, .4); place(sfx, pop(600), B[3] + .02, .4); place(sfx, pop(750), B[3] + .12, .4)
# 4 lab: rope throw, motor drum, counter ticks, stopwatch, lid pops: knot
place(sfx, whoosh(.4, False), wd(42) - .1, .5); place(sfx, thud(150, .2), wd(44) - .05, .6)
place(sfx, env_in_out(engine(wd(57) - wd(44)), .3, .1), wd(44), .6)
t = wd(45)
while t < wd(54) - .2: place(sfx, tick(), t, .25); t += .09
t = wd(54) - .1
while t < wd(57) - .1: place(sfx, clocktick(), t, .5); t += .25
place(sfx, beep(), wd(57) - .15, .5); place(sfx, boing(220, .5), wd(57) - .1, .7); place(sfx, stamp(), wd(57) - .1, .6)
# 5 string slides out, green check
place(sfx, whoosh(.5, False), wd(58) + .1, .5); place(sfx, chime(1760, .8), wd(62) - .1, .6); place(sfx, sparkle_sfx(), wd(62), .3)
# 6 boxes pop open: knot / no knot
for i in range(4): place(sfx, boing(200, .4) if i % 2 == 0 else pop(650), wd(65) + .2 + i * .38, .55)
place(sfx, scribble(), wd(69) - .1, .4)
# 7 tape measure keeps unrolling
place(sfx, rattle(B[8] - B[7] - .2) * .6, B[7] + .1, .35)
# 8 idea bulb ping, ruler, three snips, pieces hang, lights stay dark (low bloop)
place(sfx, chime(2093, .8), B[8] + .1, .7); place(sfx, sparkle_sfx(), B[8] + .15, .35); place(sfx, whoosh(.4), B[8] + .3, .4)
for s_ in (wd(85), wd(86), wd(87)): place(sfx, chop(), s_ - .05, .9); place(sfx, chop(), s_ + .03, .6)
for k in range(4): place(sfx, pop(500 + k * 70), wd(88) - .05 + k * .12, .35)
place(sfx, drop(500, 160, .6), wd(91) - .05, .5)
# ---- music: festive pizz jingle throughout, brighter at the end ----
BEAT = 60 / 124
def playful(t0, t1, prog, g=1.0, mel=None):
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
playful(.05, B[4] - .05, DMAJ, .6, mel=[(0, 81), (.5, 83), (1, 86), (2, 81)])
playful(B[4], B[7], [(38, (62, 65, 69)), (43, (62, 67, 70)), (45, (61, 64, 69)), (38, (62, 65, 69))], .45)   # lab: softer, minor-ish
playful(B[7], B[8], DMAJ, .5)
playful(B[8], wd(91) - .1, DMAJ, .65, mel=[(0, 86), (1, 88), (2, 90), (3, 93)])
music *= np.minimum(1, np.maximum(0, (wd(91) - .05 - T(N)) / .15))   # music drops on 'lichtvrij'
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
