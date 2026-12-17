const title='The Biscuit Band';
const scenes=[
  {
    set:'kitchen',cast:['hipi','rocky','buddy'],mood:'wonder',sound:'tap',action:'listen',table:true,rhythm:[0,3],
    shots:['detail','speaker','pair','reverse','action','detail'],
    lines:[
      ['rocky',"Listen to my wooden spoons. Here's our picnic song."],
      ['hipi',"Two taps, a little space, and a squeak! Which spoon did the squeaking?"],
      ['buddy',"The biscuit dough? I gave it a surprising shape."],
      ['rocky',"I'll tap the spoons again. Buddy, do whatever you just did."],
      ['hipi',"There! I can hum that with my mouth closed. The ending tickles my teeth."],
      ['rocky',"Good. I promised Gina music for the picnic. Now I just have to find my last note."]
    ]
  },{
    set:'kitchen',cast:['kitty','rocky','buddy','hipi'],mood:'play',sound:'wood',action:'test',table:true,
    shots:['wide','action','detail','pair','speaker','reverse'],
    lines:[
      ['kitty',"Show me the part when it squeaked. What's everybody doing at once?"],
      ['rocky',"I'm tapping. Hipi is cutting stars. Buddy is taking an enormous bow."],
      ['buddy',"My rolling pin is accepting applause on behalf of all the biscuits."],
      ['hipi',"I'll move the dough. Here goes the cutter, all by itself. Just a little thump."],
      ['kitty',"Roll the pin without the bow, Buddy. Listen. It's a lovely rumbly sound."],
      ['rocky',"I like rumbly. I'll save that for another song. This one needs its squeak."]
    ]
  },{
    set:'living-room',cast:['buddy','rocky','kitty'],mood:'rush',sound:'cloth',action:'test',rhythm:[2],
    shots:['action','wide','speaker','detail','reverse','pair'],
    lines:[
      ['buddy',"Perhaps a little singer lives in the kitchen floorboards."],
      ['kitty',"Let's take your bow somewhere soft. This rug is thick enough to lose a biscuit in."],
      ['rocky',"Same two taps. Stand on the rug, Buddy. And take your finest bow."],
      ['buddy',"It followed me! My tail? My ears? Have my knees suddenly learned music?"],
      ['kitty',"I heard it next to the red stripe on your apron. Can I try pressing the pocket?"],
      ['buddy',"Gently. That's my emergency snack. And my emergency something else."]
    ]
  },{
    set:'living-room',cast:['buddy','kitty','rocky'],mood:'wonder',sound:'cloth',action:'inspect',table:true,rhythm:[4],
    shots:['detail','pair','reverse','action','speaker','detail'],
    lines:[
      ['kitty',"First we'll put the apron over this chair. Can you bow without it?"],
      ['buddy',"I'm bowing so low I can see my shoelaces. Quiet as a sock."],
      ['rocky',"Look at the pocket. That round lump has a little orange point on it."],
      ['buddy',"My bath duck! I brought him to the picnic. My tummy squeezed him when I bowed."],
      ['rocky',"Let me try. Two spoons, a breath, and then a gentle squeeze."],
      ['buddy',"You've found your last note! He'd like his name on the biscuit tin."]
    ]
  },{
    set:'kitchen',cast:['hipi','rocky','buddy'],mood:'hush',sound:'tap',action:'listen',table:true,
    shots:['wide','detail','speaker','pair','reverse','action'],
    lines:[
      ['hipi',"Star biscuits, baked! The tin's cool. Time for the Biscuit Band's rehearsal?"],
      ['buddy',"Tap tap squeak! There. Extremely speedy music. Plenty of time left for eating."],
      ['rocky',"It's all squished up. In my song there was room to wonder what came next."],
      ['hipi',"The little space! We kept the noises and forgot to keep the quiet."],
      ['rocky',"I tried calling out wait, but that filled it with my voice."],
      ['buddy',"Could you show us the waiting part with something our eyes can hear?"]
    ]
  },{
    set:'kitchen',cast:['kitty','rocky','hipi'],mood:'play',sound:'paper',action:'build',table:true,rhythm:[4],
    shots:['detail','action','pair','speaker','reverse','detail'],
    lines:[
      ['kitty',"Here's a strip of paper like a road. Each square lasts one little footstep."],
      ['rocky',"Spoon in the first square. Spoon in the second. Draw a duck at the end."],
      ['hipi',"The third one's empty. I could draw a very small lunch there."],
      ['rocky',"Leave it empty! When my finger touches that square, our hands get to hover."],
      ['kitty',"Ready to follow? Watch Rocky's finger travel across the squares."],
      ['hipi',"I could almost taste the squeak before it happened. Do that again at the picnic!"]
    ]
  },{
    set:'park',cast:['gina','rocky','buddy','hipi'],mood:'warm',sound:'wood',action:'listen',table:true,rhythm:[2,4],
    shots:['wide','speaker','detail','action','reverse','pair'],
    lines:[
      ['gina',"I saved you a spot between the pears and the napkins. Is that really a duck in your band?"],
      ['rocky',"He's very good. My knees are wobbling, though. What if I lose our place?"],
      ['buddy',"We'll watch your finger. Ready? This one's for Gina."],
      ['gina',"Oh! In that empty square I thought the song was over. Then out popped his beak!"],
      ['hipi',"Join in! Tap your knees with the spoons. Watch for the empty square."],
      ['rocky',"You all kept my little space. Even my knees know where it goes now."]
    ]
  },{
    set:'park',cast:['hipi','gina','rocky','buddy'],mood:'play',sound:'chime',action:'celebrate',table:true,rhythm:[2],
    shots:['pair','detail','reverse','action','speaker','wide'],
    lines:[
      ['gina',"I'd like to lead one. May I borrow your squares? I'll count the quiet with my chin."],
      ['rocky',"You may. I'll be in the audience. I've never heard my song from the pear side before."],
      ['hipi',"Gina lifts her chin. Get your tapping knees ready. Here comes the Biscuit Band!"],
      ['buddy',"That duck took a bow, and I did all the squeezing. Show business is peculiar."],
      ['gina',"Will somebody please pass the star biscuits to our conductor?"],
      ['rocky',"One for Gina. One for me. And one empty space in the tin."],
      ['hipi',"That's my favorite space. I know exactly where the biscuit went."]
    ]
  }
];

