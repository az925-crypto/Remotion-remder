#!/usr/bin/env python3
"""Build out/cues.json + src/data/cues.json from the owner's voice files."""
import json
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
VOICE = ROOT / "public" / "voice"
OUT = ROOT / "out"
SRC = ROOT / "src" / "data" / "kalkulator.py.txt"
FPS = 30

# narrative order: (path, extra silence inserted before this file, reason)
AUDIO_ORDER = [
    ("AUD-20261028-WA0035.m4a", 0.0, None),
    ("fixes/Perekaman standar 1.mp3", 4.0, "pip install textual"),
    ("AUD-20261029-WA0005.m4a", 0.0, None),
    ("fixes/Perekaman standar 2.mp3", 0.0, None),
    ("fixes/Perekaman standar 3.mp3", 0.0, None),
    ("AUD-20261028-WA0038.m4a", 0.0, None),
    ("AUD-20261028-WA0041.m4a", 0.0, None),
    ("AUD-20261028-WA0034.m4a", 0.0, None),
    ("AUD-20261028-WA0033.m4a", 0.0, None),
    ("AUD-20261028-WA0043.m4a", 0.0, None),
    ("AUD-20261028-WA0040.m4a", 0.0, None),
    ("AUD-20261028-WA0039.m4a", 0.0, None),
    ("fixes/Perekaman standar 4.mp3", 0.0, None),
    ("AUD-20261029-WA0002.m4a", 0.0, None),
    ("AUD-20261028-WA0036.m4a", 0.0, None),
    ("AUD-20261028-WA0037.m4a", 0.0, None),
    ("AUD-20261028-WA0042.m4a", 0.0, None),
    ("AUD-20261029-WA0001.m4a", 0.0, None),
    ("AUD-20261029-WA0000.m4a", 0.0, None),
    ("AUD-20261029-WA0003.m4a", 4.0, "simpan nano"),
    ("fixes/Perekaman standar 5.mp3", 0.0, None),
]
GAP = 0.4

