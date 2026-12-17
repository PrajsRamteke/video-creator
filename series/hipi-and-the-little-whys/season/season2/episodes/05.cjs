const scenes=[
 {
  chapter:'The Champion Slipper',set:'living-room',weather:'rain',cast:['ziggy','hipi','mimi'],mood:'rush',sound:'bell',action:'inspect',table:false,laugh:[3],
  shots:['action','detail','speaker','reverse','pair','wide'],lines:[
   ['ziggy','On your marks! Get set! Wait. Who rang the finish bell before the race?'],
   ['hipi','My slipper. I took one step and it finished without me.'],
   ['mimi','Rain has cancelled the park games. Your slipper looks available for indoor sports.'],
   ['hipi','Congratulations, slipper. In all your training, you never once left the sofa.'],
   ['ziggy','We can have three indoor events! I will draw the scoreboard.'],
   ['mimi','I will find a medal. I think the bathroom has a spare one.']
  ]
 },{
  chapter:'Slipper Curling',set:'living-room',weather:'rain',cast:['ziggy','hipi','mimi'],mood:'play',sound:'cloth',action:'test',table:false,laugh:[2],
  shots:['wide','detail','action','speaker','pair','reverse'],lines:[
   ['ziggy','Event one. Slide one slipper along the rug toward the round yellow coaster.'],
   ['hipi','My left slipper knows the way. It is a professional athlete now.'],
   ['mimi','It has gone sideways and adopted a dust bunny. Lovely little family.'],
   ['ziggy','Watch mine. A big push, a lovely straight line, and straight past the coaster.'],
   ['hipi','Perhaps your slipper is entering a competition in the kitchen.'],
   ['mimi','I will try a small push. Oh! Right beside yellow. Small pushes count!']
  ]
 },{
  chapter:'A Very Heavy Score',set:'living-room',weather:'rain',cast:['ziggy','mimi','rocky'],mood:'wonder',sound:'wood',action:'build',table:true,laugh:[4],
  shots:['pair','detail','speaker','detail','action','reverse'],lines:[
   ['ziggy','One point for Mimi. One little wooden block goes on her score tower.'],
   ['rocky','I came to watch. Is there a point for holding three spare slippers?'],
   ['mimi','There should be. You caught the one that nearly landed in the soup.'],
   ['ziggy','I only made towers for players. I forgot to draw a place for catching.'],
   ['rocky','No rush. My left elbow is currently coaching a slipper.'],
   ['mimi','Put the spare blocks here. We might discover more jobs as we go.']
  ]
 },{
  chapter:'The Finger Marathon',set:'kitchen',weather:'rain',cast:['rocky','hipi','ziggy'],mood:'play',sound:'tap',action:'walk',table:true,laugh:[1,4],
  shots:['detail','speaker','pair','action','detail','reverse'],lines:[
   ['rocky','Event two. Walk two fingers around three cups and under the spoon bridge.'],
   ['hipi','My fingers would like separate names. This is Fred. This is Also Fred.'],
   ['ziggy','My fingers are fast! Cup one, cup two, oh dear. Where is the bridge?'],
   ['rocky','You skipped cup three. The Freds are waiting to show you the turn.'],
   ['hipi','Fred says left. Also Fred says lunch. I have been outvoted on lunch.'],
   ['ziggy','Could we finish together? Five, four, three, two fingers at a time!']
  ]
 },{
  chapter:'The Goal That Wore Socks',set:'bedroom',weather:'rain',cast:['ziggy','mimi','hipi'],mood:'rush',sound:'cloth',action:'test',table:false,laugh:[3],
  shots:['wide','action','speaker','detail','reverse','pair'],lines:[
   ['ziggy','Last event. Roll a sock ball into the laundry basket between those two cushions.'],
   ['mimi','Mine touched the rim and bounced back. The basket has very good manners.'],
   ['hipi','My turn. Where is my sock ball? I had it when I sat down.'],
   ['mimi','Stand up. It is riding on the back of your shorts like a fluffy tail.'],
   ['hipi','Aha! Lower the tail. Roll the tail. The tail has scored!'],
   ['ziggy','My tower is still empty. I invented a whole sports day and scored nothing.']
  ]
 },{
  chapter:'A Better Scoreboard',set:'bedroom',weather:'rain',cast:['rocky','mimi','ziggy'],mood:'hush',sound:'wood',action:'build',table:true,laugh:[4],
  shots:['speaker','pair','detail','reverse','action','detail'],lines:[
   ['rocky','You made me a course with a spoon bridge. I had never raced a finger before.'],
   ['mimi','You found a whole afternoon inside one rainy window. Where does that point go?'],
   ['ziggy','I did like watching the Freds rescue my fingers at the wrong turn.'],
   ['rocky','What if all our blocks make one finish arch? The slipper can pass underneath.'],
   ['mimi','I shall put the middle block in. Mind your ears. Arch construction tickles.'],
   ['ziggy','Room for one more block? I want to give the slipper catcher a point.']
  ]
 },{
  chapter:'One Team, Two Freds',set:'living-room',weather:'rain',cast:['hipi','rocky','ziggy','mimi'],mood:'rush',sound:'bell',action:'test',table:false,laugh:[3],
  shots:['wide','detail','action','speaker','detail','reverse'],lines:[
   ['ziggy','Grand relay! A slipper carries the sock. The fingers take over at yellow.'],
   ['mimi','Small push. Right on the coaster. Passing one slightly seasick sock to the Freds.'],
   ['hipi','Around the cups, under the spoon. The Freds request permission to change drivers.'],
   ['rocky','Catcher reporting. One enormous paw, one very small passenger, one gentle roll.'],
   ['ziggy','Under our arch and into the basket. Ding! Everybody helped ring that bell.'],
   ['hipi','Listen to the rain clapping on the window. Quite a crowd out there!']
  ]
 },{
  chapter:'The Bathroom Medal',set:'living-room',weather:'rain',cast:['mimi','ziggy','hipi','rocky'],mood:'warm',sound:'chime',action:'celebrate',table:true,laugh:[2,5],
  shots:['detail','speaker','reverse','action','pair','wide'],lines:[
   ['mimi','Our bathroom medal is ready. It is a clean hand towel with a star folded into it.'],
   ['ziggy','And who gets to wear it? The catcher, the course maker, the Freds?'],
   ['hipi','Please award it to the sofa. It supported every single athlete.'],
   ['rocky','Especially Hipi. He needed supporting through most of the practice session.'],
   ['ziggy','The sofa accepts. Tomorrow, shall we take our new games to the park?'],
   ['mimi','Only if the sofa can stay here. It is training for a very long sit.']
  ]
 }
];

