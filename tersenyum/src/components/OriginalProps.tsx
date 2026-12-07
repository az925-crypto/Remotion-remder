import React from "react";
import {interpolate} from "remotion";
import {CLAMP, EZ, prog} from "../mograph_kit";
import {PALETTE} from "../theme";

/**
 * 1) Warm minimalist sunrise horizon arc for "Dan ku tersenyum"
 */
export const SunriseArc: React.FC<{
  frame: number;
  startFrame: number;
  style?: React.CSSProperties;
}> = ({frame, startFrame, style}) => {
  const p = prog(frame, startFrame, startFrame + 28, EZ.amOut);
  const breathe = Math.sin(frame * 0.08) * 6;
  return (
    <svg
      width={460}
      height={240}
      viewBox="0 0 460 240"
      fill="none"
      style={{overflow: "visible", pointerEvents: "none", ...style}}
    >
      {/* Soft warm glow halo */}
      <circle
        cx={230}
        cy={210}
        r={148 * p + breathe}
        fill={PALETTE.coralSoft}
        opacity={0.18 * p}
      />
      <path
        d="M 110 210 A 120 120 0 0 1 350 210"
        fill={PALETTE.coralSoft}
        opacity={0.32 * p}
      />
      {/* Crisp baseline */}
      <line
        x1={40 + (1 - p) * 190}
        y1={210}
        x2={420 - (1 - p) * 190}
        y2={210}
        stroke={PALETTE.coral}
        strokeWidth={4}
        strokeLinecap="round"
        opacity={0.6 * p}
      />
    </svg>
  );
};

/**
 * 2) Spinning uncertain compass needle for "entah untuk siapa?"
 */
export const UncertainCompass: React.FC<{
  frame: number;
  startFrame: number;
  style?: React.CSSProperties;
}> = ({frame, startFrame, style}) => {
  const p = prog(frame, startFrame, startFrame + 20, EZ.amOut);
  const local = Math.max(0, frame - startFrame);
  // Needle swings hesitantly left-right-left never quite deciding
  const angle =
    Math.sin(local * 0.14) * 58 + Math.cos(local * 0.07) * 28;

  return (
    <svg
      width={210}
      height={210}
      viewBox="0 0 210 210"
      fill="none"
      style={{
        overflow: "visible",
        opacity: p,
        transform: `scale(${0.75 + 0.25 * p})`,
        pointerEvents: "none",
        ...style,
      }}
    >
      <circle
        cx={105}
        cy={105}
        r={84}
        stroke={PALETTE.inkSoft}
        strokeWidth={4}
        strokeDasharray="10 10"
        opacity={0.45}
      />
      <circle
        cx={105}
        cy={105}
        r={64}
        stroke={PALETTE.ink}
        strokeWidth={3.5}
        opacity={0.28}
      />
      {/* Cardinal ticks */}
      {[0, 90, 180, 270].map((deg) => (
        <line
          key={deg}
          x1={105}
          y1={16}
          x2={105}
          y2={30}
          stroke={PALETTE.ink}
          strokeWidth={4}
          strokeLinecap="round"
          transform={`rotate(${deg} 105 105)`}
          opacity={0.55}
        />
      ))}
      {/* Oscillating compass needle */}
      <g transform={`rotate(${angle} 105 105)`}>
        <polygon points="105,36 118,105 92,105" fill={PALETTE.coral} />
        <polygon points="105,174 118,105 92,105" fill={PALETTE.inkSoft} opacity={0.65} />
        <circle cx={105} cy={105} r={9} fill={PALETTE.white} stroke={PALETTE.ink} strokeWidth={4} />
      </g>
    </svg>
  );
};

/**
 * 3) Cascading minimalist domino tiles for "Menebak-nebak"
 */
export const FallingDominoes: React.FC<{
  frame: number;
  startFrame: number;
  style?: React.CSSProperties;
}> = ({frame, startFrame, style}) => {
  const tiles = [0, 1, 2, 3, 4];
  return (
    <svg
      width={360}
      height={160}
      viewBox="0 0 360 160"
      fill="none"
      style={{overflow: "visible", pointerEvents: "none", ...style}}
    >
      {tiles.map((i) => {
        const tilt = prog(frame, startFrame + i * 7, startFrame + i * 7 + 22, EZ.amOut);
        const angle = tilt * (22 + i * 5);
        const x = 44 + i * 64;
        return (
          <g key={i} transform={`rotate(${angle} ${x + 14} 134)`}>
            <rect
              x={x}
              y={34}
              width={28}
              height={100}
              rx={7}
              fill={i === 4 ? PALETTE.coral : PALETTE.white}
              opacity={0.18 + tilt * 0.72}
            />
            <line
              x1={x + 6}
              y1={84}
              x2={x + 22}
              y2={84}
              stroke={PALETTE.indigoTop}
              strokeWidth={3}
              opacity={0.5}
            />
            <circle cx={x + 14} cy={58} r={4} fill={PALETTE.indigoTop} opacity={0.55} />
            <circle cx={x + 14} cy={108} r={4} fill={PALETTE.indigoTop} opacity={0.55} />
          </g>
        );
      })}
    </svg>
  );
};

