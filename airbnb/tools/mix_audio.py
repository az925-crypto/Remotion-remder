#!/usr/bin/env python3
"""Mix the ElevenLabs VO + a CC0 upbeat electronic bed (Wikimedia Commons, "Loyalty Freak Music -
Dance Robot ACTIVATE", CC-Zero) + procedural SFX synced to the 16 beats -> -14 LUFS public/airbnb/master.mp3.

BGM source (fetch first):
  curl -sL -o /tmp/opencode/airbnb_bgm.ogg "https://upload.wikimedia.org/wikipedia/commons/6/6e/Loyalty_Freak_Music_-_02_-_Dance_Robot_ACTIVATE.ogg"
"""
import subprocess, wave, numpy as np

SR = 48000
DUR = 123.716
N = int(round(DUR * SR))
BGM_SRC = '/tmp/opencode/airbnb_bgm.ogg'

# beat starts (s): hook 0 · start 9.645 · flop 18.899 · debt 28.295 · reject 34.662 · idea 39.363
# craft 46.096 · glue 53.342 · price 62.704 · doubt 69.456 · boom 76.19 · cash 82.814
# pitch 91.303 · turn 97.778 · quote 106.737 · end 116.057
B = dict(hook=0.0, start=9.645, flop=18.899, debt=28.295, reject=34.662, idea=39.363, craft=46.096,
         glue=53.342, price=62.704, doubt=69.456, boom=76.19, cash=82.814, pitch=91.303, turn=97.778,
         quote=106.737, end=116.057)


def load_wav_mono(path):
    raw = subprocess.check_output(['ffmpeg', '-y', '-loglevel', 'error', '-i', path,
        '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'])
    x = np.frombuffer(raw, dtype=np.float32).copy()
    if len(x) < N:
        x = np.pad(x, (0, N - len(x)))
    return x[:N]


vo = load_wav_mono('public/airbnb/voice.wav')

# upbeat electronic bed: keep it moving but carve the 2.2 kHz voice band + gentle floor
subprocess.check_call(['ffmpeg', '-y', '-loglevel', 'error', '-i', BGM_SRC, '-t', str(DUR),
    '-af', 'highpass=f=70,lowpass=f=9000,equalizer=f=2200:t=q:w=1.3:g=-7,equalizer=f=350:t=q:w=1.0:g=-2,'
           'loudnorm=I=-16:TP=-1.5:LRA=10',
    '-ac', '1', '-ar', str(SR), '/tmp/airbnb_bgm.wav'])
bgm = load_wav_mono('/tmp/airbnb_bgm.wav')

t = np.arange(N, dtype=np.float32) / SR


def seg(t0, t1, v):
    return np.where((t >= t0) & (t < t1), v, np.float32(0))


# per-beat music level: upbeat intro, dip on flop/debt/reject, lift on idea/boom/cash, warm finale
env = np.zeros(N, dtype=np.float32)
env = np.maximum(env, seg(B['hook'], B['start'], 0.115))
env = np.maximum(env, seg(B['start'], B['flop'], 0.13))
env = np.maximum(env, seg(B['flop'], B['debt'], 0.06))       # flop: deflated
env = np.maximum(env, seg(B['debt'], B['reject'], 0.05))     # debt: dark
env = np.maximum(env, seg(B['reject'], B['idea'], 0.055))    # rejected
env = np.maximum(env, seg(B['idea'], B['craft'], 0.135))     # the idea
env = np.maximum(env, seg(B['craft'], B['glue'], 0.12))
env = np.maximum(env, seg(B['glue'], B['price'], 0.09))      # night gluing
env = np.maximum(env, seg(B['price'], B['doubt'], 0.12))
env = np.maximum(env, seg(B['doubt'], B['boom'], 0.11))
env = np.maximum(env, seg(B['boom'], B['cash'], 0.155))      # media frenzy
env = np.maximum(env, seg(B['cash'], B['pitch'], 0.15))      # relief
env = np.maximum(env, seg(B['pitch'], B['turn'], 0.10))      # nervous interview
env = np.maximum(env, seg(B['turn'], B['quote'], 0.15))
env = np.maximum(env, seg(B['quote'], B['end'], 0.175))      # the deal
env = np.maximum(env, seg(B['end'], DUR, 0.185))             # finale
env *= np.clip((t - 0.0) / 0.7, 0, 1)
env *= np.clip((DUR - t) / 1.6, 0, 1)
# extra dips under the two most deflated lines
env = np.where((t >= B['debt']) & (t < B['reject']), env * 0.8, env)
bgm = bgm * env

sfx = np.zeros(N, dtype=np.float32)
rng = np.random.default_rng(2008)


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
    n = int(dur * SR); tt = np.arange(n) / SR
    body = np.sin(2 * np.pi * np.cumsum(75 * np.exp(-tt * 8) + 40) / SR) * np.exp(-tt / 0.18)
    click = rng.standard_normal(n) * np.exp(-tt / 0.02) * 0.4
    ring = np.sin(2 * np.pi * 240 * tt) * np.exp(-tt / 0.05) * 0.25
    return body + click + ring


def tick(dur=0.09, f=1200.0):
    n = int(dur * SR); tt = np.arange(n) / SR
    return np.sin(2 * np.pi * f * tt) * np.exp(-tt / 0.02) * 0.8


