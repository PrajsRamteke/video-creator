const scenes=[
  {
    set:'park',cast:['gina','buddy','poppy'],mood:'rush',sound:'wind',action:'test',
    shots:['action','detail','speaker','wide','reverse','pair'],
    lines:[
      ['buddy','Up, Pickle, up! Oh. Down, Pickle, down. He is absolutely brilliant at that part.'],
      ['gina','Your kite half turned, bowed to my left shoe, and lay down in the daisies.'],
      ['poppy','This afternoon we promised the little ones a flying parade. They have made paper tickets.'],
      ['buddy','I told them Pickle would lead it. He did a lovely flight in my head.'],
      ['gina','Show me the bow again. Which corner goes down first?'],
      ['buddy','His red corner. Every single time he bows, it is the red one.']
    ]
  },
  {
    set:'living-room',cast:['buddy','gina','poppy'],mood:'wonder',sound:'cloth',action:'inspect',table:true,
    shots:['pair','detail','reverse','speaker','action','wide'],
    lines:[
      ['buddy','I made two special tails. Gina gave me the green ribbon. The red one came from my puppy blanket.'],
      ['poppy','Those loops on the red side are lovely. How many bits of ribbon are tied on?'],
      ['buddy','One big bow and one bigger bow and one teeny bow wearing a big one.'],
      ['gina','The green side has a single strip. Lay both strips side by side and follow them with a finger.'],
      ['buddy','The red one reaches all the way past my paw. Please keep the blanket part safe.']
    ]
  },
  {
    set:'neighborhood',cast:['gina','poppy','buddy'],mood:'play',sound:'wind',action:'listen',
    shots:['wide','detail','speaker','pair','action','reverse'],
    lines:[
      ['gina','Before we change Pickle, my little wind flag can tell us when a breeze arrives.'],
      ['poppy','It is hanging straight down. My ears can stand up without any breeze at all. Very confusing flags.'],
      ['buddy','Now the flag points toward the daisies. Ready? A little lift, a little turn, and a red corner landing.'],
      ['gina','That breeze was enough to lift him. When the flag hangs down again, we wait.'],
      ['buddy','Waiting is surprisingly hard work for two excited feet. I shall give them a sitting down job.']
    ]
  },
  {
    set:'park',cast:['poppy','buddy','gina'],mood:'rush',sound:'cloth',action:'test',
    shots:['detail','speaker','action','pair','reverse','detail'],
    lines:[
      ['buddy','What if Pickle just needs more fancy? I brought the biggest bow in the whole dressing up basket.'],
      ['gina','You put it on the red corner again. Look at the flag. Here comes our next breeze.'],
      ['poppy','One hop, half a twist, and the long ribbon has wrapped around the short one.'],
      ['buddy','I made a kite that can tie its own shoelaces. I was trying to impress everybody.'],
      ['poppy','I see a loose end. You hold the kite still and I will follow that end back through.']
    ]
  },
  {
    set:'living-room',cast:['poppy','buddy','gina'],mood:'hush',sound:'paper',action:'build',table:true,
    shots:['pair','detail','reverse','speaker','detail','action'],
    lines:[
      ['buddy','I do not want to cut the red ribbon. When I was tiny, I held that corner to fall asleep.'],
      ['poppy','Then we keep it whole. May I untie it? You can choose a place where it still comes flying with us.'],
      ['gina','Here are two strips from the same long piece of green cloth. Their ends meet when I lay them together.'],
      ['buddy','One strip for each corner. My red ribbon can go on the handle, right by my paw.'],
      ['poppy','Look! Pickle gets two tails, and you get a flag of your own.']
    ]
  },
  {
    set:'park',cast:['gina','buddy','poppy'],mood:'wonder',sound:'wind',action:'test',
    shots:['wide','detail','action','speaker','reverse','pair'],
    lines:[
      ['gina','The flag is lifting. Poppy has Pickle. Buddy has the handle. Shall we try our two green tails?'],
      ['buddy','Ready. My handle feels like my blanket. My knees feel like two bowls of jelly.'],
      ['poppy','I have let go. His red corner is staying up this time. Both strips are streaming behind him!'],
      ['gina','Here comes a little lull. See how he settles when the wind flag drops?'],
      ['buddy','He landed on his feet. Well, on his bottom point. That is a perfectly respectable kite foot.']
    ]
  },
  {
    set:'park',cast:['buddy','poppy','gina','mimi'],mood:'play',sound:'bell',action:'walk',
    shots:['wide','speaker','detail','action','pair','reverse'],
    lines:[
      ['mimi','One ticket for the flying parade. I am so small that I would like the whole sky for my seat.'],
      ['buddy','There is plenty of sky. I need somebody to tell me when our flag wakes up.'],
      ['mimi','It is stretching. It is pointing. Its tip is fluttering like a very excited fish!'],
      ['poppy','Pickle is up. There goes his green left tail. There goes his green right tail.'],
      ['gina','Buddy, do you want to lead the parade now?'],
      ['buddy','Mimi called the breeze and Poppy did the launch. Let us lead it in a row.']
    ]
  },
  {
    set:'neighborhood',cast:['buddy','gina','mimi'],mood:'warm',sound:'cloth',action:'celebrate',
    shots:['pair','detail','speaker','wide','reverse','action'],
    lines:[
      ['mimi','Will Pickle always have those two green tails? What if he wants to wear flowers to a party?'],
      ['gina','We can try a little flower on each side and see how he flies on another day.'],
      ['buddy','Today I like him just like this. The kite got to be a kite, and my blanket got to come along.'],
      ['mimi','And your paws got to be the parade leaders. How are your feet?'],
      ['buddy','Tired. Pickle has taught them a trick. One little bow, then straight into the daisies.']
    ]
  }
];

