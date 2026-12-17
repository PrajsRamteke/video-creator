const scenes=[
  {
    set:'neighborhood',cast:['buddy','mimi','poppy'],action:'inspect',sound:'cloth',mood:'play',
    shots:['action','detail','speaker','pair','detail','reverse'],
    lines:[
      ['buddy','My scarf went out with six red stripes. It came back with two brown buttons!'],
      ['mimi','One button has legs. Lots and lots of very small, very crooked legs.'],
      ['poppy','Hold still, Buddy. Does either button crawl when your scarf is still?'],
      ['buddy','I can hold still from my nose all the way down to my knees.'],
      ['mimi','Your knees are doing a funny dance. The buttons only dance when you do.'],
      ['poppy','Let us spread your scarf out. I think you brought home two passengers.']]
  },{
    set:'living-room',cast:['poppy','mimi','buddy'],action:'inspect',sound:'cloth',mood:'wonder',table:true,
    shots:['wide','action','detail','speaker','reverse','detail'],
    lines:[
      ['mimi','Through this round glass I can see hooks. They look like tiny walking sticks.'],
      ['poppy','Each hook has caught a loop of your scarf. I can ease one loop away.'],
      ['buddy','There goes one passenger. Did I make the other one a little bit dizzy?'],
      ['poppy','It is a burr. Inside this dry, hooky coat there is a seed.'],
      ['mimi','A seed with a suitcase! Where is the little label that says where it lives?'],
      ['buddy','Maybe the label is still out on my walk.']]
  },{
    set:'kitchen',cast:['mimi','buddy','poppy'],action:'test',sound:'tap',mood:'play',table:true,
    shots:['detail','pair','action','detail','reverse','speaker'],
    lines:[
      ['mimi','I want to give it a ride on my shiny spoon. All aboard the spoon express!'],
      ['buddy','There it goes. A very short trip straight down to the tea towel.'],
      ['poppy','Try tipping the towel the same way you tipped the spoon. Watch the seed coat.'],
      ['mimi','It stays on! The spoon was smooth. The towel has soft loops for its hooks.'],
      ['buddy','My scarf is soft too. I was a bus and I never knew it.'],
      ['mimi','Best bus ever. Warm seats and a wagging tail.']]
  },{
    set:'town',cast:['buddy','mimi','poppy'],action:'walk',sound:'wood',mood:'wonder',
    shots:['wide','action','pair','detail','reverse','speaker'],
    lines:[
      ['poppy','Which way did your scarf go before it came home? Start with the last thing you remember.'],
      ['buddy','I sat on this bench. Before the bench I sniffed the bakery window.'],
      ['mimi','Any burrs growing on the bench? I see a leaf, a feather and a very old raisin.'],
      ['poppy','Nothing with hooks. What happened before you smelled the bread?'],
      ['buddy','My scarf slipped off beside the park path. I picked it up and shook it.'],
      ['mimi','Next stop, the place where our passengers climbed aboard!']]
  },{
    set:'park',cast:['poppy','buddy','mimi'],action:'inspect',sound:'wind',mood:'hush',
    shots:['wide','reverse','detail','speaker','pair','detail'],
    lines:[
      ['buddy','Here! My scarf landed against that tall brown plant. I remember the scratchy sound.'],
      ['poppy','Look underneath the leaves. These dry heads have the same hooks as our little passenger.'],
      ['mimi','The branch is waving in the wind. Can the wind blow the whole suitcase away?'],
      ['buddy','I see the leaves shaking. Those burrs are still hanging on.'],
      ['poppy','Now watch one brush against this spare bit of wool. Just one gentle brush.'],
      ['mimi','It changed rides! From the plant to the wool, without taking a single step.']]
  },{
    set:'park',cast:['mimi','poppy','buddy'],action:'test',sound:'cloth',mood:'play',
    shots:['detail','action','pair','reverse','speaker','detail'],
    lines:[
      ['mimi','I should carry it right back to its branch. What if it misses its old spot?'],
      ['poppy','Look under that plant. The ground there is crowded with stems. Look over here.'],
      ['buddy','A patch of soft earth, with sky above it and no big feet walking across.'],
      ['poppy','A ride can take a seed somewhere new. It might have room to grow there.'],
      ['mimi','Then coming loose can be part of the trip too. I thought coming loose was an accident.'],
      ['buddy','The spoon express was ahead of its time.']]
  },{
    set:'park',cast:['mimi','buddy','poppy'],action:'build',sound:'wood',mood:'warm',
    shots:['wide','detail','speaker','action','reverse','pair'],
    lines:[
      ['buddy','I would like to be the bus for the last little bit. Which stop, please?'],
      ['mimi','That patch by the crooked stone. The stone looks like a nose looking up.'],
      ['poppy','Ease the loops off the hooks. There. Leave the burr on the soft earth.'],
      ['buddy','Do we wait for the plant? I can keep my knees still this time.'],
      ['poppy','Growing takes time, and every seed has its own luck. We can look again another day.'],
      ['mimi','I can remember a stone with a nose. Especially a nose like that.']]
  },{
    set:'neighborhood',cast:['buddy','hipi','mimi','poppy'],action:'celebrate',sound:'chime',mood:'warm',
    shots:['wide','pair','detail','reverse','speaker','action'],
    lines:[
      ['hipi','Buddy, where did those fancy brown buttons go? I was going to ask who made your scarf.'],
      ['buddy','They got off at Crooked Nose. Two passengers, no luggage except themselves.'],
      ['mimi','See these hooks I drew? They caught the fuzzy loops until we helped them off.'],
      ['poppy','The plant made the seed coat. Buddy supplied the walk. Mimi found a good stop.'],
      ['hipi','Could the scarf give my biscuit a ride to the park tomorrow?'],
      ['buddy','The biscuit can take the lunch box. My scarf bus is closed for a wash!']]
  }
];

