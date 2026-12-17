#!/usr/bin/env python3
"""Technical check of a finished 9:16 reel (replaces viral-check's technical part).
  python3 pipeline/vtools/check.py <video.mp4>
PASS/WARN/FAIL lines: frame size 1080x1920, fps, h264/yuv420p, duration, loudness (about -14 LUFS),
movement in the first 3 s (mean frame-to-frame change, >= 0.002), dark or frozen stretches. Exit 1 on any FAIL."""
import json, re, subprocess, sys
import numpy as np
f = sys.argv[1]; fails = 0
def out(level, name, msg):
    global fails; fails += level == "FAIL"; print(f"{level:5} {name:24} {msg}")
p = json.loads(subprocess.run(["ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", f], capture_output=True, text=True).stdout)
v = next(s for s in p["streams"] if s["codec_type"] == "video"); a = next((s for s in p["streams"] if s["codec_type"] == "audio"), None)
w, h = v["width"], v["height"]; out("PASS" if (w, h) == (1080, 1920) else "FAIL", "Frame size", f"{w}x{h}")
fps = eval(v["r_frame_rate"]); out("PASS" if 23 <= fps <= 61 else "WARN", "Frame rate", f"{fps:.0f} fps")
out("PASS" if v["codec_name"] == "h264" and v.get("pix_fmt") == "yuv420p" else "WARN", "Video format", f"{v['codec_name']} {v.get('pix_fmt')}")
d = float(p["format"]["duration"]); out("PASS" if 5 <= d <= 180 else "WARN", "Duration", f"{d:.1f} s")
out("PASS" if a else "FAIL", "Audio", "present" if a else "missing")
if a:
    r = subprocess.run(["ffmpeg", "-nostats", "-i", f, "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr
    m = re.findall(r"I:\s+(-?[\d.]+) LUFS", r); lufs = float(m[-1]) if m else -99
    out("PASS" if -16 <= lufs <= -12 else "WARN", "Loudness", f"{lufs} LUFS (want about -14)")
def frames(t0, t1, fps_s=10):
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-ss", str(t0), "-t", str(t1 - t0), "-i", f, "-vf", f"fps={fps_s},scale=108:192,format=gray",
                          "-f", "rawvideo", "-"], capture_output=True).stdout
    return np.frombuffer(raw, np.uint8).reshape(-1, 192, 108).astype(np.float32) / 255
fr = frames(0, 3)
mv = float(np.mean(np.abs(np.diff(fr, axis=0)))) / 3 if len(fr) > 1 else 0   # per-frame at ~30 fps scale
out("PASS" if mv >= 0.002 else "WARN", "Movement in first 3 s", f"score {mv:.4f}" + ("" if mv >= 0.002 else ", looks like a still image"))
allf = frames(0, d, 2)
dark = np.mean(allf.reshape(len(allf), -1), axis=1) < 0.03
out("PASS" if dark.sum() <= 2 else "WARN", "Dark stretches", f"{int(dark.sum())} dark samples (0.5 s each)")
if len(allf) > 6:
    still = np.mean(np.abs(np.diff(allf, axis=0)).reshape(len(allf) - 1, -1), axis=1) < 0.0005
    run = longest = 0
    for s in still: run = run + 1 if s else 0; longest = max(longest, run)
    out("PASS" if longest < 8 else "WARN", "Frozen stretches", f"longest {longest * 0.5:.1f} s")
sys.exit(1 if fails else 0)
