# ENV CONTRACT — 11_fedex (kalau lingkungan dibuat terpisah)

Project ini sudah memisahkan tiga hal:

| bagian | file | siapa yang urus |
|---|---|---|
| lingkungan / set 3D | `props.tsx` (komponen per lokasi) + `layout.ts` (anchor) | **kamu** |
| kamera per adegan | `takes.ts` | aku |
| orang + gaze | `stage.ts` | aku |

Jadi lingkungan bisa kamu bangun sendiri, lalu aku sesuaikan kamera & orang.

## 1. Bentuk komponen yang aku butuh

Satu komponen per lokasi, signature persis seperti sekarang:

```tsx
export const BankSet: React.FC<{m: FedexMats; f: number; shot?: string}> =
  ({m, f, shot}) => ( <group> ...isi lingkungan... </group> );
```

- Render di **origin lokal** (0,0,0). Repo sudah menggeser tiap lokasi lewat `LOC_CX` di `layout.ts`
  (`airport −360, office −240, bank −120, vegas 0, casino 120, meeting 240, hq 360`),
  jadi **jangan** hardcode posisi dunia.
- `f` = nomor frame (30 fps) kalau perlu animasi di dalam env.
- Boleh pakai three.js murni (bukan JSX/R3F): bikin `THREE.Group` di `useMemo`, render
  `<primitive object={g} />`. Kalau load GLB/GLTF, kabari — aku urus `delayRender/continueRender`.

## 2. Konvensi yang wajib dipatuhi (biar gate lolos)

- Satuan **meter**, `y = 0` = lantai, tinggi karakter ±1.7.
- **Grounding**: objek di atas permukaan → `y = top + h/2 + 0.01`.
- **Anti void**: ruangan harus menutup frustum 9:16 (praktiknya: ~30×32×9.5, dinding belakang
  di `z=-12`, lantai memanjang sampai `z≈+20` supaya kamera selalu di dalam).
- **Safe zone subtitle**: 22% bawah frame buat teks. Objek/teks penting jangan di bawah
  `y_NDC = −0.44`.
- **Palet per lokasi**: satu lantai + dinding per lokasi (jangan pakai karpet yang sama di mana-mana).
- 3 lapis kedalaman (foreground / midground / background) supaya tidak pernah jadi "kotak kosong".

## 3. Yang perlu kamu serahkan ke aku

Minimal **file komponennya**. Idealnya tambah **daftar anchor** dalam koordinat lokal:

```
nama        x      y     z     size (w,h,d)   catatan
floor       0      0     0     —              permukaan utama
desk       -0.6    0.82  3.9   3.4 0.1 1.7    atas meja
counter    -3.2    0.95  5.0   3.4 0.12 1.2    meja teller
vault       3.4    2.0  -3.2   3.6 4.0 0.6     pintu brankas
signMain    0      4.25  0.4   4.6 1.35 0.3    papan neon
door       14.6    1.3   6.0   1.5 2.6 0.16    pintu keluar
...
```

Daftar ini langsung aku pakai untuk:
- `layout.ts` (anchor),
- `takes.ts` (`PROPS` = kotak pembingkaian kamera, mis. `prop:vault`),
- `stage.ts` (di mana orang berdiri + arah pandang).

Kalau malas bikin daftar manual: kirim komponennya saja — aku baca kodenya dan ukur sendiri
titik-titik pentingnya.

## 4. Yang aku kerjakan setelah env masuk

1. Perbarui `layout.ts` (anchor/posisi) sesuai env baru.
2. Susun ulang `takes.ts` (subjek, ukuran shot, arah, pergerakan kamera per adegan).
3. Atur `stage.ts` (posisi Fred/investor/dealer + gaze + pose).
4. Jalankan `gates.ts`, `check_safe.ts`, `tsc` sampai PASS.
5. Render ulang lewat GitHub Actions, inspeksi, lapor.

## 5. Catatan

- 6 adegan yang sudah di-ACC secara layout & lighting (**01 hook, 02 dream, 03 fleet, 04 burn,
  09 table, 16 end**) tidak akan aku ubah set/kamera-nya — kecuali kamu memang mengganti
  lingkungan di dalamnya, baru aku re-tune seperlunya.
- Kalau kamu cuma ganti sebagian (mis. hanya kasino & bank), sisanya tetap.
