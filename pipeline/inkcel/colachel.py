"""10 s test: Battle of Colachel, 1741. Original cast drawn in code with inkcel/kit.py.
Cast: Marthanda Varma (huge, giant moustache, gold cap), Eustachius De Lannoy (thin, hooked nose, tricorn),
a short Travancore soldier (extra). Sets: Colachel shore (day), palace hall (interior, window shaft)."""
import json, math, os, subprocess, sys
import numpy as np
from PIL import Image, ImageFilter
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *  # noqa

OUT = sys.argv[1] if len(sys.argv) > 1 else "/tmp/inkcel"
os.makedirs(OUT, exist_ok=True)

# ---------------- locked palette (5 colours + their shade/light tones)
PAL = dict(
    blue="#2c46a8", blue_dk="#1d2f78", blue_lt="#8f9fe0",
    skin="#ee7d62", skin_dk="#c4553f", skin_lt="#f7ad92",
    pale="#ddd3f2", pale_dk="#b3a8d8",
    gold="#dca42a", gold_dk="#a8741a",
    red="#b52b24", red_dk="#7c1a16",
)
PAL.update(lip="#c4553f", tongue="#b52b24", gum="#e2786a", teeth=PAL["pale"], nail="#4d140a")
SKY = "#bcc8f0"; SEA = PAL["blue"]; SAND = "#f4b89a"; SAND_SH = "#8d86cf"


# ================================================================ parts
class Part:
    def __init__(self, name, fn, box, k=1.0):
        x0, y0, x1, y1 = box
        sd = Seed(name)
        body = fn(sd)
        w, h = int((x1 - x0) * k), int((y1 - y0) * k)
        txt = svg(w, h, f'<g transform="scale({k}) translate({-x0},{-y0})">{body}</g>')
        self.img = render(txt)
        self.pivot = (-x0 * k, -y0 * k)
        self.k = k

    def M(self):
        return T(-self.pivot[0], -self.pivot[1]) if self.k == 1 else S(1 / self.k) @ T(-self.pivot[0], -self.pivot[1])


def put(canvas, part, M, alpha=1.0):
    place(canvas, part.img, M @ part.M(), alpha)


# ---------------- DE LANNOY (thin, tall, huge hooked nose, tricorn)
def dl_body(sd):
    o = []
    # legs: pale stockings, dark shoes with gold buckles
    for side in (-1, 1):
        x = side * 55
        o.append(shape([(x - 28, 300), (x + 28, 300), (x + 24, 600), (x - 22, 600)], PAL["pale"], 7, Seed(f"dl_leg{side}")))
        o.append(shape([(x - 34, 590), (x + 40, 590), (x + 60 * (1 if side > 0 else 0.5), 628), (x - 40, 630)], "#2a1410", 7, Seed(f"dl_shoe{side}")))
        o.append(shape([(x - 10, 594), (x + 12, 594), (x + 12, 608), (x - 10, 608)], PAL["gold"], 3, Seed(f"dl_buckle{side}")))
    coat = [(-112, -560), (112, -560), (150, -300), (175, 340), (40, 360), (0, 250), (-40, 360), (-178, 340), (-150, -300)]
    o.append(shape(coat, PAL["blue"], 9, Seed("dl_coat")))
    # hard diagonal shade on the right half
    o.append(fill([(30, -560), (112, -560), (150, -300), (175, 340), (40, 360), (70, -100)], PAL["blue_dk"], Seed("dl_coatsh"), 0.5))
    # lapels and trim
    for side in (-1, 1):
        o.append(shape([(side * 18, -540), (side * 85, -545), (side * 60, -250), (side * 8, -120)], PAL["gold"], 6, Seed(f"dl_lap{side}")))
        o.append(dash_row((side * 150, -280), (side * 172, 320), 14, 8, 3, Seed(f"dl_trim{side}"), color=PAL["gold_dk"]))
    for i in range(6):
        o.append(medallion(-4, -480 + i * 70, 11, Seed(f"dl_btn{i}"), PAL["gold"], 3))
    # sash
    o.append(shape([(-150, -40), (150, -110), (152, -60), (-148, 10)], PAL["red"], 7, Seed("dl_sash")))
    o.append(ticks((0, -40, 130, 20), 14, 10, 3, Seed("dl_sasht"), angle=1.2, color=PAL["red_dk"]))
    # wool texture: dash rows on the coat
    for r in range(9):
        y = -420 + r * 85
        o.append(dash_row((-130 + (r % 2) * 10, y), (-30, y + 6), 16, 7, 3, Seed(f"dl_w{r}"), angle_off=1.1))
    # cravat
    o.append(shape([(-46, -585), (46, -585), (36, -520), (12, -470), (-12, -472), (-36, -520)], PAL["pale"], 6, Seed("dl_crav")))
    o.append(fine([(-20, -560), (-8, -500)], 3, Seed("dl_cf1"))); o.append(fine([(18, -555), (6, -495)], 3, Seed("dl_cf2")))
    return "".join(o)


