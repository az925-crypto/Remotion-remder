import React from "react";
import {spring} from "remotion";
import {FONT_ITALIC, FONT_PRIMARY} from "../fonts";
import {EZ, prog} from "../mograph_kit";
import {CANVAS, PALETTE} from "../theme";

interface WordProps {
  text: string;
  frame: number;
  startFrame: number;
  fontSize?: number;
  fontWeight?: 500 | 600 | 700 | 800;
  color?: string;
  italic?: boolean;
  risePx?: number;
  bouncy?: boolean;
  style?: React.CSSProperties;
}

/**
 * Blur-in + Spring/amOut Kinetic Word (resep mograph_kit.tsx):
 * Setiap kata memiliki 3 fase hidup: Blur-in masuk -> Micro-float hidup -> Terbawa kamera keluar.
 */
export const KineticWord: React.FC<WordProps> = ({
  text,
  frame,
  startFrame,
  fontSize = 96,
  fontWeight = 800,
  color = PALETTE.ink,
  italic = false,
  risePx = 28,
  bouncy = false,
  style,
}) => {
  if (frame < startFrame - 1) return null;

  const p = prog(frame, startFrame, startFrame + 16, EZ.amOut);
  const sp = bouncy
    ? spring({
        frame: Math.max(0, frame - startFrame),
        fps: CANVAS.fps,
        config: {damping: 12, stiffness: 175, mass: 0.72},
      })
    : p;

  const blur = (1 - p) * 14;
  const ty = (1 - sp) * risePx;
  const sc = bouncy ? 0.86 + 0.14 * sp : 0.93 + 0.07 * p;
  // Subtle organic breathing drift so the word never freezes dead even while being read
  const liveDriftY = Math.sin((frame - startFrame) * 0.09) * 3.5 * p;

  return (
    <span
      style={{
        display: "inline-block",
        fontFamily: italic ? FONT_ITALIC : FONT_PRIMARY,
        fontSize,
        fontWeight,
        color,
        letterSpacing: "-0.035em",
        lineHeight: 1.04,
        opacity: p,
        filter: blur > 0.25 ? `blur(${blur.toFixed(1)}px)` : undefined,
        transform: `translateY(${(ty + liveDriftY).toFixed(1)}px) scale(${sc.toFixed(4)})`,
        whiteSpace: "nowrap",
        ...style,
      }}
    >
      {text}
    </span>
  );
};
