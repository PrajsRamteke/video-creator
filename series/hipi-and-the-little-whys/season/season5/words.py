"""Transcribe each line out of the finished video (voice, music and effects together) and compare it with the script.
   Run with any python; it hands the listening to the Season 3 environment."""
import json, os, re, subprocess, sys, tempfile
from pathlib import Path
HERE = Path(__file__).resolve().parent; ENV = HERE.parent / 'season3/work/env/bin/python'
if 'WORDS' not in os.environ: sys.exit(subprocess.run([str(ENV), __file__, *sys.argv[1:]], env={**os.environ, 'WORDS': '1', 'HF_HUB_OFFLINE': '1', 'TQDM_DISABLE': '1'}).returncode)
sys.path.insert(0, str(HERE)); import difflib, numpy as np, mlx_whisper
from voices import norm
ep = HERE / 'episodes' / f'ep{int(sys.argv[1]):03}'; video = next((ep / 'output').glob('*.mp4')); sec = lambda s: sum(float(x) * m for x, m in zip(s.replace(',', '.').split(':'), (3600, 60, 1)))
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(video), '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True, check=True).stdout; x = np.frombuffer(raw, np.float32)
model = str(next(Path('~/.cache/huggingface/hub/models--mlx-community--whisper-large-v3-turbo/snapshots').expanduser().glob('*'))); bad = 0; scores = []
for block in (ep / 'output/captions.en.srt').read_text().strip().split('\n\n'):
    n, when, text = block.split('\n', 2); a, b = map(sec, when.split(' --> ')); y = np.concatenate([np.zeros(4000, np.float32), x[int(max(0, a - .1) * 16000):int((b + .1) * 16000)], np.zeros(8000, np.float32)])
    got = mlx_whisper.transcribe(y, path_or_hf_repo=model, language='en', temperature=0., condition_on_previous_text=False, initial_prompt='Hipi, Buddy and Mimi.')['text'].strip(); r = difflib.SequenceMatcher(a=norm(text), b=norm(got), autojunk=False).ratio(); scores.append(r)
    if r < .75: bad += 1; print(f'{r:.2f}  {when[:8]}  "{text}"  heard: "{got}"')
print(f'{len(scores)} lines, average word match {np.mean(scores):.2f}, {bad} below 0.75')
