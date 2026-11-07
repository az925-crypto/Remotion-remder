import React from "react";
import {useCurrentFrame, useVideoConfig} from "remotion";
import {ex} from "../theme";

interface SceneWrapperProps {
  isFirst: boolean;
  isLast: boolean;
  durationInSeconds: number;
  children: (lt: number) => React.ReactNode;
}

export const SceneWrapper: React.FC<SceneWrapperProps> = ({
  isFirst,
  isLast,
  durationInSeconds,
  children,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const lt = frame / fps;

  let x = 0;
  let k = 1;
  if (!isFirst && lt < 0.4) {
    x = 576 * (1 - ex.out(lt / 0.4));
  }
  if (!isLast && lt > durationInSeconds - 0.4) {
    const q = ex.inn((lt - (durationInSeconds - 0.4)) / 0.4);
    x = -576 * q;
    k = 1 + 0.05 * q;
  }

  const transform = `translate(${x}px, 0px) translate(288px, 512px) scale(${k}) translate(-288px, -512px)`;

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 576,
        height: 1024,
        transform,
        transformOrigin: "0 0",
      }}
    >
      <svg
        viewBox="0 0 576 1024"
        style={{width: "100%", height: "100%", display: "block"}}
      >
        {children(lt)}
      </svg>
    </div>
  );
};

export const CatchphraseWrapper: React.FC<{
  durationInSeconds: number;
  children: React.ReactNode;
}> = ({durationInSeconds, children}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const lt = frame / fps;

  let x = 0;
  let k = 1;
  if (lt < 0.4) {
    x = 576 * (1 - ex.out(lt / 0.4));
  }
  if (lt > durationInSeconds - 0.4) {
    const q = ex.inn((lt - (durationInSeconds - 0.4)) / 0.4);
    x = -576 * q;
    k = 1 + 0.05 * q;
  }

  const transform = `translate(${x}px, 0px) translate(288px, 512px) scale(${k}) translate(-288px, -512px)`;

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 576,
        height: 1024,
        transform,
        transformOrigin: "0 0",
      }}
    >
      {children}
    </div>
  );
};