function prop({scene,t,u,beat,beatU,C,W,world}){
  const {p,e,g,line}=C, {r}=W;
  const ink='#54424b',coral='#ec7865',cream='#ffedc2',sun='#f4c66c',teal='#66a8a0',green='#6da885';
  const n=beat+beatU, wave=Math.sin(t*2.7);
  const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);};
  const change=(a,b)=>ease((n-a)/(b-a));
  function bow(x,y,s,angle=0,fill=coral){
    return g('translate('+x+' '+y+') rotate('+angle+') scale('+s+')',p('M0 0Q-14 -13 -16 -4Q-19 8 -3 4L-8 13L-1 9L4 13L3 4Q18 8 15 -4Q14 -11 0 0Z',fill,ink,1.45)+e(0,0,2.5,2.6,sun,ink,1.1));
  }
  function ribbon(d,c,w){return line(d,ink,w+2)+line(d,c,w);}
  function kite(x,y,z,angle,tails='uneven'){
    let s=p('M0 -42L44 -2L0 56L-43 -2Z',cream,ink,2.7)+p('M0 -40L42 -2H0Z',teal)+p('M-41 -2H0V53Z',sun)+p('M0 -1H42L0 54Z',coral)+
      line('M0 -39v88M-39 -2Q1 2 40 -2','#8b705f',1.6)+line('M-37 -3L-3 -34','#fff1cb',1.4)+e(0,7,3,3,cream,ink,1);
    if(tails!=='none'){
      const same=tails==='balanced', tied=tails==='tied';
      const xend=tied?21:-32+wave*5;
      s+=ribbon('M-40 -1Q-54 16 -41 25T'+xend+' '+(same?47:62)+'q11 10 3 16',same?green:coral,4);
      s+=ribbon('M42 -1Q50 14 40 28T'+(36+wave*4)+' 47q-8 9 -2 15',green,4);
      if(!same)s+=bow(-43,20,.63,-15)+bow(tied?7:-38,46,.72,18)+bow(xend,63,tied?1.02:.72,-16);
    }
    return g('translate('+x+' '+y+') rotate('+angle+') scale('+z+')',s);
  }
  const reel=(x,y,flag)=>g('translate('+x+' '+y+')',g('rotate(-14)',r(-15,-14,30,28,'#e0b485',ink,2,3)+r(-19,-17,38,7,teal,ink,2,2)+r(-19,10,38,7,teal,ink,2,2)+[-7,-2,3,8].map(a=>line('M-13 '+a+'l26 -2','#fff0c9',2)).join(''))+(flag?bow(15,4,.79,14):''));
  const breeze=scene===2?change(1.6,2.3)*(1-change(3.4,4.1)):scene===5?change(0,.65)*(1-change(3.2,4.35)):1;
  const flag=(x,y)=>g('translate('+x+' '+y+')',line('M0 0v-64',ink,4)+p('M1 -61Q'+(8+26*breeze)+' '+(-63-wave*3)+' '+(9+42*breeze)+' '+(-39-19*breeze)+'Q'+(10+17*breeze)+' '+(-43-wave*3)+' 2 -50Z','#efbc68',ink,1.5));
  const grass=e(7,68,119,6,'#78876332')+[-100,-64,78,112].map(x=>line('M'+x+' 65q-3 -5 -6 -7m7 7l4 -7','#74a778',1.4)).join('');
  if(scene===1||scene===4){
    const match=scene===4?change(1.9,3.3):0, transfer=scene===4?change(.9,3.7):0;
    let s=r(-144,-65,288,131,'#f3dbc0','#ab8772',2.3,9)+line('M-131 50Q-30 44 22 51m39 -99q29 2 60 0','#dfbda0',1.4)+kite(-78,-2,.67,-12,'none');
    s+=ribbon('M-2 -38Q18 -35 34 -40T'+(93+wave*3)+' -39',green,6);
    s+=ribbon('M-3 7Q26 14 47 7T'+(match?92:126)+' 5',match?green:coral,6);
    if(!match)s+=bow(35,9,.57)+bow(74,8,.76,6)+bow(124,5,.69,-7);
    s+=reel(87,42,transfer>.52);
    if(scene===4&&transfer>0&&transfer<.66)s+=bow(38+transfer*77,8+transfer*52,.7,12);
    if(scene===4&&match>.76)s+=line('M-7 -47v17M98 -47v17M-7 -2v18M98 -2v18','#8d8892',1.5);
    return s;
  }
  if(scene===7){const bowTo=change(3.7,4.85);return grass+reel(-86,42,true)+line('M-73 34Q-41 33 22 19','#8a7773',1.7)+kite(24,3+bowTo*25,.73,8+bowTo*25,'balanced')+flag(114,59);}
  let fly=0, tilt=0, tails='uneven';
  if(scene===0){const dip=change(.1,.82);fly=1-dip;tilt=-58*dip;}
  if(scene===2){fly=change(1.75,2.34)*(1-change(2.45,3.25));tilt=-59*change(2.38,3.24);}
  if(scene===3){const trip=change(1.3,2.8);fly=change(.8,1.7)*(1-trip);tilt=-72*trip+40*change(3.6,4.7);tails=trip>.45?'tied':'uneven';}
  if(scene===5){fly=change(1.65,2.55)*(1-change(3.1,4.35));tilt=5*wave*breeze;tails='balanced';}
  if(scene===6){fly=change(1.75,3.2);tilt=6*wave;tails='balanced';}
  const x=13+fly*((world?95:28)+wave*7), y=30-fly*(world?272:73);
  return grass+flag(-117,64)+line('M-66 43Q-35 '+(46-24*fly)+' '+x+' '+(y+4), '#7d767e',1.6)+
    reel(-73,50,scene>=5)+kite(x,y,world?1.12:.70,tilt+wave*2,tails)+(scene===3&&n<2.5?bow(x-32,y+27,1.02):'');
}
module.exports={title:'The Kite With Two Tails',slug:'the-kite-with-two-tails',logline:'Buddy promises a kite parade, but the ribbon from his puppy blanket keeps tipping Pickle out of the sky.',color:'#458180',scenes,prop};
