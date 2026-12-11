# KFC / KOLONEL SANDERS — "1.009 Penolakan" — Rencana Produksi

Proyek: `/root/yt/Remotion-remder/kfc/` · video id `12_kfc`
Format: 9:16, 1080×1920 @ 30fps · 16 beat · 109.24s · audio master −14 LUFS + outro Zmotion.

## Pipeline status
- [x] `script.txt` (16 beat) — dari user; VO ElevenLabs dinormalisasi → `public/kfc/voice.wav` (−14.5 LUFS)
- [x] `words.json` + `timeline.ts` — beat boundary dipecahkan dengan least-squares kata/detik atas kandidat
      jeda `silencedetect` (`tools/build_words.py`), 277 kata, 107 caption, 3278 frame
- [x] 7 GLB env user (`public/kfc/env/*.glb`) dimuat via GLTFLoader + `delayRender`; material dikonversi
      ke `lookToon` (tekstur PNG tertanam dipertahankan)
- [x] 2 set prosedural tambahan: `DoorsSet` (deret pintu restoran) + `StageSet` (panggung koin emas)
- [x] Karakter baru `colonel` (jas putih, kacamata, goatee) + `cook` di engine `chars` & `chars_full`
- [x] `stage.ts` / `takes.ts` / `set.tsx` / `look.ts` / `solids.ts` · `tools/check_keys.ts` (urutan key)
- [x] Audio master `public/kfc/master.mp3` = VO + fiddle PD (Wikimedia: *Sallie Johnson & Billy in the
      Lowground*, public domain, voice-carve EQ) + SFX prosedural per beat → −14.4 LUFS
- [x] GATES pass (`hard=0`) + key-order check + `tools/check_frames.py` (frame preview wajib di dalam beat)
- [x] Preview iterasi: env GLB awalnya tidak tampil → akar masalah diriset (frameloop canvas) dan diperbaiki
      (preload di level komposisi + gate `src/Root.tsx`); anchor prop diambil dari geometri GLB
      (`/root/yt/tools/glb_probe.py`); kaca samping mobil opak → cutaway khusus lokasi parkiran
- [x] ACC user (16 still preview + audit QA subagent: cacat QA sudah diperbaiki — sleep, turn, yes, sell,
      check, count, hook; plus bug "kolonel berdiri di dalam podium" yang ketahuan dari inspeksi mata)
- [x] Render HD 8-shard + outro Zmotion + publish release — run **#48774140804** (semua 8 shard + merge success).
      Final: `kfc-kolonel-sanders-full-Video.mp4` · 1080×1920 @30fps · **113,75 s** (109,24 cerita + 4,51 outro)
      · h264 + AAC stereo 48 kHz · **−14,4 LUFS** · 73,5 MB → Release **`kfc-full-Video-run-1`**

## 9 lokasi (max 2 beat per lokasi)
| lok | sumber | beat |
|-----|--------|------|
| restoran-tutup | GLB 01 | hook, crash |
| rumah-sederhana | GLB 02 | check, choice |
| dapur-kecil | GLB 04 | recipe, pitch |
| jalan-raya-sedan | GLB 03 | road, end |
| mobil-malam-hujan | GLB 05 | sleep |
| restoran-1010 | GLB 06 | turn, yes |
| gerai-kfc-peta | GLB 07 | boom, empire |
| deret-pintu (prosedural) | — | no, count |
| panggung-koin (prosedural) | — | sell |

## Anti-monoton
- Setiap lokasi dibuka **WS/EWS atau key prop** sebelum mendekat ke karakter.
- Key prop (stamp DI TOLAK, bucket emas, cek $105, jacket, pressure cooker, toples 11 bumbu, counter
  penolakan, peta+sinar merah, papan 600+ CABANG, cek $2.000.000) = >35 % keyframe.
- Variasi sudut: low-angle heroik (sell/end), crane/dolly, whip pada 3 cut pintu, pullpush pada shock
  rasa di restoran ke-1010, slow pull-back hold 1.6 s di penutup.

