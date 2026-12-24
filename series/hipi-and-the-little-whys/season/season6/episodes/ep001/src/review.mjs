import {execFileSync} from 'node:child_process'
import fs from 'node:fs'
import {fileURLToPath} from 'node:url'
import path from 'node:path'
process.chdir(path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'))
const video='output/ep001-runaway-snowman.mp4'
function ff(...a){execFileSync('ffmpeg',['-loglevel','error','-y',...a],{stdio:'inherit'})}
const shots=JSON.parse(fs.readFileSync('timeline.json')).shots
const selections=shots.map(s=>'eq(n,'+Math.round(30*(s.start+(s.end-s.start)*.4375))+')').join('+')
ff('-i',video,'-vf',"select='"+selections+"',scale=320:180,tile=6x11:padding=2:color=0x251735",'-frames:v','1','-q:v','2','output/contact-sheet.jpg')
for(let [t,id,ref] of [[9,'chase','output/thumbnail.png'],[99,'quiet','references/quiet-moment.png']]){
  ff('-ss',String(t),'-i',video,'-frames:v','1','output/'+id+'.png')
  ff('-i',ref,'-i','output/'+id+'.png','-filter_complex','[0:v]scale=768:432,setsar=1[a];[1:v]scale=768:432,setsar=1[b];[a][b]hstack=inputs=2','-frames:v','1','-q:v','2','build/'+id+'-compare.jpg')
  ff('-ss',String(t-.3),'-i',video,'-vf',"select='not(mod(n,3))',scale=288:162,tile=7x1",'-frames:v','1','-q:v','2','build/'+id+'-sequence.jpg')
}
ff('-i','build/chase-compare.jpg','-i','build/quiet-compare.jpg','-filter_complex','vstack=inputs=2','-frames:v','1','-q:v','2','output/visual-comparison.jpg')
ff('-i','build/chase-sequence.jpg','-i','build/quiet-sequence.jpg','-filter_complex','vstack=inputs=2','-frames:v','1','-q:v','2','output/motion-strip.jpg')
