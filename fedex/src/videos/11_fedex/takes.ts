// Camera TAKES for 11_fedex — one cinematic move per beat (smooth, never a static CCTV feel).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {TOP, AIRPORT, OFFICE, BANK, VEGAS, CASINO, MEETING, HQ} from './layout';

export const PROPS: Props = {
  hookPlane: [[AIRPORT.cx, 1.4, 2.6], [3.2, 1.6, 3.2]],
  hookTable: [[CASINO.cx, 1.0, 4.8], [1.9, 0.6, 1.3]],
  crates: [[OFFICE.cx - 6.6, 0.5, 6.6], [0.8, 0.6, 0.8]],
  usaMap: [[OFFICE.cx - 2.4, 2.6, -11.7], [1.6, 1.1, 0.2]],
  bills: [[OFFICE.cx - 0.6, TOP.desk + 0.2, 3.6], [1.3, 0.3, 0.6]],
  chart: [[OFFICE.cx + 2.2, 2.5, -11.9], [1.2, 0.9, 0.2]],
  planeFleet: [[AIRPORT.cx - 3.0, 1.7, 3.0], [8.0, 2.2, 3.2]],
  invoice: [[OFFICE.cx - 0.6, 0.9, OFFICE.desk[2]], [0.62, 0.3, 0.78]],
  vault: [[BANK.cx + 3.4, 2.0, -3.2], [1.8, 1.9, 0.6]],
  passbook: [[BANK.cx + 0.9, 1.72, 5.75], [0.78, 0.55, 0.2]],
  neonMain: [[VEGAS.cx, 4.25, 0.4], [2.3, 0.72, 0.3]],
  table: [[CASINO.cx, 1.0, 4.8], [1.8, 0.6, 1.3]],
  mtable: [[MEETING.cx, 0.85, 4.9], [2.9, 0.55, 1.15]],
  cards: [[CASINO.cx + 0.35, 1.0, 4.55], [0.9, 0.2, 0.55]],
  chips: [[CASINO.cx + 1.9, 1.0, 4.95], [0.6, 0.3, 0.35]],
  cash: [[CASINO.cx + 0.0, 1.55, 6.7], [0.55, 0.45, 0.3]],
  sign27: [[CASINO.cx + 0.0, 2.3, 6.4], [0.8, 0.42, 0.2]],
  door: [[MEETING.cx + 14.6, 1.3, 6.0], [0.8, 1.3, 0.3]],
  planeMonday: [[AIRPORT.cx, 3.6, 2.6], [3.6, 4.0, 3.4]],
  check: [[HQ.cx, 0.9, 5.6], [1.15, 0.3, 0.55]],
  globe: [[HQ.cx, HQ.globe[1], HQ.globe[2]], HQ.globeR],
  planeEnd: [[AIRPORT.cx, 3.0, 2.6], [3.2, 1.6, 3.2]],
};

