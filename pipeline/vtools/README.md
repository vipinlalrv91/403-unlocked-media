# vtools: voice timing, final mix and check, kept in the repo (17 Dec 2026)

The cloud container was replaced on 16 Dec 2026 and the viral pack (~/.viral-agent, viral-voice, viral-check,
viral-animate skills) was lost. These scripts replace the parts the 2D pipelines need, so a reset can't break them again.

    bash pipeline/vtools/setup.sh                                   # fonts + node toolkit (idempotent)
    VOICE_CHANNEL=403 python3 pipeline/vtools/voice_timed.py <dir> TX3LPaxmHKxFdv7VOQHJ   # voice/*.mp3, voice.wav, timing.json
    node pipeline/ui2d/render.mjs <dir> --stills beats              # (or pipeline/storyflat/render.mjs)
    node pipeline/ui2d/render.mjs <dir>                             # video.mp4
    python3 pipeline/vtools/finish.py <dir>                         # final.mp4: voice + sfx, -14 LUFS
    python3 pipeline/vtools/check.py <dir>/final.mp4                # PASS/WARN/FAIL

voice_timed.py uses ElevenLabs /with-timestamps (exact word times; per-beat "voice" allowed; "tts" overrides the spoken
text; *word* = hot word, other stars stay literal e.g. *#06#). Falls back to Google/Edge with estimated word times.
finish.py sfx kinds: pop, tick, thump, whoosh, chime (synthesized). check.py: movement in first 3 s must be >= 0.002.

NOT replaced: the 3D viral-animate renderer used for Malayalikart reels. Kart 3D reels cannot be made until it is restored
or the owner picks another Kart style.
