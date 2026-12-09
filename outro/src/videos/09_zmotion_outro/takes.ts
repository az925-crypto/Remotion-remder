// Camera TAKES for 09_zmotion_outro: lively creator-studio framing with Subscribe & Like clicks + finale pull-out.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
import {STAGE} from './layout';

export const PROPS: Props = {
  logo: [STAGE.logo, [0.9, 0.9, 0.15]],
  subBtn: [STAGE.subBtn, [0.8, 0.35, 0.15]],
  likeBtn: [STAGE.likeBtn, [0.75, 0.35, 0.15]],
};

export const TAKES: Take[] = [
  {
    name: 'intro',
    why: 'Energetic studio opening as the Zmotion host walks onto center stage under the glowing Zmotion emblem.',
    keys: [
      K(R.intro, ['youngman', 'prop:logo'], 'FS', -12, 8, 46, {arc: 10, crane: -3, push: 1.05}),
    ],
  },
  {
    name: 'cta',
    why: 'Arc smoothly to frame Subscribe click & bell ring, then sweep right for the Like pop.',
    keys: [
      K(R.cta, ['youngman', 'prop:subBtn'], 'FS', 10, 4, 44, {move: 'arc', lead: 0.16, dur: 0.45, push: 1.06}),
      K(3.15, ['youngman', 'prop:likeBtn'], 'FS', -10, 4, 44, {move: 'arc', lead: 0.16, dur: 0.42, push: 1.06}),
    ],
  },
  {
    name: 'brand',
    why: 'Symmetrical celebratory finale framing host, glowing Zmotion logo, and both lit Subscribe & Like buttons.',
    keys: [
      K(R.brand, ['youngman', 'prop:logo', 'prop:subBtn', 'prop:likeBtn'], 'FS', 0, 5, 48, {move: 'dolly', lead: 0.18, dur: 0.55, push: 0.96}),
    ],
  },
];

export const KICKS: Kick[] = [
  {t: 62 / 30, a: 0.14, z: 0.08},
  {t: 102 / 30, a: 0.14, z: 0.08},
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [
  {t: 62 / 30, a: 0.22},
  {t: 102 / 30, a: 0.22},
];
