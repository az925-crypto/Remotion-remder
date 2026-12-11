#!/usr/bin/env python3
"""Mix the ElevenLabs VO + Public Domain 1925 jazz bed ("The Charleston", Edison 51542-R, Wikimedia) +
procedural SFX synced to the 16 beats -> broadcast-ready -14 LUFS public/eiffel/master.mp3."""
import subprocess, wave, numpy as np

SR = 48000
DUR = 102.531
N = int(round(DUR * SR))
BGM_SRC = '/tmp/eiffel_bgm.ogg'   # Wikimedia Commons, Public domain. Fetch with:
#   curl -sL -o /tmp/eiffel_bgm.ogg "https://upload.wikimedia.org/wikipedia/commons/7/76/Charleston_%281925%29_-_Edison_51542-R.ogg"

def load_wav_mono(path):
    raw = subprocess.check_output(['ffmpeg', '-y', '-loglevel', 'error', '-i', path,
        '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'])
    x = np.frombuffer(raw, dtype=np.float32).copy()
    if len(x) < N:
        x = np.pad(x, (0, N - len(x)))
    return x[:N]

vo = load_wav_mono('public/eiffel/voice.wav')

subprocess.check_call(['ffmpeg', '-y', '-loglevel', 'error', '-i', BGM_SRC,
    '-t', str(DUR),
    '-af', 'highpass=f=90,lowpass=f=7000,equalizer=f=2200:t=q:w=1.2:g=-5,loudnorm=I=-14:TP=-1.5:LRA=11',
    '-ac', '1', '-ar', str(SR), '/tmp/eiffel_bgm.wav'])
bgm = load_wav_mono('/tmp/eiffel_bgm.wav')

t = np.arange(N, dtype=np.float32) / SR
def ramp(t0, t1, v0, v1):
    u = np.clip((t - t0) / max(1e-4, t1 - t0), 0, 1)
    return v0 + (v1 - v0) * u

# lively jazz throughout; a shade quieter under the swindle's night acts, swell for the golden finale
env = np.full(N, 0.16, dtype=np.float32)
env = np.where(t < 0.6, ramp(0.0, 0.6, 0.0, 0.16), env)
env = np.where((t >= 25.0) & (t < 25.9), ramp(25.0, 25.9, 0.16, 0.10), env)     # forge → dim
env = np.where((t >= 25.9) & (t < 48.5), 0.10, env)                             # forgery / pitch
env = np.where((t >= 48.5) & (t < 49.4), ramp(48.5, 49.4, 0.10, 0.165), env)    # tour
env = np.where((t >= 49.4) & (t < 68.0), 0.165, env)
env = np.where((t >= 68.0) & (t < 68.9), ramp(68.0, 68.9, 0.165, 0.10), env)    # flee / shame / bust
env = np.where((t >= 68.9) & (t < 94.0), 0.10, env)
env = np.where((t >= 94.0) & (t < 95.0), ramp(94.0, 95.0, 0.10, 0.19), env)     # golden finale
env = np.where(t >= 95.0, 0.19, env)
env = np.where(t >= DUR - 1.4, ramp(DUR - 1.4, DUR, 0.19, 0.0), env)
bgm *= env

sfx = np.zeros(N, dtype=np.float32)
rng = np.random.default_rng(1925)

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

# story SFX (beat starts: hook 0.0, paris 9.78, news 14.76, idea 21.14, forge 25.76, invite 32.7, pitch 37.72,
#  scrap 44.78, tour 48.98, target 54.36, bribe 60.6, flee 68.28, shame 73.38, repeat 79.72, bust 86.96, end 94.04)
add_sfx(0.10, make_thud(0.6, 92.0), 0.28)       # hook impact
add_sfx(9.78, make_whoosh(0.30), 0.13)          # paris arrival
add_sfx(14.76, make_pop(0.05, 300), 0.10)       # newspaper
add_sfx(21.10, make_ding(), 0.15)               # idea / eureka
add_sfx(25.76, make_pop(0.05, 340), 0.11)       # forgery stamp
add_sfx(32.70, make_whoosh(0.30), 0.13)         # invitations
add_sfx(37.70, make_pop(0.05, 300), 0.10)       # whisper pitch
for ct in [44.80, 54.36, 60.60]:                # scrap / cheque / bribe (money)
    add_sfx(ct, make_coin(), 0.12)
add_sfx(48.98, make_whoosh(0.35), 0.14)         # the tour
add_sfx(68.28, make_whoosh(0.34), 0.16)         # flee (train)
add_sfx(73.38, make_thud(0.5, 85.0), 0.20)      # shame
add_sfx(86.96, make_thud(0.55, 88.0), 0.24)     # bust / police
add_sfx(94.04, make_ding(), 0.13)               # golden finale

mix = vo + bgm + sfx
peak = float(np.max(np.abs(mix)))
if peak > 0.95:
    mix *= 0.95 / peak

pcm = (np.clip(mix, -1.0, 1.0) * 32767.0).astype(np.int16)
with wave.open('/tmp/eiffel_master_pre.wav', 'wb') as wf:
    wf.setnchannels(1); wf.setsampwidth(2); wf.setframerate(SR); wf.writeframes(pcm.tobytes())

subprocess.check_call(['ffmpeg', '-y', '-loglevel', 'error', '-i', '/tmp/eiffel_master_pre.wav',
    '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', str(SR), '-ac', '2',
    '-c:a', 'libmp3lame', '-b:a', '192k', 'public/eiffel/master.mp3'])
print('Created public/eiffel/master.mp3')
