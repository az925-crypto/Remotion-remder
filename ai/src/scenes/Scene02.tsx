import React from "react";
import {C, clamp, ex, pr} from "../theme";
import {FONT_HEAD, FONT_MONO, FONT_BODY} from "../fonts";
import {Decor} from "../components/Decor";
import {Headline} from "../components/Headline";
import {Silhouette} from "../components/Shapes";

interface SceneProps {
  lt: number;
}

const ROWS: Array<[string, string]> = [
  ["JUDUL", "Dampak Media Sosial pada Remaja"],
  ["PENULIS", "A. Pratama"],
  ["TAHUN", "2021"],
  ["JURNAL", "Jurnal Psikologi Nusantara"],
  ["HALAMAN", "hlm. 45–62"],
];

const FLIP_TIMES: Record<number, number> = {
  0: 1.0,
  3: 1.35,
  4: 1.7,
};

export const Scene02: React.FC<SceneProps> = ({lt}) => {
  // Camera push-in on fg: starts at lt=0.85, duration 0.6s
  const c = ex.out(clamp((lt - 0.85) / 0.6));
  const s = 1 + 0.08 * c;
  const fx = 288 - 73 * c;
  const fy = 512 - 72 * c;
  const camTransform = `translate(288 512) scale(${s}) translate(${-fx} ${-fy})`;

  // Table unfold from top
  const pTb = pr(lt, 0.15, 0.4);
  const tbTransform = `translate(215 290) scale(1 ${pTb}) translate(0 150)`;
  const tbOpacity = clamp((lt - 0.15) / 0.08);

  // Silhouette pop
  const sgOp = clamp((lt - 0.6) / 0.1);

  // Thought bubble pop at 0.6s
  const pBb = ex.back(clamp((lt - 0.6) / 0.35));
  const scaleBb = 0.6 + 0.4 * pBb;
  const opBb = clamp((lt - 0.6) / 0.1);
  const bbY = 430 + Math.sin(lt * Math.PI) * 3;

  // Thought dots opacity
  const dotOp = clamp((lt - 0.7) / 0.1);

  return (
    <g className="scene-s02">
      {/* Decor index 1 */}
      <Decor index={1} lt={lt} />

      {/* Foreground with Camera transform */}
      <g className="fg-layer" transform={camTransform}>
        {/* Table container */}
        <g transform={tbTransform} opacity={tbOpacity}>
          {/* Table background */}
          <rect
            x={-185}
            y={-150}
            width={370}
            height={300}
            rx={18}
            fill={C.card}
            stroke={C.stroke}
            strokeWidth={1.5}
          />

          {/* Table rows */}
          {ROWS.map((row, i) => {
            const y = -120 + i * 60;
            const rowOp = clamp((lt - (0.45 + 0.08 * i)) / 0.15);

            let sy = 1;
            let sh = false;
            if (FLIP_TIMES[i] != null) {
              const q = clamp((lt - FLIP_TIMES[i]) / 0.3);
              sy = Math.max(0.05, Math.abs(1 - 2 * q));
              sh = q > 0.5;
            }

            return (
              <g key={i} opacity={rowOp}>
                {i > 0 && (
                  <line
                    x1={-170}
                    x2={170}
                    y1={y - 30}
                    y2={y - 30}
                    stroke={C.stroke}
                    strokeWidth={1}
                  />
                )}
                {/* Row label */}
                <text
                  x={-170}
                  y={y + 5}
                  fontSize={13}
                  fill={C.muted}
                  fontFamily={FONT_MONO}
                  textAnchor="start"
                  fontWeight={700}
                >
                  {row[0]}
                </text>

                {/* Flipping value block */}
                <g transform={`translate(0 ${y}) scale(1 ${sy})`}>
                  {/* Normal value */}
                  <g opacity={sh ? 0 : 1}>
                    <rect
                      x={-95}
                      y={-22}
                      width={265}
                      height={44}
                      rx={10}
                      fill={C.card2}
                    />
                    <text
                      x={-85}
                      y={5}
                      fontSize={13}
                      fill={C.white}
                      fontFamily={FONT_BODY}
                      textAnchor="start"
                      fontWeight={500}
                    >
                      {row[1]}
                    </text>
                  </g>

                  {/* Flipped "?" value */}
                  <g opacity={sh ? 1 : 0}>
                    <rect
                      x={-95}
                      y={-22}
                      width={265}
                      height={44}
                      rx={10}
                      fill={C.ink}
                      stroke={C.stroke}
                      strokeWidth={1.5}
                    />
                    <text
                      x={-75}
                      y={10}
                      fontSize={26}
                      fill={C.lime}
                      fontFamily={FONT_HEAD}
                      textAnchor="start"
                    >
                      ?
                    </text>
                    <text
                      x={-45}
                      y={5}
                      fontSize={13}
                      fill={C.muted}
                      fontFamily={FONT_MONO}
                      textAnchor="start"
                    >
                      tidak ada
                    </text>
                  </g>
                </g>
              </g>
            );
          })}
        </g>

        {/* Silhouette */}
        <g
          transform="translate(470 580) scale(1.15)"
          opacity={sgOp}
        >
          <Silhouette />
        </g>

        {/* Lime thought bubble with checkmark */}
        <g
          transform={`translate(470 ${bbY}) scale(${scaleBb})`}
          opacity={opBb}
        >
          <rect
            x={-36}
            y={-28}
            width={72}
            height={56}
            rx={28}
            fill={C.lime}
          />
          <path
            d="M-14 0L-4 10L14 -9"
            fill="none"
            stroke={C.ink}
            strokeWidth={6}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* Thought dots */}
        <circle cx={462} cy={478} r={7} fill={C.lime} opacity={dotOp} />
        <circle cx={466} cy={498} r={4} fill={C.lime} opacity={dotOp} />
      </g>

      {/* HUD Layer */}
      <Headline
        line1="Terkadang kamu"
        line2="tidak akan menyadarinya."
        lt={lt}
      />
    </g>
  );
};
