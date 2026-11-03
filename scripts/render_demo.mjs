#!/usr/bin/env node
// Render frame-per-frame untuk intro dan demo ponsel 30 fps.
// Hasilnya menggantikan frame capture real-time pada rentang yang sama.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { bundle } from "@remotion/bundler";
import { openBrowser, renderFrames, selectComposition } from "@remotion/renderer";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "out", process.env.DEMO_OUT ?? "render-demo");
const CHROME =
  process.env.REMOTION_CHROME ??
  "/root/.cache/ms-playwright/chromium-1234/chrome-linux/chrome";

const START = Number(process.env.DEMO_START ?? 18176);
const END = Number(process.env.DEMO_END ?? 19991);
const CONCURRENCY = Number(process.env.DEMO_CONCURRENCY ?? 3);
const STEP = Number(process.env.DEMO_STEP ?? 1);

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

console.log("bundle…");
const serveUrl = await bundle({
  entryPoint: path.join(ROOT, "src/index.ts"),
  publicDir: path.join(ROOT, "public"),
  onProgress: (p) => {
    if (p % 25 === 0) console.log(`  bundle ${p}%`);
  },
});

const browser = await openBrowser("chrome", {
  browserExecutable: CHROME,
  chromeMode: "chrome-for-testing",
  chromiumOptions: { gl: "angle" },
});
const composition = await selectComposition({
  serveUrl,
  id: "KalkulatorTutorial",
  puppeteerInstance: browser,
});
console.log(`render frame ${START}–${END} (${END - START + 1} frame, concurrency ${CONCURRENCY})`);

let last = -1;
await renderFrames({
  composition,
  serveUrl,
  inputProps: { mute: true },
  outputDir: OUT,
  imageFormat: "jpeg",
  jpegQuality: 95,
  imageSequencePattern: "f_[frame].jpg",
  frameRange: [START, END],
  everyNthFrame: STEP,
  concurrency: CONCURRENCY,
  muted: true,
  puppeteerInstance: browser,
  chromiumOptions: { gl: "angle" },
  onStart: () => undefined,
  onFrameUpdate: (done, frame) => {
    const pct = Math.floor((done / (END - START + 1)) * 100);
    if (pct >= last + 5) {
      last = pct;
      console.log(`  ${pct}% (frame ${frame})`);
    }
  },
});

await browser.close({ silent: true });
console.log(`selesai → ${OUT}`);
