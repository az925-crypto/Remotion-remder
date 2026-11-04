/**
 * Catchphrase.tsx — "MUSTAHIL? Kita coba dulu."
 *
 * Catchphrase khas, SUDAH DI-ACC (preview v3, 24 Okt 2026). Komponen ini adalah
 * sumber kebenaran: hasilnya harus selalu sama. Spesifikasi lengkap dan aturan
 * penyambung naskah ada di `CATCHPHRASE.md`.
 *
 * Aturan keras (agent-guide Section 0 dan 8, THEME.md):
 *  - Semua gerak = fungsi murni dari `frame` (tanpa state, tanpa CSS transition/animation).
 *  - Tanpa glow, tanpa blur, tanpa `Math.random()`.
 *  - Kamera hanya bergerak untuk mempertegas poin: shake saat gembok mengunci,
 *    zoom ke gembok sebagai perpindahan scene, push-in pelan sebagai penutup.
 *  - Gembok digambar dari POLYGON TERISI (bukan path garis + arc). Jangan diubah
 *    jadi stroke path: di preview pertama kait gembok tidak tampil dengan cara itu.
 *  - Scene 1 dan scene 2 dirender terpisah (kondisional), tidak ada elemen bocor.
 *
 * Geometri memakai viewBox 360x640 yang diskalakan 1.6x ke kanvas 576x1024
 * (sama dengan preview yang di-ACC). Ubah angka di sini = mengubah hasil akhir.
 *
 * Dependensi: remotion, @remotion/google-fonts
 *   npm i @remotion/google-fonts   (versi sama dengan paket remotion lain)
 */
import React from "react";
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from "remotion";
import {loadFont as loadArchivoBlack} from "@remotion/google-fonts/ArchivoBlack";
import {loadFont as loadInstrumentSerif} from "@remotion/google-fonts/InstrumentSerif";

const {fontFamily: FONT_HEAD} = loadArchivoBlack();
const {fontFamily: FONT_SERIF} = loadInstrumentSerif("italic");

/* ------------------------------------------------------------------ */
/* Konstanta publik (dipakai Root.tsx dan naskah)                       */
/* ------------------------------------------------------------------ */

export const CATCHPHRASE_TEXT = {
  line1: "MUSTAHIL?",
  line2: "Kita coba dulu.",
} as const;

export const CATCHPHRASE_FPS = 30;
export const CATCHPHRASE_FRAMES = 120; // 4.0 detik pada 30fps
export const CATCHPHRASE_WIDTH = 576;
export const CATCHPHRASE_HEIGHT = 1024;

/* ------------------------------------------------------------------ */
/* Token tema (THEME.md) — jangan improvisasi                           */
/* ------------------------------------------------------------------ */

const C = {
  bg: "#070B24",
  card: "#1E2670",
  card2: "#232E7A",
  stroke: "#3D4DB5",
  lime: "#D7FF3E",
  blue: "#2E3BFF",
  ink: "#0A0F1E",
  white: "#FFFFFF",
} as const;

/* ------------------------------------------------------------------ */
/* Timeline (detik). Scene 2 memakai waktu lokal t2 = t - SCENE2_START  */
/* ------------------------------------------------------------------ */

const TL = {
  // scene 1 — dinding + gembok
  silhouette: 0.0,
  silhouetteDur: 0.25,
  path: 0.15,
  pathDur: 0.2,
  rows: 0.05, // mulai baris bata pertama
  rowStep: 0.06, // jeda antar baris
  brickStep: 0.02, // jeda antar bata dalam baris
  brickDur: 0.28,
  qbox: 0.5,
  qboxDur: 0.22,
  drop: 0.45, // gembok jatuh
  dropDur: 0.25,
  snap: 0.7, // kait mengunci (momen dampak)
  snapDur: 0.06,
  shake: 0.7, // shake kamera, hanya di momen dampak
  shakeDur: 0.2,
  h1: 0.7, // "MUSTAHIL?" pop, bareng klik gembok
  h1Dur: 0.3,
  zoom: 1.55, // zoom ke gembok = perpindahan ke scene 2
  zoomDur: 0.45,
  // scene 2 — kunci membuka gembok (waktu lokal)
  keyIn: 0.05,
  keyInDur: 0.3,
  keyTurn: 0.4,
  keyTurnDur: 0.22,
  click: 0.62, // lubang kunci jadi lime, kait terangkat, baris 2 muncul
  lift: 0.62,
  liftDur: 0.14,
  swing: 0.66,
  swingDur: 0.26,
  h2: 0.62,
  h2Dur: 0.33,
  push: 1.6, // push-in pelan sebagai penutup
  pushDur: 0.35,
} as const;

