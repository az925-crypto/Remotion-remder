import React from "react";
import {interpolate, spring} from "remotion";
import {FONT_MONO, FONT_SANS} from "../fonts";
import {C} from "../theme";
import {projectPoint} from "../three/stage";

/** Entrance berbasis spring (digerakkan frame, bukan CSS). */
export const enterStyle = (frame: number, delay: number, distance = 34) => {
  const s = spring({
    frame: frame - delay,
    fps: 30,
    config: {damping: 17, stiffness: 130, mass: 0.9},
  });
  return {
    opacity: interpolate(s, [0, 1], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
    transform: `translateY(${(1 - s) * distance}px)`,
  };
};

/** Fade-in/out sederhana. */
export const useFade = (frame: number, from: number, to: number) =>
  interpolate(frame, [from, to], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

export const Chip: React.FC<{
  frame: number;
  delay?: number;
  label: string;
  fg: string;
  bg: string;
}> = ({frame, delay = 0, label, fg, bg}) => (
  <div
    style={{
      position: "absolute",
      left: 84,
      top: 84,
      ...enterStyle(frame, delay, 18),
    }}
  >
    <span
      style={{
        display: "inline-block",
        background: bg,
        color: fg,
        fontFamily: FONT_SANS,
        fontWeight: 800,
        fontSize: 30,
        letterSpacing: 2.5,
        padding: "12px 26px",
        borderRadius: 999,
      }}
    >
      {label}
    </span>
  </div>
);

export const Title: React.FC<{
  frame: number;
  delay?: number;
  children: React.ReactNode;
  size?: number;
  color?: string;
  top?: number;
  width?: number;
}> = ({frame, delay = 0, children, size = 62, color = C.ink, top = 176, width = 912}) => (
  <div
    style={{
      position: "absolute",
      left: 84,
      top,
      width,
      fontFamily: FONT_SANS,
      fontWeight: 800,
      fontSize: size,
      lineHeight: 1.16,
      letterSpacing: -0.5,
      color,
      ...enterStyle(frame, delay, 26),
    }}
  >
    {children}
  </div>
);

export const Subtitle: React.FC<{
  frame: number;
  delay?: number;
  children: React.ReactNode;
  size?: number;
  color?: string;
  top?: number;
  width?: number;
}> = ({frame, delay = 0, children, size = 38, color = C.inkSoft, top = 300, width = 900}) => (
  <div
    style={{
      position: "absolute",
      left: 84,
      top,
      width,
      fontFamily: FONT_SANS,
      fontWeight: 500,
      fontSize: size,
      lineHeight: 1.35,
      color,
      ...enterStyle(frame, delay, 22),
    }}
  >
    {children}
  </div>
);

/** Label yang menempel pada titik 3D (posisi hasil proyeksi). */
export const Tag: React.FC<{
  frame: number;
  point: [number, number, number?];
  dx?: number;
  dy?: number;
  opacity?: number;
  color?: string;
  bg?: string;
  border?: string;
  size?: number;
  mono?: boolean;
  radius?: number;
  children: React.ReactNode;
}> = ({
  frame,
  point,
  dx = 0,
  dy = 0,
  opacity = 1,
  color = C.ink,
  bg = C.white,
  border = C.border,
  size = 30,
  mono = false,
  radius = 14,
  children,
}) => {
  const p = projectPoint(frame, point[0], point[1], point[2] ?? 0);
  return (
    <div
      style={{
        position: "absolute",
        left: p.x + dx,
        top: p.y + dy,
        transform: "translate(-50%, -50%)",
        opacity,
        background: bg,
        border: `2px solid ${border}`,
        borderRadius: radius,
        padding: "8px 16px",
        fontFamily: mono ? FONT_MONO : FONT_SANS,
        fontWeight: 800,
        fontSize: size,
        color,
        whiteSpace: "nowrap",
        lineHeight: 1.15,
      }}
    >
      {children}
    </div>
  );
};

/** Kartu putih untuk persamaan / pilihan jawaban. */
export const Card: React.FC<{
  frame: number;
  delay?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({frame, delay = 0, children, style}) => (
  <div
    style={{
      position: "absolute",
      background: C.panel,
      border: `2px solid ${C.border}`,
      borderRadius: 26,
      ...enterStyle(frame, delay, 24),
      ...style,
    }}
  >
    {children}
  </div>
);
