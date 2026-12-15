// Staging for 14_hedy — 16 beats across 7 user GLB locations.
import {TOTAL, shotAt, W} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {type PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};

export type Loc = 'hollywood' | 'workshop' | 'ocean' | 'piano' | 'navy' | 'archive' | 'city';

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
  shotT: number;
};

const HEDY = 'youngwoman';
const GEORGE = 'goldman';
const GEN1 = 'cop';
const GEN2 = 'banker';
const GEN3 = 'preacher';
const SCI1 = 'teacher';
const SCI2 = 'magee';

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf;
  const P: PersonP[] = [];
  const K: CarP[] = [], Mt: MeterP[] = [];
  const things: Things = {};
  const extra: string[] = [];
  let loc: Loc = 'hollywood';
  const bgp = (who: any, x: number, z: number, dir: 1 | -1 = 1): PersonP => ({who, p: [x, 0, z], act: 'idle', expr: 'neutral', dir, bg: true});

  switch (s.name) {
    case 'hook': {
      loc = 'hollywood';
      extra.push('splitHook');
      P.push(
        {who: GEN1, p: [-1.25, 0, 0.35], ...seq(lf, [[0, 'point', 'angry'], [W('hook', 'film'), 'push', 'smug']]), gaze: [-2.1, 1.15, 0.8]},
        {who: HEDY, p: [1.25, 0, 0.35], ...seq(lf, [[0, 'idle', 'proud'], [W('hook', 'Wi-Fi'), 'talk', 'happy']]), gaze: [1.25, 1.4, 4.0]},
      );
      break;
    }

    case 'star': {
      loc = 'hollywood';
      extra.push('redCarpet');
      P.push(
        {who: HEDY, p: [0, 0, 1.2], ...seq(lf, [[0, 'walk', 'happy'], [W('star', 'Hollywood.'), 'cheer', 'grin']]), gaze: [0, 1.4, 5.0]},
        bgp('youngman', -2.3, -0.4, 1),
        bgp('shopper2', 2.3, -0.4, -1),
      );
      break;
    }

    case 'night': {
      loc = 'workshop';
      extra.push('nightStudy');
      P.push(
        {who: HEDY, p: [-1.25, 0, -0.35], ...seq(lf, [[0, 'tired', 'neutral'], [W('night', 'gambar'), 'talk', 'tired']]), gaze: [-0.15, 0.95, -0.35]},
      );
      break;
    }

    case 'war': {
      loc = 'ocean';
      extra.push('torpedoMiss');
      // Pure ocean/torpedo visualization; no standing characters on water.
      break;
    }

    case 'idea': {
      loc = 'workshop';
      extra.push('nightStudy', 'eureka');
      P.push(
        {who: HEDY, p: [-1.25, 0, -0.35], ...seq(lf, [[0, 'shrug', 'worried'], [W('idea', 'cara'), 'point', 'surprised']]), gaze: [-0.15, 1.0, -0.35]},
      );
      break;
    }

    case 'team': {
      loc = 'piano';
      extra.push('pianoRoll');
      P.push(
        {who: GEORGE, p: [1.1, 0, -0.2], ...seq(lf, [[0, 'talk', 'happy'], [W('team', 'piano'), 'point', 'grin']]), gaze: [2.25, 1.3, 0.4]},
        {who: HEDY, p: [2.25, 0, 0.4], ...seq(lf, [[0, 'idle', 'happy'], [W('team', 'tuts'), 'talk', 'proud']]), gaze: [1.1, 1.3, -0.2]},
      );
      break;
    }

    case 'hop': {
      loc = 'piano';
      extra.push('freqBoard');
      P.push(
        bgp(GEORGE, -2.2, -0.6, 1),
        bgp(HEDY, 2.2, -0.6, -1),
      );
      break;
    }

    case 'jam': {
      loc = 'ocean';
      extra.push('torpedoHit');
      break;
    }

    case 'patent': {
      loc = 'navy';
      extra.push('patentStamp');
      P.push(
        {who: HEDY, p: [-1.45, 0, -0.15], ...seq(lf, [[0, 'idle', 'happy'], [W('patent', 'bangga'), 'cheer', 'proud']]), gaze: [0, 0.95, -0.15]},
        {who: GEORGE, p: [1.45, 0, -0.15], ...seq(lf, [[0, 'idle', 'happy'], [W('patent', 'Amerika.'), 'cheer', 'grin']]), gaze: [0, 0.95, -0.15]},
      );
      break;
    }

    case 'reject': {
      loc = 'navy';
      extra.push('patentFolder');
      P.push(
        {who: GEN1, p: [0, 0, -1.25], ...seq(lf, [[0, 'cross', 'smug'], [W('reject', 'mentah-mentah.'), 'point', 'angry']]), gaze: [0, 1.2, 2.5]},
        {who: GEN2, p: [-1.4, 0, -1.25], ...seq(lf, [[0, 'cross', 'smug'], [W('reject', 'menolaknya'), 'point', 'angry']]), gaze: [0, 1.2, 2.5]},
        {who: GEN3, p: [1.4, 0, -1.25], ...seq(lf, [[0, 'idle', 'angry'], [W('reject', 'mentah-mentah.'), 'cross', 'smug']]), gaze: [0, 1.2, 2.5]},
      );
      break;
    }

    case 'mock': {
      loc = 'hollywood';
      extra.push('warBond');
      P.push(
        {who: GEN1, p: [-1.5, 0, 0.4], ...seq(lf, [[0, 'point', 'smug'], [W('mock', 'ejek'), 'push', 'angry']]), gaze: [-3.5, 1.4, 0.4]},
        {who: HEDY, p: [1.5, 0, 0.1], ...seq(lf, [[0, 'slump', 'sad'], [W('mock', 'otak'), 'talk', 'worried']]), gaze: [1.5, 1.3, 4.0]},
      );
      break;
    }

    case 'wait': {
      loc = 'archive';
      P.push(
        bgp(GEN2, 2.2, -1.5, -1),
      );
      break;
    }

    case 'boom': {
      loc = 'workshop';
      extra.push('modernLab');
      P.push(
        {who: SCI1, p: [-1.35, 0, -0.35], ...seq(lf, [[0, 'idle', 'surprised'], [W('boom', 'nirkabel'), 'cheer', 'happy']]), gaze: [-0.15, 0.96, -0.15]},
        {who: SCI2, p: [1.25, 0, -0.35], ...seq(lf, [[0, 'point', 'surprised'], [W('boom', 'dunia.'), 'talk', 'grin']]), gaze: [-0.15, 0.96, -0.15]},
      );
      break;
    }

    case 'tech': {
      loc = 'city';
      extra.push('techIcons');
      P.push(
        bgp('youngman', -2.5, 1.5, 1),
        bgp('shopper', 2.5, 1.5, -1),
      );
      break;
    }

    case 'honor': {
      loc = 'hollywood';
      extra.push('hallOfFame');
      P.push(
        {who: HEDY, p: [0, 0, 0.9], ...seq(lf, [[0, 'cheer', 'proud'], [W('honor', 'legendaris.'), 'talk', 'happy']]), gaze: [0, 1.4, 5.0]},
        bgp('man', -2.4, -0.8, 1),
        bgp('woman', 2.4, -0.8, -1),
        bgp('teacher', -3.3, -1.2, 1),
      );
      break;
    }

    case 'end': {
      loc = 'city';
      extra.push('duality');
      P.push(
        {who: HEDY, p: [0, 0, 1.5], ...seq(lf, [[0, 'talk', 'proud'], [W('end', 'hari'), 'idle', 'happy']]), gaze: [0, 1.4, 5.5]},
      );
      break;
    }
  }

  autoGaze(P, []);
  return {loc, people: P, carts: [], extra, cars: K, meters: Mt, things, clock: 0, nStoryCars: 0, shotT: s.t};
}
