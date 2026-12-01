"""Music + SFX, all synthesised in code, placed on the voice-over word timings. Writes audio/mix.wav.
Synth helpers adapted from claude-animation-skills (MIT, see LICENSE-engine.txt)."""
import json
import numpy as np, soundfile as sf
from scipy import signal
SR = 44100
D = json.load(open('audio/words.json')); WD = D['words']; VO_DUR = D['dur']
OFF = 6
wd = lambda i: WD[i + OFF if i >= 13 else i]['s']
wn = lambda i: WD[i]['s']
B = [0, wd(13) - .1, wd(23) - .1, wd(38) - .1, wd(56) - .1, wd(63) - .1, wd(75) - .1, wd(86) - .1, wd(101) - .1, wd(116) - .1, VO_DUR + .5]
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
# whips
for i in (1, 3, 5): place(sfx, whoosh(.36), B[i] - .22, .4)
# restaurant murmur under the present-day scenes
place(sfx, env_in_out(murmur(B[4] - 0 + .2), .05, .3), 0, .5); place(sfx, env_in_out(murmur(B[5] - B[4]), .05, .2), B[4], .4)
# 0 snipping, laugh
H1 = wn(8) - .1
# punch hook: stamp slam at 0.14 s + laughter bursts, whip into the old hook
place(sfx, thud(50, .6, 1.5), .12, .9); place(sfx, stamp(), .12, .8); place(sfx, chime(880, .3), .14, .2)
for k in np.arange(.4, H1 - .2, .28): place(sfx, boing(260 + 60 * np.sin(k * 9), .25), k, .22)
place(sfx, whoosh(.36), H1 - .22, .4)
for k in np.arange(H1 + .35, H1 + 1.9, .2): place(sfx, snip(), k, .5)
place(sfx, boing(320, .4), wn(14), .35)
# 1 bill plof
place(sfx, whoosh(.3, False), wd(19) - .3, .3); place(sfx, thud(110, .25, 1.0), wd(19), .7)
# 2 ruler clack, calculator beeps, saw, sauce flies, ping
place(sfx, thud(300, .08, .8), wd(23) + .25, .5)
for k in np.arange(wd(27), wd(29) + .3, .12): place(sfx, chime(2000 + 300 * np.sin(k * 30), .08), k, .2)
saw_n = int((wd(32) + .3 - wd(30)) * SR); sw = bp(rng.standard_normal(saw_n), 800, 5000) * (np.sin(2 * np.pi * 7 * T(saw_n)) > 0) * .5; place(sfx, sw, wd(30), .45)
place(sfx, pop(400), wd(32) + .3, .4)
place(sfx, whoosh(.6), wd(33) + .1, .35); place(sfx, chime(1760, .5) + chime(2349, .5), wd(37), .5)
# 3 slow-mo slam + glitter, phone out/back
place(sfx, lp(whoosh(.9), 800), wd(44) - .1, .5); place(sfx, thud(55, .6, 1.3), wd(44) + .8, .8); place(sfx, sparkle_sfx(), wd(44) + .85, .5)
place(sfx, pop(700), wd(50), .25); place(sfx, pop(500), wd(55), .25)
# 4 question
place(sfx, boing(260, .4), wd(57), .35)
# 5 sea battle
place(sfx, env_in_out(bp(rng.standard_normal(int((B[6] - B[5]) * SR)), 200, 1200) * .3, .1, .2), B[5], .5)
for k in np.arange(B[5] + .2, B[6], .65): place(sfx, cannon(), k, .45)
# 6 stamps
for i in (78, 80, 84): place(sfx, stamp(), wd(i) - .1 + (.15 if i == 80 else 0), .7)
# 7 gulp, superhero fanfare, insult stamp
place(sfx, gulp(), wd(87) - .1, .5); place(sfx, fanfare(), wd(92) - .2, .55); place(sfx, sparkle_sfx(), wd(92), .35)
place(sfx, stamp(), wd(94) - .1, .7)
# 8 medal ding, ping fireworks, high five
place(sfx, chime(1568, 1.0), wd(107), .45)
for j in range(24): place(sfx, chime(1760 + (j % 5) * 220, .25), wd(109) + j * .07, .18)
place(sfx, thud(200, .15, .8) + np.concatenate([hp(rng.standard_normal(int(.06 * SR)), 1500), np.zeros(int(.09 * SR))])[:int(.15 * SR)], wd(114) + .35, .6)
# 9 final ping
place(sfx, chime(1760, .5) + chime(2349, .5), wd(116) + .1, .35)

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
playful(0, B[5], DMAJ, .6)
place(music, strings((50, 57, 62), B[8] - B[5], .3), B[5])
playful(B[8], B[10], DMAJ, .8, mel=[(0, 74), (.5, 78), (1, 81), (2, 79), (3, 78)])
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
