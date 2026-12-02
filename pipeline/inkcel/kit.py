"""inkcel kit: old hand-inked cartoon cel look, drawn fully in code.
Python writes SVG -> rsvg-convert rasterises -> Pillow/numpy composite -> ffmpeg encodes.
Every line is a filled, variable-width polygon (never SVG stroke)."""
import math, os, random, subprocess, tempfile, zlib
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
W, H, FPS = 1080, 1920, 30
INK = "#170b08"      # warm sepia-black
FINE = "#4d140a"     # finest strokes, dark red, see-through
LINE = 0.62          # global pen width factor (thin dip pen)


# ---------------------------------------------------------------- seeded randomness
class Seed:
    """Reseed per body part so every part redraws identically each frame."""
    def __init__(self, name):
        self.r = random.Random(zlib.crc32(name.encode()))
    def u(self, a=-1.0, b=1.0):
        return self.r.uniform(a, b)
    def __call__(self, a=-1.0, b=1.0):
        return self.r.uniform(a, b)


# ---------------------------------------------------------------- geometry
def catmull(pts, n=10, closed=False):
    P = list(pts)
    if len(P) < 2:
        return P
    if closed:
        P = [P[-1]] + P + [P[0], P[1]]
    else:
        P = [P[0]] + P + [P[-1]]
    out = []
    for i in range(1, len(P) - 2):
        p0, p1, p2, p3 = P[i - 1], P[i], P[i + 1], P[i + 2]
        for k in range(n):
            t = k / n
            t2, t3 = t * t, t * t * t
            x = 0.5 * ((2 * p1[0]) + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3)
            y = 0.5 * ((2 * p1[1]) + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3)
            out.append((x, y))
    if not closed:
        out.append(P[-2])
    return out


def poly_d(pts):
    return "M" + " L".join(f"{x:.1f},{y:.1f}" for x, y in pts) + " Z"


def ellipse_pts(cx, cy, rx, ry, n=14, sd=None, lump=0.0, rot=0.0):
    pts = []
    for i in range(n):
        a = 2 * math.pi * i / n
        k = 1 + (sd.u() * lump if sd else 0)
        x, y = math.cos(a) * rx * k, math.sin(a) * ry * k
        c, s = math.cos(rot), math.sin(rot)
        pts.append((cx + x * c - y * s, cy + x * s + y * c))
    return pts


# ---------------------------------------------------------------- the ink function
def ink(pts, w=8.0, sd=None, color=INK, alpha=1.0, wobble=0.8, taper=(0.15, 0.2), press=1.0, n=8, minw=0.12):
    """Point list -> filled variable-width polygon: Catmull-Rom smoothing, pressure swell,
    pointed ends, slight wobble. w = max width in drawing px."""
    sd = sd or Seed("ink")
    w *= LINE
    if len(pts) < 2:
        return ""
    C = catmull([(x + sd.u() * wobble, y + sd.u() * wobble) for x, y in pts], n=n)
    m = len(C)
    if m < 2:
        return ""
    L, R = [], []
    ph = sd.u(0, 6.28)
    for i, (x, y) in enumerate(C):
        a = C[max(i - 1, 0)]; b = C[min(i + 1, m - 1)]
        dx, dy = b[0] - a[0], b[1] - a[1]
        ln = math.hypot(dx, dy) or 1
        nx, ny = -dy / ln, dx / ln
        t = i / (m - 1)
        e = 1.0
        if t < taper[0]:
            e = (t / taper[0]) ** 0.7
        elif t > 1 - taper[1]:
            e = ((1 - t) / taper[1]) ** 0.7
        p = (0.35 + 0.75 * math.sin(math.pi * t) ** 0.8) * press
        ww = w * max(minw, e) * p * (1 + 0.12 * math.sin(ph + t * 9))
        L.append((x + nx * ww / 2, y + ny * ww / 2))
        R.append((x - nx * ww / 2, y - ny * ww / 2))
    op = f' fill-opacity="{alpha:.2f}"' if alpha < 1 else ""
    return f'<path d="{poly_d(L + R[::-1])}" fill="{color}"{op}/>'


def fine(pts, w=4.0, sd=None, **k):
    return ink(pts, w, sd, color=FINE, alpha=0.72, **k)


