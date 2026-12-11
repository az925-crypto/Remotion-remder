// Camera TAKES for 11_eiffel — one continuous take per beat; keys ordered in time (R.<beat> then absolute
// offsets / T('beat','word')). Framing rule: ENVIRONMENT beats open WIDE (WS/FS) so the diorama reads, then
// push to the subject; a key frames ONE character or ONE prop — never two people in a row (occlusion).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  // taman
  tower: [[0, 7.0, -7.2], [3.2, 8.0, 3.2]],
  tag: [[0, 2.55, -3.5], [1.3, 0.64, 0.15]],
  suitcase: [[2.7, 0.3, 2.45], [0.6, 0.35, 0.5]],
  // kafe
  news: [[-0.16, 0.9, 0.3], [0.42, 0.42, 0.06]],
  cafeTable: [[0, 0.78, 0.3], [0.8, 0.1, 0.8]],
  // percetakan
  letter: [[-2.35, 0.9, 0.12], [0.42, 0.52, 0.1]],
  worktable: [[-2.4, 0.82, 0], [1.8, 0.1, 1.0]],
  press: [[-4.7, 1.3, -0.7], [1.0, 1.4, 0.8]],
  hotel: [[5.4, 3.0, -2.0], [3.6, 3.0, 1.6]],
  // suite
  suiteTable: [[0, 0.8, 0], [2.05, 0.1, 2.05]],
  blueprint: [[-0.22, 0.87, -0.05], [0.82, 0.58, 0.1]],
  check: [[0.95, 0.87, 0.42], [0.36, 0.19, 0.1]],
  suiteWall: [[0, 3.0, -5.0], [6.0, 3.0, 0.2]],
  // bawah
  bigTower: [[0, 9.0, -1.8], [4.2, 10.5, 4.2]],
  // stasiun / pelabuhan
  train: [[-0.8, 1.4, -2.3], [7.6, 1.9, 1.6]],
  ship: [[3.2, 3.0, -3.8], [6.0, 3.4, 2.2]],
  policeVan: [[-5.8, 0.9, 2.4], [1.7, 0.9, 1.0]],
  // kantor
  phone: [[0.88, 0.9, 0.08], [0.22, 0.22, 0.15]],
  officeDesk: [[0, 0.42, 0], [1.6, 0.45, 0.8]],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'Open on the telling "DIJUAL" tag, then the con man pitching in front of the tower he will sell.',
    keys: [
      K(R.hook, 'prop:tag', 'MS', 0, 8, 42),
      K(T('hook', 'menjual'), 'shopper2', 'FS', 16, 6, 46, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.06}),
      K(T('hook', 'kembali'), 'shopper2', 'MS', -8, 8, 42, {move: 'arc', lead: 0.25, dur: 0.9, push: 1.05}),
    ],
  },
  {
    name: 'paris',
    why: 'Lustig arrives; at "menatap" the camera tilts up the whole tower.',
    keys: [
      K(R.paris, 'shopper2', 'FS', -10, 6, 48, {push: 1.05}),
      K(T('paris', 'menatap'), 'prop:tower', 'WS', 0, 16, 54, {move: 'dolly', lead: 0.3, dur: 1.0, fov1: 58}),
    ],
  },
  {
    name: 'news',
    why: 'The morning paper on the bistro table — too expensive to maintain.',
    keys: [
      K(R.news, 'shopper2', 'MS', 12, 6, 44, {push: 1.06}),
      K(T('news', 'membaca'), 'prop:news', 'MS', -8, 14, 40, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.06}),
      K(T('news', 'mahal'), 'shopper2', 'MS', 12, 6, 44, {move: 'pullpush', lead: 0.2, dur: 0.7, push: 1.06}),
    ],
  },
  {
    name: 'idea',
    why: 'The idea lands — eureka at the cafe.',
    keys: [
      K(R.idea, 'shopper2', 'MCU', -10, 6, 42, {push: 1.08}),
      K(T('idea', 'rencana'), 'shopper2', 'MS', 8, 6, 44, {move: 'pullpush', lead: 0.2, dur: 0.7, push: 1.06}),
    ],
  },
  {
    name: 'forge',
    why: 'The forgery room, press and banker lamp in frame, then the fake letter, then the hotel he rents.',
    keys: [
      K(R.forge, 'prop:press', 'MS', -14, 12, 46, {push: 1.05}),
      K(R.forge + 2.2, 'shopper2', 'FS', -12, 6, 48, {move: 'dolly', lead: 0.25, dur: 0.8, push: 1.05}),
      K(T('forge', 'menyewa'), 'prop:letter', 'MS', -6, 24, 42, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.05}),
    ],
  },
  {
    name: 'invite',
    why: 'Six scrap-iron magnates summoned to the secret meeting in the hotel suite.',
    keys: [
      K(R.invite, 'shopper2', 'FS', 4, 8, 52, {push: 1.05}),
      K(R.invite + 2.6, 'shopper2', 'MS', 10, 6, 46, {move: 'arc', lead: 0.25, dur: 0.9, push: 1.06}),
      K(R.invite + 4.8, 'prop:suiteTable', 'MS', -8, 20, 44, {move: 'dolly', lead: 0.25, dur: 0.9, push: 1.05}),
    ],
  },
  {
    name: 'pitch',
    why: 'Whispered pitch: the government will secretly dismantle the tower.',
    keys: [
      K(R.pitch, 'shopper2', 'MS', 12, 8, 46, {push: 1.06}),
      K(T('pitch', 'berbisik'), 'shopper2', 'MS', -12, 6, 44, {move: 'arc', lead: 0.15, dur: 0.6, push: 1.06}),
      K(T('pitch', 'membongkar'), 'shopper2', 'MS', 8, 12, 46, {move: 'pullpush', lead: 0.2, dur: 0.7, push: 1.05}),
    ],
  },
  {
    name: 'scrap',
    why: 'The blueprint: seven thousand three hundred tons of iron to the highest bidder.',
    keys: [
      K(R.scrap, 'shopper2', 'MS', 10, 8, 46, {push: 1.06}),
      K(T('scrap', 'jual'), 'prop:blueprint', 'MS', -14, 16, 40, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.06}),
      K(R.scrap + 4.4, 'shopper2', 'MS', 8, 10, 46, {move: 'pullpush', lead: 0.2, dur: 0.7, push: 1.05}),
    ],
  },
  {
    name: 'tour',
    why: 'The tour: group at the tower base, then a low-angle look up the monumental ironwork.',
    keys: [
      K(R.tour, 'shopper2', 'FS', -14, 4, 54, {push: 1.05}),
      K(R.tour + 2.6, 'shopper2', 'FS', -20, -6, 56, {move: 'dolly', lead: 0.3, dur: 1.1, crane: -2, push: 1.04}),
      K(T('tour', 'percaya'), 'shopper2', 'MS', -8, 8, 46, {move: 'arc', lead: 0.25, dur: 0.8, push: 1.05}),
    ],
  },
  {
    name: 'target',
    why: 'Andre Poisson hands over the cheque for millions.',
    keys: [
      K(R.target, 'banker', 'MS', -12, 10, 46, {push: 1.06}),
      K(T('target', 'cek'), 'prop:check', 'MS', 14, 26, 42, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.06}),
    ],
  },
  {
    name: 'bribe',
    why: 'The fake small bribe, paid in cash.',
    keys: [
      K(R.bribe, 'shopper2', 'MS', 10, 8, 46, {push: 1.06}),
      K(T('bribe', 'suap'), 'shopper2', 'MS', -10, 6, 44, {move: 'pullpush', lead: 0.2, dur: 0.7, push: 1.06}),
      K(T('bribe', 'tunai'), 'shopper2', 'MS', 8, 8, 46, {move: 'arc', lead: 0.25, dur: 0.8, push: 1.05}),
    ],
  },
  {
    name: 'flee',
    why: 'The night station: the platform, the lit express, the suitcase and the getaway.',
    keys: [
      K(R.flee, 'shopper2', 'WS', -22, 10, 58, {push: 1.04}),
      K(T('flee', 'kabur'), 'shopper2', 'MS', 8, 6, 52, {move: 'dolly', lead: 0.3, dur: 1.0, push: 1.03}),
    ],
  },
  {
    name: 'shame',
    why: 'Poisson alone in his office, too ashamed to call the police (phone untouched on the desk).',
    keys: [
      K(R.shame, 'banker', 'WS', 10, 24, 54, {push: 1.05}),
      K(T('shame', 'malu'), 'banker', 'FS', 10, 16, 48, {move: 'dolly', lead: 0.3, dur: 1.1, push: 1.08}),
      K(T('shame', 'polisi'), 'prop:officeDesk', 'MS', 4, 26, 44, {move: 'pan', lead: 0.3, dur: 1.0}),
    ],
  },
  {
    name: 'repeat',
    why: 'Back in Paris, smug, to sell the tower a second time.',
    keys: [
      K(R.repeat, 'shopper2', 'FS', -10, 6, 48, {push: 1.05}),
      K(R.repeat + 2.4, 'shopper2', 'MS', 10, 6, 44, {move: 'arc', lead: 0.25, dur: 0.85, push: 1.06}),
      K(T('repeat', 'kedua'), 'shopper2', 'FS', 12, 4, 48, {move: 'pullpush', lead: 0.25, dur: 0.85, push: 1.05}),
    ],
  },
  {
    name: 'bust',
    why: 'The second buyer suspects; the police van and the cop close in at the harbor.',
    keys: [
      K(R.bust, 'shopper2', 'FS', -10, 8, 54, {push: 1.05}),
      K(T('bust', 'polisi'), 'cop', 'MS', -16, 8, 48, {move: 'whip', lead: 0.12, dur: 0.35, push: 1.05}),
      K(T('bust', 'tertangkap'), 'shopper2', 'MS', 12, 6, 46, {move: 'dolly', lead: 0.25, dur: 0.9, push: 1.05}),
    ],
  },
  {
    name: 'end',
    why: 'Golden reflective finale in front of the tower he never owned.',
    keys: [
      K(R.end, 'shopper2', 'FS', -8, 6, 50, {push: 1.05}),
      K(T('end', 'cerita'), 'prop:tower', 'WS', 0, 14, 54, {move: 'dolly', lead: 0.3, dur: 1.1, push: 1.04}),
    ],
  },
];

export const KICKS: Kick[] = [
  {t: R.hook, a: 0.7, z: 0.03},
  {t: R.flee, a: 0.8, z: 0.035},
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: R.bust, a: 0.2}];
