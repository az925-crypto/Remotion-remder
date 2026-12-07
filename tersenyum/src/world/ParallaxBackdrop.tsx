import React from "react";
import {AbsoluteFill} from "remotion";
import {Sparkle4} from "../components/HandDrawn";
import {CamState} from "../mograph_kit";
import {MoodState} from "../theme";

interface Props {
  frame: number;
  cam: CamState;
  mood: MoodState;
}

/**
 * Multi-depth parallax backdrop:
 * - Smoothly morphing editorial atmospheric gradient
 * - Drifting radial ambient glow orb
 * - 0.24x parallax tiled dot-grid so camera direction & curves are ALWAYS felt
 */
export const ParallaxBackdrop: React.FC<Props> = ({frame, cam, mood}) => {
  // Modulo dot-grid parallax offset (tile step = 110px)
  const step = 110;
  const ox = ((-cam.x * 0.24) % step + step) % step;
  const oy = ((-cam.y * 0.24) % step + step) % step;

  // Gentle organic drifting ambient orb
  const orbX = 540 + Math.sin(frame * 0.025) * 190 - (cam.x * 0.03) % 240;
  const orbY = 820 + Math.cos(frame * 0.02) * 220;

  return (
    <AbsoluteFill style={{overflow: "hidden", pointerEvents: "none"}}>
      {/* Base continuous sky/mood gradient */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `linear-gradient(175deg, ${mood.bgTop} 0%, ${mood.bgBot} 100%)`,
        }}
      />

      {/* Soft ambient breathing atmospheric glow */}
      <div
        style={{
          position: "absolute",
          left: orbX - 520,
          top: orbY - 520,
          width: 1040,
          height: 1040,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${mood.accentGlow} 0%, transparent 68%)`,
          opacity: 0.34,
        }}
      />

      {/* Subtle 0.24x parallax editorial dot-grid (rotates gently with camera bank) */}
      <div
        style={{
          position: "absolute",
          left: -220,
          top: -220,
          width: 1520,
          height: 2360,
          transform: `rotate(${(cam.r * 0.35).toFixed(2)}deg)`,
          transformOrigin: "50% 50%",
          opacity: 0.36,
          backgroundImage: `radial-gradient(circle, ${mood.dotColor} 2.2px, transparent 2.4px)`,
          backgroundSize: `${step}px ${step}px`,
          backgroundPosition: `${ox.toFixed(1)}px ${oy.toFixed(1)}px`,
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Subtle 1.38x foreground parallax sparkles & micro-dots passing faster than the lyrics
 * for genuine 3D camera parallax depth.
 */
export const ForegroundParallax: React.FC<Props> = ({frame, cam, mood}) => {
  const cell = 1350;
  const seeds = [
    {x: 180, y: 260, size: 18, type: "star"},
    {x: 920, y: 420, size: 10, type: "dot"},
    {x: 340, y: 880, size: 12, type: "dot"},
    {x: 1120, y: 1040, size: 20, type: "star"},
    {x: 640, y: 1260, size: 9, type: "dot"},
    {x: 120, y: 1180, size: 15, type: "star"},
  ] as const;

  return (
    <AbsoluteFill style={{overflow: "hidden", pointerEvents: "none"}}>
      {seeds.map((s, idx) => {
        const px =
          (((s.x - cam.x * 1.36) % cell) + cell) % cell - 135;
        const py =
          (((s.y - cam.y * 1.36) % (cell * 1.45)) + cell * 1.45) %
            (cell * 1.45) -
          120;
        const twinkle = 0.28 + 0.32 * (0.5 + 0.5 * Math.sin(frame * 0.1 + idx * 1.7));

        if (s.type === "star") {
          return (
            <Sparkle4
              key={idx}
              size={s.size}
              color={mood.threadColor}
              opacity={twinkle}
              rotation={frame * 0.8 + idx * 35}
              style={{position: "absolute", left: px, top: py}}
            />
          );
        }
        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              left: px,
              top: py,
              width: s.size,
              height: s.size,
              borderRadius: "50%",
              backgroundColor: mood.threadColor,
              opacity: twinkle * 0.75,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
