// The finish line moves faster than the contestants in a deliberately slow race.
const scenes=[
 {chapter:'The fastest picnic',set:'park',cast:['ziggy','hipi','gina'],action:'walk',mood:'rush',sound:'wood',table:false,laugh:[2],
  shots:['detail','wide','action','pair','speaker','reverse'],lines:[
   ['ziggy',"Ready, steady, picnic! I outran my napkin!"],
   ['hipi',"I came slowly. I found a blue feather, a striped pebble, and somebody's flying napkin."],
   ['gina',"Ziggy, you've arrived before your own lunch. The basket's at the gate."],
   ['ziggy',"Again? I'd like to see that pebble. Everything looks stripy when I'm running."],
   ['hipi',"Want to try my sport? You have to get there last."],
   ['gina',"Splendid. The first official park slow race starts as soon as lunch catches up."]]},
 {chapter:'Rules for going nowhere',set:'park',cast:['hipi','ziggy','gina','buddy'],action:'build',mood:'play',sound:'paper',table:false,laugh:[3],
  shots:['wide','detail','pair','speaker','action','reverse'],lines:[
   ['gina',"Start at the blue feather. Finish at the red ribbon. Last one across wins."],
   ['buddy',"I've been standing here for ages. Did I win?"],
   ['hipi',"There's one rule. Your feet must keep moving toward the finish."],
   ['buddy',"Oh. My stomach was moving toward it. My feet hadn't heard."],
   ['ziggy',"Here's the basket. I ran all the way back and hardly noticed my legs."],
   ['gina',"Set it down, racing zebra. Today you'll have plenty of time to meet them."]]},
 {chapter:'A knee in the lead',set:'park',cast:['ziggy','hipi','buddy'],action:'walk',mood:'play',sound:'wood',table:false,laugh:[1,4],
  shots:['action','speaker','detail','pair','reverse','wide'],lines:[
   ['ziggy',"My knee went ahead without me. Left knee! Come back and wait for the rest of me."],
   ['buddy',"Mine will wait. I'm taking one step per sandwich. Has anybody brought forty sandwiches?"],
   ['hipi',"Try putting your heel down first. Then lower the rest like a drawbridge."],
   ['ziggy',"Heel. Bridge. Heel. Bridge. I'm doing it!"],
   ['buddy',"Beautiful. A woodlouse just overtook you on the inside."],
   ['hipi',"Let it pass. Little fellow might be late for his faster picnic."]]},
 {chapter:'The finish line wins',set:'park',cast:['gina','hipi','ziggy'],action:'test',mood:'rush',sound:'wind',table:false,laugh:[2],
  shots:['detail','action','speaker','pair','reverse','detail'],lines:[
   ['gina',"Keep going! The finish line is coming closer. Wait. Why is it coming closer?"],
   ['hipi',"That breeze lifted the ribbon off the grass. Look out, knees!"],
   ['ziggy',"The finish line just crossed all three of us. Shall I give it a medal?"],
   ['gina',"We'll hold the ends down with our picnic things. One basket and one striped stone."],
   ['hipi',"Starting again feels unfair. You worked hard slowing down."],
   ['ziggy',"Restart me right here. My left knee is having the time of its life."]]},
 {chapter:'A speck with horns',set:'park',cast:['buddy','hipi','ziggy'],action:'inspect',mood:'hush',sound:'cloth',table:false,laugh:[4],
  shots:['detail','speaker','pair','reverse','action','detail'],lines:[
   ['buddy',"A moving speck on our stone! Are specks allowed to enter?"],
   ['hipi',"That's a snail. Its little feelers came out, and now it's heading for that leaf."],
   ['ziggy',"I'd have raced past. Look at the curl on its shell."],
   ['buddy',"The leafy bit is on the far side of our race. Shall I move the snail?"],
   ['hipi',"Let's move the race. I don't like anyone picking me up halfway through lunch."],
   ['ziggy',"Me neither. Especially if they pick up lunch and leave me behind."]]},
 {chapter:'Mind the bend',set:'park',cast:['gina','ziggy','hipi'],action:'build',mood:'wonder',sound:'wood',table:false,laugh:[2],
  shots:['wide','detail','action','speaker','reverse','pair'],lines:[
   ['gina',"Two pinecones make a bend. Around the cones we go. The snail gets its own lane."],
   ['ziggy',"I could stand here and watch those feelers till teatime. Am I losing?"],
   ['hipi',"Possibly. In this race losing means winning. I may need a smaller rule book."],
   ['gina',"Look in the grass by your feet. Something was there all along."],
   ['ziggy',"Another striped pebble! A stripe around its middle like a very tight belt."],
   ['hipi',"Keep that one. You'll know exactly where to find the slow lane tomorrow."]]},
 {chapter:'The longest little step',set:'park',cast:['buddy','ziggy','hipi','gina'],action:'walk',mood:'play',sound:'tap',table:false,laugh:[2,5],
  shots:['action','detail','pair','speaker','reverse','wide'],lines:[
   ['buddy',"I'm at the ribbon. Lunch smells lovely from this side. I've lost spectacularly."],
   ['ziggy',"One more step for me. I want to stay out here with the snail."],
   ['hipi',"Then finish and come back. They let you visit the grass even when you're off duty."],
   ['ziggy',"Over! And there's Hipi, one whole drawbridge step behind me."],
   ['gina',"Hipi wins the slow race! Ziggy, do you know how long you took?"],
   ['ziggy',"One feather, two pebbles, a woodlouse and a whole snail. My longest little step ever."]]},
 {chapter:'A champion lunch',set:'park',cast:['hipi','gina','ziggy','buddy'],action:'celebrate',mood:'warm',sound:'chime',table:true,laugh:[3,5],
  shots:['wide','speaker','detail','pair','reverse','action'],lines:[
   ['gina',"The winner gets the red ribbon. Here you go, Hipi. Careful, the wind likes wearing it too."],
   ['hipi',"I'll tie it around the basket. Tomorrow nobody races off without lunch."],
   ['ziggy',"Look at the snail. It reached the leaf! See that bite?"],
   ['buddy',"A very small sandwich with no bread. An adventurous choice."],
   ['gina',"Anybody for the quick race home after picnic?"],
   ['ziggy',"Maybe halfway. There's a woodlouse I owe a rematch."]]}
];

