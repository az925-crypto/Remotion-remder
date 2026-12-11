#!/usr/bin/env python3
"""Mix the ElevenLabs VO + a public-domain American fiddle bed (Wikimedia Commons,
"Sallie Johnson & Billy in the Lowground", Public domain) + procedural SFX synced to the 16 beats
-> broadcast-ready -14 LUFS public/kfc/master.mp3.

BGM source (fetch first):
  curl -sL -o /tmp/opencode/kfc_bgm.ogg "https://upload.wikimedia.org/wikipedia/commons/5/55/SallieJohnson%26BillyInTheLowground.ogg"
"""
import subprocess, wave, numpy as np

SR = 48000
DUR = 109.244
N = int(round(DUR * SR))
BGM_SRC = '/tmp/opencode/kfc_bgm.ogg'


def load_wav_mono(path):
    raw = subprocess.check_output(['ffmpeg', '-y', '-loglevel', 'error', '-i', path,
        '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'])
    x = np.frombuffer(raw, dtype=np.float32).copy()
    if len(x) < N:
        x = np.pad(x, (0, N - len(x)))
    return x[:N]


vo = load_wav_mono('public/kfc/voice.wav')

# old-time fiddle: trim the top, carve the 2.2 kHz voice band, gentle floor
subprocess.check_call(['ffmpeg', '-y', '-loglevel', 'error', '-i', BGM_SRC, '-t', str(DUR),
    '-af', 'highpass=f=110,lowpass=f=6800,equalizer=f=2200:t=q:w=1.3:g=-6,equalizer=f=320:t=q:w=1.0:g=-2,'
           'loudnorm=I=-16:TP=-1.5:LRA=10',
    '-ac', '1', '-ar', str(SR), '/tmp/kfc_bgm.wav'])
bgm = load_wav_mono('/tmp/kfc_bgm.wav')

t = np.arange(N, dtype=np.float32) / SR


def ramp(t0, t1, v0, v1):
    u = np.clip((t - t0) / max(1e-4, t1 - t0), 0, 1)
    return v0 + (v1 - v0) * u


def seg(t0, t1, v):
    return np.where((t >= t0) & (t < t1), v, np.float32(0))


# beat starts (s): hook 0 · crash 10.357 · check 18.552 · choice 27.203 · recipe 30.623 · road 36.985
# pitch 44.322 · no 50.802 · sleep 57.614 · count 65.026 · turn 70.909 · yes 77.435 · boom 82.24
# empire 86.978 · sell 93.08 · end 101.216
env = np.zeros(N, dtype=np.float32)
env = np.maximum(env, seg(0, 10.4, 0.11))
env = np.maximum(env, seg(10.4, 18.55, 0.13))
env = np.maximum(env, seg(18.55, 30.62, 0.06))          # the broke, quiet home
env = np.maximum(env, seg(30.62, 36.98, 0.11))          # warm kitchen
env = np.maximum(env, seg(36.98, 44.32, 0.15))          # open road
env = np.maximum(env, seg(44.32, 50.8, 0.12))
env = np.maximum(env, seg(50.8, 57.61, 0.14))           # the doors
env = np.maximum(env, seg(57.61, 65.03, 0.045))         # sleeping in the car (rain takes over)
env = np.maximum(env, seg(65.03, 70.91, 0.13))
env = np.maximum(env, seg(70.91, 77.44, 0.145))
env = np.maximum(env, seg(77.44, 82.24, 0.165))
env = np.maximum(env, seg(82.24, 93.08, 0.175))         # boom / empire
env = np.maximum(env, seg(93.08, 101.22, 0.185))        # the sale
env = np.maximum(env, seg(101.22, DUR, 0.16))           # golden finale
env *= np.clip((t - 0.0) / 0.7, 0, 1)                   # fade in
env *= np.clip((DUR - t) / 1.6, 0, 1)                   # fade out
# dip under the sad lines and lift on the turn
env = np.where((t >= 19.0) & (t < 26.5), env * 0.55, env)
env = np.where((t >= 27.4) & (t < 30.4), env * 0.6, env)
env = np.where((t >= 58.0) & (t < 63.0), env * 0.5, env)
env = np.where((t >= 71.5) & (t < 76.5), env * 0.75, env)
bgm = bgm * env

