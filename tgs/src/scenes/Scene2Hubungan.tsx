import React from "react";
import {useCurrentFrame, interpolate, spring, useVideoConfig} from "remotion";
import {Background} from "../components/Background";
import {SubtitleBar} from "../components/SubtitleBar";
import {TechHeader} from "../components/TechHeader";
import {PythonIcon} from "../components/PythonIcon";
import {COLORS} from "../theme";
import {FONT_HEADLINE, FONT_BODY, FONT_CODE} from "../fonts";

export const Scene2Hubungan: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Animation progress for the pipeline
  const step1Spring = spring({frame, fps, config: {damping: 12}});
  const step2Spring = spring({frame: frame - 80, fps, config: {damping: 12}});
  const step3Spring = spring({frame: frame - 180, fps, config: {damping: 12}});
  const step4Spring = spring({frame: frame - 280, fps, config: {damping: 12}});

  // Subtitle timing aligned with ElevenLabs VO
  const getSub = () => {
    if (frame < 140) {
      return {
        text: "Python adalah bahasa pemrograman yang banyak digunakan untuk membangun berbagai sistem AI...",
        words: ["Python", "bahasa pemrograman", "sistem AI"],
      };
    } else if (frame < 280) {
      return {
        text: "Mulai dari mengolah data, melatih model Machine Learning, hingga aplikasi kecerdasan buatan.",
        words: ["mengolah data", "Machine Learning", "kecerdasan buatan"],
      };
    } else {
      return {
        text: "Diagram alur: Data mentah diproses menjadi prediksi akurat melalui ekosistem Python.",
        words: ["Data mentah", "prediksi akurat", "Python"],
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
      <TechHeader stepText="02 • PIPELINE AI & ML" />

      {/* Main Flow Diagram */}
      <div
        style={{
          width: 900,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
          marginTop: -60,
        }}
      >
        <div style={{textAlign: "center", marginBottom: 8}}>
          <h2
            style={{
              fontFamily: FONT_CODE,
              fontSize: 24,
              color: COLORS.cyan,
              letterSpacing: "0.15em",
              margin: 0,
            }}
          >
            END-TO-END WORKFLOW
          </h2>
          <h1
            style={{
              fontFamily: FONT_HEADLINE,
              fontSize: 48,
              color: COLORS.white,
              margin: "6px 0 0 0",
            }}
          >
            BAGAIMANA AI DIBANGUN?
          </h1>
        </div>

        {/* STEP 1: RAW DATA */}
        <div
          style={{
            transform: `scale(${step1Spring})`,
            width: "100%",
            backgroundColor: COLORS.bgCard,
            border: `1.5px solid ${frame >= 80 ? COLORS.borderCard : COLORS.cyan}`,
            borderRadius: 24,
            padding: "20px 32px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
          }}
        >
          <div style={{display: "flex", alignItems: "center", gap: 20}}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 16,
                backgroundColor: "rgba(0, 229, 255, 0.15)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 28,
              }}
            >
              📊
            </div>
            <div>
              <div style={{fontFamily: FONT_HEADLINE, fontSize: 28, color: COLORS.white}}>
                1. RAW DATA
              </div>
              <div style={{fontFamily: FONT_BODY, fontSize: 18, color: COLORS.textMuted}}>
                Dataset mentah: Gambar, Teks, & Angka
              </div>
            </div>
          </div>
          <div
            style={{
              fontFamily: FONT_CODE,
              fontSize: 18,
              color: COLORS.cyan,
              backgroundColor: "rgba(0, 229, 255, 0.1)",
              padding: "6px 14px",
              borderRadius: 12,
            }}
          >
            INPUT
          </div>
        </div>

        {/* CONNECTOR 1 */}
        <div style={{display: "flex", alignItems: "center", gap: 8, height: 20}}>
          <span style={{color: COLORS.cyan, fontSize: 22}}>↓</span>
          <span style={{fontFamily: FONT_CODE, fontSize: 15, color: COLORS.cyan}}>
            Data Ingestion
          </span>
        </div>

        {/* STEP 2: PYTHON ENVIRONMENT */}
        <div
          style={{
            transform: `scale(${step2Spring})`,
            width: "100%",
            backgroundColor: "rgba(30, 45, 90, 0.85)",
            border: `2px solid ${COLORS.yellow}`,
            borderRadius: 24,
            padding: "20px 32px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            boxShadow: `0 0 30px rgba(255, 214, 0, 0.25)`,
          }}
        >
          <div style={{display: "flex", alignItems: "center", gap: 20}}>
            <PythonIcon size={56} />
            <div>
              <div style={{fontFamily: FONT_HEADLINE, fontSize: 28, color: COLORS.yellow}}>
                2. PYTHON ENGINE
              </div>
              <div style={{fontFamily: FONT_BODY, fontSize: 18, color: COLORS.white}}>
                Pembersihan, transformasi, & rekayasa fitur
              </div>
            </div>
          </div>
          <div
            style={{
              fontFamily: FONT_CODE,
              fontSize: 18,
              color: COLORS.yellow,
              backgroundColor: "rgba(255, 214, 0, 0.15)",
              padding: "6px 14px",
              borderRadius: 12,
              fontWeight: 700,
            }}
          >
            CORE
          </div>
        </div>

        {/* CONNECTOR 2 */}
        <div style={{display: "flex", alignItems: "center", gap: 8, height: 20}}>
          <span style={{color: COLORS.yellow, fontSize: 22}}>↓</span>
          <span style={{fontFamily: FONT_CODE, fontSize: 15, color: COLORS.yellow}}>
            Training Model
          </span>
        </div>

        {/* STEP 3: MACHINE LEARNING MODEL */}
        <div
          style={{
            transform: `scale(${step3Spring})`,
            width: "100%",
            backgroundColor: COLORS.bgCard,
            border: `1.5px solid ${COLORS.borderCard}`,
            borderRadius: 24,
            padding: "20px 32px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
          }}
        >
          <div style={{display: "flex", alignItems: "center", gap: 20}}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 16,
                backgroundColor: "rgba(124, 77, 255, 0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 28,
              }}
            >
              🧠
            </div>
            <div>
              <div style={{fontFamily: FONT_HEADLINE, fontSize: 28, color: COLORS.white}}>
                3. NEURAL NETWORK / ML
              </div>
              <div style={{fontFamily: FONT_BODY, fontSize: 18, color: COLORS.textMuted}}>
                Penyesuaian bobot (weights) & optimasi model
              </div>
            </div>
          </div>
          <div
            style={{
              fontFamily: FONT_CODE,
              fontSize: 18,
              color: COLORS.purple,
              backgroundColor: "rgba(124, 77, 255, 0.15)",
              padding: "6px 14px",
              borderRadius: 12,
            }}
          >
            LEARNING
          </div>
        </div>

        {/* CONNECTOR 3 */}
        <div style={{display: "flex", alignItems: "center", gap: 8, height: 20}}>
          <span style={{color: COLORS.green, fontSize: 22}}>↓</span>
          <span style={{fontFamily: FONT_CODE, fontSize: 15, color: COLORS.green}}>
            Inference
          </span>
        </div>

        {/* STEP 4: PREDICTION / OUTPUT */}
        <div
          style={{
            transform: `scale(${step4Spring})`,
            width: "100%",
            backgroundColor: "rgba(0, 230, 118, 0.12)",
            border: `1.5px solid ${COLORS.green}`,
            borderRadius: 24,
            padding: "20px 32px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            boxShadow: "0 10px 30px rgba(0, 230, 118, 0.2)",
          }}
        >
          <div style={{display: "flex", alignItems: "center", gap: 20}}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 16,
                backgroundColor: "rgba(0, 230, 118, 0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 28,
              }}
            >
              🎯
            </div>
            <div>
              <div style={{fontFamily: FONT_HEADLINE, fontSize: 28, color: COLORS.green}}>
                4. PREDICTION OUTPUT
              </div>
              <div style={{fontFamily: FONT_BODY, fontSize: 18, color: COLORS.white}}>
                Hasil analisis cerdas & keputusan model AI
              </div>
            </div>
          </div>
          <div
            style={{
              fontFamily: FONT_CODE,
              fontSize: 18,
              color: COLORS.green,
              fontWeight: 700,
              backgroundColor: "rgba(0, 230, 118, 0.2)",
              padding: "6px 14px",
              borderRadius: 12,
            }}
          >
            RESULT
          </div>
        </div>
      </div>

      <SubtitleBar
        text={sub.text}
        highlightWords={sub.words}
        subText="02 • HUBUNGAN PYTHON & SISTEM AI"
      />
    </div>
  );
};
