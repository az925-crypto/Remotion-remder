/**
 * theme.ts — Token visual & tipografi untuk Video Portrait 9:16
 * Sesuai THEME.md (dark editorial-tech + 3D depth)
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
  gold: "#FFD166",
  cyan: "#06D6A0",
  // 3D Shading tones
  cubeTop: "#3D4DB5",
  cubeLeft: "#1E2670",
  cubeRight: "#13184E",
  phoneBody: "#0D1333",
  phoneRim: "#2E3BFF",
  glassOverlay: "rgba(255, 255, 255, 0.08)",
} as const;

export const CANVAS = {
  width: 1080,
  height: 1920,
  fps: 30,
  totalFrames: 3510,
} as const;

export const STEPS = [
  {id: 1, label: "01 IDE"},
  {id: 2, label: "02 DESAIN"},
  {id: 3, label: "03 KODING"},
  {id: 4, label: "04 DEBUG"},
  {id: 5, label: "05 TEST & RILIS"},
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
