#!/usr/bin/env bash
# Render all 5 videos: frames -> silent mp4, synth audio, mux. usage: tools/build_all.sh <out-dir>
set -euo pipefail
cd "$(dirname "$0")/.."
OUT=${1:-out}; VO=${2:-}; mkdir -p "$OUT"
# optional narration: tools/build_all.sh out voice  (runs dump_script + tts first if voice/ is empty)
if [ -n "$VO" ] && [ ! -f "$VO/01-hydropower.timing.json" ]; then node tools/dump_script.js > "$OUT/script.json"; python3 -I tools/tts.py "$OUT/script.json" "$VO"; fi
for v in 0 1 2 3 4; do node tools/render.js $v "$OUT" 30 $VO > "$OUT/render$v.log" 2>&1 & 
  if (( v % 2 == 1 )); then wait; fi; done; wait
for ev in "$OUT"/*.events.json; do
  slug=$(basename "$ev" .events.json)
  python3 -I tools/audio.py "$ev" "$OUT/$slug.wav" $VO
  ffmpeg -v error -y -i "$OUT/$slug.silent.mp4" -i "$OUT/$slug.wav" -c:v copy -c:a aac -b:a 160k -af "loudnorm=I=-18:TP=-1.5" -shortest -movflags +faststart "$OUT/$slug.mp4"
done
