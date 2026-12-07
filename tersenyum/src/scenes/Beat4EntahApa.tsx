import React from "react";
import {AbsoluteFill, interpolate} from "remotion";
import {KineticWord} from "../components/KineticWord";
import {PaperPlane, SoftCloud} from "../components/VectorProps";
import {
  clamp,
  COLORS,
  EASE_CAM,
  EASE_DRAW,
  prog,
  TIMELINE,
} from "../theme";

interface Props {
  frame: number;
}

export const Beat4EntahApa: React.FC<Props> = ({frame}) => {
  if (frame < TIMELINE.b4Start - 2 || frame > TIMELINE.b4End + 2) return null;

  // Enters seamlessly from BOTTOM (+1920 -> 0) locked to Beat 3's downward pan
  const enterPan = prog(frame, TIMELINE.b4Start, TIMELINE.b4Settle, EASE_CAM);
  const enterY = (1 - enterPan) * 1920;

  // Exits LEFT (camera pans RIGHT into Beat 5 vintage cinema camera!)
  const exitPan = prog(frame, TIMELINE.b4TransStart, TIMELINE.b4End, EASE_CAM);
  const exitX = -exitPan * 1080;

  // Paper plane flight curve across screen (f476 -> f568)
  const t = prog(frame, 476, 566, EASE_DRAW);
  const planeX = interpolate(t, [0, 1], [-140, 1220], clamp);
  const planeY = 1280 - Math.sin(t * Math.PI * 1.15) * 460 - t * 220;
  const planeRot = interpolate(t, [0, 0.45, 0.75, 1], [-26, -14, 10, -8], clamp);

  const cloudDrift = (frame - TIMELINE.b4Start) * 0.6;

  return (
    <AbsoluteFill
      style={{
        transform: `translate(${exitX}px, ${enterY}px)`,
        overflow: "visible",
      }}
    >
      {/* Seamless sky gradient continuing down from Beat 3's deep cerulean into dreamy mid-sky */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `linear-gradient(180deg, ${COLORS.ceruleanDeep} 0%, ${COLORS.cerulean} 30%, ${COLORS.skyMid} 76%, #7cc4e2 100%)`,
        }}
      />

      {/* Drifting minimalist flat clouds */}
      <SoftCloud
        width={310}
        color={COLORS.moonWhite}
        opacity={0.22}
        style={{position: "absolute", left: -40 + cloudDrift, top: 320}}
      />
      <SoftCloud
        width={250}
        color={COLORS.moonWhite}
        opacity={0.26}
        style={{position: "absolute", right: -20 - cloudDrift * 0.8, top: 1290}}
      />
      <SoftCloud
        width={190}
        color={COLORS.moonWhite}
        opacity={0.18}
        style={{position: "absolute", left: 120 + cloudDrift * 0.4, top: 1480}}
      />

      {/* Dashed curved flight trail behind paper plane */}
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        fill="none"
        style={{position: "absolute", inset: 0, pointerEvents: "none"}}
      >
        <path
          d="M -80 1320 C 180 1200, 360 800, 620 790 C 820 780, 960 980, 1180 760"
          stroke={COLORS.moonWhite}
          strokeWidth={6}
          strokeLinecap="round"
          strokeDasharray="16 20"
          strokeDashoffset={1600 * (1 - t)}
          opacity={t > 0.02 ? 0.58 : 0}
        />
      </svg>

      {/* Folded paper airplane */}
      {t > 0.01 && t < 0.99 && (
        <PaperPlane
          size={150}
          style={{
            position: "absolute",
            left: planeX - 75,
            top: planeY - 50,
            transform: `rotate(${planeRot}deg)`,
          }}
        />
      )}

      {/* Centered kinetic lyrics: "Entah / karena / apa" */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 20,
          transform: "translateY(-35px)",
        }}
      >
        <KineticWord
          text="Entah"
          frame={frame}
          startFrame={470}
          fontSize={86}
          fontWeight={700}
          color={COLORS.skySoft}
          activeUntil={514}
          dimOpacity={0.62}
        />
        <KineticWord
          text="karena"
          frame={frame}
          startFrame={493}
          fontSize={88}
          fontWeight={700}
          color={COLORS.moonWhite}
          activeUntil={518}
          dimOpacity={0.74}
        />
        <KineticWord
          text="apa"
          frame={frame}
          startFrame={516}
          fontSize={132}
          fontWeight={800}
          color="#ffffff"
          bouncy
          style={{marginTop: 6}}
        />
      </div>
    </AbsoluteFill>
  );
};
