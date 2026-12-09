#!/usr/bin/env python3
"""
Synthesizes a crisp, upbeat 5.5s standalone outro jingle + SFX for Zmotion:
- Warm marimba/synth major chord progression (C - G - Am - F - G - C) with bouncy beat
- Entrance whoosh (t=0.10s)
- Subscribe click + pop + sparkling golden bell ding (t=2.07s = frame 62)
- Like pop + bright chime (t=3.40s = frame 102)
- Warm celebratory resolution chord (t=4.45s) + clean fade-out to 5.50s
Normalized to -14 LUFS via ffmpeg -> public/outro/master.mp3
"""
import math
import os
import struct
import subprocess
import wave

SR = 48000
DUR = 5.5
N = int(SR * DUR)
bufL = [0.0] * N
bufR = [0.0] * N


def add_tone(t0, dur, freq, amp, pan=0.0, attack=0.008, decay=4.5, overtones=((2, 0.25), (3, 0.08))):
    i0 = int(t0 * SR)
    n = int(dur * SR)
    gL = math.cos((pan + 1.0) * math.pi / 4.0)
    gR = math.sin((pan + 1.0) * math.pi / 4.0)
    for i in range(n):
        idx = i0 + i
        if idx < 0 or idx >= N:
            continue
        t = i / SR
        env = min(1.0, t / attack) * math.exp(-t * decay)
        if i > n - 240:
            env *= (n - i) / 240.0
        s = math.sin(2.0 * math.pi * freq * t)
        for mult, weight in overtones:
            s += weight * math.sin(2.0 * math.pi * freq * mult * t)
        val = s * env * amp
        bufL[idx] += val * gL
        bufR[idx] += val * gR


def add_kick(t0, amp=0.22):
    i0 = int(t0 * SR)
    n = int(0.16 * SR)
    for i in range(n):
        idx = i0 + i
        if idx < 0 or idx >= N:
            continue
        t = i / SR
        f = 140.0 * math.exp(-t * 28.0) + 48.0
        env = math.exp(-t * 18.0)
        val = math.sin(2.0 * math.pi * f * t) * env * amp
        bufL[idx] += val
        bufR[idx] += val


def add_hat(t0, amp=0.045):
    i0 = int(t0 * SR)
    n = int(0.05 * SR)
    seed = int(t0 * 10000) + 17
    for i in range(n):
        idx = i0 + i
        if idx < 0 or idx >= N:
            continue
        t = i / SR
        seed = (seed * 1103515245 + 12345) & 0x7FFFFFFF
        noise = (seed / 0x7FFFFFFF) * 2.0 - 1.0
        val = noise * math.exp(-t * 80.0) * amp
        bufL[idx] += val * 0.9
        bufR[idx] += val * 1.1


def add_whoosh(t0, dur=0.35, amp=0.14):
    i0 = int(t0 * SR)
    n = int(dur * SR)
    seed = 98765
    lp = 0.0
    for i in range(n):
        idx = i0 + i
        if idx < 0 or idx >= N:
            continue
        p = i / n
        env = math.sin(math.pi * p) ** 1.4
        seed = (seed * 1103515245 + 12345) & 0x7FFFFFFF
        noise = (seed / 0x7FFFFFFF) * 2.0 - 1.0
        alpha = 0.03 + 0.16 * math.sin(math.pi * p)
        lp = lp + alpha * (noise - lp)
        val = lp * env * amp
        bufL[idx] += val * (1.2 - p * 0.4)
        bufR[idx] += val * (0.8 + p * 0.4)


def add_pop(t0, f_start=320.0, f_end=980.0, dur=0.12, amp=0.32, pan=0.0):
    i0 = int(t0 * SR)
    n = int(dur * SR)
    gL = math.cos((pan + 1.0) * math.pi / 4.0)
    gR = math.sin((pan + 1.0) * math.pi / 4.0)
    phase = 0.0
    for i in range(n):
        idx = i0 + i
        if idx < 0 or idx >= N:
            continue
        p = i / n
        f = f_start + (f_end - f_start) * (p ** 0.7)
        phase += 2.0 * math.pi * f / SR
        env = math.sin(math.pi * p) * math.exp(-p * 2.2)
        val = math.sin(phase) * env * amp
        bufL[idx] += val * gL
        bufR[idx] += val * gR


