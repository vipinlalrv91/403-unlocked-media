"""Kadha Petti moral story 003: Simhavum Eliyum (Lion and the Mouse), full story. Usage: python3 run_story003.py <workdir> [--stills]"""
import base64, json, math, os, subprocess, sys, urllib.request, wave
from multiprocessing import Pool
import numpy as np
from PIL import Image
WD = sys.argv[1]
STILLS = "--stills" in sys.argv
os.makedirs(WD, exist_ok=True)
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from lionmouse import *  # noqa
import music

# ---------------------------------------------------------------- script (ElevenLabs voices, owner rule 9 Dec 2026)
VOICE = {"N": "n4fEDQwxuAjplyp0aJy4", "M": "AA6iXlJYcLQWoTQnJw8E", "L": "F6apuaOciIF8axVr21FB"}  # narrator, squirrel voice, jambavan voice (voices.json)
LINES = [
    ("N", "മക്കളേ, ഒരു വലിയ കാട്ടിൽ ഒരു സിംഹം സുഖമായി ഉറങ്ങുകയായിരുന്നു."),
    ("N", "അപ്പോൾ ഒരു കുഞ്ഞ് എലി ഓടിവന്ന്, സിംഹത്തിന്റെ മൂക്കിൽ കയറി!"),
    ("N", "സിംഹം ഞെട്ടി ഉണർന്നു! ഒറ്റ അടിക്ക് എലിയെ പിടിച്ചു!"),
    ("M", "അയ്യോ, എന്നെ വിട്ടേക്കണേ! ഒരു ദിവസം ഞാനും അങ്ങയെ സഹായിക്കാം!"),
    ("L", "ഹഹഹ! ഈ കുഞ്ഞനോ എന്നെ സഹായിക്കുന്നത്? ശരി, പൊയ്ക്കോ!"),
    ("N", "എലി സന്തോഷത്തോടെ ഓടിപ്പോയി. പക്ഷേ കഥ ഇവിടെ തീരുന്നില്ല..."),
    ("N", "കുറച്ചു ദിവസം കഴിഞ്ഞ്, സിംഹം നടക്കുമ്പോൾ ഒരു വലിയ വല മുകളിൽ നിന്ന് വീണു!"),
    ("L", "അയ്യോ! എനിക്ക് അനങ്ങാൻ പറ്റുന്നില്ല! ആരെങ്കിലും സഹായിക്കണേ!"),
    ("N", "ആ ശബ്ദം കേട്ട് കുഞ്ഞ് എലി ഓടിയെത്തി. കുഞ്ഞിപ്പല്ലുകൾ കൊണ്ട് കയർ കടിച്ചു കടിച്ചു മുറിച്ചു!"),
    ("M", "പേടിക്കണ്ട! ഞാൻ അന്ന് പറഞ്ഞ വാക്ക് പാലിച്ചു!"),
    ("L", "നന്ദി കൂട്ടുകാരാ! ചെറിയവരെ ഇനി ഞാൻ ഒരിക്കലും കളിയാക്കില്ല."),
    ("N", "മക്കളേ, ആരും ചെറുതല്ല. നമ്മൾ ചെയ്യുന്ന നന്മ ഒരു ദിവസം നമ്മളിലേക്ക് തിരിച്ചു വരും. കഥപ്പെട്ടി സബ്സ്ക്രൈബ് ചെയ്യൂ!"),
]
MOODS = ["calm", "adventure", "adventure", "sad", "happy", "happy", "adventure", "sad", "adventure", "happy", "happy", "calm"]


def tts(text, voice, out):
    if os.path.exists(out):
        return
    b = {"text": text, "model_id": "eleven_v3", "language_code": "ml", "voice_settings": {"stability": 0.5, "similarity_boost": 0.8}}
    req = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{voice}?output_format=mp3_44100_128", json.dumps(b).encode(),
                                 {"Content-Type": "application/json", "xi-api-key": "proxy-injected"})
    mp3 = out[:-4] + ".mp3"
    open(mp3, "wb").write(urllib.request.urlopen(req, timeout=180).read())
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", mp3, "-ac", "1", "-ar", str(SR), out], check=True)


