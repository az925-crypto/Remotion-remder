// Staging for 08_playstation: 16 beats, one 1991-1995 corporate environment per beat. Everything is a pure function
// of the staging frame; the set components read the same layout constants so actors and furniture never drift apart.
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
      P.push(
        {who: 'yamauchi', p: CES.nintendo, gaze: 'cam', talk: true,
          ...seq(lf, [
            [0, 'present', 'proud'],
            [W('hook', 'membatalkan'), 'point', 'angry'],
            [W('hook', 'balas'), 'cross', 'smug'],
          ])},
        {who: 'ohga', p: CES.partner, gaze: [CES.nintendo[0], 1.35, CES.nintendo[2]],
          ...seq(lf, [
            [0, 'proud', 'fake'],
            [W('hook', 'membatalkan'), 'shrug', 'shock'],
            [W('hook', 'melahirkan'), 'cross', 'worried'],
          ])},
        {who: 'kutaragi', p: [CES.pedestal[0] - 1.25, 0, CES.pedestal[2] + 0.75], gaze: [CES.nintendo[0], 1.4, CES.nintendo[2]], bg: true, act: 'idle', expr: 'worried'},
      );
      break;
    }

    // ------------------------------------------------------------------ king: Nintendo rules the industry
    case 'king': {
      env = 'throne';
      P.push(
        {who: 'yamauchi', p: [0, 0, 1.0], sit: true, gaze: 'cam', talk: true,
          ...seq(lf, [
            [0, 'proud', 'smug'],
            [W('king', 'terbantahkan'), 'flex', 'grin'],
            [W('king', 'game'), 'present', 'proud'],
          ])},
        {who: 'nintendoexec', p: THRONE.execL, gaze: [0, 1.15, 1.0],
          ...seq(lf, [[0, 'present', 'fake'], [W('king', 'raja'), 'proud', 'smug']])},
        {who: 'nintendoexec2', p: THRONE.execR, gaze: [0, 1.15, 1.0],
          ...seq(lf, [[0, 'idle', 'fake'], [W('king', 'dunia'), 'cheer', 'happy']])},
      );
      break;
    }

    // ------------------------------------------------------------------ deal: Nintendo x Sony, the CD console
    case 'deal': {
      env = 'board';
      P.push(
        {who: 'ohga', p: BOARD.ohgaDeal, gaze: [BOARD.yamauchiDeal[0], 1.3, BOARD.yamauchiDeal[2]], talk: true,
          ...seq(lf, [
            [0, 'present', 'proud'],
            [W('deal', 'konsol'), 'point', 'smug'],
            [W('deal', 'Play'), 'present', 'grin'],
          ])},
        {who: 'yamauchi', p: BOARD.yamauchiDeal, gaze: [BOARD.ohgaDeal[0], 1.3, BOARD.ohgaDeal[2]],
          ...seq(lf, [
            [0, 'cross', 'smug'],
            [W('deal', 'konsol'), 'present', 'proud'],
            [W('deal', 'Play'), 'point', 'smug'],
          ])},
        {who: 'kutaragi', p: BOARD.kutaragiDeal, gaze: [BOARD.yamauchiDeal[0], 1.2, BOARD.yamauchiDeal[2]],
          ...seq(lf, [[0, 'present', 'happy'], [W('deal', 'CD'), 'proud', 'proud']])},
      );
      break;
    }

    // ------------------------------------------------------------------ stage: Sony's triumphant CES keynote
    case 'stage': {
      env = 'ces';
      P.push(
        {who: 'ohga', p: CES.nintendo, gaze: 'cam', talk: true,
          ...seq(lf, [
            [0, 'present', 'proud'],
            [W('stage', 'Sony'), 'flex', 'grin'],
            [W('stage', 'dunia'), 'present', 'proud'],
          ])},
        {who: 'kutaragi', p: [CES.pedestal[0] + 0.35, 0, CES.pedestal[2] + 0.75], gaze: 'cam',
          ...seq(lf, [[0, 'present', 'happy'], [W('stage', 'pameran'), 'proud', 'proud']])},
        {who: 'sonyexec', p: [CES.vipR[0] + 0.7, 0, CES.vipR[2] + 3.4], gaze: [CES.nintendo[0], 1.6, CES.nintendo[2]], bg: true, act: 'idle', expr: 'happy'},
      );
      break;
    }

    // ------------------------------------------------------------------ betray: cancellation press conference
    case 'betray': {
      env = 'ces';
      P.push(
        {who: 'yamauchi', p: CES.nintendo, gaze: 'cam', talk: true,
          ...seq(lf, [
            [0, 'present', 'fake'],
            [W('betray', 'menggelar'), 'point', 'angry'],
            [W('betray', 'tanpa'), 'cross', 'smug'],
          ])},
        {who: 'philips', p: CES.partner, gaze: [CES.nintendo[0], 1.3, CES.nintendo[2]],
          ...seq(lf, [
            [0, 'idle', 'neutral'],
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
            [W('twist', 'membatalkan'), 'slump', 'shock'],
            [W('twist', 'Philips'), 'flex', 'grin'],
          ])},
        {who: 'ohga', p: [CES.watcher[0], 0, CES.watcher[2]], gaze: [CES.nintendo[0], 1.6, CES.nintendo[2]],
          ...seq(lf, [[0, 'cross', 'angry'], [W('twist', 'Philips'), 'slump', 'sad']])},
      );
      break;
    }

    // ------------------------------------------------------------------ shock: the business world reacts
    case 'shock': {
      env = 'press';
      P.push(
        {who: 'ohga', p: PRESS.ohga, gaze: 'cam',
          ...seq(lf, [
            [0, 'shrug', 'shock'],
            [W('shock', 'dipermalukan'), 'slump', 'sad'],
            [W('shock', 'publik'), 'cross', 'angry'],
          ])},
        {who: 'reporter', p: PRESS.repL, gaze: [PRESS.ohga[0], 1.3, PRESS.ohga[2]], talk: true,
          ...seq(lf, [[0, 'talk', 'surprised'], [W('shock', 'terkejut'), 'point', 'shock']])},
        {who: 'sonyexec', p: PRESS.repR, gaze: [PRESS.ohga[0], 1.3, PRESS.ohga[2]],
          ...seq(lf, [[0, 'idle', 'worried'], [W('shock', 'dipermalukan'), 'shrug', 'sad']])},
        {who: 'sonyexec2', p: PRESS.repBack, gaze: [PRESS.ohga[0], 1.3, PRESS.ohga[2]], bg: true, act: 'idle', expr: 'shock'},
      );
      break;
    }

    // ------------------------------------------------------------------ angry: Ohga's fury
    case 'angry': {
      env = 'board';
      P.push(
        {who: 'ohga', p: BOARD.ohgaHead, gaze: 'cam', talk: true,
          ...seq(lf, [
            [0, 'present', 'angry'],
            [W('angry', 'murka'), 'point', 'rage'],
            [W('angry', 'keluar'), 'cross', 'angry'],
            [W('angry', 'game'), 'slump', 'sad'],
          ])},
        {who: 'sonyexec', p: [BOARD.cx - 1.75, 0, 5.05], gaze: [BOARD.ohgaHead[0], 1.3, BOARD.ohgaHead[2]],
          ...seq(lf, [[0, 'idle', 'worried'], [W('angry', 'keluar'), 'shrug', 'sad']])},
        {who: 'sonyexec2', p: [BOARD.cx + 1.75, 0, 5.05], gaze: [BOARD.ohgaHead[0], 1.3, BOARD.ohgaHead[2]],
          ...seq(lf, [[0, 'cross', 'tired'], [W('angry', 'murka'), 'shrug', 'worried'], [W('angry', 'industri'), 'lookSide', 'sad']])},
        {who: 'kutaragi', p: [BOARD.cx + 3.1, 0, 4.75], gaze: [BOARD.ohgaHead[0], 1.3, BOARD.ohgaHead[2]], bg: true,
          ...seq(lf, [[0, 'think', 'neutral'], [W('angry', 'game'), 'cross', 'smirk']])},
      );
      break;
    }

    // ------------------------------------------------------------------ hero: Kutaragi challenges back
    case 'hero': {
      env = 'board';
      P.push(
        {who: 'kutaragi', p: BOARD.kutaragiHero, gaze: 'cam', talk: true,
          ...seq(lf, [
            [0, 'present', 'proud'],
            [W('hero', 'menantang'), 'point', 'angry'],
            [W('hero', 'sendiri'), 'flex', 'grin'],
          ])},
        {who: 'ohga', p: BOARD.ohgaHead, gaze: [BOARD.kutaragiHero[0], 1.35, BOARD.kutaragiHero[2]],
          ...seq(lf, [[0, 'idle', 'surprised'], [W('hero', 'Kutaragi'), 'point', 'shock'], [W('hero', 'sendiri'), 'proud', 'grin']])},
        {who: 'sonyexec', p: [BOARD.cx - 1.75, 0, 5.05], gaze: [BOARD.kutaragiHero[0], 1.35, BOARD.kutaragiHero[2]],
          ...seq(lf, [[0, 'cross', 'worried'], [W('hero', 'sendiri'), 'cheer', 'happy']])},
      );
      break;
    }

    // ------------------------------------------------------------------ build: the game division from zero
    case 'build': {
      env = 'lab';
      P.push(
        {who: 'kutaragi', p: LAB.kutaragi, gaze: [LAB.bench[0] + 0.4, 1.0, LAB.bench[2]], talk: true,
          ...seq(lf, [
            [0, 'present', 'proud'],
            [W('build', 'amarah'), 'point', 'angry'],
            [W('build', 'membangun'), 'present', 'proud'],
            [W('build', 'nol'), 'flex', 'grin'],
          ])},
        {who: 'dev', p: LAB.engL, gaze: [LAB.bench[0] - 1.2, 1.0, LAB.bench[2]],
          ...seq(lf, [[0, 'present', 'happy'], [W('build', 'nol'), 'cheer', 'grin']])},
        {who: 'sonyexec', p: LAB.engR, gaze: [LAB.bench[0] + 1.6, 1.0, LAB.bench[2]],
          ...seq(lf, [[0, 'idle', 'neutral'], [W('build', 'resmi'), 'present', 'proud']])},
      );
      break;
    }

    // ------------------------------------------------------------------ devs: CDs open the doors
    case 'devs': {
      env = 'studio';
      P.push(
        {who: 'kutaragi', p: [STUDIO.sonyOpen[0] - 0.4, 0, 1.4], gaze: [STUDIO.dev1[0], 1.3, STUDIO.dev1[2]], talk: true,
          ...seq(lf, [
            [0, 'present', 'proud'],
            [W('devs', 'murah'), 'point', 'smug'],
            [W('devs', 'pintu'), 'present', 'grin'],
          ])},
        {who: 'dev', p: STUDIO.dev1, gaze: [STUDIO.sonyOpen[0], 1.5, STUDIO.sonyOpen[2]],
          ...seq(lf, [[0, 'idle', 'happy'], [W('devs', 'murah'), 'present', 'surprised']])},
        {who: 'reporter', p: STUDIO.dev2, gaze: [STUDIO.cdSign[0], STUDIO.cdSign[1], STUDIO.cdSign[2]],
          ...seq(lf, [[0, 'cross', 'worried'], [W('devs', 'pintu'), 'proud', 'happy']])},
        {who: 'nintendoexec', p: STUDIO.dev3, gaze: [STUDIO.ninDoor[0], 1.4, STUDIO.ninDoor[2]], bg: true, act: 'idle', expr: 'tired'},
        {who: 'sonyexec', p: STUDIO.dev4, gaze: [STUDIO.sonyOpen[0], 1.4, STUDIO.sonyOpen[2]], bg: true, act: 'idle', expr: 'neutral'},
      );
      break;
    }

    // ------------------------------------------------------------------ switch: the defections
    case 'switch': {
      env = 'studio';
      const walk = ease(cl(lf / 96));
      P.push(
        {who: 'kutaragi', p: [156.0, 0, 2.2], gaze: [152.5, 1.3, 4.8], talk: true,
          ...seq(lf, [
            [0, 'present', 'proud'],
            [W('switch', 'Sony'), 'point', 'smug'],
            [W('switch', 'puluhan'), 'flex', 'grin'],
            [W('switch', 'Nintendo'), 'present', 'proud'],
          ])},
        {who: 'dev', p: [149.2 + walk * 4.0, 0, 4.9], gaze: [156.0, 1.3, 2.2], act: 'walk', expr: 'happy'},
        {who: 'nintendoexec2', p: [150.4 + walk * 3.4, 0, 6.0], gaze: [156.0, 1.3, 2.2], act: 'walk', expr: 'neutral'},
        {who: 'reporter', p: [147.6 + walk * 3.6, 0, 7.15], gaze: [156.0, 1.3, 2.2], act: 'walk', expr: 'happy'},
        {who: 'sonyexec', p: [STUDIO.desk[0] + 0.9, 0, STUDIO.desk[2] + 1.15], gaze: [153.0, 1.3, 5.0], bg: true, act: 'present', expr: 'happy'},
      );
      break;
    }

    // ------------------------------------------------------------------ launch: PS1 hits the market
    case 'launch': {
      env = 'store';
      P.push(
        {who: 'gamer', p: STORE.gamer, gaze: 'cam', talk: false,
          ...seq(lf, [
            [0, 'present', 'surprised'],
            [W('launch', 'diluncurkan'), 'cheer', 'grin'],
            [W('launch', 'meledak'), 'flex', 'grin'],
          ])},
        {who: 'vendor', p: STORE.clerk, gaze: [STORE.gamer[0], 1.2, STORE.gamer[2]], talk: true,
          ...seq(lf, [[0, 'present', 'happy'], [W('launch', 'diluncurkan'), 'cheer', 'grin']])},
        {who: 'sonyexec2', p: STORE.gamer2, gaze: [STORE.counter[0], 1.2, STORE.counter[2]], bg: true, act: 'bounce', expr: 'happy'},
      );
      break;
    }

    // ------------------------------------------------------------------ record: 100 million, the throne falls
    case 'record': {
      env = 'chart';
      P.push(
        {who: 'kutaragi', p: CHART.kutaragi, gaze: 'cam', talk: true,
          ...seq(lf, [
            [0, 'present', 'proud'],
            [W('record', 'seratus'), 'flex', 'grin'],
            [W('record', 'menggulingkan'), 'point', 'smug'],
            [W('record', 'Nintendo'), 'cheer', 'grin'],
          ])},
        {who: 'sonyexec', p: [CHART.podium[0] - 1.6, 0, CHART.podium[2] + 0.9], gaze: [CHART.podium[0], 1.5, CHART.podium[2]],
          ...seq(lf, [[0, 'idle', 'happy'], [W('record', 'menggulingkan'), 'cheer', 'grin']])},
        {who: 'yamauchi', p: [CHART.ninBar[0] + 1.6, 0, 6.0], gaze: [CHART.psBar[0], 2.6, CHART.psBar[2]], bg: true,
          ...seq(lf, [[0, 'cross', 'worried'], [W('record', 'menggulingkan'), 'slump', 'sad']])},
      );
      break;
    }

    // ------------------------------------------------------------------ karma: the plan eats its master
    case 'karma': {
      env = 'throne';
      P.push(
        {who: 'yamauchi', p: THRONE.yamauchiStand, gaze: [THRONE.psThrone[0], 1.1, THRONE.psThrone[2]],
          ...seq(lf, [
            [0, 'cross', 'worried'],
            [W('karma', 'licik'), 'point', 'angry'],
            [W('karma', 'senjata'), 'slump', 'sad'],
            [W('karma', 'sejarah'), 'cross', 'tired'],
          ])},
        {who: 'kutaragi', p: [THRONE.psThrone[0] + 2.6, 0, 3.65], gaze: 'cam',
          ...seq(lf, [[0, 'cross', 'smug'], [W('karma', 'tuan'), 'proud', 'grin']])},
      );
      break;
    }

    // ------------------------------------------------------------------ end: the rival it created
    case 'end': {
      env = 'throne';
      P.push(
        {who: 'yamauchi', p: THRONE.endSpot, gaze: 'cam', talk: true,
          ...seq(lf, [
            [0, 'present', 'proud'],
            [W('end', 'menjaga'), 'cross', 'smug'],
            [W('end', 'malah'), 'slump', 'worried'],
            [W('end', 'sendiri'), 'cross', 'sad'],
          ])},
        {who: 'kutaragi', p: [THRONE.endCrown[0] + 1.4, 0, THRONE.endCrown[2] + 0.9], gaze: [THRONE.endSpot[0], 1.3, THRONE.endSpot[2]], bg: true, act: 'cross', expr: 'smug'},
      );
      break;
    }
  }

  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things, clock: 13.5, nStoryCars: K.length, env};
}