def outline(pts, w=8.0, sd=None, closed=True, splits=3, color=INK):
    """Ink around a closed shape as a few overlapping tapered strokes (hand-inked feel)."""
    sd = sd or Seed("ol")
    P = catmull(pts, n=6, closed=True)
    m = len(P)
    out = []
    seg = m // splits
    for s in range(splits):
        a = s * seg - 2
        b = a + seg + 5
        part = [P[i % m] for i in range(a, b)]
        out.append(ink(part[::2] if len(part) > 8 else part, w, sd, taper=(0.12, 0.12), n=4))
    return "".join(out)


def fill(pts, color, sd=None, jit=1.2, closed=True, alpha=1.0):
    sd = sd or Seed("fill")
    P = catmull([(x + sd.u() * jit, y + sd.u() * jit) for x, y in pts], n=6, closed=closed)
    op = f' fill-opacity="{alpha:.2f}"' if alpha < 1 else ""
    return f'<path d="{poly_d(P)}" fill="{color}"{op}/>'


def shape(pts, color, w=8.0, sd=None, jit=1.2, splits=3):
    sd = sd or Seed("shape")
    return fill(pts, color, sd, jit) + outline(pts, w, sd, splits=splits)


# ---------------------------------------------------------------- texture marks
def ticks(region, n, length=10, w=3.5, sd=None, angle=None, color=INK, alpha=1.0, fine_=False):
    """Short tick marks scattered inside region=(cx,cy,rx,ry)."""
    sd = sd or Seed("ticks")
    cx, cy, rx, ry = region
    out = []
    for _ in range(n):
        a = sd.u(0, 6.283); r = math.sqrt(sd.u(0, 1))
        x, y = cx + math.cos(a) * rx * r, cy + math.sin(a) * ry * r
        an = (angle if angle is not None else sd.u(0, 3.14)) + sd.u(-0.35, 0.35)
        l = length * sd.u(0.6, 1.2)
        p = [(x, y), (x + math.cos(an) * l, y + math.sin(an) * l)]
        out.append(fine(p, w, sd) if fine_ else ink(p, w, sd, color=color, alpha=alpha, taper=(0.4, 0.5), n=3))
    return "".join(out)


def dots(region, n, r=2.2, sd=None, color=INK, alpha=1.0):
    sd = sd or Seed("dots")
    cx, cy, rx, ry = region
    out = []
    for _ in range(n):
        a = sd.u(0, 6.283); q = math.sqrt(sd.u(0, 1))
        x, y = cx + math.cos(a) * rx * q, cy + math.sin(a) * ry * q
        rr = r * sd.u(0.6, 1.3)
        op = f' fill-opacity="{alpha:.2f}"' if alpha < 1 else ""
        out.append(f'<ellipse cx="{x:.1f}" cy="{y:.1f}" rx="{rr:.1f}" ry="{rr*0.8:.1f}" fill="{color}"{op}/>')
    return "".join(out)


def dash_row(p0, p1, spacing=12, length=7, w=3.2, sd=None, angle_off=0.9, color=INK):
    """Row of small dashes along a line (fur, wool, knit)."""
    sd = sd or Seed("dash")
    dx, dy = p1[0] - p0[0], p1[1] - p0[1]
    L = math.hypot(dx, dy) or 1
    a = math.atan2(dy, dx) + angle_off
    out = []
    for i in range(int(L / spacing)):
        t = (i + 0.5) * spacing / L
        x, y = p0[0] + dx * t + sd.u() * 1.5, p0[1] + dy * t + sd.u() * 1.5
        l = length * sd.u(0.7, 1.2)
        out.append(ink([(x, y), (x + math.cos(a) * l, y + math.sin(a) * l)], w, sd, color=color, taper=(0.4, 0.5), n=3))
    return "".join(out)


def crack(x, y, length, angle, sd, w=3.5, depth=2):
    out = []
    pts = [(x, y)]
    for i in range(4):
        angle += sd.u(-0.5, 0.5)
        x += math.cos(angle) * length / 4; y += math.sin(angle) * length / 4
        pts.append((x, y))
        if depth and sd.u(0, 1) > 0.6:
            out.append(crack(x, y, length * 0.45, angle + sd.u(-1, 1), sd, w * 0.7, depth - 1))
    return ink(pts, w, sd, taper=(0.05, 0.5)) + "".join(out)


