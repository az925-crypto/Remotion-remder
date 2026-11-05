import React from "react";
import {useCurrentFrame} from "remotion";
import {CANVAS, COLORS} from "../theme";

interface BackgroundProps {
  decorIndex?: number;
  decorSeed?: number;
}

export const Background: React.FC<BackgroundProps> = ({
  decorIndex = 0,
  decorSeed,
}) => {
  const frame = useCurrentFrame();

  // Grid subtle drift (physical motion without blur)
  const gridOffsetY = (frame * 0.6) % 48;

  // Decor position variants (indeks scene mod 4 from AGENT-GUIDE)
  const decorVariants = [
    {star: {x: 80, y: 120}, circle: {x: 960, y: 180}, pill: {x: 880, y: 1780}},
    {star: {x: 960, y: 140}, circle: {x: 80, y: 1780}, pill: {x: 220, y: 1800}},
    {star: {x: 120, y: 1780}, circle: {x: 920, y: 1760}, pill: {x: 70, y: 160}},
    {star: {x: 900, y: 120}, circle: {x: 120, y: 200}, pill: {x: 960, y: 1780}},
  ];

  const activeIdx = decorSeed !== undefined ? decorSeed : decorIndex;
  const pos = decorVariants[activeIdx % 4];

  // Idle floating physics: sine wave
  const float1 = Math.sin(frame * 0.08) * 12;
  const float2 = Math.cos(frame * 0.07) * 10;
  const starAlpha = 0.4 + 0.6 * Math.abs(Math.sin(frame * 0.05));

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: CANVAS.width,
        height: CANVAS.height,
        backgroundColor: COLORS.bg,
        overflow: "hidden",
        zIndex: 0,
      }}
    >
      {/* 48px Clean Tech Grid */}
      <div
        style={{
          position: "absolute",
          top: -48,
          left: 0,
          width: "100%",
          height: CANVAS.height + 96,
          backgroundImage: `linear-gradient(to right, rgba(255, 255, 255, 0.05) 1.5px, transparent 1.5px),
                            linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1.5px, transparent 1.5px)`,
          backgroundSize: "48px 48px",
          transform: `translateY(${gridOffsetY}px)`,
        }}
      />

      {/* Radial Vignette (Contrast depth without blur) */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: "radial-gradient(ellipse at center, rgba(7, 11, 36, 0) 50%, rgba(3, 5, 18, 0.85) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Decor 1: 4-Point Star (White) */}
      <div
        style={{
          position: "absolute",
          left: pos.star.x,
          top: pos.star.y + float1,
          opacity: starAlpha,
          pointerEvents: "none",
        }}
      >
        <svg width="32" height="32" viewBox="0 0 32 32">
          <path
            d="M16 0 L19 13 L32 16 L19 19 L16 32 L13 19 L0 16 L13 13 Z"
            fill={COLORS.white}
          />
        </svg>
      </div>

      {/* Decor 2: Solid Lime Circle */}
      <div
        style={{
          position: "absolute",
          left: pos.circle.x,
          top: pos.circle.y + float2,
          width: 22,
          height: 22,
          borderRadius: "50%",
          backgroundColor: COLORS.lime,
          pointerEvents: "none",
        }}
      />

      {/* Decor 3: Pixel Pill (Blue + White Border) */}
      <div
        style={{
          position: "absolute",
          left: pos.pill.x,
          top: pos.pill.y - float1,
          width: 44,
          height: 18,
          borderRadius: 4,
          backgroundColor: COLORS.blue,
          border: `2px solid ${COLORS.white}`,
          pointerEvents: "none",
        }}
      />
    </div>
  );
};
