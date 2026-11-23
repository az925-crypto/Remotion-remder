import React, { useEffect, useMemo } from "react";
import {
  AbsoluteFill,
  Audio,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useGLTF } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";

/**
 * ============================================================================
 * UNREEL x PISANH — FULL 3D CINEMATIC REMOTION PROMO (1080x1920, 30fps, 71.5s)
 * ============================================================================
 * 100% Identical to the verified High-Poly Preview + `pisanh_highpoly.glb`!
 * - Scene 1: Aerial Night Neighborhood (12 neighbor houses, hero house, tiled
 *   roofs, roads, sidewalks, glowing streetlamps, trees, parked cars, starry sky)
 * - Scenes 2-5 & 16: Detailed Bedroom (wood floor, textured walls, shelf, books,
 *   poster, bed, headboard, blanket, pillow, nightstand, live digital clock
 *   02:47 -> 03:54 -> 04:20 -> 07:15 -> 22:15, golden hour volumetric god rays)
 * - Scenes 7-9: Detailed Classroom (wood floor, wainscot, framed chalkboard
 *   with math chalk writing, 5 student desks & notebooks, 3D pointing Teacher)
 * - Scenes 9-15 & 17-19: Live Procedural Unreel UI projected onto 3D Phone
 *   (Shield 4 toggles, FEED INTERCEPTED, Switch Tab 5s -> DMs, Counter 6->7,
 *    Insights 7-Day Bar Chart & Peak Urge Hour, Free Rp0, Pro Rp29,000 QRIS)
 * - 100% Deterministic via `useCurrentFrame()` (ZERO `useFrame()`).
 * ============================================================================
 */

export const TOTAL_FRAMES = 2145;

const SCENES = [
  { id: 1,  start: 0,    end: 132,  vo: "Sudah lewat jam dua pagi, tapi masih ada satu kamar yang belum tidur." },
  { id: 2,  start: 132,  end: 212,  vo: "Cuma lima menit lagi kok, pikir Pisanh." },
  { id: 3,  start: 212,  end: 339,  vo: "Satu video pendek malah berubah jadi lima puluh tanpa terasa." },
  { id: 4,  start: 339,  end: 453,  vo: "Sampai akhirnya matanya benar-benar menyerah." },
  { id: 5,  start: 453,  end: 512,  vo: "Lalu pagi datang terlalu cepat!" },
  { id: 6,  start: 512,  end: 599,  vo: "Dia lari keluar rumah, sudah telat berangkat sekolah." },
  { id: 7,  start: 599,  end: 708,  vo: "Di kelas, begadang semalam langsung menagih akibatnya." },
  { id: 8,  start: 708,  end: 777,  vo: "Dan gurunya jelas nggak tinggal diam." },
  { id: 9,  start: 777,  end: 887,  vo: "Pulang kelas, Pisanh nemu satu tautan yang nawarin jalan keluar." },
  { id: 10, start: 887,  end: 1025, vo: "Cuma APK dua megabyte, dan sudah terverifikasi bersih di VirusTotal." },
  { id: 11, start: 1025, end: 1159, vo: "Di dalam Unreel, dia langsung aktifin perlindungan untuk empat platform sekaligus." },
  { id: 12, start: 1159, end: 1271, vo: "Begitu buka feed Reels, Unreel langsung memblokirnya seketika." },
  { id: 13, start: 1271, end: 1394, vo: "Mau cek pesan? Switch Tab kasih lima detik buat langsung pindah ke DM." },
  { id: 14, start: 1394, end: 1507, vo: "Setiap distraksi yang dicegah langsung tercatat aman di perangkatnya." },
  { id: 15, start: 1507, end: 1643, vo: "Fitur Insights nunjukin persis jam berapa kebiasaan scroll paling memuncak." },
  { id: 16, start: 1643, end: 1765, vo: "Malam itu, Pisanh taruh HP lebih awal dan tidur tepat waktu." },
  { id: 17, start: 1765, end: 1855, vo: "Mulai gratis tanpa login, nggak perlu bikin akun." },
  { id: 18, start: 1855, end: 2024, vo: "Atau buka semua empat platform selamanya, cuma dua puluh sembilan ribu sekali bayar lewat QRIS." },
  { id: 19, start: 2024, end: 2145, vo: "Unreel. Keep the apps. Lose the feed." },
];

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const lerp = (a: number, b: number, t: number) => a + (b - a) * clamp01(t);
const ease = (t: number) => {
  const c = clamp01(t);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
};

// Deterministic PRNG for procedural textures (consistent across parallel Remotion workers)
function seededRand(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function makeProcTex(
  w: number,
  h: number,
  drawFn: (c: CanvasRenderingContext2D, w: number, h: number) => void,
  repX = 1,
  repY = 1
): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  drawFn(c.getContext("2d")!, w, h);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repX, repY);
  return t;
}

function roundRect(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}

