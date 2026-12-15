#!/usr/bin/env python3
"""Build clause-anchored words.json for the Hedy Lamarr short from ffmpeg silencedetect spans of
public/hedy/voice.wav, then generate src/videos/14_hedy/timeline.ts."""
import json, re, subprocess

CLAUSES = [
    (0.000, 1.471, "Militer menolak penemuannya"),
    (1.758, 4.032, "dan menyuruhnya fokus menjadi bintang film cantik saja,"),
    (4.541, 9.037, "padahal teknologi buatannya itulah yang sekarang menyalakan Wi-Fi dan Bluetooth di HP kamu."),
    (9.650, 14.897, "Di tahun empat puluhan, Hedy Lamarr dijuluki wanita tercantik di dunia dan menjadi bintang besar Hollywood."),
    (15.411, 17.709, "Tapi saat aktris lain sibuk berpesta di malam hari,"),
    (18.024, 20.481, "Hedy justru mengurung diri di meja kerja penuh gambar teknik."),
    (21.063, 22.641, "Ketika Perang Dunia Kedua pecah,"),
    (22.827, 27.495, "dia mendengar kabar bahwa torpedo milik Sekutu sering gagal karena sinyal radionya mudah disadap musuh."),
    (28.103, 29.126, "Hedy tidak tinggal diam."),
    (29.479, 32.953, "Dia berpikir keras mencari cara agar sinyal radio tidak bisa dilacak."),
    (33.527, 36.326, "Dia lalu menggandeng seorang komposer musik bernama George Antheil"),
    (36.526, 38.281, "dan menatap tuts piano di hadapannya."),
    (38.810, 45.134, "Mereka menciptakan sistem rahasia di mana sinyal radio terus melompat-lompat di delapan puluh delapan frekuensi berbeda secara bersamaan."),
    (45.776, 47.493, "Musuh hanya bisa mengacak satu frekuensi,"),
    (47.731, 51.243, "sementara sinyalnya sudah berpindah cepat seperti jari yang menekan nada piano."),
    (51.824, 56.987, "Tahun empat puluh dua, mereka resmi mengantongi hak paten dan menyerahkannya dengan bangga kepada Angkatan Laut Amerika."),
    (57.603, 61.032, "Tapi para petinggi militer justru mencibir dan menolaknya mentah-mentah."),
    (61.516, 66.681, "\"Pulang saja dan jual kecantikanmu untuk menggalang dana perang,\" ejek mereka yang meremehkan otak seorang aktris."),
    (67.036, 70.177, "Paten jenius itu pun terkubur di arsip militer selama puluhan tahun,"),
    (70.465, 72.634, "dan Hedy tidak pernah mendapat bayaran sepeser pun."),
    (73.147, 78.741, "Baru di era modern, para ilmuwan membuka kembali temuannya dan memakainya untuk membangun teknologi nirkabel dunia."),
    (79.274, 82.206, "Lompatan frekuensi ciptaan Hedy menjadi dasar lahirnya Bluetooth, GPS,"),
    (82.414, 84.998, "dan jaringan Wi-Fi yang kita pakai setiap detik."),
    (85.576, 88.094, "Menjelang akhir hidupnya, dunia baru mengakui kejeniusannya"),
    (88.449, 90.321, "dan memasukkannya ke jajaran penemu legendaris."),
    (90.869, 93.071, "Mereka mengira dia cuma wajah cantik di layar kaca,"),
    (93.441, 96.970, "padahal dialah salah satu otak di balik dunia digital kita hari ini."),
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

json.dump(W, open("src/videos/14_hedy/words.json", "w"), ensure_ascii=False, indent=0)
print(f"Wrote {len(W)} words (0.000s .. {W[-1]['e']}s)")

subprocess.check_call(["python3", "src/engine/tools/timeline.py", "script.txt",
    "src/videos/14_hedy/words.json", "public/hedy/voice.wav",
    "src/videos/14_hedy/timeline.ts"])
