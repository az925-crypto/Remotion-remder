# Tutorial Membuat Kalkulator Python di Termux — Muhammad Azzam Alfarisy 12P1B

Proyek Remotion untuk editing video tutorial rekaman layar Termux:
- **Identitas Siswa:** Muhammad Azzam Alfarisy
- **Kelas:** 12 P 1 B
- **Topik:** Tutorial Pemrograman Python (Kalkulator CLI & Textual TUI)
- **Format:** Remotion Portrait 9:16 (1080 × 1920 @ 30 FPS)
- **Durasi:** 11.387 frames (~6 menit 19 detik)
- **File Rekaman Asli:** `public/video.mp4` (`sdcard/DCIM/VN/VN20261106_163711.mp4`)
- **Source code kalkulator:** <https://zamfarisy.my.id/>

## Dua Komposisi

| ID | Gaya | Keterangan |
| :--- | :--- | :--- |
| `Main` | **Editorial / full-bleed** | Rekaman mengisi seluruh kanvas tanpa bezel HP. Header, ilustrasi kinetik, dan subtitle menempel langsung di atas video. **Default render.** |
| `MainClassic` | Versi lama | Rekaman dibungkus mockup smartphone, ilustrasi di kartu samping, subtitle di kotak kaca. Tetap tersedia untuk perbandingan. |

### Yang berubah di versi editorial

1. **Tanpa bingkai / bezel HP.** Rekaman layar di-`objectFit: cover` penuh ke 1080×1920, jadi konten terminal tampil sekitar 2× lebih besar daripada versi lama.
2. **Header tipografis, bukan kotak.** Baris identitas, nomor bab, progress bar, dan tautan `zamfarisy.my.id` ditempel langsung di area hitam video.
3. **Ilustrasi kinetik di area bawah.** Perintah `mkdir` / `cd` / `nano`, konversi `float(input())`, diagram `if / elif / else`, operator, hasil uji terminal, dan keypad Textual muncul sebagai tipografi + garis, bukan kartu.
4. **Subtitle langsung di video.** Tanpa panel kaca; teks besar dengan penekanan warna untuk kata kunci kode dan operator, memakai transkrip yang sudah dirapikan (`src/data/subtitles-clean.json`).
5. **Penutup + tautan source code.** Kartu akhir menampilkan `https://zamfarisy.my.id/` secara besar, dan tautan yang sama juga terlihat kecil di header sepanjang video.

## Render di GitHub Actions

1. Buka tab **Actions** di repositori `https://github.com/az925-crypto/Remotion-remder`.
2. Untuk cek desain cepat: jalankan workflow **Preview Stills vn** (menghasilkan PNG di artifact `vn-stills-<run>`).
3. Untuk render penuh: pilih workflow **Render Remotion Video**, pilih project **vn**.
4. Tunggu render selesai dan download video dari **Artifacts**.

```bash
gh workflow run preview-vn.yml
gh workflow run render.yml -f project=vn -f composition=Main -f scale=1
```
