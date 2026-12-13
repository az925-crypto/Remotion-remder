// Camera TAKES for 13_airbnb — one continuous take per beat, keys ordered in time.
// Directing rules (anti-monoton): every new location OPENS WIDE (a room anchor or the group), 30-40 % of
// keys target props (laptop / cereal box / debt meter / trolley / newspaper / YC box / world map / logo),
// and the angles vary (low hero angles, crane, pull-backs).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  // room anchors (moderate boxes; a giant prop would push the camera far outside the diorama)
  aptRoom: [[0, 1.6, -1.0], [2.4, 1.6, 2.4]],
  boardRoom: [[0, 1.6, -1.5], [2.6, 1.6, 2.0]],
  campaign: [[0, 1.6, -2.2], [4.0, 1.6, 2.4]],
  supAisle: [[0, 1.5, -1.2], [1.8, 1.5, 2.5]],
  ycRoom: [[0, 1.5, -1.2], [2.2, 1.5, 2.2]],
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
  boardScreen: [[0, 2.55, -4.94], [2.2, 1.12, 0.05]],
  boardWindow: [[5.46, 2.35, -0.8], [0.05, 1.8, 3.6]],
  // 03 lorong supermarket
  supSign: [[0, 3.8, -1.95], [1.42, 0.34, 0.05]],
  trolley: [[-0.6, 0.72, 0.5], [0.52, 0.72, 0.6]],
  design: [[1.9, 1.35, -0.4], [0.7, 0.46, 0.12]],
  // 04 lantai kotak sereal
  floorBoxes: [[0, 0.36, -1.0], [2.0, 0.4, 1.6]],
  glueBox: [[0.3, 0.62, -0.8], [1.4, 0.6, 1.0]],
  boxObama: [[-0.32, 0.53, -0.5], [0.4, 0.58, 0.22]],
  boxMccain: [[0.36, 0.53, -0.5], [0.4, 0.58, 0.22]],
  // 05 stand jualan pemilu
  stand: [[0, 0.44, -0.4], [1.7, 0.46, 0.62]],
  campaignBox: [[0.25, 1.42, -0.42], [0.7, 0.56, 0.32]],
  // 06 studio berita
  newsDesk: [[0, 0.54, 0.14], [2.15, 0.45, 0.65]],
  newsPaper: [[0, 1.85, -0.8], [1.6, 1.0, 0.25]],
  newsScreens: [[0, 2.7, -3.0], [3.0, 1.2, 0.25]],
  onAir: [[0, 4.05, -4.33], [0.73, 0.24, 0.05]],
  // 07 ruang wawancara YC
  ycTable: [[0, 0.82, -0.05], [1.48, 0.06, 0.7]],
  ycBox: [[0.05, 1.35, -0.05], [0.42, 0.6, 0.22]],
  ycMap: [[0.75, 2.55, -4.54], [3.2, 1.6, 0.05]],
  ycLogo: [[0.15, 2.6, -3.4], [1.7, 0.7, 0.05]],
  ycSign: [[0, 2.38, -1.46], [1.18, 0.45, 0.05]],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'establ: the bare flat, then the collapsing startup chart and the gleaming $40 election cereal box.',
    keys: [
      K(R.hook, 'prop:aptRoom', 'WS', 8, 12, 52),
      K(T('hook', 'bangkrut'), 'prop:laptop', 'MCU', -6, 14, 40, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.06}),
      K(T('hook', 'sereal'), 'prop:heroBox', 'MS', -18, 10, 44, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.05}),
      K(T('hook', 'dolar'), 'youngman', 'MS', 6, 8, 44, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.05}),
    ],
  },
  {
    name: 'start',
    why: 'the bare living room: the three founders beside the airbed and the AirBed & Breakfast laptop.',
    keys: [
      K(R.start, ['youngman', 'man', 'shopper2'], 'WS', 0, 12, 54),
      K(T('start', 'delapan'), ['youngman', 'man', 'shopper2'], 'MS', -14, 8, 46, {move: 'dolly', lead: 0.25, dur: 0.9, push: 1.05}),
      K(T('start', 'AirBed'), 'prop:airbed', 'MS', 6, 10, 46, {move: 'pan', lead: 0.2, dur: 0.8, push: 1.05}),
    ],
  },
  {
    name: 'flop',
    why: 'the big screen reads "0 PENGGUNA" while the founders slump; passers-by drift behind.',
    keys: [
      K(R.flop, 'prop:aptRoom', 'WS', -8, 10, 52),
      K(T('flop', 'gila'), 'prop:screen0', 'MS', 0, 8, 44, {move: 'dolly', lead: 0.25, dur: 0.9, push: 1.06}),
      K(T('flop', 'asing'), ['youngman', 'man'], 'MS', -18, 8, 46, {move: 'arc', lead: 0.25, dur: 0.9, push: 1.05}),
    ],
  },
  {
    name: 'debt',
    why: 'the dark desk buried in red bills and credit cards under the glowing $30,000 debt meter.',
    keys: [
      K(R.debt, 'prop:aptRoom', 'WS', 12, 14, 52),
      K(T('debt', 'menumpuk'), 'prop:meter', 'MS', -6, 12, 42, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.06}),
      K(T('debt', 'dolar'), 'youngman', 'MS', 8, 6, 44, {move: 'pullpush', lead: 0.2, dur: 0.7, push: 1.06}),
    ],
  },
  {
    name: 'reject',
    why: 'the night-skyline boardroom: the three cold investors turn away from the founders.',
    keys: [
      K(R.reject, 'prop:boardRoom', 'WS', -12, 14, 54),
      K(T('reject', 'mengetuk'), ['banker', 'magee', 'preacher'], 'MS', 8, 8, 46, {move: 'dolly', lead: 0.25, dur: 0.9, push: 1.05}),
      K(T('reject', 'menolak'), ['youngman', 'man'], 'MS', -14, 8, 46, {move: 'arc', lead: 0.25, dur: 0.9, push: 1.05}),
    ],
  },
  {
    name: 'idea',
    why: 'the election street: rows of blue/red banners, then the eureka bulb over Brian.',
    keys: [
      K(R.idea, 'prop:campaign', 'WS', 0, 12, 56),
      K(T('idea', 'keputusasaan'), ['youngman', 'man'], 'MS', -16, 8, 46, {move: 'dolly', lead: 0.25, dur: 0.9, push: 1.05}),
      K(T('idea', 'peluang'), 'youngman', 'MCU', 8, 6, 42, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.08}),
    ],
  },
  {
    name: 'craft',
    why: 'the bright cereal aisle: a trolley of cheap boxes, then the packaging design screen.',
    keys: [
      K(R.craft, 'prop:supAisle', 'WS', -10, 14, 54),
      K(T('craft', 'sereal'), 'prop:trolley', 'MS', 12, 8, 46, {move: 'dolly', lead: 0.25, dur: 0.9, push: 1.05}),
      K(T('craft', 'mendesain'), 'prop:design', 'MCU', -8, 12, 40, {move: 'pan', lead: 0.2, dur: 0.8, push: 1.06}),
    ],
  },
  {
    name: 'glue',
    why: 'the night floor covered in boxes: the three sit cross-legged gluing lids with a glue gun.',
    keys: [
      K(R.glue, 'prop:floorBoxes', 'WS', -10, 14, 54),
      K(T('glue', 'melipat'), ['youngman', 'man', 'shopper2'], 'MS', 12, 8, 46, {move: 'dolly', lead: 0.25, dur: 0.9, push: 1.05}),
      K(T('glue', 'lem'), 'youngman', 'MCU', -4, 8, 38, {move: 'pullpush', lead: 0.2, dur: 0.7, push: 1.1}),
    ],
  },
  {
    name: 'price',
    why: 'hero close-up: OBAMA O\u2019S (blue) beside CAP\u2019N MCCAIN\u2019S (red), each tagged $40.',
    keys: [
      K(R.price, ['prop:boxObama', 'prop:boxMccain'], 'MS', 0, 8, 46),
      K(T('price', 'Obama'), ['prop:boxObama', 'prop:boxMccain'], 'MS', -10, 6, 44, {move: 'dolly', lead: 0.25, dur: 0.9, push: 1.06}),
      K(T('price', 'dijual'), ['prop:boxObama', 'prop:boxMccain'], 'MCU', 8, 6, 40, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.06}),
    ],
  },
  {
    name: 'doubt',
    why: 'the sidewalk stand: a passer-by points and sneers at the $40 cereal.',
    keys: [
      K(R.doubt, 'prop:campaign', 'WS', -12, 12, 52),
      K(T('doubt', 'membeli'), 'youngman', 'MS', 10, 8, 44, {move: 'dolly', lead: 0.25, dur: 0.9, push: 1.05}),
      K(T('doubt', 'mewah'), ['woman', 'oldman'], 'MS', -18, 8, 48, {move: 'arc', lead: 0.25, dur: 0.9, push: 1.05}),
    ],
  },
  {
    name: 'boom',
    why: 'the newsroom: press flashes and the \"$40 SEREAL PEMILU\" front page, the queue forms.',
    keys: [
      K(R.boom, 'prop:newsDesk', 'WS', 0, 12, 54),
      K(T('boom', 'heboh'), 'prop:newsPaper', 'MS', -8, 10, 44, {move: 'dolly', lead: 0.25, dur: 0.9, push: 1.06}),
      K(T('boom', 'Ratusan'), 'youngman', 'MS', 12, 8, 46, {move: 'arc', lead: 0.25, dur: 0.9, push: 1.05}),
    ],
  },
  {
    name: 'cash',
    why: 'the flat now bright: a $30,000 stack on the desk, the overdue bills stamped LUNAS.',
    keys: [
      K(R.cash, ['youngman', 'man', 'shopper2'], 'WS', -8, 12, 52),
      K(T('cash', 'mengumpulkan'), 'prop:cashStack', 'MS', 6, 10, 44, {move: 'dolly', lead: 0.25, dur: 0.9, push: 1.06}),
      K(T('cash', 'utang'), 'youngman', 'MS', -14, 8, 46, {move: 'arc', lead: 0.25, dur: 0.9, push: 1.05}),
    ],
  },
  {
    name: 'pitch',
    why: 'the minimal YC room: the three nervous founders face a skeptical, arms-crossed Paul Graham.',
    keys: [
      K(R.pitch, ['youngman', 'man', 'shopper2', 'goldman'], 'WS', 0, 12, 54),
      K(T('pitch', 'keajaiban'), 'goldman', 'MS', -10, 8, 46, {move: 'dolly', lead: 0.25, dur: 0.9, push: 1.05}),
      K(T('pitch', 'Graham'), ['youngman', 'man', 'shopper2'], 'MS', 12, 8, 46, {move: 'arc', lead: 0.25, dur: 0.9, push: 1.05}),
    ],
  },
  {
    name: 'turn',
    why: 'Brian sets the OBAMA O\u2019S $40 box on the table; Paul leans in, eyes wide.',
    keys: [
      K(R.turn, ['goldman', 'youngman'], 'WS', -12, 12, 52),
      K(T('turn', 'meja'), 'prop:ycBox', 'MCU', 0, 14, 38, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.08}),
      K(T('turn', 'terbuka'), 'goldman', 'MCU', -8, 6, 42, {move: 'pullpush', lead: 0.15, dur: 0.6, push: 1.04}),
    ],
  },
  {
    name: 'quote',
    why: 'Paul grins and signs the cheque while gold coins rain on the glowing Airbnb logo.',
    keys: [
      K(R.quote, ['goldman', 'youngman', 'man', 'shopper2'], 'WS', 0, 12, 52),
      K(T('quote', 'sanggup'), 'goldman', 'MS', -8, 8, 44, {move: 'dolly', lead: 0.25, dur: 0.9, push: 1.06}),
      K(T('quote', 'menyetujui'), 'prop:ycLogo', 'MS', 8, 10, 46, {move: 'arc', lead: 0.25, dur: 0.9, push: 1.05}),
    ],
  },
  {
    name: 'end',
    why: 'the world map lights up with stay-dots; the cereal box becomes the giant Airbnb logo, slow pull-back and hold.',
    keys: [
      K(R.end, 'prop:ycMap', 'WS', 0, 10, 54),
      K(T('end', 'miliar'), 'prop:ycLogo', 'MS', -6, 8, 48, {move: 'dolly', lead: 0.3, dur: 1.4, push: 0.9}),
      K(T('end', 'Airbnb'), ['youngman', 'man', 'shopper2'], 'FS', 0, 8, 50, {move: 'arc', lead: 0.4, dur: 1.6, push: 0.9}),
    ],
  },
];

export const KICKS: Kick[] = [
  {t: R.hook, a: 0.6, z: 0.03},
  {t: T('idea', 'peluang'), a: 0.5, z: 0.03},
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: T('turn', 'terbuka'), a: 0.16}];
