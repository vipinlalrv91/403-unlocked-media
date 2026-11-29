"""Original light 'explainer' background music for The Stoic Bull, composed in code (no samples, no copyright).
Upbeat lo-fi: soft marimba/pluck chords, warm bass, gentle kick + hi-hat, 96 bpm, key of C major (C - Am - F - G).
explainer_bgm(duration_s, seed) -> float32 mono array at 44.1 kHz."""
import math
import numpy as np

SR = 44100
def hz(m): return 440.0 * 2 ** ((m - 69) / 12)

PROG = [[60, 64, 67], [57, 60, 64], [53, 57, 60], [55, 59, 62]]   # C Am F G
HOOK = [72, 76, 79, 76, 74, 72, 71, 72]                            # light pluck melody (8ths), C major


def pluck(f, dur, vel):
    n = int(dur * SR); t = np.arange(n) / SR
    y = np.sin(2 * math.pi * f * t) + 0.45 * np.sin(2 * math.pi * 2 * f * t) * np.exp(-t * 18) + 0.15 * np.sin(2 * math.pi * 4 * f * t) * np.exp(-t * 30)
    return (y * np.exp(-t * 6.0) * (1 - np.exp(-t * 400)) * vel).astype(np.float32)


def bass(f, dur, vel):
    n = int(dur * SR); t = np.arange(n) / SR
    y = np.sin(2 * math.pi * f * t) + 0.25 * np.sin(2 * math.pi * 2 * f * t)
    env = np.minimum(1, t * 60) * np.exp(-t * 2.2)
    return (y * env * vel).astype(np.float32)


def kick(vel=0.9):
    n = int(0.28 * SR); t = np.arange(n) / SR
    f = 120 * np.exp(-t * 18) + 45
    return (np.sin(2 * math.pi * np.cumsum(f) / SR) * np.exp(-t * 14) * vel).astype(np.float32)


def hat(rng, vel=0.12):
    n = int(0.05 * SR); t = np.arange(n) / SR
    noise = rng.normal(0, 1, n).astype(np.float32)
    noise = noise - np.convolve(noise, np.ones(6) / 6, mode="same")       # crude high-pass
    return (noise * np.exp(-t * 90) * vel).astype(np.float32)


def add(y, x, at):
    i = int(at * SR)
    if i >= len(y): return
    y[i:i + len(x)] += x[:len(y) - i]


def explainer_bgm(dur, seed=1, bpm=96):
    rng = np.random.default_rng(seed)
    beat = 60 / bpm; bar = 4 * beat
    y = np.zeros(int(dur * SR) + SR, np.float32)
    for b in range(int(math.ceil(dur / bar)) + 1):
        t0 = b * bar; ch = PROG[b % 4]
        add(y, bass(hz(ch[0] - 24), beat * 1.8, 0.45), t0); add(y, bass(hz(ch[0] - 24), beat * 1.8, 0.35), t0 + 2 * beat)
        for k in range(4):                                         # chord stabs on off-beats
            for m in ch: add(y, pluck(hz(m), 0.6, 0.07), t0 + k * beat + beat / 2)
        if b >= 1:                                                 # drums enter after one bar
            for k in range(4):
                if k in (0, 2): add(y, kick(0.55), t0 + k * beat)
                add(y, hat(rng, 0.10), t0 + k * beat + beat / 2); add(y, hat(rng, 0.05), t0 + k * beat)
            if k == 3 and b % 2: add(y, hat(rng, 0.12), t0 + 3.75 * beat)
        if b >= 2 and b % 4 in (2, 3):                             # melody every other phrase
            for i, m in enumerate(HOOK):
                add(y, pluck(hz(m), 0.5, 0.11 + 0.02 * rng.random()), t0 + i * beat / 2)
    y = y[:int(dur * SR)]
    f = min(len(y), int(1.0 * SR)); y[:f] *= np.linspace(0, 1, f); y[-int(1.5 * SR):] *= np.linspace(1, 0, int(1.5 * SR))
    return (y / (np.max(np.abs(y)) + 1e-6) * 0.85).astype(np.float32)
