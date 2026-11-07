# AGENT-GUIDE — Explainer 9:16 ala @buildwithangga (v2, diperbarui 4 Nov 2026)

Role: Kamu motion designer + ilustrator. Tugas: ubah 1 naskah VO menjadi video motion-graphics vertikal. Tiru ANIMASI & ILUSTRASI, bukan tema.

> Versi ini disesuaikan dengan preview yang sudah di-ACC user (tema gelap, tanpa glow/blur, ilustrasi ramai tapi rapi, strip analogi, kamera hanya untuk mempertegas point). **v2 (4 Nov 2026)** menambah: zona aman UI platform, ukuran teks minimum, gerak fisik, HUD stepper persisten + match-cut, 2.5D isometrik, urutan kerja audio-first, dan pipeline GitHub Actions wajib (Section 13-14). Daftar perubahan ada di Section 11. Detail visual per scene ada di `SCRIPT.md`, token tema di `THEME.md`, keputusan dan temuan di `NOTES.md`.

## 0. Ketentuan Tetap (keras, dari user — tidak boleh dilanggar)

1. **Animasi wajib ada tujuan:** menarik perhatian penonton ke objek yang sedang dijelaskan. Dilarang animasi dekoratif murni (hujan angka biner, partikel acak, dsb).
2. **Ilustrasi wajib ada di setiap 1 kalimat script.** Frasa dalam kalimat dipetakan ke beat visual.
   Contoh: "kamu memiliki banyak tumpukan kertas tugas, kamu jadi pusing saat mengerjakan" → animasi tumpukan kertas jatuh dan menumpuk tinggi + siluet orang yang cemas/kaget/pusing. "cukup ubah jadi file yang bisa dibuka dari hp" → kertas-kertas masuk ke HP dan berubah jadi ikon PDF di dalamnya.
3. **Kamera hanya untuk mempertegas point.** Default kamera stabil dan tidak perlu mengikuti setiap animasi. Kamera bergerak (zoom-in / zoom-out / shake / pan) hanya jika gerakannya mempertegas point kalimat itu, tidak menambah durasi, dan tidak meninggalkan objek kunci sebelum point-nya terlihat. Scene boleh `Camera: Static`.
   Contoh: mulai zoom-in ke siluet orang → begitu kertas jatuh, zoom-out untuk menunjukkan tumpukannya → kamera sedikit bergetar saat siluet cemas.
4. **Tanpa glow dan tanpa blur** (keputusan user: tidak penting). Tidak ada `box-shadow` berblur, `text-shadow`, atau `filter: blur()` di mana pun, termasuk transisi.
5. **Ilustrasi ramai (banyak detail), rapi, dan tidak terpaku pada satu template.** Tingkat keramaian harus konsisten di semua scene, tetapi komposisi, bentuk, dan analogi harus berganti-ganti supaya tidak generic ("itu lagi itu lagi"). Aturan rapi di Section 4, aturan variasi di Section 4b.
6. **Tema gelap** adalah tema final. Tema terang hanya opsi swap di kemudian hari (lihat `THEME.md`, Lampiran).
7. **Selalu lewat GitHub Actions** (keputusan user, 4 Nov 2026): QA, still, dan render rilis dijalankan workflow di `.github/workflows/` (Section 13). mp4 yang dipublikasikan harus berasal dari artefak Actions, bukan render lokal.
8. **Audio-first:** durasi scene mengikuti VO yang sudah jadi, bukan sebaliknya (Section 6 dan 14).

## 1. Canvas Wajib

- 576x1024, 30fps, 1 scene fullscreen.
- Zona vertikal (semua scene memakai zona yang sama):

| Zona | y | Isi |
|---|---|---|
| Headline | 100-226 | 2 baris, baseline baris 1 y=150 dan baris 2 y=206, rata tengah |
| Visual utama | 250-680 | ilustrasi inti scene |
| Stepper | 706 (pusat) | pil 56x44, jarak antar pusat 72, pusat x=288; label recap 13px di y=746 (hanya S12) |
| Strip analogi | 762-878 (pusat y=820) | analogi visual per poin, lihat Section 4 |
| Area aman UI platform | 878-1024 | dikosongkan (±14% bawah kanvas); hanya decor yang boleh masuk |
| Decor | y <= 100 atau y >= 990 | 3 elemen mengambang di tepi |

> **Zona v2** menggeser stepper dan strip ke atas supaya tidak tertutup UI TikTok/Reels (zona v1: visual 330-760, stepper 800, strip 854-970). Koordinat per scene di `SCRIPT.md` Bagian 2 masih memakai zona v1: saat implementasi, bungkus seluruh visual dalam satu `translate(0, -80)` (330-760 menjadi 250-680). Catchphrase dikecualikan dari zona ini (Section 12).

- BG di semua scene SAMA: `#070B24` + grid 48px `rgba(255,255,255,0.06)` + vignette `radial-gradient(ellipse at center, rgba(7,11,36,0) 55%, rgba(0,0,0,0.6) 100%)`. Tidak boleh BG polos / gradient warna-warni.
- Setiap scene WAJIB ada 3 decor mengambang: `bintang-4-titik putih 28px`, `lingkaran lime solid 20px`, `pil pixel 38x16` (biru `#2E3BFF`, border 3px putih, radius 3px). Posisi bergantian per scene (indeks scene mod 4), urutan bintang / lingkaran / pil:
  - 0: (40,60) (520,90) (470,990)
  - 1: (510,70) (40,990) (112,1004)   <!-- v1: pil di (60,1000) menumpuk dengan lingkaran (40,990) -->
  - 2: (60,1000) (500,990) (30,80)
  - 3: (480,60) (60,100) (520,1000)
- Idle decor: `y -8 -> +8, 2s, sine.inOut, yoyo, repeat -1`. Bintang: `autoAlpha 0.3-1, 1.2s`. Idle visual utama: `y -6 -> +6, 2s` (hanya kartu besar yang tidak punya tween y sendiri: translator, compiler, CPU).
- Donat pink dan plus merah ada di library decor awal tapi **tidak dipakai** di video ini.

## 2. Warna — Jangan Improvisasi

