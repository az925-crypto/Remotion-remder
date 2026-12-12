// Camera TAKES for 13_keripik: one continuous take per beat; the engine solves framing from the subject.
import {K, type Take, type Kick, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

// prop anchors (match set.tsx)
export const PROPS: Props = {
  sign: [[0, 3.88, 0.62], [3.0, 0.7, 0.1]],
  meja: [[0, 0.84, 0.2], [1.04, 0.25, 1.04]],           // GLB2 main dining table (hit)
  plateThick: [[0.05, 0.82, 0.55], [0.46, 0.2, 0.46]],   // meja-tamu thick plate
  plateBoard: [[0.0, 1.06, 0.12], [0.4, 0.18, 0.4]],     // GLB4 board thick plate (hook)
  bowl: [[0.95, 1.06, 0.0], [0.36, 0.28, 0.36]],         // GLB4 board chips bowl (hook)
  menu: [[0.5, 1.2, 0.35], [0.25, 0.3, 0.06]],
  prep: [[0, 0.99, -0.5], [1.4, 0.12, 0.7]],
  door: [[0, 1.32, -1.55], [1.35, 1.35, 0.25]],
  counter: [[0, 0.9, 1.55], [1.3, 0.45, 0.5]],
  board: [[0, 1.05, 0.05], [0.9, 0.06, 0.6]],
  slice: [[0.02, 1.06, 0.05], [0.55, 0.05, 0.4]],
  pan: [[-0.2, 1.12, 0], [0.95, 0.16, 0.95]],
  bubbles: [[-0.2, 1.16, 0], [0.72, 0.12, 0.72]],
  whitePlate: [[0.5, 1.04, 0.35], [0.56, 0.16, 0.56]],
  krek: [[0.62, 1.5, -0.3], [0.62, 0.5, 0.12]],
  stars: [[0.55, 1.35, 0.3], [0.95, 0.95, 0.3]],
  mountain: [[0.95, 0.7, 0.35], [1.6, 0.7, 1.1]],
  bag: [[0, 2.55, -1.35], [1.2, 1.7, 0.4]],
};

export const TAKES: Take[] = [
  {name: 'hook', why: 'open tight on George (angry, arms crossed) then whip to the golden chips bowl', keys: [
    K(R.hook, 'cook', 'MCU', 10, 16, 42, {push: 1.05}),
    K(T('hook', 'camilan'), 'prop:bowl', 'MCU', 6, 22, 38, {move: 'whip', blur: 10}),
  ]},
  {name: 'place', why: 'wide establishing: the Moon\'s Lake House sign + lakeside, then the cook', keys: [
    K(R.place, 'prop:sign', 'WS', 0, 9, 54, {push: 1.03}),
    K(T('place', 'bekerja'), 'cook', 'FS', -10, 5, 46, {move: 'arc', crane: -5, dur: 1.0, push: 1.05}),
  ]},
  {name: 'order', why: 'the customer at the white-cloth table with the waiter, smug, pointing at the menu', keys: [
    K(R.order, ['snob', 'youngman'], 'FS', 10, 9, 46, {push: 1.04}),
    K(T('order', 'memesan'), 'snob', 'MS', -12, 5, 42, {move: 'dolly', dur: 0.6, push: 1.08}),
  ]},
  {name: 'thick', why: 'the plate is set down in front; the snob bites once and frowns', keys: [
    K(R.thick, ['snob', 'prop:plateThick'], 'MS', -8, 15, 44, {push: 1.05}),
    K(T('thick', 'gigitan'), 'snob', 'MS', 12, 7, 42, {move: 'dolly', dur: 0.6, push: 1.08}),
  ]},
  {name: 'return', why: 'customer shoves the plate back on the service counter; the waiter retreats', keys: [
    K(R.return, ['snob', 'youngman', 'prop:counter'], 'MS', -4, 8, 46, {push: 1.04}),
    K(T('return', 'dapur'), 'prop:door', 'MS', 6, 7, 44, {move: 'arc', lead: 0.2, dur: 0.85, push: 1.05}),
  ]},
  {name: 'second', why: 'in the kitchen: George sighs, cuts thinner and refries', keys: [
    K(R.second, 'prop:prep', 'FS', -8, 12, 48, {push: 1.04}),
    K(T('second', 'menggorengnya') - 0.4, 'cook', 'MS', 11, 6, 42, {move: 'arc', lead: 0.2, dur: 0.9, push: 1.06}),
  ]},
  {name: 'reject', why: 'OTS: the door opens, the waiter brings the plate back, George startled', keys: [
    K(R.reject, ['cook', 'youngman', 'prop:door'], 'FS', 8, 7, 46, {push: 1.04}),
    K(T('reject', 'dikembalikan'), 'cook', 'MS', 16, 6, 42, {move: 'pullpush', bump: 0.5, dur: 0.6, push: 1.05}),
  ]},
  {name: 'mad', why: 'comic low-angle close-up of George losing his temper', keys: [
    K(R.mad, 'cook', 'MCU', 8, 2, 42, {push: 1.05}),
    K(T('mad', 'memutuskan'), 'cook', 'CU', -7, -2, 38, {move: 'dolly', dur: 0.6, push: 1.08}),
  ]},
  {name: 'slice', why: 'top-down on the board: the knife shaves the potato paper-thin', keys: [
    K(R.slice, 'prop:board', 'CU', 0, 82, 40, {push: 1.03}),
    K(T('slice', 'setipis'), 'prop:slice', 'CU', 0, 78, 36, {move: 'dolly', dur: 0.9, push: 1.03}),
  ]},
  {name: 'fry', why: 'the pan from above: golden chips in hot oil, then salt rains down', keys: [
    K(R.fry, 'prop:pan', 'MCU', 8, 30, 42, {push: 1.04}),
    K(T('fry', 'garam'), 'prop:bubbles', 'CU', 4, 24, 38, {move: 'pan', push: 1.04}),
  ]},
  {name: 'dare', why: 'the crisp chips on the white plate; George smirks from the kitchen door', keys: [
    K(R.dare, 'prop:whitePlate', 'MS', -6, 26, 42, {push: 1.04}),
    K(T('dare', 'menunggu'), 'cook', 'MS', 12, 6, 42, {move: 'arc', lead: 0.2, dur: 0.9, push: 1.05}),
  ]},
  {name: 'crunch', why: 'the snob bites: KREK! at his side', keys: [
    K(R.crunch, 'snob', 'MS', -10, 6, 42, {push: 1.05}),
    K(T('crunch', 'menggigitnya'), 'snob', 'MCU', 8, 5, 42, {move: 'dolly', dur: 0.6, push: 1.06}),
  ]},
  {name: 'shock', why: 'his face lights up with stars; whip to George gaping at the door', keys: [
    K(R.shock, 'snob', 'MCU', 7, 5, 40, {push: 1.06}),
    K(T('shock', 'justru'), 'cook', 'MCU', -12, 5, 40, {move: 'whip', blur: 10}),
  ]},
  {name: 'hit', why: 'the hall: the snob asks for more, the neighbours point too', keys: [
    K(R.hit, ['snob', 'woman', 'grandma'], 'FS', -6, 9, 54, {push: 1.03}),
    K(T('hit', 'sebelahnya'), 'prop:meja', 'MS', 0, 11, 50, {move: 'arc', lead: 0.2, dur: 1.0, push: 1.03}),
  ]},
  {name: 'boom', why: 'modern supermarket: down the aisle, then the crowd', keys: [
    K(R.boom, 'pos:0,1.7,2,2.4', 'FS', 0, 8, 54, {push: 1.02}),
    K(T('boom', 'toko'), ['youngwoman', 'shopper'], 'MS', 9, 6, 46, {move: 'dolly', dur: 1.0, push: 1.04}),
  ]},
  {name: 'end', why: 'golden stage: proud George + the chip mountain + the bag; slow pull-back', keys: [
    K(R.end, ['cook', 'prop:mountain'], 'FS', -6, 6, 46, {push: 1.03}),
    K(T('end', 'industri'), ['cook', 'prop:bag'], 'MS', 2, 5, 46, {move: 'dolly', dur: 1.5, push: 0.94}),
  ]},
];

export const KICKS: Kick[] = [
  {t: T('reject', 'dikembalikan'), a: 2.2, z: 0.05},
  {t: T('mad', 'memutuskan') - 0.2, a: 2.6, z: 0.06},
  {t: T('crunch', 'menggigitnya'), a: 2.0, z: 0.05},
  {t: T('boom', 'sekejap'), a: 1.6, z: 0.04},
];

export const WHIPS: {t: number; s: number}[] = [];

export const FLASHES: Flash[] = [{t: T('shock', 'berbinar'), a: 0.5}];