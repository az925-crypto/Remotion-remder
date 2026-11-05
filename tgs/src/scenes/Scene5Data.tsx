import React from "react";
import {useCurrentFrame, interpolate, spring, useVideoConfig} from "remotion";
import {Background} from "../components/Background";
import {SubtitleBar} from "../components/SubtitleBar";
import {Header} from "../components/Header";
import {COLORS} from "../theme";
import {FONT_HEADLINE, FONT_BODY, FONT_CODE} from "../fonts";

export const Scene5Data: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // VO Timestamps:
  // Phase 1 (0 - 130f): "Alasan ketiga adalah kemudahan dalam mengolah dan menganalisis data."
  // Phase 2 (130 - 255f): "Padahal, data merupakan salah satu komponen penting dalam Machine Learning."
  // Phase 3 (255 - 423f): "Python juga memiliki library seperti NumPy dan Pandas untuk membantu pekerjaan tersebut."

  const phase = frame < 130 ? 1 : frame < 255 ? 2 : 3;

  // Spring entrance of the main visual arena
  const arenaSpring = spring({
    frame,
    fps,
    config: {damping: 12, mass: 0.8},
  });

  // Phase 2 Bar Chart growth springs
  const barHeights = [140, 210, 175, 250, 190];
  const barColors = [COLORS.cyan, COLORS.lime, COLORS.yellow, COLORS.orange, COLORS.blue];

  // Phase 3 Scatter Points cluster positions
  const clusterA = [
    {x: 70, y: 60}, {x: 100, y: 80}, {x: 60, y: 110},
    {x: 120, y: 120}, {x: 90, y: 140}, {x: 130, y: 70},
  ];
  const clusterB = [
    {x: 230, y: 160}, {x: 260, y: 180}, {x: 220, y: 210},
    {x: 280, y: 220}, {x: 250, y: 240}, {x: 290, y: 170},
  ];

  // Cluster reveal spring
  const clusterSpring = spring({
    frame: frame - 255,
    fps,
    config: {damping: 10, mass: 0.6},
  });

  const getSub = () => {
    if (phase === 1) {
      return {
        text: "Alasan ketiga adalah kemudahan dalam mengolah dan menganalisis data.",
        words: ["kemudahan", "mengolah", "menganalisis data"],
        label: "KEUNGGULAN #3 • DATA SCIENCE",
      };
    } else if (phase === 2) {
      return {
        text: "Padahal, data merupakan salah satu komponen penting dalam Machine Learning.",
        words: ["data", "komponen penting", "Machine Learning"],
        label: "FONDASI MODEL AI",
      };
    } else {
      return {
        text: "Python juga memiliki library seperti NumPy dan Pandas untuk membantu pekerjaan tersebut.",
        words: ["NumPy", "Pandas", "membantu pekerjaan"],
        label: "NUMPY & PANDAS POWER",
      };
    }
  };

  const sub = getSub();

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      <Background decorSeed={5} />

      <Header
        category="ALASAN #3 • DATA SCIENCE"
        line1="OLAH DATA CEPAT"
        line2="DARI MENTAH KE INSIGHT"
        tag="DATA ANALYSIS"
      />

      <div
        style={{
          width: 960,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 20,
          marginTop: 20,
          transform: `scale(${arenaSpring})`,
        }}
      >
        {/* Main Interactive Stage Box */}
        <div
          style={{
            width: "100%",
            height: 480,
            backgroundColor: "rgba(10, 15, 38, 0.95)",
            border: `2px solid ${phase === 3 ? COLORS.lime : phase === 2 ? COLORS.cyan : COLORS.stroke}`,
            borderRadius: 20,
            padding: "24px 30px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Stage Top Bar */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderBottom: `1px solid ${COLORS.stroke}`,
              paddingBottom: 16,
            }}
          >
            <div style={{display: "flex", alignItems: "center", gap: 12}}>
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  backgroundColor: phase === 1 ? COLORS.yellow : phase === 2 ? COLORS.cyan : COLORS.lime,
                }}
              />
              <span
                style={{
                  fontFamily: FONT_CODE,
                  fontSize: 15,
                  fontWeight: 700,
                  letterSpacing: "0.05em",
                  color: COLORS.white,
                }}
              >
                {phase === 1 && "TAHAP 1: TABEL DATA MENTAH (PANDAS DATAFRAME)"}
                {phase === 2 && "TAHAP 2: AGREGASI & DISTRIBUSI STATISTIK (BAR CHART)"}
                {phase === 3 && "TAHAP 3: K-MEANS CLUSTERING & POLA DATA (SCATTER PLOT)"}
              </span>
            </div>

            <div
              style={{
                fontFamily: FONT_CODE,
                fontSize: 12,
                color: COLORS.lime,
                backgroundColor: "rgba(215, 255, 62, 0.1)",
                padding: "4px 10px",
                borderRadius: 6,
                fontWeight: 700,
              }}
            >
              {phase === 1 && "df.head(5)"}
              {phase === 2 && "df.plot(kind='bar')"}
              {phase === 3 && "model.cluster_centers_"}
            </div>
          </div>

          {/* PHASE 1: PANDAS DATAFRAME TABLE (0 - 130f) */}
          {phase === 1 && (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 12,
                marginTop: 10,
              }}
            >
              {/* Table Header */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "80px 180px 180px 180px 180px",
                  padding: "10px 16px",
                  backgroundColor: "rgba(255, 255, 255, 0.05)",
                  borderRadius: 8,
                  fontFamily: FONT_CODE,
                  fontSize: 13,
                  fontWeight: 700,
                  color: COLORS.cyan,
                  borderBottom: `1px solid ${COLORS.stroke}`,
                }}
              >
                <span>ID</span>
                <span>FEATURE_A</span>
                <span>FEATURE_B</span>
                <span>VARIANCE</span>
                <span>TARGET</span>
              </div>

              {/* 4 Sample Rows */}
              {[
                {id: "#001", a: "0.842", b: "1.240", v: "0.041", target: "Class Alpha"},
                {id: "#002", a: "0.315", b: "0.910", v: "0.019", target: "Class Beta"},
                {id: "#003", a: "0.912", b: "1.450", v: "0.088", target: "Class Alpha"},
                {id: "#004", a: "0.220", b: "0.680", v: "0.012", target: "Class Beta"},
              ].map((row, idx) => {
                const rowSpring = spring({
                  frame: frame - idx * 8,
                  fps,
                  config: {damping: 12},
                });

                const isCurrent = Math.floor(frame / 20) % 4 === idx;

                return (
                  <div
                    key={idx}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "80px 180px 180px 180px 180px",
                      padding: "12px 16px",
                      backgroundColor: isCurrent ? "rgba(0, 229, 255, 0.08)" : "transparent",
                      border: isCurrent ? `1px solid ${COLORS.cyan}` : `1px solid transparent`,
                      borderRadius: 8,
                      fontFamily: FONT_CODE,
                      fontSize: 14,
                      color: COLORS.white,
                      transform: `scale(${rowSpring})`,
                      transition: "background-color 0.2s",
                    }}
                  >
                    <span style={{color: COLORS.muted}}>{row.id}</span>
                    <span style={{color: COLORS.yellow}}>{row.a}</span>
                    <span style={{color: COLORS.lime}}>{row.b}</span>
                    <span style={{color: COLORS.cyan}}>{row.v}</span>
                    <span style={{color: row.target.includes("Alpha") ? COLORS.orange : COLORS.lime, fontWeight: 700}}>
                      {row.target}
                    </span>
                  </div>
                );
              })}
            </div>
          )}

          {/* PHASE 2: DYNAMIC BAR CHART (130 - 255f) */}
          {phase === 2 && (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                height: 320,
                position: "relative",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-end",
                  justifyContent: "space-around",
                  width: "100%",
                  height: 260,
                  borderBottom: `2px solid ${COLORS.stroke}`,
                  paddingBottom: 10,
                }}
              >
                {barHeights.map((h, i) => {
                  const bSpring = spring({
                    frame: frame - 130 - i * 8,
                    fps,
                    config: {damping: 10, mass: 0.6},
                  });

                  const currentH = Math.max(10, h * bSpring);

                  return (
                    <div
                      key={i}
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 8,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: FONT_CODE,
                          fontSize: 13,
                          fontWeight: 700,
                          color: barColors[i],
                        }}
                      >
                        +{Math.round(currentH * 0.4)}%
                      </span>
                      <div
                        style={{
                          width: 80,
                          height: currentH,
                          backgroundColor: barColors[i],
                          borderRadius: "8px 8px 0 0",
                          border: `1.5px solid ${COLORS.white}`,
                        }}
                      />
                      <span
                        style={{
                          fontFamily: FONT_CODE,
                          fontSize: 12,
                          color: COLORS.muted,
                          fontWeight: 600,
                        }}
                      >
                        Param_{i + 1}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* PHASE 3: SCATTER PLOT & K-MEANS CLUSTERING (255 - 423f) */}
          {phase === 3 && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                height: 320,
                position: "relative",
                transform: `scale(${clusterSpring})`,
              }}
            >
              <svg width="400" height="280" viewBox="0 0 360 260">
                {/* Background Grid */}
                <line x1="20" y1="20" x2="20" y2="240" stroke={COLORS.stroke} strokeWidth="1.5" />
                <line x1="20" y1="240" x2="340" y2="240" stroke={COLORS.stroke} strokeWidth="1.5" />

                {/* Hyperplane Decision Boundary */}
                <line
                  x1="60"
                  y1="220"
                  x2="300"
                  y2="50"
                  stroke={COLORS.lime}
                  strokeWidth="2.5"
                  strokeDasharray="6 4"
                />

                {/* Cluster A (Cyan) */}
                {clusterA.map((pt, i) => (
                  <circle
                    key={`a-${i}`}
                    cx={pt.x}
                    cy={pt.y}
                    r={6 + Math.sin(frame * 0.1 + i) * 1.5}
                    fill={COLORS.cyan}
                    stroke={COLORS.white}
                    strokeWidth="1.5"
                  />
                ))}

                {/* Cluster B (Orange) */}
                {clusterB.map((pt, i) => (
                  <circle
                    key={`b-${i}`}
                    cx={pt.x}
                    cy={pt.y}
                    r={6 + Math.cos(frame * 0.1 + i) * 1.5}
                    fill={COLORS.orange}
                    stroke={COLORS.white}
                    strokeWidth="1.5"
                  />
                ))}

                {/* Centroid A */}
                <circle cx="95" cy="95" r="14" fill="none" stroke={COLORS.cyan} strokeWidth="2" strokeDasharray="3 3" />
                <circle cx="95" cy="95" r="4" fill={COLORS.white} />

                {/* Centroid B */}
                <circle cx="255" cy="195" r="14" fill="none" stroke={COLORS.orange} strokeWidth="2" strokeDasharray="3 3" />
                <circle cx="255" cy="195" r="4" fill={COLORS.white} />
              </svg>

              {/* Overlay labels */}
              <div
                style={{
                  position: "absolute",
                  top: 30,
                  left: 40,
                  backgroundColor: "rgba(0, 229, 255, 0.15)",
                  border: `1px solid ${COLORS.cyan}`,
                  padding: "4px 12px",
                  borderRadius: 6,
                  fontFamily: FONT_CODE,
                  fontSize: 12,
                  color: COLORS.cyan,
                  fontWeight: 700,
                }}
              >
                Klaster A: Feature Vector 1
              </div>

              <div
                style={{
                  position: "absolute",
                  bottom: 30,
                  right: 40,
                  backgroundColor: "rgba(255, 109, 0, 0.15)",
                  border: `1px solid ${COLORS.orange}`,
                  padding: "4px 12px",
                  borderRadius: 6,
                  fontFamily: FONT_CODE,
                  fontSize: 12,
                  color: COLORS.orange,
                  fontWeight: 700,
                }}
              >
                Klaster B: Feature Vector 2
              </div>
            </div>
          )}

          {/* Stage Bottom Footer */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderTop: `1px solid ${COLORS.stroke}`,
              paddingTop: 12,
            }}
          >
            <div style={{display: "flex", gap: 16}}>
              <span
                style={{
                  fontFamily: FONT_CODE,
                  fontSize: 12,
                  color: COLORS.muted,
                }}
              >
                Shape: (50000, 32)
              </span>
              <span
                style={{
                  fontFamily: FONT_CODE,
                  fontSize: 12,
                  color: COLORS.muted,
                }}
              >
                Memory: Zero Copy
              </span>
            </div>

            <div
              style={{
                fontFamily: FONT_CODE,
                fontSize: 13,
                fontWeight: 700,
                color: COLORS.lime,
              }}
            >
              ✓ Data Pipeline Ready for Training
            </div>
          </div>
        </div>

        {/* 2 Library Cards: NumPy & Pandas */}
        <div
          style={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 16,
          }}
        >
          {/* Pandas Card */}
          <div
            style={{
              backgroundColor: "rgba(10, 15, 38, 0.95)",
              border: `1.5px solid ${phase === 3 ? COLORS.cyan : COLORS.stroke}`,
              borderRadius: 16,
              padding: "16px 20px",
              display: "flex",
              alignItems: "center",
              gap: 16,
            }}
          >
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 10,
                backgroundColor: COLORS.cyan,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: FONT_HEADLINE,
                fontSize: 22,
                color: COLORS.ink,
              }}
            >
              PD
            </div>
            <div style={{display: "flex", flexDirection: "column", gap: 2}}>
              <span style={{fontFamily: FONT_HEADLINE, fontSize: 18, color: COLORS.white}}>
                Pandas
              </span>
              <span style={{fontFamily: FONT_BODY, fontSize: 13, color: COLORS.muted}}>
                Manipulasi tabel, agregasi cepat, & data wrangling
              </span>
            </div>
          </div>

          {/* NumPy Card */}
          <div
            style={{
              backgroundColor: "rgba(10, 15, 38, 0.95)",
              border: `1.5px solid ${phase === 3 ? COLORS.lime : COLORS.stroke}`,
              borderRadius: 16,
              padding: "16px 20px",
              display: "flex",
              alignItems: "center",
              gap: 16,
            }}
          >
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 10,
                backgroundColor: COLORS.lime,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: FONT_HEADLINE,
                fontSize: 22,
                color: COLORS.ink,
              }}
            >
              NP
            </div>
            <div style={{display: "flex", flexDirection: "column", gap: 2}}>
              <span style={{fontFamily: FONT_HEADLINE, fontSize: 18, color: COLORS.white}}>
                NumPy
              </span>
              <span style={{fontFamily: FONT_BODY, fontSize: 13, color: COLORS.muted}}>
                Operasi matriks berkecepatan C dan komputasi numerik
              </span>
            </div>
          </div>
        </div>
      </div>

      <SubtitleBar
        text={sub.text}
        highlightWords={sub.words}
        subLabel={sub.label}
      />
    </div>
  );
};
