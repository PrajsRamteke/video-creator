"""Build the reference voices from Kokoro blends (synthetic, no real person). Run once, with the Season 3 environment."""
from pathlib import Path
import numpy as np, onnxruntime as rt, soundfile as sf
from scipy.signal import resample_poly
from kokoro_onnx import Kokoro
here = Path(__file__).resolve().parent; w = here.parent / 'season3/work'; (here / 'voices').mkdir(exist_ok=True)
m = Kokoro.from_session(rt.InferenceSession(str(w / 'timed.onnx'), providers=['CPUExecutionProvider']), str(w / 'cast.bin'))
# name: voice a, voice b, share of b, register lift in per cent
CAST = dict(hipi=('af_heart', 'af_nova', .35, 128), buddy=('af_nova', 'am_puck', .42, 134), mimi=('af_bella', 'af_sky', .4, 142), nana=('bf_emma', 'bf_isabella', .4, 97))
TEXT = ["Oh wow, look at that! Can we go and see it right now?", "I found it under the big blue chair, and guess what? It was still warm!", "Come on, come on! We've got so much to do before everybody gets here."]
for who, (a, b, k, up) in CAST.items():
    if (here / 'voices' / f'{who}.wav').exists(): continue
    style = (1 - k) * m.voices[a] + k * m.voices[b]; out = []
    for t in TEXT:
        x, _ = m.create(t, voice=style, speed=.86 if who == 'nana' else .8 * 100 / up * 1.18, lang='en-us'); out += [resample_poly(x, 100, up).astype('f'), np.zeros(3000, 'f')]
    x = np.concatenate(out); sf.write(here / 'voices' / f'{who}.wav', x / abs(x).max() * .8, 24000); print(who, round(len(x) / 24000, 1), 's')
