// Shared coordinates + per-location art direction for 11_fedex (1973) — v3 TOTAL REBUILD.
// Every location is a FULL LIVING WORLD built in three depth layers (Foreground / Midground / Background) with its OWN
// floor / wall / palette (no shared carpet), big rooms so no outdoor void can leak into the 9:16 frame, and strict
// grounding (an object of height h on a surface whose top is `top` sits at y = top + h/2 + 0.01).
import type {V3} from '../../engine/core/clock';

export type Loc = 'airport' | 'office' | 'bank' | 'vegas' | 'casino' | 'meeting' | 'hq';

/** the six location material palettes (floor / wall / accent) — one per environment, never reused elsewhere */
export const PAL = {
  // warm 1973 office: wood floor + cream wall + wood wainscot
  office:   {floor: '#8a5a34', floorTex: 'wood',   wall: '#efe0c0', wall2: '#e0cba0', trim: '#7a3b22', accent: '#c8432a'},
  // open airport: grey asphalt tarmac + steel/concrete + FedEx purple/orange
  airport:  {floor: '#3a3a42', floorTex: 'asphalt', wall: '#6b7078', wall2: '#565e68', trim: '#f4ead6', accent: '#ff6600'},
  // bank: matte grey marble + warm stone + brass
  bank:     {floor: '#cfcabe', floorTex: 'marble', wall: '#c9c2b4', wall2: '#b6ae9e', trim: '#cfa042', accent: '#2e5a4a'},
  // vegas night street: dark reflective asphalt + neon
  vegas:    {floor: '#22222a', floorTex: 'asphalt', wall: '#2a2440', wall2: '#1c1830', trim: '#ffd24a', accent: '#ff3ea5'},
  // luxury casino: maroon carpet + dark wood + gold
  casino:   {floor: '#3a1c22', floorTex: 'carpet', wall: '#3b2519', wall2: '#2a1a12', trim: '#d8b04a', accent: '#8a1c2a'},
  // modern meeting / HQ: grey-blue carpet + light wood + glass
  meeting:  {floor: '#5b5a58', floorTex: 'carpet2', wall: '#d7d2c8', wall2: '#c2bbb0', trim: '#8a5a34', accent: '#2a5f9a'},
  hq:       {floor: '#141a2c', floorTex: 'carpet2', wall: '#1b2740', wall2: '#111a30', trim: '#39d0ff', accent: '#ff8a3d'},
} as const;
export type PalKey = keyof typeof PAL;

/** room dimensions big enough that the 9:16 frustum never reaches a wall edge (anti void-leak) */
export const ROOM = {w: 30, d: 32, h: 9.5};   // 30x32 => back wall at z=-12, floor runs to z=+20 (camera always inside)
export const TOP = {desk: 0.82, table: 0.80, felt: 0.95, counter: 0.95, podium: 0.92, bar: 1.06};

/** base x of each location, kept far apart so no set ever sees another */
export const LOC_CX: Record<Loc, number> = {
  airport: -360, office: -240, bank: -120, vegas: 0, casino: 120, meeting: 240, hq: 360,
};

export const FX = {
  purple: '#4d148c', purpleL: '#6b2fb0', purpleD: '#33105f', orange: '#ff6600', orangeD: '#c24d00',
  ink: '#241726', cream: '#f4ead6', white: '#f4f4f2', steel: '#8a939e', steelD: '#565e68',
  neonPink: '#ff3ea5', neonBlue: '#39d0ff', neonGold: '#ffd24a', felt: '#1f7a44', feltD: '#155c33',
  gold: '#f2c23a', cash: '#6fce7f', red: '#c8342a', green: '#2f8a4a', blue: '#2a5f9a',
} as const;

// ---------- AIRPORT (Scene 01 hook · 03 fleet · 12 monday · 16 end) ----------
export const AIRPORT = {
  cx: LOC_CX.airport,
  planes: [[-9.0, 0, 2.2], [10.0, 0, 4.4], [23.0, 0, 1.0]] as V3[],   // 3 parked FedEx planes (background)
  planeHero: [0, 0, 2.6] as V3, planeHeroS: 1.15,
  hangar: [-20.0, 0, -9.5] as V3, tower: [16.0, 0, -11.0] as V3,
  fuelTruck: [-13.5, 0, 9.0] as V3, tug: [10.5, 0, 8.4] as V3, tanker: [3.4, 0, 6.6] as V3,
  runwayZ: 9, fred: [-3.4, 0, 8.2] as V3,
};

