"""Run with the Season 3 work environment. Reuses the project's original
synthetic reference blends, with cue-directed pace, stress and intonation."""
from pathlib import Path
import os,sys
ROOT=Path(__file__).resolve().parents[2]
os.chdir(ROOT)
os.environ.update(OPENBLAS_NUM_THREADS='1', OMP_NUM_THREADS='2',HF_HUB_OFFLINE='1')
import numpy as np, json, soundfile as sf, scipy.signal as sig
from kokoro_onnx import Kokoro
import onnxruntime as ort
SR=24000
D=Path('build/audio')
(D/'takes').mkdir(exist_ok=True,parents=True)
W=ROOT.parents[2]/'season3/work'
opt=ort.SessionOptions()
opt.intra_op_num_threads=3
opt.inter_op_num_threads=1
m=Kokoro.from_session(ort.InferenceSession(str(W/'timed.onnx'),opt,providers=['CPUExecutionProvider']),str(W/'cast.bin'))
cast={'Hipi': ('af_heart','af_nova',.35,1.28),'Buddy': ('af_nova','am_puck',.42,1.34),'Mimi':('af_bella','af_sky',.4,1.42)}
lines=[d for s in json.load(open("timeline.json"))['shots'] for d in s['dialog']]
# Speed/dynamics personality: tender moments, comic takes, efforts, etc.
soft={1,6,12,14,18,21,25,27,28,29,30,31,32,35,39,40,43,52,53,60,61,65,72,73,76,77,80,81,82,83,84,87,91,92,93,94,95,96,97,100,102}
bright={2,3,4,5,9,10,15,16,17,19,20,22,24,34,36,41,42,44,45,49,50,56,57,63,66,67,69,71,74,85,86,88,89,90,98,103,104}
speed={1:.88,3:.89,4:.97,6:.88,11:.95,12:.96,16:.88,18:.86,27:.85,29:.81,30:.69,31:.77,32:.82,36:.86,37:.83,41:.51,42:1.,43:.86,44:.92,45:.78,50:.91,53:.79,54:.79,55:.92,56:.98,58:.95,60:.74,61:.97,63:.85,65:.79,70:.88,72:.79,73:.83,79:.60,80:.86,81:.86,82:.86,83:.80,84:.83,85:.91,86:.92,87:.73,88:.80,89:.85,90:.62,91:.86,95:.73,96:.83,97:.84,98:.98,100:.86,102:.85,104:.92,105:.87}
def shoot(l,n,available):
    a,b,k,register=cast[l['speaker']]
    style=(1-k)*m.voices[a]+k*m.voices[b]
    text=l['words'].replace('Hipi','Hippy').replace('’',"'").replace('…',',')
    text={1:"Nobody move.",2:"Buttons?",30:"I wanted one... with my face in it.",54:"Friction.",79:"One. Two. Three."}.get(n,text)
    ph=m.tokenizer.phonemize(text,lang='en-us').replace('bˈʌʔnz','bˈʌtənz')
    if n==54: ph+=' fˈɜːɹɹ.'
    if n==41: ph='wˈiːiːiː!'
    if n==44: ph='wˈiː!'
    tok=m.tokenizer.tokenize(ph)
    assert len(ph)==len(tok),(ph,tok)
    spd=speed.get(n,.86 if n in soft else .95 if n in bright else .91)
    reg=register*(.973 if n in soft else 1.017 if n in bright else 1)
    for turn in range(3):
        x,d=m.sess.run(None,dict(tokens=np.array([[0,*tok,0]],np.int64),style=style[len(tok)-1],speed=np.array([spd/register],np.float32)))
        x=x.flatten(); d=d.flatten()
        e=np.sqrt(np.maximum(0,np.convolve(x*x,np.full(400,.0025),mode='same')))
        idx=np.flatnonzero(e>max(.003,e.max()*.018))
        beg=max(0,idx[0]-1000); end=min(len(x),idx[-1]+1700)
        dur=(end-beg)/SR/reg
        if dur<=available: break
        spd*=max(1.04,1.02*dur/available)
    pos=np.cumsum(d)*len(x)/sum(d)
    x=x[beg:end]
    # Continuous varispeed with a slight arc, in semitones.
    motion=[-.8,.2,.55,0,-.55] if n in soft else [-.35,.65,.0,.3,-.2]
    if '?' in text: motion=[-.6,.3,-.55,.25,1.0]
    motion={1:[-.4,-.4,.1,-.3,-1.6],3:[.6,1.4,.5,.1,-1],4:[1.2,1.8,.5,.8,-.3],6:[0,.2,-1,-1,-2],14:[0,.35,-1,.1,-.8],29:[-1,.4,.6,-.1,-1.1],30:[-.55,.4,-.5,.6,-1.25],31:[-.5,.15,.3,-.1,-.9],41:[-1,.9,2.3,1.7,-1.3],44:[-.3,1.1,.9,-1.1,-2],50:[.7,1.4,.8,.9,-.1],60:[-.6,-.2,.5,.1,-.65],82:[-1,.4,.6,-.1,-1.1],83:[-.25,.2,.8,0,-.7],90:[-.8,.6,1.1,.35,-.3],105:[0,.9,.3,-.4,.55]}.get(n,motion)
    t=np.linspace(0,1,len(x))
    warp=np.cumsum(2**(-np.interp(t,np.linspace(0,1,len(motion)),motion)/12)/reg)
    if warp[-1]>SR*available: warp*=SR*available/warp[-1]
    y=np.interp(np.arange(round(warp[-1])),warp,np.arange(len(x)))
    # Low-pass before frequency lifting.
    x=sig.sosfilt(sig.butter(6,7900,fs=SR,output='sos'),x)
    f=np.floor(y).astype(int)
    # Four-point cubic reconstruction.
    pad=np.pad(x,2)
    u=y-f; p,q,r,s=[pad[f+j] for j in (1,2,3,4)]
    x=q+.5*u*(r-p+u*(2*p-5*q+4*r-s+u*(3*(q-r)+s-p)))
    x=sig.sosfilt(sig.butter(2,112,fs=SR,btype='highpass',output='sos'),x)
    if n==6: x=sig.sosfilt(sig.butter(2,3400,fs=SR,output='sos'),x)
    if n in (1,30,31,82): x=sig.sosfilt(sig.butter(2,6200,fs=SR,output='sos'),x)
    # Small amount of breath in the whispered lines.
    if n in (1,21,30,31,80,81,84):
        air=sig.sosfilt(sig.butter(2,[2000,7000],btype='band',fs=SR,output='sos'),np.random.default_rng(n).normal(size=len(x)))
        x+=air*np.sqrt(np.maximum(0,np.convolve(x*x,np.full(350,1/350),mode='same')))*(.13 if n in (1,30) else .067)
    x[:120]*=np.linspace(0,1,120)
    x[-700:]*=np.linspace(1,0,700)
    x*=.125/np.sqrt(np.mean(x[np.abs(x)>max(.003,.025*abs(x).max())]**2))
    x=np.tanh(1.08*x)/1.08
    ends=np.interp(pos-beg,np.arange(len(warp)),warp)/SR
    phones=[[p,round(float(t),4)] for p,t in zip(' '+ph+' ',ends)]
    return x,phones
for i in [3,4,29]+[i for i in range(len(lines)) if i not in [3,4,29]]:
    l=lines[i]; ident=l['id']; n=i+1
    if len(sys.argv)>1 and ident not in sys.argv[1:]:continue
    target=D/'takes'/ident
    if len(sys.argv)==1 and target.with_suffix('.json').exists():continue
    available=(lines[n]['time'] if n<len(lines) else 359.74)-l['time']-.19
    if n in {2,22,90}:available=min(available,{2:.90,22:.65,90:.89}[n])
    x,ph=shoot(l,n,available)
    sf.write(target.with_suffix('.wav'),x,SR,subtype='PCM_24')
    target.with_suffix('.json').write_text(json.dumps(ph))
    print(ident,l['speaker'],round(len(x)/SR,3),l['words'],flush=True)
