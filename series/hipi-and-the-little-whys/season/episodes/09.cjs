const scenes=[
  {
    set:'living-room',cast:['rocky','gina','hipi'],mood:'rush',sound:'paper',action:'build',table:true,
    shots:['detail','speaker','action','pair','detail','wide'],
    lines:[
      ['rocky','Help! There is a crocodile in my sandwich basket! Oh. Just the corner of a book.'],
      ['gina','A blue book, three cushion covers and one long string of flags. All present.'],
      ['hipi','Where do we put them before Ellie gets there for her very first story hour?'],
      ['gina','At her reading tree. I drew the way yesterday when we walked there together.'],
      ['rocky','A map made by the only giraffe who can see over the hedge. Excellent.'],
      ['hipi','A surprise in a basket. My favorite sort of geography.']]
  },{
    set:'neighborhood',cast:['gina','rocky','hipi'],mood:'wonder',sound:'paper',action:'walk',
    shots:['wide','detail','pair','action','reverse','speaker'],
    lines:[
      ['gina','Start at the red mailbox. Find its little picture on my paper. There it is.'],
      ['rocky','I can carry the map. You carry the flags, and Hipi can be in charge of crocodiles.'],
      ['hipi','The book crocodile promises to stay in its basket until story hour.'],
      ['rocky','This wiggly line must be the water. My finger goes along the path beside it.'],
      ['gina','And then we find the little hump. That is the bridge.'],
      ['hipi','Here comes the wind. Hold the corners. Whoops! I caught one with my nose.']]
  },{
    set:'town',cast:['rocky','hipi','gina'],mood:'rush',sound:'wind',action:'walk',
    shots:['action','detail','speaker','wide','reverse','detail'],
    lines:[
      ['rocky','My finger went this way. But the only thing ahead is a shop window.'],
      ['hipi','Perhaps it is a reading tree that sells buns. A very talented tree.'],
      ['gina','There was no shop between the mailbox and the bridge yesterday.'],
      ['rocky','I kept the picture right in front of me after the gust. I thought I followed it exactly.'],
      ['gina','Maybe my little bumps and wiggles are too hard to read.'],
      ['hipi','Before we give up on your map, let us find something we all recognize.']]
  },{
    set:'park',cast:['hipi','rocky','gina'],mood:'hush',sound:'water',action:'inspect',
    shots:['wide','speaker','detail','pair','reverse','detail'],
    lines:[
      ['hipi','Back to the mailbox, then toward the sound of water. There is your bridge!'],
      ['rocky','On the paper I can find one bridge. In the park I can find one bridge.'],
      ['gina','Stand here by the rail. The pink tree is across the water on our right.'],
      ['hipi','On the map the pink tree is on our left. Has a whole tree gone for a walk?'],
      ['rocky','The blue pond is behind us. On the paper it is ahead.'],
      ['gina','Two things the wrong way round. Perhaps the things are staying still.']]
  },{
    set:'park',cast:['gina','hipi','rocky'],mood:'wonder',sound:'paper',action:'test',
    shots:['detail','action','speaker','detail','reverse','pair'],
    lines:[
      ['gina','Keep your feet pointing over the bridge. I am turning just the paper. Watch the pink dot.'],
      ['hipi','A little turn. Now it points into my tummy. My tummy is not on this map.'],
      ['rocky','A little more. The pink tree on the paper is on our right too.'],
      ['gina','And the pond on the page is behind us now. Look up. There it is, behind us.'],
      ['hipi','Two matches! The whole park fits the drawing when we turn the drawing around.'],
      ['rocky','Your wiggles were right. I was carrying them upside down.']]
  },{
    set:'park',cast:['rocky','gina','hipi'],mood:'play',sound:'wood',action:'walk',
    shots:['action','wide','detail','speaker','pair','reverse'],
    lines:[
      ['rocky','Over the hump and toward the pink tree. This time the world and my finger agree.'],
      ['gina','The path splits at the stump. Which little line leads to a patch of shade?'],
      ['hipi','The line toward the bench. Wait. The basket feels lighter. Is the crocodile escaping?'],
      ['rocky','One cushion cover caught on the stump! Good thing the stump has a place on our map.'],
      ['gina','Let us put it back in. See that wide branch over the seat?'],
      ['hipi','Our reading tree. We can have the surprise ready before Ellie arrives.']]
  },{
    set:'park',cast:['gina','rocky','hipi','ellie'],mood:'warm',sound:'cloth',action:'build',
    shots:['wide','action','detail','speaker','pair','reverse'],
    lines:[
      ['rocky','Flags across the bench. Covers on the cushions. Our book crocodile can sit in the middle.'],
      ['ellie','I brought my story. Oh! Somebody has made my tree into a tiny library.'],
      ['hipi','It was a surprise. The map took us on a bun shop adventure first.'],
      ['gina','I worried that my picture was confusing. We turned it until two landmarks matched.'],
      ['ellie','That map got my reading friends here. Could we keep it for the next person?'],
      ['rocky','Yes. Tie it near the mailbox, facing the way a visitor will stand.']]
  },{
    set:'neighborhood',cast:['ellie','gina','hipi','rocky'],mood:'warm',sound:'chime',action:'celebrate',
    shots:['detail','pair','wide','speaker','reverse','action'],
    lines:[
      ['ellie','After story hour, there is one more page to put in the world. Your map.'],
      ['gina','I drew a big red dot at the mailbox. The next reader can put a finger there.'],
      ['rocky','And I tied the top and bottom corners. The wind has finished helping for today.'],
      ['hipi','Can I be the first visitor? Red dot. Bridge. Pink tree. Reading seat!'],
      ['ellie','You have found the beginning of a story without even opening a book.'],
      ['hipi','Splendid. Tomorrow I will draw the way from the reading seat to the buns.']]
  }
];

