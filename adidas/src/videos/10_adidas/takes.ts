// Camera TAKES for 10_adidas — one setup per diorama with deliberately varied grammar:
// bird's-eye reveal, warm two-shot, horizontal travel, low-angle tracking, top-down, whip-pans,
// high-angle river travel, side-tracking, tilt-down/up, symmetrical three-shot, majestic pull-back.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  medal: [[-2.4, 1.7, 5.6], [0.85, 0.6, 0.25]],
  contract: [[0, 0.82, 5.3], [0.62, 0.6, 0.5]],
  bridge: [[0, 0.5, 7.2], [1.9, 0.6, 1.1]],
  adiFacade: [[-4.6, 2.8, 2.6], [2.1, 2.5, 1.9]],
  pumaFacade: [[4.6, 2.8, 2.6], [2.1, 2.5, 1.9]],
  barber: [[0, 1.2, 4.6], [1.4, 1.4, 0.4]],
  pitch: [[0, 0.3, 8.6], [7, 0.3, 1.8]],
  graveL: [[-5.0, 0.6, 5.5], [0.42, 0.62, 0.18]],
  graveR: [[5.0, 0.6, 5.5], [0.42, 0.62, 0.18]],
  adiTower: [[-3.4, 6.0, 3.0], [1.5, 5.5, 1.3]],
  pumaTower: [[3.4, 6.0, 3.0], [1.5, 5.5, 1.3]],
  shoesLow: [[0, 0.4, 6.6], [0.9, 0.4, 0.5]],
  bakeryL: [[-4.6, 1.8, 3.0], [1.7, 1.9, 1.3]],
  city: [[0, 1.6, 6.0], [10.8, 3.2, 8.5]],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'start on the two brothers, then rise into a wide, dramatic bird\'s-eye of the whole split town',
    keys: [
      K(R.hook, ['goldman', 'shopper2'], 'FS', 0, 12, 52, {push: 1.04}),
      K(T('hook', 'Adidas'), 'prop:city', 'FS', 0, 46, 50, {move: 'dolly', lead: 0.35, dur: 1.6, fov1: 56}),
    ],
  },
  {
    name: 'origin',
    why: 'warm medium two-shot at the shared workbench, slow push-in',
    keys: [K(R.origin, ['goldman', 'shopper2'], 'MS', 10, 6, 40, {push: 1.1})],
  },
  {
    name: 'team',
    why: 'horizontal travel from the designer\'s bench (left) to the showroom salesman (right)',
    keys: [
      K(R.team, 'goldman', 'MS', 6, 5, 44, {push: 1.04}),
      K(T('team', 'karismatik'), ['shopper2', 'woman', 'shopper'], 'MS', -8, 5, 46, {move: 'dolly', lead: 0.2, dur: 1.0, push: 1.04}),
    ],
  },
  {
    name: 'success',
    why: 'low-angle tracking on the runner\'s feet, then tilt up to the podium and gold medal',
    keys: [
      K(R.success, 'youngman', 'FS', 6, 0, 50, {push: 1.02}),
      K(T('success', 'Olimpiade'), 'prop:medal', 'MS', -6, 8, 46, {move: 'dolly', lead: 0.25, dur: 0.9, push: 1.06}),
    ],
  },
  {
    name: 'crack',
    why: 'cold slow push-in across the meeting table toward the empty gap between them',
    keys: [K(R.crack, ['goldman', 'shopper2'], 'MS', 0, 4, 42, {push: 1.16})],
  },
  {
    name: 'split',
    why: 'top-down on the torn contract, then a hard whip to the brothers back-to-back',
    keys: [
      K(R.split, 'prop:contract', 'FS', 0, 80, 44, {push: 1.02}),
      K(T('split', 'bertegur'), ['goldman', 'shopper2'], 'FS', 0, 6, 54, {move: 'whip', lead: 0.12, dur: 0.35, push: 1.04}),
    ],
  },
  {
    name: 'river',
    why: 'high-angle travel along the flowing river from above the stone bridge',
    keys: [
      K(R.river, 'prop:bridge', 'FS', 0, 34, 54, {push: 1.04}),
      K(T('river', 'sungai'), ['man', 'mechanic'], 'MS', 6, 10, 46, {move: 'dolly', lead: 0.2, dur: 1.0, push: 1.04}),
    ],
  },
  {
    name: 'brands',
    why: 'whip-pan from the ADIDAS facade across the river to the PUMA facade',
    keys: [
      K(R.brands, 'goldman', 'MS', 6, 8, 44, {push: 1.03}),
      K(T('brands', 'selatan'), 'shopper2', 'MS', -6, 8, 44, {move: 'whip', lead: 0.12, dur: 0.35, push: 1.05}),
    ],
  },
  {
    name: 'town',
    why: 'elevated wide travel along the centre line of the divided main street',
    keys: [
      K(R.town, ['man', 'mechanic'], 'FS', 0, 20, 56, {push: 1.03}),
      K(T('town', 'terbelah'), ['shopper', 'youngwoman'], 'FS', 0, 20, 56, {move: 'dolly', lead: 0.2, dur: 1.1, push: 1.04}),
    ],
  },
  {
    name: 'divide',
    why: 'three rapid whips: rival bakeries, rival barber poles, then the two football teams',
    keys: [
      K(R.divide, 'prop:bakeryL', 'FS', 0, 6, 52, {push: 1.03}),
      K(T('divide', 'tukang'), 'prop:barber', 'MS', 0, 6, 40, {move: 'whip', lead: 0.12, dur: 0.3, push: 1.04}),
      K(T('divide', 'bermusuhan'), 'prop:pitch', 'FS', 0, 16, 54, {move: 'whip', lead: 0.12, dur: 0.3, push: 1.04}),
    ],
  },
  {
    name: 'nick',
    why: 'side-tracking along the line of townsfolk all bowing their heads at each other\'s shoes',
    keys: [
      K(R.nick, ['man', 'woman', 'shopper', 'youngwoman'], 'FS', 0, 4, 58, {push: 1.03}),
      K(T('nick', 'Menunduk'), ['youngwoman', 'banker'], 'FS', 0, 4, 58, {move: 'dolly', lead: 0.2, dur: 1.1, push: 1.03}),
    ],
  },
  {
    name: 'look',
    why: 'medium two-shot, rapid tilt-down to the shoes, then tilt-up to the annoyed faces',
    keys: [
      K(R.look, ['shopper2', 'goldman'], 'MS', 0, 6, 42, {push: 1.03}),
      K(T('look', 'sepatunya'), 'prop:shoesLow', 'MCU', 0, 30, 40, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.05}),
      K(T('look', 'mengobrol'), ['shopper2', 'goldman'], 'MCU', 0, 8, 40, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.04}),
    ],
  },
  {
    name: 'world',
    why: 'symmetrical three-shot under the night spotlights with a slow push-in',
    keys: [K(R.world, ['goldman', 'youngman', 'shopper2'], 'FS', 0, 4, 56, {push: 1.06})],
  },
  {
    name: 'grave',
    why: 'start close on RUDOLF\'s grave, then a slow pull-back/pan across the wide grass to ADI\'s grave',
    keys: [
      K(R.grave, 'prop:graveL', 'WS', -4, 8, 50, {push: 1.03}),
      K(T('grave', 'dimakamkan'), 'prop:graveR', 'WS', 4, 8, 50, {move: 'dolly', lead: 0.25, dur: 1.2, fov1: 80}),
    ],
  },
  {
    name: 'karma',
    why: 'dramatic low-angle tilt-up the two glass towers as the billions rise',
    keys: [
      K(R.karma, ['goldman', 'shopper2'], 'FS', -6, 2, 66, {push: 1.03}),
      K(T('karma', 'miliaran'), ['goldman', 'shopper2'], 'FS', 6, 30, 66, {move: 'dolly', lead: 0.2, dur: 1.1, fov1: 74}),
    ],
  },
  {
    name: 'end',
    why: 'silhouettes at both ends of the bridge, majestic slow pull-back, hold at the end',
    keys: [
      K(R.end, ['goldman', 'shopper2'], 'FS', 0, 6, 50, {push: 1.03}),
      K(T('end', 'selamanya'), ['goldman', 'shopper2'], 'FS', 0, 8, 46, {move: 'dolly', lead: 0.25, dur: 1.3, fov1: 76}),
    ],
  },
];

export const KICKS: Kick[] = [
  {t: R.hook, a: 0.7, z: 0.03},
  {t: R.split, a: 1.0, z: 0.045},
  {t: R.grave, a: 0.7, z: 0.03},
  {t: R.karma, a: 0.9, z: 0.04},
  {t: R.end, a: 0.8, z: 0.035},
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: R.split, a: 0.24}];