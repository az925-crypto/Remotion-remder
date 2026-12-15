#!/usr/bin/env python3
"""Mix ElevenLabs VO + 1940s piano/swing bed (synthesised, copyright-free) + synced procedural SFX
into a -14 LUFS stereo master (public/hedy/master.mp3)."""
import subprocess, wave
import numpy as np

SR = 48000
VOICE_END = 96.970
DUR = VOICE_END + 0.5
N = int(round(DUR * SR))
T = np.arange(N, dtype=np.float32) / SR

R = {
    'hook': 0.0, 'star': 9.65, 'night': 15.411, 'war': 21.063,
    'idea': 28.103, 'team': 33.527, 'hop': 38.81, 'jam': 45.776,
    'patent': 51.824, 'reject': 57.603, 'mock': 61.516, 'wait': 67.036,
    'boom': 73.147, 'tech': 79.274, 'honor': 85.576, 'end': 90.869,
}

def load_wav_mono(path):
    raw = subprocess.check_output(['ffmpeg', '-y', '-loglevel', 'error', '-i', path,
                                   '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'])
    x = np.frombuffer(raw, dtype=np.float32).copy()
    if len(x) < N:
        x = np.pad(x, (0, N - len(x)))
    return x[:N]

vo = load_wav_mono('public/hedy/voice.wav')

# ----------------------------------------------------------------- 1. 1940s piano bed (copyright-free)
def tone(freq, dur, amp=0.55, decay=2.5, h=(1.0, 0.35, 0.16, 0.08)):
    n = int(dur * SR); tt = np.arange(n) / SR
    sig = np.zeros(n)
    for k, a in enumerate(h, start=1):
        sig += a * np.sin(2 * np.pi * freq * k * tt)
    env = np.exp(-tt * decay) * (1 - np.exp(-tt / 0.004))
    return sig * env * amp

NOTE = {
    'C3': 130.81, 'D3': 146.83, 'E3': 164.81, 'F3': 174.61, 'G3': 196.00, 'A3': 220.00, 'B3': 246.94,
    'C4': 261.63, 'D4': 293.66, 'E4': 329.63, 'F4': 349.23, 'G4': 392.00, 'A4': 440.00, 'B4': 493.88,
    'C5': 523.25, 'D5': 587.33, 'E5': 659.25, 'F5': 698.46, 'G5': 783.99, 'A5': 880.00,
}
PROG = [('C3', 'E4', 'G4'), ('A3', 'C4', 'E4'), ('F3', 'A3', 'C4'), ('G3', 'B3', 'D4')]
bgm = np.zeros(N, dtype=np.float32)

def add(buf, sig, at, amp=1.0):
    i0 = int(round(at * SR))
    if i0 >= N or i0 < 0:
        return
    i1 = min(N, i0 + len(sig))
    buf[i0:i1] += (sig[:i1 - i0] * amp).astype(np.float32)

bpm = 104.0
beat = 60.0 / bpm
bar = 4 * beat
for b in range(int(DUR / bar) + 1):
    t0 = b * bar
    root, third, fifth = PROG[b % len(PROG)]
    add(bgm, tone(NOTE[root], beat * 1.8, 0.45, 2.0), t0)
    add(bgm, tone(NOTE[third], beat * 1.1, 0.30, 2.6), t0 + beat)
    add(bgm, tone(NOTE[fifth], beat * 1.1, 0.30, 2.6), t0 + 2 * beat)
    add(bgm, tone(NOTE[third], beat * 1.0, 0.25, 2.8), t0 + 3 * beat)
    if b % 2 == 0:
        mel = fifth if b % 4 == 0 else third
        add(bgm, tone(NOTE[mel] * 2, beat * 1.4, 0.20, 2.2), t0 + beat * 0.5)

# Story-aware envelope
env = np.full(N, 0.085, dtype=np.float32)
def set_env(t0, t1, val):
    i0, i1 = max(0, int(t0 * SR)), min(N, int(t1 * SR))
    env[i0:i1] = val

set_env(R['war'], R['idea'], 0.055)
set_env(R['reject'], R['boom'], 0.050)
set_env(R['hop'], R['patent'], 0.105)
set_env(R['honor'], DUR, 0.120)
# Smooth envelope
k_sm = np.ones(int(0.4 * SR), dtype=np.float32) / int(0.4 * SR)
env = np.convolve(env, k_sm, mode='same')
bgm *= env

# ----------------------------------------------------------------- 2. Synced procedural SFX
sfx = np.zeros(N, dtype=np.float32)
rng = np.random.default_rng(14)

def noise(n):
    return rng.standard_normal(n).astype(np.float32)

