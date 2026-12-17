const scenes=[
 {chapter:'Lunch says hello',set:'park',cast:['hipi','rocky','mimi'],mood:'play',sound:'wood',action:'inspect',table:false,laugh:[1,4],shots:['action','speaker','detail','pair','reverse','detail'],lines:[
 ['rocky','I made a little picnic table. Would anyone like to meet my strawberry jelly?'],
 ['hipi','Good afternoon, jelly. Look, it bowed! That is one very well-mannered pudding.'],
 ['mimi','Your cup bowed too. So did the spoon. I do not like the way my lunch is behaving.'],
 ['rocky','Keep your paws still. The table only tips when somebody leans on this corner.'],
 ['hipi','Please excuse my elbow. Apparently it asked the entire picnic to dance.'],
 ['mimi','We can catch the answer before we have to catch the lunch.']],
 },{chapter:'The spoon sled',set:'park',cast:['buddy','rocky','hipi'],mood:'rush',sound:'tap',action:'test',table:false,laugh:[2],shots:['detail','action','pair','reverse','speaker','detail'],lines:[
 ['buddy','A spoon just skied off the edge! I caught it before it landed in the grass.'],
 ['rocky','Help me lift the food onto the blanket. We can investigate an empty table.'],
 ['hipi','Good plan. A jelly investigation leaves extremely interesting evidence on your shirt.'],
 ['buddy','I will put this carrot on the bare top. Press that corner again.'],
 ['rocky','There goes the carrot. Press the other corner and it rolls straight back.'],
 ['hipi','One small carrot, two journeys, absolutely no idea where it is going.']],
 },{chapter:'Under the table',set:'park',cast:['mimi','hipi','rocky'],mood:'hush',sound:'wood',action:'inspect',table:false,laugh:[1,5],shots:['wide','detail','reverse','speaker','detail','action'],lines:[
 ['mimi','I am small enough to see underneath. Hipi, tell me when you press.'],
 ['hipi','Pressing now. I can see one mouse bottom and zero scientific results.'],
 ['mimi','This foot lifts a little off the ground. Now press the opposite corner.'],
 ['rocky','Another foot lifted instead! Both feet should touch the ground at once.'],
 ['mimi','Slide this paper under the foot while it is up. See the narrow gap?'],
 ['hipi','Big enough for paper. Too narrow for me to build a holiday home.']],
 },{chapter:'A rock too far',set:'park',cast:['buddy','mimi','rocky'],mood:'play',sound:'tap',action:'test',table:false,laugh:[0,4],shots:['detail','pair','action','reverse','detail','wide'],lines:[
 ['buddy','My name is Buddy. My assistant today is a rock. Rocky, meet Rock.'],
 ['rocky','Hello, Rock. Can you fit under that raised foot and help it stand steady?'],
 ['mimi','Oh dear. That rock is taller than the gap. Now the table leans the other way.'],
 ['buddy','The carrot has changed stations. It is taking the express train to my paw.'],
 ['rocky','Thank you for applying, Rock. We will call you if we ever need a mountain.'],
 ['mimi','We need something we can make just a little bit thicker, then stop.']],
 },{chapter:'One fold at a time',set:'park',cast:['mimi','poppy','rocky'],mood:'wonder',sound:'paper',action:'build',table:false,laugh:[4],shots:['detail','speaker','action','detail','pair','reverse'],lines:[
 ['poppy','I brought a spare paper napkin. One layer slides right into the gap.'],
 ['mimi','Fold it in half. That gives us two layers. Tuck it under and give the top a tap.'],
 ['rocky','Still a little knock. The carrot moves, but it only travels a carrot’s whisker.'],
 ['poppy','Carrots have whiskers? Mine must have shaved this morning. Let me fold it again.'],
 ['rocky','Four layers! Both feet stay down. The carrot has finally found its parking place.'],
 ['mimi','Try pressing all four corners. We should test the whole table.']],
 },{chapter:'The pudding exception',set:'park',cast:['hipi','buddy','rocky'],mood:'rush',sound:'tap',action:'test',table:false,laugh:[2,5],shots:['wide','action','detail','reverse','speaker','pair'],lines:[
 ['rocky','Plate, spoon, cup, and at last my strawberry jelly. Everything is back on the table.'],
 ['buddy','The cup stays put. The spoon stays put. Hipi, why are your eyes so enormous?'],
 ['hipi','The jelly is dancing again! Nobody told the jelly we finished fixing things.'],
 ['rocky','Hold the plate and look at its rim. Is the plate moving too?'],
 ['buddy','The plate is perfectly still. The jelly wiggles on top when you set it down.'],
 ['hipi','Aha. It is an independent pudding. It makes its own decisions.']],
 },{chapter:'The wobble game',set:'park',cast:['kitty','mimi','hipi','rocky'],mood:'play',sound:'cloth',action:'celebrate',table:false,laugh:[2,4],shots:['pair','action','detail','speaker','reverse','wide'],lines:[
 ['kitty','I missed the investigation. Can you show me what a fixed picnic looks like?'],
 ['mimi','Play our game. I tap the plate and you tell me which thing wiggles.'],
 ['kitty','The jelly! Now Hipi is doing it with his cheeks. Those are not part of the picnic.'],
 ['hipi','New round. I tap absolutely nothing. Watch very closely and use your detective eyes.'],
 ['rocky','Your eyebrows are doing a little dance. You cannot blame a napkin for those.'],
 ['kitty','My turn! Everybody keep still except the friend who wants a spoon.']],
 },{chapter:'A parcel for Rock',set:'park',cast:['buddy','hipi','rocky','poppy'],mood:'warm',sound:'chime',action:'celebrate',table:false,laugh:[1,5],shots:['wide','detail','pair','action','reverse','speaker'],lines:[
 ['poppy','That was the first picnic where we ate the thing we were investigating.'],
 ['hipi','I checked every spoonful. All of it was completely and deliciously wobbly.'],
 ['rocky','The napkin stays under the foot until we pack up. What shall we do with our rock?'],
 ['buddy','Give it an important job. It can hold down the corner of our picnic blanket.'],
 ['poppy','The wind can blow now. The blanket stays put and the table stays still.'],
 ['hipi','One last question. If lunch has finished, why is my tummy still applauding?']]
 }];
