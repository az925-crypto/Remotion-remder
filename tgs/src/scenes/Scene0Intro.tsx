import React from "react";
import {useCurrentFrame, interpolate, spring, useVideoConfig} from "remotion";
import {Background} from "../components/Background";
import {SubtitleBar} from "../components/SubtitleBar";
import {TechHeader} from "../components/TechHeader";
import {PythonIcon} from "../components/PythonIcon";
import {COLORS} from "../theme";
import {FONT_HEADLINE, FONT_BODY, FONT_CODE} from "../fonts";

export const Scene0Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Animations
  const cardScale = spring({
    frame,
    fps,
    config: {damping: 12, mass: 0.8},
  });

  const cardRotateX = interpolate(frame, [0, 45], [18, 0], {
    extrapolateRight: "clamp",
  });

  const badgeGlow = 0.5 + 0.5 * Math.sin(frame * 0.1);
  const ringRotation = frame * 1.5;

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        perspective: 1200,
      }}
    >
      <Background />
      <TechHeader category="INFORMATIKA • PRODUK DIGITAL" stepText="PROJECT INTRO" />

      {/* Holographic Intro Container */}
      <div
        style={{
          transform: `scale(${cardScale}) rotateX(${cardRotateX}deg)`,
          width: 900,
          backgroundColor: "rgba(13, 20, 50, 0.9)",
          borderRadius: 36,
          padding: "60px 50px",
          border: `2px solid ${COLORS.cyan}`,
          boxShadow: `0 20px 60px rgba(0, 229, 255, 0.25), 0 0 40px rgba(41, 121, 255, 0.3)`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          position: "relative",
          zIndex: 10,
        }}
      >
        {/* Hologram Corner Accents */}
        <div style={{position: "absolute", top: 16, left: 16, width: 24, height: 24, borderTop: `3px solid ${COLORS.cyan}`, borderLeft: `3px solid ${COLORS.cyan}`}} />
        <div style={{position: "absolute", top: 16, right: 16, width: 24, height: 24, borderTop: `3px solid ${COLORS.cyan}`, borderRight: `3px solid ${COLORS.cyan}`}} />
        <div style={{position: "absolute", bottom: 16, left: 16, width: 24, height: 24, borderBottom: `3px solid ${COLORS.cyan}`, borderLeft: `3px solid ${COLORS.cyan}`}} />
        <div style={{position: "absolute", bottom: 16, right: 16, width: 24, height: 24, borderBottom: `3px solid ${COLORS.cyan}`, borderRight: `3px solid ${COLORS.cyan}`}} />

        {/* Central Glowing Icon with Orbit */}
        <div style={{position: "relative", width: 140, height: 140, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 30}}>
          <div
            style={{
              position: "absolute",
              width: 170,
              height: 170,
              borderRadius: "50%",
              border: `2px dashed ${COLORS.cyan}`,
              transform: `rotate(${ringRotation}deg)`,
              opacity: 0.6,
            }}
          />
          <PythonIcon size={110} />
        </div>

        {/* Mandatory Student Identity */}
        <div
          style={{
            backgroundColor: "rgba(255, 214, 0, 0.15)",
            border: `1.5px solid ${COLORS.yellow}`,
            borderRadius: 50,
            padding: "8px 28px",
            marginBottom: 20,
            boxShadow: `0 0 15px rgba(255, 214, 0, ${badgeGlow * 0.4})`,
          }}
        >
          <span
            style={{
              fontFamily: FONT_CODE,
              fontSize: 24,
              fontWeight: 700,
              color: COLORS.yellow,
              letterSpacing: "0.1em",
            }}
          >
            TUGAS INFORMATIKA
          </span>
        </div>

        <h1
          style={{
            fontFamily: FONT_HEADLINE,
            fontSize: 56,
            color: COLORS.white,
            textAlign: "center",
            margin: "0 0 8px 0",
            letterSpacing: "0.02em",
            textTransform: "uppercase",
            textShadow: "0 4px 20px rgba(0, 0, 0, 0.8)",
          }}
        >
          Azzam Alfarisy
        </h1>

        <div
          style={{
            fontFamily: FONT_CODE,
            fontSize: 32,
            color: COLORS.cyan,
            fontWeight: 700,
            letterSpacing: "0.15em",
            marginBottom: 36,
          }}
        >
          KELAS 12P1B
        </div>

        {/* Divider Line */}
        <div
          style={{
            width: "80%",
            height: 2,
            background: `linear-gradient(90deg, transparent, ${COLORS.blue}, transparent)`,
            marginBottom: 32,
          }}
        />

        {/* Video Topic Title */}
        <div
          style={{
            fontFamily: FONT_BODY,
            fontSize: 34,
            fontWeight: 600,
            color: COLORS.white,
            textAlign: "center",
            lineHeight: 1.35,
            maxWidth: 780,
          }}
        >
          Kenapa Python Menjadi Bahasa Favorit dalam Pengembangan AI?
        </div>
      </div>

      <SubtitleBar
        text="Tugas Azzam Alfarisy, kelas 12 P 1 B. Kenapa Python menjadi bahasa favorit dalam pengembangan AI?"
        highlightWords={["Azzam Alfarisy", "12 P 1 B", "Python", "AI"]}
        subText="TUGAS MANDIRI • KELAS 12P1B"
      />
    </div>
  );
};
