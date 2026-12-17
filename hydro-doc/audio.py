# python3 audio.py -> mix.wav : cinematic ambient bed + whooshes + impacts + narration (ducked)
import json, wave, numpy as np
SR = 44100; T = json.load(open('timing.json')); total = T['total']; N = int(total * SR) + SR
rng = np.random.default_rng(1); mus = np.zeros((N, 2)); fx = np.zeros((N, 2)); vo = np.zeros(N)
def hz(m): return 440 * 2 ** ((m - 69) / 12)
def add(buf, sig, t, g=1., pan=0.):
    i = int(t * SR); sig = sig[:max(0, N - i)]
    if buf.ndim == 1: buf[i:i+len(sig)] += sig * g; return
    buf[i:i+len(sig), 0] += sig * g * np.sqrt((1-pan)/2); buf[i:i+len(sig), 1] += sig * g * np.sqrt((1+pan)/2)
def lp(x, k): return np.convolve(x, np.ones(k)/k, 'same')
# chord pads, 8s each: Am - F - C - G (minor, cinematic)
ch = [[45,57,60,64],[41,53,57,60],[36,52,55,60],[43,55,59,62]]; bar = 8.0; t = 0; k = 0
while t < total:
    tt = np.arange(int((bar+2)*SR))/SR; env = np.minimum(1, tt/2.5) * np.minimum(1, np.maximum(0,(bar+2-tt))/2.5)
    sig = np.zeros(len(tt))
    for m in ch[k%4]:
        for det in (1, 1.004, .997): sig += np.sin(2*np.pi*hz(m)*det*tt + rng.uniform(0,6))
    sig += .6*np.sin(2*np.pi*hz(ch[k%4][0]-12)*tt)
    sig = lp(sig, 6) * env
    add(mus, sig, t, .022, pan=.15 if k%2 else -.15); add(mus, sig, t+.02, .016, pan=-.3 if k%2 else .3)
    # soft heartbeat pulse every 2s
    for b in np.arange(0, bar, 2.0):
        p = np.arange(int(.5*SR))/SR; add(mus, np.sin(2*np.pi*48*p)*np.exp(-p*9), t+b, .10)
    # high shimmer notes
    for b in np.arange(1, bar, 4.0):
        p = np.arange(int(3*SR))/SR; m = ch[k%4][rng.integers(1,4)]+24
        add(mus, np.sin(2*np.pi*hz(m)*p)*np.exp(-p*1.2)*np.minimum(1,p/.02), t+b, .018, pan=rng.uniform(-.6,.6))
    t += bar; k += 1
def whoosh(d=.7):
    n = int(d*SR); tt = np.arange(n)/SR; s = lp(rng.standard_normal(n), 20); return s*np.sin(np.pi*tt/d)**3
def impact():
    n = int(2.5*SR); tt = np.arange(n)/SR
    return (np.sin(2*np.pi*(55-15*tt)*tt)*np.exp(-tt*2.2) + .3*lp(rng.standard_normal(n),40)*np.exp(-tt*5))
for s in T['timing'][1:]: add(fx, whoosh(.6), s['t']-.45, .05, pan=rng.uniform(-.4,.4))
for f in T['flashes']: add(fx, whoosh(1.2), f-1.0, .09); add(fx, impact(), f, .35)
# narration
import subprocess
for k, s in enumerate(T['timing']):
    w = wave.open(f'vo/{k:02d}.wav'); x = np.frombuffer(w.readframes(w.getnframes()), np.int16)/32768.
    add(vo, x, s['t'])
# duck music under voice
env = lp(np.abs(vo), 4410); duck = 1 - .55*np.clip(env/ (env.max()*.15+1e-9), 0, 1); duck = lp(duck, 8820)
mix = mus*duck[:,None] + fx + vo[:,None]*.95
fade = np.ones(N); fi = int(1.0*SR); fo = int(3*SR); fade[:fi] = np.linspace(0,1,fi); e = int(total*SR); fade[e-fo:e] = np.linspace(1,0,fo); fade[e:] = 0
mix *= fade[:,None]; mix /= max(1, np.abs(mix).max()/.95)
w = wave.open('mix.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype(np.int16).tobytes()); w.close()
print('mix', total)
