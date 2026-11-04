#!/usr/bin/env bash
# Render final: rekam komposisi Remotion real-time, render ulang bagian demo
# 10 fps, encode H.264, susun audio, lalu mux. Dipakai oleh `npm run render`.
set -euo pipefail
cd "$(dirname "$0")/.."

command -v termux-wake-lock >/dev/null && termux-wake-lock || true

echo "== 1/6 rekam frame (real-time, ±11 menit) =="
node scripts/capture_player.mjs

echo "== 2/6 render intro 30 fps + splice =="
DEMO_START=0 DEMO_END=675 DEMO_STEP=1 DEMO_OUT=render-intro node scripts/render_demo.mjs
python3 scripts/splice_demo.py out/render-intro 0 1 676

echo "== 3/6 render demo 30 fps + splice =="
DEMO_START=18176 DEMO_END=19991 DEMO_STEP=1 DEMO_OUT=render-demo node scripts/render_demo.mjs
python3 scripts/splice_demo.py out/render-demo 18176 1 1816

echo "== 4/6 encode H.264 CRF 18 =="
ffmpeg -hide_banner -loglevel warning -stats -y \
  -framerate 30 -start_number 0 -i out/capture/frames/f_%06d.jpg -frames:v 19992 \
  -vf "scale=in_range=full:out_range=tv,format=yuv420p" \
  -c:v libx264 -preset veryfast -crf 18 -color_range tv \
  -colorspace bt709 -color_primaries bt709 -color_trc bt709 \
  -movflags +faststart out/video-silent.mp4

echo "== 5/6 susun audio dari rekaman asli =="
python3 scripts/build_audio.py

echo "== 6/6 mux =="
ffmpeg -hide_banner -loglevel warning -y \
  -i out/video-silent.mp4 -i out/audio.m4a \
  -map 0:v:0 -map 1:a:0 -c copy -shortest -map_metadata -1 \
  -movflags +faststart out/tutorial-kalkulator.mp4

ffprobe -v error -show_entries \
  stream=codec_name,width,height,pix_fmt,r_frame_rate,sample_rate,channels,bit_rate \
  -show_entries format=duration,size -of default=nw=1 out/tutorial-kalkulator.mp4
echo "selesai → out/tutorial-kalkulator.mp4"
