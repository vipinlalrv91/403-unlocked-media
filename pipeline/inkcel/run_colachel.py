"""Render the 10 s Colachel test. Usage: python3 run_colachel.py <workdir> [--stills]"""
import math, os, pickle, subprocess, sys, wave
import numpy as np
from PIL import Image, ImageFilter
WD = sys.argv[1]
STILLS = "--stills" in sys.argv
sys.argv = [sys.argv[0], WD]
from colachel import *  # noqa

# ---------------------------------------------------------------- audio + word times
CLIPS = [
    ("t0.wav", [("1741", ["പതിനേഴ്", "നാൽപ്പത്തിയൊന്ന്."]), ("കുളച്ചൽ യുദ്ധം", ["കുളച്ചൽ", "യുദ്ധം."])]),
    ("t1.wav", [("ഡച്ച് ക്യാപ്റ്റൻ", ["ഡച്ച്", "ക്യാപ്റ്റൻ"]), ("ഡി ലനോയ്", ["ഡി", "ലനോയ്"]), ("തടവുകാരനാകുന്നു", ["തടവുകാരനാകുന്നു."])]),
    ("t2.wav", [("പക്ഷേ", ["പക്ഷേ"]), ("മാർത്താണ്ഡവർമ്മ", ["മാർത്താണ്ഡവർമ്മ"]), ("അയാളെ കൊല്ലുന്നില്ല", ["അയാളെ", "കൊല്ലുന്നില്ല."])]),
    ("t3.wav", [("സ്വന്തം സൈന്യത്തിന്റെ", ["സ്വന്തം", "സൈന്യത്തിന്റെ"]), ("തലവനാക്കുന്നു!", ["തലവനാക്കുന്നു!"])]),
]
START, GAP, TOTAL = 0.25, 0.25, 10.0
caps, clip_t = [], []
t = START
vo = np.zeros(int(TOTAL * SR), np.float32)
for fn, chunks in CLIPS:
    with wave.open(os.path.join(WD, fn)) as wf:
        a = np.frombuffer(wf.readframes(wf.getnframes()), np.int16).astype(np.float32) / 32768
    dur = len(a) / SR
    i0 = int(t * SR); vo[i0:i0 + len(a)] += a[:len(vo) - i0]
    words = [w for _, ws in chunks for w in ws]
    tot = sum(len(w) + 3 for w in words)
    tt = t
    for disp, ws in chunks:
        d = dur * sum(len(w) + 3 for w in ws) / tot
        caps.append((tt, tt + d, disp))
        tt += d
    clip_t.append((t, t + dur))
    t += dur + GAP
with wave.open(os.path.join(WD, "voice.wav"), "w") as wf:
    wf.setnchannels(1); wf.setsampwidth(2); wf.setframerate(SR); wf.writeframes((np.clip(vo, -1, 1) * 32767).astype(np.int16).tobytes())
print("clips", [(round(a, 2), round(b, 2)) for a, b in clip_t])
SH = [0.0, clip_t[1][0] - 0.12, clip_t[2][0] - 0.12, clip_t[3][0] - 0.1, TOTAL]


def word_t(chunk_text):
    for a, b, d in caps:
        if d == chunk_text:
            return a
    raise KeyError(chunk_text)


# ---------------------------------------------------------------- parts, sets, sprites
class P2:
    def __init__(s, img, pivot, k): s.img, s.pivot, s.k = img, pivot, k
    def M(s): return T(-s.pivot[0], -s.pivot[1])


PARTS = {k: P2(*v) for k, v in pickle.load(open(os.path.join(WD, "parts.pkl"), "rb")).items()}
SHORE = SetL("shore", *set_layers_shore())
HALL = SetL("hall", *set_layers_hall())


def sprite(name, fn, box):
    return Part(name, fn, box)


