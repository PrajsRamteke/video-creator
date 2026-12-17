const title = 'The Puddle That Kept the Sky';
const scenes = [
  {
    set:'park',cast:['mimi','hipi','kitty'],mood:'wonder',sound:'water',action:'inspect',
    shots:['detail','reverse','speaker','pair','action','wide'],
    lines:[
      ['mimi',"Hipi! Step over that whale! Your shoe's on its nose."],
      ['hipi',"A whale? This puddle barely fits my shoe."],
      ['kitty',"Look at its tail. Two fluffy bumps and a point. Now look up."],
      ['mimi',"One in the sky too! Ellie loves cloud whales. She missed our cloud parade today."],
      ['hipi',"She's waiting at home for her new glasses. We promised her something lovely to see."],
      ['mimi',"I pick the little whale. The big one's bigger than her door."]
    ]
  },{
    set:'park',cast:['kitty','mimi','hipi'],mood:'play',sound:'water',action:'test',
    shots:['pair','action','detail','speaker','reverse','detail'],
    lines:[
      ['mimi',"I have a blue cup. I'll slide it under the tail. Everybody think small thoughts."],
      ['hipi',"Thinking! My thought's the size of half a pea."],
      ['kitty',"Something orange is in your cup. Does this whale usually have whiskers?"],
      ['mimi',"Kitty's cheek! Lean back, Kitty. There it goes."],
      ['hipi',"The whale is still in the puddle. The cup is full of water. How did we miss?"],
      ['kitty',"Hold the cup still. Let's find out what the water is showing us."]
    ]
  },{
    set:'park',cast:['mimi','kitty','gina'],mood:'wonder',sound:'cloth',action:'test',
    shots:['wide','speaker','detail','reverse','action','pair'],
    lines:[
      ['gina',"Can my red scarf be the parade flag?"],
      ['kitty',"Perfect. Stretch it out above the puddle. Mimi, keep looking down. What color do you see?"],
      ['mimi',"Red from edge to edge. You tucked the whole whale under a blanket!"],
      ['gina',"I'll move just one end away. Tell me when you see its nose."],
      ['mimi',"Now! Half scarf and half sky. They move together, even when the water stays here."],
      ['kitty',"That's a reflection. The puddle shows a picture of what's above it."]
    ]
  },{
    set:'park',cast:['mimi','hipi','gina'],mood:'rush',sound:'water',action:'inspect',
    shots:['action','detail','speaker','pair','reverse','detail'],
    lines:[
      ['hipi',"Good news! No whale to carry. Bad news! Its tail just turned into noodles."],
      ['gina',"A drop fell from my scarf. Little rings are spreading across the picture."],
      ['mimi',"Hold still, everybody. Especially you, noodles. Ellie needs a whale with perfectly proper flippers."],
      ['hipi',"The far end's smooth already. The nose came back before the tail."],
      ['gina',"Shall I drip one more drop so you can watch where the wiggle starts?"],
      ['mimi',"Right under your scarf. Then out, out, out. The sky didn't wiggle once."]
    ]
  },{
    set:'neighborhood',cast:['mimi','hipi','kitty'],mood:'hush',sound:'wood',action:'walk',
    shots:['pair','detail','action','reverse','speaker','wide'],
    lines:[
      ['mimi',"Maybe if I walk like a snail, the picture in this cup will stay all the way to Ellie's."],
      ['hipi',"Excellent snail walking. I've already been overtaken by my own tummy rumble."],
      ['kitty',"Stop under this tree. What's in your cup now?"],
      ['mimi',"Green leaves. I can make the ripples stop, but I can't make the old sky stay."],
      ['hipi',"The cloud up there is changing too. Its tail has come loose."],
      ['mimi',"I promised Ellie that whale. By the time she looks, it'll be fluff."]
    ]
  },{
    set:'living-room',cast:['ellie','mimi','hipi'],mood:'warm',sound:'paper',action:'listen',table:true,
    shots:['speaker','pair','detail','reverse','action','wide'],
    lines:[
      ['mimi',"I brought you a cup of ceiling. It was a whale when I started."],
      ['ellie',"A cup of ceiling sounds splendid. My glasses just came. I can see the lamp in there!"],
      ['hipi',"Our whale had a round nose. The tail looked like two little pillows."],
      ['ellie',"Could you show my fingers? I'll draw around them. Where did the flipper go?"],
      ['mimi',"Here, sticking out as if it wanted to wave. Oh! Can we put your drawing above the cup?"],
      ['ellie',"Let's give our whale a proper parade."]
    ]
  },{
    set:'living-room',cast:['ellie','mimi','hipi'],mood:'play',sound:'paper',action:'build',table:true,
    shots:['detail','action','pair','reverse','speaker','detail'],
    lines:[
      ['ellie',"Here's my paper whale on a stick. Do I hold its face toward the ceiling?"],
      ['mimi',"Try it. I see the back of the paper in the water. Turn the painted face toward the cup."],
      ['hipi',"There's that wave! May I be in charge of the sea? I have one very small drop ready."],
      ['ellie',"Wait till the whale swims past the rim. Ready, little sea? Go!"],
      ['mimi',"The flipper's dancing! I wanted you to see that."],
      ['ellie',"We can do it again. And this time I get to make the splash."]
    ]
  },{
    set:'living-room',cast:['hipi','ellie','mimi'],mood:'play',sound:'chime',action:'celebrate',table:true,
    shots:['wide','detail','speaker','action','pair','reverse'],
    lines:[
      ['hipi',"Presenting the world's smallest ocean show! First, a paper whale. Next, a very rare purple island."],
      ['ellie',"Is the island supposed to have nostrils? And is it supposed to be giggling?"],
      ['mimi',"That's Hipi leaning over the cup. What happens if the island leans away?"],
      ['ellie',"Goodbye, island! Hello, whale. I think I'd like to keep this little ocean on my desk."],
      ['hipi',"I'll visit again tomorrow. Islands get hungry at approximately biscuit time."],
      ['mimi',"Next parade, Ellie gets the first cup. I want to see what she finds in the sky."]
    ]
  }
];

