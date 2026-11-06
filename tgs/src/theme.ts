/**
 * theme.ts — Token visual & durasi scene presisi
 * Judul: Apa yang Sebenarnya Terjadi Saat Kamu Membuka Website?
 * Durasi disinkronkan tepat ke ElevenLabs VO Bagas: 116.43s (3495 frames @ 30fps)
 */

export const CANVAS = {
  width: 1080,
  height: 1920,
  fps: 30,
  totalFrames: 3495,
} as const;

export const DURATIONS = {
  scene0Intro: 310,       // 00.00s - 10.33s (10.3s) Salam + Tugas Angga Dwi Arjuna 12P1B + Judul
  scene1Hook: 337,        // 10.33s - 21.57s (11.2s) Hook: Ketik URL, Enter, Zoom Layar
  scene2Dns: 427,         // 21.57s - 35.80s (14.2s) DNS: Domain -> IP Address Resolver
  scene2Hubungan: 427,    // Alias
  scene3Request: 424,     // 35.80s - 49.93s (14.1s) HTTP / HTTPS Request + TLS Enkripsi
  scene3Sintaks: 424,     // Alias
  scene4Server: 430,      // 49.93s - 64.27s (14.3s) Server Processing + Backend Logic + Database
  scene4Library: 430,     // Alias
  scene5Response: 357,    // 64.27s - 76.17s (11.9s) HTTP Response (HTML, CSS, JS, Media)
  scene5Data: 357,        // Alias
  scene6Rendering: 501,   // 76.17s - 92.87s (16.7s) Browser Rendering: DOM, CSSOM, Interactive
  scene6Perf: 501,        // Alias
  scene7BigPicture: 382,  // 92.87s - 105.60s (12.7s) Big Picture Full Flow Diagram
  scene7Summary: 382,     // Alias
  scene8Outro: 327,       // 105.60s - 116.50s (10.9s) TechLearn Outro & Penutup
} as const;

export const COLORS = {
  bg: "#070B24",
  card: "#121A44",
  card2: "#1B285E",
  stroke: "#3D4DB5",
  strokeActive: "#5D6FD6",
  muted: "#8A90B8",
  textMuted: "#8A90B8",
  track: "#2A357F",
  lime: "#D7FF3E",        // Highlight / Aksen tajam
  blue: "#2E3BFF",        // Biru aksi
  cyan: "#00E5FF",        // Neon cyan
  yellow: "#FFD600",      // Kuning aksen
  orange: "#FF6D00",      // Oranye HTML / status
  purple: "#7C4DFF",      // TLS / Enkripsi
  green: "#00E676",       // 200 OK / Berhasil
  ink: "#0A0F1E",         // Teks gelap di atas lime
  white: "#FFFFFF",       // Teks putih
  codeBg: "#0B102B",
} as const;

export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));

export const expoOut = (t: number): number => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

export const backOut = (t: number, c = 1.70158): number => {
  const d = c + 1;
  return d * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2) + 1;
};
