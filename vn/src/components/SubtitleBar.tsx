import React from "react";
import {interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";
import {FONT_BODY, FONT_CODE} from "../fonts";
import subtitlesData from "../data/subtitles.json";

interface SubtitleItem {
  start: number;
  end: number;
  text: string;
}

const subtitles = subtitlesData as SubtitleItem[];

export const SubtitleBar: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const currentTime = frame / fps;

  // Find active subtitle
  const activeSub = subtitles.find(
    (sub) => currentTime >= sub.start && currentTime <= sub.end
  );

  // If no exact match, find nearest if within 0.5s grace period
  const currentSub =
    activeSub ||
    subtitles.find(
      (sub) => currentTime >= sub.start - 0.2 && currentTime <= sub.end + 0.3
    );

  if (!currentSub || !currentSub.text) {
    return null;
  }

  // Animation progress when subtitle changes
  const subStartFrame = Math.round(currentSub.start * fps);
  const subAge = Math.max(0, frame - subStartFrame);

  const entrance = spring({
    frame: subAge,
    fps,
    config: {
      damping: 15,
      stiffness: 140,
    },
  });

  const opacity = interpolate(subAge, [0, 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const translateY = interpolate(entrance, [0, 1], [18, 0]);

  // Syntax and keyword highlighting
  const renderHighlightedText = (text: string) => {
    const words = text.split(" ");
    return words.map((word, i) => {
      const cleanWord = word.toLowerCase().replace(/[^a-z0-9_+=*/-]/g, "");

      const isKeyword = [
        "python",
        "float",
        "int",
        "integer",
        "input",
        "if",
        "elif",
        "else",
        "print",
        "textual",
        "nano",
        "mkdir",
        "import",
      ].includes(cleanWord);

      const isOperator = ["+", "-", "*", "/", "==", "="].includes(cleanWord);

      const isName = ["azzam", "alfarisy", "12", "p", "1b"].includes(cleanWord);

      let color = "#F8FAFC";
      let weight = 500;
      let isCode = false;

      if (isKeyword) {
        color = "#38BDF8"; // Cyan
        weight = 700;
        isCode = true;
      } else if (isOperator) {
        color = "#FACC15"; // Yellow
        weight = 800;
        isCode = true;
      } else if (isName) {
        color = "#A78BFA"; // Purple
        weight = 700;
      }

      return (
        <span
          key={i}
          style={{
            color,
            fontWeight: weight,
            fontFamily: isCode ? FONT_CODE : FONT_BODY,
            marginRight: 6,
            display: "inline-block",
            textShadow: isKeyword
              ? "0 0 10px rgba(56, 189, 248, 0.4)"
              : isOperator
              ? "0 0 10px rgba(250, 204, 21, 0.4)"
              : "0 2px 4px rgba(0,0,0,0.8)",
          }}
        >
          {word}
        </span>
      );
    });
  };

  return (
    <div
      style={{
        position: "absolute",
        bottom: 40,
        left: 50,
        right: 50,
        minHeight: 85,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 60,
        opacity,
        transform: `translateY(${translateY}px)`,
      }}
    >
      <div
        style={{
          width: "100%",
          background: "rgba(10, 15, 30, 0.90)",
          border: "1.5px solid rgba(56, 189, 248, 0.35)",
          boxShadow: "0 16px 40px rgba(0, 0, 0, 0.8), 0 0 24px rgba(56, 189, 248, 0.15)",
          borderRadius: 24,
          padding: "16px 28px",
          backdropFilter: "blur(16px)",
          textAlign: "center",
        }}
      >
        <p
          style={{
            margin: 0,
            fontSize: 22,
            lineHeight: 1.45,
            letterSpacing: 0.3,
          }}
        >
          {renderHighlightedText(currentSub.text)}
        </p>
      </div>
    </div>
  );
};
