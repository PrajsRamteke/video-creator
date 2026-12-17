const scenes=[
 {chapter:'An astonishing hat',set:'living-room',cast:['hipi','kitty','buddy'],mood:'rush',sound:'paper',action:'test',table:true,laugh:[1,5],shots:['detail','speaker','action','reverse','pair','wide'],lines:[
 ['hipi','Welcome to rehearsal! For my talent, I shall make this carrot disappear inside my splendid tall hat.'],
 ['buddy','It disappeared! And reappeared between my shoes. Remarkably close to where it started.'],
 ['kitty','There is a gap in the seam at the top. Turn the hat over and look inside.'],
 ['hipi','Oh. My magic act is a vegetable falling through a hole.'],
 ['buddy','Would you like to introduce everybody while we fix it? You give excellent introductions.'],
 ['hipi','Ladies and gentle carrots, please take your seats. Yes. I can do that.']]
 },{chapter:'The drumroll mix-up',set:'neighborhood',cast:['hipi','ziggy','mimi','rocky'],mood:'play',sound:'wood',action:'test',table:true,laugh:[2,5],shots:['action','wide','detail','pair','speaker','reverse'],lines:[
 ['ziggy','I drum on my wooden box when you lift your paw. That tells the next act to begin.'],
 ['hipi','Understood. I shall simply scratch my nose before we start.'],
 ['mimi','Rat-a-tat-tat! The first talent tonight is a nose being scratched with great feeling!'],
 ['hipi','That was my nose paw. I need a signal that cannot possibly itch.'],
 ['rocky','Use your tall hat. Lift it high for the drums, keep it down for talking.'],
 ['ziggy','Perfect. If the hat gets an itchy nose, we will have another meeting.']]
 },{chapter:'The flying pancake',set:'park',cast:['poppy','hipi','gina','buddy'],mood:'play',sound:'wind',action:'celebrate',table:false,laugh:[0,4],shots:['wide','action','detail','speaker','reverse','pair'],lines:[
 ['hipi','Welcome to the park talent show! Poppy will now send a very flat moon into orbit.'],
 ['poppy','It is a painted paper plate. Watch it spin on this short stick.'],
 ['gina','Red stripe, blue stripe, round they go! Oh! It slipped right off the end.'],
 ['buddy','I caught it in the hat! Should I give it back or ask it for an autograph?'],
 ['hipi','An excellent landing from our flying pancake. Shall we see the return flight, Poppy?'],
 ['poppy','Yes please! I was afraid everyone would remember only the bit where I dropped it.']]
 },{chapter:'A three-note elephant',set:'park',cast:['ellie','ollie','hipi','ziggy'],mood:'warm',sound:'chime',action:'listen',table:true,laugh:[2,4],shots:['pair','detail','speaker','action','reverse','wide'],lines:[
 ['ellie','I have three bells. I can play our tune, unless my feet start feeling enormous.'],
 ['ollie','Your feet are allowed to feel however they like. Start with the little blue bell.'],
 ['ellie','Ding, ding, clonk! That last note came out wearing big boots.'],
 ['hipi','Can the big boots join the tune? Give us the two dings again.'],
 ['ziggy','Ding, ding, clonk. I can drum that! Now my boots have learned the chorus too.'],
 ['ellie','Listen to everyone singing it back. I think I shall keep my big note.']]
 },{chapter:'A shy sock speaks',set:'park',cast:['ricky','spike','hipi','mimi'],mood:'hush',sound:'cloth',action:'build',table:false,laugh:[1,5],shots:['detail','reverse','pair','speaker','action','wide'],lines:[
 ['ricky','Spike built my puppet booth. My sock puppet is ready, but my voice feels very small.'],
 ['spike','The sock is looking right at you. I have never seen a more patient piece of laundry.'],
 ['hipi','I can ask it one little question. Good evening, sock. Are you new in town?'],
 ['ricky','I arrived this morning. My last home was a shoe with a terrible view.'],
 ['mimi','Would you like a seat near the front? There is room next to the drum.'],
 ['ricky','No thank you. I prefer to stand. I have been on foot my entire life.']]
 },{chapter:'Where is the magician?',set:'park',cast:['buddy','kitty','hipi','poppy'],mood:'wonder',sound:'paper',action:'build',table:true,laugh:[1],shots:['wide','pair','detail','speaker','reverse','action'],lines:[
 ['buddy','One performer left. Hipi, your hat has a new cardboard circle across the gap.'],
 ['hipi','Lovely. The carrot can finally disappear, provided nobody asks it any difficult questions.'],
 ['kitty','You look worried. Did you want the magic act to be the biggest surprise tonight?'],
 ['hipi','I wanted a talent of my own. So far I have mostly talked between everybody else’s talents.'],
 ['poppy','You helped me try my plate again. You helped Ellie keep her clonk.'],
 ['buddy','And you interviewed a sock about its home. I would buy a ticket for that alone.']]
 },{chapter:'The grand hat trick',set:'park',cast:['hipi','buddy','ricky','ellie'],mood:'rush',sound:'bell',action:'celebrate',table:true,laugh:[2,5],shots:['detail','speaker','action','reverse','detail','wide'],lines:[
 ['hipi','For my last trick I shall put the carrot in. You tell me what comes out.'],
 ['buddy','Carrot in. Hat upside down. Absolutely nothing on my shoes this time.'],
 ['ricky','Excuse me! Is there a carrot in this hat? My sock has ordered room service.'],
 ['hipi','Waiter coming through! One carrot for the sock and one drumroll for the waiter.'],
 ['ellie','Ding, ding, clonk! The sock is bowing, the carrot is bowing, and now the waiter is bowing.'],
 ['buddy','His hat just fell off. Look! A hippo appeared underneath! Best trick yet.']]
 },{chapter:'Everybody takes a bow',set:'park',cast:['hipi','mimi','ziggy','kitty'],mood:'warm',sound:'chime',action:'celebrate',table:false,laugh:[2,5],shots:['wide','detail','reverse','pair','speaker','action'],lines:[
 ['mimi','One final bow for every friend who made the show. And one for the brave paper pancake.'],
 ['ziggy','One for a clonk in big boots. One for a sock who found its voice.'],
 ['kitty','And one for the host who turned three little accidents into the best bits. That means you, Hipi.'],
 ['hipi','I thought my talent had fallen through that hole. Turns out I was doing it all evening.'],
 ['mimi','What will you make disappear next time, oh magnificent magician?'],
 ['hipi','A sandwich. Very slowly, from the crusts to the middle. Tickets include crumbs.']]
 }];