## Pelajaran penting: GLB + `<ThreeCanvas>` (riset dokumentasi, bukan tebakan)
Dokumentasi `@remotion/three` (`/docs/three-canvas`, bagian *frameloop behavior during rendering*):
`<ThreeCanvas>` merender dengan `frameloop="never"` dan **hanya draw sekali per frame Remotion setelah
children commit**. Draw ulang otomatis saat scene berubah (mis. model mount setelah async load) baru ada
**sejak remotion v4.0.550** — sedangkan versi terbaru di npm sekarang adalah **4.0.549**. Akibatnya:

- `GLTFLoader` async **di dalam** canvas ⇒ model ter-load tapi **tidak pernah digambar** (frame sudah
  di-capture dari commit pertama). Inilah penyebab 16 still preview v1-v4 terlihat kosong.
- `delayRender()` di dalam root R3F (root React terpisah) bukan jalur resmi untuk menahan frame.

**Solusi yang dipakai** (`src/Root.tsx` + `src/videos/12_kfc/assets.ts`):
1. Semua 7 GLB diparse di **level komposisi** (root React Remotion), bukan di dalam canvas.
2. `WithAssets` menahan frame dengan `delayRender()` **saat render** dan melepasnya setelah state `ready`
   commit (pola resmi delayRender) — `<Video/>` tidak di-mount sebelum itu.
3. Di dalam canvas (`EnvNode`) hanya baca cache `getEnv(loc)` sinkron; clone untuk beat `empire` dibuat
   dengan `useMemo` dari instance yang sudah ada.

Berlaku untuk iterasi berikutnya: asset async yang harus tampil di dalam canvas lewat jalur ini, atau
upgrade ke remotion ≥ 4.0.550 lalu panggil `invalidate()` setelah model mount.

## Catatan teknis
- Mobil tol layang pada beat `crash` = prop set (`OverpassCars`), bukan `st.cars` — checker FLOOR/LOGIC
  menganggap `st.cars` harus di y=0.
- Beat `no` = tiga cut; hanya owner pada cut itu yang tampil (mencegah OCCL/FGBLOCK antar owner).
- `SOLIDS` sengaja kosong: satu solid statis memicu CAMIN/OCCL palsu karena 9 lokasi dirender di origin.

## Audit QA (subagent read-only) — ronde terakhir preview
Verdict awal **BELUM** dengan 5 cacat prioritas; semuanya sudah ditindaklanjuti:
1. `sleep` — Sanders tidak terbaca (kaca samping GLB opak) → kursi GLB dipakai (`y=0.62`), dua panel kaca
   samping di-cutaway (`assets.ts`), lampu kabin + mood 0.7.
2. `turn` — wajah terpotong & bintang terbaca "geometri nyasar" → push key diturunkan (1.12→1.0),
   bintang dijadikan bintang emas (dodeca kecil).
3. `yes` — jabat tangan tak terbaca → key jadi two-shot `[cook, colonel]` MS + posisi dirapatkan ke 0.95 m.
4. `sell` — cek $2.000.000 terpotong → CU→MS; **plus bug tambahan**: Kolonel berdiri di dalam podium sehingga
   kamera masuk badan podium → dia digeser ke samping podium, key az 24, podium dikecilkan.
5. `check` — ruang terasa kosong → key jadi grup `[colonel, cheque]` + koin sisa harta & lampu hangat.
Minor: `count` papan dinaikkan ke `y=5.25`; `hook` frame preview dipindah ke key stempel DITOLAK + mobil tua.

Catatan proses: kelas bug "karakter berdiri di dalam prop" **tidak terjaring gate** (SOLIDS sengaja kosong
karena 9 lokasi dirender di origin) — hanya ketahuan lewat inspeksi mata; karena itu inspeksi 16 still
per ronde wajib, bukan opsional.
