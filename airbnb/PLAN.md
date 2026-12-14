# AIRBNB — "Jualan Sereal $40" (Brian Chesky, Joe Gebbia, Nathan Blecharczyk, 2008) — Rencana Produksi

Proyek: `/root/yt/Remotion-remder/airbnb/` · video id `13_airbnb`
Format: 9:16, 1080×1920 @ 30fps · 16 beat · audio master −14 LUFS + outro Zmotion.

## Pipeline status
- [x] `script.txt` (16 beat) — dari user
- [x] VO ElevenLabs dinormalisasi → `public/airbnb/voice.wav` (**−14,22 LUFS**, TP −1,5, durasi **123,72 s**)
- [x] 7 GLB env user di `public/airbnb/env/*.glb` — lantai semua `min.y ≈ −0,20` → permukaan atas **y = 0,00** (aman)
- [x] Probe GLB disimpan: `refs/glb-probe.txt` + `refs/glb-README.txt`
- [ ] `words.json` + `timeline.ts` — `tools/build_words.py` (silencedetect) → `src/engine/tools/timeline.py`
- [ ] `stage.ts` / `takes.ts` / `props.tsx` / `set.tsx` / `look.ts` / `solids.ts`
- [ ] Preload GLB di level komposisi (`src/Root.tsx` gate `delayRender`, `assets.ts` cache) — pola `kfc/`
- [x] Audio master `public/airbnb/master.mp3` (192k stereo, **−14,5 LUFS**) — VO + BGM CC0 *"Loyalty Freak Music – Dance
      Robot ACTIVATE"* (Wikimedia Commons, CC-Zero, voice-carve EQ + ducking per beat) + SFX prosedural per beat
      (`tools/mix_audio.py`).
- [ ] `tools/check_keys.ts` + gates `hard=0` + `tsc --noEmit`
- [x] Preview 16 still → inspeksi mata + subagent QA (**16/16 PASS**) → ACC user
- [x] Render HD 8-shard + outro Zmotion + release — run `49235431748`; final 1080×1920@30fps, **128,23 s**
      (123,72 + 4,52 outro), h264 + AAC, 77,3 MB → Release **`airbnb-full-Video-run-1`**

## 7 lokasi (GLB user)
| # | loc id | file | bbox (size) | beat (usulan) |
|---|--------|------|-------------|---------------|
| 1 | `apartment` | airbnb-lokasi-01-apartemen-kasur-udara.glb | 9,62 × 4,43 × 7,81 | start, flop, debt, cash |
| 2 | `boardroom` | airbnb-lokasi-02-ruang-rapat-investor.glb | 11,50 × 4,80 × 9,50 | reject |
| 3 | `supermarket` | airbnb-lokasi-03-lorong-supermarket.glb | 12,00 × 5,44 × 15,00 | craft |
| 4 | `cerealfloor` | airbnb-lokasi-04-lantai-kotak-sereal.glb | 8,80 × 4,00 × 7,60 | glue, price |
| 5 | `campaign` | airbnb-lokasi-05-stand-jualan-pemilu.glb | 18,00 × 6,25 × 12,40 | idea, doubt |
| 6 | `newsroom` | airbnb-lokasi-06-studio-berita-koran.glb | 12,00 × 5,00 × 10,00 | boom |
| 7 | `yc` | airbnb-lokasi-07-yc-peta-dunia.glb | 12,50 × 5,00 × 10,00 | pitch, turn, quote, end |

> Catatan anti-monoton (`CATATAN-BIKIN-SHORT.md §4`): idealnya ≤ 2 adegan/lokasi. Dengan 16 beat
> dan 7 env, lokasi 1 (apartemen) & lokasi 7 (YC) dipakai 4×. Mitigasi: ubah **state** ruangan
> (apartemen polos → penuh kotak → terang), ganti sudut dramatis, dan taruh **prop hero** berbeda
> per beat; pertimbangkan 1–2 set/prop prosedural jika masih monoton.

## BRIEF VISUAL 16 ADEGAN (dari user)
1. **[hook]** Split dramatis: grafik aplikasi merah anjlok tajam ke angka nol di layar laptop vs kotak sereal warna-warni "$40" bersinar emas di atas meja.
2. **[start]** Ruang tamu apartemen sederhana: Brian, Joe, dan Nathan berdiri semangat di samping kasur tiup (airbed) dan laptop "AIRBED & BREAKFAST".
3. **[flop]** Layar komputer besar menampilkan website kosong "0 PENGGUNA"; orang-orang lewat menggelengkan kepala tidak mau masuk rumah orang asing.
4. **[debt]** Meja kerja gelap: tumpukan surat tagihan merah + puluhan kartu kredit menumpuk, meteran utang menyala merah "$30,000".
5. **[reject]** Ruang rapat investor modern: tiga investor berjas berdiri dingin menolak proposal lalu pergi; para pendiri lesu.
6. **[idea]** Jalanan kota ramai spanduk pemilu biru-merah; Brian & Joe menatap papan pemilu lalu lampu ide menyala di atas kepala!
7. **[craft]** Lorong supermarket terang: troli penuh kotak sereal murah, transisi ke layar desain kemasan sereal biru & merah.
8. **[glue]** Lantai apartemen malam diterangi lampu meja: ketiganya duduk bersila dikelilingi ratusan kotak kardus, melipat & mengelem pakai lem tembak.
9. **[price]** Close-up dua kotak sereal sejajar: "OBAMA O'S" (biru) & "CAP'N MCCAIN'S" (merah) dengan stiker harga besar "$40".
10. **[doubt]** Stand jualan kecil di trotoar ramai: pejalan kaki melihat harga "$40" lalu melongo & tertawa mengejek.
11. **[boom]** Kilatan kamera wartawan + halaman koran ("SEREAL PEMILU $40!"); antrean pembeli mengular panjang.
12. **[cash]** Apartemen kini terang: tumpukan uang tunai "$30,000" di atas meja; tagihan merah dicap hijau "LUNAS".
13. **[pitch]** Ruang wawancara minimalis Y Combinator: ketiganya duduk gugup berhadapan dengan Paul Graham bersedekap skeptis.
14. **[turn]** Close-up tangan Brian meletakkan "OBAMA O'S $40" ke tengah meja; Paul condong, matanya membesar tertarik!
15. **[quote]** Paul Graham tersenyum lebar, jempol, tanda tangan cek investasi; koin emas berjatuhan menyalakan logo Airbnb.
16. **[end]** Peta dunia penuh titik penginapan menyala dari berbagai benua; kotak sereal berubah jadi logo raksasa AIRBNB; slow pull-back + hold 0,5 s.

## Catatan teknis (GLB + `<ThreeCanvas>`)
Wajib ikuti pola terbukti `kfc/` (`CATATAN-BIKIN-SHORT.md §12`): parse SEMUA GLB di **level komposisi**
(`assets.ts` + gate `delayRender` di `src/Root.tsx`), konversi material ke `lookToon`, di dalam canvas
hanya baca cache sinkron `getEnv(loc)`. Kalau tidak, env tidak akan pernah digambar (frameloop `never`,
remotion v4.0.549 < 4.0.550). Anchor prop diambil dari `refs/glb-probe.txt` (posisi mesh bertekstur),
bukan tebakan. Sisipkan 1 still `probe` ber-HUD (dikecualikan dari contact sheet).
