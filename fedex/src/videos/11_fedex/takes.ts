// Camera TAKES for 11_fedex — one setup per diorama with deliberately varied grammar:
// split whip (hook), warm office two-shots, elevated runway travel, cold boardroom push, neon follow,
// high-diagonal blackjack, tilt to the felt, hero low-angle cheque, globe pan, majestic pull-back.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {HOOK, OFFICE, AIRFIELD, INVOICE, BANK, BOARDROOM, VEGAS, CASINO, CASINO_EXIT, RUNWAY_M, CARGO, WORLD, RUNWAY_S} from './layout';

export const PROPS: Props = {
  hookPlane: [[HOOK.cx - 7.5, 1.2, 3.2], [3.0, 1.5, 3.0]],
  hookTable: [[HOOK.cx + 6.0, 0.9, 4.2], [1.6, 0.6, 1.2]],
  usaMap: [[OFFICE.cx - 1.6, 2.15, -0.4], [1.2, 0.9, 0.2]],
  billStack: [[OFFICE.cx - 3.4, 0.4, 5.4], [0.7, 0.5, 0.5]],
  invoice: [[INVOICE.cx, 1.0, 4.0], [0.9, 1.1, 0.2]],
  vault: [[BANK.cx + 2.4, 1.7, 0.4], [1.4, 1.7, 0.5]],
  passbook: [[BANK.cx - 0.6, 1.0, 3.9], [0.7, 0.9, 0.2]],
  planeFleet: [[AIRFIELD.cx - 7.0, 1.2, 3.0], [3.0, 1.5, 3.0]],
  planeMonday: [[RUNWAY_M.cx, 1.2, 3.0], [3.0, 1.5, 3.0]],
  planeEnd: [[RUNWAY_S.cx + 5.0, 3.6, -6.0], [2.6, 1.5, 2.6]],
  check: [[CARGO.cx, 0.9, 5.5], [1.3, 0.7, 0.25]],
  globe: [[WORLD.cx, 2.4, 2.0], 3.0],
  neonMain: [[VEGAS.cx + 3.0, 4.6, -0.5], [3.0, 1.2, 0.5]],
  table: [[CASINO.cx, 0.9, 4.4], [1.6, 0.5, 1.1]],
  cards: [[CASINO.cx, 0.94, 4.1], [0.5, 0.15, 0.35]],
  chips: [[CASINO.cx + 1.7, 0.94, 4.6], [0.4, 0.3, 0.3]],
  cash: [[CASINO_EXIT.cx + 0.55, 1.12, 5.75], [0.4, 0.4, 0.3]],
  sign27: [[CASINO_EXIT.cx + 1.9, 1.7, 3.4], [1.0, 0.6, 0.2]],
  door: [[BOARDROOM.cx + 5.6, 1.1, 3.2], [0.7, 1.2, 0.3]],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'split teaser: dark cargo runway (empty tank) -> whip to the green neon blackjack table + $5,000 case',
    keys: [
      K(R.hook, 'prop:hookPlane', 'FS', -12, 8, 50, {push: 1.05}),
      K(T('hook', 'kasino'), 'prop:hookTable', 'MS', 10, 12, 44, {move: 'whip', lead: 0.12, dur: 0.35, push: 1.06}),
    ],
  },
  {
    name: 'dream',
    why: 'warm office two-shot: Fred at the route map, then a push on the map',
    keys: [
      K(R.dream, ['goldman', 'prop:usaMap'], 'FS', 8, 8, 46, {push: 1.05}),
      K(T('dream', 'membangun'), 'prop:usaMap', 'MS', 4, 10, 42, {move: 'arc', lead: 0.2, dur: 0.75, push: 1.06}),
    ],
  },
  {
    name: 'fleet',
    why: 'elevated travel along the apron: cargo planes -> couriers delivering packages',
    keys: [
      K(R.fleet, ['goldman', 'prop:planeFleet'], 'FS', -16, 10, 52, {push: 1.04}),
      K(T('fleet', 'paket'), ['man', 'paperboy'], 'MS', 12, 5, 44, {move: 'dolly', lead: 0.2, dur: 1.0, push: 1.05}),
    ],
  },
  {
    name: 'burn',
    why: 'office: Fred worried, then a dolly onto the ballooning bills',
    keys: [
      K(R.burn, 'goldman', 'MS', 8, 4, 42, {push: 1.1}),
      K(T('burn', 'membengkak'), 'prop:billStack', 'MS', -12, 8, 40, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.06}),
    ],
  },
  {
    name: 'zero',
    why: 'dark office: the $24,000 invoice, tilt down to the big figure',
    keys: [
      K(R.zero, ['goldman', 'prop:invoice'], 'FS', 6, 8, 46, {push: 1.05}),
      K(T('zero', 'tagihan'), 'prop:invoice', 'MCU', 0, 22, 42, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.07}),
    ],
  },
  {
    name: 'bank',
    why: 'bank: wide on Fred + vault, then in on the panicking founder',
    keys: [
      K(R.bank, ['goldman', 'prop:vault'], 'FS', 8, 8, 48, {push: 1.05}),
      K(T('bank', 'lima'), 'arms:goldman', 'MCU', -10, 4, 40, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.06}),
    ],
  },
  {
    name: 'panic',
    why: 'cold boardroom: three investors walk out past Fred, then hold on him alone',
    keys: [
      K(R.panic, ['goldman', 'banker', 'preacher', 'shopper2'], 'FS', 0, 8, 54, {push: 1.04}),
      K(T('panic', 'menolak'), 'goldman', 'MS', 8, 4, 42, {move: 'dolly', lead: 0.2, dur: 0.9, push: 1.06}),
    ],
  },
  {
    name: 'vegas',
    why: 'neon strip at night: follow Fred carrying the case under the lights',
    keys: [
      K(R.vegas, ['goldman', 'prop:neonMain'], 'FS', 0, 6, 52, {push: 1.04}),
      K(T('vegas', 'terbang'), 'goldman', 'MS', 12, 4, 42, {move: 'dolly', lead: 0.2, dur: 0.9, push: 1.05}),
    ],
  },
  {
    name: 'table',
    why: 'high diagonal on the blackjack table, then in on tense Fred',
    keys: [
      K(R.table, ['goldman', 'banker'], 'MS', 12, 10, 46, {push: 1.05}),
      K(T('table', 'blackjack'), 'prop:table', 'MS', 0, 28, 42, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.05}),
    ],
  },
  {
    name: 'bet',
    why: 'on the green felt: the A + 10, then a push onto the growing chip stack',
    keys: [
      K(R.bet, 'prop:cards', 'MS', 0, 30, 42, {push: 1.05}),
      K(T('bet', 'menggunung'), 'prop:chips', 'MCU', 6, 26, 40, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.07}),
    ],
  },
  {
    name: 'win',
    why: 'hero on Fred + the cash, then in on the glowing $27,000 sign',
    keys: [
      K(R.win, ['goldman', 'prop:cash'], 'MS', 10, 6, 46, {push: 1.05}),
      K(T('win', 'tujuh'), 'prop:sign27', 'MCU', -6, 6, 40, {move: 'pan', lead: 0.2, dur: 0.7, push: 1.06}),
    ],
  },
  {
    name: 'monday',
    why: 'golden dawn: refuel the plane, then a pull-back as the fleet takes off',
    keys: [
      K(R.monday, ['goldman', 'prop:planeMonday'], 'FS', -12, 8, 50, {push: 1.04}),
      K(T('monday', 'mengudara'), 'prop:planeMonday', 'FS', 6, 10, 48, {move: 'dolly', lead: 0.25, dur: 1.1, fov1: 62, push: 1.03}),
    ],
  },
  {
    name: 'invest',
    why: 'bright boardroom: the investors, impressed',
    keys: [
      K(R.invest, ['banker', 'preacher', 'shopper2'], 'MS', 0, 6, 48, {push: 1.05}),
      K(T('invest', 'menyerah'), 'goldman', 'MS', 6, 4, 42, {move: 'pan', lead: 0.2, dur: 0.9, push: 1.05}),
    ],
  },
  {
    name: 'boom',
    why: 'the $11,000,000 cheque + coin rain, pull back to the growing fleet behind',
    keys: [
      K(R.boom, ['goldman', 'prop:check'], 'FS', 0, 8, 50, {push: 1.04}),
      K(T('boom', 'sebelas'), 'prop:check', 'MS', 0, 18, 42, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.06}),
    ],
  },
  {
    name: 'empire',
    why: 'the globe hero, then a slow pan to Fred beside it',
    keys: [
      K(R.empire, 'prop:globe', 'FS', 0, 10, 50, {push: 1.04}),
      K(T('empire', 'miliaran'), ['goldman', 'prop:globe'], 'MS', -14, 6, 46, {move: 'pan', lead: 0.25, dur: 1.1, push: 1.05}),
    ],
  },
  {
    name: 'end',
    why: 'silhouette at golden hour, majestic slow pull-back, hold',
    keys: [
      K(R.end, ['goldman', 'prop:planeEnd'], 'FS', 0, 6, 52, {push: 1.03}),
      K(T('end', 'segalanya'), 'goldman', 'FS', 0, 8, 48, {move: 'dolly', lead: 0.25, dur: 1.3, fov1: 72, push: 1.02}),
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