// ---------- OFFICE 1973 (Scene 02 dream · 04 burn · 05 zero) ----------
export const OFFICE = {
  cx: LOC_CX.office,
  desk: [-0.6, 0, 3.9] as V3, deskTop: TOP.desk, deskW: 3.4, deskD: 1.7,
  lamp: [-1.7, TOP.desk, 3.7] as V3, phone: [0.5, TOP.desk, 3.7] as V3,
  chair: [-0.6, 0, 2.5] as V3, chairZero: [-0.6, 0, 1.4] as V3, guest: [2.4, 0, 2.6] as V3,
  shelf: [7.0, 0, -9.4] as V3, files: [10.6, 0, -9.0] as V3, plant: [-8.6, 0, 3.2] as V3,
  cron: [8.2, 3.6, -11.7] as V3, clock: [9.4, 3.6, -11.7] as V3,
  map: [-2.4, 2.6, -11.7] as V3, chart: [2.2, 2.5, -11.7] as V3, door: [-7.0, 0, -11.5] as V3,
  crates: [-6.6, 0, 6.6] as V3, bills: [-0.6, TOP.desk, 3.6] as V3,
  fred: [-1.0, 0, 5.6] as V3, mapFred: [-1.8, 0, -9.2] as V3,
};

// ---------- BANK (Scene 06) ----------
export const BANK = {
  cx: LOC_CX.bank,
  vault: [3.4, 0, -3.2] as V3, pillarL: [-9.5, 0, 2.5] as V3, pillarR: [9.5, 0, 2.5] as V3,
  counter: [-3.2, 0, 5.0] as V3, counterTop: TOP.counter, counterW: 3.4,
  passbook: [-1.9, TOP.counter, 4.85] as V3, teller: [-1.2, 2.4, -6.0] as V3,
  plant: [6.6, 0, 2.2] as V3, robe: [-3.2, 0, 7.4] as V3,
  fred: [-1.0, 0, 4.4] as V3,
};

// ---------- VEGAS (Scene 08) ----------
export const VEGAS = {
  cx: LOC_CX.vegas, stripZ: -13.0,
  fred: [0.0, 0, 3.6] as V3, signMain: [0.0, 4.25, 0.4] as V3,
  carL: [-9.0, 0, 3.0] as V3, carR: [8.0, 0, 2.2] as V3, carPark: [-11.0, 0, 8.5] as V3,
  lampL: [-7.5, 0, 6.0] as V3, lampR: [7.5, 0, 6.0] as V3,
  palmL: [-13.0, 0, 4.0] as V3, palmR: [13.0, 0, 4.0] as V3,
};

// ---------- CASINO (Scene 01 hook-part · 09 table · 10 bet · 11 win) ----------
export const CASINO = {
  cx: LOC_CX.casino,
  table: [0, 0, 4.8] as V3, tableTop: TOP.felt, tableR: 1.7,
  lamp: [0, 3.4, 4.8] as V3,
  cards: [0, TOP.felt + 0.01, 4.45] as V3, chips: [1.9, TOP.felt + 0.02, 4.95] as V3, chipsBet: [1.05, TOP.felt + 0.02, 4.72] as V3,
  tray: [0.9, TOP.felt, 3.9] as V3, shoe: [-1.3, TOP.felt, 4.1] as V3,
  fred: [-1.8, 0, 6.6] as V3, dealer: [1.0, 0, 2.9] as V3,
  wheelPoster: [7.0, 3.0, -6.0] as V3,
  slotsBg: [-7.6, 0, 0.0] as V3, tableBG: [7.4, 0, 1.0] as V3, bar: [-10.5, 0, -4.0] as V3,
  cash: [0.6, 1.55, 6.7] as V3, sign27: [0.0, 2.3, 6.4] as V3,
};

// ---------- MEETING / HQ (Scene 07 panic · 13 invest · 14 boom · 15 empire) ----------
export const MEETING = {
  cx: LOC_CX.meeting,
  table: [0, 0, 4.9] as V3, tableTop: TOP.table, tableW: 5.6, tableD: 2.2,
  window: [-2.6, 2.9, -11.9] as V3, worldMap: [3.4, 2.8, -11.7] as V3,
  door: [14.6, 0, 6.0] as V3, credenza: [8.0, 0, -9.6] as V3, plant: [-9.0, 0, 3.0] as V3,
  fred: [-2.2, 0, 6.9] as V3, fredInvest: [3.6, 0, 8.5] as V3,
  invA: [-1.7, 0, 3.3] as V3, invB: [0.9, 0, 3.3] as V3, invC: [3.2, 0, 3.6] as V3,
};
export const HQ = {
  cx: LOC_CX.hq,
  desk: [0, 0, 5.9] as V3, deskTop: TOP.desk, check: [0, TOP.desk, 5.85] as V3,
  globe: [0, 3.6, 2.4] as V3, globeR: 2.9,
  towerL: [-8.0, 0, -5.0] as V3, towerR: [8.0, 0, -5.0] as V3,
  fred: [-2.3, 0, 6.4] as V3,
};