def dl_head(expr):
    def fn(sd0):
        sd = lambda n: Seed(f"dl_h_{n}")
        o = []
        jaw = {"shock": 46, "fear": 18, "joy": 22}.get(expr, 0)
        hat_lift = {"shock": -40, "fear": -12}.get(expr, 0)
        # queue + wig at the back
        o.append(shape([(70, -260), (125, -200), (135, -90), (110, -40), (80, -120), (60, -200)], PAL["pale"], 7, sd("wigb")))
        o.append(shape([(110, -60), (150, -10), (168, 70), (140, 90), (118, 20)], PAL["pale"], 6, sd("queue")))
        o.append(shape([(108, -70), (140, -78), (138, -40), (112, -36)], PAL["red"], 5, sd("ribbon")))
        # head mass: long, narrow, lumpy
        head = [(-70, -330), (20, -345), (85, -300), (100, -200), (95, -110), (70, -40), (20, -10 + jaw), (-35, -15 + jaw), (-70, -60), (-90, -150), (-95, -250)]
        o.append(shape(head, PAL["skin"], 8, sd("head")))
        o.append(fill([(40, -330), (85, -300), (100, -200), (95, -110), (70, -40), (35, -20 + jaw), (55, -150)], PAL["skin_dk"], sd("headsh"), 0.5))
        o.append(fill(ellipse_pts(-40, -280, 30, 18, 8, sd("brow_lt"), 0.1), PAL["skin_lt"], sd("bl"), 0.5))
        # ear
        o.append(shape([(60, -205), (88, -215), (96, -170), (80, -140), (62, -150)], PAL["skin_dk"], 6, sd("ear")))
        o.append(fine([(74, -195), (84, -175), (76, -158)], 3, sd("earf")))
        # wig curls at side (barbed edges)
        o.append(shape([(55, -300), (100, -290), (115, -240), (104, -230), (112, -205), (96, -200), (100, -175), (70, -190), (60, -240)], PAL["pale"], 6, sd("curl")))
        o.append(dash_row((70, -280), (95, -215), 10, 7, 3, sd("curld")))
        # eyes crowded near the nose
        st = {"neutral": "neutral", "blink": "blink", "shock": "shock", "fear": "fear", "joy": "smug"}[expr]
        o.append(eye(-46, -215, 15, st, sd("eyeL"), PAL, look=(-0.6, 0)))
        o.append(eye(10, -212, 12, st, sd("eyeR"), PAL, look=(-0.6, 0)))
        if st not in ("shock", "fear"):
            for i in range(3):
                o.append(fine([(-62, -196 + i * 7), (-46, -190 + i * 8), (-30, -196 + i * 7)], 2.6, sd(f"bag{i}")))
        bst = {"joy": "smug"}.get(expr, st)
        o.append(brow(-46, -245, 18, bst, sd("browL"), -1, w=8))
        o.append(brow(12, -242, 15, bst, sd("browR"), 1, w=7))
        # the nose: long and hooked (signature)
        nose = [(-25, -225), (-60, -190), (-120, -150), (-170, -118), (-160, -96), (-128, -92), (-80, -104), (-40, -118)]
        o.append(shape(nose, PAL["skin"], 8, sd("nose")))
        o.append(fill([(-130, -140), (-170, -118), (-160, -96), (-128, -92)], PAL["skin_lt"], sd("nosel"), 0.4))
        o.append(fill(ellipse_pts(-95, -104, 12, 6, 7, sd("nostril"), 0.1), INK, sd("nos")))
        o.append(fine([(-55, -110), (-48, -70 + jaw * 0.5)], 3, sd("fold")))
        # mouth + chin (jaw really drops)
        if expr in ("shock",):
            o.append(mouth(-35, -70 + jaw * 0.3, 56, 0.95, sd("m"), PAL))
        elif expr == "fear":
            o.append(mouth(-35, -66 + jaw * 0.3, 52, 0.45, sd("m"), PAL, smile=-0.3))
        elif expr == "joy":
            o.append(mouth(-35, -70, 64, 0.55, sd("m"), PAL, smile=1, gums=True))
        else:
            o.append(mouth(-35, -66, 48, 0, sd("m"), PAL, smile=-0.3 if expr == "neutral" else 0))
        o.append(ink([(-60, -30 + jaw), (-30, -14 + jaw), (10, -18 + jaw)], 6, sd("chin")))
        o.append(ticks((-10, -40 + jaw, 45, 14), 18, 6, 2.6, sd("stub"), angle=1.6))
        o.append(dots((-20, -160, 50, 30), 10, 1.8, sd("pores"), color=FINE, alpha=0.6))
        # tricorn hat
        hy = hat_lift
        hat = [(-150, -322 + hy), (-60, -370 + hy), (0, -430 + hy), (70, -380 + hy), (150, -330 + hy), (90, -300 + hy), (0, -318 + hy), (-90, -296 + hy)]
        o.append(shape(hat, PAL["blue"], 8, sd("hat")))
        o.append(fill([(0, -430 + hy), (70, -380 + hy), (150, -330 + hy), (90, -300 + hy), (20, -330 + hy)], PAL["blue_dk"], sd("hatsh"), 0.5))
        o.append(ink([(-148, -322 + hy), (-90, -300 + hy), (0, -320 + hy), (90, -302 + hy), (148, -330 + hy)], 9, sd("hattrim"), color=PAL["gold"]))
        o.append(medallion(-80, -340 + hy, 13, sd("cockade"), PAL["red"], 3))
        return "".join(o)
    return fn


