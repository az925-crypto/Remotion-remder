# Tutorial Membuat Kalkulator Python di Termux — Muhammad Azzam Alfarisy 12P1B

Proyek Remotion untuk editing video tutorial rekaman layar Termux:
- **Identitas Siswa:** Muhammad Azzam Alfarisy
- **Kelas:** 12 P 1 B
- **Topik:** Tutorial Pemrograman Python (Kalkulator CLI & Textual TUI)
- **Format:** Remotion Portrait 9:16 (1080 × 1920 @ 30 FPS)
- **Durasi:** 11.387 frames (~6 menit 19 detik)
- **File Rekaman Asli:** `public/video.mp4` (`sdcard/DCIM/VN/VN20261106_163711.mp4`)

## Fitur & Elemen Visual Ditambahkan

1. **Top Tech Header & Progress Bar:**
   - Indikator bab dinamis (Chapter Pill) tersinkronisasi otomatis dengan durasi video.
   - Progress bar bercahaya (gradient cyan ke gold) dari 0% hingga 100%.
   - Identitas presenter (*Muhammad Azzam Alfarisy - 12 P 1 B*) dan live timer.
2. **Smartphone / Terminal Frame:**
   - Bezel modern dengan aksen window control macOS/Linux dan Termux session status.
   - Video asli diputar dengan sinkronisasi presisi tanpa frame drop (`OffthreadVideo`).
3. **Animated Floating Icons & Illustrations:**
   - Logo Python berputar dan bercahaya.
   - Kartu edukasi: `mkdir / cd`, `nano kalkulator.py`, `float(input())`.
   - Kartu operator matematika (`+`, `-`, `*`, `/`).
   - Kartu alur percabangan `if - elif - else` dan perbedaan `==` vs `=`.
   - Kartu eksekusi terminal dan validasi hasil perhitungan.
   - Kartu pengenalan framework GUI/TUI Textual.
   - Outro card penutup tugas.
4. **Dynamic Subtitles (Subs Title):**
   - Kartu subtitle glassmorphism di bagian bawah layar.
   - Highlighting otomatis untuk sintaks & kata kunci (`Python`, `float`, `if`, `elif`, dsb.).
   - Animasi spring halus saat perpindahan kalimat.

## Render di GitHub Actions

1. Buka tab **Actions** di repositori `https://github.com/az925-crypto/Remotion-remder`.
2. Pilih workflow **Render Remotion Video**.
3. Klik **Run workflow**, pilih project **vn** (atau jalankan via `gh workflow run render.yml -f project=vn`).
4. Tunggu render selesai dan download video hasil render dari **Artifacts**.
