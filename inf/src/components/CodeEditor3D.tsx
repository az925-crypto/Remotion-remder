import React from "react";
import {COLORS} from "../theme";
import {FONT_CODE} from "../fonts";

interface CodeEditor3DProps {
  filename?: string;
  codeLines: Array<{lineNum: number; content: string; highlight?: boolean; isError?: boolean}>;
  rotateX?: number;
  rotateY?: number;
  scale?: number;
  activeLine?: number;
}

export const CodeEditor3D: React.FC<CodeEditor3DProps> = ({
  filename = "KasirLogic.ts",
  codeLines,
  rotateX = 10,
  rotateY = -15,
  scale = 1,
  activeLine,
}) => {
  return (
    <div
      style={{
        width: 720,
        backgroundColor: "#070B1E",
        border: `2px solid ${COLORS.stroke}`,
        borderRadius: 24,
        overflow: "hidden",
        perspective: 1000,
        transformStyle: "preserve-3d",
        transform: `scale(${scale}) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        boxShadow: `
          -16px 24px 48px rgba(0, 0, 0, 0.75),
          -6px 6px 0px #1A225E,
          -12px 12px 0px #121845
        `,
      }}
    >
      {/* Titlebar with Mac dots */}
      <div
        style={{
          backgroundColor: COLORS.card2,
          padding: "16px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: `1.5px solid ${COLORS.stroke}`,
        }}
      >
        <div style={{display: "flex", gap: 8}}>
          <div style={{width: 14, height: 14, borderRadius: "50%", backgroundColor: "#FF5F56"}} />
          <div style={{width: 14, height: 14, borderRadius: "50%", backgroundColor: "#FFBD2E"}} />
          <div style={{width: 14, height: 14, borderRadius: "50%", backgroundColor: "#27C93F"}} />
        </div>
        <div
          style={{
            fontFamily: FONT_CODE,
            fontSize: 15,
            fontWeight: 700,
            color: COLORS.white,
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <span style={{color: COLORS.lime}}>TypeScript</span> • {filename}
        </div>
        <div style={{fontFamily: FONT_CODE, fontSize: 13, color: COLORS.muted}}>UTF-8</div>
      </div>

      {/* Editor Body */}
      <div style={{padding: "24px 28px", display: "flex", flexDirection: "column", gap: 10}}>
        {codeLines.map((line) => {
          const isActive = activeLine === line.lineNum;
          return (
            <div
              key={line.lineNum}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 20,
                fontFamily: FONT_CODE,
                fontSize: 16,
                lineHeight: 1.6,
                backgroundColor: line.isError
                  ? "rgba(255, 77, 109, 0.25)"
                  : isActive || line.highlight
                    ? "rgba(215, 255, 62, 0.14)"
                    : "transparent",
                borderLeft: line.isError
                  ? `4px solid ${COLORS.error}`
                  : isActive || line.highlight
                    ? `4px solid ${COLORS.lime}`
                    : "4px solid transparent",
                padding: "4px 12px",
                borderRadius: 4,
              }}
            >
              <span style={{color: COLORS.muted, width: 28, textAlign: "right", userSelect: "none"}}>
                {line.lineNum}
              </span>
              <span
                style={{
                  color: line.isError ? COLORS.error : line.highlight ? COLORS.lime : COLORS.white,
                  fontWeight: line.highlight || line.isError ? 700 : 400,
                }}
              >
                {line.content}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
