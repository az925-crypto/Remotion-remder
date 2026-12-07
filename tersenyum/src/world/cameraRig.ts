import {CamMove, EZ} from "../mograph_kit";

export interface StationPoint {
  id: string;
  x: number;
  y: number;
  cue: number;
}

/**
 * 9 Cohesive Phrase/Sentence Stations in ONE continuous 2D World.
 * Words stay naturally grouped inside each sentence (using PhraseRow auto re-center),
 * while the camera glides calmly during reading and arcs organically between sentences!
 */
export const STATIONS = {
  s1Tersenyum: {id: "s1Tersenyum", x: 0, y: 0, cue: 4},
  s2Siapa: {id: "s2Siapa", x: 1020, y: 820, cue: 100},
  s3Dalangnya: {id: "s3Dalangnya", x: 1020, y: 2480, cue: 222},
  s4AkuDirimu: {id: "s4AkuDirimu", x: -380, y: 3320, cue: 366},
  s5EntahApa: {id: "s5EntahApa", x: 1120, y: 4160, cue: 468},
  s6AkhirCerita: {id: "s6AkhirCerita", x: 2780, y: 4160, cue: 570},
  s7CeritaAsmara: {id: "s7CeritaAsmara", x: 2780, y: 2480, cue: 748},
  s8KitaBerdua: {id: "s8KitaBerdua", x: 4440, y: 2240, cue: 856},
  s9Bahagia: {id: "s9Bahagia", x: 4440, y: 520, cue: 1012},
} as const;

export const STATION_LIST: StationPoint[] = Object.values(STATIONS);

/**
 * Base camera starts gently offset left of Station 1 so motion begins alive at frame 0.
 */
export const CAM_BASE = {
  x: -70,
  y: 24,
  s: 1.03,
  r: -1.4,
};

/**
 * Additive Keyframe Overlapping Camera Chain (Alight Motion Ping-Pong Null Rig).
 * Pattern per phrase:
 *   (A) Smooth, readable micro-drift & gentle push-in while sentence is read
 *   (B) Overlapping curved travel arc (starts at 66%-76% of drift!) to next phrase
 * Every single move lands accurately on its station with zero V = 0 dead frames.
 */
export const CAM_MOVES: CamMove[] = [
  // S1 ("Dan ku tersenyum") — calm rightward reading glide + subtle push-in around (0, 0)
  // Lands at (+50, -16, s=1.11, r=+0.8)
  {s: 0, e: 98, dx: 120, dy: -40, ds: 0.08, dr: 2.2, ez: EZ.amSmooth},

  // Travel S1 -> S2 ("entah untuk siapa?") [starts at 73% of S1 drift!]
  // Lands at (960, 790, s=0.99, r=-1.4)
  {s: 72, e: 124, dx: 910, dy: 806, ds: -0.12, dr: -2.2, ez: EZ.amMid},
  // S2 reading drift across (960, 790) -> (1070, 845) [starts at 69% of travel]
  {s: 108, e: 214, dx: 110, dy: 55, ds: 0.11, dr: 2.0, ez: EZ.amSmooth},

  // Travel S2 -> S3 ("Menebak-nebak / siapa dalangnya") — Whip-dive into Dusk Indigo [78% of S2]
  // Lands at (970, 2445, s=0.97, r=-2.0)
  {s: 190, e: 244, dx: -100, dy: 1600, ds: -0.13, dr: -2.6, ez: EZ.whip},
  // S3 reading drift across (970, 2445) -> (1070, 2515) [starts at 70% of travel]
  {s: 228, e: 360, dx: 100, dy: 70, ds: 0.13, dr: 2.4, ez: EZ.amSmooth},

  // Travel S3 -> S4 ("Aku atau dirimu") — Swing DOWN-LEFT [77% of S3]
  // Lands at (-460, 3310, s=1.00, r=-1.8)
  {s: 330, e: 382, dx: -1530, dy: 795, ds: -0.10, dr: -2.2, ez: EZ.amMid},
  // S4 reading glide left-to-right across "Aku atau dirimu": (-460, 3310) -> (-300, 3330) [73% of travel]
  {s: 368, e: 462, dx: 160, dy: 20, ds: 0.08, dr: 2.8, ez: EZ.amSmooth},

  // Travel S4 -> S5 ("Entah karena / apa") — Arc DOWN-RIGHT into Twilight [76% of S4]
  // Lands at (1070, 4185, s=0.99, r=-1.4)
  {s: 439, e: 492, dx: 1370, dy: 855, ds: -0.09, dr: -2.4, ez: EZ.amMid},
  // S5 floating upward-right drift: (1070, 4185) -> (1165, 4135) [70% of travel]
  {s: 476, e: 566, dx: 95, dy: -50, ds: 0.11, dr: 2.0, ez: EZ.amSmooth},

  // Travel S5 -> S6 ("Menanti-nanti / akhir cerita") — Sweep RIGHT into Slate [76% of S5]
  // Lands at (2710, 4155, s=0.97, r=-1.6)
  {s: 544, e: 598, dx: 1545, dy: 20, ds: -0.13, dr: -2.2, ez: EZ.whip},
  // S6 steady glide + push into blooming dawn portal: (2710, 4155) -> (2830, 4165) [70% of travel]
  {s: 582, e: 742, dx: 120, dy: 10, ds: 0.19, dr: 2.2, ez: EZ.amTail},

  // Travel S6 -> S7 ("Cerita / asmara") — Rise UP out of dawn portal into Warm Blush [80% of S6]
  // Lands at (2740, 2515, s=0.98, r=+1.4)
  {s: 710, e: 766, dx: -90, dy: -1650, ds: -0.18, dr: 0.8, ez: EZ.whip},
  // S7 romantic float: (2740, 2515) -> (2820, 2450) [71% of travel]
  {s: 750, e: 850, dx: 80, dy: -65, ds: 0.11, dr: -2.0, ez: EZ.amSmooth},

  // Travel S7 -> S8 ("Asmara kita / berdua / (kita berdua)") — Glide RIGHT [74% of S7]
  // Lands at (4380, 2270, s=0.98, r=+1.2)
  {s: 824, e: 878, dx: 1560, dy: -180, ds: -0.11, dr: 1.8, ez: EZ.amMid},
  // S8 intimate drift across berdua + echo: (4380, 2270) -> (4490, 2220) [70% of travel]
  {s: 862, e: 1004, dx: 110, dy: -50, ds: 0.10, dr: -1.8, ez: EZ.amSmooth},

  // Travel S8 -> S9 ("Yang seharusnya / berakhir / bahagia") — Lift UP into Morning [79% of S8]
  // Lands at (4400, 555, s=0.97, r=-1.4)
  {s: 974, e: 1030, dx: -90, dy: -1665, ds: -0.11, dr: -0.8, ez: EZ.whip},
  // S9 gradual push-in onto hero "bahagia": (4400, 555) -> (4460, 500) [71% of travel]
  {s: 1014, e: 1146, dx: 60, dy: -55, ds: 0.15, dr: 1.6, ez: EZ.amTail},
  // Final graceful sunrise pull-back & upward drift through frame 1200 [73% of S9]
  {s: 1110, e: 1200, dx: 40, dy: -185, ds: -0.14, dr: -0.2, ez: EZ.amSmooth},
];
