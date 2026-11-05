/**
 * theme.ts — Token visual & durasi scene presisi
 * Kenapa Python Menjadi Bahasa Favorit dalam Pengembangan AI?
 * Durasi disinkronkan tepat ke ElevenLabs VO: 117.7s (~3540 frames @ 30fps)
 */

export const CANVAS = {
  width: 1080,
  height: 1920,
  fps: 30,
  totalFrames: 3540,
} as const;

export const DURATIONS = {
  scene0Intro: 354,       // 0.00s - 11.80s (11.8s) Salam + Tugas Azzam Alfarisy 12P1B + Judul
  scene1Hook: 411,        // 11.80s - 25.50s (13.7s) ChatGPT, Recommender, Computer Vision -> Python
  scene2Hubungan: 375,    // 25.50s - 38.00s (12.5s) Pipeline Data -> Python -> ML -> Prediksi
  scene3Sintaks: 369,     // 38.00s - 50.30s (12.3s) Alasan 1: Sintaks Bersih & Kuadrat [1,4,9,16,25]
  scene4Library: 396,     // 50.30s - 63.50s (13.1s) Alasan 2: TF, PyTorch, Scikit-learn
  scene5Data: 423,        // 63.50s - 77.60s (14.2s) Alasan 3: Analisis Data Pandas, NumPy, K-Means
  scene6Perf: 573,        // 77.60s - 96.70s (19.1s) Fakta: Python Glue Code -> C/C++ -> GPU CUDA
  scene7Summary: 393,     // 96.70s - 109.80s (13.1s) Kesimpulan 3 Pilar Utama
  scene8Outro: 246,       // 109.80s - 118.00s (8.2s) Outro TechLearn & Closing
} as const;

export const COLORS = {
  bg: "#070B24",
  card: "#1E2670",
  card2: "#232E7A",
  stroke: "#3D4DB5",
  strokeActive: "#5D6FD6",
  muted: "#8A90B8",
  textMuted: "#8A90B8",
  track: "#2A357F",
  lime: "#D7FF3E",        // Highlight / Aksen tajam
  blue: "#2E3BFF",        // Biru aksi
  cyan: "#00E5FF",        // Neon cyan
  yellow: "#FFD600",      // Kuning Python
  orange: "#FF6D00",      // Aksen oranye
  purple: "#7C4DFF",      // Deep learning
  green: "#00E676",       // Output berhasil
  ink: "#0A0F1E",         // Teks gelap di atas lime
  white: "#FFFFFF",       // Teks putih
  codeBg: "#0B102B",
} as const;

export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));

export const expoOut = (t: number): number => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

export const backOut = (t: number, c = 1.70158): number => {
  const d = c + 1;
  return 1 + d * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2);
};

export const easeInOut = (t: number): number =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