def masonry(x0, y0, x1, y1, course=60, brick=120, sd=None, w=4.0):
    """Broken course lines and staggered joints."""
    sd = sd or Seed("mason")
    out = []
    y = y0
    row = 0
    while y < y1:
        xs = x0
        while xs < x1:
            seg = brick * sd.u(0.5, 0.9)
            out.append(ink([(xs + sd.u(0, 8), y), (xs + seg / 2, y + sd.u(-2, 2)), (min(x1, xs + seg), y)], w, sd, taper=(0.2, 0.3)))
            xs += seg + brick * sd.u(0.15, 0.4)
        x = x0 + (row % 2) * brick / 2
        while x < x1:
            if sd.u(0, 1) > 0.25:
                out.append(ink([(x, y + 4), (x + sd.u(-3, 3), y + course - 6)], w * 0.8, sd, taper=(0.3, 0.3)))
            x += brick
        y += course
        row += 1
    return "".join(out)


def scroll(cx, cy, r, sd, w=3.2, color=INK, flip=1):
    """Small brocade scroll / spiral."""
    pts = []
    for i in range(14):
        a = i * 0.55 * flip
        rr = r * (1 - i / 16)
        pts.append((cx + math.cos(a) * rr, cy + math.sin(a) * rr))
    return ink(pts, w, sd, color=color, taper=(0.1, 0.4))


def medallion(cx, cy, r, sd, fillc, w=4.0):
    out = shape(ellipse_pts(cx, cy, r, r, 10, sd, 0.04), fillc, w, sd)
    out += ink([(cx - r * 0.45, cy), (cx, cy - r * 0.5), (cx + r * 0.45, cy), (cx, cy + r * 0.5), (cx - r * 0.42, cy + 0.02)], w * 0.7, sd)
    out += dots((cx, cy, r * 0.12, r * 0.12), 1, r * 0.12, sd)
    return out


def sparkle(cx, cy, r, color="#fff6d8"):
    d = f"M{cx},{cy-r} Q{cx+r*0.12},{cy-r*0.12} {cx+r},{cy} Q{cx+r*0.12},{cy+r*0.12} {cx},{cy+r} Q{cx-r*0.12},{cy+r*0.12} {cx-r},{cy} Q{cx-r*0.12},{cy-r*0.12} {cx},{cy-r} Z"
    return f'<path d="{d}" fill="{color}"/>'


# ---------------------------------------------------------------- face kit
def eye(cx, cy, r, state, sd, pal, look=(0, 0), lid_color=None, lash_w=7):
    """Small eye with hooded lid, lilac white, thick lash line.
    state: neutral | blink | shock | anger | smug | fear"""
    lid_color = lid_color or pal["skin"]
    out = []
    if state == "blink":
        out.append(ink([(cx - r * 1.1, cy - r * 0.1), (cx, cy + r * 0.35), (cx + r * 1.1, cy - r * 0.05)], lash_w, sd, taper=(0.1, 0.25)))
        return "".join(out)
    if state in ("shock", "fear"):
        R = r * (1.7 if state == "shock" else 1.35)
        out.append(shape(ellipse_pts(cx, cy, R, R * 1.08, 12, sd, 0.03), pal["pale"], lash_w * 0.6, sd))
        out.append(f'<circle cx="{cx+look[0]*R*0.2:.1f}" cy="{cy+look[1]*R*0.2:.1f}" r="{r*0.16:.1f}" fill="{INK}"/>')
        return "".join(out)
    out.append(shape(ellipse_pts(cx, cy, r * 1.05, r * 0.72, 10, sd, 0.03), pal["pale"], lash_w * 0.45, sd))
    pr = r * (0.28 if state == "anger" else 0.42)
    px, py = cx + look[0] * r * 0.4, cy + look[1] * r * 0.25 + r * 0.05
    out.append(f'<ellipse cx="{px:.1f}" cy="{py:.1f}" rx="{pr:.1f}" ry="{pr*1.1:.1f}" fill="{INK}"/>')
    out.append(f'<circle cx="{px-pr*0.35:.1f}" cy="{py-pr*0.4:.1f}" r="{pr*0.28:.1f}" fill="{pal["pale"]}"/>')
    drop = {"neutral": 0.15, "smug": 0.55, "anger": 0.35}.get(state, 0.2)
    # hooded lid: skin shape covering the top
    lid_y = cy - r * 0.75 + r * 1.1 * drop
    lid = [(cx - r * 1.25, cy - r * 0.2), (cx - r * 0.9, lid_y - r * 0.15), (cx, lid_y - r * 0.35 * (1 - drop)),
           (cx + r * 0.95, lid_y - r * 0.1), (cx + r * 1.25, cy - r * 0.15), (cx + r * 1.2, cy - r * 1.4), (cx - r * 1.2, cy - r * 1.4)]
    out.append(fill(lid, lid_color, sd, 0.6))
    out.append(ink([(cx - r * 1.2, cy - r * 0.15), (cx - r * 0.7, lid_y - r * 0.05), (cx + r * 0.2, lid_y - r * 0.12), (cx + r * 1.15, cy - r * 0.1)], lash_w, sd, taper=(0.12, 0.3)))
    out.append(fine([(cx - r * 0.9, lid_y - r * 0.45), (cx, lid_y - r * 0.6), (cx + r * 0.9, lid_y - r * 0.4)], 3, sd))
    return "".join(out)


