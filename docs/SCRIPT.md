# SCRIPT — "What Happens When You Run Code?"

Status:
- **Final (di-ACC):** VO, headline, urutan scene, kamera, beats (Bagian 1-2).
- **Baseline (di-ACC):** komposisi dan strip analogi preview v4 (Bagian 2).
- **Diterapkan sebagai v2 (4 Nov 2026, atas permintaan user "ubah semua yang perlu"; belum dirender):** variasi layout / strip / analogi supaya tidak generic (Bagian 3), zona v2, HUD stepper. Bisa dikembalikan ke baseline v4 (Bagian 2).
- **Usulan (belum di-ACC):** menyisipkan catchphrase khas "MUSTAHIL? Kita coba dulu." di antara S02 dan S03 (Bagian 4).
- **Baru (v2):** teks VO dan headline versi Indonesia (Bagian 5) dan dua opsi merapikan hook (Bagian 6, usulan).

Format: VO English (default) atau Indonesia (Bagian 5), teks layar = kata kunci VO verbatim. Total ±63 detik (durasi tabel di bawah adalah estimasi v1; durasi final diturunkan dari VO asli: scene = 0.3s + VO + 0.4s, lihat `agent-guide.md` Section 14). Aturan lengkap di `agent-guide.md`.

## 1. Ringkasan

| Scene | Durasi | VO | Headline (putih / lime) |
|---|---|---|---|
| S01 | 4.4s | You press Run all the time, but never see what happens. | You press Run, / never see what happens. |
| S02 | 3.2s | What really happens between your click and the result? | Between your click / and the result? |
| S03 | 4.4s | Let's follow your code, step by step, down to the CPU. | Step by step, / down to the CPU. |
| S04 | 5.6s | First, your code is just text, letters in a file the CPU can't read. | Your code is just text, / the CPU can't read. |
| S05 | 5.6s | So a translator turns your text into instructions, before running or while running. | A translator turns / text into instructions. |
| S06 | 5.0s | Compiled languages like C translate everything first, before the program ever runs. | Compiled languages / translate everything first. |
| S07 | 5.2s | Python translates while running: your code becomes bytecode, which a virtual machine executes. | Python: bytecode, / then a virtual machine. |
| S08 | 5.2s | Either way, the operating system loads the running program from disk into RAM. | From disk, / into RAM. |
| S09 | 5.2s | Now the CPU reads the program from RAM, one instruction at a time. | The CPU reads / one instruction at a time. |
| S10 | 4.4s | For each one, the CPU runs the same loop: fetch, decode, execute. | Fetch. Decode. / Execute. |
| S11 | 4.2s | And it repeats that loop billions of times every second. | Billions of times / every second. |
| S12 | 5.2s | Finally, the result is sent to your screen, and your program is done. | The result is sent / to your screen. |
| S13 | 5.2s | So which side are you on, C or Python? Tell me in the comments. | C or Python? / Tell me in the comments. |

Stepper aktif (v2, HUD persisten): S04 = 01, S05 = 02, **S06 dan S07 = 02 (tetap)**, S08 = 03, S09 dan S10 = 04, **S11 = 04 (tetap)**, S12 = semua menyala + label. S01-S03 dan S13 tanpa stepper. (v1: S06, S07, S11 tanpa stepper.)

## 2. Detail per scene (preview v4, di-ACC)

Koordinat dalam kanvas 576x1024 **zona v1** (visual 330-760, strip 854-970). Di v2 geser seluruh visual `-80px` pada y (satu wrapper `translate(0,-80)`) dan strip menjadi y 762-878; lihat `agent-guide.md` Section 1.

### S01 · Hook: fakta pahit
- **Visual:** window editor `main.py` (330,415; 3 baris, baris 3 disorot); chip RUN lime (330,528) + pill `ctrl + r`; kotak "?" (330,577); window terminal (330,665) berisi `$ python main.py`, lalu `Done ✓`; siluet (70,620) + kursor yang menekan RUN; panah lime RUN -> terminal yang ditutup kotak "?".
- **Strip:** Like a light switch: switch (you press) -> hidden -> bulb (light on).
- **Kamera:** mulai ketat (x-60, y50, s1.14) -> push-in 1.18 -> punch 1.28 saat tap (1.7s) -> pull-out ke 1.0 (2.8s) -> drift.
- **Beats:** 0.15 pop · 1.0 kursor masuk · 1.7 tap + punch · 1.9 panah · 2.5 kotak "?" menutup · 3.0 `Done ✓`.

