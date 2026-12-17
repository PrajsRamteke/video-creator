"""Re-time an existing performance to approved, per-turn speech files without stretching speech."""
from pathlib import Path
import json
import sys
import numpy as np
import soundfile as sf

def retake(root,voice):
    sr=24000
    story=json.loads((root/'story.json').read_text())
    config=json.loads((root/'reel.json').read_text())
    folder=root/'build'
    speech=[]
    clock=0
    dialogue=[]
    for i,row in enumerate(story['lines']):
        wave,rate=sf.read(folder/(row.get('take',voice)+'-'+str(i)+'.wav'))
        assert rate==sr and wave.ndim==1
        pause=int(sr*row.get('pause',.18))
        clock+=pause
        speech.extend([np.zeros(pause),wave])
        start=clock/sr
        clock+=len(wave)
        dialogue.append([row['who'],round(start,4),round(clock/sr,4)])
    count=int(np.ceil((clock/sr+story.get('tail',.6))*config['fps']))
    speech.append(np.zeros(round(count*sr/config['fps'])-clock))
    sf.write(folder/'hindi.wav',np.concatenate(speech),sr)
    config.update(cut=count,dialogue=dialogue)
    (root/'reel.json').write_text(json.dumps(config,indent=2)+'\n')
    (folder/'beats.json').write_text(json.dumps([dict(who=w,a=a,b=b) for w,a,b in dialogue],indent=2))
    print(root,dialogue,count)

if __name__=='__main__':
    for d in sys.argv[2:]:
        retake(Path(d),sys.argv[1])
