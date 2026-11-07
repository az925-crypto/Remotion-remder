import React from "react";
import {C, clamp, ex} from "../theme";
import {FONT_HEAD, FONT_MONO, FONT_BODY} from "../fonts";
import {Decor} from "../components/Decor";
import {Headline} from "../components/Headline";
import {Star4, PillTag, Silhouette, CitationCard} from "../components/Shapes";

interface SceneProps {
  lt: number;
}

export const Scene05: React.FC<SceneProps> = ({lt}) => {
  // Giant AI Avatar pop at 0.15s
  const pAv = ex.back(clamp((lt - 0.15) / 0.35));
  const scaleAv = 0.6 + 0.4 * pAv;
  const opAv = clamp((lt - 0.15) / 0.1);

  // Graduation cap bounce down at 0.45s
  const dp = ex.bounce(clamp((lt - 0.45) / 0.5));
  const yCap = 262 - 100 * (1 - dp);
  const opCap = clamp((lt - 0.45) / 0.08);

  // Speech bubble pop at 0.85s
  const pB = ex.back(clamp((lt - 0.85) / 0.35));
  const scaleB = 0.6 + 0.4 * pB;
  const opB = clamp((lt - 0.85) / 0.1);

  // Magnifying glass slide from right at 1.4s
  const lx = ex.out(clamp((lt - 1.4) / 0.5));
  const xLz = 378 + 160 * (1 - lx);
  const opLz = clamp((lt - 1.4) / 0.1);

  // Search bar and 0-results in magnifying glass
  const opSb = clamp((lt - 1.9) / 0.1);
  const opRs = clamp((lt - 2.25) / 0.1);

  // Pink cross mark pop at 2.3s
  const pXm = ex.back(clamp((lt - 2.3) / 0.3));
  const scaleXm = 0.6 + 0.4 * pXm;
  const opXm = clamp((lt - 2.3) / 0.08);

  // CEK DULU badge pop at 2.7s
  const pBg = ex.back(clamp((lt - 2.7) / 0.35));
  const scaleBg = 0.6 + 0.4 * pBg;
  const opBg = clamp((lt - 2.7) / 0.1);

  // Strip analogy at 1.0s
  const qSp = ex.back(clamp((lt - 1.0) / 0.35));
  const scaleSp = 0.6 + 0.4 * qSp;
  const opSp = clamp((lt - 1.0) / 0.1);

  return (
    <g className="scene-s05">
      {/* Decor index 4 (mod 4 = 0) */}
      <Decor index={4} lt={lt} />

      {/* Foreground Layer */}
      <g className="fg-layer">
        {/* Giant AI Avatar */}
        <g
          transform={`translate(170 420) scale(${scaleAv})`}
          opacity={opAv}
        >
          <circle r={150} fill={C.blue} stroke={C.white} strokeWidth={4} />
          <Star4 size={84} fill={C.lime} />
        </g>

        {/* Graduation cap */}
        <g
          transform={`translate(170 ${yCap}) rotate(-8)`}
          opacity={opCap}
        >
          <polygon
            points="0,-30 62,0 0,30 -62,0"
            fill={C.ink}
            stroke={C.white}
            strokeWidth={3}
          />
          <path
            d="M-30 12V40Q0 54 30 40V12"
            fill={C.ink}
            stroke={C.white}
            strokeWidth={3}
          />
          <line
            x1={62}
            y1={0}
            x2={62}
            y2={34}
            stroke={C.lime}
            strokeWidth={4}
            strokeLinecap="round"
          />
        </g>

        {/* Speech Bubble with Citation */}
        <g
          transform={`translate(418 560) scale(${scaleB})`}
          opacity={opB}
        >
          <rect
            x={-130}
            y={-85}
            width={260}
            height={170}
            rx={22}
            fill={C.card2}
            stroke={C.stroke}
            strokeWidth={2}
          />
          <polygon points="-128,-30 -156,-8 -128,10" fill={C.card2} />
          <CitationCard width={220} height={124} />

          {/* Pink Cross Mark */}
          <g transform={`scale(${scaleXm})`} opacity={opXm}>
            <line
              x1={-40}
              y1={-40}
              x2={40}
              y2={40}
              stroke={C.pink}
              strokeWidth={12}
              strokeLinecap="round"
            />
            <line
              x1={40}
              y1={-40}
              x2={-40}
              y2={40}
              stroke={C.pink}
              strokeWidth={12}
              strokeLinecap="round"
            />
          </g>
        </g>

        {/* Magnifying Glass */}
        <g transform={`translate(${xLz} 530)`} opacity={opLz}>
          <circle r={60} fill={C.ink} stroke={C.white} strokeWidth={5} />
          <line
            x1={42}
            y1={42}
            x2={86}
            y2={86}
            stroke={C.white}
            strokeWidth={9}
            strokeLinecap="round"
          />

          {/* Search bar inside lens */}
          <g opacity={opSb}>
            <rect
              x={-46}
              y={-44}
              width={92}
              height={26}
              rx={13}
              fill={C.white}
            />
            <text
              x={0}
              y={-26}
              fontSize={13}
              fill={C.subInk}
              fontFamily={FONT_MONO}
              textAnchor="middle"
            >
              cari judul
            </text>
          </g>

          {/* Result: 0 hasil ditemukan */}
          <g opacity={opRs}>
            <text
              x={0}
              y={14}
              fontSize={24}
              fill={C.pink}
              fontFamily={FONT_HEAD}
              textAnchor="middle"
            >
              0 hasil
            </text>
            <text
              x={0}
              y={38}
              fontSize={13}
              fill={C.muted}
              fontFamily={FONT_MONO}
              textAnchor="middle"
            >
              ditemukan
            </text>
          </g>
        </g>

        {/* CEK DULU ✓ Badge */}
        <g
          transform={`translate(440 664) scale(${scaleBg})`}
          opacity={opBg}
        >
          <rect
            x={-82}
            y={-17}
            width={164}
            height={34}
            rx={17}
            fill={C.lime}
          />
          <text
            x={-14}
            y={6}
            fontSize={15}
            fill={C.ink}
            fontFamily={FONT_HEAD}
            textAnchor="middle"
          >
            CEK DULU
          </text>
          <path
            d="M44 0L52 8L68 -8"
            fill="none"
            stroke={C.ink}
            strokeWidth={5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </g>

      {/* HUD Layer */}
      <Headline
        line1="Tidak selalu benar,"
        line2="jangan langsung percaya."
        lt={lt}
      />

      {/* Strip Analogi in HUD */}
      <g
        className="strip-analogi"
        transform={`translate(288 820) scale(${scaleSp})`}
        opacity={opSp}
      >
        <rect
          x={-260}
          y={-58}
          width={520}
          height={116}
          rx={18}
          fill={C.card}
          stroke={C.stroke}
          strokeWidth={1.5}
        />
        <g transform="translate(0 -44)">
          <PillTag
            label="SEPERTI CEK BERITA SEBELUM SHARE"
            bg={C.lime}
            fg={C.ink}
            fontSize={14}
          />
        </g>

        {/* Small silhouette */}
        <g transform="translate(-200 30) scale(0.55)">
          <Silhouette />
        </g>

        {/* Speech bubble */}
        <rect x={-140} y={-2} width={230} height={42} rx={21} fill={C.white} />
        <polygon points="-140,12 -158,22 -140,28" fill={C.white} />
        <text
          x={-25}
          y={25}
          fontSize={14}
          fill={C.ink}
          fontFamily={FONT_BODY}
          textAnchor="middle"
          fontWeight={500}
        >
          Cek dulu, baru share
        </text>

        {/* News tab with lup icon */}
        <g transform="translate(180 14)">
          <rect x={-52} y={-32} width={104} height={64} rx={8} fill={C.white} />
          <rect x={-42} y={-24} width={60} height={8} rx={2} fill={C.ink} />
          <rect x={-42} y={-8} width={84} height={5} rx={2} fill={C.muted} />
          <rect x={-42} y={2} width={70} height={5} rx={2} fill={C.muted} />
          <circle
            cx={28}
            cy={20}
            r={15}
            fill={C.ink}
            stroke={C.lime}
            strokeWidth={4}
          />
          <line
            x1={38}
            y1={31}
            x2={48}
            y2={41}
            stroke={C.lime}
            strokeWidth={4}
            strokeLinecap="round"
          />
        </g>
      </g>
    </g>
  );
};
