// Shared coordinates for 11_fedex (1973). Each diorama is an open-top set placed far apart on the ground so the sun
// shadow camera (extent +-26 m) only ever covers the active location. Stage, camera takes and set dressing read from here.
import type {V3} from '../../engine/core/clock';

export type Loc = 'hook' | 'office' | 'airfield' | 'invoice' | 'bank' | 'boardroom' | 'vegas' | 'casino' | 'casinoExit'
  | 'runwayMorning' | 'cargoHub' | 'worldMap' | 'runwaySunset';

/** base x of each diorama (kept > 55 m apart) */
export const LOC_CX: Record<Loc, number> = {
  hook: -300, office: -240, airfield: -180, invoice: -120, bank: -60, boardroom: 0,
  vegas: 60, casino: 120, casinoExit: 180, runwayMorning: 240, cargoHub: 300, worldMap: 360, runwaySunset: 420,
};

/** FedEx brand palette + shared key colours */
export const FX = {
  purple: '#4d148c',
  purpleD: '#33105f',
  orange: '#ff6600',
  orangeD: '#c24d00',
  ink: '#241726',
  cream: '#f4ead6',
  steel: '#8a939e',
  steelD: '#565e68',
  night: '#101830',
  neonPink: '#ff3ea5',
  neonBlue: '#39d0ff',
  felt: '#1f7a44',
  gold: '#f2c23a',
} as const;

// ---------- HOOK (split: dark cargo runway  ·  green neon blackjack table) ----------
export const HOOK = {
  cx: LOC_CX.hook, backZ: -0.7, w: 22, frontZ: 15,
  plane: [-7.5, 0, 3.2] as V3,
  table: [6.0, 0, 4.2] as V3,
  tableTop: 0.9,
  case5k: [6.6, 0.92, 4.2] as V3,
};

// ---------- OFFICE (dream + burn): Fred's 1973 office with a US route map ----------
export const OFFICE = {
  cx: LOC_CX.office, backZ: -0.7, w: 12, frontZ: 16,
  desk: [-1.2, 0, 3.6] as V3, deskTop: 0.78,
  map: [-1.6, 2.15, -0.45] as V3,
  fred: [-1.1, 0, 4.9] as V3,
  phone: [0.6, 0.8, 3.6] as V3,
  billsLeft: [-3.4, 0, 5.4] as V3,
  billsRight: [-3.9, 0, 5.4] as V3,
};

// ---------- AIRFIELD (fleet): bright airport apron with cargo planes + couriers ----------
export const AIRFIELD = {
  cx: LOC_CX.airfield, backZ: -14, w: 34, frontZ: 20,
  planeA: [-7.0, 0, 3.0] as V3,
  planeB: [7.5, 0, 5.5] as V3,
  courierL: [-2.6, 0, 6.6] as V3,
  courierR: [2.6, 0, 6.8] as V3,
  van: [11.5, 0, 6.5] as V3,
};

// ---------- INVOICE DESK (zero): dark office, big fuel invoice on the desk ----------
export const INVOICE = {
  cx: LOC_CX.invoice, backZ: -0.7, w: 11, frontZ: 14,
  desk: [0, 0, 4.2] as V3, deskTop: 0.8,
  invoice: [0, 0.84, 4.05] as V3,
  fred: [-2.2, 0, 5.6] as V3,
};

// ---------- BANK (bank): vault + open passbook screen with $5,000 ----------
export const BANK = {
  cx: LOC_CX.bank, backZ: -0.7, w: 12, frontZ: 15,
  vault: [2.4, 0, 0.4] as V3,
  counter: [-0.6, 0, 4.0] as V3, counterTop: 0.9,
  passbook: [-0.6, 1.02, 3.9] as V3,
  fred: [-1.4, 0, 5.4] as V3,
};

