import React from "react";
import {useCurrentFrame, interpolate, spring, useVideoConfig} from "remotion";
import {Background} from "../components/Background";
import {SubtitleBar} from "../components/SubtitleBar";
import {Header} from "../components/Header";
import {COLORS} from "../theme";
import {FONT_HEADLINE, FONT_BODY, FONT_CODE} from "../fonts";

export const Scene7Kesimpulan: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // VO Timestamps:
  // Phase 1 (0 - 155f): "Jadi, membuka satu halaman website ternyata melibatkan rantai proses yang luar biasa:"
  // Phase 2 (155 - 382f): "mulai dari pencarian DNS, pengiriman request, pengolahan server dan database, pengembalian response, hingga browser rendering."

  // Stage entrance spring
  const stageSpring = spring({
    frame,
    fps,
    config: {damping: 14, mass: 0.7},
  });

  // Step highlight tracking without blinking
  // 1:DNS (155-195f), 2:Request (195-240f), 3:Server & DB (240-290f), 4:Response (290-335f), 5:Render (335-382f)
  const activeStep =
    frame < 155 ? 0 : frame < 195 ? 1 : frame < 240 ? 2 : frame < 290 ? 3 : frame < 335 ? 4 : 5;

  const steps = [
    {num: "01", title: "Pencarian DNS", desc: "Domain → Alamat IP Unik (Buku Telepon Web)", color: COLORS.yellow},
    {num: "02", title: "HTTPS Request", desc: "GET / Payload Aman Terenkripsi TLS 1.3", color: COLORS.cyan},
    {num: "03", title: "Server & Database", desc: "Eksekusi Logika Backend & Query SQL Relasional", color: COLORS.orange},
    {num: "04", title: "HTTP Response", desc: "Paket Bundel 200 OK: HTML, CSS, JS, & Media Assets", color: COLORS.lime},
    {num: "05", title: "Browser Rendering", desc: "DOM Tree, CSSOM Box Model, & Interaksi JavaScript", color: COLORS.white},
  ];

  // Calm organic idle float
  const idleY = Math.sin(frame * 0.04) * 4;

  const getSub = () => {
    if (frame < 155) {
      return {
        text: "Jadi, membuka satu halaman website ternyata melibatkan rantai proses yang luar biasa:",
        words: ["membuka satu halaman", "rantai proses", "luar biasa"],
        label: "THE BIG PICTURE",
      };
    } else {
      return {
        text: "mulai dari pencarian DNS, pengiriman request, pengolahan server dan database, pengembalian response, hingga browser rendering.",
        words: ["pencarian DNS", "pengiriman request", "server dan database", "response", "browser rendering"],
        label: "7 TAHAP TERINTEGRASI",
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
      <Background decorSeed={7} />

      <Header
        category="SCENE 07 • THE BIG PICTURE"
        line1="GAMBARAN BESAR ARSITEKTUR"
        line2="KOLABORASI SELURUH SISTEM"
        tag="FULL LIFECYCLE"
      />

      <div
        style={{
          width: 960,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
          marginTop: 10,
          transform: `scale(${stageSpring}) translateY(${idleY}px)`,
        }}
      >
        {/* 5 Sequential Architecture Cards */}
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: 10,
          }}
        >
          {steps.map((st, idx) => {
            const isStepActive = activeStep === idx + 1;
            const isPassed = activeStep > idx + 1;

            return (
              <div
                key={idx}
                style={{
                  backgroundColor: isStepActive
                    ? "rgba(215, 255, 62, 0.12)"
                    : isPassed
                    ? "rgba(18, 26, 68, 0.9)"
                    : "rgba(10, 15, 38, 0.8)",
                  border: `2px solid ${isStepActive ? COLORS.lime : isPassed ? COLORS.strokeActive : COLORS.stroke}`,
                  borderRadius: 14,
                  padding: "12px 20px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  transition: "background-color 0.25s, border 0.25s",
                }}
              >
                <div style={{display: "flex", alignItems: "center", gap: 16}}>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 10,
                      backgroundColor: isStepActive ? COLORS.lime : COLORS.card2,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: FONT_HEADLINE,
                      fontSize: 18,
                      color: isStepActive ? COLORS.ink : COLORS.white,
                      fontWeight: 900,
                    }}
                  >
                    {st.num}
                  </div>

                  <div style={{display: "flex", flexDirection: "column", gap: 2}}>
                    <span
                      style={{
                        fontFamily: FONT_HEADLINE,
                        fontSize: 18,
                        color: isStepActive ? COLORS.lime : COLORS.white,
                      }}
                    >
                      {st.title}
                    </span>
                    <span style={{fontFamily: FONT_CODE, fontSize: 12, color: COLORS.muted}}>
                      {st.desc}
                    </span>
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: isStepActive ? "rgba(215, 255, 62, 0.2)" : "rgba(255, 255, 255, 0.05)",
                    border: `1px solid ${isStepActive ? COLORS.lime : COLORS.stroke}`,
                    borderRadius: 6,
                    padding: "3px 10px",
                    fontFamily: FONT_CODE,
                    fontSize: 11,
                    fontWeight: 700,
                    color: isStepActive ? COLORS.lime : COLORS.muted,
                  }}
                >
                  {isStepActive ? "● ACTIVE" : isPassed ? "✓ COMPLETED" : "READY"}
                </div>
              </div>
            );
          })}
        </div>

        {/* Grand Summary Synthesis Card */}
        <div
          style={{
            width: "100%",
            backgroundColor: "#0B102B",
            border: `2px solid ${COLORS.strokeActive}`,
            borderRadius: 18,
            padding: "16px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{display: "flex", alignItems: "center", gap: 12}}>
            <span
              style={{
                backgroundColor: COLORS.lime,
                color: COLORS.ink,
                fontFamily: FONT_CODE,
                fontSize: 12,
                fontWeight: 900,
                padding: "3px 8px",
                borderRadius: 4,
              }}
            >
              SUMMARY
            </span>
            <span style={{fontFamily: FONT_HEADLINE, fontSize: 18, color: COLORS.white}}>
              Rantai proses otomatis selesai dalam hitungan milidetik!
            </span>
          </div>

          <span style={{fontFamily: FONT_CODE, fontSize: 13, color: COLORS.lime, fontWeight: 700}}>
            Global Web Ecosystem
          </span>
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
