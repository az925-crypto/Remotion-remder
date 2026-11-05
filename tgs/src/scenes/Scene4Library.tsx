import React from "react";
import {useCurrentFrame, interpolate, spring, useVideoConfig} from "remotion";
import {Background} from "../components/Background";
import {SubtitleBar} from "../components/SubtitleBar";
import {TechHeader} from "../components/TechHeader";
import {PythonIcon} from "../components/PythonIcon";
import {COLORS} from "../theme";
import {FONT_HEADLINE, FONT_BODY, FONT_CODE} from "../fonts";

export const Scene4Library: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Entrance springs
  const tfSpring = spring({frame: frame - 20, fps, config: {damping: 12}});
  const torchSpring = spring({frame: frame - 90, fps, config: {damping: 12}});
  const sklearnSpring = spring({frame: frame - 160, fps, config: {damping: 12}});

  // Convergence to ecosystem center in final phase (frame 280+)
  const convergeProgress = interpolate(frame, [280, 350], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const getSub = () => {
    if (frame < 140) {
      return {
        text: "Alasan kedua adalah ekosistem library yang sangat besar. Pengembang tak harus buat dari nol...",
        words: ["ekosistem library", "dari nol"],
      };
    } else if (frame < 320) {
      return {
        text: "Ada TensorFlow dan PyTorch untuk Deep Learning, serta Scikit-learn untuk Machine Learning.",
        words: ["TensorFlow", "PyTorch", "Deep Learning", "Scikit-learn", "Machine Learning"],
      };
    } else {
      return {
        text: "Semua terintegrasi dalam satu kesatuan: Python AI Ecosystem yang tak tertandingi.",
        words: ["Python AI Ecosystem"],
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
      <TechHeader stepText="04 • ALASAN 2: ECOSYSTEM" />

      <div
        style={{
          width: 920,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 20,
          marginTop: -60,
        }}
      >
        <div style={{textAlign: "center", marginBottom: 6}}>
          <div
            style={{
              display: "inline-block",
              backgroundColor: "rgba(0, 229, 255, 0.15)",
              border: `1px solid ${COLORS.cyan}`,
              color: COLORS.cyan,
              fontFamily: FONT_CODE,
              fontSize: 20,
              padding: "6px 16px",
              borderRadius: 20,
              marginBottom: 8,
              fontWeight: 700,
            }}
          >
            KEUNGGULAN #2
          </div>
          <h1
            style={{
              fontFamily: FONT_HEADLINE,
              fontSize: 46,
              color: COLORS.white,
              margin: 0,
            }}
          >
            LIBRARY AI SIAP PAKAI
          </h1>
        </div>

        {/* 1. TensorFlow Card */}
        <div
          style={{
            transform: `scale(${tfSpring})`,
            width: "100%",
            backgroundColor: COLORS.bgCard,
            border: `1.5px solid #FF6F00`,
            borderRadius: 24,
            padding: "20px 30px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            boxShadow: "0 12px 30px rgba(255, 111, 0, 0.15)",
          }}
        >
          <div style={{display: "flex", alignItems: "center", gap: 18}}>
            <div
              style={{
                width: 60,
                height: 60,
                borderRadius: 16,
                backgroundColor: "rgba(255, 111, 0, 0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 30,
              }}
            >
              🟧
            </div>
            <div>
              <div style={{fontFamily: FONT_HEADLINE, fontSize: 30, color: "#FFA000"}}>
                TensorFlow
              </div>
              <div style={{fontFamily: FONT_BODY, fontSize: 18, color: COLORS.textMuted}}>
                Neural Network & Enterprise AI Production
              </div>
            </div>
          </div>
          <div
            style={{
              fontFamily: FONT_CODE,
              fontSize: 16,
              color: "#FFA000",
              backgroundColor: "rgba(255, 111, 0, 0.15)",
              padding: "6px 14px",
              borderRadius: 12,
              fontWeight: 700,
            }}
          >
            DEEP LEARNING
          </div>
        </div>

        {/* 2. PyTorch Card */}
        <div
          style={{
            transform: `scale(${torchSpring})`,
            width: "100%",
            backgroundColor: COLORS.bgCard,
            border: `1.5px solid #EE4C2C`,
            borderRadius: 24,
            padding: "20px 30px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            boxShadow: "0 12px 30px rgba(238, 76, 44, 0.15)",
          }}
        >
          <div style={{display: "flex", alignItems: "center", gap: 18}}>
            <div
              style={{
                width: 60,
                height: 60,
                borderRadius: 16,
                backgroundColor: "rgba(238, 76, 44, 0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 30,
              }}
            >
              🔥
            </div>
            <div>
              <div style={{fontFamily: FONT_HEADLINE, fontSize: 30, color: "#FF6E40"}}>
                PyTorch
              </div>
              <div style={{fontFamily: FONT_BODY, fontSize: 18, color: COLORS.textMuted}}>
                Dynamic Tensors & Academic AI Research
              </div>
            </div>
          </div>
          <div
            style={{
              fontFamily: FONT_CODE,
              fontSize: 16,
              color: "#FF6E40",
              backgroundColor: "rgba(238, 76, 44, 0.15)",
              padding: "6px 14px",
              borderRadius: 12,
              fontWeight: 700,
            }}
          >
            ML & DEEP LEARNING
          </div>
        </div>

        {/* 3. Scikit-learn Card */}
        <div
          style={{
            transform: `scale(${sklearnSpring})`,
            width: "100%",
            backgroundColor: COLORS.bgCard,
            border: `1.5px solid #3499CD`,
            borderRadius: 24,
            padding: "20px 30px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            boxShadow: "0 12px 30px rgba(52, 153, 205, 0.15)",
          }}
        >
          <div style={{display: "flex", alignItems: "center", gap: 18}}>
            <div
              style={{
                width: 60,
                height: 60,
                borderRadius: 16,
                backgroundColor: "rgba(52, 153, 205, 0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 30,
              }}
            >
              📐
            </div>
            <div>
              <div style={{fontFamily: FONT_HEADLINE, fontSize: 30, color: "#00E5FF"}}>
                Scikit-learn
              </div>
              <div style={{fontFamily: FONT_BODY, fontSize: 18, color: COLORS.textMuted}}>
                Klasifikasi, Regresi, & Klastering Klasik
              </div>
            </div>
          </div>
          <div
            style={{
              fontFamily: FONT_CODE,
              fontSize: 16,
              color: "#00E5FF",
              backgroundColor: "rgba(52, 153, 205, 0.15)",
              padding: "6px 14px",
              borderRadius: 12,
              fontWeight: 700,
            }}
          >
            MACHINE LEARNING
          </div>
        </div>

        {/* Central Converged Badge */}
        {frame >= 280 && (
          <div
            style={{
              marginTop: 12,
              opacity: convergeProgress,
              transform: `scale(${0.9 + 0.1 * convergeProgress})`,
              width: "100%",
              backgroundColor: "rgba(10, 20, 50, 0.95)",
              border: `2px solid ${COLORS.yellow}`,
              borderRadius: 24,
              padding: "20px 32px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 20,
              boxShadow: `0 0 35px rgba(255, 214, 0, 0.35)`,
            }}
          >
            <PythonIcon size={48} />
            <div style={{fontFamily: FONT_HEADLINE, fontSize: 28, color: COLORS.yellow}}>
              PYTHON ECOSYSTEM INTEGRATION
            </div>
          </div>
        )}
      </div>

      <SubtitleBar
        text={sub.text}
        highlightWords={sub.words}
        subText="04 • STANDAR INDUSTRI & RISET"
      />
    </div>
  );
};
