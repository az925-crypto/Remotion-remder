// Staging for 13_keripik: George Crum (cook), the snob customer (snob), the waiter (youngman),
// guests + shoppers. Every location is its own GLB / procedural set rendered at the origin.
import {TOTAL, shotAt, W, cl, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};

export type Stage = {
  loc: string; shotT: number; extra: string[];
  people: PersonP[]; cars: CarP[]; meters: MeterP[]; carts: CartP[]; things: Things;
  clock: number; nStoryCars: number;
};

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, sp = lf / 30;
  const P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [], C: CartP[] = [];
  const things: Things = {};
  const extra: string[] = [];
  // the location is the beat itself (set.tsx maps each beat to its GLB / procedural set)
  const loc = s.name;

  switch (s.name) {
    // ---------------------------------------------------------------- 01 hook (talenan + pisau): split drama
    case 'hook': {
      extra.push('plateThick', 'bowl', 'knife');
      P.push({who: 'cook', p: [-0.7, 0, -0.85], ...seq(lf, [[0, 'flex', 'angry'], [W('hook', 'balas') + 6, 'point', 'rage']]), gaze: 'cam', pointUp: true});
      break;
    }
    // ---------------------------------------------------------------- 02 place (Moon's Lake House, 1853)
    case 'place': {
      P.push({who: 'cook', p: [-1.3, 0, 1.6], act: 'present', expr: 'proud', gaze: 'cam'});
      // two strollers on the lakeside for life
      P.push({who: 'shopper', p: [2.7, 0, 1.9], ...seq(lf, [[0, 'walk', 'happy']]), bg: true, dir: -1, gaze: [-1.3, 1, 1.6]});
      P.push({who: 'youngman', p: [3.4, 0, 2.15], ...seq(lf, [[0, 'walk', 'neutral']]), bg: true, dir: -1, gaze: [-1.3, 1, 1.6]});
      break;
    }
    // ---------------------------------------------------------------- 03 order (ruang makan klasik)
    case 'order': {
      extra.push('menu', 'plate');
      P.push({who: 'snob', p: [0.15, 0, 1.55], sit: true, ...seq(lf, [[0, 'idle', 'smug'], [W('order', 'memesan') - 20, 'point', 'smug']]), gaze: [1.5, 1.4, 0.9]});
      P.push({who: 'youngman', p: [1.5, 0, 0.9], act: 'present', expr: 'neutral', gaze: [0.15, 1.3, 1.55]});
      P.push({who: 'grandma', p: [-3.1, 0, -0.7], sit: true, act: 'idle', expr: 'neutral', bg: true});
      break;
    }
    // ---------------------------------------------------------------- 04 thick (meja tamu close)
    case 'thick': {
      extra.push('plateThick', 'steam');
      P.push({who: 'snob', p: [0, 0, 0.95], sit: true, ...seq(lf, [[0, 'idle', 'neutral'], [W('thick', 'gigitan') + 4, 'slump', 'worried']]), gaze: [0, 0.85, 0.2]});
      P.push({who: 'youngman', p: [-1.3, 0, 1.05], ...seq(lf, [[0, 'present', 'neutral'], [W('thick', 'Tapi') , 'idle', 'neutral']]), gaze: [0, 1.2, 1.25]});
      break;
    }
    // ---------------------------------------------------------------- 05 return (pintu dapur, plate sent back)
    case 'return': {
      extra.push('door');
      P.push({who: 'snob', p: [0.55, 0, 0.95], ...seq(lf, [[0, 'push', 'angry'], [W('return', 'menyuruh'), 'point', 'angry']]), gaze: [-0.55, 1.3, 1.05]});
      P.push({who: 'youngman', p: [-0.55, 0, 1.05], ...seq(lf, [[0, 'shrug', 'surprised'], [W('return', 'dapur'), 'slump', 'worried']]), gaze: [0.55, 1.3, 0.95]});
      break;
    }
    // ---------------------------------------------------------------- 06 second (dapur: slice thinner, refry)
    case 'second': {
      extra.push('knife', 'slices', 'steam');
      P.push({who: 'cook', p: [0, 0, 0.7], ...seq(lf, [[0, 'tired', 'tired'], [W('second', 'lalu'), 'point', 'neutral'], [W('second', 'menggorengnya') - 10, 'present', 'proud']]), gaze: [0, 0.95, -0.5]});
      break;
    }
    // ---------------------------------------------------------------- 07 reject (pintu dapur, 2nd return)
    case 'reject': {
      extra.push('door', 'plateThick');
      P.push({who: 'youngman', p: [0.8, 0, 0.75], ...seq(lf, [[0, 'present', 'worried'], [W('reject', 'dikembalikan') + 10, 'shrug', 'worried']]), gaze: [-0.45, 1.3, 0.5]});
      P.push({who: 'cook', p: [-0.45, 0, 0.5], ...seq(lf, [[0, 'idle', 'neutral'], [W('reject', 'dikembalikan') - 8, 'shrug', 'shock']]), gaze: [0.8, 1.3, 0.75]});
      break;
    }
    // ---------------------------------------------------------------- 08 mad (dapur, CU rage + anger lines)
    case 'mad': {
      extra.push('knife', 'anger');
      P.push({who: 'cook', p: [0, 0, 0.7], ...seq(lf, [[0, 'cross', 'angry'], [W('mad', 'memutuskan') - 6, 'flex', 'rage']]), gaze: 'cam'});
      break;
    }
    // ---------------------------------------------------------------- 09 slice (talenan, top-down)
    case 'slice': {
      extra.push('knife', 'slices');
      P.push({who: 'cook', p: [-0.7, 0, -0.85], act: 'point', expr: 'angry', gaze: [0, 1.05, 0.05], pointUp: true});
      break;
    }
    // ---------------------------------------------------------------- 10 fry (wajan: bubbles + salt)
    case 'fry': {
      extra.push('panfx', 'salt');
      P.push({who: 'cook', p: [-0.9, 0, -0.7], ...seq(lf, [[0, 'present', 'smug'], [W('fry', 'garam'), 'point', 'smug']]), gaze: [-0.2, 1.15, 0]});
      break;
    }
    // ---------------------------------------------------------------- 11 dare (piring putih + garpu terpental; George peek)
    case 'dare': {
      extra.push('plateFork', 'door');
      P.push({who: 'cook', p: [-1.5, 0, 0.9], ...seq(lf, [[0, 'idle', 'smirk'], [W('dare', 'menunggu') - 8, 'cross', 'smug']]), gaze: [0.9, 1.1, 0.35]});
      break;
    }
    // ---------------------------------------------------------------- 12 crunch (meja tamu: bite + KREK!)
    case 'crunch': {
      extra.push('bowl', 'krek');
      P.push({who: 'snob', p: [0, 0, 0.95], sit: true, ...seq(lf, [[0, 'idle', 'worried'], [W('crunch', 'menggigitnya') - 4, 'bounce', 'surprised']]), gaze: [0, 0.85, 0.2]});
      break;
    }
    // ---------------------------------------------------------------- 13 shock (celah pintu: snob beaming + George peek)
    case 'shock': {
      extra.push('stars');
      P.push({who: 'snob', p: [0.55, 0, 0.3], ...seq(lf, [[0, 'cheer', 'happy'], [W('shock', 'berbinar'), 'proud', 'grin']]), gaze: 'cam'});
      P.push({who: 'cook', p: [-1.2, 0, 0.9], ...seq(lf, [[0, 'idle', 'shock'], [W('shock', 'justru') - 6, 'shrug', 'surprised']]), gaze: [0.55, 1.2, 0.3]});
      break;
    }
    // ---------------------------------------------------------------- 14 hit (wide dining room, more orders)
    case 'hit': {
      extra.push('bowl');
      P.push({who: 'snob', p: [0.4, 0, 1.3], ...seq(lf, [[0, 'cheer', 'happy'], [W('hit', 'tambah'), 'point', 'grin']]), gaze: 'cam', pointUp: true});
      P.push({who: 'woman', p: [-3.1, 0, -0.7], sit: true, ...seq(lf, [[0, 'idle', 'neutral'], [W('hit', 'sebelahnya') - 6, 'point', 'surprised']]), gaze: [0.4, 1.3, 1.3]});
      P.push({who: 'grandma', p: [3.1, 0, -0.7], sit: true, ...seq(lf, [[0, 'idle', 'neutral'], [W('hit', 'sebelahnya') - 4, 'point', 'happy']]), gaze: [0.4, 1.3, 1.3]});
      P.push({who: 'shopper2', p: [1.7, 0, -3.2], sit: true, act: 'point', expr: 'surprised', gaze: [0.4, 1.3, 1.3]});
      break;
    }
    // ---------------------------------------------------------------- 15 boom (lorong supermarket modern)
    case 'boom': {
      // shoppers streaming along the aisle (bg) + a couple admiring the shelves
      const names: PersonP['who'][] = ['shopper', 'shopper2', 'woman', 'man', 'youngman', 'youngwoman', 'kid', 'grandma'];
      names.forEach((who, i) => { const lane = i % 2 ? 1.7 : -1.7;
        const z = 4 - ((sp * 1.5 + i * 1.7) % 12);
        P.push({who, p: [lane + (i % 3 - 1) * 0.35, 0, z], ...seq(lf, [[0, 'walk', i % 3 ? 'happy' : 'grin']]), bg: true, dir: lane > 0 ? 1 : -1, gaze: lane > 0 ? [-2.71, 1.4, z] : [2.71, 1.4, z]}); });
      P.push({who: 'youngwoman', p: [0.5, 0, 0.4], ...seq(lf, [[0, 'cheer', 'happy']]), gaze: [-2.71, 1.6, 0.4]});
      break;
    }
    // ---------------------------------------------------------------- 16 end (panggung emas: proud George)
    case 'end': {
      extra.push('mountain', 'rays');
      P.push({who: 'cook', p: [-1.25, 0, 1.3], ...seq(lf, [[0, 'proud', 'grin']]), gaze: 'cam'});
      break;
    }
  }

  autoGaze(P, Mt);
  return {loc, shotT: sp, extra, people: P, cars: K, meters: Mt, carts: C, things, clock: 9 + sp / 120, nStoryCars: K.length};
}
