#!/usr/bin/env python3
"""Mux <dir>/video.mp4 (from ui2d / storyflat render.mjs) with <dir>/voice.wav, add simple synthesized sound effects
from script.json "sfx" ([{beat, word, kind: pop|tick|thump|whoosh|chime, db}]), loudness to -14 LUFS -> <dir>/final.mp4.
  python3 pipeline/vtools/finish.py <project_dir>"""
import json, os, subprocess, sys
proj = sys.argv[1]
sc = json.load(open(os.path.join(proj, "script.json"), encoding="utf-8"))
tm = json.load(open(os.path.join(proj, "timing.json"), encoding="utf-8"))
SFX = {  # lavfi sources, all short and soft
    "pop": "sine=f=880:d=0.09,afade=t=out:st=0.02:d=0.07",
    "tick": "sine=f=1800:d=0.04,afade=t=out:st=0.01:d=0.03",
    "thump": "sine=f=90:d=0.22,afade=t=out:st=0.03:d=0.19",
    "whoosh": "anoisesrc=d=0.35:c=pink:a=0.5,highpass=f=600,afade=t=in:d=0.15,afade=t=out:st=0.15:d=0.2",
    "chime": "sine=f=1320:d=0.5,afade=t=out:st=0.05:d=0.45",
}
inputs, filt, n = ["-i", os.path.join(proj, "video.mp4"), "-i", os.path.join(proj, "voice.wav")], [], 0
beats = {b["id"]: b for b in tm["beats"]}
for s in sc.get("sfx", []):
    b = beats.get(s.get("beat")); kind = s.get("kind", "pop")
    if not b or kind not in SFX: continue
    hits = [w for w in b["words"] if s.get("word", "").lower() in w["w"].lower()]  # "nth": 0-based, for repeated words
    hit = hits[s.get("nth", 0)] if len(hits) > s.get("nth", 0) else None
    if not hit: print(f"sfx: word {s.get('word')!r} not in beat {s.get('beat')}, skipped", file=sys.stderr); continue
    inputs += ["-f", "lavfi", "-i", SFX[kind]]; n += 1
    ms = int(hit["s"] * 1000); db = s.get("db", -12)
    filt.append(f"[{n + 1}:a]volume={db}dB,adelay={ms}|{ms},apad[s{n}]")
mix = "[1:a]apad[v];" + ";".join(filt) + (";" if filt else "") + "[v]" + "".join(f"[s{i}]" for i in range(1, n + 1)) + \
      f"amix=inputs={n + 1}:duration=first:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=44100[a]"
out = os.path.join(proj, "final.mp4")
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", *inputs, "-filter_complex", mix, "-map", "0:v", "-map", "[a]",
                "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", out], check=True)
# second pass: single-pass loudnorm undershoots on short speech, so measure and correct to -14 LUFS
import re
r = subprocess.run(["ffmpeg", "-nostats", "-i", out, "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr
m = re.findall(r"I:\s+(-?[\d.]+) LUFS", r)
if m and abs(float(m[-1]) + 14) > 0.5:
    g = -14 - float(m[-1]); tmp = out[:-4] + ".tmp.mp4"
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", out, "-af", f"volume={g:.2f}dB,alimiter=limit=0.84:level=false", "-c:v", "copy",
                    "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", tmp], check=True); os.replace(tmp, out)
size = os.path.getsize(out) / 1e6
print(f"{out}  ({size:.1f} MB, sfx {n})")
