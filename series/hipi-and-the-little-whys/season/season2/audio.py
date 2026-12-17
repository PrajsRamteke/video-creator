from pathlib import Path
import hashlib,json,math,os,subprocess,sys,tempfile
import numpy as np
import soundfile as sf
from score import SR,add,arrange,balance,sample

here=Path(__file__).resolve().parent
repo=here.parents[3]
scratch=Path(tempfile.gettempdir())/'hipi-season-two'
voices={'hipi':('Leo',1.08,1.065),'buddy':('Jasper',1.04,1.10),'kitty':('Bella',1.05,1.09),'mimi':('Rosie',1.12,1.16),
        'poppy':('Kiki',1.08,1.09),'rocky':('Bruno',1.04,1.01),'ellie':('Luna',1.05,1.04),'ziggy':('Leo',1.10,1.15),
        'gina':('Bella',.98,1.025),'ricky':('Jasper',1.11,1.05),'spike':('Bruno',1.10,1.13),'ollie':('Hugo',1.04,1.03)}
def story_for(file):
    return json.loads(subprocess.check_output(['node','-e','console.log(JSON.stringify(require(process.argv[1])))',str(file)]))
def take(w,who,text):
    key=hashlib.sha256(json.dumps([voices[who],text]).encode()).hexdigest()[:20]
    return w/(key+'.wav')
def read(filename):
    wave,rate=sf.read(str(filename),dtype='float32');assert rate==SR
    return wave
def change_rate(wave,speed):
    return np.interp(np.arange(0,len(wave),speed),np.arange(len(wave)),wave).astype('float32')
def prepare_laughs(cast):
    folder=scratch/'voices';folder.mkdir(parents=True,exist_ok=True)
    jobs=[]
    for voice in sorted({voices[name][0] for name in cast}):
        for i,syllable in enumerate(('Ha!','Heh!','Hee!')):
            dest=folder/f'{voice}-{i}.wav'
            if not dest.exists():
                jobs.append((dest,dict(text=syllable,voice=voice,speed=1.1,performance=True,out=str(folder/f'{voice}-{i}-{os.getpid()}.wav'))))
    if jobs:
        jf=folder/f'jobs-{os.getpid()}.json';jf.write_text(json.dumps(dict(model='KittenML/kitten-tts-nano-0.8-int8',items=[item for _,item in jobs])))
        subprocess.run([sys.executable,str(repo/'engine/tts.py'),str(jf)],check=True,env={**os.environ,'HF_HOME':str(repo/'cache/hf'),'HF_HUB_OFFLINE':'1','OMP_NUM_THREADS':'2','OPENBLAS_NUM_THREADS':'1'})
        for dest,item in jobs:os.replace(item['out'],dest)
        jf.unlink()
def giggle(who,rng):
    voice,_,speed=voices[who]
    hits=int(rng.integers(3,6));bus=np.zeros(round(SR*1.35),'float32')
    pos=.015
    for i in range(hits):
        src=read(scratch/'voices'/f'{voice}-{int(rng.choice([0,0,1,2]))}.wav')
        hot=np.flatnonzero(abs(src)>.13*np.max(abs(src)))
        start=max(0,hot[0]-round(.027*SR)) if len(hot) else 0
        dur=rng.uniform(.102,.163)*(1.2 if i==hits-1 else 1)
        n=round(dur*SR)
        x=np.arange(n)/n
        indices=start+np.cumsum(speed*(1.04+.105*np.sin(x*np.pi)+.09*(1-i/(hits-1))))
        v=np.interp(indices,np.arange(len(src)),src,right=0)
        v*=np.sin(np.pi*x)**.8
        v*=rng.uniform(.20,.29)/max(.03,max(abs(v)))
        j=round(pos*SR);bus[j:j+n]+=v
        pos+=dur+rng.uniform(.042,.088)
    return bus[:int((pos+.04)*SR)]
def mouth(wave):
    step=SR//24
    bands=np.sqrt(np.mean(np.pad(wave**2,(0,(-len(wave))%step)).reshape(-1,step),axis=1))
    return np.clip(15*bands/(np.percentile(bands,85)+1e-6),0,15).round().astype(int).tolist()
def stamp(t):
    ms=round(t*1000);return f'{ms//3600000:02}:{(ms//60000)%60:02}:{(ms//1000)%60:02},{ms%1000:03}'
