import React from 'react';
import {Composition} from 'remotion';
import {ClaudeSpinVideo} from './ClaudeScene';
import {ClaudeBannerVideo} from './ClaudeBanner';

export const Root: React.FC = () => {
  return (
    <>
      <Composition
        id="ClaudeBanner"
        component={ClaudeBannerVideo}
        durationInFrames={240}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="ClaudeCombo"
        component={() => <ClaudeSpinVideo mode="combo" />}
        durationInFrames={240}
        fps={30}
        width={1080}
        height={1080}
      />
      <Composition
        id="ClaudeIcon"
        component={() => <ClaudeSpinVideo mode="icon" />}
        durationInFrames={240}
        fps={30}
        width={1080}
        height={1080}
      />
      <Composition
        id="ClawdMascot"
        component={() => <ClaudeSpinVideo mode="mascot" />}
        durationInFrames={240}
        fps={30}
        width={1080}
        height={1080}
      />
      <Composition
        id="ClaudeComboPortrait"
        component={() => <ClaudeSpinVideo mode="combo" />}
        durationInFrames={240}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
