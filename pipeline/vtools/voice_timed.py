#!/usr/bin/env python3
"""Voice + word timings for a ui2d / storyflat project, in one step (replaces beat_voice.py + viral-voice voice.py).
  python3 pipeline/vtools/voice_timed.py <project_dir> [default_voice_id]
Reads <dir>/script.json (beats: id, say, optional tts, optional voice). Writes <dir>/voice/<id>.mp3, <dir>/voice.wav and
<dir>/timing.json {fps, duration, beats:[{id,start,end,words:[{w,s,e}]}], chunks:[{s,e,words:[{w,hot,s,e}]}], language}.
ElevenLabs /with-timestamps gives exact character times. If ElevenLabs refuses (credits), falls back to make_short.tts
(Google -> Edge) with word times spread by character length.
Env: VOICE_CHANNEL (403 | kadha | kart ...) as in make_short; GAP (seconds of pause between beats, default 0.25)."""
import base64, json, os, re, subprocess, sys, urllib.request, urllib.error
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))
import make_short as ms

proj = sys.argv[1]; default_voice = sys.argv[2] if len(sys.argv) > 2 else "TX3LPaxmHKxFdv7VOQHJ"
GAP = float(os.environ.get("GAP", "0.25"))
sc = json.load(open(os.path.join(proj, "script.json"), encoding="utf-8"))
ms.CHANNEL = os.environ.get("VOICE_CHANNEL", "403")
vdir = os.path.join(proj, "voice"); os.makedirs(vdir, exist_ok=True)

def tts_text(b):
    t = b["tts"] if "tts" in b else re.sub(r"\*([^*#]+)\*", r"\1", b["say"])
    # Owner 13 Dec 2026: say the brand in ENGLISH ("four oh three unlocked").
    return re.sub(r"(?:403|നാനൂറ്റി\s*മൂന്ന്)\s*(?:UNLOCKED|unlocked|Unlocked|അൺലോക്ക്ഡ്)", "Four-oh-three Unlocked", t)

# Owner 24 Dec 2026: 403 voice should sound friendlier. eleven_v3 delivery tag, spoken as tone, never read aloud. script.json "mood" overrides ("" = none).
MOOD = sc.get("mood", "friendly" if ms.CHANNEL == "403" else "")

def el_timed(text, voice, out):
    if MOOD and "v3" in ms.MODEL: text = f"[{MOOD}] {text}"
    body = {"text": text, "model_id": ms.MODEL, "language_code": "ml", "voice_settings": {"stability": 0.5, "similarity_boost": 0.8}}
    req = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{voice}/with-timestamps?output_format=mp3_44100_128",
                                 data=json.dumps(body).encode(), headers={"Content-Type": "application/json", "xi-api-key": "proxy-injected"})
    import time
    for attempt in range(4):
        try:
            with urllib.request.urlopen(req, timeout=240) as r: d = json.load(r); break
        except urllib.error.HTTPError as e:
            if e.code < 500 or attempt == 3: raise
            time.sleep(10 * (attempt + 1))
    open(out, "wb").write(base64.b64decode(d["audio_base64"]))
    al = d.get("alignment") or d.get("normalized_alignment")
    c, a, z = al["characters"], al["character_start_times_seconds"], al["character_end_times_seconds"]
    if c and c[0] == "[" and "]" in c: k = c.index("]") + 1; c, a, z = c[k:], a[k:], z[k:]  # drop the tag from the word times
    return c, a, z

def dur(f):
    return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f], capture_output=True, text=True).stdout.strip())

def words_from_chars(chars, st, en):
    out, cur, s0, e0 = [], "", None, None
    for c, a, b in zip(chars, st, en):
        if c.isspace():
            if cur: out.append((cur, s0, e0)); cur = ""
            continue
        if not cur: s0 = a
        cur += c; e0 = b
    if cur: out.append((cur, s0, e0))
    return out

