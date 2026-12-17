"""Decode finished pictures and sound, compare scripted cues and inspect the camera changes."""
import json,sys,math,subprocess,tempfile
from pathlib import Path
import numpy as np
here=Path(__file__).resolve().parent
scratch=Path(tempfile.gettempdir())/'hipi-season-two'
def run(*args):return subprocess.check_output([str(x) for x in args])
def split_time(value):
    h,m,s=value.replace(',','.').split(':');return int(h)*3600+int(m)*60+float(s)
def check(n):
    key=f'{n:02}';work=scratch/key
    movie,=[f for f in (here.parent/'films2').glob(key+'-*.mp4') if '.partial' not in f.name]
    story=json.loads(run('node','-e','console.log(JSON.stringify(require(process.argv[1])))',here/'episodes'/(key+'.cjs')))
    timeline=json.loads((work/'timeline.json').read_text());duration=timeline['duration']
    info=json.loads(run('ffprobe','-v','error','-show_streams','-of','json',movie))['streams']
    video,audio,sub=info
    assert (video['width'],video['height'],video['r_frame_rate'],video['codec_name'])==(1920,1080,'24/1','h264')
    assert int(video['nb_frames'])==round(duration*24) and 300<=duration<=480
    assert (audio['channels'],audio['codec_name'],audio['sample_rate'])==(2,'aac','48000')
    assert abs(float(audio['duration'])-duration)<.09 and sub['tags']['language']=='eng'
    captions=run('ffmpeg','-v','error','-i',movie,'-map','0:s','-f','srt','-').decode().strip().split('\n\n')
    expected=[]
    for t,sc in zip(timeline['scenes'],story['scenes'],strict=True):
        assert [c['text'] for c in t['lines']]==[line for who,line in sc['lines']]
        for c in t['lines']:
            expected.append((t['start']+c['at'],c['duration'],c['text']))
            if 'laughAt' in c:expected.append((t['start']+c['laughAt'],c['laughLength'],'['+c['who'].capitalize()+' laughs]'))
    assert len(captions)==len(expected)
    for cap,(at,d,text) in zip(captions,expected):
        _,span,content=cap.split('\n',2);start,end=map(split_time,span.split(' --> '))
        assert abs(at-start)<.003 and abs(at+d-end)<.003 and text==content
    raw=run('ffmpeg','-v','error','-xerror','-threads','2','-i',movie,'-an','-sn','-vf','scale=112:64','-pix_fmt','gray','-f','rawvideo','-')
    gray=np.frombuffer(raw,np.uint8).reshape(-1,64,112)
    assert len(gray)==round(duration*24)
    assert min(gray[::6].std(axis=(1,2)))>8
    blocks=gray[:len(gray)//24*24:4].reshape(-1,6,64,112)
    assert np.min(np.ptp(blocks,axis=1).max(axis=(1,2)))>2,'Frozen second'
    frames=[round((s['start']+offset)*24) for s in timeline['scenes'] for offset in s['cuts']]
    end=timeline['scenes'][-1];frames.append(round((end['start']+end['duration'])*24));frames.append(len(gray))
    delta=np.diff(frames)/24;assert min(delta)>=3 and max(delta)<=4
    cutdiff=[]
    for f in frames[1:-1]:
        # Sample just either side of the editorial boundary to allow for sub-frame float rounding.
        change=abs(gray[f+1].astype('float32')-gray[f-2]).mean()
        cutdiff.append(change)
    weak=[(round(f/24,2),round(float(d),2)) for f,d in zip(frames[1:-1],cutdiff) if d<1.5]
    assert not weak,('Weak camera cut',weak)
    pcm=run('ffmpeg','-v','error','-xerror','-i',movie,'-vn','-sn','-ac','2','-ar','12000','-f','f32le','-')
    pcm=np.frombuffer(pcm,np.float32).reshape(-1,2)
    peak=float(abs(pcm).max());assert peak<1
    for at,d,text in expected:
        v=pcm[round(at*12000):round((at+d)*12000)]
        assert abs(v).max()>.10,text
    sheet=np.empty((360,1280,3),np.uint8)
    for i,s in enumerate(timeline['scenes']):
        at=s['start']+s['duration']*(.37 if i%2 else .61)
        pixels=run('ffmpeg','-v','error','-ss',str(at),'-i',movie,'-frames:v','1','-vf','scale=320:180','-pix_fmt','rgb24','-f','rawvideo','-')
        sheet[i//4*180:(i//4+1)*180,i%4*320:(i%4+1)*320]=np.frombuffer(pixels,np.uint8).reshape(180,320,3)
    subprocess.run(['ffmpeg','-v','error','-y','-f','rawvideo','-s','1280x360','-pix_fmt','rgb24','-i','-','-frames:v','1',str(work/'decoded.jpg')],check=True,input=sheet.tobytes())
    result=dict(duration=duration,shots=len(delta),shortest=float(min(delta)),longest=float(max(delta)),laughs=len(expected)-48,peak=peak,minimum_cut_change=round(float(min(cutdiff)),2))
    (work/'verified.json').write_text(json.dumps(result));print(key,result,flush=True)
if __name__=='__main__':
    for arg in sys.argv[1:] or range(1,11):check(int(arg))
