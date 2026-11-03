# Laporan Produksi — Tutorial Kalkulator Interaktif (Python + Textual di Termux)

Video: artifact `tutorial-kalkulator-4` dari workflow GitHub Actions
`render-video.yml` (run `41567213796`). Cue sheet: `src/data/cues.json`.
Source: `src/data/kalkulator.py.txt` (Lampiran A).

Render final tidak dijalankan di perangkat lokal. Empat job GitHub Actions
merender 4 × 4.998 frame secara paralel, lalu job `finalize` menggabungkan
chunk, menyusun audio dari rekaman asli, dan memux hasilnya.

## 1. Spesifikasi akhir

| Properti | Nilai | Status |
|---|---|---|
| Resolusi / fps | 1920×1080, 30/1 (konstan) | sesuai |
| Durasi | 666,400 s (11:06,4) | rencana 666,413 s (−13 ms, lihat §8) |
| Jumlah frame | 19.992 | 666,413 × 30 |
| Video | H.264 High, `yuv420p`, TV range, BT.709, x264 CRF 18 | sesuai |
| Bitrate video | 199,8 kbps (konten layar statis, CRF 18) | — |
| Audio | AAC-LC, 48 kHz, stereo, 188,1 kbps | target 192 kbps (lihat §8) |
| Ukuran berkas | 33.042.806 byte (31,5 MiB) | — |
| Total bitrate | 396,7 kbps | — |
| Pipeline | 4 chunk × 4.998 frame + concat `-c copy` + mux audio | 15 m 41 s |

## 2. Peta bagian

| Bagian | Mulai | Selesai | Durasi |
|---|---:|---:|---:|
| intro | 0,000 | 23,200 | 23,20 s |
| b1 | 23,200 | 47,834 | 24,63 s |
| b2 | 48,234 | 97,934 | 49,70 s |
| b3 | 98,334 | 245,175 | 146,84 s |
| b4 | 245,575 | 304,245 | 58,67 s |
| b5 | 304,645 | 389,505 | 84,86 s |
| b6 | 389,905 | 450,234 | 60,33 s |
| b7 | 450,634 | 476,554 | 25,92 s |
| b8 | 476,954 | 568,084 | 91,13 s |
| b9 | 568,484 | 607,394 | 38,91 s |
| b10 | 611,794 | 664,372 | 52,58 s |
| outro | 664,372 | 666,413 | 2,04 s |

Celah antar-bagian adalah bingkai transisi (bukan bagian kosong). Intro visual
berakhir di 24,6 s, 1,4 s setelah batas section narasi, supaya kalimat
“Ayo mulai ngoding!” selesai sebelum terminal masuk. Demo visual mulai 611,0 s,
0,794 s sebelum section b10. Rincian chunk ketikan, aksi, dan overlay ada di
`src/data/cues.json`.

## 3. Narasi: rekaman asli, tanpa TTS

Tidak ada TTS, tidak ada perubahan pitch/tempo. Pemrosesan hanya `adelay`
(penempatan waktu), `aresample` 48 kHz, konversi stereo, dan `amix` tanpa
normalisasi. Urutan mengikuti `AUDIO_ORDER` di `scripts/build_cues.py` (bukan
urutan nama berkas).

| # | Offset (s) | Berkas | Bagian |
|---:|---:|---|---|
| 1 | 0,000 | `voice/AUD-20261028-WA0035.m4a` | intro |
| 2 | 40,773 | `voice/fixes/Perekaman standar 1.mp3` | b1 |
| 3 | 48,241 | `voice/AUD-20261029-WA0005.m4a` | b2 |
| 4 | 98,390 | `voice/fixes/Perekaman standar 2.mp3` | b3 |
| 5 | 119,192 | `voice/fixes/Perekaman standar 3.mp3` | b3 |
| 6 | 165,431 | `voice/AUD-20261028-WA0038.m4a` | b3 |
| 7 | 185,692 | `voice/AUD-20261028-WA0041.m4a` | b3 |
| 8 | 226,263 | `voice/AUD-20261028-WA0034.m4a` | b3 |
| 9 | 245,628 | `voice/AUD-20261028-WA0033.m4a` | b4 |
| 10 | 304,695 | `voice/AUD-20261028-WA0043.m4a` | b5 |
| 11 | 355,591 | `voice/AUD-20261028-WA0040.m4a` | b5 |
| 12 | 389,953 | `voice/AUD-20261028-WA0039.m4a` | b6 |
| 13 | 436,860 | `voice/fixes/Perekaman standar 4.mp3` | b6 |
| 14 | 441,679 | `voice/AUD-20261029-WA0002.m4a` | b6 |
| 15 | 450,676 | `voice/AUD-20261028-WA0036.m4a` | b7 |
| 16 | 476,996 | `voice/AUD-20261028-WA0037.m4a` | b8 |
| 17 | 496,554 | `voice/AUD-20261028-WA0042.m4a` | b8 |
| 18 | 538,703 | `voice/AUD-20261029-WA0001.m4a` | b8 |
| 19 | 568,522 | `voice/AUD-20261029-WA0000.m4a` | b9 |
| 20 | 611,834 | `voice/AUD-20261029-WA0003.m4a` | b10 |
| 21 | 662,495 | `voice/fixes/Perekaman standar 5.mp3` | b10 |

