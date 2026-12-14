ElevenLabs narration was generated on the user's PC (api.elevenlabs.io is not reachable from the cloud container):
`node eleven.mjs <voiceId> eleven_v3` with the key in `elevenlabs_key.txt` next to it (never committed),
voice Jessica (cgSgspJ2msm6clMCkdW9). Then: `python3 -I tools/import_voice.py script.json <mp3-dir> <voice-dir> 1.05`
and `tools/build_all.sh <out> <voice-dir>`.
