// The virtual camera and the cel stage share coordinates with the approved sample.
const C=require('../source/cast.cjs'), W=require('../source/world.cjs'), S=require('../source/scenes.cjs');
const {e,p,g,line,repeat}=C;
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const smooth=x=>{x=clamp(x);return x*x*(3-2*x);};
const ramp=(x,from,to)=>smooth((x-from)/(to-from));
const poses={hipi:1.04,buddy:.98,kitty:.98,mimi:.76,ollie:.85,poppy:.93,rocky:1.04,ziggy:1,gina:1.08,ellie:1.05,ricky:.94,spike:.9};
const pads={2:[422,862],3:[195,428,942],4:[142,418,870,1120]};
const environments=new Map();
function background(place,num){
 const key=place+':'+num;
 if(!environments.has(key)){
  const outdoors=['town','neighborhood','park'].includes(place);
  let xml=place==='shadow-room'?S.shadowRoom(0):outdoors?S.outdoor(place,0):S.room(place);
  if(num===1&&place==='neighborhood')xml=xml.replaceAll('#ce7c65','#619fb0').replaceAll('#e5a18a','#87c0c8');
  if(place==='town'){
   xml=xml.replace('translate(790 379) scale(1.64)','translate(910 322) scale(.86)').replace('translate(336 348) scale(1.27)','translate(331 326) scale(.84)');
   xml+=p('M-35 495Q652 436 1318 502V735H-35Z','#e7cbb1','#bb9d90',3)+line('M0 508Q650 456 1280 514','#f5dfc7',7)+repeat(9,i=>line('M'+(i*174-70)+' 574l-86 167','#d7bba5',1.6));
  }
  if(place==='living-room'){
   // The stage hosts a movable worktable, so its playing area needs a clear floor.
   const tableStart=xml.indexOf('<g transform="translate(477 359) scale(1.94)"');
   if(tableStart>0)xml=xml.slice(0,tableStart);
  }
  environments.set(key,xml);
 }
 return environments.get(key);
}
function environmentArt(episode,n,set,t){
 if(!['park','neighborhood','town'].includes(set))return '';
 const z=episode.number,psi=Math.sin(t*.8);
 if(z===2&&set==='park')return g(`translate(${650+t*.18} 110)`,p('M-77 4Q-88 -18 -56 -27Q-46 -52 -19 -42Q2 -54 20 -32Q45 -37 58 -13Q79 -25 82 -37Q97 -30 89 -13Q86 -3 76 4Q47 10 30 20Q-2 34 -43 22Q-66 22 -77 4Z','#fff9eb','#c2dedb',2)+p('M-67 12Q-21 33 16 14Q39 6 55 9Q15 38 -35 28Q-57 26 -67 12Z','#e4eeea'));
 if(z===5||z===8)return repeat(4,i=>{const x=(t*(15+i*3)+i*317)%1420-65,y=127+i*52+Math.sin(t*.73+i)*15;return g(`translate(${x} ${y}) rotate(${19*psi+i*22})`,p('M-7 2Q-4 -8 8 -5Q10 4 -7 2Z',['#adc77f','#e6b575','#cab478'][i%3]));});
 if(z===10&&n>3)return p('M0 0h1280v720H0Z','#4b466f').replace('/>',' opacity="'+(.10+.05*n)+'"/>')+
  repeat(8,i=>{const x=(i*157+73)%1280,y=103+(i*149)%325;return e(x+4*Math.sin(t+i),y+3*Math.cos(t*.8+i),2.4+psi*.35,2.7,'#ffe2a4');});
 return '';
}
function lowTable(x,y,cloth,number){
 const rim=number%2?'#d8a274':'#e2b785';
 return g(`translate(${x} ${y})`,p('M-143 11l13 2l-12 104h-15Z M133 10l13 -1l19 103l-15 2Z','#bc8864','#785b53',3.1)+
 p('M-185 -3Q-10 -27 182 -6l17 16q-187 21 -388 9Z',rim,'#795c54',3.4)+p('M-189 16q200 13 388 -7v12q-199 20 -386 7Z','#c89872','#795c54',2.6)+
 (cloth?p('M-108 -13l126 -4l40 31l-2 34q-65 11 -132 4l-8 -34Z','url(#cloth)','#b58176',2):''));
}
function cameraFor(shot,x,y,otherX,t,progress,num,sceneIndex){
 const glide=smooth(progress), direction=num%2===0?-1:1;
 let z=1.11,cx=640,cy=377;
 switch(shot){
 case 'wide':z=1.025+.047*glide;cx=640+direction*7*glide;cy=363+4*glide;break;
 case 'speaker':z=1.62+.095*glide;cx=x+Math.sign(640-x)*102;cy=y-199+3*glide;break;
 case 'reverse':z=1.57+.055*glide;cx=x+Math.sign(640-x)*121;cy=y-177;break;
 case 'pair':z=1.32+.046*glide;cx=(x+otherX)/2;cy=y-175;break;
 case 'action':z=1.40+.105*Math.sin(Math.PI*glide);cx=x*.28+640*.72+direction*15*(glide-.5);cy=y-127;break;
 case 'detail':z=2.5+.19*glide;cx=640+direction*12*(glide-.5);cy=465;break;
 }
 // Keep each optical move inside the drawn set.
 return {z,cx:clamp(cx,640/z,1280-640/z),cy:clamp(cy,360/z,720-360/z)};
}
function cameraBox(cam){return `translate(640 360) scale(${cam.z}) translate(${-cam.cx} ${-cam.cy})`;}
function createStage(story,score,lettering){
 const number=story.number, ending=score.scenes.at(-1), endAt=ending.start+ending.duration;
 function shotAt(t){
  const si=Math.max(0,score.scenes.findLastIndex(s=>s.start<=t)),tim=score.scenes[si],sc=story.scenes[si];
  const local=t-tim.start, li=Math.max(0,tim.lines.findLastIndex(c=>c.at-.23<=local));
  const cue=tim.lines[li],next=tim.lines[li+1], start=li===0?0:cue.at-.23,end=next?next.at-.23:tim.duration;
  const phase=clamp((local-start)/Math.max(.1,end-start)), rel=local-cue.at;
  const propState={scene:si,t:local,u:clamp(local/tim.duration),beat:li,beatU:phase,rhythmTime:sc.rhythm?.includes(li)?rel-cue.duration-.1:null,C,W};
  let shot=sc.shots[li%sc.shots.length]||'pair';
  if(si===0&&local<1.25)shot='detail';
  else if(si===0&&li===0&&local<3.5)shot='wide';
  else if(local<1.45&&si>0)shot='wide';
  // Cut away from long explanations at the reaction or the result of the experiment.
  if(end-start>5.1&&phase>.64)shot=shot==='detail'?'speaker':shot==='speaker'?(li%2?'action':'detail'):shot==='wide'?'speaker':shot==='action'?'detail':shot;
  if(shot==='detail'&&li===0&&local>2.25&&local<4.6)shot='pair';
  const cur=sc.cast.indexOf(cue.who), nextWho=next?sc.cast.indexOf(next.who):(cur+1)%sc.cast.length;
  const base=pads[sc.cast.length]||[640],pos=sc.cast.map((name,j)=>{
   const face=base[j]<640?1:-1;
   const entrance=si===0?0:(1-ramp(local,.05,1.50))*(j%2?15:30);
   const interaction=sc.action==='test'||sc.action==='inspect'||sc.action==='build';
   const creep=interaction&&j===cur?Math.sin(Math.PI*phase)*Math.min(39,Math.abs(640-base[j])*.13):0;
   const walk=sc.action==='walk'?22*Math.sin(local*.25+j*.7):0;
   const x=base[j]+face*(creep-entrance)+walk;
   const interior=['living-room','kitchen','bedroom','shadow-room'].includes(sc.set);
   const y=(interior?601:570)+(j%2)*18+(sc.cast.length===2?7:0);
   return {name,face,x,y};
  });
  const cam=cameraFor(shot,pos[cur].x,pos[cur].y,pos[nextWho].x,local,phase,number,si);
  const table=sc.table===true,propY=table?443:502;
  if(shot==='detail')cam.cy=clamp(propY-3,360/cam.z,720-360/cam.z);
  return {sc,si,tim,local,li,cue,phase,rel,propState,shot,pos,cam,table,propY};
 }
 function layers(t){
  const d=shotAt(t),{sc,si,local,li,cue,phase,rel,propState,shot,pos,cam,table,propY}=d;
  const outside=['park','town','neighborhood'].includes(sc.set),dark=sc.set==='shadow-room';
  let foreground=environmentArt(story,si,sc.set,t);
  const workX=640;
  const active=rel>=0&&rel<cue.duration;
  for(const [j,char] of pos.entries()){
   const {name,face,x,y}=char,leader=cue.who===name,phaseId=j*1.67+number*.42;
   const pointing=leader&&(sc.action!=='listen'),walk=sc.action==='walk';
   const breath=Math.sin(t*2.7+phaseId);
   const gesture=pointing?Math.sin(Math.PI*phase)**.6:0;
   const arms=leader?14+48*gesture+8*Math.sin(local*3.2+phaseId)*gesture:7+6*Math.sin(t*1.17+phaseId);
   const anticipation=leader&&rel<.3&&rel>-.23?Math.sin((rel+.23)/.53*Math.PI):0;
   const happy=sc.action==='celebrate'||sc.mood==='play';
   const jump=happy?Math.max(0,Math.sin(Math.PI*clamp((phase-.54)/.25)))*((j+li)%3===0?16:4):0;
   const lip=leader&&active?(cue.mouth[Math.floor(rel*24)]||0)/15:0;
   const eyeShift=leader?4:3+Math.sin(local*.96+phaseId)*1.6;
   const scalar=poses[name]*(j%2?.99:1.02);
   const pose={t,arm:arms,backArm:leader?9+15*Math.sin(phase*Math.PI):2+3*breath,
    lean:leader?3.0*gesture-2.4*anticipation:1.1*breath,nod:leader?3.25*Math.sin(local*3.8+phaseId)+2.0*anticipation:2*Math.sin(t*1.8+phaseId),
    bob:1.8*breath+anticipation*2,step:walk?Math.sin(local*7+phaseId)*9:gesture*1.8,
    blink:(t+phaseId)%3.91>3.74,mouth:lip,look:eyeShift,ear:leader&&name==='mimi'?7*Math.sin(t*3):0,
    worried:!leader&&sc.mood==='hush'&&phase<.55,surprise:!leader&&li%3===2&&phase>.59&&phase<.77};
   foreground+=e(x,y+1,70*scalar*(1-jump*.004),8*scalar,dark?'#423f552e':outside?'#536e4a36':'#73584a2c')+
     g(`translate(${x} ${y-jump}) scale(${face*scalar} ${scalar}) translate(-110 -319)`,C.puppet(name,pose));
  }
  if(table)foreground+=lowTable(640,propY+71,sc.set==='kitchen'||(number===3||number===1),number);
  const prop=story.prop({...propState,world:shot!=='detail'});
  if(!table)foreground+=e(640,propY+72,115,6,dark?'#312d4930':'#76664620');
  foreground+=g(`translate(${workX} ${propY}) scale(1.04)`,prop);
  // One short title entrance follows the opening visual question.
  let overlay='';
  if(t>3.6&&t<8.2){
   const slide=ramp(t,3.6,3.98)*(1-ramp(t,7.84,8.2));
   overlay+=g(`translate(${-650*(1-slide)} 0)`,p('M0 582Q275 576 568 585Q599 589 597 626L590 679Q589 698 559 698H0Z',story.color)+
    g('translate(32 612)',lettering.small)+g('translate(31 669)',lettering.title));
  }
  // Cut to a second camera looking down on the clue. The test fills the frame.
  if(shot==='detail'){
   const theme=dark?['#71647f','#645971','#b5a3af']:outside?['#d3d9ad','#b8c594','#e6dfaf']:['#ebcfab','#dbbb93','#f1dcb9'];
   const isWood=table||!outside;
   let insert=W.r(-20,-20,1320,760,theme[0])+p('M0 0H1280V199Q815 95 0 219Z',theme[2]).replace('/>',' opacity=".43"/>');
   insert+=isWood?repeat(8,i=>line('M-40 '+(61+i*111)+'Q516 '+(17+i*111)+' 1340 '+(42+i*111),theme[1],2.6)):
    repeat(34,i=>g('translate('+(i*211%1330)+' '+(i*131%737)+')',line('M-4 3q1 -9 7 -10m-3 8q7 -3 12 -2',theme[1],2.6)));
   const drift=1+.052*smooth(phase),rot=1.4*Math.sin(Math.PI*phase)*(li%2?1:-1);
   insert+=g(`translate(640 354) rotate(${rot}) scale(${2.85*drift})`,e(0,75,94,5,'#67594b1c')+prop);
   foreground=insert;
   cam.cx=640;cam.cy=360;cam.z=1;
  }
  if(t>=endAt){
   const elapsed=t-endAt,show=ramp(elapsed,0,.32);
   const name=story.scenes.at(-1).cast[0];
   if(number===10){
    let reunion=W.r(0,0,1280,720,'#45415e')+p('M0 491Q370 447 680 499Q1004 545 1280 464V720H0Z','#77778a');
    reunion+=line('M-20 -7Q199 96 468 20Q768 -46 1042 27Q1212 67 1300 23','#bd9b88',3);
    for(let i=0;i<13;i++){
     const x=31+i*101,y=22+17*Math.sin(i*.51);
     reunion+=e(x,y,3.4,5.3,'#ffe5a3');
    }
    reunion+=g('translate(82 119)',lettering.logo)+g('translate(81 205)',lettering.endTitle)+g('translate(1045 148) scale(1.28)',story.prop({...propState,t:elapsed+4,beat:5,beatU:.85}));
    const group=['gina','rocky','ollie','ziggy','ricky','ellie','poppy','buddy','hipi','mimi','kitty','spike'];
    group.forEach((char,i)=>{
     const back=i<6,x=(back?115:130)+(i%6)*204,y=(back?476:683)-6*Math.sin(elapsed*2+i);
     const z=back?.67:.84,dir=x>660?-1:1;
     reunion+=e(x,y,57*z,6*z,'#473b583d')+g(`translate(${x} ${y}) scale(${z*dir} ${z}) translate(-110 -319)`,C.puppet(char,{t:t+i,arm:58+18*Math.sin(elapsed*4+i),nod:2*Math.sin(elapsed*2+i),mouth:i%3?.78:0}));
    });
    overlay+='<g opacity="'+show+'">'+reunion+'</g>';
   }else{
   overlay+='<g opacity="'+show+'">'+W.r(0,0,1280,720,story.color)+p('M694 720Q849 589 823 413Q777 148 1048 0H1280V720Z','#fff1ce').replace('/>',' opacity=".18"/>')+
   g('translate(94 280)',lettering.logo)+g('translate(94 399)',lettering.endTitle)+
   g(`translate(874 ${166+3*Math.sin(elapsed*2.4)}) scale(1.44)`,C.puppet(name,{t,arm:63+13*Math.sin(elapsed*4),mouth:.8,nod:3*Math.sin(elapsed*3)}))+
   S.star(804,185,1.2)+S.star(1158,459,.7)+'</g>';
   }
  }
  return {place:sc.set,cam,foreground,overlay,background:shot==='detail'?'':background(sc.set,number)};
 }
 function svg(t){const f=layers(t);return S.svg(g(cameraBox(f.cam),f.background+f.foreground)+f.overlay);}
 return {layers,svg,shotAt};
}
module.exports={createStage,cameraBox,background,lowTable};
