/**
 * Theme & Canvas Configuration
 * TechLearn: Kenapa Python Menjadi Bahasa Favorit dalam Pengembangan AI?
 * Format: 9:16 Portrait (1080 x 1920, 30 FPS)
 * Durasi disinkronkan presisi dengan ElevenLabs Voice: 117.7s (~3540 frames)
 */

export const CANVAS = {
  width: 1080,
  height: 1920,
  fps: 30,
  totalFrames: 3540, // 118s (Audio: 117.7s)
} as const;

export const DURATIONS = {
  scene0Intro: 210,       // 0.0s - 7.0s (7s)
  scene1Hook: 300,        // 7.0s - 17.0s (10s)
  scene2Hubungan: 435,    // 17.0s - 31.5s (14.5s)
  scene3Sintaks: 570,     // 31.5s - 50.5s (19.0s)
  scene4Library: 510,     // 50.5s - 67.5s (17.0s)
  scene5Data: 480,        // 67.5s - 83.5s (16.0s)
  scene6Perf: 510,        // 83.5s - 100.5s (17.0s)
  scene7Summary: 300,     // 100.5s - 110.5s (10.0s)
  scene8Outro: 225,       // 110.5s - 118.0s (7.5s)
} as const;

export const COLORS = {
  bg: "#060919",
  bgSecondary: "#0B1026",
  bgCard: "rgba(13, 20, 48, 0.88)",
  bgCardSolid: "#0D1430",
  borderCard: "rgba(41, 121, 255, 0.35)",
  borderBright: "rgba(0, 229, 255, 0.7)",
  
  blue: "#2979FF",        // Electric Blue (Accent Utama)
  cyan: "#00E5FF",        // Neon Cyan (Sekunder)
  yellow: "#FFD600",      // Warm Yellow (Highlight)
  orange: "#FF6D00",      // Orange Accent
  purple: "#7C4DFF",      // Deep Learning Accent
  green: "#00E676",       // Success / Matrix Green
  
  pythonBlue: "#306998",
  pythonYellow: "#FFD43B",
  
  white: "#FFFFFF",
  textMuted: "#94A3B8",
  textDim: "#64748B",
  codeBg: "#050814",
  
  glowCyan: "rgba(0, 229, 255, 0.35)",
  glowBlue: "rgba(41, 121, 255, 0.4)",
  glowYellow: "rgba(255, 214, 0, 0.35)",
} as const;

export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));

export const expoOut = (t: number): number => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

export const backOut = (t: number, c = 1.70158): number => {
  const d = c + 1;
  return 1 + d * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2);
};

export const easeInOut = (t: number): number =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
