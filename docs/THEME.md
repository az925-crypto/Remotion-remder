# THEME.md — Bahasa visual video "What Happens When You Run Code?" (Explainer 9:16, gelap)

Dokumen ini menjelaskan **temanya saja**: seperti apa tampilannya, kenapa begitu, dan bagaimana mempertahankannya saat mengubah. Untuk aturan animasi, kamera, layout, dan format output, lihat `agent-guide.md`. Untuk isi tiap scene, lihat `SCRIPT.md`.

## 1. Nama gayanya

**Gelap editorial-tech** — navy gelap berpola grid, kartu biru dengan border tipis, penekanan lime yang tajam, ilustrasi flat dengan outline putih. Kesan yang ditargetkan: **cerdas, teknis, berenergi**.

Yang sudah dicoba dan diputuskan:

- **Tema terang editorial** (kertas hangat, kartu putih, color wash, 16:9 ala video "4 AI Agents") sempat dibuat sebagai preview perbandingan. User menilai tema gelap lebih cocok, jadi tema gelap dipakai. Token tema terang disimpan di Lampiran supaya bisa di-swap kapan saja.
- Catatan dari percobaan itu: lime `#B8FF3C` hampir tidak terbaca sebagai teks di atas kertas, jadi di tema terang penekanan lime harus berupa highlight bar di belakang teks hitam. Di tema gelap, lime bisa dipakai langsung sebagai teks.
- Glow dan blur dibuang (keputusan user). Kedalaman dibuat dari parallax kamera dan outline, bukan efek.

## 2. Warna

| Token | Hex | Dipakai untuk |
|---|---|---|
| BG | `#070B24` | Background semua scene |
| CARD | `#1E2670` | Kartu, window, mesin, kotak besar |
| CARD_2 | `#232E7A` | Chip biru gelap, titlebar window, kotak CU/ALU/REG |
| STROKE | `#3D4DB5` | Border kartu, jalur putus-putus, border pill hitam |
| MUTED | `#8A90B8` | Sub-label, nomor baris, panah netral |
| TRACK | `#2A357F` | Track bar |
| LIME | `#D7FF3E` | Penekanan, state aktif, jawaban benar, panah aktif |
| BLUE | `#2E3BFF` | Siluet, ikon, chip opcode, pil decor |
| INK | `#0A0F1E` | Teks di atas lime, kotak "?", pill hitam |
| WHITE | `#FFFFFF` | Teks di atas kartu, outline ikon |
| PINK | `#FF4DA8` | Salah / bahaya (dicadangkan, tidak dipakai di video ini) |

Aturan: teks di atas lime selalu hitam; teks di atas kartu selalu putih; jangan lime + pink bersamaan kecuali VS / benar-vs-salah.

Tekstur latar: grid 48px `rgba(255,255,255,0.06)` + vignette radial `rgba(7,11,36,0)` ke `rgba(0,0,0,0.6)` (55% -> 100%). Grid bergerak 0.3x kamera sehingga ruang kosong terasa hidup tanpa menambah objek.

## 3. Tipografi

- **Archivo Black** — baris 1 headline (52px), chip, counter angka, huruf besar di logo kartu. Karakter: tebal, padat, tegas.
- **Instrument Serif Italic** — baris 2 headline (46px, lime) dan badge `vs`. Kontras serif italic terhadap sans tebal = ciri gaya ini.
- **Space Mono** — kode, label kartu, pill, sub-label, alamat memori. Memberi rasa teknis. Hanya bobot 400 dan 700 (tidak ada 500). Ukuran minimum 13px di kanvas 576.
- **Inter 500** — hanya untuk teks komentar mock.
- Aturan: headline 2 baris selalu (putih + lime italic), auto-fit ke lebar 520px (minimum 34px). Jangan menambah font di luar empat di atas.

## 4. Komponen dan tekstur

