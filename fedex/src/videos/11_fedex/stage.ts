// Staging for 11_fedex — seven living environments, one active per beat. Story files use LOCAL coordinates; each set is
// rendered inside its own `<group position={[LOC_CX[loc],0,0]}>`, so every staged person (and gaze) is shifted at the end.
import {cl, ease, shotAt, TOTAL, W, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {AIRPORT, OFFICE, BANK, VEGAS, CASINO, MEETING, HQ, LOC_CX, type Loc} from './layout';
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
    // 01 ── hook: low-angle night plane -> split to the casino table + $5,000 case
    case 'hook': {
      loc = 'casino';
      P.push(
        {who: FRED, p: [CASINO.fred[0], 0, CASINO.fred[2]], ...seq(lf, [[0, 'present', 'smug'], [W('hook', 'kasino'), 'wink', 'smug']]), gaze: 'cam'},
        {who: 'banker', p: [CASINO.dealer[0], 0, CASINO.dealer[2]], act: 'idle', expr: 'fake', gaze: [CASINO.fred[0], 1.2, CASINO.fred[2]]},
      );
      break;
    }

    // 02 ── dream: office, Fred presents the full US route map
    case 'dream': {
      loc = 'office';
      P.push(
        {who: FRED, p: [OFFICE.mapFred[0], 0, OFFICE.mapFred[2]], ...seq(lf, [[0, 'present', 'proud'], [W('dream', 'membangun'), 'point', 'happy']]), gaze: [OFFICE.map[0], OFFICE.map[1], OFFICE.map[2]]},
        {who: 'man', p: [OFFICE.mapFred[0] + 3.0, 0, OFFICE.mapFred[2] + 1.1], act: 'idle', expr: 'happy', gaze: [OFFICE.mapFred[0], 1.2, OFFICE.mapFred[2]]},
      );
      break;
    }

    // 03 ── fleet: bright apron, planes + couriers
    case 'fleet': {
      loc = 'airport';
      P.push(
        {who: FRED, p: [AIRPORT.fred[0], 0, AIRPORT.fred[2]], ...seq(lf, [[0, 'present', 'proud'], [W('fleet', 'paket'), 'flex', 'grin']]), gaze: 'cam'},
        {who: 'man', p: [AIRPORT.tug[0] - 2.0, 0, AIRPORT.tug[2] + 0.6], act: 'walk', expr: 'happy', dir: -1, gaze: [AIRPORT.tug[0], 1.0, AIRPORT.tug[2]]},
        {who: 'paperboy', p: [AIRPORT.tug[0] + 2.2, 0, AIRPORT.tug[2] + 0.4], ...seq(lf, [[0, 'walk', 'grin'], [W('fleet', 'sampai'), 'present', 'happy']]), dir: 1, gaze: 'cam'},
      );
      break;
    }

    // 04 ── burn: office, costs balloon
    case 'burn': {
      loc = 'office';
      P.push(
        {who: FRED, p: [OFFICE.fred[0] + 0.2, 0, OFFICE.fred[2]], ...seq(lf, [[0, 'cross', 'worried'], [W('burn', 'membengkak'), 'shrug', 'worried'], [W('burn', 'menipis'), 'slump', 'sad']]), gaze: [OFFICE.bills[0], 0.9, OFFICE.bills[2]]},
        {who: 'banker', p: [OFFICE.fred[0] + 2.4, 0, OFFICE.fred[2] + 0.6], act: 'point', expr: 'smug', gaze: [OFFICE.bills[0], 0.9, OFFICE.bills[2]]},
      );
      break;
    }

    // 05 ── zero: office, the $24,000 invoice on the desk
    case 'zero': {
      loc = 'office';
      P.push(
        {who: FRED, p: [OFFICE.fred[0] - 0.6, 0, OFFICE.fred[2] + 0.2], ...seq(lf, [[0, 'cross', 'shock'], [W('zero', 'tagihan'), 'slump', 'worried']]), gaze: [OFFICE.desk[0], 0.9, OFFICE.desk[2]]},
      );
      break;
    }

    // 06 ── bank
    case 'bank': {
      loc = 'bank';
      P.push(
        {who: FRED, p: [BANK.fred[0], 0, BANK.fred[2]], ...seq(lf, [[0, 'cross', 'surprised'], [W('bank', 'lima'), 'think', 'shock'], [W('bank', 'dolar'), 'slump', 'sad']]), gaze: [BANK.counter[0], 0.9, BANK.counter[2]]},
      );
      break;
    }

    // 07 ── panic: investors walk out
    case 'panic': {
      loc = 'meeting';
      const leave = ease(cl((lf - W('panic', 'Investor')) / 60));
      P.push(
        {who: 'banker', p: [MEETING.invA[0] + leave * 6.6, 0, 3.0 + leave * 0.4], ...seq(lf, [[0, 'cross', 'angry'], [W('panic', 'Investor'), 'walk', 'smug']]), dir: 1, gaze: [MEETING.door[0], 1.2, MEETING.door[2]]},
        {who: 'preacher', p: [MEETING.invB[0] - 0.4 + leave * 6.4, 0, 3.0 + leave * 0.2], ...seq(lf, [[0, 'cross', 'smug'], [W('panic', 'menolak'), 'walk', 'smug']]), dir: 1, gaze: [MEETING.door[0], 1.2, MEETING.door[2]]},
        {who: 'shopper2', p: [MEETING.invC[0] - 0.6 + leave * 5.4, 0, 2.7 + leave * 0.9], act: 'walk', expr: 'smug', dir: 1, gaze: [MEETING.door[0], 1.2, MEETING.door[2]]},
        {who: FRED, p: [MEETING.fred[0], 0, MEETING.fred[2]], ...seq(lf, [[0, 'slump', 'worried'], [W('panic', 'menolak'), 'cross', 'sad']]), gaze: [MEETING.door[0], 1.2, MEETING.door[2]]},
      );
      break;
    }

    // 08 ── vegas
    case 'vegas': {
      loc = 'vegas';
      P.push({who: FRED, p: [VEGAS.fred[0], 0, VEGAS.fred[2]], ...seq(lf, [[0, 'walk', 'proud'], [W('vegas', 'Las'), 'idle', 'proud']]), dir: 1, gaze: 'cam'});
      P.push(bgp('woman', -11, 6.8, 1, 0.018), bgp('youngman', 11, 7.2, -1, 0.018));
      break;
    }

    // 09 ── table
    case 'table': {
      loc = 'casino';
      P.push(
        {who: FRED, p: [CASINO.fred[0], 0, CASINO.fred[2]], ...seq(lf, [[0, 'cross', 'worried'], [W('table', 'mempertaruhkan'), 'think', 'shock']]), gaze: [CASINO.cards[0], CASINO.cards[1], CASINO.cards[2]]},
        {who: 'banker', p: [CASINO.dealer[0], 0, CASINO.dealer[2]], act: 'present', expr: 'smug', gaze: [CASINO.fred[0], 1.2, CASINO.fred[2]]},
      );
      break;
    }

    // 10 ── bet
    case 'bet': {
      loc = 'casino';
      P.push(
        {who: FRED, p: [CASINO.fred[0], 0, CASINO.fred[2]], ...seq(lf, [[0, 'think', 'worried'], [W('bet', 'menang'), 'bounce', 'happy'], [W('bet', 'menggunung'), 'flex', 'grin']]), gaze: [CASINO.chips[0], CASINO.chips[1], CASINO.chips[2]]},
        {who: 'banker', p: [CASINO.dealer[0], 0, CASINO.dealer[2]], act: 'present', expr: 'surprised', gaze: [CASINO.chips[0], CASINO.chips[1], CASINO.chips[2]]},
      );
      break;
    }

    // 11 ── win
    case 'win': {
      loc = 'casino';
      P.push(
        {who: FRED, p: [CASINO.fred[0] + 1.8, 0, CASINO.fred[2] + 0.2], ...seq(lf, [[0, 'present', 'grin'], [W('win', 'tujuh'), 'cheer', 'grin']]), gaze: 'cam'},
        {who: 'woman', p: [CASINO.fred[0] + 4.4, 0, CASINO.fred[2] + 0.4], act: 'cheer', expr: 'happy', gaze: [CASINO.fred[0] + 1.8, 1.2, CASINO.fred[2]]},
      );
      break;
    }

    // 12 ── monday
    case 'monday': {
      loc = 'airport';
      P.push(
        {who: FRED, p: [AIRPORT.fred[0], 0, AIRPORT.fred[2]], ...seq(lf, [[0, 'present', 'happy'], [W('monday', 'mengudara'), 'cheer', 'grin']]), gaze: [AIRPORT.planeHero[0], 3.0, AIRPORT.planeHero[2]]},
        {who: 'mechanic', p: [AIRPORT.fuelTruck[0] + 1.8, 0, AIRPORT.fuelTruck[2] - 1.2], act: 'pull', expr: 'neutral', gaze: [AIRPORT.planeHero[0], 1.2, AIRPORT.planeHero[2]]},
      );
      break;
    }

    // 13 ── invest
    case 'invest': {
      loc = 'meeting';
      P.push(
        {who: 'banker', p: [MEETING.invA[0], 0, MEETING.invA[2]], ...seq(lf, [[0, 'idle', 'surprised'], [W('invest', 'menyerah'), 'present', 'happy']]), gaze: [MEETING.fredInvest[0], 1.2, MEETING.fredInvest[2]]},
        {who: 'preacher', p: [MEETING.invB[0], 0, MEETING.invB[2]], ...seq(lf, [[0, 'idle', 'neutral'], [W('invest', 'investor'), 'proud', 'happy']]), gaze: [MEETING.fredInvest[0], 1.2, MEETING.fredInvest[2]]},
        {who: 'shopper2', p: [MEETING.invC[0], 0, MEETING.invC[2]], act: 'present', expr: 'happy', gaze: [MEETING.fredInvest[0], 1.2, MEETING.fredInvest[2]]},
        {who: FRED, p: [MEETING.fredInvest[0], 0, MEETING.fredInvest[2]], act: 'present', expr: 'proud', gaze: 'cam'},
      );
      break;
    }

    // 14 ── boom
    case 'boom': {
      loc = 'hq';
      P.push(
        {who: FRED, p: [HQ.fred[0], 0, HQ.fred[2]], ...seq(lf, [[0, 'present', 'grin'], [W('boom', 'sebelas'), 'cheer', 'grin']]), gaze: 'cam'},
        {who: 'man', p: [HQ.fred[0] - 3.2, 0, HQ.fred[2] + 0.4], act: 'walk', expr: 'happy', dir: 1, gaze: [HQ.fred[0], 1.2, HQ.fred[2]]},
      );
      break;
    }

    // 15 ── empire
    case 'empire': {
      loc = 'hq';
      P.push(
        {who: FRED, p: [HQ.fred[0], 0, HQ.fred[2]], ...seq(lf, [[0, 'present', 'proud'], [W('empire', 'miliaran'), 'flex', 'grin']]), gaze: [HQ.globe[0], HQ.globe[1], HQ.globe[2]]},
        {who: 'woman', p: [HQ.fred[0] + 2.6, 0, HQ.fred[2] - 0.4], act: 'cheer', expr: 'happy', gaze: [HQ.globe[0], HQ.globe[1], HQ.globe[2]]},
      );
      break;
    }

    // 16 ── end
    case 'end': {
      loc = 'airport';
      P.push({who: FRED, p: [AIRPORT.fred[0], 0, AIRPORT.fred[2] + 0.6], ...seq(lf, [[0, 'idle', 'proud'], [W('end', 'segalanya'), 'present', 'proud']]), gaze: [AIRPORT.planeHero[0], 5.0, AIRPORT.planeHero[2]]});
      break;
    }
  }

  autoGaze(P, Mt);
  const dx = LOC_CX[loc];
  for (const p of P) {
    p.p = [p.p[0] + dx, p.p[1], p.p[2]];
    if (p.gaze && p.gaze !== 'cam') p.gaze = [p.gaze[0] + dx, p.gaze[1], p.gaze[2]];
  }
  return {loc, people: P, carts: [], extra: [], cars: K, meters: Mt, things, clock: 10, nStoryCars: K.length};
}
