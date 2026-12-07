import {CamMove, EZ} from "../mograph_kit";

export interface StationPoint {
  id: string;
  x: number;
  y: number;
  cue: number; // Frame when this lyric station enters
}

/**
 * Exact 2D World Coordinates for every lyric beat in one continuous canvas.
 * The camera glides organically from station to station without ever stopping (V != 0).
 */
export const STATIONS = {
  danKu: {id: "danKu", x: 180, y: -10, cue: 4},
  tersenyum: {id: "tersenyum", x: 700, y: -40, cue: 34},
  entah1: {id: "entah1", x: 1080, y: 420, cue: 96},
  untuk: {id: "untuk", x: 1380, y: 840, cue: 124},
  siapa1: {id: "siapa1", x: 1620, y: 1300, cue: 150},

  menebak: {id: "menebak", x: 1620, y: 2560, cue: 222},
  nebak: {id: "nebak", x: 2140, y: 2630, cue: 248},
  siapa2: {id: "siapa2", x: 2480, y: 3060, cue: 282},
  dalangnya: {id: "dalangnya", x: 2900, y: 3480, cue: 306},

  aku: {id: "aku", x: 1820, y: 4320, cue: 366},
  atau: {id: "atau", x: 2360, y: 4380, cue: 392},
  dirimu: {id: "dirimu", x: 2920, y: 4320, cue: 414},

  entah2: {id: "entah2", x: 3820, y: 3560, cue: 468},
  karena: {id: "karena", x: 4220, y: 3160, cue: 492},
  apa: {id: "apa", x: 4660, y: 2740, cue: 516},

  menanti: {id: "menanti", x: 5720, y: 2740, cue: 570},
  nanti: {id: "nanti", x: 6260, y: 2800, cue: 604},
  akhir: {id: "akhir", x: 6780, y: 2740, cue: 648},
  cerita1: {id: "cerita1", x: 7300, y: 2740, cue: 678},

  cerita2: {id: "cerita2", x: 7300, y: 1620, cue: 748},
  asmara1: {id: "asmara1", x: 7760, y: 1180, cue: 782},

  asmara2: {id: "asmara2", x: 8740, y: 1120, cue: 856},
  kita: {id: "kita", x: 9160, y: 1100, cue: 882},
  berdua: {id: "berdua", x: 9660, y: 1060, cue: 904},
  echoBerdua: {id: "echoBerdua", x: 10040, y: 720, cue: 942},

  yang: {id: "yang", x: 10040, y: -340, cue: 1014},
  seharusnya: {id: "seharusnya", x: 10480, y: -740, cue: 1036},
  berakhir: {id: "berakhir", x: 10920, y: -1140, cue: 1064},
  bahagia: {id: "bahagia", x: 11360, y: -1560, cue: 1092},
} as const;

export const STATION_LIST: StationPoint[] = Object.values(STATIONS);

/**
 * Base camera origin at frame 0 — slightly left of "Dan ku" so the camera
 * enters ALREADY in motion (0 static frames even at frame 0!).
 */
export const CAM_BASE = {
  x: -80,
  y: 30,
  s: 1.12,
  r: -2.2,
};

/**
 * Additive Keyframe Overlapping Camera Chain (Alight Motion Ping-Pong Null Physics).
 * Every move starts at 65%–78% of the previous move -> continuous momentum,
 * curved inertia arcs at every directional turn, and near_static -> ~0%.
 */
