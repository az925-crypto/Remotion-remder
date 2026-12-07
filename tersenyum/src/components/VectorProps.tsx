import React from "react";
import {COLORS} from "../theme";

/**
 * Giant stylized flat-vector moon with soft craters — matched to reference ("to the moon!")
 */
export const FlatMoon: React.FC<{
  size?: number;
  style?: React.CSSProperties;
}> = ({size = 540, style}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 400 400"
    fill="none"
    style={{pointerEvents: "none", ...style}}
  >
    <circle cx="200" cy="200" r="188" fill={COLORS.moonWhite} />
    {/* Soft flat craters */}
    <circle cx="132" cy="128" r="34" fill={COLORS.moonCrater} />
    <circle cx="252" cy="108" r="22" fill={COLORS.moonCrater} />
    <circle cx="272" cy="212" r="44" fill={COLORS.moonCrater} />
    <circle cx="154" cy="254" r="28" fill={COLORS.moonCrater} />
    <circle cx="212" cy="306" r="18" fill={COLORS.moonCrater} />
    <circle cx="96" cy="204" r="16" fill={COLORS.moonCrater} />
    <circle cx="198" cy="182" r="15" fill={COLORS.moonCrater} />
  </svg>
);

/**
 * Shooting star with 4-point head and clean tapered diagonal trail — matched to reference
 */
export const ShootingStar: React.FC<{
  progress: number;
  style?: React.CSSProperties;
}> = ({progress, style}) => {
  const opacity =
    progress <= 0 || progress >= 1
      ? 0
      : progress < 0.2
      ? progress / 0.2
      : progress > 0.72
      ? (1 - progress) / 0.28
      : 1;
  const dx = -240 * progress;
  const dy = 145 * progress;

  return (
    <svg
      width={360}
      height={240}
      viewBox="0 0 360 240"
      fill="none"
      style={{
        overflow: "visible",
        opacity,
        transform: `translate(${dx}px, ${dy}px)`,
        pointerEvents: "none",
        ...style,
      }}
    >
      <defs>
        <linearGradient id="starTail" x1="120" y1="150" x2="310" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={COLORS.moonWhite} stopOpacity="0.95" />
          <stop offset="100%" stopColor={COLORS.moonWhite} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M 120 150 L 310 36"
        stroke="url(#starTail)"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M118 128 C120 144, 124 148, 140 150 C124 152, 120 156, 118 172 C116 156, 112 152, 96 150 C112 148, 116 144, 118 128 Z"
        fill={COLORS.moonWhite}
      />
    </svg>
  );
};

/**
 * Minimal flat-vector magnifying glass for "Menebak-nebak siapa dalangnya"
 */
export const MagnifyingGlass: React.FC<{
  size?: number;
  style?: React.CSSProperties;
}> = ({size = 240, style}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 240 240"
    fill="none"
    style={{pointerEvents: "none", ...style}}
  >
    {/* Handle */}
    <path
      d="M 148 148 L 210 210"
      stroke={COLORS.moonWhite}
      strokeWidth="22"
      strokeLinecap="round"
    />
    <path
      d="M 142 142 L 160 160"
      stroke={COLORS.beamAqua}
      strokeWidth="24"
      strokeLinecap="round"
    />
    {/* Lens ring */}
    <circle
      cx="98"
      cy="98"
      r="68"
      fill="rgba(164, 220, 232, 0.22)"
      stroke={COLORS.moonWhite}
      strokeWidth="16"
    />
    {/* Crisp glint */}
    <path
      d="M 60 72 C 66 56, 82 48, 100 48"
      stroke={COLORS.moonWhite}
      strokeWidth="8"
      strokeLinecap="round"
      opacity="0.85"
    />
  </svg>
);

/**
 * Flat-vector theatrical ceiling spotlight + beam cone for "Aku atau dirimu"
 */