function prop({scene,t,beat,beatU,C,W}) {
  const {p,g,e,line,repeat}=C, ink='#594857', paper='#fff1cb',pink='#dfa0b2';
  const step=n=>Math.max(0,Math.min(1,beat+beatU-n));const smooth=x=>x*x*(3-2*x);
  function book(x,y,k=1){return g('translate('+x+' '+y+') rotate(-7) scale('+k+')',p('M-29 -18L0 -22L28 -15V19L0 14L-29 18Z','#609ab6',ink,2.4)+p('M-25 -15Q-15 -21 -1 -15Q10 -19 24 -11V14Q12 8 0 12Q-13 7 -26 14Z',paper,ink,1.2)+line('M0 -14v24','#bb9d80',1.2)+line('M-20 -7q7 -3 13 -1m14 2l12 3','#b69d83',1.3));}
  function basket(){return g('translate(-15 20) scale(.62)',g('translate(-94 -108)',W.items.basket))+book(9,8,.74)+p('M-57 30Q-17 45 34 23L29 59Q-3 74 -48 59Z','#d5a268',ink,2.4)+repeat(5,i=>line('M'+(-42+i*14)+' 39l4 18','#ae8258',2.1));}
  function tree(x,y,k){return g('translate('+x+' '+y+') scale('+k+')',line('M0 -1v12','#9e7757',3)+p('M-12 0Q-17 -10 -8 -12Q-7 -23 1 -18Q10 -22 12 -11Q22 -7 12 -1Q9 4 0 1Q-8 4 -12 0Z',pink,'#a97686',1.3));}
  function map(angle,location,mark=false){
    const trail='M-64 38Q-30 42 -19 20L0 0Q24 -9 38 -23Q57 -29 78 -38';
    const pointer=[[ -65,38],[-44,32],[-17,16],[0,0],[35,-21],[74,-36]][location]||[0,0];
    const paths=p('M-105 -52L-42 -61L25 -51L101 -59L105 53L36 60L-32 53L-101 60Z',paper,ink,2.6)+
      p('M-43 -59l11 112l67 6l-10 -110Z','#f5ddb0')+line('M-43 -57L-32 51M25 -48l10 105','#dbc397',1.3)+
      p('M-92 -29Q-46 -47 -20 -18Q0 0 29 9Q52 20 94 9','none','#88c4d5',8)+
      p(trail,'none','#bd916a',2.3).replace('/>',' stroke-dasharray="4 5"/>')+e(-48,22,17,7,'#88c4d5')+
      g('rotate(-38)',p('M-13 -2Q0 -10 13 -2L13 4Q0 -2 -13 4Z','#d9ac71','#926d4e',1.3))+
      tree(44,-18,.74)+g('translate(-69 39) scale(.16) translate(-100 -95)',W.items.mailbox)+
      g('translate(73 -32) scale(.14) translate(-90 -95)',W.items.bench)+e(26,-12,3.6,3.1,'#bc916b')+
      (mark?e(-63,37,6,6,'#e56965','#ab524e',1.4):'')+e(pointer[0],pointer[1],6,6,'none','#d98163',2);
    return g('rotate('+angle+')',paths);
  }
  if(scene===0){return basket()+g('translate(76 -16) rotate('+(-14+4*Math.sin(t*2))+') scale(.47)',map(0,0))+p('M-95 18Q-85 36 -56 36','none',ink,1.5)+repeat(3,i=>p('M'+(-93+i*11)+' '+(22+i*4)+'l8 1l-3 9Z',['#ef9c76','#e9c264','#81b6b5'][i]));}
  if(scene===1){const gust=step(5);return g('translate(0 '+(-11*Math.sin(gust*Math.PI))+') scale(.82)',map(180*smooth(gust),Math.min(2,Math.floor(beat/2))))+(beat>=5?line('M-138 -47q22 -11 36 -7m-47 13q21 -4 28 -3','#c2b99a',2):'');}
  if(scene===2){return g('translate(-42 1) scale(.70)',map(178+2*Math.sin(t),1))+g('translate(65 -18)',W.r(-19,-33,71,77,'#e8ba83',ink,2.2,5)+W.r(-12,-25,57,56,'#a4d0ce',ink,1.8,3)+e(16,14,16,7,'#dfac6a','#ac7d51',1.6)+line('M8 11l4 -4m5 3l3 -4','#f9df9c',1.9)+p('M-22 -33h78l5 12h-87Z','#df8d83',ink,2.1));}
  if(scene===3||scene===4){const angle=scene===3?180:180*(1-smooth(Math.min(1,(beat+beatU)/3)));
    return g('translate(-47 12) scale(.66)',map(angle,3))+g('translate(43 36) scale(.49) translate(-90 -90)',W.items.bridge)+tree(102,-13,1.22)+e(29,51,25,5,'#92c4cf')+
      (scene===4&&beat>=3?g('translate(105 -53)',p('M-10 0l6 6l15 -16','none','#639675',3.7)):'');}
  if(scene===5){const slide=smooth(step(3));return g('translate(-48 8) scale(.61)',map(0,beat<3?4:5))+g('translate(21 -8) scale(.56)',W.items.stump)+g('translate('+(83-73*slide)+' '+(12+37*slide)+') rotate('+(-17+20*slide)+')',W.r(-20,-17,40,34,'#dca3ae',ink,2,6)+p('M-15 -12l6 4m15 12l7 5','none','#edc6c5',1.6));}
  if(scene===6){return g('translate(-91 -56) scale(.92)',W.items.bench)+e(-36,31,21,6,'#e9c06d',ink,1.4)+e(32,31,21,6,pink,ink,1.4)+book(-2,24,.61)+line('M-83 -21q82 32 167 0','#8e735e',2.1)+repeat(7,i=>g('translate('+(-74+i*24)+' '+(-20+16*Math.sin(i*Math.PI/6))+') rotate('+3*Math.sin(t*2+i)+')',p('M0 0l14 2l-8 13Z',['#ef9c76','#e9c264','#81b6b5'][i%3],ink,1.1)));}
  return g('translate(-85 -40) scale(.62)',W.items.mailbox)+g('translate(35 4) scale(.72)',map(2*Math.sin(t)*(1-step(2)),beat<4?0:5,true))+g('translate(34 4) scale(.72)',[[-84,-52],[81,-50],[-80,52],[84,52]].slice(0,2+Math.floor(2*step(2))).map(([x,y])=>p('M'+x+' '+y+'l7 6l-3 2l-8 -7Z','#93ad9b',ink,1)).join(''));
}
module.exports={title:'The Upside-Down Map',slug:'the-upside-down-map',logline:'A runaway drawing sends a secret delivery toward a bun shop until Gina and her friends turn the park the right way round.',color:'#bd7752',scenes,prop};