def dl_arm(pose):
    def fn(sd0):
        sd = lambda n: Seed(f"dl_a_{pose}_{n}")
        o = []
        if pose == "down":
            sl = [(-34, -10), (34, -6), (40, 140), (30, 270), (-24, 272), (-36, 140)]
            o.append(shape(sl, PAL["blue"], 8, sd("sl")))
            o.append(shape([(-30, 255), (34, 252), (40, 290), (-34, 292)], PAL["gold"], 5, sd("cuff")))
            o.append(shape([(-26, 288), (30, 286), (24, 312), (-22, 314)], PAL["pale"], 5, sd("lace")))
            o.append(hand(4, 350, 0.9, math.pi, sd("h"), PAL, lit=True, pose="grip"))
        elif pose == "up":
            sl = [(-30, 20), (30, 0), (-40, -150), (-110, -250), (-150, -218), (-80, -110)]
            o.append(shape(sl, PAL["blue"], 8, sd("sl")))
            o.append(shape([(-118, -258), (-160, -222), (-176, -244), (-136, -282)], PAL["gold"], 5, sd("cuff")))
            o.append(hand(-172, -300, 0.95, -0.7, sd("h"), PAL, lit=True, pose="open"))
        elif pose == "reach":
            sl = [(-30, -10), (32, 0), (-60, 120), (-200, 150), (-210, 104), (-80, 70)]
            o.append(shape(sl, PAL["blue"], 8, sd("sl")))
            o.append(shape([(-200, 100), (-212, 154), (-236, 156), (-226, 98)], PAL["gold"], 5, sd("cuff")))
            o.append(hand(-262, 118, 0.95, -math.pi / 2 - 0.1, sd("h"), PAL, lit=True, pose="open"))
        return "".join(o)
    return fn


# ---------------- MARTHANDA VARMA (huge, giant moustache, gold cap)
def mv_body(sd):
    o = []
    # mundu with kasavu border
    md = [(-260, -40), (260, -40), (300, 620), (-300, 620)]
    o.append(shape(md, PAL["pale"], 9, Seed("mv_mundu")))
    o.append(fill([(80, -40), (260, -40), (300, 620), (140, 620)], PAL["pale_dk"], Seed("mv_mundush"), 0.6))
    for i, y in enumerate((560, 590)):
        o.append(ink([(-298, y), (0, y + 6), (298, y)], 10, Seed(f"mv_kasavu{i}"), color=PAL["gold"]))
    o.append(shape([(-40, -30), (20, -30), (40, 560), (-30, 560)], PAL["pale"], 6, Seed("mv_fold")))
    o.append(ink([(-30, -10), (-20, 300), (-28, 540)], 3, Seed("mv_fold2"), color=FINE, alpha=0.7))
    for x in (-320, 200):
        o.append(shape([(x, 615), (x + 110, 612), (x + 120, 650), (x - 10, 652)], PAL["skin"], 7, Seed(f"mv_ft{x}")))
    # huge torso / belly
    torso = [(-230, -620), (230, -620), (300, -470), (330, -250), (300, -60), (0, 10), (-300, -60), (-330, -250), (-300, -470)]
    o.append(shape(torso, PAL["skin"], 10, Seed("mv_torso")))
    o.append(fill([(60, -620), (230, -620), (300, -470), (330, -250), (300, -60), (120, 0), (140, -300)], PAL["skin_dk"], Seed("mv_torsosh"), 0.5))
    o.append(fill(ellipse_pts(-120, -230, 70, 90, 10, Seed("mv_bellylt"), 0.05), PAL["skin_lt"], Seed("mv_bl"), 0.5))
    o.append(ink([(-200, -120), (0, -60), (200, -110)], 6, Seed("mv_bellyfold")))
    o.append(ink([(-6, -160), (4, -146), (-4, -134)], 5, Seed("mv_navel")))
    o.append(ticks((-60, -420, 120, 60), 26, 9, 2.8, Seed("mv_chest"), angle=1.4))
    # silk shawl, red with gold brocade scrolls, from the left shoulder to the right hip
    sh = [(-240, -620), (-120, -630), (240, -120), (290, -40), (170, -10), (-260, -450)]
    o.append(shape(sh, PAL["red"], 8, Seed("mv_shawl")))
    o.append(fill([(80, -350), (240, -120), (290, -40), (170, -10), (40, -250)], PAL["red_dk"], Seed("mv_shawlsh"), 0.5))
    for i in range(9):
        t = i / 8
        x, y = -190 + t * 400, -560 + t * 500
        o.append(scroll(x, y, 16, Seed(f"mv_sc{i}"), 3.2, PAL["gold"], 1 if i % 2 else -1))
    o.append(ink([(-238, -615), (240, -118)], 9, Seed("mv_shb1"), color=PAL["gold"]))
    # gold necklaces with medallions
    o.append(ink([(-130, -600), (-60, -500), (40, -490), (130, -590)], 9, Seed("mv_nk1"), color=PAL["gold"]))
    o.append(ink([(-150, -600), (-80, -440), (60, -430), (150, -590)], 7, Seed("mv_nk2"), color=PAL["gold"]))
    for i, (x, y) in enumerate(((-80, -445), (0, -430), (70, -440))):
        o.append(medallion(x, y + 12, 18, Seed(f"mv_med{i}"), PAL["gold"], 3.5))
    return "".join(o)


