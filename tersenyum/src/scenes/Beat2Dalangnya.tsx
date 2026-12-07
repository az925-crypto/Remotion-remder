import React from "react";
import {AbsoluteFill, interpolate} from "remotion";
import {Sparkle4} from "../components/HandDrawn";
import {KineticWord} from "../components/KineticWord";
import {
  FlatMoon,
  MagnifyingGlass,
  ShootingStar,
} from "../components/VectorProps";
import {
  beatWave,
  clamp,
  COLORS,
  EASE_CAM,
  EASE_OUT,
  prog,
  TIMELINE,
} from "../theme";

interface Props {
  frame: number;
}

export const Beat2Dalangnya: React.FC<Props> = ({frame}) => {
  if (frame < TIMELINE.b2Start - 2 || frame > TIMELINE.b2End + 2) return null;

  // Enters seamlessly from TOP (-1920 -> 0) locked to Beat 1's vertical sky pan
  const enterPan = prog(frame, TIMELINE.b2Start, TIMELINE.b2Settle, EASE_CAM);
  const enterY = -(1 - enterPan) * 1920;

  // Exits diagonally DOWN-RIGHT so Moon sweeps into bottom-right corner (signature ref move!)
  const exitPan = prog(frame, TIMELINE.b2TransStart, TIMELINE.b2End, EASE_CAM);
  const exitX = exitPan * 380;
  const exitY = exitPan * 1550;

  // Shooting stars timing
  const shoot1 = prog(frame, 250, 308, EASE_OUT);
  const shoot2 = prog(frame, 296, 348, EASE_OUT);

  // Subtle playful alternating tilt on "Menebak-nebak"
  const rock = Math.sin((frame - 230) * 0.16) * 2.4;

  // Magnifying glass inspecting "siapa dalangnya"
  const glassIn = prog(frame, 276, 296, EASE_OUT);
  const glassSweep = interpolate(frame, [282, 344], [-210, 210], {
    ...clamp,
    easing: EASE_CAM,
  });
  const glassBob = Math.sin(frame * 0.14) * 14;

  const pulse = beatWave(frame, 0.5);

  return (
    <AbsoluteFill
      style={{
        transform: `translate(${exitX}px, ${enterY + exitY}px)`,
        overflow: "visible",
      }}
    >
      {/* Twinkling crisp stars */}
      <Sparkle4
        size={22}
        color={COLORS.moonWhite}
        opacity={0.55 + 0.45 * pulse}
        style={{position: "absolute", left: 140, top: 240}}
      />
      <Sparkle4
        size={16}
        color={COLORS.beamAqua}
        opacity={0.45 + 0.5 * (1 - pulse)}
        style={{position: "absolute", left: 320, top: 470}}
      />
      <Sparkle4
        size={20}
        color={COLORS.moonWhite}
        opacity={0.5 + 0.45 * pulse}
        style={{position: "absolute", left: 190, top: 1380}}
      />
      <Sparkle4
        size={15}
        color={COLORS.beamAqua}
        opacity={0.4 + 0.55 * (1 - pulse)}
        style={{position: "absolute", right: 170, top: 1460}}
      />

      {/* Giant stylized flat-vector Moon in upper-right (signature reference framing) */}
      <FlatMoon
        size={560}
        style={{
          position: "absolute",
          right: -130,
          top: 90 + Math.sin(frame * 0.04) * 10,
        }}
      />

      {/* Diagonal shooting stars */}
      <ShootingStar
        progress={shoot1}
        style={{position: "absolute", left: 310, top: 310}}
      />
      <ShootingStar
        progress={shoot2}
        style={{
          position: "absolute",
          left: 420,
          top: 520,
          transform: "scale(0.68)",
        }}
      />

      {/* Centered kinetic lyric group */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          paddingTop: 120,
          gap: 24,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            transform: `rotate(${rock}deg)`,
          }}
        >
          <KineticWord
            text="Menebak-"
            frame={frame}
            startFrame={228}
            fontSize={82}
            fontWeight={800}
            color={COLORS.skySoft}
            activeUntil={286}
            dimOpacity={0.62}
          />
          <KineticWord
            text="nebak"
            frame={frame}
            startFrame={248}
            fontSize={82}
            fontWeight={800}
            color={COLORS.moonWhite}
            activeUntil={286}
            dimOpacity={0.68}
            bouncy
          />
        </div>

        <KineticWord
          text="siapa"
          frame={frame}
          startFrame={284}
          fontSize={76}
          fontWeight={700}
          color={COLORS.beamAqua}
          activeUntil={312}
          dimOpacity={0.78}
        />

        <div style={{position: "relative", display: "inline-block"}}>
          {/* Flat-vector magnifying glass gliding cleanly behind/around "dalangnya" */}
          <MagnifyingGlass
            size={215}
            style={{
              position: "absolute",
              left: 200 + glassSweep,
              top: -92 + glassBob,
              opacity: glassIn * 0.72,
              transform: `scale(${0.7 + 0.3 * glassIn}) rotate(${-10 + glassSweep * 0.04}deg)`,
              zIndex: 0,
            }}
          />

          <div style={{position: "relative", zIndex: 2}}>
            <KineticWord
              text="dalangnya"
              frame={frame}
              startFrame={306}
              fontSize={114}
              fontWeight={800}
              color={COLORS.moonWhite}
              bouncy
            />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
