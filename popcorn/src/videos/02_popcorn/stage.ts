// Staging for 02_popcorn: RIALTO cinema (x = -31..-25.4, center -28.2, facade z = 4.12, sidewalk z = 4.25..8.3).
import {TOTAL, shotAt, W, cl, ease, pop, type V3} from '../../engine/core/clock';
import {autoGaze, carOn} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};

export type PopCartP = {p: V3; ry?: number; sc?: number};
export type PopBagP = {p: V3; sc?: number; ry?: number};
export type SignP = {p: V3; l1: string; l2?: string; bg?: string; fg?: string; bd?: string; ry?: number; sc?: number};
export type CoinBurstP = {p: V3; n: number; t: number};
export type RialtoP = {carpet: boolean; ropes?: boolean; velvetChair: boolean; noPopcornSign: boolean; dimMarquee: boolean};

export type Stage = {
  people: PersonP[];
  carts: CartP[];
  extra: string[];
  cars: CarP[];
  meters: MeterP[];
  things: Things;
  clock: number;
  nStoryCars: number;
  rialto: RialtoP;
  popCarts: PopCartP[];
  bags: PopBagP[];
  signs: SignP[];
  crashPaper?: {p: V3; t: number; ry?: number};
  goldCoins: CoinBurstP[];
};

