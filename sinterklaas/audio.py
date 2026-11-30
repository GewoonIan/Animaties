"""Music + SFX, all synthesised in code, placed on the voice-over word timings. Writes audio/mix.wav.
Synth helpers adapted from claude-animation-skills (MIT, see LICENSE-engine.txt)."""
import json
import numpy as np, soundfile as sf
from scipy import signal
SR = 44100
D = json.load(open('audio/words.json')); WD = D['words']; VO_DUR = D['dur']
wd = lambda i: WD[i]['s']
B = [0, wd(6) - .05, wd(13) - .1, wd(27) - .1, wd(41) - .1, wd(50) - .05, wd(60) - .1, wd(74) - .1, wd(78) - .1, wd(90) - .1, wd(98) - .1, VO_DUR]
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
def horn(dur=.9, f=180):
    t = T(int(dur * SR)); x = sum(np.sin(2 * np.pi * f * k * t) / k for k in (1, 2, 3, 4)) + .5 * np.sin(2 * np.pi * f * 1.5 * t)
    return lp(x, 1800) * np.minimum(1, t / .05) * np.minimum(1, (dur - t) / .15) * .35
def chug(dur, rate=3.5, g=1.0):
    n = int(dur * SR); out = np.zeros(n)
    for k in np.arange(0, dur, 1 / rate): place(out, lp(rng.standard_normal(int(.18 * SR)), 500) * np.exp(-T(int(.18 * SR)) * 18), k)
    return out * g
def cough():
    out = np.zeros(int(.9 * SR))
    for k, d in enumerate([0, .22, .5]): place(out, bp(rng.standard_normal(int(.25 * SR)), 150, 1200) * np.exp(-T(int(.25 * SR)) * 14) * 1.4, d)
    return out
def buzz(dur):
    t = T(int(dur * SR)); return (np.sign(np.sin(2 * np.pi * 220 * t)) * .3 + np.sin(2 * np.pi * 440 * t) * .3) * (.8 + .2 * np.sin(2 * np.pi * 7 * t)) * .25
def harbour(dur):
    n = int(dur * SR); return lp(rng.standard_normal(n), 600) * (.6 + .4 * np.sin(2 * np.pi * T(n) / 3.5) ** 2) * .4
# whips
for i in (1, 3, 5, 7, 8, 9): place(sfx, whoosh(.36), B[i] - .22, .4)
# 0 boat + horn
place(sfx, env_in_out(harbour(B[1] + .3), .05, .2), 0, .5); place(sfx, horn(.8), .1, .5); place(sfx, chug(B[1], 3.5), 0, .35)
# 1 shop bell + sparkle
place(sfx, chime(2637, .8) * .6 + chime(3136, .8)[:int(.8 * SR)] * .4, B[1] + .1, .4); place(sfx, sparkle_sfx(), wd(12), .35)
# 2 map + pin
place(sfx, whoosh(.3, False), wd(16), .25); place(sfx, pop(500), wd(22) - .05, .5); place(sfx, thud(140, .15, .6), wd(22) + .05, .4); place(sfx, pop(800), wd(26), .35)
# 3 footsteps + candy plops
for k in np.arange(B[3], B[4], .29): place(sfx, thud(180, .08, .35), k, .4)
for k in np.arange(wd(36) - .4, wd(40) + .25, .2): place(sfx, bloop(500 + 200 * np.sin(k * 9)), k, .3)
# 4 1850 pop, quill scratches
place(sfx, pop(600), wd(43), .45)
for k in np.arange(B[4] + .2, B[5], .23): place(sfx, scribble(.16), k, .3)
# 5 book opens (whoosh), boat sails out (horn)
place(sfx, whoosh(.5), B[5], .45); place(sfx, horn(.9, 200), wd(57) - .2, .5); place(sfx, chug(B[6] - wd(57) + .3, 4), wd(57) - .3, .35)
# 6 fire crackle, like tap
crack = np.zeros(int((B[7] - B[6]) * SR))
for _ in range(40): place(crack, tick() * rng.uniform(.2, .8), rng.uniform(0, B[7] - B[6] - .1))
place(sfx, crack, B[6], .35)
place(sfx, pop(900), wd(72), .55); place(sfx, sparkle_sfx(), wd(72) + .05, .3)
# 7 record-scratch-ish stop on "Wacht", question pop
place(sfx, whoosh(.25, False), wd(74), .45); place(sfx, boing(240, .4), wd(75) + .05, .4)
# 8 harbour, horn, crowd gasp
place(sfx, env_in_out(harbour(B[9] - B[8] + .2), .1, .2), B[8], .5); place(sfx, horn(1.2, 160), B[8] + .2, .55); place(sfx, chug(B[9] - B[8], 3), B[8], .35)
place(sfx, pop(700), wd(84), .4)
# 9 drone
place(sfx, env_in_out(buzz(B[10] - B[9] + .1), .1, .1), B[9], .3)
# 10 coughing steamboat
place(sfx, chug(B[11] - B[10], 3), B[10], .45); place(sfx, horn(.5, 150), B[10] + .2, .35)
place(sfx, cough(), wd(108) - .05, .7); place(sfx, thud(60, .4, .8), wd(108) + .3, .4)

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

# light, fast pizzicato: jolly under the story, sparkly D major for the song, minor-ish beat for "Wacht"
BEAT = 60 / 132
playful(0, B[7], DMAJ, .8, mel=[(0, 74), (.5, 78), (1, 81), (2, 79), (3, 78)])
for k, m in enumerate([74, 78, 81, 86, 81, 78]): place(music, glock(m, .8, .35), B[6] + .1 + k * .3)
playful(B[8], B[11], DMAJ, .7)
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
