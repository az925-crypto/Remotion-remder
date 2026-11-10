import {Config} from "@remotion/cli/config";

// Runner GitHub Actions tidak punya GPU -> pakai software WebGL (swangle).
Config.setChromiumOpenGlRenderer("swangle");
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.setPixelFormat("yuv420p");
Config.setCodec("h264");
Config.setConcurrency(2);
