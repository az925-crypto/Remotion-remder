# HANDOFF — Adidas vs Puma (10_adidas) · serah-terima ke agent berikutnya

Tujuan dokumen ini: agent berikutnya bisa **menambah detail/kehidupan visual** di tiap adegan tanpa merusak yang sudah jalan. Baca dulu sampai Gotchas sebelum ngoding.

---

## 0. Ringkas status
- Proyek: `Remotion-remder/adidas/`, video id **`10_adidas`**, judul *"Adidas vs Puma — Saudara Dassler"*.
- Format: 9:16, **1080×1920 @ 30fps**, durasi cerita ~**102,69s** (3.081 frame) + **outro Zmotion 4,5s** = ~107,2s saat final.
- Commit terakhir: `3b1067a` (branch `main`, sudah di-push).
- **Hard gates: `GATES: PASS hard=0`**.
- Preview terakhir: **v10** (lihat §6). Render Full HD yang lalu (run `48438044742`) **dibatalkan atas permintaan user** — ada release `adidas-full-Video-run-2` dari versi SEBELUM penambahan detail (v8). **JANGAN render tanpa ACC user.**
- Status user: minta latar/"kehidupan" tiap adegan ditambah lagi (masih kerasa kosong menurut user), terutama hook.

---

## 1. Alur kerja wajib (dari `/root/yt/AGENT.md`)
1. Coding & gates **di lokal**; render (still & video) **hanya di GitHub Actions** (sandbox tidak punya GPU/WebGL).
2. Sebelum render Full HD: render **16 still preview + contact sheet**, inspeksi visual (`read` gambar), perbaiki, ulang sampai bersih.
3. Hard gate wajib 0 (`LOGIC/FLOOR/CAMIN/CAMFACE/CROP/OCCL/FGBLOCK`).
4. Final video **WAJIB** tempel `outro/outro_zmotion.mp4` (sudah otomatis di workflow `render-adidas.yml`).
5. **Jangan render video final tanpa persetujuan user.**

---

## 2. Struktur file penting
```
Remotion-remder/adidas/
  script.txt                    # 16 beat VO (sumber teks)
  tools/build_words.py          # clause→words.json (silencedetect) — hanya bila VO berubah
  tools/mix_audio.py            # VO + BGM PD (Charleston 1925) + SFX → public/adidas/master.mp3
  public/adidas/voice.wav       # VO -14 LUFS
  public/adidas/master.mp3      # audio master final (-14 LUFS)
  src/videos/10_adidas/
    timeline.ts                 # GENERATED (WORDS/CAPS/SHOT_START/SHOT_REAL/END_REAL). Jangan edit manual.
    stage.ts                    # SIAPA di MANA per frame + loc (diorama mana) + props/array
    takes.ts                    # KAMERA per beat (keys) + PROPS (bounding box prop utk framing)
    props.tsx                   # SEMUA set 3D (diorama) + prop (Shoe, Grave, Medal, Boats, House, dst)
    set.tsx                     # pilih diorama berdasarkan st.loc + render prop generik + AUDIO
    look.ts                     # TOD (time of day) + MOOD (dingin/malam/senja) + INTERIOR
    solids.ts                   # SOLIDS/LOGIC_SOLIDS (sengaja KOSONG — lihat Gotchas)
  src/engine/...                # engine kit (salinan). Video.tsx mengatur caption + LAMPS.
.github/workflows/
  preview-adidas.yml            # gates + 16 still + contact sheet
  render-adidas.yml             # gates + 8 shard + merge + mux audio + outro + Release
```

### Peran karakter
- **Adi Dassler** = `goldman` (kacamata, apron, fedora — desainer pendiam).
- **Rudolf Dassler** = `shopper2` (fedora, jas, kumis — penjual karismatik).
- Pendukung: `man`, `woman`, `shopper`, `youngwoman`, `youngman` (atlet), `mechanic`, `banker`, `baker`, `grandma`, dll. (20 karakter bank ada di `src/engine/chars/charparts.ts`).

### Bank aksi (`ActName`) & ekspresi (`Expr`) karakter
`seq(lf, [[startFrame, 'act', 'expr'], ...])` dari `engine/chars/rig`. Aksi: idle, walk, talk, point, cross, flex, shrug, slump, bounce, cheer, tired, tiredWalk, wink, lookSide, think, present, proud, eureka, pull, wave. Ekspresi: neutral, happy, fake, sad, smirk, worried, surprised, closed, wink, angry, smug, tired, proud, rage, grin, shock.

---

