#!/usr/bin/env node
// Verifikasi deterministik: source, timeline, typo, popup, audio, dan demo.
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "esbuild";
import { Kalkulator } from "../src/logic/calc.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..");
const errors = [];
const notes = [];
const ok = (cond, msg) => {
  if (!cond) errors.push(msg);
};

const read = (p) => fs.readFileSync(path.join(ROOT, p), "utf8");
const sourceText = read("src/data/kalkulator.py.txt");
const sourceLines = sourceText.split("\n");
const queued = JSON.parse(read("src/data/cues.json"));

// 1. Source code persis Lampiran A
ok(sourceLines.length === 212 && sourceLines[211] === "", "source harus 211 baris + newline");
ok(sourceLines.slice(0, 211).every((l) => l.length <= 100), "ada baris source > 100 kolom");
ok(!sourceText.includes("\t"), "source tidak boleh mengandung tab");
ok(!/\s+$/.test(sourceText.slice(0, -1)), "ada trailing whitespace di source");
notes.push(`source: 211 baris, maks ${Math.max(...sourceLines.slice(0, 211).map((l) => l.length))} kolom`);

// 2. Bundle timeline.ts supaya bisa dipakai Node tanpa duplikasi logika
const tmpDir = path.join(os.tmpdir(), "kalkulator-verify");
fs.mkdirSync(tmpDir, { recursive: true });
const bundlePath = path.join(tmpDir, `timeline-${Date.now()}.mjs`);
await build({
  entryPoints: [path.join(ROOT, "src/timeline.ts")],
  bundle: true,
  format: "esm",
  platform: "node",
  outfile: bundlePath,
  logLevel: "silent",
});
const T = await import(`${pathToFileURL(bundlePath).href}?v=${Date.now()}`);
const { CUES, EVENTS, TYPOS, TOTAL_FRAMES, SOURCE_LINES, stateAt, FPS } = T;

ok(CUES.fps === 30 && FPS === 30, "fps harus 30");
ok(TOTAL_FRAMES === Math.round(CUES.meta.totalSec * FPS), "TOTAL_FRAMES tidak cocok");
ok(CUES.meta.totalSec > 600 && CUES.meta.totalSec < 700, "durasi total di luar rentang wajar");
ok(JSON.stringify(SOURCE_LINES.slice(0, 211)) === JSON.stringify(sourceLines.slice(0, 211)), "source.json beda dari kalkulator.py.txt");

// 3. Cue chunk: urut, tidak tumpang tindih, menutup semua 211 baris
let nextLine = 1;
let lastEnd = -1;
for (const c of CUES.chunks) {
  ok(c.startSec < c.endSec, `${c.id}: start >= end`);
  ok(c.startSec >= lastEnd - 1e-6, `${c.id}: tumpang tindih dengan chunk sebelumnya`);
  ok(c.lines[0] === nextLine, `${c.id}: baris mulai ${c.lines[0]}, harusnya ${nextLine}`);
  ok(c.lines[1] >= c.lines[0], `${c.id}: rentang baris terbalik`);
  nextLine = c.lines[1] + 1;
  lastEnd = c.endSec;
  const section = CUES.sections.find((s) => s.id === c.section);
  ok(section, `${c.id}: section ${c.section} tidak ada`);
  if (section) {
    ok(
      c.startSec >= section.startSec - 0.01 && c.endSec <= section.endSec + 0.01,
      `${c.id}: keluar dari batas section`,
    );
  }
}
ok(nextLine === 212, `baris yang tercakup berhenti di ${nextLine - 1}, harus 211`);

// 4. Semua typo hanya di chunk natural, tidak di komentar/angka
const typoLines = Object.keys(TYPOS).map(Number);
ok(typoLines.length >= 8, "target typo kurang dari 8");
ok(
  typoLines.every((n) => l(n)),
  "ada typo di baris yang tidak ada",
);
function l(n) {
  return n >= 1 && n <= 211;
}
const naturalTypos = CUES.chunks.filter((c) => c.typoLine);
ok(naturalTypos.length === typoLines.length, "jumlah typo di chunk tidak sama dengan daftar");
for (const c of naturalTypos) {
  ok(c.mode === "natural", `${c.id}: typo ada di mode ${c.mode}`);
  const line = SOURCE_LINES[c.typoLine - 1];
  const hash = line.indexOf("#");
  const pair = TYPOS[c.typoLine];
  ok(pair, `baris ${c.typoLine}: tidak ada pasangan typo`);
  if (pair) {
    const at = line.indexOf(pair[1]);
    ok(at >= 0, `baris ${c.typoLine}: ejaan benar tidak ditemukan`);
    ok(hash === -1 || at < hash, `baris ${c.typoLine}: typo berada di komentar`);
    ok(!/\b0x[0-9a-f]+\b/i.test(pair[0]) && !/\d/.test(pair[0]), `baris ${c.typoLine}: typo berisi angka`);
  }
}

