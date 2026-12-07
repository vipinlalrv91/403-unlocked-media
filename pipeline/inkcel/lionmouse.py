"""Kadha Petti moral story (inkcel): Simhavum Eliyum (Lion and the Mouse, Aesop, public domain), retold.
Original cast drawn in code with inkcel/kit.py: a big sleepy lion and a tiny brave mouse. Set: Kerala forest clearing."""
import math, os, sys
import numpy as np
from PIL import Image, ImageFilter
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *  # noqa

# ---------------- locked palette (same 5 colours as the approved inkcel test)
PAL = dict(
    blue="#2c46a8", blue_dk="#1d2f78", blue_lt="#8f9fe0",
    skin="#ee7d62", skin_dk="#c4553f", skin_lt="#f7ad92",
    pale="#ddd3f2", pale_dk="#b3a8d8",
    gold="#dca42a", gold_dk="#a8741a",
    red="#b52b24", red_dk="#7c1a16",
)
PAL.update(lip="#7c1a16", tongue="#b52b24", gum="#e2786a", teeth=PAL["pale"], nail="#4d140a")
LPAL = dict(PAL, skin=PAL["gold"], skin_dk=PAL["gold_dk"], skin_lt="#f0c860")   # lion: eyelids in fur colour
MPAL = dict(PAL, skin=PAL["pale"], skin_dk=PAL["pale_dk"], lip=PAL["skin_dk"])  # mouse
GREEN, GREEN_DK = "#3f7a3a", "#2a5428"
SKY = "#bcc8f0"


class Part:
    def __init__(self, name, fn, box, k=1.0):
        x0, y0, x1, y1 = box
        body = fn(Seed(name))
        w, h = int((x1 - x0) * k), int((y1 - y0) * k)
        self.img = render(svg(w, h, f'<g transform="scale({k}) translate({-x0},{-y0})">{body}</g>'))
        self.pivot = (-x0 * k, -y0 * k)
        self.k = k

    def M(self):
        return T(-self.pivot[0], -self.pivot[1]) if self.k == 1 else S(1 / self.k) @ T(-self.pivot[0], -self.pivot[1])


def put(canvas, part, M, alpha=1.0):
    place(canvas, part.img, M @ part.M(), alpha)


def spiky(cx, cy, rx, ry, n, depth, sd):
    pts = []
    for i in range(n * 2):
        a = math.pi * i / n
        k = 1 if i % 2 == 0 else 1 - depth * (0.8 + 0.4 * sd.u(0, 1))
        pts.append((cx + math.cos(a) * rx * k, cy + math.sin(a) * ry * k))
    return pts


# ================================================================ LION (lying down, facing left)
def lion_body(sd0):
    o = []
    sd = lambda n: Seed(f"lb_{n}")
    # tail with red tuft (behind)
    o.append(ink([(300, -90), (390, -60), (450, -120), (470, -200)], 16, sd("tail"), color=PAL["gold_dk"], taper=(0.1, 0.5)))
    o.append(shape(spiky(478, -222, 42, 48, 7, 0.35, sd("tuft")), PAL["red"], 6, sd("tuftp")))
    # far foreleg (behind body)
    o.append(shape([(-150, -120), (-90, -110), (-260, -20), (-330, -10), (-330, -50)], PAL["gold_dk"], 7, sd("farleg")))
    o.append(shape(ellipse_pts(-345, -30, 52, 30, 10, sd("farpaw"), 0.05), PAL["gold_dk"], 6, sd("farpawp")))
    # body mass: long and round
    body = [(-230, -250), (-60, -300), (150, -300), (300, -250), (350, -140), (330, -30), (220, 0), (-120, 0), (-250, -60), (-280, -160)]
    o.append(shape(body, PAL["gold"], 10, sd("body")))
    o.append(fill([(120, -300), (300, -250), (350, -140), (330, -30), (220, 0), (160, -120)], PAL["gold_dk"], sd("bodysh"), 0.5))
    o.append(fill(ellipse_pts(-20, -230, 110, 40, 10, sd("bodylt"), 0.08), "#f0c860", sd("bl"), 0.5))
    # haunch + back paw
    o.append(ink([(150, -230), (240, -200), (280, -110), (250, -20)], 7, sd("haunch")))
    o.append(shape(ellipse_pts(180, -12, 70, 26, 10, sd("bpaw"), 0.05), PAL["gold"], 7, sd("bpawp")))
    for i in range(3):
        o.append(fine([(140 + i * 26, -26), (146 + i * 26, -2)], 3, sd(f"bt{i}")))
    # belly line + fur ticks
    o.append(ink([(-200, -40), (0, -8), (200, -10)], 5, sd("belly"), color=FINE, alpha=0.7))
    o.append(ticks((60, -180, 220, 70), 40, 10, 3, sd("fur"), angle=1.2, color=PAL["gold_dk"]))
    o.append(dots((0, -120, 200, 60), 18, 2.2, sd("furd"), color=FINE, alpha=0.5))
    return "".join(o)


