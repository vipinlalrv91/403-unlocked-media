#!/usr/bin/env python3
"""Stoic Bull explainer style (owner, 29 Nov 2026): pastel gradient, '// tag' + big Malayalam line revealed word by word
(highlighted *words* in orange), a white card with a simple animated infographic, a flat presenter pointing at the card
whose mouth moves with the voice.  No people photos, no logos.
  python3 pipeline/explainer2d.py channels/stocks/episodes/day-NN-<slug>.json   -> videos/<slug>.mp4 + _thumb.jpg
Episode: {"slug","title",..., "voice_id", "handle": "@THESTOICBULL", "style": "explainer",
  "scenes": [{"tag": "hook", "text": "ഒരിക്കൽ *ഒരു* ...", "say": "<narration>", "card": {"type": ..., ...}}]}
Card types: title{text,sub} | chart_up | candles | ohlc{bars,lines,trend,hl,marks,label} | question | buysell | compare{left,right,lt,rt} | bars{labels,values,hi}
            | steps{items} | big{value,label} | list{items} | quiz{question,options} | pie{parts:[[label,pct,color]]}"""
import json, math, os, re, subprocess, sys, wave
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import make_short as ms

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W, H, FPS = 1080, 1920, 30
ML = "/usr/share/fonts/truetype/noto/NotoSansMalayalam-Bold.ttf"
EN = "/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf"
MONO = "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf"
ORANGE, INK, GREY = (242, 107, 58), (28, 26, 32), (120, 116, 130)
GREEN, RED = (38, 166, 106), (235, 87, 74)
_fc = {}
def F(p, s):
    if (p, s) not in _fc: _fc[(p, s)] = ImageFont.truetype(p, s)
    return _fc[(p, s)]
EMO = re.compile("[\U0001F000-\U0001FAFF☀-➿️]")
def runs(s):
    out = []
    for ch in s:
        k = 'ml' if ('ഀ' <= ch <= 'ൿ' or ch in '‌‍') else ('sp' if ch == ' ' else 'en')
        if out and (out[-1][0] == k or k == 'sp'): out[-1][1] += ch
        else: out.append([k, ch])
    return [(ML if k in ('ml', 'sp') else EN, t) for k, t in out]
def tw(d, s, px): return sum(d.textlength(t, font=F(f, px)) for f, t in runs(s))
def text(d, x, y, s, px, fill, center=None):
    s = EMO.sub("", s)
    if center is not None: x = center - tw(d, s, px) / 2
    for f, t in runs(s):
        d.text((x, y), t, font=F(f, px), fill=fill); x += d.textlength(t, font=F(f, px))
def ease(k): k = max(0.0, min(1.0, k)); return k * k * (3 - 2 * k)
def back(k):
    k = max(0.0, min(1.0, k)); c = 1.7; return 1 + (c + 1) * (k - 1) ** 3 + c * (k - 1) ** 2

def background():
    y = np.linspace(0, 1, H)[:, None]
    top, bot = np.array([226, 219, 247]), np.array([247, 214, 196])
    img = top[None, :] * (1 - y) + bot[None, :] * y
    arr = np.repeat(img[:, None, :], W, axis=1).astype(np.uint8)
    return Image.fromarray(arr)

def headline(d, tag, s, k):
    d.text((70, 112), "// " + tag, font=F(MONO, 30), fill=GREY)
    words = s.split(); n = max(1, len(words)); shown = int(math.ceil(ease(k) * n)) if k < 1 else n
    x, y, px, maxw = 70, 160, 66, W - 140
    for i, wd in enumerate(words[:shown]):
        hi = wd.startswith("*") or wd.endswith("*") or "*" in wd
        clean = wd.replace("*", "")
        w_ = tw(d, clean + " ", px)
        if x + w_ > 70 + maxw: x = 70; y += px * 1.45
        text(d, x, y, clean, px, ORANGE if hi else INK); x += w_

