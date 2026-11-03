#!/usr/bin/env python3
"""Ganti frame capture real-time dengan hasil render per-frame pada rentang tertentu.

Pakai: splice_demo.py <dir-relatif> <frame-awal> <step> [jumlah-frame]
Contoh: splice_demo.py out/render-intro 0 1 676
"""
import json
import pathlib
import shutil
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
FRAMES = ROOT / "out" / "capture" / "frames"
TOTAL = round(json.loads((ROOT / "out" / "cues.json").read_text())["meta"]["totalSec"] * 30)


def main() -> None:
    src_arg = sys.argv[1] if len(sys.argv) > 1 else "out/render-demo"
    start = int(sys.argv[2]) if len(sys.argv) > 2 else 18176
    step = int(sys.argv[3]) if len(sys.argv) > 3 else 1
    src_dir = ROOT / src_arg
    files = sorted(src_dir.glob("f_*.jpg"))
    count = int(sys.argv[4]) if len(sys.argv) > 4 else len(files)
    if len(files) < count:
        raise SystemExit(f"frame kurang di {src_dir}: {len(files)} < {count}")

    for i, src in enumerate(files[:count]):
        for k in range(step):
            slot = start + i * step + k
            if slot >= TOTAL:
                continue
            shutil.copyfile(src, FRAMES / f"f_{slot:06d}.jpg")
    print(f"splice {src_arg}: {count} frame × {step} slot ({start}–{start + count * step - 1})")


if __name__ == "__main__":
    main()
