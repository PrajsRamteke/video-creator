"""Confirm every source line is present, in sync, and represented in subtitles."""
from orchard import *
import json,sys,re,subprocess
lips=json.load(open('build/lips.json'))
cues=[c for s in json.load(open('timeline.json'))['shots'] for c in s['dialog']]
subs=Path('output/captions.en.srt').read_text().strip().split('\n\n')
assert len(lips)==len(cues)==len(subs)==105
src=sf.read(D/'dialogue.wav',dtype='float32')[0]
file=sys.argv[1] if len(sys.argv)>1 else 'output/mix.wav'
raw=subprocess.check_output(['ffmpeg','-v','error','-i',file,'-vn','-ar','48000','-ac','1','-f','f32le','-'])
audio=np.frombuffer(raw,'f')
assert abs(len(audio)-360*R)<=R/30
def ts(x):return sum(float(b)*a for a,b in zip([3600,60,1],x.replace(',','.').split(':')))
results=[];last=0
for c,v,sub in zip(cues,lips,subs):
    i,stamp,words=sub.split('\n',2)
    a,b=map(ts,stamp.split(' --> '))
    assert a>last and a<b<=360 and abs(a-c['time'])<.002
    assert words.replace('\n',' ')==c['words']
    assert c['speaker']==v['speaker'] and v['start']==a
    assert np.isfinite(v['keys']).all()
    last=b
    x,y=round(v['start']*R),round(v['end']*R)
    z=src[x:y];w=audio[x:y]
    corr=float(np.dot(w,z)/np.sqrt(np.dot(z,z)*np.dot(w,w)))
    results.append({'cue':c['id'],'start':a,'speaker':v['speaker'],'correlation':round(corr,5)})
assert all(r['correlation']>.72 for r in results),sorted(results,key=lambda r:r['correlation'])[:3]
report=dict(file=file,cue_count=len(results),minimum=min(r['correlation'] for r in results),mean=round(float(np.mean([r['correlation'] for r in results])),4),lines=results)
(D/('correlation-'+Path(file).stem+'.json')).write_text(json.dumps(report,indent=2))
print(report['cue_count'],'of 105 lines matched, mean normalized waveform correlation',report['mean'],'minimum',report['minimum'])