// --- Live Procedural Unreel UI Canvas Renderer ---
function renderPhoneUI(ctx: CanvasRenderingContext2D, f: number) {
  const drawSilkBg = () => {
    const t = f * 0.03;
    ctx.fillStyle = "#04060C";
    ctx.fillRect(0, 0, 540, 1140);
    [
      [270 + Math.cos(t) * 110, 260 + Math.sin(t * 0.8) * 80, 260, "rgba(30,120,220,0.34)"],
      [160 + Math.sin(t * 0.7) * 90, 680 + Math.cos(t) * 100, 240, "rgba(14,165,233,0.26)"],
      [400 + Math.cos(t * 0.9) * 75, 920 + Math.sin(t * 0.6) * 75, 220, "rgba(37,99,235,0.25)"],
    ].forEach(([ox, oy, r, col]) => {
      const g = ctx.createRadialGradient(ox as number, oy as number, 10, ox as number, oy as number, r as number);
      g.addColorStop(0, col as string);
      g.addColorStop(1, "rgba(4,6,12,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 540, 1140);
    });
  };
  const drawGlassCard = (x: number, y: number, w: number, h: number, r = 28, hi = false) => {
    ctx.save();
    roundRect(ctx, x, y, w, h, r);
    ctx.fillStyle = hi ? "rgba(56,189,248,0.14)" : "rgba(255,255,255,0.055)";
    ctx.fill();
    ctx.lineWidth = hi ? 2.5 : 1.5;
    ctx.strokeStyle = hi ? "rgba(56,189,248,0.68)" : "rgba(255,255,255,0.14)";
    ctx.stroke();
    ctx.restore();
  };
  const drawBottomNav = (slideProg: number) => {
    drawGlassCard(76, 1018, 388, 76, 38, false);
    roundRect(ctx, 86 + slideProg * 184, 1026, 184, 60, 30);
    ctx.fillStyle = "rgba(56,189,248,0.22)";
    ctx.fill();
    ctx.strokeStyle = "rgba(56,189,248,0.72)";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.font = '700 22px sans-serif';
    ctx.textAlign = "center";
    ctx.fillStyle = slideProg < 0.5 ? "#ffffff" : "#94a3b8";
    ctx.fillText("Shield", 178, 1064);
    ctx.fillStyle = slideProg >= 0.5 ? "#ffffff" : "#94a3b8";
    ctx.fillText("Insights", 362, 1064);
    ctx.textAlign = "left";
  };
  const drawGenericFeed = (frameVal: number) => {
    const scrollOff = (frameVal * 14) % 1140;
    const grads = [
      ["#312e81", "#be185d"],
      ["#0f766e", "#1d4ed8"],
      ["#7c2d12", "#6d28d9"],
    ];
    for (let k = -1; k <= 1; k++) {
      const y0 = k * 1140 - scrollOff;
      const idx = Math.abs(Math.floor(frameVal / 38) + k) % grads.length;
      const g = ctx.createLinearGradient(0, y0, 540, y0 + 1140);
      g.addColorStop(0, grads[idx][0]);
      g.addColorStop(1, grads[idx][1]);
      ctx.fillStyle = g;
      ctx.fillRect(0, y0, 540, 1140);
      ctx.fillStyle = "rgba(255,255,255,0.12)";
      roundRect(ctx, 40, y0 + 200, 460, 620, 32);
      ctx.fill();
    }
    ctx.fillStyle = "rgba(255,255,255,0.88)";
    ctx.font = "700 24px sans-serif";
    ctx.fillText("Short Video Feed", 32, 72);
    [680, 770, 860].forEach((cy) => {
      ctx.beginPath();
      ctx.arc(478, cy, 24, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,255,255,0.28)";
      ctx.fill();
    });
    ctx.fillStyle = "rgba(0,0,0,0.68)";
    ctx.fillRect(0, 1040, 540, 100);
    ["Home", "Feed", "DMs", "Profile"].forEach((lbl, i) => {
      ctx.fillStyle = i === 1 ? "#ffffff" : "#94a3b8";
      ctx.font = "600 18px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(lbl, 68 + i * 135, 1096);
    });
    ctx.textAlign = "left";
  };

  if (f < 453) {
    drawGenericFeed(f);
  } else if (f >= 777 && f < 887) {
    drawSilkBg();
    ctx.fillStyle = "#94a3b8"; ctx.font = "600 20px sans-serif"; ctx.fillText("SHARED LINK", 40, 160);
    drawGlassCard(34, 195, 472, 340, 32, true);
    ctx.fillStyle = "#ffffff"; ctx.font = "700 46px sans-serif"; ctx.fillText("UNREEL", 68, 285);
    ctx.fillStyle = "#38bdf8"; ctx.font = "600 22px sans-serif"; ctx.fillText("Keep the apps. Lose the feed.", 68, 330);
    ctx.fillStyle = "#cbd5e1"; ctx.font = "500 20px sans-serif";
    ctx.fillText("Surgical short-form video blocker", 68, 380);
    ctx.fillText("for Android · Free Rp0", 68, 412);
    const tap = clamp01((f - 835) / 25);
    roundRect(ctx, 68, 448, 404, 62, 18); ctx.fillStyle = tap > 0.2 ? "#0284c7" : "#0ea5e9"; ctx.fill();
    ctx.fillStyle = "#ffffff"; ctx.font = "700 22px sans-serif"; ctx.textAlign = "center";
    ctx.fillText(tap > 0.5 ? "Opening Download..." : "Open Unreel Link →", 270, 487); ctx.textAlign = "left";
  } else if (f >= 887 && f < 1025) {
    drawSilkBg();
    const p = clamp01((f - 900) / 65);
    ctx.textAlign = "center";
    ctx.fillStyle = "#ffffff"; ctx.font = "700 48px sans-serif"; ctx.fillText("UNREEL", 270, 210);
    ctx.fillStyle = "#38bdf8"; ctx.font = "600 21px sans-serif"; ctx.fillText("v1.1.9 · Android Release", 270, 250);
    ctx.textAlign = "left";
    drawGlassCard(38, 310, 464, 340, 32, false);
    ctx.fillStyle = "#cbd5e1"; ctx.font = "600 22px sans-serif";
    ctx.fillText(p < 1 ? `Downloading APK... ${Math.round(p * 100)}%` : "Ready to Protect", 70, 378);
    roundRect(ctx, 70, 404, 400, 18, 9); ctx.fillStyle = "rgba(255,255,255,0.12)"; ctx.fill();
    roundRect(ctx, 70, 404, Math.max(18, 400 * p), 18, 9); ctx.fillStyle = "#38bdf8"; ctx.fill();
    drawGlassCard(70, 458, 188, 66, 18, true); drawGlassCard(272, 458, 198, 66, 18, true);
    ctx.textAlign = "center"; ctx.font = "700 20px sans-serif";
    ctx.fillStyle = "#ffffff"; ctx.fillText("~2 MB APK", 164, 498);
    ctx.fillStyle = "#4ade80"; ctx.fillText("VirusTotal 0/67", 371, 498);
    roundRect(ctx, 70, 552, 400, 68, 20); ctx.fillStyle = p >= 1 ? "#0ea5e9" : "rgba(255,255,255,0.1)"; ctx.fill();
    ctx.fillStyle = "#ffffff"; ctx.font = "700 24px sans-serif";
    ctx.fillText(p >= 1 ? "✓ Installed" : "Downloading...", 270, 595); ctx.textAlign = "left";
  } else if (f >= 1025 && f < 1159) {
    drawSilkBg();
    const local = f - 1025; const allOn = local > 72;
    ctx.fillStyle = "#ffffff"; ctx.font = "700 36px sans-serif"; ctx.fillText("UNREEL", 36, 98);
    drawGlassCard(340, 62, 164, 48, 24, allOn);
    ctx.fillStyle = allOn ? "#38bdf8" : "#94a3b8"; ctx.font = "700 18px sans-serif";
    ctx.textAlign = "center"; ctx.fillText(allOn ? "● ACTIVE" : "● PAUSED", 422, 93);
    drawGlassCard(32, 140, 476, 250, 30, false);
    ctx.fillStyle = "#ffffff"; ctx.font = "700 84px sans-serif"; ctx.fillText("6", 270, 242);
    ctx.fillStyle = "#cbd5e1"; ctx.font = "500 20px sans-serif"; ctx.fillText("Distractions blocked today", 270, 286);
    drawGlassCard(76, 314, 184, 48, 24, false); drawGlassCard(280, 314, 184, 48, 24, false);
    ctx.fillStyle = "#e2e8f0"; ctx.font = "600 18px sans-serif";
    ctx.fillText("~18m saved", 168, 344); ctx.fillText("0 day streak", 372, 344);
    ctx.textAlign = "left";
    ([
      ["YouTube Shorts", "Search & long videos stay open", 12],
      ["Instagram Reels & Explore", "DMs & Stories stay open", 30],
      ["TikTok Feed", "Inbox & Profile stay accessible", 48],
      ["Facebook Reels", "Groups & Marketplace stay open", 66],
    ] as [string, string, number][]).forEach(([name, sub, trig], idx) => {
      const y = 418 + idx * 144;
      const prog = clamp01((local - trig) / 14);
      drawGlassCard(32, y, 476, 124, 26, prog > 0.5);
      ctx.fillStyle = "#ffffff"; ctx.font = "700 23px sans-serif"; ctx.fillText(name, 58, y + 52);
      ctx.fillStyle = "#94a3b8"; ctx.font = "500 17px sans-serif"; ctx.fillText(sub, 58, y + 86);
      roundRect(ctx, 404, y + 40, 80, 44, 22); ctx.fillStyle = prog > 0.5 ? "#0ea5e9" : "rgba(255,255,255,0.16)"; ctx.fill();
      ctx.beginPath(); ctx.arc(426 + prog * 36, y + 62, 16, 0, Math.PI * 2); ctx.fillStyle = "#ffffff"; ctx.fill();
    });
    drawBottomNav(0);
  } else if (f >= 1159 && f < 1271) {
    const local = f - 1159;
    drawGenericFeed(local < 48 ? f : 1207);
    if (local >= 48) {
      const op = Math.min(1, (local - 48) / 8);
      ctx.fillStyle = `rgba(4,6,12,${0.86 * op})`; ctx.fillRect(0, 0, 540, 1140);
      ctx.save(); ctx.globalAlpha = op;
      drawGlassCard(40, 320, 460, 440, 34, true);
      ctx.textAlign = "center";
      ctx.fillStyle = "#38bdf8"; ctx.font = "700 20px sans-serif"; ctx.fillText("UNREEL SHIELD", 270, 396);
      ctx.fillStyle = "#ffffff"; ctx.font = "700 40px sans-serif"; ctx.fillText("FEED INTERCEPTED", 270, 465);
      ctx.fillStyle = "#cbd5e1"; ctx.font = "500 20px sans-serif";
      ctx.fillText("Short-form feed blocked.", 270, 518); ctx.fillText("Your DMs & Search stay open.", 270, 550);
      roundRect(ctx, 88, 624, 364, 72, 22); ctx.fillStyle = "rgba(56,189,248,0.25)"; ctx.fill();
      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = "#ffffff"; ctx.font = "700 22px sans-serif"; ctx.fillText("Switch Tab (5s)", 270, 668);
      ctx.restore(); ctx.textAlign = "left";
    }
  } else if (f >= 1271 && f < 1394) {
    const local = f - 1271;
    if (local < 35) {
      drawSilkBg(); drawGlassCard(40, 320, 460, 440, 34, true); ctx.textAlign = "center";
      ctx.fillStyle = "#ffffff"; ctx.font = "700 40px sans-serif"; ctx.fillText("FEED INTERCEPTED", 270, 465);
      roundRect(ctx, 88, 624, 364, 72, 22); ctx.fillStyle = local > 15 ? "#0284c7" : "rgba(56,189,248,0.28)"; ctx.fill();
      ctx.fillStyle = "#ffffff"; ctx.font = "700 22px sans-serif"; ctx.fillText("Switch Tab (5s)", 270, 668); ctx.textAlign = "left";
    } else {
      ctx.fillStyle = "#0b1120"; ctx.fillRect(0, 0, 540, 1140);
      ctx.fillStyle = "#ffffff"; ctx.font = "700 30px sans-serif"; ctx.fillText("Direct Messages", 36, 94);
      drawGlassCard(348, 56, 156, 46, 23, true); ctx.fillStyle = "#38bdf8"; ctx.font = "700 18px sans-serif";
      ctx.textAlign = "center"; ctx.fillText("Grace: 5s", 426, 86); ctx.textAlign = "left";
      [
        ["Study Group", "Notes for tomorrow are ready!", "2m"],
        ["Alex", "See you at school early!", "14m"],
        ["Class Rep", "Homework due at 08:00 AM", "1h"],
        ["Mom", "Don't stay up too late!", "3h"],
      ].forEach(([who, msg, tm], i) => {
        const y = 148 + i * 136; drawGlassCard(28, y, 484, 116, 24, i === 0);
        ctx.beginPath(); ctx.arc(82, y + 58, 28, 0, Math.PI * 2); ctx.fillStyle = i === 0 ? "#0ea5e9" : "#334155"; ctx.fill();
        ctx.fillStyle = "#ffffff"; ctx.font = "700 22px sans-serif"; ctx.fillText(who, 128, y + 48);
        ctx.fillStyle = "#94a3b8"; ctx.font = "500 18px sans-serif"; ctx.fillText(msg, 128, y + 82);
        ctx.fillStyle = "#64748b"; ctx.font = "600 16px sans-serif"; ctx.fillText(tm, 462, y + 48);
      });
    }
  } else if (f >= 1394 && f < 1507) {
    drawSilkBg(); const bumped = (f - 1394) > 34;
    ctx.fillStyle = "#ffffff"; ctx.font = "700 36px sans-serif"; ctx.fillText("UNREEL", 36, 98);
    drawGlassCard(340, 62, 164, 48, 24, true); ctx.fillStyle = "#38bdf8"; ctx.font = "700 18px sans-serif";
    ctx.textAlign = "center"; ctx.fillText("● ACTIVE", 422, 93);
    drawGlassCard(32, 160, 476, 320, 32, bumped);
    ctx.fillStyle = "#ffffff"; ctx.font = "700 124px sans-serif"; ctx.fillText(bumped ? "7" : "6", 270, 312);
    ctx.fillStyle = "#cbd5e1"; ctx.font = "600 22px sans-serif"; ctx.fillText("Distractions blocked today", 270, 366);
    drawGlassCard(66, 404, 196, 52, 26, bumped); drawGlassCard(278, 404, 196, 52, 26, bumped);
    ctx.fillStyle = "#ffffff"; ctx.font = "600 19px sans-serif";
    ctx.fillText(bumped ? "~21m saved" : "~18m saved", 164, 437); ctx.fillText(bumped ? "1 day streak" : "0 day streak", 376, 437);
    ctx.textAlign = "left"; drawBottomNav(0);
  } else if (f >= 1507 && f < 1643) {
    drawSilkBg(); const local = f - 1507; const navSlide = clamp01(local / 18); const barGrow = clamp01((local - 12) / 36);
    ctx.fillStyle = "#ffffff"; ctx.font = "700 36px sans-serif"; ctx.fillText("INSIGHTS", 36, 98);
    drawGlassCard(32, 138, 476, 360, 30, false);
    ctx.fillStyle = "#94a3b8"; ctx.font = "500 19px sans-serif"; ctx.fillText("Last 7 days", 62, 184);
    ctx.fillStyle = "#ffffff"; ctx.font = "700 32px sans-serif"; ctx.fillText("7 blocked", 62, 228);
    ctx.fillStyle = "#38bdf8"; ctx.font = "600 20px sans-serif"; ctx.fillText("~21m saved", 362, 224);
    const days = ["Tue", "Wed", "Thu", "Fri", "Sat", "Sun", "Mon"];
    const vals = [0.06, 0.06, 0.06, 0.06, 0.06, 0.14, 0.92];
    days.forEach((d, i) => {
      const bx = 66 + i * 62; const bh = Math.max(12, vals[i] * 170 * barGrow);
      const g = ctx.createLinearGradient(0, 430 - bh, 0, 430);
      g.addColorStop(0, i === 6 ? "#38bdf8" : "#334155"); g.addColorStop(1, i === 6 ? "#2563eb" : "#1e293b");
      ctx.fillStyle = g; roundRect(ctx, bx, 430 - bh, 34, bh, 12); ctx.fill();
      ctx.fillStyle = i === 6 ? "#ffffff" : "#64748b"; ctx.font = "600 16px sans-serif";
      ctx.textAlign = "center"; ctx.fillText(d, bx + 17, 466);
    });
    ctx.textAlign = "left";
    drawGlassCard(32, 522, 228, 176, 28, false); drawGlassCard(280, 522, 228, 176, 28, false);
    ctx.fillStyle = "#94a3b8"; ctx.font = "500 18px sans-serif"; ctx.fillText("Personal Best", 58, 566); ctx.fillText("Best Streak", 306, 566);
    ctx.fillStyle = "#ffffff"; ctx.font = "700 54px sans-serif"; ctx.fillText("7", 58, 636); ctx.fillText("1d", 306, 636);
    ctx.fillStyle = "#64748b"; ctx.font = "500 16px sans-serif"; ctx.fillText("blocks in 1 day", 58, 672); ctx.fillText("longest focus run", 306, 672);
    drawGlassCard(32, 722, 476, 220, 30, local > 45);
    ctx.fillStyle = "#38bdf8"; ctx.font = "700 20px sans-serif"; ctx.fillText("Peak Urge Hour", 64, 774);
    ctx.fillStyle = "#ffffff"; ctx.font = "700 50px sans-serif"; ctx.fillText("08:00 – 10:00", 64, 848);
    ctx.fillStyle = "#94a3b8"; ctx.font = "500 17px sans-serif"; ctx.fillText("Consider setting a Focus Schedule here.", 64, 900);
    drawBottomNav(navSlide);
  } else if (f >= 1765 && f < 1855) {
    drawSilkBg(); drawGlassCard(36, 250, 468, 560, 36, true); ctx.textAlign = "center";
    ctx.fillStyle = "#38bdf8"; ctx.font = "700 22px sans-serif"; ctx.fillText("START FREE", 270, 336);
    ctx.fillStyle = "#ffffff"; ctx.font = "700 92px sans-serif"; ctx.fillText("Rp0", 270, 456);
    ctx.fillStyle = "#e2e8f0"; ctx.font = "700 26px sans-serif"; ctx.fillText("No Login Required", 270, 530);
    ctx.fillStyle = "#94a3b8"; ctx.font = "500 21px sans-serif";
    ctx.fillText("1 Protected Platform", 270, 595); ctx.fillText("100% On-Device · Zero Ads", 270, 638); ctx.fillText("Switch Tab (5s) Included", 270, 681);
    ctx.textAlign = "left";
  } else if (f >= 1855 && f < 2024) {
    drawSilkBg(); drawGlassCard(36, 220, 468, 640, 36, true); ctx.textAlign = "center";
    ctx.fillStyle = "#38bdf8"; ctx.font = "700 22px sans-serif"; ctx.fillText("PRO LIFETIME", 270, 304);
    ctx.fillStyle = "#ffffff"; ctx.font = "700 72px sans-serif"; ctx.fillText("Rp29,000", 270, 404);
    ctx.fillStyle = "#38bdf8"; ctx.font = "700 23px sans-serif"; ctx.fillText("One-Time via QRIS · No Subscription", 270, 458);
    drawGlassCard(195, 502, 150, 150, 20, true);
    ctx.fillStyle = "#e0f2fe"; ctx.font = "700 24px sans-serif"; ctx.fillText("QRIS", 270, 586);
    ctx.fillStyle = "#cbd5e1"; ctx.font = "600 21px sans-serif";
    ctx.fillText("All 4 Platforms + Strict Mode", 270, 718); ctx.fillText("Focus Schedule + 4 Glass Themes", 270, 758);
    ctx.textAlign = "left";
  } else {
    drawSilkBg(); ctx.textAlign = "center";
    ctx.fillStyle = "#ffffff"; ctx.font = "700 68px sans-serif"; ctx.fillText("UNREEL", 270, 540);
    ctx.fillStyle = "#38bdf8"; ctx.font = "600 24px sans-serif"; ctx.fillText("Keep the apps. Lose the feed.", 270, 598);
    ctx.fillStyle = "#64748b"; ctx.font = "600 18px sans-serif"; ctx.fillText("BuildWithZ · @BWZazm", 270, 1020);
    ctx.textAlign = "left";
  }
}

// --- Custom GLSL Shaders ---
const SKY_VERT = `varying vec3 vPos; void main() { vPos = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const SKY_FRAG = `
  varying vec3 vPos; uniform float uTime; uniform float uDayMix;
  float hash(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
  void main() {
    float h = clamp(vPos.y * 0.5 + 0.5, 0.0, 1.0);
    vec3 nightCol = mix(vec3(0.025, 0.045, 0.12), vec3(0.01, 0.02, 0.06), h);
    vec3 dayCol = mix(vec3(0.99, 0.75, 0.48), vec3(0.30, 0.58, 0.90), pow(h, 0.7));
    vec3 col = mix(nightCol, dayCol, uDayMix);
    vec3 pGrid = vPos * 110.0;
    vec3 cell = floor(pGrid);
    vec3 fCell = fract(pGrid) - 0.5;
    float s = hash(cell);
    if (s > 0.985 && vPos.y > 0.02) {
      float pt = smoothstep(0.18, 0.02, length(fCell));
      col += vec3(0.88, 0.95, 1.0) * pt * (0.6 + 0.4 * sin(uTime * 3.0 + s * 60.0)) * (1.0 - uDayMix);
    }
    gl_FragColor = vec4(col, 1.0);
  }
`;
const WIN_VERT = `varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const WIN_FRAG = `
  varying vec2 vUv;
  void main() {
    float d = length(vUv - vec2(0.5));
    vec3 col = mix(vec3(0.42, 0.82, 1.0), vec3(0.10, 0.28, 0.62), d * 1.3);
    float spec = smoothstep(0.03, 0.0, abs(vUv.x - vUv.y + 0.12)) * 0.35;
    gl_FragColor = vec4((col + spec) * 1.5, 0.95);
  }
`;

// --- Complete 3D World (100% matching Preview + pisanh_highpoly.glb) ---
const UnreelFullWorld3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { camera } = useThree();
  const { scene: pisanhGLB } = useGLTF(staticFile("pisanh_highpoly.glb"));

  // Build all procedural PBR textures once
  const textures = useMemo(() => {
    const rand1 = seededRand(101);
    const texRoof = makeProcTex(256, 256, (c, w, h) => {
      c.fillStyle = "#1e293b"; c.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 24) {
        const off = ((y / 24) % 2) * 16;
        for (let x = -16; x < w + 16; x += 32) {
          c.fillStyle = (x + y) % 64 === 0 ? "#263449" : "#1b2638";
          c.fillRect(x + off, y, 30, 21);
          c.fillStyle = "#0f172a"; c.fillRect(x + off, y + 21, 32, 3);
        }
      }
    }, 4, 4);

    const texWall = makeProcTex(256, 256, (c, w, h) => {
      c.fillStyle = "#3b4a62"; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 1600; i++) {
        c.fillStyle = i % 2 ? "rgba(255,255,255,0.035)" : "rgba(0,0,0,0.045)";
        c.fillRect(rand1() * w, rand1() * h, 4, 4);
      }
      c.strokeStyle = "rgba(15,23,42,0.18)"; c.lineWidth = 2;
      for (let y = 0; y < h; y += 32) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
    }, 2, 2);

    const texWood = makeProcTex(256, 256, (c, w, h) => {
      c.fillStyle = "#5c3a21"; c.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 32) {
        c.fillStyle = y % 64 === 0 ? "#664126" : "#52331c";
        c.fillRect(0, y, w, 30);
        c.fillStyle = "#382110"; c.fillRect(0, y + 30, w, 2);
      }
    }, 4, 4);

    const texRoad = makeProcTex(256, 256, (c, w, h) => {
      c.fillStyle = "#181e29"; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 1200; i++) {
        c.fillStyle = "rgba(255,255,255,0.03)";
        c.fillRect(rand1() * w, rand1() * h, 2, 2);
      }
      c.fillStyle = "#cbd5e1"; c.fillRect(w / 2 - 4, 24, 8, 110);
    }, 1, 8);

    const texChalk = makeProcTex(512, 256, (c, w, h) => {
      c.fillStyle = "#14452b"; c.fillRect(0, 0, w, h);
      c.fillStyle = "rgba(255,255,255,0.05)";
      for (let i = 0; i < 500; i++) c.fillRect(rand1() * w, rand1() * h, 6, 2);
      c.fillStyle = "rgba(241,245,249,0.85)"; c.font = "700 32px sans-serif";
      c.fillText("MATH 101 · 08:00 AM", 36, 68);
      c.font = "500 24px sans-serif";
      c.fillText("f(x) = ax² + bx + c", 36, 128);
      c.fillText("Chapter 4: Focus & Discipline", 36, 178);
    }, 1, 1);

    const uiC = document.createElement("canvas"); uiC.width = 540; uiC.height = 1140;
    const uiTex = new THREE.CanvasTexture(uiC); uiTex.minFilter = THREE.LinearFilter;

    const clkC = document.createElement("canvas"); clkC.width = 256; clkC.height = 128;
    const clkTex = new THREE.CanvasTexture(clkC);

    return { texRoof, texWall, texWood, texRoad, texChalk, uiCtx: uiC.getContext("2d")!, uiTex, clkCtx: clkC.getContext("2d")!, clkTex };
  }, []);

  const skyUniforms = useMemo(() => ({ uTime: { value: 0 }, uDayMix: { value: 0 } }), []);

  // Build all 3 high-poly environments imperatively inside memoized THREE.Groups
  const envs = useMemo(() => {
    const { texRoof, texWall, texWood, texRoad, texChalk, clkTex } = textures;

    // A) NIGHT NEIGHBORHOOD & HERO HOUSE
    const houseEnv = new THREE.Group();
    const lawn = new THREE.Mesh(new THREE.PlaneGeometry(70, 70), new THREE.MeshStandardMaterial({ color: 0x102318, roughness: 0.96 }));
    lawn.rotation.x = -Math.PI / 2; houseEnv.add(lawn);
    const mainRoad = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 60), new THREE.MeshStandardMaterial({ map: texRoad, roughness: 0.9 }));
    mainRoad.rotation.x = -Math.PI / 2; mainRoad.rotation.z = Math.PI / 2; mainRoad.position.set(0, 0.02, 7.2); houseEnv.add(mainRoad);
    const crossRoad = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 50), new THREE.MeshStandardMaterial({ map: texRoad, roughness: 0.9 }));
    crossRoad.rotation.x = -Math.PI / 2; crossRoad.position.set(-11.5, 0.018, 0); houseEnv.add(crossRoad);
    const swMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.88 });
    const sw1 = new THREE.Mesh(new THREE.BoxGeometry(58, 0.1, 1.15), swMat); sw1.position.set(0, 0.05, 4.4); houseEnv.add(sw1);
    const sw2 = new THREE.Mesh(new THREE.BoxGeometry(58, 0.1, 1.15), swMat); sw2.position.set(0, 0.05, 10.0); houseEnv.add(sw2);

    const warmWinMat = new THREE.MeshStandardMaterial({ color: 0xfde68a, emissive: 0xf59e0b, emissiveIntensity: 0.9 });
    const darkWinMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.25, metalness: 0.4 });
    const addNeighbor = (x: number, z: number, rotY: number, w: number, h: number, d: number, hex: number, litP: number) => {
      const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rotY;
      const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({ map: texWall, color: hex, roughness: 0.85 })); b.position.y = h / 2; g.add(b);
      const rf = new THREE.Mesh(new THREE.ConeGeometry(Math.max(w, d) * 0.82, 1.8, 4), new THREE.MeshStandardMaterial({ map: texRoof, roughness: 0.78 })); rf.position.y = h + 0.9; rf.rotation.y = Math.PI / 4; g.add(rf);
      const ch = new THREE.Mesh(new THREE.BoxGeometry(0.42, 1.1, 0.42), new THREE.MeshStandardMaterial({ color: 0x475569 })); ch.position.set(w * 0.25, h + 1.15, -d * 0.15); g.add(ch);
      [-w * 0.26, w * 0.26].forEach((wx, idx) => {
        const isLit = ((Math.abs(x * 7 + z * 3 + idx) % 10) / 10) < litP;
        const win = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.82, 0.08), isLit ? warmWinMat : darkWinMat); win.position.set(wx, h * 0.68, d / 2 + 0.02); g.add(win);
      });
      const dr = new THREE.Mesh(new THREE.BoxGeometry(0.72, 1.35, 0.08), new THREE.MeshStandardMaterial({ color: 0x3b2314 })); dr.position.set(0, 0.68, d / 2 + 0.02); g.add(dr);
      houseEnv.add(g);
    };
    [
      [-6.6, -0.5, 0, 4.0, 3.2, 3.4, 0x94a3b8, 0.25], [6.6, -0.4, 0, 4.2, 3.6, 3.4, 0xcbd5e1, 0.35],
      [12.8, -0.6, 0, 3.8, 3.0, 3.2, 0x94a3b8, 0.2], [-17.5, -0.4, 0, 4.2, 3.4, 3.4, 0x94a3b8, 0.3],
      [-6.5, -8.5, 0, 4.4, 3.5, 3.6, 0x64748b, 0.25], [0.0, -8.8, 0, 4.6, 3.8, 3.6, 0x94a3b8, 0.3],
      [6.8, -8.5, 0, 4.2, 3.2, 3.4, 0x64748b, 0.2], [13.0, -8.6, 0, 4.0, 3.4, 3.4, 0x94a3b8, 0.35],
      [-6.2, 14.5, Math.PI, 4.2, 3.4, 3.4, 0x94a3b8, 0.25], [0.4, 14.8, Math.PI, 4.4, 3.6, 3.4, 0x64748b, 0.2],
      [7.2, 14.5, Math.PI, 4.0, 3.2, 3.4, 0x94a3b8, 0.35],
    ].forEach((h) => addNeighbor(h[0], h[1], h[2], h[3], h[4], h[5], h[6], h[7]));

    // Streetlamps & Trees & Cars
    const lampMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
    [-8.5, -2.5, 4.0, 10.5].forEach((lx) => {
      const g = new THREE.Group(); g.position.set(lx, 0, 4.6);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 3.6, 10), new THREE.MeshStandardMaterial({ color: 0x1e293b })); pole.position.y = 1.8;
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.08, 0.08), new THREE.MeshStandardMaterial({ color: 0x1e293b })); arm.position.set(0.32, 3.55, 0);
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), lampMat); bulb.position.set(0.62, 3.44, 0);
      g.add(pole, arm, bulb); houseEnv.add(g);
    });
    const fMat = new THREE.MeshStandardMaterial({ color: 0x14532d, roughness: 0.88 });
    [[-3.6, 1.4, 1.05], [3.8, 1.2, 1.15], [-9.4, 2.2, 0.95], [9.6, 2.0, 1.1], [-3.8, -4.5, 1.2], [4.2, -4.8, 1.05]].forEach(([x, z, sc]) => {
      const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(sc);
      const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.22, 1.05, 10), new THREE.MeshStandardMaterial({ color: 0x451a03 })); tr.position.y = 0.52; g.add(tr);
      [[1.45, 1.05, 1.35], [2.25, 0.82, 1.2], [2.95, 0.56, 1.0]].forEach(([y, r, h]) => {
        const cn = new THREE.Mesh(new THREE.ConeGeometry(r, h, 14), fMat); cn.position.y = y; g.add(cn);
      });
      houseEnv.add(g);
    });
    [[-5.2, 5.8, 0x3b82f6], [6.2, 8.6, 0xef4444]].forEach(([cx, cz, col]) => {
      const car = new THREE.Group(); car.position.set(cx, 0, cz);
      const cb = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.55, 0.95), new THREE.MeshStandardMaterial({ color: col, roughness: 0.35 })); cb.position.y = 0.42;
      const cc = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.42, 0.84), new THREE.MeshStandardMaterial({ color: 0x0f172a })); cc.position.set(-0.08, 0.85, 0);
      car.add(cb, cc); houseEnv.add(car);
    });

    // Pisanh's Hero House
    const path = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.05, 4.2), new THREE.MeshStandardMaterial({ color: 0x64748b })); path.position.set(0.95, 0.03, 3.2); houseEnv.add(path);
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(4.7, 0.32, 3.9), new THREE.MeshStandardMaterial({ color: 0x1e293b })); plinth.position.set(0, 0.16, 0); houseEnv.add(plinth);
    const hMain = new THREE.Mesh(new THREE.BoxGeometry(4.5, 3.8, 3.65), new THREE.MeshStandardMaterial({ map: texWall, color: 0xdbeafe, roughness: 0.84 })); hMain.position.set(0, 2.2, 0); houseEnv.add(hMain);
    const band = new THREE.Mesh(new THREE.BoxGeometry(4.62, 0.14, 3.78), new THREE.MeshStandardMaterial({ color: 0x1e293b })); band.position.set(0, 2.05, 0); houseEnv.add(band);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(3.75, 1.95, 4), new THREE.MeshStandardMaterial({ map: texRoof, roughness: 0.72 })); roof.position.set(0, 5.05, 0); roof.rotation.y = Math.PI / 4; houseEnv.add(roof);
    for (let r = 0; r < 6; r++) {
      const rg = new THREE.Mesh(new THREE.BoxGeometry(4.95 - r * 0.72, 0.08, 4.25 - r * 0.62), new THREE.MeshStandardMaterial({ color: 0x0f172a })); rg.position.set(0, 4.12 + r * 0.31, 0); houseEnv.add(rg);
    }
    const winGlass = new THREE.Mesh(new THREE.PlaneGeometry(1.32, 1.15), new THREE.ShaderMaterial({ transparent: true, vertexShader: WIN_VERT, fragmentShader: WIN_FRAG }));
    winGlass.position.set(0, 3.05, 1.85); houseEnv.add(winGlass);
    const wfMat = new THREE.MeshStandardMaterial({ color: 0x5c3a21 });
    [[0, 3.64, 1.46, 0.11], [0, 2.46, 1.54, 0.14], [-0.68, 3.05, 0.11, 1.22], [0.68, 3.05, 0.11, 1.22], [0, 3.05, 1.32, 0.06], [0, 3.05, 0.06, 1.15]].forEach(([x, y, w, h]) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.14), wfMat); m.position.set(x, y, 1.88); houseEnv.add(m);
    });
    const porchRoof = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.14, 1.1), new THREE.MeshStandardMaterial({ color: 0x1e293b })); porchRoof.position.set(0.95, 2.02, 2.32); houseEnv.add(porchRoof);
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.92, 1.75, 0.1), new THREE.MeshStandardMaterial({ color: 0x451a03 })); door.position.set(0.95, 1.05, 1.84); houseEnv.add(door);
    for (let fx = -3.4; fx <= 3.4; fx += 0.36) {
      if (fx > 0.3 && fx < 1.6) continue;
      const pk = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.78, 0.06), new THREE.MeshStandardMaterial({ color: 0x94a3b8 })); pk.position.set(fx, 0.42, 3.85); houseEnv.add(pk);
    }

    // B) BEDROOM INTERIOR
    const bedroomEnv = new THREE.Group();
    const bedFloor = new THREE.Mesh(new THREE.PlaneGeometry(10, 10), new THREE.MeshStandardMaterial({ map: texWood, roughness: 0.85 })); bedFloor.rotation.x = -Math.PI / 2; bedroomEnv.add(bedFloor);
    const backWall = new THREE.Mesh(new THREE.PlaneGeometry(10, 6), new THREE.MeshStandardMaterial({ map: texWall, color: 0x1e293b, roughness: 0.9 })); backWall.position.set(0, 3, -1.6); bedroomEnv.add(backWall);
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.06, 0.28), new THREE.MeshStandardMaterial({ color: 0x5c3a21 })); shelf.position.set(-1.0, 2.25, -1.44); bedroomEnv.add(shelf);
    [[-1.45, 0x2563eb], [-1.32, 0xef4444], [-1.18, 0x10b981], [-1.05, 0xf59e0b]].forEach(([bx, col]) => {
      const bk = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.28, 0.20), new THREE.MeshStandardMaterial({ color: col })); bk.position.set(bx, 2.42, -1.44); bedroomEnv.add(bk);
    });
    const headboard = new THREE.Mesh(new THREE.BoxGeometry(2.15, 1.15, 0.14), new THREE.MeshStandardMaterial({ map: texWood })); headboard.position.set(0, 0.85, -1.46); bedroomEnv.add(headboard);
    const bedFrame = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.45, 2.8), new THREE.MeshStandardMaterial({ map: texWood })); bedFrame.position.set(0, 0.22, -0.1); bedroomEnv.add(bedFrame);
    const mattress = new THREE.Mesh(new THREE.BoxGeometry(1.96, 0.26, 2.66), new THREE.MeshStandardMaterial({ color: 0xe2e8f0 })); mattress.position.set(0, 0.56, -0.1); bedroomEnv.add(mattress);
    const blanket = new THREE.Mesh(new THREE.BoxGeometry(2.04, 0.20, 1.58), new THREE.MeshStandardMaterial({ color: 0x1e3a8a })); blanket.position.set(0, 0.72, 0.45); bedroomEnv.add(blanket);
    const pillow = new THREE.Mesh(new THREE.SphereGeometry(0.45, 22, 16), new THREE.MeshStandardMaterial({ color: 0xf8fafc })); pillow.scale.set(1.45, 0.48, 0.65); pillow.position.set(0, 0.96, -1.08); bedroomEnv.add(pillow);
    const stand = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.72, 0.62), new THREE.MeshStandardMaterial({ map: texWood })); stand.position.set(1.42, 0.36, -0.82); bedroomEnv.add(stand);

    const alarmClock = new THREE.Group(); alarmClock.position.set(1.38, 0.84, -0.76); alarmClock.rotation.y = -0.4;
    alarmClock.add(new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.24, 0.18), new THREE.MeshStandardMaterial({ color: 0x111827 })));
    const clkFace = new THREE.Mesh(new THREE.PlaneGeometry(0.40, 0.18), new THREE.MeshBasicMaterial({ map: clkTex })); clkFace.position.z = 0.095;
    alarmClock.add(clkFace); bedroomEnv.add(alarmClock);

    const godRayMat = new THREE.MeshBasicMaterial({ color: 0xfde68a, transparent: true, opacity: 0.0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
    const godRay = new THREE.Mesh(new THREE.ConeGeometry(1.8, 5.5, 24, 1, true), godRayMat); godRay.position.set(-1.3, 2.3, -0.3); godRay.rotation.z = -0.6; bedroomEnv.add(godRay);

    // C) CLASSROOM INTERIOR
    const classEnv = new THREE.Group();
    const cFloor = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), new THREE.MeshStandardMaterial({ map: texWood, roughness: 0.85 })); cFloor.rotation.x = -Math.PI / 2; classEnv.add(cFloor);
    const cWall = new THREE.Mesh(new THREE.PlaneGeometry(14, 7), new THREE.MeshStandardMaterial({ map: texWall, color: 0xdbeafe, roughness: 0.9 })); cWall.position.set(0, 3.5, -2.4); classEnv.add(cWall);
    const bFrame = new THREE.Mesh(new THREE.BoxGeometry(4.5, 1.95, 0.12), new THREE.MeshStandardMaterial({ map: texWood })); bFrame.position.set(0, 2.15, -2.32); classEnv.add(bFrame);
    const bGreen = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 1.68), new THREE.MeshStandardMaterial({ map: texChalk, roughness: 0.92 })); bGreen.position.set(0, 2.15, -2.25); classEnv.add(bGreen);
    [[0, 0.42], [-1.65, 0.42], [1.65, 0.42], [-1.65, 1.85], [1.65, 1.85]].forEach(([dx, dz]) => {
      const dg = new THREE.Group(); dg.position.set(dx, 0, dz);
      const top = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.08, 0.70), new THREE.MeshStandardMaterial({ map: texWood })); top.position.y = 0.76; dg.add(top);
      const nb = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.025, 0.32), new THREE.MeshStandardMaterial({ color: 0xf8fafc })); nb.position.set(0, 0.815, -0.02); dg.add(nb);
      classEnv.add(dg);
    });
    const teacher = new THREE.Group(); teacher.position.set(0.85, 0, -0.55); teacher.rotation.y = -0.55;
    const tTorso = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.32, 1.18, 22), new THREE.MeshStandardMaterial({ color: 0x1e293b })); tTorso.position.y = 0.95;
    const tTie = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.48, 0.06), new THREE.MeshStandardMaterial({ color: 0xb91c1c })); tTie.position.set(0, 1.15, 0.26);
    const tHead = new THREE.Mesh(new THREE.SphereGeometry(0.28, 22, 18), new THREE.MeshStandardMaterial({ color: 0xf1c2a5 })); tHead.position.y = 1.82;
    const tGlasses = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.09, 0.06), new THREE.MeshStandardMaterial({ color: 0x0f172a })); tGlasses.position.set(0, 1.85, 0.25);
    const tArm = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.06, 0.76, 16), new THREE.MeshStandardMaterial({ color: 0x1e293b })); tArm.position.set(-0.44, 1.28, 0.32); tArm.rotation.z = 1.38;
    teacher.add(tTorso, tTie, tHead, tGlasses, tArm); classEnv.add(teacher);

    return { houseEnv, bedroomEnv, classEnv, alarmClock, godRayMat, teacher, tArm };
  }, [textures]);

  const sc = SCENES.find((s) => frame >= s.start && frame < s.end) || SCENES[SCENES.length - 1];
  const local = frame - sc.start;
  const dur = sc.end - sc.start;
  const moveT = ease(clamp01(local / Math.max(18, dur - 24)));

  // Update textures, GLB pose, environment states, and camera deterministically every frame
  useEffect(() => {
    skyUniforms.uTime.value = frame / 30;
    skyUniforms.uDayMix.value = sc.id >= 5 && sc.id <= 8 ? 1 : 0;

    // Update Phone UI Texture
    renderPhoneUI(textures.uiCtx, frame);
    textures.uiTex.needsUpdate = true;

    // Update Bedroom Digital Clock Texture
    const setClk = (txt: string, col: string) => {
      textures.clkCtx.fillStyle = "#090d16"; textures.clkCtx.fillRect(0, 0, 256, 128);
      textures.clkCtx.fillStyle = col; textures.clkCtx.font = "700 68px monospace";
      textures.clkCtx.textAlign = "center"; textures.clkCtx.fillText(txt, 128, 86);
      textures.clkTex.needsUpdate = true;
    };
    if (sc.id === 2) setClk("02:47", "#38bdf8");
    else if (sc.id === 3) setClk(local < 60 ? "02:47" : "03:54", "#f472b6");
    else if (sc.id === 4) setClk("04:20", "#64748b");
    else if (sc.id === 5) setClk("07:15", "#ef4444");
    else if (sc.id === 16) setClk("22:15", "#38bdf8");

    envs.godRayMat.opacity = sc.id === 5 ? 0.22 : 0.0;
    envs.alarmClock.rotation.z = sc.id === 5 && local < 36 ? Math.sin(local * 2.8) * 0.16 : 0;
    envs.teacher.visible = sc.id === 8;
    envs.tArm.rotation.z = 1.38 + (sc.id === 8 ? Math.sin(local * 0.55) * 0.14 : 0);

    // Animate Pisanh GLB Rig
    const head = pisanhGLB.getObjectByName("Head");
    const torso = pisanhGLB.getObjectByName("Torso");
    const leftArm = pisanhGLB.getObjectByName("LeftArm");
    const rightArm = pisanhGLB.getObjectByName("RightArm");
    const leftLeg = pisanhGLB.getObjectByName("LeftLeg");
    const rightLeg = pisanhGLB.getObjectByName("RightLeg");
    const leftEye = pisanhGLB.getObjectByName("LeftEye");
    const rightEye = pisanhGLB.getObjectByName("RightEye");

    if (torso) torso.rotation.set(0, 0, 0);
    if (head) head.rotation.set(0, 0, 0);
    if (leftArm) leftArm.rotation.set(0, 0, 0.18);
    if (rightArm) rightArm.rotation.set(0, 0, -0.18);
    if (leftLeg) { leftLeg.visible = true; leftLeg.rotation.set(0, 0, 0); }
    if (rightLeg) { rightLeg.visible = true; rightLeg.rotation.set(0, 0, 0); }
    if (leftEye) leftEye.scale.set(1, 1, 1);
    if (rightEye) rightEye.scale.set(1, 1, 1);

    if (sc.id === 2 || sc.id === 3) {
      if (leftLeg) leftLeg.visible = false;
      if (rightLeg) rightLeg.visible = false;
      if (torso) torso.rotation.x = -0.15;
      if (head) head.rotation.x = 0.18;
      if (rightArm) rightArm.rotation.set(-1.15, 0, -0.32);
      if (leftArm) leftArm.rotation.set(-1.05 + (sc.id === 3 ? Math.sin(local * 0.35) * 0.15 : 0), 0, 0.32);
      if (leftEye) leftEye.scale.y = 0.55;
      if (rightEye) rightEye.scale.y = 0.55;
    } else if (sc.id === 4 || sc.id === 16) {
      if (leftLeg) leftLeg.visible = false;
      if (rightLeg) rightLeg.visible = false;
      if (torso) torso.rotation.x = -0.22;
      if (head) { head.rotation.x = sc.id === 4 ? lerp(0.18, 0.32, moveT) : 0.12; head.rotation.z = 0.16; }
      const shut = sc.id === 16 || local > 32 ? 0.14 : 0.55;
      if (leftEye) leftEye.scale.y = shut;
      if (rightEye) rightEye.scale.y = shut;
    } else if (sc.id === 5) {
      if (leftLeg) leftLeg.visible = false;
      if (rightLeg) rightLeg.visible = false;
      if (leftArm) leftArm.rotation.set(-2.1, 0, 0.45);
      if (rightArm) rightArm.rotation.set(-2.1, 0, -0.45);
    } else if (sc.id === 6) {
      if (torso) torso.rotation.x = 0.16;
      if (leftLeg) leftLeg.rotation.x = Math.sin(local * 0.55) * 0.65;
      if (rightLeg) rightLeg.rotation.x = -Math.sin(local * 0.55) * 0.65;
      if (leftArm) leftArm.rotation.x = -Math.sin(local * 0.55) * 0.65;
      if (rightArm) rightArm.rotation.x = Math.sin(local * 0.55) * 0.65;
    } else if (sc.id === 7) {
      if (leftLeg) leftLeg.visible = false;
      if (rightLeg) rightLeg.visible = false;
      if (head) head.rotation.x = lerp(0.05, 0.42, moveT);
      if (leftEye) leftEye.scale.y = 0.5;
      if (rightEye) rightEye.scale.y = 0.5;
    } else if (sc.id === 8) {
      if (torso) torso.rotation.x = 0.18;
      if (head) head.rotation.x = 0.28;
      if (leftArm) leftArm.rotation.set(-0.45, 0, -0.22);
      if (rightArm) rightArm.rotation.set(-0.45, 0, 0.22);
      if (leftEye) leftEye.scale.y = 0.55;
      if (rightEye) rightEye.scale.y = 0.55;
    } else if (sc.id === 19) {
      if (torso) torso.rotation.y = 0.16;
      if (head) head.rotation.y = -0.14;
      if (leftArm) leftArm.rotation.set(-1.35, 0, 0.28);
      if (rightArm) rightArm.rotation.set(-0.6, 0, 0.32);
    }

    // Exact 19-Scene Camera Choreography (matching verified Preview!)
    if (sc.id === 1) {
      camera.position.set(lerp(10.2, 0.0, moveT), lerp(15.8, 3.05, moveT), lerp(23.5, 4.6, moveT));
      camera.lookAt(lerp(0.5, 0.0, moveT), lerp(1.6, 3.05, moveT), lerp(1.0, 1.85, moveT));
    } else if (sc.id === 2) {
      camera.position.set(lerp(1.15, 0.78, moveT), lerp(2.05, 1.78, moveT), lerp(3.15, 2.55, moveT));
      camera.lookAt(0.35, 1.25, -0.62);
    } else if (sc.id === 3) {
      camera.position.set(lerp(-0.42, 0.58, moveT), 1.62, lerp(1.35, 1.48, moveT));
      camera.lookAt(-0.02, 1.42, -0.45);
    } else if (sc.id === 4) {
      camera.position.set(0.45, lerp(1.75, 1.52, moveT), 1.45);
      camera.lookAt(-0.05, lerp(1.48, 1.22, moveT), -0.45);
    } else if (sc.id === 5) {
      const sh = local < 22 ? Math.sin(local * 2.4) * 0.05 : 0;
      camera.position.set(0.65 + sh, 1.82 + sh * 0.5, lerp(2.65, 3.15, moveT));
      camera.lookAt(0.38, 1.32, -0.58);
    } else if (sc.id === 6) {
      camera.position.set(2.8, 1.45, 6.8);
      camera.lookAt(lerp(0.9, 1.15, moveT), 1.0, lerp(2.4, 5.2, moveT));
    } else if (sc.id === 7) {
      camera.position.set(lerp(1.45, 0.92, moveT), 1.48, lerp(2.5, 1.85, moveT));
      camera.lookAt(0, 1.15, 0.68);
    } else if (sc.id === 8) {
      const sh = local < 20 ? Math.sin(local * 2.2) * 0.045 : 0;
      camera.position.set(lerp(0.18, 0.05, moveT) + sh, 1.42, lerp(4.1, 3.35, moveT));
      camera.lookAt(lerp(0.18, -0.05, moveT), 1.12, -0.45);
    } else if (sc.id === 9) {
      camera.position.set(lerp(0.2, 0.14, moveT), 1.15, lerp(2.8, 2.08, moveT));
      camera.lookAt(0.14, 1.05, 0.85);
    } else if (sc.id >= 10 && sc.id <= 15) {
      const sh12 = sc.id === 12 && local >= 48 && local < 62 ? Math.sin(local * 2.6) * 0.045 : 0;
      if (sc.id === 10) camera.position.set(0, 0, lerp(2.85, 2.55, moveT));
      else if (sc.id === 11) camera.position.set(0.18, lerp(0.22, -0.18, moveT), 2.62);
      else if (sc.id === 12) camera.position.set(sh12, sh12 * 0.6, 2.58);
      else if (sc.id === 13) camera.position.set(lerp(-0.08, 0.06, moveT), 0, 2.58);
      else if (sc.id === 14) camera.position.set(0, 0.18, lerp(2.75, 2.38, moveT));
      else camera.position.set(0, lerp(-0.28, 0.12, moveT), 2.62);
      camera.lookAt(0, 0, 0);
    } else if (sc.id === 16) {
      camera.position.set(0.55, 1.72, lerp(1.55, 2.35, moveT));
      camera.lookAt(0.2, 1.32, -0.55);
    } else if (sc.id === 17 || sc.id === 18) {
      const ang = sc.id === 17 ? lerp(-0.18, -0.04, moveT) : lerp(0.18, 0.02, moveT);
      camera.position.set(Math.sin(ang) * 0.4, 0, 2.68);
      camera.lookAt(0, 0, 0);
    } else {
      camera.position.set(0, 0.45, lerp(3.65, 4.15, moveT));
      camera.lookAt(0, 0.3, 0);
    }
  }, [frame, local, sc.id, moveT, camera, pisanhGLB, skyUniforms, textures, envs]);

  // Compute Pisanh & Phone placement per scene
  const showHouse = sc.id === 1 || sc.id === 6;
  const showBedroom = sc.id === 2 || sc.id === 3 || sc.id === 4 || sc.id === 5 || sc.id === 16;
  const showClass = sc.id === 7 || sc.id === 8 || sc.id === 9;
  const showPisanh = sc.id !== 1 && !(sc.id >= 10 && sc.id <= 15) && sc.id !== 17 && sc.id !== 18;
  const showPhone = sc.id === 2 || sc.id === 3 || sc.id === 4 || (sc.id >= 9 && sc.id <= 15) || sc.id >= 17;

  let pisanhPos: [number, number, number] = [-0.08, 0.35, -0.58];
  let pisanhRot: [number, number, number] = [0, 0, 0];
  if (sc.id === 5) pisanhPos = [-0.08, 0.42, -0.52];
  else if (sc.id === 6) {
    const rt = clamp01(local / 65);
    pisanhPos = [lerp(0.9, 1.15, rt), Math.abs(Math.sin(local * 0.55)) * 0.12, lerp(2.1, 5.8, rt)];
  } else if (sc.id === 7) pisanhPos = [0, 0.08, 0.82];
  else if (sc.id === 8) { pisanhPos = [-0.42, 0, -0.35]; pisanhRot = [0, 0.42, 0]; }
  else if (sc.id === 9) { pisanhPos = [-0.48, 0, 0.42]; pisanhRot = [0, 0.35, 0]; }
  else if (sc.id === 19) { pisanhPos = [-0.54, -0.45, 0.15]; pisanhRot = [0, 0.26, 0]; }

  let phonePos: [number, number, number] = [0, 0, 0];
  let phoneRot: [number, number, number] = [0, 0, 0];
  let phoneScale = 1.0;
  if (sc.id === 2) { phonePos = [-0.04, 1.26, -0.04]; phoneRot = [-0.22, 0.18, 0]; phoneScale = 0.28; }
  else if (sc.id === 3) { phonePos = [0, 1.28, -0.02]; phoneRot = [-0.22, 0.15, 0]; phoneScale = 0.32; }
  else if (sc.id === 4) { phonePos = [0, lerp(1.26, 0.88, moveT), lerp(-0.02, 0.12, moveT)]; phoneRot = [lerp(-0.22, -1.45, moveT), 0, 0.15]; phoneScale = 0.28; }
  else if (sc.id === 9) { phonePos = [0.22, 1.05, 0.92]; phoneRot = [-0.06, -0.2, 0]; phoneScale = 0.66; }
  else if (sc.id === 10) phoneRot = [0, lerp(0.12, 0, moveT), 0];
  else if (sc.id === 11) phoneRot = [0, 0.14, 0];
  else if (sc.id === 12) phoneRot = [0, 0.04, 0];
  else if (sc.id === 13) phoneRot = [0, -0.06, 0];
  else if (sc.id === 14) phoneRot = [0, 0.05, 0];
  else if (sc.id === 15) phoneRot = [0, -0.05, 0];
  else if (sc.id === 17) phoneRot = [0, lerp(-0.18, -0.04, moveT), 0];
  else if (sc.id === 18) phoneRot = [0, lerp(0.18, 0.02, moveT), 0];
  else if (sc.id === 19) { phonePos = [0.48, 0.36, -0.05]; phoneRot = [0, -0.22, 0]; phoneScale = 0.76; }

  const isDay = sc.id >= 5 && sc.id <= 8;

  return (
    <>
      <hemisphereLight args={["#cbd5e1", "#0f172a", isDay ? 0.95 : 0.5]} />
      <directionalLight position={[4, 7, 5]} intensity={isDay ? 1.35 : 0.72} />
      <directionalLight position={[-4, 3, -3]} intensity={0.45} color="#38bdf8" />
      {(sc.id === 2 || sc.id === 3 || sc.id === 9) && (
        <pointLight
          position={[0.05, 1.4, 0.55]}
          intensity={2.4}
          color={sc.id === 3 ? "#c084fc" : "#38bdf8"}
          distance={4.2}
        />
      )}

      {/* Starry Night / Golden Hour Sky Dome */}
      <mesh>
        <sphereGeometry args={[55, 32, 24]} />
        <shaderMaterial side={THREE.BackSide} uniforms={skyUniforms} vertexShader={SKY_VERT} fragmentShader={SKY_FRAG} />
      </mesh>

      {showHouse && <primitive object={envs.houseEnv} />}
      {showBedroom && <primitive object={envs.bedroomEnv} />}
      {showClass && <primitive object={envs.classEnv} />}

      {showPisanh && <primitive object={pisanhGLB as THREE.Group} position={pisanhPos} rotation={pisanhRot} />}

      {showPhone && (
        <group position={phonePos} rotation={phoneRot} scale={phoneScale}>
          <mesh>
            <boxGeometry args={[0.76, 1.54, 0.065]} />
            <meshStandardMaterial color="#0f172a" roughness={0.25} metalness={0.75} />
          </mesh>
          <mesh position={[0, 0, 0.035]}>
            <planeGeometry args={[0.7, 1.48]} />
            <meshBasicMaterial map={textures.uiTex} />
          </mesh>
        </group>
      )}
    </>
  );
};