function prop({scene,t,beat,beatU,C,W}){
 const {g,p,e,line,repeat}=C,ink='#664d49',phase=beat+beatU;
 const prog=n=>Math.min(1,Math.max(0,phase-n));
 const rock=(x,y,k)=>g('translate('+x+' '+y+') scale('+k+')',p('M-18 7Q-15 -7 -5 -10Q2 -18 10 -9L19 4Q21 11 7 12H-12Z','#a8a9ae',ink,1.9)+line('M-8 -4q6 -5 11 -3','#d6d1c2',1.8));
 const carrot=x=>g('translate('+x+' -20) rotate(-12)',p('M-19 1Q-23 -7 -11 -7L18 -1Q24 2 17 4L-14 7Z','#efab61',ink,1.5)+line('M-18 -1l-9 -5m9 8l-13 1','#79a776',2.9));
 const jig=(scene===0?.9:scene===5?Math.max(.08,1-prog(4)):.4)*Math.sin(t*6.7);
 const plate=g('translate(-4 -25)',e(0,0,35,8,'#fff2d1',ink,2)+e(0,-1,28,4,'none','#b1c6c5',1.2));
 const jelly=g('translate(-4 -29) skewX('+jig*8+') scale('+(1+.035*jig)+' '+(1-.045*jig)+')',p('M-25 3Q-25 -6 -21 -19Q-20 -28 -14 -28Q-10 -34 -3 -29Q4 -35 11 -29Q19 -29 21 -19L25 2Q7 11 -25 3Z','#ec9399',ink,1.7)+line('M-15 -19l-4 16m15 -19l-1 19m12 -18l4 16','#f6bcc0',2.1)+e(-3,-29,6,4,'#dc626a',ink,1.1));
 const mug=g('translate(45 -25)',e(10,-11,6,4,'none','#6d8292',2.3)+W.r(-10,-21,20,21,'#a5d2ce',ink,1.8,3)+e(0,-21,10,2.6,'#d9ebe0',ink,1.1));
 const spoon=g('translate(-60 -18) rotate(-8)',line('M-13 -2l22 1','#70838f',2.8)+e(13,0,6,3.4,'#bfcbd0',ink,1));
 const tip=scene<4?3.5*Math.sin(t*(scene===2?1.3:2)):scene===4?3*(1-prog(4))*Math.sin(t*2):0;
 let dish=scene===0||scene>=5?plate+(scene===7&&beat>=1?e(-7,-24,4,1.4,'#e5a1aa'):jelly)+mug+spoon:scene===1&&beat<2?g('translate('+(-54*prog(0))+' '+(32*prog(0))+')',spoon):carrot(-4+tip*13);
 const leg=(x,len)=>p('M'+x+' -8l12 1l3 '+len+'l-9 1Z','#bc8b65',ink,2)+line('M'+(x+5)+' 1l5 '+(len-11),'#dfb284',1.2);
 let folded='';
 if(scene===2&&beat>=4||scene===4||scene>=5){const layers=scene===4?(beat<1?1:beat<3?2:4):scene===2?1:4;
 folded=g('translate(82 62)',repeat(layers,i=>p('M-18 '+(-i*2)+'l26 -2l6 3l-30 3Z',i%2?'#f3d6c3':'#f6e6cb','#b19083',.8)));}
 if(scene===3)folded=rock(86+34*(1-prog(1))+35*prog(5),60,1.05);
 let blanket=scene===7?p('M-148 45l47 -12l53 28l-69 18Z','#d4b7b6',ink,1.5)+repeat(4,i=>line('M'+(-132+i*11)+' '+(46-i*1.7)+'l31 17','#f7ddc5',2.5)):'';
 if(scene===7&&beat>=3)blanket+=rock(-121,51,.60);
 return blanket+e(0,70,107,7,'#775c5b23')+g('rotate('+tip+' 0 8)',g('translate(0 -12)',leg(-49,61)+leg(84,58))+leg(-81,68)+leg(68,64)+p('M-101 -19L44 -31L104 -19L-39 -3Z','#ebbd88',ink,2.7)+p('M-101 -19l62 16l143 -16v9L-39 7l-62 -16Z','#c58e66',ink,2.3)+line('M-86 -17l47 10l118 -12','#f3d4a8',1.6)+dish)+folded;
}
module.exports={title:'The Picnic That Wobbled',slug:'the-picnic-that-wobbled',color:'#bc756c',logline:'A runaway carrot helps Mimi fix Rocky’s picnic table, but one strawberry pudding refuses to sit still.',scenes,prop};
