// Camera TAKES for 13_airbnb — one continuous take per beat, keys ordered in time.
// FRAMING RULE (user: "no void / no zoom-out"): every key stays TIGHT (MCU/CU/MS) and LOW (el<=6) on a
// character or a hero prop close to a back/side wall, so the wall/shelf fills the background and the
// floor/void band stays small. YC shots sit high (el 12-14) to look OVER the GLB table/chairs.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  desk: [[1.65, 0.82, -2.55], [1.38, 0.06, 0.61]],
  laptop: [[1.05, 0.95, -2.5], [0.32, 0.34, 0.18]],
  heroBox: [[2.55, 1.42, -2.5], [0.45, 0.62, 0.2]],
  airbed: [[-1.35, 0.16, 0.35], [0.98, 0.24, 1.2]],
  screen0: [[0.7, 0.55, -1.4], [0.95, 0.62, 0.1]],
  bills: [[1.62, 0.85, -2.45], [0.4, 0.1, 0.35]],
  cashStack: [[1.7, 0.98, -2.5], [0.42, 0.3, 0.2]],
  trolley: [[-0.6, 0.72, 0.5], [0.52, 0.72, 0.6]],
  design: [[1.9, 1.35, -0.4], [0.7, 0.46, 0.12]],
  floorBoxes: [[0, 0.36, -1.0], [2.0, 0.4, 1.6]],
  boxObama: [[-0.5, 0.53, -0.5], [0.36, 0.55, 0.2]],
  boxMccain: [[0.5, 0.53, -0.5], [0.36, 0.55, 0.2]],
  stand: [[0, 0.44, -0.4], [1.7, 0.46, 0.62]],
  newsDesk: [[0, 0.54, 0.14], [2.15, 0.45, 0.65]],
  newsPaper: [[0, 1.85, -0.8], [1.6, 1.0, 0.25]],
  ycBox: [[0, 1.18, 0.05], [0.25, 0.33, 0.15]],
  ycMap: [[0.75, 2.55, -4.54], [3.2, 1.6, 0.05]],
  ycSign: [[0, 2.38, -1.46], [1.2, 0.45, 0.05]],
  cheque: [[-1.25, 1.15, 0.15], [0.4, 0.2, 0.06]],
};