def brow(cx, cy, r, state, sd, side, color=INK, w=10):
    tilt = {"anger": 0.55, "shock": -0.35, "fear": -0.5, "smug": -0.15, "neutral": 0.0, "blink": 0.0, "joy": -0.2}.get(state, 0)
    lift = {"shock": -r * 0.9, "fear": -r * 0.6, "anger": r * 0.35, "smug": -r * 0.2}.get(state, 0)
    inner = (cx - side * r * 0.9, cy + lift + tilt * r * 0.8)
    outer = (cx + side * r * 1.1, cy + lift - tilt * r * 0.3)
    mid = ((inner[0] + outer[0]) / 2, (inner[1] + outer[1]) / 2 - r * 0.25)
    return ink([inner, mid, outer] if side > 0 else [outer, mid, inner], w, sd, color=color, taper=(0.15, 0.4))


def mouth(cx, cy, wid, open_, sd, pal, smile=0.0, teeth=True, gums=False, w=7):
    """open_ 0..1. Fully drawn when open: lip rim, dark interior, tongue, teeth one by one."""
    out = []
    if open_ < 0.08:
        lift = smile * wid * 0.25
        pts = [(cx - wid / 2, cy - lift), (cx - wid * 0.2, cy + wid * 0.05 + smile * 4), (cx + wid * 0.2, cy + wid * 0.05 + smile * 4), (cx + wid / 2, cy - lift * 1.1)]
        out.append(ink(pts, w, sd, taper=(0.15, 0.15)))
        if smile > 0.3:
            out.append(fine([(cx + wid / 2 - 4, cy - lift - 10), (cx + wid / 2 + 8, cy - lift + 6)], 3, sd))
        return "".join(out)
    hgt = wid * 0.75 * open_
    up = smile * wid * 0.15
    rim = [(cx - wid / 2, cy - up), (cx - wid * 0.3, cy - hgt * 0.12), (cx, cy - hgt * 0.1), (cx + wid * 0.3, cy - hgt * 0.12),
           (cx + wid / 2, cy - up), (cx + wid * 0.32, cy + hgt * 0.75), (cx, cy + hgt), (cx - wid * 0.32, cy + hgt * 0.75)]
    out.append(fill(rim, pal["lip"], sd, 0.5))
    inner = [(x * 0.86 + cx * 0.14, y * 0.82 + cy * 0.18 + hgt * 0.02) for x, y in rim]
    out.append(fill(inner, "#3a0e0a", sd, 0.4))
    out.append(fill(ellipse_pts(cx + wid * 0.05, cy + hgt * 0.72, wid * 0.26, hgt * 0.2, 10, sd, 0.05), pal["tongue"], sd, 0.4))
    if teeth:
        n = 6
        if gums:
            out.append(fill([(cx - wid * 0.4, cy - up * 0.5), (cx + wid * 0.4, cy - up * 0.5), (cx + wid * 0.36, cy + hgt * 0.12), (cx - wid * 0.36, cy + hgt * 0.12)], pal["gum"], sd, 0.3))
        for i in range(n):
            tx = cx - wid * 0.36 + i * wid * 0.72 / (n - 1)
            tw = wid * 0.1
            ty = cy - up * 0.4 + (hgt * 0.1 if gums else 0)
            out.append(shape([(tx - tw / 2, ty), (tx + tw / 2, ty), (tx + tw * 0.45, ty + hgt * 0.2), (tx - tw * 0.45, ty + hgt * 0.2)], pal["teeth"], 2.6, sd, 0.3, 1))
        for i in range(n - 1):
            tx = cx - wid * 0.3 + i * wid * 0.6 / (n - 2)
            tw = wid * 0.09
            ty = cy + hgt * 0.86
            out.append(shape([(tx - tw / 2, ty), (tx + tw / 2, ty), (tx + tw * 0.42, ty - hgt * 0.16), (tx - tw * 0.42, ty - hgt * 0.16)], pal["teeth"], 2.4, sd, 0.3, 1))
    out.append(outline(rim, w, sd, splits=2))
    return "".join(out)


