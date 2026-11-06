import React from "react";
import {useCurrentFrame} from "remotion";
import {CANVAS} from "../theme";

export const Background: React.FC = () => {
  const frame = useCurrentFrame();

  // Subtle breathing animation for background glow orbs
  const t = frame / 90;
  const orb1X = 200 + Math.sin(t * 0.8) * 80;
  const orb1Y = 300 + Math.cos(t * 0.7) * 90;

  const orb2X = 880 + Math.cos(t * 0.6) * 90;
  const orb2Y = 1400 + Math.sin(t * 0.9) * 80;

  return (
    <div
      style={{
        position: "absolute",
        width: CANVAS.width,
        height: CANVAS.height,
        background: "#060913",
        overflow: "hidden",
        zIndex: 0,
      }}
    >
      {/* Mesh Ambient Glow Orbs */}
      <div
        style={{
          position: "absolute",
          left: orb1X,
          top: orb1Y,
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(56, 189, 248, 0.15) 0%, transparent 70%)",
          filter: "blur(60px)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: orb2X - 250,
          top: orb2Y - 250,
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(168, 85, 247, 0.12) 0%, transparent 70%)",
          filter: "blur(80px)",
          pointerEvents: "none",
        }}
      />

      {/* Cyber Tech Dot Matrix Grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.08) 1.2px, transparent 1.2px)`,
          backgroundSize: "40px 40px",
          opacity: 0.7,
        }}
      />

      {/* Subtle Scanline Vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse at center, transparent 40%, rgba(3, 7, 18, 0.85) 100%)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
};
