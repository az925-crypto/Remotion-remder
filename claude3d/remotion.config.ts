import {Config} from '@remotion/cli/config';

if (process.platform === 'darwin' || process.platform === 'win32') {
  Config.setChromiumOpenGlRenderer('angle');
}
Config.setDelayRenderTimeoutInMilliseconds(180000);
