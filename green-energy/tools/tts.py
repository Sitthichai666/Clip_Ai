"""Thai narration via Google Translate's TTS endpoint, then fit scene lengths to it.
usage: python3 -I tools/tts.py script.json <out-dir>   -> <out-dir>/<slug>/<k>.wav + <slug>.timing.json"""
import json, os, subprocess, sys, time, urllib.parse, urllib.request
SPEED = 1.18          # speed-up applied to the voice
script = json.load(open(sys.argv[1])); out = sys.argv[2]

def chunks(text, n=180):
    words, cur, res = text.split(' '), '', []
    for w in words:
        if len(cur) + len(w) + 1 > n and cur: res.append(cur); cur = w
        else: cur = (cur + ' ' + w).strip()
    if cur: res.append(cur)
    return res

def fetch(q, dest):
    url = 'https://translate.googleapis.com/translate_tts?ie=UTF-8&client=gtx&tl=th&q=' + urllib.parse.quote(q)
    for a in range(4):
        try:
            data = urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'}), timeout=30).read()
            open(dest, 'wb').write(data); return
        except Exception as e:
            time.sleep(2 * (a + 1))
    raise RuntimeError('tts failed: ' + q)

def dur(f):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]))

for v in script:
    d = os.path.join(out, v['slug']); os.makedirs(d, exist_ok=True)
    timing = []
    for k, sc in enumerate(v['scenes']):
        wav = os.path.join(d, f'{k:02d}.wav')
        if not sc['text'].strip():
            timing.append({'d': sc['d'], 'vo': 0}); continue
        parts = []
        for j, c in enumerate(chunks(sc['text'])):
            mp = os.path.join(d, f'{k:02d}_{j}.mp3'); fetch(c, mp); parts.append(mp)
        lst = os.path.join(d, f'{k:02d}.txt'); open(lst, 'w').write(''.join(f"file '{os.path.abspath(p)}'\n" for p in parts))
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lst,
                        '-af', f'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,atempo={SPEED},highpass=f=80',
                        '-ar', '44100', '-ac', '1', wav], check=True)
        vo = dur(wav)
        timing.append({'d': round(max(sc['d'], vo + 0.3 + 0.7), 2), 'vo': round(vo, 2)})
        print(v['slug'], k, f'{vo:.2f}s', flush=True)
    json.dump(timing, open(os.path.join(out, v['slug'] + '.timing.json'), 'w'))