# ---------------------------------------------------------------- hands
def hand(x, y, s, ang, sd, pal, lit=True, pose="open", ring=None, flip=1, w=6):
    """Padded fingers, crease ticks, short dark nail that stops at the fingertip, knuckle bumps."""
    c = pal["skin"] if lit else pal["skin_dk"]
    out = []
    def T(px, py):
        px *= flip
        ca, sa = math.cos(ang), math.sin(ang)
        return (x + (px * ca - py * sa) * s, y + (px * sa + py * ca) * s)
    palm = [T(-28, -6), T(-22, -34), T(10, -38), T(30, -26), T(32, 8), T(16, 30), T(-20, 28), T(-32, 12)]
    out.append(shape(palm, c, w, sd))
    spread = {"open": 1.0, "grip": 0.25, "point": 0.6, "fist": 0.0}.get(pose, 1)
    fingers = [(-20, -34, -0.35), (-4, -40, -0.1), (12, -38, 0.12), (26, -28, 0.38)]
    for i, (fx, fy, a) in enumerate(fingers):
        L = [36, 44, 40, 30][i] * (0.45 if pose in ("fist", "grip") else 1)
        if pose == "point" and i == 1:
            L = 50
        elif pose == "point":
            L *= 0.4
        a2 = a * spread - math.pi / 2
        bx, by = fx + math.cos(a2) * L, fy + math.sin(a2) * L
        mx, my = (fx + bx) / 2, (fy + by) / 2
        pw = 8.5
        nx, ny = -math.sin(a2) * pw, math.cos(a2) * pw
        fpts = [T(fx - nx, fy - ny), T(mx - nx * 1.08, my - ny * 1.08), T(bx - nx * 0.9, by - ny * 0.9), T(bx + math.cos(a2) * 5, by + math.sin(a2) * 5),
                T(bx + nx * 0.9, by + ny * 0.9), T(mx + nx * 1.08, my + ny * 1.08), T(fx + nx, fy + ny)]
        out.append(shape(fpts, c, w * 0.85, sd, 0.6))
        # nail: short, dark, stops at the tip
        nx0, ny0 = bx - math.cos(a2) * 9, by - math.sin(a2) * 9
        out.append(fill([T(nx0 - nx * 0.5, ny0 - ny * 0.5), T(bx - nx * 0.45 + math.cos(a2) * 1, by - ny * 0.45 + math.sin(a2) * 1),
                         T(bx + nx * 0.45 + math.cos(a2) * 1, by + ny * 0.45 + math.sin(a2) * 1), T(nx0 + nx * 0.5, ny0 + ny * 0.5)], pal["nail"], sd, 0.2))
        out.append(fine([T(mx - nx * 0.6, my - ny * 0.6), T(mx + nx * 0.6, my + ny * 0.6)], 2.6, sd))
        out.append(fine([T(fx - nx * 0.4 + math.cos(a2) * 4, fy - ny * 0.4 + math.sin(a2) * 4), T(fx + nx * 0.5 + math.cos(a2) * 3, fy + ny * 0.5 + math.sin(a2) * 3)], 2.4, sd))
        if ring and i == ring:
            out.append(shape([T(fx - nx * 1.1 + math.cos(a2) * 8, fy - ny * 1.1 + math.sin(a2) * 8), T(fx + nx * 1.1 + math.cos(a2) * 8, fy + ny * 1.1 + math.sin(a2) * 8),
                              T(fx + nx * 1.1 + math.cos(a2) * 14, fy + ny * 1.1 + math.sin(a2) * 14), T(fx - nx * 1.1 + math.cos(a2) * 14, fy - ny * 1.1 + math.sin(a2) * 14)], pal["gold"], 3, sd, 0.2, 1))
    # thumb
    tb = [T(-26, 4), T(-46, -8), T(-58, -26), T(-50, -32), T(-36, -20), T(-22, -12)]
    out.append(shape(tb, c, w * 0.85, sd, 0.6))
    out.append(fill([T(-56, -27), T(-51, -31), T(-47, -27), T(-52, -23)], pal["nail"], sd, 0.2))
    for kx in (-14, 2, 18):
        out.append(fine([T(kx - 4, -30), T(kx, -33), T(kx + 4, -30)], 2.4, sd))
    return "".join(out)


