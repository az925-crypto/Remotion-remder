import React from "react";
import {interpolate, spring} from "remotion";
import {FONT_ITALIC, FONT_PRIMARY} from "../fonts";
import {CLAMP, EZ} from "../mograph_kit";
import {CANVAS, PALETTE} from "../theme";

export interface PhraseWord {
  text: string;
  cue: number; // Frame when this word enters
  fontSize?: number;
  fontWeight?: 500 | 600 | 700 | 800;
  color?: string;
  italic?: boolean;
  bouncy?: boolean;
  /** Optional custom decoration anchored directly around this word's exact measured box */
  accent?: (dims: {width: number; height: number}) => React.ReactNode;
}

/**
 * Exact Canvas 2D text width measurement (from skil.zip/scripts/mograph_kit.tsx)
 * so auto re-centering & keyword circles/underlines always align accurately.
 */
let _ctx: CanvasRenderingContext2D | null = null;
export function measureTextWidth(text: string, font: string, fontSize: number): number {
  if (typeof document === "undefined") {
    return text.length * fontSize * 0.54;
  }
  if (!_ctx) {
    _ctx = document.createElement("canvas").getContext("2d");
  }
  if (!_ctx) return text.length * fontSize * 0.54;
  _ctx.font = font;
  // Slightly compensate for -0.03em tracking
  return _ctx.measureText(text).width * 0.975;
}

/**
 * PhraseRow: Upgraded skil.zip `Row` component.
 * - Keeps words in a sentence tightly grouped with natural spacing (`gap`)
 * - Each word enters with smooth blur-in + subtle rise/spring on its exact musical `cue`
 * - As each new word arrives, the whole row smoothly glides to re-center itself
 * - Supports anchoring hand-drawn SVG accents directly to a keyword's exact measured width
 */
export const PhraseRow: React.FC<{
  words: PhraseWord[];
  frame: number;
  defaultSize?: number;
  defaultWeight?: 500 | 600 | 700 | 800;
  defaultColor?: string;
  gap?: number;
  dur?: number;
  style?: React.CSSProperties;
}> = ({
  words,
  frame,
  defaultSize = 84,
  defaultWeight = 800,
  defaultColor = PALETTE.ink,
  gap = 22,
  dur = 15,
  style,
}) => {
  const specs = words.map((w) => {
    const fs = w.fontSize ?? defaultSize;
    const fw = w.fontWeight ?? defaultWeight;
    const fam = w.italic ? FONT_ITALIC : FONT_PRIMARY;
    const width = measureTextWidth(w.text, `${fw} ${fs}px ${fam}`, fs);
    const p = interpolate(frame, [w.cue, w.cue + dur], [0, 1], {
      easing: EZ.amOut,
      ...CLAMP,
    });
    const sp = w.bouncy
      ? spring({
          frame: Math.max(0, frame - w.cue),
          fps: CANVAS.fps,
          config: {damping: 13, stiffness: 170, mass: 0.75},
        })
      : p;
    return {w, fs, fw, fam, width, p, sp};
  });

  // Compute dynamic effective row width so row smoothly re-centers as words enter
  let totalW = 0;
  let visibleCount = 0;
  for (const item of specs) {
    if (item.p > 0.001) {
      totalW += item.width * item.p + (visibleCount > 0 ? gap * item.p : 0);
      visibleCount++;
    }
  }

  const maxH = Math.max(...specs.map((s) => s.fs)) * 1.15;
  let cursorX = -totalW / 2;

  return (
    <div
      style={{
        position: "relative",
        width: 0,
        height: maxH,
        pointerEvents: "none",
        ...style,
      }}
    >
      {specs.map((item, idx) => {
        const {w, fs, fw, fam, width, p, sp} = item;
        if (p <= 0.001) return null;
        const x = cursorX;
        cursorX += width * p + gap * p;

        const blur = (1 - p) * 13;
        const ty = (1 - sp) * 20;
        const sc = w.bouncy ? 0.88 + 0.12 * sp : 0.94 + 0.06 * p;
        const baselineOffset = (maxH - fs) * 0.55;

        return (
          <div
            key={`${w.text}-${idx}`}
            style={{
              position: "absolute",
              left: x,
              top: baselineOffset,
              opacity: p,
              filter: blur > 0.25 ? `blur(${blur.toFixed(1)}px)` : undefined,
              transform: `translateY(${ty.toFixed(1)}px) scale(${sc.toFixed(4)})`,
              transformOrigin: "left center",
              whiteSpace: "nowrap",
            }}
          >
            <span
              style={{
                display: "inline-block",
                fontFamily: fam,
                fontSize: fs,
                fontWeight: fw,
                color: w.color ?? defaultColor,
                letterSpacing: "-0.03em",
                lineHeight: 1.05,
              }}
            >
              {w.text}
            </span>
            {w.accent && w.accent({width, height: fs})}
          </div>
        );
      })}
    </div>
  );
};
