// Registers the video chosen by the VIDEO env var. Story = src/videos/<VIDEO>/.
//
// Keripik note: the story ships 7 GLB environments. `<ThreeCanvas>` draws once per Remotion frame and
// (before remotion v4.0.550) never repaints when a model mounts late, so the composition is NOT mounted
// until every GLB is parsed. The gate holds the frame with delayRender() during render and releases it
// after the state update committed (documented delayRender pattern) — the canvas' first commit then
// already contains geometry. (Same proven approach as kfc/.)
import React, {useEffect, useState} from 'react';
import {Composition, continueRender, delayRender} from 'remotion';
import {Video, TOTAL} from './engine/render/Video';
import {allReady, preloadEnvs} from '@story/assets';

const WithAssets: React.FC = () => {
  const [ready, setReady] = useState(() => allReady());
  const [handle, setHandle] = useState<number | null>(() => (allReady() ? null : delayRender('keripik-env')));
  useEffect(() => { if (!ready) preloadEnvs().then(() => setReady(true)).catch(() => setReady(true)); }, [ready]);
  useEffect(() => { if (ready && handle !== null) continueRender(handle); }, [ready, handle]);
  void setHandle;
  if (!ready) return null;
  return <Video />;
};

export const Root = () => (<>
  <Composition id="Video" component={WithAssets} durationInFrames={TOTAL} fps={30} width={1080} height={1920} />
  <Composition id="Preview" component={WithAssets} durationInFrames={TOTAL} fps={30} width={540} height={960} />
</>);
