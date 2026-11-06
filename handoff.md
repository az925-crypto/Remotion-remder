# HANDOFF DOKUMENTASI PROYEK — VIDEO EDITING REMOTION

Dokumen ini disusun untuk AI Agent selanjutnya yang akan melanjutkan atau memodifikasi proyek editing video ini.

---

## 1. Konteks & Ringkasan Proyek
- **Pemilik Proyek / Siswa:** Muhammad Azzam Alfarisy
- **Kelas:** 12 P 1 B
- **Mata Pelajaran:** Tugas Informatika — Pemrograman Python
- **Topik Video:** Tutorial Pembuatan Kalkulator di Termux (CLI `kalkulator.py` & Textual TUI Modern Keypad)
- **Format Output:** Portrait 9:16 (1080 × 1920 Full HD @ 30 FPS)
- **Durasi Video:** 11.387 frames (~379.58 detik / 6 menit 19 detik)
- **Ukuran File Hasil Render:** ~34 MB (H.264 CRF 18, YUV420p + AAC Stereo)

---

## 2. Batasan Lingkungan & Lokasi File Penting
> [!IMPORTANT]
> **Aturan Lingkungan Kerja:** 
> - Seluruh pekerjaan **wajib** dilakukan di dalam direktori kerja: `/data/data/com.termux/files/home/edit`.
> - **DILARANG** mengubah, memindahkan, atau menghapus file milik pengguna di luar folder `edit/`.
> - **Jangan menjalankan proses berat (npm ci, render, encode video) di Termux.** Semua install, lint, render still, dan render final dijalankan lewat GitHub Actions. Di Termux hanya boleh pekerjaan ringan seperti menulis kode, membaca file, dan validasi JSON.

### Versi terbaru: editorial full-bleed (`Main`)

Mulai revisi editorial, komposisi **`Main`** adalah versi tanpa bingkai HP:
rekaman layar memenuhi seluruh kanvas 1080×1920 (`OffthreadVideo` + `objectFit: cover`),
lalu header, ilustrasi kinetik, subtitle, dan kartu penutup ditempel langsung di atas video.
Komposisi lama tetap ada sebagai **`MainClassic`**.

- Kode baru ada di `vn/src/editorial/` (`EditorialVideo.tsx`, `Header.tsx`, `ConceptStage.tsx`, `Subtitles.tsx`, `FinalCard.tsx`, `Overlay.tsx`, `theme.ts`).
- Transkrip yang sudah dirapikan ada di `vn/src/data/subtitles-clean.json`.
- Workflow cek desain: `.github/workflows/preview-vn.yml` (render still setengah resolusi).
- **Source code kalkulator:** <https://zamfarisy.my.id/> — ditampilkan di header sepanjang video dan sebagai kartu penutup besar.

### Lokasi File:
| Item | Lokasi Path | Keterangan |
| :--- | :--- | :--- |
| **Direktori Kerja Utama** | `/data/data/com.termux/files/home/edit` | Root workspace & Git repository |
| **Repositori GitHub** | `https://github.com/az925-crypto/Remotion-remder` | Branch `main`, terhubung dengan GitHub Actions |
| **Video Sumber Asli** | `/sdcard/DCIM/VN/VN20261106_163711.mp4` | Video rekaman layar Termux HP (~37 MB) |
| **Video Sumber di Proyek** | `edit/vn/public/video.mp4` | Di-commit ke Git untuk di-render di CI GitHub Actions |
| **Hasil Render (Workspace)** | `edit/out/kalkulator-termux.mp4` | Hasil unduhan artefak CI Actions |
| **Hasil Render (Penyimpanan HP)** | `/sdcard/Download/kalkulator-termux-edited.mp4` | Salinan siap tonton di galeri/download pengguna |
| **Server Preview Lokal** | `http://localhost:8000` | Melayani folder `edit/out/` (Python HTTP Server daemon) |

---

