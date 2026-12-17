"""Original plucked groove and spot effects. All events use seconds from the voice cut."""
from pathlib import Path
import json
import numpy as np
import soundfile as sf
cue=json.loads(Path('build/cues.json').read_text())
def at(i,j=0): return cue['lines'][i]['words'][j]
sr=48000
rng=np.random.default_rng(10)
bed=np.zeros((round(sr*cue['duration']),2))
def note(start,dur,hz,amp,end=None,decay=4,pan=0,mode='pluck'):
    a=round(sr*start)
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
beat=.4
for i in range(44):
    a=i*beat
    root=[50,46,53,48,50,46][i//8]
    if i in [10,11,19,35,41,42,43]:continue
    note(a,.31,134,.071,51,7,mode='sin')
    note(a,.35,tone(root-12+[0,0,7,0][i%4]),.048,decay=3,mode='brass')
    if i%2:
        note(a,.16,2300,.026,decay=5,mode='noise')
        note(a,.11,322,.026,190)
    note(a+.20,.10,6900,.008,decay=6,pan=(-1)**i*.3,mode='noise')
    for n in [0,3 if root==50 else 4,7]:
        note(a+.19,.17,tone(root+12+n),.013,pan=-.24)
    if i%8 in (0,1,3,6):
        note(a+.02,.33,tone(root+[24,19,0,15,0,0,22,0][i%8]),.019,pan=.28,mode='bell')
# approach, double take, car horn
for a in [.08,.38,.7]:
    note(a,.19,148,.10,44);note(a,.097,900,.025,mode='noise')
note(at(0,4),.26,380,.057,1150)
note(at(1)-.31,.43,112,.11,800,mode='wind')
for a in [at(1,5)+.36,at(1,5)+.535]:
    for hz in [370,466]:note(a,.13,hz,.036,hz*.97,1,.2,'brass')
note(at(2)-.24,.26,704,.07,110,2,mode='brass')
for i in range(6):note(at(3)-.1+i*.237,.134,157+19*i,.032,440,pan=.2*(-1)**i,mode='brass')
note(at(3,5)+.39,.31,218,.064,62)
for idx in [4,7]:note(at(idx)-.38,.37,115,.18,1460,mode='wind')
for i in range(3):note(at(4)+i*.36,.23,440*2**(i/4),.049,mode='bell')
for idx,count in [(5,4),(6,8)]:
    for i in range(count):
        a=at(idx,3)-(count-1-i)*(.112 if idx==5 else .072)
        note(a,.131,(610 if idx==5 else 375)*2**(i/12),.041,pan=.24*(-1)**i)
    note(at(idx,3),.31,183,.1,55)
for i,hz in enumerate([880,1318,1760]):note(at(7,2)+.22+i*.075,.44,hz,.044,pan=.27,mode='bell')
note(at(8)-.22,.72,150,.148,650,mode='wind')
note(at(9)-.49,.4,1320,.053,141,decay=.95,mode='sin')
a=at(9)-.07
note(a,.5,172,.205,38,5)
note(a,.25,210,.098,mode='noise')
for i,n in enumerate([50,57,62,65,76]):note(a+.22+i*.072,.46,tone(n),.063,mode='bell')
bed[-4200:]*=np.linspace(1,0,4200)[:,None]
sf.write('build/score.wav',bed,sr)
