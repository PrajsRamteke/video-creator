from pathlib import Path
import subprocess as sp,json,sys,re,math
def verify(ep):
 w=Path('work')/ep
 e=json.loads((w/'edit.json').read_text())
 f=Path('../../output/season-3')/('ep'+ep)
 video=f/'output.mp4'
 meta=json.loads(sp.check_output(['ffprobe','-v','error','-show_streams','-of','json',video]))['streams']
 v,a,s=meta
 assert (v['width'],v['height'],v['codec_name'],v['avg_frame_rate'],int(v['nb_frames']))==(1920,1080,'h264','24/1',e['total']*24)
 assert a['channels']==2 and a['sample_rate']=='48000' and a['codec_name']=='aac' and s['codec_name']=='mov_text'
 assert abs(float(a['duration'])-e['total'])<.06
 lines=e['lines'];takes=json.loads((w/'takes.json').read_text())
 subs=sp.check_output(['ffmpeg','-v','error','-i',video,'-map','0:s','-f','srt','-']).decode()
 assert len(lines)==len(takes)==len(subs.strip().split('\n\n'))
 last=0
 for l,t in zip(lines,takes):
  assert l['file']==t['file'] and l['text'] in subs and l['t']>last
  assert max(l['lips'])>0 and 0<=len(l['lips'])/24-l['dur']<.042 and abs(l['end']-l['t']-l['dur'])<.001
  last=l['end']
 assert last<e['end']
 cmd=['ffmpeg','-hide_banner','-nostats','-xerror','-threads','2','-i',video,'-vf','blackdetect=d=0.25:pix_th=0.05,freezedetect=n=-54dB:d=2,fps=12/'+str(e['total'])+',scale=360:202,tile=4x3','-an','-y',w/'encoded.jpg','-map','0:a','-af','ebur128=peak=true:framelog=verbose','-f','null','-']
 r=sp.run(cmd,capture_output=True,text=True,check=True)
 info=r.stderr.split('Summary:')[-1]
 loud=float(re.search(r'I:\s+([-0-9.]+)',info)[1]);peak=float(re.search(r'Peak:\s+([-0-9.]+)',info)[1])
 anomalies=[q.strip() for q in r.stderr.splitlines() if 'black_start' in q or 'freeze_' in q]
 assert -17.5<loud<-14.5 and peak<-.1,(loud,peak)
 res=dict(title=e['title'],seconds=e['total'],frames=int(v['nb_frames']),cues=len(lines),lufs=loud,peak_dbtp=peak,flags=anomalies)
 print(ep,res,flush=True);(w/'qa.json').write_text(json.dumps(res,indent=2))
for ep in sys.argv[1:]:verify(ep)