function prop({scene,t,u,beat,beatU,C,W}){
  const {p,e,g,line}=C,{r}=W,b=beat+beatU,ink='#536777',wave=Math.sin(t*2);
  const clamp=n=>Math.max(0,Math.min(1,n)), smooth=n=>{n=clamp(n);return n*n*(3-2*n);};
  const at=(x,y,s,svg)=>g('translate('+x+' '+y+') scale('+s+')',svg);
  const whale=(paper=false)=>p('M-50 -3Q-59 -15 -47 -21Q-37 -31 -28 -24Q-18 -42 -4 -30Q8 -41 17 -26Q34 -29 39 -14Q48 -11 48 0Q58 2 63 -12Q71 -20 78 -15Q80 -4 73 4Q83 6 85 14Q70 22 57 13Q47 6 38 8Q28 25 3 27Q-19 32 -35 21Q-53 17 -50 -3Z',paper?'#b4dce9':'#fff6df',paper?'#678da0':'#d8e6dd',2.5)+p('M-4 14Q4 14 14 6Q13 19 4 21Z',paper?'#83bfd2':'#e3ecdf')+e(-33,-2,2.4,2.4,ink)+line('M-43 6q8 7 14 3',ink,1.5);
  const blue='#a0d6db',darkBlue='#7cb7c3';
  const ripple=(x,y,radius,opacity)=>g('translate('+x+' '+y+')',e(0,0,radius,radius*.34,'none','#eaf6e7',2.6),'opacity="'+opacity+'"');
  const liquid=(drawing)=>p('M-136 35Q-129 10 -96 11Q-85 -11 -48 -9Q-6 -27 28 -10Q64 -13 87 2Q129 0 138 22Q164 41 119 55Q68 78 17 67Q-40 80 -78 64Q-129 66 -136 47Z','#85bbc7','#659a9f',2.3)+p('M-128 32Q-121 13 -91 14Q-76 -7 -42 -5Q-8 -21 30 -6Q63 -10 84 6Q122 4 131 23Q140 32 129 42Q90 60 40 59Q-3 69 -39 60Q-87 65 -109 49Q-134 48 -128 32Z',blue)+drawing+line('M-109 36q18 -4 27 -2m91 23q16 4 37 -2','#e0ebd8',2.7);
  function cup(art){
    return e(48,14,18,20,'none',ink,7)+e(48,14,16,18,'none','#7bb9cd',4.4)+p('M-48 -8L-39 39Q-37 55 0 57Q36 56 42 39L49 -8Z','#7bb8cc',ink,3)+p('M-37 16l5 20q3 8 12 10','#b1dae2','none')+e(0,-8,49,20,'#ddedef',ink,2.7)+e(0,-8,43,15,blue,'#6e9da9',1)+art;
  }
  const paperWhale=whale(true);
  const scarf=p('M-104 -8Q-51 -23 -2 -4Q54 14 103 -6L104 16Q52 37 -6 16Q-53 -3 -101 15Z','#db7a78','#925e68',2.4)+line('M-96 8q43 -16 85 0m72 15l33 -7','#f4ae95',2.3);
  const leaf=p('M-12 3Q-8 -13 11 -12Q15 3 -2 9Z','#83aa73','#60886b',1.1)+line('M-9 6l15 -13','#5c825f',1);
  const rock=p('M-18 8Q-15 -4 -7 -7Q4 -14 10 -4L18 6Q8 13 -18 8Z','#a4a7ac','#787e85',1.4);
  const drop=(x,y,s)=>at(x,y,s,p('M0 -9Q10 3 6 7Q1 14 -5 7Q-9 3 0 -9Z','#8bc4d5','#679bab',1.2));
  const skyWhale=at(-9+wave*2,24,.72,whale());
  if(scene===0)return liquid(skyWhale)+at(-112,54,1.1,rock)+at(111,47,.8,rock)+g('translate('+(-105+13*smooth(b/2))+' '+(-12-8*Math.abs(wave))+') rotate(10)',p('M-31 -8Q-14 -14 -5 -3Q10 -1 22 4Q30 8 25 14Q9 20 -29 12Z','#37313d',ink,2));
  if(scene===1){
    const dip=Math.sin(Math.PI*clamp((b-.7)/2.2)),cheek=clamp((b-2)/.8)*(1-smooth((b-3.25)/.7));
    return liquid(at(-35,25,.67,whale()))+at(80-53*dip,-10+31*dip,1,cup(cheek?g('translate(7 -8) scale(1 .4)',e(0,0,31*cheek,25,'#efad6e')+line('M1 2l12 -3m-9 9l13 -1','#825635',2.4)):''))+ripple(47,24,13+19*dip,.4+.35*dip);
  }
  if(scene===2){
    const cover=smooth((b-.6)/1.1)*(1-.68*smooth((b-2.9)/1.5));
    return liquid(skyWhale+g('translate('+(-126+125*cover)+' 23) scale('+cover+' .77)',scarf))+
      g('translate('+(-110+111*cover)+' '+(-45+4*wave)+') scale(.95 .70)',scarf);
  }
  if(scene===3){
    const on=(b<2||b>=4),phase=(t*.78)%1;
    const shimmer=on?Math.sin(t*6)*7:1.4*Math.sin(t*2);
    const wobble=g('translate(-2 24) skewX('+shimmer+') scale(.74 '+(.7+.05*Math.sin(t*6))+')',whale());
    return liquid(wobble+(on?[0,.33,.67].map(n=>{const f=(phase+n)%1;return ripple(-45,25,7+65*f,(1-f)*.8);}).join(''):''))+at(-79,-48,.54,scarf)+(on?drop(-44,-47+68*phase,.57):'');
  }
  if(scene===4){
    const leaves=repeatLeaves();
    function repeatLeaves(){return [-23,-4,16,27].map((x,i)=>at(x,-9+i%2*4,.55,leaf)).join('');}
    return g('translate(0 '+(2*wave)+')',cup(b>1.7?leaves:at(-9,-6,.33,whale())))+
      g('translate(0 '+(-61+Math.sin(t)*2)+')',line('M-102 18q67 -27 158 -10','#876d56',5)+[-65,-32,13,49].map((x,i)=>at(x,7+(i%2)*5,.95,leaf)).join(''))+
      at(-85,54,.45,rock);
  }
  const stick=at(0,-10,.61,paperWhale)+p('M6 6L12 5L17 56L10 57Z','#d4a76e','#9a7b5d',1.5);
  if(scene===5){
    const trace=smooth((b-2.8)/1.5);
    const paw=g('translate(90 8) rotate(-5)',r(-56,-33,109,79,'#fff2d4',ink,2,4)+g('scale(.58)',whale(true),'opacity="'+trace+'"'));
    return at(-79,12,.83,cup(e(0,-8,15,7,'#edd3a0')))+paw+g('translate('+(51+70*trace)+' '+(-5+wave*7)+') rotate(33)',p('M0 0L-3 -6v-26h6v26Z','#d69d68',ink,1.2));
  }
  if(scene===6){
    const turn=smooth((b-.45)/1.2), bob=3*Math.sin(t*2.4), x=-17+18*Math.sin(t*.7);
    const reflected=g('translate('+x*.4+' -8) scale(.32 .23)',turn>.5?paperWhale:p('M-50 0Q-45 -29 -1 -25Q37 -25 44 -1Q66 -8 74 -16L75 13L41 12Q-1 42 -50 12Z','#e5caa8'));
    return at(0,20,1,cup(reflected+(b>3? ripple(-8,-8,5+15*((t*.81)%1),.8):'')))+
      g('translate('+x+' '+(-46+bob)+') scale('+(Math.cos(turn*Math.PI)*.8)+' .80)',stick)+(b>3?drop(-4,-44+54*((t*.81)%1),.48):'');
  }
  const island=smooth((b-.4)/.8)*(1-smooth((b-2.8)/.7));
  const lilac=e(0,0,27,13,'#c4adcf','#7a6285',1.8)+e(6,-1,2.6,2.2,'#725380')+e(17,-2,2.3,2.1,'#725380');
  return at(-23,10,1.19,cup(at(-13,-8,.27,paperWhale)+g('translate(9 -9) scale('+island+' '+.65*island+')',lilac)))+
    g('translate(40 '+(-42+wave*3)+') rotate(8) scale(.75)',stick)+at(-107,45,.69,rock);
}

module.exports={title,slug:'the-puddle-that-kept-the-sky',logline:"Mimi promises Ellie a cloud whale. When the water in her cup keeps changing its picture, Ellie finds a way to bring the parade indoors.",color:'#578b99',scenes,prop};
