"""Music + SFX, all synthesised in code, placed on the voice-over word timings. Writes audio/mix.wav.
Synth helpers adapted from claude-animation-skills (MIT, see LICENSE-engine.txt)."""
import json
import numpy as np, soundfile as sf
from scipy import signal
SR = 44100
D = json.load(open('audio/words.json')); WD = D['words']; VO_DUR = D['dur']
wd = lambda i: WD[i]['s']
we = lambda i: WD[i]['e']
B = [0, wd(8) - .1, wd(15) - .1, wd(45) - .1, wd(53) - .1, wd(67) - .1, wd(78) - .1, wd(84) - .1, we(98) + .2, wd(99) - .12, VO_DUR + .7]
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
sfx = np.zeros(N); music = np.zeros(N)
for b in B[1:-1]: place(sfx, whoosh(.25), b - .12, .3)
# 0 hook: lights BAM + sparkle jingle, paper rustle
place(sfx, thud(60, .45, 1.4), 0); place(sfx, stamp(), 0, .7); place(sfx, jingle(), .03, .8); place(sfx, crumple_sfx(.5), .2, .5)
# 1 climbing out of the paper, stamp
place(sfx, crumple_sfx(.6), B[1], .7); place(sfx, stamp(), wd(8) - .05, .7)
# 2 crowd pops, presents stacking, ceiling bonk, counters
for i in range(5): place(sfx, pop(600 + i * 60), wd(15) + i * .1, .35)
g0, g1 = wd(20) - .05, wd(30) + .2
for i in range(11): place(sfx, thud(140 + i * 8, .15, .55), g0 + (((i + 1) / 11) ** (1 / 3)) * (g1 - g0))
place(sfx, thud(70, .3, .9), g1);
gb0, gb1 = wd(39) - .05, wd(43) + .05
for i in range(11): place(sfx, thud(150 + i * 8, .15, .55), gb0 + ((i + 1) / 11) * (gb1 - gb0))
place(sfx, thud(70, .3, 1.0), gb1); place(sfx, stamp(), wd(41) - .1, .6)
place(sfx, whoosh(.35), wd(31) - .2, .6); place(sfx, whoosh(.35), wd(36) - .15, .6)
place(sfx, stamp(), wd(27) - .1, .6); place(sfx, stamp(), wd(34) - .1, .6)
# 3 golden glow shimmer, then dims; stamp
place(sfx, sparkle_sfx(), wd(46) - .1, .5); place(sfx, whoosh(.35, False), wd(52) - .1, .5); place(sfx, stamp(), wd(52), .8)
# 4 VHS rewind whoosh, banners slam
place(sfx, static(.35), wd(54) - .2, .5); place(sfx, whoosh(.4), wd(54) - .2, .6); place(sfx, stamp(), wd(55) - .1, .6)
for i in range(2): place(sfx, thud(160, .15, .8), wd(63) + .1 + i * .25)
# 5 X stamps, beep, thumbs up
place(sfx, stamp(), wd(71) - .05, .7); place(sfx, stamp(), wd(73) - .05, .7); place(sfx, beep(), wd(75) - .05, .9); place(sfx, pop(900), wd(76), .5)
# 6 calendar flip, wallet squeezes with coins
place(sfx, whoosh(.3), wd(79) - .15, .7); place(sfx, stamp(), wd(79) - .05, .6)
for t0 in (wd(82) - .05, wd(83) - .05):
    place(sfx, boing(150, .3), t0, .5)
    for i in range(6): place(sfx, chime(2400 + i * 150, .25) * .5, t0 + .05 + i * .04, .5)
# 7 tag reveal, freeze
place(sfx, whoosh(.35), wd(95) - .1, .5); place(sfx, sparkle_sfx(), wd(95) + .25, .35); place(sfx, thud(50, .5, .9), wd(98) - .45, .8)
# 8 rain, running steps, door bell of the pump
place(sfx, env_in_out(rainbed(B[9] - B[8] + .2, 1.2) * 2.2, .03, .15), B[8], 1.0)
for k in range(7): place(sfx, step(), B[8] + .05 + k * .13, .8)
place(sfx, doorbell(), B[9] - .3, .9)
# 9 wad handover rustle, paper burst, a beat of silence, last sparkle
place(sfx, crumple_sfx(.5), wd(105) + .5, .6); place(sfx, crumple_sfx(.3), we(106) + .05, .8); place(sfx, pop(500), we(106) + .1, .5)
place(sfx, jingle(), B[10] - .8, .4)
# ---- music: cosy pizzicato jingle (D major), neutral infographic, 80s synth, back to cosy; stops for the silence ----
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
BMIN = [(35, (62, 66, 71)), (43, (62, 67, 71)), (38, (62, 66, 69)), (45, (61, 64, 69))]
playful(.05, B[2], DMAJ, .6, mel=[(0, 81), (.5, 83), (1, 86), (2, 81)])
playful(B[2], B[4], BMIN, .5, mel=[(0, 78), (2, 74)])
# 80s synth stabs over a drum machine
t = B[4] + .2
while t < B[5] - .1:
    for k in range(4):
        tt = t + k * BEAT
        if tt < B[5] - .1:
            place(music, thud(55, .2, .9), tt); place(music, hp(rng.standard_normal(int(.05 * SR)), 6000) * np.exp(-T(int(.05 * SR)) * 80) * .4, tt + BEAT / 2)
            if k % 2: place(music, bp(rng.standard_normal(int(.15 * SR)), 1200, 6000) * np.exp(-T(int(.15 * SR)) * 25) * .7, tt)
    for m in (62, 66, 69): place(music, synth80(m, 1.2, .5), t)
    for m in (64, 67, 71): place(music, synth80(m, 1.0, .45), t + 2.5 * BEAT)
    t += 4 * BEAT
playful(B[5], B[8], DMAJ, .55, mel=[(0, 78), (1, 81), (2, 86)])
cut = wd(98) - .45; music[int(cut * SR):] = 0
place(music, strings((50, 57, 62), B[8] - cut, .25), cut)
playful(B[9], we(106) + .05, DMAJ, .55, mel=[(0, 81), (2, 86)])
music[int((we(106) + .05) * SR):] = 0
place(music, glock(86, 1.6, .5), wd(107) + .5); place(music, glock(81, 1.6, .4), wd(107) + .62)
music *= np.minimum(1, np.maximum(0, (B[10] - T(N)) / .25))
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