def lion_leg(sd0):
    """Near foreleg; pivot = shoulder (0,0). At angle 0 the paw rests on the ground (y=+150)."""
    sd = lambda n: Seed(f"ll_{n}")
    o = []
    o.append(shape([(-40, -30), (45, -10), (-150, 140), (-230, 148), (-230, 100)], PAL["gold"], 8, sd("leg")))
    o.append(fill([(10, -20), (45, -10), (-150, 140), (-180, 144), (-60, 40)], PAL["gold_dk"], sd("legsh"), 0.5))
    o.append(shape(ellipse_pts(-245, 128, 66, 34, 12, sd("paw"), 0.05), PAL["gold"], 8, sd("pawp")))
    for i in range(3):
        o.append(fine([(-292 + i * 26, 112), (-286 + i * 26, 150)], 3.2, sd(f"toe{i}")))
    return "".join(o)


def lion_head(expr, m=0.0):
    """Pivot at the neck (0,0). expr: sleep | neutral | shock | angry | joy | smile. m = mouth open 0..1 (talking)."""
    def fn(sd0):
        sd = lambda n: Seed(f"lh_{n}")
        o = []
        # mane: big spiky mass in dark gold, with ticks
        o.append(shape(spiky(20, -200, 255, 245, 14, 0.18, sd("mane")), PAL["gold_dk"], 9, sd("manep")))
        o.append(shape(spiky(10, -205, 215, 205, 12, 0.14, sd("mane2")), "#c98a22", 7, sd("mane2p")))
        o.append(ticks((20, -200, 200, 190), 70, 16, 3.5, sd("manet"), angle=None, color=PAL["red_dk"], alpha=0.8))
        # ears
        for i, ex in enumerate((-120, 110)):
            o.append(shape(ellipse_pts(ex, -360, 42, 40, 10, sd(f"ear{i}"), 0.05), PAL["gold"], 7, sd(f"earp{i}")))
            o.append(fill(ellipse_pts(ex, -354, 22, 20, 8, sd(f"eari{i}"), 0.05), PAL["skin_lt"], sd(f"earf{i}"), 0.5))
        # face
        face = ellipse_pts(-15, -205, 165, 158, 16, sd("face"), 0.04)
        o.append(shape(face, PAL["gold"], 9, sd("facep")))
        o.append(fill([(60, -350), (140, -280), (150, -180), (110, -90), (60, -60), (90, -200)], PAL["gold_dk"], sd("facesh"), 0.5))
        o.append(fill(ellipse_pts(-80, -300, 50, 24, 8, sd("facelt"), 0.1), "#f0c860", sd("fl"), 0.5))
        # eyes + brows
        st = {"sleep": "blink", "neutral": "neutral", "shock": "shock", "angry": "anger", "joy": "smug", "smile": "smug", "blink": "blink"}[expr]
        if expr == "joy":
            for ex in (-95, 25):   # happy closed arcs
                o.append(ink([(ex - 24, -222), (ex, -240), (ex + 24, -222)], 8, sd(f"je{ex}")))
        else:
            o.append(eye(-95, -228, 22, st, sd("eyeL"), LPAL, look=(-0.5, 0)))
            o.append(eye(25, -228, 20, st, sd("eyeR"), LPAL, look=(-0.5, 0)))
        bst = {"sleep": "neutral", "joy": "smug", "smile": "smug", "angry": "anger"}.get(expr, st)
        o.append(brow(-95, -272, 26, bst, sd("browL"), -1, color=PAL["red_dk"], w=11))
        o.append(brow(28, -270, 24, bst, sd("browR"), 1, color=PAL["red_dk"], w=10))
        # muzzle, nose
        o.append(shape(ellipse_pts(-40, -130, 95, 62, 12, sd("muz"), 0.04), "#f6e2b0", 7, sd("muzp")))
        o.append(shape([(-78, -182), (-2, -182), (-24, -150), (-40, -142), (-56, -150)], PAL["red_dk"], 6, sd("nose")))
        o.append(fill(ellipse_pts(-52, -172, 10, 5, 6, sd("nosel"), 0.1), PAL["skin_lt"], sd("nl"), 0.3))
        o.append(ink([(-40, -142), (-40, -118)], 5, sd("philtrum")))
        for side in (-1, 1):
            o.append(dots((-40 + side * 50, -122, 22, 12), 4, 3, sd(f"wd{side}"), color=INK))
            for j in range(3):
                o.append(fine([(-40 + side * 70, -126 + j * 12), (-40 + side * 150, -140 + j * 18)], 2.6, sd(f"wh{side}{j}")))
        # mouth
        mo = {"shock": 0.85, "angry": 0.55, "joy": 0.75}.get(expr, 0.0)
        mo = max(mo, m)
        sm = {"joy": 1.0, "smile": 0.8, "angry": -0.4, "shock": 0.0, "sleep": 0.3}.get(expr, 0.2)
        if mo > 0.08:
            o.append(mouth(-40, -110, 92, mo, sd("m"), LPAL, smile=sm, teeth=True))
            if expr == "angry":   # two fangs
                for fx in (-72, -8):
                    o.append(shape([(fx - 7, -108), (fx + 7, -108), (fx, -84)], PAL["pale"], 3, sd(f"fang{fx}")))
        else:
            o.append(ink([(-82, -104 - sm * 8), (-60, -98), (-40, -112), (-20, -98), (2, -104 - sm * 8)], 6, sd("mc"), taper=(0.15, 0.15)))
        # chin fluff
        o.append(shape(spiky(-30, -62, 60, 26, 6, 0.4, sd("chin")), "#c98a22", 5, sd("chinp")))
        return "".join(o)
    return fn


