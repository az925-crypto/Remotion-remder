#!/usr/bin/env python3
"""Mix ElevenLabs voiceover + Public Domain 1920s Charleston ("Charleston", Edison 1925, PD) + synced
procedural SFX into a broadcast-ready -14 LUFS master (public/adidas/master.wav)."""
import subprocess, wave, numpy as np

SR = 48000
DUR = 102.687
N = int(round(DUR * SR))
BGM_SRC = '/tmp/charleston.ogg'   # Wikimedia Commons, Public domain. Fetch with:
#   curl -sL -o /tmp/charleston.ogg "https://upload.wikimedia.org/wikipedia/commons/7/76/Charleston_%281925%29_-_Edison_51542-R.ogg"

def load_wav_mono(path):
    raw = subprocess.check_output(['ffmpeg', '-y', '-loglevel', 'error', '-i', path,
        '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'])
    x = np.frombuffer(raw, dtype=np.float32).copy()
    if len(x) < N:
        x = np.pad(x, (0, N - len(x)))
    return x[:N]

vo = load_wav_mono('public/adidas/voice.wav')

# public-domain 1920s Charleston bed, voice-carved (cut 2.2 kHz) and normalised
subprocess.check_call(['ffmpeg', '-y', '-loglevel', 'error', '-i', BGM_SRC,
    '-t', str(DUR),
    '-af', 'highpass=f=90,lowpass=f=7000,equalizer=f=2200:t=q:w=1.2:g=-5,loudnorm=I=-14:TP=-1.5:LRA=11',
    '-ac', '1', '-ar', str(SR), '/tmp/adidas_bgm.wav'])
bgm = load_wav_mono('/tmp/adidas_bgm.wav')

t = np.arange(N, dtype=np.float32) / SR
def ramp(t0, t1, v0, v1):
    u = np.clip((t - t0) / max(1e-4, t1 - t0), 0, 1)
    return v0 + (v1 - v0) * u

# story-aware bed: lively early, dips under the bitter split years (crack 28.6 -> look 78), swells for legacy
env = np.full(N, 0.15, dtype=np.float32)
env = np.where(t < 0.5, ramp(0.0, 0.5, 0.0, 0.15), env)
env = np.where((t >= 28.2) & (t < 29.0), ramp(28.2, 29.0, 0.15, 0.07), env)
env = np.where((t >= 29.0) & (t < 77.6), 0.07, env)
env = np.where((t >= 77.6) & (t < 78.4), ramp(77.6, 78.4, 0.07, 0.175), env)
env = np.where((t >= 78.4) & (t < 101.8), 0.175, env)
env = np.where(t >= 101.8, ramp(101.8, DUR, 0.175, 0.0), env)
bgm *= env

sfx = np.zeros(N, dtype=np.float32)
rng = np.random.default_rng(42)

def add_sfx(start_s, arr, gain=1.0):
    i0 = int(round(start_s * SR))
    if i0 < 0 or i0 >= N:
        return
    i1 = min(N, i0 + len(arr))
    sfx[i0:i1] += (arr[:i1 - i0] * gain).astype(np.float32)

def make_pop(dur=0.045, f0=320.0):
    n = int(dur * SR); tt = np.arange(n) / SR
    noise = rng.standard_normal(n) * np.exp(-tt / 0.008)
    tone = np.sin(2 * np.pi * f0 * np.exp(-tt * 28) * tt) * np.exp(-tt / 0.012)
    return 0.45 * noise + 0.55 * tone

def make_coin(dur=0.38):
    n = int(dur * SR); tt = np.arange(n) / SR
    sig = (np.sin(2 * np.pi * 2480 * tt) * 0.55 + np.sin(2 * np.pi * 3720 * tt) * 0.30 + np.sin(2 * np.pi * 5100 * tt) * 0.15)
    return sig * np.exp(-tt / 0.11) * np.clip(tt / 0.003, 0, 1)

def make_ding(dur=0.55):
    n = int(dur * SR); tt = np.arange(n) / SR
    sig = np.sin(2 * np.pi * 1568 * tt) * 0.65 + np.sin(2 * np.pi * 3136 * tt) * 0.35
    return sig * np.exp(-tt / 0.18) * np.clip(tt / 0.004, 0, 1)

def make_thud(dur=0.45, f0=95.0):
    n = int(dur * SR); tt = np.arange(n) / SR
    freq = f0 * np.exp(-tt * 5.0) + 32.0
    phase = 2 * np.pi * np.cumsum(freq) / SR
    return np.sin(phase) * np.exp(-tt / 0.14) + rng.standard_normal(n) * 0.18 * np.exp(-tt / 0.03)

def make_whoosh(dur=0.32):
    n = int(dur * SR); tt = np.arange(n) / SR
    soft = np.convolve(rng.standard_normal(n), np.ones(18) / 18.0, mode='same')
    return soft * np.sin(np.pi * tt / dur) ** 1.5

# story SFX
add_sfx(0.10, make_thud(0.55, 90.0), 0.26)        # hook impact
add_sfx(9.55, make_whoosh(0.30), 0.14)            # factory reveal
add_sfx(22.3, make_pop(0.05, 300), 0.12)          # success start
add_sfx(27.57, make_ding(), 0.14)                 # Olympic gold
add_sfx(35.91, make_thud(0.6, 80.0), 0.30)        # 1948 split
add_sfx(42.6, make_whoosh(0.35), 0.16)            # river split
for ct in [46.84, 50.76, 52.16]:                  # brand boards pop in
    add_sfx(ct, make_pop(0.05, 340), 0.11)
add_sfx(66.04, make_pop(0.05, 300), 0.10)         # nickname board
add_sfx(83.1, make_thud(0.5, 85.0), 0.24)         # graves
for ct in [90.0, 93.9, 95.1]:                     # billions
    add_sfx(ct, make_coin(), 0.12)
add_sfx(96.4, make_ding(), 0.12)                  # legacy finale

mix = vo + bgm + sfx
peak = float(np.max(np.abs(mix)))
if peak > 0.95:
    mix *= 0.95 / peak

pcm = (np.clip(mix, -1.0, 1.0) * 32767.0).astype(np.int16)
with wave.open('/tmp/adidas_master_pre.wav', 'wb') as wf:
    wf.setnchannels(1); wf.setsampwidth(2); wf.setframerate(SR); wf.writeframes(pcm.tobytes())

subprocess.check_call(['ffmpeg', '-y', '-loglevel', 'error', '-i', '/tmp/adidas_master_pre.wav',
    '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', str(SR), '-ac', '2',
    '-c:a', 'libmp3lame', '-b:a', '192k', 'public/adidas/master.mp3'])
print('Created public/adidas/master.mp3')