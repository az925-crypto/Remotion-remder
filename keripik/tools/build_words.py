#!/usr/bin/env python3
"""Build words.json for 13_keripik from ffmpeg silencedetect gaps of voice.wav.

The voice has 30 silence gaps -> 31 speech runs. Each beat covers a contiguous
set of runs (beat boundaries were matched to the silence gaps by cumulative
words/time). Words are allocated to the runs of a beat proportionally to run
duration (largest remainder), then spread inside each run by syllable weight,
so every beat's first word starts exactly at the beat's silence boundary
(=> timeline.py SHOT_REAL is exact).
"""
import json, re

# silence_start, silence_end  (ffmpeg silencedetect n=-32dB d=0.18)
SIL = [
    (4.332854, 4.680792), (9.121646, 9.770271), (17.097604, 17.652583),
    (23.640479, 24.075208), (27.324771, 27.720729), (30.892333, 31.332104),
    (32.762062, 33.157312), (36.220292, 36.707146), (37.336854, 37.762583),
    (42.145542, 42.525896), (44.763104, 45.096167), (48.351917, 48.727542),
    (50.631187, 50.889354), (53.884687, 54.276625), (59.214146, 59.555896),
    (65.224812, 65.558500), (68.102063, 68.409250), (71.841583, 72.402750),
    (74.478250, 74.732271), (77.491833, 77.871104), (78.095542, 78.511708),
    (80.432021, 80.755833), (83.708125, 84.062625), (85.331875, 85.523771),
    (86.863271, 87.077292), (90.124979, 90.439625), (91.173625, 91.380250),
    (98.477458, 98.907104), (101.783125, 102.086208), (107.223125, 107.467750),
]
VOICE_END = 107.467750

RUNS = []
prev = 0.02
for s, e in SIL:
    if s > prev + 0.01:
        RUNS.append((prev, s))
    prev = e
RUNS.append((prev, VOICE_END))

# beat -> run index range (inclusive)
BEAT_RUNS = [
    (0, 1), (2, 2), (3, 3), (4, 5), (6, 7), (8, 9), (10, 11), (12, 13),
    (14, 14), (15, 15), (16, 17), (18, 20), (21, 22), (23, 25), (26, 27), (28, 29),
]

def weight(w: str) -> float:
    clean = re.sub(r"[^a-zA-Z0-9]", "", w.lower())
    syls = max(1, len(re.findall(r"[aeiou]+", clean)))
    return syls + 0.15 * len(clean)

# --- parse script.txt into beats (tokens without the [beat] markers) ---
beats = []
cur_name, cur_toks = None, []
for tok in open("script.txt").read().split():
    m = re.fullmatch(r"\[(\w+)\]", tok)
    if m:
        if cur_name is not None:
            beats.append((cur_name, cur_toks))
        cur_name, cur_toks = m.group(1), []
    else:
        cur_toks.append(tok)
if cur_name is not None:
    beats.append((cur_name, cur_toks))

assert len(beats) == len(BEAT_RUNS), f"{len(beats)} beats vs {len(BEAT_RUNS)} run-ranges"
n_total = sum(len(t) for _, t in beats)

def alloc(durs, n):
    """largest remainder allocation of n words across run durations"""
    tot = sum(durs) or 1.0
    raw = [d / tot * n for d in durs]
    cnt = [int(x) for x in raw]
    rem = n - sum(cnt)
    for i in sorted(range(len(durs)), key=lambda i: raw[i] - cnt[i], reverse=True):
        if rem <= 0:
            break
        cnt[i] += 1
        rem -= 1
    return cnt

W = []
for (name, toks), (a, b) in zip(beats, BEAT_RUNS):
    runs = RUNS[a:b + 1]
    durs = [e - s for s, e in runs]
    cnt = alloc(durs, len(toks))
    k = 0
    for (rs, re_), c in zip(runs, cnt):
        if c <= 0:
            continue
        chunk = toks[k:k + c]
        k += c
        ws = [weight(t) for t in chunk]
        tot = sum(ws) or 1.0
        cur = rs
        span = re_ - rs
        for t, wt in zip(chunk, ws):
            d = span * (wt / tot)
            W.append({"w": t, "s": round(cur, 3), "e": round(cur + d, 3)})
            cur += d
    assert k == len(toks), f"{name}: {k} != {len(toks)}"

assert len(W) == n_total, f"{len(W)} != {n_total}"
out = "src/videos/13_keripik/words.json"
json.dump(W, open(out, "w"), ensure_ascii=False, indent=0)
print(f"Wrote {len(W)} words to {out} (first {W[0]['w']}@{W[0]['s']} .. last {W[-1]['w']}@{W[-1]['e']})")
for (name, toks), (a, b) in zip(beats, BEAT_RUNS):
    st = next(w["s"] for w in W if w["w"] == toks[0])
    print(f"  {name:8s} {len(toks):3d}w  runs {a}-{b}  start {st}")
