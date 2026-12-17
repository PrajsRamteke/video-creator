// A picture address changes each time the friends learn what a first-time visitor needs.
const title = 'The Postcard That Came Home';
const scenes = [
  {
    set:'neighborhood', cast:['hipi','buddy'], mood:'wonder', sound:'paper', action:'inspect',
    shots:['detail','speaker','pair','action','reverse','detail'],
    lines:[
      ['buddy',"Special delivery! One postcard for the blue door beside a yellow flower."],
      ['hipi',"That's my postcard. I gave it to you before breakfast. Has it had breakfast too?"],
      ['buddy',"I carried it very carefully. I even kept the jam side of my sandwich away from it."],
      ['hipi',"But Poppy was supposed to get it. There's a tiny picnic for her on the back."],
      ['buddy',"Blue door. Yellow flower. Look behind you, Hipi."],
      ['hipi',"Oh. I seem to have invited my own front door to lunch."]
    ]
  },{
    set:'living-room', cast:['buddy','hipi','mimi'], mood:'play',sound:'paper',action:'inspect',table:true,
    shots:['wide','detail','pair','reverse','action','speaker'],
    lines:[
      ['mimi',"Let's play post from here. I'll be someone who's never been to Poppy's house."],
      ['hipi',"Excellent. First walk until you see a flower. Then knock on the blue door."],
      ['mimi',"Knock knock! Here I am again. Has the picnic started?"],
      ['buddy',"I found two blue doors on my round. Both flowers were yellow. I picked the nearest one."],
      ['hipi',"I knew which one I meant because I'd already been there."],
      ['mimi',"Let me borrow your remembering eyes. What did you pass on the way?"]
    ]
  },{
    set:'town',cast:['hipi','mimi','buddy'],mood:'play',sound:'bell',action:'walk',
    shots:['action','wide','speaker','detail','pair','reverse'],
    lines:[
      ['hipi',"We left the square and heard a bell. I remember because my tummy answered it."],
      ['buddy',"Here's a bell on this bicycle. Shall I draw the bicycle? It's shiny enough."],
      ['mimi',"There goes the bicycle. If Poppy's house follows it, we'll need very fast shoes."],
      ['hipi',"Wait. Under that striped awning! The bakery bell rings when the door opens."],
      ['buddy',"And the bakery stays here when the baker goes for a walk."],
      ['mimi',"One striped roof for our picture. Where did your feet go after that?"]
    ]
  },{
    set:'park',cast:['buddy','hipi','ollie'],mood:'wonder',sound:'wood',action:'test',
    shots:['pair','detail','speaker','action','reverse','wide'],
    lines:[
      ['hipi',"Two paths! One bends by the bench. The other goes over the little bridge."],
      ['buddy',"Which way? My nose votes bench. Somebody ate a cheese sandwich there."],
      ['ollie',"Close your eyes for a moment, Hipi. What did your shoes sound like?"],
      ['hipi',"Clop, clop, clop. Then one extra clop because I hopped over a knot."],
      ['buddy',"The bench path is soft grass. Listen to my paws on these boards."],
      ['hipi',"That's it! A striped roof, then a bridge. Give that bridge a wobbly little knot."]
    ]
  },{
    set:'neighborhood',cast:['mimi','hipi','kitty'],mood:'hush',sound:'paper',action:'inspect',
    shots:['wide','pair','detail','reverse','speaker','action'],
    lines:[
      ['mimi',"Striped roof, little bridge, and two blue doors on the same lane. We're so close."],
      ['hipi',"I promised Poppy a picnic after she unpacked. What if she thinks I forgot?"],
      ['kitty',"What were you doing the last time you were here together?"],
      ['hipi',"Helping her plant a sunflower. The flowerpot leaked. Poppy said her old rain boot leaked too."],
      ['mimi',"Look low. What's yellow and spotty and has a flower growing out of its toe?"],
      ['hipi',"Her boot! I'd know those purple spots anywhere."]
    ]
  },{
    set:'neighborhood',cast:['hipi','buddy','mimi'],mood:'rush',sound:'paper',action:'build',
    shots:['detail','action','pair','speaker','reverse','wide'],
    lines:[
      ['hipi',"There's Poppy's door. I could slip the card straight through. But Buddy missed his delivery."],
      ['buddy',"I'd like one more try. Fold the picture small enough for my bag. Leave one corner peeping out."],
      ['mimi',"I'll draw the stripes. You draw the bridge. Hipi can draw the world's stinkiest flowerpot."],
      ['hipi',"It smells like a sunflower now. I've drawn her name beside the boot, too."],
      ['buddy',"I'll start at the square. No whispers this time. You may follow my tail."],
      ['mimi',"Your tail is already halfway there!"]
    ]
  },{
    set:'neighborhood',cast:['buddy','poppy','hipi'],mood:'warm',sound:'bell',action:'listen',
    shots:['action','detail','reverse','speaker','pair','wide'],
    lines:[
      ['buddy',"Past the stripey shop. Across the knotty boards. One blue door with a boot beside it. Delivery for Poppy!"],
      ['poppy',"For me? My first post in my new house! I've only had a leaf through that slot before."],
      ['hipi',"Turn it over. That's us having lunch. I left a little space by the basket."],
      ['poppy',"For somebody else to come?"],
      ['hipi',"For whatever you want to bring. Even if it's only your appetite."],
      ['poppy',"Then somebody had better draw a MUCH bigger space."]
    ]
  },{
    set:'park',cast:['poppy','hipi','buddy','mimi'],mood:'play',sound:'chime',action:'celebrate',table:true,
    shots:['wide','detail','pair','action','reverse','speaker'],
    lines:[
      ['poppy',"I brought pears. And I drew a postcard for tomorrow. May I show you my address?"],
      ['mimi',"A striped roof, a little bridge, and a yellow boot. I could find you all by myself."],
      ['buddy',"Hang on. This card has a purple nose, a red shirt and two crumbs."],
      ['hipi',"That's a very odd house. Does it have ears?"],
      ['poppy',"It does. This one goes to you. Thank you for helping my new house feel like home."],
      ['hipi',"Special delivery received. Oh dear. Now the address has three crumbs."]
    ]
  }
];