export const StageSpotlight: React.FC<{
  side: "left" | "right";
  beamOpacity: number;
  angleDeg?: number;
  style?: React.CSSProperties;
}> = ({side, beamOpacity, angleDeg = 0, style}) => {
  const isLeft = side === "left";
  const gradId = isLeft ? "spotBeamLeft" : "spotBeamRight";
  return (
    <svg
      width={640}
      height={1450}
      viewBox="0 0 640 1450"
      fill="none"
      style={{
        overflow: "visible",
        transform: `rotate(${angleDeg}deg)`,
        transformOrigin: isLeft ? "170px 40px" : "470px 40px",
        pointerEvents: "none",
        ...style,
      }}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="115" x2="0" y2="1420" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={COLORS.beamAqua} stopOpacity={0.34 * beamOpacity} />
          <stop offset="68%" stopColor={COLORS.beamAqua} stopOpacity={0.22 * beamOpacity} />
          <stop offset="100%" stopColor={COLORS.beamAqua} stopOpacity={0} />
        </linearGradient>
      </defs>
      {/* Soft fading light cone */}
      <polygon
        points={
          isLeft
            ? "170,115 -40,1420 500,1420"
            : "470,115 140,1420 680,1420"
        }
        fill={`url(#${gradId})`}
      />
      {/* Mounting cord */}
      <rect
        x={isLeft ? 164 : 464}
        y={-80}
        width={12}
        height={130}
        fill={COLORS.moonWhite}
      />
      {/* Lamp housing */}
      <path
        d={
          isLeft
            ? "M 132 108 L 152 46 L 188 46 L 208 108 Z"
            : "M 432 108 L 452 46 L 488 46 L 508 108 Z"
        }
        fill={COLORS.moonWhite}
      />
      {/* Bulb glow rim */}
      <ellipse
        cx={isLeft ? 170 : 470}
        cy={112}
        rx={34}
        ry={10}
        fill={COLORS.beamAqua}
        opacity={0.4 + beamOpacity * 0.6}
      />
    </svg>
  );
};

/**
 * Minimal flat-vector folded paper airplane for "Entah karena apa"
 */
export const PaperPlane: React.FC<{
  size?: number;
  style?: React.CSSProperties;
}> = ({size = 150, style}) => (
  <svg
    width={size}
    height={size * 0.72}
    viewBox="0 0 180 130"
    fill="none"
    style={{pointerEvents: "none", ...style}}
  >
    {/* Top wing */}
    <polygon points="10,62 172,18 68,84" fill={COLORS.moonWhite} />
    {/* Bottom wing */}
    <polygon points="68,84 172,18 118,114" fill={COLORS.moonWhite} />
    {/* Inner fold shadow */}
    <polygon points="68,84 172,18 78,108" fill={COLORS.moonCrater} />
    <polygon points="78,108 100,95 68,84" fill={COLORS.beamAqua} />
  </svg>
);

/**
 * Iconic flat-vector vintage movie camera on tripod — matched to reference ("just like a movie scene")
 */
export const VintageCamera: React.FC<{
  reelAngleDeg: number;
  scale?: number;
  style?: React.CSSProperties;
}> = ({reelAngleDeg, scale = 1, style}) => (
  <svg
    width={420 * scale}
    height={580 * scale}
    viewBox="0 0 420 580"
    fill="none"
    style={{overflow: "visible", pointerEvents: "none", ...style}}
  >
    {/* Tripod legs */}
    <line
      x1="158"
      y1="305"
      x2="58"
      y2="560"
      stroke={COLORS.moonWhite}
      strokeWidth="16"
      strokeLinecap="round"
    />
    <line
      x1="172"
      y1="305"
      x2="172"
      y2="565"
      stroke={COLORS.moonWhite}
      strokeWidth="16"
      strokeLinecap="round"
    />
    <line
      x1="186"
      y1="305"
      x2="286"
      y2="560"
      stroke={COLORS.moonWhite}
      strokeWidth="16"
      strokeLinecap="round"
    />
    {/* Tripod head collar */}
    <rect x="136" y="286" width="72" height="26" rx="8" fill={COLORS.moonWhite} />

    {/* Left film reel */}
    <g transform={`rotate(${reelAngleDeg} 118 114)`}>
      <circle cx="118" cy="114" r="64" fill={COLORS.moonWhite} />
      <circle cx="118" cy="114" r="14" fill={COLORS.ceruleanDeep} />
      <circle cx="118" cy="76" r="12" fill={COLORS.ceruleanDeep} />
      <circle cx="118" cy="152" r="12" fill={COLORS.ceruleanDeep} />
      <circle cx="80" cy="114" r="12" fill={COLORS.ceruleanDeep} />
      <circle cx="156" cy="114" r="12" fill={COLORS.ceruleanDeep} />
    </g>

    {/* Right film reel */}
    <g transform={`rotate(${reelAngleDeg * 1.1} 234 126)`}>
      <circle cx="234" cy="126" r="52" fill={COLORS.moonWhite} />
      <circle cx="234" cy="126" r="12" fill={COLORS.ceruleanDeep} />
      <circle cx="234" cy="94" r="10" fill={COLORS.ceruleanDeep} />
      <circle cx="234" cy="158" r="10" fill={COLORS.ceruleanDeep} />
      <circle cx="202" cy="126" r="10" fill={COLORS.ceruleanDeep} />
      <circle cx="266" cy="126" r="10" fill={COLORS.ceruleanDeep} />
    </g>

    {/* Camera body */}
    <rect x="76" y="176" width="204" height="118" rx="18" fill={COLORS.moonWhite} />
    {/* Subtle body detail */}
    <rect x="104" y="210" width="66" height="46" rx="8" fill={COLORS.moonCrater} />
    <circle cx="212" cy="233" r="14" fill={COLORS.moonCrater} />

    {/* Lens cone */}
    <polygon points="274,210 344,186 344,284 274,260" fill={COLORS.moonWhite} />
  </svg>
);

