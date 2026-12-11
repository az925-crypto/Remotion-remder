#!/usr/bin/env python3
"""Build clause-anchored words.json for the KFC short from ffmpeg silencedetect spans of
public/kfc/voice.wav (beat boundaries solved by a least-squares word-rate DP), then generate
src/videos/12_kfc/timeline.ts with the engine tool."""
import json, re, subprocess

# (start, end, text) — beat spans solved from the silence candidates; internal spans are the
# pauses the narrator actually took inside a sentence.
CLAUSES = [
    # hook 0.000 - 10.357
    (0.000, 4.703, "Di usia enam puluh lima tahun dia bangkrut total dan cuma punya uang pensiun kecil,"),
    (4.989, 10.357, "tapi setelah ditolak seribu sembilan kali, resep ayamnya melahirkan KFC."),
    # crash 10.357 - 18.552
    (10.357, 18.552, "Sepanjang hidupnya, Harland Sanders bekerja keras membangun restoran kecil, sampai akhirnya jalan tol baru membuat tempatnya sepi dan bangkrut."),
    # check 18.552 - 27.203
    (18.552, 22.995, "Di usia enam puluh lima tahun, semua asetnya habis terjual untuk membayar utang."),
    (23.202, 27.203, "Yang tersisa cuma mobil tua dan cek pensiun seratus lima dolar."),
    # choice 27.203 - 30.623
    (27.203, 30.623, "Kebanyakan orang di usia itu pasti memilih menyerah dan pensiun."),
    # recipe 30.623 - 36.985
    (30.623, 33.546, "Tapi Sanders menatap satu-satunya harta yang tersisa:"),
    (33.773, 36.985, "panci presto tua dan resep ayam goreng rahasianya."),
    # road 36.985 - 44.322
    (36.985, 37.620, "Dengan setelan jas putih ikoniknya,"),
    (37.917, 44.322, "dia memasukkan panci itu ke bagasi mobil dan berkeliling dari kota ke kota."),
    # pitch 44.322 - 50.802
    (44.322, 49.595, "Di setiap restoran yang dia temui, dia menawarkan memasak ayam gorengnya gratis untuk dicicipi"),
    (49.913, 50.802, "sang pemilik."),
    # no 50.802 - 57.614
    (50.802, 53.041, "Hasilnya? Satu pemilik restoran mengusirnya."),
    (53.306, 53.949, "Lalu dua."),
    (54.183, 57.614, "Lalu ratusan lainnya membanting pintu di depan wajahnya."),
    # sleep 57.614 - 65.026
    (57.614, 63.038, "Karena tidak punya uang hotel, kakek enam puluh lima tahun itu sering tidur meringkuk"),
    (63.287, 65.026, "di kursi belakang mobilnya sendiri."),
    # count 65.026 - 70.909
    (65.026, 70.909, "Penolakan terus menumpuk: seratus kali, lima ratus kali, sampai genap seribu sembilan kali ditolak mentah-mentah."),
    # turn 70.909 - 77.435
    (70.909, 77.435, "Tapi di pintu restoran yang ke seribu sepuluh, pemiliknya menggigit potongan ayam itu... dan matanya langsung terbelalak."),
    # yes 77.435 - 82.240
    (77.435, 82.240, '"Ini enak sekali! Ayo kita jual di sini!" serunya sambil langsung berjabat tangan.'),
    # boom 82.240 - 86.978
    (82.240, 86.978, "Dari satu restoran itu, kabar kelezatannya menyebar cepat ke seluruh Amerika."),
    # empire 86.978 - 93.080
    (86.978, 93.080, "Satu gerai KFC buka. Lalu seratus. Lalu enam ratus cabang berdiri hanya dalam beberapa tahun."),
    # sell 93.080 - 101.216
    (93.080, 101.216, "Di usia tujuh puluh tiga tahun, pria yang dulu tidur di dalam mobil itu menjual perusahaannya seharga dua juta dolar dan menjadi ikon dunia."),
    # end 101.216 - 109.244
    (101.216, 109.244, 'Kamu tidak pernah terlalu tua untuk mulai lagi\u2014kadang satu-satunya hal yang memisahkanmu dari sukses cuma satu kata "ya" setelah seribu penolakan.'),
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

json.dump(W, open("src/videos/12_kfc/words.json", "w"), ensure_ascii=False, indent=0)
print(f"Wrote {len(W)} words (0.000s .. {W[-1]['e']}s)")

subprocess.check_call(["python3", "src/engine/tools/timeline.py", "script.txt",
    "src/videos/12_kfc/words.json", "public/kfc/voice.wav",
    "src/videos/12_kfc/timeline.ts"])