function shapeKit(C,W){
 const {p,e,g,line}=C,{r}=W,ink='#665962';
 const at=(x,y,s,art)=>g('translate('+x+' '+y+') scale('+s+')',art);
 const feather=p('M-17 16Q-29 -6 -7 -25Q10 -37 23 -37Q20 -12 5 4Q-6 16 -17 16Z','#86bec9','#5d8490',1.8)+line('M-21 25Q-7 4 15 -25','#526e83',1.8)+line('M-6 6l-4 -9m15 -3l6 -2','#bde0dc',1.3);
 const rock=p('M-22 10Q-19 -1 -7 -9Q4 -17 17 -7Q25 -2 24 8Q11 18 -22 10Z','#b4b1b6',ink,1.7)+p('M-9 10Q-4 1 5 -12Q8 -13 11 -10Q3 0 -1 13Z','#e3d6be');
 const cone=p('M-14 15Q-22 5 -12 -7Q-9 -19 1 -26Q10 -19 13 -9Q27 10 15 17Q2 24 -14 15Z','#bb875e','#795e53',2)+line('M-11 7l9 5l9 -5m-14 -8l8 4l9 -5m-11 -8l6 4','#dfb078',1.8);
 const leaf=p('M-24 8Q-8 -17 24 -12Q12 12 -13 15Z','#9ac374','#638567',1.8)+line('M-26 17L14 -6','#638567',1.4);
 const snail=(time,bite=false)=>{let v=Math.sin(time*2.2);return g('translate(0 '+(.8*v)+')',
   p('M-24 8Q-16 6 -10 4Q6 5 16 1Q23 -4 24 -12Q29 -20 34 -13Q39 -7 34 -1Q29 7 17 9Q-10 17 -26 12Z','#bcbd88','#788363',1.6)+line('M27 -13l-1 -9m6 9l4 -9','#788363',1.8)+e(26,-23,1.7,1.8,'#514c52')+e(36,-23,1.7,1.8,'#514c52')+e(-1,-5,14,14,'#d8a375','#986f57',2)+p('M7 0Q-2 6 -9 -1Q-15 -11 -3 -15Q4 -18 8 -10Q11 -3 5 -3Q0 0 -2 -5','none','#ad7c61',1.6));};
 const basket=W.tr(-51,-45,.52,W.items.basket);
 const boot=(color,side=1)=>g('scale('+side+' 1)',p('M-10 -18h20l1 16q2 4 11 5q12 0 15 8q1 8 -11 9h-30q-11 -1 -11 -9Z',color,ink,2.2)+p('M-14 13q21 4 49 0l-2 7h-43Z','#f1d8ac',ink,1.6)+line('M8 -2l7 -4m-4 7l7 -4','#fff0cd',2.3));
 const ribbon=(t,len=103)=>p('M-'+len+' 3Q-57 '+(-15+3*Math.sin(t))+' -1 -2Q54 17 '+len+' 0l-1 13q-52 18 -103 -2q-53 -14 -'+(len-1)+' 6Z','#db7377','#a25863',1.8);
 return {at,feather,rock,cone,leaf,snail,basket,boot,ribbon};
}
function accessory({name,scene,C,W}){
 if(scene<1||scene>=7||!['hipi','ziggy','buddy'].includes(name))return '';
 const {p,line}=C,{r}=W;
 const stripes={hipi:1,buddy:2,ziggy:3}[name];
 return r(88,208,44,36,'#f8e5b9','#a38a79',1.7,4)+Array.from({length:stripes},(_,k)=>line('M'+(108+(k-(stripes-1)/2)*8)+' 216v18','#a36768',4)).join('')+p('M91 212l4 -2m32 1l3 1','none','#b2a086',1.6);
}
function prop({scene,t,beat,beatU,C,W}){
 const {p,e,line,g}=C,{r}=W,{at,feather,rock,cone,leaf,snail,basket,boot,ribbon}=shapeKit(C,W),b=beat+beatU;
 const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x);},wave=Math.sin(t*2.1);
 const grass=line('M-135 59Q-52 53 0 57Q82 63 134 52','#98ad75',3.6)+[-107,-40,53,99].map((x,k)=>at(x,58+k%2*2,1,p('M-5 1q-7 -10 -3 -11l7 7l3 -13l2 12l5 -5l-2 10Z','#9bb578'))).join('');
 const napkin=p('M-31 -8Q-9 -23 10 -12L32 -19L26 10Q1 20 -13 11L-37 19Z','#faeacb','#b08b84',1.8)+line('M-26 -4q20 -12 38 -3m-42 18q17 -9 28 -1','#d48885',2.3);
 if(scene===0)return grass+at(-86,36,.77,feather)+at(-38,47,.8,rock)+g('translate('+(-105+183*ease(b/2.4))+' '+(-35+11*wave)+') rotate('+wave*14+')',napkin);
 if(scene===1)return grass+at(-117,37,.70,feather)+at(92,41,.47,ribbon(t,60))+g('translate('+(-36+71*ease((b-3.25)/1.25))+' 8) scale(.79)',basket)+at(91,55,.5,rock);
 if(scene===2){
  const advance=29*ease(b/5.8),phase=t*1.8;
  const legs=at(-59+advance,37-10*Math.max(0,Math.sin(phase)),.9,g('rotate('+(9*Math.cos(phase))+')',boot('#7399c7')))+at(-2+advance,38-9*Math.max(0,-Math.sin(phase)),.86,g('rotate('+(-8*Math.cos(phase))+')',boot('#8daac9')));
  const bug=g('translate('+(-102+204*ease(b/5))+' 55)',e(0,-2,8,4,'#778681','#61706c',1)+line('M-5 1l-1 3m5 -3l-1 3m5 -4l-1 3','#52665e',1));
  return grass+legs+bug;
 }
 if(scene===3){
  const fly=ease((b-.3)/1.2)*(1-ease((b-2.75)/.75));
  return grass+g('translate('+(-93*fly)+' '+(29-55*fly+6*wave*fly)+') rotate('+(-23*fly)+')',ribbon(t,108))+at(-120,37,.66*ease((b-2.7)/.9),basket)+at(113,32,.89*ease((b-2.7)/.9),rock)+at(-42,33,.6,boot('#85a5c6'));
 }
 if(scene===4)return grass+at(-63,26,1.8,rock)+at(-85+99*ease(b/6),7+18*ease(b/6),.77,snail(t))+at(89,36,1.1,leaf)+at(64,55,.44,ribbon(t,99));
 if(scene===5)return grass+at(-89,7,.8,cone)+at(-55,43,1,cone)+at(-35+43*ease(b/6),24,.65,snail(t))+at(48,20,.78,leaf)+at(95,53,.87,rock)+p('M-116 18q0 40 59 46q41 5 62 -5','none','#bb985f',2).replace('/>',' stroke-dasharray="5 6"/>');
 if(scene===6){
  const a=-119+170*ease(b/3),h=-111+157*ease((b-1.5)/3.2);
  return grass+g('translate(44 11) rotate(88) scale(.57)',ribbon(t,66))+at(a,13,.58,boot('#7ea0c5'))+at(h,53,.59,boot('#ba91ad'))+at(105,5,.53,snail(t))+at(130,0,.39,leaf);
 }
 const knot=p('M-1 1Q-38 -29 -40 -10Q-40 5 -8 8Q-37 13 -35 23Q-10 19 0 7Q20 28 31 22Q26 11 9 6Q39 5 34 -13Q30 -25 0 1Z','#da777c','#ac626b',1.8);
 return at(7,0,1.25,basket)+g('translate(9 14) rotate('+wave*3+')',knot)+at(-93,54,.76,snail(t))+at(-53,53,.75,leaf)+at(105,63,.7,rock)+at(101,30,.65,feather);
}
module.exports={title:'Ready, Steady… Slow!',slug:'ready-steady-slow',color:'#698e77',logline:"Ziggy tries a race where arriving last wins. A runaway finish line and a snail on its lunch break make slowing down surprisingly tricky.",scenes,prop,accessory};
