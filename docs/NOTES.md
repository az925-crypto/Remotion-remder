# NOTES — keputusan & temuan (video "What Happens When You Run Code?")

Per 4 Nov 2026. Status: script 13 scene di-ACC, preview v4 (tema gelap) di-ACC; dokumen diperbarui ke v2 (Bagian 9). Belum dikerjakan: JSON scene (agent-guide Section 7; sidik jari sudah ada di `SCRIPT.md` Bagian 3), kode Remotion untuk 13 scene, audio, render. Variasi di Bagian 4 belum dirender.

## 1. Sumber fakta dan status verifikasi

Klaim di layar seharusnya dicek ke dokumentasi resmi. **Status saat ini: dicek lewat pencarian web (blog, glosarium, catatan kuliah), BELUM ke dokumentasi resmi.** User memutuskan lanjut tanpa riset tambahan (17 Okt 2026). Verifikasi ke docs resmi tetap disarankan sebelum publish.

| Klaim di video | Sumber | Status |
|---|---|---|
| Bahasa seperti C diterjemahkan compiler ke machine code, lalu dijalankan langsung oleh CPU | [Simplilearn: workings of CPython](https://simplilearn.com/tutorials/python-tutorial/understand-the-workings-of-cpython) | Sekunder |
| Python: source jadi bytecode, dijalankan virtual machine; bytecode bukan machine code | [Real Python: bytecode](https://realpython.com/ref/glossary/bytecode) | Sekunder (cek docs.python.org) |
| Program disalin dari disk ke RAM sebelum dijalankan | [learnlearn.uk](https://learnlearn.uk/ibcs/?p=145) | Catatan kuliah |
| Program counter menyimpan alamat instruksi berikutnya di RAM; siklus fetch-decode-execute | [Brooklyn College (CUNY) lecture notes](https://www.sci.brooklyn.cuny.edu/~briskman/cisc/3310/lecture_notes/topic_05/44.html) | Catatan kuliah |
| Siklus berjalan miliaran kali per detik | [Save My Exams (Cambridge O Level)](https://savemyexams.com/o-level/computer-science/cie/21/revision-notes/3-hardware/computer-architecture/the-fetch-decode-execute-cycle) | Materi belajar |
| Tahap build C: preprocess, compile, assemble, link | Pengetahuan umum | Belum dicek sumber |
| Nama opcode `LOAD_CONST`, `STORE_NAME`, `LOAD_NAME`, `CALL` | Pengetahuan umum | Nama bisa beda antar versi Python; cek dengan modul `dis` |
| Bytecode script utama tidak di-cache `.pyc` (hanya modul yang di-import), jadi `.pyc` sengaja tidak ditampilkan | Pengetahuan umum | Cek docs |
| `exit code 0` = proses selesai sukses | Pengetahuan umum | Cek |
| Alamat `0x00 / 0x04 / 0x08 / 0x0C` | Ilustrasi | Bukan klaim |

Tidak ada klaim "lebih pintar" / "lebih cepat". Semua analogi (saklar, paket, resep, dst) bersifat ilustratif.

## 2. Penyederhanaan yang disengaja

1. **Urutan translate -> load -> execute tidak persis untuk Python.** Untuk Python, interpreter dimuat ke RAM dulu baru kodenya diterjemahkan ke bytecode. VO memakai "before running or while running" dan "either way" (S05, S08) supaya tidak salah.
2. **"Miliaran kali per detik"** adalah penyederhanaan: CPU modern memproses instruksi secara tumpang-tindih (pipelining), jadi bukan satu siklus utuh per instruksi. Dituliskan sebagai "billions of times".
3. **"Python dibaca baris per baris" sengaja tidak diucapkan** karena mitos. Komentar mock di CTA ("wait, Python isn't just read line by line?") memang memancing koreksi itu.
4. Pita instruksi `LOAD / ADD / STORE / PRINT` adalah instruksi generik untuk ilustrasi, bukan opcode asli (opcode asli hanya di S07).

## 3. Penyimpangan dari agent-guide awal (disengaja)

| # | Penyimpangan | Alasan |
|---|---|---|
| 1 | Glow dan blur dihapus (termasuk transisi) | Keputusan user |
| 2 | Elemen per scene 8-15, bukan max 6 | User minta jauh lebih ramai |
| 3 | Strip analogi di y 854-970, di luar zona visual utama (750) | Mengisi ruang kosong + aturan "1 analogi per poin". **Risiko tertutup UI TikTok/Reels. Diperbaiki di v2: strip y 762-878** |
| 4 | Headline auto-fit, minimum 34px | Teks verbatim panjang |
| 5 | Hook 3 scene +-9 detik (hitungan benar: ±12 detik, lihat Bagian 4 butir 5), bukan 0-3 detik | 1 kalimat = 1 scene |
| 6 | Pill 13px (mini 11px) | Terlalu kecil di HP jika 11px. **v2: pill 15px, minimum 13px** |
| 7 | Pink tidak dipakai | Tidak ada state "salah"; hindari lime + pink |
| 8 | Tema terang dicoba lalu dibatalkan | User memilih gelap; token terang disimpan di THEME.md |

## 4. Bug dan temuan

1. **Scene sisa tertinggal (bug S02, sudah diperbaiki).** Kode S02 mendeklarasikan `tk` di dalam rantai `const` lalu menambahkannya (`tk += ...`). Hasilnya `TypeError` di tengah pembuatan scene: scene setengah jadi (CLICK, RESULT, pil 01-05, gembok, "?") sudah masuk DOM tapi tidak pernah di-animasikan atau dihapus, sehingga menempel di atas scene-scene berikutnya sampai akhir. Perbaikan: `let`, pembuatan scene dibungkus `try/catch`, dan perpindahan scene menghapus semua anak kontainer selain scene aktif dan scene keluar (plus fallback `setTimeout`). Pelajaran untuk Remotion: tiap scene harus fungsi murni dari frame dan dirender terisolasi.
2. **Tema terang: lime tidak terbaca sebagai teks di atas kertas.** Solusi yang dicoba: highlight bar lime di belakang teks hitam (headline baris 2, counter). Detail di THEME.md.
3. **Ruang bawah kosong.** Di preview awal zona y 760-1024 kosong; diisi stepper dan strip analogi. Konsekuensinya lihat penyimpangan 3.
4. **Template berulang (risiko generic) — belum diperbaiki di preview v4.** Hitungan dari preview v4:
   - 7 dari 13 scene memakai alur kiri-ke-kanan (S02, S03, S05, S06, S07, S08, S12).
   - 12 strip analogi memakai tata letak yang sama persis (3 ikon + 2 panah, kartu 520x116).
   - 5 dari 12 analogi bertema dapur/restoran (pesan makanan, resep asing, chef membaca langkah, pesan-masak-ulang, menyajikan hidangan).
   - Keramaian sudah konsisten; yang berulang adalah bentuk. Aturan perbaikan ada di agent-guide Section 4b, rencana per scene di `SCRIPT.md` (Bagian 3). **v2: diterapkan di dokumen, sidik jari 13 scene lolos; belum dirender.**
5. **Hitungan hook meleset (v2).** SCRIPT Bagian 4 menulis hook ±13 detik; yang benar S01 4.4 + S02 3.2 + S03 4.4 = 12.0 detik, ±16 detik dengan catchphrase 4.0. Total video dengan catchphrase tetap ±67 detik.
6. **Space Mono tidak punya bobot 500.** Guide v1 menulis "Space Mono 500" untuk kode; yang tersedia 400 dan 700. Diganti 400.
7. **Decor indeks 1 menumpuk.** Pil (60,1000) menimpa lingkaran (40,990). Pil dipindah ke (112,1004).
8. **Grid paralaks.** Pergeseran grid `indeks scene x 576 x 0.3` = 172.8px bukan kelipatan 48, sehingga garis grid bisa patah di sambungan transisi. Diganti kelipatan 48 (144px).
9. **`pathLength={1}` + garis putus-putus = garis solid.** Nilai dash ikut dinormalisasi. Ditemukan saat uji render draf; aturan ditambahkan di agent-guide Section 8.
10. **Catchphrase di luar zona headline v2.** Baseline ±166px dan ±243px; zona headline v2 100-226. Dikecualikan secara eksplisit (Section 12) karena catchphrase terkunci.

## 5. Performa / renderer (Remotion)

- Chromium software (tanpa GPU): tidak ada `filter: blur()`, tidak ada glow / `box-shadow` berblur, tidak ada CSS transition / animation, tidak ada `Math.random()` (pakai `random()` Remotion yang seeded).
- Preview memakai GSAP + transform; di Remotion gerak harus fungsi dari frame: GSAP timeline paused di-seek `tl.time(frame / fps)`, atau ditulis ulang dengan `interpolate` / `spring`. Loop idle (`repeat -1`) diganti sinus dari frame.
- Jalur panah: SVG path, animasi lewat `opacity` atau `stroke-dashoffset` (hitung panjang path sekali).
- Satu scene +-40-90 node DOM + SVG; tanpa efek berblur seharusnya ringan.
- Stills: `npx remotion still ... --bundle-cache` (tanpa flag itu tiap still membayar bundling ulang).
- (v2) Render rilis lewat GitHub Actions (agent-guide Section 13). Runner standar tanpa GPU: menurut dokumentasi Remotion untuk mesin tanpa GPU gunakan `--gl=swangle` dan jangan `angle`; render software bisa lambat. Video ini tidak memakai WebGL, jadi opsi `--gl` tidak perlu diubah.
- (v2) Rilis `--scale=1.875` dari komposisi 576x1024 = 1080x1920 persis (576x1.875 dan 1024x1.875 keduanya bilangan bulat).

## 6. Belum dikerjakan (per 4 Nov 2026)

- JSON scene lengkap sesuai agent-guide Section 7 (sidik jari 13 scene sudah ada di `SCRIPT.md` Bagian 3).
- Kode Remotion 13 scene + `Main` + render mp4 30fps (kerangka CI/render sudah ada: `.github/workflows/`).
- Audio: VO (English dan/atau Indonesia), timestamp kata (`timings.json`), SFX (nama di agent-guide Section 14.2), musik opsional.
- Verifikasi fakta ke dokumentasi resmi (docs.python.org untuk bytecode dan `dis`, dst).
- Cek safe-area di aplikasi TikTok/Reels untuk strip analogi v2 (y 762-878).
- Keputusan user: bahasa video (`lang` en / id), opsi merapikan hook (`SCRIPT.md` Bagian 6), hard-offset shadow (`THEME.md`).
- Render ulang preview dengan variasi layout v2 dan bandingkan dengan baseline v4.

## 7. Log keputusan user

- Script 13 scene di-ACC; boleh lanjut tanpa riset tambahan.
- Tema gelap dipilih (agent-guide.md); tema terang hanya untuk perbandingan.
- Tanpa glow dan blur.
- Ilustrasi jauh lebih ramai dan rapi; bertambah: strip analogi.
- Ilustrasi harus tetap ramai, imajinatif, dan konsisten ramainya, tetapi tidak terpaku pada template yang berulang.
- 4 Nov 2026: user meminta file `.md` diperbarui dengan semua perubahan yang dinilai perlu, GitHub Actions dipakai selalu, dan dikemas dalam zip.

## 8. Catchphrase khas — keputusan dan temuan (24 Okt 2026)

Keputusan user:
- Catchphrase khas: "MUSTAHIL? Kita coba dulu." dengan tema yang biasa dipakai (THEME.md).
- Visual harus cakep, tidak terlalu simpel, tidak terlalu memaksa, tidak terlalu statis.
- Preview pertama dinilai terlalu lambat dan terlalu panjang (7.6 detik): dipangkas jadi 4.0 detik.
- Perpindahan scene 1 ke 2 bukan geser: kamera zoom ke gembok, lalu langsung close-up gembok.
- Versi akhir (preview v3) sudah di-ACC. Diminta jadi file (.tsx dan .md) agar hasil selalu sama, plus catatan agar naskah nyambung dengan catchphrase, lalu di-zip.

Temuan:
- Preview pertama: kait gembok tidak tampil (gembok terlihat seperti kotak). Penyebab pasti tidak diketahui; kait digambar ulang sebagai polygon terisi dan tampil benar. Karena itu `Catchphrase.tsx` memakai polygon, bukan stroke path.
- Gembok sempat tumpang tindih dengan kotak "?" (ukuran dan posisi). Diperbaiki: kotak "?" di baris atas dinding, gembok di bawahnya.
- Tebal outline gembok disamakan di kedua scene (5.4px) supaya tidak ada lompatan saat cut dari zoom ke close-up.

Dibuat:
- `catchphrase/Catchphrase.tsx` (komponen, 120 frame), `catchphrase/Root.example.tsx`, `catchphrase/CATCHPHRASE.md`.
- Tambahan aturan: `agent-guide.md` Section 12, `THEME.md` Bagian 7, `SCRIPT.md` Bagian 4 (usulan penempatan).

Belum dikerjakan / belum diputuskan:
- **Belum dirender di Remotion Studio.** `Catchphrase.tsx` hanya lolos type-check dengan stub; belum diuji dengan paket `remotion` dan `@remotion/google-fonts` asli. Bandingkan hasil render dengan frame acuan (frame 22, 61, 95) sebelum dipakai.
- Audio catchphrase (VO dan cue SFX di `CATCHPHRASE.md` Bagian 4) belum dibuat.
- Versi English catchphrase untuk video ber-VO English: belum ada; saat ini tetap Indonesia.
- Transisi masuk ke dan keluar dari blok catchphrase: sementara transisi standar (slide + scale 1.05).
- Pemakaian catchphrase lebih dari 1x per video atau di posisi selain antara hook dan body: belum diputuskan.
- Penempatan di video ini (SCRIPT.md Bagian 4) masih usulan, belum di-ACC.

## 9. Audit dan saran v2 (4 Nov 2026)

| Saran | Status | Catatan |
|---|---|---|
| Audio-first: VO dulu, cue pada kata kunci | Diterapkan di dokumen | agent-guide Section 6 dan 14; berkas VO belum ada |
| Benang merah (file `main.py` + HUD stepper) dan match-cut | Diterapkan di dokumen | Match-cut hanya S08 -> S09; pasangan lain opsional |
| Gerak fisik (spring, anticipation, squash, follow-through) | Diterapkan di dokumen | agent-guide Section 5a |
| Variasi ritme durasi | Diterapkan sebagai aturan 4b butir 11 | Estimasi VO 2.8-4.8s; final dari VO asli |
| 3D | Hanya `iso-blok` 2.5D (CPU di S10) | three.js tidak dipakai: runner tanpa GPU, gaya flat tanpa shading |
| Ganti tema | Tidak | Tema gelap + catchphrase terkunci; hanya tekstur opsional (default mati) |
| Render 1080x1920 | Diterapkan (`--scale=1.875`) | Platform akan upscale bila 576x1024 |
| Teks minimum 13px, strip keluar dari area UI | Diterapkan | Zona v2 |
| Bahasa video | Setelan `lang`, menunggu keputusan | Teks Indonesia di SCRIPT Bagian 5 |
| Merapikan hook | Usulan, menunggu ACC | SCRIPT Bagian 6 |
| Verifikasi fakta ke docs resmi | Belum | Tetap disarankan sebelum publish |
| CI: hash catchphrase, aturan keras, still, render | Dibuat | `.github/workflows/`; belum dijalankan (butuh repo dengan Remotion) |

Catatan uji: draf kode beberapa scene awal sempat diuji lewat renderer tiruan dan screenshot Chromium (bukan Remotion asli, tanpa font asli, kode itu tidak disertakan dalam paket). Hasilnya mendasari temuan 8 dan 9 di Bagian 4 serta catatan V3 di agent-guide Section 4. Workflow YAML hanya divalidasi sintaksnya, belum dijalankan di GitHub.
