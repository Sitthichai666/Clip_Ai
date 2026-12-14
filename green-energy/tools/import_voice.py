"""Use narration recorded elsewhere (e.g. ElevenLabs mp3 per scene): <src>/<slug>/<k>.mp3
usage: python3 -I tools/import_voice.py script.json <src-dir> <out-dir> [speed]
writes <out-dir>/<slug>/<k>.wav and <out-dir>/<slug>.timing.json (same layout as tts.py)"""
import json, os, subprocess, sys
script, src, out = json.load(open(sys.argv[1])), sys.argv[2], sys.argv[3]
speed = float(sys.argv[4]) if len(sys.argv) > 4 else 1.0
trim = 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse'
for v in script:
    os.makedirs(os.path.join(out, v['slug']), exist_ok=True)
    timing = []
    for k, sc in enumerate(v['scenes']):
        mp3 = os.path.join(src, v['slug'], f'{k:02d}.mp3')
        if not os.path.exists(mp3):
            timing.append({'d': sc['d'], 'vo': 0}); continue
        wav = os.path.join(out, v['slug'], f'{k:02d}.wav')
        af = trim + (f',atempo={speed}' if speed != 1.0 else '')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', mp3, '-af', af, '-ar', '44100', '-ac', '1', wav], check=True)
        vo = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', wav]))
        timing.append({'d': round(max(sc['d'], vo + 1.0), 2), 'vo': round(vo, 2)})
    json.dump(timing, open(os.path.join(out, v['slug'] + '.timing.json'), 'w'))
    print(v['slug'], round(sum(t['d'] for t in timing), 1), [t['vo'] for t in timing])