- **Kartu**: fill CARD, radius 18, border 1.5px STROKE, padding 16, tanpa shadow.
- **Window** (editor / terminal): kartu dengan titlebar 28px CARD_2, tiga titik muted, judul mono 13px. Kode bernomor Space Mono 15-16px; keyword lime bold; baris sorot lime 16%.
- **Chip**: radius 14, putih / lime / CARD_2. **Pill label**: radius 8, hitam atau lime, mono uppercase, ekor segitiga bila menunjuk target.
- **Stepper**: 5 pil 56x44 di y=706; aktif = lime + teks hitam + scale 1.1. Digambar di lapisan HUD persisten (tidak ikut slide scene).
- **Ikon objek**: flat, fill solid, outline putih 3px, tanpa shading. Manusia = siluet bulat + badan kapsul, biru, tanpa wajah. File = pixel-art dengan outline putih dan garis lime.
- **Jalur panah**: path SVG 3px, muted (netral) atau lime (aktif), ujung segitiga, boleh putus-putus.
- **Strip analogi**: kartu 520x116 di y 762-878 (di bawah stepper, di atas area aman UI platform) dengan judul pill lime. Bentuk isinya berganti antar scene (6 varian V1-V6, mis. baris 3 ikon, sebelum/sesudah, siklus, zoom; lihat `agent-guide.md` Section 4b), tetapi gaya ikon, warna, dan kartunya tetap sama.
- **Variasi komposisi**: layout tiap scene berganti antar arketipe (alur, split, hub, tumpukan, zoom, grid, siklus, peta, diorama). Tema visual (warna, font, outline, tanpa glow/blur) yang dikunci, bukan susunannya.
- **Decor**: bintang putih, lingkaran lime, pil pixel biru; 3 per scene di tepi atas / bawah.
- **Aturan kejujuran**: ilustrasi analogi bersifat ilustratif (tidak mengklaim fakta teknis); angka dan alamat memori di visual (mis. `0x04`) adalah ilustrasi.
- **Zona v2**: headline 100-226, visual 250-680, stepper 706, strip 762-878, ±14% bawah kosong (area aman UI TikTok/Reels). Detail di `agent-guide.md` Section 1.

### 2.5D isometrik datar (v2)

Satu-satunya cara menambah rasa 3D tanpa melanggar "flat, tanpa shading": `iso-blok` dari polygon SVG, 3 tone dari palet. Sisi atas = STROKE `#3D4DB5`, sisi kiri = CARD `#1E2670`, sisi kanan = CARD_2 `#232E7A`, outline putih 3px; permukaan aktif = LIME (mis. die CPU). Tanpa gradient, tanpa bayangan, tanpa three.js. Maksimal 2 momen per video (CPU di S10 = hero utama). Objek isometrik tidak memuat teks di sisinya (teks miring terlihat rusak); label diletakkan di luar blok.

### Tekstur dan kedalaman opsional (USULAN, perlu ACC; default MATI)

Untuk "rasa tema baru" tanpa membuang tema gelap. Semua tetap tanpa glow dan tanpa blur:
- **Hard-offset shadow** (blur 0): persegi ink digeser 5px di bawah kartu. Menyentuh aturan "kartu tanpa shadow", jadi hanya aktif bila user setuju (saklar `FEATURES.hardShadow`).
- **Callout ala blueprint**: garis penunjuk tipis + label mono di S09-S10 untuk menandai bagian CPU.
- **Pola halftone / hatching** di ruang kosong, opacity <= 0.12.


## 5. Gerak (motion language)

- Masuk: `masuk-pop` (back.out 1.7) dan `masuk-rise` (expo.out). Beat penting = punch kamera tepat saat kata kunci VO.
- Gerak fisik (v2): spring 3 bobot (light / medium / heavy), anticipation, squash saat mendarat, follow-through. Rincian di `agent-guide.md` Section 5a.
- Penekanan: chip yang menyala lime lalu **ditahan**, bar yang terisi, angka yang naik, kotak yang berkedip lime sesaat saat diproses.
- Kamera: stabil secara default dan bergerak (push / pull / punch / shake / pan) hanya untuk mempertegas point; scene boleh `Static`. Scene tetap hidup lewat beats elemen yang bergerak, jadi **tidak ada scene yang diam >1.5 detik tanpa gerakan elemen baru**.
- Transisi antar scene: slide + scale 1.05 searah kamera (0.4s expo), HUD stepper tetap diam, match-cut pada S08 -> S09. **Tanpa blur, tanpa wash, tanpa wipe template.**
- Tidak ada glow. Tidak ada animasi dekoratif; tiap gerakan menyorot objek yang sedang dijelaskan.

## 6. Contoh acuan per scene

- Hook: editor + RUN + terminal dengan kotak "?" yang menutup jalur; peta langkah bergembok; lima stasiun dengan file yang melompat.
- Teks vs CPU: window kode + CPU + perbandingan "you write" vs "CPU needs" dengan lencana `≠`.
- Translator: mesin dengan gear berputar, chip teks masuk dan chip biner lime keluar.
- Compiled: compiler + bar bersegmen 4 tahap + BUILD lalu RUN.
- Python: kartu bytecode + pointer + VM berputar + CPU di bawahnya.
- RAM: disk, jalur OS, slot beralamat, bar loading.
- CPU: kartu RAM + kartu CPU berisi CU / ALU / REGISTERS yang berkedip bergantian.
- Loop: cincin 3 panah FETCH / DECODE / EXECUTE + CPU isometrik 2.5D di tengah + pita instruksi.
- Miliaran kali: counter lime + equalizer.
- Hasil: terminal + burst + recap stepper berlabel.
- CTA: dua kartu pilihan (C vs Python) + komentar mock + seleksi-Figma.

