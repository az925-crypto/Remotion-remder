#!/usr/bin/env node
// Rekam komposisi Remotion secara real-time lewat CDP screencast.
// Menghasilkan frame 30fps (duplikasi bila capture drop) tanpa render per-frame.
import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PLAYER = path.join(ROOT, "out", "player");
const CAP = path.join(ROOT, "out", "capture");
const FRAMES = path.join(CAP, "frames");
const CHROME =
  process.env.CAPTURE_CHROME ??
  "/root/.cache/ms-playwright/chromium_headless_shell-1234/chrome-linux/headless_shell";
const START = Number(process.env.START ?? 0);
const LIMIT = Number(process.env.CAPTURE_SECONDS ?? 0);
const QUALITY = Number(process.env.CAPTURE_QUALITY ?? 95);
const SCALE = Number(process.env.CAPTURE_SCALE ?? 1);
const VW = Math.round(1920 * SCALE);
const VH = Math.round(1080 * SCALE);
const FPS = 30;
const cues = JSON.parse(fs.readFileSync(path.join(ROOT, "out", "cues.json"), "utf8"));
const TOTAL_FRAMES = Math.round(cues.meta.totalSec * FPS);

fs.rmSync(FRAMES, { recursive: true, force: true });
fs.mkdirSync(FRAMES, { recursive: true });
fs.mkdirSync(PLAYER, { recursive: true });

console.log("bundle player…");
await build({
  entryPoints: [path.join(ROOT, "scripts", "player.tsx")],
  bundle: true,
  outfile: path.join(PLAYER, "bundle.js"),
  format: "iife",
  platform: "browser",
  target: "chrome110",
  jsx: "automatic",
  define: { "process.env.NODE_ENV": '"production"' },
  logLevel: "warning",
});

fs.writeFileSync(
  path.join(PLAYER, "index.html"),
  `<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;padding:0;background:#000;overflow:hidden;width:1920px;height:1080px}</style></head><body><div id="root"></div><script src="/bundle.js"></script></body></html>`,
);

