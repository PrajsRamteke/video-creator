// The visible striker, bell shell and ribbon are separate moving parts.
const scenes = [
  {
    set:'park', cast:['ziggy','hipi','gina'], mood:'play', sound:'bell', action:'test',
    shots:['detail','speaker','pair','action','reverse','detail'],
    lines:[
      ['ziggy','Welcome to the slowest race in the park. The bell starts everyone walking. Ready?'],
      ['hipi','I have practiced walking extremely slowly. Yesterday a snail nearly asked me to hurry.'],
      ['ziggy','One, two, three! Oh. That was supposed to sound much bigger.'],
      ['gina','I heard a little tick. The little tick sounded rather surprised too.'],
      ['hipi','My foot already started. Shall I ask it to come back?'],
      ['ziggy','Come back, foot. My shiny bell has lost its voice.']]
  },{
    set:'park', cast:['gina','ziggy','buddy'], mood:'wonder', sound:'cloth', action:'inspect',
    shots:['wide','detail','speaker','pair','action','detail'],
    lines:[
      ['buddy','It was singing when we walked here. I remember because both my ears went up.'],
      ['ziggy','I polished the blue bicycle, tied on a racing ribbon, and parked by this bench.'],
      ['gina','Something pink is peeping out. Down underneath the shiny round bit.'],
      ['buddy','Perhaps the bell used up all its rings on the way here!'],
      ['ziggy','Then I could give it one of mine. Ding! No, that was definitely my mouth.'],
      ['gina','Can we hear the real one again, very close?']]
  },{
    set:'park', cast:['hipi','ziggy','gina'], mood:'hush', sound:'tap', action:'listen',
    shots:['pair','action','detail','speaker','detail','reverse'],
    lines:[
      ['hipi','Maybe the park is too noisy. Everybody hold your loudest thought inside your head.'],
      ['ziggy','My loudest thought is a trumpet. I have put a pillow on it.'],
      ['gina','The birds stopped. The leaves are quiet. Try your thumb on the lever now.'],
      ['ziggy','Tick. I can feel something move under my thumb. Can you see it?'],
      ['hipi','The little hammer jumps across and hits the bell. Our ears work. The hammer works.'],
      ['gina','So what happens just after the hammer hits?']]
  },{
    set:'neighborhood', cast:['hipi','ziggy','gina'], mood:'play', sound:'tap', action:'test', table:true,
    shots:['wide','detail','action','speaker','detail','pair'],
    lines:[
      ['hipi','My kitchen spoon and this metal bowl have agreed to help. I asked the spoon first.'],
      ['ziggy','One gentle tap on the side. Hear that sound trailing away behind the tap?'],
      ['gina','Look at the rice grain on the rim. It danced when you tapped.'],
      ['hipi','Little grain, I did not know you had dancing lessons.'],
      ['gina','Put a finger against the bowl. Now give it the same tap again.'],
      ['ziggy','A short clunk. And our little dancer hardly moved. Holding the bowl changed its sound.']]
  },{
    set:'neighborhood', cast:['ziggy','gina','hipi'], mood:'wonder', sound:'cloth', action:'inspect',
    shots:['detail','speaker','pair','detail','action','reverse'],
    lines:[
      ['ziggy','I put my ear close. Hipi put his ear close. We nearly bumped ears.'],
      ['hipi','Gina, you were looking underneath earlier. What could you see from there?'],
      ['gina','A pink tail from your ribbon. It is tucked right against the metal.'],
      ['ziggy','Oh. I talked right over you when you first tried to show me.'],
      ['gina','You can listen now. Keep the knot where it is and lift just this end.'],
      ['hipi','One change at a time. My ears are ready this time too.']]
  },{
    set:'neighborhood', cast:['gina','ziggy','buddy'], mood:'rush', sound:'bell', action:'test',
    shots:['detail','action','speaker','detail','reverse','pair'],
    lines:[
      ['gina','Tail resting on the bell. Try it once. Now I lift the tail clear.'],
      ['ziggy','Same thumb. Same little push. Ding! My bell was under a pink blanket!'],
      ['buddy','My ears just stood up. Try putting the blanket back for a moment.'],
      ['ziggy','Tick again. Lift the ribbon and it sings. Gina, you found its voice.'],
      ['gina','The metal needs room to wiggle after the little hammer hits it.'],
      ['buddy','A wiggling bell and two wiggling ears. A very successful meeting.']]
  },{
    set:'park', cast:['ziggy','gina','buddy'], mood:'warm', sound:'cloth', action:'build',
    shots:['wide','pair','detail','action','reverse','speaker'],
    lines:[
      ['ziggy','I want my ribbon to cheer for the race. Where can it wave without hugging the bell?'],
      ['buddy','Across my nose? No. I sneeze surprisingly fast for a slow race.'],
      ['gina','Tie it to the basket handle. Keep both ends short, up here by the rim.'],
      ['ziggy','There. The wheels are clear and the bell has space. Give the basket a gentle wiggle.'],
      ['buddy','The ribbon waves at me. I wave back. That seems very polite.'],
      ['ziggy','Gina, will you start the race? You heard the smallest part of the story.']]
  },{
    set:'park', cast:['gina','ziggy','hipi','buddy'], mood:'warm', sound:'bell', action:'celebrate',
    shots:['wide','detail','action','reverse','speaker','pair'],
    lines:[
      ['gina','Ready at the daisy. Walk to the bench when you hear the ring.'],
      ['hipi','Both feet are waiting. They have been discussing the rules very carefully.'],
      ['gina','Listen. Ding!'],
      ['buddy','There goes Ziggy, taking a step so slowly that his shadow is waiting for him.'],
      ['ziggy','And there goes Hipi, moving one whole toe. I think we may be here until lunch.'],
      ['hipi','Then I shall declare the picnic basket our finish line. Hear that? My tummy has a voice too.']]
  }
];