/**
 * 4) Minimalist geometric chess knight & mystery reticle for "siapa dalangnya"
 */
export const ChessMystery: React.FC<{
  frame: number;
  startFrame: number;
  style?: React.CSSProperties;
}> = ({frame, startFrame, style}) => {
  const p = prog(frame, startFrame, startFrame + 22, EZ.amOut);
  const spin = (frame - startFrame) * 1.1;
  return (
    <svg
      width={260}
      height={260}
      viewBox="0 0 260 260"
      fill="none"
      style={{
        overflow: "visible",
        opacity: p * 0.9,
        transform: `scale(${0.8 + 0.2 * p})`,
        pointerEvents: "none",
        ...style,
      }}
    >
      {/* Rotating mystery reticle ring */}
      <g transform={`rotate(${spin} 130 130)`}>
        <circle
          cx={130}
          cy={130}
          r={104}
          stroke={PALETTE.coralSoft}
          strokeWidth={3.5}
          strokeDasharray="24 18"
          opacity={0.65}
        />
      </g>
      <circle cx={130} cy={130} r={76} fill={PALETTE.sky} opacity={0.12} />
      {/* Minimal flat geometric chess piece silhouette */}
      <path
        d="M 92 186 H 168 L 160 166 H 100 L 92 186 Z M 106 160 C 108 134, 120 120, 114 102 L 96 108 L 92 94 L 118 72 C 132 62, 152 68, 158 88 C 164 108, 154 136, 156 160 Z"
        fill={PALETTE.white}
        opacity={0.22}
      />
      <circle cx={132} cy={88} r={4.5} fill={PALETTE.coral} />
    </svg>
  );
};

/**
 * 5) Twin luminous geometric rings for "Aku atau dirimu"
 */
export const TwinRing: React.FC<{
  frame: number;
  startFrame: number;
  accent?: string;
  size?: number;
  style?: React.CSSProperties;
}> = ({frame, startFrame, accent = PALETTE.sky, size = 340, style}) => {
  const p = prog(frame, startFrame, startFrame + 18, EZ.amOut);
  const pulse = 1 + Math.sin((frame - startFrame) * 0.12) * 0.035;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 340 340"
      fill="none"
      style={{
        overflow: "visible",
        opacity: p,
        transform: `scale(${(0.72 + 0.28 * p) * pulse})`,
        pointerEvents: "none",
        ...style,
      }}
    >
      <circle cx={170} cy={170} r={144} fill={accent} opacity={0.14} />
      <circle
        cx={170}
        cy={170}
        r={144}
        stroke={accent}
        strokeWidth={4.5}
        opacity={0.85}
      />
      <circle
        cx={170}
        cy={170}
        r={162}
        stroke={PALETTE.whiteSoft}
        strokeWidth={2}
        strokeDasharray="12 14"
        opacity={0.4}
      />
    </svg>
  );
};

/**
 * 6) Minimalist folded origami bird soaring through twilight ("Entah karena apa")
 */
export const OrigamiBird: React.FC<{
  frame: number;
  startFrame: number;
  style?: React.CSSProperties;
}> = ({frame, startFrame, style}) => {
  const local = Math.max(0, frame - startFrame);
  const wing = Math.sin(local * 0.22) * 14;
  const glideX = interpolate(frame, [startFrame, startFrame + 95], [-160, 260], {
    ...CLAMP,
    easing: EZ.amSmooth,
  });
  const glideY = Math.sin(local * 0.09) * 28;

  return (
    <svg
      width={200}
      height={150}
      viewBox="0 0 200 150"
      fill="none"
      style={{
        overflow: "visible",
        transform: `translate(${glideX}px, ${glideY}px) rotate(${-12 + Math.cos(local * 0.09) * 8}deg)`,
        pointerEvents: "none",
        ...style,
      }}
    >
      {/* Back wing */}
      <polygon
        points={`96,74 44,${28 + wing} 124,62`}
        fill={PALETTE.whiteSoft}
        opacity={0.85}
      />
      {/* Body */}
      <polygon points="32,88 168,54 112,96 76,104" fill={PALETTE.white} />
      {/* Front wing */}
      <polygon
        points={`94,82 54,${18 - wing} 132,68`}
        fill="#ffffff"
      />
      {/* Coral beak accent */}
      <polygon points="154,58 176,50 158,66" fill={PALETTE.coral} />
    </svg>
  );
};

