// Camera TAKES for 12_kfc — one continuous take per beat, keys ordered in time.
// Directing rules (AGENT.md §6, anti-monoton): every new location OPENS WIDE (WS/EWS or a prop
// establishing key), 30-40 % of keys target props (stamp / cheque / cooker / jars / counter board /
// map / branch board / podium), and the angles vary (low hero angles, crane, whip on the 3 door cuts).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  // 01 restoran tutup
  restoSig: [[0, 1.90, 0.58], [1.05, 0.52, 0.04]],
  cafeSign: [[0, 3.95, 0.45], [1.90, 0.44, 0.06]],
  overpass: [[-4.0, 5.40, -9.00], [6.0, 0.50, 1.40]],
  oldCar: [[-3.60, 0.70, 3.90], [2.20, 0.80, 0.90]],
  stamp: [[-2.15, 2.35, 3.35], [0.95, 0.48, 0.10]],
  bucket: [[3.50, 0.50, 1.90], 0.85],
  // 02 rumah sederhana
  homeTable: [[0.35, 0.80, 0.10], [1.15, 0.06, 0.70]],
  cheque105: [[0.22, 0.84, 0.14], [0.35, 0.03, 0.20]],
  homeWindow: [[-4.82, 2.15, -1.20], [0.20, 1.10, 0.95]],
  jacket: [[-2.55, 0.62, -1.25], [0.40, 0.30, 0.40]],
  // 03 dapur kecil
  kitchenCounter: [[0, 0.92, -0.35], [2.20, 0.10, 0.72]],
  cooker: [[-1.05, 1.16, -0.35], [0.35, 0.25, 0.35]],
  jars: [[0.20, 0.98, -0.25], [0.75, 0.15, 0.35]],
  bumbu: [[0.15, 2.25, -3.46], [0.95, 0.29, 0.05]],
  plate: [[-0.55, 1.00, 0.35], [0.40, 0.10, 0.40]],
  // 04 jalan raya + sedan
  road: [[0, 0.02, 0], [4.30, 0.10, 17.0]],
  sedan: [[1.73, 0.85, 1.20], [1.25, 0.55, 2.35]],
  storeEnd: [[-7.20, 1.80, -5.40], [3.90, 1.70, 1.70]],
  // 05 mobil malam hujan
  carNight: [[0.30, 0.80, 0.20], [2.20, 0.60, 0.90]],
  carSeat: [[-0.38, 0.95, 0.20], [0.45, 0.20, 0.75]],
  // 06 restoran ke-1010
  counter1010: [[0.20, 1.00, -0.70], [3.00, 0.06, 0.60]],
  open: [[3.40, 2.55, -4.02], [0.70, 0.34, 0.05]],
  plate1010: [[0.20, 1.10, -0.20], [0.40, 0.10, 0.40]],
  // 07 gerai KFC + peta
  branchStore: [[-1.60, 1.80, -4.80], [4.50, 1.80, 2.60]],
  map: [[5.40, 3.20, -4.26], [2.43, 1.53, 0.05]],
  cabang: [[-1.60, 4.25, -1.92], [2.20, 0.63, 0.08]],
  podium: [[4.00, 1.35, 2.20], [1.10, 0.60, 0.50]],
  // 08 deret pintu restoran (prosedural)
  doorsMid: [[0, 1.60, -0.30], [1.60, 1.20, 0.40]],
  counterBoard: [[0, 5.25, -0.30], [1.30, 0.65, 0.10]],
  // 09 panggung koin (prosedural)
  stagePodium: [[0, 1.20, 3.40], [1.55, 0.70, 0.75]],
  cheque2m: [[0, 1.78, 3.46], [1.30, 0.65, 0.05]],
  coins: [[0, 0.10, 2.00], [8.0, 0.15, 6.0]],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'establ: the closed roadside diner, the weary colonel and his old car — then the telling stamp and the golden bucket.',
    keys: [
      K(R.hook, 'colonel', 'WS', 18, 12, 54),
      K(T('hook', 'bangkrut'), 'prop:stamp', 'MS', -20, 8, 44, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.05}),
      K(T('hook', 'pensiun'), 'colonel', 'MS', -10, 6, 42, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.06}),
      K(T('hook', 'seribu'), 'prop:bucket', 'MCU', 10, 6, 40, {move: 'dolly', lead: 0.25, dur: 1.0, push: 1.08}),
    ],
  },
  {
    name: 'crash',
    why: 'the TUTUP / DIJUAL board on the little wooden diner; the new interstate empties it out.',
    keys: [
      K(R.crash, 'prop:restoSig', 'MS', 6, 12, 44),
      K(T('crash', 'keras'), 'prop:overpass', 'MS', 22, 6, 52, {move: 'dolly', lead: 0.25, dur: 0.9, push: 1.04}),
      K(T('crash', 'tol'), 'colonel', 'FS', -12, 6, 46, {move: 'pullpush', lead: 0.2, dur: 0.7, push: 1.05}),
    ],
  },
  {
    name: 'check',
    why: 'the dim living room, the small $105 pension cheque on the bare table, the glum face.',
    keys: [
      K(R.check, 'prop:homeTable', 'WS', -12, 20, 54),
      K(T('check', 'utang'), ['colonel', 'prop:cheque105'], 'MS', 10, 18, 44, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.06}),
      K(T('check', 'dolar'), 'colonel', 'MS', 6, 8, 42, {move: 'pullpush', lead: 0.2, dur: 0.7, push: 1.06}),
    ],
  },
  {
    name: 'choice',
    why: 'dusk room, the empty chair by the window; he shakes his head, drops the cheque and takes the white suit.',
    keys: [
      K(R.choice, ['colonel', 'prop:homeWindow'], 'WS', -14, 12, 54),
      K(T('choice', 'menyerah'), 'colonel', 'MS', 10, 6, 42, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.06}),
      K(T('choice', 'pensiun'), 'colonel', 'FS', -26, 8, 48, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.05}),
    ],
  },
  {
    name: 'recipe',
    why: 'the warm old kitchen: the gleaming pressure cooker and the row of "11 BUMBU RAHASIA" jars.',
    keys: [
      K(R.recipe, 'prop:kitchenCounter', 'WS', -14, 16, 52),
      K(T('recipe', 'menatap'), 'colonel', 'MS', 8, 6, 42, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.06}),
      K(T('recipe', 'presto'), 'prop:cooker', 'MCU', -10, 22, 38, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.08}),
      K(T('recipe', 'rahasianya'), 'prop:bumbu', 'MCU', 4, 18, 40, {move: 'pan', lead: 0.2, dur: 0.7, push: 1.06}),
    ],
  },
  {
    name: 'road',
    why: 'the long interstate under a wide sky: the cooker goes into the boot of the old sedan.',
    keys: [
      K(R.road, 'prop:road', 'WS', 0, 24, 56),
      K(T('road', 'memasukkan'), ['colonel', 'prop:sedan'], 'MS', -48, 10, 46, {move: 'dolly', lead: 0.25, dur: 0.9, push: 1.05}),
      K(T('road', 'kota'), 'colonel', 'FS', 14, 6, 44, {move: 'arc', lead: 0.25, dur: 0.9, push: 1.05}),
    ],
  },
  {
    name: 'pitch',
    why: 'first restaurant kitchen: he smiles and holds out a plate of crisp fried chicken to the cook.',
    keys: [
      K(R.pitch, 'prop:kitchenCounter', 'WS', 14, 10, 52),
      K(T('pitch', 'memasak'), ['colonel', 'cook'], 'MS', -18, 6, 46, {move: 'dolly', lead: 0.25, dur: 0.9, push: 1.05}),
      K(T('pitch', 'pemilik'), 'prop:plate', 'MCU', 6, 22, 40, {move: 'pan', lead: 0.2, dur: 0.7, push: 1.06}),
    ],
  },
  {
    name: 'no',
    why: 'three quick doors: one owner points him out, the next shoves the plate away, the third slams the door.',
    keys: [
      K(R.no, 'cook', 'MS', 16, 10, 46),
      K(R.no + 88 / 30, 'man', 'MS', -12, 8, 46, {move: 'whip', lead: 0.12, dur: 0.4, push: 1.05}),
      K(R.no + 141 / 30, 'banker', 'MS', 10, 8, 46, {move: 'whip', lead: 0.12, dur: 0.4, push: 1.06}),
    ],
  },
  {
    name: 'sleep',
    why: 'cold dark lot, rain on the old car; he curls up on the back seat beside the cooker.',
    keys: [
      K(R.sleep, 'prop:carNight', 'WS', -30, 16, 54, {move: 'dolly', lead: 0.3, dur: 1.0, push: 1.04}),
      K(T('sleep', 'hotel'), 'prop:carNight', 'MS', -66, 12, 50, {move: 'arc', lead: 0.25, dur: 0.9, push: 1.05}),
      K(T('sleep', 'sendiri'), 'colonel', 'MS', -72, 6, 46, {move: 'dolly', lead: 0.3, dur: 1.0, push: 1.08}),
    ],
  },
  {
    name: 'count',
    why: 'the rejection counter races 100x -> 500x -> 1.009x while he keeps knocking on doors.',
    keys: [
      K(R.count, 'prop:counterBoard', 'CU', 0, 10, 38),
      K(T('count', 'genap'), 'colonel', 'MS', -16, 8, 46, {move: 'dolly', lead: 0.3, dur: 1.1, push: 1.04}),
      K(T('count', 'mentah-mentah'), 'prop:counterBoard', 'MCU', 4, 12, 36, {move: 'pullpush', lead: 0.2, dur: 0.7, push: 1.12}),
    ],
  },
  {
    name: 'turn',
    why: 'restaurant #1010: the owner bites the chicken, and his eyes blow wide open with stars.',
    keys: [
      K(R.turn, ['cook', 'colonel'], 'WS', -16, 12, 52),
      K(T('turn', 'menggigit'), 'cook', 'MS', 10, 6, 44, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.06}),
      K(T('turn', 'matanya'), 'prop:open', 'MS', 8, 12, 44, {move: 'pan', lead: 0.2, dur: 0.6, push: 1.05}),
      K(T('turn', 'terbelalak'), 'cook', 'MCU', 6, 4, 42, {move: 'pullpush', lead: 0.15, dur: 0.6, push: 1.0}),
    ],
  },
  {
    name: 'yes',
    why: 'the handshake in front of the cash register, the lights blazing.',
    keys: [
      K(R.yes, ['cook', 'colonel'], 'MS', 0, 8, 46),
      K(T('yes', 'berjabat'), ['cook', 'colonel'], 'MS', -8, 6, 48, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.06}),
    ],
  },
  {
    name: 'boom',
    why: 'the USA map: red rays race out from one point across dozens of cities while a queue forms.',
    keys: [
      K(R.boom, 'prop:branchStore', 'WS', 18, 12, 52),
      K(T('boom', 'menyebar'), 'prop:map', 'MS', -4, 6, 44, {move: 'dolly', lead: 0.25, dur: 0.9, push: 1.06}),
      K(T('boom', 'Amerika'), 'colonel', 'WS', -12, 10, 50, {move: 'arc', lead: 0.25, dur: 0.9, push: 1.05}),
    ],
  },
  {
    name: 'empire',
    why: 'one red-and-white KFC splits into a whole row of branches under the "600+ CABANG!" board.',
    keys: [
      K(R.empire, 'prop:branchStore', 'EWS', 10, 14, 56),
      K(T('empire', 'seratus'), 'prop:cabang', 'MS', 0, 8, 44, {move: 'dolly', lead: 0.25, dur: 0.9, push: 1.06}),
      K(T('empire', 'tahun'), 'colonel', 'WS', -14, 8, 52, {move: 'arc', lead: 0.3, dur: 1.1, push: 0.92}),
    ],
  },
  {
    name: 'sell',
    why: 'the bright coin-strewn stage: at 73 he holds the $2,000,000 cheque under the glowing KFC logo.',
    keys: [
      K(R.sell, 'prop:stagePodium', 'WS', -10, 14, 52),
      K(T('sell', 'menjual'), 'colonel', 'MS', 24, 8, 46, {move: 'arc', lead: 0.25, dur: 0.9, push: 1.06}),
      K(T('sell', 'dunia'), 'prop:cheque2m', 'MS', -6, 8, 44, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.04}),
    ],
  },
  {
    name: 'end',
    why: 'golden hour on the open road: he stands in front of the busy KFC, slow pull-back and hold.',
    keys: [
      K(R.end, 'colonel', 'FS', -8, 6, 46),
      K(T('end', 'penolakan'), 'colonel', 'WS', 0, 10, 52, {move: 'arc', lead: 0.4, dur: 1.6, push: 0.88}),
    ],
  },
];

export const KICKS: Kick[] = [
  {t: R.crash, a: 0.7, z: 0.03},
  {t: T('no', 'wajahnya'), a: 0.8, z: 0.035},
  {t: R.boom, a: 0.7, z: 0.03},
];
export const WHIPS: Whip[] = [
  {t: R.no + 88 / 30 - 0.12, s: 0.35},
  {t: R.no + 141 / 30 - 0.12, s: 0.35},
];
export const FLASHES: Flash[] = [{t: T('turn', 'terbelalak'), a: 0.2}];
