import React from "react";
import {COLORS} from "../theme";
import {FONT_BODY, FONT_CODE} from "../fonts";

interface SubtitleBarProps {
  text: string;
  highlightWords?: string[];
  subLabel?: string;
}

export const SubtitleBar: React.FC<SubtitleBarProps> = ({
  text,
  highlightWords = [],
  subLabel,
}) => {
  const renderHighlighted = () => {
    if (!highlightWords || highlightWords.length === 0) return text;

    const escaped = highlightWords.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    const regex = new RegExp(`(${escaped.join("|")})`, "gi");
    const parts = text.split(regex);

    return parts.map((part, idx) => {
      const isMatch = highlightWords.some(
        (hw) => hw.toLowerCase() === part.toLowerCase()
      );
      if (isMatch) {
        return (
          <span
            key={idx}
            style={{
              color: COLORS.lime,
              fontWeight: 800,
            }}
          >
            {part}
          </span>
        );
      }
      return <span key={idx}>{part}</span>;
    });
  };

  return (
    <div
      style={{
        position: "absolute",
        bottom: 120,
        left: 50,
        right: 50,
        backgroundColor: "rgba(10, 15, 30, 0.96)",
        borderRadius: 22,
        padding: "22px 30px",
        border: `2px solid ${COLORS.stroke}`,
        zIndex: 90,
        textAlign: "center",
      }}
    >
      <div
        style={{
          fontFamily: FONT_BODY,
          fontSize: 34,
          lineHeight: 1.35,
          color: COLORS.white,
          fontWeight: 600,
          letterSpacing: "-0.01em",
        }}
      >
        "{renderHighlighted()}"
      </div>

      {subLabel && (
        <div
          style={{
            marginTop: 8,
            fontFamily: FONT_CODE,
            fontSize: 20,
            color: COLORS.muted,
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          {subLabel}
        </div>
      )}
    </div>
  );
};