// 5. Event: mulai di dalam chunk, selesai maksimal 1 detik setelah chunk
const chunkEvents = new Map();
for (const e of EVENTS) {
  const arr = chunkEvents.get(e.chunkId) ?? [];
  arr.push(e);
  chunkEvents.set(e.chunkId, arr);
}
for (const c of CUES.chunks) {
  const evs = chunkEvents.get(c.id) ?? [];
  ok(evs.length > 0, `${c.id}: tidak ada event ketikan`);
  if (!evs.length) continue;
  const first = evs[0].frame;
  const last = evs[evs.length - 1].frame;
  ok(first >= Math.floor(c.startSec * FPS) - 1, `${c.id}: event mulai sebelum cue`);
  ok(last <= Math.ceil((c.endSec + 1) * FPS), `${c.id}: selesai > 1 detik setelah cue`);
  const span = (last - first) / FPS;
  if (c.mode === "natural") notes.push(`${c.id}: natural ${span.toFixed(2)}s / ${(c.endSec - c.startSec).toFixed(2)}s`);
}

// 6. Simulasi buffer: harus byte-identik dengan source
const final = stateAt(TOTAL_FRAMES - 1);
const finalText = final.lines.join("\n");
ok(finalText === sourceText, "buffer akhir tidak identik dengan source");
ok(!final.lines.some((line) => line.includes("\t")), "buffer akhir mengandung tab");
for (const [n, [wrong]] of Object.entries(TYPOS)) {
  ok(!finalText.includes(wrong), `typo "${wrong}" masih ada di buffer akhir (baris ${n})`);
}

// 7. Typo benar-benar kelihatan (minimal 8 frame / 0,27 detik)
let visibleTypos = 0;
for (const n of typoLines) {
  const c = CUES.chunks.find((x) => x.typoLine === n);
  if (!c) continue;
  const wrong = TYPOS[n][0];
  let frames = 0;
  const from = Math.floor(c.startSec * FPS);
  const to = Math.ceil(c.endSec * FPS);
  for (let f = from; f <= to; f++) {
    if ((stateAt(f).lines[n - 1] ?? "").includes(wrong)) frames++;
  }
  ok(frames >= 8, `typo baris ${n}: cuma kelihatan ${frames} frame`);
  if (frames >= 8) visibleTypos++;
  notes.push(`typo L${n}: ${wrong} kelihatan ${frames} frame (${(frames / FPS).toFixed(2)}s)`);
}
ok(visibleTypos >= 8, `typo yang kelihatan cuma ${visibleTypos}`);

// 8. Audio: urut, tidak tumpang tindih, semua file ada
let prevEnd = -1;
for (const a of CUES.audio) {
  ok(fs.existsSync(path.join(ROOT, "public", a.file)), `audio hilang: ${a.file}`);
  ok(a.durationSec > 0, `durasi audio invalid: ${a.file}`);
  ok(a.offsetSec >= prevEnd - 0.001, `audio tumpang tindih: ${a.file}`);
  prevEnd = a.offsetSec + a.durationSec;
}
const lastAudio = CUES.audio[CUES.audio.length - 1];
ok(
  Math.abs(lastAudio.offsetSec + lastAudio.durationSec + 2 - CUES.meta.totalSec) < 0.05,
  "durasi total bukan akhir audio + 2 detik",
);
ok(CUES.audio.every((a) => !/tts|voice-generator|speech/i.test(a.file)), "ada file audio TTS");
ok(CUES.silenceInserted.length >= 1, "tidak ada catatan silence");
let totalSilence = 0;
for (const s of CUES.silenceInserted) {
  ok(s.durationSec <= 4.0001, `silence ${s.reason} > 4 detik`);
  totalSilence += s.durationSec;
  const before = CUES.audio.find((a) => Math.abs(a.offsetSec - (s.atSec + s.durationSec)) < 0.05);
  ok(before, `silence ${s.reason} tidak diikuti audio`);
}
ok(totalSilence <= 12.0001, `total silence ${totalSilence} > 12 detik`);
notes.push(`silence: ${CUES.silenceInserted.map((s) => `${s.durationSec}s @ ${s.atSec}s`).join(", ")}`);