def mv_head(expr):
    def fn(sd0):
        sd = lambda n: Seed(f"mv_h_{n}")
        o = []
        jaw = {"joy": 40, "anger": 22}.get(expr, 0)
        # head: huge lumpy mass, jowls, double chin
        head = [(-190, -330), (-60, -400), (80, -395), (190, -320), (225, -200), (215, -90), (170, -10 + jaw), (60, 40 + jaw), (-60, 42 + jaw), (-175, -5 + jaw), (-222, -100), (-226, -220)]
        o.append(shape(head, PAL["skin"], 10, sd("head")))
        o.append(fill([(80, -395), (190, -320), (225, -200), (215, -90), (170, -10 + jaw), (90, 20 + jaw), (120, -180)], PAL["skin_dk"], sd("headsh"), 0.5))
        o.append(fill(ellipse_pts(-100, -290, 60, 26, 8, sd("brlt"), 0.1), PAL["skin_lt"], sd("brl"), 0.5))
        o.append(ink([(-120, 20 + jaw), (0, 52 + jaw), (120, 22 + jaw)], 7, sd("dchin")))
        o.append(ink([(-150, -40 + jaw * 0.6), (-110, 0 + jaw)], 6, sd("jowlL"))); o.append(ink([(150, -40 + jaw * 0.6), (110, 0 + jaw)], 6, sd("jowlR")))
        # ears + gold kadukkan
        for side in (-1, 1):
            o.append(shape([(side * 215, -230), (side * 250, -240), (side * 255, -170), (side * 225, -140)], PAL["skin_dk"], 7, sd(f"ear{side}")))
            o.append(medallion(side * 248, -130, 20, sd(f"kad{side}"), PAL["gold"], 3.5))
            o.append(sparkle(side * 242, -138, 9))
        # gold cap with jewel and plume
        cap = [(-200, -300), (-150, -420), (-40, -480), (60, -482), (160, -420), (205, -300), (100, -330), (0, -340), (-100, -332)]
        o.append(shape(cap, PAL["gold"], 9, sd("cap")))
        o.append(fill([(60, -482), (160, -420), (205, -300), (110, -330), (80, -420)], PAL["gold_dk"], sd("capsh"), 0.5))
        o.append(ink([(-198, -302), (-100, -330), (0, -340), (100, -330), (204, -302)], 9, sd("capband"), color=PAL["red_dk"]))
        for i, x in enumerate((-110, 0, 110)):
            o.append(medallion(x, -390 + abs(x) * 0.25, 20 if x else 28, sd(f"capj{i}"), PAL["red"] if x == 0 else PAL["blue"], 3.5))
        o.append(sparkle(-6, -400, 14))
        o.append(shape([(20, -480), (60, -560), (110, -600), (90, -540), (60, -480)], PAL["pale"], 6, sd("plume")))
        o.append(dash_row((40, -500), (95, -585), 9, 8, 3, sd("plumed")))
        # sandal-paste mark
        o.append(fill([(-60, -300), (60, -300), (55, -288), (-55, -288)], PAL["pale"], sd("tilak"), 0.5))
        o.append(f'<circle cx="0" cy="-294" r="8" fill="{PAL["red"]}"/>')
        # small eyes crowded in the middle, stacked bags
        st = {"neutral": "neutral", "blink": "blink", "smug": "smug", "anger": "anger", "joy": "smug"}[expr]
        o.append(eye(-58, -225, 17, st, sd("eL"), PAL, look=(0.3, 0)))
        o.append(eye(58, -225, 17, st, sd("eR"), PAL, look=(0.3, 0)))
        for side in (-1, 1):
            for i in range(3):
                o.append(fine([(side * 58 - 26, -202 + i * 9), (side * 58, -194 + i * 10), (side * 58 + 26, -202 + i * 9)], 2.8, sd(f"bag{side}{i}")))
            o.append(brow(side * 58, -262, 22, st if st != "joy" else "smug", sd(f"br{side}"), side, w=12))
        # nose: bulbous
        o.append(shape([(-24, -210), (24, -210), (44, -150), (30, -128), (-30, -128), (-44, -150)], PAL["skin"], 8, sd("nose")))
        o.append(fill(ellipse_pts(10, -160, 14, 10, 7, sd("nlt"), 0.1), PAL["skin_lt"], sd("nl"), 0.3))
        for side in (-1, 1):
            o.append(fill(ellipse_pts(side * 16, -134, 9, 5, 7, sd(f"ns{side}"), 0.1), INK, sd(f"nst{side}")))
            o.append(ink([(side * 48, -150), (side * 90, -80), (side * 110, -10 + jaw)], 6, sd(f"fold{side}")))
        o.append(dots((0, -170, 150, 80), 16, 2, sd("pores"), color=FINE, alpha=0.55))
        # mouth (below the moustache; grin wide enough to clear it)
        if expr == "joy":
            o.append(mouth(0, -78 + jaw * 0.2, 150, 0.6, sd("m"), PAL, smile=1, gums=True))
        elif expr == "anger":
            o.append(mouth(0, -72, 110, 0.45, sd("m"), PAL, smile=-0.6))
        else:
            o.append(mouth(0, -70, 90, 0, sd("m"), PAL, smile=1.0 if expr == "smug" else 0.2))
        # the moustache: solid black, barbed, curled up
        lift = {"smug": -16, "joy": -26, "anger": 8}.get(expr, 0)
        for side in (-1, 1):
            m = [(0, -132), (side * 60, -150 + lift), (side * 140, -150 + lift), (side * 205, -175 + lift), (side * 240, -215 + lift), (side * 232, -250 + lift),
                 (side * 205, -240 + lift), (side * 212, -205 + lift), (side * 180, -190 + lift), (side * 150, -100 + lift * 0.5), (side * 92, -84), (side * 40, -92), (0, -104)]
            o.append(fill(m, INK, sd(f"mo{side}"), 1.5))
            for i in range(10):
                bx = side * (30 + i * 18); by = -92 + lift * 0.6 - (i * i) * 0.55
                o.append(ink([(bx, by), (bx + side * 5, by + 14)], 5, sd(f"barb{side}{i}"), taper=(0.3, 0.6), n=3))
        return "".join(o)
    return fn


