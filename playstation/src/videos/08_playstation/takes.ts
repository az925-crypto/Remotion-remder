// Camera TAKES for 08_playstation (v2): environment-first establishing shots, prop-driven storytelling,
// varied elevation/crane/low-angle/whip/pullpush dynamics, and impact KICKS so all 8 dioramas shine.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {BOARD, CES, CHART, LAB, PRESS, STORE, STUDIO, THRONE} from './layout';

export const PROPS: Props = {
  cesScreen: [[CES.screen[0], 2.55, CES.screen[2]], [3.8, 1.75, 0.2]],
  proto: [[CES.proto[0], 1.15, CES.proto[2]], [0.55, 0.35, 0.4]],
  protoBoard: [[BOARD.proto[0], 1.05, BOARD.proto[2]], [0.85, 0.35, 0.5]],
  cdDeal: [[BOARD.kutaragiDeal[0], 1.08, BOARD.kutaragiDeal[2]], 0.22],
  crownTable: [[THRONE.crown[0], 1.05, THRONE.crown[2]], [0.4, 0.4, 0.4]],
  psThrone: [[THRONE.psThrone[0], 0.95, THRONE.psThrone[2]], [1.05, 0.65, 0.7]],
  newsWall: [[PRESS.newsWall[0], 2.35, PRESS.newsWall[2]], [3.6, 1.6, 0.2]],
  benchGear: [[LAB.bench[0], 1.05, LAB.bench[2]], [1.5, 0.45, 0.55]],
  cdSign: [[STUDIO.cdSign[0], STUDIO.cdSign[1], STUDIO.cdSign[2]], [1.4, 0.55, 0.15]],
  tally: [[STUDIO.tally[0], STUDIO.tally[1], STUDIO.tally[2]], [2.2, 1.4, 0.15]],
  retailSign: [[STORE.sign[0], 2.6, STORE.sign[2]], [3.4, 1.4, 0.2]],
  kiosk: [[STORE.kiosk[0], 1.35, 4.82], [0.75, 0.85, 0.2]],
  pyramid: [[STORE.pyramid[0], 0.95, 3.82], [1.0, 0.85, 0.2]],
  psBar: [[CHART.psBar[0], 2.75, 2.02], [1.3, 2.2, 0.2]],
  fallenCrown: [[CHART.fallenCrown[0], 0.42, CHART.fallenCrown[2]], [0.45, 0.4, 0.45]],
  chartBoard: [[CHART.cx, 2.9, 0.8], [5.4, 2.4, 0.8]],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'Wide CES stage establish showing full banner + prototype, then whip to Yamauchi and arc to Ohga.',
    keys: [
      K(R.hook, ['yamauchi', 'ohga', 'prop:proto'], 'WS', 14, 11, 50, {push: 1.06}),
      K(T('hook', 'membatalkan'), 'yamauchi', 'MS', -12, 2, 40, {move: 'whip', lead: 0.18, dur: 0.36, push: 1.08}),
      K(T('hook', 'balas'), ['ohga', 'prop:proto'], 'FS', 18, 5, 44, {move: 'arc', lead: 0.22, dur: 0.7, push: 1.06}),
    ],
  },
  {
    name: 'king',
    why: 'High crane-down establishing the full red-carpet throne room & crown table, then heroic low-angle on Yamauchi.',
    keys: [
      K(R.king, ['yamauchi', 'prop:crownTable'], 'WS', -14, 16, 50, {crane: -7, push: 1.08}),
      K(T('king', 'raja'), 'yamauchi', 'MS', 8, -2, 40, {move: 'dolly', lead: 0.22, dur: 0.75, push: 1.08}),
    ],
  },
  {
    name: 'deal',
    why: 'Wide Sony boardroom with skyline window & table, then dolly to Kutaragi presenting the CD console prototype.',
    keys: [
      K(R.deal, ['ohga', 'yamauchi', 'prop:protoBoard'], 'WS', 16, 12, 48, {push: 1.05}),
      K(T('deal', 'konsol'), ['prop:protoBoard', 'kutaragi'], 'MS', -16, 6, 40, {move: 'dolly', lead: 0.22, dur: 0.72, push: 1.08}),
    ],
  },
  {
    name: 'stage',
    why: 'Sweeping wide CES stage as Ohga walks toward the PlayStation prototype beneath the full keynote banner.',
    keys: [
      K(R.stage, ['ohga', 'prop:proto'], 'WS', -16, 10, 50, {arc: 14, push: 1.05}),
      K(T('stage', 'dunia'), ['ohga', 'prop:proto'], 'FS', 10, 2, 44, {move: 'dolly', lead: 0.24, dur: 0.75, push: 1.07}),
    ],
  },
  {
    name: 'betray',
    why: 'Wide reveal of the NINTENDO CANCELLED / PHILIPS banner as Philips enters, then dramatic pullpush on Yamauchi.',
    keys: [
      K(R.betray, ['yamauchi', 'philips', 'prop:cesScreen'], 'WS', 12, 9, 52, {push: 1.05}),
      K(T('betray', 'menggelar'), 'yamauchi', 'MS', -8, 2, 38, {move: 'pullpush', lead: 0.2, dur: 0.55, push: 1.1}),
    ],
  },
  {
    name: 'twist',
    why: 'Philips celebrates with Yamauchi, then whip across the hall to Ohga watching humiliated from the aisle.',
    keys: [
      K(R.twist, ['yamauchi', 'philips'], 'FS', -18, 7, 46, {push: 1.05}),
      K(T('twist', 'Philips'), 'ohga', 'MS', 20, 6, 40, {move: 'whip', lead: 0.18, dur: 0.42, push: 1.08}),
    ],
  },
  {
    name: 'shock',
    why: 'Wide press room showing the NINTENDO BETRAYS newspaper wall & reporters, then pullpush on shocked Ohga.',
    keys: [
      K(R.shock, ['ohga', 'reporter', 'prop:newsWall'], 'WS', 14, 10, 50, {push: 1.05}),
      K(T('shock', 'dipermalukan'), 'ohga', 'MS', -10, 2, 38, {move: 'pullpush', lead: 0.2, dur: 0.52, push: 1.1}),
    ],
  },
  {
    name: 'angry',
    why: 'Wide boardroom as Ohga paces in fury, pullpush on his rage, then whip to nervous executives.',
    keys: [
      K(R.angry, ['ohga', 'sonyexec', 'sonyexec2'], 'WS', -14, 12, 48, {push: 1.06}),
      K(T('angry', 'murka'), 'ohga', 'MS', 8, -1, 38, {move: 'pullpush', lead: 0.18, dur: 0.46, push: 1.1}),
      K(T('angry', 'keluar'), ['sonyexec', 'sonyexec2'], 'FS', -16, 5, 44, {move: 'whip', lead: 0.2, dur: 0.42, push: 1.05}),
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
    why: 'High crane-down over the Sony engineering lab & workbench, then close focus on console/CD gear.',
    keys: [
      K(R.build, ['kutaragi', 'dev', 'prop:benchGear'], 'WS', -16, 15, 50, {crane: -6, push: 1.06}),
      K(T('build', 'nol'), ['prop:benchGear', 'kutaragi'], 'FS', 14, 7, 42, {move: 'dolly', lead: 0.22, dur: 0.72, push: 1.08}),
    ],
  },
  {
    name: 'devs',
    why: 'Wide developer-relations hall with both doors & 30+ tally, push to CD sign, then arc to Kutaragi welcoming devs.',
    keys: [
      K(R.devs, ['prop:tally', 'kutaragi', 'dev'], 'WS', 14, 11, 50, {push: 1.05}),
      K(T('devs', 'murah'), 'prop:cdSign', 'CU', -4, 4, 36, {move: 'dolly', lead: 0.2, dur: 0.56, push: 1.1}),
      K(T('devs', 'pintu'), ['kutaragi', 'dev'], 'FS', 16, 5, 44, {move: 'arc', lead: 0.22, dur: 0.68, push: 1.06}),
    ],
  },
  {
    name: 'switch',
    why: 'High sweeping wide shot tracking studios crossing from Nintendo to Sony, then whip to triumphant Kutaragi.',
    keys: [
      K(R.switch, ['dev', 'nintendoexec2', 'prop:tally'], 'WS', -16, 15, 52, {arc: 16, push: 1.04}),
      K(T('switch', 'Nintendo'), ['kutaragi', 'dev'], 'FS', 12, 4, 44, {move: 'whip', lead: 0.2, dur: 0.45, push: 1.07}),
    ],
  },
  {
    name: 'launch',
    why: 'High crane-down into the full game store (shelves, pyramid, kiosk, sign), arc to gamer at kiosk, then wide explosion.',
    keys: [
      K(R.launch, ['prop:retailSign', 'gamer', 'vendor'], 'WS', -14, 14, 52, {crane: -6, push: 1.05}),
      K(T('launch', 'diluncurkan'), ['gamer', 'prop:kiosk'], 'FS', 14, 5, 44, {move: 'arc', lead: 0.2, dur: 0.65, push: 1.07}),
      K(T('launch', 'meledak'), ['gamer', 'vendor', 'prop:pyramid'], 'WS', -10, 8, 48, {move: 'dolly', lead: 0.2, dur: 0.65, push: 1.05}),
    ],
  },
  {
    name: 'record',
    why: 'Full sales-record arena showing 100M PlayStation bar towering over Nintendo, low-angle climb, then whip to fallen crown.',
    keys: [
      K(R.record, ['prop:chartBoard', 'kutaragi'], 'WS', -12, 9, 54, {push: 1.04}),
      K(T('record', 'seratus'), ['prop:psBar', 'kutaragi'], 'FS', 12, -2, 48, {move: 'dolly', lead: 0.22, dur: 0.72, push: 1.07}),
      K(T('record', 'menggulingkan'), ['prop:fallenCrown', 'yamauchi'], 'FS', -14, 10, 44, {move: 'whip', lead: 0.2, dur: 0.48, push: 1.08}),
    ],
  },
  {
    name: 'karma',
    why: 'Wide throne room revealing PlayStation seated on Nintendo\'s golden throne, then slow dolly to Yamauchi.',
    keys: [
      K(R.karma, ['yamauchi', 'prop:psThrone', 'kutaragi'], 'WS', -14, 12, 50, {push: 1.05}),
      K(T('karma', 'senjata'), ['yamauchi', 'prop:psThrone'], 'FS', 10, 4, 44, {move: 'dolly', lead: 0.24, dur: 0.75, push: 1.07}),
    ],
  },
  {
    name: 'end',
    why: 'Closing pull-out + high crane tableau: Yamauchi, Kutaragi, and the PlayStation console on the golden throne.',
    keys: [
      K(R.end, ['yamauchi', 'prop:psThrone'], 'FS', 14, 5, 46, {push: 0.94}),
      K(T('end', 'sendiri'), ['yamauchi', 'prop:psThrone', 'kutaragi'], 'WS', -8, 13, 52, {move: 'dolly', lead: 0.28, dur: 1.3, push: 0.96}),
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