# ---------------------------------------------------------------- rasterise
def svg(w, h, body, defs=""):
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}"><defs>{defs}</defs>{body}</svg>'


def render(svg_text, out_png=None):
    fd, sp = tempfile.mkstemp(suffix=".svg")
    os.write(fd, svg_text.encode()); os.close(fd)
    op = out_png or sp[:-4] + ".png"
    subprocess.run(["rsvg-convert", "-o", op, sp], check=True)
    os.remove(sp)
    im = Image.open(op).convert("RGBA")
    im.load()
    if not out_png:
        os.remove(op)
    return im


class Layer:
    """A rasterised part with a pivot in its own pixel space. scale: drawing px -> world px."""
    def __init__(self, img, pivot, scale=0.5):
        self.img, self.pivot, self.scale = img, pivot, scale


def mat(a=1, b=0, c=0, d=0, e=1, f=0):
    return np.array([[a, b, c], [d, e, f], [0, 0, 1]], float)


def T(x, y): return mat(1, 0, x, 0, 1, y)
def S(s, sy=None): return mat(s, 0, 0, 0, sy if sy is not None else s, 0)
def R(a): return mat(math.cos(a), -math.sin(a), 0, math.sin(a), math.cos(a), 0)


def place(canvas, layer, M, alpha=1.0):
    """Draw layer onto canvas; M maps layer px -> screen px."""
    inv = np.linalg.inv(M)
    img = layer.img if isinstance(layer, Layer) else layer
    # bounding box of the transformed image
    w, h = img.size
    cs = np.array([[0, 0, 1], [w, 0, 1], [0, h, 1], [w, h, 1]], float).T
    sc = M @ cs
    x0, y0 = max(0, int(sc[0].min()) - 2), max(0, int(sc[1].min()) - 2)
    x1, y1 = min(canvas.width, int(sc[0].max()) + 3), min(canvas.height, int(sc[1].max()) + 3)
    if x1 <= x0 or y1 <= y0:
        return
    sub = inv @ T(x0, y0)
    tile = img.transform((x1 - x0, y1 - y0), Image.AFFINE, (sub[0, 0], sub[0, 1], sub[0, 2], sub[1, 0], sub[1, 1], sub[1, 2]), resample=Image.BICUBIC)
    if alpha < 1:
        a = tile.getchannel("A").point(lambda v: int(v * alpha))
        tile.putalpha(a)
    canvas.alpha_composite(tile, (x0, y0))


# ---------------------------------------------------------------- springs and easing
def spring(t, t0, dur=0.35, over=0.18):
    """0 -> 1 snap with one overshoot (pose changes snap in one frame and overshoot)."""
    if t <= t0:
        return 0.0
    x = (t - t0) / dur
    if x >= 1.6:
        return 1.0
    return 1 - math.exp(-6 * x) * math.cos(9 * x) * (1 + over)