function prop({scene,t,beat,beatU,C,W}) {
  const {p,e,g,line,repeat}=C,ink='#584751', cream='#fff1c9';
  const progress=n=>Math.max(0,Math.min(1,beat+beatU-n));
  const ease=v=>v*v*(3-2*v);
  function burr(x,y,scale=1,angle=0){
    const hooks=repeat(15,i=>g('rotate('+(i*24)+')',p('M-1 -12Q-1 -21 2 -22Q6 -23 6 -18','none','#77603e',2.1)));
    return g('translate('+x+' '+y+') rotate('+angle+') scale('+scale+')',hooks+e(0,0,15,13,'#ac8952','#705c40',2)+e(-5,-4,5.8,3.5,'#d4ae72')+repeat(5,i=>e(-8+(i%3)*6,-2+Math.floor(i/3)*7,1.3,1.8,'#856b44')));
  }
  function scarf(x,y,angle=0){
    const fabric='M-114 -13Q-70 -32 -18 -12Q23 5 78 -16L101 8Q43 38 -12 20Q-64 -2 -106 20Z';
    const stripes=repeat(6,i=>line('M'+(-98+i*31)+' -36l17 82','#ffd49a',4.8));
    const fringe=repeat(7,i=>line('M'+(76+i*3.8)+' '+(-11+i*3.1)+'l11 7','#ae6265',1.9));
    return g('translate('+x+' '+y+') rotate('+angle+')','<defs><clipPath id="travel-scarf">'+p(fabric,'white')+'</clipPath></defs>'+fringe+p(fabric,'#de7d78',ink,2.5)+'<g clip-path="url(#travel-scarf)">'+stripes+'</g>');
  }
  function wool(x,y,z){return g('translate('+x+' '+y+') scale('+z+')',W.r(-41,-21,82,42,'#9fbda5',ink,2.1,5)+repeat(18,i=>p('M'+(-35+(i%9)*8)+' '+(-10+Math.floor(i/9)*15)+'q-2 -7 2 -7q7 2 0 9','none','#d3e1bd',1.4)));}
  function soil(){return p('M-143 62Q-107 39 -83 53Q-14 28 39 50Q83 41 135 62Q108 78 -18 75Q-106 76 -143 62Z','#bf946b','#876d58',2.3)+repeat(12,i=>line('M'+(-102+i*18)+' '+(58+(i%3)*3)+'l4 -2','#a17a57',1.6))+p('M63 59Q70 38 88 34Q103 21 113 29Q126 37 119 46L133 48Q137 60 120 62Z','#a9a1a0','#706876',2)+e(109,36,2.7,2,'#cec6b8');}
  if(scene===0) return g('rotate('+(Math.sin(t*7)*(1-progress(3))*5)+' 0 0)',scarf(0,0,-7)+burr(-17,-14,.7,t*3)+burr(37,3,.65,-12));
  if(scene===1){const lift=ease(progress(1));return scarf(-6,36,-4)+burr(37,24,.63)+burr(-21-42*lift,22-47*lift,.78+lift*.16)+g('translate('+(-11-46*lift)+' '+(-20-5*lift)+') rotate(-21)',line('M24 24l31 32','#8e6f59',12)+e(0,0,34,34,'#cce6dc55','#597e84',6)+p('M-24 -5q0 -17 16 -20','none','#f0faf0',2));}
  if(scene===2){const fall=ease(progress(1)),rise=ease(progress(2)),tilt=17*rise;return g('rotate('+tilt+' 32 41)',wool(28,42,1.56)+(beat>=2?burr(24,15,.75):''))+g('translate(-55 -34) rotate('+(fall*21)+' 0 0)',line('M-61 -12l66 8','#82949e',7)+e(21,0,25,9,'#c7d5d2',ink,2))+ (beat<2?burr(-34+58*fall,-46+61*fall,.75,fall*80):'');}
  if(scene===3){const step=ease(progress(3));return g('translate(-65 -17) scale(.66)',W.items.bench)+g('translate(-88 12) rotate(-8) scale(.6)',scarf(0,0))+p('M42 37q12 -27 26 -21q-7 25 -26 21Z','#9bb172',ink,1.7)+g('translate(91 25) rotate(-30)',p('M-12 14Q-10 -13 8 -19Q18 6 -12 14Z','#eacaa0',ink,1.8)+line('M-17 22L8 -15','#957f67',1.4))+e(74,41,4,3,'#8e7059')+g('translate('+(-41+116*step)+' 65)',burr(0,0,.58,Math.sin(t*2)*7));}
  if(scene===4){const rub=ease(progress(4));return g('rotate('+(3*Math.sin(t*2))+' -47 57)',line('M-52 65Q-49 12 -62 -44M-50 8l45 -38M-57 -26l-39 -14','#879259',5)+p('M-52 6Q-85 10 -97 -12Q-65 -18 -52 6Z','#9aa76e',ink,1.8)+p('M-32 -7Q-27 -30 -9 -33Q-9 -12 -32 -7Z','#a6b673',ink,1.8)+burr(-62,-48,.72)+burr(-96,-41,.64)+(rub<.6?burr(-8,-33,.75):''))+g('translate('+(81-72*Math.sin(rub*Math.PI*.76))+' '+(-7-22* Math.sin(rub*Math.PI*.76))+')',wool(0,0,.78)+(rub>=.6?burr(-18,-12,.73):''));}
  if(scene===5){return soil()+g('translate(-104 50)',repeat(5,i=>g('rotate('+(-25+i*13)+')',line('M0 0q-4 -17 0 -38','#86a66f',3))))+g('translate('+(-55+90*ease(progress(2)))+' -20) rotate('+Math.sin(t*2)*3+')',wool(0,0,.78)+burr(-12,-7,.77));}
  if(scene===6){const release=ease(progress(2));return soil()+g('translate(-40 -27) rotate(-10) scale(.72)',scarf(0,0))+burr(-34+44*release,-29+81*release,.69,release*78)+burr(-66+100*release,-26+83*release,.55,release*120);}
  return g('translate(9 -8) rotate(-4)',W.r(-103,-57,206,114,cream,'#9e7d63',2.5,6)+g('translate(-37 2) scale(1.25)',burr(0,0,1,Math.sin(t)*2))+line('M3 0q24 -20 47 -5m-8 -8l10 8l-12 7','#bf8c69',2.6)+g('translate(64 8) scale(.30)',soil()))+g('translate(0 53) scale(.66)',scarf(0,0));
}
module.exports={title:'The Seed With a Suitcase',slug:'the-seed-with-a-suitcase',logline:'Two mystery passengers hitch a ride on Buddy’s scarf, and Mimi must decide where to let them go.',color:'#7d8752',scenes,prop};