// ---------- BOARDROOM (panic + invest): long table, big window, world map wall ----------
export const BOARDROOM = {
  cx: LOC_CX.boardroom, backZ: -0.7, w: 15, frontZ: 17,
  table: [0, 0, 4.6] as V3, tableTop: 0.8,
  window: [-2.4, 2.6, -0.55] as V3,
  worldMap: [3.0, 2.5, -0.55] as V3,
  fred: [-1.3, 0, 5.9] as V3,
  invA: [-0.9, 0, 3.6] as V3,
  invB: [0.9, 0, 3.6] as V3,
  invC: [2.4, 0, 4.1] as V3,
  door: [5.6, 0, 3.2] as V3,
};

// ---------- VEGAS (vegas): neon strip at night, Fred carries the case ----------
export const VEGAS = {
  cx: LOC_CX.vegas, backZ: -0.7, w: 30, frontZ: 14,
  fred: [-1.5, 0, 6.6] as V3,
  signMain: [3.0, 4.6, -0.5] as V3,
  lampL: [-8.0, 0, 8.0] as V3,
  lampR: [8.0, 0, 8.0] as V3,
};

// ---------- CASINO (table + bet): green felt blackjack table under a low lamp ----------
export const CASINO = {
  cx: LOC_CX.casino, backZ: -0.7, w: 13, frontZ: 14,
  table: [0, 0, 4.4] as V3, tableTop: 0.92,
  lamp: [0, 3.0, 4.4] as V3,
  fred: [-1.5, 0, 6.2] as V3,
  dealer: [0.9, 0, 2.4] as V3,
  cards: [0, 0.94, 4.1] as V3,
  chips: [1.7, 0.94, 4.6] as V3,
  cash27k: [-0.4, 0.96, 4.2] as V3,
  wheelPoster: [3.6, 2.6, -0.5] as V3,
};

// ---------- CASINO EXIT (win): Fred stands with the cash, $27,000 glowing ----------
export const CASINO_EXIT = {
  cx: LOC_CX.casinoExit, backZ: -0.7, w: 13, frontZ: 14,
  fred: [0, 0, 5.6] as V3,
  cash: [0.55, 1.12, 5.75] as V3,
  sign27: [1.9, 1.7, 3.4] as V3,
  door: [-3.2, 0, 3.4] as V3,
};

// ---------- RUNWAY MORNING (monday): refuel + takeoff at dawn ----------
export const RUNWAY_M = {
  cx: LOC_CX.runwayMorning, backZ: -16, w: 36, frontZ: 22,
  plane: [0, 0, 3.0] as V3,
  hose: [1.6, 0, 5.4] as V3,
  fuelTruck: [-6.5, 0, 6.4] as V3,
  fred: [-1.0, 0, 8.2] as V3,
};

// ---------- CARGO HUB (boom): coin rain + $11,000,000 cheque over a desk ----------
export const CARGO = {
  cx: LOC_CX.cargoHub, backZ: -0.7, w: 20, frontZ: 18,
  desk: [0, 0, 5.6] as V3, deskTop: 0.8,
  check: [0, 0.86, 5.5] as V3,
  fred: [-1.4, 0, 6.2] as V3,
  planeL: [-8.0, 0, 2.4] as V3,
  planeR: [8.0, 0, 2.6] as V3,
  vanL: [-5.0, 0, 7.6] as V3,
  vanR: [5.0, 0, 7.8] as V3,
};

// ---------- WORLD MAP (empire): a big globe with FedEx routes ----------
export const WORLD = {
  cx: LOC_CX.worldMap, backZ: -0.7, w: 16, frontZ: 18,
  globe: [0, 2.4, 2.0] as V3,
  globeR: 3.0,
  fred: [-3.6, 0, 6.6] as V3,
  towerL: [-6.5, 0, 1.4] as V3,
  towerR: [6.5, 0, 1.4] as V3,
};

// ---------- RUNWAY SUNSET (end): silhouette + plane climbing at golden hour ----------
export const RUNWAY_S = {
  cx: LOC_CX.runwaySunset, backZ: -16, w: 36, frontZ: 22,
  fred: [-0.5, 0, 7.0] as V3,
  plane: [5.0, 3.6, -6.0] as V3,
};