def load(fn):
    with wave.open(fn) as wf:
        a = np.frombuffer(wf.readframes(wf.getnframes()), np.int16).astype(np.float32) / 32768
        if wf.getframerate() != SR:
            idx = np.linspace(0, len(a) - 1, int(len(a) * SR / wf.getframerate()))
            a = np.interp(idx, np.arange(len(a)), a).astype(np.float32)
    # trim silence at the ends
    nz = np.where(np.abs(a) > 0.02)[0]
    return a[max(0, nz[0] - 800): nz[-1] + 2000] if len(nz) else a


START, GAP, TAIL = 0.4, 0.45, 1.2
clips = []
for i, (who, text) in enumerate(LINES):
    fn = os.path.join(WD, f"l{i}.wav"); tts(text, VOICE[who], fn); clips.append(load(fn))
SH, t = [], START
for a in clips:
    SH.append(t); t += len(a) / SR + GAP
TOTAL = t - GAP + TAIL
SH_ = [0.0] + SH[1:] + [TOTAL]           # shot boundaries: shot i runs SH_[i]..SH_[i+1]
vo = np.zeros(int(TOTAL * SR) + SR, np.float32)
spk = {k: np.zeros_like(vo) for k in VOICE}
for (who, _), a, t0 in zip(LINES, clips, SH):
    i0 = int(t0 * SR); vo[i0:i0 + len(a)] += a; spk[who][i0:i0 + len(a)] += a

# per-frame mouth openness for each speaker (RMS envelope)
NF = int(TOTAL * FPS)
def env(x):
    hop = SR // FPS
    r = np.array([np.sqrt(np.mean(x[i * hop:(i + 1) * hop] ** 2)) for i in range(NF + 2)])
    return np.clip(r / 0.09, 0, 1)
MOUTH = {k: env(v) for k, v in spk.items()}

# captions: 2-3 word chunks timed by character share
caps = []
for (who, text), a, t0 in zip(LINES, clips, SH):
    words = text.split()
    chunks, cur = [], []
    for w in words:
        cur.append(w)
        if len(cur) == 3 or w[-1] in ",.!?" or (len(cur) == 2 and len("".join(cur)) > 16):
            chunks.append(" ".join(cur)); cur = []
    if cur: chunks.append(" ".join(cur))
    dur = len(a) / SR; tot = sum(len(c) + 3 for c in chunks); tt = t0
    for c in chunks:
        d = dur * (len(c) + 3) / tot; caps.append((tt, tt + d, c)); tt += d


def word_t(line, word):
    """Approximate time a word is spoken (by character position)."""
    text = LINES[line][1]; k = text.index(word)
    return SH[line] + len(clips[line]) / SR * k / len(text)


# ---------------------------------------------------------------- parts and sets
LB = Part("lion_body", lion_body, (-300, -320, 520, 40))
LLEG = Part("lion_leg", lion_leg, (-330, -60, 70, 190))
LH = {}
for e in ("sleep", "neutral", "shock", "angry", "joy", "smile", "blink"):
    for mi, mv in enumerate((0.0, 0.35, 0.7)):
        if mi and e in ("shock", "angry", "joy"):
            continue
        LH[(e, mi)] = Part(f"lh_{e}_{mi}", lion_head(e, mv), (-300, -470, 300, 20))
MS = {}
for pose, exprs in (("run", ("neutral", "happy", "fear")), ("sit", ("neutral", "fear", "happy")), ("plead", ("fear",))):
    for e in exprs:
        for mi, mv in enumerate((0.0, 0.5, 0.95)):
            for step in ((0, 1) if pose == "run" else (0,)):
                if mi and pose not in ("plead", "sit"):
                    continue
                MS[(pose, e, mi, step)] = Part(f"ms_{pose}_{e}_{mi}_{step}", mouse(pose, e, mv, step), (-250, -300, 220, 40))
FOREST = SetL("forest", *set_layers_forest())


def zz(sd):
    return ink([(-30, -30), (30, -30), (-30, 30), (30, 30)], 9, Seed("zz"), taper=(0.1, 0.1))
