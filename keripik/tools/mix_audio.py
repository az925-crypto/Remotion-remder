#!/usr/bin/env python3
"""Mix the ElevenLabs voiceover + a gentle 1850s parlor 'piano' bed (synthesised, copyright-free)
+ synced procedural SFX into a broadcast-ready -14 LUFS stereo master (public/keripik/master.mp3).

Run from the project root:  python3 tools/mix_audio.py
The voice.wav is already loudnorm'ed to -14 LUFS; the music bed sits ~-18 dB under it and ducks a
little on the frustration beats (reject/mad) and blooms on the golden finale (boom/end).
"""
import subprocess, wave
import numpy as np

SR = 48000
VOICE_END = 107.468
DUR = VOICE_END + 0.6          # small tail so the last word is not clipped
N = int(round(DUR * SR))
T = np.arange(N, dtype=np.float32) / SR

# beat starts (SHOT_REAL, seconds)
R = {'hook': 0.0, 'place': 9.770, 'order': 17.653, 'thick': 24.075, 'return': 31.332, 'second': 36.707,
     'reject': 42.526, 'mad': 48.728, 'slice': 54.277, 'fry': 59.556, 'dare': 65.558, 'crunch': 72.403,
     'shock': 78.512, 'hit': 84.063, 'boom': 90.440, 'end': 98.907}

def load_wav_mono(path):
    raw = subprocess.check_output(['ffmpeg', '-y', '-loglevel', 'error', '-i', path,
                                   '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'])
    x = np.frombuffer(raw, dtype=np.float32).copy()
    if len(x) < N:
        x = np.pad(x, (0, N - len(x)))
    return x[:N]

vo = load_wav_mono('public/keripik/voice.wav')

# ----------------------------------------------------------------- 1. parlor BGM (synthesised 3/4)
# A soft I-V-vi-IV broken-chord waltz, "music box / piano" tone. Copyright-free (generated here).
def tone(freq, dur, amp=0.6, decay=2.4, h=[1.0, 0.35, 0.16, 0.08]):
    n = int(dur * SR); tt = np.arange(n) / SR
    sig = np.zeros(n)
    for k, a in enumerate(h, start=1):
        sig += a * np.sin(2 * np.pi * freq * k * tt)
    env = np.exp(-tt * decay) * (1 - np.exp(-tt / 0.004))
    # gentle attack click suppression
    return sig * env * amp

NOTE = {'C3':130.81,'D3':146.83,'E3':164.81,'F3':174.61,'G3':196.00,'A3':220.00,'B3':246.94,
        'C4':261.63,'D4':293.66,'E4':329.63,'F4':349.23,'G4':392.00,'A4':440.00,'B4':493.88,
        'C5':523.25,'D5':587.33,'E5':659.25,'G5':783.99,'A5':880.00}
# chord per bar (root, 3rd, 5th) -> broken-chord pattern per 3/4 bar
PROG = [('C3','E4','G4'), ('G3','D4','B4'), ('A3','C4','E4'), ('F3','A3','C4')]
bgm = np.zeros(N, dtype=np.float32)

def add(sig, at, amp=1.0):
    i0 = int(round(at * SR))
    if i0 >= N or i0 < 0:
        return
    i1 = min(N, i0 + len(sig))
    bgm[i0:i1] += (sig[:i1 - i0] * amp).astype(np.float32)

bpm = 96.0
beat = 60.0 / bpm           # 0.625 s per beat
bar = 3 * beat              # 1.875 s per bar
nbar = int(DUR / bar) + 1
for b in range(nbar):
    t0 = b * bar
    root, third, fifth = PROG[b % len(PROG)]
    # bass on beat 1
    add(tone(NOTE[root], beat * 1.6, 0.5, 2.0), t0)
    # broken chord on beats 2 and 3 (and a light off-beat 5th)
    add(tone(NOTE[third], beat * 1.1, 0.34, 2.6), t0 + beat)
    add(tone(NOTE[fifth], beat * 1.1, 0.34, 2.6), t0 + 2 * beat)
    add(tone(NOTE[root] * 2, beat * 0.9, 0.16, 3.2), t0 + 1.5 * beat)
    # a sparse melody every other bar
    if b % 2 == 0:
        mel = fifth if b % 4 == 0 else third
        add(tone(NOTE[mel] * 2, beat * 1.4, 0.22, 2.2), t0 + beat * 0.5)

# ----------------------------------------------------------------- 2. story-aware BGM envelope
def ramp(t, t0, t1, v0, v1):
    u = np.clip((t - t0) / max(1e-4, t1 - t0), 0, 1)
    return v0 + (v1 - v0) * u

