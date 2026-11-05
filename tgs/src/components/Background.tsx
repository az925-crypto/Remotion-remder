import React from "react";
import {useCurrentFrame} from "remotion";
import {CANVAS, COLORS} from "../theme";

export const Background: React.FC = () => {
  const frame = useCurrentFrame();

  // Floating cyber grid drift
  const gridOffsetY = (frame * 0.8) % 60;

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
      {/* Radial Gradient Glows */}
      <div
        style={{
          position: "absolute",
          top: "-10%",
          left: "20%",
          width: 800,
          height: 800,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(41, 121, 255, 0.18) 0%, rgba(6, 9, 25, 0) 70%)`,
          filter: "blur(40px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "15%",
          right: "-10%",
          width: 700,
          height: 700,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(0, 229, 255, 0.12) 0%, rgba(6, 9, 25, 0) 70%)`,
          filter: "blur(50px)",
        }}
      />

      {/* Cyber Grid Pattern */}
      <div
        style={{
          position: "absolute",
          top: -60,
          left: 0,
          width: "100%",
          height: CANVAS.height + 120,
          backgroundImage: `linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
          transform: `translateY(${gridOffsetY}px)`,
          maskImage: "radial-gradient(ellipse at center, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.1) 90%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.1) 90%)",
        }}
      />

      {/* Floating Ambient Tech Particles */}
      {[...Array(12)].map((_, i) => {
        const seed = (i * 97) % 100;
        const x = ((seed * 11) % CANVAS.width);
        const baseY = ((seed * 19) % CANVAS.height);
        const y = (baseY - (frame * (0.6 + (i % 3) * 0.4))) % CANVAS.height;
        const normalizedY = y < 0 ? y + CANVAS.height : y;
        const size = 3 + (i % 4) * 2;
        const opacity = 0.2 + 0.3 * Math.sin((frame + i * 20) * 0.05);

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: normalizedY,
              width: size,
              height: size,
              borderRadius: "50%",
              backgroundColor: i % 2 === 0 ? COLORS.cyan : COLORS.blue,
              opacity,
              boxShadow: `0 0 10px ${i % 2 === 0 ? COLORS.cyan : COLORS.blue}`,
            }}
          />
        );
      })}
    </div>
  );
};
