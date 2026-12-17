const scenes=[
  {
    chapter:'A Present With a Tail',set:'living-room',cast:['hipi','buddy','mimi'],action:'inspect',mood:'play',sound:'paper',table:true,laugh:[2],
    shots:['detail','speaker','action','pair','detail','reverse'],
    lines:[
      ['hipi','Mimi, one of our Christmas presents is walking away. Shall I wish it a happy journey?'],
      ['mimi','Hold the wrapping paper! The roll has caught on something waggly.'],
      ['buddy','Excuse me. My tail has its own plans for Christmas.'],
      ['hipi','There goes the paper. There go the bows. There go all three picture tags!'],
      ['mimi','Quick, catch the tags before they land in the cocoa.'],
      ['buddy','Got them. Also got marshmallow on my elbow. I shall save that for later.']
    ]
  },{
    chapter:'Three Very Similar Parcels',set:'living-room',cast:['mimi','buddy','hipi'],action:'inspect',mood:'wonder',sound:'cloth',table:true,laugh:[4],
    shots:['wide','detail','pair','speaker','action','detail'],
    lines:[
      ['mimi','Three parcels, three tags. The presents were wrapped before we arrived. Who remembers what is inside?'],
      ['buddy','Auntie knitted carrot earmuffs for Poppy. That should be the parcel with ears.'],
      ['hipi','My tin of star biscuits goes to Rocky. Buddy gets socks with little bells.'],
      ['mimi','Unfortunately every box looks exactly like a box. The ear-shaped bit is your paw, Buddy.'],
      ['buddy','So it is. I nearly gave Poppy my Tuesday paw.'],
      ['hipi','Perhaps the boxes will give us a clue if we listen carefully.']
    ]
  },{
    chapter:'The Bell in the Wrong Box',set:'kitchen',cast:['hipi','buddy','mimi'],action:'listen',mood:'hush',sound:'bell',table:true,laugh:[3],
    shots:['detail','pair','action','speaker','detail','reverse'],
    lines:[
      ['hipi','I will rock the holly box once. Aha! Bells! The socks must be in here.'],
      ['mimi','Now rock the striped box. It jingles too. How many feet do you have, Buddy?'],
      ['buddy','Two. Although my Tuesday paw would probably enjoy a sock.'],
      ['hipi','I can hear jingling even when I rock absolutely nothing. I appear to be musical.'],
      ['mimi','Bend forward. Look! A loose sleigh bell slipped inside the bow on your collar.'],
      ['hipi','That explains why my breakfast kept singing every time I reached for the jam.']
    ]
  },{
    chapter:'The Biscuit Test',set:'kitchen',cast:['rocky','mimi','hipi'],action:'test',mood:'play',sound:'tap',table:true,laugh:[0,3],
    shots:['speaker','wide','detail','reverse','action','pair'],
    lines:[
      ['rocky','I heard someone asking for a biscuit expert. My tummy and I are available.'],
      ['mimi','Here is an empty biscuit tin. Tap its lid gently through this scrap of paper.'],
      ['hipi','Tonk! The holly box goes puff. The striped box goes puff. The snowy box goes tonk.'],
      ['rocky','A most convincing tonk. Shall I double check with my mouth?'],
      ['mimi','You can open yours at the party. Meanwhile we tie the bear tag to its ribbon.'],
      ['rocky','Tie it tightly. My tummy has already addressed a thank you letter.']
    ]
  },{
    chapter:'Poppy Sends Both Ears',set:'bedroom',cast:['poppy','mimi','buddy'],action:'listen',mood:'hush',sound:'cloth',table:true,laugh:[2],
    shots:['pair','detail','speaker','reverse','detail','action'],
    lines:[
      ['poppy','I heard you need good listeners. I have brought both ears, freshly washed.'],
      ['mimi','Hipi left the loose bell downstairs. Which of these two soft parcels rings now?'],
      ['buddy','Shall I hold my tail still? It has been suspended from wrapping duty.'],
      ['poppy','The striped box whispers jingle when it tips. The holly box just whispers paper.'],
      ['mimi','Then tie the dog tag onto stripes. Put the bunny tag on holly.'],
      ['buddy','I am awfully glad we asked your ears. They seem very good at Christmas.']
    ]
  },{
    chapter:'The Gift Nobody Ordered',set:'living-room',cast:['hipi','buddy','poppy'],action:'walk',mood:'rush',sound:'paper',table:false,laugh:[1,4],
    shots:['action','speaker','detail','pair','reverse','wide'],
    lines:[
      ['hipi','All presents delivered under the tree. Hang on. There is a fourth tag going past.'],
      ['buddy','It says bear. Has anybody here ordered a small, mostly clean dog?'],
      ['poppy','The snowy parcel still has its tag. That is the practice picture you drew on the sticky paper.'],
      ['hipi','Buddy, turn around. A little quicker. A little less quickly. I can only see a propeller.'],
      ['buddy','Four paws, two ears, one propeller. I would make an excellent parcel.'],
      ['poppy','There. Paper off, tail free. This present can deliver himself to the party.']
    ]
  },{
    chapter:'The Unwrapping Parade',set:'living-room',cast:['mimi','rocky','poppy','buddy'],action:'celebrate',mood:'play',sound:'bell',table:true,laugh:[3],
    shots:['wide','detail','pair','action','speaker','detail'],
    lines:[
      ['mimi','Snowy paper first. Rocky, your parcel has done a lot of tonking for you.'],
      ['rocky','Stars! One biscuit for everybody. That slightly wobbly one has my name on it.'],
      ['poppy','Two carrot earmuffs. My ears are toasty and my head looks like a vegetable patch.'],
      ['buddy','My socks go jingle when I walk and jangle when I attempt gardening.'],
      ['mimi','Try one step, pause, two steps. Poppy, could the carrots nod along?'],
      ['poppy','The carrots accept. Everyone welcome to the first ever Christmas vegetable parade!']
    ]
  },{
    chapter:'A Bow for the Wrapper',set:'living-room',cast:['buddy','mimi','hipi','poppy'],action:'celebrate',mood:'warm',sound:'chime',table:true,laugh:[4],
    shots:['pair','speaker','detail','reverse','action','wide'],
    lines:[
      ['buddy','Mimi, you helped everyone find their presents. All you have left is one empty box.'],
      ['mimi','A particularly handsome empty box. I might keep my toes in it.'],
      ['hipi','Look under the lid. We all drew a picture of our favourite Christmas moment.'],
      ['poppy','Mine is you catching three tags with your tiny hands and one enormous grin.'],
      ['mimi','I shall keep this forever. Buddy, your picture has a bit of marshmallow on it.'],
      ['buddy','Excellent. My elbow has finally written you a Christmas card.']
    ]
  }
];

