"""Attach a source reaction and procedural cues to a Hindi dialogue master before rendering."""
from pathlib import Path
import json
import subprocess as sp
import sys
import numpy as np
import soundfile as sf

sr=48000
rng=np.random.default_rng(780)
def run(*args):
    return sp.check_output(['ffmpeg','-v','error','-y',*map(str,args)])
def sound(kind,dur,vol,ref):
    t=np.arange(round(dur*sr))/sr
    u=t/dur
    n=rng.normal(size=t.size)
    def wave(f):
        return np.sin(np.cumsum(2*np.pi*np.broadcast_to(f,t.shape)/sr))
    if kind in ['step','rustle','breath','birds','crickets']:
        lo,hi={'step':[(.323,.542),(.731,.943),(1.187,1.397)][rng.integers(3)],
               'rustle':(5.467,5.984),'breath':(7.327,7.625),'birds':(4.978,5.275),'crickets':(.026,.304)}[kind]
        piece=ref[int(lo*sr):int(hi*sr)]
        y=np.interp(u*len(piece),np.arange(len(piece)),piece)
        y/=max(.0001,np.max(np.abs(y)))
        y*=np.minimum(1.,np.minimum(t,dur-t)*105.)
    elif kind=='medal':
        y=(wave(2384)+.62*wave(3190)+.81*wave(3807))*np.exp(-9*u)
        y+=np.where(u>.267,.63*wave(2250)*np.exp(-12*(u-.267)),0.)
    elif kind=='switch':
        y=(wave(1032)+.46*wave(2225)+.64*n)*np.exp(-23*u)
    elif kind=='cloth':
        y=np.convolve(n,np.ones(13)/3.6,'same')*np.sin(u*np.pi)**1.6
    elif kind=='scribble':
        y=(n-np.roll(n,1))*(.43+.35*wave(10.6))*np.sin(np.pi*u)**.65
        y+=.34*wave(1543+275*np.sin(33*u))*np.sin(32*u)**4
    elif kind=='shine':
        y=(wave(1046)+.58*wave(1568)+.32*wave(2092))*np.exp(-5*u)
    elif kind=='sproing':
        y=wave(150+480*(1-u)**3+57*np.sin(32*u)*(1-u))*np.exp(-2.9*u)
    elif kind=='swish':
        y=np.convolve(n,np.ones(42)/6.5,'same')*np.sin(u*np.pi)**2
    elif kind=='page':
        y=np.convolve(n,np.ones(9)/3,'same')*np.sin(u*np.pi)**2*(.7+.3*wave(19))
    elif kind=='tap':
        y=(.42*n+wave(416-239*u)+.51*wave(903))*np.exp(-16*u)
    elif kind=='click':
        y=(.32*n+wave(2800-1100*u))*np.exp(-33*u)+(.23*n+wave(970))*np.exp(-44*abs(u-.38))
    elif kind=='tick':
        y=wave(820+400*u)*np.exp(-13*u)
    else:
        raise ValueError(kind)
    return y*vol*np.minimum(t*800,1)*np.minimum((dur-t)*80,1)
def main(root):
    cfg=json.loads((root/'reel.json').read_text())
    spec=json.loads((root/'mix.json').read_text())
    src=root/spec.get('source','build/hindi.mp4')
    fps=cfg['fps']
    count=cfg['cut']
    first=spec.get('frame')
    build=root/'build'
    x,rate=sf.read(build/'hindi.wav')
    assert rate==24000 and len(x)*2==round(count/fps*sr)
    audio=np.interp(np.arange(len(x)*2)*.5,np.arange(len(x)),x)
    reference=Path(__file__).resolve().parents[2]/'reels/006-ramesh-stick/source.mp4'
    ref=np.frombuffer(run('-i',reference,'-t',8,'-ar',sr,'-ac',1,'-f','f32le','-'),np.float32)
    # Convert the original animation beats to the new recorded speech clock.
    base=spec.get('baseDialogue',cfg['dialogue'])
    anchors=[[0.,0.]]
    for (_,a,b),(_,u,v) in zip(base,cfg['dialogue']):
        anchors.extend([[u,a],[v,b]])
    anchors.append([count/fps,base[-1][2]+count/fps-cfg['dialogue'][-1][2]])
    cfg['timing']=anchors
    play,anim=np.array(anchors).T
    def at(t):
        return float(np.interp(t,anim,play))
    # Subtle early reflections preserve the feeling of the same room between turns.
    dry=audio.copy()
    for dt,level in [(.017,.049),(.029,.033),(.044,.023),(.066,.012),(.085,.008)]:
        shift=int(sr*dt)
        audio[shift:]+=dry[:-shift]*level
    wall=spec.get('ambience')
    if wall:
        bed=np.zeros_like(audio)
        if wall=='birds':
            for start in np.arange(.32,len(bed)/sr,2.65):
                a=round(start*sr)
                y=sound(wall,rng.uniform(.259,.331),.013,ref)
                bed[a:a+len(y)]+=y[:len(bed)-a]
        else:
            for start in np.arange(0,len(bed)/sr,.243):
                a=round(start*sr)
                y=sound(wall,.279,.009,ref)
                bed[a:a+len(y)]+=y[:len(bed)-a]
            if 'quiet' in spec:bed*=np.clip((at(spec['quiet'])-np.arange(len(bed))/sr)*12,0,1)
        audio+=bed
    for start,kind,dur,level in spec.get('cues',[]):
        start=at(start)
        cue=sound(kind,dur,level,ref)
        i=round(start*sr)
        audio[i:i+len(cue)]+=cue[:len(audio)-i]
    cfg.update(source='build/master.mp4',review=[round(at(t),3) for t in spec.get('review',cfg['review'])])
    if first is None:
        sf.write(build/'mix.wav',audio,sr)
        run('-i',build/'hindi.mp4','-i',build/'mix.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','160k',build/'master.mp4')
        (root/'reel.json').write_text(json.dumps(cfg,indent=2)+'\n')
        return
    live=np.frombuffer(run('-i',src,'-ss',first/fps,'-ar',sr,'-ac','2','-f','f32le','-'),np.float32).reshape(-1,2)
    # The preceding joke's shout bleeds into the first few frames of the outdoor shot.
    # Keep the image and timing intact and bring up the original laugh after the shout.
    live=live*np.clip((np.arange(len(live))[:,None]/sr-.175)/.105,0,1)*.86
    stereo=np.concatenate([np.repeat(audio[:,None],2,axis=1),live])
    sf.write(build/'mix.wav',np.clip(stereo,-.988,.988),sr)
    graph=(f'[0:v]trim=end_frame={count},setpts=PTS-STARTPTS,setsar=1[blank];'
           f'[1:v]trim=start_frame={first},setpts=PTS-STARTPTS,setsar=1[reaction];'
           '[blank][reaction]concat=n=2:v=1:a=0[out]')
    run('-f','lavfi','-i',f'color=c=black:s=716x1274:r={fps}:d={count/fps+.1}','-i',src,
        '-i',build/'mix.wav','-filter_complex',graph,'-map','[out]','-map','2:a',
        '-c:v','libx264','-crf',9,'-preset','veryfast','-pix_fmt','yuv420p','-r',fps,
        '-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709',
        '-c:a','aac','-b:a','192k',build/'master.mp4')
    (root/'reel.json').write_text(json.dumps(cfg,indent=2)+'\n')
if __name__=='__main__':
    for folder in sys.argv[1:]:
        main(Path(folder))