function prop({scene, t, u, beat, beatU, C, W}){
  const {p,e,g,line}=C, {r}=W, ink='#614858', blue='#72aebf', paper='#fff0c8';
  const b=beat+beatU, wave=Math.sin(t*2.8);
  const clamp=v=>Math.min(1,Math.max(0,v));
  const ease=v=>{v=clamp(v);return v*v*(3-2*v);};
  const symbol=(x,y,scale,art)=>g('translate('+x+' '+y+') scale('+scale+')',art);
  const bloom=line('M0 22Q3 8 0 -5','#659066',3)+p('M0 12Q-11 11 -14 3Q-3 3 0 12Z','#7eb581')+
    Array.from({length:7},(_,i)=>g('rotate('+i*360/7+' 0 -6)',e(0,-12,4.2,7,'#ffd363','#bf8c42',.7))).join('')+e(0,-6,4.5,4.5,'#a87246');
  const door=r(-15,-23,31,46,blue,ink,2,7)+r(-10,-18,20,18,'#add3d7','#688fa5',1,2)+e(8,10,1.9,1.9,ink);
  const boot=p('M-12 -10L4 -12L5 4Q9 8 18 8Q25 10 24 17L-12 19Q-16 17 -14 11Z','#f3c462',ink,2)+p('M-14 15Q4 18 24 13L24 18L-13 21Z','#a67aa3',ink,1.4)+e(-6,-3,2.6,2.8,'#a477a3')+e(0,9,2.4,2.3,'#a477a3');
  const shop=r(-18,-4,36,27,'#edbf8e',ink,1.8,1)+r(-11,0,9,14,'#99cbd1',ink,1)+r(5,-1,10,24,'#a4809a',ink,1.2)+p('M-20 -3L-15 -18H14L21 -3Z','#fdf0d4',ink,2)+p('M-15 -17H-9L-11 -3H-19Z M-3 -17H3L5 -3H-4Z M10 -17H14L20 -3H14Z','#dc786c');
  const bridge=p('M-23 12Q0 -8 23 12L22 18Q0 1 -22 19Z','#d7a476',ink,2)+line('M-19 8v-14m18 4v-9m20 18v-13',ink,2.7)+line('M-19 -5Q0 -19 19 -6','#a67c5c',3.4)+e(0,6,3,1.6,'#a17250');
  const address=symbol(9,2,1.1,door)+symbol(40,9,.78,bloom);
  const face=e(0,0,21,16,'#c8b3d8',ink,1.6)+e(12,-3,2,2,'#624463')+p('M-17 18Q-11 10 0 13Q14 10 21 27H-19Z','#ec716f',ink,1.2);
  const route=(level)=>symbol(-55,1,.75,shop)+(level>1?symbol(-16,0,.76,bridge):'')+(level>2?symbol(27,4,.69,boot)+symbol(27,-9,.48,bloom):'')+
    (level>1?line('M-39 22q8 6 16 0','#be9369',2):'')+(level>2?line('M-3 22q9 6 16 -2','#be9369',2):'');
  const card=(art)=>r(-77,-43,156,92,'#d6ad83',ink,2.4,6)+r(-79,-47,156,91,paper,ink,2.6,6)+
    r(51,-39,18,16,'#e6a0a8','#a87880',1,2)+e(60,-31,4,4,'#fff1c4')+line('M-66 31l11 -1m7 -1l8 -1','#d3a982',1.5)+art;
  const sprig=symbol(31,-29,1,bloom)+symbol(31,0,1.16,boot);
  const bag=p('M-63 35V3Q-63 -8 -50 -8H42Q54 -7 55 7V51Q54 63 39 64H-49Q-64 63 -63 51Z','#b7835c',ink,3)+p('M-63 -5Q-56 -15 -45 -14H38Q50 -14 58 -4L53 19Q-3 34 -59 22Z','#dfa778',ink,2.8)+r(-9,20,18,12,'#f1c578',ink,1.7,3);
  if(scene===0)return symbol(0,12,1,bag)+g('translate(2 '+(18-43*ease(b/2)+3*wave)+') rotate('+(-7+3*wave)+')',card(address));
  if(scene===1)return g('translate(-67 0) rotate(-7)',symbol(0,0,.78,card(address)))+g('translate(65 6) rotate(5)',symbol(0,0,.8,card(address)))+g('translate('+(-62+122*ease((b-1)/2))+' 65)',p('M-8 0l8 -11l8 11Z','#b87866'));
  if(scene===2){
    const x=-113+280*ease((b-.8)/2);
    return symbol(40,13,2.05,shop)+g('translate('+x+' 41) scale(.49)',W.items.bike)+symbol(-77,-38,.61,card(route(1)));
  }
  if(scene===3){
    const printX=-95+195*ease((b-1)/4);
    return symbol(0,21,3.75,bridge)+e(printX,13+5*Math.abs(wave),6,3.5,'#725e66')+symbol(-73,-43,.54,card(route(2)));
  }
  if(scene===4)return symbol(-70,-4,1.9,door)+symbol(69,-3,1.9,door)+symbol(-112,37,.96,bloom)+symbol(54,51,1.05,sprig)+
    (b>4?g('translate(105 28) rotate('+wave*9+')',line('M0 -9l3 -8m3 14l10 -3','#e1a750',2.7)):'');
  if(scene===5){
    const sections=b<1?0:b<2.5?1:b<3.4?2:3;
    const pencilX=-68+113*clamp((b-.6)/3.8);
    return g('translate(0 3) scale(1.30)',card(sections?route(sections):''))+g('translate('+pencilX+' '+(-8+wave*5)+') rotate(28)',p('M0 0L-3 -10V-52H4V-10Z','#e4a865',ink,1.5)+p('M0 0L-2 -5H2Z',ink));
  }
  if(scene===6)return symbol(37,-17,2,door)+symbol(63,44,.86,sprig)+g('translate('+(-75+84*ease(b/2))+' '+(14-15*ease(b/2)+3*wave)+') rotate(-5) scale(.82)',card(b<2?route(3):symbol(-13,0,1.06,face)+symbol(20,3,.8,bloom)));
  const pear=p('M0 -16Q-6 -17 -7 -6Q-10 0 -14 4Q-23 23 0 25Q20 23 14 8Q10 1 8 -6Q8 -15 0 -16Z','#becd72',ink,1.7)+line('M0 -16l4 -9','#8d7554',2.4);
  return symbol(-75,32,1,pear)+symbol(-111,42,.8,pear)+g('translate(38 5) rotate('+(-6+2*wave)+')',card(symbol(-16,-3,1.2,face)+e(19,20,2.5,2,'#cf945b')+e(28,14,2.3,1.8,'#cf945b')+(b>5?e(36,23,2.4,2,'#cf945b'):'')));
}

module.exports={title,slug:'the-postcard-that-came-home',logline:"A picture address sends Hipi's picnic invitation in a circle. Buddy needs a clue that only Poppy's new doorstep can give him.",color:'#ad6857',scenes,prop};
