# CATCHPHRASE — "MUSTAHIL? Kita coba dulu."

Status: **di-ACC user** (preview v3, 24 Okt 2026). Komponen resmi: `Catchphrase.tsx`. Dokumen ini mengunci spesifikasinya supaya hasil selalu sama, dan mengatur cara menulis naskah agar nyambung dengan catchphrase.

Dibaca bersama: `THEME.md` (Bagian 7), `agent-guide.md` (Section 12), `NOTES.md` (Bagian 8).

---

## 1. Isi paket dan cara pakai

| File | Fungsi |
|---|---|
| `Catchphrase.tsx` | Komponen Remotion. Sumber kebenaran visual dan timing. |
| `Root.example.tsx` | Contoh registrasi Composition + cara menyisipkan ke video utama. |
| `CATCHPHRASE.md` | Spesifikasi terkunci + aturan naskah penyambung (file ini). |
| `Catchphrase.tsx.sha256` | Hash terkunci (v2). `ci.yml` gagal bila isi `Catchphrase.tsx` berubah; ubah hanya dengan ACC user dan perbarui hash di commit yang sama. |

Pasang: salin folder `catchphrase/` ke `src/`, lalu `npm i @remotion/google-fonts` (font Archivo Black dan Instrument Serif Italic). Daftarkan `Catchphrase` sebagai `<Composition>` (lihat `Root.example.tsx`) atau sisipkan lewat `<Series.Sequence durationInFrames={CATCHPHRASE_FRAMES}>`.

Komponen tidak punya props. Itu disengaja: tidak ada yang bisa berubah antar pemakaian.

v2: render dan still acuan dijalankan lewat GitHub Actions (`.github/workflows/ci.yml` merender frame 22, 61, 95 sebagai artefak; lihat `agent-guide.md` Section 13). Lokasi berkas: `src/catchphrase/` (hash dicek terhadap jalur ini).

## 2. Spesifikasi terkunci

| Hal | Nilai |
|---|---|
| Teks | Baris 1 `MUSTAHIL?` (putih), baris 2 `Kita coba dulu.` (lime italic) |
| Bahasa teks | Selalu bahasa Indonesia, di video berbahasa apa pun |
| Kanvas | 576x1024, 30fps, **120 frame (4.0 detik)** |
| Geometri | viewBox 360x640 diskalakan 1.6x (identik dengan preview yang di-ACC) |
| Warna | Token `THEME.md`: BG `#070B24`, CARD `#1E2670`, CARD_2 `#232E7A`, STROKE `#3D4DB5`, LIME `#D7FF3E`, BLUE `#2E3BFF`, INK `#0A0F1E`, putih |
| Font | Baris 1: Archivo Black 44 satuan viewBox (±70px). Baris 2: Instrument Serif Italic 42 (±67px). Lebih besar dari headline scene biasa (52/46px), disengaja sebagai tanda khas |
| Posisi headline | Baris 1 baseline y=104 (±166px), baris 2 y=152 (±243px). Masih di zona headline 120-320px |
| Dekor | Bintang, lingkaran lime, pil pixel (3 per scene), diam |
| Larangan | Tanpa glow, blur, CSS transition, `Math.random()` |

Yang **boleh** disetel tanpa minta ACC: hanya `TL.push` (awal push-in penutup) dan menambah frame tahan di akhir bila VO lebih panjang. Mempercepat atau memperlambat animasi, mengganti warna, bentuk, atau ukuran = ubah catchphrase, minta ACC dulu.

Yang **jangan** diubah:
- Kait gembok tetap polygon terisi. Versi garis + arc tidak tampil di preview pertama.
- Gembok biru (badan `#2E3BFF`, outline putih, kait outline putih berinti biru) dengan lubang kunci INK yang berubah lime saat terbuka.
- Zoom ke gembok sebagai perpindahan scene 1 ke 2. Bukan slide.

## 3. Timeline (detik, frame = detik x 30)

### Scene 1 · VO "MUSTAHIL?" (0.0-2.0s)