| Token | Hex | Dipakai untuk |
|---|---|---|
| bg | `#070B24` | background |
| card | `#1E2670` | kartu, window, mesin |
| card-2 | `#232E7A` | chip biru gelap, titlebar window, kotak CPU (CU/ALU/REG) |
| stroke | `#3D4DB5` | border kartu, jalur putus-putus, pill hitam |
| muted | `#8A90B8` | teks sub-label, nomor baris, panah netral |
| track | `#2A357F` | track bar |
| lime | `#D7FF3E` | penekanan, jawaban benar, state aktif, panah aktif |
| biru-aksi | `#2E3BFF` | siluet, ikon, chip opcode, pil decor |
| hitam | `#0A0F1E` | teks di atas lime, kotak "?", pill label |
| putih | `#FFFFFF` | teks di atas kartu, outline ikon |
| pink | `#FF4DA8` | salah/bahaya (dicadangkan, tidak dipakai di video ini) |

- Teks di atas lime selalu hitam. Teks di atas kartu selalu putih. Lime sebagai teks hanya di atas BG, kotak hitam, atau kartu sebagai kata kunci kode (bold).
- Jangan pakai lime + pink bersamaan kecuali untuk VS / benar-vs-salah.

## 3. Tipografi — 2 Baris Selalu

Headline per scene, maksimal 12 kata total:
- Baris 1: `Archivo Black` putih, mulai 52px, tracking -1.
- Baris 2: `Instrument Serif Italic` lime, mulai 46px.
- **Auto-fit:** kedua baris dikecilkan 2px demi 2px sampai lebar <= 520px, minimum 34px. (Menyimpang dari 44-52px awal, lihat NOTES.)
- Teks layar = kata kunci VO verbatim, bukan parafrase.

**Ukuran minimum 13px** di kanvas 576 (≈24px di 1080). Yang lebih kecil tidak terbaca di HP (v1 memakai 11px).

Ukuran lain:

| Elemen | Font |
|---|---|
| Chip / tombol | Archivo Black 22px (15-20px untuk chip kecil) |
| Kode | Space Mono 400 15-16px, nomor baris muted, keyword lime bold (Space Mono hanya punya bobot 400 dan 700, tidak ada 500) |
| Label kartu | Space Mono 700 14px putih, letter-spacing 1px |
| Pill label | Space Mono 700 15px UPPERCASE (versi mini 13px), bg lime atau hitam, ekor segitiga ke target bila perlu |
| Sub-label | Space Mono 14px muted UPPERCASE, rata tengah |
| Komentar mock | Inter 500 16-19px putih (kecilkan agar muat di kartu), handle 13px muted |
| Counter angka | Archivo Black 56px lime |
| Badge VS | Instrument Serif Italic 30px hitam di lingkaran lime 64px |

## 4. Ilustrasi — Library Tertutup, Ramai tapi Rapi

Bentuk dasar (flat, stroke putih 3px, tanpa shading, tanpa glow, tanpa foto realis):

1. `kartu`: radius 18, fill card, border 1.5px stroke, padding 16, **tanpa shadow**.
2. `window`: kartu dengan titlebar 28px (fill card-2, 3 titik muted, judul mono 13px muted) + body kode bernomor. Dipakai untuk editor dan terminal. Baris yang disorot: fill lime 16%.
3. `stepper 01-05`: pil 56x44, non-aktif card + teks muted, aktif lime + teks hitam + scale 1.1 (punch 1.18 lalu 1.1).
4. `chip`: radius 14, putih / lime / card-2 (border stroke). Teks hitam di putih dan lime, putih di card-2.
5. `pill-label`: radius 8, hitam (border stroke) atau lime, mono uppercase.
6. `counter-angka`: Archivo Black lime, count-up.
7. `bar` dan `bar-bersegmen`: tinggi 10-12px, radius penuh, track `#2A357F`, fill lime, scaleX dari kiri. Bar bersegmen = 4 segmen 52-72px, jarak 8px, label 13px di bawahnya.
8. `badge-VS`, `seleksi-Figma` (outline lime 2px + 6 handle 8px), `kotak-?` (hitam, radius 18, "?" lime).
9. `jalur-panah`: path SVG 3px, muted atau lime, ujung panah segitiga, boleh putus-putus `5 6`. Selalu di bawah elemen lain.
10. `ikon-objek`: CPU (pin 3 per sisi, badan biru, inti card), disk (silinder), RAM (stick), file pixel (outline putih, garis lime), layar, gear 8 gigi, gembok, siluet manusia (kepala bulat + badan kapsul, biru, outline putih, tanpa wajah).
11. `slot-memori`: label alamat mono 13px (`0x00`, `0x04`, `0x08`, `0x0C`) + slot 124-130x42-44.
12. `blok-CPU`: kartu CPU berisi CONTROL UNIT, ALU, REGISTERS + chip `PC 0x..`.
13. `strip-analogi` (baru, wajib untuk tiap poin body): lihat bawah.
14. `iso-blok` (v2, 2.5D): blok isometrik datar untuk objek hero (mis. CPU di S10). 3 tone dari palet: sisi atas STROKE, kiri CARD, kanan CARD_2, outline putih 3px, tanpa gradient dan tanpa shading. Maksimal 2 momen per video. Digambar sebagai polygon SVG, bukan three.js (Section 13).
15. `hud-stepper` (v2): stepper dan label recap digambar di lapisan HUD di luar slide scene, jadi tetap diam saat scene bergeser dan hanya berganti status (aktif 01-05).

### Strip analogi (1 analogi visual per poin)

> Rincian di bawah adalah **varian V1 (baris 3 node)** saja. Ada 6 varian di Section 4b. V1 tidak boleh dipakai di semua scene.

