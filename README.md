# Remotion Render Repository

Repositori ini khusus digunakan untuk proses rendering video **Remotion** menggunakan **GitHub Actions**.

## Alur Kerja & Struktur Direktori

1. **Khusus Render Remotion**: Repositori ini difokuskan sebagai tempat pengerjaan dan render proyek-proyek Remotion.
2. **Penyimpanan Konten yang Selesai**: Setiap kali proses produksi sebuah konten selesai (misalnya konten **a** sudah selesai dibuat dan selesai dirender), pindahkan seluruh berkas proyek **a** tersebut ke dalam folder/direktori tersendiri (misal: folder `a/`, `kalku/`, `inf/`, `tgs/`, `vn/`, `ai/`, dst.).

## Direktori Proyek

- `outro/` — **Outro Standalone Wajib Zmotion** (`09_zmotion_outro`, 3D Toon 9:16 1080×1920 @ 30fps, 4.5s: VO ElevenLabs Mike *"Jangan lupa Subscribe dan Like Zmotion!"* + logo resmi Zmotion + banner ZMOTION + animasi klik Subscribe/Bell & Like + jingle/SFX `-14 LUFS`). File master siap tempel: `outro/outro_zmotion.mp4`; workflow render: `Render Zmotion Outro (3D Standalone 9:16)`. Wajib ditempel di akhir setiap konten Remotion 9:16.
- `playstation/` — Proyek animasi 3D *"Nintendo, Sony & Lahirnya PlayStation (1991–1995)"* berbasis `animated-shorts-kit` (1080×1920 @ 30fps, 100.5s, 16 beat di 8 diorama kustom). Sumber: `src/videos/08_playstation/`.
- `ice/` — Proyek animasi 3D *"Frederic Tudor — Raja Es"* berbasis `animated-shorts-kit` (Three.js + R3F + Remotion, 9:16 Portrait 1080×1920 @ 30fps, ~89s, 16 beat: danau beku → kapal ke Karibia → kebangkrutan → rahasia serbuk gergaji → industri es). Sumber: `src/videos/06_ice/`. Hard gates lolos. Preview 16-shot: workflow `Preview Stills Ice (3D Shorts)`; render HD 8-shard: workflow `Render Ice 3D Short (Parallel Shards)`; audio master `-14 LUFS` di `public/ice/master.mp3`.
- `claude3d/` — Animasi 3D *Claude Starburst Icon & Clawd Voxel Mascot* berputar 360° seamless loop dengan latar hitam pekat (Three.js + `@react-three/fiber` + Remotion, 1080×1080 / 9:16 @ 30fps, 8s, workflow `Render Claude 3D Spinning Icon & Mascot`).
- `popcorn/` — Proyek animasi 3D *"Popcorn yang Dilarang Masuk Bioskop (1930-an)"* berbasis `animated-shorts-kit` (Three.js + `@react-three/fiber` + Remotion, 9:16 Portrait 1080x1920 @ 30fps, 85s, 16 beat di depan bioskop RIALTO + prop popcorn cart/marquee/karpet merah/signboard). Preview 16-shot stills lewat workflow `Preview Stills Popcorn (3D Shorts)` dan render HD paralel 8-shard lewat `Render Popcorn 3D Short (Parallel Shards)`.
- `eiffel/` — Proyek animasi 3D *"Penjual Menara Eiffel — Victor Lustig 1925"* berbasis `animated-shorts-kit` (Three.js + R3F + Remotion, 9:16 Portrait 1080×1920 @ 30fps, ~102.5s, 16 beat: tag "DIJUAL" di kaki menara → berita biaya perawatan → rencana penipuan → ruang percetakan palsu → undangan enam pengusaha besi tua → bisik "pemerintah akan membongkar menara" → cetak biru 7.300 ton → tur bawah menara → cek jutaan dari Andre Poisson → suap palsu → kabur dari Stasiun Lyon → Poisson terlalu malu melapor → jual kedua kali → tertangkap di pelabuhan → finale emas). Sumber: `src/videos/11_eiffel/`. VO ElevenLabs di `public/eiffel/voice.wav`; audio master `-14 LUFS` di `public/eiffel/master.mp3` (VO + Charleston 1925 public domain + SFX). Gates lokal `GATES: PASS hard=0`. Preview 16 still lewat `Preview Stills Eiffel (3D Shorts)`, render HD paralel 8-shard + **outro Zmotion otomatis** lewat `Render Eiffel Con (Parallel Shards)`.
- `adidas/` — Proyek animasi 3D *"Adidas vs Puma — Saudara Dassler"* berbasis `animated-shorts-kit` (9:16 Portrait 1080x1920 @ 30fps, ~103s, 16 beat: pabrik sepatu Dassler → pecah kongsi 1948 → sungai membelah kota → Adidas & Puma → dua kuburan → dua merek miliaran dolar). Sumber: `src/videos/10_adidas/`. Audio master `-14 LUFS` di `public/adidas/master.mp3`. Preview 16 still lewat `Preview Stills Adidas (3D Shorts)`, render HD paralel 8-shard + **outro Zmotion otomatis** lewat `Render Adidas 3D Short (Parallel Shards)`.
- `fedex/` — Proyek animasi 3D *"FedEx — One Night in Las Vegas"* berbasis `animated-shorts-kit` (9:16 Portrait 1080x1920 @ 30fps, ~103s, 16 beat di 13 diorama: runway malam → kantor 1973 → apron kargo → faktur bahan bakar → bank → ruang investor → Las Vegas Strip → meja blackjack → $27,000 → takeoff Senin pagi → investor $11 juta → globe FedEx). Sumber: `src/videos/11_fedex/`. VO ElevenLabs `-14 LUFS` di `public/fedex/voice.wav` (master `public/fedex/master.mp3` menyusul). Gates lokal `GATES: PASS hard=0`. Preview 16 still lewat `Preview Stills Fedex (3D Shorts)`, render HD paralel 8-shard + **outro Zmotion otomatis** lewat `Render Fedex 3D Short (Parallel Shards)`.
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