Z = Part("zz", zz, (-50, -50, 50, 50))
STAR = Part("star", lambda sd: sparkle(0, 0, 60, "#fff3a0"), (-70, -70, 70, 70))
LINEP = Part("speed", lambda sd: "".join(fine([(0, i * 26), (90 + i * 20, i * 26)], 4, Seed(f"sp{i}")) for i in range(3)), (-10, -20, 160, 80))

LX, LY = 780, 1650                 # lion position on the ground (world)
HEAD = (LX - 230, LY - 260)        # neck pivot
SHOULDER = (LX - 170, LY - 150)


def mo_idx(who, f):
    v = MOUTH[who][min(f, NF)]
    return 0 if v < 0.15 else (1 if v < 0.55 else 2)


def draw_lion(cv, CM, tt, expr, mi=0, leg_a=0.0, head_rot=0.0, breathe=True):
    br = 1 + (0.015 * math.sin(tt * 2.2) if breathe else 0)
    put(cv, LB, CM @ T(LX, LY) @ S(1, br))
    e = expr
    if (e, mi) not in LH:
        mi = 0
    put(cv, LH[(e, mi)], CM @ T(HEAD[0], HEAD[1] + (1 - br) * 300) @ R(head_rot))
    put(cv, LLEG, CM @ T(*SHOULDER) @ R(leg_a))


def draw_mouse(cv, CM, x, y, s, pose, expr, mi=0, step=0, flip=False, rot=0.0):
    key = (pose, expr, mi, step)
    if key not in MS:
        key = (pose, expr, 0, step if pose == "run" else 0)
    put(cv, MS[key], CM @ T(x, y) @ R(rot) @ (S(-s, s) if flip else S(s)))


def blink(expr, tt, period=2.3, off=0.0):
    return "blink" if (tt + off) % period < 0.1 and expr in ("neutral", "smile") else expr


# ---------------------------------------------------------------- shots
def shot0(cv, tt, d, f):
    """WIDE: forest clearing, the lion asleep under the big tree, Zz rising."""
    k = ease(tt / d)
    cam = clamp_cam(760, 1330 + 40 * k, 0.92 + 0.22 * k, FOREST.size)
    draw_set(cv, FOREST, cam); CM = cam_M(*cam)
    draw_lion(cv, CM, tt, "sleep")
    for i in range(3):
        u = (tt * 0.6 + i / 3) % 1
        put(cv, Z, CM @ T(HEAD[0] + 120 + 140 * u, HEAD[1] - 380 - 260 * u) @ S(0.5 + 0.6 * u), alpha=min(1, 4 * (1 - u)))
    draw_set(cv, FOREST, cam, order=("fore",))


def mouse_path_1(tt, d):
    """Run in from the right along the ground, hop up onto the lion's nose."""
    a, b = 0.15 * d, 0.62 * d
    if tt < b:
        u = max(0, (tt - a) / (b - a)); return 1150 - 520 * u, LY + 2, 0.0, "run"
    u = min(1, (tt - b) / 0.45)
    x = 630 - 120 * u; y = LY + 2 - 420 * u + 180 * math.sin(math.pi * u) * -1
    return x, y, -0.3 * (1 - u), ("run" if u < 1 else "sit")


def shot1(cv, tt, d, f):
    """MEDIUM: a tiny mouse scurries in and climbs onto the sleeping lion's nose."""
    cam = clamp_cam(640 - 30 * ease(tt / d), 1360, 1.5 + 0.1 * ease(tt / d), FOREST.size)
    draw_set(cv, FOREST, cam); CM = cam_M(*cam)
    x, y, rot, pose = mouse_path_1(tt, d)
    twitch = 0.04 * math.sin(tt * 30) if pose == "sit" else 0
    draw_lion(cv, CM, tt, "sleep", head_rot=twitch)
    if pose == "run":
        put(cv, LINEP, CM @ T(x + 60, y - 70) @ S(0.6), alpha=0.8)
    draw_mouse(cv, CM, x, y, 0.72, pose, "neutral", 0, int(tt * 12) % 2, flip=True, rot=rot)
    draw_set(cv, FOREST, cam, order=("fore",))