def mv_arm(pose, side):
    def fn(sd0):
        sd = lambda n: Seed(f"mv_a_{pose}_{side}_{n}")
        o = []
        if pose == "rest":
            arm = [(-55, -20), (55, -10), (70, 160), (60, 330), (-30, 340), (-60, 160)]
            o.append(shape(arm, PAL["skin"] if side > 0 else PAL["skin_dk"], 9, sd("arm")))
            o.append(shape([(-58, 60), (66, 60), (64, 92), (-60, 92)], PAL["gold"], 5, sd("vanki")))
            o.append(dash_row((-50, 76), (60, 76), 12, 6, 3, sd("vd")))
            for i in range(2):
                o.append(ink([(-34, 300 + i * 14), (14, 304 + i * 14), (60, 300 + i * 14)], 7, sd(f"bang{i}"), color=PAL["gold"]))
            o.append(hand(14, 380, 1.25, math.pi, sd("h"), PAL, lit=side > 0, pose="grip", ring=2 if side > 0 else None))
        elif pose == "offer":
            arm = [(-50, -30), (55, 20), (-60, 180), (-280, 210), (-290, 120), (-110, 100)]
            o.append(shape(arm, PAL["skin"], 9, sd("arm")))
            o.append(shape([(-80, 70), (-60, 170), (-100, 176), (-120, 80)], PAL["gold"], 5, sd("vanki")))
            o.append(ink([(-260, 120), (-262, 205)], 8, sd("bang"), color=PAL["gold"]))
            # sword held flat across the palm: gold hilt, steel blade with glint
            bl = [(-330, 130), (-760, 105), (-800, 118), (-760, 132), (-330, 152)]
            o.append(shape(bl, PAL["pale"], 6, sd("blade")))
            o.append(fine([(-340, 140), (-740, 118)], 3, sd("bladef")))
            o.append(shape([(-300, 108), (-336, 108), (-336, 176), (-300, 176)], PAL["gold"], 5, sd("guard")))
            o.append(shape([(-300, 128), (-250, 128), (-245, 156), (-300, 156)], PAL["red"], 5, sd("grip")))
            o.append(medallion(-236, 142, 15, sd("pommel"), PAL["gold"], 3))
            o.append(hand(-280, 150, 1.25, -math.pi / 2, sd("h"), PAL, lit=True, pose="grip", ring=2))
        return "".join(o)
    return fn


