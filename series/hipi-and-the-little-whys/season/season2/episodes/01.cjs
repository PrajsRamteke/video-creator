// The rehearsal broom is promoted from stand-in to guest of honor.
const scenes=[
 {chapter:'Happy birthday, who?',set:'living-room',cast:['buddy','kitty','mimi'],action:'celebrate',mood:'rush',sound:'bell',table:false,laugh:[3],
  shots:['detail','wide','speaker','pair','action','reverse'],lines:[
   ['buddy',"Here comes Hipi! Good morning, birthday hippo! Why is your nose made of straw?"],
   ['kitty',"Buddy, you just threw a party for the broom. The hat was for practice."],
   ['mimi',"It got my best chair. Does it get my cake too?"],
   ['buddy',"It's already stuffed with sticks."],
   ['kitty',"Hipi will be here soon. Let's practice the welcome properly."],
   ['mimi',"All right, birthday broom. Kindly wipe your feet. Goodness, they're all feet."]]},
 {chapter:'A very tall guest',set:'living-room',cast:['mimi','buddy','kitty'],action:'build',mood:'play',sound:'cloth',table:false,laugh:[2,5],
  shots:['action','detail','speaker','reverse','pair','wide'],lines:[
   ['mimi',"He needs a name if I'm going to sing to him. How about Mister Bristles?"],
   ['buddy',"He needs a party outfit too. Here's a bow tie from my dressing-up box."],
   ['kitty',"That's his ankles. Wait. His neck. I need a broom diagram."],
   ['mimi',"His hat keeps slipping. I'll fold a paper collar to hold it up."],
   ['buddy',"Now he looks like a very important carrot. Shall I announce him?"],
   ['kitty',"Keep the door shut. No unimportant carrots, please."]]},
 {chapter:'A chin at the window',set:'neighborhood',cast:['hipi','poppy'],action:'listen',mood:'hush',sound:'cloth',table:false,laugh:[2],
  shots:['wide','speaker','reverse','detail','pair','action'],lines:[
   ['hipi',"Poppy, somebody in there is singing to a carrot. I think this is my party."],
   ['poppy',"Do carrots usually get your birthday song?"],
   ['hipi',"Only the really handsome carrots. Listen. They're singing my name."],
   ['poppy',"Do you want to go in now? I'll knock."],
   ['hipi',"Can I surprise them too? They're always hiding for me. I want one turn hiding for them."],
   ['poppy',"I've got two spare hats and a window just the right height for a nose."]]},
 {chapter:'Two noses in a row',set:'living-room',cast:['buddy','mimi','kitty'],action:'inspect',mood:'wonder',sound:'tap',table:false,laugh:[1,4],
  shots:['detail','speaker','pair','detail','reverse','wide'],lines:[
   ['mimi',"A purple nose! At the window! It has a hat of its very own."],
   ['buddy',"That's definitely Hipi. Unless we're having a separate party for his nose."],
   ['kitty',"Wait. Now there's a little pink nose in a blue hat. That's Poppy."],
   ['mimi',"Purple, pink, purple, pink. They're playing peekaboo with their noses!"],
   ['buddy',"I'll play too. Hang on. I've just pressed my face against the curtains."],
   ['kitty',"Open them, Buddy. We have three noses and only two sides of glass."]]},
 {chapter:'The broom gets a job',set:'neighborhood',cast:['hipi','poppy','kitty'],action:'build',mood:'play',sound:'wood',table:false,laugh:[4],
  shots:['wide','pair','action','speaker','detail','reverse'],lines:[
   ['kitty',"Birthday hippo spotted. Shall we all hide, or have you got something up your sleeve?"],
   ['hipi',"Something up both sleeves. Mostly arms. May I do the surprising today?"],
   ['poppy',"Here's Hipi's game. Shut your eyes until the guest knocks."],
   ['kitty',"Which guest? Mister Bristles has a bow tie."],
   ['hipi',"That settles it. He's the fancy one. He can do the knocking."],
   ['poppy',"I'll tap his handle on the doorstep. Hipi, bring that big empty hat box."]]},
 {chapter:'One more knock',set:'living-room',cast:['buddy','mimi','poppy'],action:'listen',mood:'hush',sound:'wood',table:false,laugh:[3],
  shots:['wide','detail','speaker','action','pair','reverse'],lines:[
   ['poppy',"Eyes shut, please. Listen for three knocks. Our guest is a very quiet walker."],
   ['buddy',"One. Two. That last little sound was my knee bumping the chair. Two and a knee."],
   ['mimi',"Three! It's Mister Bristles. Why the hat box?"],
   ['buddy',"Maybe he grew a second head. Has anybody checked under the first hat?"],
   ['poppy',"Lift the lid together. Gently. There's a rather shy surprise in there."],
   ['mimi',"It's a tiny broom in a tiny hat! Who could have dressed a dustpan brush?"]]},
 {chapter:'The surprise behind you',set:'living-room',cast:['hipi','buddy','mimi','poppy'],action:'celebrate',mood:'play',sound:'bell',table:true,laugh:[1,4],
  shots:['detail','reverse','speaker','wide','pair','action'],lines:[
   ['hipi',"I did! Happy my-birthday to you! Turn around. I'm the one with actual toes."],
   ['buddy',"Behind us! I offered a sandwich to a dustpan brush."],
   ['mimi',"Hipi, did you really want to spend your birthday making us jump?"],
   ['hipi',"Yes. From inside the cupboard I heard Buddy trying to count his own knee."],
   ['poppy',"Who gets to blow out the candle? The tall broom has already had two goes."],
   ['buddy',"Terrible at blowing. Excellent at making the table tidy. Your turn, Hipi."]]},
 {chapter:'A crumb for Bristles',set:'kitchen',cast:['mimi','hipi','buddy'],action:'celebrate',mood:'warm',sound:'chime',table:true,laugh:[2,5],
  shots:['wide','detail','speaker','reverse','pair','action'],lines:[
   ['mimi',"One slice for each guest with a mouth. And a ribbon for our chief party helper."],
   ['hipi',"I wish for a party just like this next year. Same friends. Same ridiculous broom."],
   ['buddy',"Can the mop come? She only dances when somebody spills juice."],
   ['mimi',"Here's your crumb, Mister Bristles. Look! He swept it into the shape of a smile."],
   ['hipi',"That was the best bit. I surprised you, and you still surprised me back."],
   ['buddy',"Better put his hat away. Tomorrow he'll expect breakfast in the cupboard."]]}
];

