import React from "react";
import {interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";
import {FONT_BODY, FONT_CODE, FONT_HEADLINE} from "../fonts";
import {PythonIcon} from "./PythonIcon";

export const Illustrations: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Helper for animated entrance/exit
  const getCardSpring = (startFrame: number, durationFrames: number) => {
    const age = frame - startFrame;
    if (age < 0 || age > durationFrames) return {visible: false, progress: 0, opacity: 0};

    const enter = spring({
      frame: age,
      fps,
      config: {damping: 14, stiffness: 120},
    });

    const exitProgress = interpolate(
      age,
      [durationFrames - 15, durationFrames],
      [1, 0],
      {extrapolateLeft: "clamp", extrapolateRight: "clamp"}
    );

    return {
      visible: true,
      progress: enter * exitProgress,
      opacity: Math.min(enter, exitProgress),
    };
  };

  // Card 1: Intro Python Logo & Setup (0 - 450 frames)
  const introAnim = getCardSpring(30, 420);

  // Card 2: Directory Setup Card (480 - 900 frames)
  const dirAnim = getCardSpring(480, 420);

  // Card 3: File nano kalkulator.py (930 - 1500 frames)
  const fileAnim = getCardSpring(930, 570);

  // Card 4: Type Conversion float() (1650 - 2400 frames)
  const floatAnim = getCardSpring(1650, 750);

  // Card 5: Operators (+, -, *, /) (2450 - 4100 frames)
  const opAnim = getCardSpring(2450, 1650);

  // Card 6: If-Elif-Else Branching Logic (4200 - 6600 frames)
  const ifAnim = getCardSpring(4200, 2400);

  // Card 7: Equality vs Assignment == vs = (4600 - 5800 frames)
  const eqAnim = getCardSpring(4600, 1200);

  // Card 8: Testing Terminal Run (8580 - 10000 frames)
  const testAnim = getCardSpring(8580, 1420);

  // Card 9: Textual TUI Modern Framework (10050 - 11100 frames)
  const textualAnim = getCardSpring(10050, 1050);

  // Card 10: Outro Card (11000 - 11387 frames)
  const outroAnim = getCardSpring(11000, 387);

  // Subtle floating oscillation
  const floatY = Math.sin(frame / 20) * 6;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex: 40,
      }}
    >
      {/* 1. INTRO BADGE CARD (LEFT SIDE) */}
      {introAnim.visible && (
        <div
          style={{
            position: "absolute",
            left: 20,
            top: 240 + floatY,
            width: 175,
            background: "rgba(15, 23, 42, 0.90)",
            border: "1.5px solid #38BDF8",
            borderRadius: 20,
            padding: "16px 14px",
            boxShadow: "0 12px 30px rgba(0, 0, 0, 0.6), 0 0 20px rgba(56, 189, 248, 0.25)",
            backdropFilter: "blur(12px)",
            opacity: introAnim.opacity,
            transform: `scale(${introAnim.progress})`,
            textAlign: "center",
          }}
        >
          <div style={{display: "flex", justifyContent: "center", marginBottom: 10}}>
            <PythonIcon size={52} glow />
          </div>
          <div
            style={{
              fontFamily: FONT_HEADLINE,
              fontSize: 14,
              color: "#FFFFFF",
              marginBottom: 4,
            }}
          >
            PYTHON 3
          </div>
          <div
            style={{
              fontFamily: FONT_CODE,
              fontSize: 11,
              color: "#38BDF8",
              fontWeight: 700,
            }}
          >
            TERMUX LINUX
          </div>
        </div>
      )}

      {/* 2. DIRECTORY CARD (LEFT SIDE) */}
      {dirAnim.visible && (
        <div
          style={{
            position: "absolute",
            left: 20,
            top: 280 + floatY,
            width: 175,
            background: "rgba(15, 23, 42, 0.92)",
            border: "1.5px solid #FACC15",
            borderRadius: 20,
            padding: "16px 14px",
            boxShadow: "0 12px 30px rgba(0, 0, 0, 0.6), 0 0 20px rgba(250, 204, 21, 0.25)",
            backdropFilter: "blur(12px)",
            opacity: dirAnim.opacity,
            transform: `scale(${dirAnim.progress})`,
          }}
        >
          <div style={{fontSize: 28, textAlign: "center", marginBottom: 6}}>📁</div>
          <div
            style={{
              fontFamily: FONT_CODE,
              fontSize: 12,
              fontWeight: 700,
              color: "#FACC15",
              textAlign: "center",
              marginBottom: 6,
            }}
          >
            mkdir / cd
          </div>
          <div
            style={{
              fontFamily: FONT_BODY,
              fontSize: 11,
              color: "#E2E8F0",
              textAlign: "center",
              lineHeight: 1.3,
            }}
          >
            Membuat folder kerja Informatika
          </div>
        </div>
      )}

      {/* 3. NANO EDITOR CARD (RIGHT SIDE) */}
      {fileAnim.visible && (
        <div
          style={{
            position: "absolute",
            right: 20,
            top: 280 + floatY,
            width: 175,
            background: "rgba(15, 23, 42, 0.92)",
            border: "1.5px solid #38BDF8",
            borderRadius: 20,
            padding: "16px 14px",
            boxShadow: "0 12px 30px rgba(0, 0, 0, 0.6), 0 0 20px rgba(56, 189, 248, 0.25)",
            backdropFilter: "blur(12px)",
            opacity: fileAnim.opacity,
            transform: `scale(${fileAnim.progress})`,
          }}
        >
          <div style={{fontSize: 28, textAlign: "center", marginBottom: 6}}>📝</div>
          <div
            style={{
              fontFamily: FONT_CODE,
              fontSize: 11,
              fontWeight: 700,
              color: "#38BDF8",
              textAlign: "center",
              marginBottom: 4,
            }}
          >
            kalkulator.py
          </div>
          <div
            style={{
              fontFamily: FONT_BODY,
              fontSize: 11,
              color: "#94A3B8",
              textAlign: "center",
            }}
          >
            Editor Teks Nano
          </div>
        </div>
      )}

      {/* 4. FLOAT CONVERSION CARD (LEFT SIDE) */}
      {floatAnim.visible && (
        <div
          style={{
            position: "absolute",
            left: 20,
            top: 280 + floatY,
            width: 175,
            background: "rgba(15, 23, 42, 0.92)",
            border: "1.5px solid #A78BFA",
            borderRadius: 20,
            padding: "16px 14px",
            boxShadow: "0 12px 30px rgba(0, 0, 0, 0.6), 0 0 20px rgba(167, 139, 250, 0.25)",
            backdropFilter: "blur(12px)",
            opacity: floatAnim.opacity,
            transform: `scale(${floatAnim.progress})`,
          }}
        >
          <div style={{fontSize: 26, textAlign: "center", marginBottom: 6}}>🔢</div>
          <div
            style={{
              fontFamily: FONT_CODE,
              fontSize: 12,
              fontWeight: 700,
              color: "#A78BFA",
              textAlign: "center",
              marginBottom: 6,
            }}
          >
            float(input())
          </div>
          <div
            style={{
              fontFamily: FONT_BODY,
              fontSize: 11,
              color: "#E2E8F0",
              textAlign: "center",
              lineHeight: 1.3,
            }}
          >
            Mengonversi teks input menjadi bilangan riil / pecahan
          </div>
        </div>
      )}

      {/* 5. ARITHMETIC OPERATORS (RIGHT SIDE) */}
      {opAnim.visible && (
        <div
          style={{
            position: "absolute",
            right: 20,
            top: 260 + floatY,
            width: 175,
            background: "rgba(15, 23, 42, 0.92)",
            border: "1.5px solid #34D399",
            borderRadius: 20,
            padding: "16px 14px",
            boxShadow: "0 12px 30px rgba(0, 0, 0, 0.6), 0 0 20px rgba(52, 211, 153, 0.25)",
            backdropFilter: "blur(12px)",
            opacity: opAnim.opacity,
            transform: `scale(${opAnim.progress})`,
          }}
        >
          <div
            style={{
              fontFamily: FONT_HEADLINE,
              fontSize: 13,
              color: "#34D399",
              textAlign: "center",
              marginBottom: 10,
            }}
          >
            OPERATOR
          </div>
          <div style={{display: "flex", flexDirection: "column", gap: 6}}>
            <div
              style={{
                background: "rgba(52, 211, 153, 0.15)",
                padding: "4px 8px",
                borderRadius: 8,
                display: "flex",
                justifyContent: "space-between",
                fontFamily: FONT_CODE,
                fontSize: 12,
                color: "#FFFFFF",
              }}
            >
              <span>+</span>
              <span style={{color: "#34D399"}}>Tambah</span>
            </div>
            <div
              style={{
                background: "rgba(52, 211, 153, 0.15)",
                padding: "4px 8px",
                borderRadius: 8,
                display: "flex",
                justifyContent: "space-between",
                fontFamily: FONT_CODE,
                fontSize: 12,
                color: "#FFFFFF",
              }}
            >
              <span>-</span>
              <span style={{color: "#34D399"}}>Kurang</span>
            </div>
            <div
              style={{
                background: "rgba(52, 211, 153, 0.15)",
                padding: "4px 8px",
                borderRadius: 8,
                display: "flex",
                justifyContent: "space-between",
                fontFamily: FONT_CODE,
                fontSize: 12,
                color: "#FFFFFF",
              }}
            >
              <span>*</span>
              <span style={{color: "#FACC15"}}>Kali</span>
            </div>
            <div
              style={{
                background: "rgba(52, 211, 153, 0.15)",
                padding: "4px 8px",
                borderRadius: 8,
                display: "flex",
                justifyContent: "space-between",
                fontFamily: FONT_CODE,
                fontSize: 12,
                color: "#FFFFFF",
              }}
            >
              <span>/</span>
              <span style={{color: "#38BDF8"}}>Bagi</span>
            </div>
          </div>
        </div>
      )}

      {/* 6. IF - ELIF - ELSE LOGIC FLOW (LEFT SIDE) */}
      {ifAnim.visible && (
        <div
          style={{
            position: "absolute",
            left: 20,
            top: 260 + floatY,
            width: 175,
            background: "rgba(15, 23, 42, 0.92)",
            border: "1.5px solid #FB923C",
            borderRadius: 20,
            padding: "16px 14px",
            boxShadow: "0 12px 30px rgba(0, 0, 0, 0.6), 0 0 20px rgba(251, 146, 60, 0.25)",
            backdropFilter: "blur(12px)",
            opacity: ifAnim.opacity,
            transform: `scale(${ifAnim.progress})`,
          }}
        >
          <div
            style={{
              fontFamily: FONT_HEADLINE,
              fontSize: 12,
              color: "#FB923C",
              textAlign: "center",
              marginBottom: 8,
            }}
          >
            PERCABANGAN
          </div>
          <div
            style={{
              fontFamily: FONT_CODE,
              fontSize: 11,
              color: "#F8FAFC",
              lineHeight: 1.6,
            }}
          >
            <div style={{color: "#FB923C", fontWeight: 700}}>if == '+':</div>
            <div style={{color: "#38BDF8", fontWeight: 700}}>elif == '-':</div>
            <div style={{color: "#FACC15", fontWeight: 700}}>elif == '*':</div>
            <div style={{color: "#34D399", fontWeight: 700}}>elif == '/':</div>
            <div style={{color: "#F43F5E", fontWeight: 700}}>else: error</div>
          </div>
        </div>
      )}

      {/* 7. EQUALITY CHECK BADGE (RIGHT SIDE) */}
      {eqAnim.visible && (
        <div
          style={{
            position: "absolute",
            right: 20,
            top: 480 + floatY,
            width: 175,
            background: "rgba(15, 23, 42, 0.92)",
            border: "1.5px solid #F43F5E",
            borderRadius: 20,
            padding: "14px 12px",
            boxShadow: "0 12px 30px rgba(0, 0, 0, 0.6), 0 0 20px rgba(244, 63, 94, 0.25)",
            backdropFilter: "blur(12px)",
            opacity: eqAnim.opacity,
            transform: `scale(${eqAnim.progress})`,
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontFamily: FONT_CODE,
              fontSize: 15,
              fontWeight: 800,
              color: "#F43F5E",
              marginBottom: 4,
            }}
          >
            == vs =
          </div>
          <div
            style={{
              fontFamily: FONT_BODY,
              fontSize: 10,
              color: "#CBD5E1",
              lineHeight: 1.3,
            }}
          >
            <strong style={{color: "#38BDF8"}}>==</strong> membandingkan
            <br />
            <strong style={{color: "#FACC15"}}>=</strong> memasukkan nilai
          </div>
        </div>
      )}

      {/* 8. TERMINAL EXECUTION & TEST CARDS (LEFT & RIGHT) */}
      {testAnim.visible && (
        <>
          <div
            style={{
              position: "absolute",
              left: 20,
              top: 260 + floatY,
              width: 175,
              background: "rgba(15, 23, 42, 0.92)",
              border: "1.5px solid #60A5FA",
              borderRadius: 20,
              padding: "16px 14px",
              boxShadow: "0 12px 30px rgba(0, 0, 0, 0.6), 0 0 20px rgba(96, 165, 250, 0.25)",
              backdropFilter: "blur(12px)",
              opacity: testAnim.opacity,
              transform: `scale(${testAnim.progress})`,
            }}
          >
            <div style={{fontSize: 26, textAlign: "center", marginBottom: 4}}>▶️</div>
            <div
              style={{
                fontFamily: FONT_CODE,
                fontSize: 11,
                fontWeight: 700,
                color: "#60A5FA",
                textAlign: "center",
                marginBottom: 6,
              }}
            >
              python kalkulator.py
            </div>
            <div
              style={{
                fontFamily: FONT_BODY,
                fontSize: 11,
                color: "#4ADE80",
                textAlign: "center",
                fontWeight: 600,
              }}
            >
              Eksekusi Terminal Sukses!
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              right: 20,
              top: 260 + floatY,
              width: 175,
              background: "rgba(15, 23, 42, 0.92)",
              border: "1.5px solid #4ADE80",
              borderRadius: 20,
              padding: "16px 14px",
              boxShadow: "0 12px 30px rgba(0, 0, 0, 0.6), 0 0 20px rgba(74, 222, 128, 0.25)",
              backdropFilter: "blur(12px)",
              opacity: testAnim.opacity,
              transform: `scale(${testAnim.progress})`,
            }}
          >
            <div
              style={{
                fontFamily: FONT_HEADLINE,
                fontSize: 13,
                color: "#4ADE80",
                textAlign: "center",
                marginBottom: 8,
              }}
            >
              HASIL UJI
            </div>
            <div style={{display: "flex", flexDirection: "column", gap: 6}}>
              <div
                style={{
                  background: "rgba(74, 222, 128, 0.15)",
                  padding: "6px",
                  borderRadius: 8,
                  fontFamily: FONT_CODE,
                  fontSize: 12,
                  color: "#FFFFFF",
                  textAlign: "center",
                }}
              >
                2 + 5 = <strong>7.0</strong> ✅
              </div>
              <div
                style={{
                  background: "rgba(74, 222, 128, 0.15)",
                  padding: "6px",
                  borderRadius: 8,
                  fontFamily: FONT_CODE,
                  fontSize: 12,
                  color: "#FFFFFF",
                  textAlign: "center",
                }}
              >
                3 * 4 = <strong>12.0</strong> ✅
              </div>
            </div>
          </div>
        </>
      )}

      {/* 9. TEXTUAL TUI UPGRADE (LEFT & RIGHT) */}
      {textualAnim.visible && (
        <>
          <div
            style={{
              position: "absolute",
              left: 20,
              top: 250 + floatY,
              width: 175,
              background: "rgba(15, 23, 42, 0.92)",
              border: "1.5px solid #F43F5E",
              borderRadius: 20,
              padding: "16px 14px",
              boxShadow: "0 12px 30px rgba(0, 0, 0, 0.6), 0 0 25px rgba(244, 63, 94, 0.3)",
              backdropFilter: "blur(12px)",
              opacity: textualAnim.opacity,
              transform: `scale(${textualAnim.progress})`,
              textAlign: "center",
            }}
          >
            <div style={{fontSize: 30, marginBottom: 4}}>✨</div>
            <div
              style={{
                fontFamily: FONT_HEADLINE,
                fontSize: 13,
                color: "#F43F5E",
                marginBottom: 6,
              }}
            >
              TEXTUAL TUI
            </div>
            <div
              style={{
                fontFamily: FONT_BODY,
                fontSize: 11,
                color: "#E2E8F0",
                lineHeight: 1.3,
              }}
            >
              Terminal User Interface dengan Python
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              right: 20,
              top: 250 + floatY,
              width: 175,
              background: "rgba(15, 23, 42, 0.92)",
              border: "1.5px solid #38BDF8",
              borderRadius: 20,
              padding: "16px 14px",
              boxShadow: "0 12px 30px rgba(0, 0, 0, 0.6), 0 0 25px rgba(56, 189, 248, 0.3)",
              backdropFilter: "blur(12px)",
              opacity: textualAnim.opacity,
              transform: `scale(${textualAnim.progress})`,
              textAlign: "center",
            }}
          >
            <div style={{fontSize: 28, marginBottom: 4}}>📱</div>
            <div
              style={{
                fontFamily: FONT_CODE,
                fontSize: 12,
                fontWeight: 700,
                color: "#38BDF8",
                marginBottom: 6,
              }}
            >
              KEYPAD TUI
            </div>
            <div
              style={{
                fontFamily: FONT_BODY,
                fontSize: 11,
                color: "#CBD5E1",
                lineHeight: 1.3,
              }}
            >
              Tombol angka & operator responsif di Termux
            </div>
          </div>
        </>
      )}

      {/* 10. OUTRO CARD */}
      {outroAnim.visible && (
        <div
          style={{
            position: "absolute",
            left: 50,
            right: 50,
            top: 200,
            background: "rgba(10, 15, 30, 0.95)",
            border: "2px solid #38BDF8",
            borderRadius: 28,
            padding: "36px 30px",
            boxShadow: "0 20px 60px rgba(0, 0, 0, 0.9), 0 0 40px rgba(56, 189, 248, 0.4)",
            backdropFilter: "blur(20px)",
            textAlign: "center",
            opacity: outroAnim.opacity,
            transform: `scale(${outroAnim.progress})`,
            zIndex: 100,
          }}
        >
          <div style={{display: "flex", justifyContent: "center", marginBottom: 16}}>
            <PythonIcon size={72} glow />
          </div>
          <div
            style={{
              fontFamily: FONT_HEADLINE,
              fontSize: 32,
              color: "#FFFFFF",
              marginBottom: 10,
              letterSpacing: 0.5,
            }}
          >
            TERIMA KASIH!
          </div>
          <div
            style={{
              fontFamily: FONT_BODY,
              fontSize: 20,
              color: "#38BDF8",
              fontWeight: 700,
              marginBottom: 8,
            }}
          >
            Muhammad Azzam Alfarisy
          </div>
          <div
            style={{
              display: "inline-block",
              background: "rgba(56, 189, 248, 0.2)",
              border: "1px solid #38BDF8",
              borderRadius: 999,
              padding: "6px 20px",
              fontFamily: FONT_CODE,
              fontSize: 15,
              fontWeight: 700,
              color: "#F8FAFC",
            }}
          >
            Kelas 12 P 1 B • Tugas Informatika
          </div>
        </div>
      )}
    </div>
  );
};