# ---------------- SHORT SOLDIER (extra: one drawing + a cheer pose)
def soldier(pose):
    def fn(sd0):
        sd = lambda n: Seed(f"sol_{pose}_{n}")
        o = []
        o.append(shape([(-70, 180), (70, 180), (80, 330), (-80, 330)], PAL["red"], 7, sd("cloth")))
        o.append(ticks((0, 255, 60, 50), 12, 9, 3, sd("clt"), angle=1.5, color=PAL["red_dk"]))
        for x in (-40, 40):
            o.append(shape([(x - 22, 320), (x + 22, 320), (x + 20, 440), (x - 18, 440)], PAL["skin_dk"], 6, sd(f"leg{x}")))
        o.append(shape([(-90, -30), (90, -30), (100, 100), (70, 190), (-70, 190), (-100, 100)], PAL["skin"], 8, sd("torso")))
        o.append(fill([(30, -30), (90, -30), (100, 100), (70, 190), (40, 120)], PAL["skin_dk"], sd("tsh"), 0.5))
        # head: round, topknot, big round eyes, moustache
        o.append(shape(ellipse_pts(0, -120, 92, 98, 12, sd("head"), 0.05), PAL["skin"], 8, sd("hd")))
        o.append(fill([(30, -210), (90, -150), (88, -80), (40, -30), (50, -120)], PAL["skin_dk"], sd("hsh"), 0.5))
        o.append(shape(ellipse_pts(-20, -235, 34, 26, 9, sd("knot"), 0.08), INK, 4, sd("kn")))
        o.append(eye(-30, -130, 13, "smug" if pose == "cheer" else "neutral", sd("e1"), PAL, look=(0.6, 0)))
        o.append(eye(26, -130, 13, "smug" if pose == "cheer" else "neutral", sd("e2"), PAL, look=(0.6, 0)))
        o.append(fill([(-55, -82), (0, -92), (55, -82), (30, -70), (0, -76), (-30, -70)], INK, sd("mo"), 1))
        o.append(mouth(0, -56, 50, 0.55 if pose == "cheer" else 0, sd("m"), PAL, smile=1))
        # round shield (left) and sword (right)
        o.append(shape(ellipse_pts(-120, 70, 70, 76, 12, sd("sh"), 0.03), PAL["red"], 8, sd("shd")))
        o.append(medallion(-120, 70, 24, sd("boss"), PAL["gold"], 4))
        for i in range(6):
            a = i * 1.047
            o.append(dots((-120 + math.cos(a) * 52, 70 + math.sin(a) * 56, 1, 1), 1, 5, sd(f"rv{i}"), color=PAL["gold"]))
        if pose == "cheer":
            o.append(shape([(80, -10), (120, -40), (150, -200), (120, -210), (96, -60)], PAL["skin"], 7, sd("arm")))
            o.append(shape([(140, -210), (156, -380), (176, -390), (160, -205)], PAL["pale"], 5, sd("sword")))
            o.append(hand(140, -215, 0.75, 0.1, sd("hh"), PAL, pose="fist"))
            o.append(sparkle(168, -370, 14))
        else:
            o.append(shape([(80, -10), (115, 0), (120, 150), (90, 160)], PAL["skin"], 7, sd("arm")))
            o.append(shape([(110, 160), (126, 360), (140, 360), (128, 160)], PAL["pale"], 5, sd("sword")))
            o.append(hand(112, 170, 0.75, math.pi, sd("hh"), PAL, pose="fist"))
        return "".join(o)
    return fn