/**
 * 7) Minimalist geometric flipping hourglass ("Menanti-nanti")
 */
export const FlippingHourglass: React.FC<{
  frame: number;
  startFrame: number;
  style?: React.CSSProperties;
}> = ({frame, startFrame, style}) => {
  const enter = prog(frame, startFrame, startFrame + 20, EZ.amOut);
  const flip = prog(frame, startFrame + 26, startFrame + 56, EZ.amSym) * 180;
  const sand = prog(frame, startFrame, startFrame + 95, EZ.amSmooth);

  return (
    <svg
      width={170}
      height={240}
      viewBox="0 0 170 240"
      fill="none"
      style={{
        overflow: "visible",
        opacity: enter,
        transform: `scale(${0.8 + 0.2 * enter}) rotate(${flip}deg)`,
        pointerEvents: "none",
        ...style,
      }}
    >
      {/* Frame caps */}
      <rect x={28} y={20} width={114} height={14} rx={7} fill={PALETTE.white} />
      <rect x={28} y={206} width={114} height={14} rx={7} fill={PALETTE.white} />
      {/* Glass bulbs */}
      <path
        d="M 42 34 L 128 34 L 92 116 L 128 206 L 42 206 L 78 116 Z"
        fill="rgba(248,250,252,0.12)"
        stroke={PALETTE.white}
        strokeWidth={5}
        strokeLinejoin="round"
      />
      {/* Upper sand shrinking */}
      <polygon
        points={`${54 + sand * 20},${52 + sand * 46} ${116 - sand * 20},${52 + sand * 46} 85,112`}
        fill={PALETTE.coralSoft}
        opacity={0.9}
      />
      {/* Lower sand growing */}
      <polygon
        points={`85,${196 - sand * 56} ${118},${198} ${52},${198}`}
        fill={PALETTE.coral}
        opacity={0.95}
      />
      {/* Falling sand stream */}
      <line
        x1={85}
        y1={114}
        x2={85}
        y2={196}
        stroke={PALETTE.coralSoft}
        strokeWidth={3.5}
        strokeDasharray="6 6"
        strokeDashoffset={-frame * 2.5}
      />
    </svg>
  );
};

/**
 * 8) Expanding warm blush sunrise portal behind "akhir cerita" -> bridges seamlessly into "Cerita asmara"
 */
export const DawnPortalCircle: React.FC<{
  frame: number;
  startFrame: number;
  style?: React.CSSProperties;
}> = ({frame, startFrame, style}) => {
  const bloom = prog(frame, startFrame, startFrame + 54, EZ.amTail);
  const r = 110 + bloom * 1350;
  return (
    <svg
      width={600}
      height={600}
      viewBox="-300 -300 600 600"
      fill="none"
      style={{overflow: "visible", pointerEvents: "none", ...style}}
    >
      <circle
        cx={0}
        cy={0}
        r={r}
        fill={PALETTE.blushTop}
        opacity={0.14 + bloom * 0.86}
      />
    </svg>
  );
};

/**
 * 9) Unfolding minimalist love-letter envelope ("Cerita asmara")
 */