def ease(x):
    x = min(1, max(0, x))
    return x * x * (3 - 2 * x)


# ---------------------------------------------------------------- old-cartoon finish
_rng = np.random.default_rng(7)
_noise_cache = {}


def _lowfreq(seed, shape, scale=90):
    g = np.random.default_rng(seed)
    small = g.random((shape[0] // scale + 3, shape[1] // scale + 3)).astype(np.float32)
    im = Image.fromarray((small * 255).astype(np.uint8)).resize((shape[1] + scale * 2, shape[0] + scale * 2), Image.BICUBIC)
    return np.asarray(im, np.float32) / 255.0


def finish(img, frame):
    """Soften ink ~1px, unsharp r5 60%, slow mottling, chroma blur + 2px off-register,
    gentle bloom, warm tone, lifted brown blacks, vignette, fine luminance grain."""
    im = img.convert("RGB").filter(ImageFilter.GaussianBlur(0.9))
    im = im.filter(ImageFilter.UnsharpMask(radius=5, percent=60, threshold=0))
    a = np.asarray(im, np.float32) / 255.0
    h, w, _ = a.shape
    # mottling (slow drift)
    key = (h, w)
    if key not in _noise_cache:
        _noise_cache[key] = _lowfreq(3, (h, w))
    big = _noise_cache[key]
    ox, oy = int(40 + 30 * math.sin(frame / 90)), int(40 + 30 * math.cos(frame / 110))
    mot = big[oy:oy + h, ox:ox + w]
    a *= (0.965 + 0.07 * mot)[..., None]
    # luma / chroma split: blur chroma more, shift channels 2px off-register
    Y = 0.299 * a[..., 0] + 0.587 * a[..., 1] + 0.114 * a[..., 2]
    ch = a - Y[..., None]
    chi = Image.fromarray(np.clip((ch + 0.5) * 255, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(2.2))
    ch = np.asarray(chi, np.float32) / 255.0 - 0.5
    ch[..., 0] = np.roll(ch[..., 0], 2, axis=1)
    ch[..., 2] = np.roll(ch[..., 2], -2, axis=1)
    a = Y[..., None] + ch
    # bloom
    bl = Image.fromarray(np.clip(a * 255, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(18))
    b = np.asarray(bl, np.float32) / 255.0
    a = a + 0.12 * np.clip(b - 0.55, 0, 1)
    # warm tone, lifted blacks to deep brown
    a = a * np.array([1.03, 1.0, 0.94])
    brown = np.array([0.11, 0.06, 0.04])
    a = brown + a * (1 - brown)
    # vignette
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    d = ((xx / w - 0.5) ** 2 * 1.3 + (yy / h - 0.5) ** 2) ** 0.5
    a *= (1 - 0.28 * np.clip(d - 0.25, 0, 1) ** 1.6 * 2.2)[..., None]
    # grain in brightness only
    g = _rng.normal(0, 0.018, (h, w)).astype(np.float32)
    a = a + g[..., None]
    return Image.fromarray(np.clip(a * 255, 0, 255).astype(np.uint8))


# ---------------------------------------------------------------- captions
_font = None


def cap_font(size=92):
    global _font
    if _font is None or _font.size != size:
        _font = ImageFont.truetype(os.path.join(HERE, "fonts", "BalooChettan2.ttf"), size)
        try:
            _font.set_variation_by_axes([800])
        except Exception:
            pass
    return _font


def caption(img, text, age_frames, y=1300):
    """Bold rounded yellow (#ffe21a), dark outline, lower middle. Arrives dim for 3 frames."""
    if not text:
        return img
    f = cap_font()
    d = ImageDraw.Draw(img)
    col = (255, 226, 26) if age_frames >= 3 else (150, 130, 40)
    bb = d.textbbox((0, 0), text, font=f, stroke_width=9)
    tw = bb[2] - bb[0]
    if tw > W - 120:
        f = ImageFont.truetype(os.path.join(HERE, "fonts", "BalooChettan2.ttf"), int(92 * (W - 120) / tw))
        try: f.set_variation_by_axes([800])
        except Exception: pass
        bb = d.textbbox((0, 0), text, font=f, stroke_width=9)
        tw = bb[2] - bb[0]
    d.text(((W - tw) / 2 - bb[0], y), text, font=f, fill=col, stroke_width=9, stroke_fill=(23, 11, 8))
    return img


# ---------------------------------------------------------------- sound effects (original, made in code)
SR = 44100


def sfx(kind, dur=None, seed=1):
    g = np.random.default_rng(seed)
    if kind == "whoosh":
        n = int(0.45 * SR); t = np.arange(n) / SR
        x = g.normal(0, 1, n)
        env = np.sin(np.pi * t / t[-1]) ** 2
        # sweep: crude low-pass by moving average with shrinking window
        y = np.zeros(n)
        for i in range(0, n, 512):
            k = int(40 - 34 * i / n) + 2
            seg = np.convolve(x[max(0, i - k):i + 512], np.ones(k) / k, mode="same")[-min(512, n - i):]
            y[i:i + len(seg)] = seg
        return (y * env * 0.9).astype(np.float32)
    if kind == "sting":
        n = int(0.9 * SR); t = np.arange(n) / SR
        y = sum(np.sin(2 * np.pi * f * t) for f in (466, 554, 698, 932)) / 4
        y += 0.4 * np.sin(2 * np.pi * 233 * t)
        return (y * np.exp(-t * 3.5) * (1 - np.exp(-t * 300)) * 0.7).astype(np.float32)
    if kind == "hit":
        n = int(0.5 * SR); t = np.arange(n) / SR
        f = 90 * np.exp(-t * 9) + 40
        y = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9) + g.normal(0, 0.3, n) * np.exp(-t * 40)
        return (y * 0.9).astype(np.float32)
    if kind == "chime":
        n = int(1.4 * SR); t = np.arange(n) / SR
        y = sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t * d) for f, a, d in ((1568, 0.6, 3), (2093, 0.4, 4), (3136, 0.25, 6), (1046, 0.4, 2.5)))
        return (y * 0.55).astype(np.float32)
    if kind == "crackle":
        n = int((dur or 3) * SR)
        y = (g.random(n) > 0.9985).astype(np.float32) * g.normal(0, 0.6, n)
        y = np.convolve(y, np.exp(-np.arange(60) / 8), mode="same")
        return (y * 0.35).astype(np.float32)
    if kind == "waves":
        n = int((dur or 3) * SR); t = np.arange(n) / SR
        x = g.normal(0, 1, n)
        y = np.convolve(x, np.ones(60) / 60, mode="same")
        return (y * (0.55 + 0.45 * np.sin(2 * np.pi * t / 2.6)) * 0.5).astype(np.float32)
    if kind == "cannon":
        n = int(1.2 * SR); t = np.arange(n) / SR
        y = np.convolve(g.normal(0, 1, n), np.ones(30) / 30, mode="same") * np.exp(-t * 4) * 2
        y += np.sin(2 * np.pi * 50 * t) * np.exp(-t * 6)
        return (y * 0.6).astype(np.float32)
    raise ValueError(kind)


def mix_audio(total_s, voice_wav, events, out_wav, voice_gain=1.0, sfx_gain=0.35):
    import wave
    n = int(total_s * SR)
    mix = np.zeros(n, np.float32)
    if voice_wav:
        with wave.open(voice_wav) as wf:
            v = np.frombuffer(wf.readframes(wf.getnframes()), np.int16).astype(np.float32) / 32768
            if wf.getnchannels() == 2:
                v = v.reshape(-1, 2).mean(1)
            if wf.getframerate() != SR:
                idx = np.linspace(0, len(v) - 1, int(len(v) * SR / wf.getframerate()))
                v = np.interp(idx, np.arange(len(v)), v)
        mix[:min(n, len(v))] += v[:n] * voice_gain
    for t0, kind, gain, kw in events:
        s = sfx(kind, **kw) * gain * sfx_gain
        i = int(t0 * SR)
        if i < n:
            mix[i:i + len(s)] += s[:n - i]
    mix = mix / max(1.0, np.abs(mix).max() / 0.95)
    with wave.open(out_wav, "w") as wf:
        wf.setnchannels(1); wf.setsampwidth(2); wf.setframerate(SR)
        wf.writeframes((mix * 32767).astype(np.int16).tobytes())
