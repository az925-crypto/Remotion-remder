// Camera TAKES for 11_fedex — one cinematic move per beat (movie-like grammar):
// fast push-in + split whip (hook), truck right (dream), low-angle tracking pan (fleet), slow dolly-in + tilt (burn),
// dramatic push + Dutch tilt (zero), zoom-in (bank), slow pull-back (panic), side-tracking pan (vegas),
// high-angle crane-down (table), close orbit (bet), heroic low-angle reveal (win), pan-up takeoff (monday),
// truck across the table (invest), energetic zoom-out (boom), orbital globe (empire), majestic pull-back (end).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {TOP, HOOK, OFFICE, AIRFIELD, INVOICE, BANK, BOARDROOM, VEGAS, CASINO, CASINO_EXIT, RUNWAY_M, CARGO, WORLD, RUNWAY_S} from './layout';

export const PROPS: Props = {
  hookPlane: [[HOOK.cx - 9.0, 1.2, 2.6], [3.0, 1.5, 3.0]],
  hookTable: [[HOOK.cx + 6.6, 0.9, 4.8], [1.6, 0.6, 1.1]],
  case5k: [[HOOK.cx + 6.0, HOOK.case5k[1], 4.6], [0.4, 0.3, 0.3]],
  crates: [[OFFICE.cx - 3.6, 0.5, 6.6], [0.7, 0.55, 0.7]],
  usaMap: [[OFFICE.cx - 2.6, 2.35, -0.55], [1.1, 0.85, 0.2]],
  chart: [[OFFICE.cx + 0.2, 2.35, -0.55], [0.85, 0.75, 0.2]],
  bills: [[OFFICE.cx - 0.6, TOP.desk + 0.1, 3.6], [0.45, 0.22, 0.4]],
  planeFleet: [[AIRFIELD.cx - 7.0, 1.2, 2.6], [3.0, 1.5, 3.0]],
  invoice: [[INVOICE.cx, 0.85, INVOICE.desk[2] + 0.1], [0.9, 1.1, 0.25]],
  vault: [[BANK.cx + 2.8, 1.7, 0.7], [1.5, 1.8, 0.5]],
  passbook: [[BANK.cx - 0.8, 0.62, 3.9], [0.75, 0.5, 0.25]],
  door: [[BOARDROOM.cx + 6.2, 1.1, 3.4], [0.7, 1.2, 0.3]],
  neonMain: [[VEGAS.cx + 1.0, 4.8, -0.6], [3.0, 1.1, 0.4]],
  table: [[CASINO.cx, 0.9, 4.8], [1.6, 0.5, 1.1]],
  cards: [[CASINO.cx - 0.1, 0.97, 4.7], [0.5, 0.15, 0.3]],
  chips: [[CASINO.cx + 1.75, 0.97, 4.95], [0.6, 0.3, 0.35]],
  cash: [[CASINO_EXIT.cx + 0.5, 1.12, 6.05], [0.4, 0.4, 0.3]],
  sign27: [[CASINO_EXIT.cx + 2.3, 1.95, 4.3], [1.0, 0.6, 0.2]],
  planeMonday: [[RUNWAY_M.cx, 1.2, 2.8], [3.0, 1.5, 3.0]],
  check: [[CARGO.cx, 0.55, CARGO.desk[2] + 0.12], [1.0, 0.55, 0.25]],
  globe: [[WORLD.cx, WORLD.globe[1], WORLD.globe[2]], WORLD.globeR],
  planeEnd: [[RUNWAY_S.cx + 6.0, 4.2, -7.0], [2.6, 1.5, 2.6]],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'fast push-in on the dark cargo plane, then a split whip/zoom to the green-neon table + the $5,000 case',
    keys: [
      K(R.hook, 'prop:hookPlane', 'FS', -12, 8, 50, {push: 1.14}),
      K(T('hook', 'kasino'), 'prop:hookTable', 'MS', 10, 12, 44, {move: 'whip', lead: 0.1, dur: 0.34, push: 1.0}),
    ],
  },
  {
    name: 'dream',
    why: 'slow truck right past the FedEx crates in the foreground to Fred pointing at the US route map',
    keys: [
      K(R.dream, ['goldman', 'prop:crates'], 'FS', -8, 7, 48, {push: 1.04}),
      K(T('dream', 'membangun'), 'prop:usaMap', 'MS', 6, 6, 44, {move: 'dolly', lead: 0.35, dur: 1.5, push: 1.0}),
    ],
  },
  {
    name: 'fleet',
    why: 'low-angle tracking pan following the cargo planes and the couriers on the apron',
    keys: [
      K(R.fleet, 'prop:planeFleet', 'FS', -6, -1, 52, {push: 1.05}),
      K(T('fleet', 'paket'), ['goldman', 'man', 'paperboy'], 'MS', 12, 3, 44, {move: 'pan', lead: 0.3, dur: 1.3, push: 1.04}),
    ],
  },
  {
    name: 'burn',
    why: 'slow dolly-in on the red bill stacks, then a tilt to the falling cash chart',
    keys: [
      K(R.burn, 'goldman', 'MS', 8, 4, 42, {push: 1.12}),
      K(T('burn', 'membengkak'), ['goldman', 'prop:bills'], 'MS', -12, 4, 44, {move: 'dolly', lead: 0.3, dur: 1.1, push: 1.06, crane: 10}),
    ],
  },
  {
    name: 'zero',
    why: 'dramatic slow push-in with a slight Dutch tilt onto the $24,000 DUE MONDAY invoice',
    keys: [
      K(R.zero, ['goldman', 'prop:invoice'], 'FS', 4, 10, 46, {push: 1.04, roll: 0.05}),
      K(T('zero', 'tagihan'), 'prop:invoice', 'MS', 0, 16, 44, {move: 'dolly', lead: 0.3, dur: 1.1, push: 1.0, roll: 0.06}),
    ],
  },
  {
    name: 'bank',
    why: 'slow zoom-in from the wide vault to Fred\'s panic and the dim $5,000 account screen',
    keys: [
      K(R.bank, ['goldman', 'prop:vault'], 'FS', 10, 8, 48, {push: 1.05}),
      K(T('bank', 'lima'), ['goldman', 'prop:passbook'], 'MS', -6, 6, 44, {move: 'dolly', lead: 0.3, dur: 1.1, push: 1.08}),
      K(T('bank', 'dolar'), 'arms:goldman', 'MCU', -8, 4, 40, {move: 'arc', lead: 0.15, dur: 0.6, push: 1.06}),
    ],
  },
  {
    name: 'panic',
    why: 'slow pull-back away from Fred as the three investors walk out of the boardroom',
    keys: [
      K(R.panic, 'goldman', 'MS', 8, 4, 44, {push: 1.06}),
      K(T('panic', 'menolak'), ['goldman', 'prop:door'], 'FS', 0, 6, 52, {move: 'dolly', lead: 0.35, dur: 1.6, fov1: 60, push: 0.96}),
    ],
  },
  {
    name: 'vegas',
    why: 'side-tracking pan right following Fred along the neon Strip',
    keys: [
      K(R.vegas, 'goldman', 'MS', 20, 4, 44, {push: 1.05}),
      K(T('vegas', 'Las'), 'prop:neonMain', 'MS', -12, 6, 48, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.0}),
    ],
  },
  {
    name: 'table',
    why: 'high-angle crane down onto the blackjack table under the pendant lamp',
    keys: [
      K(R.table, ['goldman', 'prop:table'], 'FS', 6, 40, 48, {crane: -24, push: 1.05}),
      K(T('table', 'mempertaruhkan'), ['goldman', 'banker'], 'MS', 12, 10, 46, {move: 'dolly', lead: 0.3, dur: 1.0, push: 1.05}),
    ],
  },
  {
    name: 'bet',
    why: 'close orbit on the green felt as the A + 10 open and the chip stack grows through the night',
    keys: [
      K(R.bet, ['goldman', 'prop:cards'], 'MS', -8, 26, 42, {push: 1.05}),
      K(T('bet', 'menggunung'), 'prop:chips', 'MS', 10, 24, 44, {move: 'arc', lead: 0.3, dur: 1.1, push: 1.0}),
    ],
  },
  {
    name: 'win',
    why: 'heroic low-angle slow reveal of Fred with the cash and the glowing $27,000',
    keys: [
      K(R.win, ['goldman', 'prop:cash'], 'MS', 0, -2, 40, {push: 0.99}),
      K(T('win', 'tujuh'), 'prop:sign27', 'MS', -6, 6, 44, {move: 'dolly', lead: 0.35, dur: 1.4, fov1: 52, push: 1.0}),
    ],
  },
  {
    name: 'monday',
    why: 'pan-up following the FedEx plane climbing into the golden morning sky',
    keys: [
      K(R.monday, 'prop:planeMonday', 'FS', -10, 6, 50, {push: 1.05}),
      K(T('monday', 'mengudara'), ['goldman', 'prop:planeMonday'], 'FS', 4, 6, 50, {move: 'pan', lead: 0.35, dur: 1.6, crane: -6, push: 1.03}),
    ],
  },
  {
    name: 'invest',
    why: 'smooth truck left-to-right across the long table as the investors read and nod',
    keys: [
      K(R.invest, ['banker', 'preacher', 'shopper2', 'goldman'], 'MS', -10, 5, 46, {push: 1.05}),
      K(T('invest', 'menyerah'), ['goldman', 'shopper2'], 'MS', 12, 5, 46, {move: 'dolly', lead: 0.35, dur: 1.6, push: 1.05}),
    ],
  },
  {
    name: 'boom',
    why: 'energetic zoom-out from the $11,000,000 cheque + coin rain, revealing the growing fleet behind',
    keys: [
      K(R.boom, 'prop:check', 'MS', 0, 14, 42, {push: 1.0}),
      K(T('boom', 'sebelas'), ['goldman', 'prop:check'], 'FS', 0, 7, 54, {move: 'dolly', lead: 0.3, dur: 1.4, fov1: 66, push: 0.97}),
    ],
  },
  {
    name: 'empire',
    why: 'smooth orbital camera around the floating glowing globe and its flight routes',
    keys: [
      K(R.empire, ['goldman', 'prop:globe'], 'FS', -20, 10, 50, {push: 1.04}),
      K(T('empire', 'miliaran'), ['goldman', 'prop:globe'], 'FS', 22, 8, 50, {move: 'arc', lead: 0.5, dur: 2.0, push: 1.04}),
    ],
  },
  {
    name: 'end',
    why: 'slow cinematic pull-back from Fred\'s silhouette as the plane climbs, then hold',
    keys: [
      K(R.end, ['goldman', 'prop:planeEnd'], 'FS', 0, 6, 54, {push: 1.03}),
      K(T('end', 'segalanya'), 'goldman', 'FS', 0, 8, 50, {move: 'dolly', lead: 0.35, dur: 1.7, fov1: 74, push: 0.98}),
    ],
  },
];

export const KICKS: Kick[] = [
  {t: R.hook, a: 0.7, z: 0.03},
  {t: R.panic, a: 0.8, z: 0.035},
  {t: R.win, a: 0.9, z: 0.04},
  {t: R.boom, a: 0.8, z: 0.035},
  {t: R.end, a: 0.7, z: 0.03},
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: R.win, a: 0.22}];
