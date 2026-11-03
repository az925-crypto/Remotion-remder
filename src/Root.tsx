import React from "react";
import {
  AbsoluteFill,
  Composition,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { Audio } from "@remotion/media";
import { CUES, FPS, TOTAL_FRAMES, stateAt } from "./timeline";
import { Intro } from "./components/Intro";
import { TerminalView, COL_W, ROW_H } from "./components/Terminal";
import { NanoView } from "./components/Nano";
import { PhoneDemo } from "./components/PhoneDemo";
import { Popups } from "./components/Popups";
import { Outro } from "./components/Outro";

const Voice: React.FC = () => (
  <>
    {CUES.audio.map((a, i) => {
      const from = Math.round(a.offsetSec * FPS);
      const dur = Math.ceil((a.durationSec + 0.15) * FPS);
      return (
        <Sequence
          key={a.file}
          from={from}
          durationInFrames={Math.max(1, Math.min(dur, TOTAL_FRAMES - from))}
          name={`VO ${i + 1} · ${a.file.split("/").pop()}`}
        >
          <Audio src={staticFile(a.file)} />
        </Sequence>
      );
    })}
  </>
);

export const KalkulatorTutorial: React.FC<{ mute?: boolean }> = ({ mute }) => {
  const frame = useCurrentFrame();
  const sec = frame / FPS;
  const mode = sec >= 611.0 ? "demo" : sec >= 43.0 ? "nano" : "terminal";
  const state = stateAt(frame);

  const cursor =
    mode === "nano"
      ? {
          x: 30 + state.cursorCol * COL_W,
          y: 48 + ROW_H * (1 + state.cursorLine - state.scroll),
        }
      : mode === "terminal"
        ? { x: 30 + 4 * COL_W, y: 48 }
        : null;

  const writePrompt = sec >= 607.75 && sec < 609.45;
  const wrote = sec >= 609.45 && sec < 611.0;
  const ctrl = (sec >= 607.75 && sec < 608.65) || (sec >= 610.55 && sec < 611.0);
  const bubble: "O" | "X" | null =
    sec >= 607.75 && sec < 608.65 ? "O" : sec >= 610.55 && sec < 611.0 ? "X" : null;

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {sec < 24.6 ? <Intro sec={sec} /> : null}

      {sec >= 24.6 && sec < 43.0 ? <TerminalView sec={sec} /> : null}

      {sec >= 43.0 && sec < 611.0 ? (
        <NanoView
          sec={sec}
          state={state}
          writePrompt={writePrompt}
          wrote={wrote}
          newFile={sec < 48.0}
          ctrl={ctrl}
          bubble={bubble}
        />
      ) : null}

      {sec >= 611.0 ? <PhoneDemo sec={sec} /> : null}

      <Popups sec={sec} cursor={cursor} mode={mode} />

      {sec >= 662.05 ? <Outro sec={sec} /> : null}

      {mute ? null : <Voice />}
    </AbsoluteFill>
  );
};

const IntroPreview: React.FC = () => <Intro sec={useCurrentFrame() / FPS} />;

const TerminalPreview: React.FC = () => (
  <TerminalView sec={35 + useCurrentFrame() / FPS} />
);

const DemoPreview: React.FC = () => (
  <PhoneDemo sec={611.0 + useCurrentFrame() / FPS} />
);


const BenchSolid: React.FC = () => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ background: "#0f1117", color: "#fff", fontFamily: "monospace", fontSize: 32 }}>frame {f}</AbsoluteFill>;
};

const BenchText: React.FC = () => {
  const f = useCurrentFrame();
  const rows = Array.from({ length: 20 }).map((_, i) => `line ${i} abcdefghijklmnopqrstuvwxyz 0123456789 ${f} `.repeat(2).slice(0, 100));
  return (
    <AbsoluteFill style={{ background: "#000", color: "#fff", fontFamily: "'JetBrains Mono', monospace", fontSize: 31, lineHeight: "43px", whiteSpace: "pre" }}>
      {rows.map((r, i) => <div key={i}>{r}</div>)}
    </AbsoluteFill>
  );
};

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="KalkulatorTutorial"
      component={KalkulatorTutorial}
      defaultProps={{ mute: false }}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={1920}
      height={1080}
    />
    <Composition
      id="Intro"
      component={IntroPreview}
      durationInFrames={Math.round(22.4 * FPS)}
      fps={FPS}
      width={1920}
      height={1080}
    />
    <Composition
      id="Terminal"
      component={TerminalPreview}
      durationInFrames={Math.round(11 * FPS)}
      fps={FPS}
      width={1920}
      height={1080}
    />
    <Composition id="BenchSolid" component={BenchSolid} durationInFrames={300} fps={30} width={1920} height={1080} />
    <Composition id="BenchText" component={BenchText} durationInFrames={300} fps={30} width={1920} height={1080} />
    <Composition
      id="Demo"
      component={DemoPreview}
      durationInFrames={Math.round((CUES.meta.totalSec - 614.0) * FPS)}
      fps={FPS}
      width={1920}
      height={1080}
    />
  </>
);