# ================================================================ MOUSE (side view, facing right; pivot at the feet)
def mouse(pose, expr="neutral", m=0.0, step=0):
    def fn(sd0):
        sd = lambda n: Seed(f"ms_{pose}_{n}")
        o = []
        up = pose == "plead"
        # tail
        o.append(ink([(-60, -40), (-130, -20), (-190, -50), (-230, -20)], 9, sd("tail"), color=PAL["skin_dk"], taper=(0.1, 0.7)))
        # feet
        if pose == "run":
            ph = step % 2
            for i, (fx, fy) in enumerate((((-30, 0), (40, -18)) if ph else ((-10, -18), (30, 0)))):
                o.append(shape(ellipse_pts(fx, fy, 22, 10, 8, sd(f"ft{i}{ph}"), 0.05), PAL["skin"], 5, sd(f"ftp{i}{ph}")))
        else:
            for i, fx in enumerate((-20, 30)):
                o.append(shape(ellipse_pts(fx, -4, 24, 10, 8, sd(f"ft{i}"), 0.05), PAL["skin"], 5, sd(f"ftp{i}")))
        # body
        if up:
            body = ellipse_pts(0, -95, 62, 90, 14, sd("body"), 0.03)
        else:
            body = ellipse_pts(0, -62, 82, 56, 14, sd("body"), 0.03)
        o.append(shape(body, PAL["pale"], 8, sd("bodyp")))
        o.append(fill(ellipse_pts(-25 if not up else 0, -40 if not up else -60, 50, 30, 10, sd("bsh"), 0.05), PAL["pale_dk"], sd("bshf"), 0.5))
        o.append(fill(ellipse_pts(25 if not up else 10, -70 if not up else -100, 30, 40 if up else 22, 10, sd("belly"), 0.05), "#f2ecfb", sd("bellyf"), 0.5))
        o.append(ticks((-20, -70 if not up else -110, 40, 26), 12, 8, 2.6, sd("fur"), angle=1.0, color=PAL["pale_dk"]))
        hx, hy = (70, -115) if not up else (20, -205)
        # ear (big, round)
        o.append(shape(ellipse_pts(hx - 30, hy - 60, 46, 50, 12, sd("ear"), 0.04), PAL["pale"], 7, sd("earp")))
        o.append(fill(ellipse_pts(hx - 28, hy - 56, 28, 32, 10, sd("eari"), 0.04), PAL["skin_lt"], sd("earf"), 0.5))
        # head (pointed snout to the right)
        head = [(hx - 50, hy - 30), (hx - 10, hy - 52), (hx + 40, hy - 30), (hx + 82, hy + 4), (hx + 40, hy + 30), (hx - 20, hy + 40), (hx - 52, hy + 10)]
        o.append(shape(head, PAL["pale"], 8, sd("head")))
        o.append(fill([(hx - 10, hy + 10), (hx + 40, hy + 30), (hx - 20, hy + 40), (hx - 52, hy + 10)], PAL["pale_dk"], sd("hsh"), 0.5))
        # nose + whiskers
        o.append(shape(ellipse_pts(hx + 82, hy + 2, 11, 10, 8, sd("nose"), 0.05), PAL["skin_dk"], 4, sd("nosep")))
        for j in range(3):
            o.append(fine([(hx + 60, hy + 4 + j * 6), (hx + 120, hy - 12 + j * 14)], 2.4, sd(f"wh{j}")))
        # eye
        st = {"fear": "fear", "shock": "shock", "happy": "smug", "neutral": "neutral", "blink": "blink"}[expr]
        o.append(eye(hx + 12, hy - 12, 13, st, sd("eye"), MPAL, look=(0.6, 0), lash_w=5))
        if expr == "fear":
            o.append(brow(hx + 12, hy - 38, 14, "fear", sd("brow"), 1, w=5))
            o.append(shape([(hx + 4, hy + 4), (hx + 12, hy + 26), (hx - 2, hy + 24)], "#bfe3ff", 2.4, sd("tear")))
        # mouth
        if m > 0.08 or expr == "happy":
            o.append(mouth(hx + 50, hy + 18, 26, max(m, 0.3 if expr == "happy" else 0), sd("m"), MPAL, smile=0.8 if expr == "happy" else -0.2, teeth=False, w=4))
        else:
            o.append(ink([(hx + 38, hy + 20), (hx + 52, hy + 24), (hx + 64, hy + 18)], 4, sd("mc")))
        # arms
        if up:
            # paws pressed together at the chest (pleading)
            o.append(shape([(-30, -150), (40, -140), (70, -120), (46, -104), (-20, -118)], PAL["pale"], 6, sd("arm")))
            o.append(shape(ellipse_pts(70, -126, 16, 20, 8, sd("pw"), 0.05), PAL["skin"], 4, sd("pwp")))
            o.append(shape(ellipse_pts(82, -118, 14, 18, 8, sd("pw2"), 0.05), PAL["skin"], 4, sd("pw2p")))
        else:
            o.append(shape(ellipse_pts(70, -40, 16, 12, 8, sd("pw"), 0.05), PAL["skin"], 4, sd("pwp")))
        return "".join(o)
    return fn


