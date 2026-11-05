import React from "react";
import {COLORS} from "../theme";
import {FONT_BODY, FONT_CODE} from "../fonts";

interface TechHeaderProps {
  stepText?: string;
  category?: string;
}

export const TechHeader: React.FC<TechHeaderProps> = ({
  stepText = "AI & PYTHON",
  category = "TECHLEARN • INFORMATIKA",
}) => {
  return (
    <div
      style={{
        position: "absolute",
        top: 80,
        left: 60,
        right: 60,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        zIndex: 50,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        <div
          style={{
            width: 14,
            height: 14,
            borderRadius: "50%",
            backgroundColor: COLORS.cyan,
            boxShadow: `0 0 10px ${COLORS.cyan}`,
          }}
        />
        <span
          style={{
            fontFamily: FONT_CODE,
            fontSize: 22,
            letterSpacing: "0.1em",
            color: COLORS.textMuted,
            fontWeight: 700,
          }}
        >
          {category}
        </span>
      </div>

      <div
        style={{
          backgroundColor: "rgba(41, 121, 255, 0.15)",
          border: `1px solid ${COLORS.blue}`,
          padding: "6px 18px",
          borderRadius: 20,
          fontFamily: FONT_CODE,
          fontSize: 20,
          color: COLORS.cyan,
          fontWeight: 700,
          letterSpacing: "0.05em",
        }}
      >
        {stepText}
      </div>
    </div>
  );
};
