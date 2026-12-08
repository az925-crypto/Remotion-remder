// Camera TAKES for 06_ice: continuous push-ins, dollies and arcs matched to the upgraded 3D worlds.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

const TX = 13.4; // Boston street (THE OKLAHOMA NEWS)
const BX = 21.8; // Boston street (FIRST NATIONAL BANK)

export const PROPS: Props = {
  lake: [[0, 0.7, 4.8], [2.6, 0.9, 1.2]],
  ice_hook: [[TX - 2.1, 0.45, 5.9], [0.55, 0.5, 0.4]],
  ice_cut: [[0.1, 0.5, 5.6], [0.75, 0.6, 0.5]],
  ice_melt: [[0.4, 0.4, 6.3], [0.6, 0.55, 0.45]],
  ice_saw: [[0.3, 0.5, 5.7], [0.8, 0.6, 0.5]],
  ice_arrive: [[0.9, 0.5, 6.1], [0.75, 0.6, 0.5]],
  ice_end: [[TX, 0.55, 5.7], [0.85, 0.65, 0.5]],
  ice_king: [[BX + 2.7, 0.45, 5.7], [0.65, 0.5, 0.4]],
  ship: [[0, 1.4, 6.0], [2.7, 2.1, 1.2]],
  ship_arrive: [[-2.0, 1.2, 4.5], [2.6, 1.8, 1.2]],
  ship_boom: [[0, 1.3, 5.4], [2.4, 2.0, 1.2]],
  news_hook: [[TX + 1.8, 1.45, 5.6], [0.7, 0.85, 0.15]],
  news_mock: [[TX, 1.55, 5.8], [0.75, 0.9, 0.15]],
  news_loss: [[TX + 1.9, 1.48, 5.7], [0.7, 0.85, 0.15]],
  news_end: [[TX - 2.1, 1.45, 5.6], [0.7, 0.85, 0.15]],
  bars: [[TX, 1.5, 5.3], [2.2, 1.5, 0.3]],
  mill: [[0, 1.6, 4.0], [2.6, 1.6, 0.6]],
  drink: [[0, 0.9, 6.35], [0.6, 0.45, 0.3]],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'Boston street: laughing banker & newspaper, then arc to Tudor & ice',
    keys: [
      K(R.hook, ['banker', 'prop:news_hook'], 'MS', 8, 6, 42, {push: 1.05}),
      K(R.hook + 5.0, ['goldman', 'prop:ice_hook'], 'FS', -8, 6, 42, {move: 'arc', lead: 0.25, dur: 0.85, push: 1.07}),
    ],
  },
  {
    name: 'idea',
    why: 'Frozen winter lake with pine trees & mountains, push to Tudor eureka',
    keys: [
      K(R.idea, ['goldman', 'man'], 'FS', 12, 8, 44, {push: 1.05}),
      K(R.idea + 3.2, 'arms:goldman', 'MCU', -8, 5, 40, {move: 'dolly', lead: 0.2, dur: 0.75, push: 1.07}),
    ],
  },
  {
    name: 'cut',
    why: 'Cutting ice blocks on the frozen lake',
    keys: [
      K(R.cut, ['goldman', 'man'], 'FS', -10, 8, 44, {push: 1.05}),
      K(R.cut + 2.6, ['goldman', 'prop:ice_cut'], 'MS', 10, 6, 40, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.07}),
    ],
  },
  {
    name: 'mock',
    why: 'Boston street: mocking newspaper headline and laughing editor',
    keys: [
      K(R.mock, 'prop:news_mock', 'MS', 4, 4, 40, {push: 1.07}),
      K(R.mock + 2.0, ['banker', 'paperboy'], 'FS', -8, 6, 44, {move: 'pullpush', lead: 0.2, dur: 0.7, push: 1.04}),
    ],
  },
  {
    name: 'sail',
    why: 'Sailing ship on open sea: wide ship reveal, then push to Tudor on deck',
    keys: [
      K(R.sail, ['goldman', 'prop:ship'], 'FS', 10, 7, 44, {push: 1.05}),
      K(R.sail + 3.0, 'arms:goldman', 'MCU', -8, 5, 40, {move: 'arc', lead: 0.25, dur: 0.8, push: 1.07}),
    ],
  },
  {
    name: 'melt',
    why: 'Shrinking ice block on ship deck in the tropics',
    keys: [
      K(R.melt, ['goldman', 'man'], 'FS', -10, 7, 44, {push: 1.05}),
      K(R.melt + 1.9, ['goldman', 'prop:ice_melt'], 'MS', 10, 6, 40, {move: 'dolly', lead: 0.2, dur: 0.65, push: 1.07}),
    ],
  },
  {
    name: 'loss',
    why: 'Boston street in bleak blue gloom: Tudor slumps by headline & smug banker',
    keys: [
      K(R.loss, ['goldman', 'prop:news_loss'], 'FS', 8, 6, 44, {push: 1.05}),
      K(R.loss + 2.6, ['goldman', 'banker'], 'MS', -8, 5, 42, {move: 'pullpush', lead: 0.2, dur: 0.7, push: 1.05}),
    ],
  },
  {
    name: 'worse',
    why: 'Debtors prison cell & iron bars on gloomy Boston street',
    keys: [
      K(R.worse, ['goldman', 'banker'], 'FS', 6, 6, 44, {push: 1.04}),
      K(R.worse + 3.0, 'goldman', 'MS', -8, 5, 40, {move: 'arc', lead: 0.25, dur: 0.8, push: 1.07}),
    ],
  },
  {
    name: 'turn',
    why: '3D Sawmill yard with spinning saw & sawdust pile',
    keys: [
      K(R.turn, ['goldman', 'prop:mill'], 'FS', -8, 7, 44, {push: 1.05}),
      K(R.turn + 3.4, ['man', 'prop:mill'], 'FS', 8, 6, 44, {move: 'dolly', lead: 0.2, dur: 0.75, push: 1.06}),
    ],
  },
  {
    name: 'sawdust',
    why: 'Wrapping the hero ice block in sawdust at the sawmill',
    keys: [
      K(R.sawdust, ['goldman', 'prop:ice_saw'], 'MS', 10, 6, 42, {push: 1.06}),
      K(R.sawdust + 2.8, 'prop:ice_saw', 'CU', -8, 4, 40, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.08}),
    ],
  },
  {
    name: 'arrive',
    why: 'Golden-hour tropical island beach with docked ship & solid wrapped ice',
    keys: [
      K(R.arrive, ['goldman', 'woman'], 'FS', 10, 7, 44, {push: 1.05}),
      K(R.arrive + 2.4, ['goldman', 'prop:ice_arrive'], 'MS', -8, 6, 42, {move: 'arc', lead: 0.25, dur: 0.8, push: 1.07}),
    ],
  },
  {
    name: 'taste',
    why: 'Islanders tasting cold drinks at the beach table (feet cleanly at y=0)',
    keys: [
      K(R.taste, ['woman', 'shopper', 'kid'], 'FS', -8, 7, 44, {push: 1.05}),
      K(R.taste + 1.9, ['shopper', 'prop:drink'], 'MS', 10, 6, 42, {move: 'pullpush', lead: 0.2, dur: 0.65, push: 1.07}),
    ],
  },
  {
    name: 'boom',
    why: 'One ship, ten, a hundred: pull back to reveal the ice fleet',
    keys: [
      K(R.boom, ['goldman', 'prop:ship_boom'], 'FS', 8, 7, 44, {push: 1.05}),
      K(R.boom + 2.2, ['goldman', 'man', 'banker'], 'FS', -10, 8, 46, {move: 'pullpush', lead: 0.25, dur: 0.85, push: 1.02}),
    ],
  },
  {
    name: 'karma',
    why: 'Bankers queuing in front of FIRST NATIONAL BANK to invest',
    keys: [
      K(R.karma, ['goldman', 'banker'], 'FS', 8, 6, 44, {push: 1.05}),
      K(R.karma + 2.4, ['banker', 'shopper2'], 'MS', -8, 5, 42, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.05}),
    ],
  },
  {
    name: 'king',
    why: 'Golden coronation of the Ice King in front of the Bank',
    keys: [
      K(R.king, ['goldman', 'banker', 'woman'], 'FS', -6, 6, 44, {push: 1.05}),
      K(R.king + 2.6, 'arms:goldman', 'MCU', 8, 5, 40, {move: 'arc', lead: 0.25, dur: 0.8, push: 1.07}),
    ],
  },
  {
    name: 'end',
    why: 'Final golden callback on Boston street: newspaper, ice block & Tudor',
    keys: [
      K(R.end, ['goldman', 'prop:ice_end', 'woman'], 'FS', 6, 7, 44, {push: 1.05}),
      K(R.end + 3.4, ['goldman', 'prop:ice_end'], 'MS', -8, 6, 42, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.08}),
    ],
  },
];

export const KICKS: Kick[] = [
  {t: R.mock, a: 0.7, z: 0.03},
  {t: R.turn, a: 0.8, z: 0.035},
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: R.turn, a: 0.22}];