/**
 * Minimal flat-vector open storybook with animated turning page for "Cerita asmara"
 */
export const StoryBook: React.FC<{
  pageTurn: number; // 0..1
  size?: number;
  style?: React.CSSProperties;
}> = ({pageTurn, size = 500, style}) => {
  // Smooth page flip width projection from right (+1) to left (-1)
  const flipX = Math.cos(pageTurn * Math.PI);
  const liftY = Math.sin(pageTurn * Math.PI) * 34;

  return (
    <svg
      width={size}
      height={size * 0.56}
      viewBox="0 0 500 280"
      fill="none"
      style={{overflow: "visible", pointerEvents: "none", ...style}}
    >
      {/* Subtle floor shadow */}
      <ellipse cx="250" cy="252" rx="190" ry="18" fill={COLORS.slateProp} opacity="0.25" />

      {/* Outer hardcover */}
      <path
        d="M 46 232 L 250 248 L 454 232 L 438 112 L 250 132 L 62 112 Z"
        fill={COLORS.slateProp}
      />

      {/* Left page stack */}
      <path
        d="M 64 218 C 125 206, 195 212, 248 232 L 248 118 C 195 96, 125 90, 74 102 Z"
        fill={COLORS.moonWhite}
      />
      {/* Left text lines */}
      <line x1="108" y1="138" x2="212" y2="146" stroke={COLORS.moonCrater} strokeWidth="7" strokeLinecap="round" />
      <line x1="104" y1="162" x2="214" y2="170" stroke={COLORS.moonCrater} strokeWidth="7" strokeLinecap="round" />
      <line x1="102" y1="186" x2="184" y2="192" stroke={COLORS.moonCrater} strokeWidth="7" strokeLinecap="round" />

      {/* Right page stack */}
      <path
        d="M 436 218 C 375 206, 305 212, 252 232 L 252 118 C 305 96, 375 90, 426 102 Z"
        fill={COLORS.moonWhite}
      />
      {/* Right text lines */}
      <line x1="288" y1="146" x2="392" y2="138" stroke={COLORS.moonCrater} strokeWidth="7" strokeLinecap="round" />
      <line x1="286" y1="170" x2="396" y2="162" stroke={COLORS.moonCrater} strokeWidth="7" strokeLinecap="round" />
      <line x1="288" y1="192" x2="366" y2="186" stroke={COLORS.moonCrater} strokeWidth="7" strokeLinecap="round" />

      {/* Turning page */}
      <path
        d={`M 250 232 L 250 118 C ${250 + 82 * flipX} ${96 - liftY}, ${250 + 135 * flipX} ${92 - liftY * 0.7}, ${250 + 172 * flipX} ${104 - liftY * 0.3} L ${250 + 180 * flipX} ${218 - liftY * 0.25} C ${250 + 125 * flipX} ${206 - liftY * 0.35}, ${250 + 62 * flipX} ${212 - liftY * 0.2}, 250 232 Z`}
        fill={flipX >= 0 ? "#eaf5fa" : COLORS.moonWhite}
        stroke={COLORS.moonCrater}
        strokeWidth="3"
      />

      {/* Center spine crease */}
      <line x1="250" y1="118" x2="250" y2="244" stroke={COLORS.slateProp} strokeWidth="5" opacity="0.55" />

      {/* Bookmark ribbon */}
      <polygon points="244,230 258,230 258,274 251,264 244,274" fill={COLORS.inkNavy} />
    </svg>
  );
};

/**
 * Single sleek flat-vector slate chair — matched directly to reference ("table for two?")
 */
