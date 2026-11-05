import React from "react";
import {COLORS} from "../theme";
import {FONT_BODY} from "../fonts";

interface SubtitleBarProps {
  text: string;
  highlightWords?: string[];
  subText?: string;
}

export const SubtitleBar: React.FC<SubtitleBarProps> = ({
  text,
  highlightWords = [],
  subText,
}) => {
  // Split text and color highlight words
  const renderHighlightedText = () => {
    if (!highlightWords || highlightWords.length === 0) {
      return text;
    }

    // Escape regex characters
    const escaped = highlightWords.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    const regex = new RegExp(`(${escaped.join("|")})`, "gi");
    const parts = text.split(regex);

    return parts.map((part, index) => {
      const isMatch = highlightWords.some(
        (hw) => hw.toLowerCase() === part.toLowerCase()
      );
      if (isMatch) {
        return (
          <span
            key={index}
            style={{
              color: COLORS.yellow,
              fontWeight: 700,
              textShadow: `0 0 12px rgba(255, 214, 0, 0.4)`,
            }}
          >
            {part}
          </span>
        );
      }
      return <span key={index}>{part}</span>;
    });
  };

  return (
    <div
      style={{
        position: "absolute",
        bottom: 120,
        left: 50,
        right: 50,
        backgroundColor: "rgba(10, 15, 36, 0.88)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderRadius: 24,
        padding: "24px 32px",
        border: `1.5px solid ${COLORS.borderCard}`,
        boxShadow: "0 12px 36px rgba(0, 0, 0, 0.6)",
        zIndex: 50,
        textAlign: "center",
      }}
    >
      <div
        style={{
          fontFamily: FONT_BODY,
          fontSize: 34,
          lineHeight: 1.4,
          color: COLORS.white,
          fontWeight: 500,
          letterSpacing: "-0.01em",
        }}
      >
        {renderHighlightedText()}
      </div>

      {subText && (
        <div
          style={{
            marginTop: 8,
            fontFamily: FONT_BODY,
            fontSize: 22,
            color: COLORS.cyan,
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: "0.08em",
          }}
        >
          {subText}
        </div>
      )}
    </div>
  );
};
