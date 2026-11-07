import React from "react";
import {C, clamp, ex, pr} from "../theme";
import {FONT_HEAD, FONT_MONO, FONT_BODY} from "../fonts";
import {Decor} from "../components/Decor";
import {Headline} from "../components/Headline";
import {Star4, PillTag, Silhouette, CitationCard} from "../components/Shapes";

interface SceneProps {
  lt: number;
}

export const Scene01: React.FC<SceneProps> = ({lt}) => {
  // Phone rise and float
  const rp = pr(lt, 0.15, 0.45, ex.back);
  const phY = 465 + 60 * (1 - rp) + Math.sin(lt * Math.PI) * 4;
  const phOpacity = clamp((lt - 0.15) / 0.1);

  // User bubble pop at 0.5s
  const pUb = ex.back(clamp((lt - 0.5) / 0.35));
  const scaleUb = 0.6 + 0.4 * pUb;
  const opUb = clamp((lt - 0.5) / 0.1);

  // Typing dots visible between 0.85s and 1.15s
  const dv = lt > 0.85 && lt < 1.15 ? 1 : 0;

  // AI bubble pop at 1.15s
  const pAb = ex.back(clamp((lt - 1.15) / 0.35));
  const scaleAb = 0.6 + 0.4 * pAb;
  const opAb = clamp((lt - 1.15) / 0.1);

  // Citation card pop at 1.3s
  const pCc = ex.back(clamp((lt - 1.3) / 0.35));
  const scaleCc = 0.6 + 0.4 * pCc;
  const opCc = clamp((lt - 1.3) / 0.1);

  // Illustration pill pop at 1.55s
  const pCp = ex.back(clamp((lt - 1.55) / 0.35));
  const scaleCp = 0.6 + 0.4 * pCp;
  const opCp = clamp((lt - 1.55) / 0.1);

  // Silhouette rise from below
  const rpSi = pr(lt, 0.1, 0.5);
  const siY = 770 + 50 * (1 - rpSi);
  const siOp = clamp((lt - 0.1) / 0.1);

  return (
    <g className="scene-s01">
      {/* Decor index 0 */}
      <Decor index={0} lt={lt} />

      {/* Foreground */}
      <g className="fg-layer">
        {/* Giant Phone */}
        <g
          transform={`translate(288 ${phY})`}
          opacity={phOpacity}
        >
          {/* Phone body */}
          <rect
            x={-135}
            y={-215}
            width={270}
            height={430}
            rx={34}
            fill={C.card2}
            stroke={C.white}
            strokeWidth={3}
          />
          {/* Phone screen */}
          <rect
            x={-120}
            y={-185}
            width={240}
            height={385}
            rx={18}
            fill={C.ink}
            stroke={C.stroke}
            strokeWidth={1.5}
          />
          {/* Speaker notch */}
          <rect
            x={-28}
            y={-204}
            width={56}
            height={8}
            rx={4}
            fill={C.stroke}
          />

          {/* AI Avatar */}
          <circle
            cx={-92}
            cy={-155}
            r={17}
            fill={C.blue}
            stroke={C.white}
            strokeWidth={2.5}
          />
          <g transform="translate(-92 -155)">
            <Star4 size={9} fill={C.lime} />
          </g>
          <text
            x={-66}
            y={-150}
            fontSize={15}
            fill={C.white}
            fontFamily={FONT_MONO}
            textAnchor="start"
            fontWeight={700}
          >
            AI
          </text>

          {/* User Bubble */}
          <g
            transform={`translate(17 -98) scale(${scaleUb})`}
            opacity={opUb}
          >
            <rect
              x={-95}
              y={-32}
              width={190}
              height={64}
              rx={14}
              fill={C.white}
            />
            {["Kasih referensi jurnal", "soal dampak media sosial", "pada remaja."].map(
              (line, i) => (
                <text
                  key={i}
                  x={-85}
                  y={-8 + i * 17}
                  fontSize={13}
                  fill={C.ink}
                  fontFamily={FONT_BODY}
                  textAnchor="start"
                  fontWeight={500}
                >
                  {line}
                </text>
              ),
            )}
          </g>

          {/* Typing dots bubble */}
          <g
            transform="translate(-60 -30)"
            opacity={dv}
          >
            <rect
              x={-30}
              y={-16}
              width={60}
              height={32}
              rx={16}
              fill={C.card2}
              stroke={C.stroke}
              strokeWidth={1.5}
            />
            {[0, 1, 2].map((i) => (
              <circle
                key={i}
                cx={-14 + i * 14}
                cy={0}
                r={4 + 1.6 * Math.sin(lt * 10 + i * 1.3)}
                fill={C.muted}
              />
            ))}
          </g>

          {/* AI response bubble */}
          <g
            transform={`translate(-12 -28) scale(${scaleAb})`}
            opacity={opAb}
          >
            <rect
              x={-92}
              y={-17}
              width={184}
              height={34}
              rx={12}
              fill={C.card2}
              stroke={C.stroke}
              strokeWidth={1.5}
            />
            <text
              x={-80}
              y={5}
              fontSize={13}
              fill={C.white}
              fontFamily={FONT_BODY}
              textAnchor="start"
              fontWeight={500}
            >
              Tentu! Ini referensinya:
            </text>
          </g>

          {/* Citation Card */}
          <g
            transform={`translate(0 56) scale(${scaleCc})`}
            opacity={opCc}
          >
            <CitationCard width={216} height={124} />
          </g>

          {/* Illustration Pill */}
          <g
            transform={`translate(0 152) scale(${scaleCp})`}
            opacity={opCp}
          >
            <PillTag
              label="CONTOH ILUSTRASI"
              bg={C.ink}
              fg={C.muted}
              fontSize={13}
              stroke={C.stroke}
            />
          </g>
        </g>

        {/* Silhouette POV */}
        <g
          transform={`translate(288 ${siY}) scale(1.25)`}
          opacity={siOp}
        >
          <Silhouette />
        </g>
      </g>

      {/* HUD Layer */}
      <Headline
        line1="AI bisa “berbohong”"
        line2="kepadamu."
        lt={lt}
      />
    </g>
  );
};
