#!/usr/bin/env python3
"""
Mixes the real ElevenLabs Mike VO ("Jangan lupa subscribe dan like Zmotion!") with
a crisp, upbeat 4.5s jingle + synced click/pop/bell SFX for Zmotion standalone outro:
- VO starts at t=0.55s (ends ~3.14s), music gently ducks under VO so voice is crystal clear
- Entrance whoosh (t=0.08s)
- Subscribe click + pop + golden bell (f=48 -> t=1.60s)
- Like pop + bright chime (f=68 -> t=2.27s)
- Warm celebratory resolution chord (t=3.20s) + clean fade-out to 4.50s
Normalized to -14 LUFS via ffmpeg -> public/outro/master.mp3
"""
import math
import os
import struct
import subprocess
import wave

SR = 48000
DUR = 4.5
N = int(SR * DUR)
VO_DELAY = 0.55

# 1. Decode & normalize VO to 48kHz stereo PCM
vo_wav = "/tmp/outro_vo_48k.wav"
subprocess.run([
    "ffmpeg", "-y", "-i", "/tmp/outro_vo_raw.mp3",
    "-af", "loudnorm=I=-14:TP=-1.5:LRA=11",
    "-ar", str(SR), "-ac", "2", vo_wav,
], check=True)

with wave.open(vo_wav, "rb") as wf:
    raw = wf.readframes(wf.getnframes())
vo_samples = struct.unpack(f"<{len(raw)//2}h", raw)
voL = [vo_samples[i] / 32768.0 for i in range(0, len(vo_samples), 2)]
voR = [vo_samples[i + 1] / 32768.0 for i in range(0, len(vo_samples), 2)]

# 2. Synthesize upbeat jingle + synced SFX
bgmL = [0.0] * N
bgmR = [0.0] * N
sfxL = [0.0] * N
sfxR = [0.0] * N


def add_tone(dstL, dstR, t0, dur, freq, amp, pan=0.0, attack=0.008, decay=4.5, overtones=((2, 0.25), (3, 0.08))):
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
        dstL[idx] += val * gL
        dstR[idx] += val * gR


def add_kick(t0, amp=0.14):
    i0 = int(t0 * SR)
    n = int(0.15 * SR)
    for i in range(n):
        idx = i0 + i
        if idx < 0 or idx >= N:
            continue
        t = i / SR
        f = 135.0 * math.exp(-t * 28.0) + 48.0
        val = math.sin(2.0 * math.pi * f * t) * math.exp(-t * 18.0) * amp
        bgmL[idx] += val
        bgmR[idx] += val


def add_whoosh(t0, dur=0.35, amp=0.16):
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
        sfxL[idx] += val * (1.2 - p * 0.4)
        sfxR[idx] += val * (0.8 + p * 0.4)


def add_pop(t0, f_start=300.0, f_end=980.0, dur=0.11, amp=0.28, pan=0.0):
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
        sfxL[idx] += val * gL
        sfxR[idx] += val * gR


def add_bell(t0, amp=0.18, pan=-0.25):
    add_tone(sfxL, sfxR, t0, 0.65, 1318.51, amp, pan=pan, attack=0.003, decay=4.5, overtones=((2.0, 0.3), (3.01, 0.12)))
    add_tone(sfxL, sfxR, t0 + 0.10, 0.75, 1760.0, amp * 0.85, pan=pan, attack=0.003, decay=4.0, overtones=((2.0, 0.25),))


# Upbeat 128 BPM jingle bed (4.5s)
beat = 0.46875
chords = [
    (0.0, [261.63, 329.63, 392.00, 523.25]),
    (beat * 2, [196.00, 293.66, 392.00, 493.88]),
    (beat * 4, [220.00, 329.63, 440.00, 523.25]),
    (beat * 6, [174.61, 261.63, 349.23, 440.00]),
    (beat * 7.2, [261.63, 329.63, 392.00, 523.25, 659.25]),
]
for t0, freqs in chords:
    for j, f in enumerate(freqs):
        add_tone(bgmL, bgmR, t0 + j * 0.02, 0.85, f, 0.06, pan=(j - 1.5) * 0.2, attack=0.01, decay=2.8, overtones=((2, 0.14),))

melody = [
    (0.00, 523.25, 0.28),
    (0.24, 659.25, 0.28),
    (0.47, 783.99, 0.35),
    (1.40, 783.99, 0.35),
    (2.35, 880.00, 0.35),
    (3.25, 783.99, 0.25),
    (3.45, 987.77, 0.28),
    (3.65, 1046.50, 0.80),
]
for t0, f, d in melody:
    add_tone(bgmL, bgmR, t0, d, f, 0.08, pan=0.1, attack=0.005, decay=4.2, overtones=((2, 0.2),))

for k in range(8):
    add_kick(k * beat, amp=0.12)

# Synced SFX
add_whoosh(0.06, dur=0.36, amp=0.18)
add_pop(1.58, f_start=260.0, f_end=920.0, dur=0.10, amp=0.28, pan=-0.25)   # Subscribe f=48
add_bell(1.66, amp=0.18, pan=-0.25)
add_pop(2.25, f_start=360.0, f_end=1180.0, dur=0.10, amp=0.28, pan=0.25)   # Like f=68
add_tone(sfxL, sfxR, 2.32, 0.55, 1046.50, 0.14, pan=0.25, attack=0.004, decay=4.5)
add_tone(sfxL, sfxR, 2.41, 0.65, 1318.51, 0.14, pan=0.30, attack=0.004, decay=4.2)

# 3. Mix VO + ducked BGM + SFX
bufL = [0.0] * N
bufR = [0.0] * N
vo_start_i = int(VO_DELAY * SR)
vo_end_t = VO_DELAY + 2.62

for i in range(N):
    t = i / SR
    # Smooth ducking envelope: 0.42 during VO, 1.0 before & after VO
    if t < VO_DELAY - 0.1:
        duck = 1.0
    elif t < VO_DELAY + 0.08:
        duck = 1.0 - 0.58 * ((t - (VO_DELAY - 0.1)) / 0.18)
    elif t < vo_end_t:
        duck = 0.42
    elif t < vo_end_t + 0.25:
        duck = 0.42 + 0.58 * ((t - vo_end_t) / 0.25)
    else:
        duck = 1.0

    vl = voL[i - vo_start_i] if 0 <= (i - vo_start_i) < len(voL) else 0.0
    vr = voR[i - vo_start_i] if 0 <= (i - vo_start_i) < len(voR) else 0.0

    bufL[i] = vl * 0.92 + bgmL[i] * duck * 0.55 + sfxL[i] * 0.72
    bufR[i] = vr * 0.92 + bgmR[i] * duck * 0.55 + sfxR[i] * 0.72

# Smooth fade-out on last 0.40s
fade_n = int(0.40 * SR)
for i in range(fade_n):
    idx = N - fade_n + i
    g = 1.0 - (i / fade_n)
    bufL[idx] *= g * g
    bufR[idx] *= g * g

out_dir = "/root/yt/Remotion-remder/outro/public/outro"
os.makedirs(out_dir, exist_ok=True)
wav_path = "/tmp/zmotion_outro_vo_mix.wav"
mp3_path = os.path.join(out_dir, "master.mp3")

peak = max(max(abs(x) for x in bufL), max(abs(x) for x in bufR), 1e-6)
scale = 0.90 / peak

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
print("Generated VO+Jingle+SFX master:", mp3_path)
