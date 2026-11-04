import React from "react";
import {useCurrentFrame} from "remotion";
import {COLORS, CANVAS} from "../theme";

interface BackgroundProps {
  glowColor?: string;
  gridOpacity?: number;
}

export const Background: React.FC<BackgroundProps> = ({
  glowColor = "rgba(46, 59, 255, 0.18)",
  gridOpacity = 0.08,
}) => {
  const frame = useCurrentFrame();

  // Pure deterministic 3D particle drift
  const driftY = (frame * 0.4) % 64;
  const floatA = Math.sin(frame * 0.04) * 18;
  const floatB = Math.cos(frame * 0.03) * 22;

  return (
    <div
      style={{
        position: "absolute",
        width: CANVAS.width,
        height: CANVAS.height,
        backgroundColor: COLORS.bg,
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      {/* Dynamic 3D depth background grid (64px) */}
      <div
        style={{
          position: "absolute",
          width: CANVAS.width + 128,
          height: CANVAS.height + 128,
          left: -64,
          top: -64 + driftY,
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, ${gridOpacity}) 1.5px, transparent 1.5px),
            linear-gradient(to bottom, rgba(255, 255, 255, ${gridOpacity}) 1.5px, transparent 1.5px)
          `,
          backgroundSize: "64px 64px",
        }}
      />

      {/* Radial Vignette & depth lighting */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          background: `
            radial-gradient(circle at 50% 35%, ${glowColor} 0%, rgba(7, 11, 36, 0) 65%),
            radial-gradient(circle at 50% 85%, rgba(215, 255, 62, 0.06) 0%, rgba(7, 11, 36, 0) 50%),
            radial-gradient(circle at 50% 50%, transparent 60%, rgba(0, 0, 0, 0.75) 100%)
          `,
        }}
      />

      {/* Floating 3D Geometric Depth Accents */}
      <div
        style={{
          position: "absolute",
          left: 80,
          top: 360 + floatA,
          width: 32,
          height: 32,
          border: `2px solid ${COLORS.lime}`,
          transform: `rotate(${frame * 0.8}deg)`,
          opacity: 0.35,
        }}
      />
      <div
        style={{
          position: "absolute",
          right: 90,
          top: 680 + floatB,
          width: 24,
          height: 24,
          borderRadius: "50%",
          backgroundColor: COLORS.blue,
          opacity: 0.4,
        }}
      />
      <div
        style={{
          position: "absolute",
          right: 120,
          top: 1320 - floatA,
          width: 48,
          height: 8,
          borderRadius: 4,
          backgroundColor: COLORS.lime,
          opacity: 0.3,
          transform: `rotate(-15deg)`,
        }}
      />
    </div>
  );
};
