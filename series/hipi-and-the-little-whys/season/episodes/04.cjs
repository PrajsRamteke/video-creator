const scenes = [
  {
    set: 'living-room', cast: ['mimi','hipi','ollie'], mood: 'wonder', sound: 'paper', action: 'inspect', table: true,
    shots: ['detail','speaker','pair','detail','reverse','wide'],
    lines: [
      ['mimi','Somebody sneezed a star onto the floor. Oh! It fell off my birthday crown.'],
      ['hipi','It has one bent point. It looks like a star waving hello with one elbow.'],
      ['ollie','That little fellow deserves a part in our shadow show tonight. Who should he play?'],
      ['mimi','The smallest star in the sky. He finds the path home when every other light goes out.'],
      ['hipi','Can I be the fog? I have been practicing my extremely foggy walk.'],
      ['mimi','You may. Fog walks very quietly. Your tummy can come too.']
    ]
  },
  {
    set:'shadow-room', cast:['ollie','mimi','hipi'], mood:'play', sound:'cloth', action:'build',
    shots:['wide','detail','pair','action','speaker','detail'],
    lines:[
      ['ollie','Sheet clipped. Torch on its stand. First rehearsal! Here comes the enormous cloud.'],
      ['mimi','And here comes Pip, the very smallest star. Why is the entire sky suddenly elbows?'],
      ['hipi','I can see one point, then more point, and now a little bit more point. Where did Pip go?'],
      ['ollie','Slide him away from the torch, toward the sheet. Keep looking at his shadow.'],
      ['mimi','There he is! But my hand still has the same little paper star in it.'],
      ['hipi','Good. A giant star would need a giant birthday crown.']
    ]
  },
  {
    set:'living-room', cast:['mimi','kitty','ollie'], mood:'wonder', sound:'tap', action:'test', table:true,
    shots:['pair','detail','speaker','action','detail','reverse'],
    lines:[
      ['kitty','Let us build a tiny practice stage. Here is a lamp, and here is our white card screen.'],
      ['mimi','I put a peach button by the lamp. The blue button sits right beside the screen.'],
      ['ollie','We can try one spot, then the other. Which button will make our little Pip look enormous?'],
      ['mimi','Peach first. His elbow is bigger than the whole blue button! Now I slide him over.'],
      ['kitty','At blue I can see all five points. Even his little bent hello.'],
      ['mimi','Blue for little. Peach for big. Two buttons are my backstage map.']
    ]
  },
  {
    set:'bedroom', cast:['mimi','hipi'], mood:'hush', sound:'paper', action:'listen', table:true,
    shots:['detail','pair','speaker','reverse','detail','pair'],
    lines:[
      ['hipi','I saved your wavy elbow. It caught on the blanket when I carried the puppets.'],
      ['mimi','I could make Pip enormous for the whole story. Then everybody would see him from the back.'],
      ['hipi','When I was little, I followed a tiny light under the kitchen door to find breakfast.'],
      ['mimi','Did that tiny light do a big job?'],
      ['hipi','A very big job. There were pancakes on the other side.'],
      ['mimi','I want Pip to stay little. Let the sky have one little space where his light can reach.']
    ]
  },
  {
    set:'shadow-room', cast:['hipi','ollie','mimi'], mood:'rush', sound:'cloth', action:'test',
    shots:['wide','action','detail','speaker','reverse','pair'],
    lines:[
      ['hipi','Fog coming through! Soft around the edges, fluffy in the middle, with a very quiet tummy.'],
      ['ollie','Wait. The cloud covers Pip, the path, and the moon. The little gap has gone.'],
      ['mimi','My blue button is still in place. Oh. We checked the star, but we never checked the fog.'],
      ['hipi','I held my cloud right against the torch. My teensy puff made that enormous blanket.'],
      ['ollie','Move the cloud toward the sheet. Slowly. Tell us when the gap opens.'],
      ['mimi','There! Stop there. I can just see the tip of his elbow.']
    ]
  },
  {
    set:'shadow-room',cast:['ollie','mimi','hipi','poppy'],mood:'hush',sound:'chime',action:'inspect',
    shots:['pair','speaker','wide','detail','reverse','action'],
    lines:[
      ['ollie','The audience is here. Poppy, you have the best cushion in the house. Ready, Mimi?'],
      ['mimi','My knees are doing two different dances. What if I forget where blue is?'],
      ['poppy','I will watch for the bent point. If I see him, I shall wave one ear.'],
      ['hipi','I can feel the buttons with my paw in the dark. Want me to tap yours once?'],
      ['mimi','One tap would be lovely. I can tell the rest myself.'],
      ['ollie','The curtain opens on a path, a cloud, and a very dark little hill.']
    ]
  },
  {
    set:'shadow-room',cast:['mimi','hipi','poppy','ollie'],mood:'wonder',sound:'chime',action:'test',
    shots:['detail','wide','speaker','action','detail','reverse'],
    lines:[
      ['mimi','Once a little star named Pip got lost behind a cloud. He could hear somebody calling from the hill.'],
      ['hipi','It is me, the fog. I hid the path so well, even I cannot find my way home.'],
      ['mimi','Pip slipped into one small gap. He held out his bent point and made a little pool of light.'],
      ['poppy','My ear sees him! I mean, my eyes do. My ear is waving!'],
      ['ollie','One stepping stone. Another stepping stone. A light in the window at the end.'],
      ['mimi','The fog followed Pip, all the way to the kitchen door.']
    ]
  },
  {
    set:'living-room',cast:['poppy','mimi','hipi','ollie'],mood:'warm',sound:'bell',action:'celebrate',table:true,
    shots:['wide','pair','detail','speaker','reverse','action'],
    lines:[
      ['poppy','When the fog got lost inside its very own fog, I wanted to climb straight into the story.'],
      ['hipi','You would have found me wandering around smelling imaginary pancakes. That was my acting secret.'],
      ['ollie','Mimi, shall we put Pip back on your crown? I have a little piece of tape.'],
      ['mimi','Leave the bent bit free. He has a very important job up there.'],
      ['poppy','Showing the way home again?'],
      ['mimi','Waving goodbye to his audience. Good night, little elbow. See you at the next show.']
    ]
  }
];

