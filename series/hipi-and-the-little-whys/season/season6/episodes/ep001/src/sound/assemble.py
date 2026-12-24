"""Build evenly sampled phonetic visemes, caption track and isolated dialogue stem."""
from pathlib import Path
import os,sys
ROOT=Path(__file__).resolve().parents[2];os.chdir(ROOT)
import numpy as np, json, soundfile as sf, scipy.signal as sig, textwrap
D=Path('build/audio')
SR=48000
lines=[d for s in json.load(open("timeline.json"))['shots'] for d in s['dialog']]
def stamp(t):
    t=round(t*1000)
    return f'{t//3600000:02}:{t//60000%60:02}:{t//1000%60:02},{t%1000:03}'
def pose(p):
    for group,vals in [
        ('bmp',(0,0,0)), ('fv',(.10,.05,.41)), ('ʃʒtʃdʒ',(.20,.47,.08)),
        ('zsθð',(.14,0,.70)), ('tdnɾl',(.22,0,.33)),('kɡŋhʔ',(.33,.10,.18)),
        ('iɪjeᵻ',(.41,0,.96)), ('uʊw',(.36,1,.01)),('oɔ',(.69,.95,.05)),
        ('ɜɹɚ',(.31,.64,.06)),('ɛæ',(.78,.05,.67)), ('ɑaɐʌɒ',(.93,.08,.40)),
        ('ə',(.51,.13,.38))]:
        if p in group:return vals
    return (.05,0,.1)
def lips(l,x,phones):
    # Accent marks and vowel length markers affect neighbouring visemes.
    times=[0.]; shapes=[[0.,0.,0.]]; last=0
    for j,(p,end) in enumerate(phones):
        if p in 'ˈˌ': continue
        if p=='ː' and j: p=phones[j-1][0]
        v=pose(p)
        if p==' ' and end-last<.092: continue
        if end>last:
            center=(last+end)/2
            if p in 'pbm': center=last+.012
            times.append(max(times[-1]+1e-6,center-.043))
            shapes.append(v)
            if end-last>.13:times.append(max(times[-1]+1e-6,end-.073));shapes.append(v)
        last=end
    dur=len(x)/SR
    times.append(max(times[-1]+1e-6,dur-.018)); shapes.append([0,0,0])
    points=np.linspace(0,dur,max(2,round(45*dur)))
    env=np.sqrt(np.maximum(0,sig.fftconvolve(x*x,np.full(1920,1/1920),mode='same')))
    act=np.interp(points+.018,np.arange(len(env))/SR,env)
    v=np.column_stack([np.interp(points,times,y) for y in np.array(shapes).T])
    v[:,0]*=.39+.61*np.clip(act/.102,0,1)
    v[:,1:]*=np.clip(act[:,None]/.035,.22,1)
    for j in range(3):v[:,j]=np.convolve(v[:,j],[.17,.66,.17],mode='same')
    v[0]=v[-1]=0
    for j,(p,end) in enumerate(phones):
        if p in 'pbm':
            t=np.clip(np.searchsorted(points,end-.060),0,len(points)-1)
            v[max(0,t-1):t+1]=0
    return dict(speaker=l['speaker'],start=l['time'],end=round(l['time']+dur,5),keys=np.column_stack((points+l['time'],v)).round(4).tolist())
DIALOG=np.zeros(SR*360,'f')
anim=[];srt=[]
for i,l in enumerate(lines):
    anchor=l['time']; pname=D/'takes'/l['id']
    if not pname.with_suffix('.json').exists():
        if '--partial' in sys.argv:continue
        raise FileNotFoundError(pname)
    data=json.loads(pname.with_suffix('.json').read_text())
    x,s=sf.read(pname.with_suffix('.wav'),dtype='float32')
    x=sig.resample_poly(x,2,1)
    n=i+1
    # Several Kokoro styles voice a stray vowel within the padding token.
    # Clear the pad before the first phone, allowing for early consonants.
    entry=data[0][1]
    offsets={1:.18,3:.11,5:.123,6:.10,7:.178,10:.156,13:.15,14:.126,17:.148,19:.103,21:.127,25:.126,27:.196,29:.107,30:.166,31:.175,32:.116,36:.125,37:.11,38:.11,40:.14,41:.07,42:.136,43:.15,49:.164,50:.035,52:.111,53:.161,54:.146,58:.139,60:.224,61:.121,64:.125,65:.244,70:.169,71:.172,73:.031,74:.083,75:.174,77:.142,78:.115,79:.121,80:.171,81:.158,84:.173,86:.142,87:.126,88:.192,89:.154,90:.136,92:.188,93:.192,94:.168,95:.092,97:.115,99:.023,101:.100,103:.124,105:.126}
    fadein=round(SR*offsets.get(n,max(.018,entry-.065)))
    fadeout=round(SR*min(.075,max(.015,(entry-.027)-fadein/SR)))
    x[:fadein]=0
    x[fadein:fadein+fadeout]*=np.sin(np.linspace(0,np.pi/2,fadeout))**2
    amplitude={1:.81,6:.87,14:.95,21:.83,25:.93,27:.93,29:.91,30:.80,31:.88,32:.92,39:.93,41:.84,44:.89,50:.90,60:.91,72:.95,76:.9,80:.94,81:.89,82:.87,84:.89,91:.94,92:.94,93:.95,95:.89,96:.92,100:.94,102:.9}.get(n,1.)
    start=round(anchor*SR); end=start+len(x)
    nxt=lines[n]['time'] if n<len(lines) else 359.93
    assert end/SR < nxt,(l,end/SR,nxt)
    DIALOG[start:end]=x*amplitude
    anim.append(lips(l,x,data))
    cap_end=min(nxt-.055,max(anchor+.92,end/SR+.20))
    words='\n'.join(textwrap.wrap(l['words'],42,break_long_words=False,break_on_hyphens=False))
    srt.append(f'{n}\n{stamp(anchor)} --> {stamp(cap_end)}\n{words}')
Path('build/lips.json.tmp').write_text(json.dumps(anim,allow_nan=False,separators=(',',':')))
Path('build/lips.json.tmp').replace('build/lips.json')
if len(srt)==len(lines):
    Path('output/captions.en.srt').write_text('\n\n'.join(srt)+'\n')
sf.write(D/'dialogue.wav',DIALOG,SR,subtype='PCM_24')
print('Assembled',len(anim),'speech cues.')
