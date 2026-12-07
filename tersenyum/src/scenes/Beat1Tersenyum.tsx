import React from "react";
import {AbsoluteFill, interpolate} from "remotion";
import {
  HandDrawnCircle,
  HandDrawnQuestionMark,
  HandDrawnSmile,
  Sparkle4,
} from "../components/HandDrawn";
import {KineticWord} from "../components/KineticWord";
import {SoftCloud} from "../components/VectorProps";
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

export const Beat1Tersenyum: React.FC<Props> = ({frame}) => {
  if (frame > TIMELINE.b1End + 2) return null;

  // Vertical upward camera pan into Beat 2 night sky (world moves DOWN +1920px)
  const exitPan = prog(frame, TIMELINE.b1TransStart, TIMELINE.b1End, EASE_CAM);
  const worldY = exitPan * 1920;

  // Part 1A horizontal camera-tracking ("Dan ku tersenyum") — signature reference move
  const trackX =
    interpolate(frame, [8, 24], [190, 80], {...clamp, easing: EASE_OUT}) +
    interpolate(frame, [24, 44], [0, -145], {...clamp, easing: EASE_OUT}) +
    interpolate(frame, [44, 62], [0, 65], {...clamp, easing: EASE_OUT});

  // Part 1A gentle lift-out before Part 1B ("entah untuk siapa")
  const p1AOut = prog(frame, 92, 110, EASE_CAM);
  const p1AY = -p1AOut * 190;
  const p1AOpacity = 1 - p1AOut;

  // Gentle 130 BPM float on "siapa?"
  const pulse = beatWave(frame, 0.5);
  const qBob = Math.sin((frame - 160) * 0.14) * 6;

  // Soft cloud drift
  const cloudDrift = frame * 0.45;

  return (
    <AbsoluteFill
      style={{
        transform: `translateY(${worldY}px)`,
        overflow: "visible",
      }}
    >
      {/* Continuous tall sky bridge extending ABOVE Beat 1 into Beat 2 deep cerulean */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: -1920,
          width: 1080,
          height: 3840,
          background: `linear-gradient(180deg, ${COLORS.ceruleanDeep} 0%, ${COLORS.ceruleanDeep} 24%, ${COLORS.skyMid} 40%, ${COLORS.skyLight} 50%, ${COLORS.mist} 72%, ${COLORS.mist} 100%)`,
        }}
      />

      {/* Subtle atmospheric flat clouds */}
      <SoftCloud
        width={290}
        color="#ffffff"
        opacity={0.55}
        style={{
          position: "absolute",
          left: 60 + cloudDrift,
          top: 230,
        }}
      />
      <SoftCloud
        width={220}
        color="#ffffff"
        opacity={0.42}
        style={{
          position: "absolute",
          right: 40 - cloudDrift * 0.7,
          top: 410,
        }}
      />

      {/* ================= PART 1A: "Dan ku tersenyum" ================= */}
      {p1AOpacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: p1AOpacity,
            transform: `translateY(${p1AY - 30}px)`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 24,
              transform: `translateX(${trackX}px)`,
            }}
          >
            <KineticWord
              text="Dan"
              frame={frame}
              startFrame={8}
              fontSize={74}
              fontWeight={700}
              color={COLORS.inkNavy}
              activeUntil={36}
              dimOpacity={0.58}
            />
            <KineticWord
              text="ku"
              frame={frame}
              startFrame={21}
              fontSize={74}
              fontWeight={700}
              color={COLORS.inkNavy}
              activeUntil={36}
              dimOpacity={0.58}
            />
            <div style={{position: "relative", display: "inline-block"}}>
              <KineticWord
                text="tersenyum"
                frame={frame}
                startFrame={35}
                fontSize={86}
                fontWeight={800}
                color={COLORS.inkNavy}
                bouncy
              />
              {/* Signature hand-drawn teal oval circling "tersenyum" */}
              <HandDrawnCircle
                frame={frame}
                startFrame={52}
                duration={20}
                width={515}
                height={176}
                strokeWidth={7}
                color={COLORS.penStroke}
                style={{
                  position: "absolute",
                  left: -40,
                  top: -36,
                }}
              />
              {/* Gentle hand-drawn smile underneath */}
              <HandDrawnSmile
                frame={frame}
                startFrame={66}
                duration={15}
                style={{
                  position: "absolute",
                  left: 145,
                  top: 118,
                }}
              />
              {/* Tiny sparkle pops around the circle */}
              <Sparkle4
                size={26}
                color={COLORS.penStroke}
                opacity={prog(frame, 64, 74) * (0.7 + 0.3 * pulse)}
                rotation={12}
                style={{position: "absolute", right: -38, top: -30}}
              />
              <Sparkle4
                size={18}
                color={COLORS.skyMid}
                opacity={prog(frame, 70, 80) * (0.65 + 0.35 * (1 - pulse))}
                style={{position: "absolute", left: -46, top: 88}}
              />
            </div>
          </div>
        </div>
      )}

      {/* ================= PART 1B: "entah untuk siapa?" ================= */}
      {frame >= 100 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 18,
            transform: "translateY(-20px)",
          }}
        >
          <KineticWord
            text="entah"
            frame={frame}
            startFrame={104}
            fontSize={78}
            fontWeight={700}
            color={COLORS.inkNavy}
            activeUntil={150}
            dimOpacity={0.5}
          />
          <KineticWord
            text="untuk"
            frame={frame}
            startFrame={128}
            fontSize={82}
            fontWeight={700}
            color={COLORS.inkNavy}
            activeUntil={154}
            dimOpacity={0.62}
          />
          <div
            style={{
              position: "relative",
              display: "inline-flex",
              alignItems: "center",
              marginTop: 8,
            }}
          >
            <KineticWord
              text="siapa"
              frame={frame}
              startFrame={152}
              fontSize={122}
              fontWeight={800}
              color={COLORS.inkNavy}
              bouncy
            />
            <HandDrawnQuestionMark
              frame={frame}
              startFrame={164}
              duration={16}
              color={COLORS.penStroke}
              strokeWidth={11}
              style={{
                marginLeft: 16,
                transform: `translateY(${qBob}px) rotate(${4 + qBob * 0.5}deg)`,
              }}
            />
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
