"""Create the speech carrier for a Short Tales episode without trimming its audio."""
from pathlib import Path
import subprocess as sp
import sys, json, math, shutil
import numpy as np

ep = Path(sys.argv[1])
for d in ['build','output']:
    (ep / d).mkdir(parents=True,exist_ok=True)
audio = ep / 'narration.mp3'
if len(sys.argv)>2:
    source = Path(sys.argv[2])
    if audio.exists() and audio.read_bytes()!=source.read_bytes():
        raise SystemExit('Episode already has a different recording')
    if not audio.exists():
        shutil.copy2(source,audio)
x = np.frombuffer(sp.check_output(['ffmpeg','-v','error','-i',audio,'-ar','44100','-ac','1','-f','f32le','-']),'<f4')
cut = math.ceil(len(x)/1470)
# Keep real silences between clauses, including the opening and closing rests.
amp = (x[:len(x)//441*441].reshape(-1,441)**2).mean(axis=1)**.5
silence = np.where(np.diff(np.r_[0,amp<.008,0]))[0].reshape(-1,2)
dialogue=[]
last=0
for a,b in silence:
    if b-a>=12:
        if a-last>=5: dialogue.append(['host',max(0,(last-2)/100),(a+2)/100])
        last=b
if len(amp)-last>4: dialogue.append(['host',max(0,(last-2)/100),len(x)/44100])
sp.run(['ffmpeg','-y','-v','error','-f','lavfi','-i','color=c=black:s=270x480:r=30','-i',audio,'-t',str(cut/30),'-map','0:v','-map','1:a','-c:v','libx264','-pix_fmt','yuv420p','-preset','ultrafast','-c:a','aac','-b:a','192k',ep/'source.mp4'],check=True)
config=ep/'reel.json'
prev=json.loads(config.read_text()) if config.exists() else {}
prev.update(source='source.mp4', fps=30,cut=cut,rig='stick',dialogue=dialogue)
prev.setdefault('review',[round((i+.46)*cut/480,3) for i in range(16)])
prev.setdefault('watermark','@TinyWiggleTV')
config.write_text(json.dumps(prev,ensure_ascii=False,indent=1)+'\n')
print(ep.name,cut,'frames',round(len(x)/44100,3),'seconds')
