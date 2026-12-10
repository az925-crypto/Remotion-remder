#!/usr/bin/env python3
"""Build clause-anchored words.json from ffmpeg silencedetect intervals of the ENGLISH voice.wav,
then run engine's timeline.py to generate src/videos/10_adidas/timeline.ts."""
import json, re

CLAUSES = [
    # [hook]
    (0.187, 3.531, "A bitter sibling feud split an entire town in two,"),
    (3.713, 6.696, "and gave birth to two of the biggest shoe giants on Earth:"),
    (7.055, 8.234, "Adidas and Puma."),
    # [origin]
    (8.967, 11.066, "It all started in a small German town,"),
    (11.256, 14.619, "when brothers Adi and Rudolf Dassler opened a shoe factory together."),
    # [team]
    (15.203, 17.372, "Adi was the quiet, brilliant designer,"),
    (17.607, 20.260, "while Rudolf was the charismatic master salesman."),
    # [success]
    (20.790, 22.700, "Their shoes became a massive hit,"),
    (22.943, 25.813, "even helping a track star win four Olympic gold medals."),
    # [crack]
    (26.311, 27.573, "But behind the success,"),
    (27.761, 31.466, "their brotherhood slowly cracked under suspicion and family tension."),
    # [split]
    (32.224, 32.656, "In nineteen forty-eight,"),
    (32.949, 37.186, "they officially split up and never spoke to each other again."),
    # [river]
    (37.830, 39.576, "Their business was torn in half,"),
    (39.757, 42.163, "separated by a river right down the middle of town."),
    # [brands]
    (42.701, 43.517, "On the north bank,"),
    (43.753, 45.740, "Adi founded Adidas from his own name."),
    (46.233, 47.058, "On the south bank,"),
    (47.328, 48.460, "Rudolf founded Puma."),
    # [town]
    (49.023, 52.775, "Their rivalry grew so fierce that the entire town chose sides."),
    # [divide]
    (53.159, 58.607, "Adidas and Puma workers went to separate bakeries, separate barbershops, and even rival football clubs."),
    # [nick]
    (58.982, 62.578, 'It got so bad that the town was nicknamed "The Town of Bent Necks."'),
    # [look]
    (62.819, 67.539, "Because before speaking to a stranger, people always glanced down to check their shoes first."),
    # [world]
    (68.112, 73.407, "Meanwhile, their war pushed both brothers to fight over sponsoring the world's greatest athletes."),
    # [grave]
    (73.854, 75.569, "Neither brother ever made peace,"),
    (75.770, 78.262, "and they were even buried at opposite ends of the cemetery."),
    # [karma]
    (78.972, 83.496, "Out of the bitterest family feud came two billion-dollar sportswear empires."),
    # [end]
    (83.968, 85.631, "They failed to get along as brothers,"),
    (85.856, 88.150, "yet their rivalry changed sports forever."),
]

def weight(w: str) -> float:
    clean = re.sub(r"[^a-zA-Z0-9]", "", w.lower())
    syls = max(1, len(re.findall(r"[aeiou]+", clean)))
    return syls + 0.15 * len(clean)

W = []
for s, e, txt in CLAUSES:
    toks = txt.split()
    ws = [weight(t) for t in toks]
    tot = sum(ws)
    cur = s
    dur = e - s
    for t, wt in zip(toks, ws):
        d = dur * (wt / tot)
        W.append({"w": t, "s": round(cur, 3), "e": round(cur + d, 3)})
        cur += d

out = "src/videos/10_adidas/words.json"
json.dump(W, open(out, "w"), ensure_ascii=False, indent=0)
print(f"Wrote {len(W)} words to {out} (0.187s .. {W[-1]['e']}s)")
