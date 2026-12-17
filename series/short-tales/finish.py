"""Caption, watermark, verify and collect the Short Tales delivery files."""
import json, subprocess as sp, sys, os, math, re
from pathlib import Path
import numpy as np
base=Path(__file__).resolve().parent
collection=base/'exports'
collection.mkdir(exist_ok=True)
for arg in sys.argv[1:]:
    ep=base/'episodes'/('ep%03d'%int(arg))
    out=ep/'output'
    config=json.loads((ep/'reel.json').read_text())
    clean=out/'reel.mp4'
    movie=out/('short-tales-%02d.mp4'%int(arg))
    if not re.fullmatch('[a-z0-9-]+',config['slug']):
        raise ValueError('Use a lowercase URL slug for the episode.')
    dest=collection/('%02d-%s.mp4'%(int(arg),config['slug']))
    if dest.exists() and not (movie.exists() and dest.samefile(movie)):
        raise FileExistsError('Another file occupies the export path: '+str(dest))
    c=json.loads((ep/'captions.json').read_text())
    assert all(0<=a<b<=config['cut']/30+.001 and (i==0 or a>=c[i-1][1]) and s.count('*')%2==0 for i,(a,b,s) in enumerate(c))
    sp.run(['node',base/'captions.cjs',ep],check=True)
    def pcm(p):return np.frombuffer(sp.check_output(['ffmpeg','-v','error','-i',p,'-vn','-ar','44100','-ac','1','-f','f32le','-']),'<f4')
    a=pcm(ep/'narration.mp3')
    b=pcm(movie)
    assert np.array_equal(b,pcm(ep/'source.mp4')) and np.array_equal(b,pcm(clean))
    corr=np.corrcoef(a,b[:len(a)])[0,1]
    assert len(a)==len(b) and corr>.99
    info=json.loads(sp.check_output(['ffprobe','-v','error','-show_streams','-of','json',movie]))['streams']
    v=info[0]
    assert (v['width'],v['height'],v['r_frame_rate'],int(v['nb_frames']))==(1080,1920,'30/1',config['cut'])
    assert config['cut']==math.ceil(len(a)/1470)
    def ff(*args):sp.run(['ffmpeg','-v','error','-y',*args],check=True)
    ff('-ss',str(config['cover']),'-i',clean,'-frames:v','1',out/'cover.png')
    rows=math.ceil(config['cut']*2/(7*config['fps']))
    ff('-i',movie,'-vf',f'fps=2,scale=144:256,tile=7x{rows}','-frames:v','1','-q:v','2',ep/'build/final.jpg')
    frames=[1, math.ceil(config['cut']/2)-1,math.ceil(config['cut']/2),config['cut']-2]
    ff('-i',movie,'-vf',"select='"+'+'.join('eq(n,%d)'%f for f in frames)+"',scale=252:448,tile=4x1",'-frames:v','1','-q:v','2',ep/'build/marks.jpg')
    pending=ep/'build'/('ready-'+str(os.getpid())+'.mp4')
    os.link(movie,pending)
    os.replace(pending,dest)
    print(dest.name,len(b),'audio samples',round(corr,6),'correlation',v['nb_frames'],'frames')
