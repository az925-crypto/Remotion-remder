import cuesJson from "./data/cues.json";
import sourceJson from "./data/source.json";

export const FPS = 30;

export type Mode = "natural" | "fast" | "timelapse";

export type Chunk = {
  id: string;
  section: string;
  lines: [number, number];
  startSec: number;
  endSec: number;
  mode: Mode;
  speedFactor: number;
  confidence: "high" | "low";
  typoLine?: number;
};

export type Overlay = {
  id: string;
  kind: "card" | "toast";
  startSec: number;
  endSec: number;
  priority: number;
  emoji?: string;
  text?: string;
};

export type CueData = {
  fps: number;
  audio: { file: string; offsetSec: number; durationSec: number }[];
  silenceInserted: { atSec: number; durationSec: number; reason: string }[];
  sections: { id: string; startSec: number; endSec: number }[];
  chunks: Chunk[];
  actions: {
    id: string;
    type: string;
    text: string;
    startSec: number;
    endSec: number;
  }[];
  overlays: Overlay[];
  meta: {
    totalSec: number;
    sourceLines: number;
    naturalTypoLanes: number[];
    droppedTypoLanes: number[];
  };
};

export const CUES = cuesJson as unknown as CueData;
export const SOURCE_LINES: string[] = (sourceJson as unknown as { lines: string[] }).lines;
export const TOTAL_SEC = CUES.meta.totalSec;
export const TOTAL_FRAMES = Math.round(TOTAL_SEC * FPS);

export const TYPOS: Record<number, [string, string]> = {
  3: ["opreator", "operator"],
  6: ["textula", "textual"],
  17: ["trudiv", "truediv"],
  23: ["safee_eval", "safe_eval"],
  29: ["ast.Binop", "ast.BinOp"],
  33: ["raies", "raise"],
  38: ["formst_number", "format_number"],
  62: ["can_focsu", "can_focus"],
  73: ["backgorund", "background"],
  101: ["compse", "compose"],
  118: ["on_button_pressde", "on_button_pressed"],
  152: ["masukan", "masukkan"],
  176: ["format_numbwr", "format_number"],
  189: ["tampilakn", "tampilkan"],
};

export type TypingEvent = {
  frame: number;
  kind: "char" | "backspace" | "enter";
  ch?: string;
  chunkId?: string;
};

