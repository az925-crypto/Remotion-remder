import {EZ, mixHex, prog} from "./mograph_kit";

export const CANVAS = {
  width: 1080,
  height: 1920,
  fps: 30,
  totalFrames: 1200, // 40.0s @ 30fps (130 BPM HIVI! chorus)
  bpm: 130,
} as const;

/**
 * Original Editorial Romantic Palette — "Tersenyum, Untuk Siapa?"
 * (Bukan tiruan warna biru-polos referensi: memadukan Morning Cream, Dusk Indigo, Twilight, dan Blush Dawn)
 */
export const PALETTE = {
  creamTop: "#eef3f9",
  creamBot: "#fbfaf6",
  indigoTop: "#141f3a",
  indigoBot: "#243760",
  twilightTop: "#2b426b",
  twilightBot: "#5c7ca8",
  slateTop: "#1d3154",
  slateBot: "#324f7c",
  blushTop: "#f9ece7",
  blushBot: "#f3dad4",
  morningTop: "#f5efe9",
  morningBot: "#fdfcf9",

  ink: "#1a2740",
  inkSoft: "#586d8a",
  white: "#f8fafc",
  whiteSoft: "#c5d6ec",
  coral: "#e06d53",
  coralSoft: "#f09d87",
  amber: "#e5a654",
  sky: "#6fa3d4",
  mint: "#74b6ab",
} as const;

export interface MoodState {
  bgTop: string;
  bgBot: string;
  dotColor: string;
  threadColor: string;
  accentGlow: string;
}

/**
 * Continuous atmospheric color morphing synchronized with camera zones (0 hard cuts)
 */
export function evalMood(frame: number): MoodState {
  // Transitions synced cleanly to the 9-station travel arcs:
  // 1) Cream -> Dusk Indigo (f190..f238)
  const tIndigo = prog(frame, 190, 238, EZ.amSym);
  // 2) Dusk Indigo -> Twilight Periwinkle (f439..f486)
  const tTwilight = prog(frame, 439, 486, EZ.amSym);
  // 3) Twilight -> Slate Midnight (f544..f592)
  const tSlate = prog(frame, 544, 592, EZ.amSym);
  // 4) Slate Midnight -> Warm Blush Dawn (f708..f752)
  const tBlush = prog(frame, 708, 752, EZ.amSym);
  // 5) Warm Blush Dawn -> Radiant Morning Cream (f974..f1022)
  const tMorning = prog(frame, 974, 1022, EZ.amSym);

  let bgTop: string = PALETTE.creamTop;
  let bgBot: string = PALETTE.creamBot;
  let dotColor: string = "#b7c6d8";
  let threadColor: string = "#d2a89e";
  let accentGlow: string = "#f2c6b8";

  // Chain color blends seamlessly
  bgTop = mixHex(bgTop, PALETTE.indigoTop, tIndigo);
  bgBot = mixHex(bgBot, PALETTE.indigoBot, tIndigo);
  dotColor = mixHex(dotColor, "#435d8f", tIndigo);
  threadColor = mixHex(threadColor, "#7ea3d4", tIndigo);
  accentGlow = mixHex(accentGlow, "#3a5a96", tIndigo);

  bgTop = mixHex(bgTop, PALETTE.twilightTop, tTwilight);
  bgBot = mixHex(bgBot, PALETTE.twilightBot, tTwilight);
  dotColor = mixHex(dotColor, "#7c99c4", tTwilight);
  threadColor = mixHex(threadColor, "#b9d2f2", tTwilight);
  accentGlow = mixHex(accentGlow, "#88aad8", tTwilight);

  bgTop = mixHex(bgTop, PALETTE.slateTop, tSlate);
  bgBot = mixHex(bgBot, PALETTE.slateBot, tSlate);
  dotColor = mixHex(dotColor, "#5472a3", tSlate);
  threadColor = mixHex(threadColor, "#e89882", tSlate);
  accentGlow = mixHex(accentGlow, "#4a6ea3", tSlate);

  bgTop = mixHex(bgTop, PALETTE.blushTop, tBlush);
  bgBot = mixHex(bgBot, PALETTE.blushBot, tBlush);
  dotColor = mixHex(dotColor, "#dbb5ac", tBlush);
  threadColor = mixHex(threadColor, "#e06d53", tBlush);
  accentGlow = mixHex(accentGlow, "#f2b8a8", tBlush);

  bgTop = mixHex(bgTop, PALETTE.morningTop, tMorning);
  bgBot = mixHex(bgBot, PALETTE.morningBot, tMorning);
  dotColor = mixHex(dotColor, "#cfd8e3", tMorning);
  threadColor = mixHex(threadColor, "#e06d53", tMorning);
  accentGlow = mixHex(accentGlow, "#f6d2a4", tMorning);

  return {bgTop, bgBot, dotColor, threadColor, accentGlow};
}

/** Gentle 130 BPM musical pulse (0..1) */
export function beatWave(frame: number, speedMultiplier = 0.5): number {
  const beatsPerSecond = CANVAS.bpm / 60;
  const seconds = frame / CANVAS.fps;
  return 0.5 + 0.5 * Math.sin(seconds * beatsPerSecond * Math.PI * 2 * speedMultiplier);
}
