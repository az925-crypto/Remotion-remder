# KERIPIK KENTANG / GEORGE CRUM — "Balas Dendam Sang Koki" — Rencana Produksi

Proyek: `/root/yt/Remotion-remder/keripik/` · video id `13_keripik`
Format: 9:16, 1080×1920 @ 30fps · 16 beat · 107,47 s · audio master −14 LUFS + outro Zmotion.
Sumber: `script.txt` (16 beat, dari user) + **7 environment GLB buatan user** (`public/keripik/env/*.glb`) + **3 set prosedural**.

## Pipeline status
- [x] `script.txt` (16 beat) — dari user
- [x] VO ElevenLabs Mike dinormalisasi → `public/keripik/voice.wav` (−14 LUFS, 107,47 s)
- [x] `words.json` + `timeline.ts` — beat boundary dipetakan ke 30 jeda `silencedetect` (alokasi kata
      per speech-run, bobot suku kata; lihat `tools/build_words.py`), 252 kata, 101 caption, 3225 frame
- [x] 7 GLB dimuat di level komposisi (`assets.ts` + gate `src/Root.tsx`) + material → `lookToon`
- [x] Karakter baru: `snob` (topi tinggi + kacamata + kumis) di engine `chars` & `chars_full`; `cook`
      dipakai untuk George Crum; hat kind baru `tophat` (menggambar di `charparts.ts`, framing di `camera.ts`)
- [x] `stage.ts` / `takes.ts` / `set.tsx` / `props.tsx` / `look.ts` / `solids.ts`
- [x] Hard gates `GATES: PASS  hard=0  waived=0  warnings=218`; `check_keys` ok; `check_frames` PASS
- [x] Workflow `.github/workflows/preview-keripik.yml` (16 still + 1 probe HUD) & `render-keripik.yml`
      (8 shard + mux master + **outro Zmotion otomatis** + GitHub Release)
- [x] Preview 16 still (v1 → v3) → inspeksi mata; semua beat terbaca, ACC user diterima
- [x] Audio master `public/keripik/master.mp3` (VO + parlor bed sintetis + SFX tersinkron) — **−14,3 LUFS**
- [x] Render HD 8-shard + mux master + **outro Zmotion** + GitHub Release — run **48957020096** (v9, commit `a24c858`; 8/8 shard + merge)
  Final: `keripik-george-crum-full-Video.mp4` · 1080×1920 @30fps · **112,0 s** (107,47 + 4,53 outro)
  · h264 + AAC stereo 48 kHz · **−14,3 LUFS** · 63,1 MB
  → Release **`https://github.com/az925-crypto/Remotion-remder/releases/tag/keripik-full-Video-run-2`**
  → Direct MP4 **`https://github.com/az925-crypto/Remotion-remder/releases/download/keripik-full-Video-run-2/keripik-george-crum-full-Video.mp4`**
  (run #1 `keripik-full-Video-run-1` = versi sebelum revisi QA; run #2 = versi ACC user.)

## 10 lokasi (max 2 beat per lokasi)
| lok | sumber | beat |
|-----|--------|------|
| talenan-pisau | GLB 04 | hook, slice |
| moons-lake-house | GLB 01 | place |
| ruang-makan-klasik | GLB 02 | order, hit |
| meja-tamu (prosedural) | — | thick, crunch |
| pintu-dapur (prosedural) | — | return, reject |
| dapur-restoran-1853 | GLB 03 | second, mad |
| celah-pintu (prosedural) | — | shock |
| wajan-minyak-garam | GLB 05 | fry, dare |
| lorong-supermarket | GLB 06 | boom |
| panggung-keripik-raksasa | GLB 07 | end |

## Anti-monoton
- Setiap lokasi dibuka **WS/EWS atau key prop** (papan nama, meja, wajan, rak, tas) sebelum dolly/arc ke karakter.
- Key prop = ±40 % keyframe (papan, piring tebal, mangkuk, talenan, wajan, piring putih, KREK!, bintang, gunung keripik).
- Variasi: arc, dolly, pan, pullpush (reject), whip (hook & shock), crane-down (place), top-down ECU (slice),
  low-angle CU + KICK (mad), slow pull-back `push 0.84` (end).
- Ekspresi puncak (`rage`, `shock`, `grin`, bintang) selalu di CU/MCU pada kata puncak.

## Pelajaran GLB + `<ThreeCanvas>` (dipakai ulang dari kfc)
`<ThreeCanvas>` merender dengan `frameloop="never"` dan tidak menggambar ulang saat model mount telat
(remotion < 4.0.550). Solusi: parse 7 GLB di **level komposisi** (`assets.ts`), tahan frame dengan
`delayRender()` sampai siap, lepas setelah state commit; di dalam canvas hanya baca cache `getEnv(loc)`
sinkron (lihat `src/Root.tsx`).

## Catatan teknis
- `SOLIDS = []` (10 lokasi dirender di origin) — kelas bug "karakter berdiri di dalam prop" **tidak
  terjaring gate**; wajib inspeksi 16 still + QA.
- `LAMPS`/`shafts` toko di `Video.tsx` digate ke `st.extra.includes('lamps')` — keripik tidak memakainya,
  sehingga tidak ada bola cahaya melayang di set GLB.
- Total frame: `ceil(VOICE_END*30)` = **3225**; + outro Zmotion ≈ 112 s final.
- Setelah ganti bahasa/timing: remap semua `W()`/`T()` (lihat CATATAN-BIKIN-SHORT §8).

## Audit QA (ronde preview)
- **Preview v1 (run 48935577644)** diinspeksi 16 still. Ditemukan & diperbaiki:
  1. `return`, `reject`, `shock` kosong — kamera mundur melewati dinding yang ditaruh di sisi kamera
     (set prosedural) → dinding menutup subjek. Fix: buang dinding sisi-kamera, pindah backdrop ke belakang subjek.
  2. Badan pelanggan tertutup sandaran kursi (kamera di sisi depan) → putar kursi `ry=0` (sandaran di sisi jauh).
  3. `mad` garis kemarahan 3D tampak seperti batang merah nyasar di tepi → ganti jadi billboard `AngerBurst`.
  4. `hook` kamera terlalu rendah (meja menutupi George) → naikkan `el` ke 14.
  5. `end` pull-back terlalu jauh (George mungil) → `push` 0.84 → 0.90.
- **Preview v2 (run 48937056323)** — semua beat berisi; masih: badannya muncul, tapi `shock` kacau (pintu split
  memotong dua karakter + "bintang" tampil X), piring tebal belum terlihat, hook masih ramai.
  Fix: redesign `CelahSet` (ruang hangat + pintu terbuka, tanpa daun split), `HappyStars` → sprite bintang
  billboard, piring/mangkuk ke foreground, hook fokus ke prop (piring/mangkuk), `mad` MCU.
- **Preview v3 (run 48937999074)** — final diinspeksi: 16 beat terbaca, `shock` = pelanggan berbinar + bintang,
  hook = keripik tebal, `return`/`reject` ada pelayan+pintu. Siap ACC.
