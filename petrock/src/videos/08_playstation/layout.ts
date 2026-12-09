// Shared coordinates for 08_playstation (1991-1995). One open-top diorama per environment, spaced far apart on the
// ground so the sun shadow camera only ever covers the active location. Stage, camera takes and set dressing read from
// here, so a moved podium never drifts out of its camera key.
import type {V3} from '../../engine/core/clock';

export type Env = 'ces' | 'throne' | 'board' | 'press' | 'lab' | 'studio' | 'store' | 'chart';

/** CES keynote hall (hook + stage + betray + twist) */
export const CES = {
  cx: -40, backZ: -0.7, w: 12.4, frontZ: 13.4,
  screen: [-40, 2.5, -0.43] as V3,
  sign: [-40, 4.72, -0.41] as V3,
  podium: [-41.15, 0, 4.1] as V3,
  podiumTop: 1.14,
  nintendo: [-39.75, 0, 4.62] as V3,
  partner: [-38.7, 0, 4.5] as V3,          // Sony exec in stage / Philips exec in twist
  ohgaHook: [-38.62, 0, 4.35] as V3,
  pedestal: [-36.15, 0, 3.6] as V3,
  proto: [-36.15, 1.0, 3.6] as V3,
  watcher: [-34.95, 0, 7.4] as V3,          // Ohga in the aisle, facing the stage
  vipL: [-44.35, 0, 3.6] as V3,
  vipR: [-45.45, 0, 3.6] as V3,
  reporterL: [-45.55, 0, 9.15] as V3,
  reporterR: [-34.35, 0, 9.45] as V3,
  hallBack: 13.35,
};

/** Nintendo executive throne room (king + karma + end) */
export const THRONE = {
  cx: 0, backZ: -0.7, w: 12, frontZ: 8.2,
  throne: [0, 0, 0.85] as V3,
  seat: [0, 0, 1.55] as V3,
  execL: [-2.35, 0, 2.55] as V3,
  execR: [2.45, 0, 2.75] as V3,
  crownTable: [2.05, 0, 1.95] as V3,
  crown: [2.05, 0.94, 1.95] as V3,
  psThrone: [-0.3, 0, 1.6] as V3,
  yamauchiStand: [-2.15, 0, 3.15] as V3,
  endSpot: [-0.9, 0, 3.35] as V3,
  endCrown: [1.35, 0, 3.05] as V3,
  endCrownTop: [1.35, 0.98, 3.05] as V3,
  crest: [0, 3.9, -0.55] as V3,
};

/** Sony boardroom (deal + angry + hero) */
export const BOARD = {
  cx: 40, backZ: -0.7, w: 12, frontZ: 8.2,
  table: [40, 0, 3.0] as V3,
  tableTop: 0.78,
  ohgaHead: [40, 0, 5.0] as V3,
  yamauchiDeal: [40.6, 0, 5.05] as V3,
  ohgaDeal: [39.55, 0, 5.15] as V3,
  kutaragiDeal: [42.2, 0, 5.05] as V3,
  proto: [40, 0.78, 3.0] as V3,
  sonyLogo: [38.9, 2.95, -0.5] as V3,
  window: [43.55, 2.5, -0.55] as V3,
  seatA: [38.35, 0, 4.72] as V3,
  seatB: [41.65, 0, 4.72] as V3,
  seatC: [38.35, 0, 5.9] as V3,
  seatD: [41.65, 0, 5.9] as V3,
  chairA: [38.35, 0, 3.92] as V3,
  chairB: [41.65, 0, 3.92] as V3,
  chairC: [38.35, 0, 2.15] as V3,
  chairD: [41.65, 0, 2.15] as V3,
  quit: [43.15, 0, 6.3] as V3,
  kutaragiHero: [40.3, 0, 5.45] as V3,
  doc: [40.55, 0.86, 2.8] as V3,
};

