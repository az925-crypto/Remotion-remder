import {interpolate} from "remotion";
import {CANVAS} from "../theme";

/**
 * Token visual untuk versi editorial.
 * Palet sengaja dibuat hangat & tenang: hitam pekat, kertas krem, satu aksen limau.
 * Tidak ada kartu, bezel, atau bingkai — semua tipografi menempel langsung di video.
 */
export const E = {
  ink: "#F3F0E7",
  muted: "#96968B",
  dim: "#5A5A52",
  acid: "#D8FF4F",
  amber: "#FFB25E",
  coral: "#FF7264",
  sky: "#8FD3FF",
  green: "#9BE564",
  line: "rgba(243, 240, 231, 0.16)",
  lineSoft: "rgba(243, 240, 231, 0.08)",
} as const;

export const SOURCE_HOST = "zamfarisy.my.id";
export const SOURCE_URL = "https://zamfarisy.my.id/";

export interface ChapterDef {
  start: number;
  end: number;
  no: string;
  title: string;
  tone: string;
}

export const CHAPTERS: ChapterDef[] = [
  {start: 0, end: 420, no: "01", title: "Pembuka", tone: E.acid},
  {start: 420, end: 1650, no: "02", title: "Menyiapkan Direktori", tone: E.amber},
  {start: 1650, end: 4170, no: "03", title: "Input & Tipe Data", tone: E.sky},
  {start: 4170, end: 6750, no: "04", title: "Logika If / Elif / Else", tone: E.coral},
  {start: 6750, end: 8580, no: "05", title: "Operator Aritmatika", tone: E.acid},
  {start: 8580, end: 10050, no: "06", title: "Uji Coba Program", tone: E.green},
  {start: 10050, end: 11040, no: "07", title: "Textual TUI", tone: E.amber},
  {start: 11040, end: 11387, no: "08", title: "Penutup", tone: E.acid},
];

export const FINAL_START = 11160; // 372 detik — kartu penutup + URL source code
export const TOTAL_SECONDS = CANVAS.totalFrames / CANVAS.fps;

export const getChapter = (frame: number): ChapterDef =>
  CHAPTERS.find((ch) => frame >= ch.start && frame < ch.end) || CHAPTERS[CHAPTERS.length - 1];

export const formatTime = (seconds: number): string => {
  const safe = Math.max(0, Math.floor(seconds));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
};

export const fadeWindow = (
  frame: number,
  start: number,
  end: number,
  fadeInFrames = 12,
  fadeOutFrames = 12,
): number => {
  if (frame < start || frame > end) return 0;
  const inOpacity = interpolate(frame, [start, start + fadeInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const outOpacity = interpolate(frame, [end - fadeOutFrames, end], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return Math.min(inOpacity, outOpacity);
};

export const typedText = (
  text: string,
  frame: number,
  start: number,
  fps: number,
  charsPerSecond = 20,
): string => {
  const amount = Math.floor(((frame - start) / fps) * charsPerSecond);
  return text.slice(0, Math.max(0, Math.min(text.length, amount)));
};

export const caretVisible = (frame: number): boolean => frame % 16 < 9;
