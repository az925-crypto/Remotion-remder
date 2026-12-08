// Camera TAKES for 06_ice: continuous push-ins, dollies and arcs (no whip edits).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  lake: [[0, 0.4, 5.4], [3.2, 0.7, 1.4]],
  ice_hook: [[-3.0, 0.4, 6.1], [0.6, 0.5, 0.4]],
  ice_cut: [[0.1, 0.5, 5.6], [0.8, 0.6, 0.5]],
  ice_melt: [[0.7, 0.4, 6.2], [0.6, 0.6, 0.5]],
  ice_saw: [[0.8, 0.5, 5.8], [0.9, 0.6, 0.5]],
  ice_arrive: [[1.2, 0.5, 6.2], [0.8, 0.6, 0.5]],
  ice_end: [[0, 0.5, 6.1], [1.0, 0.7, 0.5]],
  ice_king: [[3.8, 0.4, 6.1], [0.7, 0.5, 0.4]],
  ship: [[0, 1.3, 6.2], [3.1, 2.3, 1.4]],
  ship_arrive: [[-3.6, 1.3, 5.6], [3.1, 2.3, 1.4]],
  ship_boom: [[0, 1.3, 5.3], [2.6, 2.3, 1.4]],
  island: [[0, 0.6, 6.2], [2.4, 1.1, 1.6]],
  news_hook: [[2.5, 1.45, 6.7], [0.8, 0.9, 0.1]],
  news_mock: [[0, 1.62, 6.9], [0.8, 0.95, 0.1]],
  news_loss: [[2.7, 1.5, 6.8], [0.8, 0.9, 0.1]],
  news_end: [[-2.9, 1.45, 6.7], [0.8, 0.9, 0.1]],
  bars: [[0, 1.8, 6.3], [3.1, 1.9, 0.1]],
  mill: [[0, 1.8, 5.3], [3.0, 1.9, 0.1]],
  drink: [[0.1, 0.95, 6.5], [0.3, 0.4, 0.2]],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'Open on the laughing newspaper editor, then push to Tudor with the ice',
    keys: [
      K(R.hook, ['banker', 'prop:news_hook'], 'MS', 12, 7, 42, {push: 1.06}),
      K(R.hook + 5.0, ['goldman', 'prop:ice_hook'], 'FS', -10, 7, 42, {move: 'arc', lead: 0.25, dur: 0.85, push: 1.08}),
    ],
  },
  {
    name: 'idea',
    why: 'Wide frozen lake reveal, then push onto Tudor seeing the idea',
    keys: [
      K(R.idea, ['goldman', 'prop:lake'], 'FS', 14, 9, 42, {push: 1.04}),
      K(R.idea + 3.2, 'arms:goldman', 'MCU', -8, 5, 40, {move: 'dolly', lead: 0.2, dur: 0.75, push: 1.08}),
    ],
  },
  {
    name: 'cut',
    why: 'Follow the saw cutting the lake ice into blocks',
    keys: [
      K(R.cut, ['man', 'prop:lake'], 'FS', -12, 10, 42, {push: 1.05}),
      K(R.cut + 2.6, ['goldman', 'prop:ice_cut'], 'MS', 12, 7, 40, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.08}),
    ],
  },
  {
    name: 'mock',
    why: 'Punch-in on the mocking newspaper headline and the editor',
    keys: [
      K(R.mock, 'prop:news_mock', 'MS', 6, 5, 40, {push: 1.08}),
      K(R.mock + 2.0, ['banker', 'paperboy'], 'MS', -12, 6, 42, {move: 'pullpush', lead: 0.2, dur: 0.7, push: 1.06}),
    ],
  },
  {
    name: 'sail',
    why: 'Ship sets sail at twenty-three: wide, then push onto Tudor at the helm',
    keys: [
      K(R.sail, ['goldman', 'prop:ship'], 'FS', 10, 8, 42, {push: 1.05}),
      K(R.sail + 3.0, 'arms:goldman', 'MCU', -10, 5, 40, {move: 'arc', lead: 0.25, dur: 0.8, push: 1.07}),
    ],
  },
  {
    name: 'melt',
    why: 'Reveal the shrinking ice block as the ship rolls through the tropics',
    keys: [
      K(R.melt, ['prop:ship', 'goldman'], 'FS', -10, 8, 42, {push: 1.05}),
      K(R.melt + 1.9, ['goldman', 'prop:ice_melt'], 'MS', 12, 6, 40, {move: 'dolly', lead: 0.2, dur: 0.65, push: 1.08}),
    ],
  },
  {
    name: 'loss',
    why: 'Tudor slumps beside the headline about the $4,500 loss',
    keys: [
      K(R.loss, ['goldman', 'prop:news_loss'], 'MS', 12, 6, 42, {push: 1.06}),
      K(R.loss + 2.6, ['goldman', 'banker'], 'MS', -10, 6, 40, {move: 'pullpush', lead: 0.2, dur: 0.7, push: 1.07}),
    ],
  },
  {
    name: 'worse',
    why: 'Bankrupt and in debtors’ prison: reveal bars, then hold on Tudor',
    keys: [
      K(R.worse, ['prop:bars', 'banker'], 'FS', 8, 7, 42, {push: 1.04}),
      K(R.worse + 3.0, 'goldman', 'MS', -10, 5, 40, {move: 'arc', lead: 0.25, dur: 0.8, push: 1.08}),
    ],
  },
  {
    name: 'turn',
    why: 'The sawmill: dolly along the waste pile where the secret hides',
    keys: [
      K(R.turn, ['goldman', 'prop:mill'], 'FS', -10, 8, 42, {push: 1.05}),
      K(R.turn + 3.4, ['man', 'prop:mill'], 'MS', 12, 6, 40, {move: 'dolly', lead: 0.2, dur: 0.75, push: 1.08}),
    ],
  },
  {
    name: 'sawdust',
    why: 'Wrap the ice: close on the burlap-covered hero block',
    keys: [
      K(R.sawdust, ['goldman', 'prop:ice_saw'], 'MS', 12, 6, 42, {push: 1.06}),
      K(R.sawdust + 2.8, 'prop:ice_saw', 'CU', -8, 4, 40, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.1}),
    ],
  },
  {
    name: 'arrive',
    why: 'Ship docks: wide island reveal, then push on the still-solid ice',
    keys: [
      K(R.arrive, ['goldman', 'prop:island', 'prop:ship_arrive'], 'FS', 12, 9, 42, {push: 1.04}),
      K(R.arrive + 2.4, ['goldman', 'prop:ice_arrive'], 'MS', -10, 6, 40, {move: 'arc', lead: 0.25, dur: 0.8, push: 1.08}),
    ],
  },
  {
    name: 'taste',
    why: 'Islanders taste the first cold drink: push on their reaction',
    keys: [
      K(R.taste, ['woman', 'kid', 'prop:drink'], 'FS', -10, 7, 42, {push: 1.05}),
      K(R.taste + 1.9, ['shopper', 'prop:drink'], 'MS', 12, 5, 40, {move: 'pullpush', lead: 0.2, dur: 0.65, push: 1.08}),
    ],
  },
  {
    name: 'boom',
    why: 'One ship, ten, a hundred: pull back to reveal the fleet',
    keys: [
      K(R.boom, ['goldman', 'prop:ship_boom'], 'MS', 8, 7, 42, {push: 1.06}),
      K(R.boom + 2.2, ['prop:ship_boom', 'banker'], 'FS', -12, 9, 44, {move: 'pullpush', lead: 0.25, dur: 0.85, push: 1.0}),
    ],
  },
  {
    name: 'karma',
    why: 'The mockers queue to invest: dolly across the line of bankers',
    keys: [
      K(R.karma, ['goldman', 'banker'], 'MS', 12, 6, 42, {push: 1.06}),
      K(R.karma + 2.4, ['shopper2', 'man'], 'MS', -10, 6, 42, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.06}),
    ],
  },
  {
    name: 'king',
    why: 'Golden coronation: push onto the Ice King with his ice and gold',
    keys: [
      K(R.king, ['goldman', 'prop:ice_king'], 'FS', -10, 7, 42, {push: 1.07}),
      K(R.king + 2.6, 'arms:goldman', 'MCU', 10, 5, 40, {move: 'arc', lead: 0.25, dur: 0.8, push: 1.08}),
    ],
  },
  {
    name: 'end',
    why: 'Final callback: headline, ice block and the inventor who made an industry',
    keys: [
      K(R.end, ['goldman', 'prop:ice_end', 'prop:news_end'], 'FS', 10, 8, 42, {push: 1.05}),
      K(R.end + 3.4, ['goldman', 'prop:ice_end'], 'MS', -10, 6, 40, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.09}),
    ],
  },
];

export const KICKS: Kick[] = [
  {t: R.mock, a: 0.7, z: 0.03},
  {t: R.turn, a: 0.8, z: 0.035},
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: R.turn, a: 0.22}];
