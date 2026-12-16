#!/usr/bin/env python3
"""Make one voice file per beat for a viral-animate project with the SAME engine chain as make_short.py
(ElevenLabs while credits last -> Google Chirp3-HD -> free Edge), then hand them to viral-voice with --engine file.
  python3 pipeline/beat_voice.py <project_dir> [voice_id]
  python3 ~/.claude/skills/viral-voice/voice.py <project_dir> --engine file --audio <project_dir>/voice/
Use this instead of voice.py --engine elevenlabs when ElevenLabs credits are low (it falls back automatically)."""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import make_short as ms

proj = sys.argv[1]; voice = sys.argv[2] if len(sys.argv) > 2 else "TX3LPaxmHKxFdv7VOQHJ"
sc = json.load(open(os.path.join(proj, "script.json"), encoding="utf-8"))
ms.VOICE = voice; ms.CHANNEL = os.environ.get("VOICE_CHANNEL", "403")
need = sum(len(b.get("tts", b["say"])) for b in sc["beats"])
rem = ms.el_remaining()
if rem is not None and rem < need + 300:
    ms.ENGINE = "google"; print(f"ElevenLabs credits {rem} < {need}: using Google voice", file=sys.stderr)
out = os.path.join(proj, "voice"); os.makedirs(out, exist_ok=True)
for b in sc["beats"]:
    text = re.sub(r"\*", "", b.get("tts", b["say"]))
    # Owner 13 Dec 2026: say the brand in ENGLISH ("four oh three unlocked"), never "നാല്പത്തി മൂന്ന്"/"40 മൂന്ന്".
    text = re.sub(r"(?:403|നാനൂറ്റി\s*മൂന്ന്)\s*(?:UNLOCKED|unlocked|Unlocked|അൺലോക്ക്ഡ്)", "Four-oh-three Unlocked", text)
    ms.VOICE = b.get("voice", voice)  # optional per-beat voice (Kadha stories: narrator + characters)
    ms.tts(text, os.path.join(out, b["id"] + ".mp3"))
print(json.dumps({"voice_dir": out, "engine": ms.ENGINE, "chars": need}))
