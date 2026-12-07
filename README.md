# Remotion Render Repository

Repositori ini khusus digunakan untuk proses rendering video **Remotion** menggunakan **GitHub Actions**.

## Alur Kerja & Struktur Direktori

1. **Khusus Render Remotion**: Repositori ini difokuskan sebagai tempat pengerjaan dan render proyek-proyek Remotion.
2. **Penyimpanan Konten yang Selesai**: Setiap kali proses produksi sebuah konten selesai (misalnya konten **a** sudah selesai dibuat dan selesai dirender), pindahkan seluruh berkas proyek **a** tersebut ke dalam folder/direktori tersendiri (misal: folder `a/`, `kalku/`, `inf/`, `tgs/`, `vn/`, `ai/`, dst.).

## Direktori Proyek

- `tersenyum/` — Proyek video lirik *"Tersenyum, Untuk Siapa?"* (Kinetic typography + flat-vector camera-connected motion graphics, 9:16 Portrait 1080x1920 @ 30fps, 40s synced 130 BPM, output diunggah ke GitHub Releases).
- `ai/` — Proyek video *"TECHLEARN — AI HALLUCINATION: AI Bisa Berbohong Kepadamu"* (Shorts/Reels 9:16 Portrait 1080x1920, durasi ~25s dengan Catchphrase terkunci dan sinkronisasi audio ElevenLabs).
- `vn/` — Proyek video *"Tutorial Membuat Kalkulator Python di Termux"* (Tugas Informatika — Muhammad Azzam Alfarisy Kelas 12P1B, 9:16 Portrait 1080x1920, ~379s). Versi default (`Main`) memakai gaya editorial **full-bleed tanpa bezel HP**: rekaman mengisi kanvas, ilustrasi kinetik + subtitle menempel langsung di video, dan source code ditautkan ke <https://zamfarisy.my.id/>. Versi lama dengan mockup smartphone tetap tersedia sebagai `MainClassic`.
- `tgs/` — Proyek video *"Kenapa Python Menjadi Bahasa Favorit dalam Pengembangan AI?"* (Tugas Informatika — Azzam Alfarisy Kelas 12P1B, 9:16 Portrait 1080x1920, ~175s).
- `inf/` — Proyek video *"Behind the Scenes: Membuat Aplikasi dari Nol"* (Materi Pembelajaran Produk Digital — Informatika Kelas XII, 16:9 1080p, 117s).
- `kalku/` — Proyek video tutorial kalkulator.

## Cara Render di GitHub Actions

1. Buka tab **Actions** di repositori GitHub ini (`https://github.com/az925-crypto/Remotion-remder`).
2. Pilih workflow **Render Remotion Video**.
3. Klik tombol **Run workflow**.
4. Pilih folder proyek yang ingin dirender (`ai`, `vn`, `tgs`, `inf`, atau `kalku`) dan komposisi (default: `Main`).
5. Tunggu proses render selesai, lalu unduh file `.mp4` hasil render dari bagian **Artifacts**.
