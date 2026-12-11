// Camera TAKES for 11_eiffel — one continuous take per beat, keys ordered in time (R.<beat> then T('beat','word')).
// A key frames ONE character (the one standing frontmost) so a second person behind can never occlude a subject face;
// the group keys that remain pair the subject with a PROP (table / blueprint / tower), never with a second person.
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
  // suite
  suiteTable: [[0, 0.8, 0], [2.05, 0.1, 2.05]],
  blueprint: [[-0.22, 0.87, -0.05], [0.82, 0.58, 0.1]],
  check: [[0.95, 0.87, 0.42], [0.36, 0.19, 0.1]],
  // bawah
  bigTower: [[0, 9.0, -1.8], [4.2, 10.5, 4.2]],
  // kantor
  phone: [[0.88, 0.9, 0.08], [0.22, 0.22, 0.15]],
  officeDesk: [[0, 0.42, 0], [1.6, 0.45, 0.8]],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'Open on the con man pitching beside the telling "DIJUAL" tag on the tower leg.',
    keys: [
      K(R.hook, 'shopper2', 'FS', 8, 6, 44, {push: 1.06}),
      K(T('hook', 'menjual'), 'prop:tag', 'MS', 6, 8, 42, {move: 'dolly', lead: 0.25, dur: 0.9, push: 1.06}),
    ],
  },
  {
    name: 'paris',
    why: 'Lustig arrives and looks up the full Eiffel Tower.',
    keys: [
      K(R.paris, 'shopper2', 'FS', -6, 6, 44, {push: 1.05}),
      K(T('paris', 'menatap'), 'prop:tower', 'WS', 0, 22, 50, {move: 'dolly', lead: 0.3, dur: 1.1, fov1: 60}),
    ],
  },
  {
    name: 'news',
    why: 'The morning paper on the bistro table: Eiffel maintenance is too expensive.',
    keys: [
      K(R.news, 'shopper2', 'MS', 10, 6, 42, {push: 1.06}),
      K(T('news', 'membaca'), 'prop:news', 'CU', -8, 30, 38, {move: 'dolly', lead: 0.2, dur: 0.75, push: 1.08}),
    ],
  },
  {
    name: 'idea',
    why: 'The idea lands — eureka at the cafe.',
    keys: [
      K(R.idea, 'shopper2', 'MCU', -10, 5, 40, {push: 1.08}),
      K(T('idea', 'rencana'), 'arms:shopper2', 'MS', 8, 5, 42, {move: 'pullpush', lead: 0.2, dur: 0.7, push: 1.06}),
    ],
  },
  {
    name: 'forge',
    why: 'The forgery room: fake government letters under the banker lamp.',
    keys: [
      K(R.forge, 'shopper2', 'FS', -8, 7, 44, {push: 1.05}),
      K(T('forge', 'mencetak'), 'prop:letter', 'MCU', 6, 34, 38, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.07}),
    ],
  },
  {
    name: 'invite',
    why: 'Six scrap-iron magnates summoned to the secret meeting in the hotel suite.',
    keys: [
      K(R.invite, 'shopper2', 'MS', 8, 6, 42, {push: 1.06}),
      K(T('invite', 'mengundang'), ['shopper2', 'prop:suiteTable'], 'FS', -6, 12, 48, {move: 'arc', lead: 0.25, dur: 0.9, push: 1.05}),
    ],
  },
  {
    name: 'pitch',
    why: 'Whispered pitch: the government will secretly dismantle the tower.',
    keys: [
      K(R.pitch, 'shopper2', 'MS', 12, 5, 42, {push: 1.07}),
      K(T('pitch', 'berbisik'), 'arms:shopper2', 'MCU', -10, 5, 38, {move: 'arc', lead: 0.15, dur: 0.65, push: 1.07}),
    ],
  },
  {
    name: 'scrap',
    why: 'The blueprint: seven thousand three hundred tons of iron to the highest bidder.',
    keys: [
      K(R.scrap, 'shopper2', 'MS', 8, 7, 42, {push: 1.06}),
      K(T('scrap', 'jual'), 'prop:blueprint', 'MS', -6, 32, 38, {move: 'dolly', lead: 0.2, dur: 0.75, push: 1.08}),
    ],
  },
  {
    name: 'tour',
    why: 'The tour: low-angle up the monumental ironwork.',
    keys: [
      K(R.tour, 'shopper2', 'FS', -10, 2, 46, {push: 1.05}),
      K(T('tour', 'berkeliling'), 'prop:bigTower', 'WS', 0, -2, 54, {move: 'dolly', lead: 0.3, dur: 1.1, crane: -3, push: 1.04}),
    ],
  },
  {
    name: 'target',
    why: 'Andre Poisson hands over the cheque for millions.',
    keys: [
      K(R.target, 'banker', 'MS', -8, 6, 42, {push: 1.06}),
      K(T('target', 'cek'), 'prop:check', 'CU', 10, 30, 38, {move: 'dolly', lead: 0.2, dur: 0.75, push: 1.08}),
    ],
  },
  {
    name: 'bribe',
    why: 'The fake small bribe, paid in cash.',
    keys: [
      K(R.bribe, 'shopper2', 'MS', 10, 6, 42, {push: 1.06}),
      K(T('bribe', 'suap'), 'arms:shopper2', 'MCU', -8, 5, 38, {move: 'pullpush', lead: 0.2, dur: 0.7, push: 1.05}),
    ],
  },
  {
    name: 'flee',
    why: 'The night station: suitcase packed, gone abroad.',
    keys: [
      K(R.flee, 'shopper2', 'FS', -10, 6, 46, {push: 1.05}),
      K(T('flee', 'kabur'), 'shopper2', 'FS', 8, 7, 58, {move: 'dolly', lead: 0.35, dur: 1.3, push: 1.0}),
    ],
  },
  {
    name: 'shame',
    why: 'Poisson alone in his office, too ashamed to call the police (phone untouched).',
    keys: [
      K(R.shame, 'banker', 'WS', 8, 5, 44, {push: 1.04}),
      K(T('shame', 'malu'), 'banker', 'MS', -6, 4, 38, {move: 'dolly', lead: 0.3, dur: 1.2, push: 1.08}),
    ],
  },
  {
    name: 'repeat',
    why: 'Back in Paris, smug, to sell the tower a second time.',
    keys: [
      K(R.repeat, 'shopper2', 'FS', -8, 6, 44, {push: 1.05}),
      K(T('repeat', 'kedua'), 'shopper2', 'MS', 8, 5, 40, {move: 'arc', lead: 0.25, dur: 0.85, push: 1.07}),
    ],
  },
  {
    name: 'bust',
    why: 'The second buyer suspects and secretly calls the police (siren lights).',
    keys: [
      K(R.bust, 'shopper2', 'FS', 10, 6, 44, {push: 1.05}),
      K(T('bust', 'polisi'), 'cop', 'FS', -12, 6, 46, {move: 'whip', lead: 0.12, dur: 0.35, push: 1.05}),
    ],
  },
  {
    name: 'end',
    why: 'Golden reflective finale in front of the tower he never owned.',
    keys: [
      K(R.end, 'shopper2', 'FS', -8, 6, 44, {push: 1.05}),
      K(T('end', 'cerita'), ['shopper2', 'prop:tower'], 'WS', 0, 10, 50, {move: 'dolly', lead: 0.3, dur: 1.2, fov1: 62}),
    ],
  },
];

export const KICKS: Kick[] = [
  {t: R.hook, a: 0.7, z: 0.03},
  {t: R.flee, a: 0.8, z: 0.035},
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: R.bust, a: 0.2}];