function prop({scene,t,beat,beatU,C,W}) {
  const {p,e,g,line,repeat}=C, ink='#533f48', gold='#efbd5f', teal='#558f94';
  const smooth=x=>Math.max(0,Math.min(1,x))**2*(3-2*Math.max(0,Math.min(1,x)));
  const prog=(n)=>smooth(beat-n+beatU);
  const flick=Math.max(0,Math.sin(t*4.6))**7;
  if(scene===3){
    const touch=prog(4), jump=Math.abs(Math.sin(t*8))*(1-touch)*8;
    const spoon=g('rotate('+(-12-17*flick)+' -46 -12)',line('M-138 -51L-57 -19','#735e5d',7)+e(-44,-15,17,7,'#bec8c7',ink,2));
    const paw=g('translate('+(43-32*touch)+' '+(-30+35*touch)+')',p('M95 -64L56 -25Q43 -23 36 -8Q35 0 42 0Q49 -1 54 -6L64 -12Q83 -15 112 -38Z','#c9b4db','#554362',2.5));
    return e(0,69,79,6,'#5b455a26')+p('M-66 -5Q-59 49 -19 61Q6 70 27 60Q60 49 66 -5Z','#9db9bf',ink,3)+e(0,-5,66,13,'#d4e1dc',ink,3)+e(0,-5,54,8,'#b3c6c7')+line('M-37 27q9 15 24 19','#d8e3db',3)+e(24,-13-jump,4.2,2.6,'#fff0c0','#9c855e',1)+spoon+(beat>=4?paw:'');
  }
  const reveal=scene<5?0:scene===5?(beat<2?prog(0):beat<3?1:beat<4?1-Math.sin(beatU*Math.PI):1):1;
  const relocated=scene>5?(scene===6?prog(2):1):0;
  const phase=t*21, wiggle=flick*(.45+2.3*reveal)*Math.sin(phase);
  const shifted=scene===0?8*Math.sin(t*.7)*(1-prog(2)):0;
  const brass=g('translate('+wiggle+' 0)',p('M-52 5Q-49 -42 -5 -46Q40 -46 50 2L50 9Q9 24 -51 14Z',gold,ink,3.6)+e(-2,8,52,9,'#d49b4c',ink,2.4)+line('M-34 -15Q-22 -33 1 -34','#ffdd8d',5)+e(-2,-46,6,4,'#877766',ink,2));
  let end=scene>=5?30*reveal:0;
  const ribbon=g('translate('+(-116*relocated)+' '+(26*relocated-end)+') rotate('+(-9+6*Math.sin(t*2.6))+' 63 -21)',p('M57 -22Q40 -46 31 -35Q20 -20 51 -20Q31 -15 25 0L37 -5L42 3L59 -15Q80 -2 92 9L90 -1L101 -2Z','#ed87a0',ink,2.2)+p('M63 -19Q82 -39 92 -28Q100 -14 68 -15Z','#faafbb',ink,2.1)+e(62,-19,7,6,'#dd7694',ink,2));
  const ringing=(scene===5&&reveal>.55)||(scene>=6&&beat>=2);
  const waves=ringing?g('translate(-15 0)',repeat(3,i=>p('M'+(-53-i*12)+' -42q-10 13 -8 26','none','#efc360',2.4).replace('/>',' opacity="'+(.25+.7*Math.abs(Math.sin(t*3-i*.6)))+'"/>'))):'';
  const lever=g('rotate('+(-15*flick)+' -41 16)',p('M-45 12L-89 -7Q-96 -9 -98 -1L-95 2L-48 23Z','#899b9c',ink,2.5)+e(-94,-3,7,5,'#44555c'));
  let bar=p('M-128 52Q-103 49 -91 32L-71 14Q-58 3 -39 8L104 28L112 37L-36 19Q-51 16 -59 23L-82 46Q-96 60 -125 62Z','#b9cccc',ink,3.2)+g('rotate(8 102 33)',W.r(69,18,70,23,teal,ink,2.6,9)+repeat(5,i=>line('M'+(82+9*i)+' 22v14','#7bb8af',1.7)));
  if(scene>=6)bar+=line('M-105 32Q-99 -7 -79 -5Q-62 -4 -63 36',ink,5.8)+line('M-105 32Q-99 -7 -79 -5Q-62 -4 -63 36','#d7a267',3)+p('M-112 27L-58 34L-65 65L-100 67Z','#d59f60',ink,2)+line('M-104 43l42 2m-39 8l37 1m-28 -18l4 25m10 -24l1 24','#f1c58b',2);
  return g('translate('+shifted+' 0)',e(0,73,126,5,'#62526020')+bar+lever+brass+ribbon+waves);
}
module.exports={title:'The Bell That Lost Its Voice',slug:'the-bell-that-lost-its-voice',logline:'A silent bicycle bell gives soft-spoken Gina a chance to start the slowest race in the park.',color:'#317e86',scenes,prop};
