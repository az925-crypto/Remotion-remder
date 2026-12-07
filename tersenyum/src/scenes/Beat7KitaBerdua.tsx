import React from "react";
import {AbsoluteFill, spring} from "remotion";
import {HandDrawnCircle} from "../components/HandDrawn";
import {KineticWord} from "../components/KineticWord";
import {BistroChair, BistroTable} from "../components/VectorProps";
import {
  beatWave,
  CANVAS,
  COLORS,
  EASE_CAM,
  EASE_OUT,
  prog,
  TIMELINE,
} from "../theme";

interface Props {
  frame: number;
}

export const Beat7KitaBerdua: React.FC<Props> = ({frame}) => {
  if (frame < TIMELINE.b7Start - 2 || frame > TIMELINE.b7End + 2) return null;

  // Enters seamlessly from RIGHT (+1080 -> 0) along continuous #a4dce8 aqua room
  const enterPan = prog(frame, TIMELINE.b7Start, TIMELINE.b7Settle, EASE_CAM);
  const enterX = (1 - enterPan) * 1080;

  // Exits UPWARD (camera pans DOWNWARD into Beat 8 bright daylight mist — exact signature ref move!)
  const exitPan = prog(frame, TIMELINE.b7TransStart, TIMELINE.b7End, EASE_CAM);
  const exitY = -exitPan * 1920;

  // Chairs slide & spring in symmetrically from left & right around the bistro table
  const leftChairIn = spring({
    frame: Math.max(0, frame - 854),
    fps: CANVAS.fps,
    config: {damping: 14, stiffness: 130, mass: 0.9},
  });
  const rightChairIn = spring({
    frame: Math.max(0, frame - 864),
    fps: CANVAS.fps,
    config: {damping: 14, stiffness: 130, mass: 0.9},
  });

  // Playful inward lean when echo "(kita berdua)" hits!
  const lean = prog(frame, 940, 956, EASE_OUT) * 4.5;
  const steamPhase = (frame - TIMELINE.b7Start) * 0.12;
  const echoPulse = beatWave(frame, 0.5);

  return (
    <AbsoluteFill
      style={{
        transform: `translate(${enterX}px, ${exitY}px)`,
        backgroundColor: COLORS.beamAqua,
        overflow: "visible",
      }}
    >
      {/* Stacked kinetic typography above the bistro table (homage to "table / for / two?") */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 470,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 12,
        }}
      >
        <KineticWord
          text="Asmara"
          frame={frame}
          startFrame={862}
          fontSize={74}
          fontWeight={700}
          color={COLORS.inkNavy}
          activeUntil={888}
          dimOpacity={0.5}
        />
        <KineticWord
          text="kita"
          frame={frame}
          startFrame={885}
          fontSize={88}
          fontWeight={800}
          color={COLORS.inkNavy}
          activeUntil={910}
          dimOpacity={0.62}
        />

        <div style={{position: "relative", display: "inline-block"}}>
          <KineticWord
            text="berdua"
            frame={frame}
            startFrame={905}
            fontSize={118}
            fontWeight={800}
            color={COLORS.inkNavy}
            bouncy
          />
          {/* Hand-drawn circle embracing "berdua" */}
          <HandDrawnCircle
            frame={frame}
            startFrame={918}
            duration={18}
            width={480}
            height={176}
            color={COLORS.inkNavy}
            strokeWidth={6.5}
            style={{
              position: "absolute",
              left: -40,
              top: -24,
              opacity: 0.78,
            }}
          />
        </div>

        {/* Vocal echo "(kita berdua)" floating softly underneath */}
        <div
          style={{
            marginTop: 26,
            transform: `scale(${0.98 + 0.03 * echoPulse})`,
          }}
        >
          <KineticWord
            text="(kita berdua)"
            frame={frame}
            startFrame={942}
            fontSize={52}
            fontWeight={600}
            color={COLORS.slateDark}
            italic
            risePx={26}
          />
        </div>
      </div>

      {/* Iconic Table for Two — flat-vector white tablecloth table + 2 slate chairs */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 1095,
          height: 440,
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
        }}
      >
        {/* Left chair */}
        <div
          style={{
            position: "absolute",
            left: 112 - (1 - leftChairIn) * 260,
            bottom: 18,
            opacity: leftChairIn,
            transform: `rotate(${lean}deg)`,
            transformOrigin: "bottom center",
          }}
        >
          <BistroChair facing="right" scale={1.12} />
        </div>

        {/* Center round table with white tablecloth & steaming coffee cups */}
        <div style={{zIndex: 2}}>
          <BistroTable scale={1.18} steamPhase={steamPhase} />
        </div>

        {/* Right chair */}
        <div
          style={{
            position: "absolute",
            right: 112 - (1 - rightChairIn) * 260,
            bottom: 18,
            opacity: rightChairIn,
            transform: `rotate(${-lean}deg)`,
            transformOrigin: "bottom center",
          }}
        >
          <BistroChair facing="left" scale={1.12} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
