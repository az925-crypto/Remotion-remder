import React from "react";
import {interpolate, useCurrentFrame} from "remotion";
import {FONT_GROTESK, FONT_MONO, FONT_SERIF} from "../fonts";
import {E, FINAL_START, SOURCE_URL} from "./theme";

export const FinalVeil: React.FC = () => {
  const frame = useCurrentFrame();

  if (frame < FINAL_START) return null;

  const opacity = interpolate(frame, [FINAL_START, FINAL_START + 26], [0, 0.86], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: "#000000",
        opacity,
        pointerEvents: "none",
        zIndex: 10,
      }}
    />
  );
};

export const FinalCard: React.FC = () => {
  const frame = useCurrentFrame();

  if (frame < FINAL_START) return null;

  const opacity = interpolate(frame, [FINAL_START + 12, FINAL_START + 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY = interpolate(frame, [FINAL_START + 12, FINAL_START + 40], [26, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex: 60,
        opacity,
        transform: `translateY(${translateY}px)`,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 600,
          left: 190,
          width: 700,
          height: 520,
          background: "radial-gradient(circle, rgba(216,255,79,0.07) 0%, rgba(216,255,79,0) 68%)",
        }}
      />

      <div
        style={{
          position: "absolute",
          left: 80,
          right: 80,
          top: 548,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 10,
            letterSpacing: 3.6,
            color: E.acid,
          }}
        >
          KALKULATOR PYTHON × TERMUX
        </div>

        <div
          style={{
            marginTop: 18,
            fontFamily: FONT_SERIF,
            fontStyle: "italic",
            fontSize: 94,
            lineHeight: 0.95,
            color: E.ink,
            letterSpacing: -1,
          }}
        >
          Terima kasih.
        </div>

        <div
          style={{
            margin: "28px auto 0 auto",
            width: 120,
            height: 1,
            background: E.acid,
            opacity: 0.9,
          }}
        />

        <div
          style={{
            marginTop: 26,
            fontFamily: FONT_GROTESK,
            fontWeight: 600,
            fontSize: 21,
            color: E.ink,
            letterSpacing: 0.2,
          }}
        >
          Muhammad Azzam Alfarisy
        </div>
        <div
          style={{
            marginTop: 8,
            fontFamily: FONT_MONO,
            fontSize: 10,
            letterSpacing: 1.8,
            color: E.muted,
          }}
        >
          12 P 1 B · TUGAS INFORMATIKA
        </div>

        <div style={{marginTop: 66}}>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 9,
              letterSpacing: 3.4,
              color: E.muted,
            }}
          >
            SOURCE CODE KALKULATOR
          </div>
          <div
            style={{
              marginTop: 13,
              fontFamily: FONT_MONO,
              fontWeight: 500,
              fontSize: 35,
              letterSpacing: -0.8,
              color: E.acid,
              textShadow: "0 0 30px rgba(216,255,79,0.28)",
            }}
          >
            {SOURCE_URL}
          </div>
          <div
            style={{
              marginTop: 13,
              fontFamily: FONT_MONO,
              fontSize: 10,
              letterSpacing: 0.4,
              color: E.muted,
            }}
          >
            Kode lengkap kalkulator bisa dibuka di tautan di atas.
          </div>
        </div>
      </div>
    </div>
  );
};
