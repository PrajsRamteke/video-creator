"""Validate exported episodes and save an eight-shot sheet from the encoded film."""
import json,math,subprocess,sys,tempfile
from pathlib import Path
import numpy as np

season=Path(__file__).resolve().parent
def run(*args):
    return subprocess.check_output(args)
def check(n):
    key=f'{n:02d}'
    movie,=list((season/'films').glob(f'{key}-*.mp4'))
    assert '.partial' not in movie.name
    work=Path(tempfile.gettempdir())/'hipi-season-one'/key
    cues=json.loads((work/'timeline.json').read_text())
    info=json.loads(run('ffprobe','-v','error','-show_streams','-show_format','-of','json',str(movie)))
    video,audio,sub=info['streams']
    duration=float(video['duration'])
    assert 300<=duration<=480 and abs(duration-cues['duration'])<.05
    assert (video['codec_name'],video['width'],video['height'],video['r_frame_rate'])==('h264',1920,1080,'24/1')
    assert int(video['nb_frames'])==round(duration*24)
    assert audio['channels']==2 and audio['codec_name']=='aac' and abs(duration-float(audio['duration']))<.09
    assert sub['codec_name']=='mov_text' and sub['tags']['language']=='eng'
    captions=run('ffmpeg','-v','error','-i',str(movie),'-map','0:s:0','-f','srt','-').decode()
    rows=[c for sc in cues['scenes'] for c in sc['lines']]
    assert all(c['text'] in captions for c in rows), 'Missing spoken caption'
    raw=run('ffmpeg','-v','error','-xerror','-threads','2','-i',str(movie),'-an','-sn','-vf','fps=4,scale=144:80','-pix_fmt','gray','-f','rawvideo','-')
    gray=np.frombuffer(raw,dtype=np.uint8).reshape(-1,80,144)
    assert abs(len(gray)-round(duration*4))<=1
    assert np.min(gray.std(axis=(1,2)))>8,'Blank frame'
    blocks=gray[:len(gray)//4*4].reshape(-1,4,80,144)
    spans=np.ptp(blocks,axis=1)
    static=np.flatnonzero(np.max(spans,axis=(1,2))<=3)
    assert not len(static),f'Frozen seconds {static.tolist()}'
    pcm=run('ffmpeg','-v','error','-xerror','-threads','1','-i',str(movie),'-vn','-sn','-ar','12000','-ac','2','-f','f32le','-')
    wave=np.frombuffer(pcm,dtype=np.float32).reshape(-1,2)
    blocks=wave[:int(duration)*12000].reshape(-1,12000,2)
    assert abs(wave).max()<1 and min(np.max(abs(blocks),axis=(1,2)))>.006
    # Every performed line has audible energy in its assigned timeline window.
    for sc in cues['scenes']:
        for c in sc['lines']:
            i=int((sc['start']+c['at'])*12000);j=i+int(c['duration']*12000)
            assert np.max(abs(wave[i:j]))>.15,c['text']
    # Actual decoded frames, one from each of the eight scenes.
    sheet=np.zeros((2*180,4*320,3),dtype=np.uint8)
    for i,sc in enumerate(cues['scenes']):
        at=sc['start']+sc['duration']*(.37 if i%2 else .58)
        data=run('ffmpeg','-v','error','-threads','1','-ss',str(at),'-i',str(movie),'-frames:v','1','-vf','scale=320:180','-pix_fmt','rgb24','-f','rawvideo','-')
        sheet[i//4*180:(i//4+1)*180,i%4*320:(i%4+1)*320]=np.frombuffer(data,np.uint8).reshape(180,320,3)
    subprocess.run(['ffmpeg','-v','error','-y','-f','rawvideo','-s','1280x360','-pix_fmt','rgb24','-i','-','-frames:v','1',str(work/'decoded.jpg')],input=sheet.tobytes(),check=True)
    print(f'{key}  {duration:.2f}s, {video["nb_frames"]} frames, {len(rows)} captioned performances, eight scenes checked',flush=True)
for arg in sys.argv[1:] or range(1,11):check(int(arg))
