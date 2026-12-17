from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import subprocess as sp
def fetch(name,size,out):
 url='https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/'+name
 def part(i):
  p=Path('work/'+out+'.'+str(i))
  end=min(i+3999999,size-1)
  if not p.exists() or p.stat().st_size!=end-i+1:
   sp.run(['curl','-fsSL','--retry','4','-r',f'{i}-{end}','-o',str(p),url],check=True)
  assert p.stat().st_size==end-i+1
  return p
 with ThreadPoolExecutor(12) as ex:
  paths=list(ex.map(part,range(0,size,4000000)))
 with open('work/'+out,'wb') as f:
  for p in paths:f.write(p.read_bytes());p.unlink()
fetch('voices-v1.0.bin',28214398,'cast.bin')
fetch('kokoro-v1.0.onnx',325532387,'kokoro.onnx')
