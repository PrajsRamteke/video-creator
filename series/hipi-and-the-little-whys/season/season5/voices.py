"""Record an episode's dialogue: several takes per line, offline transcription, best take, phoneme timings.

    cache/chatterbox-env/bin/python voices.py 1            all lines that have no approved take yet
    cache/chatterbox-env/bin/python voices.py 1 --redo b5  record these lines again

Stages run in the environment that owns each model (Chatterbox, then Whisper and Kokoro from Season 3).
"""
import difflib, json, os, re, subprocess, sys
from pathlib import Path
import numpy as np, soundfile as sf

HERE = Path(__file__).resolve().parent
KENV = HERE.parent / 'season3/work/env/bin/python'
SR = 24000
# Reference clips come from references.py, already in a child's register (LIFT can nudge them).
LIFT = dict(hipi=1, buddy=1, mimi=1, nana=1)
SAY = [('Hipi', 'Hippy'), ('Mimi', 'Meemee'), ('Um...', 'Umm,')]
TAKES = int(os.environ.get('TAKES', 4))

def norm(s):
    s = s.lower().replace('hippy', 'hipi').replace('hippie', 'hipi').replace('meemee', 'mimi').replace('mimì', 'mimi').replace('’', "'").replace('-', ' ')
    num = dict(zip('1 2 3 4 5 6 38 39 30 10 67 60 11 97 98 100'.split(), ['one', 'two', 'three', 'four', 'five', 'six', 'thirty eight', 'thirty nine', 'thirty', 'ten', 'sixty seven', 'sixty', 'eleven', 'ninety seven', 'ninety eight', 'one hundred']))
    return [w for t in re.findall(r"[a-z']+|\d+", s) for w in num.get(t, t).split()]

def record(ep, ids):
    import librosa, mlx.core as mx
    from mlx_audio.tts.utils import load_model
    lines = [l for l in json.loads((ep / 'script.json').read_text())['lines'] if l[0] in ids]
    ref = {}
    for who, k in LIFT.items():
        f = ep / 'build' / f'ref-{who}.wav'
        x, _ = sf.read(HERE / 'voices' / f'{who}.wav', dtype='float32')
        sf.write(f, librosa.resample(x, orig_sr=int(SR * k), target_sr=SR), SR); ref[who] = str(f)
    model = load_model('mlx-community/chatterbox-fp16'); known = {}  # each reference voice is analysed once, not once per take
    for key, who, text, mood in lines:
        for a, b in SAY: text = text.replace(a, b)
        if who not in known: known[who] = model.prepare_conditionals(ref[who], SR, .5)
        for n in range(TAKES):
            if (ep / 'build/takes' / f'{key}-{n}.wav').exists(): continue
            mx.random.seed(100 * n + sum(map(ord, key)))
            x = np.concatenate([np.array(r.audio).reshape(-1) for r in model.generate(text=text, conds=known[who], verbose=False, exaggeration=min(1, mood + .1 * (n % 2)), cfg_weight=.5 - .2 * mood, temperature=.7)]).astype('float32')
            sf.write(ep / 'build/takes' / f'{key}-{n}.wav', x, SR)
        print('recorded', key, flush=True)

def listen(ep, ids):
    import mlx_whisper
    model = str(next(Path('~/.cache/huggingface/hub/models--mlx-community--whisper-large-v3-turbo/snapshots').expanduser().glob('*')))
    out = {}
    for key, who, text, mood in json.loads((ep / 'script.json').read_text())['lines']:
        if key not in ids: continue
        for n in range(TAKES):
            f = ep / 'build/takes' / f'{key}-{n}.wav'
            r = mlx_whisper.transcribe(str(f), path_or_hf_repo=model, language='en', temperature=0., condition_on_previous_text=False, initial_prompt='Hipi, Buddy and Mimi. Swoosh! Thirty-ten. Sixty-eleven.')
            out[f.stem] = [r['text'].strip(), difflib.SequenceMatcher(a=norm(text), b=norm(r['text']), autojunk=False).ratio()]
    print(json.dumps(out))

def phones(ep, ids):
    """Speak each line with Kokoro. Its durations give exact phoneme times to warp onto the acted take."""
    import onnxruntime as rt
    from kokoro_onnx import Kokoro
    w = HERE.parent / 'season3/work'
    m = Kokoro.from_session(rt.InferenceSession(str(w / 'timed.onnx'), providers=['CPUExecutionProvider']), str(w / 'cast.bin'))
    for key, who, text, mood in json.loads((ep / 'script.json').read_text())['lines']:
        if key not in ids: continue
        for a, b in SAY: text = text.replace(a, b)
        voice = m.voices[dict(hipi='af_heart', buddy='am_puck', mimi='af_bella', nana='bf_emma')[who]]
        ph = m.tokenizer.phonemize(text, lang='en-us'); tok = m.tokenizer.tokenize(ph)
        x, d = m.sess.run(None, {'tokens': np.array([[0, *tok, 0]], np.int64), 'style': voice[len(tok) - 1], 'speed': np.array([1], np.float32)})
        x, d = x.flatten(), d.flatten(); assert len(d) == len(ph) + 2, (ph, len(d))
        sf.write(ep / 'build/takes' / f'{key}-guide.wav', x, SR)
        (ep / 'build/takes' / f'{key}-guide.json').write_text(json.dumps([list(' ' + ph + ' '), (np.cumsum(d) * len(x) / d.sum() / SR).tolist()]))

def trim(x):
    e = np.sqrt(np.convolve(x * x, np.ones(480) / 480, 'same')); on = np.flatnonzero(e > max(.006, e.max() * .035))
    a, b = max(0, on[0] - 1000), min(len(x), on[-1] + 2600); return x[a:b]