// 9. Overlay: maksimal satu, total <= 25%, tidak menutupi chunk typo? (layout dicek via still)
const ov = [...CUES.overlays].sort((a, b) => a.startSec - b.startSec);
for (let i = 0; i < ov.length; i++) {
  ok(ov[i].startSec < ov[i].endSec, `${ov[i].id}: waktu overlay invalid`);
  if (i) ok(ov[i].startSec >= ov[i - 1].endSec - 1e-6, `${ov[i].id}: overlay tumpang tindih`);
}
const popupSec = ov.reduce((a, o) => a + (o.endSec - o.startSec), 0);
ok(popupSec <= CUES.meta.totalSec * 0.25, `popup ${(popupSec / CUES.meta.totalSec) * 100}% > 25%`);
notes.push(`popup: ${popupSec.toFixed(1)}s = ${((popupSec / CUES.meta.totalSec) * 100).toFixed(1)}% (${ov.length} overlay)`);

// 10. Section urut, tidak tumpang tindih; jeda hanya dari napas/silence
let cursor = 0;
for (const s of CUES.sections) {
  ok(s.startSec >= cursor - 0.01, `section ${s.id} tumpang tindih`);
  ok(s.startSec - cursor <= 4.5, `section ${s.id} jeda ${(s.startSec - cursor).toFixed(2)}s > 4.5s`);
  ok(s.endSec > s.startSec, `section ${s.id} invalid`);
  cursor = s.endSec;
}
ok(Math.abs(cursor - CUES.meta.totalSec) < 0.05, "section terakhir tidak sampai akhir video");

// 11. Demo memakai logika hasil port, bukan angka manual
const seq = JSON.parse(read("src/data/phone-seq.json"));
const k = new Kalkulator();
const snap = {};
for (const step of seq) {
  k.tekan(step.key);
  if (step.t === 619.6) snap.live = { ekspresi: k.ekspresi, besar: k.besar };
  if (step.t === 625.0) snap.first = { besar: k.besar, riwayat: [...k.riwayat] };
  if (step.t === 633.5) snap.float = { besar: k.besar, riwayat: [...k.riwayat] };
  if (step.t === 639.3) snap.err = { galat: k.galat, besar: k.besar };
  if (step.t === 644.5) snap.zero = { ekspresi: k.ekspresi, besar: k.besar };
  if (step.t === 650.3) snap.keyboard = { besar: k.besar, riwayat: [...k.riwayat] };
}
ok(snap.live?.ekspresi === "12+3*4", "demo: ekspresi live 12+3*4 salah");
ok(snap.live?.besar === "24", "demo: hasil live harus 24");
ok(snap.first?.besar === "24", "demo: hasil 12+3*4 harus 24");
ok(snap.first?.riwayat?.at(-1) === "12+3×4 = 24", "demo: riwayat pertama salah");
ok(snap.float?.besar === "0.3", "demo: 0.1+0.2 harus 0.3");
ok(snap.float?.riwayat?.at(-1) === "0.1+0.2 = 0.3", "demo: riwayat float salah");
ok(snap.err?.galat === "Tidak bisa dibagi 0", "demo: error bagi nol salah");
ok(snap.zero?.ekspresi === "5" && snap.zero?.besar === "5", "demo: 05 harus jadi 5");
ok(snap.keyboard?.besar === "42", "demo: 7*6 harus 42");
notes.push(`demo: ${seq.length} tekanan, hasil 24 / 0.3 / error / 5 / 42 OK`);

// 12. Determinisme: no Math.random / Date.now / CSS animation
const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = path.join(dir, d.name);
    if (d.isDirectory()) return d.name === "data" ? [] : walk(p);
    return /\.(ts|tsx|mjs)$/.test(d.name) ? [p] : [];
  });
for (const f of walk(path.join(ROOT, "src"))) {
  const txt = fs.readFileSync(f, "utf8");
  ok(!/Math\.random/.test(txt), `${path.relative(ROOT, f)}: pakai Math.random`);
  ok(!/Date\.now|new Date\(/.test(txt), `${path.relative(ROOT, f)}: pakai Date`);
  ok(!/transition\s*:|animation\s*:/.test(txt), `${path.relative(ROOT, f)}: pakai CSS transition/animation`);
}

// 13. Aksi kunci harus ada di cue
for (const id of ["pip-install", "nano-open", "save-nano", "run-app"]) {
  ok(CUES.actions.some((a) => a.id === id), `aksi ${id} hilang`);
}

if (errors.length) {
  console.error(`\nFAIL ${errors.length} masalah:`);
  for (const e of errors) console.error(" - " + e);
  process.exit(1);
}
console.log("PASS — semua cek timeline/audio/typo/demo");
for (const n of notes) console.log("  · " + n);
console.log(`  · durasi ${CUES.meta.totalSec.toFixed(2)}s = ${(CUES.meta.totalSec / 60).toFixed(2)} menit`);
fs.rmSync(bundlePath, { force: true });