const hash = (seed: string): number => {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

const mulberry = (seed: string): (() => number) => {
  let a = hash(seed);
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

type SimResult = { events: { t: number; kind: TypingEvent["kind"]; ch?: string }[]; duration: number };

const simulateChunk = (chunk: Chunk, rate: number, withTypo: boolean): SimResult => {
  const rnd = mulberry(`tgs-${chunk.id}`);
  const events: { t: number; kind: TypingEvent["kind"]; ch?: string }[] = [];
  let t = 0;
  const typo = withTypo && chunk.typoLine ? TYPOS[chunk.typoLine] : null;

  for (let lineNo = chunk.lines[0]; lineNo <= chunk.lines[1]; lineNo++) {
    const text = SOURCE_LINES[lineNo - 1] ?? "";
    const indent = text.match(/^ */)?.[0].length ?? 0;
    let i = 0;
    const rightIndex = typo ? text.indexOf(typo[1], indent) : -1;

    const typeOne = (ch: string, prev: string, indenting: boolean) => {
      let d: number;
      if (indenting) d = (0.025 + rnd() * 0.02) * rate;
      else {
        d = (0.06 + rnd() * 0.07) * rate;
        if (prev === " ") d += 0.015 * rate;
        if ("(,:".includes(prev)) d += 0.05 * rate;
      }
      t += d;
      events.push({ t, kind: "char", ch });
      i++;
    };

    while (i < indent) typeOne(text[i], i === 0 ? "" : text[i - 1], true);

    if (typo && rightIndex >= 0) {
      while (i < rightIndex) typeOne(text[i], i === 0 ? "" : text[i - 1], false);
      const [wrong, right] = typo;
      for (const ch of wrong) typeOne(ch, i === 0 ? "" : text[i - 1], false);
      t += 0.5 + rnd() * 0.12;
      let common = 0;
      while (common < wrong.length && common < right.length && wrong[common] === right[common]) common++;
      for (let k = wrong.length; k > common; k--) {
        t += 0.05 * rate;
        events.push({ t, kind: "backspace" });
        i--;
      }
      for (const ch of right.slice(common)) typeOne(ch, i === 0 ? "" : text[i - 1], false);
      while (i < text.length) typeOne(text[i], i === 0 ? "" : text[i - 1], false);
    } else {
      while (i < text.length) typeOne(text[i], i === 0 ? "" : text[i - 1], false);
    }

    t += (0.22 + rnd() * 0.18) * rate;
    events.push({ t, kind: "enter" });
  }
  return { events, duration: t };
};

const buildEvents = (): TypingEvent[] => {
  const out: TypingEvent[] = [];
  for (const chunk of CUES.chunks) {
    const W = chunk.endSec - chunk.startSec;
    const natural = simulateChunk(chunk, 1, true);
    let rate = 1;
    if (natural.duration > W * 0.98) rate = (W * 0.98) / natural.duration;
    if (chunk.mode === "timelapse") rate = Math.min(rate, 1 / chunk.speedFactor);

    let sim = simulateChunk(chunk, rate, chunk.mode === "natural");
    for (let pass = 0; pass < 3 && sim.duration > W * 0.98; pass++) {
      rate *= (W * 0.98) / sim.duration;
      sim = simulateChunk(chunk, rate, chunk.mode === "natural");
    }
    for (const e of sim.events) {
      out.push({
        frame: Math.round((chunk.startSec + e.t) * FPS),
        kind: e.kind,
        ch: e.ch,
        chunkId: chunk.id,
      });
    }
  }
  out.sort((a, b) => a.frame - b.frame);
  return out;
};

export const EVENTS: TypingEvent[] = buildEvents();

export type BufferState = {
  lines: string[];
  cursorLine: number;
  cursorCol: number;
  scroll: number;
  modified: boolean;
};

const EDIT_START_SEC = 48.234;
const SAVE_SEC = 609.45;

const buildCheckpoints = () => {
  const step = 60;
  const count = Math.ceil(TOTAL_FRAMES / step) + 1;
  const cps: { frame: number; index: number; lines: string[]; line: number; col: number }[] = [];
  let line = 0;
  let col = 0;
  let lines = [""];
  let ei = 0;
  for (let c = 0; c < count; c++) {
    const frame = c * step;
    while (ei < EVENTS.length && EVENTS[ei].frame <= frame) {
      const e = EVENTS[ei++];
      if (e.kind === "char") {
        lines[line] = (lines[line] ?? "") + e.ch;
        col++;
      } else if (e.kind === "backspace") {
        lines[line] = (lines[line] ?? "").slice(0, -1);
        col = Math.max(0, col - 1);
      } else {
        line++;
        col = 0;
        if (lines[line] === undefined) lines[line] = "";
      }
    }
    cps.push({ frame, index: ei, lines: lines.slice(), line, col });
  }
  return cps;
};

const CHECKPOINTS = buildCheckpoints();

export const stateAt = (frame: number): BufferState => {
  const cp = CHECKPOINTS[Math.min(CHECKPOINTS.length - 1, Math.floor(frame / 60))];
  const lines = cp.lines.slice();
  let line = cp.line;
  let col = cp.col;
  let ei = cp.index;
  while (ei < EVENTS.length && EVENTS[ei].frame <= frame) {
    const e = EVENTS[ei++];
    if (e.kind === "char") {
      lines[line] = (lines[line] ?? "") + e.ch;
      col++;
    } else if (e.kind === "backspace") {
      lines[line] = (lines[line] ?? "").slice(0, -1);
      col = Math.max(0, col - 1);
    } else {
      line++;
      col = 0;
      if (lines[line] === undefined) lines[line] = "";
    }
  }
  const scroll = Math.max(0, Math.min(Math.max(0, lines.length - 16), line - 15));
  return {
    lines,
    cursorLine: line,
    cursorCol: col,
    scroll,
    modified: frame >= Math.round(EDIT_START_SEC * FPS) && frame < Math.round(SAVE_SEC * FPS),
  };
};

export const chunkAt = (sec: number): Chunk | undefined =>
  CUES.chunks.find((c) => sec >= c.startSec && sec < c.endSec);

export const sectionAt = (sec: number) =>
  CUES.sections.find((s) => sec >= s.startSec && sec < s.endSec);

export const overlayAt = (sec: number): Overlay | undefined =>
  CUES.overlays.find((o) => sec >= o.startSec && sec < o.endSec);

export const TYPING_SOLID_FRAMES = 10;
