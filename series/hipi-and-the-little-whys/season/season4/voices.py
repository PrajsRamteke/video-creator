from pathlib import Path
import json,sys,hashlib,re
import numpy as np,soundfile as sf,onnxruntime as rt
from kokoro_onnx import Kokoro
w=Path('../season3/work')
if not (w/'timed.onnx').exists():
 import onnx
 m=onnx.load(w/'kokoro.onnx')
 m.graph.output.append(onnx.helper.make_tensor_value_info('/encoder/Cast_output_0',onnx.TensorProto.INT64,None))
 onnx.save(m,w/'timed.onnx')
 del m
opt=rt.SessionOptions();opt.intra_op_num_threads=2;opt.inter_op_num_threads=1
model=Kokoro.from_session(rt.InferenceSession(str(w/'timed.onnx'),sess_options=opt,providers=['CPUExecutionProvider']),str(w/'cast.bin'))
cast=dict(D=('bm_george','bm_lewis',.18,.965),A=('bf_emma','bf_isabella',.26,1.0),H=('am_puck','af_heart',.32,1.094),B=('bm_fable','bm_lewis',.18,1.115),K=('bf_emma','bf_lily',.23,1.052),R=('am_michael','am_fenrir',.26,1.02),P=('af_bella','af_heart',.28,1.065),Z=('am_echo','af_nova',.27,1.12),E=('bf_isabella','bf_emma',.18,1.04),T=('am_fenrir','am_puck',.35,1.08),G=('af_sarah','af_nova',.3,1.03),S=('bm_lewis','bf_alice',.2,1.10),M=('af_heart','af_sky',.34,1.085),O=('bm_george','bm_daniel',.27,1))
direct=json.loads(Path('direction.json').read_text())
for ep in sys.argv[1:]:
 dest=Path('work')/ep;dest.mkdir(exist_ok=True)
 rows=Path(ep+'.txt').read_text().strip().splitlines()
 scene=-1;lines=[]
 for row in rows[1:]:
  if row.startswith('@'):scene+=1;place=row[1:];continue
  who,txt=row.split(' ',1)
  a,b,m,pitch=cast[who]
  key=hashlib.sha1((str(cast[who])+txt).encode()).hexdigest()[:12]
  if txt in direct:key+='b'
  f=dest/(key+'.wav'); j=f.with_suffix('.json')
  if not j.exists():
   spoken=txt.replace('Hipi','Hippy').replace('Mimi','Meemee').replace('Shh.','Shhh...')
   ph=model.tokenizer.phonemize(spoken,lang='en-gb' if a[0]=='b' else 'en-us')
   tokens=model.tokenizer.tokenize(ph)
   style=(1-m)*model.voices[a][len(tokens)-1]+m*model.voices[b][len(tokens)-1]
   slow=any(i in txt.lower() for i in ['sorry','remember','quiet','scared','afraid','miss ','...','shh','alone','sad','please'])
   spd=(.91 if slow else 1.032 if '!' in txt else .965 if '?' in txt else .975)/pitch*direct.get(txt,1)
   x,ds=model.sess.run(None,{'tokens':np.array([[0,*tokens,0]],np.int64),'style':style,'speed':np.array([spd],np.float32)})
   x=x.flatten(); ds=ds.flatten();assert len(ds)==len(ph)+2,(ds,ph)
   bounds=np.cumsum(ds)*len(x)/sum(ds)
   idx=np.flatnonzero(abs(x)>.006)
   start=max(0,idx[0]-1800);end=min(len(x),idx[-1]+2700)
   v=np.interp(np.arange(start,end,pitch),np.arange(len(x)),x)
   v[:240]*=np.linspace(0,1,240);v[-480:]*=np.linspace(1,0,480)
   v/=max(.01,abs(v).max()*1.05)
   sf.write(f,v,24000)
   lips=[]
   for q in range(0,len(v),1000):
    s=(' '+ph+'  ')[np.searchsorted(bounds,start+(q+740)*pitch)]
    level=np.mean(v[q:q+1000]**2)**.5
    lips.append(0 if level<.009 or s in 'pbm' else 2 if s in 'wʊuoɔɒɹ' else 3 if s in 'sʃftvzθð' else 4 if s in 'ieɪɛj' else 1 if level>.05 else 5)
   j.write_text(json.dumps(lips))
  lines.append(dict(w=who,s=scene,place=place,text=txt,file=str(f),lips=json.loads(j.read_text()),dur=sf.info(f).duration))
  if len(lines)%10==0: print(ep,len(lines),flush=True)
 (dest/'takes.json').write_text(json.dumps(lines))
 print(ep,sum(x['dur'] for x in lines),flush=True)