def shot2(cv, tt, d, f, abs_t):
    """The lion wakes with a jolt; the mouse tumbles off; one paw slaps down on its tail."""
    t_wake = word_t(2, "ഞെട്ടി") - SH[2]
    t_slap = word_t(2, "ഒറ്റ") - SH[2]
    t_hit = word_t(2, "പിടിച്ചു") - SH[2]
    shake = 14 * math.exp(-8 * max(0, tt - t_hit)) * math.sin(tt * 60) if tt > t_hit else 0
    pk = spring(tt, t_wake, 0.3)
    cam = clamp_cam(560 + shake, 1380 + shake * 0.5, 1.35 + 0.08 * pk, FOREST.size)
    draw_set(cv, FOREST, cam); CM = cam_M(*cam)
    if tt < t_wake:
        expr = "sleep"
    elif tt < t_slap:
        expr = "shock"
    else:
        expr = "angry"
    # paw: up between slap and hit, slams down at hit
    if tt < t_slap:
        la = 0.0
    elif tt < t_hit - 0.12:
        la = 0.9 * spring(tt, t_slap, 0.3)
    else:
        la = 0.9 * max(0, 1 - (tt - (t_hit - 0.12)) / 0.12)
    draw_lion(cv, CM, tt, expr, leg_a=la, head_rot=-0.08 * pk)
    # mouse: on the nose -> falls to the ground in front of the paw
    if tt < t_wake:
        mx, my, rot, e = 510, LY - 240, 0.0, "neutral"
    else:
        u = min(1, (tt - t_wake) / 0.5)
        mx, my = 510 - 150 * u, LY - 240 + 242 * u * u
        rot, e = -2.5 * u if u < 1 else 0.0, "fear"
    draw_mouse(cv, CM, mx, my, 0.72, "sit", e, flip=True, rot=rot)
    if tt > t_hit:
        u = tt - t_hit
        if u < 0.4:
            put(cv, STAR, CM @ T(360, LY - 40) @ S(0.6 + 1.2 * u), alpha=1 - u / 0.4)
    draw_set(cv, FOREST, cam, order=("fore",))


def shot3(cv, tt, d, f, abs_t):
    """CLOSE: the mouse, tail pinned, pleads with paws together; the lion's head looms."""
    cam = clamp_cam(440, 1420 - 20 * ease(tt / d), 1.75 + 0.12 * ease(tt / d), FOREST.size)
    draw_set(cv, FOREST, cam, blur=True); CM = cam_M(*cam)
    draw_lion(cv, CM, tt, blink("angry", tt) if tt < d * 0.7 else "neutral", leg_a=0.0)
    mi = mo_idx("M", f)
    tremble = 3 * math.sin(tt * 40)
    draw_mouse(cv, CM, 370 + tremble, LY + 2, 0.9, "plead", "fear", mi, flip=True)


def shot4(cv, tt, d, f, abs_t):
    """MEDIUM CLOSE: the lion bursts out laughing, then lifts its paw: 'go on!'"""
    t_go = word_t(4, "ശരി") - SH[4]
    cam = clamp_cam(560, 1330, 1.55, FOREST.size)
    draw_set(cv, FOREST, cam); CM = cam_M(*cam)
    laugh = tt < t_go
    bob = -abs(math.sin(tt * 12)) * 0.06 if laugh else 0
    expr = "joy" if laugh else "smile"
    mi = mo_idx("L", f) if not laugh else 0
    la = 0.75 * spring(tt, t_go, 0.35)
    draw_lion(cv, CM, tt, expr, mi, leg_a=la, head_rot=bob)
    draw_mouse(cv, CM, 360, LY + 2, 0.72, "sit", "fear" if not laugh else "neutral", flip=True)
    draw_set(cv, FOREST, cam, order=("fore",))