env = np.full(N, 0.16, dtype=np.float32)
env = np.where(T < 0.6, ramp(T, 0.0, 0.6, 0.0, 0.16), env)
# frustration dip (reject .. mad..slice)
env = np.where((T >= R['reject'] - 0.2) & (T < R['reject'] + 0.6), ramp(T, R['reject'] - 0.2, R['reject'] + 0.6, 0.16, 0.09), env)
env = np.where((T >= R['reject'] + 0.6) & (T < R['slice'] - 0.3), 0.09, env)
env = np.where((T >= R['slice'] - 0.3) & (T < R['slice'] + 0.5), ramp(T, R['slice'] - 0.3, R['slice'] + 0.5, 0.09, 0.16), env)
# golden finale bloom (boom .. end)
env = np.where((T >= R['boom']) & (T < R['boom'] + 1.0), ramp(T, R['boom'], R['boom'] + 1.0, 0.16, 0.2), env)
env = np.where((T >= R['boom'] + 1.0) & (T < DUR - 1.6), 0.2, env)
env = np.where(T >= DUR - 1.6, ramp(T, DUR - 1.6, DUR, 0.2, 0.0), env)
bgm *= env

# ----------------------------------------------------------------- 3. procedural SFX
sfx = np.zeros(N, dtype=np.float32)
rng = np.random.default_rng(7)

def add_sfx(start_s, arr, gain=1.0):
    i0 = int(round(start_s * SR))
    if i0 < 0 or i0 >= N:
        return
    i1 = min(N, i0 + len(arr))
    sfx[i0:i1] += (arr[:i1 - i0] * gain).astype(np.float32)

def noise(n):
    return rng.standard_normal(n).astype(np.float32)

def make_whoosh(dur=0.3, cut=0.5):
    n = int(dur * SR); tt = np.arange(n) / SR
    x = noise(n); k = np.ones(max(2, int(10 * cut))) / (10 * cut)
    soft = np.convolve(x, k, mode='same')
    return soft * (np.sin(np.pi * tt / dur) ** 1.4)

def make_slice(dur=0.14):
    n = int(dur * SR); tt = np.arange(n) / SR
    x = noise(n)
    # high, thin air
    sig = np.convolve(x, np.ones(3) / 3, mode='same') - np.convolve(x, np.ones(25) / 25, mode='same')
    return sig * np.exp(-tt / 0.05) * np.clip(tt / 0.004, 0, 1)

def make_thud(dur=0.4, f0=100.0):
    n = int(dur * SR); tt = np.arange(n) / SR
    freq = f0 * np.exp(-tt * 5.5) + 34.0
    phase = 2 * np.pi * np.cumsum(freq) / SR
    return np.sin(phase) * np.exp(-tt / 0.13) + noise(n) * 0.15 * np.exp(-tt / 0.02)

def make_ting(dur=0.5):
    n = int(dur * SR); tt = np.arange(n) / SR
    s = 0.6 * np.sin(2 * np.pi * 2350 * tt) + 0.3 * np.sin(2 * np.pi * 3520 * tt) + 0.12 * np.sin(2 * np.pi * 5290 * tt)
    return s * np.exp(-tt / 0.16) * np.clip(tt / 0.003, 0, 1)

def make_chime(dur=0.8):
    n = int(dur * SR); tt = np.arange(n) / SR
    s = np.sin(2 * np.pi * 1318 * tt) * 0.5 + np.sin(2 * np.pi * 1760 * tt) * 0.35 + np.sin(2 * np.pi * 2637 * tt) * 0.2
    return s * np.exp(-tt / 0.28) * np.clip(tt / 0.004, 0, 1)

def make_crunch(dur=0.5):
    n = int(dur * SR); tt = np.arange(n) / SR
    x = noise(n)
    # crunchy transient train
    envl = np.exp(-tt / 0.18)
    crack = (rng.random(n) > 0.86).astype(np.float32) * noise(n) * 2.2
    return (x * 0.5 + crack) * envl * np.clip(tt / 0.002, 0, 1)

def make_sizzle(dur):
    n = int(dur * SR); tt = np.arange(n) / SR
    x = noise(n)
    # band-limited sizzle around 4-7 kHz
    hp = np.convolve(x, np.ones(4) / 4, mode='same') - np.convolve(x, np.ones(40) / 40, mode='same')
    gate = 0.5 + 0.5 * np.sin(2 * np.pi * 7 * tt) * 0.3
    return hp * gate

