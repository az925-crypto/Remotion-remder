// Camera TAKES for 08_playstation: one continuous take per beat, keyed on the spoken words. Cuts land on beat
// boundaries so the eight dioramas read as a single 1991-1995 corporate story. Subject names match stage.ts.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {BOARD, CES, CHART, LAB, PRESS, STORE, STUDIO, THRONE} from './layout';

export const PROPS: Props = {
  proto: [[CES.proto[0], 1.2, CES.proto[2]], [0.5, 0.3, 0.35]],
  protoBoard: [[BOARD.proto[0], 1.05, BOARD.proto[2]], [0.85, 0.3, 0.5]],
  cdDeal: [[BOARD.kutaragiDeal[0], 1.08, BOARD.kutaragiDeal[2]], 0.18],
  crownTable: [[THRONE.crown[0], 1.05, THRONE.crown[2]], [0.35, 0.35, 0.35]],
  psThrone: [[THRONE.psThrone[0], 0.85, THRONE.psThrone[2]], [0.95, 0.55, 0.65]],
  benchGear: [[LAB.bench[0], 1.02, LAB.bench[2]], [1.15, 0.4, 0.55]],
  cdSign: [[STUDIO.cdSign[0], STUDIO.cdSign[1], STUDIO.cdSign[2]], [1.5, 0.55, 0.1]],
  tally: [[STUDIO.tally[0], STUDIO.tally[1], STUDIO.tally[2]], [2.2, 1.5, 0.1]],
  retailSign: [[STORE.sign[0], STORE.sign[1], STORE.sign[2]], [4.8, 1.5, 0.1]],
  psBar: [[CHART.psBar[0], 2.5, CHART.psBar[2]], [1.4, 4.7, 1.0]],
  fallenCrown: [[CHART.fallenCrown[0], 0.5, CHART.fallenCrown[2]], [0.45, 0.45, 0.45]],
  chartBoard: [[CHART.title[0], 3.1, CHART.title[2]], [7.7, 2.7, 0.2]],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'CES headline: the Nintendo president and his Sony partner, then the public humiliation.',
    keys: [
      K(R.hook, ['yamauchi', 'ohga'], 'FS', 12, 6, 44, {push: 1.05}),
      K(T('hook', 'membatalkan'), 'yamauchi', 'MS', 4, 3, 40, {move: 'dolly', lead: 0.25, dur: 0.7, push: 1.06}),
      K(T('hook', 'balas'), 'ohga', 'MS', -10, 3, 40, {move: 'arc', lead: 0.22, dur: 0.7, push: 1.06}),
    ],
  },
  {
    name: 'king',
    why: 'Nintendo rules the industry from its throne room.',
    keys: [
      K(R.king, ['yamauchi', 'nintendoexec'], 'FS', -12, 6, 44, {push: 1.04}),
      K(T('king', 'raja'), 'yamauchi', 'MS', 6, 3, 40, {move: 'arc', lead: 0.22, dur: 0.72, push: 1.06}),
    ],
  },
  {
    name: 'deal',
    why: 'Sony boardroom: the CD-console deal, sealed with a handshake.',
    keys: [
      K(R.deal, ['ohga', 'yamauchi'], 'FS', 8, 6, 44, {push: 1.05}),
      K(T('deal', 'Play'), 'kutaragi', 'MS', -14, 3, 40, {move: 'arc', lead: 0.22, dur: 0.7, push: 1.06}),
    ],
  },
  {
    name: 'stage',
    why: 'The Chicago CES keynote: Sony proudly announces the partnership.',
    keys: [
      K(R.stage, ['ohga', 'kutaragi'], 'FS', -10, 6, 46, {push: 1.04}),
      K(T('stage', 'dunia'), 'ohga', 'MS', 6, 3, 40, {move: 'dolly', lead: 0.22, dur: 0.7, push: 1.08}),
    ],
  },
  {
    name: 'betray',
    why: 'Next morning: Nintendo cancels Sony and names Philips instead.',
    keys: [
      K(R.betray, ['yamauchi', 'philips'], 'FS', 14, 6, 44, {push: 1.05}),
      K(T('betray', 'menggelar'), 'yamauchi', 'MS', 4, 3, 40, {move: 'dolly', lead: 0.22, dur: 0.65, push: 1.07}),
    ],
  },
  {
    name: 'twist',
    why: 'The new partner is presented; Sony watches from the aisle.',
    keys: [
      K(R.twist, ['yamauchi', 'philips'], 'FS', -12, 6, 44, {push: 1.05}),
      K(T('twist', 'Philips'), 'philips', 'MS', 6, 3, 40, {move: 'dolly', lead: 0.2, dur: 0.65, push: 1.07}),
    ],
  },
  {
    name: 'shock',
    why: 'Press room: the business world reacts to the humiliation.',
    keys: [
      K(R.shock, ['ohga', 'reporter'], 'FS', 10, 5, 44, {push: 1.05}),
      K(T('shock', 'dipermalukan'), 'ohga', 'MS', -8, 3, 40, {move: 'dolly', lead: 0.22, dur: 0.7, push: 1.08}),
    ],
  },
  {
    name: 'angry',
    why: 'Sony boardroom: Ohga furious, executives ready to quit.',
    keys: [
      K(R.angry, ['ohga', 'sonyexec'], 'FS', -10, 6, 44, {push: 1.05}),
      K(T('angry', 'murka'), 'ohga', 'MS', 6, 3, 38, {move: 'dolly', lead: 0.2, dur: 0.62, push: 1.08}),
      K(T('angry', 'keluar'), 'sonyexec', 'MS', -14, 3, 40, {move: 'arc', lead: 0.22, dur: 0.72, push: 1.05}),
    ],
  },
  {
    name: 'hero',
    why: 'Kutaragi stands and challenges the room: build our own console.',
    keys: [
      K(R.hero, 'kutaragi', 'MS', 6, 4, 40, {push: 1.05}),
      K(T('hero', 'sendiri'), 'kutaragi', 'CU', 2, 3, 36, {move: 'dolly', lead: 0.2, dur: 0.6, push: 1.08}),
    ],
  },
  {
    name: 'build',
    why: 'Sony lab: the game division is built from zero.',
    keys: [
      K(R.build, ['kutaragi', 'dev'], 'FS', -12, 7, 46, {push: 1.05}),
      K(T('build', 'nol'), ['kutaragi', 'prop:benchGear'], 'MS', 8, 3, 40, {move: 'dolly', lead: 0.22, dur: 0.7, push: 1.07}),
    ],
  },
  {
    name: 'devs',
    why: 'Cheap CDs open the doors: developers line up for Sony.',
    keys: [
      K(R.devs, ['kutaragi', 'dev'], 'FS', 14, 6, 46, {push: 1.04}),
      K(T('devs', 'murah'), 'prop:cdSign', 'CU', -2, 4, 34, {move: 'dolly', lead: 0.2, dur: 0.6, push: 1.1}),
      K(T('devs', 'pintu'), ['kutaragi', 'dev'], 'MS', 8, 3, 40, {move: 'arc', lead: 0.22, dur: 0.7, push: 1.05}),
    ],
  },
  {
    name: 'switch',
    why: 'Studios defect: one, two, dozens walk from Nintendo to Sony.',
    keys: [
      K(R.switch, ['dev', 'nintendoexec2'], 'FS', -10, 6, 46, {push: 1.04}),
      K(T('switch', 'Nintendo'), 'kutaragi', 'MS', 4, 3, 40, {move: 'arc', lead: 0.22, dur: 0.72, push: 1.06}),
    ],
  },
  {
    name: 'launch',
    why: 'Launch day: the market explodes in the game store.',
    keys: [
      K(R.launch, 'gamer', 'FS', -14, 5, 44, {push: 1.05}),
      K(T('launch', 'diluncurkan'), 'gamer', 'MS', 8, 3, 40, {move: 'arc', lead: 0.2, dur: 0.65, push: 1.07}),
      K(T('launch', 'meledak'), ['gamer', 'vendor'], 'FS', -8, 5, 46, {move: 'pan', lead: 0.2, dur: 0.7, push: 1.04}),
    ],
  },
  {
    name: 'record',
    why: '100 million units: the PlayStation bar towers over Nintendo.',
    keys: [
      K(R.record, 'kutaragi', 'WS', -10, 8, 46, {push: 1.04}),
      K(T('record', 'seratus'), 'kutaragi', 'MS', 6, 3, 40, {move: 'dolly', lead: 0.22, dur: 0.7, push: 1.07}),
      K(T('record', 'menggulingkan'), 'prop:fallenCrown', 'CU', -8, 22, 36, {move: 'arc', lead: 0.2, dur: 0.65, push: 1.1}),
    ],
  },
  {
    name: 'karma',
    why: 'The throne room again: the plan has become Sony\'s weapon.',
    keys: [
      K(R.karma, ['yamauchi', 'prop:psThrone'], 'FS', -12, 5, 44, {push: 1.04}),
      K(T('karma', 'senjata'), 'yamauchi', 'MS', 6, 3, 40, {move: 'dolly', lead: 0.22, dur: 0.7, push: 1.08}),
    ],
  },
  {
    name: 'end',
    why: 'Final pull-out: Nintendo wanted to protect its kingdom, and made its biggest rival.',
    keys: [
      K(R.end, ['yamauchi', 'prop:psThrone'], 'FS', 8, 4, 46, {push: 0.97}),
      K(T('end', 'sendiri'), 'yamauchi', 'MS', -6, 3, 40, {move: 'dolly', lead: 0.3, dur: 1.2, push: 1.04}),
    ],
  },
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [
  {t: T('shock', 'dipermalukan'), a: 0.55},
  {t: T('shock', 'publik'), a: 0.4},
  {t: T('launch', 'meledak'), a: 0.25},
];
