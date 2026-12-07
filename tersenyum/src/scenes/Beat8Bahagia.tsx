import React from "react";
import {AbsoluteFill, interpolate} from "remotion";
import {HandDrawnDoubleUnderline, Sparkle4} from "../components/HandDrawn";
import {KineticWord} from "../components/KineticWord";
import {BistroChair, SoftCloud} from "../components/VectorProps";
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

export const Beat8Bahagia: React.FC<Props> = ({frame}) => {
  if (frame < TIMELINE.b8Start - 2) return null;

  // Enters seamlessly from BOTTOM (+1920 -> 0) locked to Beat 7's downward sky-reveal pan
  const enterPan = prog(frame, TIMELINE.b8Start, TIMELINE.b8Settle, EASE_CAM);
  const enterY = (1 - enterPan) * 1920;

  // Iconic tumbling corner chairs rising playfully along outer edges (exact reference gag!)
  const chairFloat = prog(frame, 1012, 1142, EASE_OUT);
  const leftChairY = interpolate(chairFloat, [0, 1], [1360, -280], clamp);
  const rightChairY = interpolate(chairFloat, [0, 1], [1480, -220], clamp);
  const leftChairRot = interpolate(chairFloat, [0, 1], [18, 48], clamp);
  const rightChairRot = interpolate(chairFloat, [0, 1], [-18, -50], clamp);

  // Clean luminous upward lift-off exit (exact ending of reference frame 30!)
  const finaleExit = prog(frame, TIMELINE.b8ExitStart, TIMELINE.b8End, EASE_CAM);
  const textExitY = -finaleExit * 520;
  const textExitOpacity = 1 - prog(frame, TIMELINE.b8ExitStart + 6, TIMELINE.b8End - 2, EASE_OUT);

  const pulse = beatWave(frame, 0.5);

  return (
    <AbsoluteFill
      style={{
        transform: `translateY(${enterY}px)`,
        overflow: "visible",
      }}
    >
      {/* Seamless sky gradient bridging from Beat 7 #a4dce8 down into bright daylight mist */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `linear-gradient(180deg, ${COLORS.beamAqua} 0%, ${COLORS.skyLight} 16%, ${COLORS.mist} 52%, ${COLORS.mist} 100%)`,
        }}
      />

      {/* Soft returning daylight clouds */}
      <SoftCloud
        width={280}
        color="#ffffff"
        opacity={0.55}
        style={{
          position: "absolute",
          left: 70 + (frame - TIMELINE.b8Start) * 0.4,
          top: 230,
        }}
      />
      <SoftCloud
        width={210}
        color="#ffffff"
        opacity={0.42}
        style={{
          position: "absolute",
          right: 60 - (frame - TIMELINE.b8Start) * 0.35,
          top: 390,
        }}
      />

      {/* Playful tumbling slate chairs along left & right outer edges (homage to ref frames 26-29) */}
      <div
        style={{
          position: "absolute",
          left: -48,
          top: leftChairY,
          transform: `rotate(${leftChairRot}deg)`,
          opacity: 0.92,
        }}
      >
        <BistroChair facing="right" scale={1.08} />
      </div>
      <div
        style={{
          position: "absolute",
          right: -48,
          top: rightChairY,
          transform: `rotate(${rightChairRot}deg)`,
          opacity: 0.92,
        }}
      >
        <BistroChair facing="left" scale={1.08} />
      </div>

      {/* Centered emotional finale lyrics: "Yang / seharusnya / berakhir / bahagia" */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 14,
          transform: `translateY(${textExitY - 24}px)`,
          opacity: textExitOpacity,
        }}
      >
        <KineticWord
          text="Yang"
          frame={frame}
          startFrame={1018}
          fontSize={74}
          fontWeight={700}
          color={COLORS.slateProp}
          activeUntil={1088}
          dimOpacity={0.58}
        />
        <KineticWord
          text="seharusnya"
          frame={frame}
          startFrame={1035}
          fontSize={86}
          fontWeight={700}
          color={COLORS.inkNavy}
          activeUntil={1092}
          dimOpacity={0.62}
        />
        <KineticWord
          text="berakhir"
          frame={frame}
          startFrame={1062}
          fontSize={92}
          fontWeight={800}
          color={COLORS.inkNavy}
          activeUntil={1094}
          dimOpacity={0.72}
        />

        <div
          style={{
            position: "relative",
            display: "inline-block",
            marginTop: 10,
          }}
        >
          <KineticWord
            text="bahagia"
            frame={frame}
            startFrame={1090}
            fontSize={132}
            fontWeight={800}
            color={COLORS.inkNavy}
            bouncy
          />

          {/* Iconic hand-drawn double underline sweeping cleanly beneath "bahagia" */}
          <HandDrawnDoubleUnderline
            frame={frame}
            startFrame={1108}
            duration={20}
            width={520}
            color={COLORS.penStroke}
            strokeWidth={7.5}
            style={{
              position: "absolute",
              left: -8,
              top: 140,
            }}
          />

          {/* Delicate sparkling highlights around "bahagia" */}
          <Sparkle4
            size={30}
            color={COLORS.penStroke}
            opacity={prog(frame, 1114, 1126) * (0.65 + 0.35 * pulse)}
            rotation={10}
            style={{position: "absolute", right: -56, top: -22}}
          />
          <Sparkle4
            size={22}
            color={COLORS.skyMid}
            opacity={prog(frame, 1118, 1130) * (0.6 + 0.4 * (1 - pulse))}
            rotation={-12}
            style={{position: "absolute", left: -48, top: 24}}
          />
          <Sparkle4
            size={18}
            color={COLORS.penStroke}
            opacity={prog(frame, 1122, 1134) * (0.55 + 0.45 * pulse)}
            style={{position: "absolute", right: -24, top: 122}}
          />
        </div>
      </div>

      {/* Luminous pure mist wash for the final 10 frames (clean loopable finish) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: COLORS.mist,
          opacity: prog(frame, 1184, 1200, EASE_OUT),
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
