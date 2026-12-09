#!/usr/bin/env python3
"""08_playstation audio master:
- uploaded ElevenLabs VO (already -14 LUFS) is the narration
- original, copyright-free 1990s corporate-thriller bed synthesized from scratch (no samples)
- procedural SFX synced to the 16 beats (camera shutters, whooshes, dings, impacts)
- ducking + -14 LUFS / -1.5 dBTP delivery
Writes public/playstation/master.wav and public/playstation/master.mp3."""
import os, subprocess, wave, numpy as np
from scipy import signal

SR = 48000
DUR = 100.51919
N = int(round(DUR * SR))
rng = np.random.default_rng(1991)

BEAT_TIMES = [0.0, 9.56, 14.74, 20.338, 27.92, 34.22, 40.5, 46.24, 52.04, 58.24, 63.88, 69.74, 75.6, 80.06, 84.98, 92.74]

def load_mono(path):
    raw = subprocess.check_output(['ffmpeg', '-y', '-loglevel', 'error', '-i', path,
                                   '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'])
    x = np.frombuffer(raw, dtype=np.float32).copy()
    if len(x) < N:
        x = np.pad(x, (0, N - len(x)))
    return x[:N]

def env_ad(n, a, d, curve=3.0):
    t = np.arange(n) / SR
    e = np.clip(t / max(a, 1e-4), 0, 1)
    e *= np.exp(-np.maximum(0, t - a) / max(d, 1e-4))
    return e

def osc(freq, n, kind='sine', phase=0.0):
    t = np.arange(n) / SR
    ph = 2 * np.pi * freq * t + phase
    if kind == 'sine':
        return np.sin(ph)
    if kind == 'saw':
        return 2 * ((ph / (2 * np.pi)) % 1.0) - 1
    if kind == 'square':
        return np.sign(np.sin(ph))
    if kind == 'tri':
        return 2 * np.abs(2 * ((ph / (2 * np.pi)) % 1.0) - 1) - 1
    return np.sin(ph)

def lowpass(x, fc, order=2):
    b, a = signal.butter(order, min(0.99, fc / (SR / 2)), btype='low')
    return signal.lfilter(b, a, x).astype(np.float32)

def highpass(x, fc, order=2):
    b, a = signal.butter(order, min(0.99, fc / (SR / 2)), btype='high')
    return signal.lfilter(b, a, x).astype(np.float32)

def bandpass(x, fc, q=1.0):
    b, a = signal.iirpeak(fc / (SR / 2), q)
    return signal.lfilter(b, a, x).astype(np.float32)

def note(name):
    names = {'C': 0, 'C#': 1, 'D': 2, 'D#': 3, 'E': 4, 'F': 5, 'F#': 6, 'G': 7, 'G#': 8, 'A': 9, 'A#': 10, 'B': 11}
    p, o = name[:-1], int(name[-1])
    return 440.0 * 2 ** ((names[p] + (o - 4) * 12 - 9) / 12)

# ---------------------------------------------------------------- music
# Slow minor-key corporate tension: 100 BPM, Am - F - C - G, two bars each.
BPM = 100.0
BEAT = 60.0 / BPM
BAR = 4 * BEAT
PROG = [
    ['A2', 'C3', 'E3', 'A3'], ['A2', 'C3', 'E3', 'G3'],
    ['F2', 'A2', 'C3', 'F3'], ['F2', 'A2', 'C3', 'E3'],
    ['C3', 'E3', 'G3', 'C4'], ['C3', 'E3', 'G3', 'B3'],
    ['G2', 'B2', 'D3', 'G3'], ['G2', 'B2', 'D3', 'F3'],
]
LOOP_BARS = 8
LOOP_N = int(round(LOOP_BARS * BAR * SR))
nloops = int(np.ceil(N / LOOP_N)) + 1