function kit(C,W){
 const {e,p,line,g}=C,{r}=W,ink='#65505e';
 const at=(x,y,s,art)=>g('translate('+x+' '+y+') scale('+s+')',art);
 const hat=(color='#d68cad')=>p('M-19 3L-2 -40Q0 -44 2 -40L21 3Q1 9 -19 3Z',color,ink,2)+p('M-12 -12L10 -20L14 -11L-16 -3Z','#ffe1a3')+e(0,-40,4,4,'#f6d17c',ink,1.2)+line('M-16 3Q0 8 18 3','#f4cc84',3.4);
 const bow=p('M-2 0Q-18 -12 -20 -6L-18 8Q-17 12 -2 4Q14 12 17 8L19 -6Q16 -10 2 0Z','#5babb0',ink,1.7)+e(0,2,3.8,4.6,'#e4be76',ink,1.3);
 const broom=(tie=true)=>p('M-4 -42Q-1 -47 3 -42L4 17H-3Z','#bb855f',ink,2)+p('M-7 10Q0 5 8 10L15 32L27 50Q2 59 -25 50L-14 29Z','#e7bb71',ink,2.3)+line('M-6 26l-8 23m12 -21l-3 23m8 -22l6 22m-2 -28l10 26','#bd8a51',1.6)+r(-11,17,22,7,'#c8826d',ink,1.4,2)+at(0,-39,1,hat())+(tie?at(0,0,.76,bow):'');
 const box=(lid=false)=>p('M-49 -10L14 -25L53 -8L-8 9Z','#f8d9a2',ink,2)+p('M-49 -9L-8 8V50L-48 31Z','#d99d83',ink,2.4)+p('M-8 8L53 -8V32L-8 50Z','#ecc1a0',ink,2.4)+line('M15 2v38','#f6dd9c',9)+(lid?p('M-53 -13L15 -30L57 -11V-4L-8 15L-53 -5Z','#ac91b4',ink,2):'');
 const cake=p('M-53 10Q-52 -5 -39 -7Q0 -16 45 -5Q54 -2 54 10V42Q-3 61 -53 39Z','#d99894',ink,2.7)+e(0,10,53,15,'#ffdfb7',ink,2.5)+p('M-51 11Q-32 21 -23 15Q-13 16 -11 23Q-9 33 -3 28Q2 13 14 17Q27 23 34 15Q42 13 51 11L51 18Q10 38 -51 21Z','#fff0d4')+r(-3,-17,7,28,'#7ab3b5',ink,1.7,2);
 return {at,hat,bow,broom,box,cake};
}
function accessory({name,scene,beat,t,C,W}){
 const {at,hat}=kit(C,W);
 if(name==='hipi'&&scene>=6)return at(104,29,1.13,hat('#85b9be'));
 if(name==='poppy'&&scene>=6)return at(123,53,.78,hat('#e9b279'));
 return '';
}
function prop({scene,t,beat,beatU,C,W}){
 const {p,e,g,line}=C,{r}=W,{at,hat,broom,box,cake,bow}=kit(C,W),b=beat+beatU;
 const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x);};
 const bob=Math.sin(t*2.5), tilt=Math.sin(t*1.75)*2.5;
 const dust=at(0,0,.66,broom(false));
 const chair=r(-48,-10,73,65,'#b38da9','#715d68',2.2,9)+p('M-51 44L22 35L42 47L-34 59Z','#d8b89c','#725a54',2.4)+line('M-36 58v17m65 -26v18','#9a795f',5);
 const party=e(-65,54,23,6,'#b795921f')+g('translate(-67 35) rotate(-14)',hat('#81b6bc'));
 if(scene===0)return at(-1,-7,1,chair)+g('translate(-4 '+(3+1.4*bob)+') rotate('+tilt+')',broom(false))+party;
 if(scene===1)return g('translate(-26 7) rotate('+tilt+')',broom(b>1.6))+g('translate(72 28) rotate('+(-10+4*bob)+')',b<1.6?bow:hat('#e9b279'))+e(-20,63,38,4,'#805f5521');
 if(scene===2||scene===3){
  const win=r(-111,-60,222,135,'#edbe92','#836d67',3,5)+r(-104,-54,208,119,'#abd7de','#8f7972',2,3)+p('M-104 25Q-47 1 6 24Q68 0 104 20V66H-104Z','#a1c39b');
  const nose=(x,color,hatColor,amount)=>'<g clip-path="url(#s2-bday-window)">'+g('translate('+x+' '+(90-77*amount)+')',e(0,21,31,20,color,'#766174',2)+e(11,15,2.5,2,'#785e76')+at(-2,5,.50,hat(hatColor)))+'</g>';
  const alt=(1+Math.sin(t*2.1))/2;
  const glass=win+'<defs><clipPath id="s2-bday-window"><rect x="-104" y="-54" width="208" height="119"/></clipPath></defs>'+nose(-52,'#c8b3d5','#e7a193',scene===2?.35+.35*alt:alt)+nose(49,'#f6c5c4','#78b5c5',scene===2?0:(1-alt)*ease(b-1.45))+line('M0 -54V66','#f3d7b0',6)+r(-118,65,236,10,'#e1af82','#836d67',2,3);
  return glass;
 }
 if(scene===4)return at(-48,7,.86,broom())+g('translate(59 '+(20-5*ease(b-3))+') rotate('+tilt+')',box(true));
 if(scene===5){
  const lift=ease((b-3.7)/1.3);
  return at(-53,7,.84,broom())+at(62,23,.87,box())+g('translate(64 '+(42-55*lift)+') scale('+(lift*.66)+')',dust)+g('translate('+(62+31*lift)+' '+(8-45*lift)+') rotate('+(-25*lift)+')',p('M-46 -9L11 -23L47 -9L-8 6Z','#ac91b4','#725c70',2));
 }
 if(scene===6)return at(-64,2,.79,broom())+at(63,26,.96,cake)+(b>4.5?'':at(63,5,.77,p('M0 -5Q-8 -13 1 -24Q13 -12 4 -5Z','#f5b34e','#c98b54',1.1)))+at(-7,44,.43,dust);
 const bristles=at(-87,7,.80,broom())+(b>.2?g('translate(-86 14)',e(0,0,9,9,'#edc773','#aa8b5a',1.3)+p('M-6 7l-4 12l7 -4l4 5l3 -13Z','#c77d82')):'');
 return bristles+at(45,26,.94,cake)+e(-4,61,2,1.8,'#bf8d61')+e(4,63,2.2,1.6,'#bf8d61')+e(12,61,2.1,1.8,'#bf8d61');
}
module.exports={title:'Happy Birthday, Broom!',slug:'happy-birthday-broom',color:'#a96981',logline:"A broom in a party hat steals Hipi's birthday welcome. Hipi recruits the accidental guest for a surprise of his own.",scenes,prop,accessory};
