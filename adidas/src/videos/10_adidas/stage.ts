// Staging for 10_adidas — one compact 3D diorama per beat (loc), so the story moves through
// distinct locations instead of camping in front of one shop. Characters/camera local coords.
import {TOTAL, shotAt, W, cl, ease, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};

export type Loc = 'aerial' | 'workshop' | 'stadiumDay' | 'office' | 'river' | 'factories' | 'downtown' | 'divide' | 'stadiumNight' | 'cemetery' | 'modern';
export type ShoeP = {p: V3; ry?: number; sc?: number; brand?: 'adidas' | 'puma' | 'plain'; t?: number};
export type GraveP = {p: V3; who: string; year?: string; ry?: number; sc?: number};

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
  shoes: ShoeP[];
  graves: GraveP[];
  contract?: {p: V3; tear: number};
  medal?: {p: V3; k: number};
};

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf;
  const P: PersonP[] = [];
  const K: CarP[] = [];
  const Mt: MeterP[] = [];
  const things: Things = {};
  const extra: string[] = [];
  const bgp = (who: any, x: number, z: number, dir: 1 | -1, sp = 0.02): PersonP => ({who, p: [x + lf * sp * dir, 0, z], act: 'walk', expr: 'neutral', dir, bg: true});
  const shoes: ShoeP[] = [];
  const graves: GraveP[] = [];
  let contract: Stage['contract'];
  let medal: Stage['medal'];
  let loc: Loc = 'downtown';

  switch (s.name) {
    case 'hook': {
      loc = 'aerial';
      P.push(
        {who: 'goldman', p: [-1.1, 0, 6.2], act: 'point', expr: 'angry', dir: 1, gaze: [1.1, 1.1, 6.2]},
        {who: 'shopper2', p: [1.1, 0, 6.2], act: 'point', expr: 'angry', dir: -1, gaze: [-1.1, 1.1, 6.2]},
      );
      shoes.push({p: [-1.5, 0, 6.0], ry: -1.05, sc: 1.0, brand: 'adidas', t: lf / 30}, {p: [1.5, 0, 6.0], ry: 1.05, sc: 1.0, brand: 'puma', t: lf / 30});
      // Stroll strictly along the left/right river promenades (along Z, never crossing the river water!)
      P.push(
        {who: 'man', p: [-1.55, 0, 3.4 + lf * 0.01], act: 'walk', expr: 'neutral', dir: 1, bg: true},
        {who: 'woman', p: [1.55, 0, 5.4 - lf * 0.01], act: 'walk', expr: 'neutral', dir: -1, bg: true},
      );
      break;
    }
    case 'origin': {
      loc = 'workshop';
      P.push(
        {who: 'goldman', p: [-1.1, 0, 6.2], ...seq(lf, [[0, 'present', 'happy'], [W('origin', 'Adi'), 'point', 'proud']]), gaze: [1.1, 1.1, 6.2]},
        {who: 'shopper2', p: [1.1, 0, 6.2], ...seq(lf, [[0, 'present', 'happy'], [W('origin', 'Rudolf'), 'wave', 'grin']]), gaze: [-1.1, 1.1, 6.2]},
        {who: 'man', p: [-3.4, 0, 5.4], act: 'idle', expr: 'happy', gaze: [0, 1.1, 6.0]},
      );
      shoes.push({p: [-2.4, 1.0, 5.2], ry: -1.0, sc: 0.5, brand: 'plain'});
      P.push(bgp('woman', -6, 6.8, 1));
      break;
    }
    case 'team': {
      loc = 'workshop';
      P.push(
        {who: 'goldman', p: [-2.4, 0, 5.7], ...seq(lf, [[0, 'think', 'neutral'], [W('team', 'jenius'), 'proud', 'smug']]), gaze: [-2.4, 1.0, 5.2]},
        {who: 'shopper2', p: [3.1, 0, 5.7], ...seq(lf, [[0, 'talk', 'happy'], [W('team', 'karismatik'), 'present', 'grin']]), talk: true, gaze: [2.2, 1.2, 6.2]},
        {who: 'woman', p: [2.2, 0, 6.4], act: 'idle', expr: 'happy', gaze: [3.1, 1.2, 5.7]},
        {who: 'shopper', p: [4.0, 0, 6.4], act: 'bounce', expr: 'happy', gaze: [3.1, 1.2, 5.7]},
      );
      break;
    }
    case 'success': {
      loc = 'stadiumDay';
      const u = ease(cl(lf / 50));
      const rx = -3.2 + u * 5.0;
      P.push(
        {who: 'youngman', p: [rx, 0, 6.0], act: 'walk', expr: 'grin', dir: 1, gaze: 'cam'},
        {who: 'goldman', p: [-2.4, 0, 5.3], act: 'cheer', expr: 'grin', gaze: 'cam'},
        {who: 'shopper2', p: [-1.3, 0, 5.3], act: 'cheer', expr: 'grin', gaze: 'cam'},
      );
      medal = {p: [-2.4, 1.7, 5.6], k: ease(cl((lf - W('success', 'Olimpiade')) / 18))};
      break;
    }
    case 'crack': {
      loc = 'office';
      P.push(
        {who: 'goldman', p: [-1.4, 0, 6.1], ...seq(lf, [[0, 'cross', 'worried'], [W('crack', 'curiga'), 'lookSide', 'smug']]), dir: -1, gaze: [-1.4, 1.0, 5.3]},
        {who: 'shopper2', p: [1.4, 0, 6.1], ...seq(lf, [[0, 'cross', 'smug'], [W('crack', 'curiga'), 'lookSide', 'worried']]), dir: 1, gaze: [1.4, 1.0, 5.3]},
      );
      break;
    }
    case 'split': {
      loc = 'office';
      P.push(
        {who: 'goldman', p: [-1.4, 0, 6.0], act: 'cross', expr: 'angry', dir: -1, gaze: [-4.2, 1.1, 2.0]},
        {who: 'shopper2', p: [1.4, 0, 6.0], act: 'cross', expr: 'angry', dir: 1, gaze: [4.2, 1.1, 2.0]},
      );
      contract = {p: [0, 0.82, 5.3], tear: ease(cl((lf - W('split', 'bertegur')) / 22))};
      break;
    }
    case 'river': {
      loc = 'river';
      const u = ease(cl(lf / 70));
      P.push(
        {who: 'man', p: [-1.0 + u * 2.4, 0, 7.0], act: 'walk', expr: 'neutral', dir: 1, gaze: 'cam'},
        {who: 'mechanic', p: [1.0 - u * 2.4, 0, 7.6], act: 'walk', expr: 'neutral', dir: -1, gaze: 'cam'},
        {who: 'woman', p: [-2.2, 0, 6.2], act: 'idle', expr: 'neutral', gaze: [0, 1.0, 7.2]},
      );
      P.push(bgp('shopper', -7, 6.4, 1), bgp('banker', 7, 6.4, -1));
      break;
    }
    case 'brands': {
      loc = 'factories';
      P.push(
        {who: 'goldman', p: [-2.6, 0, 6.3], ...seq(lf, [[0, 'present', 'proud'], [W('brands', 'Adidas'), 'proud', 'smug']]), gaze: 'cam'},
        {who: 'shopper2', p: [2.6, 0, 6.3], ...seq(lf, [[0, 'present', 'proud'], [W('brands', 'Puma'), 'proud', 'grin']]), gaze: 'cam'},
      );
      shoes.push({p: [-2.6, 0, 6.8], ry: -1.05, sc: 0.7, brand: 'adidas', t: lf / 30}, {p: [2.6, 0, 6.8], ry: 1.05, sc: 0.7, brand: 'puma', t: lf / 30});
      P.push(bgp('mechanic', -5.6, 5.2, 1, 0.015), bgp('woman', 5.6, 5.4, -1, 0.015));
      break;
    }
    case 'town': {
      loc = 'downtown';
      P.push(
        {who: 'man', p: [-1.5, 0, 6.2], act: 'cross', expr: 'angry', gaze: [1.5, 1.1, 6.2]},
        {who: 'mechanic', p: [-2.8, 0, 6.3], act: 'flex', expr: 'angry', gaze: [1.5, 1.1, 6.2]},
        {who: 'shopper', p: [1.5, 0, 6.2], act: 'cross', expr: 'angry', gaze: [-1.5, 1.1, 6.2]},
        {who: 'youngwoman', p: [2.8, 0, 6.3], act: 'point', expr: 'angry', gaze: [-1.5, 1.1, 6.2]},
      );
      P.push(bgp('woman', -8, 7.2, 1), bgp('man', -7, 5.4, 1), bgp('shopper', 8, 7.0, -1), bgp('banker', 7, 5.6, -1));
      break;
    }
    case 'divide': {
      loc = 'divide';
      P.push(
        {who: 'baker', p: [-4.6, 0, 5.0], act: 'idle', expr: 'smug', gaze: [4.6, 1.2, 5.0]},
        {who: 'grandma', p: [4.6, 0, 5.0], act: 'idle', expr: 'smug', gaze: [-4.6, 1.2, 5.0]},
      );
      P.push(bgp('shopper', -6.8, 5.8, 1, 0.016), bgp('man', 6.8, 5.9, -1, 0.016));
      break;
    }
    case 'nick': {
      loc = 'downtown';
      const line: [string, number][] = [['man', -3.0], ['woman', -1.5], ['shopper', 0.0], ['youngwoman', 1.5], ['banker', 3.0]];
      line.forEach(([who, x], i) => P.push({who: who as any, p: [x, 0, 6.2], act: 'slump', expr: 'tired', dir: (i % 2 ? -1 : 1) as 1 | -1, look: i % 2 ? 0.95 : -0.95, gaze: [x + (i % 2 ? 1.2 : -1.2), 0.02, 6.9]}));
      P.push(bgp('mechanic', -8, 7.4, 1), bgp('preacher', 8, 7.4, -1));
      break;
    }
    case 'look': {
      loc = 'downtown';
      P.push(
        {who: 'shopper2', p: [-0.8, 0, 6.1], act: 'idle', expr: 'neutral', dir: -1, look: -0.7},
        {who: 'goldman', p: [0.8, 0, 6.1], act: 'idle', expr: 'neutral', dir: 1, look: 0.7},
      );
      shoes.push({p: [-0.8, 0, 6.6], ry: -1.0, sc: 0.5, brand: 'adidas'}, {p: [0.8, 0, 6.6], ry: 1.0, sc: 0.5, brand: 'puma'});
      P.push(bgp('woman', -6, 6.6, 1), bgp('mechanic', 6, 6.6, -1), bgp('banker', -4.5, 5.6, 1, 0.016), bgp('shopper', 4.5, 5.6, -1, 0.016));
      break;
    }
    case 'world': {
      loc = 'stadiumNight';
      P.push(
        {who: 'youngman', p: [0, 0, 6.0], act: 'idle', expr: 'worried', look: 0.2, gaze: 'cam'},
        {who: 'goldman', p: [-2.0, 0, 6.1], ...seq(lf, [[0, 'present', 'proud'], [W('world', 'dunia'), 'point', 'proud']]), gaze: [0, 1.2, 6.0]},
        {who: 'shopper2', p: [2.0, 0, 6.1], ...seq(lf, [[0, 'present', 'proud'], [W('world', 'dunia'), 'point', 'proud']]), gaze: [0, 1.2, 6.0]},
      );
      shoes.push({p: [-1.1, 0, 6.7], ry: -1.0, sc: 0.55, brand: 'adidas'}, {p: [1.1, 0, 6.7], ry: 1.0, sc: 0.55, brand: 'puma'});
      P.push(bgp('woman', -5.5, 6.6, 1), bgp('man', 5.5, 6.6, -1));
      break;
    }
    case 'grave': {
      loc = 'cemetery';
      graves.push({p: [-5.0, 0, 5.5], who: 'RUDOLF DASSLER', year: '1974', ry: 0.12, sc: 1.1}, {p: [5.0, 0, 5.5], who: 'ADI DASSLER', year: '1978', ry: -0.12, sc: 1.1});
      break;
    }
    case 'karma': {
      loc = 'modern';
      P.push(
        {who: 'goldman', p: [-2.0, 0, 6.0], act: 'cheer', expr: 'grin', gaze: 'cam'},
        {who: 'shopper2', p: [2.0, 0, 6.0], act: 'cheer', expr: 'grin', gaze: 'cam'},
      );
      P.push(bgp('woman', -6, 6.6, 1), bgp('mechanic', 6, 6.6, -1), bgp('banker', -4.5, 5.6, 1, 0.016), bgp('shopper', 4.5, 5.6, -1, 0.016));
      break;
    }
    case 'end': {
      loc = 'river';
      extra.push('golden');
      P.push(
        {who: 'goldman', p: [-0.35, 0, 6.2], act: 'idle', expr: 'proud', dir: -1, gaze: [-6, 2, 2.6]},
        {who: 'shopper2', p: [0.35, 0, 6.2], act: 'idle', expr: 'proud', dir: 1, gaze: [6, 2, 2.6]},
      );
      break;
    }
  }

  autoGaze(P, Mt);
  return {loc, people: P, carts: [], extra, cars: K, meters: Mt, things, clock: 10 + f / 30 / 60, nStoryCars: K.length, shoes, graves, contract, medal};
}