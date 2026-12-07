#!/usr/bin/env python3
"""Mix ElevenLabs voiceover + Public Domain 1930s Ragtime BGM + synced procedural SFX
into a broadcast-ready -14 LUFS master (public/popcorn/master.wav)."""
import subprocess, wave, numpy as np

SR = 48000
DUR = 85.081
N = int(round(DUR * SR))

def load_wav_mono(path):
    raw = subprocess.check_output([
        'ffmpeg', '-y', '-loglevel', 'error', '-i', path,
        '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'
    ])
    x = np.frombuffer(raw, dtype=np.float32).copy()
    if len(x) < N:
        x = np.pad(x, (0, N - len(x)))
    return x[:N]

# 1. Load voice (already -14 LUFS)
vo = load_wav_mono('public/popcorn/voice.wav')

# 2. Load & voice-carve EQ the public-domain 1930s ragtime piano bed
subprocess.check_call([
    'ffmpeg', '-y', '-loglevel', 'error', '-i', '/tmp/ragtime_raw.oga',
    '-ss', '0.5', '-t', str(DUR),
    '-af', 'highpass=f=90,lowpass=f=7200,equalizer=f=2200:t=q:w=1.2:g=-5,loudnorm=I=-14:TP=-1.5:LRA=11',
    '-ac', '1', '-ar', str(SR), '/tmp/bgm_eq.wav'
])
bgm = load_wav_mono('/tmp/bgm_eq.wav')

# Story-aware BGM envelope (10-16 dB under voice; dips during Great Depression crash)
t = np.arange(N, dtype=np.float32) / SR
env = np.full(N, 0.16, dtype=np.float32)  # ~ -16 dB
# Fade in 0.4s
env *= np.clip(t / 0.4, 0, 1)
# Dip during [crash] & [empty] (48.5s .. 60.0s)
crash_dip = np.where((t >= 48.5) & (t < 60.0), 0.38, 1.0)
# Smooth the dip transitions
for i in range(1, N):
    pass
# Vectorized smooth envelope via linear ramps
def ramp(t, t0, t1, v0, v1):
    u = np.clip((t - t0) / max(1e-4, t1 - t0), 0, 1)
    return v0 + (v1 - v0) * u

env = np.full(N, 0.155, dtype=np.float32)
env = np.where(t < 0.4, ramp(t, 0.0, 0.4, 0.0, 0.155), env)
env = np.where((t >= 48.3) & (t < 49.0), ramp(t, 48.3, 49.0, 0.155, 0.055), env)
env = np.where((t >= 49.0) & (t < 59.7), 0.055, env)
env = np.where((t >= 59.7) & (t < 60.5), ramp(t, 59.7, 60.5, 0.055, 0.175), env)
env = np.where((t >= 60.5) & (t < 84.5), 0.175, env)
env = np.where(t >= 84.5, ramp(t, 84.5, DUR, 0.175, 0.0), env)
bgm *= env

# 3. Synthesize crisp, tucked-under-voice procedural SFX
sfx = np.zeros(N, dtype=np.float32)
rng = np.random.default_rng(42)

def add_sfx(start_s, arr, gain=1.0):
    i0 = int(round(start_s * SR))
    if i0 < 0 or i0 >= N:
        return
    i1 = min(N, i0 + len(arr))
    sfx[i0:i1] += (arr[:i1 - i0] * gain).astype(np.float32)

def make_pop(dur=0.045, f0=320.0):
    n = int(dur * SR)
    tt = np.arange(n) / SR
    noise = rng.standard_normal(n) * np.exp(-tt / 0.008)
    tone = np.sin(2 * np.pi * f0 * np.exp(-tt * 28) * tt) * np.exp(-tt / 0.012)
    return (0.45 * noise + 0.55 * tone)

def make_coin(dur=0.38):
    n = int(dur * SR)
    tt = np.arange(n) / SR
    sig = (np.sin(2 * np.pi * 2480 * tt) * 0.55 +
           np.sin(2 * np.pi * 3720 * tt) * 0.30 +
           np.sin(2 * np.pi * 5100 * tt) * 0.15)
    return sig * np.exp(-tt / 0.11) * np.clip(tt / 0.003, 0, 1)

def make_ding(dur=0.55):
    n = int(dur * SR)
    tt = np.arange(n) / SR
    sig = np.sin(2 * np.pi * 1568 * tt) * 0.65 + np.sin(2 * np.pi * 3136 * tt) * 0.35
    return sig * np.exp(-tt / 0.18) * np.clip(tt / 0.004, 0, 1)

def make_thud(dur=0.45, f0=95.0):
    n = int(dur * SR)
    tt = np.arange(n) / SR
    freq = f0 * np.exp(-tt * 5.0) + 32.0
    phase = 2 * np.pi * np.cumsum(freq) / SR
    sig = np.sin(phase) * np.exp(-tt / 0.14) + rng.standard_normal(n) * 0.18 * np.exp(-tt / 0.03)
    return sig

def make_whoosh(dur=0.32):
    n = int(dur * SR)
    tt = np.arange(n) / SR
    # Smooth band-limited noise burst
    noise = rng.standard_normal(n)
    # Simple moving average for soft airy whoosh
    kernel = np.ones(18) / 18.0
    soft = np.convolve(noise, kernel, mode='same')
    win = np.sin(np.pi * tt / dur) ** 1.5
    return soft * win

# Popcorn popping bursts
for base_t in [3.4, 20.7, 60.2, 79.8]:
    for k in range(5):
        add_sfx(base_t + k * 0.14 + float(rng.uniform(-0.03, 0.03)), make_pop(0.045, 280 + k * 45), 0.14)

# Coin clinks / cash chimes
for ct in [26.2, 45.4, 46.3, 47.2, 74.2, 74.6, 82.8, 83.2]:
    add_sfx(ct, make_coin(), 0.10)

# Lightbulb idea ding at [pitch]
add_sfx(35.45, make_ding(), 0.12)

# Crash impact + newspaper whoosh at [crash]
add_sfx(48.55, make_whoosh(0.35), 0.18)
add_sfx(48.67, make_thud(0.55, 105.0), 0.28)

# 3 shutter slams at [empty] ("Satu bioskop tutup. Lalu dua. Lalu puluhan...")
for st in [54.58, 56.16, 57.32]:
    add_sfx(st, make_thud(0.32, 120.0), 0.20)

# Whip-pan whooshes at [dallas] & [karma]
add_sfx(69.45, make_whoosh(0.30), 0.16)
add_sfx(76.05, make_whoosh(0.30), 0.16)

# Combine & soft-limit
mix = vo + bgm + sfx
peak = float(np.max(np.abs(mix)))
if peak > 0.95:
    mix *= 0.95 / peak

# Write temp raw wav then final -14 LUFS loudnorm master
tmp_out = '/tmp/master_pre.wav'
pcm = (np.clip(mix, -1.0, 1.0) * 32767.0).astype(np.int16)
with wave.open(tmp_out, 'wb') as wf:
    wf.setnchannels(1)
    wf.setsampwidth(2)
    wf.setframerate(SR)
    wf.writeframes(pcm.tobytes())

subprocess.check_call([
    'ffmpeg', '-y', '-loglevel', 'error', '-i', tmp_out,
    '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11',
    '-ar', str(SR), '-ac', '2', 'public/popcorn/master.wav'
])
print('Created public/popcorn/master.wav successfully!')