/** press room / newspaper wall (shock) */
export const PRESS = {
  cx: 80, backZ: -0.7, w: 12, frontZ: 8.2,
  ohga: [80, 0, 4.55] as V3,
  repL: [78.05, 0, 5.15] as V3,
  repR: [82.05, 0, 5.3] as V3,
  repBack: [83.1, 0, 6.35] as V3,
  tv: [80, 2.25, -0.45] as V3,
  papers: [80, 0.92, 4.95] as V3,
  newsWall: [80, 2.75, -0.47] as V3,
};

/** Sony engineering lab (build) */
export const LAB = {
  cx: 116, backZ: -0.7, w: 12, frontZ: 8.0,
  bench: [116, 0, 3.55] as V3,
  benchTop: 0.88,
  kutaragi: [115.7, 0, 2.75] as V3,
  engL: [113.65, 0, 2.8] as V3,
  engR: [117.85, 0, 2.85] as V3,
  whiteboard: [114.4, 2.05, -0.55] as V3,
  crt: [116.9, 1.18, 3.55] as V3,
  console: [115.0, 1.0, 3.58] as V3,
  cd: [113.25, 1.02, 3.6] as V3,
  blueprint: [113.15, 1.7, -0.5] as V3,
  stool: [114.6, 0, 2.2] as V3,
  cool: [116, 4.35, 2.2] as V3,
};

/** developer-relations hall: Nintendo door left, Sony door right (devs + switch) */
export const STUDIO = {
  cx: 152, backZ: -0.7, w: 15, frontZ: 11,
  ninDoor: [147.6, 0, -0.55] as V3,
  sonyDoor: [156.4, 0, -0.55] as V3,
  sonyOpen: [156.4, 0, 0.15] as V3,
  kutaragiDoor: [157.5, 0, 1.35] as V3,
  tally: [153.6, 3.0, -0.5] as V3,
  cdSign: [150.1, 1.85, -0.48] as V3,
  cartSign: [153.9, 1.85, -0.48] as V3,
  dev1: [152.4, 0, 4.0] as V3,
  dev2: [151.2, 0, 4.8] as V3,
  dev3: [150.1, 0, 5.6] as V3,
  dev4: [154.9, 0, 5.2] as V3,
  dev5: [149.2, 0, 6.35] as V3,
  dev6: [156.1, 0, 6.3] as V3,
  dev7: [153.5, 0, 7.15] as V3,
  dev8: [150.5, 0, 7.6] as V3,
  desk: [152, 0, 1.45] as V3,
};

/** game store launch (launch) */
export const STORE = {
  cx: 188, backZ: -0.7, w: 12, frontZ: 8.5,
  counter: [188.2, 0, 3.35] as V3,
  counterTop: 0.95,
  clerk: [189.15, 0, 2.55] as V3,
  kiosk: [185.55, 0, 4.62] as V3,
  gamer: [185.15, 0, 5.25] as V3,
  tv: [185.55, 1.55, 3.55] as V3,
  pyramid: [190.35, 0, 3.15] as V3,
  sign: [188, 3.35, -0.5] as V3,
  price: [190.7, 2.25, -0.46] as V3,
  sold: [192.55, 2.35, 1.2] as V3,
  gamer2: [191.4, 0, 5.9] as V3,
};

/** sales-record chart arena (record) */
export const CHART = {
  cx: 224, backZ: -0.7, w: 16, frontZ: 12,
  psBar: [228.6, 0, 1.5] as V3,
  ninBar: [220.3, 0, 1.5] as V3,
  psTop: 4.7,
  ninTop: 3.55,
  crown: [220.3, 3.72, 1.5] as V3,
  podium: [224.4, 0, 5.8] as V3,
  kutaragi: [224.4, 0, 6.35] as V3,
  counter: [225.1, 2.15, 0.15] as V3,
  title: [224, 5.55, -0.55] as V3,
  fallenCrown: [223.4, 0.34, 6.8] as V3,
  psLogo: [228.6, 5.55, -0.5] as V3,
  ninLogo: [220.3, 4.6, -0.5] as V3,
};
