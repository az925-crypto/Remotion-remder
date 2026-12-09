// Staging for 10_adidas: the Dassler shoe town (near facade gap x -4.1..4.1 = our factory).
// Street cross-section: near facade z=4.12, sidewalk z 4.25-8.3, lanes 11.7/14.4 (townData.ts).
import {TOTAL, shotAt, W, cl, ease, pop, type V3} from '../../engine/core/clock';
import {autoGaze, carOn} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};

export type ShoeP = {p: V3; ry?: number; sc?: number; brand?: 'adidas' | 'puma' | 'plain'; t?: number};
export type BoardP = {p: V3; ry?: number; sc?: number; brand?: 'adidas' | 'puma'};
export type GraveP = {p: V3; who: string; year?: string; ry?: number; sc?: number};
export type SignP = {p: V3; l1: string; l2?: string; bg?: string; fg?: string; bd?: string; ry?: number; sc?: number};
export type CoinP = {p: V3; n: number; t: number};

export type Stage = {
  people: PersonP[];
  carts: CartP[];
  extra: string[];
  cars: CarP[];
  meters: MeterP[];
  things: Things;
  clock: number;
  nStoryCars: number;
  factorySign: string;
  factorySub: string;
  split: boolean;
  smoke: number;
  river: boolean;
  shoes: ShoeP[];
  boards: BoardP[];
  graves: GraveP[];
  signs: SignP[];
  coins: CoinP[];
  medal?: {p: V3; k: number};
  checkSign?: {p: V3};
  moneySign?: {p: V3};
};

