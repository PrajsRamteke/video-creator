from pathlib import Path
import json,statistics,subprocess,re,sys
root=Path('../../output/season-4')
for n in range(1,11):
 ep=str(n).zfill(2);folder=Path('work',ep)
 data=json.loads((folder/'edit.json').read_text())
 lines=data['lines']
 assert [l['w']+' '+l['text'] for l in lines]==[s for s in Path(ep+'.txt').read_text().splitlines()[1:] if not s.startswith('@')]
 gaps=[b['t']-a['end'] for a,b in zip(lines,lines[1:])]
 assert 300<=data['total']<=420 and all(v<=1.5 or lines[i]['event'] or i==1 for i,v in enumerate(gaps))
 assert all(0<=l['t']<l['end']<=data['total'] for l in lines)
 durations=sorted((l['dur']/len(l['text'].split()),l['text']) for l in lines)
 result=subprocess.run(['ffmpeg','-loglevel','info','-i',str(folder/'mix.wav'),'-af','silencedetect=noise=-48dB:d=0.6','-f','null','-'],capture_output=True,text=True,check=True)
 gapsAudio=re.findall(r'silence_start: ([0-9.]+)',result.stderr)
 print(ep,data['total'],len(lines),round(statistics.median(gaps),2),gapsAudio,flush=True)
 if '--delivery' in sys.argv:
  dest=root/('ep'+ep)
  for key in ('poster.jpg','thumbnail.jpg','output.mp4','captions.en.srt'):
   assert (dest/key).stat().st_size>1000
  if n>1:assert 'frames '+str(data['total'])+'.000000 seconds' in (folder/'render.log').read_text()
