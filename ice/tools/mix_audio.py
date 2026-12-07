#!/usr/bin/env python3
"""Mix the Frederic Tudor VO + public-domain 1896 Joplin waltz + synced procedural SFX
into a broadcast-ready -14 LUFS master: public/ice/master.mp3 (192k stereo).
BGM source: Harmony Club Waltz (Scott Joplin, 1896), public domain, Wikimedia Commons.
"""
import subprocess, wave, numpy as np

SR = 48000
DUR = 89.3135
N = int(round(DUR * SR))


def load_mono(path):
    raw = subprocess.check_output([
        'ffmpeg', '-y', '-loglevel', 'error', '-i', path,
        '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-',
    ])
    x = np.frombuffer(raw, dtype=np.float32).copy()
    if len(x) < N:
        x = np.pad(x, (0, N - len(x)))
    return x[:N]


# 1. Voice already loudnorm'ed to -14 LUFS (see AGENT.md Step 2).
vo = load_mono('public/ice/voice.wav')

# 2. Public-domain 1896 parlour waltz, voice-carve EQ at 2.2 kHz.
subprocess.check_call([
    'ffmpeg', '-y', '-loglevel', 'error', '-i', 'public/ice/bgm.ogg',
    '-t', str(DUR),
    '-af', 'highpass=f=90,lowpass=f=7200,equalizer=f=2200:t=q:w=1.2:g=-5,loudnorm=I=-14:TP=-1.5:LRA=11',
    '-ac', '1', '-ar', str(SR), '/tmp/ice_bgm_eq.wav',
])
bgm = load_mono('/tmp/ice_bgm_eq.wav')

t = np.arange(N, dtype=np.float32) / SR


def ramp(t, t0, t1, v0, v1):
    u = np.clip((t - t0) / max(1e-4, t1 - t0), 0, 1)
    return v0 + (v1 - v0) * u


# Bed ~ -17 dB, ducks hard through the loss/debtors'-prison stretch, blossoms at the turn.
env = np.full(N, 0.145, dtype=np.float32)
env = np.where(t < 0.5, ramp(t, 0.0, 0.5, 0.0, 0.145), env)
env = np.where((t >= 31.9) & (t < 32.6), ramp(t, 31.9, 32.6, 0.145, 0.055), env)
env = np.where((t >= 32.6) & (t < 45.3), 0.055, env)
env = np.where((t >= 45.3) & (t < 46.2), ramp(t, 45.3, 46.2, 0.055, 0.185), env)
env = np.where((t >= 46.2) & (t < 87.8), 0.185, env)
env = np.where(t >= 87.8, ramp(t, 87.8, DUR, 0.185, 0.0), env)
bgm *= env

# 3. Deterministic procedural SFX (seeded; never Math.random in the render itself).
sfx = np.zeros(N, dtype=np.float32)
rng = np.random.default_rng(1906)


def add(at, arr, gain=1.0):
    i0 = int(round(at * SR))
    if i0 < 0 or i0 >= N:
        return
    i1 = min(N, i0 + len(arr))
    sfx[i0:i1] += arr[:i1 - i0] * gain


def noise(dur, decay=0.02, tone=None):
    n = int(dur * SR)
    tt = np.arange(n) / SR
    x = rng.standard_normal(n) * np.exp(-tt / decay)
    if tone:
        x = x + np.sin(2 * np.pi * tone * tt) * np.exp(-tt / (decay * 1.5)) * 0.5
    return x.astype(np.float32)


def chime(dur=0.5, f=1568):
    n = int(dur * SR)
    tt = np.arange(n) / SR
    return ((np.sin(2 * np.pi * f * tt) * 0.65 + np.sin(2 * np.pi * f * 2 * tt) * 0.35)
            * np.exp(-tt / 0.17) * np.clip(tt / 0.004, 0, 1)).astype(np.float32)


def thud(dur=0.4, f=95):
    n = int(dur * SR)
    tt = np.arange(n) / SR
    freq = f * np.exp(-tt * 5) + 32
    return (np.sin(2 * np.pi * np.cumsum(freq) / SR) * np.exp(-tt / 0.13)
            + rng.standard_normal(n) * 0.15 * np.exp(-tt / 0.025)).astype(np.float32)


def crack(dur=0.09, f=1900):
    n = int(dur * SR)
    tt = np.arange(n) / SR
    return (rng.standard_normal(n) * np.exp(-tt / 0.006)
            + np.sin(2 * np.pi * f * tt) * np.exp(-tt / 0.018)).astype(np.float32)


def saw(dur=0.7):
    n = int(dur * SR)
    tt = np.arange(n) / SR
    env2 = np.sin(np.pi * tt / dur) ** 0.6
    return (np.sign(np.sin(2 * np.pi * 62 * tt)) * 0.32 + rng.standard_normal(n) * 0.16) * env2


def whoosh(dur=0.32):
    n = int(dur * SR)
    tt = np.arange(n) / SR
    soft = np.convolve(rng.standard_normal(n), np.ones(18) / 18, mode='same')
    return (soft * np.sin(np.pi * tt / dur) ** 1.4).astype(np.float32)


# beat-by-beat cues (seconds inside the master, aligned to SHOT_REAL)
for at in [0.05, 5.5, 19.16, 21.2]: add(at, noise(0.16, 0.035), 0.10)            # newspaper rustle
for at in [9.30, 11.4, 15.0, 16.6, 18.0]: add(at, crack(), 0.16)                  # ice cut / crack
for at in [23.56, 26.0, 66.65, 69.2, 71.9]: add(at, whoosh(), 0.16)               # sails / fleet
for at in [24.2, 28.2, 58.1, 60.2]: add(at, whoosh(0.42), 0.13)                   # water / arrival
for at in [29.1, 29.9, 30.7, 31.5]: add(at, crack(0.05, 2600), 0.08)              # dripping melt
for at in [32.41, 34.3, 39.40, 41.4]: add(at, thud(0.5, 105), 0.26)               # loss / prison door
for at in [45.79, 52.29, 62.75, 77.27, 82.41, 86.8]: add(at, chime(), 0.13)       # idea / secret / triumph
for at in [47.4, 49.0, 53.6]: add(at, saw(), 0.11)                                # sawmill
for at in [64.2, 65.4]: add(at, chime(0.4, 2100), 0.11)                           # first taste
for at in [70.4, 72.7, 74.5, 77.8, 79.2, 82.9, 84.4, 86.2]: add(at, chime(0.34, 2480), 0.10)  # coins

# 4. Combine, soft-limit, loudnorm, encode.
mix = vo + bgm + sfx
peak = float(np.max(np.abs(mix)))
if peak > 0.95:
    mix *= 0.95 / peak
tmp = '/tmp/ice_master_pre.wav'
pcm = (np.clip(mix, -1, 1) * 32767).astype(np.int16)
with wave.open(tmp, 'wb') as wf:
    wf.setnchannels(1)
    wf.setsampwidth(2)
    wf.setframerate(SR)
    wf.writeframes(pcm.tobytes())
subprocess.check_call([
    'ffmpeg', '-y', '-loglevel', 'error', '-i', tmp,
    '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11,volume=0.8dB',
    '-ar', str(SR), '-ac', '2', '-b:a', '192k', 'public/ice/master.mp3',
])
print('Created public/ice/master.mp3')
