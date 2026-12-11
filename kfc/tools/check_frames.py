#!/usr/bin/env python3
"""check_frames.py — pastikan setiap frame di daftar FRAMES workflow preview benar-benar berada di dalam
beat-nya (kasus nyata: nudge frame 913 -> 920 melewati batas beat choice->recipe, jadi still memotret beat lain).

Jalankan lokal:  python3 tools/check_frames.py
Di CI dipakai sebagai step sebelum render still (gagal cepat kalau daftar frame salah).
"""
import json, re, sys

TL = 'src/videos/12_kfc/timeline.ts'
WF = '.github/workflows/preview-kfc.yml'
ORDER = ['hook', 'crash', 'check', 'choice', 'recipe', 'road', 'pitch', 'no', 'sleep', 'count', 'turn',
         'yes', 'boom', 'empire', 'sell', 'end']

tl = open(TL).read() if __import__('os').path.exists(TL) else open('../' + TL).read()
shot = json.loads(re.search(r'SHOT_REAL: Record<string, number> = (\{.*?\});', tl, re.S).group(1))
voice_end = float(re.search(r'VOICE_END = ([\d.]+)', tl).group(1))

wf = open(WF).read() if __import__('os').path.exists(WF) else open('../' + WF).read()
bad = 0
for name, fr in re.findall(r'"(\d\d_\w+):(\d+)"', wf):
    beat = name.split('_', 1)[1]
    if beat == 'probe':
        print(f"{name:14s} f={fr:>4s}  (probe, dilewati)")
        continue
    if beat not in shot:
        print(f"FAIL {name}: beat '{beat}' tidak ada di timeline")
        bad += 1
        continue
    i = ORDER.index(beat)
    start = shot[beat]
    end = shot[ORDER[i + 1]] if i + 1 < len(ORDER) else voice_end
    t = int(fr) / 30
    ok = start <= t < end
    if not ok:
        bad += 1
    print(f"{'ok  ' if ok else 'FAIL'} {name:14s} f={fr:>4s} t={t:6.2f}  beat [{start:6.2f},{end:6.2f})")

print(f"\nFRAME CHECK: {'PASS' if bad == 0 else 'FAIL'}  ({bad} frame di luar beat)")
sys.exit(0 if bad == 0 else 1)