def card_base(im, k):
    a = back(min(1, k * 3))
    x0, y0, x1, y1 = 80, 640, 1000, 1300
    cx, cy = (x0 + x1) / 2, (y0 + y1) / 2; s = 0.85 + 0.15 * a
    box = [cx - (cx - x0) * s, cy - (cy - y0) * s, cx + (x1 - cx) * s, cy + (y1 - cy) * s]
    sh = Image.new("RGBA", im.size, (0, 0, 0, 0)); sd = ImageDraw.Draw(sh)
    sd.rounded_rectangle([box[0] + 8, box[1] + 22, box[2] + 8, box[3] + 22], radius=44, fill=(120, 90, 120, 60))
    im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(22)))
    d = ImageDraw.Draw(im); d.rounded_rectangle(box, radius=44, fill=(255, 255, 255, 255))
    return d, box

def pill(d, cx, y, label, bg=INK, fg=(255, 255, 255), px=34):
    w_ = tw(d, label, px) + 60
    d.rounded_rectangle([cx - w_ / 2, y, cx + w_ / 2, y + px + 26], radius=(px + 26) // 2, fill=bg)
    text(d, 0, y + 6, label, px, fg, center=cx)

def candle(d, x, y_open, y_close, wick, w, col):
    top, bot = min(y_open, y_close), max(y_open, y_close)
    d.line([(x, top - wick), (x, bot + wick)], fill=col, width=4)
    d.rectangle([x - w / 2, top, x + w / 2, max(bot, top + 4)], fill=col)

def draw_card(im, c, k, t):
    d, b = card_base(im, k); x0, y0, x1, y1 = b; cx = (x0 + x1) / 2; p = ease((k - 0.08) / 0.6)
    typ = c.get("type", "title")
    if typ == "title":
        text(d, 0, y0 + 150, c.get("text", ""), 96 if len(c.get("text", "")) < 12 else 70, INK, center=cx)
        if c.get("sub"): text(d, 0, y0 + 300, c["sub"], 52, ORANGE, center=cx)
        n = 5
        for i in range(n):
            on = i < int(p * n + 0.5)
            d.rounded_rectangle([cx - 230 + i * 95, y1 - 130, cx - 230 + i * 95 + 70, y1 - 90], radius=14, fill=ORANGE if (on and i == n - 1) else (255, 196, 170) if on else (245, 235, 230))
    elif typ in ("chart_up", "candles_up"):
        d.rounded_rectangle([x0 + 50, y0 + 60, x1 - 50, y1 - 120], radius=24, fill=(245, 244, 250))
        n = 22; shown = int(p * n)
        for i in range(shown):
            x = x0 + 90 + i * (x1 - x0 - 180) / n; base = y1 - 190 - i * 14 - 30 * math.sin(i * 0.9)
            up = (i % 4) != 2; col = GREEN if up else RED
            candle(d, x, base + (20 if up else -10), base - (25 if up else -15), 14, 14, col)
        if c.get("label"): pill(d, cx, y1 - 95, c["label"])
    elif typ == "candles":
        for j, (lab, col, up) in enumerate([("BULLISH", GREEN, True), ("BEARISH", RED, False)]):
            x = cx - 160 + j * 320; a = ease((k - 0.1 - j * 0.15) / 0.4)
            if a <= 0: continue
            h = 230 * a; mid = (y0 + y1) / 2
            d.line([(x, mid - h / 2 - 70), (x, mid + h / 2 + 70)], fill=col, width=8)
            d.rectangle([x - 50, mid - h / 2, x + 50, mid + h / 2], fill=col)
            text(d, 0, y1 - 140, lab, 40, col, center=x)
        text(d, 0, y0 + 60, c.get("text", "LEARN THE BASICS"), 52, ORANGE, center=cx)
    elif typ == "ohlc":
        # price-action chart: c["bars"] = [[open, high, low, close], ...] in any units; optional
        # "lines": [{"y": v, "label": "Support", "col": "green|red|orange|grey"}], "trend": [[i1, v1], [i2, v2]],
        # "hl": [bar indices to highlight], "marks": [{"i": idx, "text": "HH", "above": true}], "label": pill text
        bars = c.get("bars", []); n = max(1, len(bars))
        cols = {"green": GREEN, "red": RED, "orange": ORANGE, "grey": GREY, "ink": INK}
        text(d, 0, y0 + 50, c.get("text", ""), 50, INK, center=cx)
        px0, px1, py0, py1 = x0 + 70, x1 - 70, y0 + 140, y1 - (150 if c.get("label") else 70)
        d.rounded_rectangle([px0 - 20, py0 - 20, px1 + 20, py1 + 20], radius=24, fill=(245, 244, 250))
        vals = [v for b in bars for v in b[1:3]] + [l["y"] for l in c.get("lines", [])] + [v for _, v in c.get("trend", [])]
        lo, hi = (min(vals), max(vals)) if vals else (0, 1); pad = (hi - lo) * 0.08 or 1; lo -= pad; hi += pad
        Y = lambda v: py1 - (v - lo) / (hi - lo) * (py1 - py0)
        step = (px1 - px0) / n; X = lambda i: px0 + step * (i + 0.5); bw = max(8, min(60, step * 0.6))
        shown = p * n
        for ln in c.get("lines", []):
            col = cols.get(ln.get("col", "orange"), ORANGE); yy = Y(ln["y"])
            for xx in range(int(px0), int(px1), 28): d.line([(xx, yy), (min(xx + 16, px1), yy)], fill=col, width=5)
            if ln.get("label"):
                lw = tw(d, ln["label"], 32); d.rounded_rectangle([px0 + 4, yy - 50, px0 + 22 + lw, yy - 8], radius=10, fill=(255, 255, 255)); text(d, px0 + 12, yy - 46, ln["label"], 32, col)
        for i, (o, h_, l_, cl) in enumerate(bars):
            if i >= shown: break
            col = GREEN if cl >= o else RED; xx = X(i)
            if i in c.get("hl", []): d.rounded_rectangle([xx - bw, Y(h_) - 24, xx + bw, Y(l_) + 24], radius=16, outline=ORANGE, width=5)
            d.line([(xx, Y(h_)), (xx, Y(l_))], fill=col, width=4)
            top, bot = min(Y(o), Y(cl)), max(Y(o), Y(cl)); d.rectangle([xx - bw / 2, top, xx + bw / 2, max(bot, top + 5)], fill=col)
        tr = c.get("trend")
        if tr and p > 0.6: d.line([(X(tr[0][0]), Y(tr[0][1])), (X(tr[1][0]), Y(tr[1][1]))], fill=ORANGE, width=6)
        for m in c.get("marks", []):
            i = m["i"]
            if i < shown and 0 <= i < len(bars):
                yy = Y(bars[i][1]) - 60 if m.get("above", True) else Y(bars[i][2]) + 14
                text(d, 0, yy, m["text"], 34, cols.get(m.get("col", "ink"), INK), center=X(i))
        if c.get("label"): pill(d, cx, y1 - 110, c["label"])
    elif typ == "question":
        d.rounded_rectangle([x0 + 60, y0 + 70, x1 - 60, y1 - 200], radius=80, fill=(242, 240, 248))
        d.polygon([(x0 + 160, y1 - 205), (x0 + 150, y1 - 140), (x0 + 230, y1 - 205)], fill=(242, 240, 248))
        for i in range(3):
            a = back((k - 0.1 - i * 0.12) / 0.35)
            if a > 0: text(d, 0, y0 + 200 - 20 * math.sin(t * 4 + i), "?", max(2, int(150 * a)), ORANGE, center=cx - 190 + i * 190)
        if c.get("label"): pill(d, cx, y1 - 110, c["label"])
    elif typ == "buysell":
        text(d, 0, y0 + 80, c.get("text", "JUST CLICKING?"), 50, INK, center=cx)
        for j, (lab, col) in enumerate([("BUY", GREEN), ("SELL", RED)]):
            a = back((k - 0.15 - j * 0.12) / 0.35); x = cx - 150 + j * 300
            if a > 0:
                d.rounded_rectangle([x - 120 * a, (y0 + y1) / 2 - 60 * a, x + 120 * a, (y0 + y1) / 2 + 60 * a], radius=30, fill=col)
                if a > 0.8: text(d, 0, (y0 + y1) / 2 - 32, lab, 52, (255, 255, 255), center=x)
    elif typ == "compare":
        text(d, 0, y0 + 60, c.get("text", ""), 50, INK, center=cx)
        for j, (key, col) in enumerate([("left", GREEN), ("right", RED)]):
            a = ease((k - 0.12 - j * 0.2) / 0.35); x = x0 + 60 + j * (x1 - x0 - 60) / 2
            if a <= 0: continue
            d.rounded_rectangle([x, y0 + 160, x + (x1 - x0 - 180) / 2, y1 - 80], radius=30, fill=tuple(int(v + (255 - v) * 0.88) for v in col), outline=col, width=5)
            text(d, 0, y0 + 190, c.get(key[0] + "t", ""), 44, col, center=x + (x1 - x0 - 180) / 4)
            for i, it in enumerate(c.get(key, [])):
                text(d, 0, y0 + 280 + i * 85, it, 38, INK, center=x + (x1 - x0 - 180) / 4)
    elif typ == "bars":
        labels, vals = c["labels"], c["values"]; m = max(vals); n = len(vals); bw = (x1 - x0 - 200) / n
        text(d, 0, y0 + 50, c.get("text", ""), 48, INK, center=cx)
        for i, v in enumerate(vals):
            a = ease((k - 0.1 - i * 0.1) / 0.35); h = (y1 - y0 - 300) * v / m * a
            x = x0 + 100 + i * bw; col = ORANGE if i == c.get("hi", n - 1) else (255, 196, 170)
            d.rounded_rectangle([x + 14, y1 - 130 - h, x + bw - 14, y1 - 130], radius=14, fill=col)
            text(d, 0, y1 - 115, labels[i], 34, INK, center=x + bw / 2)
    elif typ in ("steps", "list"):
        text(d, 0, y0 + 60, c.get("text", ""), 50, ORANGE, center=cx)
        for i, it in enumerate(c["items"]):
            a = ease((k - 0.12 - i * 0.18) / 0.3)
            if a <= 0: continue
            y = y0 + 170 + i * 130; xo = (1 - a) * 60
            d.ellipse([x0 + 70 + xo, y + 6, x0 + 130 + xo, y + 66], fill=ORANGE)
            text(d, 0, y + 10, str(i + 1) if typ == "steps" else "✓".replace("✓", "•"), 36, (255, 255, 255), center=x0 + 100 + xo)
            text(d, x0 + 160 + xo, y + 8, it, 44, INK)
    elif typ == "big":
        a = back((k - 0.1) / 0.4)
        px = 140
        while px > 40 and tw(d, c["value"], px) > (x1 - x0 - 100): px -= 6
        if a > 0: text(d, 0, y0 + 180, c["value"], int(px * a) + 1, ORANGE, center=cx)
        text(d, 0, y0 + 420, c.get("label", ""), 48, INK, center=cx)
        if c.get("note"): text(d, 0, y1 - 120, c["note"], 34, GREY, center=cx)
    elif typ == "quiz":
        text(d, 0, y0 + 60, "QUIZ", 54, ORANGE, center=cx)
        text(d, 0, y0 + 150, c["question"], 44 if tw(d, c["question"], 44) < (x1 - x0 - 80) else 36, INK, center=cx)
        for i, o in enumerate(c["options"]):
            a = ease((k - 0.15 - i * 0.15) / 0.3)
            if a <= 0: continue
            y = y0 + 280 + i * 140
            d.rounded_rectangle([x0 + 80, y, x1 - 80, y + 100], radius=50, outline=ORANGE, width=6, fill=(255, 246, 240))
            text(d, x0 + 120, y + 22, "AB"[i] + ".  " + o, 44, INK)
    elif typ == "pie":
        parts = c["parts"]; tot = sum(q for _, q, _ in parts); a0 = -90; R = 220; pc = (cx - 170, (y0 + y1) / 2 + 30)
        text(d, 0, y0 + 50, c.get("text", ""), 46, INK, center=cx)
        for i, (lab, q, col) in enumerate(parts):
            sweep = 360 * q / tot * ease((k - 0.1) / 0.5)
            d.pieslice([pc[0] - R, pc[1] - R, pc[0] + R, pc[1] + R], a0, a0 + sweep, fill=tuple(hx(col)))
            a0 += 360 * q / tot
            d.rounded_rectangle([cx + 110, y0 + 230 + i * 110, cx + 160, y0 + 280 + i * 110], radius=10, fill=tuple(hx(col)))
            text(d, cx + 180, y0 + 230 + i * 110, lab, 40, INK)
    return d

def hx(c): c = c.lstrip("#"); return [int(c[i:i + 2], 16) for i in (0, 2, 4)]

def presenter(im, t, amp, k):
    d = ImageDraw.Draw(im); cx = W / 2; by = H + 150
    skin, shirt, pants, hair = (150, 96, 64), (252, 250, 248), (70, 80, 130), (38, 24, 20)
    d.rounded_rectangle([cx - 105, by - 300, cx + 105, by], radius=20, fill=pants)
    d.rounded_rectangle([cx - 160, by - 470, cx + 160, by - 180], radius=70, fill=shirt)
    d.ellipse([cx - 9, by - 340, cx + 9, by - 322], fill=ORANGE)
    # left arm down, right arm pointing at the card (waves)
    d.line([(cx - 140, by - 420), (cx - 190, by - 260)], fill=shirt, width=70)
    d.ellipse([cx - 222, by - 292, cx - 158, by - 228], fill=skin)
    ang = -0.75 + 0.12 * math.sin(t * 3.2)
    ex, ey = cx + 140 + math.cos(ang) * 210, by - 420 + math.sin(ang) * 210
    d.line([(cx + 140, by - 420), (ex, ey)], fill=shirt, width=64)
    d.ellipse([ex - 34, ey - 34, ex + 34, ey + 34], fill=skin)
    d.rectangle([cx - 26, by - 500, cx + 26, by - 460], fill=skin)
    hy = by - 590 + 4 * math.sin(t * 2)
    d.ellipse([cx - 92, hy - 92, cx + 92, hy + 92], fill=skin)
    d.chord([cx - 96, hy - 104, cx + 96, hy + 40], 180, 360, fill=hair)
    blink = (int(t * 10) % 41) == 0
    for s in (-1, 1):
        ex2 = cx + s * 34
        if blink: d.line([(ex2 - 9, hy + 8), (ex2 + 9, hy + 8)], fill=(20, 20, 20), width=5)
        else: d.ellipse([ex2 - 7, hy + 1, ex2 + 7, hy + 15], fill=(20, 20, 20))
    mo = 6 + 30 * min(1, amp * 9)
    d.ellipse([cx - 16, hy + 42, cx + 16, hy + 42 + mo], fill=(110, 30, 30))

def amps(path, n_frames):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-f", "s16le", "-ac", "1", "-ar", "16000", "-"], capture_output=True).stdout
    a = np.frombuffer(raw, np.int16).astype(np.float32) / 32768; spf = 16000 // FPS
    return [float(np.sqrt(np.mean(a[i * spf:(i + 1) * spf] ** 2))) if i * spf < len(a) else 0.0 for i in range(n_frames)]

def render(path):
    ep = json.load(open(path, encoding="utf-8")); slug = ep["slug"]
    work = os.path.join("/tmp", "exp_" + slug); fr = os.path.join(work, "f"); os.makedirs(fr, exist_ok=True)
    for f in os.listdir(fr): os.remove(os.path.join(fr, f))
    ms.VOICE = ep.get("voice_id", ms.VOICE); ms.CHANNEL = "stoic"
    need = sum(len(s["say"]) for s in ep["scenes"]); rem = ms.el_remaining()
    if rem is not None and rem < need + 300: ms.ENGINE = "google"
    bg = background().convert("RGBA"); n = 0; clips = []; t_all = 0.0
    import hashlib
    for si, s in enumerate(ep["scenes"]):
        c = os.path.join(work, f"v{si}_" + hashlib.md5((s["say"] + ms.VOICE).encode()).hexdigest()[:8] + ".mp3")
        if not os.path.exists(c): ms.tts(s["say"], c)
        dv = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", c]))
        D = dv + 0.5 + (1.2 if si == len(ep["scenes"]) - 1 else 0); nf = int(D * FPS); am = amps(c, nf)
        clips.append((t_all + 0.15, c))
        for fi in range(nf):
            t = fi / FPS; k = t / D
            im = bg.copy(); d = ImageDraw.Draw(im)
            headline(d, s.get("tag", ""), s["text"], min(1, t / max(0.6, dv * 0.85)))
            d.text((W - 70 - d.textlength(ep.get("handle", "@THESTOICBULL"), font=F(MONO, 28)), 588), ep.get("handle", "@THESTOICBULL"), font=F(MONO, 28), fill=(150, 140, 160))
            draw_card(im, s.get("card", {"type": "title", "text": ""}), k, t)
            presenter(im, t_all + t, am[fi] if fi < len(am) else 0, k)
            d = ImageDraw.Draw(im)
            d.text((70, 592), ep.get("disclaimer", "Educational only · Not investment advice"), font=F(EN, 24), fill=(130, 110, 130))
            im.convert("RGB").save(os.path.join(fr, f"{n:05d}.jpg"), quality=90); n += 1
            if si == 0 and fi == int(min(D - 0.1, dv * 0.9) * FPS):
                im.convert("RGB").save(os.path.join(ROOT, "videos", slug + "_thumb.jpg"), quality=90)
        t_all += nf / FPS
    tot = n / FPS
    import music
    mw = os.path.join(work, "bg.wav")
    import explainer_music; music.write_wav(mw, explainer_music.explainer_bgm(tot + 0.5, 3))
    vin, vf = [], ""
    for i, (at, c) in enumerate(clips):
        vin += ["-i", c]; msx = int(at * 1000); vf += f"[{i + 2}:a]aresample=44100,aformat=channel_layouts=mono,adelay={msx}|{msx}[v{i}];"
    fc = (vf + "".join(f"[v{i}]" for i in range(len(clips))) + f"amix=inputs={len(clips)}:normalize=0,apad=whole_dur={tot},asplit=2[nar][nar2];"
          f"[1:a]aresample=44100,aformat=channel_layouts=mono,volume=0.30,afade=t=in:d=1,afade=t=out:st={tot - 2}:d=2[mus];"
          "[mus][nar]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=300[duck];[duck][nar2]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5[a]")
    out = os.path.join(ROOT, "videos", slug + ".mp4")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-framerate", str(FPS), "-i", os.path.join(fr, "%05d.jpg"), "-i", mw, *vin,
                    "-filter_complex", fc, "-map", "0:v", "-map", "[a]", "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-pix_fmt", "yuv420p",
                    "-c:a", "aac", "-b:a", "160k", "-ar", "44100", "-ac", "2", "-t", f"{tot:.2f}", "-movflags", "+faststart", out], check=True)
    print(json.dumps({"video": out, "seconds": round(tot, 1), "tts_chars": need, "voice_engine": ms.ENGINE}))

if __name__ == "__main__":
    render(sys.argv[1])
