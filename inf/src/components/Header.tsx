import React from "react";
import {useCurrentFrame} from "remotion";
import {COLORS, backOut, clamp} from "../theme";
import {FONT_HEADLINE, FONT_SERIF, FONT_CODE} from "../fonts";

interface HeaderProps {
  category?: string;
  line1: string;
  line2: string;
  tag?: string;
}

export const Header: React.FC<HeaderProps> = ({
  category = "INFORMATIKA KELAS XII • PRODUK DIGITAL",
  line1,
  line2,
  tag,
}) => {
  const frame = useCurrentFrame();

  const progress = clamp(frame / 16);
  const scale = backOut(progress, 1.4);
  const opacity = clamp(frame / 10);

  return (
    <div
      style={{
        position: "absolute",
        top: 100,
        left: 60,
        right: 60,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        zIndex: 50,
        opacity,
        transform: `scale(${scale})`,
        transformOrigin: "center top",
      }}
    >
      {/* Category Pill */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          backgroundColor: COLORS.card2,
          border: `1.5px solid ${COLORS.stroke}`,
          padding: "8px 20px",
          borderRadius: 24,
          marginBottom: 16,
        }}
      >
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            backgroundColor: COLORS.lime,
            boxShadow: `0 0 8px ${COLORS.lime}`,
          }}
        />
        <span
          style={{
            fontFamily: FONT_CODE,
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: "0.08em",
            color: COLORS.muted,
            textTransform: "uppercase",
          }}
        >
          {category}
        </span>
        {tag && (
          <span
            style={{
              fontFamily: FONT_CODE,
              fontSize: 16,
              fontWeight: 700,
              backgroundColor: COLORS.lime,
              color: COLORS.ink,
              padding: "2px 8px",
              borderRadius: 6,
            }}
          >
            {tag}
          </span>
        )}
      </div>

      {/* Main 2-Line Headline */}
      <div
        style={{
          fontFamily: FONT_HEADLINE,
          fontSize: 56,
          lineHeight: 1.15,
          color: COLORS.white,
          textTransform: "uppercase",
          letterSpacing: "-0.01em",
        }}
      >
        {line1}
      </div>
      <div
        style={{
          fontFamily: FONT_SERIF,
          fontSize: 64,
          fontStyle: "italic",
          lineHeight: 1.1,
          color: COLORS.lime,
          marginTop: 4,
        }}
      >
        {line2}
      </div>
    </div>
  );
};