### S02 · Hook: pertanyaan
- **Visual:** chip CLICK (80,520) dan RESULT (496,520) + sub user / screen; 5 pil mini 01-05 (x 177 + 54k) dengan gembok di atas dan batang kerangka di bawah; "?" besar (285,385) + pill `Unknown steps`; jalur putus-putus; paket lime bergerak +135px lalu berhenti dan berdenyut; penggaris waktu (y650) + sub `time`.
- **Strip:** Like ordering food: phone (you order) -> hidden (kitchen) -> plate (food arrives).
- **Kamera:** follow-x -110 -> +110 (2.2s) lalu reset.
- **Beats:** 0.15 chip · 0.8 pil + gembok stagger · 1.1 "?" · 1.3 pill · 2.1 paket berhenti.

### S03 · Hook: janji
- **Visual:** 5 stasiun pil 01-05 (x 72..456, y570) dengan ikon di atasnya (file, gear, RAM, CPU, layar) dan label (Text, Translate, RAM, CPU, Output); pill `Start` dan `5 steps`; file `main.py` jatuh lalu melompat antar stasiun dengan jejak lime; di stasiun 04 file menabrak CPU, CPU bergetar; pil meredup lagi (4.0s).
- **Strip:** Like a parcel tracker: box (parcel) -> truck (on the way) -> door (delivered).
- **Kamera:** push-in (x-70, s1.1) -> follow-x +70 -> punch saat menabrak CPU (3.0s).

### S04 · 01 Teks
- **Visual:** window `main.py` 5 baris (170,470); pill `Text` berekor; CPU (450,440); gelembung `???`; pill `Can't read`; 3 chip kode terbang ke CPU dan memantul; dua kartu "you write: print(y)" vs "CPU needs: 0110 1010" dengan lencana `≠`; stepper 01.
- **Strip:** Like a foreign recipe: book (recipe) -> person (chef) -> hidden (cannot read).
- **Kamera:** push-in (x-40, s1.08) -> follow-x +60 -> shake pada pantulan (2.05s dan 2.2s) -> drift.

### S05 · 02 Translator
- **Visual:** kartu TRANSLATOR (288,520) dengan dua gear berputar (biru dan lime, arah berlawanan); 3 chip putih (print(x), x = 2, run()) masuk, 3 chip biner lime (0110, 1010, 1100) keluar; rel panah + sub source / instructions; pill `Before run` dan `While run` berkedip; stepper 02.
- **Strip:** Like a translator: person (speaks) -> gear (translates) -> person (understands).
- **Kamera:** follow-x -80 -> +80 -> pull-out ke 1.0 (3.4s).

### S06 · Compiled
- **Visual:** pill lime `Before run`; file `main.c` -> kartu COMPILER (gear lime) -> file `program` + pill `Machine code`; bar 4 segmen (Preprocess, Compile, Assemble, Link) terisi berurutan; chip BUILD menyala lalu panah ke RUN; sub `build once · run many times`.
- **Strip:** Like translating a whole book first: book (original) -> book lime (translated) -> person (reads later).
- **Kamera:** push-in (s1.08, y50) -> punch saat `program` muncul (2.5s) -> pull-out (3.6s).

### S07 · Python
- **Visual:** pill `Not machine code` berekor; file `main.py` -> kartu BYTECODE (LOAD_CONST, STORE_NAME, LOAD_NAME, CALL + pointer lime) -> kartu VM (cincin berputar); CPU kecil di bawah VM dengan panah + sub `runs on the CPU`; pill `While run`; 4 opcode berkedip bergantian, cincin di-punch, border VM berkedip lime.
- **Strip:** Like step cards for a robot: list (numbered steps) -> gear (robot follows) -> check (done).
- **Kamera:** follow-x -70 -> 0 -> punch (2.3s) -> follow +80 (3.0s).

