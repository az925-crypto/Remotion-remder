// Staging for 06_ice (Frederic Tudor / Raja Es) — full 3D worlds, fixed V3 types, crew inside ship deck, flat island beach.
import {TOTAL, shotAt, cl, ease, pop, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
export {TOTAL, shotAt};

export type EnvKind = 'town' | 'lake' | 'sea' | 'sawmill' | 'island';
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
  env: EnvKind;
  ships: ShipP[];
  ices: IceP[];
  news: {p: V3; ry: number; sc: number} | null;
  prison: V3 | null;
  drinks: V3[];
  coins: {p: V3; n: number}[];
};

const TUDOR = 'goldman';
const TX = 13.4; // Boston street center in front of THE OKLAHOMA NEWS (clear of clock at 10.6 & lamp at 15.75)

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf;
  const P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [], Things: Things = {};
  const ices: IceP[] = [], ships: ShipP[] = [], drinks: V3[] = [], coins: {p: V3; n: number}[] = [];
  let env: EnvKind = 'town';
  let news: Stage['news'] = null, prison: V3 | null = null;

  switch (s.name) {
    case 'hook': {
      env = 'town';
      K.push({p: [3.5, 0, 9.45], ry: Math.PI, col: '#2f4f6a'}, {p: [21.5, 0, 9.45], ry: Math.PI, col: '#7a2f2a'});
      news = {p: [TX + 1.8, 1.45, 5.6], ry: -0.18, sc: 1.05};
      P.push(
        {who: TUDOR, p: [TX - 1.35, 0, 5.8], ...seq(lf, [[0, 'proud', 'proud'], [70, 'point', 'smug']]), gaze: [TX + 1.8, 1.45, 5.6]},
        {who: 'banker', p: [TX + 0.55, 0, 5.7], ...seq(lf, [[0, 'talk', 'angry'], [58, 'point', 'rage']]), talk: lf < 130, gaze: [TX - 1.35, 1.2, 5.8]},
        {who: 'paperboy', p: [TX + 2.6, 0, 6.1], act: 'wave', expr: 'smirk', gaze: [TX + 1.8, 1.45, 5.6]},
      );
      ices.push({p: [TX - 2.1, 0, 5.9], sc: 0.72, ry: 0.2, cover: 0, melt: 0});
      coins.push({p: [TX - 1.35, 2.05, 5.8], n: 4});
      break;
    }

    case 'idea': {
      env = 'lake';
      P.push(
        {who: TUDOR, p: [-0.9, 0, 6.1], ...seq(lf, [[0, 'lookSide', 'worried'], [55, 'eureka', 'grin']]), gaze: [1.6, 0.4, 5.4]},
        {who: 'man', p: [1.8, 0, 6.3], act: 'idle', expr: 'surprised', gaze: [-0.9, 1.2, 6.1]},
      );
      break;
    }

    case 'cut': {
      env = 'lake';
      const cut = ease(cl(lf / 50));
      P.push(
        {who: TUDOR, p: [-1.4, 0, 6.0], ...seq(lf, [[0, 'point', 'proud'], [60, 'present', 'happy']]), gaze: [0.1, 0.5, 5.6]},
        {who: 'man', p: [1.5, 0, 6.2], ...seq(lf, [[0, 'pull', 'neutral'], [52, 'idle', 'tired']]), gaze: [0.1, 0.5, 5.6]},
      );
      ices.push({p: [0.1, 0, 5.6], sc: 0.55 + cut * 0.5, ry: 0.12, cover: 0, melt: 0});
      break;
    }

    case 'mock': {
      env = 'town';
      K.push({p: [3.5, 0, 9.45], ry: Math.PI, col: '#2f4f6a'});
      news = {p: [TX, 1.55, 5.8], ry: 0, sc: 1.22};
      P.push(
        {who: 'banker', p: [TX - 1.45, 0, 5.9], ...seq(lf, [[0, 'talk', 'rage'], [45, 'point', 'angry']]), talk: lf < 120, gaze: [TX, 1.55, 5.8]},
        {who: 'paperboy', p: [TX + 1.55, 0, 6.0], act: 'bounce', expr: 'grin', gaze: [TX, 1.55, 5.8]},
      );
      break;
    }

    case 'sail': {
      env = 'sea';
      ships.push({p: [0, 0, 6.2], ry: 0, cargo: 1, wrapped: 0});
      // Crew firmly INSIDE ship deck (deck spans x = -2.7..+2.7)
      P.push(
        {who: TUDOR, p: [-1.85, 0, 6.35], ...seq(lf, [[0, 'proud', 'proud'], [75, 'point', 'worried']]), gaze: 'cam'},
        {who: 'man', p: [1.85, 0, 6.35], ...seq(lf, [[0, 'pull', 'neutral'], [65, 'pull', 'tired']]), gaze: [0, 2.4, 6.2]},
      );
      break;
    }

    case 'melt': {
      env = 'sea';
      const melt = cl(lf / 100);
      ships.push({p: [0, 0, 6.2], ry: 0, cargo: 1, wrapped: 0});
      P.push(
        {who: TUDOR, p: [-1.85, 0, 6.4], ...seq(lf, [[0, 'point', 'worried'], [50, 'slump', 'sad']]), gaze: [0.4, 0.5, 6.3]},
        {who: 'man', p: [1.9, 0, 6.4], act: 'slump', expr: 'sad', gaze: [0.4, 0.5, 6.3]},
      );
      ices.push({p: [0.4, 0.04, 6.3], sc: 0.78 * (1 - 0.65 * melt), ry: 0.1, cover: 0, melt});
      break;
    }

    case 'loss': {
      env = 'town';
      news = {p: [TX + 1.9, 1.48, 5.7], ry: -0.2, sc: 1.0};
      P.push(
        {who: TUDOR, p: [TX - 1.2, 0, 5.9], ...seq(lf, [[0, 'slump', 'shock'], [45, 'slump', 'sad']]), gaze: [TX + 1.9, 1.48, 5.7]},
        {who: 'banker', p: [TX + 0.65, 0, 5.8], act: 'cross', expr: 'smug', gaze: [TX - 1.2, 1.2, 5.9]},
      );
      ices.push({p: [TX - 2.4, 0, 6.0], sc: 0.52, ry: 0.1, cover: 0, melt: 0.7});
      break;
    }

    case 'worse': {
      env = 'town';
      // FIXED: proper V3 array [x, y, z] so 3D Prison cell & iron bars render cleanly!
      prison = [TX, 0, 5.0];
      P.push(
        {who: TUDOR, p: [TX - 0.85, 0, 5.65], ...seq(lf, [[0, 'slump', 'sad'], [60, 'slump', 'tired']]), gaze: 'cam'},
        {who: 'banker', p: [TX + 1.45, 0, 6.1], act: 'point', expr: 'smug', gaze: [TX - 0.85, 1.2, 5.65]},
      );
      break;
    }

    case 'turn': {
      env = 'sawmill';
      P.push(
        {who: TUDOR, p: [-1.4, 0, 5.8], ...seq(lf, [[0, 'slump', 'worried'], [60, 'think', 'neutral'], [105, 'eureka', 'grin']]), gaze: [0.2, 0.8, 4.4]},
        {who: 'man', p: [1.6, 0, 5.9], ...seq(lf, [[0, 'pull', 'tired'], [70, 'present', 'happy']]), gaze: [-1.4, 1.2, 5.8]},
      );
      break;
    }

    case 'sawdust': {
      env = 'sawmill';
      const wrap = ease(cl(lf / 80));
      P.push(
        {who: TUDOR, p: [-1.6, 0, 5.9], ...seq(lf, [[0, 'present', 'happy'], [65, 'eureka', 'grin']]), gaze: [0.3, 0.6, 5.7]},
        {who: 'man', p: [1.85, 0, 6.0], act: 'present', expr: 'proud', gaze: [0.3, 0.6, 5.7]},
      );
      ices.push({p: [0.3, 0, 5.7], sc: 0.92, ry: -0.1, cover: wrap, melt: 0});
      break;
    }

    case 'arrive': {
      env = 'island';
      ships.push({p: [-4.2, 0, 3.2], ry: 0.35, cargo: 1, wrapped: 1, sc: 0.85});
      ices.push({p: [0.9, 0, 6.1], sc: 0.88, ry: 0.1, cover: 1, melt: 0});
      P.push(
        {who: TUDOR, p: [-1.25, 0, 6.5], ...seq(lf, [[0, 'present', 'proud'], [70, 'wave', 'grin']]), gaze: 'cam'},
        {who: 'woman', p: [1.95, 0, 6.6], ...seq(lf, [[0, 'idle', 'surprised'], [40, 'cheer', 'happy']]), gaze: [0.9, 0.8, 6.1]},
        {who: 'kid', p: [3.1, 0, 6.7], act: 'cheer', expr: 'grin', gaze: [0.9, 0.8, 6.1]},
      );
      break;
    }

    case 'taste': {
      env = 'island';
      // ColdDrinks sit cleanly on the wooden beach table (z=6.35, top y=0.78); cast stands behind table at z=5.55 (y=0, zero sinking!)
      drinks.push([-1.5, 0.78, 6.35], [0.0, 0.78, 6.35], [1.5, 0.78, 6.35]);
      P.push(
        {who: 'woman', p: [-1.5, 0, 5.55], ...seq(lf, [[0, 'idle', 'surprised'], [48, 'cheer', 'grin']]), gaze: 'cam'},
        {who: 'shopper', p: [0.0, 0, 5.55], ...seq(lf, [[0, 'idle', 'happy'], [55, 'cheer', 'grin']]), gaze: 'cam'},
        {who: 'kid', p: [1.5, 0, 5.55], act: 'cheer', expr: 'grin', gaze: 'cam'},
      );
      break;
    }

    case 'boom': {
      env = 'sea';
      ships.push(
        {p: [-4.6, 0, 5.0], ry: 0.12, cargo: 1, wrapped: 1, sc: pop(cl(lf / 16)) * 0.85},
        {p: [0, 0, 5.4], ry: 0, cargo: 1, wrapped: 1, sc: pop(cl((lf - 45) / 16)) * 0.95},
        {p: [4.6, 0, 5.0], ry: -0.12, cargo: 1, wrapped: 1, sc: pop(cl((lf - 95) / 16)) * 0.85},
      );
      // Crew standing solidly on the center ship deck!
      P.push(
        {who: TUDOR, p: [0, 0, 5.85], ...seq(lf, [[0, 'proud', 'happy'], [70, 'wave', 'grin']]), gaze: 'cam'},
        {who: 'man', p: [-1.8, 0, 5.85], act: 'cheer', expr: 'grin', gaze: [0, 1.2, 5.85]},
        {who: 'banker', p: [1.8, 0, 5.85], act: 'cross', expr: 'smug', gaze: [0, 1.2, 5.85]},
      );
      coins.push({p: [0, 2.25, 5.85], n: 7});
      break;
    }

    case 'karma': {
      env = 'town';
      // In front of FIRST NATIONAL BANK (x = 19.4..25.4) — bankers queuing to invest!
      const BX = 21.8;
      P.push(
        {who: TUDOR, p: [BX - 1.4, 0, 5.8], ...seq(lf, [[0, 'proud', 'smug'], [60, 'wink', 'grin']]), gaze: [BX + 0.4, 1.2, 5.9]},
        {who: 'banker', p: [BX + 0.4, 0, 5.9], ...seq(lf, [[0, 'walk', 'surprised'], [50, 'present', 'fake']]), dir: -1, gaze: [BX - 1.4, 1.2, 5.8]},
        {who: 'shopper2', p: [BX + 1.8, 0, 6.0], act: 'walk', expr: 'happy', dir: -1, gaze: [BX - 1.4, 1.2, 5.8]},
      );
      coins.push({p: [BX - 1.4, 2.2, 5.8], n: 6});
      break;
    }

    case 'king': {
      env = 'town';
      const BX = 21.8;
      P.push(
        {who: TUDOR, p: [BX, 0, 5.8], ...seq(lf, [[0, 'proud', 'proud'], [60, 'cheer', 'grin']]), gaze: 'cam'},
        {who: 'banker', p: [BX - 1.6, 0, 6.0], act: 'slump', expr: 'fake', gaze: [BX, 1.2, 5.8]},
        {who: 'woman', p: [BX + 1.6, 0, 6.0], act: 'present', expr: 'happy', gaze: [BX, 1.2, 5.8]},
      );
      ices.push({p: [BX - 2.7, 0, 5.7], sc: 0.68, ry: 0.2, cover: 1, melt: 0});
      ices.push({p: [BX + 2.7, 0, 5.7], sc: 0.68, ry: -0.2, cover: 1, melt: 0});
      coins.push({p: [BX, 2.25, 5.8], n: 8});
      break;
    }

    case 'end': {
      env = 'town';
      K.push({p: [3.5, 0, 9.45], ry: Math.PI, col: '#2f4f6a'}, {p: [21.5, 0, 9.45], ry: Math.PI, col: '#3f6a4a'});
      news = {p: [TX - 2.1, 1.45, 5.6], ry: 0.22, sc: 0.95};
      ices.push({p: [TX, 0, 5.7], sc: 0.96, ry: 0, cover: 1, melt: 0});
      P.push(
        {who: TUDOR, p: [TX - 1.15, 0, 6.0], ...seq(lf, [[0, 'present', 'proud'], [80, 'wink', 'grin']]), gaze: 'cam'},
        {who: 'woman', p: [TX + 1.2, 0, 6.1], act: 'cheer', expr: 'happy', gaze: [TX, 1.2, 5.7]},
      );
      coins.push({p: [TX, 2.25, 5.7], n: 7});
      break;
    }
  }

  autoGaze(P, Mt);
  return {
    people: P, carts: [], cars: K, meters: Mt, things: Things, extra: [],
    clock: 9 + f / 30 / 60, nStoryCars: K.length,
    env, ships, ices, news, prison, drinks, coins,
  };
}
