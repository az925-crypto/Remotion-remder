import React from "react";
import {useCurrentFrame, interpolate, spring, useVideoConfig} from "remotion";
import {Background} from "../components/Background";
import {Header} from "../components/Header";
import {SubtitleBar} from "../components/SubtitleBar";
import {PythonIcon} from "../components/PythonIcon";
import {COLORS, backOut} from "../theme";
import {FONT_HEADLINE, FONT_CODE, FONT_BODY} from "../fonts";

export const Scene0Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Phase 1 (0-95f): Salam Pembuka
  // Phase 2 (95-215f): Identitas Siswa Azzam Alfarisy Kelas 12P1B
  // Phase 3 (215-354f): Pengenalan Topik Besar Python & AI

  // Spring physics for Phase 1
  const salamScale = spring({frame, fps, config: {damping: 10, mass: 0.7}});

  // Spring physics for Phase 2
  const idScale = spring({frame: frame - 95, fps, config: {damping: 10, mass: 0.7}});
  const idTiltX = interpolate(frame, [95, 140, 215], [15, 0, -5], {extrapolateRight: "clamp"});
  const idTiltY = interpolate(frame, [95, 140, 215], [-12, 0, 8], {extrapolateRight: "clamp"});

  // Spring physics for Phase 3
  const topicScale = spring({frame: frame - 215, fps, config: {damping: 11, mass: 0.8}});
  const iconOrbit = frame * 2.5;

  // Subtitle synchronization
  const getSub = () => {
    if (frame < 95) {
      return {
        text: "Assalamualaikum warahmatullahi wabarakatuh.",
        words: ["Assalamualaikum"],
        sub: "SALAM PEMBUKA",
      };
    } else if (frame < 215) {
      return {
        text: "Ini tugas Azzam Alfarisy, kelas 12P1B.",
        words: ["Azzam Alfarisy", "12P1B"],
        sub: "IDENTITAS SISWA • TUGAS MANDIRI",
      };
    } else {
      return {
        text: "Kenapa Python menjadi bahasa favorit dalam pengembangan Artificial Intelligence?",
        words: ["Python", "Artificial Intelligence"],
        sub: "TOPIK PEMBELAJARAN INFORMATIKA",
      };
    }
  };

  const currentSub = getSub();

  return (
    <div style={{position: "relative", width: "100%", height: "100%", overflow: "hidden"}}>
      <Background decorIndex={0} />

      <Header
        category="INFORMATIKA KELAS XII • PEMBELAJARAN AI"
        line1="TUGAS MANDIRI SISWA"
        line2="Kurikulum Merdeka 2026"
        tag="INTRO IDENTITAS"
      />

      {/* Main Center Stage */}
      <div
        style={{
          position: "absolute",
          top: 340,
          left: 60,
          right: 60,
          height: 1000,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          perspective: 1200,
        }}
      >
        {/* PHASE 1: SALAM GREETING */}
        {frame < 95 && (
          <div
            style={{
              transform: `scale(${salamScale})`,
              backgroundColor: COLORS.card,
              border: `3px solid ${COLORS.stroke}`,
              borderRadius: 32,
              padding: "60px 40px",
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 24,
              width: "100%",
            }}
          >
            <div
              style={{
                width: 90,
                height: 90,
                borderRadius: 24,
                backgroundColor: COLORS.card2,
                border: `2px solid ${COLORS.lime}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 44,
              }}
            >
              👋
            </div>

            <div
              style={{
                fontFamily: FONT_CODE,
                fontSize: 24,
                color: COLORS.lime,
                fontWeight: 700,
                letterSpacing: "0.1em",
              }}
            >
              PEMBUKAAN VIDEO
            </div>

            <h1
              style={{
                fontFamily: FONT_HEADLINE,
                fontSize: 44,
                color: COLORS.white,
                lineHeight: 1.3,
                margin: 0,
              }}
            >
              Assalamualaikum
              <br />
              <span style={{color: COLORS.lime}}>Warahmatullahi Wabarakatuh</span>
            </h1>
          </div>
        )}

        {/* PHASE 2: STUDENT ID CARD AZZAM ALFARISY 12P1B */}
        {frame >= 95 && frame < 215 && (
          <div
            style={{
              transform: `scale(${idScale}) rotateX(${idTiltX}deg) rotateY(${idTiltY}deg)`,
              backgroundColor: COLORS.card,
              border: `3px solid ${COLORS.lime}`,
              borderRadius: 36,
              padding: "50px 40px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              width: "100%",
              position: "relative",
            }}
          >
            {/* Top Badge */}
            <div
              style={{
                backgroundColor: COLORS.lime,
                color: COLORS.ink,
                fontFamily: FONT_CODE,
                fontSize: 20,
                fontWeight: 800,
                padding: "8px 24px",
                borderRadius: 14,
                letterSpacing: "0.1em",
                marginBottom: 32,
              }}
            >
              KARTU IDENTITAS TUGAS
            </div>

            {/* Student Avatar Icon */}
            <div
              style={{
                width: 130,
                height: 130,
                borderRadius: "50%",
                backgroundColor: COLORS.blue,
                border: `4px solid ${COLORS.white}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 64,
                marginBottom: 24,
              }}
            >
              👨‍💻
            </div>

            <h1
              style={{
                fontFamily: FONT_HEADLINE,
                fontSize: 54,
                color: COLORS.white,
                margin: "0 0 10px 0",
                textAlign: "center",
                textTransform: "uppercase",
              }}
            >
              Azzam Alfarisy
            </h1>

            <div
              style={{
                fontFamily: FONT_CODE,
                fontSize: 34,
                color: COLORS.lime,
                fontWeight: 700,
                letterSpacing: "0.12em",
                backgroundColor: COLORS.card2,
                border: `2px solid ${COLORS.stroke}`,
                padding: "10px 30px",
                borderRadius: 18,
                marginBottom: 28,
              }}
            >
              KELAS 12P1B
            </div>

            {/* Metadata Grid */}
            <div
              style={{
                width: "100%",
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 16,
                borderTop: `2px solid ${COLORS.stroke}`,
                paddingTop: 24,
              }}
            >
              <div style={{backgroundColor: COLORS.card2, padding: "16px", borderRadius: 16, textAlign: "center"}}>
                <div style={{fontFamily: FONT_CODE, fontSize: 16, color: COLORS.muted}}>MAPEL</div>
                <div style={{fontFamily: FONT_HEADLINE, fontSize: 24, color: COLORS.white}}>INFORMATIKA</div>
              </div>
              <div style={{backgroundColor: COLORS.card2, padding: "16px", borderRadius: 16, textAlign: "center"}}>
                <div style={{fontFamily: FONT_CODE, fontSize: 16, color: COLORS.muted}}>STATUS</div>
                <div style={{fontFamily: FONT_HEADLINE, fontSize: 24, color: COLORS.green}}>TERVERIFIKASI ✓</div>
              </div>
            </div>
          </div>
        )}

        {/* PHASE 3: MAIN TOPIC INTRODUCTION */}
        {frame >= 215 && (
          <div
            style={{
              transform: `scale(${topicScale})`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              width: "100%",
              gap: 28,
            }}
          >
            {/* Rotating Orbit Icon */}
            <div style={{position: "relative", width: 160, height: 160, display: "flex", alignItems: "center", justifyContent: "center"}}>
              <div
                style={{
                  position: "absolute",
                  width: 180,
                  height: 180,
                  borderRadius: "50%",
                  border: `3px dashed ${COLORS.lime}`,
                  transform: `rotate(${iconOrbit}deg)`,
                }}
              />
              <PythonIcon size={120} />
            </div>

            <div
              style={{
                backgroundColor: COLORS.card2,
                border: `2px solid ${COLORS.stroke}`,
                padding: "8px 24px",
                borderRadius: 16,
                fontFamily: FONT_CODE,
                fontSize: 22,
                color: COLORS.yellow,
                fontWeight: 700,
              }}
            >
              PERTANYAAN UTAMA VIDEO
            </div>

            <div
              style={{
                backgroundColor: COLORS.card,
                border: `3px solid ${COLORS.stroke}`,
                borderRadius: 32,
                padding: "40px 32px",
                textAlign: "center",
              }}
            >
              <h1
                style={{
                  fontFamily: FONT_HEADLINE,
                  fontSize: 44,
                  lineHeight: 1.25,
                  color: COLORS.white,
                  margin: 0,
                }}
              >
                KENAPA <span style={{color: COLORS.yellow}}>PYTHON</span> MENJADI BAHASA FAVORIT DALAM PENGEMBANGAN <span style={{color: COLORS.lime}}>AI?</span>
              </h1>
            </div>
          </div>
        )}
      </div>

      <SubtitleBar
        text={currentSub.text}
        highlightWords={currentSub.words}
        subLabel={currentSub.sub}
      />
    </div>
  );
};