| Detik | Frame | Aksi | Menyorot apa dan kenapa |
|---|---|---|---|
| 0.00-0.25 | 0-8 | Siluet biru tanpa wajah masuk dari kiri | Tokoh kecil yang akan menghadapi rintangan |
| 0.15-0.35 | 5-11 | Jalur putus-putus tergambar dari kaki siluet ke kaki dinding | Jalur menuju rintangan, berakhir buntu |
| 0.05-0.63 | 2-19 | Dinding bata 5 baris x 4 kolom naik baris demi baris | Makin tinggi dinding, makin kecil siluet: terasa mustahil |
| 0.50-0.72 | 15-22 | Kotak "?" pop di baris atas | Pertanyaan yang belum terjawab |
| 0.45-0.70 | 14-21 | Gembok biru jatuh dari atas ke tengah dinding | Rintangan yang terkunci |
| 0.70 | 21 | Kait mengunci, shake kecil 0.2s, "MUSTAHIL?" pop | Momen dampak; VO mulai di sini |
| 0.70-1.55 | 21-46 | **Hold** (±0.85s) dinding, gembok, siluet utuh | Memberi waktu VO selesai dan visual terbaca |
| 1.55-2.00 | 46-60 | Kamera zoom ke gembok (x2.38); dinding dan siluet memudar | Perpindahan: fokus pindah ke gembok. Berakhir pas di posisi dan ukuran gembok scene 2, jadi cut tanpa lompatan |

### Scene 2 · VO "Kita coba dulu." (2.0-3.95s)

| Detik | Frame | Aksi | Menyorot apa dan kenapa |
|---|---|---|---|
| 2.05-2.35 | 61-70 | Kunci lime meluncur dari kanan, ujung tepat di lubang kunci | Alat untuk mencoba |
| 2.40-2.62 | 72-79 | Kunci berputar 90 derajat | Momen "mencoba" itu sendiri |
| 2.62 | 79 | Klik: lubang kunci jadi lime, kait terangkat lalu terbuka (sampai 2.92), "Kita coba dulu." naik (sampai 2.95); VO mulai di sini | Hasil: ternyata bisa dicoba |
| 2.95-3.60 | 89-108 | **Hold** (±0.65s) gembok terbuka + dua baris headline | Titik baca terakhir |
| 3.60-3.95 | 108-118 | Push-in pelan 1.0 ke 1.08 ke lubang kunci | Perpindahan keluar ke scene berikutnya |

Catatan sinkron: VO "Kita coba dulu." (±1.1s) selesai kira-kira bersamaan dengan awal push-in. Bila VO terdengar lebih lambat, geser `TL.push`, jangan memperlambat animasi.

Kamera: scene 1 punya shake kecil di momen dampak lalu zoom sebagai perpindahan; scene 2 diam lalu push-in penutup. Kamera tidak bergerak di tengah animasi inti.

## 4. Cue audio (v2: nama SFX ditetapkan, berkas audio belum dibuat)

| Detik | Cue |
|---|---|
| 0.05-0.65 | `thunk` ringan tiap baris bata (5x, ±0.12s sekali) |
| 0.70 | `klunk` gembok mengunci (aksen terkuat scene 1) + VO "MUSTAHIL?" |
| 1.55-2.00 | `whoosh` pelan saat zoom |
| 2.05 | `tap` kunci menggeser masuk |
| 2.40 | `tick` kunci berputar |
| 2.62 | `click` gembok terbuka (aksen lime) + VO "Kita coba dulu." |

Nama SFX mengikuti `agent-guide.md` Section 14.2. Waktu adalah detik di dalam blok catchphrase (0 = awal blok). VO catchphrase Indonesia di 0.70 dan 2.62.

## 5. Blok naskah siap tempel

Tempel dua scene ini apa adanya, nomori sesuai posisi. Teks layar = VO verbatim.

