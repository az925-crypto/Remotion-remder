// Registers the Hedy Lamarr short. Story = src/videos/14_hedy/.
import React, {useEffect, useState} from 'react';
import {Composition, continueRender, cancelRender, delayRender} from 'remotion';
import {Video, TOTAL} from './engine/render/Video';
import {allReady, preloadEnvs} from '@story/assets';

const WithAssets: React.FC = () => {
  const [ready, setReady] = useState(() => allReady());
  const [handle, setHandle] = useState<number | null>(() => (allReady() ? null : delayRender('hedy-env')));
  useEffect(() => { if (!ready) preloadEnvs().then(() => setReady(true)).catch((e) => cancelRender(e as Error)); }, [ready]);
  useEffect(() => { if (ready && handle !== null) continueRender(handle); }, [ready, handle]);
  void setHandle;
  if (!ready) return null;
  return <Video />;
};

export const Root = () => (<>
  <Composition id="Video" component={WithAssets} durationInFrames={TOTAL} fps={30} width={1080} height={1920} />
  <Composition id="Preview" component={WithAssets} durationInFrames={TOTAL} fps={30} width={540} height={960} />
</>);
