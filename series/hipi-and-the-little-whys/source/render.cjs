const fs=require('node:fs');
const path=require('node:path');
const {spawn}=require('node:child_process');
const {once}=require('node:events');
const {createCanvas,loadImage,GlobalFonts,SvgExportFlag}=require('@napi-rs/canvas');
const C=require('./cast.cjs'), W=require('./world.cjs'), S=require('./scenes.cjs');
const project=path.dirname(__dirname), out=path.join(project,'samples');
const names=['the-squeaky-biscuit','the-moon-has-ears'], lengths=[26,28], fps=24;
GlobalFonts.registerFromPath(path.join(project,'../../assets/fonts/LilitaOne-Regular.ttf'),'Lilita One');
async function paint(svg,w,h){
 const surface=createCanvas(w,h),ctx=surface.getContext('2d');
 const image=await loadImage(Buffer.from(svg));
 ctx.drawImage(image,0,0,w,h);
 return surface;
}
const save=(file,data)=>fs.writeFileSync(path.join(project,file),data);
async function sample(i){
 const movie=spawn('ffmpeg',['-v','error','-y','-f','rawvideo','-pix_fmt','rgba','-s','1920x1080','-r','24','-i','pipe:0','-i',path.join(__dirname,['biscuit.wav','moon.wav'][i]),'-map','0:v','-map','1:a','-c:v','libx264','-threads','3','-preset','veryfast','-crf','17','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-movflags','+faststart','-metadata','title='+['The Squeaky Biscuit','The Moon Has Ears'][i],path.join(out,names[i]+'.mp4')],{stdio:['pipe','inherit','inherit']});
 const done=once(movie,'close');
 for(let frame=0;frame<fps*lengths[i];frame++){
   const surface=await paint(S.frame(i,frame/fps).replace('width="1280" height="720"','width="1920" height="1080"'),1920,1080);
   if(!movie.stdin.write(surface.data()))await once(movie.stdin,'drain');
 }
 movie.stdin.end();const [status]=await done;if(status!==0)throw Error('ffmpeg exit '+status);
}
function label(x,y,words,size,color,align='start'){
 // Outline display text so lineup art renders identically in SVG, browser, and print.
 const text=createCanvas(1800,420,SvgExportFlag.ConvertTextToPaths);
 const ctx=text.getContext('2d');ctx.font=size+'px "Lilita One"';ctx.fillStyle=color;
 ctx.fillText(words,5,size+5);
 const inner=text.getContent().toString().replace(/^.*?<svg[^>]*>/s,'').replace(/<\/svg>\s*$/,'');
 const width=ctx.measureText(words).width;const dx=x-5-(align==='middle'?width/2:0);
 return C.g('translate('+dx+' '+(y-size-5)+')',inner);
}
async function library(){
 for(const dir of ['world','world/props','world/sets'])fs.mkdirSync(path.join(project,dir),{recursive:true});
 const names=Object.keys(C.colors);
 const species=['Hippo','Dog','Cat','Mouse','Rabbit','Bear','Zebra','Giraffe','Elephant','Owl','Raccoon','Hedgehog'];
 const fields=['#e5d8ee','#ffdfad','#ffd8a5','#eddaeb','#e4edca','#f8d6ad','#d3e4ef','#ffe4a4','#d9e3f3','#e1eac6','#e1dee8','#f4dac0'];
 const poses=[{arm:70,mouth:.97},{arm:63,mouth:.83},{arm:13},{arm:63,mouth:.9},{arm:39},{arm:62,mouth:1},{arm:24},{arm:6},{arm:53},{arm:73},{arm:58},{arm:32}];
 let lineup=W.r(0,0,1644,1280,'#fff7e7')+W.r(0,0,1644,148,'#3f3151')+label(56,97,'Hipi and the Little Whys',78,'#fff1ce')+label(1467,90,'THE CAST',37,'#ffcf69','middle');
 names.forEach((name,i)=>{
   const puppet=C.puppet(name,{...poses[i],blink:false});
   save('cast/'+name+'.svg',`<svg xmlns="http://www.w3.org/2000/svg" width="310" height="408" viewBox="-28 -63 310 408" stroke-linejoin="round" stroke-linecap="round"><title>${S.capital(name)} the ${species[i]}</title>${puppet}</svg>`);
   const x=36+i%4*399,y=172+Math.floor(i/4)*362;
   lineup+=W.r(x,y,385,345,fields[i],'none',0,28)+C.e(x+194,y+251,85,10,'#60474f22')+C.g(`translate(${x+100} ${y+(name==='poppy'?40:22)}) scale(${name==='poppy'?.68:.73})`,puppet)+label(x+194,y+296,S.capital(name),43,'#403046','middle')+label(x+194,y+323,species[i],22,'#685969','middle');
 });
 const art=S.svg(lineup,1644,1280);
 save('samples/cast-lineup.png',(await paint(art,1644,1280)).toBuffer('image/png'));
 for(const [id,svg] of Object.entries(W.items))save('world/props/'+id+'.svg',S.svg(svg,200,160));
 const sets=['neighborhood','town','park','living-room','kitchen','bedroom'];
 for(const [i,id] of sets.entries())save('world/sets/'+id+'.svg',S.svg(i<3?S.outdoor(id):S.room(id)));
 const html='<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Hipi | World library</title><style>body{background:#fff8e9;color:#3e3246;font:16px system-ui;margin:4vw}h1{font-size:clamp(30px,5vw,64px);margin-bottom:16px}section{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:12px}section.sets{grid-template-columns:repeat(auto-fit,minmax(245px,1fr))}a{color:inherit;text-decoration:none;background:#fffcf4;border:1px solid #e7dbcc;border-radius:16px;padding:10px;text-align:center;font-weight:650}img{width:100%;display:block}h2{margin-top:2em}</style><h1>Hipi and the Little Whys</h1><h2>Places</h2><section class="sets">'+sets.map(n=>'<a href="sets/'+n+'.svg"><img src="sets/'+n+'.svg">'+S.capital(n.replaceAll('-',' '))+'</a>').join('')+'</section><h2>Props and scenery</h2><section>'+Object.keys(W.items).map(n=>'<a href="props/'+n+'.svg"><img loading="lazy" src="props/'+n+'.svg">'+S.capital(n.replaceAll('-',' '))+'</a>').join('')+'</section>';
 save('world/index.html',html);
}
function lettering(){
 const title1=label(0,0,'The Squeaky',78,'#fff4d4')+label(0,80,'Biscuit',95,'#ffd36f');
 const title2=label(0,0,'The Moon',80,'#fff4d4')+label(0,78,'Has Ears',88,'#ffd36f');
 const words={series:label(0,0,'Hipi and the Little Whys',31,'#f4dfd4'),title1,title2,squeak:label(0,0,'Squeak!',51,'#90472f'),pip:label(0,0,'pip!',36,'#8c4a36')};
 save('source/lettering.cjs','const LETTERS = '+JSON.stringify(words)+';\nif(typeof module!=="undefined")module.exports=LETTERS;\n');
}
async function sheet(){
 const sheet=createCanvas(4*384,3*216),ctx=sheet.getContext('2d');
 let i=0;for(const [story,times] of [[0,[.31,2,4.7,8.9,12.95,16.8]],[1,[.6,4.5,8.3,12,16.7,25.2]]])for(const t of times){let surf=await paint(S.frame(story,t),768,432);ctx.drawImage(surf,(i%4)*384,Math.floor(i/4)*216,384,216);i++;}
 fs.writeFileSync('/tmp/hipi-sample-sheet.png',sheet.toBuffer('image/png'));
}
(async()=>{const mode=process.argv[2];if(mode==='letters')lettering();else if(mode==='library')await library();else if(mode==='sheet')await sheet();else await sample(Number(mode));})().catch(e=>{console.error(e);process.exitCode=1;});
