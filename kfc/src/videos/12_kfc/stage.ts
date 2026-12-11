// Staging for 12_kfc — 16 beats across 9 locations (7 user GLB + 2 procedural sets).
// Story flow: resto = hook/crash · home = check/choice · kitchen = recipe/pitch · highway = road/end ·
// carnight = sleep · resto1010 = turn/yes · branch = boom/empire · doors = no/count · stage = sell.
// Blocking rule: the beat's subject stands frontmost (largest z), background walkers behind it.
import {TOTAL, shotAt, W, cl, ease, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};

export type Loc = 'resto' | 'home' | 'kitchen' | 'highway' | 'carnight' | 'resto1010' | 'branch' | 'doors' | 'stage';

export type Stage = {
  loc: Loc;
  people: PersonP[];
  carts: CartP[];
  extra: string[];
  cars: CarP[];
  meters: MeterP[];
  things: Things;
  clock: number;
  nStoryCars: number;
  /** seconds since the current beat started (drives the rejection counter) */
  shotT: number;
};

/** x position of the walked-in subject for the three-cut "no" beat */
const SEG = (i: number) => [6.2, 0.8, -6.2][i];

/** cast */
const COL = 'colonel';   // Harland 'Colonel' Sanders
const COOK = 'cook';     // the restaurant cook / owner
const O1 = 'banker', O2 = 'man', O3 = 'rancher', O4 = 'mechanic', O5 = 'oldman', O6 = 'youngman';

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf;
  const P: PersonP[] = [];
  const K: CarP[] = [], Mt: MeterP[] = [];
  const things: Things = {};
  const extra: string[] = [];
  let loc: Loc = 'resto';
  const bgp = (who: any, x: number, z: number, dir: 1 | -1, sp = 0.01): PersonP => ({who, p: [x + lf * sp * dir, 0, z], act: 'walk', expr: 'neutral', dir, bg: true});

  switch (s.name) {
    // ---------------------------------------------------------------- 01 hook (resto)
    case 'hook': {
      loc = 'resto';
      extra.push('car', 'stamp', 'bucket');
      P.push(
        {who: COL, p: [-0.9, 0, 3.5], ...seq(lf, [[0, 'tired', 'tired'], [W('hook', 'bangkrut'), 'slump', 'sad'], [W('hook', 'KFC'), 'proud', 'smug']]), gaze: 'cam'},
        {who: 'kid', p: [2.3, 0, 4.6], act: 'idle', expr: 'surprised', gaze: [-0.9, 1.2, 3.5]},
      );
      P.push(bgp('woman', 6.5, 2.4, -1, 0.008));
      break;
    }

    // ---------------------------------------------------------------- 02 crash (resto)
    case 'crash': {
      loc = 'resto';
      extra.push('overpass');   // traffic on the new interstate (set prop)
      P.push(
        {who: COL, p: [0.5, 0, 2.9], ...seq(lf, [[0, 'tiredWalk', 'tired'], [W('crash', 'sepi'), 'slump', 'sad'], [W('crash', 'bangkrut'), 'idle', 'sad']]), dir: 1, pace: 0.5, gaze: [0, 1.9, 0.6]},
      );
      P.push(bgp('oldman', -5.4, 2.0, 1, 0.006));
      break;
    }

    // ---------------------------------------------------------------- 03 check (home)
    case 'check': {
      loc = 'home';
      extra.push('coins');
      P.push(
        {who: COL, p: [0.35, 0, 1.6], ...seq(lf, [[0, 'idle', 'sad'], [W('check', 'utang'), 'slump', 'sad'], [W('check', 'dolar'), 'present', 'tired']]), gaze: [0.22, 0.83, 0.14]},
      );
      break;
    }

    // ---------------------------------------------------------------- 04 choice (home)
    case 'choice': {
      loc = 'home';
      extra.push('jacket');
      P.push(
        {who: COL, p: [-2.55, 0, 0.9], ...seq(lf, [[0, 'think', 'worried'], [W('choice', 'menyerah'), 'shrug', 'sad'], [W('choice', 'pensiun'), 'present', 'proud']]), gaze: [-2.55, 0.6, -1.25]},
      );
      P.push(bgp('woman', 3.4, 1.2, -1, 0.007));
      break;
    }

    // ---------------------------------------------------------------- 05 recipe (kitchen)
    case 'recipe': {
      loc = 'kitchen';
      extra.push('cooker');
      P.push(
        {who: COL, p: [-0.6, 0, 1.2], ...seq(lf, [[0, 'idle', 'tired'], [W('recipe', 'menatap'), 'present', 'smug'], [W('recipe', 'rahasianya'), 'proud', 'smug']]), gaze: [-1.05, 1.16, -0.35]},
      );
      break;
    }

    // ---------------------------------------------------------------- 06 road (highway)
    case 'road': {
      loc = 'highway';
      extra.push('cooker');
      P.push(
        {who: COL, p: [1.75, 0, 4.5], ...seq(lf, [[0, 'present', 'proud'], [W('road', 'memasukkan'), 'push', 'smug'], [W('road', 'kota'), 'proud', 'happy']]), gaze: [1.75, 0.9, 3.2]},
      );
      P.push(bgp('man', -6.5, 3.0, 1, 0.005));
      break;
    }

    // ---------------------------------------------------------------- 07 pitch (kitchen)
    case 'pitch': {
      loc = 'kitchen';
      extra.push('plate');
      P.push(
        {who: COL, p: [-1.0, 0, 1.3], ...seq(lf, [[0, 'present', 'happy'], [W('pitch', 'memasak'), 'push', 'happy'], [W('pitch', 'pemilik'), 'present', 'proud']]), talk: true, gaze: [0.9, 1.2, 0.9]},
        {who: COOK, p: [0.9, 0, 0.9], act: 'idle', expr: 'surprised', gaze: [-1.0, 1.2, 1.3]},
      );
      break;
    }

    // ---------------------------------------------------------------- 08 no (doors)
    case 'no': {
      loc = 'doors';
      // three quick cuts, ONE rejected owner on screen per cut (the other doors stay empty)
      const noSeg = lf < 88 ? 0 : lf < 141 ? 1 : 2;
      const owner = [{who: COOK, x: 7.4, act: 'point', ex: 'angry'}, {who: O2, x: 0, act: 'push', ex: 'smug'}, {who: O1, x: -7.4, act: 'point', ex: 'rage'}][noSeg] as {who: any; x: number; act: any; ex: any};
      P.push(
        {who: owner.who, p: [owner.x, 0, 1.6], ...seq(lf, [[0, 'idle', 'neutral'], [W('no', 'mengusirnya'), owner.act, owner.ex], [W('no', 'wajahnya'), owner.act, owner.ex]]), gaze: [SEG(noSeg), 1.2, 0.4]},
        {who: COL, p: [SEG(noSeg), 0, 0.4], ...seq(lf, [[0, 'present', 'happy'], [W('no', 'mengusirnya'), 'shrug', 'surprised'], [W('no', 'wajahnya'), 'idle', 'sad']]), gaze: [[7.4, 0, -7.4][noSeg], 1.3, 1.6]},
      );
      break;
    }

    // ---------------------------------------------------------------- 09 sleep (carnight)
    case 'sleep': {
      loc = 'carnight';
      extra.push('jacket');
      P.push(
        {who: COL, p: [-0.30, 0.62, 0.24], sit: true, inCar: true, act: 'slump', expr: 'sad', look: -0.35, gaze: [0.2, 1.6, 0.2]},
      );
      break;
    }

    // ---------------------------------------------------------------- 10 count (doors)
    case 'count': {
      loc = 'doors';
      extra.push('counter');
      const walk = cl((lf - 8) / 150);
      P.push(
        {who: COL, p: [7.0 - walk * 13.0, 0, 2.0], ...seq(lf, [[0, 'walk', 'tired'], [W('count', 'seratus'), 'tiredWalk', 'tired'], [W('count', 'ditolak'), 'walk', 'sad']]), dir: -1, pace: 0.55, gaze: 'cam'},
      );
      P.push(bgp('cook', 7.4, 0.9, 1, 0.0));
      P.push(bgp('rancher', 0, 0.9, -1, 0.0));
      P.push(bgp('oldman', -7.4, 0.9, 1, 0.0));
      break;
    }

    // ---------------------------------------------------------------- 11 turn (resto1010)
    case 'turn': {
      loc = 'resto1010';
      extra.push('plate', 'stars');
      P.push(
        {who: COOK, p: [0.2, 0, 0.75], ...seq(lf, [[0, 'idle', 'neutral'], [W('turn', 'menggigit'), 'think', 'surprised'], [W('turn', 'terbelalak'), 'cheer', 'shock']]), gaze: [0.2, 1.05, -0.2]},
        {who: COL, p: [-2.6, 0, 0.9], ...seq(lf, [[0, 'present', 'happy'], [W('turn', 'terbelalak'), 'proud', 'grin']]), talk: true, gaze: [0.2, 1.3, 0.75]},
      );
      break;
    }

    // ---------------------------------------------------------------- 12 yes (resto1010)
    case 'yes': {
      loc = 'resto1010';
      P.push(
        {who: COOK, p: [0.95, 0, 1.45], ...seq(lf, [[0, 'present', 'happy'], [W('yes', 'jual'), 'cheer', 'grin'], [W('yes', 'berjabat'), 'present', 'happy']]), dir: -1, talk: true, gaze: [-0.95, 1.2, 1.45]},
        {who: COL, p: [-0.95, 0, 1.45], ...seq(lf, [[0, 'present', 'proud'], [W('yes', 'berjabat'), 'present', 'grin']]), dir: 1, gaze: [0.95, 1.2, 1.45]},
      );
      break;
    }

    // ---------------------------------------------------------------- 13 boom (branch)
    case 'boom': {
      loc = 'branch';
      extra.push('rays');
      P.push(
        {who: COL, p: [-0.4, 0, 2.6], ...seq(lf, [[0, 'present', 'proud'], [W('boom', 'menyebar'), 'cheer', 'grin'], [W('boom', 'Amerika'), 'proud', 'happy']]), talk: true, gaze: 'cam'},
      );
      for (let i = 0; i < 8; i++) P.push(bgp(['shopper', 'woman', 'man', 'youngman', 'grandma', 'youngwoman', 'kid', 'oldman'][i] as any, -4.6 + i * 1.15, -1.6, 1, 0.0));
      break;
    }

    // ---------------------------------------------------------------- 14 empire (branch)
    case 'empire': {
      loc = 'branch';
      extra.push('cabang', 'row');
      P.push(
        {who: COL, p: [-1.6, 0, 2.2], ...seq(lf, [[0, 'present', 'proud'], [W('empire', 'seratus'), 'cheer', 'grin'], [W('empire', 'tahun'), 'proud', 'smug']]), talk: true, gaze: 'cam'},
      );
      for (let i = 0; i < 10; i++) P.push(bgp(['woman', 'man', 'youngman', 'shopper', 'grandma', 'kid', 'youngwoman', 'oldman', 'shopper', 'man'][i] as any, -5.4 + i * 1.2, -1.2, 1, 0.0));
      break;
    }

    // ---------------------------------------------------------------- 15 sell (stage)
    case 'sell': {
      loc = 'stage';
      extra.push('cheque');
      P.push(
        {who: COL, p: [2.9, 0, 3.0], ...seq(lf, [[0, 'present', 'proud'], [W('sell', 'menjual'), 'present', 'grin'], [W('sell', 'dunia'), 'cheer', 'happy']]), talk: true, gaze: 'cam'},
      );
      break;
    }

    // ---------------------------------------------------------------- 16 end (highway, golden)
    case 'end': {
      loc = 'highway';
      extra.push('store');
      P.push(
        {who: COL, p: [0.4, 0, 3.4], ...seq(lf, [[0, 'present', 'proud'], [W('end', 'terlalu'), 'proud', 'happy'], [W('end', 'penolakan'), 'cheer', 'grin']]), talk: true, gaze: 'cam'},
      );
      for (let i = 0; i < 6; i++) P.push(bgp(['shopper', 'woman', 'man', 'kid', 'youngwoman', 'grandma'][i] as any, -9.6 + i * 1.1, -3.4, 1, 0.0));
      break;
    }
  }

  autoGaze(P, Mt);
  return {loc, people: P, carts: [] as CartP[], extra, cars: K, meters: Mt, things, clock: 10 + f / 30 / 60, nStoryCars: K.length, shotT: lf / 30};
}