def build(ep):
    key=f'{ep:02}';w=scratch/key;w.mkdir(parents=True,exist_ok=True)
    story=story_for(here/'episodes'/(key+'.cjs'));rng=np.random.default_rng(1300+ep)
    prepare_laughs([name for sc in story['scenes'] for name in sc['cast']])
    jobs=[]
    for sc in story['scenes']:
        for who,line in sc['lines']:
            assert who in sc['cast']
            file=take(w,who,line)
            if not file.exists():jobs.append(dict(text=line,voice=voices[who][0],speed=voices[who][1],performance=True,out=str(file)))
    if jobs:
        jf=w/'jobs.json';jf.write_text(json.dumps(dict(model='KittenML/kitten-tts-nano-0.8-int8',items=jobs)))
        subprocess.run([sys.executable,str(repo/'engine/tts.py'),str(jf)],check=True,env={**os.environ,'HF_HOME':str(repo/'cache/hf'),'HF_HUB_OFFLINE':'1','OMP_NUM_THREADS':'2','OPENBLAS_NUM_THREADS':'1'})
    cursor=0;scenes=[];subs=[];sounds=[];bursts=[]
    for si,sc in enumerate(story['scenes']):
        rows=[];audio=[]
        for j,(who,line) in enumerate(sc['lines']):
            spoken=change_rate(read(take(w,who,line)),voices[who][2])
            spoken*=.67/max(.01,max(abs(spoken)))
            laugh=giggle(who,rng) if j in sc['laugh'] else None
            audio.append((who,line,spoken,laugh))
        times=[len(s)/SR+(.14+len(h)/SR if h is not None else 0) for _,__,s,h in audio]
        target=max(37.5,sum(times)+5.35)
        nshots=round(target/3.55);seconds=max(3.0,min(4,target/nshots))
        frames=round(seconds*24)*nshots
        duration=frames/24
        free=(duration-sum(times)-1.0)/len(times)
        local=.34
        for j,(who,line,spoken,laugh) in enumerate(audio):
            d=len(spoken)/SR;slot=sc['cast'].index(who)
            pan=(slot/max(1,len(sc['cast'])-1)-.5)*.42
            cue=dict(who=who,text=line,at=local,duration=d,mouth=mouth(spoken),pan=pan)
            sounds.append((cursor+local,spoken,pan))
            subs.append((cursor+local,cursor+local+d,line))
            if laugh is not None:
                when=local+d+.14;ld=len(laugh)/SR
                cue.update(laughAt=when,laughLength=ld,laughMouth=mouth(laugh))
                sounds.append((cursor+when,laugh,pan))
                bursts.append((cursor+when,ld))
                subs.append((cursor+when,cursor+when+ld,'['+who.capitalize()+' laughs]'))
            rows.append(cue);local+=times[j]+free
        shots=[round(k*frames/nshots)/24 for k in range(nshots)]
        scenes.append(dict(start=cursor,duration=duration,lines=rows,cuts=shots))
        cursor+=duration
    length=cursor+3.5
    assert 300<=length<=480
    track=np.zeros((round(length*SR),2),'float32')
    for at,source,pan in sounds:add(track,at,source,1,pan)
    music=arrange(ep,scenes,length)
    # Stop the rhythm just ahead of a character's laugh. Bring it back with an instrumental answer.
    for at,d in bursts:
        start=max(0,round((at-.24)*SR));end=round((at+d+.23)*SR)
        env=np.interp(np.arange(start,end)/SR-at,[-.24,-.10,d-.06,d+.23],[1,.18,.18,1])
        music[start:end]*=env[:,None]
        add(music,at+d+.065,sample(11,76+(ep%4),155),.105,.3)
    sfx=np.zeros_like(track)
    foley(sfx,scenes,story,ep)
    mix=track+balance(music,track)+sfx
    finish(w,mix)
    (w/'timeline.json').write_text(json.dumps(dict(duration=length,scenes=scenes),separators=(',',':')))
    (w/'dialogue.srt').write_text('\n'.join(f'{i+1}\n{stamp(st)} --> {stamp(end)}\n{text}\n' for i,(st,end,text) in enumerate(subs)))
    print(key,length,'seconds,',len(bursts),'laughs',flush=True)
def foley(bus,times,story,ep):
    rng=np.random.default_rng(800+ep)
    for i,(sc,scene) in enumerate(zip(story['scenes'],times)):
        kind=sc.get('sound','tap')
        tick={'wood':76,'bell':81,'tap':75,'paper':69,'wind':70,'water':78,'cloth':69,'chime':81}
        for j,c in enumerate(scene['lines']):
            if j not in (1,4,5) and j not in sc.get('rhythm',[]):continue
            at=scene['start']+c['at']+c['duration']+.05
            if 'laughAt' in c:at=scene['start']+c['laughAt']+c['laughLength']+.09
            pan=(-1 if j%2==0 else 1)*.25
            if ep==3 and 'rhythm' in sc and j in sc['rhythm']:
                for delta in (0,.25):add(bus,at+delta,sample(0,76,100,True),.14,pan)
                t=np.arange(int(.27*SR))/SR
                f=620+440*np.sin(np.pi*t/.27)
                add(bus,at+.75,.13*np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*t/.27)**2,1,pan)
            elif kind in ('wind','cloth','paper','water','rain'):
                t=np.arange(round(.32*SR))/SR
                noise=np.convolve(rng.normal(0,1,len(t)),np.ones(12)/12,'same')
                add(bus,at,noise*np.sin(t/.32*np.pi)**2,.135,pan)
                if kind=='water':add(bus,at,sample(11,88,95),.07,pan)
            else:add(bus,at,sample(0,tick.get(kind,76),175,True),.10,pan)
def finish(w,mix):
    mix[:500]*=np.linspace(0,1,500)[:,None]
    mix[-round(.6*SR):]*=np.linspace(1,0,round(.6*SR))[:,None]
    # Soft-knee peak control retains crest factor on claps and punch lines.
    mix=.94*np.tanh(mix*1.20)
    sf.write(w/'mix.next.wav',mix,SR)
    os.replace(w/'mix.next.wav',w/'mix.wav')
if __name__=='__main__':build(int(sys.argv[1]))
