"""Generate optional, local OpenVoice V2 character takes from approved Kokoro timings."""
import argparse
import hashlib
import json
import sys
from pathlib import Path

import numpy as np
import soundfile as sf
import torch
from scipy.signal import resample_poly, butter, sosfilt

root = Path(__file__).resolve().parents[2]
cache = root / 'cache/openvoice'
sys.path.insert(0, str(cache / 'OpenVoice-main'))
from openvoice.models import SynthesizerTrn

def load_model():
    cfg = json.loads((cache/'config.json').read_text())
    model = SynthesizerTrn(0, 513, n_speakers=0, **cfg['model'])
    checkpoint = cache/'checkpoint.pth'
    with checkpoint.open('rb') as stream:
        if hashlib.file_digest(stream, 'sha256').hexdigest() != '9652c27e92b6b2a91632590ac9962ef7ae2b712e5c5b7f4c34ec55ee2b37ab9e':
            raise ValueError('Incomplete or unexpected OpenVoice V2 model')
    params = torch.load(checkpoint, map_location='cpu', weights_only=True)
    model.load_state_dict(params['model'])
    return model.eval()

def read(path):
    x, rate = sf.read(path, dtype='float32')
    if x.ndim != 1 or rate != 24000 or not np.isfinite(x).all() or max(abs(x)) < .002:
        raise ValueError(f'Expected mono 24 kHz speech in {path}')
    return x

def spectrum(x):
    y = torch.from_numpy(resample_poly(x,147,160)).float()[None,:]
    y = torch.nn.functional.pad(y, (384,384), mode='reflect')
    mag = torch.stft(y,1024,hop_length=256,window=torch.hann_window(1024),
                     center=False,return_complex=True).abs()
    return torch.sqrt(mag.square() + 1e-6)

def embedding(model, waves):
    return torch.stack([model.ref_enc(spectrum(w).transpose(1,2)).unsqueeze(-1)
                        for w in waves]).mean(0)

def take(model, x, source, target, tau):
    # Pad to absorb the vocoder's final partial hop and retain exact edit length.
    lead = 2400
    spec = spectrum(np.pad(x,(lead,2400)))
    y = model.voice_conversion(spec,torch.tensor([spec.shape[-1]]),source,target,tau=tau)[0][0,0]
    y = resample_poly(y.numpy(),160,147)[lead:lead+len(x)]
    y = sosfilt(butter(2,80,fs=24000,btype='highpass',output='sos'),y)
    y *= .14 / (np.sqrt(np.mean(y*y))+1e-6)
    y[:140] *= np.linspace(0,1,140)
    y[-240:] *= np.linspace(1,0,240)
    if not np.isfinite(y).all() or len(y)!=len(x) or max(abs(y))<.01:
        raise ValueError('Invalid retake')
    return .94*np.tanh(y/.94)

@torch.inference_mode()
def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('reels',type=Path,nargs='+')
    p.add_argument('--strength',type=float,default=1.0)
    p.add_argument('--tau',type=float,default=.26)
    p.add_argument('--name',default='matched')
    p.add_argument('--only',type=int)
    p.add_argument('--base',default='kokoro')
    args=p.parse_args()
    torch.set_num_threads(4)
    model=load_model()
    refs={}
    for reel in args.reels:
        lines=json.loads((reel/'story.json').read_text())['lines']
        build=reel/'build'
        turns=[read(build/f'{args.base}-{i}.wav') for i in range(len(lines))]
        for who in dict.fromkeys(row['who'] for row in lines):
            ids=[i for i,row in enumerate(lines) if row['who']==who]
            if who not in refs:
                refs[who]=embedding(model,[read(root/'cache/snake-sound'/f'{who}.wav')])
            source=embedding(model,[np.concatenate([turns[i] for i in ids])])
            target=source+args.strength*(refs[who]-source)
            for i in ids:
                if args.only is not None and args.only!=i:
                    continue
                torch.manual_seed(518+i)
                audio=take(model,turns[i],source,target,args.tau)
                dst=build/f'{args.name}-{i}.wav'
                sf.write(dst,audio,24000)
                print(dst,round(len(audio)/24000,2),flush=True)

if __name__=='__main__':
    main()
