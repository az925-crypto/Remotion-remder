import React from "react";
import {useCurrentFrame, interpolate, spring, useVideoConfig} from "remotion";
import {Background} from "../components/Background";
import {SubtitleBar} from "../components/SubtitleBar";
import {TechHeader} from "../components/TechHeader";
import {PythonIcon} from "../components/PythonIcon";
import {COLORS} from "../theme";
import {FONT_HEADLINE, FONT_BODY, FONT_CODE} from "../fonts";

export const Scene6Performance: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Pulse animation for GPU compute
  const gpuPulse = 0.6 + 0.4 * Math.sin(frame * 0.2);

  const getSub = () => {
    if (frame < 260) {
      return {
        text: "Tapi ada satu fakta penting: Python tidak selalu menjadi bahasa tercepat...",
        words: ["fakta penting", "tidak selalu tercepat"],
      };
    } else if (frame < 520) {
      return {
        text: "Komputasi matriks berat sebenarnya dieksekusi oleh C, C++, CUDA, dan GPU berkecepatan tinggi.",
        words: ["C, C++", "CUDA", "GPU", "berkecepatan tinggi"],
      };
    } else {
      return {
        text: "Python berperan sebagai perekat (Glue Code) yang memudahkan kita mengontrol semuanya.",
        words: ["Glue Code", "mengontrol semuanya"],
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
      <TechHeader stepText="06 • KECEPATAN & ARSITEKTUR" />

      <div
        style={{
          width: 920,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
          marginTop: -60,
        }}
      >
        <div style={{textAlign: "center"}}>
          <div
            style={{
              display: "inline-block",
              backgroundColor: "rgba(255, 109, 0, 0.15)",
              border: `1px solid ${COLORS.orange}`,
              color: COLORS.orange,
              fontFamily: FONT_CODE,
              fontSize: 20,
              padding: "6px 16px",
              borderRadius: 20,
              marginBottom: 10,
              fontWeight: 700,
            }}
          >
            FAKTA TEKNIS PENTING
          </div>
          <h1
            style={{
              fontFamily: FONT_HEADLINE,
              fontSize: 44,
              color: COLORS.white,
              margin: 0,
            }}
          >
            PYTHON SEBAGAI GLUE CODE
          </h1>
        </div>

        {/* 4-Tier Architecture Diagram */}
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 16,
          }}
        >
          {/* LEVEL 1: PYTHON LAYER */}
          <div
            style={{
              width: "100%",
              backgroundColor: "rgba(48, 105, 152, 0.35)",
              border: `2px solid ${COLORS.yellow}`,
              borderRadius: 20,
              padding: "18px 28px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              boxShadow: "0 8px 24px rgba(255, 214, 0, 0.2)",
            }}
          >
            <div style={{display: "flex", alignItems: "center", gap: 16}}>
              <PythonIcon size={44} />
              <div>
                <div style={{fontFamily: FONT_HEADLINE, fontSize: 24, color: COLORS.yellow}}>
                  PYTHON (PENGENDALI TINGKAT TINGGI)
                </div>
                <div style={{fontFamily: FONT_BODY, fontSize: 18, color: COLORS.white}}>
                  User code, model definitions, & orchestrator API
                </div>
              </div>
            </div>
            <div style={{fontFamily: FONT_CODE, fontSize: 18, color: COLORS.yellow, fontWeight: 700}}>
              EASY & INTUITIVE
            </div>
          </div>

          {/* ARROW */}
          <div style={{color: COLORS.cyan, fontSize: 24}}>↓ Instruksi API</div>

          {/* LEVEL 2: LIBRARY / FRAMEWORK */}
          <div
            style={{
              width: "100%",
              backgroundColor: COLORS.bgCard,
              border: `1.5px solid ${COLORS.borderCard}`,
              borderRadius: 20,
              padding: "18px 28px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{display: "flex", alignItems: "center", gap: 16}}>
              <span style={{fontSize: 32}}>⚡</span>
              <div>
                <div style={{fontFamily: FONT_HEADLINE, fontSize: 24, color: COLORS.white}}>
                  FRAMEWORK / C++ BINDINGS
                </div>
                <div style={{fontFamily: FONT_BODY, fontSize: 18, color: COLORS.textMuted}}>
                  PyTorch Core, TensorFlow C++ Engine, Pybind11
                </div>
              </div>
            </div>
            <div style={{fontFamily: FONT_CODE, fontSize: 18, color: COLORS.cyan, fontWeight: 700}}>
              BINDING LAYER
            </div>
          </div>

          {/* ARROW */}
          <div style={{color: COLORS.cyan, fontSize: 24}}>↓ Kompilasi Komputasi</div>

          {/* LEVEL 3: OPTIMIZED C/C++ COMPUTATION */}
          <div
            style={{
              width: "100%",
              backgroundColor: COLORS.bgCard,
              border: `1.5px solid ${COLORS.borderCard}`,
              borderRadius: 20,
              padding: "18px 28px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{display: "flex", alignItems: "center", gap: 16}}>
              <span style={{fontSize: 32}}>⚙️</span>
              <div>
                <div style={{fontFamily: FONT_HEADLINE, fontSize: 24, color: COLORS.white}}>
                  OPTIMIZED LOW-LEVEL BACKEND
                </div>
                <div style={{fontFamily: FONT_BODY, fontSize: 18, color: COLORS.textMuted}}>
                  BLAS, LAPACK, OpenMP, SIMD Vectorization
                </div>
              </div>
            </div>
            <div style={{fontFamily: FONT_CODE, fontSize: 18, color: COLORS.blue, fontWeight: 700}}>
              C / C++ KERNEL
            </div>
          </div>

          {/* ARROW */}
          <div style={{color: COLORS.green, fontSize: 24}}>↓ Hardware Acceleration</div>

          {/* LEVEL 4: HARDWARE ACCELERATION (GPU/CUDA/TPU) */}
          <div
            style={{
              width: "100%",
              backgroundColor: "rgba(0, 230, 118, 0.15)",
              border: `2px solid ${COLORS.green}`,
              borderRadius: 20,
              padding: "20px 28px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              boxShadow: `0 0 30px rgba(0, 230, 118, ${gpuPulse * 0.4})`,
            }}
          >
            <div style={{display: "flex", alignItems: "center", gap: 16}}>
              <span style={{fontSize: 36}}>🚀</span>
              <div>
                <div style={{fontFamily: FONT_HEADLINE, fontSize: 24, color: COLORS.green}}>
                  HARDWARE ACCELERATION: GPU & TPU
                </div>
                <div style={{fontFamily: FONT_BODY, fontSize: 18, color: COLORS.white}}>
                  NVIDIA CUDA Cores & Tensor Cores Processing
                </div>
              </div>
            </div>
            <div style={{fontFamily: FONT_CODE, fontSize: 20, color: COLORS.green, fontWeight: 700}}>
              MAX PERFORMANCE
            </div>
          </div>
        </div>
      </div>

      <SubtitleBar
        text={sub.text}
        highlightWords={sub.words}
        subText="06 • PERFORMA & ARSITEKTUR KOMPUTASI"
      />
    </div>
  );
};