## 3. Struktur Direktori Proyek `edit/vn/`
```text
edit/
├── .github/
│   └── workflows/
│       └── render.yml              # CI/CD Workflow GitHub Actions (job: render-vn)
├── edit/ (root git repo)
├── kalku/                          # Proyek kalkulator lama
├── inf/                            # Proyek pembelajaran digital
├── tgs/                            # Proyek presentasi Python AI
├── out/                            # Tempat unduhan video render & index.html server
│   ├── index.html                  # Antarmuka web player pemutar video
│   └── kalkulator-termux.mp4       # File MP4 final (34 MB)
├── vn/                             # DIREKTORI PROYEK UTAMA SAAT INI
│   ├── .gitignore                  # Mengabaikan node_modules, out, .remotion
│   ├── package.json                # Dependencies Remotion v4 & React 19
│   ├── package-lock.json           # Lockfile untuk `npm ci` di Actions
│   ├── tsconfig.json               # Konfigurasi TypeScript ES2022 / Bundler
│   ├── remotion.config.ts          # Pixel format yuv420p, h264, jpeg
│   ├── README.md                   # Dokumentasi proyek vn
│   ├── public/
│   │   └── video.mp4               # Video rekaman mentah (37 MB)
│   └── src/
│       ├── index.ts                # Entrypoint registerRoot(RemotionRoot)
│       ├── Root.tsx                # Composition definition (id: "Main", 1080x1920, 11387 f)
│       ├── theme.ts                # Token warna, Chapter timing, animasi interpolasi
│       ├── fonts.ts                # Font ArchivoBlack, SpaceMono, Inter
│       ├── data/
│       │   ├── subtitles.json      # 61 entri subtitle versi lama
│       │   └── subtitles-clean.json # transkrip rapi untuk versi editorial
│       ├── editorial/              # VERSI BARU: full-bleed tanpa bezel
│       │   ├── EditorialVideo.tsx  # komposisi Main
│       │   ├── Header.tsx          # identitas, bab, progress, tautan source
│       │   ├── ConceptStage.tsx    # ilustrasi kinetik di area bawah
│       │   ├── Subtitles.tsx       # subtitle langsung di video
│       │   ├── FinalCard.tsx       # penutup + https://zamfarisy.my.id/
│       │   ├── Overlay.tsx         # gradasi & garis rambut
│       │   └── theme.ts            # palet, bab, helper animasi
│       └── components/
│           ├── Background.tsx      # Ambient cyber grid & mesh gradient glow
│           ├── PythonIcon.tsx      # Logo Python vector SVG resolusi tinggi
│           ├── TechHeader.tsx      # Header atas, live timer, progress bar, chapter pill
│           ├── PhoneTerminalFrame.tsx # Smartphone bezel mockup playing OffthreadVideo
│           ├── SubtitleBar.tsx     # Animated subtitle box + dynamic syntax highlighting
│           └── Illustrations.tsx   # Floating interactive cards & badges
└── handoff.md                      # Berkas dokumentasi serah terima ini
```

---

## 4. Desain & Komponen Visual yang Sudah Dibuat
1. **Dynamic Top Tech Header & Progress Bar (`TechHeader.tsx`):**
   - Progress bar bergerak halus dari 0% ke 100% mengikuti durasi video.
   - Chapter pill otomatis berganti warna dan teks sesuai timestamp narasi:
     - `00:00 - 00:30` (Frame 0 - 900): `01 • SETUP` — Intro & Setup Direktori
     - `00:30 - 01:23` (Frame 900 - 2490): `02 • INPUT` — Deklarasi Input Angka & Operator
     - `01:23 - 02:19` (Frame 2490 - 4170): `03 • TIPE DATA` — Tipe Data Float & String
     - `02:19 - 03:45` (Frame 4170 - 6750): `04 • LOGIKA IF` — Logika Percabangan (If - Elif - Else)
     - `03:45 - 04:46` (Frame 6750 - 8580): `05 • OPERATOR` — Operator Aritmatika (+, -, *, /)
     - `04:46 - 05:35` (Frame 8580 - 10050): `06 • TESTING` — Uji Coba Script di Terminal
     - `05:35 - 06:19` (Frame 10050 - 11387): `07 • TEXTUAL TUI` — Upgrade Textual TUI Interaktif
   - Menampilkan badge presenter `AZZAM ALFARISY • 12 P 1 B` dan live timer.