def spread(text, total):
    ws = text.split(); n = sum(len(w) for w in ws) or 1; t = 0.05; out = []
    for w in ws:
        d = (total - 0.1) * len(w) / n; out.append((w, t, t + d * 0.92)); t += d
    return out

beats, chunks, pieces, t0, engine = [], [], [], 0.0, "elevenlabs"
for b in sc["beats"]:
    text, voice = tts_text(b), b.get("voice", default_voice)
    mp3 = os.path.join(vdir, b["id"] + ".mp3")
    tw = None
    if engine == "elevenlabs":
        try:
            tw = words_from_chars(*el_timed(text, ms.FREE_EL.get(voice, voice) if ms.el_tier() == "free" else voice, mp3))
        except Exception as e:
            print(f"ElevenLabs failed ({e}); falling back to make_short voices", file=sys.stderr); engine = "fallback"
    if tw is None:
        ms.VOICE = voice; ms.ENGINE = "google"; ms.tts(text, mp3, voice); tw = spread(text, dur(mp3))
    d = dur(mp3)
    if tw and tw[-1][2] < 0.4 * d: tw = spread(text, d)  # ElevenLabs sometimes returns collapsed times
    # display words (from "say", * = hot) mapped onto the spoken word times
    disp = []
    for w in b["say"].split():   # *word* (letters only between the stars) = hot; other stars stay, e.g. *#06#
        m = re.match(r"^\*([^*#]+)\*(\W*)$", w)
        disp.append((m.group(1) + m.group(2), True) if m else (w, False))
    words = []
    for i, (w, hot) in enumerate(disp):
        if len(disp) == len(tw): _, s, e = tw[i]
        else:
            a = i * len(tw) / len(disp); z = max(a + 1e-6, (i + 1) * len(tw) / len(disp))
            s = tw[min(int(a), len(tw) - 1)][1]; e = tw[min(int(z - 1e-6), len(tw) - 1)][2]
        words.append({"w": w, "hot": hot, "s": round(t0 + s, 3), "e": round(t0 + max(e, s + 0.08), 3)})
    beats.append({"id": b["id"], "start": round(t0, 3), "end": round(t0 + d + GAP, 3), "words": [{k: x[k] for k in ("w", "s", "e")} for x in words]})
    # caption chunks: up to 4 words / 26 chars, break after punctuation
    cur = []
    for x in words:
        cur.append(x)
        if len(cur) >= 4 or sum(len(y["w"]) for y in cur) >= 26 or re.search(r"[.,!?:;]$", x["w"]):
            chunks.append({"s": cur[0]["s"], "e": cur[-1]["e"], "words": cur}); cur = []
    if cur: chunks.append({"s": cur[0]["s"], "e": cur[-1]["e"], "words": cur})
    pieces.append((mp3, d)); t0 += d + GAP

# voice.wav: beats back to back with GAP silence
lst = os.path.join(vdir, "concat.txt"); sil = os.path.join(vdir, "gap.wav")
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "lavfi", "-i", f"anullsrc=r=44100:cl=mono", "-t", str(GAP), sil], check=True)
wavs = []
for mp3, _ in pieces:
    w = mp3[:-4] + ".wav"; subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", mp3, "-ar", "44100", "-ac", "1", w], check=True); wavs += [w, sil]
open(lst, "w").write("".join(f"file '{os.path.abspath(w)}'\n" for w in wavs))
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "concat", "-safe", "0", "-i", lst, "-ar", "44100", "-ac", "1", os.path.join(proj, "voice.wav")], check=True)
total = round(t0, 3)
json.dump({"fps": 30, "duration": total, "beats": beats, "chunks": chunks, "language": sc.get("language", "ml")},
          open(os.path.join(proj, "timing.json"), "w"), ensure_ascii=False)
print(json.dumps({"engine": engine, "duration": total, "beats": len(beats), "chunks": len(chunks),
                  "chars": sum(len(tts_text(b)) for b in sc["beats"])}))
