import React from "react";
import {useCurrentFrame} from "remotion";
import {COLORS, backOut, clamp} from "../theme";
import {FONT_HEADLINE, FONT_SERIF, FONT_CODE} from "../fonts";

interface HeaderProps {
  badge?: string;
  line1: string;
  line2: string;
  align?: "left" | "center";
}

export const Header: React.FC<HeaderProps> = ({
  badge = "INFORMATIKA KELAS XII · PRODUK DIGITAL",
  line1,
  line2,
  align = "center",
}) => {
  const frame = useCurrentFrame();

  const anim = backOut(clamp(frame / 20));
  const opacity = clamp(frame / 12);

  const isCenter = align === "center";

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: isCenter ? "center" : "flex-start",
        textAlign: isCenter ? "center" : "left",
        transform: `translateY(${25 * (1 - anim)}px)`,
        opacity,
      }}
    >
      {badge && (
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            padding: "4px 16px",
            backgroundColor: COLORS.card2,
            border: `1.5px solid ${COLORS.stroke}`,
            borderRadius: 8,
            marginBottom: 10,
          }}
        >
          <span
            style={{
              fontFamily: FONT_CODE,
              fontSize: 14,
              color: COLORS.lime,
              fontWeight: 700,
              letterSpacing: 1.5,
            }}
          >
            {badge}
          </span>
        </div>
      )}

      <h1
        style={{
          fontFamily: FONT_HEADLINE,
          fontSize: 52,
          color: COLORS.white,
          margin: 0,
          lineHeight: 1.1,
          letterSpacing: -1,
        }}
      >
        {line1}
      </h1>

      <h2
        style={{
          fontFamily: FONT_SERIF,
          fontSize: 46,
          fontStyle: "italic",
          color: COLORS.lime,
          margin: "4px 0 0 0",
          fontWeight: 400,
        }}
      >
        {line2}
      </h2>
    </div>
  );
};
