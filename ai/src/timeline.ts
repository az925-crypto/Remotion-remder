export interface SceneConfig {
  id: string;
  startFrame: number;
  durationInFrames: number;
  durationInSeconds: number;
  audioStart?: number;
  audioEnd?: number;
  audioLeadIn?: number;
}

/**
 * VO Timeline calculated from actual ElevenLabs audio transcript (data/timings.json).
 * Follows spec rule: 0.3s lead + vo_seconds + 0.4s exit, with 0.4s (12 frames) overlap.
 */
export const VO_SCENES: SceneConfig[] = [
  {
    id: "s01",
    startFrame: 0,
    durationInFrames: 86,
    durationInSeconds: 2.867,
    audioStart: 0.0,
    audioEnd: 2.16,
    audioLeadIn: 0.3,
  },
  {
    id: "s02",
    startFrame: 74, // 0 + 86 - 12
    durationInFrames: 112,
    durationInSeconds: 3.733,
    audioStart: 2.50,
    audioEnd: 5.54,
    audioLeadIn: 0.3,
  },
  {
    id: "cp",
    startFrame: 174, // 74 + 112 - 12
    durationInFrames: 120,
    durationInSeconds: 4.0,
  },
  {
    id: "s03",
    startFrame: 282, // 174 + 120 - 12
    durationInFrames: 155,
    durationInSeconds: 5.167,
    audioStart: 8.72,
    audioEnd: 13.18,
    audioLeadIn: 0.3,
  },
  {
    id: "s04",
    startFrame: 425, // 282 + 155 - 12
    durationInFrames: 192,
    durationInSeconds: 6.40,
    audioStart: 14.04,
    audioEnd: 19.74,
    audioLeadIn: 0.3,
  },
  {
    id: "s05",
    startFrame: 605, // 425 + 192 - 12
    durationInFrames: 153,
    durationInSeconds: 5.10,
    audioStart: 20.80,
    audioEnd: 25.18,
    audioLeadIn: 0.3,
  },
];

export const TOTAL_VO_FRAMES = 605 + 153; // 758 frames = ~25.27s

/**
 * Preview Timeline: exact 18.9s / 567 frames matching preview.html
 */
export const PREVIEW_SCENES: SceneConfig[] = [
  {
    id: "s01",
    startFrame: 0,
    durationInFrames: 65,
    durationInSeconds: 2.17,
  },
  {
    id: "s02",
    startFrame: 53,
    durationInFrames: 85,
    durationInSeconds: 2.83,
  },
  {
    id: "cp",
    startFrame: 126,
    durationInFrames: 120,
    durationInSeconds: 4.0,
  },
  {
    id: "s03",
    startFrame: 234,
    durationInFrames: 117,
    durationInSeconds: 3.90,
  },
  {
    id: "s04",
    startFrame: 339,
    durationInFrames: 133,
    durationInSeconds: 4.43,
  },
  {
    id: "s05",
    startFrame: 460,
    durationInFrames: 107,
    durationInSeconds: 3.54,
  },
];

export const TOTAL_PREVIEW_FRAMES = 567; // 18.9s at 30fps