def make_cheer(dur=1.4):
    n = int(dur * SR); tt = np.arange(n) / SR
    x = noise(n)
    bp = np.convolve(x, np.ones(60) / 60, mode='same') - np.convolve(x, np.ones(200) / 200, mode='same')
    win = np.clip(tt / 0.15, 0, 1) * np.exp(-np.maximum(0, tt - 0.5) / 0.5)
    return bp * win

# hook: knife WHOOSH + a golden sparkle on the chips reveal
add_sfx(R['hook'] + 0.4, make_whoosh(0.28), 0.16)
add_sfx(R['hook'] + 7.3, make_chime(0.9), 0.16)
# place: soft outdoors pad (skip music already) -> a distant bird chiff
add_sfx(R['place'] + 1.2, make_chime(0.35) * 0.5, 0.06)
# order: menu paper rustle
add_sfx(R['order'] + 2.6, make_whoosh(0.22, 0.8), 0.12)
# thick: plate set down + a small bite
add_sfx(R['thick'] + 0.4, make_thud(0.3, 120), 0.18)
add_sfx(R['thick'] + 4.6, make_crunch(0.3), 0.10)
# return: plate scrape/push + a door knock
add_sfx(R['return'] + 0.5, make_whoosh(0.25, 0.7), 0.12)
add_sfx(R['return'] + 4.0, make_thud(0.28, 140), 0.12)
# second: knife slices + sizzle starts
for k in range(4):
    add_sfx(R['second'] + 1.6 + k * 0.26, make_slice(0.14), 0.14)
add_sfx(R['second'] + 3.4, make_sizzle(2.6), 0.06)
# reject: door + thud
add_sfx(R['reject'] + 0.3, make_thud(0.4, 110), 0.22)
add_sfx(R['reject'] + 1.2, make_whoosh(0.2, 0.6), 0.10)
# mad: anger sting (low cluster)
nst = int(0.6 * SR); tt = np.arange(nst) / SR
sting = (np.sin(2 * np.pi * 110 * tt) + np.sin(2 * np.pi * 116 * tt) + np.sin(2 * np.pi * 165 * tt)) * np.exp(-tt / 0.25) * 0.18
add_sfx(R['mad'] + 0.2, sting.astype(np.float32), 0.8)
# slice: rapid paper-thin slices
for k in range(10):
    add_sfx(R['slice'] + 0.6 + k * 0.28, make_slice(0.1), 0.13)
# fry: long sizzle + salt shimmer + bubbling
add_sfx(R['fry'] + 0.2, make_sizzle(6.0), 0.11)
add_sfx(R['fry'] + 3.4, make_chime(0.5) * 0.5, 0.08)
# dare: fork ting on the crisp plate
add_sfx(R['dare'] + 1.1, make_ting(), 0.16)
add_sfx(R['dare'] + 1.55, make_ting(), 0.10)
# crunch: the big KREK
add_sfx(R['crunch'] + 3.6, make_crunch(0.55), 0.30)
# shock: happy sparkle
add_sfx(R['shock'] + 3.6, make_chime(0.9), 0.16)
add_sfx(R['shock'] + 3.9, make_chime(1.0), 0.10)
# hit: crowd cheer + plates
add_sfx(R['hit'] + 4.5, make_cheer(1.6), 0.10)
# boom: supermarket blip + cash register-ish ting
add_sfx(R['boom'] + 0.6, make_chime(0.4), 0.07)
add_sfx(R['boom'] + 5.0, make_ting(), 0.08)
# end: triumphant jingle chime + coin sparkle
add_sfx(R['end'] + 0.4, make_chime(1.4), 0.18)
add_sfx(R['end'] + 5.4, make_chime(1.6), 0.20)
add_sfx(R['end'] + 5.8, make_ting(), 0.10)

# ----------------------------------------------------------------- 4. mix + peak guard + loudnorm
mix = vo + bgm + sfx
peak = float(np.max(np.abs(mix)))
if peak > 0.95:
    mix *= 0.95 / peak

tmp = '/tmp/keripik_master_pre.wav'
pcm = (np.clip(mix, -1.0, 1.0) * 32767.0).astype(np.int16)
with wave.open(tmp, 'wb') as wf:
    wf.setnchannels(1); wf.setsampwidth(2); wf.setframerate(SR)
    wf.writeframes(pcm.tobytes())

subprocess.check_call(['ffmpeg', '-y', '-loglevel', 'error', '-i', tmp,
                       '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11',
                       '-ar', str(SR), '-ac', '2', '-b:a', '192k', 'public/keripik/master.mp3'])
print('Created public/keripik/master.mp3  (DUR=%.2fs)' % DUR)