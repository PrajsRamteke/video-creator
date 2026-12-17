"""Arrange and render an original cue sheet using the macOS General MIDI instrument bank."""
import struct
from functools import lru_cache
from pathlib import Path
import numpy as np

SR=24000
BANK=Path('/System/Library/Components/CoreAudio.component/Contents/Resources/gs_instruments.dls').read_bytes()
def chunks(start,end):
    while start+8<=end:
        tag=BANK[start:start+4]
        n=struct.unpack_from('<I',BANK,start+4)[0]
        body=start+8
        if tag==b'LIST':
            tag=BANK[body:body+4]
            yield tag,body+4,body+n
        else:
            yield tag,body,body+n
        start=body+n+(n%2)
def entries(start,end):
    return {k:(a,b) for k,a,b in chunks(start,end)}
top=entries(12,len(BANK))
def unpack(fmt,entry):
    return struct.unpack_from('<'+fmt,BANK,entry[0])
waves=[]
for _,a,b in chunks(*top[b'wvpl']):
    row=entries(a,b)
    fmt,chan,rate,_,align,bits=unpack('HHIIHH',row[b'fmt '])
    start,end=row[b'data']
    data=np.frombuffer(BANK[start:end],dtype=np.uint8 if bits==8 else '<i2').astype('float32')
    data=(data-128)/128 if bits==8 else data/32768
    waves.append((rate,data))
regions={}
for _,a,b in chunks(*top[b'lins']):
    row=entries(a,b)
    _,bank,program=unpack('III',row[b'insh'])
    for _,c,d in chunks(*row[b'lrgn']):
        r=entries(c,d)
        lo,hi=unpack('HH',r[b'rgnh'])
        idx=unpack('HHII',r[b'wlnk'])[-1]
        offset,unity,cents,_,_,loops=unpack('IHhiII',r[b'wsmp'])
        lp=unpack('IIII',(r[b'wsmp'][0]+offset,))[2:] if loops else (0,0)
        for key in range(lo,hi+1):
            regions.setdefault((bank,program,key),(idx,unity,cents,lp))
@lru_cache(maxsize=1000)
def sample(program,key,length_ms,drum=False):
    bank=0x80000000 if drum else 0
    region=regions.get((bank,program,key))
    if not region: return np.zeros(1,'float32')
    idx,unity,cents,(loop,size)=region
    rate,source=waves[idx]
    sustain=length_ms/1000
    release=.075 if drum else (.19 if program in (9,10,11,88) else .085)
    t=np.arange(round(SR*(sustain+release)))/SR
    at=t*rate*2**((key-unity-cents/100)/12)
    if size:at=np.where(at>=loop+size,loop+(at-loop)%size,at)
    v=np.interp(at,np.arange(len(source)),source,right=0)
    env=np.minimum(1,t/.004)*np.exp(-np.maximum(t-sustain,0)*5/release)
    wave=v*env
    rms=np.sqrt(np.mean(wave[:max(1,min(len(wave),int(.15*SR)))]**2))
    return (wave/max(.075,rms*2.8,np.max(abs(wave))*.65)).astype('float32')
# Tempo, tonic, lead, answering voice and chord instrument.
bands=[(144,65,56,71,26),(136,62,71,11,24),(150,60,11,66,0),(138,67,8,45,9),
       (148,65,16,56,0),(139,69,73,12,24),(152,62,57,72,26),(132,67,24,71,0),
       (146,64,80,10,4),(150,65,56,65,0)]
themes=[(0,2,4,4,3,2,0),(4,2,3,5,4,2,1),(0,0,3,4,2,4,0),(4,5,6,4,2,1,0),(0,2,4,6,4,3,0),
        (2,4,5,6,4,2,1),(0,3,2,4,5,4,0),(4,3,1,2,0,2,4),(0,4,6,7,5,4,2),(4,2,0,1,3,4,7)]
grooves=[([0,1.5,2.5],[1,3]),([0,2.5],[1,3]),([0,1.75,2.5],[1,3]),([0,2],[1,3]),
         ([0,1.5,2],[1,3]),([0,2.75],[1.5,3]),([0,2],[1,2.75,3]),([0,2.5],[1,3]),
         ([0,.75,2.5],[1,3]),([0,1.5,2.75],[1,3])]
def add(track,at,wave,amp=1,pan=0):
    start=round(at*SR)
    count=min(len(wave),len(track)-start)
    if count<=0 or start<0:return
    track[start:start+count,0]+=wave[:count]*(amp*(1-pan)**.5)
    track[start:start+count,1]+=wave[:count]*(amp*(1+pan)**.5)
