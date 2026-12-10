// Shared coordinates for 11_fedex (1973) — v2 cinematic layout.
// Every diorama is a modular set built in three layers (Foreground / Midground / Background) and placed far apart on
// the ground so the sun shadow camera only ever covers the active location. All y positions are derived from the
// supporting surface: an object of height h on a surface whose top is `top` sits at y = top + h/2 + 0.005.
import type {V3} from '../../engine/core/clock';

export type Loc = 'hook' | 'office' | 'airfield' | 'invoice' | 'bank' | 'boardroom' | 'vegas' | 'casino' | 'casinoExit'
  | 'runwayMorning' | 'cargoHub' | 'worldMap' | 'runwaySunset';

/** base x of each diorama (kept > 55 m apart so no set ever sees another) */
export const LOC_CX: Record<Loc, number> = {
  hook: -300, office: -240, airfield: -180, invoice: -120, bank: -60, boardroom: 0,
  vegas: 60, casino: 120, casinoExit: 180, runwayMorning: 240, cargoHub: 300, worldMap: 360, runwaySunset: 420,
};

/** FedEx brand palette + shared key colours */
export const FX = {
  purple: '#4d148c', purpleL: '#6b2fb0', purpleD: '#33105f',
  orange: '#ff6600', orangeD: '#c24d00',
  ink: '#241726', cream: '#f4ead6', white: '#f4f4f2',
  steel: '#8a939e', steelD: '#565e68',
  night: '#0e1530', nightL: '#1a2650',
  neonPink: '#ff3ea5', neonBlue: '#39d0ff', neonGold: '#ffd24a',
  felt: '#1f7a44', feltD: '#155c33', gold: '#f2c23a', cash: '#6fce7f',
  red: '#c8342a', green: '#2f8a4a', blue: '#2a5f9a',
} as const;

/** surface tops (y) reused by props + staging so nothing ever sinks or floats */
export const TOP = {desk: 0.82, table: 0.80, felt: 0.95, counter: 0.94, podium: 0.9};

// ---------- HOOK (split: dark cargo runway  ·  green-neon blackjack table) ----------
export const HOOK = {
  cx: LOC_CX.hook, w: 24, d: 34,
  plane: [-9.0, 0, 2.6] as V3, planeS: 1.1,
  runwayZ: 10,
  table: [6.6, 0, 4.8] as V3, tableTop: TOP.felt,
  case5k: [6.0, TOP.felt + 0.16, 4.6] as V3,
  neon: [6.6, 3.2, 3.4] as V3,
  fred: [4.6, 0, 6.8] as V3,
  dealer: [8.4, 0, 4.0] as V3,
};

// ---------- OFFICE (dream + burn): Fred's 1973 office ----------
export const OFFICE = {
  cx: LOC_CX.office, w: 13, d: 9, h: 5.4,
  desk: [-0.6, 0, 3.9] as V3, deskTop: TOP.desk, deskW: 2.8, deskD: 1.4,
  lamp: [-1.9, TOP.desk, 3.5] as V3,                       // banker lamp (on desk)
  phone: [0.55, TOP.desk, 3.5] as V3,
  chair: [0.0, 0, 2.6] as V3,                              // office chair behind desk
  shelf: [3.4, 0, -0.4] as V3,                             // file cabinet / shelf on the wall
  map: [-2.6, 2.35, -0.58] as V3,                          // US route map (wall)
  chart: [0.2, 1.92, -0.58] as V3,                         // [burn] cash chart (wall) — separated from the map, lower
  gauge: [3.7, 1.15, -0.5] as V3,                          // [burn] fuel gauge
  fred: [-0.6, 0, 5.1] as V3,
  cratesFG: [-3.6, 0, 6.6] as V3,                          // FedEx crates in the foreground [dream]
  bills: [-0.6, TOP.desk, 3.6] as V3,                      // neat red bill stacks on the desk [burn]
};

// ---------- AIRFIELD (fleet): bright apron with cargo planes + couriers ----------
export const AIRFIELD = {
  cx: LOC_CX.airfield, w: 40, d: 40,
  planeA: [-7.0, 0, 2.6] as V3, planeAS: 1.15,
  planeB: [8.0, 0, 5.0] as V3, planeBS: 1.0,
  van: [12.5, 0, 6.4] as V3,
  courierL: [-2.4, 0, 6.8] as V3,
  courierR: [2.6, 0, 7.0] as V3,
  sign: [0, 2.6, -3.0] as V3,
  fred: [-3.4, 0, 7.4] as V3,
};

// ---------- INVOICE DESK (zero): dark office, big fuel invoice on the desk ----------
export const INVOICE = {
  cx: LOC_CX.invoice, w: 11, d: 9, h: 5.0,
  desk: [0, 0, 4.2] as V3, deskTop: TOP.desk, deskW: 2.4, deskD: 1.2,
  invoice: [0, TOP.desk + 0.72, 4.15] as V3,               // tilted board, bottom edge resting on the desk
  invoiceTilt: -1.18,
  lamp: [-1.15, TOP.desk, 4.0] as V3,
  fred: [-2.6, 0, 5.7] as V3,
};

