"""Speech-shaped ducking and a two pass BS.1770 render."""
from orchard import *
import re,json,subprocess
from scipy.ndimage import maximum_filter1d,gaussian_filter1d
def read(k):
    x,s=sf.read(D/(k+'.wav'),dtype='float32')
    assert s==R and len(x)==R*360 and np.isfinite(x).all(),k
    return x
voice=read('dialogue')
# Actual speech activity with advance and a slower release.
blocks=voice.reshape(-1,480)
active=np.sqrt(np.mean(blocks**2,axis=1))
drive=np.clip((active-.004)/.043,0,1)
duck=gaussian_filter1d(maximum_filter1d(drive,36,origin=8),6)
mix=np.column_stack([voice,voice])
for ch in range(2):
    for delay,level in [(601,.046),(1500,.021),(2744,.016),(3520,.011)]:
        d=delay+ch*47
        mix[d:,ch]+=voice[:-d]*level
mix*=.90
mix+=read('score')*np.repeat(1.89-.96*duck,480)[:,None]
mix+=read('foley')*np.repeat(1.15-.27*duck,480)[:,None]
mix+=read('air')*.91
# Smooth linked peak reduction, so isolated effects do not drive the voice level.
peaks=np.max(np.abs(mix).reshape(-1,96,2),axis=(1,2))
ceiling=gaussian_filter1d(np.minimum(1,.366/(maximum_filter1d(peaks,13)+1e-8)),1.5)
mix*=np.repeat(ceiling,96)[:,None]
mix[:240]*=np.linspace(0,1,240)[:,None]
mix[-9600:]*=np.linspace(1,0,9600)[:,None]
assert np.isfinite(mix).all()
sf.write(D/'premix.wav',mix,R,subtype='PCM_24')
del mix,voice
def measure(fn):
    proc=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',str(fn),'-af','loudnorm=I=-16:TP=-2.0:LRA=14:print_format=json','-f','null','-'],capture_output=True,text=True,check=True)
    return json.loads(re.findall(r'\{[^{}]+\}',proc.stderr,re.S)[-1])
before=measure(D/'premix.wav')
flt='loudnorm=I=-16:TP=-2.0:LRA=14:linear=true:measured_I={input_i}:measured_LRA={input_lra}:measured_TP={input_tp}:measured_thresh={input_thresh}:offset={target_offset},aresample=48000,apad,atrim=end_sample=17280000'.format(**before)
out=D/'master.wav'
subprocess.run(['ffmpeg','-v','error','-y','-i',str(D/'premix.wav'),'-af',flt,'-c:a','pcm_s24le',str(out)],check=True)
after=measure(out)
print('Source',before,'Master',after,flush=True)
assert -17<=float(after['input_i'])<=-15 and float(after['input_tp'])<=-1.5
assert sf.info(out).frames==17280000
(D/'levels.json').write_text(json.dumps(dict(premix=before,master=after),indent=2))
out.replace(ROOT/'output/mix.wav')
