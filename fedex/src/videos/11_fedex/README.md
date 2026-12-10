# 11_fedex — "One Night in Las Vegas" (3D shorts, 9:16)

Remotion + React Three Fiber short about the founding of FedEx (1973). 16 beats, one
continuous camera move per beat, Indonesian VO + burned-in captions, 1080×1920, 25 fps,
3105 frames (103.471 s). Look tier: **full**.

## Seven living environments

Every location is a full 3D world with its **own** floor / wall / palette (no shared carpet),
built in three depth layers (foreground / midground / background) so no beat reads as an
empty box, and grounded strictly (`y = surfaceTop + h/2 + 0.01`).

| loc | palet | beat(s) | ciri utama |
|---|---|---|---|
| `airport` | aspal + baja + FedEx purple/orange | 01 hook · 03 fleet · 12 monday · 16 end | hangar, menara ATC + radar berputar, 3 pesawat FedEx parkir + hero plane, lampu runway, truk tangki, tug + kargo, awan 3D melayang |
| `office` | kayu + krem + wainscot kayu | 02 dream · 04 burn · 05 zero | rak buku penuh binder, lemari arsip, jam dinding, kalender 1973, peta rute USA, grafik kas, meja + lampu bankir + telepon rotary, kursi |
| `bank` | marmer + kuningan | 06 | pintu brankas bundar + roda putar + engsel + indikator, pilar, lampu gantung, karpet, jam dinding, kotak deposit, tali antrean, teller desk, passbook $5.000 |
| `vegas` | aspal malam + neon | 08 | 6 fasad kasino + marquee bola lampu, neon **LAS VEGAS** raksasa, neon vertikal, palem, lampu jalan, 3 mobil retro (2 bergerak) |
| `casino` | karpet marun + kayu gelap + emas | 01 hook-part · 09 table · 10 bet · 11 win | 6 slot machine, 2 meja lain + kursi, tali beludru, bar + botol, sconce dinding, lampu gantung kuningan + spotlight lembut |
| `meeting` | karpet abu + kayu terang + kaca | 07 panic · 13 invest | kaca lantai-langit-langit, peta dunia berbingkai, credenza, kursi eksekutif, kota/landasan di balik kaca |
| `hq` | karpet biru gelap + neon | 14 boom · 15 empire | dinding kontrol (GLOBAL / RADAR / REVENUE), wordmark FedEx, cek $11.000.000 + hujan koin, globe + busur rute emas |

## Constraint yang dijaga (gate otomatis)

- **Anti void** — ruangan 30×32×9.5 dengan dinding belakang dipaku di `z=-12` dan lantai
  memanjang ke depan, sehingga kamera (~z +4…16) selalu di dalam; tak ada celah void.
- **Anti bola api** — lampu sorot lembut (`SpotLight` penumbra .85, angle .65, decay 2,
  `castShadow`), bloom rendah (intensity 0.24 / threshold 0.95), halo Fred = 0, ACES + exposure
  per-scene.
- **Grounding** — art dinding ditaruh di `z=-11.7` (di depan muka dinding `-11.8`); prop di
  atas permukaan memakai `y = top + h/2 + 0.01`.
- **Safe zone teks** — semua teks penting (invoice $24k, passbook $5k, LAS VEGAS, kartu A+10,
  chip, $27k, cek $11jt) ada di dalam 15–85% x dan 15–72% y.

## Prop kunci per adegan (dijaga gate + safe-zone)

| # | adegan | prop wajib |
|---|---|---|
| 05 | zero | faktur *JET FUEL INVOICE — $24,000 DUE MONDAY* di atas meja, teks utuh |
| 06 | bank | Fred panik + monitor **$5,000** di atas meja teller + pintu **VAULT** (satu frame medium-wide) |
| 08 | vegas | neon **LAS VEGAS** utuh (di gapura, bebas z-fight) + Fred jalan bawa koper **$5,000** |
| 10 | bet | 3 tumpuk chip (merah/emas/hitam) tumbuh 3 tahap + kartu A♠ / 10♦ |
| 11 | win | uang kertas hijau di kedua tangan + plakat **$27,000** melayang di atas kepala |
| 12 | monday | truk tangki + selang di awal → pesawat lepas landas (pitch 24°, naik 6 unit) |
| 13 | invest | 3 investor menghadap kamera sambil memegang koran/laporan |
| 14 | boom | cek **$11,000,000** di atas meja + jendela kaca dengan pesawat & truk FedEx di luar |
| 15 | empire | globe dengan peta bumi + busur rute oranye menempel di permukaan bola |

Ekor pesawat: decal "FedEx" dipusatkan & diperkecil (66% lebar fin) agar tidak terpotong jadi "Fe Ex".

## Perintah
```bash
cd fedex
npx tsc --noEmit -p src/videos/11_fedex/tsconfig.json                                   # typecheck
npx tsx --tsconfig src/videos/11_fedex/tsconfig.json src/engine/check/gates.ts          # hard gates
npx tsx --tsconfig src/videos/11_fedex/tsconfig.json src/videos/11_fedex/tools/check_safe.ts  # safe zone teks
```

Render hanya lewat GitHub Actions (`preview-fedex.yml` / `render-fedex.yml`, `--gl=swangle`) —
mesin lokal tak punya WebGL. Masih Full HD terbaru: `out/preview/` (lihat `index.html`).