def make_music():
    out = np.zeros((nloops * LOOP_N,), dtype=np.float32)
    for bar in range(LOOP_BARS):
        b0 = int(round(bar * BAR * SR))
        chord = PROG[bar]
        # pulse sub bass on each beat
        for bt in range(4):
            n = int(0.52 * SR); t = np.arange(n) / SR
            f = note(chord[0]) / 2
            sig = np.sin(2 * np.pi * f * t) * 0.7 + osc(f, n, 'saw') * 0.3
            sig = lowpass(sig.astype(np.float32), 240, 2) * env_ad(n, 0.01, 0.28, 2)
            i = b0 + int(round(bt * BEAT * SR))
            out[i:i + n] += (0.34 * sig).astype(np.float32)
        # arpeggio 16ths, filtered pluck
        for k in range(16):
            nm = chord[k % len(chord)]
            f = note(nm) * 2
            n = int(0.24 * SR); t = np.arange(n) / SR
            sig = osc(f, n, 'tri') * 0.6 + osc(f * 2.01, n, 'sine') * 0.25
            sig = bandpass(sig.astype(np.float32), 1500 + (k % 4) * 260, 1.4)
            sig *= env_ad(n, 0.002, 0.10, 2)
            i = b0 + int(round((k * 0.25 + 0.02) * BEAT * SR))
            out[i:i + n] += (0.10 * sig).astype(np.float32)
        # warm pad on the downbeat
        for nm in chord:
            n = int(BAR * 0.98 * SR); t = np.arange(n) / SR
            f = note(nm)
            sig = osc(f, n, 'saw', 0.2) + osc(f * 1.004, n, 'saw', 1.1)
            sig = lowpass(sig.astype(np.float32), 700, 2) * (np.clip(t / 0.4, 0, 1) * np.exp(-t / 3.2))
            out[b0:b0 + n] += (0.030 * sig).astype(np.float32)
        # kick 1 & 3, snare 2 & 4
        for bt in [0.0, 2.0]:
            n = int(0.32 * SR); t = np.arange(n) / SR
            f = 90 * np.exp(-t * 22) + 38
            sig = np.sin(2 * np.pi * np.cumsum(f) / SR) * env_ad(n, 0.001, 0.12)
            sig += rng.standard_normal(n).astype(np.float32) * 0.05 * np.exp(-t / 0.015)
            i = b0 + int(round(bt * BEAT * SR))
            out[i:i + n] += (0.42 * sig).astype(np.float32)
        for bt in [1.0, 3.0]:
            n = int(0.2 * SR); t = np.arange(n) / SR
            sig = highpass(rng.standard_normal(n).astype(np.float32), 1600) * env_ad(n, 0.001, 0.06, 2)
            sig += 0.3 * np.sin(2 * np.pi * 180 * t) * env_ad(n, 0.001, 0.04)
            i = b0 + int(round(bt * BEAT * SR))
            out[i:i + n] += (0.16 * sig).astype(np.float32)
        for k in range(8):
            n = int(0.07 * SR)
            sig = highpass(rng.standard_normal(n).astype(np.float32), 6000) * env_ad(n, 0.001, 0.025)
            i = b0 + int(round((k * 0.5 + (0.04 if k % 2 else 0)) * BEAT * SR))
            out[i:i + n] += (0.045 * sig).astype(np.float32)
    m = np.tile(out, nloops)[:N]
    m = lowpass(m, 11000, 2)
    m /= max(1e-6, np.max(np.abs(m)))
    return m.astype(np.float32) * 0.9

music = make_music()

# ---------------------------------------------------------------- SFX
sfx = np.zeros(N, dtype=np.float32)
def add(t, arr, gain=0.5):
    i = int(round(t * SR))
    if i < 0 or i >= N: return
    j = min(N, i + len(arr))
    sfx[i:j] += (arr[:j - i] * gain).astype(np.float32)

def thud(dur=0.5, f0=80):
    n = int(dur * SR); t = np.arange(n) / SR
    f = f0 * np.exp(-t * 14) + 32
    sig = np.sin(2 * np.pi * np.cumsum(f) / SR) * env_ad(n, 0.001, 0.22, 3)
    sig += rng.standard_normal(n).astype(np.float32) * 0.12 * env_ad(n, 0.001, 0.02, 2)
    return sig.astype(np.float32)

def shutter(dur=0.18):
    n = int(dur * SR)
    sig = highpass(rng.standard_normal(n).astype(np.float32), 1800) * env_ad(n, 0.0005, 0.02, 2)
    sig += highpass(rng.standard_normal(n).astype(np.float32), 900) * env_ad(n, 0.05, 0.03, 2) * 0.7
    return sig.astype(np.float32)

