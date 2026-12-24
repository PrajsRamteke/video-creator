"""Decode all video frames. Review motion and verify timestamps."""
import json, subprocess, numpy as np
from pathlib import Path
src='output/ep001-runaway-snowman.mp4'
def probe(*args):
    return json.loads(subprocess.check_output(['ffprobe','-v','error',*args,'-of','json',src]))
spec=probe('-show_streams','-show_chapters','-show_format')
vv=spec['streams'][0]
assert vv['codec_name']=='h264' and vv['width']==1920 and vv['height']==1080 and vv['pix_fmt']=='yuv420p' and vv['r_frame_rate']=='30/1'
assert len(spec['chapters'])==5
pts=probe('-select_streams','v:0','-show_entries','packet=pts,duration')['packets']
assert len(pts)==10800
stamps=np.sort([int(f['pts']) for f in pts])
assert np.unique(np.diff(stamps)).size==1 and stamps[0]==0
print('10800 frames with evenly spaced presentation timestamps',flush=True)
proc=subprocess.Popen(['ffmpeg','-v','error','-xerror','-i',src,'-map','0:v:0','-vf','scale=192:108:flags=area,format=gray','-f','rawvideo','pipe:1'],stdout=subprocess.PIPE)
pixels=192*108
motion=[];blank=[];still=[];old=None
for i in range(10800):
    data=proc.stdout.read(pixels)
    assert len(data)==pixels,i
    frame=np.frombuffer(data,dtype='uint8').astype('int16')
    if old is not None:
        diff=np.abs(frame-old)
        motion.append(round(float(diff.mean()),4))
        if diff.max()==0:still.append(i)
    if frame.std()<2:blank.append(i)
    old=frame
assert not proc.stdout.read(1)
assert proc.wait()==0
m=np.array(motion)
static=[]
for seq in np.split(np.where(m<.024)[0],np.where(np.diff(np.where(m<.024)[0])!=1)[0]+1):
    if len(seq)>=12:static.append((round(float(seq[0]/30),2),len(seq)))
print('Blank frames',blank,'identical reduced frames',len(still),'low change >= 12 frames',static[:25])
cuts=np.where(m>15)[0]+1
print('Large changes',len(cuts),'one-frame excursions', [int(i) for i in cuts if i-1 in cuts][:20])
Path('build/motion.json').write_text(json.dumps(dict(blank=blank,exact=still,low=static,steps=motion)))