## 3. Arsitektur diorama (penting!)
`stage.ts` mengembalikan **`loc`** (satu set 3D per beat). `set.tsx` merender **hanya** set yang aktif lewat komponen `Env`. Semua set ada di **`props.tsx`**.

| loc | komponen (props.tsx) | beat |
|---|---|---|
| `aerial` | `AerialCitySet` | 01 hook |
| `workshop` | `WorkshopSet` | 02 origin, 03 team |
| `stadiumDay` | `StadiumDaySet` | 04 success |
| `office` | `OfficeSet` | 05 crack, 06 split |
| `river` | `RiverValleySet` (bridge=true) | 07 river, 16 end |
| `factories` | `RiverValleySet` (bridge=false) | 08 brands |
| `downtown` | `<Town/>` kit + `StreetClock` | 09 town, 11 nick, 12 look |
| `divide` | `DivideSet` | 10 divide |
| `stadiumNight` | `StadiumNightSet` | 13 world |
| `cemetery` | `CemeterySet` | 14 grave |
| `modern` | `ModernCitySet` | 15 karma |

Aturan user (WAJIB): minimal 7 lokasi; **satu bangunan/set ≤ 2 adegan**; DILARANG taruh nisan/sungai/papan judul ("1948 PECAH KONGSI", "KOTA LEHER MENUNDUK") di depan pabrik; kamera variatif; subtitle di zona aman bawah.

**Helper pembangun di `props.tsx` yang bisa langsung dipakai untuk menambah detail:**
`House` (rumah: dinding+atap+jendela+pintu), `LampP` (lampu jalan), `CarSmall` (mobil), `Boat` (perahu), `Headstone` (nisan kecil), `Tree` (pohon, `pine` utk cemara), `Floor`, `BackWall`, `SkyBackdrop` (langit day/dusk/night).

Material tersedia di `useAdiMats()` (m): `cream, wood, woodLight, dark, metal, stone, brick, blueFacade, redFacade, leather, leatherBlack, sole, stripeWhite, stripeBlack, adiBlue, pumaRed, gold, brass, leaf, pine, grass, grassDark, nightGround, glass, water, track, check, crowd, skyDay/skyDusk/skyNight, bulb, blob, spot, money, white`, plus fabrikasi `board('adidas'|'puma')`, `grave(name,year)`, `shopSign(l1,l2,bg,fg,bd)`, `contract(half)`.

---