def ding(dur=0.9, f=1568):
    n = int(dur * SR); t = np.arange(n) / SR
    sig = np.sin(2 * np.pi * f * t) * 0.6 + np.sin(2 * np.pi * f * 2.01 * t) * 0.25 + np.sin(2 * np.pi * f * 3.02 * t) * 0.1
    return (sig * env_ad(n, 0.001, 0.3, 2)).astype(np.float32)

def whoosh(dur=0.55):
    n = int(dur * SR); t = np.arange(n) / SR
    noise = rng.standard_normal(n).astype(np.float32)
    sig = bandpass(noise, 1200, 0.7) * np.sin(np.pi * t / dur) ** 1.4
    return sig.astype(np.float32)

def click(dur=0.07):
    n = int(dur * SR)
    sig = highpass(rng.standard_normal(n).astype(np.float32), 3200) * env_ad(n, 0.0005, 0.008, 2)
    return (sig * 1.2).astype(np.float32)

def riser(dur=2.6):
    n = int(dur * SR); t = np.arange(n) / SR
    noise = rng.standard_normal(n).astype(np.float32)
    sweep = 300 + 5200 * (t / dur) ** 2
    sig = np.zeros(n, dtype=np.float32)
    for k in range(0, n, 512):
        seg = min(512, n - k)
        b, a = signal.iirpeak(min(0.99, sweep[k] / (SR / 2)), 1.1)
        sig[k:k + seg] = signal.lfilter(b, a, noise[k:k + seg])
    return (sig * (t / dur) ** 1.6).astype(np.float32)

def cash(dur=0.9):
    n = int(dur * SR); t = np.arange(n) / SR
    sig = np.zeros(n, dtype=np.float32)
    for k, f in enumerate([1320, 1760, 2640, 3520]):
        sig += np.sin(2 * np.pi * f * t + k) * np.exp(-t / (0.12 + k * 0.05)) * 0.25
    sig += np.sin(2 * np.pi * 180 * t) * np.exp(-t / 0.05) * 0.4
    return (sig * np.clip(t / 0.002, 0, 1)).astype(np.float32)

def chord_hit(names, dur=1.4):
    n = int(dur * SR); t = np.arange(n) / SR
    sig = np.zeros(n, dtype=np.float32)
    for nm in names:
        f = note(nm)
        sig += osc(f, n, 'saw') * 0.3 + osc(f * 2, n, 'sine') * 0.2
    sig = lowpass(sig.astype(np.float32), 2400, 2) * np.exp(-t / 0.5)
    return sig.astype(np.float32)

# beat-synced SFX
add(0.55, shutter(), 0.55)                 # hook photo
add(1.45, shutter(), 0.4)
add(9.7, thud(0.45, 70), 0.24)             # king
add(14.9, ding(0.8, 1174), 0.13)           # deal
add(20.5, ding(0.9, 1568), 0.11)           # CES
add(27.95, thud(0.6, 60), 0.28)            # betrayal
add(34.3, whoosh(0.7), 0.14)               # twist
add(40.55, shutter(), 0.55)                # press flashes
add(41.1, shutter(), 0.42)
add(43.7, shutter(), 0.6)
add(44.3, shutter(), 0.36)
add(46.3, thud(0.5, 65), 0.24)             # Ohga angry
add(52.1, chord_hit(['A3', 'C4', 'E4']), 0.05)  # hero
add(58.3, click(0.08), 0.3)
add(60.7, click(0.08), 0.25)
add(63.9, ding(0.7, 1318), 0.10)           # devs
add(69.8, click(0.06), 0.18)
add(71.7, click(0.06), 0.16)
add(72.6, click(0.06), 0.16)
add(73.05, riser(2.55), 0.12)              # launch riser
add(75.62, thud(0.7, 55), 0.32)            # launch impact
add(75.7, cash(0.9), 0.14)
add(80.1, cash(0.9), 0.16)                 # 100m
add(83.55, thud(0.55, 62), 0.22)           # dethroned
add(84.0, cash(0.9), 0.12)
add(92.8, chord_hit(['A2', 'C3', 'E3', 'A3'], 2.2), 0.10)   # end pad
add(97.2, ding(1.1, 1760), 0.10)

