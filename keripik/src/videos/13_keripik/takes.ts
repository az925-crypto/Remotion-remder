// Camera TAKES for 13_keripik: one continuous take per beat; the engine solves framing from the subject.
// Anti-monoton: every location opens on a WS/EWS or a hero prop, then dollies/arcs in; >=35 % of keys aim at props.
import {K, type Take, type Kick, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

// prop anchors taken from the GLB geometry (glb_probe) + the procedural sets (set.tsx)
export const PROPS: Props = {
  sign: [[0, 3.88, 0.62], [3.0, 0.7, 0.1]],           // MOON'S LAKE HOUSE board
  meja: [[0, 0.84, 0.2], [1.04, 0.25, 1.04]],          // GLB2 main dining table
  plateThick: [[0.05, 0.82, 0.5], [0.42, 0.2, 0.42]],  // meja-tamu thick plate (foreground)
  plateBoard: [[0.0, 1.06, 0.12], [0.4, 0.18, 0.4]],   // GLB4 board thick plate (hook)
  bowl: [[0.95, 1.06, 0.0], [0.36, 0.28, 0.36]],       // GLB4 board chips bowl (hook)
  menu: [[0.42, 1.26, -0.15], [0.25, 0.3, 0.06]],
  prep: [[0, 0.99, -0.5], [1.4, 0.12, 0.7]],           // GLB3 prep table (second / mad)
  stove: [[-0.8, 1.05, -3.65], [1.8, 0.6, 0.7]],       // GLB3 range
  door: [[0, 1.32, -1.55], [1.35, 1.35, 0.25]],        // PintuSet swing door
  board: [[0, 1.05, 0.05], [0.9, 0.06, 0.6]],          // GLB4 cutting board
  slice: [[0.02, 1.06, 0.05], [0.55, 0.05, 0.4]],      // thin potato slices pile
  pan: [[-0.2, 1.16, 0], [0.95, 0.16, 0.95]],          // GLB5 pan
  bubbles: [[-0.2, 1.22, 0], [0.72, 0.14, 0.72]],      // boiling surface
  whitePlate: [[0.9, 1.04, 0.3], [0.56, 0.12, 0.56]],
  fork: [[0.9, 1.3, 0.34], [0.4, 0.4, 0.4]],
  krek: [[0.1, 1.34, 0.25], [0.7, 0.55, 0.12]],        // KREK! burst plane
  stars: [[0.55, 1.35, 0.3], [0.95, 0.95, 0.3]],       // happy-star ring
  mountain: [[0.75, 0.55, 0.4], [1.7, 0.55, 1.25]],    // chip mountain
  bag: [[0, 2.55, -1.35], [1.2, 1.7, 0.4]],            // GLB7 SARATOGA CHIPS bag
  shelfL: [[-2.71, 2.0, -2.5], [0.35, 2.4, 7.0]],
  shelfR: [[2.71, 2.0, -2.5], [0.35, 2.4, 7.0]],
};

export const TAKES: Take[] = [
  {name: 'hook', why: 'dramatic split: George rage (crossed arms), the thick plate shunned, then whip to the golden chips', keys: [
    K(R.hook, 'cook', 'MCU', 10, 12, 40, {push: 1.06}),
    K(T('hook', 'balas'), 'prop:plateBoard', 'MCU', -4, 24, 38, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.06}),
    K(T('hook', 'camilan'), 'prop:bowl', 'MCU', 6, 20, 38, {move: 'whip', blur: 10}),
  ]},
  {name: 'place', why: 'establish the Moon\'s Lake House sign + lakeside, then to the cook', keys: [
    K(R.place, 'prop:sign', 'MS', 0, 12, 48, {push: 1.05}),
    K(T('place', 'bekerja'), 'cook', 'FS', -10, 5, 44, {move: 'arc', crane: -6, dur: 1.0, push: 1.05}),
  ]},
  {name: 'order', why: 'open on the classic dining table, then the smug customer ordering', keys: [
    K(R.order, 'prop:meja', 'FS', -6, 10, 46, {push: 1.04}),
    K(T('order', 'cerewet'), ['snob', 'youngman'], 'FS', 12, 6, 44, {move: 'arc', lead: 0.2, dur: 0.85, push: 1.06}),
    K(T('order', 'goreng'), 'snob', 'MS', -12, 4, 40, {move: 'dolly', dur: 0.6, push: 1.08}),
  ]},
  {name: 'thick', why: 'the plate is set down in front; the snob bites once and frowns', keys: [
    K(R.thick, ['snob', 'prop:plateThick'], 'MS', -8, 15, 42, {push: 1.05}),
    K(T('thick', 'gigitan'), 'snob', 'MCU', 12, 6, 40, {move: 'dolly', dur: 0.6, push: 1.08}),
  ]},
  {name: 'return', why: 'the customer shoves the plate back and points; the waiter retreats to the kitchen', keys: [
    K(R.return, ['snob', 'youngman'], 'MS', -4, 8, 44, {push: 1.04}),
    K(T('return', 'dapur'), 'prop:door', 'MS', 6, 6, 42, {move: 'arc', lead: 0.2, dur: 0.85, push: 1.06}),
  ]},
  {name: 'second', why: 'in the kitchen: George sighs, cuts thinner and refries', keys: [
    K(R.second, 'prop:prep', 'FS', -8, 12, 48, {push: 1.04}),
    K(T('second', 'menggorengnya') - 0.4, 'cook', 'MS', 11, 6, 42, {move: 'arc', lead: 0.2, dur: 0.9, push: 1.06}),
  ]},
  {name: 'reject', why: 'door opens: the plate comes back a second time, George startled', keys: [
    K(R.reject, 'prop:door', 'MS', 0, 7, 42, {push: 1.05}),
    K(T('reject', 'dikembalikan'), 'cook', 'MCU', 14, 6, 38, {move: 'pullpush', bump: 0.55, dur: 0.6, push: 1.05}),
  ]},
  {name: 'mad', why: 'comic low-angle close-up of George losing his temper, rolling up his sleeves', keys: [
    K(R.mad, 'cook', 'MCU', 8, 2, 42, {push: 1.05}),
    K(T('mad', 'memutuskan'), 'cook', 'CU', -7, -2, 38, {move: 'dolly', dur: 0.6, push: 1.08}),
  ]},
  {name: 'slice', why: 'top-down on the board: the knife shaves the potato paper-thin', keys: [
    K(R.slice, 'prop:board', 'ECU', 0, 36, 34, {push: 1.04}),
    K(T('slice', 'setipis'), 'prop:slice', 'CU', 0, 31, 36, {move: 'dolly', dur: 0.9, push: 1.03}),
  ]},
  {name: 'fry', why: 'the pan: thin slices turn into golden curls, then salt rains down', keys: [
    K(R.fry, 'prop:pan', 'MCU', -6, 22, 40, {push: 1.05}),
    K(T('fry', 'garam'), 'prop:bubbles', 'CU', 5, 17, 36, {move: 'pan', push: 1.05}),
  ]},
  {name: 'dare', why: 'the fork bounces off the crisp chips; George smirks from the kitchen door', keys: [
    K(R.dare, 'prop:whitePlate', 'MCU', -8, 12, 40, {push: 1.05}),
    K(T('dare', 'menunggu'), 'cook', 'MCU', 12, 6, 40, {move: 'arc', lead: 0.2, dur: 0.9, push: 1.06}),
  ]},
  {name: 'crunch', why: 'the snob bites: KREK! right in the face', keys: [
    K(R.crunch, 'snob', 'MCU', -10, 5, 40, {push: 1.05}),
    K(T('crunch', 'menggigitnya'), 'prop:krek', 'MCU', 6, 5, 40, {move: 'dolly', dur: 0.6, push: 1.06}),
  ]},
  {name: 'shock', why: 'his face lights up with stars; whip to George gaping at the door', keys: [
    K(R.shock, 'snob', 'MCU', 7, 5, 40, {push: 1.06}),
    K(T('shock', 'justru'), 'cook', 'MCU', -12, 5, 40, {move: 'whip', blur: 10}),
  ]},
  {name: 'hit', why: 'the hall: the snob asks for more, the neighbours point too', keys: [
    K(R.hit, ['snob', 'woman', 'grandma'], 'FS', -6, 10, 48, {push: 1.04}),
    K(T('hit', 'sebelahnya'), 'prop:meja', 'MS', 0, 12, 48, {move: 'arc', lead: 0.2, dur: 1.0, push: 1.03}),
  ]},
  {name: 'boom', why: 'modern supermarket: down the aisle, then the crowd', keys: [
    K(R.boom, 'pos:0,1.7,-5,1.5', 'FS', -4, 7, 46, {push: 1.03}),
    K(T('boom', 'toko'), ['youngwoman', 'shopper'], 'MS', 9, 5, 44, {move: 'dolly', dur: 1.0, push: 1.04}),
  ]},
  {name: 'end', why: 'golden stage: proud George before the chip mountain; slow pull-back and a hold', keys: [
    K(R.end, ['cook', 'prop:mountain'], 'FS', -6, 5, 44, {push: 1.04}),
    K(T('end', 'industri'), 'cook', 'MS', 2, 5, 44, {move: 'dolly', dur: 1.5, push: 0.9}),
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
