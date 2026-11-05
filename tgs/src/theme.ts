/**
 * Theme & Canvas Configuration
 * TechLearn: Kenapa Python Menjadi Bahasa Favorit dalam Pengembangan AI?
 * Format: 9:16 Portrait (1080 x 1920, 30 FPS)
 */

export const CANVAS = {
  width: 1080,
  height: 1920,
  fps: 30,
  totalFrames: 5250, // 175s (~2m 55s)
} as const;

export const DURATIONS = {
  scene0Intro: 180,       // 0:00 - 0:06 (6s)
  scene1Hook: 420,        // 0:06 - 0:20 (14s)
  scene2Hubungan: 660,    // 0:20 - 0:42 (22s)
  scene3Sintaks: 750,     // 0:42 - 1:07 (25s)
  scene4Library: 840,     // 1:07 - 1:35 (28s)
  scene5Data: 750,        // 1:35 - 2:00 (25s)
  scene6Perf: 750,        // 2:00 - 2:25 (25s)
  scene7Summary: 600,     // 2:25 - 2:45 (20s)
  scene8Outro: 300,       // 2:45 - 2:55 (10s)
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
