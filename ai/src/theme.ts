export const C = {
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
  pink: "#FF4DA8",
  subInk: "#4A5080",
} as const;

export const CANVAS = {
  width: 576,
  height: 1024,
  fps: 30,
  releaseScale: 1.875,
} as const;

export const clamp = (x: number, a = 0, b = 1): number => Math.min(b, Math.max(a, x));

export const ex = {
  out: (x: number): number => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * x)),
  inn: (x: number): number => (x <= 0 ? 0 : Math.pow(2, 10 * x - 10)),
  back: (x: number): number => {
    const c = 1.7;
    const d = c + 1;
    return 1 + d * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2);
  },
  bounce: (x: number): number => {
    const n = 7.5625;
    const d = 2.75;
    if (x < 1 / d) return n * x * x;
    if (x < 2 / d) {
      const x2 = x - 1.5 / d;
      return n * x2 * x2 + 0.75;
    }
    if (x < 2.5 / d) {
      const x3 = x - 2.25 / d;
      return n * x3 * x3 + 0.9375;
    }
    const x4 = x - 2.625 / d;
    return n * x4 * x4 + 0.984375;
  },
};

export const pr = (
  lt: number,
  s: number,
  d: number,
  e?: (x: number) => number,
): number => {
  return (e || ex.out)(clamp((lt - s) / d));
};
