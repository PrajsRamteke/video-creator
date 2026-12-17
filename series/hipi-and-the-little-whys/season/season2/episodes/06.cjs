const scenes=[
 {
  chapter:'First Class Bubble Post',set:'park',cast:['mimi','hipi','gina'],mood:'wonder',sound:'water',action:'inspect',table:false,laugh:[2],
  shots:['detail','wide','speaker','pair','action','reverse'],lines:[
   ['mimi','Incoming! One bubble for Hipi. Special delivery, right on the nose.'],
   ['hipi','I have received your message. It says plip. Very clearly written.'],
   ['gina','From over here it looked like a fancy glass doorknob on your face.'],
   ['mimi','Gina, you are missing the bubble booth. Come and try the big wand.'],
   ['gina','I promised to mind the wet welcome sign until the paint dries.'],
   ['hipi','Then we shall bring a bubble to you. First class bubble post is open!']
  ]
 },{
  chapter:'The Bottomless Basket',set:'park',cast:['buddy','mimi','hipi'],mood:'play',sound:'water',action:'test',table:false,laugh:[2,5],
  shots:['wide','speaker','detail','action','reverse','pair'],lines:[
   ['buddy','Every good post dog has a basket. Blow a bubble and I will catch it.'],
   ['mimi','Steady. Here comes a little one with a purple patch on its tummy.'],
   ['buddy','Caught it! Where is it? Does my basket have a secret downstairs?'],
   ['hipi','The wicker touched its thin skin. See the little wet circle on the handle?'],
   ['mimi','Perhaps a bubble prefers a delivery service with absolutely no catching.'],
   ['buddy','Fine by me. Catching absolutely nothing is one of my hidden talents.']
  ]
 },{
  chapter:'Post With a Breeze',set:'neighborhood',cast:['mimi','buddy','hipi'],mood:'wonder',sound:'wind',action:'walk',table:false,laugh:[3],
  shots:['pair','detail','action','speaker','reverse','wide'],lines:[
   ['mimi','Look at the ribbon on our wand. The breeze is going past the bench.'],
   ['hipi','Gina is beside the park gate, the other way. Can we ask the breeze nicely?'],
   ['buddy','Dear breeze, please turn around. Kind regards, the post dog and his basket.'],
   ['hipi','It blew your ears back. Perhaps that is breeze language for maybe later.'],
   ['mimi','Let us go around the bench and stand on the other side of Gina.'],
   ['buddy','Then the same breeze can take our bubble toward the gate. Good thinking!']
  ]
 },{
  chapter:'Pocket-Sized Catastrophe',set:'park',cast:['hipi','buddy','gina'],mood:'rush',sound:'wind',action:'test',table:false,laugh:[1,4],
  shots:['action','speaker','detail','pair','reverse','wide'],lines:[
   ['hipi','We are on the breezy side. Presenting one enormous bubble for the official sign minder.'],
   ['buddy','It is coming toward your waistcoat, Hipi. You have received a pocket planet.'],
   ['hipi','I appear to have posted the bubble to myself again. No pockets were available.'],
   ['gina','I saw it go behind you. There is a little space between your elbow and the bench.'],
   ['buddy','That space is now our post office. The rent is one imaginary turnip.'],
   ['hipi','We shall stand aside and keep the whole route clear this time.']
  ]
 },{
  chapter:'The Giant Wand',set:'park',cast:['mimi','buddy','hipi'],mood:'play',sound:'water',action:'build',table:true,laugh:[3],
  shots:['detail','wide','speaker','action','reverse','detail'],lines:[
   ['mimi','This giant wand has a loop of soft string between two sticks. Dip the string together.'],
   ['buddy','Lift it slowly. Now open the sticks. There is a shiny curtain between them!'],
   ['hipi','It has blue stripes, pink stripes, and one extremely handsome upside down hippo.'],
   ['mimi','That is your reflection. Try not to bow. You will headbutt the post.'],
   ['buddy','The last bubble vanished so fast. What if Gina never gets to try?'],
   ['hipi','Then we deliver the wand as well. Nobody said the post had to stop at one plip.']
  ]
 },{
  chapter:'A Bubble Bus',set:'park',cast:['buddy','hipi','mimi'],mood:'rush',sound:'wind',action:'walk',table:false,laugh:[1],
  shots:['wide','action','detail','speaker','reverse','pair'],lines:[
   ['mimi','Open the sticks. One slow step back. Now bring the sticks together.'],
   ['buddy','It is off! This bubble has room for seventeen imaginary turnips and one imaginary driver.'],
   ['hipi','It passed the basket. It passed the bench. Everyone keep those elbows in!'],
   ['mimi','The breeze is bending it around the sign. Gina is right beside it.'],
   ['buddy','It is wobbling. I want to save it with my basket. I am sitting on my basket.'],
   ['hipi','I can see the whole park upside down. I hope my upside down lunch stays put.']
  ]
 },{
  chapter:'The Sign Minder’s Turn',set:'park',cast:['gina','mimi','buddy','hipi'],mood:'warm',sound:'chime',action:'test',table:false,laugh:[2],
  shots:['detail','pair','speaker','action','detail','reverse'],lines:[
   ['gina','It reached me! It popped, but I saw my welcome sign curled around its side.'],
   ['hipi','Special delivery, part two. A wand for you and one replacement sign minder.'],
   ['buddy','I will mind the sign. Sit, sign. Stay, sign. It is extremely well trained.'],
   ['mimi','Your turn, Gina. Dip, lift, open, step. Close the loop when you like the shape.'],
   ['gina','Mine looks like a very long pear wearing a tiny pear hat.'],
   ['hipi','Two bubbles! Would you like to address the little one to somebody?']
  ]
 },{
  chapter:'Return to Sender',set:'park',cast:['gina','hipi','buddy','mimi'],mood:'play',sound:'water',action:'celebrate',table:false,laugh:[3,5],
  shots:['speaker','wide','detail','action','reverse','pair'],lines:[
   ['gina','That one is for our brave post dog. I will blow from this side of his basket.'],
   ['buddy','My first bubble letter. I should put on my very best receiving face.'],
   ['mimi','It has landed on one whisker. Please read it aloud for the rest of us.'],
   ['buddy','It says plip. Underneath, in smaller writing, it says plop.'],
   ['hipi','Office closed. All post delivered. I shall keep my fancy glass nose until teatime.'],
   ['gina','Hipi, it popped ages ago. That handsome doorknob is your actual nose.']
  ]
 }
];

