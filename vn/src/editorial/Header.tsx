import React from "react";
import {interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import {CANVAS} from "../theme";
import {FONT_GROTESK, FONT_MONO} from "../fonts";
import {CHAPTERS, E, FINAL_START, formatTime, getChapter, SOURCE_HOST, TOTAL_SECONDS} from "./theme";

export const Header: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const chapter = getChapter(frame);
  const age = frame - chapter.start;

  const titleOpacity = interpolate(age, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const titleY = interpolate(age, [0, 14], [16, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const headerOpacity = interpolate(frame, [FINAL_START, FINAL_START + 18], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const progress = Math.min(1, Math.max(0, frame / CANVAS.totalFrames));
  const time = formatTime(frame / fps);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        opacity: headerOpacity,
        zIndex: 20,
      }}
    >
      {/* Progress bar setipis mungkin, menempel di tepi atas */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: 3,
          background: "rgba(243,240,231,0.12)",
        }}
      >
        <div
          style={{
            width: `${progress * 100}%`,
            height: "100%",
            background: E.acid,
            boxShadow: `0 0 14px ${E.acid}99`,
          }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          top: -2,
          left: `calc(${progress * 100}% - 3px)`,
          width: 8,
          height: 8,
          borderRadius: "50%",
          background: E.acid,
          boxShadow: `0 0 16px ${E.acid}`,
        }}
      />

      {/* Baris identitas */}
      <div
        style={{
          position: "absolute",
          top: 28,
          left: 48,
          right: 48,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{display: "flex", alignItems: "center", gap: 12}}>
          <span
            style={{
              width: 7,
              height: 7,
              background: E.acid,
              display: "block",
              boxShadow: `0 0 12px ${E.acid}80`,
            }}
          />
          <span
            style={{
              fontFamily: FONT_GROTESK,
              fontWeight: 600,
              fontSize: 13,
              letterSpacing: 3,
              color: E.ink,
            }}
          >
            KALKULATOR PYTHON
          </span>
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 11,
              letterSpacing: 2,
              color: E.dim,
            }}
          >
            / TERMUX
          </span>
        </div>

        <div style={{display: "flex", alignItems: "center", gap: 8}}>
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 10,
              letterSpacing: 1.8,
              color: E.dim,
            }}
          >
            SOURCE CODE
          </span>
          <span
            style={{
              fontFamily: FONT_MONO,
              fontWeight: 500,
              fontSize: 11,
              letterSpacing: 0.6,
              color: E.acid,
            }}
          >
            {SOURCE_HOST}
          </span>
          <span style={{fontFamily: FONT_MONO, fontSize: 11, color: E.acid}}>↗</span>
        </div>
      </div>

      {/* Baris bab */}
      <div
        style={{
          position: "absolute",
          top: 104,
          left: 48,
          width: 700,
          height: 48,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: 13,
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
          }}
        >
          <span
            style={{
              fontFamily: FONT_MONO,
              fontWeight: 700,
              fontSize: 24,
              color: chapter.tone,
              letterSpacing: 1,
            }}
          >
            {chapter.no}
          </span>
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 11,
              color: E.dim,
              letterSpacing: 1,
            }}
          >
            / {String(CHAPTERS.length).padStart(2, "0")}
          </span>
          <span
            style={{
              fontFamily: FONT_GROTESK,
              fontWeight: 600,
              fontSize: 34,
              letterSpacing: -0.6,
              color: E.ink,
              whiteSpace: "nowrap",
            }}
          >
            {chapter.title}
          </span>
        </div>
      </div>

      {/* Identitas + waktu */}
      <div
        style={{
          position: "absolute",
          top: 100,
          right: 48,
          textAlign: "right",
        }}
      >
        <div
          style={{
            fontFamily: FONT_MONO,
            fontWeight: 500,
            fontSize: 10,
            letterSpacing: 1.6,
            color: E.ink,
          }}
        >
          MUHAMMAD AZZAM ALFARISY
        </div>
        <div
          style={{
            marginTop: 5,
            fontFamily: FONT_MONO,
            fontSize: 10,
            letterSpacing: 1.2,
            color: E.muted,
          }}
        >
          12 P 1 B · TUGAS INFORMATIKA
        </div>
        <div
          style={{
            marginTop: 5,
            fontFamily: FONT_MONO,
            fontSize: 10,
            letterSpacing: 1,
            color: E.dim,
          }}
        >
          {time} / {formatTime(TOTAL_SECONDS)}
        </div>
      </div>
    </div>
  );
};