export const TAKES: Take[] = [
  {name: 'hook', why: 'low-angle night cargo plane, then a split fast-cut to the blackjack table + $5,000 case',
    keys: [
      K(R.hook, 'prop:hookPlane', 'FS', -14, 0, 52, {push: 1.12}),
      K(T('hook', 'kasino'), ['goldman', 'prop:hookTable'], 'MS', 8, 10, 46, {move: 'whip', lead: 0.1, dur: 0.34, push: 1.06, smooth: 0}),
    ]},
  {name: 'dream', why: 'slow dolly-in from a 3/4 right angle onto Fred, the route map behind him',
    keys: [
      K(R.dream, ['goldman', 'prop:usaMap'], 'FS', 6, 8, 48, {push: 1.04}),
      K(T('dream', 'membangun'), ['goldman', 'prop:usaMap'], 'MS', 6, 8, 46, {move: 'dolly', lead: 0.35, dur: 1.6, push: 1.0}),
    ]},
  {name: 'fleet', why: 'smooth truck right following the planes + couriers on the bright apron',
    keys: [
      K(R.fleet, 'prop:planeFleet', 'FS', -18, 10, 52, {push: 1.04}),
      K(T('fleet', 'paket'), ['man', 'paperboy'], 'MS', 16, 5, 46, {move: 'dolly', lead: 0.3, dur: 1.4, push: 1.02}),
    ]},
  {name: 'burn', why: 'Dutch tilt + fast push-in on the bill piles and the falling cash chart',
    keys: [
      K(R.burn, 'goldman', 'MS', 8, 4, 44, {roll: -0.07, push: 1.16}),
      K(T('burn', 'membengkak'), ['goldman', 'prop:bills'], 'MS', -10, 6, 46, {move: 'dolly', lead: 0.25, dur: 0.9, push: 1.04, roll: -0.06}),
    ]},
  {name: 'zero', why: 'high-angle 45 deg slow zoom-in on the $24,000 invoice on the desk',
    keys: [
      K(R.zero, ['goldman', 'prop:invoice'], 'FS', 6, 45, 48, {push: 1.04}),
      K(T('zero', 'tagihan'), 'prop:invoice', 'MS', 0, 42, 44, {move: 'dolly', lead: 0.3, dur: 1.2, push: 1.0, smooth: 0}),
    ]},
  {name: 'bank', why: 'push-in from the wide vault to Fred + the dim $5,000 balance screen',
    keys: [
      K(R.bank, ['goldman', 'prop:vault'], 'MS', 8, 10, 48, {push: 1.04}),
      K(T('bank', 'lima'), ['goldman', 'prop:passbook'], 'MS', -6, 8, 46, {move: 'dolly', lead: 0.3, dur: 1.1, push: 1.02}),
    ]},
  {name: 'panic', why: 'slow dramatic pull-back as the investors walk out of the board room',
    keys: [
      K(R.panic, ['goldman', 'prop:mtable'], 'FS', 6, 8, 52, {push: 1.04}),
      K(T('panic', 'menolak'), ['goldman', 'prop:door'], 'FS', 4, 6, 58, {move: 'dolly', lead: 0.35, dur: 1.6, fov1: 66, push: 0.98}),
    ]},
  {name: 'vegas', why: 'heroic low-angle tracking shot, camera retreating in front of Fred on the Strip',
    keys: [
      K(R.vegas, ['goldman', 'prop:neonMain'], 'FS', 4, 4, 50, {push: 1.03, sy: -0.14}),
      K(T('vegas', 'Las'), ['goldman', 'prop:neonMain'], 'FS', 2, 5, 48, {move: 'dolly', lead: 0.4, dur: 1.6, push: 1.05, sy: -0.14}),
    ]},
  {name: 'table', why: 'high-angle crane-down, tilting slowly onto the blackjack table',
    keys: [
      K(R.table, ['goldman', 'prop:table'], 'FS', 6, 42, 50, {crane: -26, push: 1.04}),
      K(T('table', 'mempertaruhkan'), 'prop:table', 'MS', 0, 20, 44, {push: 1.0}),
    ]},
  {name: 'bet', why: 'dynamic close orbit to the right as the cards open and the chips grow',
    keys: [
      K(R.bet, 'prop:cards', 'MS', -10, 28, 42, {push: 1.04}),
      K(T('bet', 'menggunung'), 'prop:chips', 'MS', 12, 24, 42, {move: 'arc', lead: 0.3, dur: 1.1, push: 1.0}),
    ]},
  {name: 'win', why: 'low-angle slow tilt-up + zoom-out revealing Fred, the cash and the glowing $27,000',
    keys: [
      K(R.win, ['goldman', 'prop:cash', 'prop:sign27'], 'MS', 0, -2, 46, {push: 1.0}),
      K(T('win', 'tujuh'), ['goldman', 'prop:sign27'], 'MS', -4, 6, 54, {move: 'dolly', lead: 0.35, dur: 1.5, fov1: 62, push: 0.98, smooth: 0}),
    ]},
  {name: 'monday', why: 'pan + tilt-up following the FedEx plane climbing into the sunrise',
    keys: [
      K(R.monday, 'prop:planeMonday', 'FS', -8, 6, 52, {push: 1.06}),
      K(T('monday', 'mengudara'), 'prop:planeMonday', 'FS', 4, 5, 52, {move: 'pan', lead: 0.35, dur: 1.6, crane: 6, push: 1.02}),
    ]},
  {name: 'invest', why: 'smooth truck right past the row of nodding investors',
    keys: [
      K(R.invest, ['banker', 'preacher', 'shopper2'], 'MS', -10, 4, 46, {push: 1.05}),
      K(T('invest', 'menyerah'), 'goldman', 'MS', 12, 5, 48, {move: 'dolly', lead: 0.35, dur: 1.6, push: 1.02}),
    ]},
  {name: 'boom', why: 'push-in with a micro-shake as the $11,000,000 cheque lands and coins rain',
    keys: [
      K(R.boom, ['goldman', 'prop:check'], 'MS', 0, 22, 46, {push: 1.0, smooth: 0}),
      K(T('boom', 'sebelas'), ['goldman', 'prop:check'], 'FS', 0, 16, 56, {move: 'dolly', lead: 0.28, dur: 1.3, fov1: 66, push: 0.98}),
    ]},
  {name: 'empire', why: 'slow orbital pan around the glowing globe and its gold route arcs',
    keys: [
      K(R.empire, ['goldman', 'prop:globe'], 'FS', -20, 10, 52, {push: 1.03}),
      K(T('empire', 'miliaran'), 'prop:globe', 'FS', 24, 8, 52, {move: 'arc', lead: 0.5, dur: 2.0, push: 1.03}),
    ]},
  {name: 'end', why: 'dramatic low-angle slow pull-back from Fred watching the plane at golden hour, then hold',
    keys: [
      K(R.end, ['goldman', 'prop:planeEnd'], 'FS', 0, -2, 54, {push: 1.02}),
      K(T('end', 'segalanya'), 'goldman', 'FS', 0, 6, 50, {move: 'dolly', lead: 0.35, dur: 1.7, fov1: 76, push: 0.97}),
    ]},
];

export const KICKS: Kick[] = [
  {t: R.hook, a: 0.7, z: 0.03},
  {t: R.panic, a: 0.85, z: 0.04},
  {t: R.win, a: 0.9, z: 0.04},
  {t: T('boom', 'sebelas'), a: 0.85, z: 0.045},
  {t: R.end, a: 0.7, z: 0.03},
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: R.win, a: 0.2}];