const FX = 0; // factory centre (near facade gap -4.1..4.1)

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf;
  const P: PersonP[] = [];
  const K: CarP[] = [];
  const Mt: MeterP[] = [];
  const things: Things = {};
  const shoes: ShoeP[] = [];
  const boards: BoardP[] = [];
  const graves: GraveP[] = [];
  const signs: SignP[] = [];
  const coins: CoinP[] = [];
  let factorySign = 'DASSLER';
  let factorySub = 'SCHUHFABRIK · 1924';
  let split = false;
  let smoke = 0;
  let river = false;
  let medal: Stage['medal'];
  let checkSign: Stage['checkSign'];
  let moneySign: Stage['moneySign'];

  // a couple of period cars parked well outside the camera corridor
  K.push({p: [-34, 0, 9.45], ry: Math.PI, col: '#2f4f6a'}, {p: [34, 0, 9.45], ry: Math.PI, col: '#a8443a'});
  if (['hook', 'origin', 'town', 'world', 'end'].includes(s.name)) {
    K.push(carOn([[0, -46, 14.4], [200, 8, 14.4]], lf % 200, '#3f6a4a', 0, '#241726'));
  }

  switch (s.name) {
    case 'hook': {
      smoke = 0.4;
      // two rival crowds facing off across the street, a giant split sneaker between them
      shoes.push({p: [FX, 0, 6.8], ry: -1.15, sc: 1.9, brand: 'plain', t: lf / 30});
      boards.push({p: [-4.6, 0, 6.1], ry: 0.28, sc: 1.0, brand: 'adidas'}, {p: [4.6, 0, 6.1], ry: -0.28, sc: 1.0, brand: 'puma'});
      P.push(
        {who: 'goldman', p: [-1.5, 0, 5.8], ...seq(lf, [[0, 'point', 'angry'], [W('hook', 'Adidas'), 'cross', 'smug']]), gaze: [1.5, 1.2, 5.8]},
        {who: 'man', p: [-3.2, 0, 6.1], act: 'flex', expr: 'angry', gaze: [3.2, 1.2, 6.1]},
        {who: 'woman', p: [-4.6, 0, 6.3], act: 'cross', expr: 'worried', gaze: [4.6, 1.2, 6.3]},
        {who: 'shopper2', p: [1.5, 0, 5.8], ...seq(lf, [[0, 'point', 'angry'], [W('hook', 'Puma'), 'cross', 'smug']]), gaze: [-1.5, 1.2, 5.8]},
        {who: 'mechanic', p: [3.2, 0, 6.1], act: 'flex', expr: 'angry', gaze: [-3.2, 1.2, 6.1]},
        {who: 'youngwoman', p: [4.6, 0, 6.3], act: 'cross', expr: 'worried', gaze: [-4.6, 1.2, 6.3]},
      );
      break;
    }

    case 'origin': {
      smoke = 0.5;
      // the two brothers open the factory together
      P.push(
        {who: 'goldman', p: [-1.0, 0, 6.0], ...seq(lf, [[0, 'present', 'happy'], [W('origin', 'Adi'), 'point', 'proud']]), gaze: [1.0, 1.2, 6.0]},
        {who: 'shopper2', p: [1.0, 0, 6.0], ...seq(lf, [[0, 'present', 'happy'], [W('origin', 'Rudolf'), 'wave', 'grin']]), gaze: [-1.0, 1.2, 6.0]},
        {who: 'man', p: [-2.6, 0, 6.5], act: 'cheer', expr: 'happy', gaze: [0, 1.2, 6.0]},
        {who: 'woman', p: [2.6, 0, 6.5], act: 'bounce', expr: 'happy', gaze: [0, 1.2, 6.0]},
      );
      shoes.push({p: [0, 0, 5.5], ry: -1.15, sc: 0.8, brand: 'plain'});
      break;
    }

    case 'team': {
      smoke = 0.35;
      // designer brother (workbench) vs salesman brother (pitch) — contrast two-shot
      P.push(
        {who: 'goldman', p: [-1.9, 0, 6.0], ...seq(lf, [[0, 'think', 'neutral'], [W('team', 'jenius'), 'proud', 'smug']]), gaze: [-0.2, 1.1, 6.1]},
        {who: 'shopper2', p: [0.2, 0, 6.1], ...seq(lf, [[0, 'talk', 'happy'], [W('team', 'karismatik'), 'present', 'grin']]), talk: true, gaze: [-1.9, 1.2, 6.0]},
        {who: 'man', p: [2.3, 0, 6.6], act: 'idle', expr: 'happy', gaze: [0.2, 1.2, 6.1]},
      );
      shoes.push({p: [-1.9, 0, 6.9], ry: -1.1, sc: 0.55, brand: 'plain'});
      break;
    }

    case 'success': {
      smoke = 0.4;
      // athletes win; proud brothers
      P.push(
        {who: 'goldman', p: [-2.4, 0, 5.9], ...seq(lf, [[0, 'present', 'proud'], [W('success', 'Olimpiade'), 'cheer', 'grin']]), gaze: 'cam'},
        {who: 'shopper2', p: [2.4, 0, 5.9], ...seq(lf, [[0, 'present', 'proud'], [W('success', 'Olimpiade'), 'cheer', 'grin']]), gaze: 'cam'},
        {who: 'youngman', p: [-1.1, 0, 6.6], ...seq(lf, [[0, 'cheer', 'grin'], [W('success', 'lari'), 'walk', 'grin']]), dir: 1, gaze: 'cam'},
        {who: 'youngwoman', p: [1.1, 0, 6.6], act: 'cheer', expr: 'grin', gaze: 'cam'},
      );
      shoes.push({p: [0, 0, 6.9], ry: -1.15, sc: 1.2, brand: 'plain', t: lf / 30});
      medal = {p: [0, 1.5, 5.4], k: ease(cl((lf - W('success', 'Olimpiade')) / 18))};
      break;
    }

    case 'crack': {
      split = true;
      smoke = 0.2;
      // suspicion: brothers turn away from each other
      P.push(
        {who: 'goldman', p: [-1.0, 0, 6.1], ...seq(lf, [[0, 'cross', 'worried'], [W('crack', 'retak'), 'lookSide', 'smug']]), dir: -1, gaze: [-3.4, 1.1, 6.2]},
        {who: 'shopper2', p: [1.0, 0, 6.1], ...seq(lf, [[0, 'cross', 'smug'], [W('crack', 'curiga'), 'lookSide', 'worried']]), dir: 1, gaze: [3.4, 1.1, 6.2]},
        {who: 'woman', p: [-3.4, 0, 6.3], act: 'idle', expr: 'worried', gaze: [-1.0, 1.1, 6.1]},
        {who: 'youngwoman', p: [3.4, 0, 6.3], act: 'idle', expr: 'worried', gaze: [1.0, 1.1, 6.1]},
      );
      break;
    }

    case 'split': {
      split = true;
      smoke = 0.25;
      // 1948: back to back, no more talking
      P.push(
        {who: 'goldman', p: [-1.2, 0, 6.0], act: 'cross', expr: 'angry', dir: -1, gaze: [-3.0, 1.1, 6.0]},
        {who: 'shopper2', p: [1.2, 0, 6.0], act: 'cross', expr: 'angry', dir: 1, gaze: [3.0, 1.1, 6.0]},
        {who: 'man', p: [-2.9, 0, 6.4], act: 'idle', expr: 'shock', gaze: [-1.2, 1.1, 6.0]},
        {who: 'mechanic', p: [2.9, 0, 6.4], act: 'idle', expr: 'shock', gaze: [1.2, 1.1, 6.0]},
      );
      signs.push({p: [0, 0, 5.0], l1: '1948', l2: 'PECAH KONGSI', bg: '#3a2222', fg: '#f6d86c', bd: '#c82820', sc: ease(cl(lf / 14))});
      break;
    }

    case 'river': {
      river = true;
      split = true;
      smoke = 0.3;
      factorySign = 'DASSLER';
      factorySub = 'DIBELAH DUA';
      P.push(
        {who: 'goldman', p: [-1.9, 0, 6.7], ...seq(lf, [[0, 'point', 'worried'], [W('river', 'sungai'), 'cross', 'sad']]), gaze: [1.9, 1.1, 6.7]},
        {who: 'shopper2', p: [1.9, 0, 6.7], ...seq(lf, [[0, 'point', 'angry'], [W('river', 'sungai'), 'cross', 'smug']]), gaze: [-1.9, 1.1, 6.7]},
      );
      break;
    }

    case 'brands': {
      river = true;
      split = true;
      smoke = 0.3;
      boards.push({p: [-2.6, 0, 6.0], ry: 0.18, sc: 1.05, brand: 'adidas'}, {p: [2.6, 0, 6.0], ry: -0.18, sc: 1.05, brand: 'puma'});
      P.push(
        {who: 'goldman', p: [-1.7, 0, 6.9], ...seq(lf, [[0, 'present', 'proud'], [W('brands', 'Adidas'), 'proud', 'smug']]), gaze: 'cam'},
        {who: 'shopper2', p: [1.7, 0, 6.9], ...seq(lf, [[0, 'present', 'proud'], [W('brands', 'Puma'), 'proud', 'grin']]), gaze: 'cam'},
      );
      shoes.push({p: [-2.7, 0, 7.6], ry: -1.1, sc: 0.9, brand: 'adidas', t: lf / 30}, {p: [2.7, 0, 7.6], ry: 1.1, sc: 0.9, brand: 'puma', t: lf / 30});
      break;
    }

    case 'town': {
      split = true;
      // the whole town split down the middle
      P.push(
        {who: 'man', p: [-1.6, 0, 6.2], act: 'cross', expr: 'angry', gaze: [1.6, 1.1, 6.2]},
        {who: 'mechanic', p: [-3.0, 0, 6.4], act: 'flex', expr: 'angry', gaze: [1.6, 1.1, 6.2]},
        {who: 'woman', p: [-4.4, 0, 6.6], act: 'point', expr: 'angry', gaze: [1.6, 1.1, 6.2]},
        {who: 'shopper', p: [1.6, 0, 6.2], act: 'cross', expr: 'angry', gaze: [-1.6, 1.1, 6.2]},
        {who: 'youngwoman', p: [3.0, 0, 6.4], act: 'point', expr: 'angry', gaze: [-1.6, 1.1, 6.2]},
        {who: 'banker', p: [4.4, 0, 6.6], act: 'cross', expr: 'smug', gaze: [-1.6, 1.1, 6.2]},
      );
      signs.push({p: [-2.8, 0, 5.15], l1: 'KUBU ADIDAS', bg: '#12335a', fg: '#f6efe0', bd: '#f6efe0', ry: 0.12}, {p: [2.8, 0, 5.15], l1: 'KUBU PUMA', bg: '#7a1020', fg: '#f6efe0', bd: '#f6efe0', ry: -0.12});
      break;
    }

    case 'divide': {
      split = true;
      // separate bakery & barber — two parallel little shops, one brother each side
      P.push(
        {who: 'goldman', p: [-2.6, 0, 6.4], act: 'present', expr: 'smug', gaze: 'cam'},
        {who: 'shopper2', p: [2.6, 0, 6.4], act: 'present', expr: 'smug', gaze: 'cam'},
      );
      signs.push(
        {p: [-3.6, 0, 5.2], l1: 'BAKERY A', l2: 'ROTI', bg: '#8a3a5a', fg: '#fbf3e0', bd: '#f2c23a', ry: 0.1},
        {p: [3.6, 0, 5.2], l1: 'BAKERY B', l2: 'ROTI', bg: '#8a3a5a', fg: '#fbf3e0', bd: '#f2c23a', ry: -0.1},
        {p: [-1.7, 0, 5.3], l1: 'BARBER', l2: 'CUKUR', bg: '#2f6f53', fg: '#f6efe0', bd: '#f2e3c0', ry: 0.08},
        {p: [1.7, 0, 5.3], l1: 'BARBER', l2: 'CUKUR', bg: '#2f6f53', fg: '#f6efe0', bd: '#f2e3c0', ry: -0.08},
      );
      break;
    }

    case 'nick': {
      split = true;
      // "Kota Leher Menunduk" board; townsfolk glance down at shoes
      P.push(
        {who: 'man', p: [-1.6, 0, 6.3], act: 'lookSide', expr: 'worried', look: 0.6, gaze: [1.6, 0.1, 6.3]},
        {who: 'woman', p: [0.2, 0, 6.5], act: 'idle', expr: 'worried', look: 0.5},
        {who: 'shopper', p: [1.6, 0, 6.3], act: 'lookSide', expr: 'worried', look: -0.6, gaze: [-1.6, 0.1, 6.3]},
      );
      checkSign = {p: [0, 2.4, 5.6]};
      shoes.push({p: [-2.0, 0, 6.9], ry: 0.2, sc: 0.45, brand: 'adidas'}, {p: [2.4, 0, 6.9], ry: -0.2, sc: 0.45, brand: 'puma'});
      break;
    }

    case 'look': {
      split = true;
      // close: check the shoe before you talk
      const look1 = ease(cl((lf - W('look', 'asing')) / 26));
      P.push(
        {who: 'shopper2', p: [-0.9, 0, 6.2], ...seq(lf, [[0, 'idle', 'neutral'], [W('look', 'asing'), 'lookSide', 'worried']]), dir: -1, look: -0.5 - look1 * 0.4},
        {who: 'goldman', p: [0.9, 0, 6.2], act: 'idle', expr: 'neutral', dir: 1, look: 0.5, gaze: [-0.9, 1.1, 6.2]},
      );
      shoes.push({p: [0.9, 0, 6.6], ry: 0.5, sc: 0.6, brand: 'puma'}, {p: [-0.9, 0, 6.6], ry: -0.5, sc: 0.6, brand: 'adidas'});
      break;
    }

    case 'world': {
      smoke = 0.35;
      // sponsoring the biggest athletes in the world
      P.push(
        {who: 'youngman', p: [-1.6, 0, 6.4], ...seq(lf, [[0, 'walk', 'grin'], [W('world', 'dunia'), 'cheer', 'grin']]), dir: 1, gaze: 'cam'},
        {who: 'goldman', p: [-3.6, 0, 6.1], act: 'present', expr: 'proud', gaze: [-1.6, 1.1, 6.4]},
        {who: 'shopper2', p: [3.6, 0, 6.1], act: 'present', expr: 'proud', gaze: [1.6, 1.1, 6.4]},
        {who: 'youngwoman', p: [1.6, 0, 6.4], act: 'cheer', expr: 'grin', gaze: 'cam'},
      );
      shoes.push({p: [0, 0, 6.9], ry: -1.15, sc: 1.1, brand: 'plain', t: lf / 30});
      medal = {p: [0, 1.6, 5.5], k: 1};
      break;
    }

    case 'grave': {
      // never reconciled — buried at opposite ends
      P.push();
      graves.push({p: [-3.2, 0, 6.6], who: 'ADI DASSLER', year: '1978', ry: 0.1, sc: 1.05}, {p: [3.2, 0, 6.6], who: 'RUDOLF DASSLER', year: '1974', ry: -0.1, sc: 1.05});
      signs.push({p: [0, 0, 5.4], l1: 'TAK PERNAH', l2: 'BERDAMAI', bg: '#2c222a', fg: '#cfc7bb', bd: '#8a8070', sc: ease(cl(lf / 16))});
      break;
    }

    case 'karma': {
      smoke = 0.5;
      // from the bitter family war: billion-dollar brands
      boards.push({p: [-3.0, 0, 5.8], ry: 0.16, sc: 1.0, brand: 'adidas'}, {p: [3.0, 0, 5.8], ry: -0.16, sc: 1.0, brand: 'puma'});
      shoes.push({p: [0, 0, 6.9], ry: -1.15, sc: 1.5, brand: 'plain', t: lf / 30});
      coins.push({p: [-3.0, 2.6, 5.8], n: 5, t: lf / 30}, {p: [3.0, 2.6, 5.8], n: 5, t: lf / 30 + 0.3});
      moneySign = {p: [0, 3.1, 5.2]};
      P.push(
        {who: 'goldman', p: [-1.4, 0, 6.0], act: 'cheer', expr: 'grin', gaze: 'cam'},
        {who: 'shopper2', p: [1.4, 0, 6.0], act: 'cheer', expr: 'grin', gaze: 'cam'},
      );
      break;
    }

    case 'end': {
      smoke = 0.45;
      // legacy: the two shoes side by side
      shoes.push({p: [-1.15, 0, 6.5], ry: -1.05, sc: 1.25, brand: 'adidas', t: lf / 30}, {p: [1.15, 0, 6.5], ry: 1.05, sc: 1.25, brand: 'puma', t: lf / 30 + 0.5});
      boards.push({p: [-3.6, 0, 5.9], ry: 0.2, sc: 0.95, brand: 'adidas'}, {p: [3.6, 0, 5.9], ry: -0.2, sc: 0.95, brand: 'puma'});
      P.push(
        {who: 'goldman', p: [-1.6, 0, 6.7], act: 'proud', expr: 'proud', gaze: 'cam'},
        {who: 'shopper2', p: [1.6, 0, 6.7], act: 'proud', expr: 'proud', gaze: 'cam'},
        {who: 'man', p: [-6.4, 0, 6.3], act: 'cheer', expr: 'happy', gaze: [0, 1.2, 6.5]},
        {who: 'woman', p: [6.4, 0, 6.3], act: 'cheer', expr: 'happy', gaze: [0, 1.2, 6.5]},
      );
      coins.push({p: [0, 2.7, 6.5], n: 6, t: lf / 30});
      break;
    }
  }

  autoGaze(P, Mt);
  return {
    people: P, carts: [], extra: [], cars: K, meters: Mt, things,
    clock: 10 + f / 30 / 60, nStoryCars: K.length,
    factorySign, factorySub, split, smoke, river, shoes, boards, graves, signs, coins, medal, checkSign, moneySign,
  };
}