export const LoveEnvelope: React.FC<{
  frame: number;
  startFrame: number;
  style?: React.CSSProperties;
}> = ({frame, startFrame, style}) => {
  const enter = prog(frame, startFrame, startFrame + 22, EZ.amOut);
  const open = prog(frame, startFrame + 14, startFrame + 44, EZ.amSym);
  // Flap flips smoothly from closed (+90px down) to open (-72px up)
  const flapTipY = interpolate(open, [0, 1], [162, 12], CLAMP);
  const cardLift = interpolate(open, [0.25, 1], [0, -54], CLAMP);

  return (
    <svg
      width={340}
      height={260}
      viewBox="0 0 340 260"
      fill="none"
      style={{
        overflow: "visible",
        opacity: enter,
        transform: `scale(${0.84 + 0.16 * enter})`,
        pointerEvents: "none",
        ...style,
      }}
    >
      {/* Back envelope interior */}
      <rect x={30} y={84} width={280} height={154} rx={18} fill="#e8c7bf" />
      {/* Inner rising letter card */}
      <g transform={`translate(0, ${cardLift})`}>
        <rect x={54} y={96} width={232} height={126} rx={12} fill="#ffffff" />
        <line x1={88} y1={130} x2={220} y2={130} stroke="#e3d5d1" strokeWidth={7} strokeLinecap="round" />
        <line x1={88} y1={154} x2={250} y2={154} stroke="#e3d5d1" strokeWidth={7} strokeLinecap="round" />
        <circle cx={240} cy={128} r={9} fill={PALETTE.coral} opacity={0.85} />
      </g>
      {/* Front folded wings */}
      <path d="M 30 92 L 170 176 L 310 92 L 310 220 C 310 230, 302 238, 292 238 L 48 238 C 38 238, 30 230, 30 220 Z" fill="#fffaf8" />
      <path d="M 34 234 L 142 158 M 306 234 L 198 158" stroke="#ebd3cd" strokeWidth={4} />
      {/* Animated triangular top flap */}
      <polygon
        points={`34,88 306,88 170,${flapTipY}`}
        fill={open > 0.5 ? "#f5dfd9" : "#ffffff"}
        stroke="#e6cbc4"
        strokeWidth={3}
        strokeLinejoin="round"
      />
    </svg>
  );
};

/**
 * 10) Orbiting twin stars spiraling closer into one shared orbit ("Asmara kita berdua")
 */
export const OrbitingTwinStars: React.FC<{
  frame: number;
  startFrame: number;
  style?: React.CSSProperties;
}> = ({frame, startFrame, style}) => {
  const enter = prog(frame, startFrame, startFrame + 24, EZ.amOut);
  const merge = prog(frame, startFrame + 18, startFrame + 115, EZ.amSmooth);
  const angle = (frame - startFrame) * 0.065;
  const radius = interpolate(merge, [0, 1], [155, 58], CLAMP);

  const x1 = 180 + Math.cos(angle) * radius;
  const y1 = 180 + Math.sin(angle) * radius * 0.62;
  const x2 = 180 - Math.cos(angle) * radius;
  const y2 = 180 - Math.sin(angle) * radius * 0.62;

  return (
    <svg
      width={360}
      height={360}
      viewBox="0 0 360 360"
      fill="none"
      style={{overflow: "visible", opacity: enter, pointerEvents: "none", ...style}}
    >
      <ellipse
        cx={180}
        cy={180}
        rx={radius}
        ry={radius * 0.62}
        stroke={PALETTE.coral}
        strokeWidth={3}
        strokeDasharray="10 10"
        opacity={0.45}
      />
      {/* Star 1 */}
      <circle cx={x1} cy={y1} r={16} fill={PALETTE.coral} />
      <circle cx={x1} cy={y1} r={26} fill={PALETTE.coral} opacity={0.18} />
      {/* Star 2 */}
      <circle cx={x2} cy={y2} r={16} fill={PALETTE.ink} />
      <circle cx={x2} cy={y2} r={26} fill={PALETTE.ink} opacity={0.14} />
    </svg>
  );
};

/**
 * 11) Blooming radiant morning sunburst behind finale hero "bahagia"
 */
export const SunburstBloom: React.FC<{
  frame: number;
  startFrame: number;
  style?: React.CSSProperties;
}> = ({frame, startFrame, style}) => {
  const p = prog(frame, startFrame, startFrame + 32, EZ.amOut);
  const spin = (frame - startFrame) * 0.35;
  const rays = Array.from({length: 12}, (_, i) => i * 30);

  return (
    <svg
      width={680}
      height={680}
      viewBox="0 0 680 680"
      fill="none"
      style={{
        overflow: "visible",
        opacity: p * 0.85,
        transform: `scale(${0.65 + 0.35 * p}) rotate(${spin}deg)`,
        pointerEvents: "none",
        ...style,
      }}
    >
      <circle cx={340} cy={340} r={155} fill={PALETTE.amber} opacity={0.14} />
      <circle cx={340} cy={340} r={235} fill={PALETTE.coralSoft} opacity={0.09} />
      {rays.map((deg) => (
        <line
          key={deg}
          x1={340}
          y1={120 - p * 40}
          x2={340}
          y2={175}
          stroke={deg % 60 === 0 ? PALETTE.coral : PALETTE.amber}
          strokeWidth={deg % 60 === 0 ? 6 : 4}
          strokeLinecap="round"
          transform={`rotate(${deg} 340 340)`}
          opacity={0.58 * p}
        />
      ))}
    </svg>
  );
};
