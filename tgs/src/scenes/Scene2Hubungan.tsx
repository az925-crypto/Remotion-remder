import React from "react";
import {useCurrentFrame, interpolate, spring, useVideoConfig} from "remotion";
import {Background} from "../components/Background";
import {Header} from "../components/Header";
import {SubtitleBar} from "../components/SubtitleBar";
import {PythonIcon} from "../components/PythonIcon";
import {COLORS} from "../theme";
import {FONT_HEADLINE, FONT_CODE, FONT_BODY} from "../fonts";

export const Scene2Hubungan: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Phase 1 (0-165f): Python & Fondasi AI
  // Phase 2 (165-270f): Olah Data & Training ML Model
  // Phase 3 (270-375f): Aplikasi Berbasis Kecerdasan Buatan (Output Prediksi)

  const s1Spring = spring({frame, fps, config: {damping: 10, mass: 0.6}});
  const s2Spring = spring({frame: frame - 60, fps, config: {damping: 10, mass: 0.6}});
  const s3Spring = spring({frame: frame - 165, fps, config: {damping: 10, mass: 0.6}});
  const s4Spring = spring({frame: frame - 270, fps, config: {damping: 10, mass: 0.6}});

  // Animated data flow dots (flowing along Y)
  const flowDot = (frame * 10) % 90;

  const getSub = () => {
    if (frame < 165) {
      return {
        text: "Python adalah bahasa pemrograman yang banyak digunakan untuk membangun berbagai sistem AI...",
        words: ["Python", "bahasa pemrograman", "sistem AI"],
        sub: "HUBUNGAN PYTHON & ARTIFICIAL INTELLIGENCE",
      };
    } else if (frame < 270) {
      return {
        text: "Mulai dari mengolah data, melatih model Machine Learning...",
        words: ["mengolah data", "Machine Learning"],
        sub: "PROSES PELATIHAN MODEL",
      };
    } else {
      return {
        text: "Hingga mengembangkan aplikasi berbasis kecerdasan buatan.",
        words: ["kecerdasan buatan", "aplikasi"],
        sub: "DEPLOYMENT & PREDIKSI AKHIR",
      };
    }
  };

  const currentSub = getSub();

  return (
    <div style={{position: "relative", width: "100%", height: "100%", overflow: "hidden"}}>
      <Background decorIndex={2} />

      <Header
        category="02 • HUBUNGAN PYTHON & AI"
        line1="ARSITEKTUR KERJA AI"
        line2="Dari Data Mentah Jadi Keputusan"
        tag="PIPELINE SYSTEM"
      />

      {/* Main Pipeline Display */}
      <div
        style={{
          position: "absolute",
          top: 320,
          left: 60,
          right: 60,
          height: 1020,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 16,
        }}
      >
        {/* STEP 1: RAW DATA */}
        <div
          style={{
            transform: `scale(${s1Spring})`,
            width: "100%",
            backgroundColor: COLORS.card,
            border: `2px solid ${COLORS.stroke}`,
            borderRadius: 22,
            padding: "20px 28px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{display: "flex", alignItems: "center", gap: 18}}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 16,
                backgroundColor: COLORS.card2,
                border: `2px solid ${COLORS.cyan}`,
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
                1. INPUT DATASET
              </div>
              <div style={{fontFamily: FONT_BODY, fontSize: 18, color: COLORS.muted}}>
                Data tabel, gambar, teks, suara
              </div>
            </div>
          </div>
          <div
            style={{
              backgroundColor: COLORS.card2,
              color: COLORS.cyan,
              fontFamily: FONT_CODE,
              fontSize: 16,
              padding: "6px 14px",
              borderRadius: 10,
              fontWeight: 700,
            }}
          >
            RAW DATA
          </div>
        </div>

        {/* Animated Connector 1 */}
        <div style={{display: "flex", alignItems: "center", gap: 8, height: 28}}>
          <div style={{width: 3, height: 28, backgroundColor: COLORS.stroke, position: "relative"}}>
            <div
              style={{
                position: "absolute",
                top: `${flowDot % 28}px`,
                left: -3,
                width: 9,
                height: 9,
                borderRadius: "50%",
                backgroundColor: COLORS.cyan,
              }}
            />
          </div>
        </div>

        {/* STEP 2: PYTHON ENGINE */}
        <div
          style={{
            transform: `scale(${s2Spring})`,
            width: "100%",
            backgroundColor: COLORS.card,
            border: `3px solid ${COLORS.yellow}`,
            borderRadius: 22,
            padding: "20px 28px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{display: "flex", alignItems: "center", gap: 18}}>
            <PythonIcon size={56} />
            <div>
              <div style={{fontFamily: FONT_HEADLINE, fontSize: 28, color: COLORS.yellow}}>
                2. PYTHON ENGINE
              </div>
              <div style={{fontFamily: FONT_BODY, fontSize: 18, color: COLORS.white}}>
                Preprocessing & rekayasa fitur
              </div>
            </div>
          </div>
          <div
            style={{
              backgroundColor: COLORS.yellow,
              color: COLORS.ink,
              fontFamily: FONT_CODE,
              fontSize: 16,
              padding: "6px 14px",
              borderRadius: 10,
              fontWeight: 800,
            }}
          >
            CORE SYSTEM
          </div>
        </div>

        {/* Animated Connector 2 */}
        <div style={{display: "flex", alignItems: "center", gap: 8, height: 28}}>
          <div style={{width: 3, height: 28, backgroundColor: COLORS.stroke, position: "relative"}}>
            <div
              style={{
                position: "absolute",
                top: `${flowDot % 28}px`,
                left: -3,
                width: 9,
                height: 9,
                borderRadius: "50%",
                backgroundColor: COLORS.yellow,
              }}
            />
          </div>
        </div>

        {/* STEP 3: ML NEURAL NETWORK */}
        <div
          style={{
            transform: `scale(${s3Spring})`,
            width: "100%",
            backgroundColor: COLORS.card,
            border: `2px solid ${frame >= 165 ? COLORS.purple : COLORS.stroke}`,
            borderRadius: 22,
            padding: "20px 28px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{display: "flex", alignItems: "center", gap: 18}}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 16,
                backgroundColor: COLORS.card2,
                border: `2px solid ${COLORS.purple}`,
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
                3. MODEL TRAINING (ML)
              </div>
              <div style={{fontFamily: FONT_BODY, fontSize: 18, color: COLORS.muted}}>
                Neural network belajar dari pola data
              </div>
            </div>
          </div>
          <div
            style={{
              backgroundColor: COLORS.card2,
              color: COLORS.purple,
              fontFamily: FONT_CODE,
              fontSize: 16,
              padding: "6px 14px",
              borderRadius: 10,
              fontWeight: 700,
            }}
          >
            LEARNING
          </div>
        </div>

        {/* Animated Connector 3 */}
        <div style={{display: "flex", alignItems: "center", gap: 8, height: 28}}>
          <div style={{width: 3, height: 28, backgroundColor: COLORS.stroke, position: "relative"}}>
            <div
              style={{
                position: "absolute",
                top: `${flowDot % 28}px`,
                left: -3,
                width: 9,
                height: 9,
                borderRadius: "50%",
                backgroundColor: COLORS.lime,
              }}
            />
          </div>
        </div>

        {/* STEP 4: PREDICTION OUTPUT */}
        <div
          style={{
            transform: `scale(${s4Spring})`,
            width: "100%",
            backgroundColor: COLORS.card,
            border: `3px solid ${frame >= 270 ? COLORS.lime : COLORS.stroke}`,
            borderRadius: 22,
            padding: "20px 28px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{display: "flex", alignItems: "center", gap: 18}}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 16,
                backgroundColor: COLORS.card2,
                border: `2px solid ${COLORS.lime}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 28,
              }}
            >
              🎯
            </div>
            <div>
              <div style={{fontFamily: FONT_HEADLINE, fontSize: 28, color: COLORS.lime}}>
                4. PREDIKSI AKHIR (AI)
              </div>
              <div style={{fontFamily: FONT_BODY, fontSize: 18, color: COLORS.white}}>
                Keputusan cerdas & aksi otomatis
              </div>
            </div>
          </div>
          <div
            style={{
              backgroundColor: COLORS.lime,
              color: COLORS.ink,
              fontFamily: FONT_CODE,
              fontSize: 16,
              padding: "6px 14px",
              borderRadius: 10,
              fontWeight: 800,
            }}
          >
            OUTPUT
          </div>
        </div>
      </div>

      <SubtitleBar
        text={currentSub.text}
        highlightWords={currentSub.words}
        subLabel={currentSub.sub}
      />
    </div>
  );
};
