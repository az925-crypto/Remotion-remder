#!/usr/bin/env python3
"""Build clause-anchored words.json for the Airbnb short from ffmpeg silencedetect spans of
public/airbnb/voice.wav, then generate src/videos/13_airbnb/timeline.ts."""
import json, re, subprocess

CLAUSES = [
    (0.0, 4.598, "Perusahaan ini nyaris bangkrut karena hampir tidak ada yang mau memakai aplikasinya,"),
    (4.598, 9.645, "jadi para pendirinya nekat berjualan kotak sereal pemilu seharga empat puluh dolar."),
    (9.645, 11.255, "Tahun dua ribu delapan,"),
    (11.417, 13.429, "tiga anak muda bernama Brian,"),
    (13.429, 13.63, "Joe,"),
    (13.63, 18.861, "dan Nathan meluncurkan situs penyewaan kasur di ruang tamu bernama AirBed and Breakfast."),
    (18.899, 21.726, "Sayangnya,"),
    (21.726, 22.75, "ide itu dianggap gila."),
    (22.75, 25.859, "Tidak ada orang asing yang berani tidur di rumah orang lain,"),
    (25.859, 28.295, "dan pengguna aplikasinya nyaris kosong."),
    (28.295, 29.419, "Tagihan menumpuk,"),
    (29.419, 30.355, "tabungan habis,"),
    (30.355, 34.662, "dan mereka terlilit utang kartu kredit hingga tiga puluh ribu dolar."),
    (34.662, 37.157, "Mereka mengetuk pintu berbagai investor,"),
    (37.157, 39.363, "tapi semuanya menolak mentah-mentah."),
    (39.363, 42.686, "Di tengah keputusasaan menjelang pemilu presiden Amerika,"),
    (42.686, 46.096, "mereka melihat peluang aneh yang tidak dipikirkan siapa pun."),
    (46.096, 48.512, "Mereka membeli sereal murah dari toko,"),
    (48.512, 53.342, "lalu mendesain kotak kardus edisi terbatas bergambar dua kandidat presiden saat itu."),
    (53.342, 54.315, "Malam demi malam,"),
    (54.315, 57.225, "di lantai apartemen sempit,"),
    (57.225, 62.704, "mereka melipat dan mengelem seribu kotak sereal tersebut satu per satu pakai lem tembak."),
    (62.704, 66.935, "Kotak sereal itu mereka beri nama Obama O's dan Cap'n McCain's,"),
    (66.935, 69.456, "lalu dijual empat puluh dolar per kotak."),
    (69.456, 75.899, "Orang-orang mengira mereka sudah gila—siapa yang mau membeli sekotak sereal biasa seharga makan malam mewah?"),
    (76.19, 77.248, "Ternyata?"),
    (77.248, 80.102, "Media langsung heboh meliput aksi konyol itu."),
    (80.102, 82.814, "Ratusan kotak laku dalam hitungan hari."),
    (82.814, 87.693, "Dari jualan sereal darurat itu,"),
    (87.693, 91.303, "mereka berhasil mengumpulkan tiga puluh ribu dolar—cukup untuk membayar utang dan bertahan hidup beberapa bulan lagi."),
    (91.303, 97.207, "Tapi keajaiban sebenarnya terjadi saat mereka wawancara di hadapan investor legendaris,"),
    (97.207, 97.778, "Paul Graham."),
    (97.778, 100.93, "Awalnya Paul tidak yakin dengan ide sewa rumah mereka."),
    (101.141, 105.288, "Namun begitu melihat kotak sereal empat puluh dolar itu di atas meja,"),
    (105.288, 106.615, "matanya langsung terbuka."),
    (106.737, 110.431, "\"Kalau kalian sanggup menjual sereal biasa seharga empat puluh dolar,"),
    (110.7, 115.801, "kalian pasti sanggup membuat orang menyewakan rumahnya,\" ujarnya sambil menyetujui pendanaan."),
    (116.057, 119.401, "Dari sekotak sereal yang dilem di lantai apartemen,"),
    (119.401, 123.532, "lahir raksasa travel bernilai puluhan miliar dolar bernama Airbnb."),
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

json.dump(W, open("src/videos/13_airbnb/words.json", "w"), ensure_ascii=False, indent=0)
print(f"Wrote {len(W)} words (0.000s .. {W[-1]['e']}s)")

subprocess.check_call(["python3", "src/engine/tools/timeline.py", "script.txt",
    "src/videos/13_airbnb/words.json", "public/airbnb/voice.wav",
    "src/videos/13_airbnb/timeline.ts"])
