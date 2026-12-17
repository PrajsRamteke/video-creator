const C=require('../../source/cast.cjs'),W=require('../../source/world.cjs'),S=require('../../source/scenes.cjs');
const {background,lowTable,cameraBox}=require('../stage.cjs');
const {p,e,g,line,repeat}=C;
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const ease=x=>{x=clamp(x);return x*x*(3-2*x);};
const scales={hipi:1.07,buddy:1.02,kitty:1,mimi:.82,ollie:.88,poppy:.99,rocky:1.08,ziggy:1.01,gina:1.1,ellie:1.06,ricky:.97,spike:.95};
const tones=['#dc7375','#f3c551','#78b8a8','#a69bc8','#e99a67'];
function bunting(y,ep){
 return g('translate(0 '+y+')',line('M-25 0Q325 108 656 0Q992 108 1305 0','#866957',3)+repeat(20,i=>{
  const x=i*66+16, yy=53*Math.sin(Math.PI*((x%655)/655));
  return g('translate('+x+' '+yy+') rotate('+(-8+16*(i%5)/4)+')',p('M-12 0L0 29L12 0Z',tones[(i+ep)%5],'#906954',1.7));
 }));
}
function balloons(x,y){
 return g('translate('+x+' '+y+')',[-1,0,1].map((j,i)=>g('translate('+j*36+' '+Math.abs(j)*32+')',
  line('M0 32q15 42 '+(-j*34)+' 115','#957568',1.7)+e(0,0,24,30,tones[i],'#99677a',2)+p('M0 27l-4 7h8Z',tones[i])+e(-7,-10,4,8,'#fff2cb'))).join(''));
}
function pine(x,y){
 const points=[[-55,-23],[51,-19],[-27,-67],[23,-84],[-13,-119],[5,-154]];
 return g('translate('+x+' '+y+')',W.r(-10,-20,20,52,'#a66f4c','#71594c',2,3)+
 p('M0 -174l48 64h-19l41 56H47l44 56Q0 30 -92 4l41 -57h-21l46 -57h-19Z','#548c77','#426855',3)+
 line('M-34 -105q41 24 78 10M-56 -55q58 28 115 7','#edc873',4)+points.map(([a,b],i)=>e(a,b,6,7,tones[i%5],'#927361',1.5)).join('')+S.star(0,-172,1.35));
}
function decor(num,sc,si){
 let b='';
 if([1,7,10].includes(num))b+=bunting(num===1?10:-12,num);
 if(num===1&&sc.set!=='kitchen')b+=balloons(1147,135);
 if(num===4)b+=bunting(-20,4)+pine(1114,382);
 if(num===10&&si>2)b+=p('M0 0h100q-5 192 -86 296L0 281Z M1280 0h-95q6 183 83 289l12 -8Z','#bf6979','#94596a',3);
 return b;
}
function rainyWindow(set){
 const [w,h]=set==='living-room'?[316,178]:set==='bedroom'?[299,192]:[190,129];
 const marker='<path d="M'+(w/2)+' 0v'+h;
 const rain=W.r(0,0,w,h,'#a9c4cf')+p('M0 '+(h*.69)+'Q'+(w*.29)+' '+(h*.39)+' '+(w*.55)+' '+(h*.67)+'T'+w+' '+(h*.62)+'V'+h+'H0Z','#86aaa1')+
  repeat(27,i=>{const x=8+(i*67)%(w-18),y=6+(i*41)%(h-20);return line('M'+x+' '+y+'l-4 10','#d8eff0',2.1);});
 return background(set,0).replace(marker,rain+marker);
}
function motionMarks(x,y,s,dir){
 return g('translate('+x+' '+y+') scale('+s*dir+' '+s+')',line('M9 -4l10 -9m-13 0l5 -12','#edaa38',4.8));
}
function createStage(story,timeline,lettering){
 const ep=story.number;
 const banks=new Map(),shots=[];
 let last='';
 timeline.scenes.forEach((sc,si)=>{
  const shotsInScene=[];
  sc.cuts.forEach((at,i)=>{
   const end=sc.cuts[i+1]??sc.duration;
   const mid=(at+end)/2;
   const c=sc.lines.findLast(z=>z.at<=mid)||sc.lines[0];
   const laugh=sc.lines.find(z=>z.laughAt!=null&&z.laughAt<end-.05&&z.laughAt+z.laughLength>at+.10);
   const prescribed=story.scenes[si].shots[sc.lines.indexOf(c)%story.scenes[si].shots.length];
   let type=i===0?(si%3===0?'detail':'wide'):i===1&&si===0?'wide':laugh?'face':
     i%5===3?'detail':prescribed==='detail'?'action':({speaker:'face',reverse:'reaction',wide:'wide',pair:'pair',action:'action'})[prescribed]||'pair';
   if(type===last)type=type==='face'?'pair':type==='detail'?'action':'face';
   last=type;
   shotsInScene.push({at,end,type,who:(laugh||c).who,listen:sc.lines[(sc.lines.indexOf(c)+1)%sc.lines.length].who});
  });
  shots.push(shotsInScene);
 });
 const endAt=timeline.scenes.at(-1).start+timeline.scenes.at(-1).duration;
 function layers(t){
  if(t>=endAt){
   const elapsed=t-endAt;let cast='';
   const crew=ep===10?['buddy','rocky','mimi','kitty','hipi','spike']:story.scenes.at(-1).cast;
   for(const [j,name] of crew.entries()){
    const right=ep===10?676+j*107:770+j*(415/(crew.length||1)),size=ep===10?.54:.68;
    const jump=4*Math.max(0,Math.sin(elapsed*6+j));
    cast+=g('translate('+right+' '+(556-jump)+') scale('+size+' '+size+') translate(-110 -319)',C.puppet(name,{t:t+j,arm:63+13*Math.sin(t*5+j),backArm:34,bob:2*Math.sin(t*5+j),blink:(elapsed+j)%1.47<.15,mouth:.65,nod:4*Math.sin(t*6+j)}));
   }
   const art=W.r(0,0,1280,720,story.color)+p('M0 585Q527 514 890 559T1280 498V720H0Z','#fff5d0').replace('/>',' opacity=".20"/>')+bunting(-26,ep)+g('translate(65 285)',lettering.logo)+g('translate(65 385)',lettering.endTitle)+cast;
   return {cam:{cx:640,cy:360,z:1},background:'',foreground:art,overlay:'',key:'end'};
  }
  const si=timeline.scenes.findLastIndex(s=>s.start<=t),sc=story.scenes[si],tim=timeline.scenes[si],local=t-tim.start;
  const idx=Math.max(0,tim.lines.findLastIndex(c=>c.at-.11<=local)),cue=tim.lines[idx],rel=local-cue.at;
  const beatU=clamp(rel/((tim.lines[idx+1]?.at??tim.duration)-cue.at));
  const shot=shots[si].findLast(s=>s.at<=local),q=ease((local-shot.at)/(shot.end-shot.at));
  const state={scene:si,t:local,u:local/tim.duration,beat:idx,beatU,C,W,rhythmTime:null,world:shot.type!=='detail'};
  const prop=story.prop(state),outside=['town','neighborhood','park'].includes(sc.set);
  const y0=outside?573:601;
  const slots=({1:[420],2:[402,865],3:[170,413,941],4:[137,414,866,1124]})[sc.cast.length];
  const propY=sc.table?446:500;
  const positions=sc.cast.map((name,i)=>{
   const direction=slots[i]<640?1:-1;
   const leanToProp=sc.action==='walk'?20*Math.sin(local*.58+i):name===cue.who?13*Math.sin(beatU*Math.PI):0;
   return {name,x:slots[i]+direction*leanToProp,y:y0+(i%2)*12,dir:direction,size:scales[name]};
  });
  let focus=positions.find(d=>d.name===shot.who),other=positions.find(d=>d.name===shot.listen);
  if(other===focus)other=positions[(positions.indexOf(focus)+1)%positions.length];
  let z,cx,cy;
  switch(shot.type){
   case 'wide':z=1.015+.041*q;cx=640;cy=364;break;
   case 'face':z=1.86+.095*q;cx=focus.x+74*focus.dir;cy=focus.y-200*focus.size;break;
   case 'reaction':z=1.62+.072*q;cx=other.x+95*other.dir;cy=other.y-199*other.size;break;
   case 'pair':z=clamp(1050/(235+Math.abs(other.x-focus.x)),1.13,1.56)+.035*q;cx=(focus.x+other.x)/2;cy=(focus.y+other.y)/2-177;break;
   case 'action':z=1.42+.073*q;cx=640*.63+focus.x*.37;cy=propY-38;break;
   case 'detail':z=1;cx=640;cy=360;break;
  }
  const cam={z,cx:clamp(cx,640/z,1280-640/z),cy:clamp(cy,360/z,720-360/z)};
  let fg='',bg='',key='';
  if(shot.type==='detail'){
   const isWood=sc.table||!outside;
   const palette=isWood?['#f1d9b0','#e3c39b','#f6e5cc']:['#c5dbab','#aec997','#d9e7b7'];
   key='detail'+isWood;
   if(!banks.has(key))banks.set(key,W.r(0,0,1280,720,palette[0])+p('M0 0H1280V99Q923 58 618 125T0 173Z',palette[2])+ (isWood?
    repeat(8,i=>line('M-30 '+(90+i*108)+'Q477 '+(101+i*108)+' 1320 '+(42+i*108),palette[1],2.5)):
    repeat(50,i=>g('translate('+(211*i%1280)+' '+(157*i%720)+')',line('M-5 5l4 -8m-1 6l7 -5',palette[1],2.5)))));
   bg=banks.get(key);
   fg=g('translate(640 354) scale('+(2.65+.135*q)+') rotate('+(Math.sin(q*Math.PI)*1.2)+')',e(0,74,97,5,'#68523f1a')+prop);
  }else{
   key='set'+si;
   if(!banks.has(key))banks.set(key,(sc.weather==='rain'?rainyWindow(sc.set):background(sc.set,0))+decor(ep,sc,si));
   bg=banks.get(key);
   for(const [i,d] of positions.entries()){
    const {name,x,y,dir,size}=d,leader=cue.who===name,seed=i*1.64+ep*.34;
    const chuckle=tim.lines.find(c=>c.who===name&&c.laughAt!=null&&local>=c.laughAt&&local<c.laughAt+c.laughLength);
    const laughRel=chuckle?local-chuckle.laughAt:0;
    const laugh=chuckle?(chuckle.laughMouth[Math.floor(laughRel*24)]||0)/15:0;
    const speaking=leader&&rel>=0&&rel<cue.duration,lip=speaking?(cue.mouth[Math.floor(rel*24)]||0)/15:0;
    const move=Math.sin(beatU*Math.PI),walk=sc.action==='walk',jig=Math.sin(t*2.9+seed);
    const dancing=['celebrate','dance'].includes(sc.action);
    const hop=chuckle?laugh*13:dancing?8*Math.max(0,Math.sin(t*4.8+seed)):0;
    const pose={t:t+seed,arm:chuckle?47+14*laugh:leader?23+44*move+6*Math.sin(rel*4):10+6*jig,
     backArm:chuckle?32+15*laugh:dancing?30+23*jig:7+4*jig,step:walk?11*Math.sin(local*7+seed):dancing?9*Math.sin(t*5+seed):2*move,
     lean:chuckle?-4* Math.sin(laughRel*12):leader?3.4*move:1.5*jig,
     nod:chuckle?4+5*laugh:leader?3*Math.sin(rel*4):1.8*jig,
     bob:chuckle?4*laugh:2.3*jig,blink:chuckle?true:(t+seed)%3.8>3.62,
     mouth:chuckle?.22+.76*laugh:lip,look:3.5+Math.sin(local+seed),ear:7*Math.sin(local*3+seed),
     surprise:!chuckle&&!leader&&idx%3===2&&beatU>.55&&beatU<.75};
    const wearable=story.accessory?.({...state,name})||'';
    fg+=e(x,y+1,65*size,7*size,outside?'#536e4a33':'#73584a27')+g('translate('+x+' '+(y-hop)+') scale('+dir*size+' '+size+') translate(-110 -319)',C.puppet(name,pose)+g('rotate('+pose.nod+' 116 163)',wearable));
    if(chuckle&&laugh>.55)fg+=motionMarks(x-dir*100*size,y-235*size,size,-dir);
   }
   if(sc.table)fg+=lowTable(640,propY+72,ep%3===1,ep);
   fg+=g('translate(640 '+propY+') scale(1.07)',prop);
  }
  let overlay='';
  if(si===0&&t>3.48&&t<7.16){
   const show=ease((t-3.48)/.25)*(1-ease((t-6.87)/.29));
   overlay=g('translate('+(-675*(1-show))+' 0)',p('M0 586Q263 581 580 588Q610 589 609 615l-6 64q-2 23 -34 23H0Z',story.color)+
    g('translate(28 614)',lettering.small)+g('translate(27 666)',lettering.title));
  }
  return {cam,background:bg,foreground:fg,overlay,key};
 }
 function svg(t){const f=layers(t);return S.svg(g(cameraBox(f.cam),f.background+f.foreground)+f.overlay);}
 return {svg,layers,shots};
}
module.exports={createStage,rainyWindow};