function prop({scene,t,u,beat,beatU,rhythmTime,C,W}){
  const {p,e,g,line}=C,{r}=W,ink='#674f51';
  const b=beat+beatU,clock=t*2.5,osc=Math.sin(clock);
  const playing=rhythmTime!=null && rhythmTime>=0 && rhythmTime<1.1;
  const count=playing?Math.min(3,Math.floor(rhythmTime/.25)):-1;
  const strike=playing && count<2 ? Math.max(0,1-(rhythmTime-count*.25)/.13) : 0;
  const squeezed=playing && count===3 ? Math.sin(Math.PI*Math.min(1,(rhythmTime-.75)/.26)) : 0;
  const clamp=x=>Math.min(1,Math.max(0,x));
  const smooth=x=>{x=clamp(x);return x*x*(3-2*x);};
  const at=(x,y,s,svg)=>g('translate('+x+' '+y+') scale('+s+')',svg);
  const star=(x,y,z,filled=true)=>at(x,y,z,p('M0 -21L7 -7L23 -5L12 6L14 22L0 14L-15 22L-12 5L-24 -6L-7 -8Z',filled?'#efc982':'none',filled?'#a47550':'#b4a7a3',filled?2.5:3.5)+(filled?e(-5,1,1.6,1.5,'#bc8d59')+e(6,-1,1.4,1.4,'#bc8d59')+e(0,8,1.5,1.1,'#bc8d59'):''));
  const spoon=g('rotate(-8)',p('M-3 21L-3 -12Q-15 -17 -12 -29Q-10 -41 0 -40Q11 -40 13 -30Q17 -18 4 -12L4 21Q0 25 -3 21Z','#dab280',ink,2.1)+p('M-8 -27Q-5 -35 4 -34','#f2cda0','#c69668',1.5)+line('M0 -9v25','#bf915f',1.4));
  const duck=p('M-28 4Q-14 11 -8 -2Q-12 -15 0 -22Q17 -31 24 -17Q30 -10 22 -3Q34 10 21 19Q7 32 -15 23Q-32 18 -34 6Q-36 -3 -28 4Z','#ffcc55','#9c7048',2.5)+p('M18 -11Q26 -16 35 -10Q32 -4 22 -4Z','#ef9558','#a5684d',1.6)+e(14,-15,2.7,2.7,'#4f3842')+p('M-16 14Q-4 17 2 8Q3 20 -12 20Z','#eab046');
  const apron=p('M-31 -48Q-34 -69 -16 -75Q5 -83 16 -72L17 -66Q3 -75 -10 -68Q-24 -66 -23 -46Z','#e2c59f',ink,2.1)+p('M-31 -49L16 -56L22 -34L42 -23L52 44Q6 65 -54 48L-49 -17L-34 -28Z','#fff0cb',ink,2.9)+p('M-48 28Q7 37 49 22L52 35Q5 51 -50 39Z','#dc7d71')+
    p('M-27 -6Q-4 -1 21 -9L23 15Q13 29 -3 30Q-23 26 -25 17Z','#e4a391',ink,2.1)+line('M-21 0q17 4 37 -3','#f3c1a8',1.5);
  const tin=(stars)=>p('M-73 -1Q-74 -11 -60 -14L45 -23Q55 -24 68 -15L82 -4V27Q80 35 66 38L-49 48Q-59 49 -70 38Z','#84b6b1',ink,2.5)+p('M-73 -4L43 -17L78 -3L-39 15Z','#d1d5bb',ink,2.2)+line('M-63 24l24 12l108 -14','#aed1c4',2.8)+ (stars?star(-33,-7,.69)+star(2,-10,.66)+star(35,-15,.68):'');
  const board=(progress,active)=>{let s=r(-113,-24,226,55,'#dca87a',ink,2.5,7)+r(-111,-28,223,54,'#fff1c9',ink,2.2,6);
    for(let i=0;i<4;i++){let x=-103+i*53;s+=r(x,-20,47,37,active===i?'#f6d77c':'#f7e7c6','#cfac86',1.6,3);
      if(i<2&&progress>i)s+=at(x+23,1,.43,g('rotate(35)',spoon));
      if(i===3&&progress>=3)s+=at(x+25,-1,.45,duck);}
    return s;};
  const notes=(x,y)=>g('translate('+x+' '+y+') rotate('+(-7+osc*5)+')',line('M0 0v-15l11 -3v13',ink,2.3)+e(-2,0,4,2.6,ink)+e(9,-5,4,2.6,ink));
  const pair=(x,y,phase)=>at(x,y,1,g('rotate('+(-29+Math.max(0,Math.cos(phase))*34)+' -12 17)',at(-15,0,.83,spoon))+g('rotate('+(23-Math.max(0,Math.cos(phase+.5))*25)+' 14 17)',at(15,2,.83,spoon)));
  if(scene===0)return at(0,38,.92,tin(true))+pair(-65,-4,clock*2)+g('translate(80 14) rotate('+(-12-10*Math.abs(osc))+') scale(.60)',apron)+ (osc>.3?notes(99,-37):'');
  if(scene===1){
    const cut=smooth((b-2.5)/.6), lift=10*Math.abs(osc);
    const dough=p('M-116 33Q-125 16 -106 9Q-92 -4 -65 2Q-47 -3 -28 4Q-8 7 -10 22Q-8 36 -31 41Q-63 52 -91 42Q-108 45 -116 33Z','#e6b977','#ab825d',2.1)+star(-66,22,.57,false);
    const pin=at(52,21+Math.sin(clock)*5,1,g('rotate(-12)',r(-52,-4,104,9,'#c8986f',ink,1.7,4)+r(-34,-13,70,26,'#e9bd88',ink,2,9)+line('M-24 -7l42 -1','#f8d9a5',2.4)));
    return dough+g('translate('+(-66+16*cut)+' '+(13-54*cut-lift*.3)+') scale(.65)',star(0,0,1,false))+pin;
  }
  if(scene===2)return e(0,47,134,24,'#d9a7ad','#aa7f8b',2)+e(0,47,117,16,'none','#f2c7bd',2)+line('M-97 45q38 -9 71 -5m63 10l40 -4','#bf8c96',1.5)+g('translate(7 2) rotate('+(-3+12*Math.max(0,Math.sin(clock)))+') scale(.8)',apron)+(b>2&&osc>.3?notes(50,-26):'');
  if(scene===3){
    const pull=smooth((b-2.4)/1.1);
    const c=r(-88,-32,76,73,'#c5a276',ink,2.3,7)+r(-93,36,89,9,'#a87d58',ink,2.2,3)+line('M-80 44l-3 20m65 -23l4 23','#916d55',4.5);
    return c+at(-47,9,.72,apron)+g('translate('+(-45+125*pull)+' '+(12-32*Math.sin(pull*Math.PI)+13*pull)+') scale('+(.27+.61*pull)+' '+(.23+.63*pull)+')',duck)+ (pull>.75&&osc>.1?notes(101,-14):'');
  }
  if(scene===4)return at(-64,23,.85,tin(true))+pair(30,-11,clock*(b<2?4:1))+at(86,38,.67,duck)+
    (b>3?g('translate(48 -49)',e(0,0,13,13,'none','#a78c83',1.8)):'');
  if(scene===5||scene===6||scene===7){
    const fill=scene===5?Math.min(3,Math.floor(b*1.6)):3;
    const pattern=playing?Math.min(3.99,rhythmTime/.25):(t*1.5)%4,active=Math.floor(pattern);
    const stickX=-79+53*active;
    let s=at(0,-19,.98,board(fill,active))+g('translate('+stickX+' '+(-55-5*Math.sin(pattern*Math.PI))+') rotate(23)',p('M0 0L-4 -7L-5 -24H2V-7Z','#aa7762',ink,1.6));
    if(scene===5)s+=pair(-61,51,playing?Math.PI*(1-strike):clock)+g('translate(73 42) scale('+(.76+.05*squeezed)+' '+(.76-.20*squeezed)+')',duck);
    if(scene===6)s+=pair(-66,48,playing?Math.PI*(1-strike):clock*1.8)+g('translate(67 43) scale('+(.78+.05*squeezed)+' '+(.78-.20*squeezed)+')',duck)+(active===3?notes(100,20):'');
    if(scene===7)s+=at(-54,33,.72,tin(b<4.4))+at(80,39,.70,duck)+(b>=4.4?star(-8,32,.45)+star(-42,28,.47):'');
    return s;
  }
  throw Error('Unknown scene '+scene);
}
module.exports={title,slug:'the-biscuit-band',logline:"Rocky's two wooden spoons have picked up a mysterious squeak. Finding the sound is only half the job when his band keeps eating the quiet beat.",color:'#a16c51',scenes,prop};
