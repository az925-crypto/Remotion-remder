import React from "react";
import {AbsoluteFill} from "remotion";
import {HandDrawnBiArrow} from "../components/HandDrawn";
import {KineticWord} from "../components/KineticWord";
import {StageSpotlight} from "../components/VectorProps";
import {COLORS, EASE_CAM, EASE_OUT, prog, TIMELINE} from "../theme";

interface Props {
  frame: number;
}

export const Beat3AkuDirimu: React.FC<Props> = ({frame}) => {
  if (frame < TIMELINE.b3Start - 2 || frame > TIMELINE.b3End + 2) return null;

  // Lamps drop smoothly in from top as Beat 2 moon sweeps out bottom-right
  const enterPan = prog(frame, TIMELINE.b3Start, TIMELINE.b3Settle, EASE_CAM);
  const lampY = -(1 - enterPan) * 520;

  // Exit pan DOWNWARD into Beat 4 (Beat 3 rises UP -1920px)
  const exitPan = prog(frame, TIMELINE.b3TransStart, TIMELINE.b3End, EASE_CAM);
  const exitY = -exitPan * 1920;

  // Individual spotlight click-ons synced to "Aku" and "dirimu"
  const leftBeam = prog(frame, 366, 376, EASE_OUT);
  const rightBeam = prog(frame, 412, 422, EASE_OUT);

  // Subtle inward spotlight sweep as scene prepares to merge downward
  const leftAngle = -8 + exitPan * 14;
  const rightAngle = 8 - exitPan * 14;

  return (
    <AbsoluteFill
      style={{
        transform: `translateY(${exitY}px)`,
        overflow: "visible",
      }}
    >
      {/* Left theatrical spotlight */}
      <StageSpotlight
        side="left"
        beamOpacity={leftBeam}
        angleDeg={leftAngle}
        style={{
          position: "absolute",
          left: 40,
          top: lampY,
        }}
      />

      {/* Right theatrical spotlight */}
      <StageSpotlight
        side="right"
        beamOpacity={rightBeam}
        angleDeg={rightAngle}
        style={{
          position: "absolute",
          right: 40,
          top: lampY,
        }}
      />

      {/* Kinetic Typography: "Aku"   atau   "dirimu" */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 34,
        }}
      >
        <div
          style={{
            width: "100%",
            padding: "0 72px",
            display: "flex",
            alignItems: "baseline",
            justifyContent: "space-between",
          }}
        >
          <div style={{width: 340, textAlign: "center"}}>
            <KineticWord
              text="Aku"
              frame={frame}
              startFrame={368}
              fontSize={114}
              fontWeight={800}
              color={COLORS.moonWhite}
              bouncy
            />
          </div>

          <div style={{width: 210, textAlign: "center"}}>
            <KineticWord
              text="atau"
              frame={frame}
              startFrame={394}
              fontSize={62}
              fontWeight={600}
              color={COLORS.beamAqua}
              italic
            />
          </div>

          <div style={{width: 360, textAlign: "center"}}>
            <KineticWord
              text="dirimu"
              frame={frame}
              startFrame={414}
              fontSize={110}
              fontWeight={800}
              color={COLORS.moonWhite}
              bouncy
            />
          </div>
        </div>

        {/* Playful hand-drawn bidirectional arrow between Aku & dirimu */}
        <HandDrawnBiArrow
          frame={frame}
          startFrame={428}
          duration={16}
          color={COLORS.penLight}
          strokeWidth={6}
          style={{marginTop: -6}}
        />
      </div>
    </AbsoluteFill>
  );
};