- Kartu 520x116 di pusat (288, 820), y 762-878. Judul = pill lime 14px uppercase, pusat y=776, lebar = jumlah huruf x 9.5 + 24.
- 3 node: ikon 46px di x=120 / 288 / 456, y=814; caption sub-label 14px di y=858; 2 panah lime di x 160-246 dan 328-414.
- Ikon analogi tersedia: switch, bulb, hidden (kotak "?"), phone, plate, box, truck, door, book, book-lime, person, list, gear, pan, slip, magnifier, shelf, desk, stack, check, dan (v2) film, play, score, ticket, gate, alien.
- V3 (siklus): ring dan panah balik memakai MUTED 3px dengan kepala panah lime (STROKE di atas CARD terlalu gelap, ditemukan saat uji render); caption berupa daftar bernomor di sisi kanan ring.
- Animasi: kartu pop, judul pop, ikon pop (stagger .15), caption, panah (stagger .2), lalu tiap ikon di-punch berurutan (jeda .45s) mengikuti narasi. Masuk di detik 1.0-1.2 scene.
- Strip dipindah naik ke y 762-878 agar ±14% bawah kanvas bebas dari UI platform (TikTok/Reels). Strip dan stepper berada di lapisan HUD: tidak ikut gerak kamera. Cek tetap dilakukan di aplikasi sebelum publish; angka persen UI berbeda per platform dan versi.

### Komposisi: kaya tapi rapi

Batas lama "1 visual utama + max 4 pendukung / jangan >6 elemen" dicabut atas permintaan user. Gantinya, tiap scene 8-15 elemen dengan syarat:
- Tata letak di zona yang benar (Section 1) dan sejajar pada grid; jarak antar elemen >= 12px.
- Tidak ada elemen menutupi teks. Elemen penutup yang disengaja (kotak "?") hanya menutupi elemen non-teks.
- Tiap elemen yang bergerak punya tujuan (Section 0 butir 1).
- Elemen kecil (13-14px) hanya sub-label dan alamat memori; tidak ada teks di bawah 13px.
- Jangan menumpuk lebih dari 1 elemen utama yang "berteriak" (lime penuh) pada satu beat.

## 4b. Sistem Variasi — Ramai Konsisten, Bentuk Tidak Terpaku

Masalah yang dicegah: scene yang semuanya "kartu + chip + panah kiri-ke-kanan + strip 3 ikon" terlihat generic walau ramai. Prinsip: **kepadatan dikunci, bentuk dibiarkan berganti.**

### Yang dikunci (harus sama di semua scene)
- Tingkat keramaian: 8-15 elemen, minimal 3 elemen bergerak, tepat 1 elemen fokus per beat.
- Token: palet, font, library bentuk, kamera 3 layer, zona vertikal (Section 1), tanpa glow / blur.
- Setiap scene body punya strip analogi (bentuknya boleh berganti, lihat bawah).

### Yang wajib berganti (variasi)

**Arketipe layout** (pilih 1 per scene):

| Kode | Arketipe | Ciri |
|---|---|---|
| A | Alur horizontal | pipeline kiri -> kanan |
| B | Alur vertikal | atas -> bawah, timeline / metro |
| C | Split | A vs B berdampingan, sering dengan lencana `vs` atau `≠` |
| D | Hub & spoke | node pusat besar, satelit melingkar / memancar |
| E | Tumpukan berlapis | kartu bertumpuk dengan kedalaman, turun satu per satu |
| F | Zoom + inset | objek besar + lup / inset memperbesar detail |
| G | Grid / matriks | sel-sel yang menyala satu per satu (tabel, kamus) |
| H | Siklus | cincin dengan panah melingkar |
| I | Peta jalur | jalur berkelok dengan pin / stasiun |
| J | Diorama | adegan siluet + objek, sebab-akibat |

**Varian strip analogi** (pilih 1 per scene):

| Kode | Varian | Ciri |
|---|---|---|
| V1 | Baris 3 node | A -> B -> C (varian yang dirinci di Section 4) |
| V2 | Sebelum / sesudah | 2 ikon besar berdampingan + lencana |
| V3 | Siklus | 3 node melingkar dengan panah balik |
| V4 | Zoom | 1 ikon besar + 2 detail kecil / inset |
| V5 | Banyak -> satu | banyak ikon kecil menyatu jadi satu (atau sebaliknya) |
| V6 | Adegan siluet | siluet + objek + gelembung teks |

### Aturan rotasi (wajib)
1. Arketipe layout **tidak boleh sama di dua scene berurutan**; satu arketipe maksimal 3x per video.
2. Varian strip **tidak boleh sama di dua scene berurutan**; satu varian maksimal 3x per video.
3. **Domain analogi** (listrik, restoran, logistik, bahasa, media, pabrik, kantor, musik, acara, olahraga, transportasi, bangunan) maksimal 2x per video. Jangan semua bertema dapur.
4. Tiga scene hook memakai tiga arketipe berbeda.
5. **Skala:** minimal 2 scene dengan satu objek raksasa (>300px) dan minimal 2 scene dengan banyak objek kecil.
6. **Titik berat** bergantian kiri / tengah / kanan; tiga scene berurutan tidak boleh berat di sisi yang sama.
7. **Gaya entrance** bergantian: pop, slide-dari-sisi (`x +-120, 0.4s expo.out`), drop (`y -90, bounce.out`), draw-on (`stroke-dashoffset, 0.5s expo.out`), unfold (`scaleX/scaleY 0->1` dari tepi, `0.4s expo.out`), rise (`y +60, back.out`). Tidak semua scene memakai pop, dan tidak ada yang linear.
8. **Jenis beat 2** (chip terbang, panah muncul, bar fill, kartu bergeser, pointer melangkah) tidak boleh sama di dua scene berurutan.
9. **Kamera** (bila bergerak) tidak boleh persis sama (jenis + arah) di dua scene berurutan.
10. **Detail khas:** tiap scene punya 1 detail visual unik yang tidak muncul di scene lain (contoh: lup memperbesar compiler, lapisan yang turun satu per satu). Detail khas tetap wajib bertujuan (Section 0 butir 1).
11. **Ritme durasi (v2):** durasi scene mengikuti VO, tetapi jangan seragam. Selipkan minimal 1 scene kilat (VO <= 3.0s) dan 1 scene napas (VO >= 4.5s). Bila semua scene berselisih < 1.5s, ritmenya monoton.
12. **Benang merah (v2):** satu aktor diikuti sepanjang video: file `main.py` (ikon file pixel yang sama di semua scene) berubah wujud: teks -> machine code / bytecode -> termuat di RAM -> instruksi -> output. `hud-stepper` menjaga rasa satu perjalanan; S06-S07 tetap menyalakan 02 dan S11 tetap menyalakan 04 (v1: tanpa stepper).
13. **Match-cut (v2):** bila objek yang sama muncul di dua scene berurutan, gambar objek itu di lapisan overlay selama 0.4s transisi (posisi akhir scene N = posisi awal scene N+1, kamera identitas di kedua sisi) dan sembunyikan salinannya di dalam scene pada jendela itu. Dipakai di S08 -> S09 (kartu RAM meluncur dari kanan ke kiri). Pasangan lain opsional.

