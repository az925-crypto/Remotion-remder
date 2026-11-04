import React from "react";
import {useCurrentFrame, interpolate} from "remotion";
import {COLORS, backOut, clamp} from "../theme";
import {Background} from "../components/Background";
import {FONT_HEADLINE, FONT_SERIF, FONT_CODE} from "../fonts";

export const Scene2Catchphrase: React.FC = () => {
  const frame = useCurrentFrame();

  const isFlipped = frame >= 38;
  const leverRot = interpolate(frame, [25, 42], [-35, 35], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const punchScale = isFlipped ? backOut(clamp((frame - 38) / 12), 1.5) : 1;

  return (
    <div style={{position: "relative", width: "100%", height: "100%", overflow: "hidden"}}>
      <Background
        glowColor={isFlipped ? "rgba(215, 255, 62, 0.28)" : "rgba(255, 77, 109, 0.25)"}
      />

      <div
        style={{
          position: "absolute",
          top: 360,
          left: 60,
          right: 60,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          zIndex: 40,
        }}
      >
        {/* Top Question */}
        <div
          style={{
            fontFamily: FONT_SERIF,
            fontSize: 48,
            fontStyle: "italic",
            color: COLORS.muted,
            marginBottom: 20,
          }}
        >
          Kelihatannya rumit?
        </div>

        {/* 3D Tactile Industrial Switch Lever */}
        <div
          style={{
            width: 220,
            height: 320,
            backgroundColor: "#0A0E2A",
            border: `4px solid ${isFlipped ? COLORS.lime : COLORS.error}`,
            borderRadius: 32,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: `0 24px 48px rgba(0,0,0,0.8), 0 0 32px ${isFlipped ? "rgba(215,255,62,0.3)" : "rgba(255,77,109,0.3)"}`,
            position: "relative",
            margin: "30px 0",
          }}
        >
          {/* Lever Track */}
          <div
            style={{
              width: 24,
              height: 200,
              backgroundColor: "#030612",
              borderRadius: 12,
              border: `1px solid ${COLORS.stroke}`,
              position: "relative",
              display: "flex",
              justifyContent: "center",
            }}
          >
            {/* 3D Pivot Handle */}
            <div
              style={{
                position: "absolute",
                top: isFlipped ? 140 : 20,
                width: 68,
                height: 48,
                borderRadius: 14,
                backgroundColor: isFlipped ? COLORS.lime : COLORS.error,
                boxShadow: "0 8px 16px rgba(0,0,0,0.6)",
                transform: `rotate(${leverRot}deg)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: FONT_CODE,
                fontSize: 12,
                fontWeight: 900,
                color: COLORS.ink,
              }}
            >
              {isFlipped ? "ON" : "OFF"}
            </div>
          </div>
        </div>

        {/* Impact Catchphrase Banner */}
        <div
          style={{
            transform: `scale(${punchScale})`,
            marginTop: 20,
            backgroundColor: isFlipped ? COLORS.lime : COLORS.card2,
            border: `3px solid ${isFlipped ? COLORS.white : COLORS.stroke}`,
            padding: "20px 48px",
            borderRadius: 24,
            boxShadow: isFlipped ? "0 20px 40px rgba(215,255,62,0.35)" : "none",
          }}
        >
          <div
            style={{
              fontFamily: FONT_HEADLINE,
              fontSize: 46,
              color: isFlipped ? COLORS.ink : COLORS.white,
              letterSpacing: -0.5,
            }}
          >
            TENANG... KITA COBA DULU!
          </div>
        </div>
      </div>

      {/* Subtitle Bar at Bottom */}
      <div
        style={{
          position: "absolute",
          bottom: 140,
          left: 60,
          right: 60,
          backgroundColor: "rgba(7, 11, 36, 0.9)",
          border: `1.5px solid ${COLORS.stroke}`,
          padding: "16px 24px",
          borderRadius: 20,
          textAlign: "center",
          zIndex: 70,
        }}
      >
        <div style={{fontFamily: FONT_CODE, fontSize: 20, color: COLORS.white}}>
          "Kelihatannya rumit? Tenang... kita coba dulu."
        </div>
      </div>
    </div>
  );
};