```
SCENE [n]
VO: "MUSTAHIL?"
Visuals and animation: Siluet biru kecil berdiri di depan dinding bata 5 baris yang naik
baris demi baris. Kotak "?" muncul di baris atas, lalu gembok biru jatuh ke tengah dinding
dan mengunci. Judul "MUSTAHIL?" muncul tepat saat gembok mengunci. Kondisi akhir: dinding
menjulang, siluet kecil, gembok terkunci.
Camera: Awal static wide. Satu shake kecil saat gembok mengunci. HOLD sampai VO selesai.
Lalu zoom pelan ke gembok sebagai perpindahan; sekeliling memudar.

SCENE [n+1]
VO: "Kita coba dulu."
Visuals and animation: Close-up gembok biru besar. Kunci lime meluncur dari kanan, masuk ke
lubang kunci, berputar 90 derajat. Gembok klik: lubang kunci jadi lime, kait terbuka. Baris
"Kita coba dulu." naik di bawah "MUSTAHIL?". Kondisi akhir: gembok terbuka, kunci masih di
lubang, headline dua baris lengkap.
Camera: Awal static di gembok. Tidak bergerak selama kunci masuk, berputar, dan gembok
terbuka. HOLD sampai VO selesai. Satu gerakan: push-in pelan ke lubang kunci sebagai
perpindahan keluar.
```

Entri JSON (agent-guide Section 7). `analogy` dan `strip_variant` kosong karena blok ini tidak punya stepper dan strip analogi:

```json
[
  {
    "id": "cp1",
    "vo": "MUSTAHIL?",
    "duration": 2.0,
    "headline_white": "MUSTAHIL?",
    "headline_lime": "",
    "stepper": { "active": null, "all_lit": false, "labels": null },
    "fingerprint": {
      "layout_archetype": "J",
      "strip_variant": null,
      "analogy_domain": null,
      "focal_side": "right",
      "entrance_style": "rise",
      "surprise_detail": "gembok jatuh dan mengunci dengan shake kecil"
    },
    "components": ["dinding-bata", "siluet", "jalur-panah", "kotak-?", "gembok-biru"],
    "analogy": null,
    "decor": ["bintang", "lingkaran-lime", "pil-pixel"],
    "camera": ["shake", "zoom-ke-gembok"],
    "beats": [
      { "t": 0.0, "aksi": "siluet masuk" },
      { "t": 0.05, "aksi": "dinding naik baris demi baris" },
      { "t": 0.7, "aksi": "gembok mengunci + shake + judul pop" },
      { "t": 1.55, "aksi": "zoom ke gembok" }
    ],
    "motion": ["masuk-rise", "masuk-pop", "drop", "shake", "zoom"]
  },
  {
    "id": "cp2",
    "vo": "Kita coba dulu.",
    "duration": 2.0,
    "headline_white": "MUSTAHIL?",
    "headline_lime": "Kita coba dulu.",
    "stepper": { "active": null, "all_lit": false, "labels": null },
    "fingerprint": {
      "layout_archetype": "F",
      "strip_variant": null,
      "analogy_domain": null,
      "focal_side": "center",
      "entrance_style": "slide-dari-sisi",
      "surprise_detail": "kunci lime memutar 90 derajat membuka kait"
    },
    "components": ["gembok-biru", "kunci-lime"],
    "analogy": null,
    "decor": ["bintang", "lingkaran-lime", "pil-pixel"],
    "camera": ["static", "push-in"],
    "beats": [
      { "t": 0.05, "aksi": "kunci meluncur masuk ke lubang" },
      { "t": 0.4, "aksi": "kunci berputar 90 derajat" },
      { "t": 0.62, "aksi": "klik: kait terbuka + baris 2 naik" },
      { "t": 1.6, "aksi": "push-in penutup" }
    ],
    "motion": ["slide-dari-sisi", "putar", "swing", "rise", "push-in"]
  }
]
```

## 6. Aturan penyambung: cara menulis naskah supaya nyambung ke catchphrase

Catchphrase adalah putar balik: **hal yang terasa mustahil, lalu "kita coba dulu".** Naskah harus menyiapkan putar balik itu sebelumnya dan menjalankannya sesudahnya.

**6.1 Penempatan (default).** Satu kali per video, di antara hook (masalah / pertanyaan) dan body (langkah pertama). Jika hook-nya pola `[fakta pahit] + [pertanyaan] + [janji]`, catchphrase disisipkan antara pertanyaan dan janji. Pemakaian di tempat lain atau lebih dari sekali: minta ACC dulu.

