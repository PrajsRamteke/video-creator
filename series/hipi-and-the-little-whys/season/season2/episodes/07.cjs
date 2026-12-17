const scenes=[
 {chapter:'Two fronts',set:'living-room',cast:['hipi','buddy','kitty'],mood:'play',sound:'cloth',action:'inspect',table:true,laugh:[2,5],shots:['detail','speaker','reverse','action','pair','detail'],lines:[
 ['hipi','Behold my magnificent dragon costume! Pointy ears, shiny teeth, enormous flappy nostrils.'],
 ['buddy','Behold MY magnificent dragon costume! Pointy ears, shiny teeth, enormous flappy nostrils.'],
 ['kitty','The costume parade ordered one dragon. You have delivered two fronts and absolutely no bottom.'],
 ['hipi','I thought Buddy was making the tail. I drew him a picture.'],
 ['buddy','I thought that was a nose with hiccups. I added nostrils.'],
 ['kitty','Well, neither end may enter the parade without the other end.']],
 },{chapter:'The tail audition',set:'living-room',cast:['hipi','mimi','buddy'],mood:'play',sound:'wood',action:'build',table:true,laugh:[1,4],shots:['wide','detail','action','speaker','pair','reverse'],lines:[
 ['mimi','Let us audition things for the missing tail. First applicant, one wooden spoon.'],
 ['buddy','Can the spoon roar? No. Can the spoon stir porridge? Overqualified. Next!'],
 ['hipi','This long striped sock has excellent tail shape and a very interesting smell.'],
 ['mimi','The sock has just applied to go back in the washing basket.'],
 ['buddy','What about my real tail? I can lend it until lunchtime.'],
 ['hipi','Your tail seems terribly attached to you, Buddy. We need another idea.']],
 },{chapter:'One long middle',set:'bedroom',cast:['poppy','buddy','hipi'],mood:'wonder',sound:'cloth',action:'build',table:true,laugh:[3],shots:['pair','detail','action','detail','reverse','wide'],lines:[
 ['poppy','My green scarf has two ends. Clip one dragon head onto each end.'],
 ['hipi','That makes one enormous middle! But which end tells the feet where to go?'],
 ['buddy','My end wants to go to the parade. Which way does your end want?'],
 ['hipi','To the parade too. Excellent. We are in complete disagreement about the direction.'],
 ['poppy','Stand at the same side of the scarf and practice with your hands first.'],
 ['buddy','Hello, other head. Please keep your nostrils out of my nostrils.']],
 },{chapter:'The tug of roar',set:'neighborhood',cast:['poppy','hipi','buddy'],mood:'rush',sound:'cloth',action:'test',table:false,laugh:[1,5],shots:['wide','action','detail','speaker','reverse','pair'],lines:[
 ['hipi','Forward, dragon! One big step toward my nose. Why am I going sideways?'],
 ['buddy','Because I took one big step toward MY nose. We have invented stretchy standing.'],
 ['poppy','Stop before the clips come off. Who gave the signal for that step?'],
 ['hipi','I said forward. Buddy also said forward. We meant different forwards.'],
 ['buddy','If you always lead, my dragon will spend the whole parade looking at yesterday.'],
 ['hipi','Yesterday was quite pretty. But I would like you to see today too.']],
 },{chapter:'A secret signal',set:'park',cast:['mimi','buddy','hipi'],mood:'wonder',sound:'tap',action:'test',table:false,laugh:[3],shots:['detail','pair','action','reverse','speaker','wide'],lines:[
 ['mimi','My toy train goes both ways. The driver at the moving end holds this yellow flag.'],
 ['buddy','Hipi, take the flag. You choose the first direction. I will follow your feet.'],
 ['hipi','Three tiny steps toward the tree. Stop at the daisy. Flag to Buddy!'],
 ['buddy','Now three tiny steps back. I never knew a daisy could be a roundabout.'],
 ['mimi','This time try a corner. The middle should bend a little, like my elbow.'],
 ['hipi','My end is following. My feet feel much cleverer with only one boss.']],
 },{chapter:'A scarf-sized squeeze',set:'town',cast:['ziggy','buddy','hipi'],mood:'rush',sound:'bell',action:'walk',table:false,laugh:[0,4],shots:['wide','detail','speaker','reverse','action','pair'],lines:[
 ['ziggy','Parade inspection! Two magnificent faces. Four very ordinary shoes. Please proceed.'],
 ['buddy','Oh. The route through those two flower tubs is only one dragon wide.'],
 ['hipi','And our middle is spread out wider than the tubs. Should we go home?'],
 ['buddy','Remember the daisy. I lead, you follow. Curl the scarf behind my end.'],
 ['ziggy','There goes a dragon shaped exactly like a question mark. Quite a stylish question.'],
 ['hipi','We fit! Now uncurl and pass the little flag to me.']],
 },{chapter:'The surprise sneeze',set:'park',cast:['kitty','hipi','buddy','poppy'],mood:'play',sound:'wind',action:'celebrate',table:false,laugh:[2,5],shots:['action','pair','speaker','detail','reverse','wide'],lines:[
 ['kitty','Everybody wave! Here comes the dragon with a head at the beginning and a head at the end.'],
 ['hipi','Thank you, thank you. My flappy nostril would like to say something. Ah...'],
 ['buddy','Choo! I finished your sneeze from all the way down here.'],
 ['poppy','The front half started a sneeze and the other half finished it! Do it again!'],
 ['buddy','My turn to begin. Ah, ah, ah! Flag to Hipi!'],
 ['hipi','Choo! That sneeze traveled farther than either of us did.']],
 },{chapter:'The backwards bow',set:'park',cast:['mimi','buddy','hipi','kitty'],mood:'warm',sound:'chime',action:'celebrate',table:false,laugh:[3,5],shots:['wide','pair','detail','reverse','speaker','action'],lines:[
 ['mimi','Time for the final bow. Which end bows first, oh extremely long dragon?'],
 ['buddy','I wanted to be the front so everybody would see my face.'],
 ['hipi','Me too. Funny thing, they cheered loudest when we did something together.'],
 ['kitty','Both faces are fully visible. The crowd has quite forgotten about your missing bottom.'],
 ['buddy','Then let us both bow toward the middle. Ready? One, two, noses together!'],
 ['hipi','Bonk. Next year I am making a very soft nose.']]
}
];
function prop({scene,t,beat,beatU,C,W}){
 const {g,p,e,line,repeat}=C,ink='#4b4854',green='#73ad85',purple='#a08abb';
 const smooth=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v);};
 const phase=beat+beatU,jig=Math.sin(t*3.7);
 function head(x,y,dir,c,tilt=0){return g('translate('+x+' '+y+') scale('+dir+' 1) rotate('+tilt+')',p('M-35 24L-36 -11L-26 -36L-15 -21L-2 -37L5 -20Q22 -20 27 -4L43 -1Q55 1 52 15Q50 26 33 26L18 23Q-6 40 -35 24Z',c,ink,2.5)+p('M-29 -20l4 -9l4 10Z','#ffce86')+p('M-6 -26l4 -6l3 8Z','#ffce86')+e(10,-6,8,9,'#fff6d9',ink,1.5)+e(13,-5,3.1,4,ink)+e(43,5,3,2.1,ink)+p('M22 17q15 6 27 0','none',ink,1.7)+p('M26 21l3 7l4 -6m4 -1l3 6l3 -7','#fff3d7',ink,1));}
 function flag(x,y,k){return g('translate('+x+' '+y+') rotate('+k+')',line('M0 0v-34','#8c6959',3)+p('M1 -32q10 -5 24 0l-5 5l6 5q-14 -4 -25 0Z','#f4c55c',ink,1.3));}
 if(scene===1){const audition=Math.min(2,Math.floor(phase/2));return g('translate(0 4) rotate('+jig*3+')',audition===0?line('M-65 22l108 -42','#956e4d',10)+e(52,-25,24,13,'#caab78',ink,2):audition===1?p('M-49 -27L-19 -29L-12 7L54 10Q76 22 59 35Q35 46 -39 25Z','#ed9f9b',ink,2.5)+line('M-39 -21l24 -3m-21 12l23 -2m22 23l-5 16m18 -16l-3 16','#fff0bc',3):p('M-55 18Q-2 41 41 -18Q55 -31 53 -12Q35 47 -49 37Z','#ffe7ae','#79553c',3));}
 const gap=scene===0?82:scene===3?75+10*jig:scene===7?70-30*smooth(phase-4):67;
 const bend=scene===5?26*smooth(phase-2):4*jig;
 const roll=scene===7?18*smooth(phase-4):0;
 const dir=scene===0||scene===7?1:-1;
 const sneeze=scene===6?11*Math.max(0,Math.sin((phase-1)*Math.PI)):0;
 let scarf=scene>1?p('M'+(-gap)+' 6Q-21 '+(43+bend)+' 13 '+(22+bend)+'T'+gap+' 4L'+(gap+2)+' 22Q29 '+(74+bend)+' -26 '+(51+bend)+'T'+(-gap)+' 24Z','#6fa99a',ink,2.5)+repeat(7,i=>line('M'+(-44+i*15)+' '+(34+Math.sin((i+1)*.45)*9+bend*.72)+'l5 7','#e0da8d',2)):'';let ornament=scene>=4?flag((Math.floor(phase/3)%2?gap:-gap),-24,-8+jig*4):'';
 if(scene===5)ornament+=g('translate(-131 20)',W.r(-7,5,30,23,'#cd946b',ink,1.6,2)+p('M-6 5q-6 -17 8 -17q11 -16 16 1q13 -1 9 15Z','#8ab37f',ink,1.2))+g('translate(100 20)',W.r(-7,5,30,23,'#cd946b',ink,1.6,2)+p('M-6 5q-6 -17 8 -17q11 -16 16 1q13 -1 9 15Z','#8ab37f',ink,1.2));
 return g('translate(0 '+jig*2+')',scarf+head(-gap,0,dir,green,roll+sneeze)+head(gap,bend*.45,-dir,purple,roll-sneeze)+ornament);
}
function accessory({name,scene,t,C}){if(!['hipi','buddy'].includes(name)||scene<5)return '';return C.g('translate(114 42) rotate('+Math.sin(t*2)*2+')',C.p('M-36 0l6 -18l10 11l9 -20l11 15l13 -15l4 21Z',name==='hipi'?'#75b488':'#b399c7','#604e66',2));}
module.exports={title:'The Dragon With Two Front Ends',slug:'the-dragon-with-two-front-ends',color:'#4a8478',logline:'Two identical costume assignments leave Hipi and Buddy with one dragon and a tricky choice of direction.',scenes,prop,accessory};
