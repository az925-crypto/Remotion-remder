/**
 * theme.ts — Token visual & tipografi untuk Video
 * Sesuai THEME.md dan agent-guide.md (dark editorial-tech)
 */

export const COLORS = {
  bg: "#070B24",
  card: "#1E2670",
  card2: "#232E7A",
  stroke: "#3D4DB5",
  muted: "#8A90B8",
  track: "#2A357F",
  lime: "#D7FF3E",
  blue: "#2E3BFF",
  ink: "#0A0F1E",
  white: "#FFFFFF",
  error: "#FF4D6D",
} as const;

export const CANVAS = {
  width: 1920,
  height: 1080,
  fps: 30,
  totalFrames: 3510,
} as const;

export const STEPS = [
  {id: 1, label: "01 IDE & MASALAH"},
  {id: 2, label: "02 DESAIN UI/UX"},
  {id: 3, label: "03 PENGEMBANGAN"},
  {id: 4, label: "04 DEBUGGING"},
  {id: 5, label: "05 TESTING & RILIS"},
] as const;

// Helper clamp & easing
export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));

export const expoOut = (t: number): number => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

export const backOut = (t: number, c = 1.70158): number => {
  const d = c + 1;
  return 1 + d * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2);
};

export const easeInOut = (t: number): number =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
