#!/usr/bin/env python3
"""Build exact clause-anchored words.json from ffmpeg silencedetect intervals of voice.wav,
then run engine's timeline.py to generate src/videos/10_adidas/timeline.ts."""
import json, re

CLAUSES = [
    # [hook]
    (0.05, 3.921, "Pertengkaran dua saudara kandung membelah satu kota menjadi dua kubu,"),
    (4.278, 7.254, "dan melahirkan dua raksasa sepatu terbesar di dunia: Adidas dan Puma."),
    # [origin]
    (9.586, 12.042, "Semuanya bermula di sebuah kota kecil di Jerman,"),
    (12.306, 15.651, "saat Adi dan Rudolf Dassler membuka pabrik sepatu bersama."),
    # [team]
    (16.126, 18.573, "Adi adalah desainer pendiam yang jenius,"),
    (18.851, 21.805, "sementara Rudolf adalah penjual ulung yang karismatik."),
    # [success]
    (22.278, 24.277, "Sepatu buatan mereka sukses besar,"),
    (24.522, 28.167, "bahkan dipakai atlet lari memenangkan empat medali emas Olimpiade."),
    # [crack]
    (28.631, 30.521, "Tapi di balik kesuksesan itu,"),
    (30.727, 35.428, "hubungan kedua saudara kandung ini perlahan retak oleh rasa curiga dan konflik keluarga."),
    # [split]
    (35.914, 41.999, "Puncaknya di tahun empat puluh delapan, mereka resmi pecah kongsi dan tidak pernah bertegur sapa lagi."),
    # [river]
    (42.616, 43.934, "Pabrik mereka dibelah dua,"),
    (44.211, 46.413, "dipisahkan oleh sebuah sungai di tengah kota."),
    # [brands]
    (46.841, 47.718, "Di sisi utara,"),
    (47.938, 50.759, "Adi mendirikan Adidas dari singkatan namanya sendiri."),
    (51.068, 51.972, "Di sisi selatan,"),
    (52.164, 53.614, "Rudolf mendirikan Puma."),
    # [town]
    (54.070, 58.316, "Perseteruan mereka begitu panas sampai seluruh penduduk kota ikut terbelah dua."),
    # [divide]
    (58.698, 63.741, "Karyawan Adidas dan Puma punya toko roti terpisah, tukang cukur terpisah,"),
    (63.960, 65.628, "bahkan klub bola yang bermusuhan."),
    # [nick]
    (66.045, 69.801, 'Saking parahnya, kota itu dijuluki "Kota Leher Menunduk".'),
    # [look]
    (70.225, 76.418, "Karena setiap bertemu orang asing, warga selalu melirik ke bawah dulu untuk mengecek merek sepatunya"),
    (76.848, 77.811, "sebelum mau mengobrol."),
    # [world]
    (78.011, 82.545, "Di saat yang sama, persaingan sengit itu mendorong keduanya berebut mensponsori atlet terbesar dunia."),
    # [grave]
    (83.097, 86.013, "Kedua saudara ini tidak pernah berdamai seumur hidup,"),
    (86.439, 89.401, "bahkan dimakamkan di dua ujung kuburan yang berlawanan."),
    # [karma]
    (90.038, 92.282, "Dari satu konflik keluarga yang paling pahit,"),
    (92.582, 95.954, "justru lahir dua merek olahraga bernilai miliaran dolar."),
    # [end]
    (96.386, 98.580, "Mereka memang gagal rukun sebagai saudara,"),
    (98.955, 102.478, "tapi persaingan mereka mengubah dunia olahraga selamanya."),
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
print(f"Wrote {len(W)} words to {out} (0.05s .. {W[-1]['e']}s)")
