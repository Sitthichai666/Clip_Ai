# Green Energy explainer videos (บทที่ 8 พลังงานสีเขียว)

Five vertical (1080×1920, 30 fps) explainer clips, one per subtopic:
hydropower, solar, wind, biomass, geothermal.

- `index.html` + `engine.js`: frame engine (navy grid background, label chip, flat SVG art, karaoke Thai caption with yellow keyword + English subtitle, mascot).
- `topics.js`: script and art for each video. Caption syntax: chunks split by `|`, `*keyword*` is highlighted.
- `tools/preview.js <v> <prefix>`: one still per scene for review.
- `tools/build_all.sh <out> [voice-dir]`: with a voice dir, first writes Thai narration (`tools/dump_script.js` + `tools/tts.py`, Google Translate TTS; text in `voice.js`) and stretches scenes to fit it; then renders all videos (headless Chromium → ffmpeg), synthesises music + sound effects (`tools/audio.py`) and muxes them.

Fonts: Kanit (SIL Open Font License) from google/fonts.