const CX = -28.2; // RIALTO center

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf;
  const P: PersonP[] = [];
  const K: CarP[] = [];
  const Mt: MeterP[] = [];
  const things: Things = {};
  const popCarts: PopCartP[] = [];
  const bags: PopBagP[] = [];
  const signs: SignP[] = [];
  const goldCoins: CoinBurstP[] = [];
  let crashPaper: Stage['crashPaper'];
  const rialto: RialtoP = {carpet: true, ropes: true, velvetChair: false, noPopcornSign: false, dimMarquee: false};

  // Classic 1930s parked cars kept outside the RIALTO camera corridor (-31..-20) so cameras never clip them
  K.push(
    {p: [-35.2, 0, 9.45], ry: Math.PI, col: '#2f4f6a'},
    {p: [-16.2, 0, 9.45], ry: Math.PI, col: '#a8443a'},
  );
  // One slow passing car on the far lane during lively street beats
  if (['hook', 'street', 'expand', 'turn', 'end'].includes(s.name)) {
    K.push(carOn([[0, -44, 14.4], [180, -8, 14.4]], lf % 180, '#3f6a4a', 0, '#241726'));
  }

  switch (s.name) {
    case 'hook': {
      rialto.noPopcornSign = true;
      popCarts.push({p: [CX + 3.2, 0, 6.2], ry: -0.25, sc: 1});
      P.push(
        {who: 'banker', p: [CX - 0.1, 0, 5.4], ...seq(lf, [[0, 'point', 'angry'], [W('hook', 'sampai'), 'cross', 'smug']]), gaze: [CX + 2.0, 1.2, 6.0]},
        {who: 'paperboy', p: [CX + 2.1, 0, 6.1], ...seq(lf, [[0, 'shrug', 'worried'], [W('hook', 'camilan'), 'present', 'happy']]), gaze: [CX - 0.1, 1.2, 5.4]},
        {who: 'shopper', p: [CX - 1.5, 0, 6.0], act: 'idle', expr: 'surprised', gaze: [CX - 0.1, 1.2, 5.4]},
      );
      bags.push({p: [CX + 2.65, 0.92, 6.35], sc: 1.15});
      goldCoins.push({p: [CX + 3.2, 2.05, 6.2], n: 3, t: lf / 30});
      break;
    }

    case 'fancy': {
      rialto.velvetChair = true;
      rialto.noPopcornSign = true;
      P.push(
        {who: 'banker', p: [CX, 0, 5.3], ...seq(lf, [[0, 'proud', 'smug'], [35, 'present', 'proud']]), gaze: 'cam'},
        {who: 'shopper2', p: [CX - 1.35, 0, 6.2], act: 'idle', expr: 'happy', gaze: [CX, 1.2, 5.3]},
        {who: 'youngwoman', p: [CX + 1.3, 0, 6.3], act: 'idle', expr: 'happy', gaze: [CX, 1.2, 5.3]},
      );
      break;
    }

    case 'carpet': {
      rialto.velvetChair = true;
      rialto.noPopcornSign = true;
      P.push(
        {who: 'banker', p: [CX - 0.2, 0, 5.2], ...seq(lf, [[0, 'present', 'proud'], [W('carpet', 'tanda'), 'point', 'smug']]), gaze: [CX + 1.55, 1.0, 5.35]},
      );
      break;
    }

    case 'mock': {
      rialto.noPopcornSign = true;
      P.push(
        {who: 'banker', p: [CX - 0.4, 0, 5.5], ...seq(lf, [[0, 'talk', 'rage'], [W('mock', 'kotor'), 'point', 'angry']]), talk: lf < W('mock', 'bentak'), gaze: [CX + 1.2, 1.2, 6.0]},
        {who: 'man', p: [CX + 1.1, 0, 6.1], ...seq(lf, [[0, 'shrug', 'worried'], [35, 'slump', 'sad']]), gaze: [CX - 0.4, 1.2, 5.5]},
        {who: 'shopper', p: [CX + 2.2, 0, 6.2], act: 'idle', expr: 'surprised', gaze: [CX - 0.4, 1.2, 5.5]},
      );
      bags.push({p: [CX + 1.55, 0.02, 6.2], sc: 1.0});
      break;
    }

    case 'street': {
      rialto.noPopcornSign = true;
      popCarts.push({p: [CX + 3.4, 0, 6.0], ry: -0.15, sc: 1});
      P.push(
        {who: 'paperboy', p: [CX + 2.2, 0, 5.9], ...seq(lf, [[0, 'wave', 'grin'], [35, 'present', 'happy']]), talk: true, gaze: [CX + 4.8, 1.1, 6.2]},
        {who: 'shopper', p: [CX + 4.8, 0, 6.1], act: 'bounce', expr: 'happy', gaze: [CX + 3.4, 1.1, 6.0]},
        {who: 'kid', p: [CX + 5.7, 0, 6.3], act: 'cheer', expr: 'grin', gaze: [CX + 3.4, 1.1, 6.0]},
        {who: 'banker', p: [CX - 0.4, 0, 5.2], act: 'cross', expr: 'angry', gaze: [CX + 3.4, 1.1, 6.0]},
      );
      bags.push({p: [CX + 3.85, 0.92, 6.15], sc: 1.1});
      break;
    }

    case 'sneak': {
      rialto.noPopcornSign = true;
      popCarts.push({p: [CX + 3.6, 0, 6.0], ry: -0.15, sc: 1});
      const walkU = ease(cl((lf - W('sneak', 'lalu')) / 50));
      const manX = CX + 2.3 - walkU * 1.5;
      const shopX = CX + 0.9 - walkU * 1.5;
      P.push(
        {who: 'paperboy', p: [CX + 4.7, 0, 6.0], act: 'wink', expr: 'smirk', gaze: [manX, 1.1, 6.3]},
        {who: 'man', p: [manX, 0, 6.3], ...seq(lf, [[0, 'lookSide', 'smirk'], [W('sneak', 'lalu'), 'walk', 'wink']]), dir: -1, gaze: [CX - 1.5, 1.2, 5.2]},
        {who: 'shopper', p: [shopX, 0, 5.6], ...seq(lf, [[0, 'idle', 'smirk'], [W('sneak', 'lalu'), 'walk', 'happy']]), dir: -1, gaze: [CX - 1.5, 1.2, 5.2]},
        {who: 'banker', p: [CX - 1.8, 0, 5.2], act: 'lookSide', expr: 'neutral', dir: -1},
      );
      goldCoins.push({p: [CX + 3.6, 1.85, 6.0], n: 3, t: lf / 30});
      bags.push({p: [manX - 0.25, 0.85, 6.32], sc: 0.95});
      break;
    }

    case 'braden': {
      rialto.noPopcornSign = true;
      rialto.ropes = false;
      const u = ease(cl(lf / 55));
      const wx = CX + 2.6 - u * 1.6;
      P.push(
        {who: 'woman', p: [wx, 0, 5.6], ...seq(lf, [[0, 'walk', 'proud'], [52, 'idle', 'happy']]), dir: -1, gaze: [CX - 0.4, 1.2, 5.4]},
        {who: 'banker', p: [CX - 0.5, 0, 5.4], ...seq(lf, [[0, 'cross', 'neutral'], [50, 'idle', 'surprised']]), gaze: [wx, 1.2, 5.6]},
      );
      break;
    }

    case 'pitch': {
      rialto.noPopcornSign = true;
      rialto.ropes = false;
      P.push(
        {who: 'woman', p: [CX + 0.9, 0, 5.6], ...seq(lf, [[0, 'talk', 'happy'], [W('pitch', 'popcorn'), 'present', 'proud']]), talk: true, gaze: [CX - 0.5, 1.2, 5.4]},
        {who: 'banker', p: [CX - 0.5, 0, 5.4], ...seq(lf, [[0, 'cross', 'smug'], [W('pitch', 'lobi'), 'think', 'surprised']]), gaze: [CX + 0.9, 1.2, 5.6]},
      );
      things.bulb = {p: [CX + 0.9, 2.05, 5.6], k: ease(cl((lf - 15) / 14))};
      popCarts.push({p: [CX + 2.6, 0, 5.5], ry: -0.35, sc: ease(cl((lf - W('pitch', 'membuka')) / 18)) * 0.88});
      break;
    }

    case 'laugh': {
      P.push(
        {who: 'banker', p: [CX - 0.5, 0, 5.4], ...seq(lf, [[0, 'bounce', 'grin'], [W('laugh', 'tapi'), 'shrug', 'smirk'], [W('laugh', 'setuju'), 'wink', 'smug']]), gaze: [CX + 0.9, 1.2, 5.6]},
        {who: 'woman', p: [CX + 0.9, 0, 5.6], ...seq(lf, [[0, 'idle', 'neutral'], [W('laugh', 'setuju'), 'cheer', 'happy']]), gaze: [CX - 0.5, 1.2, 5.4]},
      );
      popCarts.push({p: [CX + 2.5, 0, 5.5], ry: -0.3, sc: 0.92});
      break;
    }

    case 'expand': {
      // 1 -> 2 -> 3 -> 4 popcorn stands popping up along the sidewalk!
      const s1 = pop(cl(lf / 14));
      const s2 = pop(cl((lf - W('expand', 'berkembang')) / 14));
      const s3 = pop(cl((lf - W('expand', 'menjadi')) / 14));
      const s4 = pop(cl((lf - W('expand', 'empat')) / 14));
      popCarts.push(
        {p: [CX - 1.2, 0, 5.6], ry: 0.1, sc: s1},
        {p: [CX + 1.2, 0, 5.6], ry: -0.1, sc: s2},
        {p: [CX + 3.6, 0, 5.6], ry: -0.1, sc: s3},
        {p: [CX + 6.0, 0, 5.6], ry: -0.15, sc: s4},
      );
      P.push(
        {who: 'woman', p: [CX + 0.0, 0, 6.4], ...seq(lf, [[0, 'proud', 'happy'], [W('expand', 'empat'), 'cheer', 'grin']]), gaze: 'cam'},
        {who: 'shopper', p: [CX - 2.3, 0, 6.3], act: 'bounce', expr: 'happy', gaze: [CX - 1.2, 1.1, 5.6]},
        {who: 'kid', p: [CX + 2.4, 0, 6.4], act: 'cheer', expr: 'grin', gaze: [CX + 1.2, 1.1, 5.6]},
        {who: 'youngwoman', p: [CX + 4.8, 0, 6.4], act: 'wave', expr: 'happy', gaze: [CX + 3.6, 1.1, 5.6]},
      );
      goldCoins.push(
        {p: [CX - 1.2, 2.05, 5.6], n: 3, t: lf / 30},
        {p: [CX + 1.2, 2.05, 5.6], n: 3, t: lf / 30 + 0.4},
      );
      break;
    }

    case 'crash': {
      rialto.dimMarquee = true;
      const walkAway = ease(cl((lf - W('crash', 'penonton')) / 50));
      P.push(
        {who: 'banker', p: [CX - 0.3, 0, 5.4], ...seq(lf, [[0, 'slump', 'shock'], [W('crash', 'penonton'), 'slump', 'sad']]), gaze: [CX + 1.5, 1.1, 6.3]},
        {who: 'shopper2', p: [CX + 1.0 + walkAway * 1.3, 0, 6.2], ...seq(lf, [[0, 'tired', 'worried'], [W('crash', 'penonton'), 'tiredWalk', 'sad']]), dir: 1},
        {who: 'man', p: [CX - 1.6 - walkAway * 1.8, 0, 6.3], ...seq(lf, [[0, 'slump', 'sad'], [W('crash', 'berhenti'), 'tiredWalk', 'sad']]), dir: -1},
      );
      crashPaper = {p: [CX + 0.1, 1.55, 6.6], t: cl(lf / 22), ry: 0.15};
      signs.push({p: [CX + 1.7, 0, 5.2], l1: 'TIKET 50¢', l2: 'SEPI...', bg: '#3a3a48', fg: '#e8dfc8', bd: '#8a3a3a', ry: -0.2});
      break;
    }

    case 'empty': {
      rialto.dimMarquee = true;
      rialto.carpet = false;
      const c1 = pop(cl(lf / 12));
      const c2 = pop(cl((lf - W('empty', 'dua')) / 12));
      const c3 = pop(cl((lf - W('empty', 'puluhan')) / 12));
      signs.push(
        {p: [CX, 0, 5.2], l1: 'TUTUP', l2: 'BANGKRUT', bg: '#2c222a', fg: '#f6d86c', bd: '#c82820', sc: c1},
        {p: [CX + 4.8, 0, 5.2], l1: 'TUTUP', l2: 'CLOSED', bg: '#2c222a', fg: '#f6d86c', bd: '#c82820', sc: c2},
        {p: [CX + 9.4, 0, 5.2], l1: 'DIJUAL', l2: 'BANGKRUT', bg: '#2c222a', fg: '#f6d86c', bd: '#c82820', sc: c3},
      );
      P.push(
        {who: 'banker', p: [CX - 1.6, 0, 5.8], act: 'slump', expr: 'sad', gaze: [CX, 1.2, 5.2]},
        {who: 'preacher', p: [CX + 3.85, 0, 5.9], act: 'slump', expr: 'worried', gaze: [CX + 4.8, 1.2, 5.2]},
      );
      break;
    }

    case 'turn': {
      rialto.ropes = false;
      popCarts.push({p: [CX, 0, 5.7], ry: 0, sc: 1.08});
      P.push(
        {who: 'woman', p: [CX - 1.25, 0, 5.8], ...seq(lf, [[0, 'present', 'happy'], [W('turn', 'popcorn'), 'eureka', 'grin']]), gaze: [CX, 1.2, 5.7]},
        {who: 'kid', p: [CX + 1.2, 0, 6.0], act: 'bounce', expr: 'grin', gaze: [CX, 1.2, 5.7]},
        {who: 'grandma', p: [CX + 2.3, 0, 6.1], act: 'wave', expr: 'happy', gaze: [CX, 1.2, 5.7]},
        {who: 'shopper', p: [CX - 2.4, 0, 6.1], act: 'idle', expr: 'happy', gaze: [CX, 1.2, 5.7]},
      );
      bags.push(
        {p: [CX + 0.5, 0.93, 5.9], sc: 1.2},
        {p: [CX - 0.5, 0.93, 5.9], sc: 1.2},
      );
      goldCoins.push({p: [CX, 2.15, 5.7], n: 4, t: lf / 30});
      break;
    }

    case 'dallas': {
      rialto.ropes = false;
      // Left side (RIALTO, CX): 80 theaters with popcorn -> lively!
      // Right side (CX + 6.4): 5 luxury theaters without popcorn -> stern banker alone!
      popCarts.push(
        {p: [CX - 0.8, 0, 5.6], ry: 0.1, sc: 1.05},
        {p: [CX + 1.0, 0, 5.6], ry: -0.1, sc: 1.05},
      );
      signs.push(
        {p: [CX + 0.1, 0, 4.7], l1: '80 BIOSKOP', l2: '+ POPCORN', bg: '#27493f', fg: '#fbf3e0', bd: '#f2c23a'},
        {p: [CX + 6.4, 0, 4.7], l1: '5 MEWAH', l2: 'NO POPCORN', bg: '#5a222a', fg: '#fbf3e0', bd: '#e5b23a'},
      );
      P.push(
        {who: 'woman', p: [CX + 0.1, 0, 6.5], act: 'present', expr: 'happy', gaze: 'cam'},
        {who: 'shopper', p: [CX - 1.9, 0, 6.4], act: 'cheer', expr: 'grin', gaze: [CX - 0.8, 1.2, 5.6]},
        {who: 'kid', p: [CX + 2.0, 0, 6.4], act: 'bounce', expr: 'grin', gaze: [CX + 1.0, 1.2, 5.6]},
        {who: 'banker', p: [CX + 6.4, 0, 5.8], act: 'cross', expr: 'smug', gaze: 'cam'},
      );
      break;
    }

    case 'karma': {
      rialto.ropes = false;
      // Continuous staging with [dallas]! Left side booms with gold, right side crashes into shock!
      popCarts.push(
        {p: [CX - 0.8, 0, 5.6], ry: 0.1, sc: 1.05},
        {p: [CX + 1.0, 0, 5.6], ry: -0.1, sc: 1.05},
      );
      signs.push(
        {p: [CX + 0.1, 0, 4.7], l1: 'UNTUNG', l2: 'BESAR! $$$', bg: '#27493f', fg: '#f6d86c', bd: '#f2c23a'},
        {p: [CX + 6.4, 0, 4.7], l1: 'RUGI!', l2: 'SEPI TOTAL', bg: '#3a1a22', fg: '#ff8a7a', bd: '#c82820'},
      );
      P.push(
        {who: 'woman', p: [CX + 0.1, 0, 6.4], act: 'cheer', expr: 'grin', gaze: 'cam'},
        {who: 'shopper', p: [CX - 1.55, 0, 6.3], act: 'bounce', expr: 'happy', gaze: [CX + 0.1, 1.2, 6.4]},
        {who: 'kid', p: [CX + 1.65, 0, 6.3], act: 'cheer', expr: 'grin', gaze: [CX + 0.1, 1.2, 6.4]},
        {who: 'banker', p: [CX + 6.4, 0, 5.8], ...seq(lf, [[0, 'slump', 'shock'], [W('karma', 'merugi'), 'slump', 'sad']]), gaze: 'cam'},
      );
      goldCoins.push(
        {p: [CX - 0.8, 2.1, 5.6], n: 5, t: lf / 30},
        {p: [CX + 1.0, 2.1, 5.6], n: 5, t: lf / 30 + 0.3},
      );
      break;
    }

    case 'end': {
      rialto.ropes = false;
      // Triumphant finale: Hero Popcorn Cart center-stage on RIALTO's red carpet!
      popCarts.push({p: [CX, 0, 5.75], ry: 0, sc: 1.12});
      signs.push({p: [CX + 1.75, 0, 5.25], l1: 'POPCORN', l2: '5¢ · LARIS!', bg: '#b82a24', fg: '#fbf3e0', bd: '#f2c23a', ry: -0.25});
      P.push(
        {who: 'woman', p: [CX - 1.25, 0, 6.0], ...seq(lf, [[0, 'present', 'proud'], [W('end', 'uang'), 'wink', 'grin']]), gaze: 'cam'},
        {who: 'paperboy', p: [CX + 1.25, 0, 6.1], ...seq(lf, [[0, 'wave', 'happy'], [W('end', 'uang'), 'cheer', 'grin']]), gaze: 'cam'},
        {who: 'shopper', p: [CX - 2.35, 0, 6.3], act: 'cheer', expr: 'happy', gaze: [CX, 1.2, 5.75]},
      );
      goldCoins.push({p: [CX, 2.2, 5.75], n: 6, t: lf / 30});
      break;
    }
  }

  autoGaze(P, Mt);
  return {
    people: P,
    carts: [],
    extra: [],
    cars: K,
    meters: Mt,
    things,
    clock: 14 + f / 30 / 60,
    nStoryCars: K.length,
    rialto,
    popCarts,
    bags,
    signs,
    crashPaper,
    goldCoins,
  };
}