function prop({scene,t,beat,beatU,C,W}){
 const {p,e,g,line,repeat}=C,ink='#594756',phase=beat+beatU;
 const progress=n=>Math.min(1,Math.max(0,phase-n)),s=v=>v*v*(3-2*v);
 const turn=Math.sin(t*2);
 function carrot(x,y,rot=0,scale=1){return g('translate('+x+' '+y+') rotate('+rot+') scale('+scale+')',p('M-7 -13Q-2 -21 7 -15Q13 -11 9 -1L-2 24Q-5 28 -6 19Z','#eea367',ink,1.7)+line('M0 -16l-7 -8m11 8l5 -10m-6 8l-1 -11','#70a477',2.9)+line('M-4 -6l7 2m-6 9l4 1','#ce875e',1.2));}
 function hat(x,y,a,k=1,hole=false){return g('translate('+x+' '+y+') rotate('+a+') scale('+k+')',p('M-31 -41Q0 -46 30 -40L22 13Q-1 21 -24 13Z','#545268',ink,2.3)+e(0,-40,30,6,'#737083',ink,1.8)+p('M-25 -2Q-2 5 25 -2L23 10Q2 18 -24 10Z','#c48c98',ink,1)+e(0,14,43,9,'#706377',ink,2.1)+p('M-25 11q25 8 50 -1','none','#bd98aa',1.2)+(hole?e(4,-41,8,2,'#383443'):'')+p('M-16 -32l3 18','none','#8f8295',2));}
 function drum(x,y,k){return g('translate('+x+' '+y+') scale('+k+')',W.r(-25,-18,50,39,'#b99374',ink,2.3,4)+p('M-23 -16l18 13l26 -12v5L-5 3l-18 -12Z','#e0b183')+line('M-14 14l-2 -8m22 9l10 -17','#956d59',1.4)+g('rotate('+(-22+19*Math.sin(t*6.2))+' -31 -12)',line('M-52 -46l28 38','#a67f62',3.8))+g('rotate('+(20+17*Math.sin(t*6.2+2))+' 31 -12)',line('M50 -48L24 -9','#a67f62',3.8)));}
 function sock(x,y,a=0,k=1){return g('translate('+x+' '+y+') rotate('+a+') scale('+k+')',p('M-13 35L-17 -6Q-20 -28 4 -32Q17 -35 22 -22L40 -20Q48 -14 41 -9L21 -4Q24 5 15 11L13 34Z','#94bdb3',ink,2.1)+p('M-13 23l27 -3l-1 11l-26 3Z','#e7c88a',ink,1)+e(7,-23,5.5,6,'#fff5d6',ink,1)+e(9,-23,2.7,2.9,ink)+line('M23 -14l15 -1','#776677',1.7)+p('M-18 -7l-5 -9l6 1l-2 -8l8 4Z','#d4949f',ink,1));}
 const shadow=e(0,70,105,6,'#6d586323');
 if(scene===0){const slip=s(progress(1));return shadow+hat(0,-5+turn,-176+2*turn,1.15,true)+carrot(5,-59+122*slip,7+14*slip,.85);}
 if(scene===1)return shadow+drum(-38,29,1.35)+hat(62,31-41*s(progress(4)),-7+3*turn,.8);
 if(scene===2){const slip=phase<2?0:phase<3?s(progress(2)):phase<5?1:1-s(progress(5));const x=-45+89*slip,y=-45+63*slip-22*Math.sin(slip*Math.PI);return shadow+hat(49,31,-168,.84)+line('M-45 58v-99','#a5745b',4)+g('translate('+x+' '+y+') rotate('+(6*Math.sin(t*7)+slip*11)+')',e(0,0,40,8,'#fff0cf',ink,2.2)+e(0,-1,32,4,'none','#e28c88',2.7)+line('M-2 -4l21 6','#8bb8c5',2.3));}
 if(scene===3){return shadow+repeat(3,i=>g('translate('+(-57+i*56)+' '+(20+i%2*6)+') rotate('+(Math.sin(t*5-i)*((beat+i)%3===1?10:2))+')',line('M0 -31v-14','#a58162',4)+p('M-5 -30Q-16 -23 -18 -4l-7 10Q0 16 24 7L18 -4Q17 -25 5 -30Z',['#7db4c5','#e6bd70','#c18ea9'][i],ink,2.3)+e(0,7,24,5,'#f0d5ac',ink,1.4)+e(0,11,3.4,4.2,'#9c7c60',ink,1.1)));}
 if(scene===4)return shadow+W.r(-63,-48,124,104,'#c69879',ink,2.5,3)+W.r(-51,-36,100,68,'#665675',ink,2,3)+p('M-50 -36h30q-2 35 -30 47Z M50 -36h-27q4 37 27 46Z','#e0a1a6',ink,1.4)+sock(-7,7-8*s(progress(3))+turn*2,-8+turn*3,.91)+W.r(-65,24,130,19,'#eac188',ink,2,3);
 if(scene===5)return shadow+hat(-21,15,169,.99)+g('translate('+(62-75*s(progress(1)))+' '+(-12+18*s(progress(1)))+') rotate(-9)',e(0,0,22,7,'#cfac81',ink,1.5)+line('M-13 0h26','#e5cba0',1.4))+carrot(85,45,65,.76);
 if(scene===6){const lower=s(progress(0)),raise=s(progress(2)),tip=s(progress(5));return shadow+hat(0,15+47*tip,178+30*tip,.98)+carrot(-4+32*raise,-56+56*lower-30*raise,15+52*raise,.67)+(beat>=2?sock(-22,-12-15*raise,-7, .84):'')+(beat>=4?drum(-93,48,.50):'');}
 return shadow+g('translate(0 '+turn*2+')',hat(0,9,-8+11*s(progress(4)),.9)+g('translate(-88 33) rotate(-8)',e(0,0,26,6,'#fff0ce',ink,1.5)+e(0,0,20,3,'none','#d78e91',1.6))+g('translate(64 42)',sock(0,0,-18+4*turn,.63))+repeat(10,i=>g('translate('+(-138+i*30)+' '+(-78+((i*17+t*15)%78))+') rotate('+(i*24+t*24)+')',p('M-2 -3h4l2 6h-4Z',['#e6b86f','#cba0b4','#8abaae'][i%3]))));
}
function accessory({name,scene,t,C}){if(name!=='hipi'||scene===6||scene===0)return '';return C.g('translate(112 173) rotate('+2*Math.sin(t*2)+')',C.p('M-1 1l-14 -8l-2 15l16 -5l15 5l-1 -14Z','#d6ac55','#735a46',1.4)+C.e(0,1,3.2,4,'#f4c76f','#87684c',1));}
module.exports={title:'The Hat That Stole the Show',slug:'the-hat-that-stole-the-show',color:'#9c657c',logline:'Hipi loses his magic trick through a hole in his hat and discovers his real talent while hosting the neighborhood show.',scenes,prop,accessory};
