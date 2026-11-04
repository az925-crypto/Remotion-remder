import React from "react";
import {COLORS} from "../theme";
import {FONT_CODE} from "../fonts";

interface Terminal3DProps {
  title?: string;
  lines: Array<{text: string; color?: string; prefix?: string}>;
  rotateX?: number;
  rotateY?: number;
  scale?: number;
}

export const Terminal3D: React.FC<Terminal3DProps> = ({
  title = "zsh • bash terminal",
  lines,
  rotateX = 14,
  rotateY = 12,
  scale = 1,
}) => {
  return (
    <div
      style={{
        width: 680,
        backgroundColor: "#030612",
        border: `2px solid ${COLORS.stroke}`,
        borderRadius: 22,
        overflow: "hidden",
        perspective: 1000,
        transformStyle: "preserve-3d",
        transform: `scale(${scale}) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        boxShadow: `
          16px 24px 48px rgba(0, 0, 0, 0.8),
          6px 6px 0px #121845,
          12px 12px 0px #0A0F30
        `,
      }}
    >
      {/* Titlebar */}
      <div
        style={{
          backgroundColor: "#0E1538",
          padding: "14px 20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: `1px solid ${COLORS.stroke}`,
        }}
      >
        <div style={{display: "flex", gap: 8}}>
          <div style={{width: 12, height: 12, borderRadius: "50%", backgroundColor: "#FF5F56"}} />
          <div style={{width: 12, height: 12, borderRadius: "50%", backgroundColor: "#FFBD2E"}} />
          <div style={{width: 12, height: 12, borderRadius: "50%", backgroundColor: "#27C93F"}} />
        </div>
        <div style={{fontFamily: FONT_CODE, fontSize: 13, color: COLORS.muted}}>{title}</div>
        <div style={{width: 32}} />
      </div>

      {/* Terminal Content */}
      <div style={{padding: "20px 24px", display: "flex", flexDirection: "column", gap: 10}}>
        {lines.map((line, idx) => (
          <div
            key={idx}
            style={{
              fontFamily: FONT_CODE,
              fontSize: 15,
              lineHeight: 1.5,
              display: "flex",
              alignItems: "flex-start",
              gap: 10,
            }}
          >
            {line.prefix && (
              <span style={{color: COLORS.lime, fontWeight: 700, userSelect: "none"}}>
                {line.prefix}
              </span>
            )}
            <span style={{color: line.color || COLORS.white}}>{line.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