def puff_fn(i):
    def f(sd):
        o = ""
        for j in range(6):
            a = j * 1.05 + sd.u(0, 0.4)
            o += fill(ellipse_pts(math.cos(a) * 46, math.sin(a) * 30, 50, 42, 10, Seed(f"pf{i}{j}"), 0.12), "#e9e3f5", Seed(f"pff{i}{j}"), 2)
        o += outline(ellipse_pts(0, 0, 110, 80, 12, Seed(f"po{i}"), 0.18), 5, Seed(f"poo{i}"))
        o += fill(ellipse_pts(20, 24, 70, 34, 10, Seed(f"psh{i}"), 0.1), PAL["pale_dk"], Seed(f"pss{i}"), 1, alpha=0.8)
        return o
    return f


PUFF = [sprite(f"puff{i}", puff_fn(i), (-140, -110, 140, 110)) for i in range(3)]
BIRD = [sprite(f"bird{u}", (lambda u: (lambda sd: ink([(-40, -14 * u), (-16, 0), (0, 6), (16, 0), (40, -14 * u)], 6, Seed("b"), taper=(0.2, 0.2))))(u), (-50, -30, 50, 30)) for u in (1, -1)]
FLAME = [sprite(f"flame{i}", (lambda i: (lambda sd: shape([(-14, 0), (14, 0), (10 + i * 3, -40), (2 - i * 4, -78 - i * 8), (-10, -40)], "#ffd75a", 4, Seed(f"fl{i}")) + fill([(-6, -4), (6, -4), (2, -36), (-4, -30)], "#fff3c0", Seed(f"fli{i}"))))(i), (-30, -100, 30, 10)) for i in range(3)]
FLASH = sprite("flash", lambda sd: fill([(0, -60), (16, -16), (60, 0), (16, 16), (0, 60), (-16, 16), (-60, 0), (-16, -16)], "#fff0a8", Seed("fls")) + outline([(0, -60), (16, -16), (60, 0), (16, 16), (0, 60), (-16, 16), (-60, 0), (-16, -16)], 4, Seed("flo")), (-70, -70, 70, 70))
GLINT = sprite("glint", lambda sd: sparkle(0, 0, 40), (-45, -45, 45, 45))


# ---------------------------------------------------------------- rigs
def rig_DL(cv, CM, x, y, s, tt, expr, arm_front="down", arm_back="down", arm_a=0.0, head_rot=0.0, flip=False, alpha=1.0):
    br = 1 + 0.012 * math.sin(tt * 2.4)
    B = CM @ T(x, y) @ (S(-s, s) if flip else S(s)) @ S(1, br)
    put(cv, PARTS["dl_arm_" + arm_back], B @ T(95, -540) @ R(-arm_a * 0.6), alpha)
    put(cv, PARTS["dl_body"], B, alpha)
    put(cv, PARTS["dl_" + expr], B @ T(0, -578) @ R(head_rot), alpha)
    put(cv, PARTS["dl_arm_" + arm_front], B @ T(-100, -540) @ R(arm_a), alpha)


def rig_MV(cv, CM, x, y, s, tt, expr, arm="rest", arm_a=0.0, head_rot=0.0, bob=0.0):
    br = 1 + 0.010 * math.sin(tt * 2.0)
    B = CM @ T(x, y + bob) @ S(s) @ S(1, br)
    put(cv, PARTS["mv_arm_rest"], B @ T(255, -560) @ R(-0.05))
    put(cv, PARTS["mv_body"], B)
    put(cv, PARTS["mv_" + expr], B @ T(0, -600) @ R(head_rot))
    if arm == "rest":
        put(cv, PARTS["mv_arm_rest"], B @ T(-255, -560) @ S(-1, 1) @ R(0.05 + arm_a))
    else:
        put(cv, PARTS["mv_arm_offer"], B @ T(-240, -540) @ R(arm_a))


def blink_or(expr, tt, period=2.1, off=0.0):
    ph = (tt + off) % period
    return "blink" if ph < 0.09 and expr in ("neutral", "smug", "fear") else expr


