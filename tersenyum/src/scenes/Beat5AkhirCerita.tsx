import React from "react";
import {AbsoluteFill, interpolate} from "remotion";
import {HandDrawnUnderline, Sparkle4} from "../components/HandDrawn";
import {KineticWord} from "../components/KineticWord";
import {VintageCamera} from "../components/VectorProps";
import {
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

export const Beat5AkhirCerita: React.FC<Props> = ({frame}) => {
  if (frame < TIMELINE.b5Start - 2 || frame > TIMELINE.b5End + 2) return null;

  // Enters seamlessly from RIGHT (+1080 -> 0)
  const enterPan = prog(frame, TIMELINE.b5Start, TIMELINE.b5Settle, EASE_CAM);
  const enterX = (1 - enterPan) * 1080;

  // Exits LEFT (camera pans RIGHT directly through the projector light beam into Beat 6!)
  const exitPan = prog(frame, TIMELINE.b5TransStart, TIMELINE.b5End, EASE_CAM);
  const exitX = -exitPan * 1080;

  // Continuous cinema film reel rotation
  const reelAngle = (frame - TIMELINE.b5Start) * 3.4;

  // Phase A ("Menanti-nanti") fades/lifts cleanly right as projector beam clicks ON
  const phaseAOut = prog(frame, 642, 652, EASE_OUT);

  // Projector beam shoot-out progress (f646 -> f662)
  const beamOn = prog(frame, TIMELINE.b5BeamOn - 2, TIMELINE.b5BeamOn + 14, EASE_OUT);
  const beamReachX = interpolate(beamOn, [0, 1], [312, 1086], clamp);

  // During Beat 5 -> Beat 6 pan, flare the beam vertically to meet Beat 6's full 1920 height seamlessly
  const beamTopY = interpolate(exitPan, [0, 0.55], [290, 0], clamp);
  const beamBotY = interpolate(exitPan, [0, 0.55], [1560, 1920], clamp);

  return (
    <AbsoluteFill
      style={{
        transform: `translateX(${enterX + exitX}px)`,
        overflow: "visible",
      }}
    >
      {/* Deep cerulean cinema background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: COLORS.ceruleanDeep,
        }}
      />

      {/* Subtle twinkling ambient dust motes in the dark sky */}
      <Sparkle4
        size={16}
        color={COLORS.moonWhite}
        opacity={0.35}
        style={{position: "absolute", left: 260, top: 340}}
      />
      <Sparkle4
        size={14}
        color={COLORS.beamAqua}
        opacity={0.3}
        style={{position: "absolute", right: 160, top: 260}}
      />

      {/* Projector triangular light beam cone (#a4dce8) — exact signature move from reference */}
      {beamOn > 0.01 && (
        <svg
          width={1090}
          height={1920}
          viewBox="0 0 1090 1920"
          fill="none"
          style={{position: "absolute", inset: 0, pointerEvents: "none"}}
        >
          <polygon
            points={`306,924 ${beamReachX},${beamTopY} ${beamReachX},${beamBotY}`}
            fill={COLORS.beamAqua}
          />
        </svg>
      )}

      {/* Iconic white vintage movie camera on tripod (left side) */}
      <VintageCamera
        reelAngleDeg={reelAngle}
        scale={1.0}
        style={{
          position: "absolute",
          left: -38,
          top: 690,
        }}
      />

      {/* PHASE A (before beam): "Menanti-nanti" in crisp white/aqua on dark cerulean */}
      {phaseAOut < 0.99 && (
        <div
          style={{
            position: "absolute",
            left: 385,
            top: 815,
            width: 630,
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: 12,
            opacity: 1 - phaseAOut,
            transform: `translateY(${-phaseAOut * 70}px)`,
          }}
        >
          <KineticWord
            text="Menanti-"
            frame={frame}
            startFrame={572}
            fontSize={82}
            fontWeight={800}
            color={COLORS.moonWhite}
            activeUntil={606}
            dimOpacity={0.72}
          />
          <KineticWord
            text="nanti"
            frame={frame}
            startFrame={604}
            fontSize={92}
            fontWeight={800}
            color={COLORS.beamAqua}
            bouncy
          />
        </div>
      )}

      {/* PHASE B (inside glowing #a4dce8 beam): "akhir cerita" in crisp dark navy ink */}
      {frame >= TIMELINE.b5BeamOn && (
        <div
          style={{
            position: "absolute",
            left: 410,
            top: 805,
            width: 610,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 10,
          }}
        >
          <KineticWord
            text="akhir"
            frame={frame}
            startFrame={654}
            fontSize={86}
            fontWeight={700}
            color={COLORS.inkNavy}
            activeUntil={682}
            dimOpacity={0.68}
          />
          <div style={{position: "relative", display: "inline-block"}}>
            <KineticWord
              text="cerita"
              frame={frame}
              startFrame={676}
              fontSize={122}
              fontWeight={800}
              color={COLORS.inkNavy}
              bouncy
            />
            <HandDrawnUnderline
              frame={frame}
              startFrame={696}
              duration={16}
              width={355}
              color={COLORS.inkNavy}
              strokeWidth={7}
              style={{
                position: "absolute",
                left: 6,
                top: 132,
              }}
            />
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
