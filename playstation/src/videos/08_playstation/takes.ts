// Camera TAKES for 08_playstation (v3): room-filling establishing shots (no open-top diorama sky leaks),
// prop-driven storytelling, varied elevation/crane/low-angle/whip/pullpush dynamics, and impact KICKS.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {BOARD, CES, CHART, LAB, PRESS, STORE, STUDIO, THRONE} from './layout';

export const PROPS: Props = {
  cesScreen: [[CES.screen[0], 2.45, CES.screen[2]], [2.2, 1.1, 0.2]],
  proto: [[CES.proto[0], 1.15, CES.proto[2]], [0.55, 0.35, 0.4]],
  protoBoard: [[BOARD.proto[0], 1.05, BOARD.proto[2]], [0.85, 0.35, 0.5]],
  cdDeal: [[BOARD.kutaragiDeal[0], 1.08, BOARD.kutaragiDeal[2]], 0.22],
  crownTable: [[THRONE.crown[0], 1.05, THRONE.crown[2]], [0.4, 0.4, 0.4]],
  psThrone: [[THRONE.psThrone[0], 0.95, THRONE.psThrone[2]], [0.95, 0.6, 0.65]],
  newsWall: [[PRESS.newsWall[0], 2.2, PRESS.newsWall[2]], [2.0, 1.0, 0.2]],
  benchGear: [[LAB.bench[0], 1.05, LAB.bench[2]], [1.3, 0.45, 0.5]],
  cdSign: [[STUDIO.cdSign[0], STUDIO.cdSign[1], STUDIO.cdSign[2]], [1.4, 0.55, 0.15]],
  tally: [[STUDIO.tally[0], STUDIO.tally[1], STUDIO.tally[2]], [1.5, 1.0, 0.15]],
  retailSign: [[STORE.sign[0], 2.5, STORE.sign[2]], [2.4, 1.1, 0.2]],
  kiosk: [[STORE.kiosk[0], 1.35, 4.82], [0.75, 0.85, 0.2]],
  pyramid: [[STORE.pyramid[0], 0.95, 3.82], [1.0, 0.85, 0.2]],
  psBar: [[CHART.psBar[0], 2.75, 2.02], [1.2, 2.0, 0.2]],
  fallenCrown: [[CHART.fallenCrown[0], 0.42, CHART.fallenCrown[2]], [0.45, 0.4, 0.45]],
  chartBoard: [[CHART.cx, 2.8, 0.8], [4.2, 2.0, 0.6]],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'Full CES stage establish inside hall (full banner + prototype), then whip to Yamauchi and arc to Ohga.',
    keys: [
      K(R.hook, ['yamauchi', 'ohga', 'prop:proto'], 'FS', 12, 7, 46, {push: 1.06}),
      K(T('hook', 'membatalkan'), 'yamauchi', 'MS', -12, 2, 40, {move: 'whip', lead: 0.18, dur: 0.36, push: 1.08}),
      K(T('hook', 'balas'), ['ohga', 'prop:proto'], 'FS', 16, 4, 44, {move: 'arc', lead: 0.22, dur: 0.7, push: 1.06}),
    ],
  },
  {
    name: 'king',
    why: 'High crane-down establishing the full red-carpet throne room & crown table, then heroic low-angle on Yamauchi.',
    keys: [
      K(R.king, ['yamauchi', 'prop:crownTable'], 'FS', -14, 13, 48, {crane: -6, push: 1.07}),
      K(T('king', 'raja'), 'yamauchi', 'MS', 8, -2, 40, {move: 'dolly', lead: 0.22, dur: 0.75, push: 1.08}),
    ],
  },
  {
    name: 'deal',
    why: 'Full Sony boardroom with skyline window & table, then dolly to Kutaragi presenting the CD console prototype.',
    keys: [
      K(R.deal, ['ohga', 'yamauchi', 'prop:protoBoard'], 'FS', 14, 8, 46, {push: 1.05}),
      K(T('deal', 'konsol'), ['prop:protoBoard', 'kutaragi'], 'MS', -16, 5, 40, {move: 'dolly', lead: 0.22, dur: 0.72, push: 1.08}),
    ],
  },
  {
    name: 'stage',
    why: 'Sweeping CES stage as Ohga walks toward the PlayStation prototype beneath the keynote banner.',
    keys: [
      K(R.stage, ['ohga', 'prop:proto'], 'FS', -14, 7, 48, {arc: 14, push: 1.05}),
      K(T('stage', 'dunia'), ['ohga', 'prop:proto'], 'FS', 10, 2, 44, {move: 'dolly', lead: 0.24, dur: 0.75, push: 1.07}),
    ],
  },
  {
    name: 'betray',
    why: 'Full reveal of the NINTENDO CANCELLED / PHILIPS banner as Philips enters, then dramatic pullpush on Yamauchi.',
    keys: [
      K(R.betray, ['yamauchi', 'philips'], 'FS', 10, 7, 48, {push: 1.05}),
      K(T('betray', 'menggelar'), 'yamauchi', 'MS', -8, 2, 38, {move: 'pullpush', lead: 0.2, dur: 0.55, push: 1.1}),
    ],
  },
  {
    name: 'twist',
    why: 'Philips celebrates with Yamauchi, then whip across the hall to Ohga watching humiliated from the aisle.',
    keys: [
      K(R.twist, ['yamauchi', 'philips'], 'FS', -18, 6, 46, {push: 1.05}),
      K(T('twist', 'Philips'), 'ohga', 'MS', 20, 5, 40, {move: 'whip', lead: 0.18, dur: 0.42, push: 1.08}),
    ],
  },
  {
    name: 'shock',
    why: 'Press room showing the NINTENDO BETRAYS newspaper wall & reporters inside the room, then pullpush on shocked Ohga.',
    keys: [
      K(R.shock, ['ohga', 'reporter'], 'FS', 10, 6, 46, {push: 1.06}),
      K(T('shock', 'dipermalukan'), 'ohga', 'MS', -10, 2, 38, {move: 'pullpush', lead: 0.2, dur: 0.52, push: 1.1}),
    ],
  },
  {
    name: 'angry',
    why: 'Boardroom as Ohga paces in fury, pullpush on his rage, then whip to nervous executives.',
    keys: [
      K(R.angry, ['ohga', 'sonyexec', 'sonyexec2'], 'FS', -12, 7, 46, {push: 1.06}),
      K(T('angry', 'murka'), 'ohga', 'MS', 8, -1, 38, {move: 'pullpush', lead: 0.18, dur: 0.46, push: 1.1}),
      K(T('angry', 'keluar'), ['sonyexec', 'sonyexec2'], 'FS', -16, 4, 44, {move: 'whip', lead: 0.2, dur: 0.42, push: 1.05}),
    ],
  },
  {
    name: 'hero',
    why: 'Arc around Kutaragi striding forward in the boardroom, then heroic low-angle push on "konsol sendiri!".',
    keys: [
      K(R.hero, ['kutaragi', 'sonyexec'], 'FS', 18, 6, 44, {arc: -14, push: 1.05}),
      K(T('hero', 'sendiri'), 'kutaragi', 'MCU', -4, -2, 36, {move: 'dolly', lead: 0.2, dur: 0.56, push: 1.1}),
    ],
  },
  {
    name: 'build',
    why: 'Crane-down over the Sony engineering lab & workbench (staying inside walls), then focus on console/CD gear.',
    keys: [
      K(R.build, ['kutaragi', 'dev', 'prop:benchGear'], 'FS', -12, 10, 46, {crane: -4, push: 1.06}),
      K(T('build', 'nol'), ['prop:benchGear', 'kutaragi'], 'FS', 14, 6, 42, {move: 'dolly', lead: 0.22, dur: 0.72, push: 1.08}),
    ],
  },
  {
    name: 'devs',
    why: 'Developer-relations hall with doors & 30+ tally inside room, push to CD sign, then arc to Kutaragi welcoming devs.',
    keys: [
      K(R.devs, ['kutaragi', 'dev'], 'FS', 12, 7, 46, {push: 1.05}),
      K(T('devs', 'murah'), 'prop:cdSign', 'CU', -4, 4, 36, {move: 'dolly', lead: 0.2, dur: 0.56, push: 1.1}),
      K(T('devs', 'pintu'), ['kutaragi', 'dev'], 'FS', 16, 5, 44, {move: 'arc', lead: 0.22, dur: 0.68, push: 1.06}),
    ],
  },
  {
    name: 'switch',
    why: 'Sweeping hall shot tracking studios crossing from Nintendo to Sony, then whip to triumphant Kutaragi.',
    keys: [
      K(R.switch, ['dev', 'nintendoexec2'], 'FS', -14, 9, 48, {arc: 16, push: 1.04}),
      K(T('switch', 'Nintendo'), ['kutaragi', 'dev'], 'FS', 12, 4, 44, {move: 'whip', lead: 0.2, dur: 0.45, push: 1.07}),
    ],
  },
  {
    name: 'launch',
    why: 'Crane-down into the game store (shelves, pyramid, kiosk, sign), arc to gamer at kiosk, then launch explosion.',
    keys: [
      K(R.launch, ['prop:retailSign', 'gamer', 'vendor'], 'FS', -12, 10, 48, {crane: -4, push: 1.05}),
      K(T('launch', 'diluncurkan'), ['gamer', 'prop:kiosk'], 'FS', 14, 5, 44, {move: 'arc', lead: 0.2, dur: 0.65, push: 1.07}),
      K(T('launch', 'meledak'), ['gamer', 'vendor', 'prop:pyramid'], 'FS', -10, 7, 46, {move: 'dolly', lead: 0.2, dur: 0.65, push: 1.05}),
    ],
  },
  {
    name: 'record',
    why: 'Sales-record arena showing 100M PlayStation bar & scoreboard, low-angle climb, then whip to fallen crown.',
    keys: [
      K(R.record, ['prop:chartBoard', 'kutaragi'], 'FS', -10, 8, 50, {push: 1.04}),
      K(T('record', 'seratus'), ['prop:psBar', 'kutaragi'], 'FS', 12, -2, 46, {move: 'dolly', lead: 0.22, dur: 0.72, push: 1.07}),
      K(T('record', 'menggulingkan'), ['prop:fallenCrown', 'yamauchi'], 'FS', -14, 9, 44, {move: 'whip', lead: 0.2, dur: 0.48, push: 1.08}),
    ],
  },
  {
    name: 'karma',
    why: 'Throne room revealing PlayStation seated on Nintendo\'s golden throne inside walls, then dolly to Yamauchi.',
    keys: [
      K(R.karma, ['yamauchi', 'prop:psThrone', 'kutaragi'], 'FS', -12, 8, 46, {push: 1.05}),
      K(T('karma', 'senjata'), ['yamauchi', 'prop:psThrone'], 'FS', 10, 4, 44, {move: 'dolly', lead: 0.24, dur: 0.75, push: 1.07}),
    ],
  },
  {
    name: 'end',
    why: 'Closing pull-out tableau inside the throne room: Yamauchi, Kutaragi, and PlayStation on the golden throne.',
    keys: [
      K(R.end, ['yamauchi', 'prop:psThrone'], 'FS', 12, 5, 44, {push: 0.96}),
      K(T('end', 'sendiri'), ['yamauchi', 'prop:psThrone', 'kutaragi'], 'FS', -8, 8, 48, {move: 'dolly', lead: 0.28, dur: 1.3, push: 0.97}),
    ],
  },
];

export const KICKS: Kick[] = [
  {t: T('hook', 'membatalkan'), a: 0.14, z: 0.08},
  {t: T('betray', 'menggelar'), a: 0.16, z: 0.09},
  {t: T('shock', 'dipermalukan'), a: 0.16, z: 0.08},
  {t: T('angry', 'murka'), a: 0.18, z: 0.1},
  {t: T('hero', 'sendiri'), a: 0.16, z: 0.08},
  {t: T('launch', 'meledak'), a: 0.18, z: 0.1},
  {t: T('record', 'seratus'), a: 0.18, z: 0.1},
  {t: T('karma', 'senjata'), a: 0.14, z: 0.07},
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [
  {t: T('shock', 'dipermalukan'), a: 0.55},
  {t: T('shock', 'publik'), a: 0.4},
  {t: T('launch', 'meledak'), a: 0.3},
  {t: T('record', 'seratus'), a: 0.25},
];