sfx = np.zeros(N, dtype=np.float32)
rng = np.random.default_rng(1964)


def add(start_s, arr, gain=1.0):
    i0 = int(round(start_s * SR))
    if i0 < 0 or i0 >= N:
        return
    i1 = min(N, i0 + len(arr))
    sfx[i0:i1] += (arr[:i1 - i0] * gain).astype(np.float32)


def pop(dur=0.05, f0=320.0):
    n = int(dur * SR); tt = np.arange(n) / SR
    return 0.45 * rng.standard_normal(n) * np.exp(-tt / 0.008) + 0.55 * np.sin(2 * np.pi * f0 * tt) * np.exp(-tt / 0.012)


def coin(dur=0.42):
    n = int(dur * SR); tt = np.arange(n) / SR
    sig = (np.sin(2 * np.pi * 2480 * tt) * 0.5 + np.sin(2 * np.pi * 3720 * tt) * 0.3 + np.sin(2 * np.pi * 5100 * tt) * 0.2)
    return sig * np.exp(-tt / 0.12) * np.clip(tt / 0.003, 0, 1)


def ding(dur=0.6, f=1568.0):
    n = int(dur * SR); tt = np.arange(n) / SR
    return (np.sin(2 * np.pi * f * tt) * 0.65 + np.sin(2 * np.pi * f * 2 * tt) * 0.35) * np.exp(-tt / 0.19) * np.clip(tt / 0.004, 0, 1)


def thud(dur=0.5, f0=95.0):
    n = int(dur * SR); tt = np.arange(n) / SR
    freq = f0 * np.exp(-tt * 5.0) + 32.0
    return np.sin(2 * np.pi * np.cumsum(freq) / SR) * np.exp(-tt / 0.15) + rng.standard_normal(n) * 0.2 * np.exp(-tt / 0.03)


def whoosh(dur=0.34):
    n = int(dur * SR); tt = np.arange(n) / SR
    soft = np.convolve(rng.standard_normal(n), np.ones(18) / 18.0, mode='same')
    return soft * np.sin(np.pi * tt / dur) ** 1.5


def slam(dur=0.6):
    """car door / restaurant door: low thud + short rattling click"""
    n = int(dur * SR); tt = np.arange(n) / SR
    body = np.sin(2 * np.pi * np.cumsum(75 * np.exp(-tt * 8) + 40) / SR) * np.exp(-tt / 0.18)
    click = rng.standard_normal(n) * np.exp(-tt / 0.02) * 0.4
    ring = np.sin(2 * np.pi * 240 * tt) * np.exp(-tt / 0.05) * 0.25
    return body + click + ring


def crunch(dur=0.34):
    """bite into fried chicken"""
    n = int(dur * SR); tt = np.arange(n) / SR
    noise = rng.standard_normal(n)
    hp = noise - np.convolve(noise, np.ones(6) / 6.0, mode='same')
    return hp * np.exp(-tt / 0.06) * (0.6 + 0.4 * np.sin(2 * np.pi * 26 * tt))


def jingle(dur=0.9):
    n = int(dur * SR); out = np.zeros(n)
    for i, f in enumerate([1318.5, 1760.0, 2093.0]):
        off = int(i * 0.12 * SR)
        s = ding(0.5, f) * 0.6
        out[off:off + len(s)] += s[:max(0, n - off)]
    return out


def tick(dur=0.09, f=1200.0):
    n = int(dur * SR); tt = np.arange(n) / SR
    return np.sin(2 * np.pi * f * tt) * np.exp(-tt / 0.02) * 0.8


def rain(dur):
    n = int(dur * SR)
    soft = np.convolve(rng.standard_normal(n), np.ones(24) / 24.0, mode='same')
    hiss = rng.standard_normal(n) * 0.25
    return (soft * 0.9 + hiss * 0.35)


def rumble(dur=2.4, f0=46.0):
    n = int(dur * SR); tt = np.arange(n) / SR
    return np.sin(2 * np.pi * (f0 + 6 * np.sin(2 * np.pi * 0.4 * tt)) * tt) * np.exp(-tt / 1.1) * 0.9