export const BistroChair: React.FC<{
  facing?: "right" | "left";
  scale?: number;
  style?: React.CSSProperties;
}> = ({facing = "right", scale = 1, style}) => {
  const flip = facing === "left" ? -1 : 1;
  return (
    <svg
      width={170 * scale}
      height={290 * scale}
      viewBox="0 0 170 290"
      fill="none"
      style={{
        overflow: "visible",
        transform: `scaleX(${flip})`,
        pointerEvents: "none",
        ...style,
      }}
    >
      {/* Back leg */}
      <path
        d="M 46 168 L 36 276"
        stroke={COLORS.slateDark}
        strokeWidth="12"
        strokeLinecap="round"
      />
      {/* Front leg */}
      <path
        d="M 124 170 L 134 276"
        stroke={COLORS.slateDark}
        strokeWidth="12"
        strokeLinecap="round"
      />
      {/* Inner far legs */}
      <path
        d="M 62 172 L 56 266"
        stroke={COLORS.slateProp}
        strokeWidth="9"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M 110 172 L 116 266"
        stroke={COLORS.slateProp}
        strokeWidth="9"
        strokeLinecap="round"
        opacity="0.7"
      />
      {/* Seat */}
      <path
        d="M 38 158 C 72 152, 112 154, 140 162 C 142 172, 134 178, 122 178 L 46 178 C 36 178, 34 166, 38 158 Z"
        fill={COLORS.slateProp}
      />
      {/* Curved backrest */}
      <path
        d="M 32 24 C 44 18, 60 22, 66 42 L 74 156 L 40 158 L 28 48 C 26 36, 26 28, 32 24 Z"
        fill={COLORS.slateProp}
      />
      {/* Subtle backrest highlight */}
      <path
        d="M 40 38 L 48 142"
        stroke={COLORS.beamAqua}
        strokeWidth="5"
        strokeLinecap="round"
        opacity="0.35"
      />
    </svg>
  );
};

/**
 * Round bistro table with draped white tablecloth + two subtle cups — matched to reference
 */
export const BistroTable: React.FC<{
  scale?: number;
  steamPhase?: number;
  style?: React.CSSProperties;
}> = ({scale = 1, steamPhase = 0, style}) => (
  <svg
    width={380 * scale}
    height={310 * scale}
    viewBox="0 0 380 310"
    fill="none"
    style={{overflow: "visible", pointerEvents: "none", ...style}}
  >
    {/* Table pedestal base */}
    <ellipse cx="190" cy="292" rx="74" ry="13" fill={COLORS.slateDark} />
    <rect x="178" y="196" width="24" height="96" fill={COLORS.slateProp} />

    {/* Subtle coffee cups on tabletop */}
    <g transform="translate(112, 40)">
      <rect x="0" y="18" width="28" height="22" rx="5" fill={COLORS.slateProp} />
      <path d="M 28 22 C 36 22, 36 34, 28 34" stroke={COLORS.slateProp} strokeWidth="4" fill="none" />
      <path
        d={`M 10 10 C ${6 + Math.sin(steamPhase) * 4} 2, ${16 - Math.sin(steamPhase) * 4} -6, 12 -14`}
        stroke={COLORS.moonWhite}
        strokeWidth="3.5"
        strokeLinecap="round"
        opacity="0.7"
      />
    </g>
    <g transform="translate(238, 40)">
      <rect x="0" y="18" width="28" height="22" rx="5" fill={COLORS.slateProp} />
      <path d="M 0 22 C -8 22, -8 34, 0 34" stroke={COLORS.slateProp} strokeWidth="4" fill="none" />
      <path
        d={`M 16 10 C ${20 - Math.sin(steamPhase + 1.2) * 4} 2, ${10 + Math.sin(steamPhase + 1.2) * 4} -6, 14 -14`}
        stroke={COLORS.moonWhite}
        strokeWidth="3.5"
        strokeLinecap="round"
        opacity="0.7"
      />
    </g>

    {/* Tablecloth draped skirt */}
    <path
      d="M 48 92 C 42 150, 34 198, 40 224 C 66 232, 92 214, 114 234 C 148 242, 168 222, 190 236 C 212 222, 232 242, 266 234 C 288 214, 314 232, 340 224 C 346 198, 338 150, 332 92 Z"
      fill={COLORS.moonWhite}
    />
    {/* Soft cloth folds */}
    <path
      d="M 114 116 L 114 232 M 190 124 L 190 234 M 266 116 L 266 232"
      stroke={COLORS.moonCrater}
      strokeWidth="6"
      strokeLinecap="round"
    />
    {/* Tabletop oval */}
    <ellipse cx="190" cy="92" rx="142" ry="34" fill="#ffffff" />
    <ellipse cx="190" cy="92" rx="136" ry="29" fill={COLORS.moonWhite} />
  </svg>
);

/**
 * Minimal flat-vector soft cloud silhouette for atmospheric sky depth
 */
export const SoftCloud: React.FC<{
  width?: number;
  color?: string;
  opacity?: number;
  style?: React.CSSProperties;
}> = ({width = 260, color = COLORS.moonWhite, opacity = 0.5, style}) => (
  <svg
    width={width}
    height={width * 0.42}
    viewBox="0 0 260 110"
    fill="none"
    style={{opacity, pointerEvents: "none", ...style}}
  >
    <path
      d="M 38 92 H 220 C 238 92, 250 78, 248 62 C 246 47, 233 38, 218 40 C 214 18, 192 6, 168 12 C 154 2, 130 2, 114 16 C 96 10, 74 20, 68 38 C 46 36, 22 50, 20 70 C 18 82, 26 92, 38 92 Z"
      fill={color}
    />
  </svg>
);