21 potongan. Lima berkas `voice/fixes/` adalah rekaman ulang pemilik untuk
bagian yang narasinya belum ada/terlalu pendek; semuanya rekaman asli, bukan
sintetis.

## 4. Jeda senyap yang disisipkan

| Pada (s) | Durasi | Alasan |
|---:|---:|---|
| 36,773 | 4,0 s | memberi waktu `pip install textual` |
| 607,834 | 4,0 s | memberi waktu menyimpan di nano |

Total 8,0 s, di bawah batas 12 s dan tiap sisipan ≤ 4 s.

## 5. Typo terkontrol

14 typo, semuanya di chunk `natural`, tidak di angka/hex/komentar, dan sudah
diperbaiki sebelum Enter. Waktu = kemunculan pertama di video.

| Baris | Salah | Benar | Mode | Tampil sejak (s) | Terlihat (s) |
|---:|---|---|---|---:|---:|
| 3 | `opreator` | `operator` | natural | 63,50 | 0,57 |
| 6 | `textula` | `textual` | natural | 81,87 | 0,57 |
| 17 | `trudiv` | `truediv` | natural | 112,50 | 0,57 |
| 23 | `safee_eval` | `safe_eval` | natural | 124,90 | 0,57 |
| 29 | `ast.Binop` | `ast.BinOp` | natural | 148,93 | 0,67 |
| 33 | `raies` | `raise` | natural | 175,80 | 0,57 |
| 38 | `formst_number` | `format_number` | natural | 194,70 | 0,57 |
| 62 | `can_focsu` | `can_focus` | natural | 289,73 | 0,60 |
| 73 | `backgorund` | `background` | natural | 315,00 | 0,67 |
| 101 | `compse` | `compose` | natural | 416,13 | 0,57 |
| 118 | `on_button_pressde` | `on_button_pressed` | natural | 458,47 | 0,60 |
| 152 | `masukan` | `masukkan` | natural | 524,13 | 0,60 |
| 176 | `format_numbwr` | `format_number` | natural | 547,30 | 0,67 |
| 189 | `tampilakn` | `tampilkan` | natural | 575,40 | 0,57 |

Buffer akhir byte-per-byte sama dengan Lampiran A: 211 baris + newline,
maksimum 93 kolom, tanpa tab/trailing whitespace.

## 6. Overlay

Maksimal satu overlay aktif pada satu waktu.

| Overlay | Jenis | Mulai | Selesai | Durasi | Teks |
|---|---|---:|---:|---:|---|
| `toast-install` | toast | 36,9 | 39,2 | 2,3 s | Install Textual |
| `toast-success` | toast | 42,9 | 45,4 | 2,5 s | Textual terinstall |
| `toast-import` | toast | 48,4 | 51,4 | 3,0 s | Import modul |
| `eval-vs-ast` | card | 98,5 | 108,5 | 10,0 s | — |
| `toast-eval` | toast | 119,2 | 122,2 | 3,0 s | Tanpa eval(), pakai ast |
| `ast-tree` | card | 129,5 | 149,5 | 20,0 s | — |
| `float-card` | card | 193,5 | 209,5 | 16,0 s | — |
| `can-focus` | card | 287,0 | 297,0 | 10,0 s | — |
| `swatches` | card | 366,5 | 376,5 | 10,0 s | — |
| `flow` | card | 465,0 | 477,0 | 12,0 s | — |
| `rules` | card | 500,0 | 526,0 | 26,0 s | — |
| `live-result` | card | 580,5 | 596,5 | 16,0 s | — |
| `toast-saved` | toast | 611,0 | 613,5 | 2,5 s | Tersimpan |
| `toast-error` | toast | 639,3 | 641,6 | 2,3 s | Error, tidak crash |

Total 135,6 s = **20,3%** dari 666,413 s (batas 25%). Kartu ditempatkan di
sisi kanan/atas layar dan tidak menutupi baris kursor nano yang sedang aktif.

## 7. Demo ponsel

Angka demo berasal dari `src/logic/calc.mjs` (port logika Python), bukan
diketik manual. Layout demo: panel terminal + checklist di kiri, ponsel masuk
dari kanan setelah `python kalkulator.py` selesai diketik. Sinkronisasi ke
narasi:

