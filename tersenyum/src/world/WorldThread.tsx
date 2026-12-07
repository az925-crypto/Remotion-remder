import React from "react";
import {EZ, prog} from "../mograph_kit";
import {STATION_LIST} from "./cameraRig";

interface Props {
  frame: number;
  camX: number;
  camY: number;
  threadColor: string;
}

/**
 * Continuous curved ink thread physically linking every lyric station in 2D world space.
 * Only renders nearby segments around the camera for fast Chromium rendering.
 */
export const WorldThread: React.FC<Props> = ({
  frame,
  camX,
  camY,
  threadColor,
}) => {
  return (
    <div style={{position: "absolute", left: 0, top: 0, pointerEvents: "none"}}>
      {STATION_LIST.map((a, idx) => {
        if (idx >= STATION_LIST.length - 1) return null;
        const b = STATION_LIST[idx + 1];

        // Distance culling against camera center
        const midX = (a.x + b.x) / 2;
        const midY = (a.y + b.y) / 2;
        if (Math.hypot(midX - camX, midY - camY) > 2600) return null;

        // Progressive draw starts right as camera prepares to travel from station A to B
        const drawStart = Math.max(0, b.cue - 42);
        const drawEnd = Math.max(drawStart + 24, b.cue + 12);
        const p = prog(frame, drawStart, drawEnd, EZ.amMid);
        if (p <= 0.005) return null;

        // Compute clean local bounding box so SVG stays tiny & GPU-friendly
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy);
        // Gentle organic perpendicular bow for curved Alight-Motion arc feel
        const bow = (idx % 2 === 0 ? 1 : -1) * Math.min(180, dist * 0.22);
        const nx = dist > 1 ? -dy / dist : 0;
        const ny = dist > 1 ? dx / dist : 0;
        const cx = midX + nx * bow;
        const cy = midY + ny * bow;

        const minX = Math.min(a.x, b.x, cx) - 40;
        const minY = Math.min(a.y, b.y, cy) - 40;
        const maxX = Math.max(a.x, b.x, cx) + 40;
        const maxY = Math.max(a.y, b.y, cy) + 40;
        const w = Math.max(10, maxX - minX);
        const h = Math.max(10, maxY - minY);

        const d = `M ${(a.x - minX).toFixed(1)} ${(a.y - minY).toFixed(1)} Q ${(cx - minX).toFixed(1)} ${(cy - minY).toFixed(1)} ${(b.x - minX).toFixed(1)} ${(b.y - minY).toFixed(1)}`;
        const approxLen = dist * 1.25 + 60;

        return (
          <svg
            key={`${a.id}-${b.id}`}
            width={w}
            height={h}
            viewBox={`0 0 ${w} ${h}`}
            fill="none"
            style={{
              position: "absolute",
              left: minX,
              top: minY,
              overflow: "visible",
              opacity: 0.42,
            }}
          >
            <path
              d={d}
              stroke={threadColor}
              strokeWidth={4}
              strokeLinecap="round"
              strokeDasharray={`${approxLen}`}
              strokeDashoffset={`${approxLen * (1 - p)}`}
            />
          </svg>
        );
      })}
    </div>
  );
};
