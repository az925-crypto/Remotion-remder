// Camera TAKES for 13_airbnb — one continuous take per beat, keys ordered in time.
// FRAMING RULE (user: "no void / no zoom-out"): every key stays TIGHT on a character or a hero prop
// that sits close to a back/side wall, so the back wall fills the background. No wide room-establishing
// WS/EWS keys (those pull the camera past the open front and reveal the empty background).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  // 01 apartemen
  desk: [[1.65, 0.82, -2.55], [1.38, 0.06, 0.61]],
  laptop: [[1.05, 0.95, -2.5], [0.32, 0.34, 0.18]],
  heroBox: [[2.55, 1.42, -2.5], [0.45, 0.62, 0.2]],
  airbed: [[-1.35, 0.16, 0.35], [0.98, 0.24, 1.2]],
  screen0: [[0.7, 0.55, -1.4], [0.95, 0.62, 0.1]],
  meter: [[2.5, 1.75, -4.2], [0.42, 0.26, 0.05]],
  bills: [[1.62, 0.85, -2.45], [0.4, 0.1, 0.35]],
  cashStack: [[1.7, 0.98, -2.5], [0.42, 0.3, 0.2]],
  // 02 ruang rapat investor
  boardTable: [[0, 0.82, -0.5], [2.6, 0.06, 1.1]],
  // 03 lorong supermarket
  trolley: [[-0.6, 0.72, 0.5], [0.52, 0.72, 0.6]],
  design: [[1.9, 1.35, -0.4], [0.7, 0.46, 0.12]],
  // 04 lantai kotak sereal
  floorBoxes: [[0, 0.36, -1.0], [2.0, 0.4, 1.6]],
  boxObama: [[-0.32, 0.53, -0.5], [0.4, 0.58, 0.22]],
  boxMccain: [[0.36, 0.53, -0.5], [0.4, 0.58, 0.22]],
  // 05 stand jualan pemilu
  stand: [[0, 0.44, -0.4], [1.7, 0.46, 0.62]],
  // 06 studio berita
  newsDesk: [[0, 0.54, 0.14], [2.15, 0.45, 0.65]],
  newsPaper: [[0, 1.85, -0.8], [1.6, 1.0, 0.25]],
  // 07 ruang wawancara YC
  ycTable: [[0, 0.82, -0.05], [1.48, 0.06, 0.7]],
  ycBox: [[0.05, 1.35, -0.05], [0.42, 0.6, 0.22]],
  ycMap: [[0.75, 2.55, -4.54], [3.2, 1.6, 0.05]],
  ycLogo: [[0.15, 2.6, -3.4], [1.7, 0.7, 0.05]],
};