2. **Terminal Smartphone Bezel Frame (`PhoneTerminalFrame.tsx`):**
   - Menempatkan video Termux (574×1280) di dalam mockup smartphone futuristik di tengah kanvas.
   - Menggunakan `<OffthreadVideo src={staticFile("video.mp4")} />` untuk menjamin render stabil tanpa frame drop pada Linux headless Chromium.
3. **Dynamic Subtitles dengan Syntax Highlighting (`SubtitleBar.tsx`):**
   - Mengambil data dari `subtitles.json` hasil transkripsi speech-to-text bahasa Indonesia.
   - Kata kunci pemrograman (`python`, `float`, `input`, `if`, `elif`, `else`, `print`, `textual`) otomatis berwarna cyan `#38BDF8`.
   - Operator (`+`, `-`, `*`, `/`, `==`) otomatis berwarna kuning `#FACC15`.
   - Nama presenter otomatis berwarna ungu `#A78BFA`.
4. **Animated Floating Illustrations & Badges (`Illustrations.tsx`):**
   - Muncul di margin kiri dan kanan terminal secara halus menggunakan `spring()` animasi:
     - Logo Python 3D vector.
     - Kartu panduan perintah folder `mkdir Informatika` & `cd`.
     - Kartu panduan editor `nano kalkulator.py`.
     - Kartu konsep `float(input())`.
     - Kartu 4 operator aritmatika (`+`, `-`, `*`, `/`).
     - Pohon percabangan `if - elif - else` dan perbandingan `==` vs `=`.
     - Kartu eksekusi dan validasi hasil tes terminal (`2 + 5 = 7.0` & `3 * 4 = 12.0`).
     - Kartu fitur Textual TUI dan tombol keypad.
     - Kartu Outro penutup salam terima kasih.

---

## 5. Alur Kerja GitHub Actions & Perintah Penting

### Render Wajib Menggunakan GitHub Actions:
Repositori GitHub: `https://github.com/az925-crypto/Remotion-remder`  
CLI GitHub (`gh`) sudah terotentikasi di lingkungan Termux ini.

#### A. Memicu Render Baru di GitHub Actions:
```bash
cd /data/data/com.termux/files/home/edit
gh workflow run render.yml -f project=vn -f composition=Main -f scale=1
```

#### B. Memeriksa Status Run:
```bash
gh run list --workflow="render.yml"
# Atau pantau run spesifik:
gh run view <RUN_ID>
gh run view --job=<JOB_ID>
```

#### C. Mengunduh Hasil Render Video:
```bash
mkdir -p /data/data/com.termux/files/home/edit/out
cd /data/data/com.termux/files/home/edit
gh run download <RUN_ID> -n kalkulator-termux-1080x1920-<RUN_NUMBER> -D out/
# Salin ke folder Download HP jika diinginkan:
cp out/kalkulator-termux.mp4 /sdcard/Download/kalkulator-termux-edited.mp4
```

#### D. Server Pemutar Video Lokal:
Saat ini berjalan di background:
```bash
# Untuk menjalankan ulang jika mati:
cd /data/data/com.termux/files/home/edit/out
python3 -m http.server 8000 --bind 0.0.0.0
```
URL akses: `http://localhost:8000`

---

## 6. Tips untuk Agen Penerus
1. **Validasi TypeScript Sebelum Push:**
   Sebelum commit perubahan di `vn/src/`, pastikan syntax React / Remotion tidak memiliki error tipe. Di runner GitHub Actions, perintah `npm run lint` (`tsc --noEmit`) akan dijalankan sebelum render.
2. **Push Git:**
   Jika mengubah komponen di `vn/`, commit dan push ke remote `main`:
   ```bash
   cd /data/data/com.termux/files/home/edit
   git add .
   git commit -m "update: pesan perubahan"
   git push origin main
   ```
3. **Waktu Render:**
   Video berdurasi ~6 menit 19 detik (11.387 frame 1080x1920) membutuhkan waktu render sekitar 50 - 65 menit di runner standar GitHub Actions Ubuntu 2-core. Gunakan timer/schedule tool jika memantau run.
