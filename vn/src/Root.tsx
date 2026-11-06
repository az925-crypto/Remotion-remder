import React from "react";
import {Composition} from "remotion";
import {CANVAS} from "./theme";
import {Background} from "./components/Background";
import {TechHeader} from "./components/TechHeader";
import {PhoneTerminalFrame} from "./components/PhoneTerminalFrame";
import {SubtitleBar} from "./components/SubtitleBar";
import {Illustrations} from "./components/Illustrations";
import {EditorialVideo} from "./editorial/EditorialVideo";

/**
 * Versi lama: rekaman ditempatkan di dalam mockup smartphone.
 * Tetap disimpan sebagai komposisi "MainClassic" agar bisa dibandingkan / dirender ulang.
 */
export const MainVideo: React.FC = () => {
  return (
    <div
      style={{
        width: CANVAS.width,
        height: CANVAS.height,
        position: "relative",
        background: "#060913",
        overflow: "hidden",
      }}
    >
      <Background />
      <TechHeader />
      <PhoneTerminalFrame />
      <Illustrations />
      <SubtitleBar />
    </div>
  );
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Versi editorial (default): full-bleed, tanpa bingkai. */}
      <Composition
        id="Main"
        component={EditorialVideo}
        durationInFrames={CANVAS.totalFrames}
        fps={CANVAS.fps}
        width={CANVAS.width}
        height={CANVAS.height}
      />

      {/* Versi lama dengan bezel smartphone. */}
      <Composition
        id="MainClassic"
        component={MainVideo}
        durationInFrames={CANVAS.totalFrames}
        fps={CANVAS.fps}
        width={CANVAS.width}
        height={CANVAS.height}
      />
    </>
  );
};
