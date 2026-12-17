"""Voice, score, tempo, cueing and 24 Hz mouth animation for a full episode."""
from pathlib import Path
import hashlib, json, math, os, subprocess, sys, tempfile
import numpy as np
import soundfile as sf

season=Path(__file__).resolve().parent
repo=season.parents[2]
number=int(sys.argv[1])
work=Path(tempfile.gettempdir())/'hipi-season-one'/f'{number:02d}'
work.mkdir(parents=True,exist_ok=True)
story=json.loads(subprocess.check_output(['node','-e',"console.log(JSON.stringify(require(process.argv[1])))",str(season/'episodes'/f'{number:02d}.cjs')]))
voices={'hipi':('Leo',1.08,1.065),'buddy':('Jasper',1.04,1.10),'kitty':('Bella',1.05,1.09),'mimi':('Rosie',1.12,1.16),
        'poppy':('Kiki',1.08,1.09),'rocky':('Bruno',1.04,1.01),'ellie':('Luna',1.05,1.04),'ziggy':('Leo',1.10,1.15),
        'gina':('Bella',.98,1.025),'ricky':('Jasper',1.11,1.05),'spike':('Bruno',1.10,1.13),'ollie':('Hugo',1.04,1.03)}
sr=24000
def take_id(who,text):
    return hashlib.sha256(json.dumps([voices[who],text]).encode()).hexdigest()[:20]
def take(who,text):
    return work/(take_id(who,text)+'.wav')
jobs=[]
for scene in story['scenes']:
    for who,spoken in scene['lines']:
        assert who in scene['cast'],(who,scene['cast'])
        filename=take(who,spoken)
        if not filename.exists():
            voice,speed,_=voices[who]
            jobs.append(dict(text=spoken,voice=voice,speed=speed,performance=True,out=str(filename)))
if jobs:
    jobs_file=work/'jobs.json'; jobs_file.write_text(json.dumps(dict(model='KittenML/kitten-tts-nano-0.8-int8',items=jobs)))
    subprocess.run([sys.executable,str(repo/'engine/tts.py'),str(jobs_file)],check=True,env={**os.environ,'HF_HOME':str(repo/'cache/hf'),'HF_HUB_OFFLINE':'1','OMP_NUM_THREADS':'2','OPENBLAS_NUM_THREADS':'1'})
# Complete phrases determine timing. Any extra time becomes a reaction, setup or clue hold.
speech=0; pauses=0
for sc in story['scenes']:
    for who,line in sc['lines']:
        speech+=sf.info(str(take(who,line))).duration/voices[who][2]
        pauses+=1
speed=max(1.0,speech/(465-8*2.5-pauses*.62-4))
spoken_time=speech/speed
gap=max(.66,(305-spoken_time-8*2.7-3.5)/pauses)
rng=np.random.default_rng(700+number)
def build_timeline():
    cursor=0.; timelines=[]
    for i,sc in enumerate(story['scenes']):
        start=cursor; cursor+=1.1 if i else .58
        cues=[]
        for idx,(who,line) in enumerate(sc['lines']):
            original,_=sf.read(str(take(who,line)),dtype='float32')
            rate=voices[who][2]*speed
            wave=np.interp(np.arange(0,len(original),rate),np.arange(len(original)),original).astype('float32')
            wave*=.63/max(.025,max(abs(wave)))
            duration=len(wave)/sr
            step=1000
            rms=np.sqrt(np.mean(np.pad(wave**2,(0,(-len(wave))%step)).reshape(-1,step),axis=1))
            mouth=np.clip(rms/(np.percentile(rms,85)+.00001),0,1)
            # Pan dialogue subtly toward its staging position.
            slot=sc['cast'].index(who); pan=(slot/max(1,len(sc['cast'])-1)-.5)*.42
            cues.append(dict(who=who,text=line,at=round(cursor-start,4),duration=round(duration,5),mouth=(mouth*15).round().astype(int).tolist(),pan=pan,wave=wave))
            cursor+=duration+max(gap,1.30 if idx in sc.get('rhythm',[]) else 0)+(0.30 if line.endswith('?') else 0)+(.20 if idx%3==1 else 0)
        cursor+=1.36+(i%3)*.21
        timelines.append(dict(start=round(start,4),duration=round(cursor-start,4),lines=cues))
    return timelines,math.ceil((cursor+3.3)*24)/24
timeline,length=build_timeline()
assert 300<=length<=480,(length,number)
mix=np.zeros((round(sr*length),2),'float32')
def put(at,wave,pan=0):
    st=round(at*sr)
    if st>=len(mix):return
    n=min(len(wave),len(mix)-st)
    mix[st:st+n,0]+=wave[:n]*math.sqrt(1-pan)
    mix[st:st+n,1]+=wave[:n]*math.sqrt(1+pan)
def pluck(at,midi,amp=.035,tail=.45,pan=0,kind=0):
    t=np.arange(round(tail*2.5*sr))/sr; phase=2*np.pi*(440*2**((midi-69)/12))*t
    tone=np.sin(phase)+(.34 if kind==0 else .17)*np.sin(2*phase)+.12*np.sin(3.01*phase)
    put(at,amp*tone*np.minimum(1,t/.011)*np.exp(-2.5*t/tail),pan)
