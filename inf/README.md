# Behind the Scenes: Membuat Aplikasi dari Nol

Proyek video pembelajaran / dokumentasi pembuatan produk digital untuk mata pelajaran **Informatika Kelas XII** (Materi: Produk Digital & Kewirausahaan Digital).

## Spesifikasi Video
- **Format:** Remotion Landscape 16:9 (1920x1080)
- **Framerate:** 30 fps
- **Durasi:** 117 detik (3.510 frames)
- **Komposisi:** `Main`
- **Voice Over:** `public/voice.mp3`

## Alur Scene
1. **Scene 1 — The Hook (Frame 0–525):** Teaser mockup aplikasi KasirSaku di smartphone dan perjalanan pembuatan dari nol.
2. **Scene 2 — Catchphrase (Frame 525–630):** Bumper transisi "Bikin Aplikasi dari Nol".
3. **Scene 3 — The Idea (Frame 630–1080):** Identifikasi masalah pencatatan manual UMKM, target pengguna, dan perumusan fitur.
4. **Scene 4 — UI/UX Design (Frame 1080–1515):** Perbedaan UI dan UX, perbandingan wireframe vs mockup final.
5. **Scene 5 — The Development (Frame 1515–1950):** Penulisan logika kode TypeScript (`KasirLogic.ts`), kalkulasi diskon & keranjang belanja.
6. **Scene 6 — Debugging (Frame 1950–2460):** Investigasi pesan error terminal (`TypeError`), stack trace, dan perbaikan baris kode.
7. **Scene 7 — Testing (Frame 2460–2805):** Pengujian unit test otomatis (Jest/Vitest) & simulasi checkout transaksi.
8. **Scene 8 — The Final Result (Frame 2805–3075):** Showcase menyeluruh aplikasi KasirSaku yang siap pakai.
9. **Scene 9 — Closing (Frame 3075–3510):** Kesimpulan materi informatika dan closing quote: *"From an idea to a digital product"*.

## Cara Render Lokal (Opsional)
```bash
npm install
npm run lint
npm run build
```
*(Catatan: Render video penuh direkomendasikan melalui GitHub Actions)*