## 4. Cara kerja stage / takes (singkat)
- `stage(f)`: `f` = frame. Gunakan `lf` = frame lokal dalam beat. `s.name` = nama beat. `W('beat','kata')` = frame lokal saat kata itu diucapkan (untuk sinkron aksi/kick).
- Posisi karakter: **world coord**, umumnya `z ≈ 6` (di depan backdrop), kaki `y = 0`. Kamera di sisi `+z` menghadap `-z`.
- `takes.ts`: 1 `Take` per beat = daftar `keys` (`K(at, subj, size, az, el, fov, opts)`).
  - `subj`: `'goldman'` (karakter), `['a','b']` (grup), `'arms:who'` (gestur), `'prop:nama'` (bounding box di `PROPS`).
  - `size`: ECU/CU/MCU/MS/FS/WS/EWS. `az`=arah (0 = kamera di +z), `el`=elevasi (+ = melihat ke bawah/bird's-eye, − = low-angle; **el negatif besar bisa bikin kamera di bawah lantai → CAMIN**), `fov`=vertikal.
  - `push` (>1 zoom-in, <1 zoom-out/wider tapi mendorong kamera jauh), `fov1` (zoom-out di saat hold), `move`: arc|pullpush|pan|dolly|whip, `lead`/`dur` (durasi gerak), `sx`/`sy` (geser framing di layar).
  - **Keys WAJIB urut naik berdasarkan waktu** (kalau tidak, kamera ngaco). Gunakan `R.<beat>` (waktu mulai beat) lalu `T('beat','kata')` yang urut.
- `PROPS` di `takes.ts`: bounding box `[[x,y,z],[hx,hy,hz]]` supaya kamera bisa `prop:nama` (mis. `medal`, `contract`, `graveL`, `bakeryL`, `shoesLow`).

---

## 5. Perintah (dari `adidas/`)
```bash
# symlink node_modules (sekali): node_modules -> /root/yt/kit/animated-shorts-kit/code/node_modules
# gates (WAJIB 0):
npx tsx --tsconfig src/videos/10_adidas/tsconfig.json src/engine/check/gates.ts
# typecheck (abaikan error JSX R3F 'mesh/group/... does not exist'; file kita harus bebas error lain):
npx tsc --noEmit -p src/videos/10_adidas/tsconfig.json | grep 10_adidas/
# preview still (GitHub Actions):
gh workflow run preview-adidas.yml -f look=full -f composition=Preview
gh run watch <RUN_ID> --interval 15 --exit-status
gh run download <RUN_ID> -D adidas/out/ci_stills_vN
# render Full HD (HANYA setelah ACC user!):
gh workflow run render-adidas.yml -f look=full -f composition=Video
# server lokal untuk lihat hasil/putar video:
cd adidas/out && python3 -m http.server 8000 --bind 0.0.0.0   # buka http://localhost:8000/
```
`render-adidas.yml` TIDAK mengubah `TOTAL_FRAMES` otomatis — kalau durasi VO berubah, ubah angka `TOTAL_FRAMES` di workflow (env shard) = `Math.ceil(VOICE_END*30)`.

---

## 6. Preview & server
- Stills tersimpan di `adidas/out/ci_stills*/` (v1..v10). `adidas/out/index.html` = galeri (perbarui path + nama file bila frame preview berubah).
- `adidas/out/play.html` = player video (memutar `adidas-vs-puma-full-Video.mp4` bila ada).
- Frame preview di `preview-adidas.yml` saat ini: hook205, origin380, team520, success840, crack960, split1180, river1360, brands1500, town1700, divide1780, nick2080, look2220, world2420, grave2680, karma2870, end2990. Bila `takes.ts` berubah timing, pilih ulang frame perwakilan.

---

## 7. TODO — TAMBAH DETAIL (ini tugas utama agent berikutnya)
Target user: tiap adegan **jangan kosong**; tambah objek/kehidupan, tapi tetap rapi & konsisten gaya (flat toon + ink). Utamakan yang paling kelihatan di kamera (z dekat kamera, area sekitar subjek), jangan taruh detail di belakang subjek yang tak terlihat.

Per-beat (di `props.tsx`, komponen set masing-masing):
1. **hook / AerialCitySet** — user paling menyoroti ini. Tambah: lebih banyak rumah/padat, jalan bergaris, taman/pohon, orang jalan, mobil, pasar, jembatan dengan lalu lintas, asap pabrik, dan **label ADIDAS/PUMA** jelas di gedung. Pastikan terlihat pada sudut bird's-eye (el ~62), bukan cuma rumput+air.
2. **origin/team / WorkshopSet** — ganti lantai depan abu-abu dingin; tambah kulit gulung, kaleng lem, tumpukan sol, poster dinding, jendela dengan tirai, papan nama, kucing? (opsional), plus barang di meja.
3. **success / StadiumDaySet** — tribune lebih penuh & berlapis, spanduk bendera, garis lintasan, bayangan, blok start, kamera/operator, papan skor berisi.
4. **crack/split / OfficeSet** — papan tulis/grafik penjualan, kalender, lampu meja, kursi lebih, karpet, hiasan dinding agar tidak cuma meja+lampu.
5. **river/factories / RiverValleySet** — barge/tongkang, krat sepatu di dermaga, crane kecil, rumah & pohon seberang, orang kerja, jembatan dengan lampu.
6. **downtown (town/nick/look)** — pasang pasar/gerobak, kursi bench, pot bunga, rambu, spanduk kubu ADIDAS/PUMA (boleh, bukan papan judul), mobil + troli, warga latar lebih banyak & bervariasi.
7. **divide / DivideSet** — papan "BAKERY"/"BÄCKEREI" dua sisi, etalase roti, tiang barber bergaris, lapangan bola dengan garis + gawang + penonton kecil, gerobak.
8. **world / StadiumNightSet** — sorot lampu + asap, tribun menyala, bendera, papan skor, kameraman, rumput bergaris.
9. **grave / CemeterySet** — deret nisan lebih banyak & bervariasi, karangan bunga, pagar batu, gerbang, jalur setapak, burung, lampu.
10. **karma / ModernCitySet** — skyline lebih padat, billboard ADIDAS/PUMA, mobil & orang, panggung/toko kaca dengan rak sepatu.
11. **end / RiverValleySet (golden)** — perahu, rumah tepi sungai, lampu menyala, burung, awan ilustrasi.

Elemen global yang menaikkan "kehidupan" (hampir semua beat):
- Skyline/backdrop jauh (deret kotak gedung di z ~1–2).
- **Warga latar bergerak** via helper `bgp(who,x,z,dir,sp)` di `stage.ts` (sudah ada; `bg:true` = tidak ikut ke-gate, dicull jauh dari kamera). Tambah di beat yang masih sepi.
- Asap/chimney, layang-layang, burung (bola kecil), pot bunga, spanduk.
- Pastikan **subjek utama tetap paling detail & paling terang** (aturan kit).

Catatan dari QA (non-blocking, backlog): di beat divide baru toko Adidas (BAKERY) yang jadi target shot — toko Puma (BÄCKEREI) belum pernah di-frame; awning masih flat color; "nick" kepala menunduk hanya pendekatan (rig tidak punya pitch kepala eksplisit).

---

## 8. GOTCHAS (baca sebelum ngoding)
- **`solids.ts` sengaja KOSONG.** Karena tiap beat pakai diorama berbeda dan `Town` hanya dirender di `downtown`, satu daftar solid statis akan memicu CAMIN/OCCL palsu terhadap dinding Town yang tak dirender. Kamera/staging dirancang per-set. Kalau menambah set yang bisa ditabrak kamera, jaga kamera tetap di depan (z lebih besar dari subjek) dan `el` tidak terlalu negatif.
- **Kamera jangan menembus far building Town** (z≈22) / far car (z≈16,95) untuk beat `downtown` — jaga jarak kamera (mis. fov cukup lebar). Untuk beat non-downtown tidak masalah karena Town tak dirender.
- **`el` negatif besar → kamera di bawah lantai → CAMIN.** Untuk "low-angle" pakai el −2..0; untuk melihat sepatu dari atas pakai el positif (kamera di atas, menunduk).
- **MS/FS pada grup yang lebar** mendorong kamera sangat jauh (bisa z>16) → gunakan `fov` lebih lebar atau rapatkan subjek (≤ ~3–4 m antar subjek kamera).
- **Keys takes wajib urut waktu.** Bug klasik: `T('beat','kataA')` > `T('beat','kataB')` tapi urutan dibalik → kamera kacau & CROP.
- **TypeScript:** `tsx` (esbuild) TIDAK typecheck. Selalu `npx tsc --noEmit` untuk file cerita. Error `Property 'mesh'/'group'/... does not exist on JSX.IntrinsicElements` = normal (R3F) → abaikan.
- **Bug tipe mematikan** (dari ICE_AUDIT): jangan isi posisi bertipe `V3` (`[x,y,z]`) dengan objek `{p:[...]}`.
- **Semua karakter berdiri di `y=0`** (kecuali `sit`/`inCar`). Permukaan pijakan harus tepat di y=0.
- **Caption** digambar engine di `adidas/src/engine/render/Video.tsx` pada `height*0.84` (sudah dipindah ke zona aman bawah). Jangan naikkan lagi.
- **LAMPS & shafts** kelontong (hardcoded di `Video.tsx`) hanya dirender saat `st.loc === 'downtown'` (sudah digate) agar tidak muncul melayang di set lain.
- **Kinerja:** jangan tambah mesh berlebihan tanpa culling; `bg:true` sudah dicull >32 m dari kamera. Set dirender hanya yang aktif, jadi menambah mesh di satu set tidak membebani set lain.
- **Jangan commit** `node_modules/` atau `out/` (sudah di `.gitignore`).
- **GitHub `gh`** kadang TLS handshake timeout (transient) — ulangi perintah 2–3x.

---

## 9. Checklist sebelum minta render
- [ ] `GATES: PASS hard=0`.
- [ ] `npx tsc --noEmit` tanpa error selain JSX R3F.
- [ ] `gh workflow run preview-adidas.yml` → unduh contact sheet → **inspeksi visual 16 still** (pakai subagent `general` untuk QA, sesuai kebiasaan proyek ini).
- [ ] Semua set terisi (tidak ada frame kosong).
- [ ] Subtitle aman di bawah, tidak menutup wajah.
- [ ] **Minta ACC user** sebelum `render-adidas.yml`.
- [ ] Setelah render: verifikasi mp4 (1080×1920, ~107s, ada outro), kirim link GitHub Releases.

---

## 10. Riwayat singkat
- v1–v3: satu panggung (trotoar depan pabrik) → user bilang monoton & kosong.
- v4: **revisi total** → 10 diorama + kamera variatif (dari sini `loc` diperkenalkan).
- v5–v8: perbaikan perbaikan QA (sepatu 2-tone, hook, town, divide bakery, end tengah, dll).
- v9–v10: **penambahan kehidupan** (rumah mobil perahu lampu penonton warga latar) — **inilah titik tempat agent berikutnya melanjutkan §7**.
