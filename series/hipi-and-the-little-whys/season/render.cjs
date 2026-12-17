const fs=require('node:fs');
const path=require('node:path');
const os=require('node:os');
const crypto=require('node:crypto');
const {once}=require('node:events');
const {spawn,execFileSync}=require('node:child_process');
const {createCanvas,loadImage,GlobalFonts,SvgExportFlag}=require('@napi-rs/canvas');
const {createStage}=require('./stage.cjs');
const number=Number(process.argv[2]);
const id=String(number).padStart(2,'0');
const story=require('./episodes/'+id+'.cjs');
story.number=number;
const project=path.dirname(__dirname), repo=path.resolve(project,'../..');
const work=path.join(os.tmpdir(),'hipi-season-one',id);
const timeline=JSON.parse(fs.readFileSync(path.join(work,'timeline.json')));
const film=path.join(__dirname,'films',id+'-'+story.slug+'.mp4');
const fps=24;
const pad=n=>String(n).padStart(2,'0');
GlobalFonts.registerFromPath(path.join(repo,'assets/fonts/LilitaOne-Regular.ttf'),'Hipi Display');
function textArt(text,px,width,color){
 const surface=createCanvas(2400,240,SvgExportFlag.ConvertTextToPaths),ctx=surface.getContext('2d');
 ctx.font=px+'px "Hipi Display"';
 const measured=ctx.measureText(text).width,scale=Math.min(1,width/measured);
 ctx.fillStyle=color;ctx.fillText(text,2,px+4);
 const body=surface.getContent().toString().replace(/^.*?<svg[^>]*>/s,'').replace(/<\/svg>\s*$/,'');
 return '<g transform="scale('+scale+') translate(-2 -'+(px+4)+')">'+body+'</g>';
}
const lettering={small:textArt('Hipi and the Little Whys',23,509,'#fff0cf'),title:textArt(story.title,53,536,'#fff9e5'),logo:textArt('Hipi and the Little Whys',47,631,'#ffdfa0'),endTitle:textArt(story.title,67,685,'#fff8e5')};
const stage=createStage(story,timeline,lettering);
async function draw(surface,t){
 const xml=stage.svg(t).replace('width="1280" height="720"',`width="${surface.width}" height="${surface.height}"`);
 const image=await loadImage(Buffer.from(xml));
 surface.getContext('2d').drawImage(image,0,0);
}
async function sheet(){
 const surface=createCanvas(512,288),sheet=createCanvas(512*4,288*4),ctx=sheet.getContext('2d');
 let n=0;
 for(const sc of timeline.scenes){
  for(const place of [.145,.705]){
   await draw(surface,sc.start+sc.duration*place);ctx.drawImage(surface,(n%4)*512,Math.floor(n/4)*288);n++;
  }
 }
 fs.writeFileSync(path.join(work,'storyboard.jpg'),sheet.toBuffer('image/jpeg',88));
 const thumb=createCanvas(960,540);await draw(thumb,5.1);fs.writeFileSync(path.join(__dirname,'films',id+'-poster.jpg'),thumb.toBuffer('image/jpeg',90));
}
function studio(){
 // Relative CommonJS dependencies are resolved at build time. Browsers need no local server.
 const modules={},entries={};
 function add(file){
  const source=fs.readFileSync(file,'utf8'),key=path.relative(project,file);
  if(Object.hasOwn(modules,key))return key;
  modules[key]='';
  modules[key]=source.replace(/require\((['"])(\.[^'"]+)\1\)/g,(_,q,request)=>'load('+JSON.stringify(add(path.resolve(path.dirname(file),request)))+')');
  return key;
 }
 entries.stage=add(path.join(__dirname,'stage.cjs'));entries.story=add(path.join(__dirname,'episodes',id+'.cjs'));
 const bundle=Object.entries(modules).map(([key,code])=>JSON.stringify(key)+':function(module,load){'+code+'\n}').join(',\n');
 const dir=path.join(__dirname,'studio',id);fs.mkdirSync(dir,{recursive:true});
 const js=`const modules={${bundle}},cache={};function load(key){if(cache[key])return cache[key].exports;const m={exports:{}};cache[key]=m;modules[key](m,load);return m.exports;}
 const episode=load(${JSON.stringify(entries.story)});episode.number=${number};const stage=load(${JSON.stringify(entries.stage)}).createStage(episode,${JSON.stringify(timeline)},${JSON.stringify(lettering)});
 const state={t:0},target=document.getElementById('picture');function update(){target.innerHTML=stage.svg(state.t);}
 update();const tl=gsap.timeline({paused:true}).to(state,{t:${timeline.duration},duration:${timeline.duration},ease:"none",onUpdate:update});window.__timelines=window.__timelines||{};window.__timelines['hipi-${id}']=tl;`;
 fs.writeFileSync(path.join(dir,'stage.js'),js);
 fs.writeFileSync(path.join(dir,'index.html'),`<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${story.title}</title><script src="../../../source/gsap.min.js"></script><style>*{margin:0}html,body,#root,#picture,#picture svg{width:100%;height:100%;display:block;overflow:hidden}</style></head><body><div id="root" data-composition-id="hipi-${id}" data-start="0" data-duration="${timeline.duration}" data-width="1920" data-height="1080"><div id="picture" class="clip" data-start="0" data-duration="${timeline.duration}" data-track-index="0"></div><audio id="mix-${id}" src="../../films/${path.basename(film)}" data-start="0" data-duration="${timeline.duration}" data-track-index="1"></audio></div><script src="stage.js"></script></body></html>`);
}
async function render(){
 let previous=null;
 const previousFile=path.join(__dirname,'studio',id,'stage.js');
 if(process.argv[3]==='refresh'&&fs.existsSync(previousFile)){
  const picture={},context={document:{getElementById:()=>picture},window:{},gsap:{timeline:()=>({to:(state,settings)=>{context.seek=t=>{state.t=t;settings.onUpdate();return picture.innerHTML;};return {};}})}};
  require('node:vm').runInNewContext(fs.readFileSync(previousFile,'utf8'),context);
  const oldCuts=path.resolve(process.argv[4]);
  if(!oldCuts.startsWith(work+path.sep))throw Error('Expected an earlier cut directory for this episode');
  previous={seek:context.seek,dir:oldCuts};
 }
 await sheet();studio();
 const fingerprint=crypto.createHash('sha256');
 for(const file of [__filename,path.join(__dirname,'stage.cjs'),path.join(__dirname,'episodes',id+'.cjs'),path.join(work,'timeline.json'),...fs.readdirSync(path.join(project,'source')).filter(x=>x.endsWith('.cjs')).map(x=>path.join(project,'source',x))])fingerprint.update(fs.readFileSync(file));
 const cutdir=path.join(work,'cuts-'+fingerprint.digest('hex').slice(0,12));fs.mkdirSync(cutdir,{recursive:true});
 const surface=createCanvas(1920,1080),cuts=[];
 const boundaries=[...timeline.scenes.map(sc=>Math.round(sc.start*fps)),Math.round(timeline.duration*fps)];
 for(let i=0;i<boundaries.length-1;i++){
  const dest=path.join(cutdir,'s'+pad(i)+'.mp4');cuts.push(dest);
  if(fs.existsSync(dest))continue;
  if(previous){
   const old=path.join(previous.dir,path.basename(dest));
   let identical=fs.existsSync(old);
   for(let f=boundaries[i];identical&&f<boundaries[i+1];f++)identical=previous.seek(f/fps)===stage.svg(f/fps);
   if(identical){fs.linkSync(old,dest);console.log('Reused visually identical scene '+(i+1));continue;}
  }
  const part=dest.replace('.mp4','.part.mp4');
  const pipe=spawn('ffmpeg',['-v','error','-nostdin','-y','-f','rawvideo','-pixel_format','rgba','-video_size','1920x1080','-framerate','24','-i','pipe:0','-an','-c:v','libx264','-threads','2','-preset','veryfast','-crf','17','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-vf','scale=out_color_matrix=bt709',part],{stdio:['pipe','inherit','inherit']});
  const done=once(pipe,'close');
  for(let f=boundaries[i];f<boundaries[i+1];f++){
   await draw(surface,f/fps);
   if(!pipe.stdin.write(surface.data()))await once(pipe.stdin,'drain');
  }
  pipe.stdin.end();const [code]=await done;if(code!==0)throw Error('Encoder exited '+code);
  fs.renameSync(part,dest);console.log('Episode '+id+' · scene '+(i+1)+'/8 encoded',new Date().toISOString());
 }
 const list=path.join(cutdir,'list.txt');fs.writeFileSync(list,cuts.map(c=>"file '"+c.replaceAll("'","'\\''")+"'").join('\n')+'\n');
 const partial=film.replace('.mp4','.partial.mp4');
 execFileSync('ffmpeg',['-v','error','-nostdin','-y','-f','concat','-safe','0','-i',list,'-i',path.join(work,'mix.wav'),'-i',path.join(work,'dialogue.srt'),'-map','0:v','-map','1:a','-map','2:s','-c:v','copy','-c:a','aac','-ar','48000','-b:a','160k','-af','volume=1.06','-c:s','mov_text','-metadata:s:s:0','language=eng','-disposition:s:0','0','-metadata','title='+story.title,'-movflags','+faststart',partial]);
 fs.renameSync(partial,film);console.log('Finished '+film);
}
(async()=>{if(process.argv[3]==='sheet')return sheet();await render();})().catch(err=>{console.error(err);process.exitCode=1;});
