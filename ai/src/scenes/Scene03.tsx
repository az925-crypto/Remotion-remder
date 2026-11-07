import React from "react";
import {C, clamp, ex, pr} from "../theme";
import {FONT_HEAD, FONT_SERIF, FONT_MONO, FONT_BODY} from "../fonts";
import {Decor} from "../components/Decor";
import {Headline} from "../components/Headline";
import {PillTag, CitationCard} from "../components/Shapes";

interface SceneProps {
  lt: number;
}

export const Scene03: React.FC<SceneProps> = ({lt}) => {
  // Left card slide from left at 0.25s
  const pL = ex.out(clamp((lt - 0.25) / 0.4));
  const xL = 112 - 140 * (1 - pL);
  const opL = clamp((lt - 0.25) / 0.1);

  // Right card slide from right at 0.35s
  const pRg = ex.out(clamp((lt - 0.35) / 0.4));
  const xRg = 398 + 140 * (1 - pRg);
  const opRg = clamp((lt - 0.35) / 0.1);

  // Not equal badge pop at 0.55s
  const pBd = ex.back(clamp((lt - 0.55) / 0.35));
  const scaleBd = 0.6 + 0.4 * pBd;
  const opBd = clamp((lt - 0.55) / 0.1);

  // Stamp drop at 1.1s
  const pSt = pr(lt, 1.1, 0.25);
  const scaleSt = 1.8 - 0.8 * pSt;
  const opSt = clamp((lt - 1.1) / 0.08);

  // Dashed line opacity
  const opDl = clamp((lt - 1.9) / 0.2);

  // Flash fact box lime between 2.2s and 2.55s
  const isFlash = lt > 2.2 && lt < 2.55;
  const flashColor = isFlash ? C.lime : C.muted;

  // Strip analogy entrance at 1.1s
  const qSp = ex.back(clamp((lt - 1.1) / 0.35));
  const scaleSp = 0.6 + 0.4 * qSp;
  const opSp = clamp((lt - 1.1) / 0.1);

  return (
    <g className="scene-s03">
      {/* Decor index 2 */}
      <Decor index={2} lt={lt} />

      {/* Foreground */}
      <g className="fg-layer">
        {/* Left Card: SALAH BIASA */}
        <g transform={`translate(${xL} 440)`} opacity={opL}>
          <rect
            x={-85}
            y={-115}
            width={170}
            height={230}
            rx={16}
            fill={C.card}
            stroke={C.stroke}
            strokeWidth={1.5}
          />
          {/* Pill SALAH BIASA */}
          <g transform="translate(0 -92)">
            <PillTag
              label="SALAH BIASA"
              bg={C.ink}
              fg={C.white}
              fontSize={13}
              stroke={C.stroke}
            />
          </g>
          {/* White info box */}
          <rect x={-66} y={-64} width={132} height={34} rx={10} fill={C.white} />
          <text
            x={0}
            y={-42}
            fontSize={13}
            fill={C.ink}
            fontFamily={FONT_BODY}
            textAnchor="middle"
            fontWeight={500}
          >
            info keliru
          </text>

          {/* Arrow pointing down */}
          <line
            x1={0}
            y1={-28}
            x2={0}
            y2={14}
            stroke={C.muted}
            strokeWidth={3}
            strokeLinecap="round"
          />
          <polygon points="-7,12 7,12 0,24" fill={C.muted} />

          {/* Mock document */}
          <rect x={-40} y={28} width={80} height={60} rx={6} fill={C.white} />
          <rect x={-30} y={38} width={60} height={5} rx={2} fill={C.ink} />
          <rect x={-30} y={48} width={44} height={5} rx={2} fill={C.muted} />
          <text
            x={0}
            y={78}
            fontSize={13}
            fill={C.ink}
            fontFamily={FONT_MONO}
            textAnchor="middle"
            fontWeight={700}
          >
            2019
          </text>
          <text
            x={0}
            y={106}
            fontSize={13}
            fill={C.muted}
            fontFamily={FONT_MONO}
            textAnchor="middle"
          >
            ada sumbernya
          </text>
        </g>

        {/* Right Card: HALUSINASI AI */}
        <g transform={`translate(${xRg} 440)`} opacity={opRg}>
          <rect
            x={-120}
            y={-130}
            width={240}
            height={270}
            rx={16}
            fill={C.card}
            stroke={C.stroke}
            strokeWidth={1.5}
          />

          {/* Citation Card inside */}
          <g transform="translate(0 -50)">
            <CitationCard width={208} height={124} />
          </g>

          {/* HALUSINASI AI Stamp */}
          <g
            transform={`translate(0 -50) rotate(-12) scale(${scaleSt})`}
            opacity={opSt}
          >
            <rect
              x={-98}
              y={-20}
              width={196}
              height={40}
              rx={6}
              fill={C.lime}
            />
            <text
              x={0}
              y={7}
              fontSize={18}
              fill={C.ink}
              fontFamily={FONT_HEAD}
              textAnchor="middle"
            >
              HALUSINASI AI
            </text>
          </g>

          {/* Dashed line to fact box */}
          <line
            x1={0}
            y1={18}
            x2={0}
            y2={68}
            stroke={C.muted}
            strokeWidth={3}
            strokeLinecap="round"
            strokeDasharray="5 6"
            opacity={opDl}
          />

          {/* DASAR FAKTA Box */}
          <rect
            x={-92}
            y={70}
            width={184}
            height={60}
            rx={12}
            fill="none"
            stroke={flashColor}
            strokeWidth={2}
            strokeDasharray="6 6"
          />
          <text
            x={0}
            y={94}
            fontSize={13}
            fill={flashColor}
            fontFamily={FONT_MONO}
            textAnchor="middle"
            fontWeight={700}
          >
            DASAR FAKTA
          </text>
          <text
            x={0}
            y={122}
            fontSize={22}
            fill={flashColor}
            fontFamily={FONT_HEAD}
            textAnchor="middle"
          >
            ∅
          </text>
        </g>

        {/* Not-equal badge */}
        <g
          transform={`translate(238 440) scale(${scaleBd})`}
          opacity={opBd}
        >
          <circle r={30} fill={C.lime} />
          <text
            x={0}
            y={10}
            fontSize={30}
            fill={C.ink}
            fontFamily={FONT_SERIF}
            textAnchor="middle"
            fontStyle="italic"
          >
            ≠
          </text>
        </g>
      </g>

      {/* HUD Layer */}
      <Headline
        line1="Bongkar halusinasi AI:"
        line2="meyakinkan, tanpa dasar fakta."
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
        {/* Title pill */}
        <g transform="translate(0 -44)">
          <PillTag
            label="SEPERTI PETA YANG RAPI"
            bg={C.lime}
            fg={C.ink}
            fontSize={14}
          />
        </g>

        {/* Map mockup */}
        <g transform="translate(-170 10)">
          <rect x={-48} y={-28} width={96} height={58} rx={6} fill={C.white} />
          <polyline
            points="-40,-10 -10,-14 10,6 40,0"
            fill="none"
            stroke={C.ink}
            strokeWidth={3}
          />
          <polyline
            points="-20,-24 -14,24"
            fill="none"
            stroke={C.muted}
            strokeWidth={3}
          />
          <circle
            cx={24}
            cy={-8}
            r={6}
            fill={C.blue}
            stroke={C.ink}
            strokeWidth={2}
          />
        </g>

        {/* Dashed connector 1 */}
        <line
          x1={-118}
          y1={10}
          x2={-22}
          y2={12}
          stroke={C.muted}
          strokeWidth={2}
          strokeDasharray="4 5"
          strokeLinecap="round"
        />

        {/* Legend card */}
        <g transform="translate(40 12)">
          <rect
            x={-62}
            y={-28}
            width={124}
            height={54}
            rx={10}
            fill={C.card2}
            stroke={C.stroke}
            strokeWidth={1.2}
          />
          {[C.lime, C.white, C.muted].map((color, i) => (
            <React.Fragment key={i}>
              <rect
                x={-48}
                y={-18 + i * 14}
                width={10}
                height={8}
                rx={2}
                fill={color}
              />
              <rect
                x={-32}
                y={-17 + i * 14}
                width={70}
                height={6}
                rx={2}
                fill={C.muted}
              />
            </React.Fragment>
          ))}
        </g>
        <text
          x={40}
          y={52}
          fontSize={13}
          fill={C.muted}
          fontFamily={FONT_MONO}
          textAnchor="middle"
        >
          legenda rapi
        </text>

        {/* Dashed connector 2 */}
        <line
          x1={102}
          y1={12}
          x2={138}
          y2={12}
          stroke={C.muted}
          strokeWidth={2}
          strokeDasharray="4 5"
          strokeLinecap="round"
        />

        {/* Destination box */}
        <g transform="translate(200 12)">
          <rect
            x={-62}
            y={-28}
            width={124}
            height={54}
            rx={10}
            fill="none"
            stroke={C.stroke}
            strokeWidth={1.5}
            strokeDasharray="5 5"
          />
          <circle
            cx={0}
            cy={-2}
            r={11}
            fill="none"
            stroke={C.muted}
            strokeWidth={2.5}
            strokeDasharray="4 4"
          />
        </g>
        <text
          x={200}
          y={52}
          fontSize={13}
          fill={C.muted}
          fontFamily={FONT_MONO}
          textAnchor="middle"
        >
          tujuan: tidak ada
        </text>
      </g>
    </g>
  );
};