# ================================================================ sets
def set_layers_shore():
    """Colachel shore by day: sky / sea + Dutch ships / sand + palms / foreground. World 1500x2400."""
    Wd, Hd = 1500, 2400
    L = {}
    sd = Seed("shore")
    sky = f'<rect width="{Wd}" height="{Hd}" fill="{SKY}"/>'
    sky += f'<circle cx="1150" cy="420" r="120" fill="#fff4dc" fill-opacity="0.55"/><circle cx="1150" cy="420" r="70" fill="#fff6e4"/>'
    for i in range(5):
        cx, cy = 250 + i * 300, 300 + (i % 2) * 140
        sky += fill(ellipse_pts(cx, cy, 160, 46, 12, Seed(f"cl{i}"), 0.15), "#e7e2f6", Seed(f"clf{i}"), 3)
        sky += fine([(cx - 120, cy + 30), (cx + 120, cy + 34)], 3, Seed(f"clo{i}"))
    L["sky"] = (sky, 0.35)
    back = f'<rect x="0" y="1000" width="{Wd}" height="900" fill="{SEA}"/>'
    back += f'<path d="M0,1000 L{Wd},1000 L{Wd},1060 L0,1100 Z" fill="{PAL["blue_lt"]}"/>'
    for r in range(12):
        y = 1060 + r * 60
        back += dash_row((40 + (r % 3) * 30, y), (Wd - 40, y + 8), 46, 18, 3, Seed(f"wave{r}"), angle_off=0.08, color=PAL["blue_dk"])
    for k, (sx, sc) in enumerate(((330, 0.9), (1050, 0.65))):
        sdk = Seed(f"ship{k}")
        def P(x, y): return (sx + x * sc, 1010 + y * sc)
        back += shape([P(-260, -40), P(260, -60), P(220, 60), P(-210, 70)], "#7a3f2a", 8, sdk)
        back += ink([P(-240, 0), P(240, -10)], 4, sdk, color=FINE, alpha=0.7)
        for j in range(5):
            back += f'<rect x="{P(-170 + j*80, 10)[0]:.0f}" y="{P(0, 10)[1]:.0f}" width="{14*sc:.0f}" height="{12*sc:.0f}" fill="{INK}"/>'
        for mx, mh in ((-110, 420), (40, 520), (170, 380)):
            back += ink([P(mx, -40), P(mx, -40 - mh)], 7, sdk)
            back += shape([P(mx - 110, -40 - mh * 0.85), P(mx + 110, -40 - mh * 0.85), P(mx + 125, -40 - mh * 0.35), P(mx - 105, -40 - mh * 0.32)], PAL["pale"], 6, sdk)
            back += fine([P(mx - 60, -40 - mh * 0.8), P(mx - 50, -40 - mh * 0.4)], 3, sdk)
        fx, fy = P(40, -560)
        for b, c in enumerate((PAL["red"], PAL["pale"], PAL["blue"])):
            back += f'<rect x="{fx:.0f}" y="{fy + b*16*sc:.0f}" width="{70*sc:.0f}" height="{16*sc:.0f}" fill="{c}"/>'
    L["back"] = (back, 0.55)
    mid = f'<path d="M0,1500 Q400,1440 800,1480 T{Wd},1460 L{Wd},{Hd} L0,{Hd} Z" fill="{SAND}"/>'
    mid += f'<path d="M0,1700 L700,1560 L1100,{Hd} L0,{Hd} Z" fill="{SAND_SH}" fill-opacity="0.85"/>'
    mid += ink([(0, 1500), (400, 1445), (800, 1482), (1500, 1462)], 7, Seed("dune"))
    mid += ticks((750, 1900, 700, 300), 90, 9, 3, Seed("sand"), angle=0.2)
    mid += dots((750, 1900, 700, 300), 60, 2.4, Seed("sandd"), color=FINE, alpha=0.6)
    for k, (px, ph) in enumerate(((140, 900), (1360, 1000))):
        sdk = Seed(f"palm{k}")
        trunk = [(px - 18, 1520), (px + 18, 1520), (px + 50, 1520 - ph * 0.5), (px + 40, 1520 - ph), (px + 10, 1520 - ph), (px + 18, 1520 - ph * 0.5)]
        mid += shape(trunk, "#8a5232", 8, sdk)
        for r in range(14):
            y = 1500 - r * ph / 14
            mid += ink([(px - 10 + r * 3, y), (px + 30 + r * 3, y - 8)], 3.5, sdk)
        tx, ty = px + 25, 1520 - ph
        for a in range(8):
            ang = -math.pi / 2 + (a - 3.5) * 0.45
            ex, ey = tx + math.cos(ang) * 300, ty + math.sin(ang) * 140 + 120
            mid += shape([(tx, ty), ((tx + ex) / 2 + math.cos(ang + 1.3) * 40, (ty + ey) / 2 - 40), (ex, ey), ((tx + ex) / 2, (ty + ey) / 2 - 8)], "#3f7a3a", 6, Seed(f"fr{k}{a}"))
            mid += dash_row((tx, ty), (ex, ey), 22, 16, 3, Seed(f"frd{k}{a}"), angle_off=1.2)
    # broken cannon and crates on the sand
    mid += shape([(980, 1640), (1240, 1600), (1250, 1650), (990, 1695)], "#3b3a4a", 8, Seed("cannon"))
    mid += shape(ellipse_pts(1030, 1700, 46, 46, 10, Seed("wheel"), 0.04), "#7a3f2a", 7, Seed("wh"))
    mid += sparkle(1210, 1612, 16)
    mid += shape([(300, 1700), (440, 1690), (446, 1800), (306, 1810)], "#a06438", 8, Seed("crate"))
    for i in range(4):
        mid += ink([(306, 1715 + i * 25), (442, 1705 + i * 25)], 3, Seed(f"cg{i}"), color=FINE, alpha=0.7)
    mid += crack(320, 1730, 90, 0.3, Seed("cr1"))
    L["mid"] = (mid, 1.0)
    fore = ""
    for i in range(6):
        x = 60 + i * 270
        fore += shape([(x, 2400), (x + 30, 2200), (x + 55, 2300), (x + 80, 2160), (x + 100, 2400)], "#3f7a3a", 6, Seed(f"grass{i}"))
    L["fore"] = (fore, 1.35)
    return L, (Wd, Hd)


