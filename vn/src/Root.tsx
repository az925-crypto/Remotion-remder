import React from "react";
import {Composition} from "remotion";
import {CANVAS} from "./theme";
import {Background} from "./components/Background";
import {TechHeader} from "./components/TechHeader";
import {PhoneTerminalFrame} from "./components/PhoneTerminalFrame";
import {SubtitleBar} from "./components/SubtitleBar";
import {Illustrations} from "./components/Illustrations";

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
      {/* 1. Cyber Ambient Background & Grid */}
      <Background />

      {/* 2. Top Header, Progress Bar & Chapter Indicator */}
      <TechHeader />

      {/* 3. Smartphone / Terminal Bezel Frame playing Screen Video */}
      <PhoneTerminalFrame />

      {/* 4. Animated Educational Illustrations & Concept Badges */}
      <Illustrations />

      {/* 5. Subtitle Caption Bar with Keyword Highlighting */}
      <SubtitleBar />
    </div>
  );
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Main"
        component={MainVideo}
        durationInFrames={CANVAS.totalFrames}
        fps={CANVAS.fps}
        width={CANVAS.width}
        height={CANVAS.height}
      />
    </>
  );
};