// ---------- BANK (bank): vault + open passbook screen ----------
export const BANK = {
  cx: LOC_CX.bank, w: 12, d: 9, h: 5.6,
  vault: [2.8, 0, 0.7] as V3,
  pillarL: [-4.6, 0, 2.4] as V3, pillarR: [4.4, 0, 2.4] as V3,
  counter: [-0.8, 0, 4.0] as V3, counterTop: TOP.counter, counterW: 2.8,
  passbook: [-0.8, TOP.counter + 0.16, 3.85] as V3, passbookTilt: -1.05,
  fred: [-1.6, 0, 5.5] as V3,
};

// ---------- BOARDROOM (panic + invest) ----------
export const BOARDROOM = {
  cx: LOC_CX.boardroom, w: 15, d: 10, h: 5.4,
  table: [0, 0, 4.9] as V3, tableTop: TOP.table, tableW: 5.2, tableD: 2.0,
  window: [-2.8, 2.7, -0.58] as V3,                        // big glass wall (dark hangar silhouette outside on panic / dawn on invest)
  worldMap: [3.2, 2.6, -0.58] as V3,
  door: [6.2, 0, 3.4] as V3,
  fred: [0, 0, 6.5] as V3, fredInvest: [3.7, 0, 6.6] as V3,
  invA: [-1.5, 0, 3.6] as V3, invB: [0.9, 0, 3.6] as V3, invC: [2.9, 0, 4.1] as V3,
};

// ---------- VEGAS (vegas): neon strip at night ----------
export const VEGAS = {
  cx: LOC_CX.vegas, w: 34, d: 40,
  stripZ: -1.6,                                            // casino facades wall (background)
  fred: [-1.5, 0, 6.8] as V3,
  signMain: [1.0, 4.8, -0.6] as V3,
  lampL: [-8.0, 0, 6.0] as V3, lampR: [8.0, 0, 6.0] as V3,
  palmL: [-13.0, 0, 3.0] as V3, palmR: [13.0, 0, 3.0] as V3,
};

// ---------- CASINO (table + bet) ----------
export const CASINO = {
  cx: LOC_CX.casino, w: 14, d: 10, h: 5.2,
  table: [0, 0, 4.8] as V3, tableTop: TOP.felt, tableR: 1.55,
  lamp: [0, 3.0, 4.8] as V3,
  cards: [0, TOP.felt + 0.008, 4.45] as V3,
  chips: [1.75, TOP.felt + 0.02, 4.95] as V3,
  fred: [-1.7, 0, 6.5] as V3,
  dealer: [0.9, 0, 2.7] as V3,
  wheelPoster: [4.4, 2.7, -0.55] as V3,
  tableBG_L: [-6.5, 0, 2.2] as V3, tableBG_R: [6.5, 0, 2.2] as V3,
  pillared: true,
};

// ---------- CASINO EXIT (win) ----------
export const CASINO_EXIT = {
  cx: LOC_CX.casinoExit, w: 14, d: 9, h: 5.2,
  fred: [0, 0, 5.8] as V3,
  cash: [0.5, 1.12, 6.05] as V3,                           // held at Fred's right hand
  sign27: [2.3, 1.95, 4.3] as V3,
  door: [-3.4, 0, 3.4] as V3,
};

// ---------- RUNWAY MORNING (monday): refuel + takeoff at dawn ----------
export const RUNWAY_M = {
  cx: LOC_CX.runwayMorning, w: 40, d: 40,
  plane: [0, 0, 2.8] as V3, planeS: 1.15,
  fuelTruck: [-7.0, 0, 6.2] as V3,
  tower: [10.0, 0, -8.0] as V3,
  fred: [-1.2, 0, 8.6] as V3,
  runwayZ: 10,
};

// ---------- CARGO HUB (boom): coin rain + $11,000,000 cheque over a desk ----------
export const CARGO = {
  cx: LOC_CX.cargoHub, w: 22, d: 11, h: 6.2,
  desk: [0, 0, 5.8] as V3, deskTop: TOP.desk, deskW: 2.8, deskD: 1.5,
  check: [0, TOP.desk + 0.78, 5.75] as V3, checkTilt: -1.12,
  fred: [-2.8, 0, 6.9] as V3,
  planeL: [-9.0, 0, 2.0] as V3, planeR: [9.0, 0, 2.2] as V3,
  vanL: [-5.4, 0, 8.2] as V3, vanR: [5.4, 0, 8.4] as V3,
};

// ---------- WORLD MAP (empire): a floating glowing globe in a dark glass command room ----------
export const WORLD = {
  cx: LOC_CX.worldMap, w: 18, d: 12, h: 6.4,
  globe: [0, 3.5, 2.2] as V3, globeR: 2.8,
  fred: [-4.0, 0, 6.9] as V3,
  towerL: [-7.2, 0, 0.6] as V3, towerR: [7.2, 0, 0.6] as V3,
};

// ---------- RUNWAY SUNSET (end) ----------
export const RUNWAY_S = {
  cx: LOC_CX.runwaySunset, w: 40, d: 40,
  fred: [-0.6, 0, 7.2] as V3,
  plane: [6.0, 4.2, -7.0] as V3,
  sign: [-9.0, 1.7, -3.2] as V3,
  runwayZ: 10,
};