def arrange(ep,scenes,length,comic=True):
    music=np.zeros((round(length*SR),2),'float32')
    bpm,base,lead,answer,guitar=bands[ep-1]
    beat=60/(bpm if comic else bpm-9)
    rng=np.random.default_rng(901+ep)
    motif=themes[ep-1]; scale=[0,2,4,5,7,9,11]
    kicks,snares=grooves[ep-1]
    for si,sc in enumerate(scenes):
        start,duration=sc['start'],sc['duration']
        for bar in range(int(np.ceil(duration/(4*beat)))):
            at=start+bar*beat*4
            degree=[0,3,0,4,5,3,4,0][(bar+(si//2)*2)%8]
            def pitch(deg):
                return base+scale[deg%7]+12*(deg//7)
            root=pitch(degree)
            # Leave the bar before each chapter turn open for a last little answer.
            def note(pos,prog,key,gain,hold,pan,drum=False):
                when=at+pos*beat
                if when>=start+duration-.13:return
                length_ms=int(1000*min(hold*beat,start+duration-when))
                add(music,when,sample(prog,key,length_ms,drum),gain*rng.uniform(.89,1.06),pan)
            for k in kicks:note(k,0,36,.135,.55,0,True)
            for k in snares:note(k,0,39 if ep in [1,5,10] and bar%4==3 else 38,.080,.45,-.04,True)
            for eighth in range(8):
                note(eighth*.5+(.065 if eighth%2 and ep in (1,2,7,8) else 0),0,54 if ep==4 else 42,.035 if eighth%2 else .048,.28,.32,True)
            for pos,k in [(0,root),(1.5,root+7),(2,root),(3.5,root+(2 if bar%2 else 7))]:
                note(pos,33 if ep==9 else 32,k-24,.148,.75 if pos==0 else .45,-.07)
            for off in ([.5,1.5,2.5,3.5] if bar%4!=3 else [.5,2.5]):
                for j in (degree,degree+2,degree+4):note(off,guitar,pitch(j),.044,.34,-.38)
            # Scene pairs alternate scored question, half-bar rest and answering melody.
            if si in (1,4) and bar%3==1:continue
            rhythm=([0,.75,1.5,3],[.5,1,2.5],[0,1.5,2.25,3.5],[0,2])[bar%4]
            for j,pos in enumerate(rhythm):
                deg=motif[(j+bar*2+si)%len(motif)]
                key=pitch(deg)+(12 if lead in (8,11,73,80) else 0)
                prog=lead if (bar+si)%4<2 else answer
                note(pos,prog,key,.079 if comic else .062,.72 if j==len(rhythm)-1 else .45,.15)
            if bar%4==3:
                for j in range(3):note(3+j*.32,0,45+j*2,.056,.28,-.10+j*.12,True)
    end=scenes[-1]['start']+scenes[-1]['duration']
    # The final two-bar tag lasts through the closing action and resolves on the tonic.
    tail=length-end
    for j,(fraction,k) in enumerate([(0,0),(.08,4),(.16,7),(.27,12),(.41,9),(.53,7),(.69,12)]):
        duration=round((.27 if j<6 else max(.22,tail*.29))*1000)
        add(music,end+fraction*tail,sample(lead,base+k,duration),.13,-.19+j*.05)
    for k in (0,4,7):
        add(music,end+.69*tail,sample(0,base+k,round(tail*.30*1000)),.084,-.25+k*.06)
    for fraction,key in [(0,36),(.27,38),(.53,45),(.59,47),(.69,49)]:
        add(music,end+tail*fraction,sample(0,key,700 if key==49 else 170,True),.072,.10)
    return music
def balance(music,voices):
    # Compress a mid-band copy against the vocal envelope, retaining bass and air.
    n=len(voices);step=480
    peak=np.max(abs(voices),axis=1)
    env=np.max(np.pad(peak,(0,(-n)%step)).reshape(-1,step),axis=1)
    target=np.clip(env/.19,0,1)
    for i in range(1,len(target)):target[i]=max(target[i],target[i-1]*.936)
    duck=np.interp(np.arange(n),np.arange(len(target))*step,target).astype('float32')
    out=np.empty_like(music)
    
    for channel in range(2):
        signal=music[:,channel]
        low=np.convolve(signal,np.ones(25)/25,'same')
        soft=np.convolve(signal,np.ones(4)/4,'same')
        out[:,channel]=(signal-.28*(soft-low)*duck)*(1-.49*duck)
    return out