const SCENE2_START = TL.zoom + TL.zoomDur; // 2.0 detik

/* ------------------------------------------------------------------ */
/* Geometri (satuan viewBox 360x640)                                    */
/* ------------------------------------------------------------------ */

const LOCK1 = {x: 244, y: 392, scale: 0.42}; // gembok di dinding
const LOCK2 = {x: 180, y: 405}; // close-up scene 2 (skala 1)
const KZ = 1 / LOCK1.scale; // zoom scene 1 sampai gembok berukuran sama dengan scene 2
const QBOX = {x: 244, y: 272};
const LOCK_STROKE = 5.4; // px layar, sama di kedua scene supaya tidak melompat saat cut
const SCREWS: ReadonlyArray<readonly [number, number]> = [
  [-88, -62],
  [88, -62],
  [-88, 62],
  [88, 62],
];

/* ------------------------------------------------------------------ */
/* Helper easing                                                        */
/* ------------------------------------------------------------------ */

type Ease = (x: number) => number;
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const eo: Ease = (x) => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * x)); // expo.out
const bo: Ease = (x) => {
  const c = 1.70158;
  const d = c + 1;
  return 1 + d * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); // back.out
};
const io: Ease = (x) =>
  x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; // cubic in-out
const p = (t: number, start: number, dur: number, ease: Ease = eo) =>
  ease(clamp((t - start) / dur));

/* ------------------------------------------------------------------ */
/* Kait gembok: polygon terisi (outline putih + inti biru)              */
/* ------------------------------------------------------------------ */

const shacklePoints = (h: number): string => {
  const N = 20;
  const Ro = 58 + h;
  const Ri = 58 - h;
  const pts: Array<[number, number]> = [
    [-Ro, -60],
    [-Ro, -118],
  ];
  for (let i = 1; i < N; i++) {
    const a = Math.PI + (Math.PI * i) / N;
    pts.push([Ro * Math.cos(a), -118 + Ro * Math.sin(a)]);
  }
  pts.push([Ro, -118], [Ro, -60], [Ri, -60], [Ri, -118]);
  for (let i = N - 1; i >= 1; i--) {
    const a = Math.PI + (Math.PI * i) / N;
    pts.push([Ri * Math.cos(a), -118 + Ri * Math.sin(a)]);
  }
  pts.push([-Ri, -118], [-Ri, -60]);
  return pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
};

const SHACKLE_OUTER = shacklePoints(11);
const SHACKLE_INNER = shacklePoints(7);

/** Gembok biru. Titik asal (0,0) = pusat lubang kunci. Badan 200x150. */
const Lock: React.FC<{shackleTransform: string; keyholeFill: string}> = ({
  shackleTransform,
  keyholeFill,
}) => (
  <g>
    <g transform={shackleTransform}>
      <polygon points={SHACKLE_OUTER} fill={C.white} />
      <polygon points={SHACKLE_INNER} fill={C.blue} />
    </g>
    <rect
      x={-100}
      y={-75}
      width={200}
      height={150}
      rx={18}
      fill={C.blue}
      stroke={C.white}
      strokeWidth={LOCK_STROKE}
      vectorEffect="non-scaling-stroke"
    />
    <rect
      x={-80}
      y={-57}
      width={160}
      height={114}
      rx={10}
      fill="none"
      stroke={C.white}
      strokeOpacity={0.3}
      strokeWidth={3}
      vectorEffect="non-scaling-stroke"
    />
    {SCREWS.map(([x, y]) => (
      <circle key={`${x}_${y}`} cx={x} cy={y} r={4} fill={C.white} fillOpacity={0.6} />
    ))}
    <g fill={keyholeFill}>
      <circle cx={0} cy={0} r={12} />
      <path d="M -7 6 H 7 L 11 40 H -11 Z" />
    </g>
  </g>
);

/* ------------------------------------------------------------------ */
/* Komponen utama                                                       */
/* ------------------------------------------------------------------ */

