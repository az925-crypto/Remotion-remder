import React from "react";
import {C} from "../theme";
import {FONT_HEAD, FONT_MONO, FONT_BODY} from "../fonts";

export const Star4: React.FC<{size: number; fill: string}> = ({size, fill}) => {
  const s = size;
  const d = `M0 ${-s}L${s * 0.28} ${-s * 0.28}L${s} 0L${s * 0.28} ${s * 0.28}L0 ${s}L${-s * 0.28} ${s * 0.28}L${-s} 0L${-s * 0.28} ${-s * 0.28}Z`;
  return <path d={d} fill={fill} />;
};

export const PillTag: React.FC<{
  label: string;
  bg: string;
  fg: string;
  fontSize: number;
  stroke?: string;
}> = ({label, bg, fg, fontSize, stroke}) => {
  const w = label.length * fontSize * 0.6 + 22;
  const h = fontSize + 12;
  return (
    <g>
      <rect
        x={-w / 2}
        y={-h / 2}
        width={w}
        height={h}
        rx={8}
        fill={bg}
        stroke={stroke || "none"}
        strokeWidth={stroke ? 1.5 : 0}
      />
      <text
        x={0}
        y={fontSize * 0.36}
        fontSize={fontSize}
        fill={fg}
        fontFamily={FONT_MONO}
        textAnchor="middle"
        fontWeight={700}
      >
        {label}
      </text>
    </g>
  );
};

export const Silhouette: React.FC = () => {
  return (
    <g>
      <rect
        x={-36}
        y={-8}
        width={72}
        height={90}
        rx={34}
        fill={C.blue}
        stroke={C.white}
        strokeWidth={3}
      />
      <circle cx={0} cy={-34} r={22} fill={C.blue} stroke={C.white} strokeWidth={3} />
    </g>
  );
};

export const CitationCard: React.FC<{width: number; height: number}> = ({
  width,
  height,
}) => {
  const x = -width / 2 + 14;
  const y = -height / 2;
  return (
    <g>
      <rect
        x={-width / 2}
        y={-height / 2}
        width={width}
        height={height}
        rx={12}
        fill={C.white}
      />
      <text
        x={x}
        y={y + 26}
        fontSize={13}
        fill={C.ink}
        fontFamily={FONT_HEAD}
        textAnchor="start"
      >
        Dampak Media Sosial
      </text>
      <text
        x={x}
        y={y + 44}
        fontSize={13}
        fill={C.ink}
        fontFamily={FONT_HEAD}
        textAnchor="start"
      >
        pada Remaja
      </text>
      <text
        x={x}
        y={y + 66}
        fontSize={13}
        fill={C.subInk}
        fontFamily={FONT_BODY}
        textAnchor="start"
        fontWeight={500}
      >
        A. Pratama (2021)
      </text>
      <text
        x={x}
        y={y + 84}
        fontSize={13}
        fill={C.subInk}
        fontFamily={FONT_BODY}
        textAnchor="start"
        fontWeight={500}
      >
        Jurnal Psikologi Nusantara
      </text>
      <text
        x={x}
        y={y + 102}
        fontSize={13}
        fill={C.subInk}
        fontFamily={FONT_BODY}
        textAnchor="start"
        fontWeight={500}
      >
        hlm. 45–62
      </text>
    </g>
  );
};