### Sidik jari scene dan uji generik
- Setiap scene di JSON (Section 7) menulis sidik jarinya: `layout_archetype`, `strip_variant`, `analogy_domain`, `focal_side`, `entrance_style`, `beat2_type`, `scale` (`giant` / `many` / `normal`), `surprise_detail`.
- Sebelum render, cek daftar sidik jari: tidak ada pasangan berurutan yang sama, dan batas maksimal per video terpenuhi.
- **Uji generik:** tutup headline; jika dua scene berurutan masih bisa dibedakan hanya dari siluet komposisinya, lolos. Jika tidak, ganti arketipe.
- Variasi tidak boleh mengorbankan kerapian: aturan "kaya tapi rapi" (Section 4) tetap berlaku di semua arketipe.

## 5. Animasi + Kamera — Nilai Eksak

DILARANG: `linear` / `power1.in` untuk entrance, glow, blur. DILARANG scene diam >1.5 detik tanpa gerakan baru. `ease: none` hanya untuk rotasi kontinu gear / ring yang menandakan proses.

### 5a. Entrance dan gerak

- `masuk-pop`: `from {scale:0.6, autoAlpha:0} to {scale:1, autoAlpha:1}, 0.35s, back.out(1.7)`. Stagger 0.08s.
- `masuk-rise`: headline `from {y:40, autoAlpha:0} to {y:0}, 0.4s, expo.out`.
- `count-up`: 0 -> target, 1.0s, expo.out, format `1,000,000,000+` (tanda + saat mencapai target).
- `fill-bar`: `scaleX 0->1, origin left`, 0.3-0.8s sesuai konteks, expo.out / power3.out.
- `aktif`: warna ke lime + teks hitam, 0.25s, plus punch `1.0->1.1->1.0` (0.12s + 0.13s).
- `flash`: lime 0.15s, kembali ke warna asal 0.3s setelah jeda 0.4s (menandai elemen yang sedang diproses).
- `chip-masuk-mesin`: `x +188, scale 0.4, autoAlpha 0, 0.4s, power2.in`; keluar: `from {x:-188, scale:0.4, autoAlpha:0} to {x:0, scale:1}, 0.4s, expo.out`.
- `file-jatuh`: `from {y:-90} to {y:0}, 0.5s, bounce.out`. `file-hop`: `x ke stasiun, 0.45s, expo.out`.
- `chip-terbang`: `0.6s expo.out` ke slot tujuan; chip memantul: `x +140, 0.35s power2.in` lalu balik `-10, 0.45s expo.out` + CPU geser `x +-6`.
- `burst-output`: 8 kotak 10px (lime / putih / biru) menyebar radial 64px, 0.7s expo.out, autoAlpha ke 0. Hanya saat output mendarat.
- `sorot`: seleksi-Figma `scale 1.05->1.0, 0.3s`.
- Rotasi kontinu: gear 5.5-8s per putaran, ring 3s per putaran (gear kedua berlawanan arah).
- Equalizer 16 bar: `scaleY` bolak-balik 0.28s sine.inOut, stagger 0.05 dari tengah (hanya S11, menandai kecepatan).

**Gerak fisik (v2)** — supaya benda terasa punya bobot, bukan sekadar muncul. Di Remotion pakai `spring()` (massa 1) atau fungsi pegas setara:
- 3 bobot: `light` stiffness 340 damping 16 (chip, pil, ikon kecil); `medium` 210 / 15 (kartu, window); `heavy` 120 / 15 (CPU, compiler, kartu besar).
- Anticipation: benda yang akan melompat mundur 4-6px selama 0.08s dulu.
- Squash & stretch saat mendarat: `scaleY ±0.87 / scaleX ±1.08` lalu pulih dalam 0.3s (hanya drop, hop, dan chip mendarat).
- Follow-through: benda terkait ikut bergetar kecil saat benda lain mendarat (kartu bergetar saat chip masuk, CPU bergetar saat file menabrak).
- Garis putus-putus yang "digambar" memakai opacity, bukan `stroke-dashoffset` (Section 8).

### 5b. Kamera untuk mempertegas point (hanya bila perlu)

Aturan utama: kamera default stabil. Kamera bergerak hanya untuk mempertegas point, tidak menambah durasi (durasi scene mengikuti VO), dan tidak boleh meninggalkan objek kunci sebelum point-nya terlihat. Jika visual sudah jelas tanpa gerakan kamera, pakai `Static`.

Saat kamera bergerak, ia 2D di atas 3 layer dengan parallax beda:
- `bg-grid`: 0.3x dari kamera (posisi grid digeser, bukan elemen), plus pergeseran tambahan `indeks scene x 144px` saat pindah scene (v2: kelipatan 48 agar garis grid tidak patah di sambungan transisi; v1 memakai 172.8px per scene, bukan kelipatan 48).
- `fg` (semua ilustrasi): 1.0x. Transform: `translate(-x, -y) scale(s)` dari pusat kanvas.
- `decor`: 1.4x (translate dan scale-nya 1.4x lebih besar dari kamera).
- `headline (hud)`: tidak ikut translate; hanya scale `1 + (s-1) x 0.4` supaya tetap terbaca.
- `strip analogi` dan `hud-stepper` (v2): tidak ikut kamera sama sekali.
- `shake`: offset `x = amplitudo x sin(t/14)`; amplitudo 6px selama 0.05s lalu turun 0.25s power2.out (pakai saat siluet cemas / chip memantul).