for t in BEAT_TIMES[1:]:
    add(max(0, t - 0.16), whoosh(0.45), 0.07)

# ---------------------------------------------------------------- mix
vo = load_mono('public/playstation/voice.wav')
vo = highpass(vo, 70, 2)
vo = vo / max(1e-6, np.max(np.abs(vo))) * 0.92

# voice activity -> smooth duck envelope (music -8 dB under speech)
win = int(0.05 * SR)
rms = np.sqrt(np.convolve(vo * vo, np.ones(win) / win, mode='same')).astype(np.float32)
act = np.clip(rms / 0.03, 0, 1)
duck = np.zeros(N, dtype=np.float32)
a = np.exp(-1.0 / (0.02 * SR)); r = np.exp(-1.0 / (0.35 * SR))
for i in range(N):
    target = 1.0 - 0.78 * act[i]
    coeff = a if target < duck[i] else r
    duck[i] = target * (1 - coeff) + duck[i] * coeff if i else target
duck[0] = 1.0

fade = np.ones(N, dtype=np.float32)
fade[:int(0.8 * SR)] = np.linspace(0, 1, int(0.8 * SR))
fade[-int(1.5 * SR):] = np.linspace(1, 0, int(1.5 * SR))
music = music * duck * fade * 0.50
sfx = sfx * 0.85

mix = vo + music + sfx
peak = np.max(np.abs(mix))
if peak > 0.98:
    mix *= 0.98 / peak

wav = np.clip(mix, -1, 1)
pcm = (wav * 32767).astype(np.int16)
with wave.open('/tmp/playstation_mix.wav', 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())

# two-pass loudnorm: a single pass always undershoots the target, so measure first
p1 = subprocess.run([
    'ffmpeg', '-hide_banner', '-i', '/tmp/playstation_mix.wav',
    '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'
], capture_output=True, text=True)
import json as _json
_m = p1.stderr.rfind('{'); _stats = _json.loads(p1.stderr[_m:p1.stderr.rfind('}') + 1])
print('pass1', {k: _stats[k] for k in ('input_i', 'input_tp', 'input_lra', 'target_offset')})
_loud = (f"loudnorm=I=-14:TP=-1.5:LRA=11"
         f":measured_I={_stats['input_i']}:measured_TP={_stats['input_tp']}"
         f":measured_LRA={_stats['input_lra']}:measured_thresh={_stats['input_thresh']}"
         f":offset={_stats['target_offset']}:linear=true:print_format=summary")
subprocess.check_call([
    'ffmpeg', '-y', '-loglevel', 'error', '-i', '/tmp/playstation_mix.wav',
    '-af', _loud,
    '-ar', str(SR), '-ac', '2', '-c:a', 'pcm_s16le', 'public/playstation/master.wav'
])

# linear loudnorm still lands a fraction under target; trim the residual with one makeup pass
def _lufs(path):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-i', path,
                        '-af', 'loudnorm=print_format=json', '-f', 'null', '-'],
                       capture_output=True, text=True)
    j = r.stderr.rfind('{')
    return float(_json.loads(r.stderr[j:r.stderr.rfind('}') + 1])['input_i'])

for _ in range(3):
    _delta = -14.0 - _lufs('public/playstation/master.wav')
    print('residual', round(_delta, 2), 'dB')
    if abs(_delta) <= 0.1:
        break
    subprocess.check_call([
        'ffmpeg', '-y', '-loglevel', 'error', '-i', 'public/playstation/master.wav',
        '-af', f'volume={_delta}dB,alimiter=limit=0.841:level=disabled',
        '-ar', str(SR), '-ac', '2', '-c:a', 'pcm_s16le', '/tmp/playstation_master_tmp.wav'
    ])
    os.replace('/tmp/playstation_master_tmp.wav', 'public/playstation/master.wav')
subprocess.check_call([
    'ffmpeg', '-y', '-loglevel', 'error', '-i', 'public/playstation/master.wav',
    '-c:a', 'libmp3lame', '-b:a', '192k', 'public/playstation/master.mp3'
])
print('master.wav + master.mp3 written', DUR, 's')
