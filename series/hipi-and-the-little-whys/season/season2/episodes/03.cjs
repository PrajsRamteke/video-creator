// A wind-up breakfast railway nearly leaves its cook behind.
const scenes=[
 {chapter:'Breakfast has wheels',set:'kitchen',cast:['buddy','hipi','mimi'],action:'celebrate',mood:'rush',sound:'bell',table:true,laugh:[1],
  shots:['detail','wide','speaker','action','pair','reverse'],lines:[
   ['buddy',"Attention, passengers! Breakfast is leaving the kitchen. Please keep your forks inside the station."],
   ['hipi',"My pancake whizzed past. Does breakfast usually have wheels?"],
   ['mimi',"I joined a clean tray to my wind-up train. Now I can serve everybody from one chair."],
   ['buddy',"I'm the announcer. This banana microphone has excellent reception."],
   ['hipi',"And poor brakes. There goes the train again!"],
   ['mimi',"Catch the tray, Hipi. Catch it before you butter the train."]]},
 {chapter:'One round passenger',set:'kitchen',cast:['hipi','mimi','kitty'],action:'test',mood:'play',sound:'wood',table:true,laugh:[1,5],
  shots:['pair','detail','speaker','reverse','action','wide'],lines:[
   ['kitty',"Let's give the train one passenger first. Your ticket, little blueberry?"],
   ['hipi',"Round, blue, wearing its own tiny crown. An extremely royal passenger."],
   ['mimi',"I'll wind the key just once. Watch what happens at the bend."],
   ['kitty',"The tray turns left. The berry keeps rolling straight. Your Majesty, wrong platform!"],
   ['hipi',"I caught it in my napkin. The napkin looks rather pleased with itself."],
   ['mimi',"Our berry needs a seat. Royalty can't spend breakfast under the furniture."]]},
 {chapter:'The edible seat belt',set:'kitchen',cast:['buddy','kitty','mimi'],action:'build',mood:'wonder',sound:'cloth',table:true,laugh:[2],
  shots:['detail','action','speaker','detail','reverse','wide'],lines:[
   ['kitty',"Try this little paper cup. Its sides are taller than the blueberry."],
   ['buddy',"I made the passenger a seat belt out of banana. Unfortunately I ate the buckle."],
   ['mimi',"Everybody hold onto your edible buckles. Here comes the same bend again."],
   ['kitty',"One wobble, two wobbles. The cup stayed on the tray, and the berry stayed inside."],
   ['buddy',"Attention! The royal passenger has arrived with all its round bits present."],
   ['mimi',"Excellent. Load one pancake and the berry cup. Breakfast service starts now."]]},
 {chapter:'Tickets, please',set:'living-room',cast:['hipi','buddy','mimi'],action:'listen',mood:'play',sound:'paper',table:true,laugh:[1,4],
  shots:['wide','speaker','detail','action','pair','reverse'],lines:[
   ['buddy',"Living room station! Present your tickets to the conductor. Hipi, you're holding a triangle."],
   ['hipi',"That's my toast. Aren't tickets supposed to be crisp?"],
   ['mimi',"The pancake's on the tray. Which plate?"],
   ['hipi',"The empty one. Wait. They're all empty. We've been so busy catching breakfast, nobody's eaten."],
   ['buddy',"Here's your real ticket. One pancake. Kindly leave off the marmalade."],
   ['mimi',"Give me a second. I have to wind the key and move the cups and fetch the next pancake."]]},
 {chapter:'The empty place',set:'living-room',cast:['kitty','mimi','hipi'],action:'inspect',mood:'hush',sound:'tap',table:true,laugh:[2],
  shots:['detail','wide','speaker','reverse','pair','action'],lines:[
   ['kitty',"Four plates, four friends. Whose chair is still empty?"],
   ['mimi',"Mine. It was supposed to be easier. The train gets to sit down more than I do."],
   ['hipi',"I'll be the train. I've got wheels. Oh. Those are knees. Still useful."],
   ['kitty',"Mimi, what were you hoping to do when you built this thing?"],
   ['mimi',"Eat a warm pancake with you. Especially that first bite when the edges still crunch."],
   ['hipi',"Then we'll change the station. Nobody starts eating until the cook gets a seat."]]},
 {chapter:'The breakfast turntable',set:'living-room',cast:['hipi','buddy','kitty','mimi'],action:'build',mood:'wonder',sound:'wood',table:true,laugh:[3],
  shots:['wide','detail','pair','action','speaker','reverse'],lines:[
   ['hipi',"Bring the four chairs around this low table. I'll put our pancake plate right in the middle."],
   ['kitty',"Let the pancakes stay still. Send the train around with the toppings."],
   ['mimi',"I'll give the key one little turn. Somebody else can wind it next time."],
   ['buddy',"Conductor's new job. Sit down, say yum, and try not to answer the banana."],
   ['hipi',"Has it been ringing?"],
   ['buddy',"Only at breakfast time. Hello? Yes, this is a very important jam meeting."]]},
 {chapter:'A stop for the cook',set:'living-room',cast:['buddy','mimi','hipi','kitty'],action:'celebrate',mood:'play',sound:'bell',table:true,laugh:[2],
  shots:['action','detail','speaker','pair','reverse','wide'],lines:[
   ['buddy',"First stop, Mimi's plate. One little blueberry and the first pancake for the engineer."],
   ['mimi',"Listen. A crunch! I got here while the edges are still crispy."],
   ['hipi',"Mine looks like a little moon. I'll take one bite and make it a completely different moon."],
   ['kitty',"Train's coming round. I'll lift the cup, take a berry, and put it back."],
   ['buddy',"And I'll wind the key. You can stay right there, Mimi."],
   ['mimi',"I can see all your faces. This is a much nicer station."]]},
 {chapter:'The last passenger',set:'living-room',cast:['hipi','mimi','buddy'],action:'celebrate',mood:'warm',sound:'chime',table:true,laugh:[1,5],
  shots:['detail','speaker','reverse','pair','action','wide'],lines:[
   ['hipi',"Just one blueberry left. It's gone around twice. Maybe it's sightseeing."],
   ['buddy',"On your left, a fascinating fork. On your right, the beautiful remains of Hipi's moon."],
   ['mimi',"We could share it, but it's quite hard to give everybody an equal speck."],
   ['hipi',"Let it finish where it started. Last stop, Mimi's mouth."],
   ['mimi',"Passenger collected. Train parked. I think tomorrow we'll walk to breakfast."],
   ['buddy',"Good idea. My microphone's gone missing. All I can find is the peel."]]}
];

