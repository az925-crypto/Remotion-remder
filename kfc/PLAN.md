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
- [x] GATES pass (`hard=0`) + key-order check pass
- [ ] Preview 16 still → QA → ACC user → render HD 8-shard + outro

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

## Catatan teknis
- Mobil tol layang pada beat `crash` = prop set (`OverpassCars`), bukan `st.cars` — checker FLOOR/LOGIC
  menganggap `st.cars` harus di y=0.
- Beat `no` = tiga cut; hanya owner pada cut itu yang tampil (mencegah OCCL/FGBLOCK antar owner).
- `SOLIDS` sengaja kosong: satu solid statis memicu CAMIN/OCCL palsu karena 9 lokasi dirender di origin.
