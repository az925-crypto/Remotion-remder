import React from "react";
import {EZ, prog} from "../mograph_kit";
import {PALETTE} from "../theme";

interface StrokeProps {
  frame: number;
  startFrame: number;
  duration?: number;
  color?: string;
  strokeWidth?: number;
  style?: React.CSSProperties;
}

export const HandDrawnCircle: React.FC<
  StrokeProps & {width?: number; height?: number}
> = ({
  frame,
  startFrame,
  duration = 18,
  color = PALETTE.coral,
  strokeWidth = 7.5,
  width = 500,
  height = 178,
  style,
}) => {
  const p = prog(frame, startFrame, startFrame + duration, EZ.amOut);
  const pathLen = 1400;
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 480 175"
      fill="none"
      style={{overflow: "visible", pointerEvents: "none", ...style}}
    >
      <path
        d="M 88 30 C 175 8, 355 10, 428 48 C 468 70, 466 118, 412 142 C 335 172, 145 168, 62 138 C 12 120, 8 68, 58 40 C 105 14, 215 14, 295 22"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={pathLen}
        strokeDashoffset={pathLen * (1 - p)}
        opacity={p > 0.01 ? 0.94 : 0}
      />
    </svg>
  );
};

export const HandDrawnDoubleUnderline: React.FC<
  StrokeProps & {width?: number}
> = ({
  frame,
  startFrame,
  duration = 20,
  color = PALETTE.coral,
  strokeWidth = 7.5,
  width = 540,
  style,
}) => {
  const p1 = prog(frame, startFrame, startFrame + duration * 0.65, EZ.amOut);
  const p2 = prog(
    frame,
    startFrame + duration * 0.32,
    startFrame + duration,
    EZ.amOut
  );
  return (
    <svg
      width={width}
      height={52}
      viewBox="0 0 520 52"
      fill="none"
      style={{overflow: "visible", pointerEvents: "none", ...style}}
    >
      <path
        d="M 14 22 C 130 12, 345 10, 506 20"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={540}
        strokeDashoffset={540 * (1 - p1)}
        opacity={p1 > 0.01 ? 0.95 : 0}
      />
      <path
        d="M 48 39 C 165 30, 352 29, 482 37"
        stroke={color}
        strokeWidth={strokeWidth * 0.8}
        strokeLinecap="round"
        strokeDasharray={480}
        strokeDashoffset={480 * (1 - p2)}
        opacity={p2 > 0.01 ? 0.8 : 0}
      />
    </svg>
  );
};

export const HandDrawnUnderline: React.FC<StrokeProps & {width?: number}> = ({
  frame,
  startFrame,
  duration = 16,
  color = PALETTE.coral,
  strokeWidth = 7.5,
  width = 400,
  style,
}) => {
  const p = prog(frame, startFrame, startFrame + duration, EZ.amOut);
  return (
    <svg
      width={width}
      height={34}
      viewBox="0 0 360 34"
      fill="none"
      style={{overflow: "visible", pointerEvents: "none", ...style}}
    >
      <path
        d="M 10 22 C 102 8, 250 7, 350 20"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={380}
        strokeDashoffset={380 * (1 - p)}
        opacity={p > 0.01 ? 0.92 : 0}
      />
    </svg>
  );
};

export const HandDrawnSmile: React.FC<StrokeProps> = ({
  frame,
  startFrame,
  duration = 15,
  color = PALETTE.coral,
  strokeWidth = 7,
  style,
}) => {
  const p = prog(frame, startFrame, startFrame + duration, EZ.amOut);
  return (
    <svg
      width={160}
      height={54}
      viewBox="0 0 150 54"
      fill="none"
      style={{overflow: "visible", pointerEvents: "none", ...style}}
    >
      <path
        d="M 16 14 C 42 46, 108 46, 134 14"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={170}
        strokeDashoffset={170 * (1 - p)}
        opacity={p > 0.01 ? 0.88 : 0}
      />
    </svg>
  );
};

export const HandDrawnQuestionMark: React.FC<StrokeProps> = ({
  frame,
  startFrame,
  duration = 16,
  color = PALETTE.coral,
  strokeWidth = 11,
  style,
}) => {
  const p1 = prog(frame, startFrame, startFrame + duration * 0.78, EZ.amOut);
  const pDot = prog(
    frame,
    startFrame + duration * 0.7,
    startFrame + duration,
    EZ.amOut
  );
  return (
    <svg
      width={94}
      height={138}
      viewBox="0 0 90 132"
      fill="none"
      style={{overflow: "visible", pointerEvents: "none", ...style}}
    >
      <path
        d="M 20 38 C 20 12, 68 8, 72 34 C 75 56, 44 62, 44 86"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={210}
        strokeDashoffset={210 * (1 - p1)}
        opacity={p1 > 0.01 ? 1 : 0}
      />
      <circle cx={44} cy={112} r={7.5 * pDot} fill={color} opacity={pDot} />
    </svg>
  );
};

export const HandDrawnBiArrow: React.FC<StrokeProps> = ({
  frame,
  startFrame,
  duration = 16,
  color = PALETTE.coralSoft,
  strokeWidth = 6,
  style,
}) => {
  const p = prog(frame, startFrame, startFrame + duration, EZ.amOut);
  const pHead = prog(
    frame,
    startFrame + duration * 0.55,
    startFrame + duration,
    EZ.amOut
  );
  return (
    <svg
      width={340}
      height={74}
      viewBox="0 0 300 70"
      fill="none"
      style={{overflow: "visible", pointerEvents: "none", ...style}}
    >
      <path
        d="M 26 42 C 95 14, 205 14, 274 42"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={290}
        strokeDashoffset={290 * (1 - p)}
        opacity={p > 0.01 ? 0.92 : 0}
      />
      <path
        d="M 46 25 L 22 43 L 48 53"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={pHead}
      />
      <path
        d="M 254 25 L 278 43 L 252 53"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={pHead}
      />
    </svg>
  );
};

export const HandDrawnHeartLoop: React.FC<StrokeProps> = ({
  frame,
  startFrame,
  duration = 24,
  color = PALETTE.coral,
  strokeWidth = 6.5,
  style,
}) => {
  const p = prog(frame, startFrame, startFrame + duration, EZ.amOut);
  const len = 760;
  return (
    <svg
      width={240}
      height={180}
      viewBox="0 0 220 170"
      fill="none"
      style={{overflow: "visible", pointerEvents: "none", ...style}}
    >
      <path
        d="M 16 146 C 54 142, 82 118, 110 88 C 138 56, 166 26, 146 14 C 128 4, 110 26, 110 46 C 110 26, 90 4, 72 14 C 52 26, 78 60, 110 88 C 142 116, 168 136, 204 134"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={len}
        strokeDashoffset={len * (1 - p)}
        opacity={p > 0.01 ? 0.9 : 0}
      />
    </svg>
  );
};

export const Sparkle4: React.FC<{
  size?: number;
  color?: string;
  opacity?: number;
  rotation?: number;
  style?: React.CSSProperties;
}> = ({
  size = 28,
  color = PALETTE.coral,
  opacity = 1,
  rotation = 0,
  style,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 40 40"
    fill="none"
    style={{
      opacity,
      transform: `rotate(${rotation}deg)`,
      pointerEvents: "none",
      ...style,
    }}
  >
    <path
      d="M20 2 C21.5 14, 26 18.5, 38 20 C26 21.5, 21.5 26, 20 38 C18.5 26, 14 21.5, 2 20 C14 18.5, 18.5 14, 20 2 Z"
      fill={color}
    />
  </svg>
);