# (id, line_start, line_end, start, end, typo_line)
CHUNKS = [
    ("b2-imports", 1, 2, 48.234, 62.0, None),
    ("b2-operator", 3, 3, 62.0, 68.3, 3),
    ("b2-re", 4, 4, 68.3, 77.6, None),
    ("b2-textual-5", 5, 5, 77.6, 80.8, None),
    ("b2-textual-6", 6, 6, 80.8, 85.6, 6),
    ("b2-textual-78", 7, 8, 85.6, 90.3, None),
    ("b2-operators", 9, 10, 90.3, 97.934, None),
    ("b3-comment", 11, 12, 98.334, 104.0, None),
    ("b3-ops-1316", 13, 16, 104.0, 110.0, None),
    ("b3-ops-div", 17, 17, 110.0, 114.1, 17),
    ("b3-ops-1820", 18, 20, 114.1, 118.736, None),
    ("b3-safe-2122", 21, 22, 119.136, 123.5, None),
    ("b3-safe-def", 23, 23, 123.5, 129.5, 23),
    ("b3-walk", 24, 28, 129.5, 146.0, None),
    ("b3-binop", 29, 29, 146.0, 152.5, 29),
    ("b3-unary", 30, 30, 152.5, 158.0, None),
    ("b3-31-32", 31, 32, 165.375, 175.0, None),
    ("b3-raise", 33, 33, 175.0, 180.7, 33),
    ("b3-parser", 34, 35, 180.7, 185.235, None),
    ("b3-format-def", 36, 37, 185.635, 193.0, None),
    ("b3-format-38", 38, 38, 193.0, 200.0, 38),
    ("b3-format-rest", 39, 43, 200.0, 225.805, None),
    ("b3-pretty", 44, 47, 226.205, 245.175, None),
    ("b4-buttons", 48, 57, 245.575, 276.1, None),
    ("b4-special", 58, 59, 276.1, 282.7, None),
    ("b4-key-class", 60, 61, 282.7, 287.0, None),
    ("b4-key-62", 62, 62, 287.0, 293.0, 62),
    ("b4-key-rest", 63, 65, 293.0, 304.245, None),
    ("b5-css-6672", 66, 72, 304.645, 313.0, None),
    ("b5-screen", 73, 73, 313.0, 326.0, 73),
    ("b5-box", 74, 77, 326.0, 337.5, None),
    ("b5-text", 78, 83, 337.5, 348.0, None),
    ("b5-grid", 84, 84, 348.0, 355.145, None),
    ("b5-button", 85, 86, 355.545, 366.0, None),
    ("b5-colors", 87, 90, 366.0, 382.0, None),
    ("b5-end", 91, 91, 382.0, 389.505, None),
    ("b6-92-94", 92, 94, 389.905, 397.0, None),
    ("b6-init", 95, 99, 397.0, 410.0, None),
    ("b6-compose", 100, 100, 410.0, 415.0, None),
    ("b6-compose-101", 101, 101, 415.0, 421.5, 101),
    ("b6-compose-rest", 102, 112, 421.5, 436.415, None),
    ("b6-mount", 113, 115, 441.634, 450.234, None),
    ("b7-116-117", 116, 117, 450.634, 456.5, None),
    ("b7-118", 118, 118, 456.5, 463.0, 118),
    ("b7-key", 119, 130, 463.0, 476.554, None),
    ("b8-tekan", 131, 133, 476.954, 496.114, None),
    ("b8-branch", 134, 149, 496.514, 516.0, None),
    ("b8-150-151", 150, 151, 516.0, 523.0, None),
    ("b8-152", 152, 152, 523.0, 529.5, 152),
    ("b8-rules", 153, 170, 529.5, 538.264, None),
    ("b8-hitung-171175", 171, 175, 538.664, 545.0, None),
    ("b8-176", 176, 176, 545.0, 551.0, 176),
    ("b8-hitung-rest", 177, 186, 551.0, 568.084, None),
    ("b9-187188", 187, 188, 568.484, 574.0, None),
    ("b9-189", 189, 189, 574.0, 580.5, 189),
    ("b9-live", 190, 199, 580.5, 592.0, None),
    ("b9-errors", 200, 204, 592.0, 599.0, None),
    ("b9-end", 205, 211, 599.0, 607.394, None),
]

TYPOS = {
    3: ("opreator", "operator"),
    6: ("textula", "textual"),
    17: ("trudiv", "truediv"),
    23: ("safee_eval", "safe_eval"),
    29: ("ast.Binop", "ast.BinOp"),
    33: ("raies", "raise"),
    38: ("formst_number", "format_number"),
    62: ("can_focsu", "can_focus"),
    73: ("backgorund", "background"),
    101: ("compse", "compose"),
    118: ("on_button_pressde", "on_button_pressed"),
    152: ("masukan", "masukkan"),
    176: ("format_numbwr", "format_number"),
    189: ("tampilakn", "tampilkan"),
}


def probe(path: Path) -> float:
    return float(
        subprocess.check_output(
            [
                "ffprobe",
                "-v",
                "error",
                "-show_entries",
                "format=duration",
                "-of",
                "default=nw=1:nk=1",
                str(path),
            ]
        ).decode()
    )


def est_natural(line_texts: list[str], typo: bool) -> float:
    chars = sum(len(t) for t in line_texts)
    return chars * 0.072 + len(line_texts) * 0.35 + (1.15 if typo else 0.0)


