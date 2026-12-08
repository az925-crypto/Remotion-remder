// Staging for 06_ice (Frederic Tudor / the Ice King). One camera corridor, sets swap per beat.
import {TOTAL, shotAt, cl, ease, pop, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
export {TOTAL, shotAt};

export type IceP = {p: V3; sc: number; ry: number; cover: number; melt: number};
export type ShipP = {p: V3; ry: number; cargo: number; wrapped: number; sc?: number};
export type Stage = {
  people: PersonP[];
  carts: [];
  cars: CarP[];
  meters: MeterP[];
  things: Things;
  extra: string[];
  clock: number;
  nStoryCars: number;
  ground: 'snow' | 'sand' | 'wood' | 'stone';
  lake: boolean;
  waves: boolean;
  island: boolean;
  ships: ShipP[];
  ices: IceP[];
  news: {p: V3; ry: number; sc: number} | null;
  prison: V3 | null;
  mill: V3 | null;
  drinks: V3[];
  coins: {p: V3; n: number}[];
};

const TUDOR = 'goldman'; // inventor hero: fedora + suit + apron (kit bank)

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf;
  const P: PersonP[] = [], Mt: MeterP[] = [], Things: Things = {};
  const ices: IceP[] = [], ships: ShipP[] = [], drinks: V3[] = [], coins: {p: V3; n: number}[] = [];
  let ground: Stage['ground'] = 'snow';
  let lake = false, waves = false, island = false;
  let news: Stage['news'] = null, prison: V3 | null = null, mill: V3 | null = null;

  switch (s.name) {
    case 'hook': {
      ground = 'stone';
      news = {p: [2.5, 1.45, 6.7], ry: -0.18, sc: 1.12};
      P.push(
        {who: TUDOR, p: [-1.25, 0, 6.0], ...seq(lf, [[0, 'proud', 'proud'], [70, 'point', 'smug']]), gaze: [2.5, 1.45, 6.7]},
        {who: 'banker', p: [1.0, 0, 5.7], ...seq(lf, [[0, 'talk', 'angry'], [58, 'point', 'rage']]), talk: lf < 130, gaze: [-1.25, 1.2, 6.0]},
        {who: 'paperboy', p: [3.3, 0, 6.4], act: 'wave', expr: 'smirk', gaze: [2.5, 1.45, 6.7]},
      );
      ices.push({p: [-3.0, 0, 6.1], sc: 0.62, ry: 0.2, cover: 0, melt: 0});
      coins.push({p: [-1.25, 2.03, 6.0], n: 4});
      break;
    }

    case 'idea': {
      lake = true;
      P.push(
        {who: TUDOR, p: [-0.9, 0, 6.1], ...seq(lf, [[0, 'lookSide', 'worried'], [55, 'eureka', 'grin']]), gaze: [1.6, 0.4, 5.4]},
        {who: 'man', p: [2.0, 0, 6.5], act: 'idle', expr: 'surprised', gaze: [-0.9, 1.2, 6.1]},
      );
      break;
    }

    case 'cut': {
      lake = true;
      const cut = ease(cl(lf / 50));
      P.push(
        {who: TUDOR, p: [-1.4, 0, 6.0], ...seq(lf, [[0, 'point', 'proud'], [60, 'present', 'happy']]), gaze: [1.4, 0.4, 5.6]},
        {who: 'man', p: [1.6, 0, 6.5], ...seq(lf, [[0, 'pull', 'neutral'], [52, 'idle', 'tired']]), gaze: [0, 0.5, 5.6]},
      );
      ices.push({p: [0.1, 0, 5.6], sc: 0.55 + cut * 0.5, ry: 0.12, cover: 0, melt: 0});
      break;
    }

    case 'mock': {
      ground = 'stone';
      news = {p: [0, 1.62, 6.9], ry: 0, sc: 1.36};
      P.push(
        {who: 'banker', p: [-1.6, 0, 6.0], ...seq(lf, [[0, 'talk', 'rage'], [45, 'point', 'angry']]), talk: lf < 120, gaze: [0, 1.62, 6.9]},
        {who: 'paperboy', p: [2.4, 0, 6.4], act: 'bounce', expr: 'grin', gaze: [0, 1.62, 6.9]},
        {who: 'shopper', p: [-3.5, 0, 6.6], act: 'shrug', expr: 'surprised', gaze: [0, 1.62, 6.9]},
      );
      break;
    }

    case 'sail': {
      waves = true;
      ships.push({p: [0, 0, 6.2], ry: 0, cargo: 1, wrapped: 0});
      P.push(
        {who: TUDOR, p: [-3.1, 0, 6.3], ...seq(lf, [[0, 'proud', 'proud'], [75, 'point', 'worried']]), gaze: 'cam'},
        {who: 'man', p: [2.9, 0, 6.3], ...seq(lf, [[0, 'pull', 'neutral'], [65, 'pull', 'tired']]), gaze: [0, 2.4, 6.2]},
      );
      break;
    }

    case 'melt': {
      waves = true;
      const melt = cl(lf / 100);
      ships.push({p: [0, 0, 6.2], ry: 0, cargo: 1, wrapped: 0});
      P.push(
        {who: TUDOR, p: [-2.8, 0, 6.4], ...seq(lf, [[0, 'point', 'worried'], [50, 'slump', 'sad']]), gaze: [0.6, 0.5, 6.2]},
        {who: 'man', p: [2.8, 0, 6.4], act: 'slump', expr: 'sad', gaze: [0.6, 0.5, 6.2]},
      );
      ices.push({p: [0.7, 0.08, 6.2], sc: 0.75 * (1 - 0.7 * melt), ry: 0.1, cover: 0, melt});
      break;
    }

    case 'loss': {
      ground = 'stone';
      news = {p: [2.7, 1.5, 6.8], ry: -0.2, sc: 1.05};
      P.push(
        {who: TUDOR, p: [-1.2, 0, 6.0], ...seq(lf, [[0, 'slump', 'shock'], [45, 'slump', 'sad']]), gaze: [2.7, 1.5, 6.8]},
        {who: 'banker', p: [1.1, 0, 5.8], act: 'cross', expr: 'smug', gaze: [-1.2, 1.2, 6.0]},
      );
      ices.push({p: [-3.2, 0, 6.2], sc: 0.5, ry: 0.1, cover: 0, melt: 0.7});
      break;
    }

    case 'worse': {
      ground = 'stone';
      prison = {p: [0, 1.8, 6.3]};
      P.push(
        {who: TUDOR, p: [-1.3, 0, 7.0], ...seq(lf, [[0, 'slump', 'sad'], [60, 'slump', 'tired']]), gaze: 'cam'},
        {who: 'banker', p: [2.2, 0, 8.6], act: 'point', expr: 'smug', gaze: [-1.3, 1.2, 8.5]},
      );
      break;
    }

    case 'turn': {
      ground = 'wood';
      mill = {p: [0, 1.8, 5.3]};
      P.push(
        {who: TUDOR, p: [-1.5, 0, 6.0], ...seq(lf, [[0, 'slump', 'worried'], [60, 'think', 'neutral'], [105, 'eureka', 'grin']]), gaze: [0, 0.7, 7.4]},
        {who: 'man', p: [1.9, 0, 6.2], ...seq(lf, [[0, 'pull', 'tired'], [70, 'present', 'happy']]), gaze: [-1.5, 1.2, 6.0]},
      );
      break;
    }

    case 'sawdust': {
      ground = 'wood';
      mill = {p: [-0.4, 1.8, 5.4]};
      const wrap = ease(cl(lf / 80));
      P.push(
        {who: TUDOR, p: [-1.9, 0, 6.0], ...seq(lf, [[0, 'present', 'happy'], [65, 'eureka', 'grin']]), gaze: [0.8, 0.7, 5.8]},
        {who: 'man', p: [2.1, 0, 6.3], act: 'present', expr: 'proud', gaze: [0.8, 0.7, 5.8]},
      );
      ices.push({p: [0.8, 0, 5.8], sc: 0.92, ry: -0.1, cover: wrap, melt: 0});
      break;
    }

    case 'arrive': {
      island = true;
      waves = true;
      ships.push({p: [-3.6, 0, 5.6], ry: 0.5, cargo: 1, wrapped: 1});
      ices.push({p: [1.2, 0, 6.2], sc: 0.88, ry: 0.1, cover: 1, melt: 0});
      P.push(
        {who: TUDOR, p: [-1.4, 0, 7.0], ...seq(lf, [[0, 'present', 'proud'], [70, 'wave', 'grin']]), gaze: 'cam'},
        {who: 'woman', p: [1.4, 0, 7.1], ...seq(lf, [[0, 'idle', 'surprised'], [40, 'cheer', 'happy']]), gaze: [1.2, 0.8, 6.2]},
        {who: 'kid', p: [3.2, 0, 7.2], act: 'cheer', expr: 'grin', gaze: [1.2, 0.8, 6.2]},
      );
      break;
    }

    case 'taste': {
      island = true;
      drinks.push([-1.9, 0.78, 6.4], [0.1, 0.78, 6.5], [2.0, 0.78, 6.4]);
      P.push(
        {who: 'woman', p: [-1.9, 0, 7.0], ...seq(lf, [[0, 'idle', 'surprised'], [48, 'cheer', 'grin']]), gaze: 'cam'},
        {who: 'shopper', p: [0.1, 0, 7.1], ...seq(lf, [[0, 'idle', 'happy'], [55, 'cheer', 'grin']]), gaze: 'cam'},
        {who: 'kid', p: [2.0, 0, 7.0], act: 'cheer', expr: 'grin', gaze: 'cam'},
        {who: TUDOR, p: [3.7, 0, 6.8], act: 'proud', expr: 'smug', gaze: [0.1, 1.2, 7.1]},
      );
      ices.push({p: [-3.6, 0, 6.0], sc: 0.7, ry: 0.1, cover: 1, melt: 0});
      break;
    }

    case 'boom': {
      waves = true;
      // "Satu kapal. Lalu sepuluh. Lalu ratusan." — three ships pop in on the three beats.
      ships.push(
        {p: [-4.6, 0, 5.3], ry: 0.15, cargo: 1, wrapped: 1, sc: pop(cl(lf / 16))},
        {p: [0, 0, 5.3], ry: 0, cargo: 1, wrapped: 1, sc: pop(cl((lf - 45) / 16))},
        {p: [4.6, 0, 5.3], ry: -0.15, cargo: 1, wrapped: 1, sc: pop(cl((lf - 95) / 16))},
      );
      P.push(
        {who: TUDOR, p: [0, 0, 7.6], ...seq(lf, [[0, 'proud', 'happy'], [70, 'wave', 'grin']]), gaze: 'cam'},
        {who: 'man', p: [-3.0, 0, 7.5], act: 'cheer', expr: 'grin', gaze: [0, 1.2, 7.6]},
        {who: 'banker', p: [3.0, 0, 7.5], act: 'cross', expr: 'smug', gaze: [0, 1.2, 7.6]},
      );
      coins.push({p: [0, 2.3, 7.6], n: 7});
      break;
    }

    case 'karma': {
      ground = 'stone';
      P.push(
        {who: TUDOR, p: [-2.4, 0, 6.0], ...seq(lf, [[0, 'proud', 'smug'], [60, 'wink', 'grin']]), gaze: [1.2, 1.2, 6.4]},
        {who: 'banker', p: [1.2, 0, 6.4], ...seq(lf, [[0, 'walk', 'surprised'], [50, 'present', 'fake']]), dir: -1, gaze: [-2.4, 1.2, 6.0]},
        {who: 'shopper2', p: [3.1, 0, 6.6], act: 'walk', expr: 'happy', dir: -1, gaze: [-2.4, 1.2, 6.0]},
        {who: 'man', p: [4.8, 0, 6.7], act: 'walk', expr: 'neutral', dir: -1},
      );
      coins.push({p: [-2.4, 2.2, 6.0], n: 6});
      break;
    }

    case 'king': {
      ground = 'stone';
      P.push(
        {who: TUDOR, p: [0, 0, 6.0], ...seq(lf, [[0, 'proud', 'proud'], [60, 'cheer', 'grin']]), gaze: 'cam'},
        {who: 'banker', p: [-2.3, 0, 6.4], act: 'slump', expr: 'fake', gaze: [0, 1.2, 6.0]},
        {who: 'woman', p: [2.3, 0, 6.4], act: 'present', expr: 'happy', gaze: [0, 1.2, 6.0]},
      );
      ices.push({p: [-3.8, 0, 6.1], sc: 0.65, ry: 0.2, cover: 1, melt: 0});
      ices.push({p: [3.8, 0, 6.1], sc: 0.65, ry: -0.2, cover: 1, melt: 0});
      coins.push({p: [0, 2.3, 6.0], n: 8});
      break;
    }

    case 'end': {
      ground = 'stone';
      news = {p: [-2.9, 1.45, 6.7], ry: 0.22, sc: 1.0};
      ices.push({p: [0, 0, 6.1], sc: 1.0, ry: 0, cover: 1, melt: 0});
      P.push(
        {who: TUDOR, p: [-1.5, 0, 6.0], ...seq(lf, [[0, 'present', 'proud'], [80, 'wink', 'grin']]), gaze: 'cam'},
        {who: 'woman', p: [1.3, 0, 6.4], act: 'cheer', expr: 'happy', gaze: [0, 1.2, 6.1]},
        {who: 'kid', p: [3.1, 0, 6.5], act: 'cheer', expr: 'grin', gaze: [0, 1.2, 6.1]},
      );
      coins.push({p: [0, 2.35, 6.1], n: 7});
      break;
    }
  }

  autoGaze(P, Mt);
  return {
    people: P, carts: [], cars: [], meters: Mt, things: Things, extra: [],
    clock: 8 + f / 30 / 60, nStoryCars: 0,
    ground, lake, waves, island, ships, ices, news, prison, mill, drinks, coins,
  };
}
