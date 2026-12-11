// Staging for 11_eiffel — one hand-built 1925 diorama per beat (loc). Story-flow mapping
// (approved): taman = hook/paris/repeat/end · kafe = news/idea · percetakan = forge ·
// suite = invite/pitch/scrap/target/bribe · bawah = tour · stasiun = flee · pelabuhan = bust ·
// kantor = shame.
//
// Blocking rule: the CAMERA-SUBJECT of a beat always stands in FRONT of the others (larger z), and
// background walkers stay BEHIND the subject (smaller z) so they can neither occlude nor block it.
import {TOTAL, shotAt, W, cl, ease, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
export {TOTAL, shotAt};

export type Loc = 'taman' | 'kafe' | 'percetakan' | 'suite' | 'bawah' | 'stasiun' | 'pelabuhan' | 'kantor' | 'airport';

export type Stage = {
  loc: Loc;
  people: PersonP[];
  carts: [];
  extra: string[];
  cars: CarP[];
  meters: MeterP[];
  things: Things;
  clock: number;
  nStoryCars: number;
};

/** cast */
const L = 'shopper2';      // Victor Lustig — flashy con man (brick suit, fedora)
const POIS = 'banker';     // Andre Poisson — the scrap-iron businessman

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf;
  const P: PersonP[] = [];
  const K: CarP[] = [], Mt: MeterP[] = [];
  const things: Things = {};
  const extra: string[] = [];
  let loc: Loc = 'taman';
  const bgp = (who: any, x: number, z: number, dir: 1 | -1, sp = 0.008): PersonP => ({who, p: [x + lf * sp * dir, 0, z], act: 'walk', expr: 'neutral', dir, bg: true});

  switch (s.name) {
    // ---------------------------------------------------------------- 01 hook (taman)
    case 'hook': {
      loc = 'taman';
      P.push(
        {who: L, p: [0, 0, 4.9], ...seq(lf, [[0, 'present', 'proud'], [W('hook', 'menjual'), 'point', 'smug']]), talk: true, gaze: 'cam'},
        {who: 'man', p: [1.9, 0, 4.3], ...seq(lf, [[0, 'idle', 'surprised'], [W('hook', 'kembali'), 'shrug', 'shock']]), gaze: [0, 1.2, 4.9]},
      );
      P.push(bgp('woman', -6.0, 2.6, 1));
      break;
    }

    // ---------------------------------------------------------------- 02 paris (taman)
    case 'paris': {
      loc = 'taman';
      P.push(
        {who: L, p: [-0.6, 0, 4.4], ...seq(lf, [[0, 'walk', 'neutral'], [40, 'idle', 'smug']]), dir: 1, gaze: [0, 7, -7.2]},
      );
      P.push(bgp('man', 5.2, 2.6, -1));
      break;
    }

    // ---------------------------------------------------------------- 03 news (kafe)
    case 'news': {
      loc = 'kafe';
      P.push(
        {who: L, p: [0, 0, 2.1], ...seq(lf, [[0, 'idle', 'neutral'], [W('news', 'membaca'), 'think', 'smug'], [W('news', 'mahal'), 'present', 'smug']]), gaze: [-0.16, 0.95, 0.3]},
      );
      P.push(bgp('oldman', -3.6, 1.3, 1));
      break;
    }

    // ---------------------------------------------------------------- 04 idea (kafe)
    case 'idea': {
      loc = 'kafe';
      P.push(
        {who: L, p: [0, 0, 2.1], ...seq(lf, [[0, 'think', 'smug'], [W('idea', 'rencana'), 'eureka', 'grin']]), gaze: 'cam'},
      );
      P.push(bgp('youngwoman', 3.6, 1.3, -1));
      break;
    }

    // ---------------------------------------------------------------- 05 forge (percetakan)
    case 'forge': {
      loc = 'percetakan';
      P.push(
        {who: L, p: [-2.2, 0, 2.0], ...seq(lf, [[0, 'think', 'smug'], [W('forge', 'mencetak'), 'present', 'smug'], [W('forge', 'menyewa'), 'proud', 'grin']]), gaze: [-2.35, 0.95, 0.12]},
        {who: 'mechanic', p: [0.7, 0, 1.4], act: 'idle', expr: 'neutral', gaze: [-2.35, 0.95, 0.12]},
      );
      break;
    }

    // ---------------------------------------------------------------- 06 invite (suite)
    case 'invite': {
      loc = 'suite';
      P.push(
        {who: L, p: [0, 0, 4.5], ...seq(lf, [[0, 'present', 'proud'], [W('invite', 'mengundang'), 'point', 'smug']]), talk: true, gaze: 'cam'},
        {who: 'man', p: [0.99, 0, 2.72], act: 'idle', expr: 'neutral', gaze: [0, 1.2, 4.5]},
        {who: 'banker', p: [-0.99, 0, 2.72], act: 'cross', expr: 'smug', gaze: [0, 1.2, 4.5]},
        {who: 'mechanic', p: [2.51, 0, 1.45], act: 'idle', expr: 'surprised', gaze: [0, 1.2, 4.5]},
        {who: 'rancher', p: [-2.51, 0, 1.45], act: 'idle', expr: 'neutral', gaze: [0, 1.2, 4.5]},
        {who: 'oldman', p: [0, 0, -3.05], act: 'cross', expr: 'worried', gaze: [0, 1.2, 4.5]},
      );
      break;
    }

    // ---------------------------------------------------------------- 07 pitch (suite)
    case 'pitch': {
      loc = 'suite';
      P.push(
        {who: L, p: [0.6, 0, 4.0], ...seq(lf, [[0, 'talk', 'smug'], [W('pitch', 'berbisik'), 'present', 'smug'], [W('pitch', 'membongkar'), 'point', 'grin']]), talk: true, gaze: 'cam'},
        {who: 'man', p: [0.99, 0, 2.72], ...seq(lf, [[0, 'idle', 'worried'], [W('pitch', 'membongkar'), 'shrug', 'surprised']]), gaze: [0.6, 1.2, 4.0]},
        {who: 'banker', p: [-0.99, 0, 2.72], act: 'cross', expr: 'smug', gaze: [0.6, 1.2, 4.0]},
        {who: 'mechanic', p: [2.51, 0, 1.45], act: 'idle', expr: 'surprised', gaze: [0.6, 1.2, 4.0]},
        {who: 'rancher', p: [-2.51, 0, 1.45], ...seq(lf, [[0, 'idle', 'neutral'], [W('pitch', 'membongkar'), 'present', 'surprised']]), gaze: [0.6, 1.2, 4.0]},
      );
      break;
    }

    // ---------------------------------------------------------------- 08 scrap (suite)
    case 'scrap': {
      loc = 'suite';
      P.push(
        {who: L, p: [0.40, 0, 4.0], ...seq(lf, [[0, 'present', 'smug'], [W('scrap', 'jual'), 'point', 'grin'], [W('scrap', 'penawar'), 'present', 'proud']]), talk: true, gaze: [-0.22, 0.9, -0.05]},
        {who: 'man', p: [0.99, 0, 2.72], act: 'idle', expr: 'surprised', gaze: [-0.22, 0.9, -0.05]},
        {who: 'banker', p: [-0.99, 0, 2.72], act: 'think', expr: 'smug', gaze: [-0.22, 0.9, -0.05]},
        {who: 'mechanic', p: [2.51, 0, 1.45], act: 'present', expr: 'grin', gaze: [0.40, 1.2, 4.0]},
        {who: 'rancher', p: [-2.51, 0, 1.45], act: 'idle', expr: 'neutral', gaze: [0.40, 1.2, 4.0]},
      );
      break;
    }

    // ---------------------------------------------------------------- 09 tour (bawah)
    case 'tour': {
      loc = 'bawah';
      P.push(
        {who: L, p: [-1.2, 0, 4.4], ...seq(lf, [[0, 'present', 'proud'], [W('tour', 'berkeliling'), 'point', 'grin']]), talk: true, gaze: [0, 10, -1.8]},
        {who: 'man', p: [0.6, 0, 3.6], act: 'idle', expr: 'surprised', gaze: [0, 11, -1.8]},
        {who: 'banker', p: [2.1, 0, 3.4], ...seq(lf, [[0, 'cross', 'neutral'], [W('tour', 'percaya'), 'present', 'happy']]), gaze: [0, 11, -1.8]},
        {who: 'mechanic', p: [-2.8, 0, 3.5], act: 'idle', expr: 'happy', gaze: [0, 11, -1.8]},
      );
      break;
    }

    // ---------------------------------------------------------------- 10 target (suite)
    case 'target': {
      loc = 'suite';
      P.push(
        {who: POIS, p: [0.5, 0, 4.0], ...seq(lf, [[0, 'present', 'neutral'], [W('target', 'cek'), 'present', 'happy'], [W('target', 'jutaan'), 'proud', 'grin']]), gaze: [-0.9, 1.2, 3.4]},
        {who: L, p: [-0.9, 0, 3.4], ...seq(lf, [[0, 'idle', 'smug'], [W('target', 'cek'), 'present', 'proud']]), gaze: [0.5, 1.2, 4.0]},
        {who: 'oldman', p: [2.6, 0, 2.0], act: 'idle', expr: 'neutral', gaze: [0.5, 1.2, 4.0]},
      );
      break;
    }

    // ---------------------------------------------------------------- 11 bribe (suite)
    case 'bribe': {
      loc = 'suite';
      P.push(
        {who: L, p: [0, 0, 4.2], ...seq(lf, [[0, 'present', 'smug'], [W('bribe', 'suap'), 'point', 'grin'], [W('bribe', 'tunai'), 'proud', 'smug']]), talk: true, gaze: 'cam'},
        {who: POIS, p: [1.4, 0, 3.0], ...seq(lf, [[0, 'idle', 'neutral'], [W('bribe', 'suap'), 'shrug', 'worried'], [W('bribe', 'tunai'), 'present', 'happy']]), gaze: [0, 1.2, 4.2]},
        {who: 'man', p: [-1.7, 0, 3.0], act: 'idle', expr: 'surprised', gaze: [0, 1.2, 4.2]},
      );
      break;
    }

    // ---------------------------------------------------------------- 12 flee (stasiun)
    case 'flee': {
      loc = 'stasiun';
      P.push(
        {who: L, p: [-2.2 + ease(cl((lf - W('flee', 'kabur')) / 40)) * 2.0, 0, 2.9], ...seq(lf, [[0, 'walk', 'worried'], [W('flee', 'kabur'), 'walk', 'smug']]), dir: 1, gaze: 'cam'},
        {who: 'man', p: [3.6, 0, 2.2], act: 'idle', expr: 'surprised', gaze: [0, 1.2, 2.9]},
      );
      P.push(bgp('mechanic', -7.5, 2.0, 1, 0.012));
      break;
    }

    // ---------------------------------------------------------------- 13 shame (kantor)
    case 'shame': {
      loc = 'kantor';
      P.push(
        {who: POIS, p: [0, 0, -0.85], sit: true, ...seq(lf, [[0, 'slump', 'shock'], [W('shame', 'malu'), 'slump', 'sad'], [W('shame', 'polisi'), 'tired', 'sad']]), look: -0.5, gaze: [-0.1, 0.85, 0.12]},
      );
      break;
    }

    // ---------------------------------------------------------------- 14 repeat (taman)
    case 'repeat': {
      loc = 'taman';
      P.push(
        {who: L, p: [0, 0, 4.9], ...seq(lf, [[0, 'present', 'smug'], [W('repeat', 'kedua'), 'wink', 'grin']]), talk: true, gaze: 'cam'},
        {who: 'man', p: [2.1, 0, 4.3], act: 'idle', expr: 'surprised', gaze: [0, 1.2, 4.9]},
      );
      P.push(bgp('woman', -7.0, 2.6, 1));
      break;
    }

    // ---------------------------------------------------------------- 15 bust (pelabuhan)
    case 'bust': {
      loc = 'pelabuhan';
      P.push(
        {who: L, p: [-1.4, 0, 3.5], ...seq(lf, [[0, 'lookSide', 'worried'], [W('bust', 'polisi'), 'walk', 'shock'], [W('bust', 'tertangkap'), 'walk', 'worried']]), dir: -1, gaze: 'cam'},
        {who: 'man', p: [1.2, 0, 3.0], ...seq(lf, [[0, 'cross', 'worried'], [W('bust', 'polisi'), 'point', 'angry']]), gaze: [-1.4, 1.2, 3.5]},
        {who: 'cop', p: [3.1, 0, 3.8], ...seq(lf, [[0, 'idle', 'neutral'], [W('bust', 'polisi'), 'point', 'angry']]), gaze: [-1.4, 1.2, 3.5]},
      );
      break;
    }

    // ---------------------------------------------------------------- 16 end (taman, golden)
    case 'end': {
      loc = 'taman';
      extra.push('golden');
      P.push(
        {who: L, p: [0, 0, 4.7], ...seq(lf, [[0, 'present', 'proud'], [W('end', 'dua'), 'wink', 'grin'], [W('end', 'cerita'), 'proud', 'smug']]), talk: true, gaze: 'cam'},
        {who: 'woman', p: [2.4, 0, 4.1], act: 'idle', expr: 'happy', gaze: [0, 1.2, 4.7]},
      );
      break;
    }
  }

  autoGaze(P, Mt);
  return {loc, people: P, carts: [], extra, cars: K, meters: Mt, things, clock: 10 + f / 30 / 60, nStoryCars: K.length};
}