### S08 · 03 RAM
- **Visual:** file `program` + ikon disk + sub `disk`; pill `OS loads it` + jalur putus-putus lime; kartu RAM (440,520) dengan alamat `0x00-0x0C` dan 4 slot; chip LOAD / ADD / STORE / PRINT terbang ke slot lalu menyala lime; bar loading + `loaded N%`; stepper 03.
- **Strip:** Like shelf to desk: shelf (disk · storage) -> book (take it) -> desk (RAM · work area).
- **Kamera:** follow-x -80 -> +70 (2.6s) -> punch pada slot terakhir (4.1s).

### S09 · 04 CPU membaca
- **Visual:** kartu RAM (160,520) dengan alamat, 4 chip, pointer lime; kartu CPU (430,530) berisi CONTROL UNIT, ALU, REGISTERS + chip `PC 0x..`. Per instruksi: pointer turun 60px, chip menyala dan terbang ke CU, lalu CU -> ALU -> REGISTERS berkedip bergantian, PC berubah; stepper 04.
- **Strip:** Like a chef reading steps: list (recipe steps) -> person (one at a time) -> pan (cook).
- **Kamera:** follow-y -40 -> +44 (28px per instruksi).

### S10 · Loop
- **Visual:** CPU di tengah (288,520); cincin r=150 dengan 3 panah busur; node FETCH (288,370), DECODE (418,595), EXECUTE (158,595) menyala bergantian (1.6s, 2.4s, 3.2s) + caption `get it from RAM / understand it / do it`; pita instruksi (y726) dengan ADD menyala + sub `current instruction: ADD`; stepper 04.
- **Strip:** Like order, cook, repeat: slip (take order) -> magnifier (read it) -> pan (cook it).
- **Kamera:** mulai (x-20, y-40, s1.1), geser mengikuti node aktif, pull-out ke wide (3.8s).

### S11 · Miliaran kali
- **Visual:** cincin putus-putus berputar (288,395); counter 0 -> `1,000,000,000+` (count-up 1.0s); bar terisi; pill `Per second`; 16 batang equalizer; 3 chip FETCH / DECODE / EXECUTE berkedip cepat.
- **Strip:** Like a conveyor that never stops: stack (many orders) -> gear (non-stop) -> stack (many plates).
- **Kamera:** push-in (s1.1, y30) -> punch saat angka mendarat (1.5s).

### S12 · 05 Hasil
- **Visual:** CPU (95,450) -> panah + pill `Output` -> window terminal (420,450) dengan `$ python main.py`; chip `Hello, World!` terbang lalu berubah menjadi teks; 8 kotak burst; sub `exit code 0`; siluet (140,650) lega + centang lime; stepper menyala semua dengan label (Text, Translate, RAM, CPU, Output).
- **Strip:** Like serving the dish: pan (cooked) -> plate (served) -> check (enjoyed).
- **Kamera:** mulai ketat di CPU (x-110, y-20, s1.18) -> pull-out ke wide (2.4s).

### S13 · CTA
- **Visual:** dua kartu pilihan: `C` (logo lime; tag compiled, machine code) dan `Python` (logo biru "Py"; tag bytecode, virtual machine) dengan lencana `vs`; komentar mock "wait, Python isn't just read line by line?" + reaksi; kursor menekan Python -> border lime + seleksi-Figma. Tanpa strip.
- **Kamera:** push-in (s1.08) -> punch saat memilih (3.2s) -> drift.

## 3. Rencana variasi anti-generic (v2, diterapkan di dokumen; belum dirender)

Hasil audit preview v4: 7 dari 13 scene alur kiri-ke-kanan, 12 strip identik, 5 dari 12 analogi bertema dapur. Usulan di bawah menjaga kepadatan yang sama (8-15 elemen) tetapi mengganti bentuk. Arketipe dan varian strip didefinisikan di agent-guide Section 4b.