def foley(at,kind,pan=.1,strong=False):
    if kind in ['paper','wind','cloth','water']:
        duration={'paper':.22,'wind':.70,'cloth':.33,'water':.29}[kind]
        t=np.arange(int(duration*sr))/sr
        noise=rng.normal(0,1,len(t))
        filtered=np.convolve(noise,np.ones(9 if kind=='paper' else 28)/(9 if kind=='paper' else 28),mode='same')
        wave=filtered*(.12 if strong else .075)*np.sin(np.pi*t/duration)**1.4
        if kind=='water': wave+=.085*np.sin(2*np.pi*(915*t+1160*t*t))*np.exp(-20*t)*np.minimum(1,t/.008)
        if kind=='paper':wave*=.55+.45*np.cos(48*t)**2
        put(at,wave,pan)
    elif kind=='bell':
        pluck(at,90,.091,.63,pan);pluck(at+.008,101,.031,.42,pan)
    elif kind=='wood':
        pluck(at,55,.08,.1,pan);pluck(at+.012,67,.043,.13,pan)
    elif kind=='tap':
        pluck(at,77,.074,.13,pan);pluck(at+.01,89,.034,.10,pan)
    else:
        pluck(at,85,.062,.64,pan);pluck(at+.11,92,.034,.52,pan)
roots=[60,62,57,65,60,58,62,65,59,60]
base=roots[number-1]
# A different melodic contour for each story. Mood and instrumentation follow the scene.
motifs=[[0,4,7,2,9,7],[0,7,4,2,4,9],[0,2,4,7,4,0],[9,7,4,2,0,4],[2,7,9,4,2,0],[0,4,2,7,9,7],[7,2,7,4,9,0],[4,7,9,7,2,4],[0,2,7,9,4,2],[0,4,7,9,12,7]]
motif=motifs[number-1]
for i,(sc,times) in enumerate(zip(story['scenes'],timeline)):
    mood=sc.get('mood','wonder')
    beat={'rush':.33,'play':.385,'wonder':.47,'hush':.60,'warm':.51}.get(mood,.45)
    t0=times['start']
    for k in range(int((times['duration']-.65)/beat)):
        when=t0+k*beat
        root=[base,base+5,base-3,base-5][(k//16+i)%4]
        if k%8==0:pluck(when,root-12,.037,.56,-.27)
        if k%8 in (2,6):pluck(when,root+7,.022,.41,.26)
        if k%4==0 or (k%8==5 and mood!='hush'):
            pitch=root+12+motif[(k//4+i)%len(motif)]
            pluck(when,pitch,.025 if mood!='hush' else .017,.49 if mood=='play' else .73,.16,1)
        if mood in ('play','rush') and k%8==7:pluck(when,root+19,.013,.16,-.26)
    effect=sc.get('sound','chime')
    if number==7 and i<5 and effect=='bell':effect='cloth'
    foley(t0+.19,effect,-.10,True)
    for j,cue in enumerate(times['lines']):
        absolute=t0+cue['at']
        put(absolute,cue.pop('wave'),cue['pan'])
        if j in sc.get('rhythm',[]):
            at=absolute+cue['duration']+.1
            foley(at,'tap');foley(at+.25,'tap')
            t=np.arange(round(.26*sr))/sr
            hz=630+415*np.sin(t/.26*np.pi)-150*t/.26
            ph=2*np.pi*np.cumsum(hz)/sr
            put(at+.75,.145*(np.sin(ph)+.27*np.sin(2*ph))*np.sin(np.pi*t/.26)**1.5,.1)
        elif j%3==1 or j==len(times['lines'])-1:
            foley(absolute+cue['duration']+.14,effect,-cue['pan'])
    # Two-note scene cadences leave space for the next entrance.
    pluck(t0+times['duration']-.97,base+motif[i%6]+12,.045,.29)
    pluck(t0+times['duration']-.57,base+12,.041,.47)
for j,note in enumerate([0,4,7,12]):pluck(length-3.15+j*.37,base+12+note,.083,.95)
mix[:sr//30]*=np.linspace(0,1,sr//30)[:,None]
mix[-sr:]*=np.linspace(1,0,sr)[:,None]
sf.write(str(work/'mix.wav'),np.clip(mix,-.96,.96),sr)
(work/'timeline.json').write_text(json.dumps(dict(duration=length,scenes=timeline),separators=(',',':')))
def stamp(t):
    ms=round(t*1000);return f'{ms//3600000:02}:{(ms//60000)%60:02}:{(ms//1000)%60:02},{ms%1000:03}'
subs=[]
for sc in timeline:
    for c in sc['lines']:
        st=sc['start']+c['at'];subs.append(f"{len(subs)+1}\n{stamp(st)} --> {stamp(st+c['duration'])}\n{c['text']}\n")
(work/'dialogue.srt').write_text('\n'.join(subs))
print(f"Episode {number} · {length:.2f}s · {pauses} performed lines",flush=True)
