#!/usr/bin/env python3
"""Periksa hasil mux: durasi, frame, resolusi, dan track audio."""
import json
import pathlib
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent


def probe(path: pathlib.Path) -> dict:
    out = subprocess.run(
        [
            "ffprobe", "-v", "error",
            "-count_frames",
            "-show_entries",
            "stream=codec_type,codec_name,width,height,r_frame_rate,nb_read_frames,"
            "pix_fmt,color_range,color_space,color_primaries,color_transfer,"
            "sample_rate,channels:format=duration,size",
            "-of", "json", str(path),
        ],
        check=True,
        capture_output=True,
        text=True,
    )
    return json.loads(out.stdout)


def main() -> None:
    path = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else ROOT / "out/tutorial-kalkulator.mp4")
    total = float(json.loads((ROOT / "src/data/cues.json").read_text())["meta"]["totalSec"])
    want_frames = round(total * 30)
    data = probe(path)
    streams = data["streams"]
    video = next((s for s in streams if s["codec_type"] == "video"), None)
    audio = next((s for s in streams if s["codec_type"] == "audio"), None)
    duration = float(data["format"]["duration"])
    size = int(data["format"]["size"])

    errors = []
    if not video:
        errors.append("track video tidak ada")
    else:
        if video["codec_name"] != "h264":
            errors.append(f"codec video {video['codec_name']} != h264")
        if (video["width"], video["height"]) != (1920, 1080):
            errors.append(f"resolusi {video['width']}x{video['height']} != 1920x1080")
        if video["r_frame_rate"] != "30/1":
            errors.append(f"fps {video['r_frame_rate']} != 30/1")
        if int(video["nb_read_frames"]) != want_frames:
            errors.append(f"frame {video['nb_read_frames']} != {want_frames}")
        for key, want in (
            ("pix_fmt", "yuv420p"),
            ("color_range", "tv"),
            ("color_space", "bt709"),
            ("color_primaries", "bt709"),
            ("color_transfer", "bt709"),
        ):
            if video.get(key) != want:
                errors.append(f"{key} {video.get(key)} != {want}")
    if not audio:
        errors.append("track audio tidak ada")
    elif (audio["codec_name"], int(audio["sample_rate"]), int(audio["channels"])) != ("aac", 48000, 2):
        errors.append(
            f"audio {audio['codec_name']} {audio['sample_rate']}Hz {audio['channels']}ch != aac 48000Hz 2ch"
        )
    if abs(duration - total) > 0.15:
        errors.append(f"durasi {duration:.3f}s != {total:.3f}s")
    if size < 5_000_000:
        errors.append(f"ukuran {size} byte terlalu kecil")

    if errors:
        print("FAIL:")
        for e in errors:
            print(" -", e)
        sys.exit(1)
    print(
        f"PASS — {path.name}: {video['width']}x{video['height']} {video['r_frame_rate']} "
        f"{video['nb_read_frames']} frame, {duration:.3f}s, "
        f"{video['pix_fmt']}/{video['color_range']}/{video['color_space']}, "
        f"audio {audio['codec_name']} {audio['sample_rate']}Hz {audio['channels']}ch, "
        f"{size / 1024 / 1024:.1f} MiB"
    )


if __name__ == "__main__":
    main()