export const UnreelCinematicPromo: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const sc = SCENES.find((s) => frame >= s.start && frame < s.end) || SCENES[SCENES.length - 1];

  return (
    <AbsoluteFill style={{ backgroundColor: "#04060C", fontFamily: "sans-serif" }}>
      <Audio src={staticFile("vo-unreel.mp3")} />
      <ThreeCanvas width={width} height={height} camera={{ fov: 36 }}>
        <UnreelFullWorld3D />
      </ThreeCanvas>

      {/* Lightweight Cinematic Vignette (Zero WebGL Overhead!) */}
      <AbsoluteFill
        style={{
          background: "radial-gradient(circle at 50% 45%, rgba(0,0,0,0) 56%, rgba(4,6,12,0.58) 100%)",
          pointerEvents: "none",
        }}
      />

      {sc.id === 19 && (
        <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 260, pointerEvents: "none" }}>
          <div style={{ fontSize: 84, fontWeight: 800, letterSpacing: 18, color: "#fff" }}>UNREEL</div>
          <div style={{ fontSize: 32, color: "#38bdf8", fontWeight: 600, marginTop: 8 }}>Keep the apps. Lose the feed.</div>
          <div style={{ fontSize: 22, color: "#94a3b8", marginTop: 18, letterSpacing: 4 }}>BuildWithZ · @BWZazm</div>
        </AbsoluteFill>
      )}

      <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", padding: 54, pointerEvents: "none" }}>
        <div style={{ background: "rgba(4,6,12,0.82)", border: "1px solid rgba(255,255,255,0.14)", borderRadius: 22, padding: "20px 32px", textAlign: "center", maxWidth: "92%" }}>
          <span style={{ color: "#ffffff", fontSize: 32, fontWeight: 600 }}>“{sc.vo}”</span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
