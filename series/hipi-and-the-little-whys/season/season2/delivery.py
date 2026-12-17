from pathlib import Path
from tempfile import gettempdir
import json,re,shutil,subprocess
here=Path(__file__).resolve().parent
folder=here.parent/'films2'
scratch=Path(gettempdir())/'hipi-season-two'
def timecode(t):
    t=int(t);return f'{t//60:02}:{t%60:02}'
def publish_files():
    readme=['# Hipi and the Little Whys · Season 2','',
    'Ten English-language cartoon comedies for preschool children and families. Upload one MP4 per episode. Each entry has its matching thumbnail, English subtitle file, and a title and description ready to copy.','',
    '**Playlist title**','', 'Hipi and the Little Whys | Season 2 · The Funny Side','',
    '**Playlist description**','','Come to Hipi’s birthday party, race a snail at the park, wrap the wrong Christmas present, and catch a pancake train. Hipi, Buddy, Kitty, Mimi and their friends turn everyday plans into ten very silly adventures.','',
    '**Master format** · 1920 × 1080 at 24 fps, H.264 video, 48 kHz stereo AAC audio. Each MP4 includes English captions. The separate SRT files can also be selected in YouTube’s subtitles editor.','']
    for n in range(1,11):
        key=f'{n:02}';w=scratch/key
        s=json.loads(subprocess.check_output(['node','-e','console.log(JSON.stringify(require(process.argv[1])))',str(here/'episodes'/(key+'.cjs'))]))
        t=json.loads((w/'timeline.json').read_text());report=json.loads((w/'verified.json').read_text())
        assert abs(report['duration']-t['duration'])<.001
        file=key+'-'+s['slug']+'.mp4';sub=key+'-'+s['slug']+'.en.srt';poster=key+'-poster.jpg'
        for name in [file,poster]:assert (folder/name).is_file()
        shutil.copyfile(w/'dialogue.srt',folder/sub)
        readme.extend([f"## {key} · {s['title']}",'',f"[Episode MP4]({file}) · {timecode(round(t['duration']))} · [Thumbnail]({poster}) · [English captions]({sub})",'',
                       '**YouTube title**','',s['title']+' | Hipi and the Little Whys | S2E'+key,'','**YouTube description**','','```text',s['logline'],''])
        for sc,tc in zip(s['scenes'],t['scenes']):
            readme.append(timecode(tc['start'])+' '+sc['chapter'])
        readme+=['```','']
    (folder/'readme.md').write_text('\n'.join(readme))
    for link in re.findall(r'\]\(([^)]+)\)',(folder/'readme.md').read_text()):assert (folder/link).is_file()
if __name__=='__main__':publish_files()