export const TAKES: Take[] = [
  { name: 'hook', why: 'tight on the collapsing chart, then the $40 election cereal box (brick wall behind).',
    keys: [
      K(R.hook, 'prop:heroBox', 'MS', 8, 6, 44),
      K(T('hook', 'bangkrut'), 'prop:laptop', 'MCU', -6, 10, 40, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.06}),
      K(T('hook', 'sereal'), 'prop:heroBox', 'MCU', -14, 8, 42, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.05}),
      K(T('hook', 'dolar'), 'youngman', 'MCU', 6, 6, 42, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.05}),
    ] },
  { name: 'start', why: 'the three founders by the airbed, tight so the brick wall fills the background.',
    keys: [
      K(R.start, ['youngman', 'man', 'shopper2'], 'MS', 0, 6, 46),
      K(T('start', 'delapan'), ['youngman', 'man', 'shopper2'], 'MS', -10, 6, 46, {move: 'dolly', lead: 0.25, dur: 0.9, push: 1.05}),
      K(T('start', 'AirBed'), 'prop:airbed', 'MS', 6, 8, 46, {move: 'pan', lead: 0.2, dur: 0.8, push: 1.05}),
    ] },
  { name: 'flop', why: 'the "0 PENGGUNA" screen, then the slumped founders (wall behind).',
    keys: [
      K(R.flop, 'prop:screen0', 'MS', 0, 6, 44),
      K(T('flop', 'gila'), 'prop:screen0', 'MCU', -4, 8, 42, {move: 'dolly', lead: 0.25, dur: 0.9, push: 1.06}),
      K(T('flop', 'asing'), ['youngman', 'man'], 'MS', -16, 6, 44, {move: 'arc', lead: 0.25, dur: 0.9, push: 1.05}),
    ] },
  { name: 'debt', why: 'the founder over the bill pile at the desk (brick wall + "$30,000" poster behind).',
    keys: [
      K(R.debt, 'youngman', 'MS', 10, 6, 44),
      K(T('debt', 'menumpuk'), ['youngman', 'prop:bills'], 'MS', 8, 6, 44, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.06}),
      K(T('debt', 'dolar'), 'youngman', 'MCU', 6, 6, 42, {move: 'pullpush', lead: 0.2, dur: 0.7, push: 1.06}),
    ] },
  { name: 'reject', why: 'two cold investors flanking the table divider, then the deflated founders (wall behind).',
    keys: [
      K(R.reject, 'banker', 'MCU', -6, 4, 42),
      K(T('reject', 'mengetuk'), 'magee', 'MCU', 6, 4, 42, {move: 'dolly', lead: 0.25, dur: 0.9, push: 1.05}),
      K(T('reject', 'menolak'), ['youngman', 'man'], 'MS', -12, 4, 44, {move: 'arc', lead: 0.25, dur: 0.9, push: 1.05}),
    ] },
  { name: 'idea', why: 'the election street: tight MCU on the two founders with the campaign banner filling behind.',
    keys: [
      K(R.idea, ['youngman', 'man'], 'MCU', -10, 2, 44),
      K(T('idea', 'keputusasaan'), ['youngman', 'man'], 'MCU', -12, 2, 42, {move: 'dolly', lead: 0.25, dur: 0.9, push: 1.05}),
      K(T('idea', 'peluang'), 'youngman', 'MCU', 8, 4, 40, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.08}),
    ] },
  { name: 'craft', why: 'the founders in front of the stocked shelf, tight (shelf fills the background).',
    keys: [
      K(R.craft, ['youngman', 'man'], 'MCU', -30, 6, 44),
      K(T('craft', 'sereal'), ['youngman', 'man'], 'MCU', -40, 6, 44, {move: 'dolly', lead: 0.25, dur: 0.9, push: 1.05}),
      K(T('craft', 'mendesain'), 'youngman', 'MCU', -30, 6, 42, {move: 'pan', lead: 0.2, dur: 0.8, push: 1.06}),
    ] },
  { name: 'glue', why: 'the night floor covered in boxes: the three gluing lids right against the back wall.',
    keys: [
      K(R.glue, ['youngman', 'man', 'shopper2'], 'MS', 4, 4, 46),
      K(T('glue', 'melipat'), ['youngman', 'man', 'shopper2'], 'MS', -6, 4, 46, {move: 'dolly', lead: 0.25, dur: 0.9, push: 1.05}),
      K(T('glue', 'lem'), 'youngman', 'MCU', -4, 6, 40, {move: 'pullpush', lead: 0.2, dur: 0.7, push: 1.1}),
    ] },
  { name: 'price', why: 'hero close-up: OBAMA O\u2019S beside CAP\u2019N MCCAIN\u2019S (separated), each tagged $40.',
    keys: [
      K(R.price, ['prop:boxObama', 'prop:boxMccain'], 'MCU', 0, 2, 44),
      K(T('price', 'Obama'), ['prop:boxObama', 'prop:boxMccain'], 'MCU', -6, 2, 44, {move: 'dolly', lead: 0.25, dur: 0.9, push: 1.06}),
      K(T('price', 'dijual'), ['prop:boxObama', 'prop:boxMccain'], 'CU', 6, 2, 40, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.06}),
    ] },
  { name: 'doubt', why: 'the $40 cereal stand: the seller, then a sneering passer-by (campaign banner behind).',
    keys: [
      K(R.doubt, 'youngman', 'MCU', 6, 4, 42),
      K(T('doubt', 'membeli'), 'youngman', 'MCU', 10, 4, 42, {move: 'dolly', lead: 0.25, dur: 0.9, push: 1.05}),
      K(T('doubt', 'mewah'), ['woman', 'oldman'], 'MS', -14, 4, 46, {move: 'arc', lead: 0.25, dur: 0.9, push: 1.05}),
    ] },
  { name: 'boom', why: 'the founder at the news desk, then the "$40 SEREAL PEMILU" front page (studio wall behind).',
    keys: [
      K(R.boom, 'youngman', 'MCU', 0, 6, 44),
      K(T('boom', 'heboh'), 'prop:newsPaper', 'MS', -6, 4, 46, {move: 'dolly', lead: 0.25, dur: 0.9, push: 1.06}),
      K(T('boom', 'Ratusan'), 'youngman', 'MCU', 12, 6, 42, {move: 'arc', lead: 0.25, dur: 0.9, push: 1.05}),
    ] },
  { name: 'cash', why: 'the founders, then the $30,000 stack on the desk (brick wall behind).',
    keys: [
      K(R.cash, ['youngman', 'man', 'shopper2'], 'MS', -6, 4, 46),
      K(T('cash', 'mengumpulkan'), 'prop:cashStack', 'MS', 6, 4, 44, {move: 'dolly', lead: 0.25, dur: 0.9, push: 1.06}),
      K(T('cash', 'utang'), 'youngman', 'MCU', -14, 4, 44, {move: 'arc', lead: 0.25, dur: 0.9, push: 1.05}),
    ] },
  { name: 'pitch', why: 'the YC room: the anxious founders, then a skeptical Paul Graham, shot high over the table.',
    keys: [
      K(R.pitch, ['youngman', 'man'], 'MS', -14, 12, 46),
      K(T('pitch', 'keajaiban'), 'goldman', 'MS', -18, 14, 46, {move: 'dolly', lead: 0.25, dur: 0.9, push: 1.05}),
      K(T('pitch', 'Graham'), ['youngman', 'man', 'shopper2'], 'MS', 12, 12, 46, {move: 'arc', lead: 0.25, dur: 0.9, push: 1.05}),
    ] },
  { name: 'turn', why: 'the cereal box on the table (GLB) from a high angle, then Paul leaning in.',
    keys: [
      K(R.turn, ['goldman', 'youngman'], 'MS', -16, 12, 46),
      K(T('turn', 'meja'), 'prop:ycBox', 'MCU', -6, 22, 36, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.08}),
      K(T('turn', 'terbuka'), 'goldman', 'MCU', -16, 14, 42, {move: 'pullpush', lead: 0.15, dur: 0.6, push: 1.04}),
    ] },
  { name: 'quote', why: 'Paul signs the cheque: the grin, then the whole $150,000 cheque (shot high over the table).',
    keys: [
      K(R.quote, ['goldman', 'youngman'], 'MS', -14, 14, 46),
      K(T('quote', 'sanggup'), ['goldman', 'prop:cheque'], 'MS', -8, 12, 46, {move: 'dolly', lead: 0.25, dur: 0.9, push: 1.06}),
      K(T('quote', 'menyetujui'), 'prop:cheque', 'MCU', 0, 10, 40, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.05}),
    ] },
  { name: 'end', why: 'the airbnb wall sign, then the three founders below it (tight), slow pull-back and hold.',
    keys: [
      K(R.end, 'prop:ycSign', 'MCU', 0, 6, 42),
      K(T('end', 'miliar'), ['youngman', 'man', 'shopper2'], 'MS', 0, 4, 46, {move: 'dolly', lead: 0.3, dur: 1.2, push: 0.94}),
      K(T('end', 'Airbnb'), ['youngman', 'man', 'shopper2'], 'MS', 0, 4, 46, {move: 'arc', lead: 0.4, dur: 1.4, push: 0.94}),
    ] },
];

export const KICKS: Kick[] = [
  {t: R.hook, a: 0.6, z: 0.03},
  {t: T('idea', 'peluang'), a: 0.5, z: 0.03},
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: T('turn', 'terbuka'), a: 0.16}];