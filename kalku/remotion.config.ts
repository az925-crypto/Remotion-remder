import { Config } from "@remotion/cli/config";
import { existsSync } from "node:fs";

const LOCAL_CHROME = "/root/.cache/ms-playwright/chromium-1234/chrome-linux/chrome";
const CHROME = process.env.REMOTION_CHROME ?? (existsSync(LOCAL_CHROME) ? LOCAL_CHROME : null);

if (CHROME) {
  Config.setBrowserExecutable(CHROME);
  Config.setChromeMode("chrome-for-testing");
}

Config.setOverwriteOutput(true);
Config.setVideoImageFormat("jpeg");
Config.setJpegQuality(95);
Config.setChromiumOpenGlRenderer(process.env.CI ? "swangle" : "angle");
