from pathlib import Path
import numpy as np, soundfile as sf, mlx_whisper,json
model=str(next(Path('~/.cache/huggingface/hub/models--mlx-community--whisper-large-v3-turbo/snapshots').expanduser().glob('*')))
xs=[]
for ep,terms in [('10',['Mimi!','Spike made it','I saved you','Woof!','Four swings.']),('03',['stick that goes']),('04',['wave both','peachy']),('02',['cupboard'])]:
 for l in json.load(open('work/'+ep+'/takes.json')):
  if any(q in l['text'] for q in terms):
   print(l['text'],flush=True)
   xs.extend([sf.read(l['file'])[0],np.zeros(11520)])
sf.write('work/names.wav',np.concatenate(xs),24000)
print(mlx_whisper.transcribe('work/names.wav',path_or_hf_repo=model,language='en',temperature=0.,initial_prompt="Hipi and Buddy talk to Mimi, Spike, Poppy and Kitty.")['text'])