**6.2 Uji nyambung (wajib sebelum menyisipkan).** Setelah kalimat setup, bisakah kalimat ini diucapkan natural: "Kedengarannya mustahil. Kita coba dulu."? Jika tidak, topiknya belum cocok, jangan dipaksakan.

**6.3 Kalimat setup (satu kalimat tepat sebelum catchphrase).**
- Berisi tantangan yang terasa sulit, besar, atau tidak kelihatan, dan belum ada jawabannya.
- Jangan sudah menjawab atau menjanjikan solusi (janji ada di kalimat setelahnya).
- Jangan memakai kata "mustahil" atau "coba" (sudah dipakai catchphrase).
- Boleh berupa pernyataan atau pertanyaan, tetap 1 kalimat, VO maksimal 18 kata (agent-guide Section 6).
- Pola: `[hal besar / tidak terlihat] + [hambatan konkret].`

**6.4 Kalimat sesudah catchphrase.**
- Langsung aksi pertama mencoba, diawali kata kerja ("Kita ikuti...", "Pertama, kita buka...", "Let's follow...").
- Bukan penjelasan teori, bukan ringkasan ulang tantangan.
- Scene pertama setelahnya = langkah nyata pertama, dengan objek konkret yang bisa ditebak tanpa VO.

**6.5 Bahasa.** Teks dan VO catchphrase tetap Indonesia. Kalimat setup dan sesudahnya mengikuti bahasa video (setelan `lang`, v2). Dengan `lang = id` seluruh video satu bahasa; dengan `lang = en`, catchphrase tetap diucapkan Indonesia (belum ada versi English, lihat `NOTES.md` Bagian 8).

**6.6 Format dan aturan keras tetap berlaku.**
- Dua kalimat catchphrase = dua scene (1 kalimat VO = 1 ilustrasi sendiri, tidak ada kalimat tanpa visual). Pakai blok Bagian 5.
- Animasi bertujuan, kamera melayani animasi, hold sampai VO selesai: sudah dipenuhi blok ini; jangan ditambah efek.
- Blok catchphrase **dikecualikan** dari hitungan rotasi (batas 3x per arketipe, aturan berurutan) karena selalu identik, tetapi scene tepat sebelum dan tepat sesudahnya **tidak boleh** memakai arketipe J maupun F, supaya uji generik tetap lolos.
- Transisi masuk ke catchphrase dan keluar darinya memakai transisi standar (slide + scale 1.05, tanpa blur) sampai user menentukan lain.

**6.7 Contoh sambungan** (video ini, usulan; lihat `SCRIPT.md` Bagian 4):

| Posisi | VO |
|---|---|
| Setup (S02) | What really happens between your click and the result? |
| Catchphrase 1 | MUSTAHIL? |
| Catchphrase 2 | Kita coba dulu. |
| Sesudah (S03) | Let's follow your code, step by step, down to the CPU. |

## 7. QA khusus catchphrase (tolak jika gagal satu)

- [ ] Teks persis `MUSTAHIL?` dan `Kita coba dulu.` (huruf besar-kecil dan tanda baca sama)?
- [ ] Durasi 120 frame, 30fps, 576x1024?
- [ ] Kait gembok terlihat jelas di kedua scene (bukan kotak polos)?
- [ ] Cut dari zoom ke close-up tidak melompat (posisi, ukuran, tebal outline gembok sama)?
- [ ] Tidak ada slide antara scene 1 dan 2?
- [ ] Tidak ada glow, blur, atau elemen bocor dari scene 1 ke scene 2?
- [ ] Kait terbuka dan baris 2 muncul pas di klik (frame 79)?
- [ ] Setup dan kalimat sesudah lolos aturan 6.3 dan 6.4, uji nyambung 6.2 terpenuhi?
- [ ] Scene sebelum dan sesudah bukan arketipe J atau F?
- [ ] Hasil render dibandingkan dengan frame acuan (Root.example.tsx: frame 22, 61, 95)?
- [ ] (v2) Job CI hijau: hash `Catchphrase.tsx` cocok dan still acuan terunggah?
- [ ] (v2) Cue SFX memakai nama di agent-guide Section 14.2 dan jatuh pada detik di Bagian 4?