| Uji | Jendela (s) | Hasil |
|---|---|---|
| `12 + 3 × 4` lalu `=` | 617,5–625,0 | 24 (hasil live tampil sebelum `=`) |
| `0.1 + 0.2` lalu `=` | 629,2–633,5 | 0,3 |
| `5 ÷ 0` lalu `=` | 637,2–639,3 | "Tidak bisa dibagi 0", tidak crash |
| `0` lalu `5` (tanpa `=`) | 643,3–644,5 | 5 (nol di depan diabaikan) |
| keyboard `7 × 6 =` | 648,2–650,3 | 42 |

Centang hijau di checklist muncul pada 619,90 / 633,80 / 639,60 / 644,80 /
650,60 s. 28 tekanan tombol tercatat di `src/data/phone-seq.json`.

## 8. Keputusan produksi dan deviasi

1. **Render per-frame penuh 30 fps di GitHub Actions.** Tidak ada lagi capture
   layar real-time/CDP. Empat job paralel merender rentang
   `0–4997`, `4998–9995`, `9996–14993`, dan `14994–19991`, lalu digabung
   dengan concat demuxer `-c copy`. Tidak ada frame yang diduplikasi.
2. **Audio dirender terpisah.** Video dirender `--muted`; audio asli disusun
   `build_audio.py` dan dimux setelah concat. Chromium tidak perlu mendekode
   AAC, dan narasi tetap rekaman asli.
3. **Warna dikunci ke TV range BT.709.** Render awal menghasilkan
   `yuvj420p` full-range. Workflow sekarang memakai
   `--pixel-format=yuv420p --color-space=bt709` sehingga output
   `yuv420p`, `color_range=tv`, `color_space/primaries/transfer=bt709`.
   `check_color.py` memverifikasi ini di mode `check`.
4. **Intro dipotong di 24,6 s.** Section narasi intro berakhir 23,2 s, tetapi
   intro visual diperpanjang agar “Ayo mulai ngoding!” selesai dan terminal
   masuk setelahnya.
5. **Demo tidak lagi hard-cut ke layar ponsel penuh.** Terminal dan checklist
   tampil dulu, ponsel meluncur masuk setelah perintah dijalankan.
6. **Durasi final 666,400 s vs rencana 666,413 s.** Mux `-shortest` memotong
   13 ms karena track AAC berakhir di 666,389 s. Tidak terlihat/terdengar.
7. **Bitrate audio 188,1 kbps, bukan tepat 192 kbps.** Encoder AAC mengikuti
   `-b:a 192k`, hasil terukur 188,1 kbps (VBR internal). Format, sample rate,
   dan kanal sesuai.
8. **Bitrate video rendah (199,8 kbps).** Konten mayoritas layar statis;
   CRF 18 tetap dipertahankan. Tidak ada penurunan kualitas yang terlihat.

## 9. Verifikasi

| Pemeriksaan | Hasil |
|---|---|
| `npm run verify` di CI (source, typo, timeline, audio, overlay, demo, tsc) | PASS — 14 typo terlihat 17–20 frame, popup 20,3%, demo 28 tekanan |
| `check_color.py` (3 frame uji) | PASS — `yuv420p`, TV range, BT.709 |
| `ffprobe` MP4 final | H.264 High 1920×1080 `yuv420p` `tv` BT.709 30/1, 19.992 frame; AAC-LC 48 kHz stereo |
| Durasi video vs audio | 666,400 s vs 666,413 s (selisih 13 ms) |
| Batas chunk (166,6 / 333,2 / 499,8 s) | frame sebelum/sesudah nyambung, tidak ada lompatan/duplikasi |
| Buffer akhir | identik dengan Lampiran A (211 baris + newline) |
| Determinisme | tidak ada `Math.random`, `Date.now`, CSS transition/animation di `src/` |
| Artifact | `tutorial-kalkulator-4`, 33.042.806 byte, diunduh dan diperiksa ulang dengan `check_final.py` |

Waktu pipeline run final: check 63 s; chunk 7 m 27 s–11 m 48 s (paralel);
finalize 2 m 31 s; total 15 m 41 s.

## 10. Reproduksi

```bash
# cek cepat (verify + 2 still + uji warna), tanpa render penuh
gh workflow run render-video.yml -f mode=check

# render penuh + artifact
gh workflow run render-video.yml -f mode=render

# unduh hasil
gh run download <run-id> -n tutorial-kalkulator-<run-number>
```

Workflow membagi render menjadi 4 chunk, menggabungkannya dengan
`ffmpeg -f concat -c copy`, menyusun `out/audio.m4a` dari `src/data/cues.json`
dan `public/voice/`, lalu mux `-c:v copy -c:a copy -shortest`. Berkas antara
(`out/chunk-*.mp4`, `out/video-mute.mp4`, `out/audio.m4a`) hanya ada di runner
dan tidak disertakan dalam serahan akhir.
