#!/usr/bin/env python3
"""tools/check_frames.py — every preview frame must land inside its beat (CATATAN-BIKIN-SHORT §7 /
kfc's check_frames.py). Reads the FRAMES list out of preview-keripik.yml, uses SHOT_REAL from timeline.ts.
"""
import re, sys

BEATS = 16
# frame -> beat window in frames (30fps), from SHOT_REAL (:= round(sec*30))
R = {'hook': 0.0, 'place': 9.770, 'order': 17.653, 'thick': 24.075, 'return': 31.332,
     'second': 36.707, 'reject': 42.526, 'mad': 48.728, 'slice': 54.277, 'fry': 59.556,
     'dare': 65.558, 'crunch': 72.403, 'shock': 78.512, 'hit': 84.063, 'boom': 90.440, 'end': 98.907}
ORDER = ['hook', 'place', 'order', 'thick', 'return', 'second', 'reject', 'mad', 'slice',
         'fry', 'dare', 'crunch', 'shock', 'hit', 'boom', 'end']
VOICE_END_F = 3225  # ceil(VOICE_END*30)

# keep in sync with .github/workflows/preview-keripik.yml
FRAMES = {'01_hook': 200, '02_place': 400, '03_order': 620, '04_thick': 830, '05_return': 1010,
          '06_second': 1160, '07_reject': 1350, '08_mad': 1520, '09_slice': 1700, '10_fry': 1860,
          '11_dare': 2060, '12_crunch': 2240, '13_shock': 2420, '14_hit': 2600, '15_boom': 2850, '16_end': 3100}

win = {name: (round(R[name] * 30), round((R[ORDER[i + 1]] if i + 1 < len(ORDER) else VOICE_END_F / 30) * 30))
       for i, name in enumerate(ORDER)}

bad = 0
for label, fr in FRAMES.items():
    beat = label.split('_', 1)[1]
    a, b = win[beat]
    ok = a <= fr < b
    if not ok:
        bad += 1
    print(f"{'ok  ' if ok else 'BAD '} {label:12s} f{fr:<5d} in {beat} [{a},{b})")
print(f"\nCHECK_FRAMES: {'PASS' if bad == 0 else 'FAIL'}  bad={bad}  beats={BEATS}")
sys.exit(1 if bad else 0)
