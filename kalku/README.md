# Tutorial Kalkulator Interaktif — Python + Textual di Termux

Video tutorial 1920×1080 / 30 fps, dibangun dengan Remotion. Seluruh animasi
deterministik (berbasis frame), tanpa TTS: narasi memakai rekaman suara pemilik
proyek apa adanya, dengan dua jeda senyap 4 detik yang tercatat di
`src/data/cues.json`.

Render final dijalankan di GitHub Actions. Hasilnya diunduh dari tab
**Artifacts** pada run workflow.

## Hasil

- `tutorial-kalkulator-<run>` (artifact) — video final, H.264 CRF 18 + AAC
- `src/data/cues.json` — cue sheet: chunk ketikan, aksi, overlay, audio, silence
- `out/laporan.md` — laporan produksi dan verifikasi (diperbarui setelah render)

## GitHub Actions

Workflow: `.github/workflows/render-video.yml` (`workflow_dispatch`)

1. **check** — `npm ci`, `npm run verify`, lalu render 2 still (intro + demo).
   Still disimpan sebagai artifact `check-stills-<run>`.
2. **render** — hanya saat `mode=render`. Empat job paralel merender
   `--frames=0-4997`, `4998-9995`, `9996-14993`, `14994-19991` tanpa audio.
3. **finalize** — menggabungkan chunk, menyusun audio dari rekaman asli
   (`scripts/build_audio.py`), mux, lalu memeriksa hasil dengan
   `scripts/check_final.py`. Artifact: `tutorial-kalkulator-<run>`.

Menjalankan dari CLI:

```bash
gh workflow run render-video.yml -f mode=check
gh workflow run render-video.yml -f mode=render
gh run list --workflow=render-video.yml
gh run watch <run-id> --exit-status
gh run download <run-id> -n tutorial-kalkulator-<run-number>
```

## Perintah lokal

```bash
npm ci               # pasang dependensi dari package-lock.json
npm run dev          # Remotion Studio
npm run verify       # cek source, typo, timeline, audio, overlay, demo + tsc
npm run render:stills   # still QA saja (out/stills)
python3 scripts/build_cues.py  # regenerasi cue dari public/voice + ffprobe
python3 scripts/build_audio.py # susun out/audio.m4a dari out/cues.json
```

`scripts/render.sh`, `capture_player.mjs`, `render_demo.mjs`, dan
`splice_demo.py` adalah pipeline capture lama (real-time + render ulang
demo/intro) yang dipakai sebelum pindah ke GitHub Actions. Untuk render final
sekarang pakai workflow di atas.

## Struktur

- `src/timeline.ts` — simulasi buffer nano, event ketikan, typo, `stateAt()`
- `src/data/kalkulator.py.txt` — source Lampiran A (211 baris + newline)
- `src/data/source.json` — source yang sama untuk komponen
- `src/data/cues.json` — cue hasil `build_cues.py`
- `src/data/phone-seq.json` — urutan tekanan tombol demo (hasil port logika)
- `src/logic/calc.mjs` — port kalkulator Python; sumber angka demo
- `src/components/` — Intro, Terminal, Nano, PhoneDemo, Popups, Outro, Chrome
- `src/Root.tsx` — komposisi utama + komposisi preview
- `scripts/verify.mjs` — suite verifikasi
- `scripts/check_final.py` — pemeriksaan durasi/frame/audio hasil mux
- `scripts/build_audio.py` — menyusun narasi dari rekaman asli
- `scripts/render.sh` — pipeline capture lama (tidak dipakai CI)

## Aturan yang dijaga

- Buffer akhir identik byte-per-byte dengan source; 14 typo hanya di chunk
  `natural`, terlihat minimal 17 frame, dan sudah diperbaiki sebelum Enter.
- Tidak ada `Math.random`, `Date.now`, atau CSS transition/animation.
- Maksimal satu popup aktif; total popup 20,3% dari durasi (batas 25%).
- Tidak ada audio TTS; urutan audio mengikuti `AUDIO_ORDER` di
  `scripts/build_cues.py`, bukan urutan nama file.
- Video dirender tanpa audio, lalu audio asli dimux terpisah agar hasil
  deterministik dan tidak bergantung pada decoder AAC di Chromium.
