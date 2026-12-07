#!/usr/bin/env python3
"""Word timings for the voice with faster-whisper -> words.json [{"w","s","e"}].
usage: python3 tools/transcribe.py public/popcorn/voice.wav src/videos/02_popcorn/words.json [model]"""
import json, sys
from faster_whisper import WhisperModel
wav, out = sys.argv[1], sys.argv[2]
model = sys.argv[3] if len(sys.argv) > 3 else 'small'
script = open('script.txt').read()
import re
prompt = re.sub(r'\[\w+\]\s*', '', script)[:800]
m = WhisperModel(model, device='cpu', compute_type='int8', cpu_threads=4)
segs, _ = m.transcribe(wav, language='id', word_timestamps=True, initial_prompt=prompt, vad_filter=False)
W = []
for s in segs:
    for w in s.words:
        W.append({'w': w.word.strip(), 's': round(w.start, 3), 'e': round(w.end, 3)})
json.dump(W, open(out, 'w'), ensure_ascii=False, indent=0)
print(len(W), 'words; last ends', W[-1]['e'] if W else None)
print(' '.join(x['w'] for x in W))