def main() -> None:
    source = SRC.read_text()
    lines = source.split("\n")
    assert len(lines) == 212 and lines[-1] == "", "source must be 211 lines + newline"
    OUT.mkdir(exist_ok=True)
    (ROOT / "src" / "data").mkdir(parents=True, exist_ok=True)

    audio = []
    inserts = []
    t = 0.0
    for i, (rel, insert, reason) in enumerate(AUDIO_ORDER):
        if i:
            t += GAP
        if insert:
            inserts.append(
                {
                    "atSec": round(t, 3),
                    "durationSec": insert,
                    "reason": reason,
                }
            )
            t += insert
        dur = probe(VOICE / rel)
        audio.append(
            {
                "file": f"voice/{rel}",
                "offsetSec": round(t, 3),
                "durationSec": round(dur, 3),
            }
        )
        t += dur
    total = t + 2.0

    sections = [
        ("intro", 0.0, 23.2),
        ("b1", 23.2, 47.834),
        ("b2", 48.234, 97.934),
        ("b3", 98.334, 245.175),
        ("b4", 245.575, 304.245),
        ("b5", 304.645, 389.505),
        ("b6", 389.905, 450.234),
        ("b7", 450.634, 476.554),
        ("b8", 476.954, 568.084),
        ("b9", 568.484, 607.394),
        ("b10", 611.794, 664.372),
        ("outro", 664.372, round(total, 3)),
    ]

    chunks = []
    natural = []
    dropped = []
    for cid, a, b, start, end, typo_line in CHUNKS:
        texts = lines[a - 1 : b]
        T = est_natural(texts, typo_line is not None)
        W = end - start
        typo_kept = typo_line
        if T <= W * 0.98:
            mode, factor = "natural", 1.0
        elif T <= 1.5 * W:
            mode, factor = "fast", round(W / T, 2)
            typo_kept = None
        else:
            n = min(8.0, max(0.5, round((T / W) * 2) / 2))
            mode, factor = "timelapse", n
            typo_kept = None
        if typo_line and not typo_kept:
            dropped.append((cid, typo_line))
        if mode == "natural" and typo_kept:
            natural.append(typo_line)
        chunks.append(
            {
                "id": cid,
                "section": cid.split("-")[0],
                "lines": [a, b],
                "startSec": round(start, 3),
                "endSec": round(end, 3),
                "mode": mode,
                "speedFactor": factor,
                "confidence": "high",
                **({"typoLine": typo_line} if typo_line else {}),
            }
        )

    actions = [
        {"id": "pip-install", "type": "command", "text": "pip install textual", "startSec": 36.767, "endSec": 39.0},
        {"id": "nano-open", "type": "command", "text": "nano kalkulator.py", "startSec": 40.767, "endSec": 43.0},
        {"id": "save-nano", "type": "keys", "text": "C-o Enter C-x", "startSec": 607.694, "endSec": 611.694},
        {"id": "run-app", "type": "command", "text": "python kalkulator.py", "startSec": 611.794, "endSec": 614.2},
    ]
    tap_times = {
        "12+3x4": [617.5, 617.9, 618.3, 618.7, 619.2, 619.6],
        "equals-1": [625.0],
        "0.1+0.2": [629.2, 629.6, 630.0, 630.7, 631.1, 631.5, 631.9],
        "equals-2": [633.5],
        "5/0": [637.2, 637.8, 638.2, 638.6],
        "equals-3": [639.3],
        "05": [643.3, 643.9, 644.5],
        "keyboard-clear": [648.2],
        "keyboard": [649.0, 649.4, 649.8, 650.3],
    }
    for group, times in tap_times.items():
        for i, ts in enumerate(times):
            actions.append(
                {
                    "id": f"{group}-{i}",
                    "type": "key" if group == "keyboard" else "tap",
                    "text": "",
                    "startSec": ts,
                    "endSec": round(ts + 0.2, 3),
                }
            )

    # ordered list for the phone screen's actual key sequence
    phone_seq = [
        (617.5, "1"), (617.9, "2"), (618.3, "+"), (618.7, "3"),
        (619.2, "*"), (619.6, "4"), (625.0, "equals"),
        (629.2, "0"), (629.6, "."), (630.0, "1"), (630.7, "+"),
        (631.1, "0"), (631.5, "."), (631.9, "2"), (633.5, "equals"),
        (637.2, "clear"), (637.8, "5"), (638.2, "/"), (638.6, "0"), (639.3, "equals"),
        (643.3, "clear"), (643.9, "0"), (644.5, "5"),
        (648.2, "clear"), (649.0, "7"), (649.4, "*"), (649.8, "6"), (650.3, "equals"),
    ]
    (ROOT / "src" / "data" / "phone-seq.json").write_text(
        json.dumps([{"t": a, "key": k} for a, k in phone_seq], indent=1)
    )

    cards = [
        ("eval-vs-ast", 98.5, 108.5),
        ("ast-tree", 129.5, 149.5),
        ("float-card", 193.5, 209.5),
        ("can-focus", 287.0, 297.0),
        ("swatches", 366.5, 376.5),
        ("flow", 465.0, 477.0),
        ("rules", 500.0, 526.0),
        ("live-result", 580.5, 596.5),
    ]
    toasts = [
        ("toast-install", 36.9, 39.2, "📦", "Install Textual"),
        ("toast-success", 42.9, 45.4, "✅", "Textual terinstall"),
        ("toast-nano", 43.2, 46.0, "📝", "Buat kalkulator.py"),
        ("toast-import", 48.4, 51.4, "📚", "Import modul"),
        ("toast-eval", 119.2, 122.2, "🛡️", "Tanpa eval(), pakai ast"),
        ("toast-saved", 611.0, 613.5, "💾", "Tersimpan"),
        ("toast-run", 612.0, 614.0, "▶️", "Jalankan!"),
        ("toast-error", 639.3, 641.6, "✅", "Error, tidak crash"),
    ]
    overlays = []
    for cid, a, b in cards:
        overlays.append({"id": cid, "kind": "card", "startSec": a, "endSec": b, "priority": 2})
    for cid, a, b, emoji, text in toasts:
        overlays.append(
            {
                "id": cid,
                "kind": "toast",
                "startSec": a,
                "endSec": b,
                "priority": 1,
                "emoji": emoji,
                "text": text,
            }
        )

    # drop any overlay that overlaps a higher-priority one; never defer
    kept = []
    for ov in sorted(overlays, key=lambda o: (-o["priority"], o["startSec"])):
        if all(ov["endSec"] <= k["startSec"] or ov["startSec"] >= k["endSec"] for k in kept):
            kept.append(ov)
    kept.sort(key=lambda o: o["startSec"])

    data = {
        "fps": FPS,
        "audio": audio,
        "silenceInserted": inserts,
        "sections": [{"id": a, "startSec": b, "endSec": c} for a, b, c in sections],
        "chunks": chunks,
        "actions": actions,
        "overlays": kept,
        "meta": {
            "totalSec": round(total, 3),
            "sourceLines": 211,
            "naturalTypoLanes": natural,
            "droppedTypoLanes": dropped,
        },
    }
    text = json.dumps(data, ensure_ascii=False, indent=1)
    (ROOT / "src" / "data" / "cues.json").write_text(text)
    (OUT / "cues.json").write_text(text)
    (ROOT / "src" / "data" / "source.json").write_text(
        json.dumps({"lines": lines, "text": source}, ensure_ascii=False, indent=1)
    )

    print(f"total {total:.2f}s = {total/60:.2f} min, audio files {len(audio)}")
    print(f"chunks {len(chunks)}, overlays {len(kept)}")
    print("natural typo lines:", natural)
    print("dropped typo lines:", dropped)
    popup = sum(o["endSec"] - o["startSec"] for o in kept)
    print(f"popup {popup:.1f}s = {popup/total*100:.1f}%")
    for c in chunks:
        print(
            f"{c['id']:18} L{c['lines'][0]:3}-{c['lines'][1]:3} "
            f"{c['startSec']:7.2f}-{c['endSec']:7.2f} {c['mode']:9} x{c['speedFactor']} "
            f"{'typo L'+str(c.get('typoLine')) if c.get('typoLine') else ''}"
        )


if __name__ == "__main__":
    main()