export const CAM_MOVES: CamMove[] = [
  // 0: Entry glide -> "Dan ku" (180, -10)
  {s: 0, e: 44, dx: 260, dy: -40, ds: -0.08, dr: 2.8, ez: EZ.amTail},
  // 1: Glide right -> "tersenyum" (700, -40) [starts at 68% of move 0]
  {s: 30, e: 86, dx: 520, dy: -30, ds: 0.14, dr: -2.6, ez: EZ.amMid},
  // 2: Arc down-right -> "entah" (1080, 420) [starts at 68% of move 1]
  {s: 68, e: 128, dx: 380, dy: 460, ds: -0.18, dr: 4.2, ez: EZ.amSym},
  // 3: Continue diagonal -> "untuk" (1380, 840) [starts at 67% of move 2]
  {s: 108, e: 160, dx: 300, dy: 420, ds: 0.08, dr: -3.2, ez: EZ.amMid},
  // 4: Dive onto -> "siapa?" (1620, 1300) [starts at 65% of move 3]
  {s: 142, e: 208, dx: 240, dy: 460, ds: 0.12, dr: 2.8, ez: EZ.amTail},

  // 5: Dramatic downward dive into Dusk Indigo -> "Menebak-" (1620, 2560) [70% of move 4]
  {s: 188, e: 248, dx: 0, dy: 1260, ds: -0.22, dr: -4.8, ez: EZ.whip},
  // 6: Playful tilt right -> "nebak" (2140, 2630) [70% of move 5]
  {s: 230, e: 284, dx: 520, dy: 70, ds: 0.12, dr: 6.0, ez: EZ.amMid},
  // 7: Diagonal down-right -> "siapa" (2480, 3060) [67% of move 6]
  {s: 266, e: 316, dx: 340, dy: 430, ds: -0.06, dr: -4.2, ez: EZ.amSym},
  // 8: Focus push-in -> "dalangnya" (2900, 3480) [64% of move 7]
  {s: 298, e: 364, dx: 420, dy: 420, ds: 0.14, dr: 2.4, ez: EZ.amTail},

  // 9: Expressive swing LEFT -> "Aku" (1820, 4320) [70% of move 8]
  {s: 344, e: 402, dx: -1080, dy: 840, ds: -0.08, dr: -4.2, ez: EZ.amMid},
  // 10: Glide center -> "atau" (2360, 4380) [69% of move 9]
  {s: 384, e: 426, dx: 540, dy: 60, ds: -0.10, dr: 3.0, ez: EZ.amSym},
  // 11: Swing RIGHT -> "dirimu" (2920, 4320) [67% of move 10]
  {s: 412, e: 468, dx: 560, dy: -60, ds: 0.14, dr: 3.0, ez: EZ.amMid},

  // 12: Spiral UP-RIGHT into Twilight -> "Entah" (3820, 3560) [68% of move 11]
  {s: 450, e: 504, dx: 900, dy: -760, ds: -0.12, dr: -4.6, ez: EZ.amTail},
  // 13: Ascend right -> "karena" (4220, 3160) [67% of move 12]
  {s: 486, e: 534, dx: 400, dy: -400, ds: 0.08, dr: 3.2, ez: EZ.amMid},
  // 14: Push-in -> "apa" (4660, 2740) [67% of move 13]
  {s: 518, e: 576, dx: 440, dy: -420, ds: 0.12, dr: -3.2, ez: EZ.amSym},

  // 15: Sweep RIGHT into Slate Midnight -> "Menanti-" (5720, 2740) [66% of move 14]
  {s: 556, e: 614, dx: 1060, dy: 0, ds: -0.16, dr: 3.4, ez: EZ.whip},
  // 16: Track timeline -> "nanti" (6260, 2800) [69% of move 15]
  {s: 596, e: 654, dx: 540, dy: 60, ds: 0.08, dr: -3.0, ez: EZ.amMid},
  // 17: Accelerate along timeline -> "akhir" (6780, 2740) [69% of move 16]
  {s: 636, e: 690, dx: 520, dy: -60, ds: -0.04, dr: 2.8, ez: EZ.amSym},
  // 18: Push into -> "cerita" + Blush sunrise portal (7300, 2740) [67% of move 17]
  {s: 672, e: 748, dx: 520, dy: 0, ds: 0.20, dr: -2.4, ez: EZ.amTail},

  // 19: Rise UP into Warm Blush Dawn -> "Cerita" (7300, 1620) [71% of move 18]
  {s: 726, e: 788, dx: 0, dy: -1120, ds: -0.24, dr: 3.0, ez: EZ.whip},
  // 20: Arc up-right -> "asmara" (7760, 1180) [68% of move 19]
  {s: 768, e: 848, dx: 460, dy: -440, ds: 0.16, dr: -4.0, ez: EZ.amMid},

  // 21: Sweep RIGHT -> "Asmara" (8740, 1120) [70% of move 20]
  {s: 824, e: 892, dx: 980, dy: -60, ds: -0.14, dr: 3.8, ez: EZ.amSym},
  // 22: Track right -> "kita" (9160, 1100) [71% of move 21]
  {s: 872, e: 918, dx: 420, dy: -20, ds: 0.06, dr: -2.6, ez: EZ.amMid},
  // 23: Focus push -> "berdua" (9660, 1060) [65% of move 22]
  {s: 902, e: 952, dx: 500, dy: -40, ds: 0.10, dr: 1.6, ez: EZ.amTail},
  // 24: Float up-right -> "(kita berdua)" echo (10040, 720) [68% of move 23]
  {s: 936, e: 1004, dx: 380, dy: -340, ds: -0.08, dr: 2.2, ez: EZ.amSmooth},

  // 25: Lift UP into Radiant Morning Cream -> "Yang" (10040, -340) [68% of move 24]
  {s: 982, e: 1044, dx: 0, dy: -1060, ds: -0.08, dr: -4.2, ez: EZ.whip},
  // 26: Diagonal rise -> "seharusnya" (10480, -740) [68% of move 25]
  {s: 1024, e: 1080, dx: 440, dy: -400, ds: 0.06, dr: 3.2, ez: EZ.amMid},
  // 27: Diagonal rise -> "berakhir" (10920, -1140) [68% of move 26]
  {s: 1062, e: 1116, dx: 440, dy: -400, ds: 0.08, dr: -2.4, ez: EZ.amMid},
  // 28: Grand bloom onto -> "bahagia" (11360, -1560) [67% of move 27]
  {s: 1098, e: 1164, dx: 440, dy: -420, ds: 0.10, dr: 1.4, ez: EZ.amTail},
  // 29: Continuous graceful pull-back & upward sunrise drift through frame 1200 [68% of move 28]
  {s: 1143, e: 1200, dx: 120, dy: -210, ds: -0.18, dr: -1.2, ez: EZ.amSmooth},
];