Pilih per scene, hanya jika mempertegas point (boleh Static; urutan lengkap di `SCRIPT.md`):
- `push-in`: `scale 1.0 -> 1.06-1.1`, pelan, expo.out. Untuk menyorot hook / angka besar.
- `pull-out`: reveal dari detail ke wide.
- `follow-x / follow-y`: `x/y +-40-110px` mengikuti elemen aktif (paket, file, chip, pointer), 0.5s-2.4s `power2.inOut` untuk perjalanan panjang atau `expo.out` untuk langkah pendek. Dipakai hanya jika elemen aktif perlu disorot saat berpindah (mis. nomor stepper ganti), tidak wajib.
- `punch`: pada kata kunci VO: `scale +0.1 dalam 0.25s power4.in`, lalu turun ke `+0.04` dalam 0.3s power2.out. Selalu bareng aksi (tap, bump, selesai hitung, seleksi).
- `drift` (opsional): VO > 4s tanpa follow dan scene terasa kaku: `x +-10-12px, y -8-10px` pelan 0.6-0.9s sine.inOut.

Transisi antar scene = gerakan kamera, bukan cut:
- `pindah-scene`: scene lama `to {x:-576, scale:1.05}, 0.4s expo.in`; scene baru `from {x:576} to {x:0}, 0.4s expo.out`. **Tanpa blur.** Maju = dari kanan, kilas-balik = dari kiri. Scene baru mulai main 0.3s setelah transisi dimulai. (v2) Dua scene tumpang tindih 0.4s selama transisi; `hud-stepper` tidak ikut bergeser; blok catchphrase memakai pembungkus slide yang sama.

### 5c. Anti-statis: 1 kalimat = 1 scene, 2-4 beats

Pecah tiap scene jadi beats tiap 1.2-1.5 detik.
- `b1 0.0-0.15s`: headline rise + visual utama pop + kamera bergerak hanya jika mempertegas point.
- `b2 ~1.0-1.5s`: reaksi: chip terbang, panah muncul, bar mulai fill, strip analogi masuk.
- `b3 ~2.5-3.5s`: penegasan: state berubah ke lime, counter selesai, seleksi pindah, punch kamera.
- `b4 ~3.8s+`: hold + drift + decor twinkle, siapkan arah keluar.

Jika VO < 3 detik, minimal 2 beats. Jika VO > 6 detik, wajib 4 beats (gerak elemen, bukan kamera).

Urutan timeline per scene: headline rise (0.0) -> visual pop (0.15) -> kamera (hanya jika mempertegas point) -> beats stagger -> strip analogi (1.0-1.2) -> hold -> transisi 0.4s.

## 6. Naskah & Sinkron

- Format script: per scene tulis `VO`, `Screen` (2 baris headline), `Visuals and animation`, `Camera` (contoh: "Then there's Hermes Agent... / Visuals and animation: A chat interface connects to a central node labeled HERMES...").
- Bahasa VO dan teks layar: satu setelan `lang` untuk seluruh video (v2): `en` (default, sesuai contoh user) atau `id`. Teks Indonesia per scene ada di `SCRIPT.md` Bagian 5. Catchphrase tetap Indonesia di kedua mode.
- 1 kalimat VO = 1 scene CONTAINER, tapi isi = 2-4 beats. Jangan render 1 gambar diam selama VO.
- Hook pola kontras: `[fakta pahit] + [pertanyaan] + [janji]` (di video ini = 3 scene pendek, total ±12 detik; ±16 detik bila catchphrase disisipkan).
- Body: list bernomor `01-05` + 1 strip analogi per poin. Saat nomor ganti, kamera follow.
- CTA akhir: pertanyaan pilihan 2 opsi sebagai 2 kartu/tombol + 1 komentar mock.
- Maksimal 1 ide per scene. VO maksimal 18 kata / 6 detik; lebih dari itu pecah jadi 2 scene dengan pull-out sebagai jembatan.
- Klaim faktual dicek ke sumber; penyederhanaan didokumentasikan di `NOTES.md`.
- (v2) Urutan kerja audio-first dan format timestamp ada di Section 14.

## 7. Output Wajib

Keluarkan JSON ini dulu sebelum kode. Jangan langsung render tanpa JSON:

```json
{
  "scenes": [
    {
      "id": "s01",
      "vo": "teks VO lengkap 1 kalimat",
      "duration": 4.4,
      "headline_white": "You press Run,",
      "headline_lime": "never see what happens.",
      "stepper": { "active": null, "all_lit": false, "labels": null },
      "fingerprint": {
        "layout_archetype": "B",
        "strip_variant": "V1",
        "analogy_domain": "listrik",
        "focal_side": "center",
        "entrance_style": "pop",
        "surprise_detail": "kotak ? membuka-menutup seperti kap mesin"
      },
      "components": ["window", "chip", "kotak-?", "jalur-panah", "siluet"],
      "analogy": {
        "title": "Like a light switch",
        "nodes": [["switch", "you press"], ["hidden", "hidden"], ["bulb", "light on"]]
      },
      "decor": ["bintang", "lingkaran-lime", "pil-pixel"],
      "camera": ["push-in", "punch", "pull-out", "drift"],
      "beats": [
        { "t": 0.15, "aksi": "window + RUN + siluet pop" },
        { "t": 1.7, "aksi": "kursor tap RUN + punch kamera" },
        { "t": 2.5, "aksi": "kotak ? menutup jalur" }
      ],
      "motion": ["masuk-rise", "masuk-pop", "fill-bar", "punch"]
    }
  ]
}
```

Lalu render **lewat GitHub Actions** (Section 13): 1 scene 576x1024 per scene, timeline sesuai Section 5. Font via `@remotion/google-fonts` (Archivo Black, Instrument Serif Italic, Space Mono, Inter). Export mp4 30fps (1080x1920 lewat `--scale=1.875`) + wav terpisah.

