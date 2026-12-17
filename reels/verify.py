"""Check decoded media, voice boundaries and duration. Produce a sheet from the final encode."""
import json, subprocess as sp
from pathlib import Path
from fractions import Fraction

movie='output/reel.mp4'
cut=json.loads(Path('build/cues.json').read_text())
probe=json.loads(sp.check_output(['ffprobe','-v','error','-show_streams','-of','json',movie]))
video, audio=probe['streams']
assert (video['codec_name'],video['width'],video['height'],video['pix_fmt']) == ('h264',1080,1920,'yuv420p')
assert audio['codec_name']=='aac' and audio['channels']==2
assert Fraction(video['r_frame_rate'])==30
duration=float(video['duration'])
assert 15<=duration<=20 and abs(duration-float(audio['duration']))<=1/30
assert abs(duration-cut['duration'])<=1/30 and int(video['nb_frames'])==round(30*duration)
prev=0
for cue in cut['lines']:
    times=cue['words']
    assert prev<=times[0] and times==sorted(times) and times[-1]<cue['end']<=duration
    prev=cue['end']
sp.run(['ffmpeg','-v','error','-xerror','-i',movie,'-f','null','-'],check=True)
sp.run(['ffmpeg','-loglevel','error','-y','-i',movie,'-vf',
        f'fps=16/{duration},scale=270:480,tile=4x4','-frames:v','1','-q:v','2','build/encoded.jpg'],check=True)
loud=sp.run(['ffmpeg','-nostats','-i',movie,'-af','loudnorm=print_format=json','-f','null','-'],
            capture_output=True,text=True,check=True)
level=json.loads(loud.stderr[loud.stderr.rfind('{'):loud.stderr.rfind('}')+1])
print(f"{duration}s, {video['nb_frames']} frames, audio {audio['duration']}s, {level['input_i']} LUFS, {level['input_tp']} dBTP")
assert -18<float(level['input_i'])<-12 and float(level['input_tp'])<0
