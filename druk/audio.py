"""Music + SFX, all synthesised in code, placed on the voice-over word timings. Writes audio/mix.wav.
Synth helpers adapted from claude-animation-skills (MIT, see LICENSE-engine.txt)."""
import json
import numpy as np, soundfile as sf
from scipy import signal
SR = 44100
D = json.load(open('audio/words.json')); WD = D['words']; VO_DUR = D['dur']
wd = lambda i: WD[i]['s']
B = [0, wd(16) - .1, wd(24) - .1, wd(36) - .1, wd(48) - .1, wd(56) - .1, wd(78) - .1, wd(91) - .1, wd(100) - .1, wd(110) - .1, VO_DUR + 0.8]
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
def street(dur):
    n = int(dur * SR); x = lp(rng.standard_normal(n), 900) * .5 + bp(rng.standard_normal(n), 1500, 4000) * .08
    for _ in range(int(dur * 6)): place(x, thud(160, .07, .25), rng.uniform(0, dur - .1))
    return x
def knock(): out = np.zeros(int(.6 * SR)); [place(out, thud(110, .12, 1.0), d) for d in (0, .17, .34)]; return out
def tock(f=1800): t = T(int(.05 * SR)); return np.sin(2 * np.pi * f * t) * np.exp(-t * 90)
def squeak(): t = T(int(.25 * SR)); return np.sin(2 * np.pi * np.cumsum(900 + 400 * np.sin(2 * np.pi * 6 * t)) / SR) * np.exp(-t * 6) * .3
# 0 hook: agenda drops (whoosh + thud + puff), stamp; "en toch": swap whoosh, blocks rain in, three DRUK! stamps
place(sfx, whoosh(.2, False), 0, .4); place(sfx, thud(70, .35, 1.1), .14, .85); place(sfx, thud(110, .25, 1.0), wd(3) - .05, .5)
place(sfx, whoosh(.3), wd(9) - .3, .5); place(sfx, thud(90, .2, .9), wd(9) - .15, .5)
for j in range(16): place(sfx, thud(220 + 30 * (j % 4), .06, .4), wd(9) - .1 + j * .05, .22)
for k in (13, 14, 15): place(sfx, thud(110, .25, 1.0), wd(k), .7); place(sfx, pop(260), wd(k), .3)
# 1 tiles click in, work stamps, VRIJ sparkle + cheer confetti
for i in range(5): place(sfx, tick(), B[1] + i * .07 + .2, .5)
for i in range(4): place(sfx, thud(200, .08, .5), wd(18) + i * .1, .4)
place(sfx, sparkle_sfx(), wd(20), .5); place(sfx, chime(1568, .6), wd(23), .3)
# 2 blocks slam
for wi in (25, 26, 27, 29): place(sfx, whoosh(.2, False), wd(wi) - .02, .35); place(sfx, thud(90, .2, .9), wd(wi) + .22, .65)
place(sfx, whoosh(.2, False), wd(33) - .12, .35); place(sfx, thud(90, .2, .9), wd(33) + .12, .65)
# 3 ding dong, door, scroll unroll, magnifier
place(sfx, chime(1319, .6), wd(36), .45); place(sfx, chime(1047, .8), wd(36) + .3, .45)
place(sfx, thud(140, .1, .6), wd(40) - .25, .4); place(sfx, whoosh(.9, False), wd(41), .4); place(sfx, thud(120, .15, .8), wd(42), .5)
place(sfx, pop(700), wd(46), .35)
# 4 WACHT stamp, magnifier sweep, question boings
place(sfx, thud(80, .3, 1.0), wd(48), .8); place(sfx, whoosh(.6), wd(49), .35)
for wi in (52, 54, 55): place(sfx, boing(260 + wi * 3, .35), wd(wi), .3)
# 5 piles drop, '=' stamp, counter ticks up to 44, ding
for j in range(10): place(sfx, thud(220, .06, .4), wd(61) + (j % 5) * .07 + (j // 5) * .25 + .2, .3)
place(sfx, thud(100, .2, .9), wd(64), .6)
for j in range(16): place(sfx, tick(), wd(69) - .1 + j * (wd(73) - wd(69)) / 16, .35)
place(sfx, chime(1046, 1.0), wd(72) + .1, .4); place(sfx, sparkle_sfx(), wd(73), .3)
# 6 juggling pops, then WERK stamps
place(sfx, whoosh(.36), B[6] - .22, .4)
for k in np.arange(B[6] + .1, wd(84) - .1, .2): place(sfx, pop(300 + 200 * np.sin(k * 7)), k, .22)
place(sfx, whoosh(.3), wd(84) - .15, .4)
for i in range(6): place(sfx, thud(130, .1, .8), wd(88) - .1 + i * .09 + .1, .45)
# 7 party pop, meeting: whiteboard whoosh, pie chart pop
place(sfx, sparkle_sfx(), B[7] + .05, .3); place(sfx, pop(800), B[7] + .1, .3)
place(sfx, whoosh(.5, False), wd(94) - .1, .45); place(sfx, thud(90, .2, .7), wd(94) + .3, .45); place(sfx, thud(110, .25, .9), wd(96) - .05, .5); place(sfx, pop(700), wd(99), .35)
# 8 split whoosh, meter slams into red, steam
place(sfx, whoosh(.3), B[8], .45); place(sfx, boing(160, .6), wd(107), .5); place(sfx, thud(90, .25, .9), wd(107) + .2, .55)
place(sfx, env_in_out(bp(rng.standard_normal(int(1.2 * SR)), 2000, 8000) * .3, .1, .3), wd(107) + .2, .35)
# 9 planner whoosh, scribble, three page flips, tick
place(sfx, whoosh(.3), wd(111) - .2, .35); place(sfx, scribble(.5), wd(115), .5)
for k in (117, 118): place(sfx, scribble(.12), wd(k), .55)
place(sfx, scribble(.12), wd(119) - .05, .55); place(sfx, scribble(.25), wd(119) + .1, .5); place(sfx, chime(1568, .8), wd(119) + .3, .35)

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
playful(0, B[5], DMAJ, .8, mel=[(0, 74), (.5, 78), (1, 81), (2, 79), (3, 78)])
place(music, pizz(50, .8, .8), B[5]); place(music, pizz(57, .8, .6), B[5] + .4)
playful(B[6], B[8], DM, .6)
for k, m in enumerate([62, 66, 69, 74]): place(music, glock(m, 1.2, .3), B[8] + .2 + k * .6)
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