Field tambahan v2 di tiap scene: `beat2_type` (chip terbang, panah muncul, bar terisi, kartu turun, pointer melangkah, dst), `scale` (`giant` / `many` / `normal`), `strip_at` (detik strip masuk), dan `duration` **diturunkan dari VO** (`vo_seconds` di `timings.json`), bukan ditulis tangan. Sidik jari lengkap 13 scene yang sudah lolos aturan 4b ada di `SCRIPT.md` Bagian 3.

## 8. Catatan Render (Remotion)

- Semua gerak harus fungsi dari frame (`useCurrentFrame`), bukan state. Boleh pakai GSAP dengan timeline paused yang di-seek `tl.time(frame / fps)`; loop idle (`repeat -1`) diganti fungsi sinus dari frame.
- Tidak ada `filter: blur()`, glow / `box-shadow` berblur, CSS transition / animation, dan `Math.random()` (pakai `random()` Remotion yang seeded).
- Jalur panah: path SVG, animasi lewat `opacity` atau `stroke-dashoffset`.
- Satu scene tidak boleh membocorkan elemen ke scene lain: tiap scene dirender terisolasi (lihat bug S02 di NOTES).
- (v2) Semua paket `remotion` dan `@remotion/*` harus versi yang sama persis (tanpa `^`). Space Mono hanya bobot 400 dan 700.
- (v2) Garis putus-putus (`strokeDasharray="5 6"`) JANGAN dipasangkan dengan `pathLength={1}`: angka dash ikut dinormalisasi sehingga garis tampak solid (ditemukan saat uji render). Draw-on lewat `pathLength` hanya untuk garis solid; garis putus-putus muncul lewat opacity.
- (v2) Id gradient / pattern SVG harus unik per scene bila definisinya berbeda, karena dua scene tampil bersamaan selama 0.4s transisi.
- (v2) Kanvas 576x1024; rilis dirender `--scale=1.875` = 1080x1920 (vektor, tetap tajam). Jangan unggah 576x1024: platform akan upscale dan hasilnya buram.
- (v2) Audio lewat `<Audio src={staticFile(...)}>` di dalam `<Sequence>`; berkas harus ada saat render, jadi VO hanya dipasang bila berkasnya sudah dikomit.

## 9. QA — Tolak Jika Gagal Satu

- [ ] BG grid + vignette + 3 decor ada di semua scene?
- [ ] Headline selalu 2 baris putih + lime italic, teks = kata kunci VO?
- [ ] Kamera hanya bergerak saat mempertegas point (boleh Static), tidak memotong momen inti dan tidak menambah durasi?
- [ ] Ada 2-4 beats per scene, tidak ada jeda diam >1.5 detik?
- [ ] Parallax: bg 0.3x, fg 1.0x, decor 1.4x?
- [ ] Entrance pakai back.out / expo.out, bukan linear?
- [ ] Transisi = slide + scale searah kamera, TANPA blur?
- [ ] Tidak ada glow / shadow berblur di elemen mana pun?
- [ ] Setiap animasi punya tujuan menyorot objek yang dijelaskan?
- [ ] Tiap kalimat punya ilustrasi, tiap poin body punya strip analogi?
- [ ] Elemen rapi: sejajar, tidak ada yang menimpa teks, tidak ada scene sisa tertinggal?
- [ ] Tingkat keramaian konsisten (8-15 elemen, >= 3 bergerak) di semua scene?
- [ ] Sidik jari scene lolos: arketipe dan varian strip tidak sama berurutan, batas 3x per video, domain analogi maks 2x?
- [ ] Lolos uji generik: dua scene berurutan bisa dibedakan hanya dari siluet komposisinya?
- [ ] Ada skala berganti (objek raksasa vs banyak objek kecil), titik berat berganti, gaya entrance berganti?
- [ ] Tiap scene punya detail khas yang tidak muncul di scene lain?
- [ ] Teks di atas lime berwarna hitam, teks di atas kartu putih?
- [ ] Angka besar ada count-up, bar ada fill?
- [ ] Tidak ada foto realis / karakter detail / gradient pelangi?
- [ ] (v2) Semua teks >= 13px di kanvas 576, dan tidak ada elemen penting di y > 878?
- [ ] (v2) Durasi scene berasal dari VO asli (`source: "vo"` di `timings.json`), bukan estimasi?
- [ ] (v2) Ritme durasi bervariasi (ada scene kilat dan scene napas)?
- [ ] (v2) Workflow CI hijau (hash catchphrase, aturan keras, typecheck, still) dan mp4 berasal dari artefak Actions?
- [ ] (v2) Output 1080x1920, bukan 576x1024?

## 10. Larangan

- Jangan ganti palet / font / BG per scene.
- Jangan pakai glow, blur, atau animasi dekoratif tanpa tujuan.
- Jangan pakai slow fade 1s+ tanpa pop.
- Jangan tulis paragraf panjang di layar. Layar = headline + visual, detail lewat VO.
- Jangan menaruh elemen penting di luar zona yang ditentukan.
- Jangan memakai arketipe layout atau varian strip analogi yang sama di dua scene berurutan, dan jangan mengulang satu template di sebagian besar scene.
- Jangan membuat semua analogi bertema satu domain (mis. dapur).
- Jangan mengurangi keramaian demi variasi; variasi hanya mengganti bentuk, bukan kepadatan.
- (v2) Jangan memublikasikan mp4 dari render lokal; hanya dari artefak GitHub Actions.
- (v2) Jangan memakai three.js / WebGL di video ini (runner Actions tanpa GPU). Objek 3D = `iso-blok` 2.5D.
- (v2) Jangan mengubah `Catchphrase.tsx` tanpa ACC user dan tanpa memperbarui hash terkunci (Section 12).
- (v2) Jangan menaruh teks di bawah 13px atau elemen penting di zona aman UI platform (y > 878).

## 11. Perubahan dari agent-guide versi awal

