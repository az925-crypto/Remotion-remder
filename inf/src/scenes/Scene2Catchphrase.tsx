import React from "react";
import {useCurrentFrame} from "remotion";
import {COLORS, clamp, backOut, expoOut} from "../theme";
import {Background} from "../components/Background";
import {FONT_HEADLINE, FONT_SERIF, FONT_CODE} from "../fonts";

export const Scene2Catchphrase: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / 30; // Detik di dalam scene ini (0 - 3.5s)

  // Timeline aksi di dalam scene (105 frames):
  // 0.0 - 0.7s (frames 0-21): Gembok jatuh dan mengunci, shake, judul "MUSTAHIL?" pop
  // 0.8 - 1.6s (frames 24-48): Kunci lime meluncur masuk
  // 1.6 - 2.1s (frames 48-63): Kunci berputar 90 derajat
  // 2.1 - 2.8s (frames 63-84): Gembok klik terbuka, lubang jadi lime, judul "Kita coba dulu." naik
  // 2.8 - 3.5s (frames 84-105): Hold and transition

  const lockDrop = clamp(t / 0.6);
  const isLocked = t >= 0.6;
  const shake =
    t >= 0.6 && t < 0.85
      ? Math.sin((t - 0.6) * 80) * 8 * (1 - (t - 0.6) / 0.25)
      : 0;

  const h1Pop = backOut(clamp((t - 0.55) / 0.3));

  const keyIn = expoOut(clamp((t - 0.8) / 0.5));
  const keyTurn = clamp((t - 1.5) / 0.4);
  const isOpen = t >= 1.9;
  const lift = clamp((t - 1.9) / 0.3);
  const h2Rise = expoOut(clamp((t - 1.9) / 0.4));

  return (
    <div style={{width: 1920, height: 1080, position: "relative", overflow: "hidden"}}>
      <Background sceneIndex={1} />

      {/* Headline Catchphrase di Atas */}
      <div
        style={{
          position: "absolute",
          top: 100,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: FONT_CODE,
            fontSize: 14,
            color: COLORS.lime,
            letterSpacing: 2,
            marginBottom: 8,
          }}
        >
          KATA KUNCI DEVELOPER
        </div>
        <div
          style={{
            fontFamily: FONT_HEADLINE,
            fontSize: 64,
            color: COLORS.white,
            transform: `scale(${Math.max(0.01, h1Pop)})`,
            opacity: clamp((t - 0.55) / 0.1),
          }}
        >
          MUSTAHIL?
        </div>
        <div
          style={{
            fontFamily: FONT_SERIF,
            fontSize: 54,
            fontStyle: "italic",
            color: COLORS.lime,
            marginTop: 4,
            transform: `translateY(${20 * (1 - h2Rise)}px)`,
            opacity: h2Rise,
          }}
        >
          Kita coba dulu.
        </div>
      </div>

      {/* Visual Gembok & Kunci di Tengah */}
      <div
        style={{
          position: "absolute",
          top: 380,
          left: "50%",
          transform: `translateX(-50%) translateY(${shake}px)`,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <svg width={700} height={500} viewBox="-350 -250 700 500">
          {/* Siluet di sisi kiri gembok */}
          <g transform={`translate(-220 120)`}>
            <rect x={-20} y={-40} width={40} height={70} rx={18} fill={COLORS.blue} stroke={COLORS.white} strokeWidth={3} />
            <circle cx={0} cy={-60} r={16} fill={COLORS.blue} stroke={COLORS.white} strokeWidth={3} />
          </g>

          {/* Dinding Bata Latar */}
          {Array.from({length: 4}).map((_, r) =>
            Array.from({length: 5}).map((__, c) => (
              <rect
                key={`${r}-${c}`}
                x={-240 + c * 96}
                y={60 - r * 56}
                width={88}
                height={48}
                rx={10}
                fill={r % 2 ? COLORS.card2 : COLORS.card}
                stroke={COLORS.stroke}
                strokeWidth={1.5}
                opacity={0.4}
              />
            )),
          )}

          {/* GEMBOK BIRU BESAR */}
          <g transform={`translate(0 ${-120 * (1 - lockDrop)})`}>
            {/* Kait Gembok (Polygon Terisi) */}
            <g
              transform={
                isOpen
                  ? `translate(0 ${-25 * lift}) rotate(${-35 * lift} -80 -100)`
                  : isLocked
                  ? "translate(0 0)"
                  : "translate(0 -30)"
              }
            >
              {/* Outer polygon putih */}
              <path
                d="M -70 -70 L -70 -140 A 70 70 0 0 1 70 -140 L 70 -70 L 46 -70 L 46 -140 A 46 46 0 0 0 -46 -140 L -46 -70 Z"
                fill={COLORS.white}
              />
              {/* Inner polygon biru */}
              <path
                d="M -60 -70 L -60 -136 A 60 60 0 0 1 60 -136 L 60 -70 L 48 -70 L 48 -136 A 48 48 0 0 0 -48 -136 L -48 -70 Z"
                fill={COLORS.blue}
              />
            </g>

            {/* Badan Gembok */}
            <rect
              x={-120}
              y={-80}
              width={240}
              height={180}
              rx={24}
              fill={COLORS.blue}
              stroke={COLORS.white}
              strokeWidth={6}
            />

            {/* Garis Aksen Internal */}
            <rect
              x={-96}
              y={-60}
              width={192}
              height={140}
              rx={16}
              fill="none"
              stroke={COLORS.white}
              strokeOpacity={0.3}
              strokeWidth={3}
            />

            {/* 4 Sekrup */}
            {[
              [-100, -64],
              [100, -64],
              [-100, 64],
              [100, 64],
            ].map(([sx, sy], i) => (
              <circle key={i} cx={sx} cy={sy} r={5} fill={COLORS.white} fillOpacity={0.7} />
            ))}

            {/* Lubang Kunci (Berubah jadi LIME saat terbuka) */}
            <g fill={isOpen ? COLORS.lime : COLORS.ink}>
              <circle cx={0} cy={10} r={16} />
              <path d="M -9 18 H 9 L 14 55 H -14 Z" />
            </g>
          </g>

          {/* KUNCI LIME */}
          <g
            transform={`translate(0 15) translate(${320 * (1 - keyIn)} 0) rotate(${90 * keyTurn} 0 0)`}
            opacity={keyIn}
          >
            {/* Batang kunci */}
            <rect x={-8} y={-10} width={130} height={20} rx={4} fill={COLORS.lime} stroke={COLORS.white} strokeWidth={3.5} />
            {/* Gigi kunci */}
            <rect x={35} y={10} width={12} height={18} rx={3} fill={COLORS.lime} stroke={COLORS.white} strokeWidth={3.5} />
            <rect x={60} y={10} width={12} height={14} rx={3} fill={COLORS.lime} stroke={COLORS.white} strokeWidth={3.5} />
            {/* Pegangan Kunci Cincin */}
            <circle cx={140} cy={0} r={30} fill={COLORS.lime} stroke={COLORS.white} strokeWidth={3.5} />
            <circle cx={140} cy={0} r={12} fill={COLORS.ink} />
          </g>
        </svg>
      </div>
    </div>
  );
};
