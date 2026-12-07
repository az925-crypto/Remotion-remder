import React from "react";
import {AbsoluteFill, useCurrentFrame} from "remotion";
import {evalCamWithVelocity, EZ, prog} from "./mograph_kit";
import {CANVAS, evalMood, PALETTE} from "./theme";
import {CAM_BASE, CAM_MOVES} from "./world/cameraRig";
import {ForegroundParallax, ParallaxBackdrop} from "./world/ParallaxBackdrop";
import {WorldStations} from "./world/WorldStations";
import {WorldThread} from "./world/WorldThread";

/**
 * V2 — True Continuous Kinetic Mograph Camera World (Alight Motion Keyframe Overlapping Physics)
 *
 * - Camera NEVER stops (V_total = sum(V_i) > 0 across all 1200 frames)
 * - Every move overlaps the previous move at 64%-71% -> curved inertia arcs
 * - Velocity-derived subtle motion blur during fast whip-sweeps
 * - Multi-depth parallax (0.24x dot-grid backdrop, 1.0x ink thread + props + words, 1.36x foreground)
 * - 100% original editorial palette & poetic props for "Tersenyum, Untuk Siapa?"
 */
export const MainVideo: React.FC = () => {
  const frame = useCurrentFrame();

  const cam = evalCamWithVelocity(frame, CAM_MOVES, CAM_BASE);
  const mood = evalMood(frame);

  // Velocity-driven subtle dynamic motion blur ONLY on fast camera sweeps (>24 px/frame)
  const motionBlur = Math.min(4.2, Math.max(0, (cam.speed - 24) * 0.085));

  // Gentle closing daylight fade on final 14 frames
  const outWash = prog(frame, 1184, 1200, EZ.amSmooth);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: mood.bgBot,
        overflow: "hidden",
      }}
    >
      {/* Layer 1: Continuous mood gradient + 0.24x parallax dot-grid */}
      <ParallaxBackdrop frame={frame} cam={cam} mood={mood} />

      {/* Layer 2: Unified 2D World Camera (translate center -> scale -> bank rotate -> -cam) */}
      <AbsoluteFill
        style={{
          overflow: "visible",
          filter: motionBlur > 0.25 ? `blur(${motionBlur.toFixed(1)}px)` : undefined,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            transformOrigin: "0 0",
            transform: `translate(${CANVAS.width / 2}px, ${CANVAS.height / 2}px) scale(${cam.s.toFixed(4)}) rotate(${cam.r.toFixed(2)}deg) translate(${-cam.x.toFixed(1)}px, ${-cam.y.toFixed(1)}px)`,
          }}
        >
          <WorldThread
            frame={frame}
            camX={cam.x}
            camY={cam.y}
            threadColor={mood.threadColor}
          />
          <WorldStations frame={frame} camX={cam.x} camY={cam.y} />
        </div>
      </AbsoluteFill>

      {/* Layer 3: Subtle 1.36x foreground parallax accents */}
      <ForegroundParallax frame={frame} cam={cam} mood={mood} />

      {/* Clean radiant finish wash */}
      {outWash > 0.005 && (
        <AbsoluteFill
          style={{
            backgroundColor: PALETTE.morningBot,
            opacity: outWash,
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};
