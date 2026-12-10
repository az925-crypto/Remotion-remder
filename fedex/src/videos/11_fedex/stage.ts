// Staging for 11_fedex — one modular 3D diorama per beat (loc). Story files use LOCAL diorama coordinates; the sets are
// rendered inside their own `<group position={[LOC_CX[loc],0,0]}>`, so every staged person (and gaze target) is shifted
// by the same offset at the end. Fred Smith = 'goldman' (fedora + glasses, the founder).
import {cl, ease, shotAt, TOTAL, W, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {HOOK, OFFICE, AIRFIELD, INVOICE, BANK, BOARDROOM, VEGAS, CASINO, CASINO_EXIT, RUNWAY_M, CARGO, WORLD, RUNWAY_S, LOC_CX, type Loc} from './layout';
export {TOTAL, shotAt};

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
};

const FRED = 'goldman';

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf;
  const P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [], things: Things = {};
  let loc: Loc = 'office';
  const bgp = (who: any, x: number, z: number, dir: 1 | -1, sp = 0.02): PersonP => ({who, p: [x + lf * sp * dir, 0, z], act: 'walk', expr: 'neutral', dir, bg: true});

  switch (s.name) {
    // 1 ── hook: split teaser (dark cargo runway · green-neon blackjack table with the $5,000 case)
    case 'hook': {
      loc = 'hook';
      P.push(
        {who: FRED, p: [HOOK.fred[0], 0, HOOK.fred[2]], ...seq(lf, [[0, 'present', 'smug'], [W('hook', 'kasino'), 'wink', 'smug']]), gaze: 'cam'},
        {who: 'banker', p: [HOOK.dealer[0], 0, HOOK.dealer[2]], act: 'idle', expr: 'fake', gaze: [HOOK.fred[0], 1.2, HOOK.fred[2]]},
      );
      P.push(bgp('mechanic', -13.0, 6.4, 1, 0.015));
      break;
    }

    // 2 ── dream: 1973 office, Fred presents the US route map
    case 'dream': {
      loc = 'office';
      P.push(
        {who: FRED, p: [OFFICE.fred[0], 0, OFFICE.fred[2]], ...seq(lf, [[0, 'present', 'proud'], [W('dream', 'membangun'), 'point', 'happy']]), gaze: [OFFICE.map[0], OFFICE.map[1], OFFICE.map[2]]},
        {who: 'man', p: [OFFICE.fred[0] + 1.9, 0, OFFICE.fred[2] + 0.4], act: 'idle', expr: 'happy', gaze: [OFFICE.fred[0], 1.2, OFFICE.fred[2]]},
      );
      break;
    }

    // 3 ── fleet: bright apron, cargo planes + couriers carrying parcels
    case 'fleet': {
      loc = 'airfield';
      P.push(
        {who: FRED, p: [AIRFIELD.fred[0], 0, AIRFIELD.fred[2]], ...seq(lf, [[0, 'present', 'proud'], [W('fleet', 'paket'), 'flex', 'grin']]), gaze: 'cam'},
        {who: 'man', p: [AIRFIELD.courierL[0], 0, AIRFIELD.courierL[2]], act: 'walk', expr: 'happy', dir: 1, gaze: [AIRFIELD.van[0], 1.0, AIRFIELD.van[2]]},
        {who: 'paperboy', p: [AIRFIELD.courierR[0], 0, AIRFIELD.courierR[2]], ...seq(lf, [[0, 'walk', 'grin'], [W('fleet', 'sampai'), 'present', 'happy']]), dir: -1, gaze: 'cam'},
      );
      P.push(bgp('woman', 11.0, 5.6, 1, 0.012));
      break;
    }

    // 4 ── burn: office, fuel/ops costs balloon, cash drains
    case 'burn': {
      loc = 'office';
      P.push(
        {who: FRED, p: [OFFICE.fred[0] + 0.2, 0, OFFICE.fred[2]], ...seq(lf, [[0, 'cross', 'worried'], [W('burn', 'membengkak'), 'shrug', 'worried'], [W('burn', 'menipis'), 'slump', 'sad']]), gaze: [OFFICE.bills[0], 0.8, OFFICE.bills[2]]},
        {who: 'banker', p: [OFFICE.fred[0] + 2.2, 0, OFFICE.fred[2] + 0.6], act: 'point', expr: 'smug', gaze: [OFFICE.bills[0], 0.8, OFFICE.bills[2]]},
      );
      break;
    }

    // 5 ── zero: dark office, the big fuel invoice due Monday
    case 'zero': {
      loc = 'invoice';
      P.push(
        {who: FRED, p: [INVOICE.fred[0], 0, INVOICE.fred[2]], ...seq(lf, [[0, 'cross', 'shock'], [W('zero', 'tagihan'), 'slump', 'worried']]), gaze: [INVOICE.desk[0], 0.9, INVOICE.desk[2]]},
      );
      break;
    }

    // 6 ── bank: the account is down to $5,000 — Fred panics
    case 'bank': {
      loc = 'bank';
      P.push(
        {who: FRED, p: [BANK.fred[0], 0, BANK.fred[2]], ...seq(lf, [[0, 'cross', 'surprised'], [W('bank', 'lima'), 'think', 'shock'], [W('bank', 'dolar'), 'slump', 'sad']]), gaze: [BANK.counter[0], 0.7, BANK.counter[2]]},
      );
      break;
    }

    // 7 ── panic: investors walk out, Fred left alone
    case 'panic': {
      loc = 'boardroom';
      const leave = ease(cl((lf - W('panic', 'Investor')) / 60));
      P.push(
        {who: 'banker', p: [BOARDROOM.invA[0] + leave * 6.4, 0, 3.0 + leave * 0.4], ...seq(lf, [[0, 'cross', 'angry'], [W('panic', 'Investor'), 'walk', 'smug']]), dir: 1, gaze: [BOARDROOM.door[0], 1.2, BOARDROOM.door[2]]},
        {who: 'preacher', p: [BOARDROOM.invB[0] - 0.5 + leave * 6.2, 0, 3.0 + leave * 0.2], ...seq(lf, [[0, 'cross', 'smug'], [W('panic', 'menolak'), 'walk', 'smug']]), dir: 1, gaze: [BOARDROOM.door[0], 1.2, BOARDROOM.door[2]]},
        {who: 'shopper2', p: [BOARDROOM.invC[0] - 0.7 + leave * 5.2, 0, 2.7 + leave * 0.9], act: 'walk', expr: 'smug', dir: 1, gaze: [BOARDROOM.door[0], 1.2, BOARDROOM.door[2]]},
        {who: FRED, p: [BOARDROOM.fred[0], 0, BOARDROOM.fred[2]], ...seq(lf, [[0, 'slump', 'worried'], [W('panic', 'menolak'), 'cross', 'sad']]), gaze: [BOARDROOM.door[0], 1.2, BOARDROOM.door[2]]},
      );
      break;
    }

    // 8 ── vegas: night strip, Fred carries the $5,000 case
    case 'vegas': {
      loc = 'vegas';
      P.push(
        {who: FRED, p: [VEGAS.fred[0], 0, VEGAS.fred[2]], ...seq(lf, [[0, 'walk', 'proud'], [W('vegas', 'Las'), 'idle', 'proud']]), dir: 1, gaze: 'cam'},
      );
      P.push(bgp('woman', -10, 6.8, 1, 0.018), bgp('youngman', 10, 7.2, -1, 0.018));
      break;
    }

    // 9 ── table: the blackjack table from a high diagonal, dealer deals to tense Fred
    case 'table': {
      loc = 'casino';
      P.push(
        {who: FRED, p: [CASINO.fred[0], 0, CASINO.fred[2]], ...seq(lf, [[0, 'cross', 'worried'], [W('table', 'mempertaruhkan'), 'think', 'shock']]), gaze: [CASINO.cards[0], CASINO.cards[1], CASINO.cards[2]]},
        {who: 'banker', p: [CASINO.dealer[0], 0, CASINO.dealer[2]], act: 'present', expr: 'smug', gaze: [CASINO.fred[0], 1.2, CASINO.fred[2]]},
      );
      break;
    }

    // 10 ── bet: close on the green felt, chips stack up through the night
    case 'bet': {
      loc = 'casino';
      P.push(
        {who: FRED, p: [CASINO.fred[0], 0, CASINO.fred[2]], ...seq(lf, [[0, 'think', 'worried'], [W('bet', 'menang'), 'bounce', 'happy'], [W('bet', 'menggunung'), 'flex', 'grin']]), gaze: [CASINO.chips[0], CASINO.chips[1], CASINO.chips[2]]},
        {who: 'banker', p: [CASINO.dealer[0], 0, CASINO.dealer[2]], act: 'present', expr: 'surprised', gaze: [CASINO.chips[0], CASINO.chips[1], CASINO.chips[2]]},
      );
      break;
    }

    // 11 ── win: Fred stands with the cash + glowing $27,000
    case 'win': {
      loc = 'casinoExit';
      P.push(
        {who: FRED, p: [CASINO_EXIT.fred[0], 0, CASINO_EXIT.fred[2]], ...seq(lf, [[0, 'present', 'grin'], [W('win', 'tujuh'), 'cheer', 'grin']]), gaze: 'cam'},
        {who: 'woman', p: [CASINO_EXIT.fred[0] + 2.8, 0, CASINO_EXIT.fred[2] + 0.4], act: 'cheer', expr: 'happy', gaze: [CASINO_EXIT.fred[0], 1.2, CASINO_EXIT.fred[2]]},
      );
      break;
    }

    // 12 ── monday: refuel + takeoff at dawn
    case 'monday': {
      loc = 'runwayMorning';
      P.push(
        {who: FRED, p: [RUNWAY_M.fred[0], 0, RUNWAY_M.fred[2]], ...seq(lf, [[0, 'present', 'happy'], [W('monday', 'mengudara'), 'cheer', 'grin']]), gaze: [RUNWAY_M.plane[0], 3.0, RUNWAY_M.plane[2]]},
        {who: 'mechanic', p: [RUNWAY_M.fuelTruck[0] + 1.8, 0, RUNWAY_M.fuelTruck[2] - 1.2], act: 'pull', expr: 'neutral', gaze: [RUNWAY_M.plane[0], 1.2, RUNWAY_M.plane[2]]},
      );
      break;
    }

    // 13 ── invest: investors read the story, impressed
    case 'invest': {
      loc = 'boardroom';
      P.push(
        {who: 'banker', p: [BOARDROOM.invA[0], 0, BOARDROOM.invA[2]], ...seq(lf, [[0, 'idle', 'surprised'], [W('invest', 'menyerah'), 'present', 'happy']]), gaze: [BOARDROOM.fred[0], 1.2, BOARDROOM.fred[2]]},
        {who: 'preacher', p: [BOARDROOM.invB[0], 0, BOARDROOM.invB[2]], ...seq(lf, [[0, 'idle', 'neutral'], [W('invest', 'investor'), 'proud', 'happy']]), gaze: [BOARDROOM.fred[0], 1.2, BOARDROOM.fred[2]]},
        {who: 'shopper2', p: [BOARDROOM.invC[0], 0, BOARDROOM.invC[2]], act: 'present', expr: 'happy', gaze: [BOARDROOM.worldMap[0], BOARDROOM.worldMap[1], BOARDROOM.worldMap[2]]},
        {who: FRED, p: [BOARDROOM.fredInvest[0], 0, BOARDROOM.fredInvest[2]], act: 'present', expr: 'proud', gaze: 'cam'},
      );
      break;
    }

    // 14 ── boom: $11,000,000 cheque + coin rain over the desk
    case 'boom': {
      loc = 'cargoHub';
      P.push(
        {who: FRED, p: [CARGO.fred[0], 0, CARGO.fred[2]], ...seq(lf, [[0, 'present', 'grin'], [W('boom', 'sebelas'), 'cheer', 'grin']]), gaze: 'cam'},
        {who: 'man', p: [CARGO.vanL[0] - 1.6, 0, CARGO.vanL[2] - 1.4], act: 'walk', expr: 'happy', dir: 1, gaze: [CARGO.fred[0], 1.2, CARGO.fred[2]]},
        {who: 'mechanic', p: [CARGO.vanR[0] + 1.6, 0, CARGO.vanR[2] - 1.4], act: 'walk', expr: 'happy', dir: -1, gaze: [CARGO.fred[0], 1.2, CARGO.fred[2]]},
      );
      break;
    }

    // 15 ── empire: the floating FedEx globe
    case 'empire': {
      loc = 'worldMap';
      P.push(
        {who: FRED, p: [WORLD.fred[0], 0, WORLD.fred[2]], ...seq(lf, [[0, 'present', 'proud'], [W('empire', 'miliaran'), 'flex', 'grin']]), gaze: [WORLD.globe[0], WORLD.globe[1], WORLD.globe[2]]},
        {who: 'woman', p: [WORLD.fred[0] + 2.4, 0, WORLD.fred[2] - 0.4], act: 'cheer', expr: 'happy', gaze: [WORLD.globe[0], WORLD.globe[1], WORLD.globe[2]]},
      );
      break;
    }

    // 16 ── end: silhouette at golden hour, plane climbing
    case 'end': {
      loc = 'runwaySunset';
      P.push(
        {who: FRED, p: [RUNWAY_S.fred[0], 0, RUNWAY_S.fred[2]], ...seq(lf, [[0, 'idle', 'proud'], [W('end', 'segalanya'), 'present', 'proud']]), gaze: [RUNWAY_S.plane[0], RUNWAY_S.plane[1], RUNWAY_S.plane[2]]},
      );
      break;
    }
  }

  autoGaze(P, Mt);
  // the dioramas render inside `<group position={[LOC_CX[loc],0,0]}>`, so shift every staged person + gaze by the same offset.
  const dx = LOC_CX[loc];
  for (const p of P) {
    p.p = [p.p[0] + dx, p.p[1], p.p[2]];
    if (p.gaze && p.gaze !== 'cam') p.gaze = [p.gaze[0] + dx, p.gaze[1], p.gaze[2]];
  }
  return {loc, people: P, carts: [], extra: [], cars: K, meters: Mt, things, clock: 10, nStoryCars: K.length};
}
