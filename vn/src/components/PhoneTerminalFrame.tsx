import React from "react";
import {OffthreadVideo, staticFile, useCurrentFrame} from "remotion";
import {CHAPTERS} from "../theme";
import {FONT_CODE} from "../fonts";

export const PhoneTerminalFrame: React.FC = () => {
  const frame = useCurrentFrame();

  const currentChapter =
    CHAPTERS.find((ch) => frame >= ch.startFrame && frame < ch.endFrame) ||
    CHAPTERS[CHAPTERS.length - 1];

  const frameWidth = 640;
  const frameHeight = 1430;
  const frameLeft = (1080 - frameWidth) / 2;
  const frameTop = 150;

  return (
    <div
      style={{
        position: "absolute",
        left: frameLeft,
        top: frameTop,
        width: frameWidth,
        height: frameHeight,
        borderRadius: 36,
        background: "rgba(15, 23, 42, 0.95)",
        border: `2px solid ${currentChapter.color}66`,
        boxShadow: `0 24px 60px rgba(0, 0, 0, 0.8), 0 0 35px ${currentChapter.color}25`,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        zIndex: 10,
      }}
    >
      {/* Smartphone / Terminal Header Chrome */}
      <div
        style={{
          height: 48,
          background: "#090D1A",
          borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 18px",
          userSelect: "none",
        }}
      >
        {/* Terminal Window Action Dots */}
        <div style={{display: "flex", gap: 8, alignItems: "center"}}>
          <div style={{width: 11, height: 11, borderRadius: "50%", background: "#EF4444"}} />
          <div style={{width: 11, height: 11, borderRadius: "50%", background: "#F59E0B"}} />
          <div style={{width: 11, height: 11, borderRadius: "50%", background: "#10B981"}} />
        </div>

        {/* Device Center Speaker / Pill */}
        <div
          style={{
            width: 70,
            height: 6,
            borderRadius: 3,
            background: "rgba(255, 255, 255, 0.15)",
          }}
        />

        {/* Termux Terminal Session Title */}
        <div
          style={{
            fontFamily: FONT_CODE,
            fontSize: 12,
            color: "#94A3B8",
            letterSpacing: 0.5,
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          <span style={{color: currentChapter.color}}>●</span> termux ~ nano
        </div>
      </div>

      {/* Screen Video Container */}
      <div
        style={{
          flex: 1,
          position: "relative",
          background: "#000000",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <OffthreadVideo
          src={staticFile("video.mp4")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
          }}
        />
      </div>

      {/* Device Bottom Home Bar */}
      <div
        style={{
          height: 16,
          background: "#090D1A",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderTop: "1px solid rgba(255, 255, 255, 0.04)",
        }}
      >
        <div
          style={{
            width: 120,
            height: 4,
            borderRadius: 2,
            background: "rgba(255, 255, 255, 0.2)",
          }}
        />
      </div>
    </div>
  );
};
