import React from "react";
import {useCurrentFrame, interpolate, spring, useVideoConfig} from "remotion";
import {Background} from "../components/Background";
import {SubtitleBar} from "../components/SubtitleBar";
import {TechHeader} from "../components/TechHeader";
import {COLORS} from "../theme";
import {FONT_HEADLINE, FONT_BODY, FONT_CODE} from "../fonts";

export const Scene5Data: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Phase 1 (0-220f): Data Table (Pandas / Raw Data)
  // Phase 2 (220-450f): Visual Bar Chart
  // Phase 3 (450-750f): Clustered Scatter Points (Pattern / K-Means)

  const mode = frame < 240 ? "table" : frame < 480 ? "chart" : "cluster";

  const getSub = () => {
    if (frame < 260) {
      return {
        text: "Alasan ketiga adalah kemudahan dalam mengolah dan menganalisis data...",
        words: ["mengolah", "menganalisis data"],
      };
    } else if (frame < 520) {
      return {
        text: "Data merupakan fondasi utama AI. Library seperti NumPy dan Pandas membuat analisis begitu cepat.",
        words: ["fondasi utama AI", "NumPy", "Pandas"],
      };
    } else {
      return {
        text: "Dari baris tabel mentah, berubah menjadi visualisasi pola dan klaster data berharga.",
        words: ["visualisasi pola", "klaster data"],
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
      }}
    >
      <Background />
      <TechHeader stepText="05 • ALASAN 3: DATA SCIENCE" />

      <div
        style={{
          width: 920,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 28,
          marginTop: -60,
        }}
      >
        <div style={{textAlign: "center"}}>
          <div
            style={{
              display: "inline-block",
              backgroundColor: "rgba(0, 230, 118, 0.15)",
              border: `1px solid ${COLORS.green}`,
              color: COLORS.green,
              fontFamily: FONT_CODE,
              fontSize: 20,
              padding: "6px 16px",
              borderRadius: 20,
              marginBottom: 10,
              fontWeight: 700,
            }}
          >
            KEUNGGULAN #3
          </div>
          <h1
            style={{
              fontFamily: FONT_HEADLINE,
              fontSize: 46,
              color: COLORS.white,
              margin: 0,
            }}
          >
            MANIPULASI & ANALISIS DATA
          </h1>
        </div>

        {/* Library Badges: Pandas & NumPy */}
        <div style={{display: "flex", gap: 20}}>
          <div
            style={{
              backgroundColor: "rgba(18, 25, 60, 0.9)",
              border: `1.5px solid ${COLORS.cyan}`,
              borderRadius: 16,
              padding: "10px 24px",
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            <span style={{fontSize: 22}}>🐼</span>
            <span style={{fontFamily: FONT_CODE, fontSize: 20, color: COLORS.cyan, fontWeight: 700}}>
              Pandas (DataFrames)
            </span>
          </div>

          <div
            style={{
              backgroundColor: "rgba(18, 25, 60, 0.9)",
              border: `1.5px solid ${COLORS.blue}`,
              borderRadius: 16,
              padding: "10px 24px",
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            <span style={{fontSize: 22}}>🔢</span>
            <span style={{fontFamily: FONT_CODE, fontSize: 20, color: COLORS.blue, fontWeight: 700}}>
              NumPy (N-Dim Arrays)
            </span>
          </div>
        </div>

        {/* Dynamic Data Stage */}
        <div
          style={{
            width: "100%",
            height: 540,
            backgroundColor: COLORS.bgCard,
            border: `1.5px solid ${COLORS.borderCard}`,
            borderRadius: 28,
            padding: 32,
            boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
            position: "relative",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* MODE 1: DATA TABLE */}
          {mode === "table" && (
            <div style={{width: "100%"}}>
              <div
                style={{
                  fontFamily: FONT_CODE,
                  fontSize: 22,
                  color: COLORS.yellow,
                  marginBottom: 16,
                  textAlign: "center",
                }}
              >
                &gt; df.head() — Pandas Dataset Preview
              </div>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  fontFamily: FONT_CODE,
                  fontSize: 20,
                  color: COLORS.white,
                }}
              >
                <thead>
                  <tr style={{borderBottom: `2px solid ${COLORS.blue}`}}>
                    <th style={{padding: 14, textAlign: "left", color: COLORS.cyan}}>ID</th>
                    <th style={{padding: 14, textAlign: "left", color: COLORS.cyan}}>Feature_A</th>
                    <th style={{padding: 14, textAlign: "left", color: COLORS.cyan}}>Feature_B</th>
                    <th style={{padding: 14, textAlign: "left", color: COLORS.yellow}}>Target_Class</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    {id: "001", a: "0.852", b: "14.2", cls: "Category 1"},
                    {id: "002", a: "0.341", b: "29.7", cls: "Category 2"},
                    {id: "003", a: "0.915", b: "12.8", cls: "Category 1"},
                    {id: "004", a: "0.228", b: "33.1", cls: "Category 2"},
                    {id: "005", a: "0.784", b: "16.4", cls: "Category 1"},
                  ].map((row, idx) => (
                    <tr
                      key={idx}
                      style={{
                        backgroundColor: idx % 2 === 0 ? "rgba(255,255,255,0.03)" : "transparent",
                        borderBottom: "1px solid rgba(255,255,255,0.06)",
                      }}
                    >
                      <td style={{padding: 14, color: COLORS.textMuted}}>{row.id}</td>
                      <td style={{padding: 14}}>{row.a}</td>
                      <td style={{padding: 14}}>{row.b}</td>
                      <td style={{padding: 14, color: row.cls.includes("1") ? COLORS.cyan : COLORS.yellow}}>
                        {row.cls}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* MODE 2: BAR CHART */}
          {mode === "chart" && (
            <div
              style={{
                width: "100%",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{fontFamily: FONT_CODE, fontSize: 22, color: COLORS.cyan}}>
                DISTRIBUSI FITUR DATASET (Matplotlib / Seaborn)
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-end",
                  gap: 32,
                  height: 340,
                  width: "80%",
                  borderBottom: `2px solid ${COLORS.textMuted}`,
                  paddingBottom: 8,
                }}
              >
                {[
                  {val: 280, label: "Epoch 1", color: COLORS.blue},
                  {val: 220, label: "Epoch 2", color: COLORS.blue},
                  {val: 170, label: "Epoch 3", color: COLORS.cyan},
                  {val: 110, label: "Epoch 4", color: COLORS.cyan},
                  {val: 45, label: "Final Loss", color: COLORS.green},
                ].map((bar, i) => (
                  <div
                    key={i}
                    style={{
                      flex: 1,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 12,
                    }}
                  >
                    <div
                      style={{
                        width: "100%",
                        height: bar.val,
                        backgroundColor: bar.color,
                        borderRadius: "10px 10px 0 0",
                        boxShadow: `0 0 16px ${bar.color}66`,
                      }}
                    />
                    <span style={{fontFamily: FONT_CODE, fontSize: 16, color: COLORS.textMuted}}>
                      {bar.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* MODE 3: CLUSTERED SCATTER POINTS */}
          {mode === "cluster" && (
            <div
              style={{
                width: "100%",
                height: "100%",
                position: "relative",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 10,
                  fontFamily: FONT_CODE,
                  fontSize: 22,
                  color: COLORS.yellow,
                }}
              >
                K-MEANS CLUSTERING & PATTERN RECOGNITION
              </div>

              {/* Cluster Group 1 (Cyan) */}
              {[...Array(14)].map((_, i) => {
                const angle = (i / 14) * Math.PI * 2;
                const r = 40 + (i % 3) * 25;
                const x = 240 + Math.cos(angle) * r;
                const y = 260 + Math.sin(angle) * r;
                return (
                  <div
                    key={`c1-${i}`}
                    style={{
                      position: "absolute",
                      left: x,
                      top: y,
                      width: 14,
                      height: 14,
                      borderRadius: "50%",
                      backgroundColor: COLORS.cyan,
                      boxShadow: `0 0 10px ${COLORS.cyan}`,
                    }}
                  />
                );
              })}

              {/* Cluster Group 2 (Yellow) */}
              {[...Array(14)].map((_, i) => {
                const angle = (i / 14) * Math.PI * 2;
                const r = 40 + (i % 3) * 25;
                const x = 560 + Math.cos(angle) * r;
                const y = 240 + Math.sin(angle) * r;
                return (
                  <div
                    key={`c2-${i}`}
                    style={{
                      position: "absolute",
                      left: x,
                      top: y,
                      width: 14,
                      height: 14,
                      borderRadius: "50%",
                      backgroundColor: COLORS.yellow,
                      boxShadow: `0 0 10px ${COLORS.yellow}`,
                    }}
                  />
                );
              })}

              <div
                style={{
                  position: "absolute",
                  bottom: 20,
                  backgroundColor: "rgba(0, 229, 255, 0.15)",
                  border: `1px solid ${COLORS.cyan}`,
                  borderRadius: 14,
                  padding: "8px 20px",
                  fontFamily: FONT_CODE,
                  fontSize: 20,
                  color: COLORS.cyan,
                  fontWeight: 700,
                }}
              >
                LABEL: DATA ANALYSIS & CLUSTERING
              </div>
            </div>
          )}
        </div>
      </div>

      <SubtitleBar
        text={sub.text}
        highlightWords={sub.words}
        subText="05 • PENGOLAHAN DATA DENGAN PANDAS & NUMPY"
      />
    </div>
  );
};
