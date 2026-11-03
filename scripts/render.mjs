#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { bundle } from "@remotion/bundler";
import { openBrowser, renderMedia, renderStill, selectComposition } from "@remotion/renderer";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "out");
const STILLS = path.join(OUT, "stills");
const CHROME =
  process.env.REMOTION_CHROME ??
  "/root/.cache/ms-playwright/chromium-1234/chrome-linux/chrome";
const FPS = 30;
const stillsOnly = process.argv.includes("--stills");
const videoOnly = process.argv.includes("--video-only");

const SHOTS = [
  ["01-intro-assalam", 2.4],
  ["02-intro-name", 11.0],
  ["03-intro-calc", 15.6],
  ["04-intro-source", 19.6],
  ["05-termux-prompt", 31.0],
  ["06-pip", 39.8],
  ["07-nano-new", 44.3],
  ["08-typo-operator", 63.9],
  ["09-typo-truediv", 112.9],
  ["10-float-card", 196.0],
  ["11-can-focus", 290.4],
  ["12-swatches", 368.6],
  ["13-flow", 467.2],
  ["14-rules", 505.0],
  ["15-live-card", 584.2],
  ["16-write-prompt", 608.2],
  ["17-wrote", 610.2],
  ["18-run", 612.5],
  ["19-demo-live", 620.0],
  ["20-demo-equals", 625.6],
  ["21-demo-float", 634.2],
  ["22-demo-error", 639.9],
  ["23-demo-zero", 645.2],
  ["24-demo-keyboard", 651.0],
  ["25-outro", 665.0],
  ["26-eval-vs-ast", 103.0],
  ["27-ast-tree", 140.0],
];

fs.mkdirSync(STILLS, { recursive: true });
if (!fs.existsSync(CHROME)) throw new Error(`Chrome tidak ada: ${CHROME}`);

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
console.log(
  `komposisi ${composition.width}x${composition.height} ${composition.fps}fps ${composition.durationInFrames} frame`,
);

if (!videoOnly) {
for (const [name, sec] of SHOTS) {
  const frame = Math.min(composition.durationInFrames - 1, Math.round(sec * FPS));
  const output = path.join(STILLS, `${name}.jpeg`);
  await renderStill({
    composition,
    serveUrl,
    frame,
    output,
    imageFormat: "jpeg",
    jpegQuality: 95,
    puppeteerInstance: browser,
    overwrite: true,
  });
  console.log(`  still ${name} @ ${sec}s`);
}
}

if (stillsOnly) {
  await browser.close({ silent: true });
  console.log("stills selesai (mode --stills)");
  process.exit(0);
}

console.log("render video…");
let last = -1;
await renderMedia({
  composition,
  serveUrl,
  codec: "h264",
  outputLocation: path.join(OUT, "tutorial-kalkulator.mp4"),
  imageFormat: "jpeg",
  jpegQuality: 95,
  crf: 18,
  x264Preset: "veryfast",
  audioCodec: "aac",
  audioBitrate: "192k",
  enforceAudioTrack: true,
  concurrency: 1,
  puppeteerInstance: browser,
  chromiumOptions: { gl: "angle" },
  overwrite: true,
  onProgress: ({ progress }) => {
    const pct = Math.floor(progress * 100);
    if (pct >= last + 5) {
      last = pct;
      console.log(`  render ${pct}%`);
    }
  },
});

await browser.close({ silent: true });
console.log("selesai → out/tutorial-kalkulator.mp4");
