from pathlib import Path
import csv,json,zipfile
from hashlib import sha256
import struct
out=Path('../../output/season-3')
blurbs=[
"Buddy thinks the lighthouse has hiccups. Hipi remembers a song from his first ferry ride, but what comes after the three chimes?",
"Kitty’s best suspect has eight walking legs, two pincers and a very good reason to borrow Hipi’s bag. Follow the tracks before the tide comes in.",
"Rocky’s cart plays a splendid drumbeat. Now if only it could get past the first corner. Follow the gold dot to see what changes when the wheel rolls.",
"Poppy’s paper flower has stopped spinning, even though the washing is dancing. A little experiment helps her decide what to do with a gift from Mimi.",
"Ziggy needs a clock that can’t get excited and count too fast. When Hipi learns why the race matters, the two friends invent a new way to cross the finish line.",
"Someone under the arch knows every word of Ellie’s solo. A very silly password helps her find the copycat and sing her first note.",
"Ricky offers Hipi a whole ocean in exchange for a sandwich. Then they hear waves in the good china. What can they hear with just their hands?",
"The rain has stopped. The wooden duck on Gina’s umbrella keeps making a suspicious plop. Watch a drop grow and listen for a new instrument.",
"Spike has stitched a tiny passenger into window six. He needs a way for Mimi to see his welcome from out at sea.",
"The ferry is in sight. Ollie knows what the empty hook is for, Ziggy gets to say his piece, and Mimi chooses how the song should end."
]
def stamp(t):return f'{t//60}:{t%60:02}'
episodes=[]
for n,b in enumerate(blurbs,1):
 key=f'{n:02}';folder=out/('ep'+key);edit=json.loads(Path('work',key,'edit.json').read_text())
 episodes.append((key,folder,edit,b))
playlist=['#EXTM3U']
summary=['# Hipi and the Little Whys · Season 3','', '## The Missing Note','',
 'A lighthouse plays three notes. Hipi remembers a fourth. Before Mimi’s ferry comes home, the whole town will help him find it.','',
 '[Play in order](Season-3.m3u8) · [View all ten covers](thumbnails.jpg) · [Download the PNG set](Season-3-thumbnails.zip)','',
 f"Ten episodes · {stamp(sum(e['total'] for _,_,e,_ in episodes))} total · English · 1920 × 1080 · 24 fps · stereo",
 '', 'Each MP4 contains optional English subtitles. The SRT files carry the same dialogue.','']
digests=set()
with zipfile.ZipFile(out/'Season-3-thumbnails.zip','w',compression=zipfile.ZIP_DEFLATED) as z:
 for key,folder,e,b in episodes:
  png=(folder/'thumbnail.png').read_bytes()
  assert png.startswith(b'\x89PNG') and struct.unpack('>II',png[16:24])==(1920,1080)
  digests.add(sha256(png).digest())
  z.writestr(f"ep{key} - {e['title'].replace('?','').replace('!','')}.png",png)
  playlist.extend([f"#EXTINF:{e['total']},Hipi and the Little Whys - S03E{key} - {e['title']}",f'ep{key}/output.mp4'])
  summary.extend([f"## {key} · {e['title']}",'',b,'',f"[Watch · {stamp(e['total'])}](ep{key}/output.mp4) · [Thumbnail](ep{key}/thumbnail.png) · [Captions](ep{key}/captions.en.srt)",''])
assert len(digests)==10
with zipfile.ZipFile(out/'Season-3-thumbnails.zip') as z:assert z.testzip() is None
(out/'readme.md').write_text('\n'.join(summary))
(out/'Season-3.m3u8').write_text('\n'.join(playlist)+'\n')
print(summary[8],sum(len(e['lines']) for _,_,e,_ in episodes),'lines')
if all(Path('work',k,'qa.json').exists() for k,_,_,_ in episodes):
 with (out/'quality.csv').open('w') as f:
  for i,(key,folder,e,b) in enumerate(episodes):
   q=Path('work',key,'qa.json');res=json.loads(q.read_text())
   assert not res['flags'] and res['seconds']==e['total'] and q.stat().st_mtime>(folder/'output.mp4').stat().st_mtime
   del res['flags']
   if i==0:
    writer=csv.DictWriter(f,fieldnames=['episode',*res]);writer.writeheader()
   writer.writerow(dict(episode=key,**res))