| Scene | Arketipe v4 -> usulan | Strip v4 -> usulan | Analogi v4 -> usulan (domain) | Detail khas (usulan) |
|---|---|---|---|---|
| S01 | B vertikal (tetap) | V1 (tetap) | Saklar lampu (listrik), tetap | Kotak "?" membuka-menutup seperti kap mesin |
| S02 | A horizontal (tetap) | V1 -> V6 siluet | Pesan makanan (restoran), tetap | Gembok bergoyang saat paket lewat |
| S03 | A -> **I peta jalur** | V1 -> V3 siklus | Pelacak paket (logistik): scan -> update -> lanjut | Jalur berkelok, pin berdenyut |
| S04 | C split (tetap) | V1 -> V2 sebelum/sesudah | Resep asing -> **manual berhuruf asing** (bahasa) | Huruf kode "meleleh" jadi "?" saat menyentuh CPU |
| S05 | A -> **G grid** | V1 -> V6 siluet | Penerjemah manusia (bahasa), tetap | Tabel kamus: baris menyala `print -> 0110` satu per satu |
| S06 | A -> **F zoom + inset** | V1 | Menerjemahkan buku -> **ekspor video lalu putar** (media): edit -> export -> play | Lup memperbesar compiler menampilkan 4 tahap |
| S07 | A -> **E tumpukan berlapis** | V1 -> V4 zoom | Kartu langkah robot (pabrik), tetap | Lapisan source -> bytecode -> VM -> CPU turun satu per satu |
| S08 | A (tetap) | V1 -> V2 sebelum/sesudah | Rak ke meja (kantor), tetap | Buku melayang dari rak ke meja |
| S09 | C split (tetap) | V1 -> V6 siluet | Chef membaca resep -> **pianis membaca partitur** (musik) | Pointer = penanda partitur yang bergeser |
| S10 | H siklus (tetap) | V1 -> V3 siklus | Pesan-masak-ulang -> **gerbang tiket**: scan -> cek -> buka -> ulang (acara) | Panah berjalan mengitari cincin |
| S11 | B -> **D hub & spoke** | V1 -> V5 banyak->satu | Konveyor (pabrik), tetap | Cincin denyut memancar dari counter di tengah |
| S12 | A -> **J diorama** | V1 | Menyajikan hidangan (restoran), tetap | Siluet duduk menghadap monitor, centang lime muncul di layar |
| S13 | C split (tetap) | tanpa strip | - | Kartu pilihan miring tipis, kartu terpilih menegak |

Hasil jika disetujui:
- Arketipe: A 2x, B 1x, C 3x, D 1x, E 1x, F 1x, G 1x, H 1x, I 1x, J 1x (tidak ada yang berurutan sama).
- Strip: V1 3x, V2 2x, V3 2x, V4 1x, V5 1x, V6 3x (tidak ada yang berurutan sama).
- Domain analogi: listrik 1, restoran 2, logistik 1, bahasa 2, media 1, pabrik 2, kantor 1, musik 1, acara 1 (maksimal 2 per domain).
- Ikon baru yang dibutuhkan: film/timeline, tombol play, partitur, tuts piano, tiket, gerbang, lup, lencana "alien" (huruf asing).

Tambahan v2 pada rencana ini:
- **S08 -> S09 match-cut:** kartu RAM (S08 di x 356, S09 di x 36) meluncur dari kanan ke kiri selama 0.4s transisi; kamera identitas di kedua sisi. Di S08, semua slot berakhir lime (termuat); di S09 slot meredup jadi netral lalu dibaca satu per satu.
- **S10 hero 2.5D:** CPU di tengah cincin digambar sebagai `iso-blok` (3 tone, pin di sisi bawah); die di sisi atas menyala lime saat EXECUTE.
- **Benang merah:** ikon file `main.py` identik di S01 (tab editor), S03 (melompat antar pin), S04 (isi window), S06 dan S07 (sumber), S08 (`program` melayang dari disk), S12 (output). HUD stepper menjaga kesinambungan.
- **Kamera:** v2 mengurangi gerak kamera ke momen yang mempertegas point: punch (S01, S11, S13), shake (S04), pull-out (S12); selain itu `Static`. Gerak follow-x / follow-y di Bagian 2 dibiarkan sebagai baseline v1.

### Sidik jari lengkap v2 (13 scene)

