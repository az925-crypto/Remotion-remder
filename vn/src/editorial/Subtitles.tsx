import React from "react";
import {interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import {FONT_GROTESK, FONT_MONO} from "../fonts";
import subtitlesData from "../data/subtitles-clean.json";
import {E} from "./theme";

interface SubtitleItem {
  start: number;
  end: number;
  text: string;
}

const SUBTITLES = subtitlesData as SubtitleItem[];

const KEYWORDS = new Set([
  "python",
  "termux",
  "float",
  "integer",
  "int",
  "input",
  "print",
  "if",
  "elif",
  "else",
  "operator",
  "nano",
  "mkdir",
  "cd",
  "save",
  "enter",
  "textual",
  "import",
  "gui",
  "tui",
]);

const OPERATORS = new Set(["+", "-", "*", "/", "==", "="]);

const renderWords = (text: string) => {
  const words = text.split(" ");

  return words.map((word, index) => {
    const clean = word.toLowerCase().replace(/[^a-z0-9_+=*/-]/g, "");
    const isKeyword = KEYWORDS.has(clean);
    const isOperator = OPERATORS.has(clean);

    return (
      <span
        key={`${word}-${index}`}
        style={{
          display: "inline-block",
          marginRight: 7,
          fontFamily: isKeyword || isOperator ? FONT_MONO : FONT_GROTESK,
          fontSize: isKeyword || isOperator ? "0.9em" : "1em",
          fontWeight: 500,
          color: isKeyword ? E.acid : isOperator ? E.amber : E.ink,
          letterSpacing: isKeyword || isOperator ? -0.2 : 0,
          textShadow: "0 2px 18px rgba(0,0,0,0.95), 0 0 2px rgba(0,0,0,0.9)",
        }}
      >
        {word}
      </span>
    );
  });
};

export const Subtitles: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const currentTime = frame / fps;

  const current = SUBTITLES.find((sub) => currentTime >= sub.start && currentTime < sub.end);
  if (!current || !current.text) return null;

  const startFrame = Math.round(current.start * fps);
  const endFrame = Math.round(current.end * fps);
  const age = Math.max(0, frame - startFrame);

  const enter = interpolate(age, [0, 7], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exit = interpolate(frame, [endFrame - 5, endFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = Math.min(enter, exit);
  const translateY = interpolate(age, [0, 11], [12, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const length = current.text.length;
  const fontSize = length > 132 ? 27 : length > 108 ? 29 : 31;

  return (
    <div
      style={{
        position: "absolute",
        left: 50,
        right: 50,
        top: 1704,
        display: "flex",
        justifyContent: "center",
        opacity,
        transform: `translateY(${translateY}px)`,
        pointerEvents: "none",
        zIndex: 40,
      }}
    >
      <div
        style={{
          maxWidth: 980,
          textAlign: "center",
          fontFamily: FONT_GROTESK,
          fontWeight: 500,
          fontSize,
          lineHeight: 1.42,
          color: E.ink,
        }}
      >
        {renderWords(current.text)}
      </div>
    </div>
  );
};