def shot5(cv, tt, d, f, abs_t):
    """WIDE: the mouse runs off happily; the lion settles back to sleep. Camera pulls back."""
    k = ease(tt / d)
    cam = clamp_cam(700, 1360 - 30 * k, 1.35 - 0.4 * k, FOREST.size)
    draw_set(cv, FOREST, cam); CM = cam_M(*cam)
    draw_lion(cv, CM, tt, "smile" if tt < d * 0.55 else "sleep")
    u = min(1, tt / (d * 0.6))
    mx = 360 - 520 * u
    draw_mouse(cv, CM, mx, LY + 2 - abs(math.sin(tt * 14)) * 12, 0.72, "run", "happy", 0, int(tt * 12) % 2, flip=False if False else True)
    if tt > d * 0.6:
        for i in range(2):
            uu = ((tt - d * 0.6) * 0.6 + i / 2) % 1
            put(cv, Z, CM @ T(HEAD[0] + 120 + 140 * uu, HEAD[1] - 380 - 260 * uu) @ S(0.5 + 0.6 * uu), alpha=min(1, 4 * (1 - uu)))
    draw_set(cv, FOREST, cam, order=("fore",))


NX0, NX1, NY0, NY1 = 200, 1360, 860, 1700   # net covers the whole lion (world coords)


def net_fn(hole=0.0):
    def fn(sd0):
        o = []
        cx, rx, ry = (NX0 + NX1) / 2, (NX1 - NX0) / 2, (NY1 - NY0)
        def ok(x, y):
            if ((x - cx) / rx) ** 2 + ((y - NY1) / ry) ** 2 > 1.0 or y > NY1:
                return False
            return not (hole > 0 and ((x - 300) / 1.0) ** 2 + ((y - 1600) / 0.7) ** 2 < (hole * 330) ** 2)
        n = 0
        for slope in (0.9, -0.9):
            for c in range(NY0 - 1200, NY1 + 1200, 75):
                seg = []
                for x in range(NX0, NX1 + 1, 20):
                    y = c + slope * (x - NX0)
                    if ok(x, y):
                        seg.append((x - 780, y - 1650))
                    else:
                        if len(seg) > 1:
                            o.append(ink(seg, 6, Seed(f"n{n}"), color=PAL["gold_dk"], taper=(0.05, 0.05))); n += 1
                        seg = []
                if len(seg) > 1:
                    o.append(ink(seg, 6, Seed(f"n{n}"), color=PAL["gold_dk"], taper=(0.05, 0.05))); n += 1
        rim = [(NX0 + (NX1 - NX0) * u - 780, NY1 - ry * math.sqrt(max(0, 1 - (2 * u - 1) ** 2)) - 1650) for u in [i / 40 for i in range(41)]]
        o.append(ink(rim, 10, Seed("rim"), color=PAL["red_dk"], taper=(0.05, 0.05)))
        return "".join(o)
    return fn
NET = [Part(f"net_{i}", net_fn(h), (NX0 - 780 - 20, NY0 - 1650 - 20, NX1 - 780 + 20, NY1 - 1650 + 20)) for i, h in enumerate((0.0, 0.18, 0.34, 0.5))]


def shot6(cv, tt, d, f, abs_t):
    """WIDE: the lion is out walking; a big net drops from above and lands over him."""
    t_fall = word_t(6, "വീണു") - SH[6] - 0.3
    cam = clamp_cam(760, 1300, 0.95, FOREST.size)
    draw_set(cv, FOREST, cam); CM = cam_M(*cam)
    trapped = tt > t_fall + 0.45
    draw_lion(cv, CM, tt, blink("neutral", tt) if not trapped else "shock", head_rot=(0.05 * math.sin(tt * 20) if trapped else 0))
    u = min(1, max(0, (tt - t_fall) / 0.45)); y = -1100 * (1 - u * u)
    if tt > t_fall - 0.05:
        put(cv, NET[0], CM @ T(780, 1650 + y))
    if trapped and tt - t_fall - 0.45 < 0.4:
        put(cv, STAR, CM @ T(780, 1400) @ S(0.8 + 1.5 * (tt - t_fall - 0.45)), alpha=1 - (tt - t_fall - 0.45) / 0.4)
    draw_set(cv, FOREST, cam, order=("fore",))


def shot7(cv, tt, d, f, abs_t):
    """CLOSE: the trapped lion struggles and calls for help."""
    shake = 10 * math.sin(tt * 26)
    cam = clamp_cam(600 + shake * 0.3, 1330, 1.45, FOREST.size)
    draw_set(cv, FOREST, cam, blur=True); CM = cam_M(*cam)
    mi = mo_idx("L", f)
    draw_lion(cv, CM, tt, "neutral" if mi else "shock", mi, leg_a=0.25 * abs(math.sin(tt * 6)), head_rot=0.06 * math.sin(tt * 9))
    put(cv, NET[0], CM @ T(780 + shake * 0.5, 1650))


