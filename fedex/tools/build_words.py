#!/usr/bin/env python3
"""Build clause-anchored words.json from ffmpeg silencedetect intervals of the FEDEX voice.wav,
then run engine's timeline.py to generate src/videos/11_fedex/timeline.ts."""
import json, re

CLAUSES = [
    # [hook]
    (0.000, 2.652, "Perusahaannya cuma punya sisa lima ribu dolar,"),
    (2.956, 6.839, "padahal butuh dua puluh empat ribu dolar hari Senin untuk mengisi bahan bakar pesawat,"),
    (7.145, 10.878, "jadi pendirinya membawa semua uang itu ke kasino Las Vegas."),
    # [dream]
    (11.444, 12.501, "Tahun tujuh puluh tiga,"),
    (12.706, 16.711, "Fred Smith membangun perusahaan pengiriman paket semalam bernama FedEx."),
    # [fleet]
    (16.987, 20.971, "Dia punya armada pesawat kargo sendiri dan berjanji"),
    (21.169, 22.772, "setiap paket pasti sampai keesokan paginya."),
    # [burn]
    (23.107, 28.944, "Tapi biaya bahan bakar dan operasional membengkak gila-gilaan, sementara uang kas terus menipis."),
    # [zero]
    (29.432, 30.478, "Suatu Jumat sore,"),
    (30.725, 34.824, "tagihan bahan bakar sebesar dua puluh empat ribu dolar jatuh tempo hari Senin."),
    # [bank]
    (35.279, 39.586, "Fred mengecek rekening bank perusahaan, dan isinya tinggal lima ribu dolar."),
    # [panic]
    (39.843, 43.457, "Jika pesawat tidak terbang hari Senin, FedEx resmi tamat."),
    (44.133, 47.020, "Investor pun menolak meminjamkan uang lagi."),
    # [vegas]
    (47.573, 48.549, "Tanpa pilihan lain,"),
    (48.792, 53.704, "Fred menarik seluruh uang lima ribu dolar terakhir itu dan langsung terbang ke Las Vegas."),
    # [table]
    (54.115, 55.483, "Dia duduk di meja blackjack,"),
    (55.670, 58.528, "mempertaruhkan nyawa perusahaannya di atas kartu."),
    # [bet]
    (59.072, 60.053, "Satu putaran menang."),
    (60.449, 61.119, "Lalu dua."),
    (61.365, 64.704, "Lalu tumpukan chip-nya terus menggunung sepanjang malam."),
    # [win]
    (65.165, 67.028, "Ketika Fred berdiri dari meja judi,"),
    (67.320, 71.331, "uang lima ribu dolarnya telah berubah menjadi dua puluh tujuh ribu dolar."),
    # [monday]
    (71.547, 78.375, "Uang itu langsung dikirim untuk mengisi bahan bakar, dan semua pesawat FedEx kembali mengudara tepat waktu hari Senin pagi."),
    # [invest]
    (78.764, 84.321, "Saat para investor mendengar kisah nekat itu, mereka sadar pendiri ini tidak akan pernah menyerah."),
    # [boom]
    (84.604, 90.134, "Dua minggu kemudian, investor mengucurkan dana sebelas juta dolar untuk menyelamatkan perusahaan."),
    # [empire]
    (90.387, 92.521, "Dari satu malam gila di kasino,"),
    (92.759, 96.672, "FedEx tumbuh menjadi raksasa logistik bernilai miliaran dolar."),
    # [end]
    (97.121, 97.702, "Terkadang,"),
    (97.896, 100.142, "bisnis bertahan bukan karena perhitungan aman,"),
    (100.422, 103.471, "tapi karena keberanian mempertaruhkan segalanya."),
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

out = "src/videos/11_fedex/words.json"
json.dump(W, open(out, "w"), ensure_ascii=False, indent=0)
print(f"Wrote {len(W)} words to {out} ({W[0]['s']}s .. {W[-1]['e']}s)")
