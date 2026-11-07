import React from "react";
import {C} from "../theme";

interface DecorProps {
  index: number;
  lt: number;
}

const DECOR_POSITIONS = [
  [
    [40, 60],
    [520, 90],
    [470, 990],
  ],
  [
    [510, 70],
    [40, 990],
    [112, 1004],
  ],
  [
    [60, 1000],
    [500, 990],
    [30, 80],
  ],
  [
    [480, 60],
    [60, 100],
    [520, 1000],
  ],
] as const;

export const Decor: React.FC<DecorProps> = ({index, lt}) => {
  const P = DECOR_POSITIONS[index % 4];
  const s = 14;
  const starPath = `M 0 ${-s} L ${s * 0.28} ${-s * 0.28} L ${s} 0 L ${s * 0.28} ${s * 0.28} L 0 ${s} L ${-s * 0.28} ${s * 0.28} L ${-s} 0 L ${-s * 0.28} ${-s * 0.28} Z`;

  const starY = P[0][1] + Math.sin(lt * Math.PI) * 8;
  const starAlpha = 0.3 + 0.7 * Math.abs(Math.sin(lt * 2.6));

  const circleY = P[1][1] + Math.sin(lt * Math.PI + 1) * 8;

  const pillY = P[2][1] + Math.sin(lt * Math.PI + 2) * 8;

  return (
    <g className="decor-layer">
      {/* 4-point star */}
      <g
        transform={`translate(${P[0][0]} ${starY})`}
        opacity={starAlpha}
      >
        <path d={starPath} fill={C.white} />
      </g>

      {/* lime circle */}
      <g transform={`translate(${P[1][0]} ${circleY})`}>
        <circle r={10} fill={C.lime} />
      </g>

      {/* blue pill with white border */}
      <g transform={`translate(${P[2][0]} ${pillY})`}>
        <rect
          x={-19}
          y={-8}
          width={38}
          height={16}
          rx={3}
          fill={C.blue}
          stroke={C.white}
          strokeWidth={3}
        />
      </g>
    </g>
  );
};