def shot8(cv, tt, d, f, abs_t):
    """MEDIUM: the mouse races in and nibbles a hole in the net."""
    cam = clamp_cam(560, 1380, 1.3, FOREST.size)
    draw_set(cv, FOREST, cam); CM = cam_M(*cam)
    draw_lion(cv, CM, tt, "shock" if tt < d * 0.5 else "neutral", head_rot=0.03 * math.sin(tt * 7))
    arrive = d * 0.3
    if tt < arrive:
        u = tt / arrive; mx = -150 + 420 * u
        put(cv, LINEP, CM @ T(mx - 140, LY - 70) @ S(-0.6, 0.6), alpha=0.8)
        draw_mouse(cv, CM, mx, LY + 2, 0.72, "run", "neutral", 0, int(tt * 12) % 2, flip=False)
        hole = 0
    else:
        k = (tt - arrive) / (d - arrive); hole = min(3, int(k * 4))
        draw_mouse(cv, CM, 270 + 4 * math.sin(tt * 40), LY + 2, 0.72, "sit", "happy", 0, flip=False, rot=0.05 * math.sin(tt * 30))
        if int(tt * 8) % 2:
            put(cv, STAR, CM @ T(330, LY - 60) @ S(0.35), alpha=0.8)
    put(cv, NET[hole], CM @ T(780, 1650))
    draw_set(cv, FOREST, cam, order=("fore",))


def shot9(cv, tt, d, f, abs_t):
    """The net slides away; the lion is free. The mouse speaks proudly."""
    cam = clamp_cam(560, 1380, 1.35, FOREST.size)
    draw_set(cv, FOREST, cam); CM = cam_M(*cam)
    u = min(1, tt / 0.8)
    draw_lion(cv, CM, tt, "smile" if u >= 1 else "neutral")
    if u < 1:
        put(cv, NET[3], CM @ T(780 + 900 * ease(u), 1650 - 300 * ease(u)), alpha=1 - u)
    draw_mouse(cv, CM, 300, LY + 2, 0.8, "sit", "happy", mo_idx("M", f), flip=False)
    for i in range(3):
        a = tt * 2 + i * 2.1
        put(cv, STAR, CM @ T(300 + 120 * math.cos(a), LY - 180 + 60 * math.sin(a)) @ S(0.3), alpha=0.7)
    draw_set(cv, FOREST, cam, order=("fore",))


def shot10(cv, tt, d, f, abs_t):
    """MEDIUM CLOSE: the grateful lion thanks his tiny friend."""
    cam = clamp_cam(540, 1360, 1.55, FOREST.size)
    draw_set(cv, FOREST, cam); CM = cam_M(*cam)
    draw_lion(cv, CM, tt, blink("smile", tt), mo_idx("L", f), head_rot=-0.05)
    draw_mouse(cv, CM, 330, LY + 2 - abs(math.sin(tt * 5)) * 10, 0.8, "sit", "happy", flip=False)
    draw_set(cv, FOREST, cam, order=("fore",))


def shot11(cv, tt, d, f, abs_t):
    """WIDE: friends together in the clearing; the moral."""
    k = ease(tt / d)
    cam = clamp_cam(720, 1330, 1.15 - 0.2 * k, FOREST.size)
    draw_set(cv, FOREST, cam); CM = cam_M(*cam)
    draw_lion(cv, CM, tt, blink("smile", tt))
    draw_mouse(cv, CM, 520, LY - 250, 0.72, "sit", "happy", flip=True)
    for i in range(5):
        a = tt * 1.2 + i * 1.26
        put(cv, STAR, CM @ T(620 + 380 * math.cos(a), 1250 + 160 * math.sin(a)) @ S(0.35), alpha=0.6)
    draw_set(cv, FOREST, cam, order=("fore",))


SHOTS = [shot0, shot1, shot2, shot3, shot4, shot5, shot6, shot7, shot8, shot9, shot10, shot11]
NSH = len(SHOTS)


