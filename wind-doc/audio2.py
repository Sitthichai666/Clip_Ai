# python3 audio2.py [vo_dir] -> mix2.wav
# Documentary underscore (piano + strings + low drone, chapter-aware dynamics), polished narration chain,
# reverb, soft scene transitions, sidechain ducking, -14 LUFS master (done later in ffmpeg).
import json, wave, sys, os, subprocess, numpy as np
from scipy.signal import fftconvolve, butter, sosfilt
SR = 44100; VO = sys.argv[1] if len(sys.argv) > 1 else 'vo'
T = json.load(open('timing.json')); P = json.load(open('plan.json')); total = T['total']; N = int(total * SR) + SR
rng = np.random.default_rng(7)
def hz(m): return 440 * 2 ** ((m - 69) / 12)
def bp(x, lo, hi, o=2): return sosfilt(butter(o, [lo, hi], 'band', fs=SR, output='sos'), x)
def lpf(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)
def hpf(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)
def add(buf, sig, t, g=1., pan=0.):
    i = int(t * SR); sig = sig[:max(0, N - i)]
    if i < 0: sig = sig[-i:]; i = 0
    if sig.ndim == 2 or buf.ndim == 1: buf[i:i+len(sig)] += sig * g; return
    buf[i:i+len(sig), 0] += sig * g * np.sqrt((1-pan)/2); buf[i:i+len(sig), 1] += sig * g * np.sqrt((1+pan)/2)

# chapter intensity (0..1): calm intro, building through the plant, lighter for types/world, reflective at the end
CH = P['chapters']; LVL = [.55, .6, .65, .85, .75, .7, .7, .9]
def level(t):
    for k, c in enumerate(CH):
        if c['t0'] <= t < c['t1']: return LVL[k]
    return LVL[-1]

BPM = 80; beat = 60 / BPM; bar = 4 * beat
prog = [[57, 62, 66], [57, 61, 64], [59, 62, 66], [55, 59, 62],   # D A Bm G
        [57, 62, 66], [54, 57, 61], [55, 59, 62], [57, 61, 64]]   # D F#m G A
mus = np.zeros((N, 2)); pno = np.zeros((N, 2)); fx = np.zeros((N, 2)); vo = np.zeros(N)

def piano(f, d=2.6):
    n = int(d * SR); t = np.arange(n) / SR
    s = sum(a * np.sin(2*np.pi*f*h*t + h) * np.exp(-t * (1.6 + h * .9)) for h, a in [(1, 1), (2, .45), (3, .22), (4, .1), (5.02, .05)])
    s += .02 * hpf(rng.standard_normal(n), 2000) * np.exp(-t * 60)
    return s * np.minimum(1, t / .004)
def strings(fs, d):
    n = int(d * SR); t = np.arange(n) / SR; s = np.zeros(n)
    for f in fs:
        for det in (-.07, 0, .06):
            ph = rng.uniform(0, 1); s += 2 * ((f * (1 + det / 100 * 1.7) * t + ph) % 1) - 1
    s = lpf(s, 1400, 2) * (1 + .08 * np.sin(2*np.pi*5.2*t))
    env = np.minimum(1, t / 1.6) * np.minimum(1, (d - t) / 1.4).clip(0)
    return s * env / len(fs) / 3

t = 0.; k = 0
while t < total:
    ch = prog[k % len(prog)]; L = level(t)
    # strings: 2 bars per chord, stereo spread
    if k % 2 == 0:
        st = strings([hz(m) for m in ch], bar * 2 + 1.5)
        add(mus, st, t, .10 * L, -.35); add(mus, st[::-1][::-1], t + .015, .10 * L, .35)
        add(mus, strings([hz(ch[0] - 24)], bar * 2 + 1.5), t, .16 * L)          # low cello/drone
    # piano arpeggio: 8th notes, pattern root-5th-3rd-octave
    pat = [ch[0], ch[2], ch[1], ch[0] + 12, ch[2], ch[1] + 12, ch[2] + 12, ch[1]]
    for i, m in enumerate(pat):
        if L < .6 and i % 2: continue
        vel = .55 + .25 * (i == 0) + .1 * rng.random()
        add(pno, piano(hz(m + 12 * (i == 3 and L > .8))), t + i * beat / 2 + rng.uniform(0, .008), .09 * vel, pan=-.25 + .5 * (i / 7))
    # soft pulse in energetic sections
    if L >= .8:
        for b in range(4):
            n = int(.35 * SR); tt = np.arange(n) / SR
            add(mus, np.sin(2*np.pi*(60 - 25*tt)*tt) * np.exp(-tt*10), t + b * beat, .22 * (L - .6))
            sh = hpf(rng.standard_normal(int(.06*SR)), 6000) * np.exp(-np.arange(int(.06*SR))/SR*60)
            add(mus, sh, t + b * beat + beat / 2, .03, pan=.3)
    t += bar; k += 1

