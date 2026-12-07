#!/usr/bin/env python3
"""Build exact clause-anchored words.json from ffmpeg silencedetect intervals of voice.wav,
then run engine's timeline.py to generate src/videos/02_popcorn/timeline.ts."""
import json, re

CLAUSES = [
    # [hook]
    (0.05, 2.94, "Bioskop dulu melarang keras penonton membawa popcorn,"),
    (3.38, 6.83, "sampai camilan murahan itulah yang menyelamatkan mereka dari kebangkrutan."),
    # [fancy]
    (7.49, 11.03, "Pemilik bioskop ingin tempat mereka terlihat semewah gedung opera."),
    # [carpet]
    (11.60, 13.15, "Mereka punya karpet mahal,"),
    (13.39, 14.35, "kursi beludru,"),
    (14.58, 16.18, "dan tanda larangan di depan pintu."),
    # [mock]
    (16.83, 18.89, '"Popcorn itu berisik dan bikin kotor!"'),
    (19.16, 19.89, "bentak mereka."),
    # [street]
    (20.59, 24.57, "Jadi para pedagang nekat berjualan tepat di trotoar depan bioskop."),
    # [sneak]
    (25.21, 27.19, "Penonton membelinya seharga beberapa sen,"),
    (27.51, 29.19, "lalu menyelundupkannya di balik jaket."),
    # [braden]
    (29.92, 34.44, "Lalu seorang janda bernama Julia Braden nekat mengetuk pintu pemilik bioskop."),
    # [pitch]
    (35.01, 38.01, "Dia minta izin membuka lapak popcorn tepat di dalam lobi."),
    # [laugh]
    (38.64, 43.54, "Pemilik bioskop menertawakannya, tapi akhirnya setuju karena tidak rugi apa-apa."),
    # [expand]
    (44.09, 47.92, "Dalam waktu singkat, satu lapaknya berkembang menjadi empat cabang."),
    # [crash]
    (48.67, 51.58, "Lalu krisis ekonomi besar menghantam,"),
    (51.97, 53.96, "dan penonton berhenti membeli tiket mahal."),
    # [empty]
    (54.58, 55.57, "Satu bioskop tutup."),
    (56.16, 56.84, "Lalu dua."),
    (57.32, 59.54, "Lalu puluhan lainnya hampir bangkrut."),
    # [turn]
    (60.15, 64.49, "Ternyata, satu-satunya hal yang masih dibeli orang adalah sekantong popcorn murah."),
    # [dallas]
    (65.03, 69.30, "Sebuah jaringan bioskop di Dallas memasang mesin popcorn di delapan puluh bioskopnya,"),
    (69.61, 71.25, "kecuali lima bioskop paling mewah."),
    # [karma]
    (71.75, 72.33, "Hasilnya?"),
    (72.69, 75.89, "Delapan puluh bioskop dengan popcorn meraup untung besar,"),
    (76.20, 79.05, "sementara lima bioskop mewah itu justru merugi."),
    # [end]
    (79.62, 81.49, "Camilan yang dulu mereka usir keluar,"),
    (81.66, 84.90, "akhirnya menghasilkan lebih banyak uang daripada filmnya sendiri."),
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

out = "src/videos/02_popcorn/words.json"
json.dump(W, open(out, "w"), ensure_ascii=False, indent=0)
print(f"Wrote {len(W)} words to {out} (0.05s .. {W[-1]['e']}s)")