const mime = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const server = http.createServer((req, res) => {
  const url = (req.url ?? "/").split("?")[0];
  const file = path.join(PLAYER, url === "/" ? "index.html" : url.replace(/^\/+/, ""));
  if (!file.startsWith(PLAYER) || !fs.existsSync(file)) {
    res.writeHead(404).end("no");
    return;
  }
  res.writeHead(200, { "Content-Type": mime[path.extname(file)] ?? "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
});
await new Promise((resolve) => server.listen(8123, "127.0.0.1", resolve));
console.log("server http://127.0.0.1:8123");

const profile = "/tmp/opencode/chrome-player";
fs.rmSync(profile, { recursive: true, force: true });
fs.mkdirSync(profile, { recursive: true });
const chrome = spawn(
  CHROME,
  [
    "--headless=new",
    "--no-sandbox",
    "--disable-setuid-sandbox",
    "--disable-dev-shm-usage",
    "--no-zygote",
    "--mute-audio",
    "--hide-scrollbars",
    "--force-device-scale-factor=1",
    `--window-size=${VW},${VH}`,
    "--disable-background-timer-throttling",
    "--disable-renderer-backgrounding",
    "--disable-backgrounding-occluded-windows",
    "--autoplay-policy=no-user-gesture-required",
    "--remote-debugging-port=0",
    `--user-data-dir=${profile}`,
    "about:blank",
  ],
  { stdio: ["ignore", "ignore", "pipe"] },
);
chrome.stderr.on("data", (d) => {
  const s = String(d);
  if (/DevTools listening|ERROR|FATAL/.test(s)) process.stderr.write(s);
});

const portFile = path.join(profile, "DevToolsActivePort");
for (let i = 0; i < 200 && !fs.existsSync(portFile); i++) await new Promise((r) => setTimeout(r, 100));
if (!fs.existsSync(portFile)) throw new Error("Chrome tidak membuka DevTools port");
const dbgPort = fs.readFileSync(portFile, "utf8").split("\n")[0].trim();

const targets = await (await fetch(`http://127.0.0.1:${dbgPort}/json/list`)).json();
const page = targets.find((t) => t.type === "page");
if (!page) throw new Error("target page tidak ada");

const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((res, rej) => {
  ws.addEventListener("open", res, { once: true });
  ws.addEventListener("error", rej, { once: true });
});

let nextId = 0;
const pending = new Map();
const listeners = new Map();
ws.addEventListener("message", (ev) => {
  const msg = JSON.parse(String(ev.data));
  if (msg.id) {
    const p = pending.get(msg.id);
    if (!p) return;
    pending.delete(msg.id);
    if (msg.error) p.reject(new Error(msg.error.message));
    else p.resolve(msg.result);
    return;
  }
  const list = listeners.get(msg.method);
  if (list) for (const fn of list) fn(msg.params);
});
const send = (method, params = {}) =>
  new Promise((resolve, reject) => {
    const id = ++nextId;
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });
const on = (method, fn) => {
  const arr = listeners.get(method) ?? [];
  arr.push(fn);
  listeners.set(method, arr);
};

await send("Page.enable");
await send("Runtime.enable");
await send("Emulation.setDeviceMetricsOverride", {
  width: VW,
  height: VH,
  deviceScaleFactor: 1,
  mobile: false,
});
const loaded = new Promise((r) => on("Page.loadEventFired", r));
await send("Page.navigate", { url: `http://127.0.0.1:8123/index.html?start=${START}&scale=${SCALE}` });
await loaded;

for (let i = 0; i < 200; i++) {
  const r = await send("Runtime.evaluate", {
    expression: "typeof window.startPlayback === 'function' && document.fonts.status === 'loaded'",
    returnByValue: true,
  });
  if (r.result.value === true) break;
  await new Promise((res) => setTimeout(res, 100));
}
await send("Runtime.evaluate", { expression: "document.fonts.ready", awaitPromise: true });

// Waktu dinding → frame Player. Player bisa tertinggal dari jam dinding saat
// adegan berat, jadi frame screencast dipetakan lewat sampel getFrame(), bukan
// lewat selisih timestamp saja.
const clock = [];
let sampling = false;
const sampleFrame = async () => {
  if (sampling) return;
  sampling = true;
  try {
    const r = await send("Runtime.evaluate", {
      expression: "window.getFrame()",
      returnByValue: true,
    });
    const f = Number(r.result.value);
    if (Number.isFinite(f) && f >= 0) clock.push({ wall: Date.now() / 1000, frame: f });
  } catch {
    // abaikan sampel yang gagal
  } finally {
    sampling = false;
  }
};
setInterval(sampleFrame, 80);

const frameAtWall = (wall) => {
  if (clock.length === 0) return -1;
  let lo = 0;
  let hi = clock.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (clock[mid].wall < wall) lo = mid + 1;
    else hi = mid;
  }
  let best = clock[lo];
  if (lo > 0 && Math.abs(clock[lo - 1].wall - wall) < Math.abs(best.wall - wall)) {
    best = clock[lo - 1];
  }
  return best.frame;
};

let lastSlot = -1;
let captured = 0;
let written = 0;
let pendingWrites = 0;
let tsOffset = null;
let lagSum = 0;
let lagN = 0;

on("Page.screencastFrame", ({ data, metadata, sessionId }) => {
  send("Page.screencastFrameAck", { sessionId }).catch(() => {});
  const now = Date.now() / 1000;
  if (tsOffset === null) {
    tsOffset = now - metadata.timestamp;
    console.log(
      `frame pertama ts=${metadata.timestamp.toFixed(3)} offset=${tsOffset.toFixed(3)}s`,
    );
  }
  const wall = metadata.timestamp + tsOffset;
  const f = frameAtWall(wall);
  if (f < 0) return;
  const slot = Math.round(f);
  lagSum += now - wall;
  lagN++;
  if (slot < 0 || slot >= TOTAL_FRAMES) return;
  captured++;
  if (slot <= lastSlot) return;
  lastSlot = slot;
  if (pendingWrites > 80) return;
  pendingWrites++;
  const file = path.join(FRAMES, `f_${String(slot).padStart(6, "0")}.jpg`);
  fs.promises
    .writeFile(file, Buffer.from(data, "base64"))
    .then(() => {
      written++;
    })
    .catch((e) => console.error("write", e.message))
    .finally(() => {
      pendingWrites--;
    });
});

await send("Page.startScreencast", {
  format: "jpeg",
  quality: QUALITY,
  maxWidth: VW,
  maxHeight: VH,
  everyNthFrame: 1,
});
await new Promise((r) => setTimeout(r, 400));
await send("Runtime.evaluate", { expression: "window.startPlayback()", returnByValue: true });
console.log("play mulai");

const wallStart = Date.now();
let lastFrame = -1;
let lastLog = 0;
let maxFrame = 0;
const limit = LIMIT > 0 ? LIMIT : 666.413;
const totalSlots = TOTAL_FRAMES;
for (;;) {
  await new Promise((r) => setTimeout(r, 2000));
  const r = await send("Runtime.evaluate", {
    expression: "window.getFrame()",
    returnByValue: true,
  });
  const f = Number(r.result.value);
  const sec = (Date.now() - wallStart) / 1000;
  if (f > maxFrame) maxFrame = f;
  if (f !== lastFrame && sec - lastLog > 15) {
    lastLog = sec;
    lastFrame = f;
    console.log(
      `  t=${sec.toFixed(0)}s frame ${f.toFixed(0)}/${TOTAL_FRAMES} captured=${captured} written=${written}`,
    );
  }
  // Beri kelonggaran 40 detik supaya Player yang sempat tertinggal tetap
  // mencapai frame terakhir sebelum capture dihentikan.
  const wrapped = maxFrame > TOTAL_FRAMES - 300 && f < maxFrame - 300;
  if (wrapped || f >= TOTAL_FRAMES - 1 || sec >= limit + 40) break;
}

await send("Page.stopScreencast").catch(() => {});
ws.close();
chrome.kill("SIGKILL");
server.close();
while (pendingWrites > 0) await new Promise((r) => setTimeout(r, 100));

const files = fs
  .readdirSync(FRAMES)
  .filter((f) => f.endsWith(".jpg"))
  .sort();
console.log(`capture selesai: ${captured} frame event, ${files.length} slot tersimpan`);

if (files.length === 0) throw new Error("tidak ada frame ter-capture");
const have = new Set(files.map((f) => Number(f.slice(2, 8))));
const first = Math.min(...have);
let prev = path.join(FRAMES, `f_${String(first).padStart(6, "0")}.jpg`);
let filled = 0;
for (let i = 0; i < totalSlots; i++) {
  const file = path.join(FRAMES, `f_${String(i).padStart(6, "0")}.jpg`);
  if (have.has(i)) {
    prev = file;
  } else {
    fs.linkSync(prev, file);
    filled++;
  }
}
console.log(`slot kosong diisi duplikat: ${filled}`);
fs.writeFileSync(
  path.join(CAP, "meta.json"),
  JSON.stringify({
    captured,
    files: files.length,
    filled,
    quality: QUALITY,
    totalSlots,
    avgDeliveryLagSec: lagN ? lagSum / lagN : null,
  }),
);
console.log("selesai");
process.exit(0);
