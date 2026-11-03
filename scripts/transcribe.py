#!/usr/bin/env python3
"""Transcribe the owner's voice files word-by-word (faster-whisper small)."""
import json
import sys
import time
from pathlib import Path

from faster_whisper import WhisperModel

ROOT = Path(__file__).resolve().parent.parent
VOICE = ROOT / "public" / "voice"
OUT = VOICE / "transcript_raw.json"


def main() -> None:
    files = sorted(
        (p for p in VOICE.glob("*.m4a")),
        key=lambda p: p.name,
    )
    model = WhisperModel("small", device="cpu", compute_type="int8", cpu_threads=4)
    result = {"model": "faster-whisper small int8", "language": "id", "files": []}
    for path in files:
        start = time.time()
        segments, info = model.transcribe(
            str(path),
            language="id",
            word_timestamps=True,
            beam_size=1,
            vad_filter=False,
        )
        words = []
        segs = []
        for seg in segments:
            segs.append({"start": seg.start, "end": seg.end, "text": seg.text.strip()})
            for w in seg.words or []:
                words.append(
                    {
                        "w": w.word,
                        "start": round(w.start, 3),
                        "end": round(w.end, 3),
                        "prob": round(w.probability, 3),
                    }
                )
        result["files"].append(
            {
                "file": path.name,
                "duration": round(info.duration, 3),
                "segments": segs,
                "words": words,
            }
        )
        print(
            f"{path.name}: {info.duration:.1f}s, {len(words)} words, "
            f"{len(words) / info.duration:.2f} w/s, {time.time() - start:.1f}s",
            flush=True,
        )
    OUT.write_text(json.dumps(result, ensure_ascii=False, indent=1))
    print("wrote", OUT)


if __name__ == "__main__":
    sys.exit(main())
