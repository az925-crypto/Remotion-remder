import React from "react";
import {useCurrentFrame} from "remotion";
import {CANVAS, CHAPTERS} from "../theme";
import {FONT_BODY, FONT_CODE, FONT_HEADLINE} from "../fonts";
import {PythonIcon} from "./PythonIcon";

export const TechHeader: React.FC = () => {
  const frame = useCurrentFrame();

  // Progress percentage
  const progress = Math.min(100, Math.max(0, (frame / CANVAS.totalFrames) * 100));

  // Current active chapter
  const currentChapter =
    CHAPTERS.find((ch) => frame >= ch.startFrame && frame < ch.endFrame) ||
    CHAPTERS[CHAPTERS.length - 1];

  // Current time calculation
  const totalSeconds = Math.floor(frame / CANVAS.fps);
  const curMins = Math.floor(totalSeconds / 60);
  const curSecs = totalSeconds % 60;
  const timeStr = `${String(curMins).padStart(2, "0")}:${String(curSecs).padStart(2, "0")}`;

  const maxTotalSecs = Math.floor(CANVAS.totalFrames / CANVAS.fps);
  const maxMins = Math.floor(maxTotalSecs / 60);
  const maxSecs = maxTotalSecs % 60;
  const maxTimeStr = `${String(maxMins).padStart(2, "0")}:${String(maxSecs).padStart(2, "0")}`;

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: CANVAS.width,
        height: 140,
        display: "flex",
        flexDirection: "column",
        zIndex: 50,
      }}
    >
      {/* Dynamic Glowing Progress Bar */}
      <div
        style={{
          width: "100%",
          height: 6,
          background: "rgba(255, 255, 255, 0.1)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${progress}%`,
            height: "100%",
            background: "linear-gradient(90deg, #38BDF8 0%, #A855F7 50%, #F59E0B 100%)",
            boxShadow: "0 0 16px rgba(56, 189, 248, 0.8)",
            transition: "width 0.1s linear",
          }}
        />
      </div>

      {/* Main Header Container */}
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "16px 36px 0 36px",
        }}
      >
        {/* Left: Branding & Subject */}
        <div style={{display: "flex", alignItems: "center", gap: 14}}>
          <PythonIcon size={44} glow />
          <div>
            <div
              style={{
                fontFamily: FONT_HEADLINE,
                fontSize: 20,
                color: "#FFFFFF",
                letterSpacing: 0.5,
              }}
            >
              PYTHON CALCULATOR
            </div>
            <div
              style={{
                fontFamily: FONT_BODY,
                fontSize: 13,
                color: "#94A3B8",
                fontWeight: 600,
                letterSpacing: 0.8,
              }}
            >
              TUGAS INFORMATIKA • TERMUX CLI
            </div>
          </div>
        </div>

        {/* Center: Dynamic Chapter Pill */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            background: "rgba(15, 23, 42, 0.85)",
            border: `1.5px solid ${currentChapter.color}`,
            borderRadius: 999,
            padding: "8px 18px",
            boxShadow: `0 0 20px ${currentChapter.color}40`,
            backdropFilter: "blur(10px)",
          }}
        >
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: currentChapter.color,
              boxShadow: `0 0 10px ${currentChapter.color}`,
            }}
          />
          <span
            style={{
              fontFamily: FONT_CODE,
              fontSize: 12,
              fontWeight: 700,
              color: currentChapter.color,
              letterSpacing: 0.5,
            }}
          >
            {currentChapter.badge}
          </span>
          <span
            style={{
              fontFamily: FONT_BODY,
              fontSize: 14,
              fontWeight: 600,
              color: "#F8FAFC",
            }}
          >
            {currentChapter.title}
          </span>
        </div>

        {/* Right: Author & Live Timer */}
        <div style={{textAlign: "right"}}>
          <div
            style={{
              fontFamily: FONT_HEADLINE,
              fontSize: 16,
              color: "#38BDF8",
            }}
          >
            AZZAM ALFARISY
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-end",
              gap: 8,
              fontFamily: FONT_CODE,
              fontSize: 13,
              color: "#CBD5E1",
              fontWeight: 600,
            }}
          >
            <span
              style={{
                background: "rgba(56, 189, 248, 0.2)",
                padding: "2px 8px",
                borderRadius: 4,
                color: "#7DD3FC",
                fontSize: 11,
              }}
            >
              12 P 1 B
            </span>
            <span>
              {timeStr} / {maxTimeStr}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
