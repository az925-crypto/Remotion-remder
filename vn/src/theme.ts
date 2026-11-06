/**
 * theme.ts — Token visual, tema warna, dan konfigurasi komposisi video
 * Judul: Tutorial Membuat Kalkulator Python di Termux
 * Kreator: Muhammad Azzam Alfarisy — Kelas 12 P 1 B
 */

export const CANVAS = {
  width: 1080,
  height: 1920,
  fps: 30,
  totalFrames: 11387, // ~379.57 detik @ 30 fps
} as const;

export interface Chapter {
  startFrame: number;
  endFrame: number;
  title: string;
  badge: string;
  color: string;
}

export const CHAPTERS: Chapter[] = [
  {
    startFrame: 0,
    endFrame: 900,
    title: "Intro & Setup Direktori",
    badge: "01 • SETUP",
    color: "#38BDF8", // Cyan
  },
  {
    startFrame: 900,
    endFrame: 2490,
    title: "Deklarasi Input Angka & Operator",
    badge: "02 • INPUT",
    color: "#FACC15", // Yellow
  },
  {
    startFrame: 2490,
    endFrame: 4170,
    title: "Tipe Data Float & String",
    badge: "03 • TIPE DATA",
    color: "#A78BFA", // Purple
  },
  {
    startFrame: 4170,
    endFrame: 6750,
    title: "Logika Percabangan (If - Elif - Else)",
    badge: "04 • LOGIKA IF",
    color: "#FB923C", // Orange
  },
  {
    startFrame: 6750,
    endFrame: 8580,
    title: "Operator Aritmatika (+, -, *, /)",
    badge: "05 • OPERATOR",
    color: "#34D399", // Emerald
  },
  {
    startFrame: 8580,
    endFrame: 10050,
    title: "Uji Coba Script di Terminal",
    badge: "06 • TESTING",
    color: "#60A5FA", // Blue
  },
  {
    startFrame: 10050,
    endFrame: 11387,
    title: "Upgrade Textual TUI Interaktif",
    badge: "07 • TEXTUAL TUI",
    color: "#F43F5E", // Rose
  },
];

export const COLORS = {
  bg: "#070B19",
  card: "#0F172A",
  cardGlass: "rgba(15, 23, 42, 0.85)",
  border: "rgba(56, 189, 248, 0.2)",
  cyan: "#38BDF8",
  yellow: "#FACC15",
  green: "#4ADE80",
  orange: "#FB923C",
  purple: "#C084FC",
  rose: "#FB7185",
  blue: "#3B82F6",
  textPrimary: "#F8FAFC",
  textMuted: "#94A3B8",
  codeBg: "#030712",
} as const;

export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));

export const expoOut = (t: number): number => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

export const backOut = (t: number, c = 1.70158): number => {
  const d = c + 1;
  return d * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2) + 1;
};
