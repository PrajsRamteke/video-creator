from pathlib import Path
import subprocess,json,statistics
import sys
ep=sys.argv[1] if len(sys.argv)>1 else '01'
out=Path('../../output/season-4/ep'+ep)
f=out/'output.mp4'
edit=json.loads(Path('work',ep,'edit.json').read_text())
rows=edit['lines']
assert len(rows)>=75 and 300<=edit["total"]<=420 and len({x['s'] for x in rows})==8
assert all(len(l['lips'])==__import__('math').ceil(l['dur']*24) and max(l['lips'])>0 for l in rows)
gaps=[b['t']-a['end'] for a,b in zip(rows,rows[1:])]
assert min(gaps)>0 and all(g<1.5 or i==1 or rows[i]['event'] for i,g in enumerate(gaps))
print('Median interline gap',statistics.median(gaps))
v,a,s=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-of','json',str(f)]))['streams']
assert v['width']==1920 and v['height']==1080 and v['r_frame_rate']=='24/1'
assert int(v['nb_frames'])==24*edit['total'] and abs(float(a['duration'])-edit['total'])<.05
assert a['channels']==2 and s['codec_name']=='mov_text'
sub=subprocess.check_output(['ffmpeg','-loglevel','error','-i',str(f),'-map','0:s:0','-f','srt','-']).decode()
assert all(l['text'] in sub for l in rows)
subprocess.run(['ffmpeg','-v','error','-xerror','-i',str(f),'-f','null','-'],check=True)
print(v['nb_frames'],'frames',a['duration'],'seconds',len(rows),'lines')
