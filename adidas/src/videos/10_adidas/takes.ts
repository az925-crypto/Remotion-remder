// Camera TAKES for 10_adidas: continuous moves — establishing FS on each new beat, push-ins landing on
// the narration word, arcs/pans between the two brothers and a couple of whip reveals (03_CAMERA_GRAMMAR.md).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  factory: [[0, 2.7, 2.1], [4.1, 2.7, 2.0]],
  shoe_h: [[0, 0.5, 6.8], [1.4, 0.6, 0.8]],
  board_ad: [[-4.6, 2.05, 6.1], [1.35, 0.75, 0.25]],
  board_pu: [[4.6, 2.05, 6.1], [1.35, 0.75, 0.25]],
  board_l2: [[-2.6, 2.05, 6.0], [1.35, 0.75, 0.25]],
  board_r2: [[2.6, 2.05, 6.0], [1.35, 0.75, 0.25]],
  shoe_l: [[-2.7, 0.32, 7.6], [0.6, 0.38, 0.3]],
  shoe_r: [[2.7, 0.32, 7.6], [0.6, 0.38, 0.3]],
  medal: [[0, 1.6, 5.4], [0.45, 0.55, 0.25]],
  medal2: [[0, 1.7, 5.5], [0.45, 0.55, 0.25]],
  river: [[0, 0.05, 7.2], [1.0, 0.1, 3.6]],
  bridge: [[0, 0.5, 7.2], [1.6, 0.5, 1.0]],
  check: [[0, 2.4, 5.6], [1.4, 0.7, 0.12]],
  money: [[0, 3.1, 5.2], [1.4, 0.7, 0.12]],
  sign_div: [[0, 1.48, 5.3], [0.7, 0.6, 0.15]],
  grave_l: [[-3.2, 0.6, 6.6], [0.42, 0.62, 0.18]],
  grave_r: [[3.2, 0.6, 6.6], [0.42, 0.62, 0.18]],
  shoe_lk: [[0.9, 0.32, 6.6], [0.45, 0.3, 0.25]],
  shoe_wd: [[0, 0.55, 6.9], [0.8, 0.6, 0.45]],
  shoe_k: [[0, 0.6, 6.9], [0.95, 0.6, 0.5]],
  shoe_e1: [[-1.15, 0.4, 6.5], [0.78, 0.45, 0.35]],
  shoe_e2: [[1.15, 0.4, 6.5], [0.78, 0.45, 0.35]],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'establish the whole shoe town + the two rival crowds, then arc onto the giant split sneaker',
    keys: [
      K(R.hook, ['goldman', 'shopper2'], 'FS', 10, 14, 54, {push: 1.06}),
      K(T('hook', 'Adidas'), 'prop:shoe_h', 'FS', -6, 6, 52, {move: 'arc', lead: 0.25, dur: 0.9, push: 1.08}),
    ],
  },
  {
    name: 'origin',
    why: 'the two brothers open the factory together; dolly wide to the shuhfabrik facade',
    keys: [
      K(R.origin, ['goldman', 'shopper2'], 'MS', 12, 8, 44, {push: 1.05}),
      K(T('origin', 'Adi'), ['goldman', 'shopper2'], 'FS', -8, 8, 50, {move: 'dolly', lead: 0.2, dur: 0.85, push: 1.05}),
    ],
  },
  {
    name: 'team',
    why: 'contrast: the quiet designer brother and the charismatic salesman brother',
    keys: [
      K(R.team, ['goldman', 'shopper2'], 'MS', 14, 5, 42, {push: 1.06}),
      K(T('team', 'karismatik'), 'arms:shopper2', 'MCU', -12, 4, 38, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.07}),
    ],
  },
  {
    name: 'success',
    why: 'the shoes win Olympic gold — push onto the medal, then the celebrating pair',
    keys: [
      K(R.success, ['goldman', 'shopper2', 'youngman'], 'FS', 10, 8, 44, {push: 1.05}),
      K(T('success', 'Olimpiade'), 'prop:medal', 'MS', -8, 6, 38, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.1}),
    ],
  },
  {
    name: 'crack',
    why: 'suspicion creeps in — the brothers slowly turn away from each other',
    keys: [
      K(R.crack, 'goldman', 'FS', -12, 6, 46, {push: 1.06}),
      K(T('crack', 'retak'), 'shopper2', 'MCU', -12, 3, 38, {move: 'whip', lead: 0.1, dur: 0.3, push: 1.06}),
      K(T('crack', 'curiga'), ['goldman', 'shopper2'], 'MS', 6, 4, 48, {move: 'pullpush', lead: 0.2, dur: 0.75, push: 1.05}),
    ],
  },
  {
    name: 'split',
    why: '1948 split — back-to-back, then reveal the cracked factory wall',
    keys: [
      K(R.split, ['goldman', 'shopper2'], 'FS', 0, 7, 44, {push: 1.07}),
      K(T('split', 'bertegur'), ['goldman', 'shopper2'], 'MS', -10, 6, 46, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.05}),
    ],
  },
  {
    name: 'river',
    why: 'the river splits the town: establish the canal + bridge, then the two banks',
    keys: [
      K(R.river, 'prop:bridge', 'FS', 0, 16, 48, {push: 1.05}),
      K(T('river', 'sungai'), ['goldman', 'shopper2'], 'FS', -6, 6, 44, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.06}),
    ],
  },
  {
    name: 'brands',
    why: 'the two new names: ADIDAS board (north) then PUMA board (south)',
    keys: [
      K(R.brands, 'prop:board_l2', 'MS', 8, 8, 40, {push: 1.06}),
      K(T('brands', 'selatan'), 'prop:board_r2', 'MS', -8, 8, 40, {move: 'pan', lead: 0.15, dur: 0.55, push: 1.06}),
      K(T('brands', 'Puma'), ['goldman', 'shopper2'], 'FS', 0, 8, 46, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.05}),
    ],
  },
  {
    name: 'town',
    why: 'the whole town splits down the middle into two glaring camps',
    keys: [
      K(R.town, ['man', 'mechanic', 'woman', 'shopper', 'youngwoman', 'banker'], 'FS', 8, 10, 66, {push: 1.05}),
      K(T('town', 'terbelah'), 'arms:man', 'MS', -10, 4, 40, {move: 'pan', lead: 0.15, dur: 0.6, push: 1.05}),
    ],
  },
  {
    name: 'divide',
    why: 'separate bakeries and barbers — pan from the Adidas side to the Puma side',
    keys: [
      K(R.divide, 'goldman', 'MS', 10, 6, 44, {push: 1.05}),
      K(T('divide', 'tukang'), 'prop:sign_div', 'MS', 6, 8, 40, {move: 'pan', lead: 0.15, dur: 0.6, push: 1.05}),
      K(T('divide', 'bermusuhan'), 'shopper2', 'MS', -10, 6, 44, {move: 'pan', lead: 0.2, dur: 0.7, push: 1.05}),
    ],
  },
  {
    name: 'nick',
    why: 'the "Kota Leher Menunduk" nickname board + heads tilted down at shoes',
    keys: [
      K(R.nick, ['man', 'shopper'], 'FS', 8, 6, 42, {push: 1.06}),
      K(T('nick', 'Menunduk'), 'prop:check', 'MS', -6, 10, 40, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.06}),
    ],
  },
  {
    name: 'look',
    why: 'intimate: check the brand on the shoe before you dare to speak',
    keys: [
      K(R.look, ['shopper2', 'goldman'], 'MS', 14, 3, 40, {push: 1.06}),
      K(T('look', 'sepatunya'), 'prop:shoe_lk', 'MCU', -12, 6, 38, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.08}),
      K(T('look', 'mengobrol'), ['shopper2', 'goldman'], 'MCU', 10, 4, 38, {move: 'arc', lead: 0.15, dur: 0.6, push: 1.05}),
    ],
  },
  {
    name: 'world',
    why: 'racing to sponsor the biggest athletes in the world — medal + hero shoe',
    keys: [
      K(R.world, ['youngman', 'youngwoman'], 'FS', 8, 8, 44, {push: 1.05}),
      K(T('world', 'mensponsori'), 'prop:medal2', 'MS', -8, 7, 40, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.08}),
      K(T('world', 'dunia'), 'prop:shoe_wd', 'FS', -6, 6, 42, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.06}),
    ],
  },
  {
    name: 'grave',
    why: 'never reconciled — pan across the two graves at opposite ends',
    keys: [
      K(R.grave, 'prop:grave_l', 'MS', 8, 8, 42, {push: 1.05}),
      K(T('grave', 'dimakamkan'), 'prop:grave_r', 'MS', -8, 8, 42, {move: 'pan', lead: 0.15, dur: 0.55, push: 1.05}),
      K(T('grave', 'berlawanan'), 'prop:grave_l', 'MS', 6, 6, 40, {move: 'pan', lead: 0.2, dur: 0.7, push: 1.06}),
    ],
  },
  {
    name: 'karma',
    why: 'from the bitter war: two global brands and a billion dollars',
    keys: [
      K(R.karma, 'goldman', 'FS', 8, 7, 46, {push: 1.05}),
      K(T('karma', 'olahraga'), 'prop:shoe_k', 'FS', 6, 6, 42, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.06}),
      K(T('karma', 'miliaran'), 'prop:money', 'MS', -6, 9, 40, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.08}),
    ],
  },
  {
    name: 'end',
    why: 'legacy finale: the two shoes side by side, both brands triumphant',
    keys: [
      K(R.end, ['goldman', 'shopper2'], 'FS', 0, 9, 46, {push: 1.06}),
      K(T('end', 'selamanya'), 'prop:shoe_e1', 'MS', -8, 5, 40, {move: 'dolly', lead: 0.2, dur: 0.85, push: 1.07}),
    ],
  },
];

export const KICKS: Kick[] = [
  {t: R.hook, a: 0.8, z: 0.03},
  {t: R.split, a: 1.0, z: 0.045},
  {t: R.grave, a: 0.7, z: 0.03},
  {t: R.karma, a: 0.9, z: 0.04},
  {t: R.end, a: 0.8, z: 0.035},
];

export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: R.split, a: 0.26}];
