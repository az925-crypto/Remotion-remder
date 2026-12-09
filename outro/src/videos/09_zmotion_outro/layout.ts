// Shared coordinates for 09_zmotion_outro: enclosed Zmotion creator studio stage.
import type {V3} from '../../engine/core/clock';

export type Env = 'studio';

export const STAGE = {
  cx: 0,
  backZ: -0.7,
  w: 14,
  frontZ: 10.5,
  hostStart: [-1.45, 0, 4.15] as V3,
  hostCenter: [0, 0, 3.85] as V3,
  logo: [0, 2.55, -0.35] as V3,
  subBtn: [-0.95, 1.48, 1.35] as V3,
  likeBtn: [0.95, 1.48, 1.35] as V3,
};
