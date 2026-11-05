import React from "react";
import {COLORS} from "../theme";
import {FONT_HEADLINE, FONT_CODE, FONT_BODY} from "../fonts";

interface HeaderProps {
  category?: string;
  line1: string;
  line2?: string;
  tag?: string;
}

export const Header: React.FC<HeaderProps> = ({
  category = "TECHLEARN • INFORMATIKA",
  line1,
  line2,
  tag = "AI & PYTHON",
}) => {
  return (
    <div
      style={{
        position: "absolute",
        top: 80,
        left: 60,
        right: 60,
        display: "flex",
        flexDirection: "column",
        gap: 12,
        zIndex: 50,
      }}
    >
      {/* Top Meta Bar */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div style={{display: "flex", alignItems: "center", gap: 10}}>
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              backgroundColor: COLORS.lime,
            }}
          />
          <span
            style={{
              fontFamily: FONT_CODE,
              fontSize: 20,
              letterSpacing: "0.08em",
              color: COLORS.muted,
              fontWeight: 700,
            }}
          >
            {category}
          </span>
        </div>

        <div
          style={{
            backgroundColor: COLORS.card2,
            border: `1.5px solid ${COLORS.stroke}`,
            padding: "4px 16px",
            borderRadius: 14,
            fontFamily: FONT_CODE,
            fontSize: 18,
            color: COLORS.lime,
            fontWeight: 700,
            letterSpacing: "0.05em",
          }}
        >
          {tag}
        </div>
      </div>

      {/* 2-Row Editorial Headline */}
      <div style={{display: "flex", flexDirection: "column", gap: 4}}>
        <h1
          style={{
            fontFamily: FONT_HEADLINE,
            fontSize: 48,
            lineHeight: 1.15,
            color: COLORS.white,
            margin: 0,
            letterSpacing: "-0.01em",
            textTransform: "uppercase",
          }}
        >
          {line1}
        </h1>

        {line2 && (
          <h2
            style={{
              fontFamily: FONT_BODY,
              fontStyle: "italic",
              fontWeight: 700,
              fontSize: 40,
              lineHeight: 1.15,
              color: COLORS.lime,
              margin: 0,
              letterSpacing: "-0.01em",
            }}
          >
            {line2}
          </h2>
        )}
      </div>
    </div>
  );
};