Detail lengkap: `SCRIPT.md`.

---

## 7. Komponen khas: Catchphrase ("MUSTAHIL? Kita coba dulu.")

Memakai token tema yang sama (BG, CARD, CARD_2, STROKE, LIME, BLUE, INK, putih), tanpa glow dan blur. Komponen resmi: `catchphrase/Catchphrase.tsx`.

| Komponen | Spesifikasi |
|---|---|
| Gembok biru | Badan BLUE `#2E3BFF` dengan outline putih, plat dalam putih transparan 30%, 4 sekrup putih transparan 60%, lubang kunci INK. Kait = outline putih dengan inti BLUE, digambar polygon terisi. Berubah: lubang kunci jadi LIME saat terbuka |
| Kunci lime | Batang dan cincin LIME dengan outline putih 3px, 2 gigi kecil, lubang cincin INK |
| Dinding bata | Bata CARD dan CARD_2 selang-seling per baris, border STROKE 1.5px, 5 baris x 4 kolom |
| Kotak "?" | INK, outline putih 2.5px, "?" LIME Archivo Black |
| Siluet | BLUE tanpa wajah, outline putih 3px |
| Headline | Baris 1 putih Archivo Black ±70px; baris 2 LIME Instrument Serif Italic ±67px (lebih besar dari headline scene biasa, disengaja) |

LIME di blok ini berarti "aktif / berhasil": lubang kunci dan kunci. Jangan dipakai untuk hal lain di blok ini.

## Lampiran — Tema terang (TIDAK DIPAKAI, disimpan untuk swap)

Sumber: tema "Editorial terang" dari video "4 AI Agents". Dipakai hanya pada preview perbandingan.

| Token | Hex | Dipakai untuk |
|---|---|---|
| PAPER | `#F7F4EC` | Background |
| INK | `#1B1B22` | Teks utama, kotak "?", pill hitam, siluet |
| WHITE | `#FFFFFF` | Kartu, chip |
| OPENCODE (lime) | `#B8FF3C` | Penekanan, state aktif |
| CLAUDE (oranye) | `#FF8A3D` | Aksen wash |
| CODEX (biru) | `#3D7BFF` | Aksen wash, ikon CPU / disk, garis file |
| HERMES (ungu) | `#C77DFF` | Aksen wash, pil decor |
| OK | `#22C55E` | Centang sukses |
| MUTED | `rgba(27,27,34,0.62)` | Teks sekunder |
| CARD_BORDER | `rgba(27,27,34,0.14)` | Border tipis kartu |

Font: **Space Grotesk 700** (display) + **JetBrains Mono 500** (mono), maksimal 2 font.

Cara swap dari gelap ke terang (urut):
1. BG -> PAPER + pola titik `radial-gradient(rgba(27,27,34,0.16) 1.6px, transparent 1.6px)` ukuran 30px, opacity 0.5. Hapus vignette.
2. Per scene tambah **color wash**: dua radial gradient lembut dari warna aksen di sudut kiri-atas dan kanan-bawah (alpha 0.30 dan 0.26). Scene closing: background `#20202B` + wash lime, headline baris 1 putih.
3. Kartu -> putih, border 1px CARD_BORDER, teks INK. Shadow `0 16px 44px rgba(25,25,50,0.13)` hanya untuk kartu hero (jika blur boleh; kalau tidak, tanpa shadow).
4. Chip putih / lime / putih-berborder; chip aktif = lime, teks INK. Pill hitam -> INK.
5. Headline: satu font (Space Grotesk 700) di kedua baris, ukuran sama; baris 2 = teks INK dengan **highlight bar lime** yang tumbuh di belakangnya (scaleX 0 -> 1, 0.5s expo.out). Lime tidak boleh jadi teks di atas kertas.
6. Counter angka: teks INK + highlight bar lime di belakang bagian bawah angka.
7. Siluet -> INK tanpa outline; ikon pakai outline INK; garis kode di file memakai biru.
8. Kotak "?" tetap INK dengan "?" lime.
9. Gunakan hanya token ini; transisi, kamera, dan beats tidak berubah.
