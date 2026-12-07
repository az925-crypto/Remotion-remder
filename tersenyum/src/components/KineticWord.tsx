import React from "react";
import {interpolate, spring} from "remotion";
import {FONT_ITALIC, FONT_PRIMARY} from "../fonts";
import {CANVAS, COLORS, clamp, EASE_OUT, prog} from "../theme";

interface WordProps {
  text: string;
  frame: number;
  startFrame: number;
  fontSize?: number;
  fontWeight?: 500 | 600 | 700 | 800;
  color?: string;
  italic?: boolean;
  /** Optional dim-out after active window */
  activeUntil?: number;
  dimOpacity?: number;
  /** Distance to slide upward on entry */
  risePx?: number;
  /** Use subtle spring pop instead of clean cubic slide */
  bouncy?: boolean;
  style?: React.CSSProperties;
}

/**
 * Single kinetic word with crisp geometric sans styling and smooth rise/spring entry
 */
export const KineticWord: React.FC<WordProps> = ({
  text,
  frame,
  startFrame,
  fontSize = 86,
  fontWeight = 800,
  color = COLORS.inkNavy,
  italic = false,
  activeUntil,
  dimOpacity = 0.42,
  risePx = 38,
  bouncy = false,
  style,
}) => {
  const sp = bouncy
    ? spring({
        frame: Math.max(0, frame - startFrame),
        fps: CANVAS.fps,
        config: {damping: 13, stiffness: 170, mass: 0.75},
      })
    : prog(frame, startFrame, startFrame + 13, EASE_OUT);

  const entryOpacity = prog(frame, startFrame, startFrame + 9, EASE_OUT);
  const dimFactor =
    activeUntil !== undefined
      ? interpolate(frame, [activeUntil, activeUntil + 12], [1, dimOpacity], clamp)
      : 1;

  const y = (1 - sp) * risePx;
  const scale = bouncy ? 0.86 + 0.14 * sp : 0.96 + 0.04 * sp;

  return (
    <span
      style={{
        display: "inline-block",
        fontFamily: italic ? FONT_ITALIC : FONT_PRIMARY,
        fontSize,
        fontWeight,
        color,
        letterSpacing: "-0.035em",
        lineHeight: 1.08,
        opacity: frame < startFrame ? 0 : entryOpacity * dimFactor,
        transform: `translateY(${y}px) scale(${scale})`,
        whiteSpace: "nowrap",
        ...style,
      }}
    >
      {text}
    </span>
  );
};