function sock(C,x,y,z=1,rot=0){
  const {g,p,e,line}=C,ink='#624755';
  return g('translate('+x+' '+y+') rotate('+rot+') scale('+z+')',
    p('M-12 -20h20v20q7 1 14 5q10 8 2 13q-11 5 -22 -1l-13 -6Z','#79a594',ink,2)+
    p('M-13 -22h23v8h-23Z','#fff0d1',ink,1.5)+line('M-8 -14v-5m6 5v-5m6 5v-5','#d5c8ac',1)+
    e(17,13,4.6,4.2,'#efc368',ink,1.35)+line('M17 13v3',ink,1));
}
function carrot(C,x,y,angle=0,z=1){
 const {g,p,line}=C;
 return g('translate('+x+' '+y+') rotate('+angle+') scale('+z+')',p('M-9 -7Q-11 -17 0 -17Q13 -17 11 -6L2 21Q0 25 -2 18Z','#ed9a63','#805644',1.8)+p('M-2 -16q-10 -6 -7 -11q5 0 8 8q-1 -14 3 -15q3 6 0 14q5 -9 10 -8q1 6 -10 12Z','#70a57f','#57765b',1.25)+line('M-6 -6l5 2m4 4l4 -1m-9 7l3 1','#bd7557',1.25));
}
function tag(C,x,y,who,angle=0,z=1){
 const {p,e,g,line}=C;
 let face=e(0,3,7,6,'#ae8274');
 if(who==='poppy')face+=e(-4,-5,2.2,5,'#ae8274')+e(3,-5,2.2,5,'#ae8274');
 else if(who==='rocky')face+=e(-6,-3,3,3,'#ae8274')+e(6,-3,3,3,'#ae8274');
 else face+=p('M-4 -2q-8 -2 -7 6q2 3 5 0m10 -5q9 -1 8 7q-4 3 -7 -3Z','#ae8274');
 return g('translate('+x+' '+y+') rotate('+angle+') scale('+z+')',p('M-12 -13l7 -5H7l6 7v23h-25Z','#ffe8bb','#9d7f69',1.6)+e(0,-12,1.5,1.5,'#9d7f69')+face);
}
function bell(C,x,y,z=1){return C.g('translate('+x+' '+y+') scale('+z+')',C.e(0,-5,3,3,'none','#9b754d',1.8)+C.e(0,2,7,7,'#f1c66e','#956f4e',2)+C.line('M-5 3q5 3 10 0m-5 2v4','#94694d',1.3));}
function prop({scene,t,beat,beatU,C,W}){
 const {g,p,e,line,repeat}=C,{r}=W,ink='#634953',cream='#ffebc9',w=Math.sin(t*2.6),n=beat+beatU;
 const clamp=x=>Math.min(1,Math.max(0,x));
 const ramp=(a,b)=>{const q=clamp((n-a)/(b-a));return q*q*(3-2*q);};
 const bow=(x,y,z=1)=>g('translate('+x+' '+y+') scale('+z+')',p('M0 0q-19 -21 -23 -10q-1 13 19 13l-9 11l11 -4l8 8l-1 -15q26 0 22 -14q-8 -6 -27 11Z','#d96962',ink,2)+e(0,0,4.5,4,'#f0bc74',ink,1.4));
 const star=(x,y,z)=>g('translate('+x+' '+y+') scale('+z+')',p('M0 -11l4 7l8 1l-6 6l2 9l-8 -4l-8 4l2 -9l-6 -6l8 -1Z','#e6b772','#ad8056',1.5)+e(2,0,1,1,'#ba865d'));
 const holly=(x,y,z)=>g('translate('+x+' '+y+') scale('+z+')',p('M-1 0q-12 0 -12 -9l6 3l2 -4l3 7q4 -9 10 -8l-2 6l5 1q-6 7 -12 4Z','#81ad88')+e(0,0,2.3,2.3,'#e19881'));
 const box=(x,y,i,angle=0,tagOn=false,open=0)=>g('translate('+x+' '+y+') rotate('+angle+')',
   p('M-31 -12l21 -12l44 10v43l-22 13l-43 -12Z',['#a3c6a6','#e2a29a','#a6c7d5'][i],ink,2.1)+
   (i===0?holly(-17,4,.64)+holly(3,21,.63):i===1?line('M-28 -4l36 26m-36 -9l36 27','#fbdec5',4):e(-20,1,2,2,cream)+e(-15,14,2,2,cream)+e(0,22,2.5,2.5,cream))+
   p('M13 -1l21 -13v43L13 42Z',['#80a78d','#bd827d','#84a8bc'][i],ink,1.7)+
   p('M-31 -12l21 -12l45 10l-22 13Z',open>.15?'#9d7d6b':'#f6dec0',ink,1.8)+
   g('translate('+(open*4)+' '+(-51*open)+') rotate('+(-11*open)+')',p('M-33 -14l23 -13l47 11l-24 14Z',['#bfddbb','#f0c2af','#c5dce1'][i],ink,2)+
    p('M-33 -14l46 12l24 -14v6L14 4L-33 -8Z',['#9cbc9d','#d29a96','#a1bec9'][i],ink,1.5)+bow(2,-16,.55))+
   (tagOn?tag(C,3,8,['poppy','buddy','rocky'][i],-12,.66):''));
 const gifts=()=>e(0,56,137,8,'#795a5b22');
 if(scene===0){const pull=ramp(.1,2.2);return gifts()+box(-87,9,0)+box(-8,13,1)+
  g('translate('+(39+59*pull)+' 25)',p('M-18 6q-32 1 -59 11q21 -24 52 -25Z','#d48b7c',ink,1.7)+e(0,-1,19,14,'#dd9c8c',ink,2)+e(4,-2,11,9,'#f1d4b2',ink,1.5)+e(4,-2,6,5,'#a08073'))+
  ['poppy','buddy','rocky'].map((who,i)=>tag(C,-68+56*i+11*w,-33+(i%2)*18-18*Math.sin(n+i),who,w*22+i*12,.7)).join('');}
 if(scene===5){return gifts()+g('translate('+(-50+27*w)+' 19) rotate('+(w*19)+')',tag(C,0,0,'rocky',7,1.2)+line('M0 -21q31 9 49 -18','#bf896a',2.5))+box(89,10,2,0,true);}
 if(scene===7){const open=ramp(1.8,2.8);return gifts()+box(-70,11,2,0,false,open)+
  g('translate(62 '+(25-31*open)+') rotate(-7)',r(-42,-30,85,61,cream,ink,2,3)+tag(C,-14,0,'buddy',-8,.7)+p('M6 -1q-5 -11 4 -11q5 0 6 6q5 -8 11 -5q8 6 -10 18Z','#dc8b8e')+e(31,19,6,4,'#f4d6b5'));}
 if(scene===6){let x=ramp(.55,1.45),a=ramp(1.7,2.5),b=ramp(2.75,3.6);
  return gifts()+box(-91,17,2,0,false,x)+box(0,17,0,0,false,a)+box(91,17,1,0,false,b)+
  star(-88,-8-12*x,x*.9)+g('translate(0 '+(-11*a)+') scale('+a+')',carrot(C,-9,-3,-11,.49)+carrot(C,10,-3,13,.49))+g('scale(1 '+b+')',sock(C,90,-14,.48,-11));}
 const rocker=(i)=>Math.sin(t*4.8)*((scene===2&&beat===i)||(scene===3&&beat===2&&Math.floor(beatU*3)===i)||(scene===4&&beat===3&&i===1)?4.5:0);
 let art=gifts()+[0,1,2].map((i)=>box(-94+94*i,10+(i%2)*4,i,rocker(i),(i===2&&(scene>3||scene===3&&n>4.4))||(scene===4&&n>4.6))).join('');
 if(scene===1)art+=['poppy','buddy','rocky'].map((who,i)=>tag(C,-61+i*56,60,who,9-i*10,.55)).join('');
 if(scene===2&&n>3.3)art+=bell(C,23,-55+2*w,1.9);
 if(scene===3&&n<2.55)art+=g('translate(41 -45)',e(0,5,23,10,'#8aabb2',ink,1.6)+e(0,0,23,9,'#d2e3db',ink,1.8));
 return art;
}
function accessory({name,scene,beat,beatU,t,C}){
 if(name==='hipi'&&scene<=2&&(scene<2||beat<4))return bell(C,130,184,1);
 if(name==='buddy'&&scene===5&&beat<5)return tag(C,21,257,'rocky',13+Math.sin(t*5)*16,.83);
 if(scene>=6&&name==='poppy'&&(scene===7||beat>=2))return carrot(C,58,4,-18,.76)+carrot(C,102,-3,-6,.74);
 if(scene>=6&&name==='buddy'&&(scene===7||beat>=3))return sock(C,78,300,.48,1)+sock(C,142,300,.48,-3);
 return '';
}
module.exports={title:'Please Don’t Wrap the Dog!',slug:'please-dont-wrap-the-dog',logline:'Buddy’s tail scatters three Christmas gift tags, leaving a biscuit expert and two enormous ears to sort out the presents.',color:'#814f57',scenes,prop,accessory};
