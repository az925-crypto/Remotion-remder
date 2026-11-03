import React, { useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import { Player, type PlayerRef } from "@remotion/player";
import { KalkulatorTutorial } from "../src/Root";
import { FPS, TOTAL_FRAMES } from "../src/timeline";

const params = new URLSearchParams(location.search);
const start = Math.max(0, Math.min(TOTAL_FRAMES - 1, Number(params.get("start") ?? 0)));
const scale = Math.max(0.25, Math.min(1, Number(params.get("scale") ?? 1)));

const App: React.FC = () => {
  const ref = useRef<PlayerRef>(null);

  useEffect(() => {
    const w = window as unknown as {
      startPlayback: () => number;
      getFrame: () => number;
      isPlaying: () => boolean;
    };
    w.startPlayback = () => {
      ref.current?.play();
      return Date.now();
    };
    w.getFrame = () => ref.current?.getCurrentFrame() ?? -1;
    w.isPlaying = () => ref.current?.isPlaying() ?? false;
  }, []);

  return (
    <Player
      ref={ref}
      component={KalkulatorTutorial}
      inputProps={{ mute: true }}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      compositionWidth={1920}
      compositionHeight={1080}
      initialFrame={start}
      autoPlay={false}
      loop={false}
      controls={false}
      clickToPlay={false}
      doubleClickToFullscreen={false}
      style={{ width: 1920 * scale, height: 1080 * scale }}
    />
  );
};

createRoot(document.getElementById("root")!).render(<App />);
