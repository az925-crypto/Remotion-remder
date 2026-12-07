// Camera TAKES for 02_popcorn: continuous moves, smooth push-ins, arcs, and whip-pans (03_CAMERA_GRAMMAR.md).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

const CX = -28.2;

export const PROPS: Props = {
  marquee: [[CX, 2.2, 5.2], [2.4, 1.8, 0.8]],
  carpet: [[CX, 0.7, 5.6], [1.1, 0.9, 1.1]],
  chair: [[CX - 1.75, 0.7, 5.15], [0.65, 0.65, 0.55]],
  nopop: [[CX + 1.55, 0.96, 5.35], [0.55, 0.65, 0.4]],
  cart_street: [[CX + 3.4, 1.0, 6.0], [0.8, 0.9, 0.6]],
  cart_turn: [[CX, 1.0, 5.7], [0.8, 0.9, 0.6]],
  cart_end: [[CX, 1.0, 5.75], [0.9, 0.95, 0.6]],
  paper: [[CX + 0.1, 1.5, 6.6], [0.6, 0.65, 0.3]],
  tutup1: [[CX, 1.35, 5.2], [0.9, 0.75, 0.4]],
  tutup2: [[CX + 4.8, 1.35, 5.2], [0.9, 0.75, 0.4]],
  tutup3: [[CX + 9.4, 1.35, 5.2], [0.9, 0.75, 0.4]],
  dallas80: [[CX + 0.1, 1.15, 5.7], [1.5, 1.0, 0.9]],
  dallas5: [[CX + 6.4, 1.15, 5.6], [1.1, 1.0, 0.8]],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'Establish RIALTO ban then arc smoothly to the street popcorn cart',
    keys: [
      K(R.hook, ['banker', 'paperboy'], 'FS', 14, 7, 42, {push: 1.08}),
      K(T('hook', 'sampai'), ['paperboy', 'prop:cart_street'], 'FS', -14, 6, 40, {move: 'arc', lead: 0.25, dur: 0.85, push: 1.06}),
    ],
  },
  {
    name: 'fancy',
    why: 'Grand RIALTO entrance with proud banker under marquee',
    keys: [
      K(R.fancy, ['banker', 'shopper2', 'youngwoman'], 'FS', -8, 6, 44, {push: 1.04}),
      K(T('fancy', 'semewah'), 'banker', 'MS', 10, 4, 40, {move: 'arc', lead: 0.2, dur: 0.75, push: 1.08}),
    ],
  },
  {
    name: 'carpet',
    why: 'Travel across luxury red carpet -> velvet chair -> NO POPCORN sign',
    keys: [
      K(R.carpet, ['banker', 'prop:carpet'], 'FS', -12, 10, 42, {push: 1.05}),
      K(T('carpet', 'kursi'), 'prop:chair', 'MS', 14, 7, 40, {move: 'dolly', lead: 0.2, dur: 0.65, push: 1.06}),
      K(T('carpet', 'tanda'), 'prop:nopop', 'MS', -12, 5, 38, {move: 'dolly', lead: 0.2, dur: 0.65, push: 1.1}),
    ],
  },
  {
    name: 'mock',
    why: 'Punch-in on angry theater owner scolding moviegoers',
    keys: [
      K(R.mock, 'arms:banker', 'MCU', 16, 4, 38, {push: 1.08}),
      K(T('mock', 'bentak'), ['banker', 'man'], 'MS', -14, 5, 40, {move: 'pullpush', lead: 0.15, dur: 0.6, push: 1.05}),
    ],
  },
  {
    name: 'street',
    why: 'Lively sidewalk popcorn vendor right outside RIALTO',
    keys: [
      K(R.street, ['paperboy', 'prop:cart_street', 'shopper'], 'FS', -12, 6, 42, {push: 1.08}),
      K(T('street', 'trotoar'), ['paperboy', 'shopper', 'kid'], 'FS', 14, 6, 42, {move: 'arc', lead: 0.25, dur: 0.85, push: 1.06}),
    ],
  },
  {
    name: 'sneak',
    why: 'Follow moviegoers buying popcorn and sneaking past the banker',
    keys: [
      K(R.sneak, ['paperboy', 'man'], 'FS', 12, 6, 40, {push: 1.06}),
      K(T('sneak', 'lalu'), ['man', 'shopper'], 'FS', -12, 6, 42, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.06}),
    ],
  },
  {
    name: 'braden',
    why: 'Julia Braden walks boldly up to the theater owner',
    keys: [
      K(R.braden, ['woman', 'banker'], 'FS', 16, 6, 42, {push: 1.07}),
      K(T('braden', 'mengetuk'), ['woman', 'banker'], 'MS', -10, 5, 40, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.06}),
    ],
  },
  {
    name: 'pitch',
    why: 'Julia Braden pitches her lobby popcorn stand',
    keys: [
      K(R.pitch, ['woman', 'banker'], 'MS', 14, 5, 40, {push: 1.08}),
      K(T('pitch', 'popcorn'), 'arms:woman', 'MCU', -12, 4, 38, {move: 'arc', lead: 0.15, dur: 0.65, push: 1.07}),
    ],
  },
  {
    name: 'laugh',
    why: 'Banker laughs, then shrugs and agrees',
    keys: [
      K(R.laugh, 'arms:banker', 'MCU', 14, 4, 38, {push: 1.07}),
      K(T('laugh', 'setuju'), ['banker', 'woman'], 'MS', -14, 5, 40, {move: 'pullpush', lead: 0.2, dur: 0.75, push: 1.06}),
    ],
  },
  {
    name: 'expand',
    why: 'One stand blooms into four along the block',
    keys: [
      K(R.expand, ['woman', 'shopper'], 'FS', 12, 6, 42, {push: 1.05}),
      K(T('expand', 'berkembang'), ['woman', 'kid'], 'FS', -18, 7, 44, {move: 'dolly', lead: 0.2, dur: 0.9, push: 1.05}),
    ],
  },
  {
    name: 'crash',
    why: 'Great Depression newspaper crash and empty-pocket moviegoers leaving',
    keys: [
      K(R.crash, 'prop:paper', 'MS', 6, 3, 38, {push: 1.1}),
      K(T('crash', 'penonton'), ['banker', 'shopper2'], 'FS', 10, 6, 42, {move: 'pullpush', lead: 0.2, dur: 0.75, push: 1.04}),
    ],
  },
  {
    name: 'empty',
    why: 'Three-beat dolly along shuttered theaters (1 -> 2 -> 3)',
    keys: [
      K(R.empty, ['banker', 'prop:tutup1'], 'FS', 10, 6, 44, {push: 1.04}),
      K(T('empty', 'dua'), ['preacher', 'prop:tutup2'], 'FS', 8, 6, 46, {move: 'dolly', lead: 0.15, dur: 0.45, push: 1.0}),
      K(T('empty', 'puluhan'), 'prop:tutup3', 'FS', 8, 7, 42, {move: 'dolly', lead: 0.08, dur: 0.65, push: 1.06}),
    ],
  },
  {
    name: 'turn',
    why: 'Golden-hour comeback on the glowing 5-cent popcorn stand',
    keys: [
      K(R.turn, ['woman', 'prop:cart_turn', 'kid'], 'FS', -12, 6, 42, {push: 1.08}),
      K(T('turn', 'sekantong'), 'prop:cart_turn', 'MS', 14, 5, 38, {move: 'arc', lead: 0.2, dur: 0.75, push: 1.1}),
    ],
  },
  {
    name: 'dallas',
    why: '80 popcorn theaters thriving, then whip-pan to 5 luxury theaters alone',
    keys: [
      K(R.dallas, ['woman', 'prop:dallas80'], 'FS', 10, 6, 44, {push: 1.07}),
      K(T('dallas', 'kecuali'), ['banker', 'prop:dallas5'], 'FS', -12, 6, 42, {move: 'whip', lead: 0.12, dur: 0.35, push: 1.06}),
    ],
  },
  {
    name: 'karma',
    why: '80 booming with gold coins -> whip-pan to shocked banker losing money',
    keys: [
      K(R.karma, ['woman', 'shopper', 'kid'], 'FS', -8, 6, 44, {push: 1.04}),
      K(T('karma', 'sementara'), ['banker', 'prop:dallas5'], 'FS', 12, 5, 40, {move: 'whip', lead: 0.12, dur: 0.35, push: 1.08}),
    ],
  },
  {
    name: 'end',
    why: 'Triumphant golden finale on RIALTO carpet with hero popcorn cart',
    keys: [
      K(R.end, ['woman', 'prop:cart_end', 'paperboy'], 'FS', -10, 6, 42, {push: 1.09}),
      K(T('end', 'uang'), ['woman', 'prop:cart_end'], 'MS', 8, 5, 40, {move: 'arc', lead: 0.2, dur: 0.85, push: 1.08}),
    ],
  },
];

export const KICKS: Kick[] = [
  {t: R.crash, a: 1.0, z: 0.04},
  {t: R.empty, a: 0.7, z: 0.03},
  {t: T('empty', 'dua'), a: 0.7, z: 0.03},
  {t: T('empty', 'puluhan'), a: 0.9, z: 0.04},
];

export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: R.crash, a: 0.28}];