function prop({scene,t,beat,beatU,C,W}){
 const {g,p,e,line,repeat}=C,{r}=W,n=beat+beatU,ink='#504453',cream='#fff0c5',red='#df7c70',blue='#739db8',violet='#a991bb',gold='#edc365';
 const clamp=x=>Math.max(0,Math.min(1,x));
 const ramp=(a,b)=>{let q=clamp((n-a)/(b-a));return q*q*(3-2*q);};
 const w=Math.sin(t*3);
 const matt=(x,y,wide=228)=>g('translate('+x+' '+y+')',p('M'+(-wide/2)+' 0l'+(wide*.15)+' -18l'+(wide*.84)+' 5l-27 20Z','#c4b6c7','#9a899f',1.8)+repeat(6,i=>line('M'+(-wide/2+9+i*4)+' 0l20 -12','#dfd4d9',1)));
 const slipper=(x,y,z=1,turn=0,col=red)=>g('translate('+x+' '+y+') rotate('+turn+') scale('+z+')',e(0,9,31,4,'#62525c2b')+
  p('M-31 2q4 -12 21 -14q11 -14 21 -8q7 5 7 12q19 8 16 14q-12 8 -32 4l-26 -3Z',col,ink,2.3)+
  e(4,-12,9,4.6,'#785e70',ink,1.6)+p('M-28 4q25 6 61 0l-2 6q-32 6 -60 -1Z',cream,ink,1.6)+line('M-24 -1q7 -5 15 -5','#f4bb9f',2));
 const target=(x,y)=>e(x,y,21,7,'#eac765',ink,1.5)+e(x,y,13,4,'none','#fff3b4',1.3);
 const bell=(x,y,hit=0)=>g('translate('+x+' '+y+') rotate('+(hit*7*w)+')',p('M-13 8q2 -21 13 -22q12 2 13 22Z',gold,ink,2)+e(0,8,16,3.6,'#e9b85e',ink,1.7)+e(0,-15,3,3,cream,ink,1.5)+(hit>.1?line('M-19 -6l-6 -5m43 -1l6 -5','#c29756',2):''));
 const cube=(x,y,col)=>g('translate('+x+' '+y+')',p('M-11 -8l9 -6l16 3v17l-10 6l-15 -3Z',col,ink,1.5)+line('M-11 -8l16 3l9 -6m-9 6v16',ink,1));
 const ball=(x,y,z=1,turn=0)=>g('translate('+x+' '+y+') rotate('+turn+') scale('+z+')',p('M-10 -7q4 -9 12 -6q11 1 12 12q-1 11 -10 13q-13 3 -17 -7q-3 -6 3 -12Z','#92b2a3',ink,1.9)+line('M-9 0q5 -8 16 -6M-6 6q12 -7 15 -4','#618e82',1.5));
 const basket=(x,y,z=1)=>g('translate('+x+' '+y+') scale('+z+')',p('M-32 -11h65l-8 36q-24 7 -49 1Z','#d6af79',ink,2.4)+repeat(5,i=>line('M'+(-23+i*11)+' -5l3 22','#f0cd96',2))+e(0,-11,34,8,'#c29e71',ink,2)+e(0,-11,27,4,'#826b63'));
 const cup=(x,y,col)=>g('translate('+x+' '+y+')',p('M-12 -15h25l3 26q-13 7 -32 0Z',col,ink,1.8)+e(0,-15,12,3.5,cream,ink,1.5)+e(0,10,16,4,'none',ink,1.2));
 const bridge=(x,y)=>g('translate('+x+' '+y+')',r(-26,0,6,20,'#b78a6b',ink,1.2,2)+r(22,-2,5,18,'#b78a6b',ink,1.2,2)+p('M-28 -4q14 -9 21 -2l30 -5q8 -1 6 3L-6 1q-15 9 -22 1Z','#b7c6c8',ink,1.7));
 const freds=(x,y,z,step)=>g('translate('+x+' '+y+') scale('+z+')',p('M-23 -16q-1 -10 9 -9l24 3q10 0 9 10L16 '+(6-step)+'q-3 7 -8 3L7 -4l-5 '+(15+step)+'q-3 7 -9 4l2 -19l-11 2Z','#c6b3d7','#69566e',2)+line('M5 -5l-7 -2','#a48dae',1.2));
 const arch=(level,offset=0)=>g('translate('+offset+' 23)',[[-43,20,red],[44,20,blue],[-43,2,gold],[44,2,violet]].map(([x,y,c],i)=>level>i?cube(x,y,c):'').join('')+(level>4?r(-53,-26,109,13,'#87ad9b',ink,2,2):'')+(level>5?cube(0,-36,gold):''));
 const floor=e(0,62,133,7,'#6d59662a');
 if(scene===0){const a=ramp(0,.57);return matt(-10,45)+bell(94,30,a)+slipper(-104+178*a,30-19*Math.sin(Math.PI*a),.9,12-8*a);}
 if(scene===1){let x=-92,y=34,rot=0,col=red;
  if(beat<3){const a=ramp(.8,2.03);x+=127*a;y+=12*a;rot=29*a;}
  else if(beat<5){const a=ramp(3.12,3.93);x+=222*a;y-=5*a;col=blue;}
  else{const a=ramp(5.05,5.85);x+=134*a;col=violet;}
  return matt(-4,44)+target(48,33)+slipper(x,y,.73,rot,col)+(beat===2?g('translate(73 44)',e(0,0,8,4,'#a4a0a4')+line('M-9 0l-5 -1m13 -5l1 -4m-3 7l13 2','#a59ca3',1.4)): '');}
 if(scene===2){return floor+[-78,-20,38].map((x,i)=>r(x,38,49,8,['#d5afa7','#b6c9b6','#b7b9cf'][i],ink,1.6,3)).join('')+cube(-52,27,red)+
  g('translate(74 '+(40-3*Math.sin(t*1.7))+')',slipper(0,-2,.48,7,red)+slipper(-3,-12,.48,-15,blue)+slipper(4,-25,.46,16,violet));}
 if(scene===3){
  const turn=ramp(1.65,2.7)-ramp(2.9,3.72),progress=ramp(.65,5.7);
  const x=-105+194*progress+17*turn,y=37-15*Math.sin(progress*3*Math.PI);
  return matt(0,49)+cup(-59,2,red)+cup(2,5,blue)+cup(60,-7,gold)+bridge(93,29)+freds(x,y,.82,Math.sin(t*8)*4);
 }
 if(scene===4){
  const miss=ramp(.8,1.45),back=ramp(1.45,1.98),goal=ramp(4,4.79);
  const x=beat<2?-88+159*miss-113*back:-74+166*goal,y=beat<2?36-30*Math.sin(Math.PI*miss)-11*Math.sin(Math.PI*back):37-23*Math.sin(Math.PI*goal);
  return floor+g('rotate(-9 44 28)',r(30,4,39,38,violet,ink,2,8))+g('rotate(11 125 30)',r(104,10,39,37,red,ink,2,8))+
  basket(83,26,.79)+(beat===2||beat===3?'':ball(x,y,.68,x*1.7));
 }
 if(scene===5){const level=2+Math.floor(ramp(2.4,4.8)*4.9);return floor+arch(level)+
   [red,violet,gold,blue].slice(0,Math.max(0,6-level)).map((c,i)=>cube(-102+i*21,48,c)).join('')+slipper(90,52,.65,-8);}
 if(scene===6){
  const slide=ramp(.76,1.75),run=ramp(1.98,2.9),roll=ramp(3.12,3.88);
  const x=-122+78*slide+64*run+73*roll;
  return matt(-2,44)+target(-45,40)+arch(6,52)+basket(110,29,.68)+slipper(-119+74*slide,35,.47,-2)+
   (beat>=2&&beat<=3?freds(-38+63*run,26,.49,Math.sin(t*8)*2):'')+ball(x,26-4*run-11*Math.sin(roll*Math.PI),.54,x*1.8)+bell(126,0,roll);
 }
 const award=ramp(2.45,3.8);
 return floor+g('translate(-31 33) scale(.99)',W.tr(-83,-89,.87,W.items.sofa))+g('translate('+(78-135*award)+' '+(18-19*award)+') rotate('+(-7-4*w*award)+')',
  p('M-27 -25l46 -3l8 49l-45 7Z','#b2d5d3',ink,2)+line('M-16 21l40 -6','#6ca4ac',2.5)+p('M-1 -15l5 10l11 1l-8 7l3 11l-11 -6l-9 7l1 -12l-8 -6l12 -2Z',gold,'#b0885c',1.1));
}
function accessory({scene,beat,name,C}){
 if(scene===4&&name==='hipi'&&(beat===2||beat===3))return C.g('translate(49 257)',C.e(0,0,13,12,'#92b2a3','#655668',2)+C.line('M-10 0q8 -7 18 -3m-13 10l12 -3','#618e82',1.5));
 return '';
}
module.exports={title:'The Great Indoor Sockathlon',slug:'the-great-indoor-sockathlon',color:'#477c86',logline:'Rain sends Ziggy’s sports day indoors, where two fingers named Fred and one talented slipper rewrite the rules.',scenes,prop,accessory};