# ================================================================ sets
def set_layers_forest():
    """Kerala forest clearing by day: sky / distant hills + trees / grass clearing + big tree / foreground. World 1500x2400."""
    Wd, Hd = 1500, 2400
    L = {}
    sky = f'<rect width="{Wd}" height="{Hd}" fill="{SKY}"/>'
    sky += f'<circle cx="300" cy="420" r="120" fill="#fff4dc" fill-opacity="0.55"/><circle cx="300" cy="420" r="70" fill="#fff6e4"/>'
    for i in range(5):
        cx, cy = 250 + i * 300, 280 + (i % 2) * 150
        sky += fill(ellipse_pts(cx, cy, 150, 44, 12, Seed(f"cl{i}"), 0.15), "#e7e2f6", Seed(f"clf{i}"), 3)
        sky += fine([(cx - 110, cy + 28), (cx + 110, cy + 32)], 3, Seed(f"clo{i}"))
    L["sky"] = (sky, 0.3)
    back = f'<path d="M0,1250 Q300,1000 650,1180 T1500,1100 L1500,1900 L0,1900 Z" fill="{PAL["blue_lt"]}"/>'
    back += ink([(0, 1250), (300, 1050), (650, 1180), (1000, 1120), (1500, 1100)], 5, Seed("hill"), color=PAL["blue_dk"], alpha=0.7)
    for k in range(9):
        x = 60 + k * 175 + (k % 2) * 40
        h = 420 + (k % 3) * 110
        back += shape([(x - 14, 1500), (x + 14, 1500), (x + 10, 1500 - h * 0.6), (x - 10, 1500 - h * 0.6)], PAL["blue_dk"], 4, Seed(f"bt{k}"))
        back += shape(spiky(x, 1500 - h * 0.75, 120, 130, 9, 0.15, Seed(f"bc{k}")), PAL["blue"], 5, Seed(f"bcp{k}"))
        back += dash_row((x - 80, 1500 - h * 0.7), (x + 80, 1500 - h * 0.78), 22, 12, 3, Seed(f"bcd{k}"), color=PAL["blue_dk"])
    L["back"] = (back, 0.55)
    mid = f'<path d="M0,1560 Q500,1500 900,1540 T1500,1520 L1500,{Hd} L0,{Hd} Z" fill="{GREEN}"/>'
    mid += f'<path d="M0,1900 L800,1620 L1500,1700 L1500,{Hd} L0,{Hd} Z" fill="{GREEN_DK}" fill-opacity="0.8"/>'
    mid += ink([(0, 1560), (500, 1505), (900, 1540), (1500, 1520)], 7, Seed("ground"))
    mid += ticks((750, 1950, 700, 330), 130, 12, 3, Seed("grass"), angle=1.4, color=GREEN_DK)
    mid += dots((750, 1950, 700, 330), 40, 2.4, Seed("grd"), color=FINE, alpha=0.5)
    # big tree on the right (trunk + roots + canopy)
    tx = 1260
    mid += shape([(tx - 90, 1600), (tx + 90, 1600), (tx + 60, 900), (tx + 110, 560), (tx - 60, 560), (tx - 40, 900)], "#8a5232", 9, Seed("trunk"))
    mid += fill([(tx + 20, 1600), (tx + 90, 1600), (tx + 60, 900), (tx + 110, 560), (tx + 40, 560), (tx + 30, 900)], "#5e3420", Seed("trunksh"), 0.5)
    for r in range(16):
        y = 1580 - r * 64
        mid += ink([(tx - 50 + (r % 3) * 10, y), (tx - 10 + (r % 3) * 10, y - 10)], 3.5, Seed(f"bark{r}"))
    for s in (-1, 1):
        mid += shape([(tx + s * 40, 1560), (tx + s * 160, 1620), (tx + s * 170, 1640), (tx + s * 30, 1610)], "#8a5232", 6, Seed(f"root{s}"))
    for c, (cx, cy, rx, ry) in enumerate(((1250, 520, 330, 220), (1050, 620, 230, 160), (1420, 650, 200, 160))):
        mid += shape(spiky(cx, cy, rx, ry, 12, 0.12, Seed(f"can{c}")), GREEN, 8, Seed(f"canp{c}"))
        mid += fill(ellipse_pts(cx + rx * 0.3, cy + ry * 0.3, rx * 0.6, ry * 0.5, 10, Seed(f"cansh{c}"), 0.1), GREEN_DK, Seed(f"cs{c}"), 0.5)
        mid += dash_row((cx - rx * 0.7, cy), (cx + rx * 0.6, cy - ry * 0.2), 24, 14, 3, Seed(f"cand{c}"), color=GREEN_DK)
    # flowers + a rock on the left
    for i in range(14):
        fx, fy = 80 + (i * 113) % 1100, 1640 + (i * 71) % 300
        mid += f'<circle cx="{fx}" cy="{fy}" r="9" fill="{PAL["red"] if i % 2 else PAL["gold"]}"/>'
    mid += shape([(120, 1640), (260, 1600), (330, 1650), (300, 1700), (130, 1705)], "#8f86b8", 8, Seed("rock"))
    mid += fill([(230, 1610), (330, 1650), (300, 1700), (220, 1700)], "#6c6494", Seed("rocksh"), 0.5)
    L["mid"] = (mid, 1.0)
    fore = ""
    for i in range(7):
        x = 20 + i * 240
        fore += shape([(x, 2400), (x + 30, 2180), (x + 55, 2290), (x + 85, 2150), (x + 110, 2400)], GREEN_DK, 6, Seed(f"fg{i}"))
    L["fore"] = (fore, 1.3)
    return L, (Wd, Hd)


