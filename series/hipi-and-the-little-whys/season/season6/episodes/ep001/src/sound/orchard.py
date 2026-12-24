"""A small deterministic acoustic instrument kit. No samples or external media."""
import numpy as np, scipy.signal as sig, soundfile as sf, math, os
from pathlib import Path
ROOT=Path(__file__).resolve().parents[2];os.chdir(ROOT)
D=Path('build/audio');D.mkdir(parents=True,exist_ok=True)
R=48000
pi=np.pi
rng=np.random.default_rng(630103)
def timebase(d):
    return np.arange(round(d*R),dtype='f')/R
def tape():return np.zeros((360*R,2),'f')
def color(x,low=50,high=15000):
    return sig.sosfilt(sig.butter(2,[low,high],fs=R,btype='band',output='sos'),x).astype('f')
def noise(t,low,high):
    n=color(rng.standard_normal(len(t),dtype='f'),low,high)
    return n/(n.std()+1e-8)
def pan(tape,t,x,amp,p=0):
    s=max(0,round(t*R)); n=min(len(x),len(tape)-s)
    if n<=0:return
    p=np.clip(p,-.94,.94)
    l=slice(s,s+n)
    tape[l,0]+=x[:n]*amp*np.sqrt(.5*(1-p))
    tape[l,1]+=x[:n]*amp*np.sqrt(.5*(1+p))
def env(t,a,r):
    return np.minimum(1,t/a)*np.minimum(1,np.maximum(0,(t[-1]-t)/r))
def glide(t,pitches):
    f=np.interp(t,np.linspace(0,t[-1],len(pitches)),pitches)
    return np.sin((2*pi/R)*np.cumsum(f)).astype('f')
def save(a,name,room=.28,wet=.135):
    # Diffuse stereo room. The longer music tail is separate from the snowy exterior.
    if wet:
        for ch in range(2):
            t=timebase(room)
            ir=noise(t,160,6400)*np.exp(-7*t/room)
            ir/=np.sqrt(np.sum(ir**2))
            delay=round((.019+.007*ch)*R)
            a[delay:,ch]+=wet*sig.oaconvolve(a[:,ch],ir,mode='full')[:len(a)-delay]
    a[-R//3:]*=np.linspace(1,0,R//3)[:,None]
    a[:192]*=np.linspace(0,1,192)[:,None]
    sf.write(D/(name+'.wav'),a,R,subtype='PCM_24')
    print(name,'peak',np.abs(a).max(),'rms',np.sqrt(np.mean(a*a)),flush=True)

def instrument(midi,dur,kind):
    H=440*2**((midi-69+rng.uniform(-.042,.042))/12)
    bowed=kind in ['viola','cello'];wind=kind in ['flute','reed']
    tail={'bell':1.1,'felt':.63,'mar':.4,'pizz':.29,'bass':.45,'harp':.6,'reed':.07,'flute':.14,'viola':.33,'cello':.34}[kind]
    t=timebase(dur+tail)
    f=H*(1+rng.uniform(.0018,.006)*np.sin(2*pi*t*rng.uniform(4.6,6.2))*np.minimum(t/.25,1)
        *(.98 if bowed or wind else .13))
    f*=1+(.014 if kind in ['pizz','bass'] else -.014 if wind else -.002)*np.exp(-42*t)
    phase=(2*pi/R)*np.cumsum(f,dtype='d')
    x=np.zeros(len(t),'f')
    if bowed or wind:
        harmonics={'viola':[1,.57,.39,.31,.14,.09,.09,.05,.04,.033,.025],
                   'cello':[.8,.75,.54,.26,.22,.17,.08,.04,.04],
                   'flute':[1,.21,.09,.033,.012],
                   'reed':[.62,.67,.52,.31,.09,.105,.057,.038]}[kind]
        for j,b in enumerate(harmonics,1):
            phi=phase*j+rng.uniform(-pi,pi)
            x+=b*np.sin(phi)
            if bowed:
                x+=b*.35*np.sin(phi*.995+.9)
                x+=b*.32*np.sin(phi*1.0023-1)
        if bowed:
            x*=.70
            x+=noise(t,490,4800)*.027
            x*=.88+.09*np.sin(2*pi*2*t)+.09*np.sin(2*pi*4.2*t+.5)
        else:
            x+=noise(t,1100,6500)*(.075*np.exp(-25*t)+.019)
        a=env(t,min(.15 if bowed else .046,dur*.35),tail+dur*.12)
        x*=a**1.32
    else:
        if kind=='felt':
            for n,g in enumerate([1,.61,.31,.17,.1,.09,.048,.034,.017],1):
                h=n*(1+.00012*n*n)
                for det,weight in [(1,.74),(1.00135,.26)]:
                    x+=g*weight*np.sin(phase*h*det)*np.exp(-(1.2+.64*n+H*.00095)*t)
            x+=noise(t,440,4100)*.16*np.exp(-80*t)
        elif kind in ['bell','mar']:
            modes=[1,2.007,3.958,5.85,9.14] if kind=='bell' else [1,3.92,4.02,8.72]
            for j,h in enumerate(modes):
                if h*H>14000:continue
                b=[1,.22,.14,.09,.04][j]
                x+=b*np.sin(h*phase)*np.exp(-(2.9 if kind=='bell' else 7.4)*(1+j)*t)
            x+=.09*noise(t,620,3600)*np.exp(-130*t)
        else:
            for n,g in enumerate([1,.52,.36,.24,.18,.125,.09,.058,.046],1):
                if n*H>11500:break
                b=g*(.86+.14*np.sin(n*1.74))
                decay={'bass':3.4,'pizz':6,'harp':2.45}[kind]
                x+=b*np.sin(n*(1+n*n*.000035)*phase+.23*n)*np.exp(-decay*(.56+.36*n)*t)
            x+=noise(t,350,4200)*(.037 if kind=='harp' else .11)*np.exp(-60*t)
        x*=env(t,.003,tail)
    return x

