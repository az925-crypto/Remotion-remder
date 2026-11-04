import React from "react";
import {AbsoluteFill, useCurrentFrame} from "remotion";
import {COLORS} from "../theme";

interface BackgroundProps {
  sceneIndex?: number;
}

export const Background: React.FC<BackgroundProps> = ({sceneIndex = 0}) => {
  const frame = useCurrentFrame();

  // Floating idle motion (fungsi sinus murni dari frame, tanpa Math.random)
  const float1 = Math.sin((frame + sceneIndex * 20) * 0.05) * 8;
  const float2 = Math.cos((frame + sceneIndex * 15) * 0.04) * 6;
  const float3 = Math.sin((frame + sceneIndex * 30) * 0.06) * 10;
  const starPulse = 0.5 + 0.5 * Math.sin(frame * 0.08);

  // Posisi 3 decor mengambang (mod 4)
  const decorPositions = [
    {star: [120, 100], circle: [1800, 140], pill: [1750, 960]},
    {star: [1820, 120], circle: [100, 980], pill: [240, 990]},
    {star: [140, 960], circle: [1780, 940], pill: [160, 120]},
    {star: [1740, 100], circle: [140, 160], pill: [1820, 980]},
  ][sceneIndex % 4];

  return (
    <AbsoluteFill style={{backgroundColor: COLORS.bg, overflow: "hidden"}}>
      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{position: "absolute", top: 0, left: 0}}
      >
        <defs>
          <pattern
            id={`bg-grid-${sceneIndex}`}
            width={48}
            height={48}
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 48 0 L 0 0 0 48"
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity={0.06}
              strokeWidth={1}
            />
          </pattern>
          <radialGradient
            id={`bg-vignette-${sceneIndex}`}
            cx="50%"
            cy="50%"
            r="75%"
          >
            <stop offset="50%" stopColor="#070B24" stopOpacity={0} />
            <stop offset="100%" stopColor="#000000" stopOpacity={0.65} />
          </radialGradient>
        </defs>

        {/* Latar Belakang & Grid */}
        <rect width={1920} height={1080} fill={COLORS.bg} />
        <rect width={1920} height={1080} fill={`url(#bg-grid-${sceneIndex})`} />
        <rect width={1920} height={1080} fill={`url(#bg-vignette-${sceneIndex})`} />

        {/* 3 Decor Mengambang (Sesuai agent-guide Section 1) */}
        {/* 1. Bintang 4-titik putih */}
        <g
          transform={`translate(${decorPositions.star[0]} ${decorPositions.star[1] + float1})`}
          opacity={starPulse}
        >
          <path
            d="M 0 -14 L 3.5 -3.5 L 14 0 L 3.5 3.5 L 0 14 L -3.5 3.5 L -14 0 L -3.5 -3.5 Z"
            fill={COLORS.white}
          />
        </g>

        {/* 2. Lingkaran lime solid */}
        <circle
          cx={decorPositions.circle[0]}
          cy={decorPositions.circle[1] + float2}
          r={10}
          fill={COLORS.lime}
        />

        {/* 3. Pil pixel biru beroutline putih */}
        <g transform={`translate(${decorPositions.pill[0]} ${decorPositions.pill[1] + float3})`}>
          <rect
            x={-19}
            y={-8}
            width={38}
            height={16}
            rx={3}
            fill={COLORS.blue}
            stroke={COLORS.white}
            strokeWidth={2.5}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