def make_whoosh(dur=0.28):
    n = int(dur * SR); tt = np.arange(n) / SR
    x = noise(n)
    lp = np.convolve(x, np.ones(32) / 32, mode='same')
    return lp * np.sin(np.pi * tt / dur) ** 1.5

def make_chime(dur=0.8, f0=880.0):
    n = int(dur * SR); tt = np.arange(n) / SR
    sig = np.sin(2 * np.pi * f0 * tt) + 0.5 * np.sin(2 * np.pi * f0 * 1.5 * tt) + 0.25 * np.sin(2 * np.pi * f0 * 2.0 * tt)
    return sig * np.exp(-tt * 3.5) * np.clip(tt / 0.005, 0, 1)

def make_thud(dur=0.35, f0=95.0):
    n = int(dur * SR); tt = np.arange(n) / SR
    f = f0 * np.exp(-tt * 6.0)
    return (np.sin(2 * np.pi * f * tt) + 0.3 * noise(n) * np.exp(-tt * 18.0)) * np.exp(-tt * 8.0)

def make_tick():
    n = int(0.06 * SR); tt = np.arange(n) / SR
    return (np.sin(2 * np.pi * 1400 * tt) + 0.4 * noise(n)) * np.exp(-tt * 60.0)

def make_cheer(dur=1.5):
    n = int(dur * SR); tt = np.arange(n) / SR
    x = noise(n)
    bp = np.convolve(x, np.ones(50) / 50, mode='same') - np.convolve(x, np.ones(180) / 180, mode='same')
    return bp * np.clip(tt / 0.15, 0, 1) * np.exp(-np.maximum(0, tt - 0.5) / 0.5)

# Hook: whip whoosh + Wi-Fi chime
add(sfx, make_whoosh(0.26), R['hook'] + 0.3, 0.14)
add(sfx, make_chime(0.9, 1046.5), R['hook'] + 7.6, 0.12)
# Star: camera flashes
for dt in (1.2, 2.5, 3.8):
    add(sfx, make_tick(), R['star'] + dt, 0.16)
# War: torpedo launch + jam thud
add(sfx, make_whoosh(0.4), R['war'] + 2.5, 0.14)
add(sfx, make_thud(0.35, 100), R['war'] + 4.8, 0.16)
# Idea: eureka chime
add(sfx, make_chime(0.9, 1318.5), R['idea'] + 2.6, 0.14)
# Hop: rapid frequency-hopping piano notes
hop_freqs = [523.25, 659.25, 783.99, 587.33, 880.0, 698.46, 1046.5, 783.99]
for i, fr in enumerate(hop_freqs):
    add(sfx, tone(fr, 0.25, 0.4, 8.0), R['hop'] + 1.2 + i * 0.35, 0.16)
# Jam: hopping + direct hit!
add(sfx, make_whoosh(0.3), R['jam'] + 2.2, 0.14)
add(sfx, make_thud(0.45, 85), R['jam'] + 4.5, 0.24)
# Patent: stamp slam + proud chime
add(sfx, make_thud(0.35, 110), R['patent'] + 2.1, 0.22)
add(sfx, make_chime(0.9, 880.0), R['patent'] + 3.4, 0.12)
# Reject & Mock: heavy folder slam + whip
add(sfx, make_thud(0.4, 95), R['reject'] + 2.2, 0.22)
add(sfx, make_whoosh(0.22), R['mock'] + 2.8, 0.14)
# Wait: ticking clock
for k in range(6):
    add(sfx, make_tick(), R['wait'] + 1.2 + k * 0.65, 0.12)
# Boom & Tech: modern chimes
add(sfx, make_chime(0.8, 987.77), R['boom'] + 1.8, 0.12)
add(sfx, make_chime(0.9, 1174.66), R['tech'] + 2.4, 0.13)
# Honor & End: applause + triumphant finale chime
add(sfx, make_cheer(1.8), R['honor'] + 1.5, 0.10)
add(sfx, make_chime(1.5, 1046.5), R['end'] + 4.0, 0.16)

mix = vo + bgm + sfx
peak = float(np.max(np.abs(mix)))
if peak > 0.95:
    mix *= 0.95 / peak

tmp = '/tmp/hedy_master_pre.wav'
pcm = (np.clip(mix, -1.0, 1.0) * 32767.0).astype(np.int16)
with wave.open(tmp, 'wb') as wf:
    wf.setnchannels(1); wf.setsampwidth(2); wf.setframerate(SR)
    wf.writeframes(pcm.tobytes())

subprocess.check_call(['ffmpeg', '-y', '-loglevel', 'error', '-i', tmp,
                       '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11',
                       '-ar', str(SR), '-ac', '2', '-b:a', '192k', 'public/hedy/master.mp3'])
print(f'Created public/hedy/master.mp3 (DUR={DUR:.2f}s)')
