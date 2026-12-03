"""Music + SFX, all synthesised in code, placed on the voice-over word timings. Writes audio/mix.wav.
Synth helpers adapted from claude-animation-skills (MIT, see LICENSE-engine.txt)."""
import json
import numpy as np, soundfile as sf
from scipy import signal
SR = 44100
D = json.load(open('audio/words.json')); WD = D['words']; VO_DUR = D['dur']
wd = lambda i: WD[i]['s']
we = lambda i: WD[i]['e']
B = [0, wd(14) - .1, wd(21) - .1, wd(22) - .1, wd(29) - .1, wd(30) - .1, wd(35) - .1, wd(37) - .1, wd(46) - .1, wd(59) - .1, wd(74) - .1, wd(84) - .1, wd(89) - .1, wd(95) - .1, wd(102) - .1, wd(106) - .3, VO_DUR + .6]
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

_rb = rainbed
def rainbed(dur, heavy=1.0): return _rb(dur, heavy) * .35  # rain kept well under the voice
# whips / cuts
for b in B[1:-1]: place(sfx, whoosh(.25), b - .12, .35)
# 0 hook: sleigh-bell jingle on the snowy card, then the rain swells in as we pull back; question pop
place(sfx, jingle(), 0, .7); place(sfx, stamp(), .02, .9); place(sfx, sparkle_sfx(), .3, .4)
tw = wd(8) - .05
place(sfx, splat(1.3), tw, 1.0); place(sfx, thud(60, .3, 1.0), tw)
place(sfx, env_in_out(rainbed(B[1] - tw, 1.4), .05, .1), tw, .9)
place(sfx, stamp(), wd(13) - .05, 1.0); place(sfx, pop(700), wd(13) + .05, .5)
# 1 curtains rip, rain loud
place(sfx, whoosh(.3, True), B[1] + .25, .8); place(sfx, env_in_out(rainbed(B[2] - B[1], 1.3), .1, .1), B[1] + .3, .9)
# 2 Regen?! shocked boing + rain
place(sfx, thud(60, .3, .9), B[2] + .03); place(sfx, env_in_out(rainbed(B[3] - B[2], 1.3), .05, .1), B[2], .9)
# 3 window squish + rain outside, dreamy chime on the memory
place(sfx, squish(), B[3] + .02, .7); place(sfx, env_in_out(rainbed(B[4] - B[3], 1.0), .05, .1), B[3], .8)
place(sfx, sparkle_sfx(), wd(22) + .05, .4)
# 4/5/6 question pops, deadpan
for i in (30, 32, 34): place(sfx, pop(600 + (i - 30) * 60), wd(i), .45)
place(sfx, pop(500), B[6] + .05, .5)
# 7 map: pin drop + zoom whoosh
place(sfx, thud(110, .2, .8), wd(43)); place(sfx, whoosh(.5, True), wd(44), .6)
# 8 field: snowfall chimes, two ticks
place(sfx, sparkle_sfx(), wd(55), .5)
for i in (54, 55): place(sfx, tick(), wd(i) + .15, .8)
# 9 years sweep: ticks for lit years, slam
for k in range(8): place(sfx, chime(2200 + k * 90, .25), B[9] + [5, 16, 37, 49, 63, 80, 108, 109][k] / 125 * 1.6, .25)
place(sfx, thud(70, .3), wd(71), .8)
# 10 melt drip, counter falling
place(sfx, bloop(400), wd(80) - .5, .6)
for k in range(20): place(sfx, tick(), wd(80) + .2 + k * .06, .5)
place(sfx, thud(70, .3, .8), wd(80) + 1.5)
# 11 snow globe shake + stamp
place(sfx, jingle(), B[11], .35); place(sfx, stamp(), wd(88) + .1, .9)
# 12 rain on the houses
place(sfx, env_in_out(rainbed(B[13] - B[12], 1.0), .1, .2), B[12], .8)
# 13 car engine rumble + whoosh past, 14 snow cannon roar
n = int((B[14] - B[13]) * SR); place(sfx, env_in_out(lp(rng.standard_normal(n), 160) * 1.2, .15, .15), B[13], .8)
n = int((B[15] - B[14]) * SR); place(sfx, env_in_out(bp(rng.standard_normal(n), 300, 5000) * .6, .1, .4), B[14], .9)
place(sfx, sparkle_sfx(), B[14] + .9, .5)
# 15 morning: footsteps crunch; slow-mo dive whoosh, landing poof, stamp
for k in range(4): place(sfx, crunch(.6), B[15] + .05 + k * .14)
place(sfx, whoosh(.9, False), wd(109) - .35, .7); place(sfx, thud(55, .5, 1.1), wd(109) + .2)
place(sfx, stamp(), wd(110) - .05, 1.0)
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








BEAT = 60 / 150
playful(0, B[7], DMAJ, .55, mel=[(0, 74), (.5, 78), (1, 81), (2, 79), (3, 78)])
place(music, strings((50, 57, 62, 66), B[11] - B[7], .3), B[7])
playful(B[11], B[-1], DMAJ, .55, mel=[(0, 81), (1, 78), (2, 74)])
music = lp(music, 6000)
# cosy christmas waltz-ish in D major (hook + living room), Dm while it pours, cool strings for the explanation,
# soft pizzicato for the night mission, then slow dramatic strings for the slow-mo, cut dead on the stamp
BEAT = 60 / 140
playful(0, wd(8) - .05, DMAJ, .6, mel=[(0, 81), (.5, 78), (1, 74), (2, 76), (3, 78)])
playful(B[1], B[2], DMAJ, .5)
playful(B[2], B[7], DM, .5)
place(music, strings((50, 57, 62, 65), B[10] - B[7], .32), B[7])
place(music, strings((46, 53, 58, 62), B[13] - B[10] + .3, .32), B[10] - .15)
playful(B[13], B[15], DMAJ, .5, mel=[(0, 74), (1, 78), (2, 81), (3, 86)])
sm = wd(110) - .05
place(music, strings((38, 45, 50, 53, 57), sm - B[15] - .1, .55), B[15] + .05)
place(music, glock(62, 2.0, .6), sm + .3); place(music, glock(57, 2.0, .5), sm + .55)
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
