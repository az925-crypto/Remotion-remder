#!/usr/bin/env python3
"""Cek tag warna output Remotion: yuv420p, TV range, BT.709."""
import json
import subprocess
import sys

PATH = sys.argv[1]
out = subprocess.run(
    [
        "ffprobe", "-v", "error",
        "-select_streams", "v:0",
        "-show_entries", "stream=pix_fmt,color_range,color_space,color_primaries,color_transfer",
        "-of", "json", PATH,
    ],
    check=True,
    capture_output=True,
    text=True,
)
stream = json.loads(out.stdout)["streams"][0]
want = {
    "pix_fmt": "yuv420p",
    "color_range": "tv",
    "color_space": "bt709",
    "color_primaries": "bt709",
    "color_transfer": "bt709",
}
errors = [f"{k}={stream.get(k)} != {v}" for k, v in want.items() if stream.get(k) != v]
if errors:
    print("FAIL:", ", ".join(errors))
    sys.exit(1)
print("PASS — warna:", " ".join(f"{k}={v}" for k, v in want.items()))
