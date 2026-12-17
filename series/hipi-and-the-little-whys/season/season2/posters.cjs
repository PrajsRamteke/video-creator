// A thumbnail is drawn in its own composition so the picture still reads in a small search result.
const fs=require('node:fs'),path=require('node:path');
const {createCanvas,loadImage,GlobalFonts}=require('@napi-rs/canvas');
const C=require('../../source/cast.cjs'),W=require('../../source/world.cjs'),S=require('../../source/scenes.cjs');
const {background}=require('../stage.cjs');
const {rainyWindow}=require('./stage.cjs');
GlobalFonts.registerFromPath(path.resolve(__dirname,'../../../../assets/fonts/LilitaOne-Regular.ttf'),'Little Whys');
const designs=[
 [['Birthday','BROOM?!'],'#8e435f','#ffd77d',0,3,'buddy','mimi'],
 [['Ready, steady…','SLOW!'],'#34586d','#ffe07b',4,3,'ziggy','hipi'],
 [['Pancakes','on wheels!'],'#835039','#ffe18b',2,3,'hipi','mimi'],
 [['Please don’t','wrap the dog!'],'#365f57','#ffd689',5,4,'buddy','poppy'],
 [['The indoor','Sockathlon!'],'#424b75','#ffcc7b',1,3,'ziggy','mimi'],
 [['Special','bubble post!'],'#356274','#ffe18b',5,4,'mimi','hipi'],
 [['A dragon with','TWO fronts?!'],'#665079','#ffe08d',6,4,'buddy','hipi'],
 [['Who wobbled','the picnic?'],'#4f6548','#ffcf80',6,3,'rocky','mimi'],
 [['Next stop…','the moon!'],'#474879','#ffd877',5,4,'hipi','ricky'],
 [['My hat ate','the show!'],'#803e59','#f9d982',6,4,'hipi','kitty']
];
async function render(n){
 const id=String(n).padStart(2,'0'),story=require('./episodes/'+id+'.cjs');
 const [headline,ink,light,scene,beat,left,right]=designs[n-1],sc=story.scenes[scene];
 const state={scene,t:8.3,u:.61,beat,beatU:.72,world:true,rhythmTime:null,C,W};
 const canvas=createCanvas(1280,720),ctx=canvas.getContext('2d');
 const art=C.g('translate(-80 0) scale(1.08)',sc.weather==='rain'?rainyWindow(sc.set):background(sc.set,0));
 function puppet(name,x,y,z,d,laugh){
  const extra=story.accessory?.({...state,name})||'';
  return C.g('translate('+x+' '+y+') scale('+z*d+' '+z+') translate(-110 -319)',C.puppet(name,{t:4.1,arm:59,backArm:23,lean:-2,nod:-3,mouth:.9,look:4,blink:laugh})+extra);
 }
 let picture=art+puppet(left,157,617,1.51,1,false)+puppet(right,592,620,1.32,-1,true);
 picture+=C.e(370,638,151,14,'#634e4b38')+C.g('translate(369 529) scale(1.80)',story.prop(state));
 if(n===6)picture+=story.bubble(C,375,298,78,2.6,1,1.04)+story.bubble(C,431,201,24,1.4,2)+story.bubble(C,292,369,17,4.1,0);
 picture+=C.p('M700 -20H1280V740H660Q753 572 707 425Q656 273 722 123Q744 60 700 -20Z',light)+C.p('M718 -20H1280V740H680Q774 574 728 425Q677 273 741 126Q764 54 718 -20Z',ink);
 picture+=S.star(1202,112,1.1,light)+S.star(769,574,.8,light)+S.star(1198,602,.65,light);
 ctx.drawImage(await loadImage(Buffer.from(S.svg(picture))),0,0);
 ctx.fillStyle='#fff1d4';ctx.font='29px "Little Whys"';ctx.fillText('Hipi and the Little Whys',775,174);
 ctx.strokeStyle=light;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(778,197);ctx.lineTo(842,197);ctx.stroke();
 headline.forEach((line,j)=>{
  let size=j?89:77;
  do {ctx.font=size+'px "Little Whys"';if(ctx.measureText(line).width<=438)break;size--;}while(size>32);
  ctx.fillStyle=j?light:'#fff8e7';ctx.fillText(line,761,329+j*104);
 });
 fs.writeFileSync(path.join(__dirname,'../films2',id+'-poster.jpg'),canvas.toBuffer('image/jpeg',93));
}
(async()=>{for(const n of process.argv.slice(2).map(Number))await render(n);})().catch(e=>{console.error(e);process.exitCode=1;});
