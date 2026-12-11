# EIFFEL — "Penjual Menara Eiffel" (Victor Lustig, 1925) — Rencana Produksi

Proyek: `/root/yt/Remotion-remder/eiffel/` · video id `11_eiffel`
Format: 9:16, 1080×1920 @ 30fps · 16 beat · audio master -14 LUFS + outro Zmotion.

## Pipeline status
- [x] `script.txt` (16 beat) — dari user
- [x] VO dinormalisasi → `public/eiffel/voice.wav` (-14.4 LUFS, 102.53s)
- [x] Referensi scene (10 set) → `refs/` (dari `eiffel-3d-all-scenes-v1.zip`)
- [x] `words.json` + `timeline.ts` — dibangun ulang dari `script.txt` asli + anchor silencedetect
      (`tools/build_words.py`), bukan ASR mentah (259 kata, 96 caption, 102.53s)
- [x] Port set 3D → `src/videos/11_eiffel/props.tsx` (10 set, gaya toon+ink kit)
- [x] `stage.ts` / `takes.ts` / `set.tsx` / `look.ts` / `solids.ts`
- [x] Audio master `public/eiffel/master.mp3` (VO + Charleston 1925 public domain + SFX, −14.5 LUFS)
- [x] Rombak round-2: kamera env-beat dilebarkan (WS/FS), semua diorama didandani
      (mesin cetak, lukisan+sconce suite, balai stasiun + papan GARE DE LYON, dermaga + van polisi,
      jendela malam + rak buku kantor)
- [x] ACC user (preview 16 still round-5, server inspeksi :8766)
- [x] Render HD 8-shard + outro Zmotion — run #48722900027 sukses; final 1080x1920@30fps, 107.05s (102.53 + 4.52 outro), audio stereo −14.5 LUFS
      → Release `eiffel-full-Video-run-1` / file `penjual-menara-eiffel-full-Video.mp4`

## Set 3D yang tersedia (referensi Three.js, origin 0,0,0)
| # | id | Isi utama | Mood |
|---|----|-----------|------|
| 1 | taman-eiffel | Champ de Mars, Menara Eiffel utuh, label "DIJUAL", 2 koper uang, bangku+lampu Paris | day |
| 2 | kafe-paris | Trotoar, fasad kafe Haussmann, meja marmer, koran "BIAYA MENARA EIFFEL TERLALU MAHAL" | day |
| 3 | ruang-percetakan | Ruang cetak palsu remang, meja cetak, lampu bankir hijau, surat palsu berkop, fasad Hotel de Crillon | night |
| 4 | suite-hotel | Karpet merah, lampu kristal, meja bundar mahoni + 7 kursi beludru, cetak biru "7.300 TON BESI", cek, uang | warm |
| 5 | bawah-menara | Pelataran batu di bawah 4 kaki besi Menara, pagar besi, low-angle | day |
| 6a | stasiun-malam | Peron batu, kanopi baja, gerbong kereta 1925 menyala, 2 koper | night |
| 6b | pelabuhan-kapal | Dermaga kayu, kapal uap, tangga naik, lampu sirene polisi merah-biru | night |
| 7 | kantor-poisson | Kantor eksekutif sunyi, meja mahoni, kursi kulit, telepon 1925 tak terangkat, jendela berbayang | night |
| B1 | airport-tarmac | Apron bandara malam, hanggar | night |
| B2 | kamar-3d | Kamar tidur modern (kurang cocok era 1925) | — |

## Pemetaan beat → set (USULAN, perlu konfirmasi user)
| beat | set | alasan |
|------|-----|--------|
| hook | taman-eiffel | Eiffel + tag "DIJUAL" + koper uang |
| paris | taman-eiffel | Victor tiba & menatap Menara |
| news | kafe-paris | koran di meja kafe (hero prop) |
| idea | kafe-paris | ide muncul |
| forge | ruang-percetakan | meja cetak + surat palsu + stempel |
| invite | suite-hotel | meja 7 kursi = 6 pengusaha + Lustig |
| pitch | suite-hotel | presentasi di meja rapat |
| scrap | suite-hotel | cetak biru "7.300 TON BESI" |
| tour | bawah-menara | berkeliling melihat langsung Menara |
| target | suite-hotel / kantor-poisson | cek "BANQUE DE PARIS" |
| bribe | suite-hotel | uang tunai suap |
| flee | stasiun-malam | kabur bawa koper |
| shame | kantor-poisson | telepon tak terangkat = tidak melapor |
| repeat | taman-eiffel | kembali jual Menara kedua kali |
| bust | pelabuhan-kapal | lampu sirene polisi merah-biru |
| end | taman-eiffel / bawah-menara | penutup reflektif |

Catatan: aturan kit "1 set ≤ 2 adegan" tidak bisa dipenuhi kalau semua adegan rapat hotel
(pitch/scrap/target/bribe) ditaruh di suite-hotel. Perlu keputusan user soal pemetaan final.