export const Catchphrase: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const t2 = t - SCENE2_START;

  // Kamera: zoom ke gembok (scene 1), push-in penutup (scene 2)
  const ze = p(t, TL.zoom, TL.zoomDur, io);
  const zk = 1 + (KZ - 1) * ze;
  const ps = t2 > TL.push ? 1 + 0.08 * io(clamp((t2 - TL.push) / TL.pushDur)) : 1;
  const K = t < SCENE2_START ? zk : KZ * ps;

  // Shake kecil hanya di momen dampak (gembok mengunci)
  let sx = 0;
  let sy = 0;
  const sk = t - TL.shake;
  if (sk > 0 && sk < TL.shakeDur) {
    const a = 3.5 * (1 - sk / TL.shakeDur);
    sx = Math.sin(sk * 95) * a;
    sy = Math.cos(sk * 120) * a * 0.6;
  }

  const camX = LOCK1.x + (LOCK2.x - LOCK1.x) * ze;
  const camY = LOCK1.y + (LOCK2.y - LOCK1.y) * ze;

  // Grid latar bergerak 0.3x kamera
  const gridScale = 1 + 0.3 * (K - 1);
  const gridTransform = `translate(${-0.3 * sx} ${-0.3 * sy}) translate(180 320) scale(${gridScale}) translate(-180 -320)`;

  // Scene 1
  const fadeF1 = 1 - clamp((ze - 0.3) / 0.5); // sekeliling memudar saat zoom, gembok tetap
  const silIn = p(t, TL.silhouette, TL.silhouetteDur);
  const pathX2 = 80 + 66 * p(t, TL.path, TL.pathDur, io);
  const qPop = p(t, TL.qbox, TL.qboxDur, bo);
  const drop = p(t, TL.drop, TL.dropDur);
  const snap = p(t, TL.snap, TL.snapDur);
  const h1Pop = p(t, TL.h1, TL.h1Dur, bo);

  // Scene 2
  const keyIn = p(t2, TL.keyIn, TL.keyInDur);
  const keyAngle = 90 * io(clamp((t2 - TL.keyTurn) / TL.keyTurnDur));
  const lift = p(t2, TL.lift, TL.liftDur);
  const swing = p(t2, TL.swing, TL.swingDur);
  const h2 = p(t2, TL.h2, TL.h2Dur);

  return (
    <AbsoluteFill style={{backgroundColor: C.bg}}>
      <svg
        width={576}
        height={1024}
        viewBox="0 0 360 640"
        style={{display: "block"}}
      >
        <defs>
          <pattern
            id="cp-grid"
            width={24}
            height={24}
            patternUnits="userSpaceOnUse"
            patternTransform={gridTransform}
          >
            <path d="M24 0H0V24" fill="none" stroke="#FFFFFF" strokeOpacity={0.06} strokeWidth={1} />
          </pattern>
          <radialGradient id="cp-vignette" cx="50%" cy="50%" r="75%">
            <stop offset={0.55} stopColor="#000000" stopOpacity={0} />
            <stop offset={1} stopColor="#000000" stopOpacity={0.6} />
          </radialGradient>
        </defs>

        <rect width={360} height={640} fill={C.bg} />
        <rect width={360} height={640} fill="url(#cp-grid)" />
        <rect width={360} height={640} fill="url(#cp-vignette)" />

        {/* ===================== SCENE 1 ===================== */}
        {t < SCENE2_START && (
          <g
            transform={`translate(${camX + sx} ${camY + sy}) scale(${zk}) translate(${-LOCK1.x} ${-LOCK1.y})`}
          >
            <g opacity={fadeF1}>
              {/* decor (diam) */}
              <path d="M34 24l2.4 7.6L44 34l-7.6 2.4L34 44l-2.4-7.6L24 34l7.6-2.4z" fill={C.white} />
              <circle cx={326} cy={40} r={5} fill={C.lime} />
              <rect x={36} y={592} width={30} height={10} rx={3} fill={C.blue} />

              {/* tanah + jalur putus-putus yang buntu di kaki dinding */}
              <line x1={16} y1={521} x2={344} y2={521} stroke={C.stroke} strokeWidth={2} />
              <line
                x1={80}
                y1={512}
                x2={pathX2}
                y2={512}
                stroke={C.stroke}
                strokeWidth={3}
                strokeDasharray="7 6"
                strokeLinecap="round"
              />

              {/* dinding bata: 5 baris x 4 kolom, naik baris demi baris */}
              {Array.from({length: 5}).map((_, r) =>
                Array.from({length: 4}).map((__, c) => {
                  const q = p(t, TL.rows + r * TL.rowStep + c * TL.brickStep, TL.brickDur);
                  return (
                    <rect
                      key={`${r}-${c}`}
                      x={150 + c * 48}
                      y={466 - r * 58}
                      width={44}
                      height={54}
                      rx={8}
                      fill={r % 2 ? C.card2 : C.card}
                      stroke={C.stroke}
                      strokeWidth={1.5}
                      opacity={q}
                      transform={`translate(0 ${46 * (1 - q)})`}
                    />
                  );
                }),
              )}

              {/* siluet biru tanpa wajah */}
              <g opacity={silIn} transform={`translate(${-70 * (1 - silIn)} 0)`}>
                <rect x={42} y={470} width={28} height={50} rx={14} fill={C.blue} stroke={C.white} strokeWidth={3} />
                <circle cx={56} cy={454} r={12} fill={C.blue} stroke={C.white} strokeWidth={3} />
              </g>

              {/* kotak "?" di atas gembok */}
              <g
                opacity={clamp((t - TL.qbox) / 0.1)}
                transform={`translate(${QBOX.x} ${QBOX.y}) scale(${Math.max(qPop, 0.001)})`}
              >
                <rect x={-26} y={-26} width={52} height={52} rx={10} fill={C.ink} stroke={C.white} strokeWidth={2.5} />
                <text x={0} y={13} textAnchor="middle" fontSize={36} fill={C.lime} fontFamily={FONT_HEAD}>
                  ?
                </text>
              </g>
            </g>

            {/* gembok di dinding: jatuh lalu kait mengunci */}
            <g
              opacity={t >= TL.drop ? 1 : 0}
              transform={`translate(${LOCK1.x} ${LOCK1.y - 110 * (1 - drop)}) scale(${LOCK1.scale})`}
            >
              <Lock shackleTransform={`translate(0 ${-28 * (1 - snap)})`} keyholeFill={C.ink} />
            </g>
          </g>
        )}

        {/* ===================== SCENE 2 ===================== */}
        {t >= SCENE2_START && (
          <g transform={`translate(180 405) scale(${ps}) translate(-180 -405)`}>
            {/* decor (diam) */}
            <path d="M326 24l2.4 7.6L336 34l-7.6 2.4L326 44l-2.4-7.6L316 34l7.6-2.4z" fill={C.white} />
            <circle cx={34} cy={604} r={5} fill={C.lime} />
            <rect x={294} y={596} width={30} height={10} rx={3} fill={C.blue} />

            {/* close-up gembok: lubang kunci jadi lime saat klik, kait terangkat lalu terbuka */}
            <g transform={`translate(${LOCK2.x} ${LOCK2.y})`}>
              <Lock
                shackleTransform={`translate(0 ${-22 * lift}) rotate(${-35 * swing} -58 -75)`}
                keyholeFill={t2 >= TL.click ? C.lime : C.ink}
              />
            </g>

            {/* kunci lime: meluncur dari kanan, masuk, lalu berputar 90 derajat */}
            <g
              transform={`translate(${LOCK2.x} ${LOCK2.y}) translate(${260 * (1 - keyIn)} 0) rotate(${keyAngle})`}
            >
              <rect x={44} y={6} width={9} height={14} rx={2} fill={C.lime} stroke={C.white} strokeWidth={3} />
              <rect x={62} y={6} width={9} height={10} rx={2} fill={C.lime} stroke={C.white} strokeWidth={3} />
              <rect x={4} y={-8} width={96} height={16} rx={4} fill={C.lime} stroke={C.white} strokeWidth={3} />
              <circle cx={124} cy={0} r={22} fill={C.lime} stroke={C.white} strokeWidth={3} />
              <circle cx={124} cy={0} r={8} fill={C.ink} />
            </g>
          </g>
        )}

        {/* ===================== HEADLINE (hud, tidak ikut kamera) ===================== */}
        <text
          x={180}
          y={104}
          textAnchor="middle"
          fontSize={44}
          fill={C.white}
          fontFamily={FONT_HEAD}
          opacity={clamp((t - TL.h1) / 0.1)}
          transform={`translate(180 104) scale(${Math.max(h1Pop, 0.01)}) translate(-180 -104)`}
        >
          {CATCHPHRASE_TEXT.line1}
        </text>
        <text
          x={180}
          y={152}
          textAnchor="middle"
          fontSize={42}
          fontStyle="italic"
          fill={C.lime}
          fontFamily={FONT_SERIF}
          opacity={h2}
          transform={`translate(0 ${16 * (1 - h2)})`}
        >
          {CATCHPHRASE_TEXT.line2}
        </text>
      </svg>
    </AbsoluteFill>
  );
};
