import re,difflib,sys,json
from pathlib import Path
import mlx_whisper
model=str(next(Path('~/.cache/huggingface/hub/models--mlx-community--whisper-large-v3-turbo/snapshots').expanduser().glob('*')))
def words(x):
 x=x.lower().replace('hippy','hipi').replace('hippie','hipi').replace('meemee','mimi').replace('me me','mimi').replace('’',"'")
 return re.findall("[a-z0-9']+",x)
for ep in sys.argv[1:]:
 w=Path('work')/ep
 e=json.loads((w/'edit.json').read_text())
 r=mlx_whisper.transcribe(str(w/'mix.wav'),path_or_hf_repo=model,language='en',condition_on_previous_text=False,temperature=0.,initial_prompt='Hipi, Mimi, Buddy, Ziggy, Ellie, Spike, Poppy, Gina, Rocky, Ricky, Kitty and Ollie.')
 (w/'heard.txt').write_text(r['text'])
 a=words(' '.join(l['text'] for l in e['lines']));b=words(r['text'])
 cmp=difflib.SequenceMatcher(a=a,b=b,autojunk=False)
 print(ep,round(cmp.ratio(),3),[(' '.join(a[i:j]),' '.join(b[k:m])) for op,i,j,k,m in cmp.get_opcodes() if op!='equal' and (j-i>=2 or m-k>=2)],flush=True)