def set_layers_hall():
    """Padmanabhapuram-style palace hall: carved wood, one shaft of window light, brass lamp. World 1500x2400."""
    Wd, Hd = 1500, 2400
    L = {}
    back = f'<rect width="{Wd}" height="{Hd}" fill="{PAL["blue_dk"]}"/>'
    # wooden wall panels with plank seams and grain ticks
    for i in range(8):
        x = i * 190
        back += f'<rect x="{x}" y="0" width="186" height="1500" fill="#5a3326"/>'
        back += ink([(x + 2, 0), (x + 4, 1500)], 4, Seed(f"seam{i}"))
        back += ticks((x + 93, 750, 80, 700), 40, 12, 3, Seed(f"grain{i}"), angle=1.57, color="#2e1810")
    # carved pillars
    for k, x in enumerate((180, 1320)):
        back += shape([(x - 60, 0), (x + 60, 0), (x + 60, 1560), (x - 60, 1560)], "#7a4632", 8, Seed(f"pil{k}"))
        for j in range(6):
            back += scroll(x, 160 + j * 240, 34, Seed(f"pcs{k}{j}"), 4, INK, 1 if j % 2 else -1)
    # window with shaft of light: warm patch on a cool room (hard diagonal edges)
    back += shape([(640, 260), (880, 260), (880, 700), (640, 700)], "#fff0cf", 8, Seed("win"))
    for j in range(5):
        back += ink([(640 + j * 48, 262), (640 + j * 48, 698)], 5, Seed(f"bar{j}"))
    back += f'<path d="M640,700 L880,700 L1300,1900 L700,1900 Z" fill="#f6b78f" fill-opacity="0.38"/>'
    # floor: black polished stone with course lines
    back += f'<rect x="0" y="1500" width="{Wd}" height="900" fill="#262a52"/>'
    back += masonry(0, 1520, Wd, Hd, 110, 260, Seed("floor"), 4)
    back += f'<path d="M700,1500 L1080,1500 L1300,2400 L860,2400 Z" fill="#f6b78f" fill-opacity="0.45"/>'
    # throne: gold and red behind MV
    back += shape([(560, 720), (940, 720), (980, 1560), (520, 1560)], PAL["red"], 9, Seed("throne"))
    back += shape([(540, 700), (960, 700), (930, 780), (570, 780)], PAL["gold"], 8, Seed("throneTop"))
    for j in range(4):
        back += medallion(620 + j * 85, 740, 18, Seed(f"thm{j}"), PAL["gold"], 3)
    back += dash_row((560, 820), (540, 1540), 26, 12, 3, Seed("thd"), color=PAL["gold"])
    L["back"] = (back, 0.7)
    mid = ""
    # brass nilavilakku lamp (flame drawn per frame)
    mid += shape([(1180, 1560), (1290, 1560), (1270, 1520), (1200, 1520)], PAL["gold"], 7, Seed("lbase"))
    mid += shape([(1225, 1520), (1245, 1520), (1250, 1250), (1220, 1250)], PAL["gold"], 6, Seed("lstem"))
    mid += shape([(1160, 1250), (1310, 1250), (1280, 1215), (1190, 1215)], PAL["gold"], 7, Seed("lbowl"))
    mid += shape([(1215, 1215), (1255, 1215), (1245, 1160), (1225, 1160)], PAL["gold_dk"], 5, Seed("ltop"))
    mid += sparkle(1290, 1235, 14)
    L["mid"] = (mid, 1.0)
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
    """World -> screen. Parallax: deeper layers follow the camera less."""
    px = wc[0] + (cx - wc[0]) * depth
    py = wc[1] + (cy - wc[1]) * depth
    z = 1 + (zoom - 1) * depth
    return T(W / 2, H / 2) @ R(rot) @ S(z) @ T(-px, -py)


def draw_set(canvas, st, cam, blur=False, order=("sky", "back", "mid")):
    for nm in order:
        if nm in st.layers:
            img, depth, bimg = st.layers[nm]
            place(canvas, bimg if blur else img, cam_M(*cam, depth=depth) @ S(1 / st.k))


def clamp_cam(cx, cy, zoom, size, margin=0):
    Wd, Hd = size
    hw, hh = W / 2 / zoom, H / 2 / zoom
    return min(max(cx, hw), Wd - hw), min(max(cy, hh), Hd - hh), zoom
