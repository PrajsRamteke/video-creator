"""Run inside a reel directory with the local Kokoro Python environment."""
from pathlib import Path
import json, sys
import numpy as np
import soundfile as sf
import onnxruntime as ort
from kokoro_onnx import Kokoro

work = Path(__file__).resolve().parents[1]/'series/hipi-and-the-little-whys/season/season3/work'
story = json.loads(Path('story.json').read_text())
out = Path('build')
out.mkdir(exist_ok=True)
opts = ort.SessionOptions()
opts.intra_op_num_threads = 3
opts.inter_op_num_threads = 1
session = ort.InferenceSession(str(work/'timed.onnx'), sess_options=opts, providers=['CPUExecutionProvider'])
model = Kokoro.from_session(session, str(work/'cast.bin'))
a, b, blend = story['voice']
sr = 24000
samples = np.empty(0)
cues = []
for text, speed, pause in story['lines']:
    samples = np.append(samples, np.zeros(round(pause*sr)))
    ph = model.tokenizer.phonemize(text, lang='en-us')
    tokens = model.tokenizer.tokenize(ph)
    style = (1-blend)*model.voices[a][len(tokens)-1] + blend*model.voices[b][len(tokens)-1]
    wave, durations = session.run(None, {'tokens':np.array([[0,*tokens,0]],np.int64),
        'style':style, 'speed':np.array([speed],np.float32)})
    wave = wave.flatten()
    bounds = np.cumsum(durations.flatten())*len(wave)/np.sum(durations)
    assert len(bounds) == len(ph)+2
    idx = np.flatnonzero(abs(wave)>.003)
    start, end = max(0,idx[0]-900), min(len(wave),idx[-1]+1700)
    wave = wave[start:end]
    wave[:240] *= np.linspace(0,1,240)
    wave[-480:] *= np.linspace(1,0,480)
    wave *= min(.93/np.max(abs(wave)), .137/np.sqrt(np.mean(wave**2)))
    times = [round((len(samples)+max(0,bounds[i]-start))/sr,3) for i,c in enumerate(ph) if c!=' ' and (not i or ph[i-1]==' ')]
    print(round(len(samples)/sr,2),text,ph,times,flush=True)
    assert len(times) == len(text.split()), 'Check phoneme grouping'
    samples = np.append(samples,wave)
    cues.append(dict(text=text,words=times,end=round(len(samples)/sr,3)))
samples = np.append(samples,np.zeros(round(sr*story['tail'])))
duration = np.ceil(len(samples)*30/sr)/30
print('seconds', duration)
sf.write(out/'voice.wav', samples,sr)
(out/'cues.json').write_text(json.dumps(dict(duration=duration,lines=cues),indent=2))