def add_bell(t0, amp=0.26, pan=-0.2):
    # Bright YouTube notification bell double-ding
    add_tone(t0, 0.75, 1318.51, amp, pan=pan, attack=0.003, decay=4.2, overtones=((2.0, 0.35), (3.01, 0.14)))
    add_tone(t0 + 0.11, 0.85, 1760.0, amp * 0.9, pan=pan, attack=0.003, decay=3.6, overtones=((2.0, 0.3), (3.02, 0.12)))


# 1. Upbeat bouncy jingle bed (128 BPM -> beat = 0.46875s)
beat = 0.46875
# Chord progression: Cmaj - Gmaj - Am - Fmaj - Gmaj - Cmaj
chords = [
    (0.0, [261.63, 329.63, 392.00, 523.25]),
    (beat * 2, [196.00, 293.66, 392.00, 493.88]),
    (beat * 4, [220.00, 329.63, 440.00, 523.25]),
    (beat * 6, [174.61, 261.63, 349.23, 440.00]),
    (beat * 8, [196.00, 293.66, 392.00, 587.33]),
    (beat * 9.5, [261.63, 329.63, 392.00, 523.25, 659.25]),
]
for t0, freqs in chords:
    for j, f in enumerate(freqs):
        add_tone(t0 + j * 0.02, 0.85, f, 0.075, pan=(j - 1.5) * 0.22, attack=0.01, decay=2.8, overtones=((2, 0.15),))

# Catchy cheerful melody pluck
melody = [
    (0.00, 523.25, 0.30),
    (0.24, 659.25, 0.30),
    (0.47, 783.99, 0.40),
    (0.94, 659.25, 0.35),
    (1.40, 783.99, 0.45),
    (1.88, 880.00, 0.35),
    (2.35, 783.99, 0.45),
    (2.81, 659.25, 0.35),
    (3.28, 783.99, 0.40),
    (3.75, 880.00, 0.35),
    (4.22, 987.77, 0.35),
    (4.45, 1046.50, 0.95),
]
for t0, f, d in melody:
    add_tone(t0, d, f, 0.10, pan=0.1, attack=0.005, decay=4.0, overtones=((2, 0.22), (3, 0.06)))

# Soft kick & hat pulse (up to t=4.5s)
for k in range(10):
    tk = k * beat
    add_kick(tk, amp=0.16)
    add_hat(tk + beat * 0.5, amp=0.04)

# 2. Synced SFX:
# Entrance whoosh (t=0.08s)
add_whoosh(0.08, dur=0.38, amp=0.16)

# Subscribe click + pop + golden bell (f=62 -> t=2.067s)
add_pop(2.05, f_start=260.0, f_end=920.0, dur=0.11, amp=0.34, pan=-0.25)
add_bell(2.14, amp=0.24, pan=-0.25)

# Like pop + bright rising sparkle chime (f=102 -> t=3.40s)
add_pop(3.38, f_start=360.0, f_end=1180.0, dur=0.12, amp=0.34, pan=0.25)
add_tone(3.45, 0.65, 1046.50, 0.20, pan=0.25, attack=0.004, decay=4.0)
add_tone(3.55, 0.75, 1318.51, 0.20, pan=0.30, attack=0.004, decay=3.8)
add_tone(3.65, 0.85, 1567.98, 0.18, pan=0.35, attack=0.004, decay=3.5)

# Smooth fade-out on last 0.45s
fade_n = int(0.45 * SR)
for i in range(fade_n):
    idx = N - fade_n + i
    g = 1.0 - (i / fade_n)
    bufL[idx] *= g * g
    bufR[idx] *= g * g

# Write temp WAV & loudnorm to -14 LUFS MP3
out_dir = "/root/yt/Remotion-remder/outro/public/outro"
os.makedirs(out_dir, exist_ok=True)
wav_path = "/tmp/zmotion_outro_raw.wav"
mp3_path = os.path.join(out_dir, "master.mp3")

peak = max(max(abs(x) for x in bufL), max(abs(x) for x in bufR), 1e-6)
scale = 0.88 / peak

with wave.open(wav_path, "wb") as wf:
    wf.setnchannels(2)
    wf.setsampwidth(2)
    wf.setframerate(SR)
    frames = bytearray()
    for l, r in zip(bufL, bufR):
        li = max(-32767, min(32767, int(l * scale * 32767)))
        ri = max(-32767, min(32767, int(r * scale * 32767)))
        frames += struct.pack("<hh", li, ri)
    wf.writeframes(frames)

subprocess.run([
    "ffmpeg", "-y", "-i", wav_path,
    "-af", "loudnorm=I=-14:TP=-1.5:LRA=11",
    "-ar", "48000", "-b:a", "192k",
    mp3_path,
], check=True)
print("Generated:", mp3_path)
