import React from "react";
import {useCurrentFrame, interpolate, spring, useVideoConfig} from "remotion";
import {Background} from "../components/Background";
import {SubtitleBar} from "../components/SubtitleBar";
import {Header} from "../components/Header";
import {COLORS} from "../theme";
import {FONT_HEADLINE, FONT_BODY, FONT_CODE} from "../fonts";

export const Scene4Library: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // VO Timestamps:
  // Phase 1 (0 - 65f): "Server menerima permintaan tersebut."
  // Phase 2 (65 - 245f): "Di sini, server menjalankan logika aplikasi backend dan mengambil data yang diperlukan dari database."
  // Phase 3 (245 - 430f): "Misalnya, saat kamu membuka halaman profil, server mengambil data spesifik akunmu dari database."

  // Stage entrance spring
  const stageSpring = spring({
    frame,
    fps,
    config: {damping: 14, mass: 0.7},
  });

  // Database spring
  const dbSpring = spring({
    frame: frame - 65,
    fps,
    config: {damping: 12, mass: 0.7},
  });

  // Query result reveal spring (frame 245+)
  const resultSpring = spring({
    frame: frame - 245,
    fps,
    config: {damping: 12, mass: 0.6},
  });
  const resultOpacity = interpolate(frame, [245, 260], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Continuous smooth downward data packet flow without sudden jump
  const packetY = ((frame * 1.5) % 60);

  // Calm organic idle float
  const idleY = Math.sin(frame * 0.04) * 4;

  const getSub = () => {
    if (frame < 65) {
      return {
        text: "Server menerima permintaan tersebut.",
        words: ["Server menerima permintaan"],
        label: "TAHAP 3 • SERVER PENERIMA",
      };
    } else if (frame < 245) {
      return {
        text: "Di sini, server menjalankan logika aplikasi backend dan mengambil data yang diperlukan dari database.",
        words: ["logika aplikasi backend", "database", "mengambil data"],
        label: "PEMROSESAN BACKEND",
      };
    } else {
      return {
        text: "Misalnya, saat kamu membuka halaman profil, server mengambil data spesifik akunmu dari database.",
        words: ["halaman profil", "data spesifik akunmu", "database"],
        label: "QUERY SPESIFIK PENGGUNA",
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
      <Background decorSeed={4} />

      <Header
        category="SCENE 04 • PEMROSESAN SERVER"
        line1="LOGIKA BACKEND & DATABASE"
        line2="MENGOLAH INFORMASI PENGGUNA"
        tag="SERVER & SQL"
      />

      <div
        style={{
          width: 960,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 16,
          marginTop: 10,
          transform: `scale(${stageSpring}) translateY(${idleY}px)`,
        }}
      >
        {/* Tier 1: Web Server Rack (Backend Application) */}
        <div
          style={{
            width: "100%",
            backgroundColor: "rgba(10, 15, 38, 0.95)",
            border: `2px solid ${COLORS.cyan}`,
            borderRadius: 20,
            padding: "20px 28px",
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
            <div style={{display: "flex", alignItems: "center", gap: 14}}>
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 12,
                  backgroundColor: COLORS.cyan,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: FONT_HEADLINE,
                  fontSize: 20,
                  color: COLORS.ink,
                  fontWeight: 900,
                }}
              >
                SRV
              </div>
              <div style={{display: "flex", flexDirection: "column", gap: 2}}>
                <span style={{fontFamily: FONT_HEADLINE, fontSize: 20, color: COLORS.white}}>
                  APPLICATION SERVER (BACKEND ENGINE)
                </span>
                <span style={{fontFamily: FONT_CODE, fontSize: 13, color: COLORS.muted}}>
                  Menjalankan Routing, Autentikasi Sesi, & Business Logic
                </span>
              </div>
            </div>

            <div
              style={{
                backgroundColor: "rgba(0, 229, 255, 0.15)",
                border: `1px solid ${COLORS.cyan}`,
                padding: "6px 14px",
                borderRadius: 20,
                fontFamily: FONT_CODE,
                fontSize: 12,
                color: COLORS.cyan,
                fontWeight: 700,
              }}
            >
              ● Online • Load: 14%
            </div>
          </div>

          {/* Controller Logic Code Simulator */}
          <div
            style={{
              backgroundColor: COLORS.codeBg,
              borderRadius: 10,
              padding: "12px 18px",
              fontFamily: FONT_CODE,
              fontSize: 13,
              color: COLORS.white,
              border: `1px solid ${COLORS.stroke}`,
            }}
          >
            <span style={{color: COLORS.cyan}}>const</span> user = <span style={{color: COLORS.cyan}}>await</span> db.query(<span style={{color: COLORS.yellow}}>'SELECT * FROM users WHERE username = ?'</span>, ['angga_arjuna']);
          </div>
        </div>

        {/* Data Bus Connection with Moving Packet */}
        <div
          style={{
            height: 36,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
          }}
        >
          <svg width="24" height="36" viewBox="0 0 24 36">
            <line x1="12" y1="0" x2="12" y2="36" stroke={COLORS.stroke} strokeWidth="2" strokeDasharray="3 3" />
            <circle cx="12" cy={packetY % 36} r="4" fill={COLORS.yellow} />
          </svg>
        </div>

        {/* Tier 2: Relational Database (SQL Repository) */}
        <div
          style={{
            transform: `scale(${dbSpring})`,
            width: "100%",
            backgroundColor: "rgba(10, 15, 38, 0.95)",
            border: `2px solid ${frame >= 245 ? COLORS.lime : COLORS.yellow}`,
            borderRadius: 20,
            padding: "20px 28px",
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
            <div style={{display: "flex", alignItems: "center", gap: 14}}>
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 12,
                  backgroundColor: COLORS.yellow,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: FONT_HEADLINE,
                  fontSize: 20,
                  color: COLORS.ink,
                  fontWeight: 900,
                }}
              >
                SQL
              </div>
              <div style={{display: "flex", flexDirection: "column", gap: 2}}>
                <span style={{fontFamily: FONT_HEADLINE, fontSize: 20, color: COLORS.white}}>
                  RELATIONAL DATABASE (POSTGRESQL)
                </span>
                <span style={{fontFamily: FONT_CODE, fontSize: 13, color: COLORS.muted}}>
                  Penyimpanan Data Persisten & Tabel Profil Pengguna
                </span>
              </div>
            </div>

            <div
              style={{
                backgroundColor: "rgba(255, 214, 0, 0.15)",
                border: `1px solid ${COLORS.yellow}`,
                borderRadius: 20,
                padding: "6px 14px",
                fontFamily: FONT_CODE,
                fontSize: 12,
                fontWeight: 800,
                color: COLORS.yellow,
              }}
            >
              💾 Disk Latency: 0.4ms
            </div>
          </div>

          {/* Table Row Result Box */}
          <div
            style={{
              transform: `scale(${resultSpring})`,
              opacity: resultOpacity,
              backgroundColor: "rgba(215, 255, 62, 0.08)",
              border: `1.5px solid ${COLORS.lime}`,
              borderRadius: 12,
              padding: "14px 18px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div style={{display: "flex", alignItems: "center", gap: 14}}>
              <span
                style={{
                  backgroundColor: COLORS.lime,
                  color: COLORS.ink,
                  fontFamily: FONT_CODE,
                  fontSize: 11,
                  fontWeight: 900,
                  padding: "3px 8px",
                  borderRadius: 4,
                }}
              >
                RECORD FOUND
              </span>
              <span style={{fontFamily: FONT_CODE, fontSize: 14, color: COLORS.white}}>
                Nama: Angga Dwi Arjuna | Kelas: 12P 1B | Role: Siswa
              </span>
            </div>
            <span style={{fontFamily: FONT_CODE, fontSize: 12, color: COLORS.lime, fontWeight: 700}}>
              ✓ Query Matched
            </span>
          </div>
        </div>

        {/* Bottom Status Banner */}
        <div
          style={{
            width: "100%",
            backgroundColor: "#0B102B",
            border: `2px solid ${COLORS.strokeActive}`,
            borderRadius: 16,
            padding: "14px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span style={{fontFamily: FONT_CODE, fontSize: 13, color: COLORS.white, fontWeight: 700}}>
            STATUS: Data siap dibundel menjadi response payload untuk client browser
          </span>
          <span style={{fontFamily: FONT_CODE, fontSize: 12, color: COLORS.lime, fontWeight: 700}}>
            Ready for Response ➔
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
