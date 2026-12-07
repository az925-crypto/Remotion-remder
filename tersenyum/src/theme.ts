import {Easing, interpolate} from "remotion";

export const CANVAS = {
  width: 1080,
  height: 1920,
  fps: 30,
  totalFrames: 1200, // 40.0 seconds @ 30fps (synced to HIVI! 130 BPM chorus)
  bpm: 130,
} as const;

export const COLORS = {
  // Monochrome cerulean / sky-blue palette matched to reference video
  mist: "#f5f9fc",
  skyLight: "#c4e6f5",
  skySoft: "#d8eff9",
  beamAqua: "#a4dce8",
  skyMid: "#57a6cf",
  cerulean: "#17749c",
  ceruleanDeep: "#126b91",
  inkNavy: "#1c4d6b",
  inkDark: "#143c55",
  inkMuted: "#6f9db3",
  slateProp: "#53859d",
  slateDark: "#38687f",
  moonWhite: "#f2f8fb",
  moonCrater: "#d8eaf2",
  penStroke: "#4d9cb8",
  penLight: "#9ad7e8",
} as const;

/**
 * Real LRC-aligned beat boundaries (in frames @ 30fps)
 * Chorus of HIVI! — "Tersenyum, Untuk Siapa?" (130 BPM)
 * t=0.00s corresponds to [00:58.74]
 */
export const TIMELINE = {
  // Beat 1: "Dan ku tersenyum entah untuk siapa" (0.00s – 7.55s)
  b1Start: 0,
  b1TransStart: 208,
  b1End: 234,

  // Beat 2: "Menebak-nebak siapa dalangnya" (7.55s – 12.20s)
  b2Start: 208,
  b2Settle: 234,
  b2TransStart: 350,
  b2End: 376,

  // Beat 3: "Aku atau dirimu" (12.20s – 15.60s)
  b3Start: 350,
  b3Settle: 376,
  b3TransStart: 452,
  b3End: 478,

  // Beat 4: "Entah karena apa" (15.60s – 18.90s)
  b4Start: 452,
  b4Settle: 478,
  b4TransStart: 552,
  b4End: 578,

  // Beat 5: "Menanti-nanti akhir cerita" (18.90s – 24.85s)
  b5Start: 552,
  b5Settle: 578,
  b5BeamOn: 648,
  b5TransStart: 726,
  b5End: 754,

  // Beat 6: "Cerita asmara" (24.85s – 28.50s)
  b6Start: 726,
  b6Settle: 754,
  b6TransStart: 838,
  b6End: 864,

  // Beat 7: "Asmara kita berdua (kita berdua)" (28.50s – 33.65s)
  b7Start: 838,
  b7Settle: 864,
  b7TransStart: 992,
  b7End: 1020,

  // Beat 8: "Yang seharusnya berakhir bahagia" (33.65s – 40.00s)
  b8Start: 992,
  b8Settle: 1020,
  b8ExitStart: 1168,
  b8End: 1200,
} as const;

export const clamp = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

export const EASE_CAM = Easing.bezier(0.65, 0, 0.35, 1);
export const EASE_OUT = Easing.bezier(0.22, 1, 0.36, 1);
export const EASE_POP = Easing.bezier(0.18, 1.25, 0.35, 1);
export const EASE_DRAW = Easing.bezier(0.35, 0.05, 0.2, 1);

export function prog(
  frame: number,
  start: number,
  end: number,
  easing: (t: number) => number = EASE_OUT
): number {
  return interpolate(frame, [start, end], [0, 1], {
    ...clamp,
    easing,
  });
}

/** Gentle 130 BPM musical pulse (0..1) */
export function beatWave(frame: number, speedMultiplier = 0.5): number {
  const beatsPerSecond = CANVAS.bpm / 60;
  const seconds = frame / CANVAS.fps;
  return 0.5 + 0.5 * Math.sin(seconds * beatsPerSecond * Math.PI * 2 * speedMultiplier);
}