export const TAKES: Take[] = [
  { name: 'hook', why: 'tight on the collapsing startup chart, then the gleaming $40 election cereal box (brick wall behind).',
    keys: [
      K(R.hook, 'prop:heroBox', 'MS', 8, 6, 44),
      K(T('hook', 'bangkrut'), 'prop:laptop', 'MCU', -6, 10, 40, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.06}),
      K(T('hook', 'sereal'), 'prop:heroBox', 'MCU', -14, 8, 42, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.05}),
      K(T('hook', 'dolar'), 'youngman', 'MS', 6, 6, 44, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.05}),
    ] },
  { name: 'start', why: 'the three founders beside the airbed, tight enough that the brick wall fills the background.',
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
  { name: 'debt', why: 'the dark desk: red bills and the glowing $30,000 meter (on the brick wall).',
    keys: [
      K(R.debt, 'prop:bills', 'MS', 10, 8, 44),
      K(T('debt', 'menumpuk'), 'prop:meter', 'MS', -4, 10, 42, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.06}),
      K(T('debt', 'dolar'), 'youngman', 'MS', 8, 6, 44, {move: 'pullpush', lead: 0.2, dur: 0.7, push: 1.06}),
    ] },
  { name: 'reject', why: 'the three cold investors (night boardroom wall behind), then the deflated founders.',
    keys: [
      K(R.reject, ['banker', 'magee', 'preacher'], 'MS', 6, 6, 46),
      K(T('reject', 'mengetuk'), ['banker', 'magee', 'preacher'], 'MS', 0, 6, 46, {move: 'dolly', lead: 0.25, dur: 0.9, push: 1.05}),
      K(T('reject', 'menolak'), ['youngman', 'man'], 'MS', -12, 6, 46, {move: 'arc', lead: 0.25, dur: 0.9, push: 1.05}),
    ] },
  { name: 'idea', why: 'the election street, tight on the two founders with the $40 campaign banner behind them.',
    keys: [
      K(R.idea, ['youngman', 'man'], 'MS', -8, 6, 46),
      K(T('idea', 'keputusasaan'), ['youngman', 'man'], 'MS', -14, 6, 46, {move: 'dolly', lead: 0.25, dur: 0.9, push: 1.05}),
      K(T('idea', 'peluang'), 'youngman', 'MCU', 6, 6, 42, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.08}),
    ] },
  { name: 'craft', why: 'the cereal aisle: tight on the packaging design screen with the shelf behind it, then the trolley.',
    keys: [
      K(R.craft, 'prop:design', 'MS', -60, 8, 42),
      K(T('craft', 'sereal'), 'prop:trolley', 'MS', -40, 6, 44, {move: 'dolly', lead: 0.25, dur: 0.9, push: 1.05}),
      K(T('craft', 'mendesain'), 'prop:design', 'MCU', -62, 8, 40, {move: 'pan', lead: 0.2, dur: 0.8, push: 1.06}),
    ] },
  { name: 'glue', why: 'the night floor covered in boxes: the three gluing lids (brick wall behind).',
    keys: [
      K(R.glue, 'prop:floorBoxes', 'MS', -6, 8, 44),
      K(T('glue', 'melipat'), ['youngman', 'man', 'shopper2'], 'MS', 8, 6, 46, {move: 'dolly', lead: 0.25, dur: 0.9, push: 1.05}),
      K(T('glue', 'lem'), 'youngman', 'MCU', -4, 8, 40, {move: 'pullpush', lead: 0.2, dur: 0.7, push: 1.1}),
    ] },
  { name: 'price', why: 'hero close-up: OBAMA O\u2019S beside CAP\u2019N MCCAIN\u2019S, each tagged $40 (wall behind).',
    keys: [
      K(R.price, ['prop:boxObama', 'prop:boxMccain'], 'MS', 0, 6, 46),
      K(T('price', 'Obama'), ['prop:boxObama', 'prop:boxMccain'], 'MS', -8, 6, 44, {move: 'dolly', lead: 0.25, dur: 0.9, push: 1.06}),
      K(T('price', 'dijual'), ['prop:boxObama', 'prop:boxMccain'], 'MCU', 8, 6, 40, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.06}),
    ] },
  { name: 'doubt', why: 'the $40 cereal stand: the seller, then a sneering passer-by (campaign banner behind).',
    keys: [
      K(R.doubt, 'youngman', 'MS', 6, 6, 44),
      K(T('doubt', 'membeli'), 'youngman', 'MCU', 10, 6, 42, {move: 'dolly', lead: 0.25, dur: 0.9, push: 1.05}),
      K(T('doubt', 'mewah'), ['woman', 'oldman'], 'MS', -14, 6, 46, {move: 'arc', lead: 0.25, dur: 0.9, push: 1.05}),
    ] },
  { name: 'boom', why: 'the newsroom desk and the "$40 SEREAL PEMILU" front page (studio wall behind).',
    keys: [
      K(R.boom, 'prop:newsDesk', 'MS', 0, 8, 46),
      K(T('boom', 'heboh'), 'prop:newsPaper', 'MS', -8, 8, 44, {move: 'dolly', lead: 0.25, dur: 0.9, push: 1.06}),
      K(T('boom', 'Ratusan'), 'youngman', 'MS', 12, 6, 44, {move: 'arc', lead: 0.25, dur: 0.9, push: 1.05}),
    ] },
  { name: 'cash', why: 'the flat now bright: the founders, then the $30,000 stack on the desk (brick wall behind).',
    keys: [
      K(R.cash, ['youngman', 'man', 'shopper2'], 'MS', -6, 6, 46),
      K(T('cash', 'mengumpulkan'), 'prop:cashStack', 'MS', 6, 8, 44, {move: 'dolly', lead: 0.25, dur: 0.9, push: 1.06}),
      K(T('cash', 'utang'), 'youngman', 'MS', -14, 6, 44, {move: 'arc', lead: 0.25, dur: 0.9, push: 1.05}),
    ] },
  { name: 'pitch', why: 'the YC room: the anxious founders, then a skeptical Paul Graham (wall behind).',
    keys: [
      K(R.pitch, ['youngman', 'man'], 'MS', -12, 6, 46),
      K(T('pitch', 'keajaiban'), 'goldman', 'MS', -8, 6, 46, {move: 'dolly', lead: 0.25, dur: 0.9, push: 1.05}),
      K(T('pitch', 'Graham'), ['youngman', 'man', 'shopper2'], 'MS', 10, 6, 46, {move: 'arc', lead: 0.25, dur: 0.9, push: 1.05}),
    ] },
  { name: 'turn', why: 'Brian sets the OBAMA O\u2019S $40 box on the table; Paul leans in (wall behind).',
    keys: [
      K(R.turn, ['goldman', 'youngman'], 'MS', -10, 6, 46),
      K(T('turn', 'meja'), 'prop:ycBox', 'MCU', 0, 12, 38, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.08}),
      K(T('turn', 'terbuka'), 'goldman', 'MCU', -8, 6, 42, {move: 'pullpush', lead: 0.15, dur: 0.6, push: 1.04}),
    ] },
  { name: 'quote', why: 'Paul grins and signs the cheque under the glowing Airbnb logo (wall behind).',
    keys: [
      K(R.quote, ['goldman', 'youngman'], 'MS', 0, 6, 46),
      K(T('quote', 'sanggup'), 'goldman', 'MS', -8, 6, 44, {move: 'dolly', lead: 0.25, dur: 0.9, push: 1.06}),
      K(T('quote', 'menyetujui'), 'prop:ycLogo', 'MS', 8, 10, 46, {move: 'arc', lead: 0.25, dur: 0.9, push: 1.05}),
    ] },
  { name: 'end', why: 'the world map + giant Airbnb logo on the wall, then the three founders below it, slow pull-back and hold.',
    keys: [
      K(R.end, 'prop:ycMap', 'MS', 0, 6, 48),
      K(T('end', 'miliar'), 'prop:ycLogo', 'MS', -4, 8, 48, {move: 'dolly', lead: 0.3, dur: 1.2, push: 0.94}),
      K(T('end', 'Airbnb'), ['youngman', 'man', 'shopper2'], 'MS', 0, 6, 48, {move: 'arc', lead: 0.4, dur: 1.4, push: 0.94}),
    ] },
];

export const KICKS: Kick[] = [
  {t: R.hook, a: 0.6, z: 0.03},
  {t: T('idea', 'peluang'), a: 0.5, z: 0.03},
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: T('turn', 'terbuka'), a: 0.16}];