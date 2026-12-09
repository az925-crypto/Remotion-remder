// Staging for 09_zmotion_outro (v2): synced to real ElevenLabs Mike VO ("Jangan lupa subscribe dan like Zmotion!").
import {cl, ease, shotAt, TOTAL, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import {STAGE, type Env} from './layout';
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
  const enter = ease(cl(f / 18));
  const x = STAGE.hostStart[0] + (STAGE.hostCenter[0] - STAGE.hostStart[0]) * enter;
  const z = STAGE.hostStart[2] + (STAGE.hostCenter[2] - STAGE.hostStart[2]) * enter;

  const gaze: 'cam' | V3 =
    f >= 38 && f < 60
      ? [STAGE.subBtn[0], STAGE.subBtn[1], STAGE.subBtn[2]]
      : f >= 60 && f < 80
        ? [STAGE.likeBtn[0], STAGE.likeBtn[1], STAGE.likeBtn[2]]
        : 'cam';

  const P: PersonP[] = [
    {
      who: 'youngman',
      p: [x, 0, z],
      gaze,
      talk: f >= 16 && f < 96,
      ...seq(f, [
        [0, 'walk', 'happy'],
        [18, 'present', 'grin'],
        [38, 'point', 'grin'],
        [62, 'point', 'happy'],
        [82, 'cheer', 'grin'],
      ]),
    },
  ];

  const K: CarP[] = [];
  const Mt: MeterP[] = [];
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 16.5, nStoryCars: 0, env: 'studio'};
}
