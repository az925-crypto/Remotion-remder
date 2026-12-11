#!/usr/bin/env python3
"""Build clause-anchored words.json from ffmpeg silencedetect intervals of the Indonesian voice.wav,
using the EXACT script.txt text (no ASR typos), then regenerate timeline.ts with engine/tools/timeline.py."""
import json, re, subprocess

CLAUSES = [
    (0.000, 3.380, "Pria ini berhasil menjual Menara Eiffel ke pengusaha besi tua,"),
    (3.620, 8.287, "kabur membawa jutaan franc, lalu nekat kembali ke Paris untuk menjualnya lagi."),
    (8.654, 14.485, "Tahun dua puluh lima, seorang penipu ulung bernama Victor Lustig tiba di Paris dan menatap Menara Eiffel."),
    (14.773, 21.025, "Pagi itu, dia membaca berita di koran bahwa biaya perawatan menara besi tersebut sudah terlalu mahal bagi pemerintah."),
    (21.322, 25.496, "Di kepalanya, muncul rencana penipuan paling nekat sepanjang sejarah."),
    (25.725, 31.022, "Dia mencetak surat resmi palsu memakai kop kementerian pemerintah Prancis"),
    (31.160, 32.464, "dan menyewa kamar di hotel paling mewah di Paris."),
    (32.685, 37.262, "Lustig lalu mengundang enam pengusaha besi tua paling kaya untuk pertemuan rahasia."),
    (37.487, 43.711, "Dengan jas mahal dan gaya meyakinkan, dia berbisik bahwa pemerintah diam-diam akan membongkar Menara Eiffel."),
    (43.987, 48.083, '"Tujuh ribu tiga ratus ton besi tua itu akan kami jual ke penawar tertinggi," ujarnya.'),
    (48.221, 48.706, "Mereka bahkan diajak berkeliling melihat langsung Menara Eiffel,"),
    (48.997, 54.149, "membuat semua orang makin percaya."),
    (54.420, 60.263, "Satu pengusaha bernama Andre Poisson tergoda dan langsung menyerahkan cek pembelian bernilai jutaan."),
    (60.448, 65.849, "Untuk makin meyakinkan, Lustig bahkan pura-pura meminta uang suap kecil layaknya pejabat korup\u2014"),
    (66.055, 68.343, "dan korban langsung membayarnya tunai!"),
    (68.610, 69.534, "Begitu uang masuk,"),
    (69.668, 72.575, "Lustig langsung mengemas koper dan kabur ke luar negeri."),
    (72.866, 79.472, "Saat sadar tertipu, korban ternyata terlalu malu menanggung aib sehingga memilih diam dan tidak melapor polisi."),
    (79.715, 81.764, "Melihat koran tetap sepi tanpa berita,"),
    (81.896, 86.747, "Lustig malah nekat kembali ke Paris dan menjual Menara Eiffel untuk kedua kalinya."),
    (86.986, 90.956, "Kali ini, calon pembeli kedua curiga dan diam-diam melapor ke polisi,"),
    (91.114, 94.261, "membuat Lustig nyaris tertangkap sebelum kabur ke Amerika."),
    (94.498, 97.454, "Dia tidak pernah memiliki satu baut pun dari Menara Eiffel,"),
    (97.619, 102.342, "tapi berhasil menjualnya dua kali hanya bermodalkan cerita yang ingin dipercaya orang."),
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

json.dump(W, open("src/videos/11_eiffel/words.json", "w"), ensure_ascii=False, indent=0)
print(f"Wrote {len(W)} words (0.000s .. {W[-1]['e']}s)")

subprocess.check_call(["python3", "src/engine/tools/timeline.py", "script.txt",
    "src/videos/11_eiffel/words.json", "public/eiffel/voice.wav",
    "src/videos/11_eiffel/timeline.ts"])
