"""Synthesise a light background music bed + UI sound effects for one video.
usage: python3 tools/audio.py <events.json> <out.wav> [voice-dir]
No samples or downloads: everything is generated from sine waves and noise."""
import json, sys, wave
import numpy as np

SR = 44100
ev = json.load(open(sys.argv[1]))
total = ev["total"] + 0.3
N = int(total * SR)
mix = np.zeros((N, 2))
rng = np.random.default_rng(7)

def note(m):  # midi -> Hz
    return 440.0 * 2 ** ((m - 69) / 12)

def add(sig, t, gain=1.0, pan=0.0):
    i = int(t * SR)
    if i >= N: return
    sig = sig[: N - i]
    l, r = np.sqrt((1 - pan) / 2), np.sqrt((1 + pan) / 2)
    mix[i:i + len(sig), 0] += sig * gain * l
    mix[i:i + len(sig), 1] += sig * gain * r

def tone(f, dur, decay=4.0, harm=(1, .3, .12), attack=.005):
    tt = np.arange(int(dur * SR)) / SR
    s = sum(a * np.sin(2 * np.pi * f * (k + 1) * tt) for k, a in enumerate(harm))
    env = np.minimum(1, tt / attack) * np.exp(-decay * tt)
    return s * env

# --- music: 100 bpm, C - Am - F - G, one bar each
bpm = 100; beat = 60 / bpm; bar = 4 * beat
chords = [[60, 64, 67, 71], [57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 67]]
roots = [36, 33, 29, 31]
t = 0.0; k = 0
while t < total:
    ch = chords[k % 4]
    # pad
    tt = np.arange(int(bar * SR)) / SR
    env = np.minimum(1, tt / .4) * np.minimum(1, (bar - tt) / .4)
    pad = sum(np.sin(2 * np.pi * note(m) * tt) + .5 * np.sin(2 * np.pi * note(m) * 1.003 * tt) for m in ch) * env
    add(pad, t, .018)
    # bass on beats 1 and 3
    for b in (0, 2):
        add(tone(note(roots[k % 4] + 12), beat * 1.8, 2.5, (1, .25)), t + b * beat, .16)
    # plucked arpeggio on eighth notes
    pat = [0, 2, 1, 3, 2, 1, 3, 2]
    for j, idx in enumerate(pat):
        add(tone(note(ch[idx] + 12), .5, 7, (1, .4, .15)), t + j * beat / 2, .05, pan=(-.3 if j % 2 else .3))
    # soft shaker on off-beats
    for j in range(4):
        n = rng.standard_normal(int(.05 * SR)) * np.exp(-np.arange(int(.05 * SR)) / SR * 80)
        n = np.diff(n, prepend=0)  # crude high-pass
        add(n, t + j * beat + beat / 2, .02)
    t += bar; k += 1

# fade bed in/out
fade = np.ones(N)
fi, fo = int(.6 * SR), int(1.8 * SR)
fade[:fi] = np.linspace(0, 1, fi); fade[-fo:] = np.linspace(1, 0, fo)
mix *= fade[:, None]

# --- sound effects
def whoosh():
    n = int(.35 * SR); tt = np.arange(n) / SR
    s = rng.standard_normal(n)
    s = np.convolve(s, np.ones(12) / 12, mode="same")
    return s * np.sin(np.pi * tt / .35) ** 2
def ding():
    return tone(1318.5, .7, 6, (1, .2)) + .6 * tone(1975.5, .7, 7, (1,))
def pop():
    n = int(.09 * SR); tt = np.arange(n) / SR
    f = 700 - 3000 * tt
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 40)

for e in ev["events"]:
    if e["type"] == "whoosh": add(whoosh(), e["t"] - .12, .10)
    elif e["type"] == "ding": add(ding(), e["t"], .10)
    elif e["type"] == "pop": add(pop(), e["t"] + .05, .22)

peak = np.max(np.abs(mix))
mix = mix / peak * .7

# --- narration on top; music is pulled down so the voice stays clear
if len(sys.argv) > 3:
    vdir = sys.argv[3] + '/' + sys.argv[1].split('/')[-1].replace('.events.json', '')
    mix *= .32
    for e in ev["events"]:
        if e["type"] != "voice": continue
        w = wave.open(f'{vdir}/{e["i"]:02d}.wav')
        v = np.frombuffer(w.readframes(w.getnframes()), '<i2') / 32768.0
        v = v / (np.max(np.abs(v)) + 1e-9) * .85
        add(np.asarray(v), e["t"], 1.0)
    mix = mix / max(1.0, np.max(np.abs(mix)) / .95)
w = wave.open(sys.argv[2], "wb"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((mix * 32767).astype("<i2").tobytes()); w.close()