function prop({scene,t,u,beat,beatU,C,W}) {
  const {g,p,e,line}=C;
  const {r}=W;
  const ink='#544353', paper='#fff1c4', gold='#efb952', shade='#675471';
  const tick=beat+beatU;
  const clamp=x=>Math.max(0,Math.min(1,x));
  const ramp=(a,b)=>{const x=clamp((tick-a)/(b-a));return x*x*(3-2*x);};
  const wave=Math.sin(t*2);
  const star=(x,y,scale,fill=gold,turn=0)=>g('translate('+x+' '+y+') rotate('+turn+') scale('+scale+')',
    p('M0 -23L6 -7L25 -5L15 3Q20 4 21 8L8 7L13 23L-1 14L-15 23L-11 5L-26 -5L-8 -7Z',fill,fill===shade?shade:ink,2.3)+
    (fill===shade?'':e(-4,1,1.5,2,ink)+e(4,1,1.5,2,ink)+line('M-2 5q3 3 6 -1',ink,1.2)));
  const crown=g('translate(-83 20)',p('M-39 -19L-23 -6L-17 -30L0 -11L19 -32L22 -8L40 -21L36 25Q0 34 -34 25Z','#e7a873',ink,3)+line('M-32 18Q0 26 34 16','#ffde9f',3)+e(-17,8,3,3,'#b48db6')+e(17,8,3,3,'#b48db6'));
  const button=(x,y,c)=>g('translate('+x+' '+y+')',e(0,0,11,6,c,ink,1.8)+e(-3,0,1.4,1,ink)+e(3,0,1.4,1,ink));
  const cloud=(x,y,s)=>g('translate('+x+' '+y+') scale('+s+')',p('M-41 8Q-52 -5 -36 -13Q-34 -30 -13 -25Q-1 -38 11 -23Q32 -27 34 -10Q48 -9 47 5Q42 17 20 17H-24Z',shade));
  if(scene===0 || scene===7){
    const lift=scene===7?ramp(1.9,3.65):0;
    const fall=scene===0?ramp(0,.7):1;
    const sx=scene===0?-72+124*fall:52-133*lift;
    const sy=scene===0?-21+69*fall-39*Math.sin(Math.PI*fall):48-57*lift;
    return e(-23,59,109,7,'#61485929')+crown+star(sx,sy,.78,gold,scene===0?fall*24:Math.sin(t*4)*7*lift);
  }
  if(scene===3){
    const glow=.35+.16*Math.sin(t*2);
    return r(-120,-62,240,132,'#72617b',ink,3,7)+r(-98,-45,83,110,'#52465f',ink,2,2)+e(-29,10,3,4,gold)+
      p('M-96 54H-16L24 68H-116Z','#f6d78c').replace('/>',' opacity="'+glow+'"/>')+
      line('M-94 56h75','#ffe7a0',4)+star(60+wave*2,12,.9,gold,7+wave*3);
  }
  if(scene===2){
    const slide=ramp(3.35,4.2);
    return p('M-146 46L83 30L149 49L-85 74Z','#c69a70',ink,3)+
      r(55,-74,83,116,'#f9eabb',ink,3,4)+p('M-111 12L54 -67V38L-111 27Z','#ffdf8a').replace('/>',' opacity=".38"/>')+
      star(96,-14,1.38-.8*slide,shade,3*wave)+g('translate(-124 17)',r(-14,-8,22,17,'#739fa6',ink,2,4)+p('M4 -8L17 -14V13L4 8Z',gold,ink,2))+
      button(-71,47,'#e4a483')+button(27,42,'#77b6d1')+line('M'+(-71+98*slide)+' 41v-37',ink,2)+star(-71+98*slide,-7,.53,gold,wave*5);
  }
  const curtain=scene===5?1-ramp(4.6,5.7):0;
  const stage=r(-143,-82,286,153,'#a97e79',ink,3,5)+r(-134,-72,268,130,'#f6dfa3','#8c6e78',2,4);
  let size=.7,x=28,y=-20, fog=0;
  if(scene===1){size=2.2-1.55*ramp(2.75,4.2);x=15;fog=.27;}
  if(scene===4){fog=1-.70*ramp(4.2,5.35);}
  if(scene===5){x=-61;fog=.34;}
  if(scene===6){x=-81+161*ramp(1.45,5.75);y=-17+6*Math.sin(t*1.5);fog=.5-.23*ramp(1,3.8);}
  const path=p('M-132 52Q-100 24 -63 34Q-20 42 20 21Q67 -6 133 32V58H-132Z','#b09b9a')+
    [-89,-65,-37,-11,18,48,78].map((n,i)=>e(n,38-i*2,7.5,2.6,scene===6&&tick>1.4+i*.48?'#fff3b6':'#8f808d')).join('');
  const curtainWidth=9+116*curtain;
  const screen='<svg x="-134" y="-72" width="268" height="130" viewBox="-134 -72 268 130" overflow="hidden">'+path+star(x,y,size,shade,wave*3)+cloud(15+wave*1.8,-12,2.72*fog)+'</svg>';
  return stage+screen+
    p('M-135 -72h'+curtainWidth+'q-2 45 -10 80l10 49h-'+curtainWidth+'Z','#c97879',ink,1.8)+
    g('translate(135 0) scale(-1 1)',p('M0 -72h'+curtainWidth+'q-2 45 -10 80l8 49H0Z','#c97879',ink,1.8))+
    r(-147,56,294,12,'#b68a77',ink,2,4)+button(-94,67,'#e4a483')+button(87,67,'#77b6d1');
}

module.exports={title:'The Smallest Shadow Show',slug:'the-smallest-shadow-show',logline:'A bent paper star has to lead the fog home, but Mimi must find the one place where a small shadow can shine.',color:'#665477',scenes,prop};
