import React from "react";
import {C, clamp, ex, pr} from "../theme";
import {FONT_HEAD, FONT_MONO, FONT_BODY} from "../fonts";
import {Decor} from "../components/Decor";
import {Headline} from "../components/Headline";
import {PillTag} from "../components/Shapes";

interface SceneProps {
  lt: number;
}

const CY = [350, 392, 434, 476];
const AY = [360, 400, 440, 480];
const BY = [350, 385, 420, 455, 490];
const CY2 = [380, 420, 460];
const CONTEXT_WORDS = ["Dampak", "media", "sosial", "pada"];
const CANDIDATE_WORDS = ["remaja", "mahasiswa", "pasar"];
const CANDIDATE_PROBS = [0.9, 0.5, 0.2];

export const Scene04: React.FC<SceneProps> = ({lt}) => {
  // Camera push-in starting at lt=3.2s
  const cCam = ex.out(clamp((lt - 3.2) / 0.6));
  const sCam = 1 + 0.06 * cCam;
  const fyCam = 512 + 40 * cCam;
  const camTransform = `translate(288 512) scale(${sCam}) translate(-288 ${-fyCam})`;

  // Top pills pop at 0.1s
  const pTop = ex.back(clamp((lt - 0.1) / 0.35));
  const scaleTop = 0.6 + 0.4 * pTop;
  const opTop = clamp((lt - 0.1) / 0.1);

  // Network active path highlighting
  const isHot = lt > 1.9;

  // Arrow draw
  const pArrow = pr(lt, 1.8, 0.2);

  // Flying word chip 'remaja'
  const isFly = lt >= 2.65;
  const fp = pr(lt, 2.65, 0.45);
  const wcX = isFly ? 480 + (322 - 480) * fp : 480;
  const wcY = isFly ? 352 + (553 - 352) * fp : 352;
  const wcOp = isFly ? 1 : 0;

  // Cursor blink
  const isCursorVisible = lt > 3.1 && Math.floor(lt * 3) % 2 === 0;

  // Loop icon rotation and opacity
  const lo = clamp((lt - 3.3) / 0.15);
  const loopAngle = lt * 180;

  // Disconnected fact check block pop at 3.0s
  const pFb = ex.back(clamp((lt - 3.0) / 0.35));
  const scaleFb = 0.6 + 0.4 * pFb;
  const opFb = clamp((lt - 3.0) / 0.1);

  // Strip analogy at 1.1s
  const qSp = ex.back(clamp((lt - 1.1) / 0.35));
  const scaleSp = 0.6 + 0.4 * qSp;
  const opSp = clamp((lt - 1.1) / 0.1);

  return (
    <g className="scene-s04">
      {/* Decor index 3 */}
      <Decor index={3} lt={lt} />

      {/* Foreground Layer */}
      <g className="fg-layer" transform={camTransform}>
        {/* Top 3 Pills */}
        <g transform={`translate(95 300) scale(${scaleTop})`} opacity={opTop}>
          <PillTag label="KONTEKS" bg={C.ink} fg={C.white} fontSize={13} stroke={C.stroke} />
        </g>
        <g transform={`translate(288 300) scale(${scaleTop})`} opacity={opTop}>
          <PillTag label="POLA DARI DATA" bg={C.ink} fg={C.white} fontSize={13} stroke={C.stroke} />
        </g>
        <g transform={`translate(480 300) scale(${scaleTop})`} opacity={opTop}>
          <PillTag label="KANDIDAT TOKEN" bg={C.ink} fg={C.white} fontSize={13} stroke={C.stroke} />
        </g>

        {/* Neural network card background */}
        <rect
          x={195}
          y={318}
          width={186}
          height={186}
          rx={16}
          fill={C.card}
          stroke={C.stroke}
          strokeWidth={1.5}
        />

        {/* Network connections Layer 1 to Layer 2 */}
        {AY.map((a, i) =>
          BY.map((b, j) => {
            const isPathHot = isHot && i === 1 && j === 2;
            const len = Math.hypot(288 - 222, b - a);
            const drawProgress = pr(lt, 0.35, 0.4);
            return (
              <line
                key={`l1-${i}-${j}`}
                x1={222}
                y1={a}
                x2={288}
                y2={b}
                stroke={isPathHot ? C.lime : C.stroke}
                strokeWidth={isPathHot ? 3.5 : 1.5}
                strokeLinecap="round"
                strokeDasharray={len}
                strokeDashoffset={len * (1 - drawProgress)}
              />
            );
          }),
        )}

        {/* Network connections Layer 2 to Layer 3 */}
        {BY.map((b, j) =>
          CY2.map((c, k) => {
            const isPathHot = isHot && j === 2 && k === 1;
            const len = Math.hypot(354 - 288, c - b);
            const drawProgress = pr(lt, 0.55, 0.4);
            return (
              <line
                key={`l2-${j}-${k}`}
                x1={288}
                y1={b}
                x2={354}
                y2={c}
                stroke={isPathHot ? C.lime : C.stroke}
                strokeWidth={isPathHot ? 3.5 : 1.5}
                strokeLinecap="round"
                strokeDasharray={len}
                strokeDashoffset={len * (1 - drawProgress)}
              />
            );
          }),
        )}

        {/* Network nodes */}
        {[
          {x: 222, list: AY, lIdx: 0},
          {x: 288, list: BY, lIdx: 1},
          {x: 354, list: CY2, lIdx: 2},
        ].map((layer) =>
          layer.list.map((y, idx) => {
            const isNodeHot =
              isHot &&
              ((layer.lIdx === 0 && idx === 1) ||
                (layer.lIdx === 1 && idx === 2) ||
                (layer.lIdx === 2 && idx === 1));
            const nodeOp = clamp((lt - 0.3) / 0.15);
            return (
              <circle
                key={`node-${layer.lIdx}-${idx}`}
                cx={layer.x}
                cy={y}
                r={7}
                fill={isNodeHot ? C.lime : C.card2}
                stroke={C.white}
                strokeWidth={2}
                opacity={nodeOp}
              />
            );
          }),
        )}

        {/* Context chips on left */}
        {CY.map((y, i) => {
          const p = ex.out(clamp((lt - (0.15 + 0.1 * i)) / 0.4));
          const x = 95 - 100 * (1 - p);
          const op = clamp((lt - (0.15 + 0.1 * i)) / 0.1);
          const isFlash =
            lt > 1.1 + 0.2 * i && lt < 1.1 + 0.2 * i + 0.3;
          const chipColor = isFlash ? C.lime : C.white;

          // Connector line to layer 1 node
          const lenCn = Math.hypot(222 - 153, AY[i] - y);
          const drawCn = pr(lt, 0.45 + 0.05 * i, 0.3);

          return (
            <React.Fragment key={i}>
              <line
                x1={153}
                y1={y}
                x2={222}
                y2={AY[i]}
                stroke={C.stroke}
                strokeWidth={1.5}
                strokeLinecap="round"
                strokeDasharray={lenCn}
                strokeDashoffset={lenCn * (1 - drawCn)}
              />
              <g transform={`translate(${x} ${y})`} opacity={op}>
                <rect
                  x={-58}
                  y={-17}
                  width={116}
                  height={34}
                  rx={12}
                  fill={chipColor}
                />
                <text
                  x={0}
                  y={5}
                  fontSize={15}
                  fill={C.ink}
                  fontFamily={FONT_HEAD}
                  textAnchor="middle"
                >
                  {CONTEXT_WORDS[i]}
                </text>
              </g>
            </React.Fragment>
          );
        })}

        {/* Candidate token rows on right */}
        {CANDIDATE_WORDS.map((word, i) => {
          const y = [352, 412, 472][i];
          const k = CANDIDATE_PROBS[i];
          const p = ex.out(clamp((lt - (1.8 + 0.1 * i)) / 0.4));
          const x = 410 + 120 * (1 - p);
          const op = clamp((lt - (1.8 + 0.1 * i)) / 0.1);
          const isSelected = lt > 2.6 && i === 0;

          const barProgress = pr(lt, 2.1 + 0.1 * i, 0.5);
          const barScaleX = k * barProgress;

          return (
            <g key={i} transform={`translate(${x} ${y})`} opacity={op}>
              {/* Card button */}
              <rect
                x={0}
                y={-18}
                width={140}
                height={34}
                rx={12}
                fill={isSelected ? C.lime : C.card2}
                stroke={C.stroke}
                strokeWidth={1.5}
              />
              <text
                x={12}
                y={5}
                fontSize={15}
                fill={isSelected ? C.ink : C.white}
                fontFamily={FONT_HEAD}
                textAnchor="start"
              >
                {word}
              </text>
              {/* Probability bar track */}
              <rect x={0} y={22} width={140} height={8} rx={4} fill={C.track} />
              {/* Probability bar fill */}
              <g transform={`translate(0 22) scale(${barScaleX} 1)`}>
                <rect x={0} y={0} width={140} height={8} rx={4} fill={C.lime} />
              </g>
            </g>
          );
        })}

        {/* Arrow to candidates */}
        <line
          x1={383}
          y1={420}
          x2={403}
          y2={420}
          stroke={C.lime}
          strokeWidth={3}
          strokeLinecap="round"
          strokeDasharray={20}
          strokeDashoffset={20 * (1 - pArrow)}
        />

        {/* Output sentence card */}
        <rect
          x={24}
          y={524}
          width={528}
          height={58}
          rx={14}
          fill={C.card}
          stroke={C.stroke}
          strokeWidth={1.5}
        />
        <text
          x={40}
          y={560}
          fontSize={18}
          fill={C.white}
          fontFamily={FONT_BODY}
          textAnchor="start"
          fontWeight={500}
        >
          Dampak media sosial pada
        </text>

        {/* Flying word chip 'remaja' */}
        <g transform={`translate(${wcX} ${wcY})`} opacity={wcOp}>
          <rect
            x={-46}
            y={-17}
            width={92}
            height={34}
            rx={12}
            fill={C.lime}
          />
          <text
            x={0}
            y={5}
            fontSize={15}
            fill={C.ink}
            fontFamily={FONT_HEAD}
            textAnchor="middle"
          >
            remaja
          </text>
        </g>

        {/* Cursor */}
        <rect
          x={376}
          y={540}
          width={3}
          height={26}
          rx={1}
          fill={C.lime}
          opacity={isCursorVisible ? 1 : 0}
        />

        {/* Repeating loop icon */}
        <g
          transform={`translate(530 553) rotate(${loopAngle})`}
          opacity={lo}
        >
          <path
            d="M12 0A12 12 0 1 1 0 -12"
            fill="none"
            stroke={C.lime}
            strokeWidth={3}
          />
          <polygon points="0,-19 8,-12 0,-5" fill={C.lime} />
        </g>
        <text
          x={506}
          y={558}
          fontSize={13}
          fill={C.muted}
          fontFamily={FONT_MONO}
          textAnchor="end"
          opacity={lo}
        >
          diulang
        </text>

        {/* Disconnected fact-check block */}
        <g
          transform={`translate(288 642) scale(${scaleFb})`}
          opacity={opFb}
        >
          <rect
            x={-150}
            y={-34}
            width={300}
            height={68}
            rx={16}
            fill="none"
            stroke={C.stroke}
            strokeWidth={2}
            strokeDasharray="6 6"
          />
          <text
            x={0}
            y={-2}
            fontSize={16}
            fill={C.muted}
            fontFamily={FONT_MONO}
            textAnchor="middle"
            fontWeight={700}
          >
            CEK FAKTA?
          </text>
          <text
            x={0}
            y={20}
            fontSize={13}
            fill={C.muted}
            fontFamily={FONT_MONO}
            textAnchor="middle"
          >
            tidak otomatis
          </text>
        </g>

        {/* Disconnected connector line and cross */}
        <line
          x1={288}
          y1={608}
          x2={288}
          y2={598}
          stroke={C.muted}
          strokeWidth={3}
          strokeLinecap="round"
          strokeDasharray="3 4"
          opacity={opFb}
        />
        <text
          x={288}
          y={592}
          fontSize={16}
          fill={C.muted}
          fontFamily={FONT_MONO}
          textAnchor="middle"
          fontWeight={700}
          opacity={opFb}
        >
          ×
        </text>
      </g>

      {/* HUD Layer */}
      <Headline
        line1="Token berikutnya"
        line2="dari pola dan konteks."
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
            label="SEPERTI PREDIKSI KATA DI HP"
            bg={C.lime}
            fg={C.ink}
            fontSize={14}
          />
        </g>
        <text
          x={252}
          y={-39}
          fontSize={13}
          fill={C.muted}
          fontFamily={FONT_MONO}
          textAnchor="end"
        >
          versi sederhana
        </text>

        {/* Phone mockup */}
        <g transform="translate(-168 -6)">
          <rect
            x={-18}
            y={-24}
            width={36}
            height={52}
            rx={7}
            fill={C.card2}
            stroke={C.white}
            strokeWidth={2.5}
          />
          <rect x={-10} y={-12} width={20} height={5} rx={2} fill={C.lime} />
          <rect x={-10} y={-2} width={14} height={5} rx={2} fill={C.muted} />
        </g>
        <text
          x={-168}
          y={40}
          fontSize={13}
          fill={C.muted}
          fontFamily={FONT_MONO}
          textAnchor="middle"
        >
          ketik “Selamat”
        </text>

        {/* Suggestion pills */}
        {["pagi", "siang", "malam"].map((word, i) => (
          <g key={i} transform={`translate(${-52 + i * 52} -6)`}>
            <rect
              x={-24}
              y={-14}
              width={48}
              height={28}
              rx={8}
              fill={i ? C.card2 : C.lime}
              stroke={i ? C.stroke : "none"}
              strokeWidth={1.2}
            />
            <text
              x={0}
              y={5}
              fontSize={13}
              fill={i ? C.white : C.ink}
              fontFamily={FONT_MONO}
              textAnchor="middle"
              fontWeight={700}
            >
              {word}
            </text>
          </g>
        ))}
        <text
          x={0}
          y={40}
          fontSize={13}
          fill={C.muted}
          fontFamily={FONT_MONO}
          textAnchor="middle"
        >
          saran kata
        </text>

        {/* Most probable check */}
        <circle cx={168} cy={-6} r={22} fill={C.lime} />
        <path
          d="M158 -6L166 3L180 -14"
          fill="none"
          stroke={C.ink}
          strokeWidth={5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text
          x={168}
          y={40}
          fontSize={13}
          fill={C.muted}
          fontFamily={FONT_MONO}
          textAnchor="middle"
        >
          paling mungkin
        </text>

        {/* Connector lines in strip */}
        <line
          x1={-136}
          y1={-6}
          x2={-90}
          y2={-6}
          stroke={C.lime}
          strokeWidth={3}
          strokeLinecap="round"
        />
        <line
          x1={100}
          y1={-6}
          x2={140}
          y2={-6}
          stroke={C.lime}
          strokeWidth={3}
          strokeLinecap="round"
        />
      </g>
    </g>
  );
};