def cheer(dur=2.6):
    n = int(dur * SR); tt = np.arange(n) / SR
    soft = np.convolve(rng.standard_normal(n), np.ones(30) / 30.0, mode='same')
    envl = np.clip(tt / 0.25, 0, 1) * np.clip((dur - tt) / 0.7, 0, 1)
    return soft * envl * 1.4 + np.sin(2 * np.pi * 520 * tt) * envl * 0.05


# ---------------- beat SFX ----------------
add(0.35, slam(), 0.34)                       # hook: the old car door
add(6.55, ding(0.8, 2093.0), 0.16)           # hook: the golden bucket gleam
add(10.45, whoosh(0.5), 0.16)                # crash: new interstate
add(12.9, whoosh(0.42), 0.14)
add(16.1, thud(0.6, 86), 0.22)               # crash: the diner goes quiet
add(18.75, pop(0.06, 260), 0.10)             # check: paper
add(22.75, thud(0.5, 80), 0.16)
add(27.4, pop(0.05, 300), 0.09)              # choice: cheque set down
add(30.3, pop(0.05, 340), 0.10)              # choice: white jacket
add(30.75, thud(0.42, 150), 0.18)            # recipe: pressure cooker on the table
add(34.25, ding(0.5, 1318.0), 0.13)          # recipe: spice jars
add(36.3, ding(0.55, 1760.0), 0.12)
add(38.25, slam(0.7), 0.30)                  # road: boot lid
add(43.2, whoosh(0.7), 0.15)                 # road: pulling away
add(44.45, jingle(0.7), 0.14)                # pitch: diner bell
add(46.95, pop(0.05, 300), 0.11)             # pitch: plate down
add(50.15, crunch(), 0.20)                   # pitch: bite
add(50.9, slam(0.55), 0.26)                  # no: door 1
add(53.72, slam(0.55), 0.28)                 # no: door 2
add(55.5, slam(0.65), 0.32)                  # no: door 3
add(57.65, rain(7.3), 0.20)                  # sleep: rain on the roof
add(60.6, rumble(2.2), 0.20)                 # sleep: distant thunder
add(65.1, tick(0.1, 900), 0.20)              # count: counter
add(68.3, tick(0.1, 1300), 0.22)
add(70.3, tick(0.12, 1900), 0.24)
add(74.15, crunch(), 0.22)                   # turn: the owner bites
add(76.8, jingle(1.0), 0.20)                 # turn: stars
add(77.5, slam(0.5), 0.16)                   # yes: hand clap / shake
add(81.3, jingle(1.1), 0.18)
add(82.3, whoosh(0.6), 0.18)                 # boom: the word spreads
add(84.9, whoosh(0.45), 0.14)
add(86.4, cheer(3.2), 0.18)
add(87.05, coin(), 0.16)                     # empire: cash register
add(88.65, coin(), 0.18)
add(92.7, jingle(1.2), 0.16)
add(93.15, coin(0.5), 0.2)                   # sell: coins cascade
for i in range(6):
    add(93.3 + i * 0.12, coin(0.4), 0.14 - i * 0.012)
add(97.25, whoosh(0.5), 0.14)
add(100.9, cheer(2.6), 0.16)
add(101.3, ding(0.9, 1046.5), 0.14)           # end: the warm "one yes"
add(108.5, ding(1.2, 784.0), 0.12)

mix = vo + bgm + sfx
peak = float(np.max(np.abs(mix)))
if peak > 0.95:
    mix *= 0.95 / peak

pcm = (np.clip(mix, -1.0, 1.0) * 32767.0).astype(np.int16)
with wave.open('/tmp/kfc_master_pre.wav', 'wb') as wf:
    wf.setnchannels(1); wf.setsampwidth(2); wf.setframerate(SR); wf.writeframes(pcm.tobytes())

subprocess.check_call(['ffmpeg', '-y', '-loglevel', 'error', '-i', '/tmp/kfc_master_pre.wav',
    '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', str(SR), '-ac', '2',
    '-c:a', 'libmp3lame', '-b:a', '192k', 'public/kfc/master.mp3'])
print('Created public/kfc/master.mp3')