Sudah dicek terhadap aturan rotasi `agent-guide.md` Section 4b: arketipe, strip, entrance, dan beat 2 tidak sama berurutan; arketipe dan strip maksimal 3x; domain maksimal 2x; hook = tiga arketipe berbeda; skala 2 giant + 2 many; titik berat tidak sama 3 kali berurutan; semua detail khas unik. Aturan kamera dihitung hanya untuk kamera yang bergerak (Static tidak dihitung).

| Scene | Arketipe | Strip | Domain | Titik berat | Entrance | Beat 2 | Skala | Detail khas |
|---|---|---|---|---|---|---|---|---|
| S01 | B | V1 | listrik | tengah | pop | kursor tap | normal | kotak ? membuka-menutup seperti kap mesin |
| S02 | A | V6 | restoran | kiri | slide | paket bergerak | normal | gembok bergoyang saat paket lewat |
| S03 | I | V3 | logistik | kanan | draw-on | file melompat | normal | pin aktif berdenyut |
| S04 | C | V2 | bahasa | kiri | drop | chip terbang | normal | huruf kode meleleh jadi ? saat menyentuh CPU |
| S05 | G | V6 | bahasa | tengah | unfold | baris kamus menyala | many | baris tabel kamus menyala satu per satu |
| S06 | F | V1 | media | kiri | draw-on | bar terisi | giant | lup memperbesar compiler menampilkan 4 tahap |
| S07 | E | V4 | pabrik | kanan | rise | kartu turun | normal | lapisan turun satu per satu |
| S08 | A | V2 | kantor | kanan | slide | chip terbang | normal | file melayang dari disk ke RAM seperti buku dari rak ke meja |
| S09 | C | V6 | musik | kiri | pop | pointer melangkah | normal | pointer berbentuk penanda partitur yang bergeser |
| S10 | H | V3 | acara | tengah | unfold | node menyala | giant | panah berjalan mengitari cincin |
| S11 | D | V5 | pabrik | tengah | rise | bar terisi | many | cincin denyut memancar dari counter |
| S12 | J | V1 | restoran | kanan | drop | chip terbang | normal | siluet duduk menghadap monitor, centang lime di layar |
| S13 | C | - | - | tengah | slide | kursor memilih | normal | kartu pilihan miring tipis, kartu terpilih menegak |


## 4. Usulan: menyisipkan catchphrase (USULAN, belum di-ACC)

Aturan penyambung ada di `catchphrase/CATCHPHRASE.md` Bagian 6. Penerapan di video ini:

| Urutan | Scene | VO | Headline (putih / lime) | Arketipe |
|---|---|---|---|---|
| 1 | S01 | You press Run all the time, but never see what happens. | You press Run, / never see what happens. | B |
| 2 | S02 (setup) | What really happens between your click and the result? | Between your click / and the result? | A |
| 3 | cp1 | MUSTAHIL? | MUSTAHIL? | J |
| 4 | cp2 | Kita coba dulu. | MUSTAHIL? / Kita coba dulu. | F |
| 5 | S03 (aksi pertama) | Let's follow your code, step by step, down to the CPU. | Step by step, / down to the CPU. | A atau I |

Uji nyambung: setelah S02, kalimat "Kedengarannya mustahil. Kita coba dulu." natural karena pertanyaannya tentang langkah yang tidak terlihat. S03 diawali kata kerja ("Let's follow") dan langsung memulai perjalanan, jadi memenuhi aturan kalimat sesudah catchphrase.

Catatan:
- Hook jadi 5 scene, total **±16 detik** (S01 4.4 + S02 3.2 + S03 4.4 = 12.0, ditambah catchphrase 4.0; tertulis ±13 di versi sebelumnya, hitungannya meleset); durasi video naik 4.0 detik menjadi ±67 detik. Penomoran S01-S13 tidak diubah; cp1 dan cp2 disisipkan di antara S02 dan S03.
- Arketipe S02 (A) dan S03 (A atau I) bukan J atau F, jadi aman. Jika nanti diubah ke J atau F, harus diganti.
- Bahasa: v2 memakai setelan `lang`. `en`: VO English, catchphrase tetap Indonesia. `id`: seluruh video Indonesia (Bagian 5), sehingga catchphrase terasa natural.
- S02 sudah memakai motif gembok dan "?"; catchphrase melanjutkan motif itu, sehingga sambungannya terasa satu cerita.

