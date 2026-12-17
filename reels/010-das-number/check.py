"""Confirm source packet preservation, shot boundaries and live-action length."""
from pathlib import Path
import json,subprocess as sp
root=Path(__file__).resolve().parent
out=root/'output/reel.mp4'
def audio(path):
    return sp.check_output(['ffprobe','-v','error','-select_streams','a','-show_packets','-show_data_hash','sha256','-show_entries','packet=pts,duration,data_hash','-of','compact',path]).splitlines()
original=audio(root/'source.mp4')
assert len(original)==343 and original==audio(out)[:len(original)]
print(f'All {len(original)} original AAC packets identical, including timestamps')
def frames(path):
    return sp.check_output(['ffmpeg','-v','error','-i',path,'-vf','scale=54:96,format=gray','-f','rawvideo','-'])
w=54*96
live=frames(root.parent/'006-ramesh-stick/source.mp4')[344*w:]
render=frames(out)
assert len(render)==400*w and len(live)==161*w
diff=[sum(abs(u-v) for u,v in zip(live[i:i+w],render[239*w+i:240*w+i]))/w for i in range(0,len(live),w)]
print('All 161 live frames checked. Worst mean pixel difference',round(max(diff),2))
assert max(diff)<6
edits=[sum(abs(u-v) for u,v in zip(render[i-w:i],render[i:i+w]))/w for i in range(w,240*w,w)]
cuts=[k+1 for k in sorted(range(len(edits)),key=edits.__getitem__,reverse=True)[:4]]
print('Strongest changes at frames', cuts)
assert sorted(cuts)==[75,136,181,239]