# reverb (synthetic decaying-noise impulse response)
def reverb(x, rt=2.6, wet=.28):
    n = int(rt * SR); tt = np.arange(n) / SR
    ir = np.stack([lpf(rng.standard_normal(n), 6000) * np.exp(-tt * 6.9 / rt) for _ in range(2)], 1); ir[:int(.02*SR)] *= np.linspace(0, 1, int(.02*SR))[:, None]
    ir /= np.sqrt((ir ** 2).sum(0))
    return x * (1 - wet) + np.stack([fftconvolve(x[:, c], ir[:, c])[:len(x)] for c in range(2)], 1) * wet * 2.2
mus = reverb(mus + pno, 3.0, .35)

# transitions: soft airy swish on scene changes, riser + low hit at chapter starts
def swish(d=.9):
    n = int(d*SR); tt = np.arange(n)/SR; s = bp(rng.standard_normal(n), 900, 5000); return s * np.sin(np.pi*tt/d)**2
def riser(d=2.2):
    n = int(d*SR); tt = np.arange(n)/SR; s = rng.standard_normal(n); out = np.zeros(n)
    for i, f0 in enumerate(np.linspace(300, 4000, 8)):
        a, b = i*n//8, (i+1)*n//8; out[a:b] = bp(s, f0, f0*2.5)[a:b]
    return out * (tt/d)**2
def hit():
    n = int(3*SR); tt = np.arange(n)/SR
    return np.sin(2*np.pi*(48 - 10*tt)*tt) * np.exp(-tt*1.6) + .25*lpf(rng.standard_normal(n), 300)*np.exp(-tt*3)
starts = [c['t0'] for c in CH[1:]]
for s in T['timing'][1:]:
    if min(abs(s['t'] - c) for c in starts) > .5: add(fx, swish(), s['t'] - .6, .045, pan=rng.uniform(-.5, .5))
for c in starts: add(fx, riser(), c - 2.2, .05); add(fx, hit(), c, .30)
fx = reverb(fx, 2.0, .25)

# narration: broadcast chain via ffmpeg (warmth, presence, de-ess, compression)
CHAIN = ('highpass=f=75,equalizer=f=170:t=q:w=1:g=2,equalizer=f=3200:t=q:w=1.4:g=2.5,'
         'equalizer=f=7200:t=q:w=2:g=-3.5,acompressor=threshold=-22dB:ratio=3:attack=6:release=120:makeup=3,alimiter=limit=0.9')
os.makedirs('/tmp/vo2', exist_ok=True)
for k, s in enumerate(T['timing']):
    src = f'{VO}/{k:02d}.wav'; dst = f'/tmp/vo2/{k:02d}.wav'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-af', CHAIN, '-ar', str(SR), '-ac', '1', dst], check=True)
    w = wave.open(dst); x = np.frombuffer(w.readframes(w.getnframes()), np.int16) / 32768.
    add(vo, x, s['t'])
vo_st = np.stack([vo, vo], 1); vo_st = reverb(vo_st, .6, .06)

# sidechain ducking: music ~ -14 dB under speech, opens up in pauses
env = np.convolve(np.abs(vo), np.ones(2205) / 2205, 'same'); g = 1 - .8 * np.clip(env / (np.percentile(env[env > 1e-4], 60) + 1e-9), 0, 1)
duck = np.convolve(g, np.ones(13230) / 13230, 'same')
mix = mus * duck[:, None] * .9 + fx + vo_st * 1.0
fade = np.ones(N); fi = int(1.5 * SR); fo = int(4 * SR); e = int(total * SR)
fade[:fi] = np.linspace(0, 1, fi); fade[e-fo:e] = np.linspace(1, 0, fo); fade[e:] = 0
mix *= fade[:, None]; mix /= max(1, np.abs(mix).max() / .95)
w = wave.open('mix2.wav', 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes()); w.close()
print('mix2', total)
if os.environ.get('STEMS'):
    for nm, a in [('music', mus * duck[:, None] * .9 * fade[:, None]), ('fx', fx * fade[:, None]), ('voice', vo_st * fade[:, None])]:
        for a0, b0 in [(0, 30), (100, 140), (180, 220), (300, 330), (440, 470)]:
            s = a[int(a0*SR):int(b0*SR)]; print(nm, a0, b0, round(20*np.log10(np.sqrt((s**2).mean())+1e-9), 1))