## 5. Versi Indonesia (v2, `lang = id`)

Terjemahan VO, headline, dan judul strip. Teks layar tetap kata kunci VO. Label teknis di dalam visual (RAM, CPU, FETCH, DECODE, EXECUTE, BUILD, RUN, Output, nama opcode) dibiarkan English karena istilah baku. Estimasi durasi VO Indonesia ±12% lebih panjang daripada English; durasi final tetap dari VO asli. Cek panjang headline: auto-fit akan mengecilkan font bila teks Indonesia lebih panjang.

| Scene | VO (id) | Headline (id: putih / lime) | Judul strip (id) |
|---|---|---|---|
| S01 | Kamu sering menekan Run, tapi tidak pernah melihat apa yang terjadi. | Kamu menekan Run, / tak pernah lihat prosesnya. | Seperti saklar lampu |
| S02 | Apa sebenarnya yang terjadi antara kliknya dan hasilnya? | Antara klik / dan hasilnya? | Seperti memesan makanan |
| S03 | Ayo kita ikuti kodemu, langkah demi langkah, sampai ke CPU. | Langkah demi langkah, / sampai ke CPU. | Seperti pelacak paket |
| S04 | Pertama, kodemu hanyalah teks, huruf-huruf di sebuah file yang tidak bisa dibaca CPU. | Kodemu hanya teks, / CPU tidak bisa membacanya. | Seperti manual asing |
| S05 | Jadi sebuah penerjemah mengubah teksmu menjadi instruksi, sebelum atau saat dijalankan. | Penerjemah mengubah / teks jadi instruksi. | Seperti penerjemah manusia |
| S06 | Bahasa terkompilasi seperti C menerjemahkan semuanya dulu, sebelum program berjalan. | Bahasa terkompilasi / terjemahkan semuanya dulu. | Seperti ekspor video |
| S07 | Python menerjemahkan saat berjalan: kodemu menjadi bytecode, yang dijalankan oleh virtual machine. | Python: bytecode, / lalu virtual machine. | Seperti kartu langkah robot |
| S08 | Apa pun caranya, sistem operasi memuat program yang berjalan dari disk ke RAM. | Dari disk, / ke RAM. | Seperti rak ke meja |
| S09 | Sekarang CPU membaca program dari RAM, satu instruksi pada satu waktu. | CPU membaca / satu instruksi sekali waktu. | Seperti pianis membaca partitur |
| S10 | Untuk tiap instruksi, CPU menjalankan loop yang sama: fetch, decode, execute. | Fetch. Decode. / Execute. | Seperti gerbang tiket |
| S11 | Dan loop itu diulang miliaran kali setiap detik. | Miliaran kali / setiap detik. | Seperti konveyor tanpa henti |
| S12 | Terakhir, hasilnya dikirim ke layarmu, dan programmu selesai. | Hasilnya dikirim / ke layarmu. | Seperti menyajikan hidangan |
| S13 | Jadi kamu di kubu mana, C atau Python? Tulis di komentar. | C atau Python? / Tulis di komentar. | - |

Catchphrase tetap `MUSTAHIL?` / `Kita coba dulu.` di kedua mode.

## 6. Usulan: merapikan hook (belum di-ACC)

Masalah: S01 ("never see what happens"), S02 ("what really happens") dan S03 ("let's follow") menyampaikan hal yang hampir sama tiga kali sebelum isi dimulai (±16 detik dengan catchphrase).

| Opsi | Isi | Efek | Syarat |
|---|---|---|---|
| 1 (aman) | Struktur sama, tahan VO tiap scene hook <= 3.5 detik | Hook ±11 detik + 4 detik catchphrase | Tidak mengubah naskah, hanya tempo |
| 2 (lebih tajam) | S01 dibuka dengan hasil dulu (kontras skala: satu kata di layar, banyak langkah di baliknya), S02 tetap pertanyaan, lalu catchphrase, S03 | Hook tidak mengulang pertanyaan yang sama | Mengubah VO S01; angka atau klaim skala harus diverifikasi ke sumber sebelum dipakai |

Keduanya perlu ACC. Sampai ada keputusan, naskah Bagian 1 tetap berlaku.
