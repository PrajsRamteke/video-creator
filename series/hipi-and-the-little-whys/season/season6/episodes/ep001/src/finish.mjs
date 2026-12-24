import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {execFileSync} from 'node:child_process'
process.chdir(path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'))
const ff=(...a)=>execFileSync('ffmpeg',['-v','error','-y',...a],{stdio:'inherit'})
const info=(file)=>JSON.parse(execFileSync('ffprobe',['-v','error','-show_entries','stream=duration,codec_name,codec_type,width,height,r_frame_rate,sample_rate,nb_frames,pix_fmt,color_space','-of','json',file])).streams
const chunks=Array.from({length:30},(_,k)=>'film-'+k*360+'-'+(k+1)*360+'.mp4')
for(let f of chunks){
 const v=info('build/chunks/'+f)[0]
 if(+v.nb_frames!==360||+v.duration!==12||v.width!==1920||v.height!==1080||v.r_frame_rate!=='30/1')throw Error(f)
}
fs.writeFileSync('build/chunks/film.txt',chunks.map(f=>"file '"+f+"'").join('\n')+'\n')
const c=JSON.parse(fs.readFileSync('timeline.json')).shots.filter(s=>s.chapter)
fs.writeFileSync('build/chapters.txt',';FFMETADATA1\n'+c.map((s,k)=>['[CHAPTER]','TIMEBASE=1/1000','START='+s.start*1000,'END='+(c[k+1]?.start||360)*1000,'title='+s.chapter.split('• ')[1]].join('\n')).join('\n')+'\n')
const master='output/ep001-runaway-snowman.mp4'
ff('-f','concat','-safe','0','-i','build/chunks/film.txt','-i','output/mix.wav','-i','output/captions.en.srt','-f','ffmetadata','-i','build/chapters.txt','-map','0:v:0','-map','1:a:0','-map','2:s:0','-map_chapters','3','-c:v','copy','-c:a','aac','-b:a','256k','-c:s','mov_text','-metadata:s:s:0','language=eng','-metadata:s:a:0','language=eng','-disposition:s:0','0','-metadata','title=Runaway Snowman! | Hipi and the Little Whys | S06E01','-metadata','artist=Tiny Wiggle TV','-movie_timescale','1000','-movflags','+faststart','build/final.mp4')
const out=info('build/final.mp4')
console.log(out)
if(+out[0].nb_frames!==10800||Math.abs(+out[1].duration-360)>.033)throw Error('duration')
fs.renameSync('build/final.mp4',master)
for(let [t,name]of [[6,'chase'],[96,'quiet']]){
 ff('-ss',String(t),'-i',master,'-t','6','-map','0:v:0','-map','0:a:0','-map_chapters','-1','-c:v','libx264','-preset','veryfast','-crf','15','-c:a','aac','-b:a','256k','-movflags','+faststart','output/'+name+'-proof.mp4')
}
