#!/usr/bin/env python3
"""Mix the ElevenLabs voiceover + Public Domain 1917 jazz ("Livery Stable Blues", ODJB) + synced procedural SFX
into a broadcast-ready -14 LUFS master (public/fedex/master.mp3)."""
import subprocess, wave, numpy as np

SR = 48000
DUR = 103.471
N = int(round(DUR * SR))
BGM_SRC = '/tmp/fedex_bgm.ogg'   # Wikimedia Commons, Public domain (Original Dixieland Jass Band, 1917). Fetch with:
#   curl -sL -o /tmp/fedex_bgm.ogg "https://upload.wikimedia.org/wikipedia/commons/b/b2/Original_Dixieland_Jass_Band_-_Livery_Stable_Blues_%281917%29_alternate_edit.ogg"

def load_wav_mono(path):
    raw = subprocess.check_output(['ffmpeg', '-y', '-loglevel', 'error', '-i', path,
        '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'])
    x = np.frombuffer(raw, dtype=np.float32).copy()
    if len(x) < N:
        x = np.pad(x, (0, N - len(x)))
    return x[:N]

vo = load_wav_mono('public/fedex/voice.wav')

subprocess.check_call(['ffmpeg', '-y', '-loglevel', 'error', '-i', BGM_SRC,
    '-t', str(DUR),
    '-af', 'highpass=f=90,lowpass=f=7000,equalizer=f=2200:t=q:w=1.2:g=-5,loudnorm=I=-14:TP=-1.5:LRA=11',
    '-ac', '1', '-ar', str(SR), '/tmp/fedex_bgm.wav'])
bgm = load_wav_mono('/tmp/fedex_bgm.wav')

t = np.arange(N, dtype=np.float32) / SR
def ramp(t0, t1, v0, v1):
    u = np.clip((t - t0) / max(1e-4, t1 - t0), 0, 1)
    return v0 + (v1 - v0) * u

# lively jazz under the whole story, dips during dialogue-heavy stretches, swells for the win/boom/finale
env = np.full(N, 0.13, dtype=np.float32)
env = np.where(t < 0.5, ramp(0.0, 0.5, 0.0, 0.13), env)
env = np.where((t >= 0.5) & (t < 47.5), 0.13, env)
env = np.where((t >= 47.5) & (t < 48.3), ramp(47.5, 48.3, 0.13, 0.19), env)   # vegas reveal
env = np.where((t >= 48.3) & (t < 65.0), 0.16, env)
env = np.where((t >= 65.0) & (t < 65.8), ramp(65.0, 65.8, 0.16, 0.22), env)   # the win
env = np.where((t >= 65.8) & (t < 84.5), 0.18, env)
env = np.where((t >= 84.5) & (t < 85.3), ramp(84.5, 85.3, 0.18, 0.22), env)   # $11M boom
env = np.where((t >= 85.3) & (t < 97.0), 0.19, env)
env = np.where(t >= 97.0, ramp(97.0, DUR, 0.19, 0.0), env)
bgm *= env

sfx = np.zeros(N, dtype=np.float32)
rng = np.random.default_rng(1973)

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

def make_ding(dur=0.55, f=1568.0):
    n = int(dur * SR); tt = np.arange(n) / SR
    sig = np.sin(2 * np.pi * f * tt) * 0.65 + np.sin(2 * np.pi * f * 2 * tt) * 0.35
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

def make_chip(dur=0.09):
    n = int(dur * SR); tt = np.arange(n) / SR
    return (np.sin(2 * np.pi * 3200 * tt) * 0.6 + np.sin(2 * np.pi * 4700 * tt) * 0.4) * np.exp(-tt / 0.02) * np.clip(tt / 0.001, 0, 1)

def make_card(dur=0.12):
    n = int(dur * SR); tt = np.arange(n) / SR
    noise = rng.standard_normal(n)
    swish = np.convolve(noise, np.ones(10) / 10.0, mode='same')
    return swish * np.exp(-tt / 0.03) * np.clip(tt / 0.002, 0, 1)

def make_slam(dur=0.5):
    n = int(dur * SR); tt = np.arange(n) / SR
    return make_thud(dur, 70.0) + rng.standard_normal(n) * 0.1 * np.exp(-tt / 0.02)

# story SFX (times = SHOT_REAL beat starts)
add_sfx(0.12, make_thud(0.55, 90.0), 0.26)      # hook impact
add_sfx(2.60, make_whoosh(0.30), 0.14)          # split -> casino
add_sfx(11.44, make_pop(0.05, 300), 0.12)       # dream
add_sfx(16.99, make_whoosh(0.40), 0.16)         # fleet (planes)
add_sfx(23.11, make_thud(0.6, 72.0), 0.18)      # burn (costs)
add_sfx(29.43, make_ding(0.5, 1180.0), 0.14)    # invoice due Monday
add_sfx(35.28, make_coin(), 0.12)               # bank $5,000
add_sfx(39.84, make_slam(0.5), 0.22)            # investors refuse / walk out
add_sfx(47.57, make_whoosh(0.36), 0.16)         # Vegas reveal
add_sfx(54.12, make_card(), 0.14)               # table: dealer deals
for ct in [59.10, 60.50, 61.40, 62.30, 63.10, 64.10]:   # bet: chip clinks as the stack grows
    add_sfx(ct, make_chip(), 0.16)
add_sfx(65.17, make_ding(), 0.16)               # win
add_sfx(65.60, make_coin(), 0.12)
add_sfx(71.55, make_whoosh(0.5), 0.16)          # Monday takeoff
add_sfx(78.76, make_ding(0.5, 1318.0), 0.12)    # investors fund it
add_sfx(84.60, make_coin(), 0.14)               # $11M boom
add_sfx(85.20, make_coin(), 0.12)
add_sfx(86.00, make_ding(), 0.12)
add_sfx(90.39, make_pop(0.06, 340), 0.12)       # empire
add_sfx(97.12, make_whoosh(0.45), 0.14)         # finale
add_sfx(99.20, make_ding(0.7, 988.0), 0.14)

mix = vo + bgm + sfx
peak = float(np.max(np.abs(mix)))
if peak > 0.95:
    mix *= 0.95 / peak

pcm = (np.clip(mix, -1.0, 1.0) * 32767.0).astype(np.int16)
with wave.open('/tmp/fedex_master_pre.wav', 'wb') as wf:
    wf.setnchannels(1); wf.setsampwidth(2); wf.setframerate(SR); wf.writeframes(pcm.tobytes())

subprocess.check_call(['ffmpeg', '-y', '-loglevel', 'error', '-i', '/tmp/fedex_master_pre.wav',
    '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', str(SR), '-ac', '2',
    '-c:a', 'libmp3lame', '-b:a', '192k', 'public/fedex/master.mp3'])
print('Created public/fedex/master.mp3')