def choose(ep, ids, heard):
    import librosa
    lines = json.loads((ep / 'script.json').read_text())['lines']; stat = {}
    for key, who, text, mood in lines:
        if key not in ids: continue
        for n in range(TAKES):
            x = trim(sf.read(ep / 'build/takes' / f'{key}-{n}.wav', dtype='float32')[0])
            p, v, _ = librosa.pyin(x, fmin=110, fmax=750, sr=SR, frame_length=1200, hop_length=480); p = p[v]
            stat[key, n] = (x, float(np.median(p)) if len(p) > 5 else 0, float(np.std(12 * np.log2(p / np.median(p)))) if len(p) > 5 else 0)
    home = {w: float(np.median([stat[k][1] for k in stat for l in lines if l[0] == k[0] and l[1] == w and stat[k][1]] or [1])) for w in LIFT}
    for key, who, text, mood in lines:
        if key not in ids: continue
        rank = []
        for n in range(TAKES):
            x, f, var = stat[key, n]; pace = len(x) / SR / max(1, len(re.findall('[aeiouy]+', text.lower())))
            said = heard[f'{key}-{n}'][1]
            rank.append((said * 10 - abs(12 * np.log2(max(f, 60) / home[who])) * .22 + min(var, 7) * .12 * (.5 + mood) - 9 * max(0, abs(pace - .27) - .13), n))
        score, n = max(rank); x = stat[key, n][0].copy()
        x[:200] *= np.linspace(0, 1, 200); x[-900:] *= np.linspace(1, 0, 900); x *= .11 / np.sqrt(np.mean(x[np.abs(x) > .01] ** 2)); x = np.tanh(x * 1.1) / 1.1
        sf.write(ep / 'voice' / f'{key}.wav', x, SR)
        g, _ = sf.read(ep / 'build/takes' / f'{key}-guide.wav', dtype='float32'); names, ends = json.loads((ep / 'build/takes' / f'{key}-guide.json').read_text())
        hop = 240; feat = lambda y: (lambda q: (q - q.mean(1, keepdims=True)) / (q.std(1, keepdims=True) + 1e-5))(librosa.feature.mfcc(y=y, sr=SR, n_mfcc=14, n_fft=720, hop_length=hop, n_mels=50))
        _, path = librosa.sequence.dtw(feat(g), feat(x), metric='cosine', step_sizes_sigma=np.array([[1, 1], [1, 2], [2, 1], [1, 0], [0, 1]]), weights_add=np.array([0, 0, 0, .12, .12])); path = path[::-1]
        warp = np.interp(np.array(ends) * SR / hop, path[:, 0], path[:, 1]) * hop / SR
        rms = librosa.feature.rms(y=x, frame_length=960, hop_length=240)[0]
        (ep / 'voice' / f'{key}.json').write_text(json.dumps(dict(who=who, text=text, dur=len(x) / SR, take=n, heard=heard[f'{key}-{n}'][0], match=round(heard[f'{key}-{n}'][1], 3), pitch=round(stat[key, n][1]), range=round(stat[key, n][2], 1), phones=[[p, round(float(t), 3)] for p, t in zip(names, warp)], rms=[round(float(r), 4) for r in rms])))
        print(f"{key:4} {who:5} take {n} match {heard[f'{key}-{n}'][1]:.2f} {len(x) / SR:4.1f}s {stat[key, n][1]:.0f}Hz ±{stat[key, n][2]:.1f}  {heard[f'{key}-{n}'][0]}")

if __name__ == '__main__':
    ep = HERE / 'episodes' / f'ep{int(sys.argv[1]):03}'; stage = os.environ.get('STAGE'); (ep / 'build/takes').mkdir(parents=True, exist_ok=True); (ep / 'voice').mkdir(exist_ok=True); (HERE / 'build').mkdir(exist_ok=True)
    every = [l[0] for l in json.loads((ep / 'script.json').read_text())['lines']]
    if stage: ids = os.environ['IDS'].split(','); dict(record=record, listen=listen, phones=phones)[stage](ep, ids); sys.exit()
    redo = sys.argv[3:] if '--redo' in sys.argv else []
    for k in redo:
        for f in (ep / 'build/takes').glob(f'{k}-[0-9]*.wav'): f.unlink()
    ids = redo or [k for k in every if not (ep / 'voice' / f'{k}.json').exists()]
    if '--pick' in sys.argv: ids = every
    def job(py, stage, ids): return subprocess.Popen([str(py), __file__, sys.argv[1]], env={**os.environ, 'STAGE': stage, 'IDS': ','.join(ids), 'HF_HUB_OFFLINE': '1', 'TQDM_DISABLE': '1'}, stdout=subprocess.PIPE, stderr=open(ep / f'build/{stage}.log', 'w'), text=True)
    if '--pick' not in sys.argv:
        jobs = [job(sys.executable, 'record', ids), job(KENV, 'phones', ids)]
        for j in jobs:
            j.communicate()
            if j.returncode: sys.exit(f'failed, see {ep}/build/*.log')
    def hear(ids): return json.loads(job(KENV, 'listen', ids).communicate()[0].strip().splitlines()[-1])
    heard = hear(ids); weak = [k for k in ids if max(heard[f'{k}-{n}'][1] for n in range(TAKES)) < .9]
    if weak and '--pick' not in sys.argv: # nobody was understood: try those lines again with more takes
        old, TAKES = TAKES, TAKES + 4; os.environ['TAKES'] = str(TAKES); job(sys.executable, 'record', weak).communicate(); again = hear(weak); choose(ep, weak, {**heard, **again}); TAKES = old
    choose(ep, [k for k in ids if k not in weak], heard)