# ---------------------------------------------------------------- shots
def shot1(cv, tt, d):
    """WIDE: Colachel shore, Dutch ships firing, soldier cheering in the foreground."""
    k = ease(tt / d)
    cam = clamp_cam(760 + 60 * k, 1220 - 60 * k, 1.0 + 0.16 * k, SHORE.size)
    draw_set(cv, SHORE, cam)
    CM = cam_M(*cam)
    # birds
    for i in range(4):
        bx = 200 + i * 260 + tt * 90 * (1 + i * 0.2); by = 520 + i * 60 + 18 * math.sin(tt * 3 + i)
        put(cv, BIRD[int(tt * 8 + i) % 2], cam_M(*cam, depth=0.5) @ T(bx % 1500, by) @ S(0.7))
    # cannon fire from the ships: flash then growing smoke
    for j, (sx, sy, t0) in enumerate(((560, 1010, 0.35), (380, 1000, 1.25), (1150, 1000, 0.9))):
        if tt > t0:
            u = tt - t0
            if u < 0.12:
                put(cv, FLASH, cam_M(*cam, depth=0.55) @ T(sx, sy) @ S(0.8 + u * 4))
            for p in range(3):
                q = u - p * 0.12
                if q > 0:
                    put(cv, PUFF[(j + p) % 3], cam_M(*cam, depth=0.55) @ T(sx - 40 * q - p * 50, sy - 30 - 70 * q - p * 30) @ S(0.35 + 0.35 * min(q, 1.5)), alpha=max(0, 1 - q / 3))
    draw_set(cv, SHORE, cam, order=("fore",)) if False else None
    # soldier reacting (cheer on the year)
    cheer = tt > 0.9
    bob = -abs(math.sin(tt * 7)) * 18 if cheer else math.sin(tt * 2) * 4
    put(cv, PARTS["sol_cheer" if cheer else "sol"], CM @ T(1180, 1880 + bob) @ S(1.05))
    draw_set(cv, SHORE, cam, order=("fore",))


def shot2(cv, tt, d, abs_t):
    """MEDIUM CLOSE: De Lannoy captured. Shock on 'തടവുകാരനാകുന്നു': arms fly up, hat jumps."""
    t_shock = word_t("തടവുകാരനാകുന്നു") - SH[1]
    pk = spring(tt, t_shock - 0.05, 0.3)
    cam = clamp_cam(720 - 30 * ease(tt / d), 1260 - 40 * pk, 1.0 + 0.05 * ease(tt / d) + 0.14 * pk, SHORE.size)
    draw_set(cv, SHORE, cam, blur=True)
    CM = cam_M(*cam)
    for i in range(3):
        put(cv, PUFF[i], cam_M(*cam, depth=0.55) @ T(300 + i * 400 - tt * 30, 900 - tt * 20) @ S(0.6), alpha=0.6)
    # soldier (short) left, pointing his sword: reacts
    sol_pose = "sol_cheer" if tt > t_shock else "sol"
    put(cv, PARTS[sol_pose], CM @ T(400 + 8 * math.sin(tt * 3), 1830) @ S(1.15))
    if tt < t_shock:
        expr = blink_or("neutral", tt, 1.3, 0.4)
        if 0.5 < tt < t_shock - 0.15:
            expr = "fear" if int(tt * 3) % 2 else expr
        rig_DL(cv, CM, 820, 1560, 1.05, tt, expr, "down", "down", 0.0, -0.02)
    else:
        u = tt - t_shock
        expr = "shock" if u < 0.55 else ("fear" if u < 1.0 else blink_or("fear", tt, 1.0))
        rec = spring(tt, t_shock, 0.35)
        rig_DL(cv, CM, 820 + 30 * rec, 1560 - 20 * rec, 1.05, tt, expr, "up", "up", -0.25 * rec, 0.12 * rec - 0.02)