| Awal | Sekarang | Alasan |
|---|---|---|
| Glow `0 0 32px` pada kartu-kaca | Dihapus | Keputusan user |
| Transisi slide + blur 8px | Slide + scale 1.05, tanpa blur | Keputusan user |
| Max 4 pendukung / jangan >6 elemen | 8-15 elemen, syarat rapi | User minta ilustrasi jauh lebih ramai |
| Tidak ada strip analogi | Strip analogi y 854-970 per poin | Aturan awal "1 analogi per poin" + isi ruang kosong |
| Headline 44-52px | Auto-fit, min 34px | Teks verbatim panjang harus muat |
| Hook 0-3 detik | Hook 3 scene +-9 detik | 1 kalimat = 1 scene |
| Pill 11px | Pill 13px (mini dan sub-label 11px) | Keterbacaan di HP |
| Decor termasuk donat pink / plus merah | Hanya bintang, lingkaran lime, pil pixel | Hindari lime + pink; tidak ada state "salah" |
| Library 10 bentuk | + window, jalur-panah, slot-memori, blok-CPU, strip-analogi, ikon analogi | Kebutuhan topik teknis |
| Tidak ada ketentuan animasi bertujuan | Section 0 | Ketentuan tetap user |
| Strip analogi satu tata letak (3 ikon + 2 panah) | 6 varian strip (V1-V6) + aturan rotasi | Cegah tampilan generic |
| Tidak ada aturan variasi layout | 10 arketipe layout (A-J), sidik jari scene, uji generik | Cegah "itu lagi itu lagi" |
| Domain analogi bebas | Maks 2x per domain per video | Preview v4 memakai 5 dari 12 analogi bertema dapur |
| Kamera wajib mengikuti visual di setiap scene | Kamera default stabil, bergerak hanya untuk mempertegas point (boleh Static) | Kamera yang terus mengikuti membuat poin terpotong sebelum selesai dan bikin pusing; menunggu semua animasi selesai juga memakan durasi |

### Perubahan v2 (4 Nov 2026)

| v1 | v2 | Alasan |
|---|---|---|
| Strip analogi y 854-970, stepper y 800 | Strip y 762-878, stepper y 706, ±14% bawah kosong | Risiko tertutup UI TikTok/Reels (NOTES butir 3 v1) |
| Teks kecil 11px | Minimum 13px | 11px di kanvas 576 ≈ 21px di 1080, hampir tak terbaca di HP |
| Space Mono 500 | Space Mono 400 / 700 | Space Mono tidak punya bobot 500 |
| Decor indeks 1: pil (60,1000) | pil (112,1004) | Menumpuk dengan lingkaran (40,990) |
| Stepper bagian dari tiap scene, hilang di S06, S07, S11 | `hud-stepper` persisten; S06-S07 tetap 02, S11 tetap 04 | Rasa satu perjalanan; tidak ikut slide |
| Transisi selalu slide + scale | Slide + match-cut S08 -> S09 | Objek yang sama bergerak, bukan ganti scene |
| Entrance saja (pop, rise, drop, ...) | + gerak fisik (spring 3 bobot, anticipation, squash, follow-through) | Gerak terasa punya bobot |
| Tanpa objek 3D | `iso-blok` 2.5D datar (CPU di S10), tanpa three.js | Runner Actions tanpa GPU; gaya flat tetap utuh |
| Durasi scene ditulis tangan | Durasi dari VO asli (audio-first), cue pada kata kunci | Sinkron visual-suara |
| VO English saja | Setelan `lang` en / id | Audiens dan catchphrase berbahasa Indonesia |
| Hook ±9 detik (tertulis) | Hook ±12 detik, ±16 detik dengan catchphrase | Hitungan awal meleset (S01 4.4 + S02 3.2 + S03 4.4) |
| Render bebas | Wajib GitHub Actions; rilis 1080x1920 (`--scale=1.875`) | Keputusan user; kualitas upload |
| Tidak ada cek otomatis | CI: hash catchphrase, aturan keras, typecheck, still | Aturan keras bisa dicek mesin |

## 12. Catchphrase khas ("MUSTAHIL? Kita coba dulu.")

Status: di-ACC user (24 Okt 2026). Sumber resmi: folder `catchphrase/` (`Catchphrase.tsx`, `CATCHPHRASE.md`). Visual dan timing **dikunci**: pakai komponen apa adanya, jangan digambar ulang dan jangan disetel tanpa ACC.

- **Spesifikasi:** 576x1024, 30fps, 120 frame (4.0 detik), dua scene (kalimat 1 `MUSTAHIL?`, kalimat 2 `Kita coba dulu.`). Teks selalu bahasa Indonesia.
- **Penempatan default:** 1x per video, di antara hook dan body (pivot "terasa mustahil" ke "kita coba dulu").
- **Naskah penyambung:** kalimat setup sebelumnya berisi tantangan yang belum terjawab; kalimat sesudahnya langsung aksi pertama mencoba. Aturan lengkap, uji nyambung, dan blok naskah siap tempel: `CATCHPHRASE.md` Bagian 5-6.
- **Sidik jari:** cp1 = arketipe J, cp2 = arketipe F, tanpa strip analogi. Keduanya **dikecualikan** dari hitungan rotasi (4b), tetapi scene tepat sebelum dan sesudahnya tidak boleh memakai arketipe J atau F.
- **Pengecualian disengaja terhadap aturan lain:** headline lebih besar dari standar (±70px / ±67px); dekor diam (tanpa parallax 1.4x); tanpa stepper dan tanpa strip analogi; perpindahan internal scene 1 ke 2 memakai zoom ke gembok, bukan slide; zoom dan shake hanya pada momen yang tertulis di `CATCHPHRASE.md`.
- **Tetap berlaku di catchphrase:** Section 0 (animasi bertujuan, 1 kalimat = 1 ilustrasi, hold sampai VO selesai, kamera tidak bergerak di tengah animasi inti), tanpa glow dan blur, semua gerak fungsi dari frame, scene dirender terisolasi.
- **Transisi masuk dan keluar blok:** transisi standar (slide + scale 1.05, tanpa blur) sampai user menentukan lain.
- **Output JSON (Section 7):** sisipkan entri `cp1` dan `cp2` dari `CATCHPHRASE.md` Bagian 5 di posisi yang tepat; nomor scene lain tidak perlu diubah.
- **QA:** jalankan juga checklist `CATCHPHRASE.md` Bagian 7.
- **Hash terkunci (v2):** `src/catchphrase/Catchphrase.tsx.sha256` berisi SHA-256 dari `Catchphrase.tsx` yang di-ACC. CI (`ci.yml`) gagal bila isi file berubah. Mengubah catchphrase = ACC user + perbarui hash dalam commit yang sama.
- **Zona:** catchphrase dikecualikan dari zona v2 (baseline headline ±166px dan ±243px lebih besar dari zona headline 100-226, disengaja).
- **Audio:** nama SFX dan penempatannya ada di `CATCHPHRASE.md` Bagian 4 dan Section 14.2.
- **Bahasa:** `lang = id`: setup dan kalimat sesudahnya ikut Indonesia sehingga seluruh video satu bahasa. `lang = en`: catchphrase tetap Indonesia (keputusan lama).

