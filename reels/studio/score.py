"""Original plucked groove and spot effects. All events use seconds from the voice cut."""
from pathlib import Path
import json
import numpy as np
import soundfile as sf
cue=json.loads(Path('build/cues.json').read_text())
events=json.loads(Path('build/score.json').read_text())
sr=48000
rng=np.random.default_rng(10)
bed=np.zeros((round(sr*cue['duration']),2))
def note(start,dur,hz,amp,end=None,decay=4,pan=0,mode='pluck'):
    a=max(0,round(sr*start))
    if a>=len(bed)-48:return
    x=np.arange(min(len(bed)-a,round(dur*sr)))/sr
    u=x/dur
    f=hz if end is None else hz*(end/hz)**u
    ph=2*np.pi*np.cumsum(f+0*x)/sr
    y=np.sin(ph)
    if mode=='pluck': y+=.29*np.sin(ph*2.005)+.14*np.sin(ph*3.99)
    if mode=='bell': y+=.34*np.sin(ph*2.68)+.12*np.sin(ph*5.12)
    if mode=='brass': y+=.52*np.sin(ph*2)+.37*np.sin(ph*3)+.17*np.sin(ph*4)
    if mode=='noise':
        raw=rng.normal(size=len(x))
        y=raw-np.roll(raw,1) if hz>4000 else np.convolve(raw,np.ones(18)/4,'same')
    env=np.minimum(1,x/.004)*np.minimum(1,(dur-x)/.02)*np.exp(-decay*u)
    if mode=='wind':
        y=np.convolve(rng.normal(size=len(x)),np.ones(39)/7,'same')*(.6+.4*np.sin(ph))
        env=np.sin(np.pi*u)**3
    bed[a:a+len(x)]+=amp*(y*env)[:,None]*np.array([1-pan,1+pan])
def tone(n):return 440*2**((n-69)/12)
# A quiet rhythmic bed with a break before the last line.
beat=.397
stop=cue['lines'][-1]['words'][0]
for i,a in enumerate(np.arange(0,max(0,stop-.48),beat)):
    root=[50,46,53,48][(i//8)%4]
    note(a,.26,132,.065,51,6,mode='sin')
    note(a,.34,tone(root-12+(7 if i%4==2 else 0)),.037,mode='brass')
    note(a+.2,.09,7100,.008,decay=6,pan=(-1)**i*.28,mode='noise')
    if i%2:
        note(a,.12,2350,.021,mode='noise')
    for n in [0,3 if root==50 else 4,7]:
        note(a+.18,.16,tone(root+12+n),.013,pan=-.24)
    if i%8 in (0,1,3,6):
        note(a+.02,.32,tone(root+[24,19,0,15,0,0,22,0][i%8]),.018,pan=.28,mode='bell')
for e in events:
    a,fx=e['time'],e['fx']
    if fx=='ping': note(a,.29,885,.057,mode='bell')
    if fx=='drop': note(a-.08,.31,707,.058,106,2,mode='brass')
    if fx=='whoosh': note(a-.2,.35,126,.137,1430,mode='wind')
    if fx=='thud':
        note(a,.42,171,.16,40,5)
        note(a,.18,240,.075,mode='noise')
    if fx=='sparkle':
        for i,hz in enumerate([880,1318,1760]):note(a+i*.066,.33,hz,.043,pan=.18,mode='bell')
for i,n in enumerate([50,57,62,65,76]):
    note(cue['lines'][-1]['end']-.15+i*.067,.39,tone(n),.041,mode='bell')
bed[-4200:]*=np.linspace(1,0,4200)[:,None]
sf.write('build/score.wav',bed,sr)