function art(C,W){
 const {p,e,g,line}=C,{r}=W,ink='#674d51';
 const at=(x,y,s,svg)=>g('translate('+x+' '+y+') scale('+s+')',svg);
 const berry=e(0,0,7.3,6.9,'#7887aa','#505b78',1.45)+p('M-3 -4l2 1l2 -2l1 2l2 0l-2 2l-3 -1Z','#505c7e')+e(-2,2,1.4,1,'#aab6c6');
 const cup=p('M-16 -4Q0 -11 16 -4L13 14Q0 20 -12 13Z','#e4a5a0',ink,1.7)+e(0,-4,16,5,'#ffe5ba',ink,1.2)+line('M-10 0l2 10m7 -9l1 11m8 -12l-2 9','#f5c7ac',1.2);
 const pancake=(bite=0)=>{const edge=bite?'M-38 0Q-35 -14 -14 -15Q-3 -7 2 -15Q10 -6 17 -15Q34 -14 39 -2Q45 12 16 17Q-12 21 -34 12Q-42 7 -38 0Z':'M-39 1Q-38 -12 -18 -15Q6 -21 31 -12Q43 -6 39 4Q32 17 11 18Q-20 24 -37 11Q-43 7 -39 1Z';
   return g('translate(0 4)',p(edge,'#bf8658',ink,1.8))+p(edge,'#edc58a','#9c7150',1.6)+line('M-28 1q6 -7 14 -7m25 16l11 -2','#d4a66e',1.1)+r(-6,-4,12,7,'#f9dd86','#d8b36c',.9,2);};
 const plate=e(0,0,51,15,'#d5e2d7','#677c80',2)+e(0,-2,43,10,'#fff7db','#a7c4ba',1.5);
 const banana=p('M-28 -16Q-14 23 30 -7Q29 6 19 15Q-17 42 -35 -10Z','#ecc858','#9a754d',2.1)+p('M-26 -10Q-12 16 15 7Q-13 23 -26 -10Z','#f9e5a0')+r(-34,-17,6,7,'#ae8862','#856754',1,1)+e(29,-6,2,2,'#886a50');
 const card=g('rotate(-8)',r(-26,-13,52,26,'#f6d9a6','#9e7b66',1.6,3)+line('M-17 -6v13m4 -12v11m4 -10v9','#ce9976',1.6)+at(8,0,.27,pancake()));
 const napkin=p('M-29 -9Q-12 -13 5 -8L30 -13L17 16Q-2 9 -29 16Z','#ecbcac','#ac8278',1.7)+line('M-25 -2q15 -2 29 1m-27 9q13 -4 24 -1','#ffddbd',1.35);
 const engine=(t,load)=>{const spin=t*175;
   const wheel=(x)=>g('translate('+x+' 17) rotate('+spin+')',e(0,0,8,8,'#789995',ink,1.5)+e(0,0,3.4,3.4,'#dfbe88')+line('M0 -5v4m1 2l4 2','#b7ccad',1.1));
   return line('M-23 7h20',ink,3)+r(-83,-2,63,14,'#d9b475',ink,1.9,3)+wheel(-69)+wheel(-32)+r(-9,-17,39,29,'#75b1b0',ink,2.2,4)+r(-14,-22,32,5,'#e8bb7c',ink,1.5,2)+r(-4,-15,12,11,'#ffdfac',ink,1.2,2)+r(26,-9,31,19,'#db8777',ink,2.2,5)+r(42,-18,9,11,'#b88366',ink,1.5,2)+r(39,-21,14,5,'#d8a46f',ink,1.5,2)+wheel(1)+wheel(37)+g('translate(15 -10) rotate('+(t*50)+')',line('M0 0l0 -12m-5 -2l10 0','#9d8560',2.7))+at(-53,-9,.65,load);
 };
 return {at,berry,cup,pancake,plate,banana,card,napkin,engine};
}
function accessory({name,scene,C,W}){
 if(name!=='buddy'||scene===4)return '';
 const {p,e,line,g}=C,{r}=W;
 return g('translate(117 27) rotate(-8)',p('M-28 -3Q-31 -27 -13 -23Q4 -36 18 -22Q31 -20 29 -7Z','#8bb6bb','#665863',2.5)+r(-29,-8,58,12,'#517c89','#554e5a',2,3)+p('M6 2h30q10 1 2 6q-17 6 -32 0Z','#567183','#554e5a',1.8)+e(5,-11,4.5,4.5,'#f0cc7c','#977953',1.1));
}
function prop({scene,t,beat,beatU,C,W}){
 const {p,e,g,line}=C,{r}=W,{at,berry,cup,pancake,plate,banana,card,napkin,engine}=art(C,W),b=beat+beatU;
 const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x);},phase=t*.68,s=Math.sin(phase),q=Math.cos(phase);
 const track=(rx,ry)=>e(0,15,rx,ry,'none','#aa8c77',2.8)+e(0,15,rx-6,ry-3,'none','#ccb395',1.55);
 const dining=(servings)=>at(0,-5,.87,plate)+at(1,-15,.76,pancake(servings>=1))+[[0,43],[-83,3],[81,1],[0,-55]].map(([x,y],j)=>at(x,y,.43,plate+(j<servings?at(0,-6,.9,pancake(j===0)):''))).join('');
 const full=at(0,-1,.92,cup)+at(0,-9,.85,berry);
 const bite=at(0,-2,.68,pancake(true));
 if(scene===0)return track(97,24)+at(84,48,.74,plate)+g('translate('+(72*s)+' '+(16+17*q)+') scale(.83)',engine(t,pancake()))+at(-106,-32,.69,banana);
 if(scene===1){
   const launch=ease((b-2.5)/1.25), x=-26+85*launch,y=12+28*launch;
   return track(100,23)+at(-30+55*ease(b/3),19,.84,engine(t,''))+at(79,39,1,napkin)+g('translate('+x+' '+(y-10*Math.sin(launch*Math.PI))+') rotate('+launch*354+') scale(.90)',berry);
 }
 if(scene===2)return track(98,24)+at(60*s,18+16*q,.88,engine(t,b>1.4?full:cup))+at(-87,-36,.65,banana)+(b<2?at(29,-17,.76,berry):'');
 if(scene===3){
   const toast=p('M-24 14L2 -23L28 11Z','#e7b783','#986e53',2.5)+p('M-15 9L2 -13l17 20Z','#f5d7a5');
   return at(-54,40,.70,plate)+at(63,37,.72,plate)+at(6,-5,.83,engine(t,at(-13,0,.68,pancake())+at(26,0,.59,full)))+
     g('translate('+(-70+21*ease(b/3))+' '+(-42+s*2)+') rotate(-8)',b<3?toast:card)+at(97,-34,.64,banana);
 }
 if(scene===4)return track(92,23)+[[-91,-2],[69,-8],[-44,49],[51,49]].map(([x,y])=>at(x,y,.52,plate)).join('')+at(-5,13,.63,engine(t,''))+g('translate(75 -26)',p('M-18 12v-26h32v26Z','#d2ab78','#866958',1.7)+p('M-20 12l33 -2l12 7l-36 5Z','#edc590','#866958',1.7)+line('M-13 18v14m34 -16v12','#966f56',3));
 if(scene===5)return track(115,47)+dining(0)+at(-36+106*ease(b/3),29+7*q,.65,engine(t,full))+at(-91,-38,.65,banana);
 if(scene===6){
   const stops=[[-3,49],[-77,16],[0,-34],[77,14]],id=Math.min(3,Math.floor(b*.77)), [x,y]=stops[id];
   return track(118,47)+dining(1+id)+at(x+3*s,y,.55,engine(t,full));
 }
 const collect=ease((b-3.25)/.85);
 return track(120,44)+at(-70,-6,.61,plate)+at(-70,-11,.75,bite)+at(42,36,.64,engine(t,cup))+at(8+74*collect,24-52*collect,.7*(1-collect),berry)+
   (b>=4.8?g('translate(86 -35) rotate(-10)',p('M0 0Q-14 11 -26 13Q-19 4 -7 -5Q-16 -5 -20 -19Q-7 -11 -1 -5Q12 -9 22 -22Q17 -5 2 0Z','#e9bd59','#a18253',1.7)):at(87,-35,.62,banana));
}
module.exports={title:'The Pancake Express',slug:'the-pancake-express',color:'#b0785a',logline:"Mimi puts breakfast on a wind-up train so she can eat with her friends. The food takes a grand tour while the cook's chair stays empty.",scenes,prop,accessory};