def render_frame(f):
    tt = f / FPS
    si = max(i for i in range(NSH) if SH_[i] <= tt)
    cv = Image.new("RGBA", (W, H), "#000000ff")
    lt, d = tt - SH_[si], SH_[si + 1] - SH_[si]
    if si < 2:
        SHOTS[si](cv, lt, d, f)
    else:
        SHOTS[si](cv, lt, d, f, tt)
    out = finish(cv, f)
    if si == NSH - 1 and tt - SH_[si] > 0.3:
        out = caption(out, "ആരും ചെറുതല്ല! 🌟".replace(" 🌟", ""), int((tt - SH_[si] - 0.3) * FPS), y=520)
    for a, b, c in caps:
        if a <= tt < b + 0.05:
            out = caption(out, c, int((tt - a) * FPS), y=1440)
            break
    return out


def _job(f):
    p = os.path.join(WD, "frames", f"{f:04d}.png")
    if not os.path.exists(p):
        render_frame(f).save(p)
    return f


if __name__ == "__main__":
    print("shots", [round(x, 2) for x in SH_], "total", round(TOTAL, 2), flush=True)
    if STILLS:
        picks = [int((SH_[i] + (SH_[i + 1] - SH_[i]) * q) * FPS) for i in range(NSH) for q in (0.3, 0.85)]
        ims = [render_frame(f).resize((270, 480)) for f in picks]
        sheet = Image.new("RGB", (270 * NSH, 480 * 2))
        for j, im in enumerate(ims):
            sheet.paste(im, ((j // 2) * 270, (j % 2) * 480))
        sheet.save(os.path.join(WD, "contact.jpg")); print("contact sheet"); sys.exit()
    os.makedirs(os.path.join(WD, "frames"), exist_ok=True)
    with Pool(int(os.environ.get("WORKERS", "3"))) as pool:
        for f in pool.imap_unordered(_job, range(NF), chunksize=4):
            if f % 60 == 0: print("frame", f, "/", NF, flush=True)
    # audio: voice + composed Indian music bed + sfx
    durs = [SH_[i + 1] - SH_[i] for i in range(NSH)]
    mus = music.score(list(zip(MOODS, durs)), seed=3)
    n = int(TOTAL * SR)
    mix = vo[:n].copy()
    mus = mus[:n]; mix[:len(mus)] += mus * 0.16
    ev = [(SH[1] + 0.2, "whoosh", 0.7, {}), (word_t(2, "ഞെട്ടി"), "sting", 1.0, {}), (word_t(2, "പിടിച്ചു"), "hit", 1.2, {}),
          (word_t(4, "ശരി"), "chime", 1.0, {}), (SH[5], "whoosh", 0.6, {"seed": 2}),
          (word_t(6, "വീണു") + 0.15, "hit", 1.2, {"seed": 3}), (SH[8] + 0.2, "whoosh", 0.7, {"seed": 4}), (SH[9] + 0.1, "chime", 1.0, {"seed": 5}),
          (SH[11] + 0.3, "chime", 0.8, {"seed": 6})]
    for t0, kind, g, kw in ev:
        s = sfx(kind, **kw) * g * 0.3; i = int(t0 * SR); mix[i:i + len(s)] += s[:n - i]
    mix = mix / max(1.0, np.abs(mix).max() / 0.95)
    with wave.open(os.path.join(WD, "mix.wav"), "w") as wf:
        wf.setnchannels(1); wf.setsampwidth(2); wf.setframerate(SR); wf.writeframes((mix * 32767).astype(np.int16).tobytes())
    out = os.path.join(WD, "story-003-simhavum-eliyum.mp4")
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-framerate", str(FPS), "-i", os.path.join(WD, "frames", "%04d.png"), "-i", os.path.join(WD, "mix.wav"),
                    "-c:v", "libx264", "-crf", "22", "-maxrate", "6M", "-bufsize", "12M", "-movflags", "+faststart", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", "-ar", "44100", "-ac", "2",
                    "-af", "loudnorm=I=-14:TP=-1.5", "-shortest", out], check=True)
    print("done", out)
