#!/usr/bin/env python3
"""Susun track narasi dari out/cues.json memakai potongan rekaman asli.

Tidak ada TTS, tidak ada perubahan pitch/tempo. Hanya penempatan waktu
(adelay), konversi format (48 kHz stereo), dan penggabungan (amix).
"""
import json
import pathlib
import subprocess

ROOT = pathlib.Path(__file__).resolve().parent.parent
CUES = ROOT / "out" / "cues.json"
OUT = ROOT / "out" / "audio.m4a"


def main() -> None:
    cues = json.loads(CUES.read_text())
    total = float(cues["meta"]["totalSec"])
    audio = cues["audio"]

    cmd = ["ffmpeg", "-hide_banner", "-loglevel", "error", "-y"]
    for item in audio:
        cmd += ["-i", str(ROOT / "public" / item["file"])]

    chains = []
    for i, item in enumerate(audio):
        delay_ms = round(float(item["offsetSec"]) * 1000)
        chains.append(
            f"[{i}:a]aresample=48000,"
            "aformat=sample_fmts=fltp:channel_layouts=stereo,"
            f"adelay={delay_ms}:all=1[a{i}]"
        )
    labels = "".join(f"[a{i}]" for i in range(len(audio)))
    chains.append(
        f"{labels}amix=inputs={len(audio)}:duration=longest:normalize=0,"
        f"apad=whole_dur={total},atrim=0:{total},asetpts=N/SR/TB[mix]"
    )

    cmd += [
        "-filter_complex", ";".join(chains),
        "-map", "[mix]",
        "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2",
        str(OUT),
    ]
    subprocess.run(cmd, check=True)
    print(f"audio: {OUT} ({total:.3f}s, {len(audio)} potongan)")


if __name__ == "__main__":
    main()
