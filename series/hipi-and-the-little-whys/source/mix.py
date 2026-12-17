"""Build local story mixes and mouth cues from the repository's offline voice model."""
from pathlib import Path
import json, math, os, subprocess, sys, tempfile
import numpy as np
import soundfile as sf

here = Path(__file__).resolve().parent
project = here.parent
repo = project.parents[1]
sr = 24000
lines = json.loads((here/'dialogue.json').read_text())
cast = {'hipi':('Leo',1.08), 'buddy':('Jasper',1.04), 'kitty':('Bella',1.05), 'mimi':('Rosie',1.12)}
pitch = {'hipi':1.07, 'buddy':1.1, 'kitty':1.09, 'mimi':1.16}
takes = Path(tempfile.gettempdir())/'hipi-voice-takes'
takes.mkdir(exist_ok=True)
jobs = [dict(text=words, voice=cast[name][0], speed=cast[name][1], performance=True, out=str(takes/f'{i}.wav')) for i,(_,_,name,words) in enumerate(lines)]
if any(not Path(j['out']).exists() for j in jobs):
    jobfile = takes/'jobs.json'
    jobfile.write_text(json.dumps(dict(model='KittenML/kitten-tts-nano-0.8-int8',items=jobs)))
    subprocess.run([sys.executable,str(repo/'engine/tts.py'),str(jobfile)],check=True,env={**os.environ,'HF_HOME':str(repo/'cache/hf'),'HF_HUB_OFFLINE':'1'})
cues=[]
for story, length in enumerate([26,28]):
    mix=np.zeros((sr*length,2))
    rng=np.random.default_rng(43+story)
    def add(at, data, pan=0):
        start=int(at*sr)
        n=min(len(data),len(mix)-start)
        if n>0:
            stereo=np.column_stack((data[:n]*math.sqrt(1-pan),data[:n]*math.sqrt(1+pan)))
            mix[start:start+n]+=stereo
    def pluck(at,note,volume=.045,decay=.44):
        t=np.arange(int(sr*decay*2.7))/sr
        hz=440*2**((note-69)/12)
        tone=np.sin(2*np.pi*hz*t)+.3*np.sin(4*np.pi*hz*t)+.15*np.sin(2*np.pi*hz*3.01*t)
        add(at,volume*tone*np.exp(-t/decay*2)*np.minimum(1,t/.007))
    def squeak(at,high=1):
        t=np.arange(int(.27*sr))/sr
        hz=high*(610+480*np.sin(t/.27*np.pi)-160*t/.27)
        phase=2*np.pi*np.cumsum(hz)/sr
        add(at,.14*(np.sin(phase)+.35*np.sin(2*phase)+.18*np.sin(3*phase))*np.sin(np.pi*t/.27)**1.6)
    # Two original motifs, a bouncy picnic ostinato and a gentler celesta figure.
    beat=.36 if story==0 else .49
    chords=([60,64,67,72],[65,69,72,77],[62,65,69,74],[55,59,62,67]) if story==0 else ([62,65,69,76],[58,62,65,72],[60,64,67,74],[57,61,64,71])
    for k in range(int((length-.8)/beat)):
        notes=chords[(k//8)%4]
        if k%4==0: pluck(k*beat,notes[0]-12,.047,.50)
        if k%4 in [0,2,3]: pluck(k*beat,notes[[1,2,0,3][k%4]]+12,.023 if k%2 else .033,.32+story*.22)
    for i,(s,at,name,words) in enumerate(lines):
        if s!=story: continue
        wave,_=sf.read(jobs[i]['out'])
        rate=pitch[name]
        wave=np.interp(np.arange(0,len(wave),rate),np.arange(len(wave)),wave)
        wave*=.64/(max(.02,np.max(np.abs(wave))))
        add(at,wave,{'hipi':-.16,'mimi':.08,'kitty':.18,'buddy':-.22 if story==0 else .27}[name])
        chunk=sr//24
        rms=[np.sqrt(np.mean(wave[j:j+chunk]**2)) for j in range(0,len(wave),chunk)]
        norm=max(np.percentile(rms,85),.01)
        cues.append(dict(story=s,time=at,who=name,words=words,mouth=[round(float(np.clip(x/norm,0,1)),2) for x in rms]))
    if story==0:
        for at,hi in [(.26,1),(12.91,1),(13.26,1.2),(19.65,.88),(23.44,1.15),(23.75,1.43)]: squeak(at,hi)
        for at,key in [(8.8,81),(9.1,84),(15.6,74),(16.1,78),(16.6,81),(17.15,86)]: pluck(at,key,.082)
    else:
        for at,key in [(.23,83),(.49,88),(5.55,78),(8.93,81),(9.38,85),(9.89,81),(14.85,71),(15.24,74),(15.65,78),(22.65,60),(22.88,55),(24.94,86)]: pluck(at,key,.08,.5)
    # Quiet material sounds give the listener a second way to follow each test.
    def rustle(at, duration, amp, pan):
        t=np.arange(int(duration*sr))/sr
        noise=rng.normal(0,1,len(t))
        color=np.convolve(noise,np.ones(8)/8,mode='same')
        add(at,amp*color*np.sin(np.pi*t/duration)**2,pan)
    if story==0:
        for at in [7.98,8.16,8.43]:rustle(at,.13,.038,-.15)
        for at in [14.32,14.64,14.96,15.24]:pluck(at,44,.043,.11)
        pluck(12.90,88,.115,.24)
        pluck(12.91,99,.052,.14)
        rustle(15.83,.64,.055,.10)
        pluck(17.24,91,.072,.35)
        rustle(22.97,.16,.06,-.08)
    else:
        for at in [8.63,9.18,9.75]:rustle(at,.16,.03,.12)
        for at in [20.38,20.79,21.19,21.57,21.91,22.26,22.59]:pluck(at,43,.063,.15)
        rustle(15.39,.23,.032,-.3)
        for at in [3.05,11.91,19.63]:pluck(at,91,.019,.9)
    for j,note in enumerate(([72,76,79,84] if story==0 else [74,77,81,86])):
        pluck(length-1.67+.2*j,note,.073,.56)
    mix *= np.minimum(1,np.arange(len(mix))[::-1]/(sr*.65))[:,None]
    name=['biscuit','moon'][story]
    sf.write(str(project/'source'/f'{name}.wav'),np.clip(mix,-.98,.98),sr)
(here/'cues.cjs').write_text('const CUES = '+json.dumps(cues,separators=(',',':'))+';\nif(typeof module!=="undefined")module.exports=CUES;\n')