def jingle(dur=0.9):
    n = int(dur * SR); out = np.zeros(n)
    for i, f in enumerate([1318.5, 1760.0, 2093.0]):
        off = int(i * 0.12 * SR)
        s = ding(0.5, f) * 0.6
        out[off:off + len(s)] += s[:max(0, n - off)]
    return out


def cheer(dur=2.6):
    n = int(dur * SR); tt = np.arange(n) / SR
    soft = np.convolve(rng.standard_normal(n), np.ones(30) / 30.0, mode='same')
    envl = np.clip(tt / 0.25, 0, 1) * np.clip((dur - tt) / 0.7, 0, 1)
    return soft * envl * 1.4 + np.sin(2 * np.pi * 520 * tt) * envl * 0.05


def shutter(dur=0.12):
    """press-camera shutter: two tight clicks"""
    n = int(dur * SR); tt = np.arange(n) / SR; out = np.zeros(n)
    for off in (0.0, 0.045):
        i = int(off * SR); cl = rng.standard_normal(n - i) * np.exp(-tt[:n - i] / 0.004)
        out[i:] += cl * 0.8
    return out


def beep(dur=0.12, f=1000.0):
    n = int(dur * SR); tt = np.arange(n) / SR
    return np.sin(2 * np.pi * f * tt) * (tt < dur * 0.6) * 0.7


def sparkle(dur=1.1):
    n = int(dur * SR); out = np.zeros(n)
    for i, f in enumerate([2093.0, 2637.0, 3136.0, 4186.0]):
        off = int(i * 0.06 * SR); s = ding(0.4, f) * 0.5
        out[off:off + len(s)] += s[:max(0, n - off)]
    return out


# ---------------- beat SFX ----------------
add(B['hook'] + 0.2, whoosh(0.5), 0.15)          # hook: chart crash
add(B['hook'] + 1.2, pop(0.06, 260), 0.10)
add(B['hook'] + 6.9, coin(), 0.16)               # the $40 box gleam
add(B['start'] + 0.3, pop(0.05, 340), 0.10)      # start
add(B['start'] + 7.9, beep(0.12, 1046), 0.10)    # laptop page
add(B['flop'] + 2.4, thud(0.6, 80), 0.20)        # flop: deflate
add(B['flop'] + 3.4, beep(0.16, 300), 0.12)      # "0 pengguna"
add(B['debt'] + 1.1, pop(0.05, 240), 0.10)       # debt: bills
add(B['debt'] + 3.5, thud(0.45, 70), 0.16)
add(B['reject'] + 0.6, slam(0.5), 0.22)          # reject: chair
add(B['reject'] + 2.6, thud(0.5, 85), 0.18)
add(B['idea'] + 0.5, sparkle(1.1), 0.16)         # idea: eureka bulb
add(B['idea'] + 3.4, ding(0.7, 2637.0), 0.14)
add(B['craft'] + 0.5, beep(0.10, 1400), 0.14)    # craft: barcode scan
add(B['craft'] + 0.9, beep(0.10, 1400), 0.13)
add(B['craft'] + 2.4, whoosh(0.4), 0.12)
add(B['glue'] + 0.6, tick(0.06, 1600), 0.16)     # glue: tape clicks
add(B['glue'] + 1.2, tick(0.06, 1900), 0.14)
add(B['glue'] + 5.5, tick(0.06, 1700), 0.14)
add(B['price'] + 2.7, coin(0.5), 0.18)           # price: cash register
add(B['price'] + 3.0, coin(0.4), 0.14)
add(B['doubt'] + 2.9, tick(0.1, 700), 0.12)      # doubt: sneer blip
add(B['boom'] + 1.8, shutter(), 0.30)            # boom: press flashes
add(B['boom'] + 2.1, shutter(), 0.28)
add(B['boom'] + 2.5, shutter(), 0.30)
add(B['boom'] + 3.0, cheer(3.0), 0.16)
add(B['cash'] + 5.3, coin(0.5), 0.2)             # cash: coins
for i in range(5):
    add(B['cash'] + 5.5 + i * 0.12, coin(0.4), 0.13 - i * 0.012)
add(B['pitch'] + 0.4, tick(0.1, 900), 0.12)      # pitch: nervous ticks
add(B['pitch'] + 2.9, tick(0.1, 900), 0.12)
add(B['turn'] + 7.1, ding(0.8, 2349.0), 0.16)    # turn: the box reveal
add(B['quote'] + 7.8, ding(0.9, 1760.0), 0.14)   # quote: the deal
add(B['quote'] + 8.2, jingle(1.0), 0.16)
add(B['end'] + 0.2, whoosh(0.6), 0.14)           # end: pull-back
add(B['end'] + 2.0, jingle(1.2), 0.16)
add(B['end'] + 5.0, ding(1.2, 784.0), 0.13)

mix = vo + bgm + sfx
peak = float(np.max(np.abs(mix)))
if peak > 0.95:
    mix *= 0.95 / peak

pcm = (np.clip(mix, -1.0, 1.0) * 32767.0).astype(np.int16)
with wave.open('/tmp/airbnb_master_pre.wav', 'wb') as wf:
    wf.setnchannels(1); wf.setsampwidth(2); wf.setframerate(SR); wf.writeframes(pcm.tobytes())

subprocess.check_call(['ffmpeg', '-y', '-loglevel', 'error', '-i', '/tmp/airbnb_master_pre.wav',
    '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', str(SR), '-ac', '2',
    '-c:a', 'libmp3lame', '-b:a', '192k', 'public/airbnb/master.mp3'])
print('Created public/airbnb/master.mp3')