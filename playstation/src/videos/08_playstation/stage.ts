// Staging for 08_playstation: 16 beats, one 1991-1995 corporate environment per beat. Everything is a pure function
// of the staging frame; the set components read the same layout constants so actors and furniture never drift apart.
// v2: active character blocking (walking, stepping to props, pacing) and unobstructed prop/signage placement.
import {cl, ease, shotAt, TOTAL, W, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import {BOARD, CES, CHART, LAB, PRESS, STORE, STUDIO, THRONE, type Env} from './layout';
export {TOTAL, shotAt};

export type Stage = {
  people: PersonP[];
  carts: [];
  extra: string[];
  cars: CarP[];
  meters: MeterP[];
  things: Things;
  clock: number;
  nStoryCars: number;
  env: Env;
};

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf;
  const P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  const things: Things = {};
  let env: Env = 'ces';

  switch (s.name) {
    // ------------------------------------------------------------------ hook: the betrayal headline
    case 'hook': {
      env = 'ces';
      const step = ease(cl((lf - W('hook', 'membatalkan') + 6) / 34));
      const recoil = ease(cl((lf - W('hook', 'membatalkan')) / 30));
      P.push(
        {who: 'yamauchi', p: [CES.nintendo[0] - 0.35 + step * 0.45, 0, CES.nintendo[2] + step * 0.45], gaze: 'cam', talk: true,
          ...seq(lf, [
            [0, 'present', 'proud'],
            [W('hook', 'membatalkan') - 6, 'walk', 'angry'],
            [W('hook', 'membatalkan') + 26, 'point', 'angry'],
            [W('hook', 'balas'), 'cross', 'smug'],
          ])},
        {who: 'ohga', p: [CES.partner[0] + recoil * 0.55, 0, CES.partner[2] + recoil * 0.35], gaze: [CES.nintendo[0], 1.35, CES.nintendo[2]],
          ...seq(lf, [
            [0, 'proud', 'fake'],
            [W('hook', 'membatalkan'), 'shrug', 'shock'],
            [W('hook', 'melahirkan'), 'cross', 'worried'],
          ])},
        {who: 'kutaragi', p: [CES.pedestal[0] - 0.95, 0, CES.pedestal[2] + 0.85], gaze: [CES.nintendo[0], 1.4, CES.nintendo[2]], bg: true, act: 'idle', expr: 'worried'},
      );
      break;
    }

    // ------------------------------------------------------------------ king: Nintendo rules the industry
    case 'king': {
      env = 'throne';
      const stepIn = ease(cl(lf / 48));
      P.push(
        {who: 'yamauchi', p: [0, 0, 1.0], sit: true, gaze: 'cam', talk: true,
          ...seq(lf, [
            [0, 'proud', 'smug'],
            [W('king', 'terbantahkan'), 'flex', 'grin'],
            [W('king', 'game'), 'present', 'proud'],
          ])},
        {who: 'nintendoexec', p: [THRONE.execL[0] + stepIn * 0.35, 0, THRONE.execL[2] + 0.35 - stepIn * 0.35], gaze: [0, 1.15, 1.0],
          ...seq(lf, [[0, 'walk', 'fake'], [48, 'present', 'fake'], [W('king', 'raja'), 'proud', 'smug']])},
        {who: 'nintendoexec2', p: [THRONE.execR[0] - stepIn * 0.3, 0, THRONE.execR[2] + 0.45 - stepIn * 0.35], gaze: [0, 1.15, 1.0],
          ...seq(lf, [[0, 'walk', 'fake'], [48, 'idle', 'fake'], [W('king', 'dunia'), 'cheer', 'happy']])},
      );
      break;
    }

    // ------------------------------------------------------------------ deal: Nintendo x Sony, the CD console
    case 'deal': {
      env = 'board';
      const meet = ease(cl(lf / 45));
      const stepK = ease(cl((lf - W('deal', 'konsol') + 10) / 36));
      P.push(
        {who: 'ohga', p: [BOARD.ohgaDeal[0] - 0.85 + meet * 0.75, 0, BOARD.ohgaDeal[2]], gaze: [BOARD.yamauchiDeal[0], 1.3, BOARD.yamauchiDeal[2]], talk: true,
          ...seq(lf, [
            [0, 'walk', 'proud'],
            [45, 'present', 'proud'],
            [W('deal', 'konsol'), 'point', 'smug'],
            [W('deal', 'Play'), 'present', 'grin'],
          ])},
        {who: 'yamauchi', p: [BOARD.yamauchiDeal[0] + 0.85 - meet * 0.75, 0, BOARD.yamauchiDeal[2]], gaze: [BOARD.ohgaDeal[0], 1.3, BOARD.ohgaDeal[2]],
          ...seq(lf, [
            [0, 'walk', 'smug'],
            [45, 'cross', 'smug'],
            [W('deal', 'konsol'), 'present', 'proud'],
            [W('deal', 'Play'), 'point', 'smug'],
          ])},
        {who: 'kutaragi', p: [BOARD.kutaragiDeal[0] + 0.65 - stepK * 0.85, 0, BOARD.kutaragiDeal[2] - stepK * 0.45], gaze: [BOARD.proto[0], 1.1, BOARD.proto[2]],
          ...seq(lf, [[0, 'idle', 'happy'], [W('deal', 'konsol') - 10, 'walk', 'happy'], [W('deal', 'CD'), 'present', 'proud']])},
      );
      break;
    }

    // ------------------------------------------------------------------ stage: Sony's triumphant CES keynote
    case 'stage': {
      env = 'ces';
      const stroll = ease(cl(lf / 95));
      P.push(
        {who: 'ohga', p: [CES.nintendo[0] - 0.55 + stroll * 2.15, 0, CES.nintendo[2] - stroll * 0.3], gaze: 'cam', talk: true,
          ...seq(lf, [
            [0, 'walk', 'proud'],
            [92, 'present', 'proud'],
            [W('stage', 'Sony'), 'flex', 'grin'],
            [W('stage', 'dunia'), 'present', 'proud'],
          ])},
        {who: 'kutaragi', p: [CES.pedestal[0] - 0.9, 0, CES.pedestal[2] + 0.95], gaze: [CES.proto[0], 1.15, CES.proto[2]],
          ...seq(lf, [[0, 'present', 'happy'], [W('stage', 'pameran'), 'proud', 'proud'], [W('stage', 'dunia'), 'cheer', 'grin']])},
        {who: 'sonyexec', p: [CES.vipR[0] + 0.7, 0, CES.vipR[2] + 3.4], gaze: [CES.nintendo[0], 1.6, CES.nintendo[2]], bg: true, act: 'idle', expr: 'happy'},
      );
      break;
    }

    // ------------------------------------------------------------------ betray: cancellation press conference
    case 'betray': {
      env = 'ces';
      const enter = ease(cl((lf - 10) / 55));
      P.push(
        {who: 'yamauchi', p: CES.nintendo, gaze: 'cam', talk: true,
          ...seq(lf, [
            [0, 'present', 'fake'],
            [W('betray', 'menggelar'), 'point', 'angry'],
            [W('betray', 'tanpa'), 'cross', 'smug'],
          ])},
        {who: 'philips', p: [CES.partner[0] + 2.2 - enter * 2.1, 0, CES.partner[2] + 0.25 - enter * 0.2], gaze: [CES.nintendo[0], 1.3, CES.nintendo[2]],
          ...seq(lf, [
            [0, 'walk', 'neutral'],
            [65, 'proud', 'smug'],
            [W('betray', 'menggelar'), 'shrug', 'surprised'],
            [W('betray', 'tanpa'), 'proud', 'grin'],
          ])},
        {who: 'nintendoexec', p: [CES.reporterL[0] + 1.1, 0, CES.reporterL[2]], gaze: [CES.nintendo[0], 1.5, CES.nintendo[2]], bg: true, act: 'point', expr: 'shock'},
      );
      break;
    }

    // ------------------------------------------------------------------ twist: Philips is the new partner
    case 'twist': {
      env = 'ces';
      const leave = ease(cl((lf - W('twist', 'membatalkan')) / 65));
      P.push(
        {who: 'yamauchi', p: CES.nintendo, gaze: [CES.partner[0], 1.3, CES.partner[2]], talk: true,
          ...seq(lf, [
            [0, 'present', 'smug'],
            [W('twist', 'membatalkan'), 'cross', 'smug'],
            [W('twist', 'Philips'), 'present', 'proud'],
          ])},
        {who: 'philips', p: CES.partner, gaze: [CES.nintendo[0], 1.3, CES.nintendo[2]],
          ...seq(lf, [
            [0, 'proud', 'fake'],
            [W('twist', 'membatalkan'), 'present', 'smug'],
            [W('twist', 'Philips'), 'flex', 'grin'],
          ])},
        {who: 'ohga', p: [CES.watcher[0] - 0.55 + leave * 0.35, 0, CES.watcher[2] - 0.8 + leave * 1.15], gaze: [CES.nintendo[0], 1.6, CES.nintendo[2]],
          ...seq(lf, [[0, 'cross', 'angry'], [W('twist', 'membatalkan'), 'walk', 'sad'], [W('twist', 'Philips'), 'slump', 'sad']])},
      );
      break;
    }

    // ------------------------------------------------------------------ shock: the business world reacts
    case 'shock': {
      env = 'press';
      const stepBack = ease(cl((lf - W('shock', 'dipermalukan')) / 45));
      const repStep = ease(cl(lf / 40));
      P.push(
        {who: 'ohga', p: [PRESS.ohga[0] + stepBack * 0.6, 0, PRESS.ohga[2] + stepBack * 0.45], gaze: 'cam',
          ...seq(lf, [
            [0, 'shrug', 'shock'],
            [W('shock', 'dipermalukan'), 'walk', 'sad'],
            [W('shock', 'publik'), 'cross', 'angry'],
          ])},
        {who: 'reporter', p: [PRESS.repL[0] - 0.4 + repStep * 0.55, 0, PRESS.repL[2]], gaze: [PRESS.ohga[0], 1.3, PRESS.ohga[2]], talk: true,
          ...seq(lf, [[0, 'walk', 'surprised'], [40, 'talk', 'surprised'], [W('shock', 'terkejut'), 'point', 'shock']])},
        {who: 'sonyexec', p: PRESS.repR, gaze: [PRESS.ohga[0], 1.3, PRESS.ohga[2]],
          ...seq(lf, [[0, 'idle', 'worried'], [W('shock', 'dipermalukan'), 'shrug', 'sad']])},
        {who: 'sonyexec2', p: PRESS.repBack, gaze: [PRESS.ohga[0], 1.3, PRESS.ohga[2]], bg: true, act: 'idle', expr: 'shock'},
      );
      break;
    }

    // ------------------------------------------------------------------ angry: Ohga's fury
    case 'angry': {
      env = 'board';
      const pace = ease(cl(lf / 70));
      P.push(
        {who: 'ohga', p: [BOARD.ohgaHead[0] - 0.85 + pace * 1.6, 0, BOARD.ohgaHead[2]], gaze: 'cam', talk: true,
          ...seq(lf, [
            [0, 'walk', 'angry'],
            [W('angry', 'murka'), 'point', 'rage'],
            [W('angry', 'keluar'), 'cross', 'angry'],
            [W('angry', 'game'), 'slump', 'sad'],
          ])},
        {who: 'sonyexec', p: [BOARD.cx - 1.45, 0, 5.25], gaze: [BOARD.ohgaHead[0], 1.3, BOARD.ohgaHead[2]],
          ...seq(lf, [[0, 'idle', 'worried'], [W('angry', 'keluar'), 'shrug', 'sad']])},
        {who: 'sonyexec2', p: [BOARD.cx + 2.05, 0, 5.15], gaze: [BOARD.ohgaHead[0], 1.3, BOARD.ohgaHead[2]],
          ...seq(lf, [[0, 'cross', 'tired'], [W('angry', 'murka'), 'shrug', 'worried'], [W('angry', 'industri'), 'lookSide', 'sad']])},
        {who: 'kutaragi', p: [BOARD.cx + 3.2, 0, 4.75], gaze: [BOARD.ohgaHead[0], 1.3, BOARD.ohgaHead[2]], bg: true,
          ...seq(lf, [[0, 'think', 'neutral'], [W('angry', 'game'), 'cross', 'smirk']])},
      );
      break;
    }

    // ------------------------------------------------------------------ hero: Kutaragi challenges back
    case 'hero': {
      env = 'board';
      const stride = ease(cl((lf - 12) / 56));
      P.push(
        {who: 'kutaragi', p: [BOARD.kutaragiHero[0] + 1.4 - stride * 1.4, 0, BOARD.kutaragiHero[2] + 0.35 - stride * 0.45], gaze: 'cam', talk: true,
          ...seq(lf, [
            [0, 'present', 'proud'],
            [12, 'walk', 'proud'],
            [W('hero', 'menantang'), 'point', 'angry'],
            [W('hero', 'sendiri'), 'flex', 'grin'],
          ])},
        {who: 'sonyexec', p: [BOARD.cx - 1.85, 0, 5.15], gaze: [BOARD.kutaragiHero[0], 1.35, BOARD.kutaragiHero[2]],
          ...seq(lf, [[0, 'cross', 'worried'], [W('hero', 'sendiri'), 'cheer', 'happy']])},
        {who: 'ohga', p: [BOARD.cx - 3.0, 0, 4.95], gaze: [BOARD.kutaragiHero[0], 1.35, BOARD.kutaragiHero[2]], bg: true,
          ...seq(lf, [[0, 'cross', 'angry'], [W('hero', 'sendiri'), 'present', 'smirk']])},
      );
      break;
    }

    // ------------------------------------------------------------------ build: the game division from zero
    case 'build': {
      env = 'lab';
      const inspect = ease(cl(lf / 90));
      P.push(
        {who: 'kutaragi', p: [LAB.kutaragi[0] - 0.9 + inspect * 1.8, 0, LAB.kutaragi[2] - 0.1], gaze: [LAB.bench[0] + 0.2, 1.0, LAB.bench[2]], talk: true,
          ...seq(lf, [
            [0, 'walk', 'proud'],
            [W('build', 'amarah'), 'point', 'angry'],
            [W('build', 'membangun'), 'walk', 'proud'],
            [W('build', 'nol'), 'flex', 'grin'],
          ])},
        {who: 'dev', p: [LAB.engL[0] + 0.2, 0, LAB.engL[2]], gaze: [LAB.bench[0] - 1.0, 1.0, LAB.bench[2]],
          ...seq(lf, [[0, 'present', 'happy'], [W('build', 'nol'), 'cheer', 'grin']])},
        {who: 'sonyexec', p: [LAB.engR[0] + 0.4, 0, LAB.engR[2]], gaze: [LAB.bench[0] + 0.9, 1.0, LAB.bench[2]], bg: true,
          ...seq(lf, [[0, 'think', 'happy'], [W('build', 'nol'), 'present', 'grin']])},
      );
      break;
    }

    // ------------------------------------------------------------------ devs: CDs open the doors
    case 'devs': {
      env = 'studio';
      const approach = ease(cl((lf - W('devs', 'murah')) / 65));
      P.push(
        {who: 'kutaragi', p: [STUDIO.sonyOpen[0] - 0.85, 0, 1.85], gaze: [STUDIO.sonyOpen[0] - 3.2, 1.4, 2.9], talk: true,
          ...seq(lf, [
            [0, 'present', 'proud'],
            [W('devs', 'murah'), 'point', 'smug'],
            [W('devs', 'pintu'), 'present', 'grin'],
          ])},
        {who: 'dev', p: [STUDIO.sonyOpen[0] - 4.2 + approach * 2.1, 0, 3.2 - approach * 0.55], gaze: [STUDIO.sonyOpen[0], 1.5, STUDIO.sonyOpen[2]],
          ...seq(lf, [[0, 'idle', 'happy'], [W('devs', 'murah'), 'walk', 'surprised'], [W('devs', 'pintu'), 'walk', 'grin']])},
      );
      break;
    }

    // ------------------------------------------------------------------ switch: mass defection to Sony
    case 'switch': {
      env = 'studio';
      const walk = ease(cl(lf / 96));
      P.push(
        {who: 'kutaragi', p: [156.2, 0, 2.1], gaze: [152.5, 1.3, 4.8], talk: true,
          ...seq(lf, [
            [0, 'present', 'proud'],
            [W('switch', 'Sony'), 'point', 'smug'],
            [W('switch', 'puluhan'), 'flex', 'grin'],
            [W('switch', 'Nintendo'), 'present', 'proud'],
          ])},
        {who: 'dev', p: [148.6 + walk * 5.2, 0, 4.6], gaze: [156.2, 1.3, 2.1], act: 'walk', expr: 'happy'},
        {who: 'nintendoexec2', p: [147.8 + walk * 3.2, 0, 5.8], gaze: [156.2, 1.3, 2.1], act: 'walk', expr: 'neutral'},
        {who: 'reporter', p: [147.4 + walk * 4.6, 0, 6.9], gaze: [156.2, 1.3, 2.1], act: 'walk', expr: 'happy'},
        {who: 'sonyexec', p: [STUDIO.desk[0] + 1.0, 0, STUDIO.desk[2] + 1.15], gaze: [153.0, 1.3, 5.0], bg: true, act: 'present', expr: 'happy'},
      );
      break;
    }

    // ------------------------------------------------------------------ launch: PS1 hits the market
    case 'launch': {
      env = 'store';
      const rush = ease(cl(lf / 65));
      P.push(
        {who: 'gamer', p: [STORE.gamer[0] + 0.8 + rush * 1.15, 0, STORE.gamer[2] + 0.55 - rush * 0.7], gaze: [STORE.counter[0], 1.25, STORE.counter[2]], talk: false,
          ...seq(lf, [
            [0, 'walk', 'surprised'],
            [W('launch', 'diluncurkan'), 'cheer', 'grin'],
            [W('launch', 'meledak'), 'flex', 'grin'],
          ])},
        {who: 'vendor', p: STORE.clerk, gaze: [STORE.gamer[0] + 1.2, 1.2, STORE.gamer[2]], talk: true,
          ...seq(lf, [[0, 'present', 'happy'], [W('launch', 'diluncurkan'), 'cheer', 'grin']])},
        {who: 'sonyexec2', p: [STORE.gamer2[0] + 0.3 - rush * 0.9, 0, STORE.gamer2[2] - rush * 0.9], gaze: [STORE.pyramid[0], 1.1, STORE.pyramid[2]], bg: true,
          ...seq(lf, [[0, 'walk', 'happy'], [65, 'bounce', 'grin']])},
      );
      break;
    }

    // ------------------------------------------------------------------ record: 100 million, the throne falls
    case 'record': {
      env = 'chart';
      const stepWin = ease(cl(lf / 55));
      // Kutaragi stands to the LEFT of the podium so the "PLAYSTATION 100 JUTA UNIT" plaque and psBar are 100% unobstructed!
      P.push(
        {who: 'kutaragi', p: [CHART.podium[0] - 1.55, 0, CHART.podium[2] + 0.9 - stepWin * 0.5], gaze: 'cam', talk: true,
          ...seq(lf, [
            [0, 'walk', 'proud'],
            [52, 'present', 'proud'],
            [W('record', 'seratus'), 'flex', 'grin'],
            [W('record', 'menggulingkan'), 'point', 'smug'],
            [W('record', 'Nintendo'), 'cheer', 'grin'],
          ])},
        {who: 'sonyexec', p: [CHART.podium[0] + 2.1, 0, CHART.podium[2] + 0.8], gaze: [CHART.psBar[0], 2.4, CHART.psBar[2]],
          ...seq(lf, [[0, 'idle', 'happy'], [W('record', 'menggulingkan'), 'cheer', 'grin']])},
        {who: 'yamauchi', p: [CHART.ninBar[0] + 0.4, 0, 5.2], gaze: [CHART.fallenCrown[0], 0.4, CHART.fallenCrown[2]],
          ...seq(lf, [[0, 'cross', 'worried'], [W('record', 'menggulingkan'), 'slump', 'sad']])},
      );
      break;
    }

    // ------------------------------------------------------------------ karma: the plan eats its master
    case 'karma': {
      env = 'throne';
      const walkBack = ease(cl(lf / 95));
      P.push(
        {who: 'yamauchi', p: [THRONE.yamauchiStand[0] - 0.45 + walkBack * 0.95, 0, THRONE.yamauchiStand[2] + 0.3], gaze: [THRONE.psThrone[0], 1.1, THRONE.psThrone[2]],
          ...seq(lf, [
            [0, 'walk', 'worried'],
            [W('karma', 'licik'), 'point', 'angry'],
            [W('karma', 'senjata'), 'slump', 'sad'],
            [W('karma', 'sejarah'), 'cross', 'tired'],
          ])},
        {who: 'kutaragi', p: [THRONE.psThrone[0] + 2.55, 0, 3.55], gaze: 'cam',
          ...seq(lf, [[0, 'cross', 'smug'], [W('karma', 'tuan'), 'proud', 'grin']])},
      );
      break;
    }

    // ------------------------------------------------------------------ end: the rival it created
    case 'end': {
      env = 'throne';
      const stepAside = ease(cl(lf / 70));
      P.push(
        {who: 'yamauchi', p: [THRONE.endSpot[0] - 0.55 - stepAside * 0.45, 0, THRONE.endSpot[2] + 0.25], gaze: 'cam', talk: true,
          ...seq(lf, [
            [0, 'walk', 'proud'],
            [W('end', 'menjaga'), 'cross', 'smug'],
            [W('end', 'malah'), 'slump', 'worried'],
            [W('end', 'sendiri'), 'cross', 'sad'],
          ])},
        {who: 'kutaragi', p: [THRONE.endCrown[0] + 1.25, 0, THRONE.endCrown[2] + 0.85], gaze: [THRONE.endSpot[0], 1.3, THRONE.endSpot[2]],
          ...seq(lf, [[0, 'cross', 'smug'], [W('end', 'sendiri'), 'proud', 'grin']])},
      );
      break;
    }
  }

  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things, clock: 13.5, nStoryCars: K.length, env};
}