def shot3(cv, tt, d, abs_t):
    """MEDIUM: the king, smug, chin up, silent chuckle; De Lannoy's frightened face in the foreground."""
    t_king = word_t("മാർത്താണ്ഡവർമ്മ") - SH[2]
    t_no = word_t("അയാളെ കൊല്ലുന്നില്ല") - SH[2]
    k = ease(tt / d)
    cam = clamp_cam(780 - 70 * k, 1270 - 30 * k, 1.05 + 0.08 * k, HALL.size)
    rot = 0.015 * math.sin(tt * 1.3)
    camr = (cam[0], cam[1], cam[2], rot)
    draw_set(cv, HALL, camr)
    CM = cam_M(*camr)
    # lamp flame + dust in the window shaft
    put(cv, FLAME[int(tt * 12) % 3], CM @ T(1235, 1165) @ S(1 + 0.08 * math.sin(tt * 20)))
    for i in range(14):
        px = 760 + (i * 47 + tt * 25) % 300 + (i % 3) * 20; py = 900 + (i * 83 + tt * 18 * (1 + i % 3)) % 800
        cv.alpha_composite(Image.new("RGBA", (5, 5), (255, 236, 200, 160)), tuple(int(v) for v in (CM @ np.array([px, py, 1]))[:2]))
    if tt < t_king:
        expr, hr, bob = blink_or("neutral", tt, 0.9), 0.0, 0
    elif tt < t_no:
        expr, hr, bob = "smug", -0.06 * spring(tt, t_king, 0.3), 0
    else:
        u = tt - t_no
        expr = "joy" if int(u * 5) % 3 == 0 and u < 1.0 else "smug"
        hr = -0.08
        bob = -abs(math.sin(u * 14)) * 10 * max(0, 1 - u)   # silent chuckle
    rig_MV(cv, CM, 750, 1700, 1.02, tt, blink_or(expr, tt, 1.6, 0.3), "rest", 0.0, hr, bob)
    # De Lannoy (fear) in the foreground, out of focus edge
    f_expr = "fear" if tt > t_no - 0.2 else blink_or("neutral", tt, 0.8)
    if tt > t_no + 0.3:
        f_expr = "shock"
    put(cv, PARTS["dl_" + f_expr], CM @ T(230, 2230) @ S(-1.3, 1.3) @ R(0.1))


def shot4(cv, tt, d, abs_t):
    """TWO-SHOT: the king offers his sword; De Lannoy reaches for it. Punch-in on the glint."""
    t_head = word_t("തലവനാക്കുന്നു!") - SH[3]
    t_offer = word_t("സ്വന്തം സൈന്യത്തിന്റെ") - SH[3] + 0.1
    pk = spring(tt, t_head + 0.05, 0.4)
    cam = clamp_cam(700 - 160 * pk, 1300 - 120 * pk, 0.9 + 0.3 * pk, HALL.size)
    draw_set(cv, HALL, cam)
    CM = cam_M(*cam)
    put(cv, FLAME[int(tt * 12) % 3], CM @ T(1235, 1165))
    offer = spring(tt, t_offer, 0.35)
    mv_expr = "smug" if tt < t_head else ("joy" if (tt - t_head) % 0.6 < 0.4 else "smug")
    # De Lannoy (flipped to face the king), drawn first so the sword crosses in front of him
    if tt < t_offer:
        e, af = blink_or("fear", tt, 0.7), "down"
    elif tt < t_head:
        e, af = "shock", "reach"
    else:
        e, af = ("joy" if (tt - t_head) > 0.35 else "shock"), "reach"
    rig_DL(cv, CM, 300, 1760, 0.86, tt, e, af, "down", 0.1 * math.sin(tt * 3) if af == "reach" else 0, 0.04, flip=True)
    rig_MV(cv, CM, 1060, 1720, 0.82, tt, blink_or(mv_expr, tt, 1.4), "offer" if tt > t_offer else "rest", 0.3 * (1 - offer) - 0.12, -0.04)
    if tt > t_offer + 0.2:
        gx, gy = 1060 + (-240 - 700) * 0.82, 1720 + (-540 + 30) * 0.82
        g = 0.6 + 0.5 * abs(math.sin((tt - t_offer) * 5))
        put(cv, GLINT, CM @ T(gx, gy) @ S(g))


