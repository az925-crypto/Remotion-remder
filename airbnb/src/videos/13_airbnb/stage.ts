// Staging for 13_airbnb — 16 beats across 7 user GLB locations.
// Story flow: apartment = hook/start/flop/debt/cash · boardroom = reject · campaign = idea/doubt ·
// supermarket = craft · cerealfloor = glue/price · newsroom = boom · yc = pitch/turn/quote/end.
// Blocking rule (checkers): the beat's SUBJECT is the frontmost (largest z, camera sits on +z and looks
// -z); every background walker / extra stands BEHIND it (smaller z) and laterally clear of the camera
// axis, so no one is ever between the camera and the subject.
import {TOTAL, shotAt, W, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {type PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};

export type Loc = 'apartment' | 'boardroom' | 'supermarket' | 'cerealfloor' | 'campaign' | 'newsroom' | 'yc';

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
  /** seconds since the current beat started */
  shotT: number;
};

/** cast — the three founders + Paul Graham */
const B = 'youngman';    // Brian Chesky
const J = 'man';         // Joe Gebbia
const N = 'shopper2';    // Nathan Blecharczyk
const PG = 'goldman';    // Paul Graham

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf;
  const P: PersonP[] = [];
  const K: CarP[] = [], Mt: MeterP[] = [];
  const things: Things = {};
  const extra: string[] = [];
  let loc: Loc = 'apartment';
  /** stationary background extra, always placed BEHIND the beat subject (smaller z) */
  const bgp = (who: any, x: number, z: number, dir: 1 | -1 = 1): PersonP => ({who, p: [x, 0, z], act: 'idle', expr: 'neutral', dir, bg: true});

  switch (s.name) {
    // ---------------------------------------------------------------- 01 hook (apartment)
    case 'hook': {
      loc = 'apartment';
      extra.push('laptopChart', 'heroBox');
      P.push({who: B, p: [-1.4, 0, -0.5], ...seq(lf, [[0, 'idle', 'worried'], [W('hook', 'sereal'), 'present', 'surprised'], [W('hook', 'dolar'), 'shrug', 'worried']]), gaze: [1.05, 1.0, -2.5]});
      break;
    }

    // ---------------------------------------------------------------- 02 start (apartment)
    case 'start': {
      loc = 'apartment';
      extra.push('laptopAirbed');
      P.push(
        {who: B, p: [-2.3, 0, -1.2], ...seq(lf, [[0, 'present', 'happy'], [W('start', 'Nathan'), 'cheer', 'grin']]), gaze: [1.2, 0.6, -1.0]},
        {who: J, p: [-1.3, 0, -1.0], act: 'present', expr: 'happy', talk: true, gaze: 'cam'},
        {who: N, p: [-0.3, 0, -1.2], ...seq(lf, [[0, 'idle', 'happy'], [W('start', 'kasur'), 'present', 'proud']]), gaze: [-1.35, 0.4, 0.35]},
      );
      break;
    }

    // ---------------------------------------------------------------- 03 flop (apartment)
    case 'flop': {
      loc = 'apartment';
      extra.push('screen0');
      P.push(
        {who: B, p: [-2.3, 0, 0.4], ...seq(lf, [[0, 'idle', 'worried'], [W('flop', 'kosong'), 'slump', 'sad']]), gaze: [1.0, 1.0, -1.9]},
        {who: J, p: [-3.4, 0, 0.6], act: 'slump', expr: 'sad', gaze: [1.0, 1.0, -1.9]},
      );
      P.push(bgp('woman', 3.0, -3.4, -1));
      P.push(bgp('oldman', 4.2, -3.4, -1));
      break;
    }

    // ---------------------------------------------------------------- 04 debt (apartment)
    case 'debt': {
      loc = 'apartment';
      extra.push('bills', 'meter');
      P.push({who: B, p: [-0.9, 0, -0.9], ...seq(lf, [[0, 'slump', 'tired'], [W('debt', 'menumpuk'), 'slump', 'sad'], [W('debt', 'dolar'), 'shrug', 'worried']]), gaze: [1.7, 0.9, -2.45]});
      P.push(bgp('youngwoman', -3.2, -1.4, 1));
      break;
    }

    // ---------------------------------------------------------------- 05 reject (boardroom)
    case 'reject': {
      loc = 'boardroom';
      extra.push('papers');
      // investors on the left, the two founders on the right — never in the same camera line
      P.push(
        {who: 'banker', p: [-2.7, 0, -0.7], ...seq(lf, [[0, 'cross', 'smug'], [W('reject', 'menolak'), 'cross', 'smug']]), gaze: [-2.7, 1.2, 1.2]},
        {who: 'magee', p: [-1.6, 0, -0.9], ...seq(lf, [[0, 'cross', 'smug'], [W('reject', 'menolak'), 'point', 'smug']]), gaze: [-1.6, 1.2, 1.2]},
        {who: 'preacher', p: [-0.5, 0, -0.7], act: 'cross', expr: 'smug', gaze: [-0.5, 1.2, 1.2]},
        {who: B, p: [3.0, 0, 1.1], ...seq(lf, [[0, 'present', 'worried'], [W('reject', 'menolak'), 'slump', 'sad']]), gaze: [-1.6, 1.2, -0.8]},
        {who: J, p: [3.9, 0, 1.0], act: 'slump', expr: 'sad', gaze: [-1.6, 1.2, -0.8]},
      );
      break;
    }

    // ---------------------------------------------------------------- 06 idea (campaign)
    case 'idea': {
      loc = 'campaign';
      extra.push('eureka');
      P.push(
        {who: B, p: [-1.2, 0, 1.5], ...seq(lf, [[0, 'think', 'worried'], [W('idea', 'peluang'), 'eureka', 'surprised']]), gaze: 'cam'},
        {who: J, p: [0.7, 0, 1.7], ...seq(lf, [[0, 'idle', 'worried'], [W('idea', 'peluang'), 'cheer', 'surprised']]), gaze: [-1.2, 1.3, 1.5]},
      );
      P.push(bgp('shopper', -4.6, -1.8, 1));
      P.push(bgp('woman', 4.6, -1.8, -1));
      break;
    }

    // ---------------------------------------------------------------- 07 craft (supermarket)
    case 'craft': {
      loc = 'supermarket';
      extra.push('trolley', 'design');
      P.push(
        {who: B, p: [-1.8, 0, -0.1], ...seq(lf, [[0, 'idle', 'happy'], [W('craft', 'sereal'), 'present', 'happy'], [W('craft', 'mendesain'), 'present', 'proud']]), gaze: [-0.6, 0.9, 0.5]},
        {who: J, p: [0.7, 0, -0.7], ...seq(lf, [[0, 'idle', 'happy'], [W('craft', 'mendesain'), 'present', 'happy']]), gaze: [1.9, 1.3, -0.4]},
      );
      break;
    }

    // ---------------------------------------------------------------- 08 glue (cerealfloor)
    case 'glue': {
      loc = 'cerealfloor';
      extra.push('glueBox');
      P.push(
        {who: B, p: [-1.7, 0, -0.5], sit: true, ...seq(lf, [[0, 'idle', 'tired'], [W('glue', 'melipat'), 'present', 'happy'], [W('glue', 'lem'), 'present', 'grin']]), gaze: [-0.9, 0.6, -0.2]},
        {who: J, p: [0.2, 0, -1.1], sit: true, act: 'present', expr: 'happy', gaze: [1.5, 0.6, -1.4]},
        {who: N, p: [1.4, 0, -0.1], sit: true, act: 'present', expr: 'happy', gaze: [1.5, 0.6, -1.4]},
      );
      break;
    }

    // ---------------------------------------------------------------- 09 price (cerealfloor, hero close-up)
    case 'price': {
      loc = 'cerealfloor';
      extra.push('price');
      break;
    }

    // ---------------------------------------------------------------- 10 doubt (campaign)
    case 'doubt': {
      loc = 'campaign';
      extra.push('box');
      P.push(
        {who: B, p: [0, 0, 0.45], ...seq(lf, [[0, 'present', 'happy'], [W('doubt', 'membeli'), 'shrug', 'worried']]), gaze: [0, 1.3, -0.4]},
        {who: 'woman', p: [2.6, 0, 1.0], ...seq(lf, [[0, 'idle', 'neutral'], [W('doubt', 'membeli'), 'point', 'smug']]), gaze: [0, 1.3, -0.4]},
        {who: 'oldman', p: [-2.6, 0, 1.0], ...seq(lf, [[0, 'idle', 'neutral'], [W('doubt', 'mewah'), 'point', 'smug']]), gaze: [0, 1.3, -0.4]},
        {who: 'youngwoman', p: [3.4, 0, 1.0], act: 'idle', expr: 'surprised', gaze: [0, 1.3, -0.4]},
      );
      break;
    }

    // ---------------------------------------------------------------- 11 boom (newsroom)
    case 'boom': {
      loc = 'newsroom';
      extra.push('news', 'flash');
      P.push({who: B, p: [1.2, 0, 0.6], ...seq(lf, [[0, 'present', 'proud'], [W('boom', 'heboh'), 'present', 'happy'], [W('boom', 'Ratusan'), 'cheer', 'grin']]), talk: true, gaze: 'cam'});
      for (let i = 0; i < 6; i++) P.push(bgp(['woman', 'oldman', 'youngwoman', 'kid', 'grandma', 'rancher'][i] as any, -3.4 + i * 1.35, -2.6, 1));
      break;
    }

    // ---------------------------------------------------------------- 12 cash (apartment)
    case 'cash': {
      loc = 'apartment';
      extra.push('cash', 'lunas');
      P.push(
        {who: B, p: [-1.2, 0, -1.0], ...seq(lf, [[0, 'present', 'happy'], [W('cash', 'mengumpulkan'), 'cheer', 'grin'], [W('cash', 'utang'), 'present', 'happy']]), talk: true, gaze: 'cam'},
        {who: J, p: [-2.4, 0, -0.8], act: 'cheer', expr: 'grin', gaze: 'cam'},
        {who: N, p: [-3.4, 0, -0.4], act: 'present', expr: 'happy', gaze: 'cam'},
      );
      break;
    }

    // ---------------------------------------------------------------- 13 pitch (yc)
    case 'pitch': {
      loc = 'yc';
      P.push(
        {who: B, p: [-3.4, 0, 0.5], ...seq(lf, [[0, 'present', 'worried'], [W('pitch', 'keajaiban'), 'present', 'neutral']]), gaze: [1.2, 1.2, -1.1]},
        {who: J, p: [-2.3, 0, 0.55], act: 'idle', expr: 'worried', gaze: [1.2, 1.2, -1.1]},
        {who: N, p: [-1.2, 0, 0.5], act: 'idle', expr: 'worried', gaze: [1.2, 1.2, -1.1]},
        {who: PG, p: [1.2, 0, -1.1], ...seq(lf, [[0, 'cross', 'smug'], [W('pitch', 'Graham'), 'think', 'smug']]), talk: true, gaze: 'cam'},
      );
      break;
    }

    // ---------------------------------------------------------------- 14 turn (yc)
    case 'turn': {
      loc = 'yc';
      extra.push('boxTable');
      P.push(
        {who: B, p: [-1.6, 0, 0.8], ...seq(lf, [[0, 'present', 'happy'], [W('turn', 'meja'), 'push', 'happy']]), gaze: [0.15, 1.0, -0.05]},
        {who: PG, p: [0.35, 0, -1.0], ...seq(lf, [[0, 'idle', 'worried'], [W('turn', 'yakin'), 'think', 'surprised'], [W('turn', 'terbuka'), 'present', 'shock']]), gaze: [0.05, 0.95, -0.05]},
      );
      break;
    }

    // ---------------------------------------------------------------- 15 quote (yc)
    case 'quote': {
      loc = 'yc';
      extra.push('cheque', 'coins', 'logo');
      P.push(
        {who: PG, p: [0, 0, -0.9], ...seq(lf, [[0, 'present', 'happy'], [W('quote', 'sanggup'), 'cheer', 'grin'], [W('quote', 'menyetujui'), 'present', 'happy']]), talk: true, gaze: 'cam'},
        {who: B, p: [2.2, 0, 0.5], act: 'cheer', expr: 'grin', gaze: 'cam'},
        {who: J, p: [3.2, 0, 0.55], act: 'cheer', expr: 'happy', gaze: 'cam'},
        {who: N, p: [1.8, 0, 0.4], act: 'present', expr: 'happy', gaze: 'cam'},
      );
      break;
    }

    // ---------------------------------------------------------------- 16 end (yc, world map finale)
    case 'end': {
      loc = 'yc';
      extra.push('dots');
      P.push(
        {who: B, p: [0.8, 0, 0.2], ...seq(lf, [[0, 'present', 'proud'], [W('end', 'miliar'), 'cheer', 'grin']]), gaze: 'cam'},
        {who: J, p: [0, 0, 0.3], act: 'present', expr: 'happy', gaze: 'cam'},
        {who: N, p: [-0.8, 0, 0.2], act: 'present', expr: 'happy', gaze: 'cam'},
      );
      break;
    }
  }

  autoGaze(P, Mt);
  return {loc, people: P, carts: [] as CartP[], extra, cars: K, meters: Mt, things, clock: 10 + f / 30 / 60, nStoryCars: K.length, shotT: lf / 30};
}
