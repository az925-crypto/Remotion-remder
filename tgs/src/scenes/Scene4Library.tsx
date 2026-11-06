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

  const phase = frame < 65 ? 1 : frame < 245 ? 2 : 3;

  // Server rack spring
  const serverSpring = spring({
    frame,
    fps,
    config: {damping: 11, mass: 0.6},
  });

  // Database spring
  const dbSpring = spring({
    frame: frame - 65,
    fps,
    config: {damping: 11, mass: 0.6},
  });

  // Query response spring
  const querySpring = spring({
    frame: frame - 245,
    fps,
    config: {damping: 10, mass: 0.7},
  });

  // Server CPU compute pulse
  const cpuPulse = Math.sin(frame * 0.2) * 0.5 + 0.5;

  // Moving data flow between Server and Database
  const dataFlowProgress = interpolate(frame % 30, [0, 30], [0, 1]);
  const dataFlowY = interpolate(dataFlowProgress, [0, 1], [0, 40]);

  const getSub = () => {
    if (phase === 1) {
      return {
        text: "Server menerima permintaan tersebut.",
        words: ["Server menerima permintaan"],
        label: "TAHAP 3 • SERVER PENERIMA",
      };
    } else if (phase === 2) {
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
          gap: 20,
          marginTop: 20,
        }}
      >
        {/* Tier 1: Web Server Rack & Backend Engine */}
        <div
          style={{
            transform: `scale(${serverSpring})`,
            width: "100%",
            backgroundColor: "rgba(10, 15, 38, 0.95)",
            border: `2px solid ${phase >= 2 ? COLORS.cyan : COLORS.stroke}`,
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
                  width: 50,
                  height: 50,
                  borderRadius: 12,
                  backgroundColor: COLORS.cyan,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: FONT_HEADLINE,
                  fontSize: 22,
                  color: COLORS.ink,
                  fontWeight: 900,
                }}
              >
                SRV
              </div>
              <div style={{display: "flex", flexDirection: "column", gap: 2}}>
                <span style={{fontFamily: FONT_HEADLINE, fontSize: 22, color: COLORS.white}}>
                  APPLICATION SERVER (BACKEND)
                </span>
                <span style={{fontFamily: FONT_CODE, fontSize: 13, color: COLORS.muted}}>
                  Node.js / Python / Go • Router, Middleware, & Business Logic
                </span>
              </div>
            </div>

            {/* Status indicator */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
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
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  backgroundColor: COLORS.cyan,
                  opacity: 0.4 + 0.6 * cpuPulse,
                }}
              />
              <span>Processing Request</span>
            </div>
          </div>

          {/* Backend Controller Code Snippet */}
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
            <span style={{color: COLORS.cyan}}>const</span> user = <span style={{color: COLORS.cyan}}>await</span> db.query(<span style={{color: COLORS.yellow}}>'SELECT * FROM users WHERE id = ?'</span>, [session.userId]);
          </div>
        </div>

        {/* Animated Connector Arrow between Server and Database */}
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
            <circle cx="12" cy={dataFlowY} r="4" fill={COLORS.yellow} />
          </svg>
        </div>

        {/* Tier 2: Relational Database (Cylinder / SQL Engine) */}
        <div
          style={{
            transform: `scale(${dbSpring})`,
            width: "100%",
            backgroundColor: "rgba(10, 15, 38, 0.95)",
            border: `2px solid ${phase === 3 ? COLORS.yellow : COLORS.stroke}`,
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
                  width: 50,
                  height: 50,
                  borderRadius: 12,
                  backgroundColor: COLORS.yellow,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: FONT_HEADLINE,
                  fontSize: 22,
                  color: COLORS.ink,
                  fontWeight: 900,
                }}
              >
                SQL
              </div>
              <div style={{display: "flex", flexDirection: "column", gap: 2}}>
                <span style={{fontFamily: FONT_HEADLINE, fontSize: 22, color: COLORS.white}}>
                  DATABASE REPOSITORY
                </span>
                <span style={{fontFamily: FONT_CODE, fontSize: 13, color: COLORS.muted}}>
                  PostgreSQL / MySQL • Data Persisten, Akun Pengguna, & Riwayat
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
              💾 Data Storage
            </div>
          </div>

          {/* Database Table Query Result Simulator */}
          {frame >= 245 ? (
            <div
              style={{
                transform: `scale(${querySpring})`,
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
                  ROW FOUND
                </span>
                <span style={{fontFamily: FONT_CODE, fontSize: 14, color: COLORS.white}}>
                  User: Angga Dwi Arjuna | Role: Siswa 12P1B | Status: Active
                </span>
              </div>
              <span style={{fontFamily: FONT_CODE, fontSize: 12, color: COLORS.lime, fontWeight: 700}}>
                Query Time: 0.8ms
              </span>
            </div>
          ) : (
            <div
              style={{
                backgroundColor: "rgba(0, 0, 0, 0.3)",
                borderRadius: 12,
                padding: "12px 18px",
                fontFamily: FONT_CODE,
                fontSize: 13,
                color: COLORS.muted,
              }}
            >
              Menunggu query SQL dari controller server...
            </div>
          )}
        </div>

        {/* Bottom Banner: Preparing HTTP Response */}
        <div
          style={{
            width: "100%",
            backgroundColor: "#0B102B",
            border: `2px solid ${phase === 3 ? COLORS.lime : COLORS.stroke}`,
            borderRadius: 16,
            padding: "14px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span style={{fontFamily: FONT_CODE, fontSize: 13, color: COLORS.white, fontWeight: 700}}>
            STATUS: Data siap dibundel menjadi payload balasan (HTTP Response)
          </span>
          <span style={{fontFamily: FONT_CODE, fontSize: 12, color: COLORS.lime, fontWeight: 700}}>
            HTTP 200 OK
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
