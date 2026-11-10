/**
 * Token visual + potongan waktu untuk video soal lingkaran (No.15).
 * Semua angka koordinat memakai satuan "unit koordinat" yang sama dengan
 * sumbu X / Y pada bidang koordinat 3D.
 */

export const VIDEO = {
  width: 1080,
  height: 1920,
  fps: 30,
  durationInFrames: 1200,
} as const;

/** Batas scene (total 1200 frame). */
export const SCENES = {
  s1: {start: 0, duration: 150},
  s2: {start: 150, duration: 210},
  s3: {start: 360, duration: 210},
  s4: {start: 570, duration: 210},
  s5: {start: 780, duration: 240},
  s6: {start: 1020, duration: 180},
} as const;

export const C = {
  ink: "#0B1B36",
  inkSoft: "#4A5A78",
  inkMute: "#8494B2",
  blue: "#2563EB",
  blueSoft: "#E3EDFF",
  teal: "#0D9488",
  tealSoft: "#DDF5F1",
  amber: "#EA8C00",
  amberSoft: "#FFF1D6",
  violet: "#7C3AED",
  violetSoft: "#EFE8FF",
  green: "#15803D",
  greenSoft: "#DCFCE7",
  red: "#C62828",
  redSoft: "#FDE7E7",
  grid: "#C9D6EA",
  gridMajor: "#A6B8D6",
  white: "#FFFFFF",
  border: "#DCE5F2",
  panel: "#FFFFFF",
  planeBg: "#F4F8FF",
} as const;

/** Data soal (dipakai ulang di teks & scene 3D). */
export const MATH = {
  center: {x: 4, y: -3},
  radiusOld: 4,
  radiusNew: 8,
  tangent: {x: 0, y: -3},
  options: [
    {key: "A", text: "x² + y² − 8x + 6y + 9 = 0"},
    {key: "B", text: "x² + y² − 8x + 6y − 39 = 0"},
    {key: "C", text: "x² + y² + 8x − 6y + 9 = 0"},
    {key: "D", text: "x² + y² − 8x + 6y + 25 = 0"},
    {key: "E", text: "x² + y² + 8x − 6y − 39 = 0"},
  ],
} as const;
