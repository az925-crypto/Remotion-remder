import React from "react";
import {AbsoluteFill} from "remotion";
import {HandDrawnHeartLoop, Sparkle4} from "../components/HandDrawn";
import {KineticWord} from "../components/KineticWord";
import {StoryBook} from "../components/VectorProps";
import {
  beatWave,
  COLORS,
  EASE_CAM,
  EASE_DRAW,
  EASE_OUT,
  prog,
  TIMELINE,
} from "../theme";

interface Props {
  frame: number;
}

export const Beat6CeritaAsmara: React.FC<Props> = ({frame}) => {
  if (frame < TIMELINE.b6Start - 2 || frame > TIMELINE.b6End + 2) return null;

  // Enters seamlessly from RIGHT (+1080 -> 0) directly out of Beat 5's #a4dce8 projector beam
  const enterPan = prog(frame, TIMELINE.b6Start, TIMELINE.b6Settle, EASE_CAM);
  const enterX = (1 - enterPan) * 1080;

  // Exits LEFT (camera pans RIGHT along the exact same #a4dce8 aqua floor into Beat 7!)
  const exitPan = prog(frame, TIMELINE.b6TransStart, TIMELINE.b6End, EASE_CAM);
  const exitX = -exitPan * 1080;

  // Storybook gentle rise & smooth page flip
  const bookIn = prog(frame, 742, 766, EASE_OUT);
  const pageTurn = prog(frame, 764, 824, EASE_DRAW);
  const pulse = beatWave(frame, 0.5);

  return (
    <AbsoluteFill
      style={{
        transform: `translateX(${enterX + exitX}px)`,
        backgroundColor: COLORS.beamAqua,
        overflow: "visible",
      }}
    >
      {/* Kinetic Typography above the storybook */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 560,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 12,
        }}
      >
        <KineticWord
          text="Cerita"
          frame={frame}
          startFrame={754}
          fontSize={86}
          fontWeight={700}
          color={COLORS.inkNavy}
          activeUntil={790}
          dimOpacity={0.62}
        />
        <KineticWord
          text="asmara"
          frame={frame}
          startFrame={784}
          fontSize={128}
          fontWeight={800}
          color={COLORS.inkNavy}
          bouncy
        />
      </div>

      {/* Hand-drawn cursive heart ribbon floating gracefully above open book */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 865,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div style={{position: "relative"}}>
          <HandDrawnHeartLoop
            frame={frame}
            startFrame={794}
            duration={24}
            color={COLORS.inkNavy}
            strokeWidth={6}
          />
          <Sparkle4
            size={24}
            color={COLORS.moonWhite}
            opacity={prog(frame, 804, 816) * (0.65 + 0.35 * pulse)}
            style={{position: "absolute", left: -24, top: 24}}
          />
          <Sparkle4
            size={20}
            color={COLORS.moonWhite}
            opacity={prog(frame, 810, 822) * (0.6 + 0.4 * (1 - pulse))}
            style={{position: "absolute", right: -16, top: 10}}
          />
        </div>
      </div>

      {/* Flat-vector open storybook with animated turning page */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 1075 + (1 - bookIn) * 140,
          display: "flex",
          justifyContent: "center",
          opacity: bookIn,
          transform: `scale(${0.92 + 0.08 * bookIn})`,
        }}
      >
        <StoryBook pageTurn={pageTurn} size={560} />
      </div>
    </AbsoluteFill>
  );
};