class SetL:
    def __init__(self, name, layers, size, k=1.4):
        self.layers = {}
        Wd, Hd = size
        for nm, (body, depth) in layers.items():
            img = render(svg(int(Wd * k), int(Hd * k), f'<g transform="scale({k})">{body}</g>'))
            self.layers[nm] = (img, depth, img.filter(ImageFilter.GaussianBlur(9)))
        self.k = k
        self.size = size


def cam_M(cx, cy, zoom, rot=0.0, depth=1.0, wc=(750, 1200)):
    px = wc[0] + (cx - wc[0]) * depth
    py = wc[1] + (cy - wc[1]) * depth
    z = 1 + (zoom - 1) * depth
    return T(W / 2, H / 2) @ R(rot) @ S(z) @ T(-px, -py)


def draw_set(canvas, st, cam, blur=False, order=("sky", "back", "mid")):
    for nm in order:
        if nm in st.layers:
            img, depth, bimg = st.layers[nm]
            place(canvas, bimg if blur else img, cam_M(*cam, depth=depth) @ S(1 / st.k))


def clamp_cam(cx, cy, zoom, size):
    Wd, Hd = size
    hw, hh = W / 2 / zoom, H / 2 / zoom
    return min(max(cx, hw), Wd - hw), min(max(cy, hh), Hd - hh), zoom
