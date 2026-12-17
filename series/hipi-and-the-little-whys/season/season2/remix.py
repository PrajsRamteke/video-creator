"""Replace the old composed notes while preserving Season 1 dialogue, foley and picture."""
from audio import *
from score import bands

def previous_score(n,story,cues):
    length=cues['duration']
    bed=np.zeros((round(length*SR),2),'float32')
    base=[60,62,57,65,60,58,62,65,59,60][n-1]
    motif=[[0,4,7,2,9,7],[0,7,4,2,4,9],[0,2,4,7,4,0],[9,7,4,2,0,4],[2,7,9,4,2,0],[0,4,2,7,9,7],[7,2,7,4,9,0],[4,7,9,7,2,4],[0,2,7,9,4,2],[0,4,7,9,12,7]][n-1]
    def pluck(at,midi,amp,tail,pan=0,kind=0):
        t=np.arange(round(tail*2.5*SR))/SR
        phase=2*np.pi*(440*2**((midi-69)/12))*t
        tone=np.sin(phase)+(.34 if kind==0 else .17)*np.sin(2*phase)+.12*np.sin(3.01*phase)
        add(bed,at,tone*np.minimum(1,t/.011)*np.exp(-2.5*t/tail),amp,pan)
    for i,(sc,times) in enumerate(zip(story['scenes'],cues['scenes'])):
        mood=sc.get('mood','wonder');beat={'rush':.33,'play':.385,'wonder':.47,'hush':.60,'warm':.51}.get(mood,.45);t0=times['start']
        for k in range(int((times['duration']-.65)/beat)):
            when=t0+k*beat;root=[base,base+5,base-3,base-5][(k//16+i)%4]
            if k%8==0:pluck(when,root-12,.037,.56,-.27)
            if k%8 in (2,6):pluck(when,root+7,.022,.41,.26)
            if k%4==0 or (k%8==5 and mood!='hush'):pluck(when,root+12+motif[(k//4+i)%6],.025 if mood!='hush' else .017,.49 if mood=='play' else .73,.16,1)
            if mood in ('play','rush') and k%8==7:pluck(when,root+19,.013,.16,-.26)
        pluck(t0+times['duration']-.97,base+motif[i%6]+12,.045,.29);pluck(t0+times['duration']-.57,base+12,.041,.47)
    for j,note in enumerate((0,4,7,12)):pluck(length-3.15+j*.37,base+12+note,.083,.95)
    bed[:SR//30]*=np.linspace(0,1,SR//30)[:,None];bed[-SR:]*=np.linspace(1,0,SR)[:,None]
    return bed
def remix(n):
    key=f'{n:02}';season=here.parent;original=Path(tempfile.gettempdir())/'hipi-season-one'/key
    story=story_for(season/'episodes'/(key+'.cjs'))
    cues=json.loads((original/'timeline.json').read_text())
    orig=read(original/'mix.wav')
    dry=orig-previous_score(n,story,cues)
    bed=arrange(n,cues['scenes'],cues['duration'],False)
    # Audible clues such as the bell test or the counted spoon pattern get a clear opening.
    for si,(scene,sc) in enumerate(zip(cues['scenes'],story['scenes'])):
        for j,c in enumerate(scene['lines']):
            if j in sc.get('rhythm',[]) or (n==7 and si>=4):
                i=round((scene['start']+c['at']+c['duration'])*SR);end=min(len(bed),i+int(1.38*SR))
                bed[i:end]*=np.interp(np.arange(end-i)/SR,[0,.10,1.2,1.38],[1,.20,.20,1])[:,None]
    w=scratch/('remix'+key);w.mkdir(exist_ok=True);finish(w,dry+balance(bed,dry))
    source=next((season/'films').glob(key+'-*.mp4'))
    folder=season/'films-remixed';folder.mkdir(exist_ok=True);dest=folder/source.name
    partial=w/'temp.mp4'
    subprocess.run(['ffmpeg','-v','error','-y','-i',str(source),'-i',str(w/'mix.wav'),'-map','0:v','-map','1:a','-map','0:s','-c:v','copy','-c:s','copy','-c:a','aac','-ar','48000','-b:a','192k','-movflags','+faststart',str(partial)],check=True)
    os.replace(partial,dest)
    print('Remixed',dest.name,flush=True)
if __name__=='__main__':
    for n in range(1,11):remix(n)
    folder=here.parent/'films-remixed'
    readme=(here.parent/'films/readme.md').read_text()
    import re
    (folder/'readme.md').write_text(re.sub(r'\]\((\d\d-poster.jpg)\)',r'](../films/\1)',readme).replace('Season 1 | YouTube','Season 1 music remix | YouTube'))