SHOTS = [(shot1, 0), (shot2, 1), (shot3, 2), (shot4, 3)]


def render_frame(f):
    tt = f / FPS
    si = max(i for i in range(4) if SH[i] <= tt)
    fn = SHOTS[si][0]
    cv = Image.new("RGBA", (W, H), "#000000ff")
    lt = tt - SH[si]
    if si == 0:
        fn(cv, lt, SH[1] - SH[0])
    else:
        fn(cv, lt, SH[si + 1] - SH[si], tt)
    # blur-whip: 2 frames before a cut and 3 after
    for b in SH[1:4]:
        df = f - round(b * FPS)
        if -2 <= df <= 2:
            k = 1 - abs(df + 0.5) / 3
            a = np.asarray(cv, np.float32)
            r = int(40 + 120 * k)
            cs = np.cumsum(np.pad(a, ((0, 0), (r, r), (0, 0)), mode="edge"), axis=1)
            a = (cs[:, 2 * r:] - cs[:, :-2 * r]) / (2 * r)
            a = np.roll(a, int((-1 if df < 0 else 1) * 160 * k), axis=1)
            cv = Image.fromarray(np.clip(a[:, :W], 0, 255).astype(np.uint8))
    out = finish(cv, f)
    for a, b, d in caps:
        if a <= tt < b + 0.05:
            out = caption(out, d, int((tt - a) * FPS))
            break
    return out


if __name__ == "__main__":
    fr = os.path.join(WD, "frames"); os.makedirs(fr, exist_ok=True)
    N = int(TOTAL * FPS)
    if STILLS:
        picks = [int((SH[i] + (SH[i + 1] - SH[i]) * q) * FPS) for i in range(4) for q in (0.3, 0.85)]
        ims = [render_frame(f).resize((360, 640)) for f in picks]
        sheet = Image.new("RGB", (360 * 4, 640 * 2))
        for j, im in enumerate(ims):
            sheet.paste(im, ((j // 2) * 360, (j % 2) * 640))
        sheet.save(os.path.join(WD, "contact.png")); print("contact sheet"); sys.exit()
    for f in range(N):
        render_frame(f).save(os.path.join(fr, f"{f:04d}.png"))
        if f % 30 == 0: print("frame", f, flush=True)
    ev = [(SH[1] - 0.08, "whoosh", 1.0, {}), (SH[2] - 0.08, "whoosh", 1.0, {"seed": 2}), (SH[3] - 0.08, "whoosh", 0.8, {"seed": 3}),
          (0.35, "cannon", 1.0, {}), (0.9, "cannon", 0.8, {"seed": 4}), (1.25, "cannon", 0.7, {"seed": 5}),
          (0.0, "waves", 0.8, {"dur": SH[2]}), (word_t("തടവുകാരനാകുന്നു") - 0.05, "sting", 1.0, {}),
          (word_t("അയാളെ കൊല്ലുന്നില്ല"), "hit", 0.9, {}), (word_t("തലവനാക്കുന്നു!") + 0.05, "chime", 1.2, {}),
          (SH[2], "crackle", 0.6, {"dur": TOTAL - SH[2]})]
    mix_audio(TOTAL, os.path.join(WD, "voice.wav"), ev, os.path.join(WD, "mix.wav"), sfx_gain=0.32)
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-framerate", str(FPS), "-i", os.path.join(fr, "%04d.png"), "-i", os.path.join(WD, "mix.wav"),
                    "-c:v", "libx264", "-crf", "17", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", "-ar", "44100", "-ac", "2", "-shortest",
                    os.path.join(WD, "colachel_test.mp4")], check=True)
    print("done")
