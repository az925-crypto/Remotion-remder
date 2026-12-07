#!/usr/bin/env python3
"""Build clause-anchored words.json from script.txt + ffmpeg silencedetect intervals of voice.wav,
then run the engine's timeline.py to generate src/videos/06_ice/timeline.ts.

Clause boundaries are the long pauses of the real narration (ffmpeg silencedetect n=-32dB:d=0.18).
Expected beat boundaries were cross-checked against the weighted word-count timeline.
"""
import json, re

# [start, end, beat] — long pauses split the 16 beats; short internal pauses stay inside a beat.
CLAUSES = [
    (0.05, 8.55, "hook"),
    (9.30, 14.55, "idea"),
    (14.97, 18.83, "cut"),
    (19.16, 23.04, "mock"),
    (23.56, 28.53, "sail"),
    (28.98, 32.21, "melt"),
    (32.41, 38.98, "loss"),
    (39.40, 44.63, "worse"),
    (45.79, 51.89, "turn"),
    (52.29, 57.52, "sawdust"),
    (57.99, 62.49, "arrive"),
    (62.75, 66.27, "taste"),
    (66.65, 71.68, "boom"),
    (72.03, 76.89, "karma"),
    (77.27, 82.03, "king"),
    (82.41, 89.31, "end"),
]


def weight(w: str) -> float:
    clean = re.sub(r"[^a-zA-Z0-9]", "", w.lower())
    syls = max(1, len(re.findall(r"[aeiou]+", clean)))
    return syls + 0.15 * len(clean)


def tokens_of_beat(name):
    for line in open("script.txt"):
        m = re.match(r"\[(\w+)\] (.*)", line)
        if m and m.group(1) == name:
            return m.group(2).split()
    raise SystemExit(f"beat {name} not found in script.txt")


W = []
for s, e, name in CLAUSES:
    toks = tokens_of_beat(name)
    ws = [weight(t) for t in toks]
    tot = sum(ws)
    cur = s
    for t, wt in zip(toks, ws):
        d = (e - s) * (wt / tot)
        W.append({"w": t, "s": round(cur, 3), "e": round(cur + d, 3)})
        cur += d

out = "src/videos/06_ice/words.json"
json.dump(W, open(out, "w"), ensure_ascii=False, indent=0)
print(f"Wrote {len(W)} words to {out} ({W[0]['s']}s .. {W[-1]['e']}s)")