function bubble(C,x,y,r,t,variant=0,stretch=1){
 const {e,g,p,line}=C;
 const phase=Math.sin(t*2.1+variant*.8), tilt=4*Math.sin(t*1.4+variant);
 return g('translate('+x+' '+y+') rotate('+tilt+') scale('+(r/28*stretch)+' '+(r/28*(1+phase*.025))+')',
  e(0,0,27,26,'#d8f4ec').replace('/>',' opacity=".38"/>')+e(0,0,27,26,'none','#8aabb9',1.4)+
  p('M-24 7Q-18 29 5 23Q21 21 25 8Q22 22 9 25Q-16 33 -24 7Z','#d8aed0')+
  p('M-22 -9Q-13 -27 8 -23Q20 -21 24 -11Q17 -21 4 -20Q-12 -22 -22 -9Z','#fff0ab')+
  line('M-18 -11q4 -6 11 -8','#fffbee',3.5)+e(-20,-4,1.5,2.4,'#fffbee')+
  line('M4 21q8 0 14 -6','#a5dcd5',2.1));
}
function sign(C,x,y,scale=1){
 const {g,p,r,e,line}=C;
 return g('translate('+x+' '+y+') scale('+scale+')',p('M-3 2h7v47h-7Z','#b78d66','#6c5860',1.7)+
  p('M-30 -18L21 -22L35 -8L25 9L-30 14Z','#f2cf88','#745d60',2.3)+
  p('M-19 2q-4 -9 2 -11q5 -2 7 3q4 -7 9 -4q7 5 -8 16Z','#d88382')+line('M8 -5l14 -2m-14 7l10 -1','#9aa57a',2.2)+
  e(-22,-13,1.3,1.3,'#a48372'));
}
function prop({scene,t,beat,beatU,C,W}){
 const {e,p,g,line,repeat}=C,{r}=W,n=beat+beatU,ink='#5b4b59',blue='#6a9cb5',coral='#dd897b',mint='#80b6a9';
 const w=Math.sin(t*2.3),clamp=x=>Math.max(0,Math.min(1,x));
 const ease=(a,b)=>{let q=clamp((n-a)/(b-a));return q*q*(3-2*q);};
 const tub=(x,y,z)=>g('translate('+x+' '+y+') scale('+z+')',p('M-28 -5h57l-5 27q-22 9 -47 -1Z',blue,ink,2)+e(0,-5,29,10,'#abcacd',ink,2)+e(0,-5,24,6,'#c3e5de')+line('M-14 -5q9 2 17 -1','#fff2cb',1.6)+e(11,-9,3,2,'#efead4'));
 const wand=(x,y,rot,z)=>g('translate('+x+' '+y+') rotate('+rot+') scale('+z+')',line('M0 26V-3',ink,5.7)+line('M0 26V-3',coral,3.2)+e(0,-16,13,15,'none',ink,4.8)+e(0,-16,13,15,'none',coral,2.8)+line('M1 5q11 8 24 3q-8 7 -22 4','#e8bb76',2));
 const stringLoop=(x,y,open,film)=>g('translate('+x+' '+y+')',line('M-12 31l-'+(6+open*24)+' -51M12 31l'+(6+open*24)+' -51',ink,5.5)+line('M-12 31l-'+(6+open*24)+' -51M12 31l'+(6+open*24)+' -51','#cf9b72',3.1)+
  p('M'+(-18-open*24)+' -20Q-10 '+(open*28+4)+' 2 '+(open*27+4)+'Q17 '+(open*25)+' '+(18+open*24)+' -20Q0 '+(-6-open*2)+' '+(-18-open*24)+' -20Z',film?'#c4dfd1':'none','#83a8aa',1.8)+
  (film?line('M'+(-11-open*20)+' -10q16 14 '+(27+open*13)+' 6','#e9c9db',2.5):''));
 const basket=(x,y,z)=>W.tr(x-65*z,y-66*z,z,W.items.basket);
 const pop=(x,y,age)=>{if(age<=0||age>=1)return '';const k=age;return g('translate('+x+' '+y+')',repeat(7,i=>g('rotate('+i*51+')',line('M0 '+(-4-17*k)+'v-'+(8-6*k),'#afd3d1',(1-k)*2+.4))));};
 const gust=(x,y,k)=>g('translate('+x+' '+y+')',line('M0 0q16 -7 32 -2t23 0m-45 8q10 -3 18 0','#9dbbb2',1.55)).replace('<g ','<g opacity="'+k+'" ');
 let art=e(0,66,137,6,'#79946f25');
 if(scene===0){const flight=ease(.02,.71),gone=ease(.71,.95);
  return art+tub(-106,42,.78)+wand(-78,28,-32,.75)+sign(C,105,5,.76)+
   (gone<1?bubble(C,-56+104*flight,-8-14*flight,22*(1-gone),t):'')+pop(48,-22,(n-.71)*3.8)+
   (beat>=3?bubble(C,18+w*14,-34+3*Math.sin(t),9,t,1):'');}
 if(scene===1){const drop=ease(.85,2.12),gone=ease(2.08,2.28);
  return art+basket(41,2,.78)+wand(-94,31,-13,.74)+(gone<1?bubble(C,-62+93*drop,-40+49*drop-16*Math.sin(Math.PI*drop),15*(1-gone),t):'')+
   pop(31,7,(n-2.08)*3.8)+(n>2.3?e(31,10,7,2.3,'none','#9cc5c0',1.8):'');}
 if(scene===2)return art+g('translate(-30 11)',line('M0 41v-78','#8e756c',3)+p('M1 -36q24 '+(-10+w*2)+' 62 0l-14 6l12 6q-31 -10 -60 0Z','#e9a485',ink,1.2))+
   gust(-100,-17,.75)+g('translate('+(-81+160*ease(3.7,5.8))+' 43)',e(0,0,10,3,'#688b78')+e(18,-1,9,3,'#688b78'));
 if(scene===3){const a=ease(.05,1.55),gone=ease(1.55,2.1);
  return art+sign(C,109,3,.74)+wand(-92,31,-28,.75)+(gone<1?bubble(C,-60+97*a,-11-12*Math.sin(Math.PI*a),30*(1-gone),t,1):'')+pop(37,-12,(n-1.57)*2.3)+gust(-94,-47,.7);}
 if(scene===4){const open=ease(.6,1.58);
  return art+tub(-66,40,.97)+stringLoop(18,17-28*open,open,true)+
   (beat>=2?bubble(C,85+5*w,-36,9+2*w,t,1):'');}
 if(scene===5){const opened=ease(.1,.55),close=ease(.64,1.1),fly=ease(.7,5.8);
  return art+stringLoop(-90,24,opened*(1-close),close<.8)+sign(C,109,6,.65)+gust(-23,39,.62)+
   (fly>0?bubble(C,-59+157*fly,-11-23*Math.sin(fly*Math.PI)+4*w,15+14*ease(.7,1.4),t,2,1.18+.22*Math.sin(t*2)):'');}
 if(scene===6){const plip=ease(.12,.61),lift=ease(3,3.8),flight=ease(3.7,4.8);
  return art+sign(C,105,10,.82)+tub(-87,43,.76)+stringLoop(-22,22-17*lift,lift*(1-ease(3.8,4.2)),n>3&&n<4)+
   (plip<1?bubble(C,43+22*plip,-25,28*(1-plip),t):'')+pop(65,-25,(n-.25)*2.2)+
   (flight>0?bubble(C,4+57*flight,-7-19*flight,16+4*flight,t,3,1.35)+bubble(C,8+61*flight,-26-24*flight,8,t,2):'');}
 const fly=ease(.3,2.5),gone=ease(2.9,3.5);
 return art+tub(-98,40,.85)+wand(-48,27,-18,.74)+basket(68,11,.58)+
  (gone<1?bubble(C,-18+85*fly,-18-10*fly,13*(1-gone),t,2):'')+pop(67,-28,(n-3.04)*2.4)+
  (beat>=4?bubble(C,96+12*w,-49-Math.sin(t)*3,7,t,1):'');
}
function accessory({scene,beat,beatU,t,name,C}){
 let n=beat+beatU;
 if(name==='hipi'&&scene===0&&n>.68&&n<1.48)return bubble(C,201,77,18,t);
 if(name==='hipi'&&scene===3&&n>1.1&&n<2.2)return bubble(C,123,218,25,t,3);
 if(name==='buddy'&&scene===7&&n>2&&n<3.23)return bubble(C,212,91,11,t);
 return '';
}
module.exports={title:'The Runaway Bubble Post',slug:'the-runaway-bubble-post',logline:'Hipi opens a delivery service for soap bubbles. The first letters reach his nose, a basket, and his own shirt before one finds Gina.',color:'#5a8295',scenes,prop,accessory,bubble};