## 13. Pipeline GitHub Actions (wajib, v2)

Semua QA dan render rilis berjalan di GitHub Actions. Berkas di paket: `.github/workflows/ci.yml` dan `.github/workflows/render.yml`.

| Workflow | Pemicu | Isi |
|---|---|---|
| `ci.yml` | tiap push dan pull request | (1) hash `Catchphrase.tsx` harus sama dengan `Catchphrase.tsx.sha256`; (2) cek aturan keras di `src/`: `blur(`, `backdrop-filter`, `text-shadow`, `drop-shadow`, `Math.random(`, CSS `transition` / `animation`; (3) `tsc --noEmit` bila ada `tsconfig.json`; (4) job `stills`: render frame acuan catchphrase 22, 61, 95 dan unggah sebagai artefak |
| `render.yml` | manual (`workflow_dispatch`) atau tag `v*` | render komposisi (default `Main`) ke mp4 h264 `--scale=1.875` (1080x1920), render wav terpisah, unggah artefak 14 hari; pada tag, lampirkan ke GitHub Release |

Aturan:
1. Entry point `src/index.ts` dengan `registerRoot`; komposisi `Main` dan `Catchphrase` terdaftar (contoh di `Root.example.tsx`).
2. Dependensi dipasang dengan `npm ci` setelah `package-lock.json` dikomit (sebelum itu `npm install`). Versi semua paket `remotion` dan `@remotion/*` identik.
3. Runner Actions standar tidak punya GPU. Jangan pakai `--gl=angle` (gagal tanpa GPU); bila suatu hari butuh WebGL, pakai `--gl=swangle` (render software, lambat) dan uji 1 scene dulu. Video ini tidak memakai 3D WebGL (`iso-blok` 2.5D).
4. Tiap job punya `timeout-minutes`; `concurrency` membatalkan run lama di ref yang sama.
5. Artefak disimpan 14 hari. Jangan mengomit mp4 ke repo.
6. Repo privat memakai kuota menit Actions dari plan GitHub-mu; cek halaman billing sebelum menjadwalkan render otomatis. Render rilis sengaja manual atau lewat tag, bukan tiap push.
7. Input workflow dilewatkan lewat `env`, bukan ditempel langsung ke perintah shell.
8. Perintah lokal yang setara (untuk debugging, bukan untuk rilis): `npx remotion render Main out/Main.mp4 --scale=1.875`, `npx remotion still Catchphrase out/cp-impact.png --frame=22`.

## 14. Audio (v2)

### 14.1 Urutan kerja audio-first
1. Naskah final: 1 kalimat VO per scene (VO <= 18 kata).
2. Buat VO per scene (TTS atau rekaman) dan simpan di `public/audio/vo/<lang>/sNN.mp3`.
3. Ambil timestamp per kata (mis. word timestamps Whisper, atau batas kata dari TTS yang menyediakannya) dan simpan di `data/timings.json`.
4. Durasi scene = 0.3s lead + durasi VO + 0.4s keluar; dua scene tumpang tindih 0.4s. Batas bawah: 85% dari estimasi, supaya koreografi muat.
5. Beat visual ditempelkan ke kata kunci (cue): `T("run", 1.2)` = detik kata "run" bila timestamp ada, jika tidak 1.2s (cadangan). Cue dibatasi maksimal cadangan + 1.2s agar tidak keluar dari scene.
6. SFX per beat penting, lalu musik (opsional).
7. Render lewat Actions. Sebelum publish, `source` di `timings.json` harus `"vo"`, bukan `"estimate"`.

Format `data/timings.json` (kata `s` dan `e` dalam detik, relatif terhadap awal VO):

```json
{
  "en": {
    "source": "vo",
    "voice": "nama-suara",
    "scenes": {
      "s01": {
        "vo_seconds": 3.8,
        "audio": "audio/vo/en/s01.mp3",
        "words": [ { "w": "press", "s": 0.55, "e": 0.9 }, { "w": "Run", "s": 0.95, "e": 1.2 } ]
      }
    }
  },
  "id": { "source": "estimate", "voice": null, "scenes": {} }
}
```

### 14.2 Identitas suara
Satu jenis bunyi = satu jenis kejadian, tidak ditukar antar scene. Berkas WAV pendek (<= 0.5 detik) di `public/audio/sfx/<nama>.wav`.

| Nama | Dipakai untuk |
|---|---|
| `pop` | objek muncul (chip, pil, ikon, kartu kecil) |
| `tap` | langkah kecil (file melompat, slot terisi, kunci menggeser) |
| `tick` | state menyala bergantian (fetch / decode, baris kamus, pointer, kunci berputar) |
| `click` | klik / tap kursor, gembok terbuka |
| `thunk` | benda berat mendarat (window, lapisan, bata dinding) |
| `klunk` | benturan atau penguncian (CPU tertabrak, gembok mengunci) |
| `whoosh` | gerak lintas (slide, file terbang, zoom) |
| `chime` | sukses (Done, loaded, centang, hasil) |
| `count` | angka naik |

Aturan: volume SFX ±0.55 relatif VO; maksimal 5 SFX per scene; SFX yang bertabrakan dengan kata VO penting diturunkan atau digeser.

### 14.3 Musik
Opsional, tanpa lirik, volume ±0.1, dan lisensinya jelas (tulis sumbernya di `NOTES.md`). Tanpa musik pun video valid.

