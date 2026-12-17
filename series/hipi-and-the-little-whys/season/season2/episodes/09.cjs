const scenes=[
 {chapter:'Mission to the sofa moon',set:'living-room',cast:['hipi','mimi','ricky'],mood:'rush',sound:'bell',action:'build',table:false,laugh:[1,4],shots:['detail','action','speaker','reverse','wide','pair'],lines:[
 ['mimi','Captain Hipi, our spaceship is nearly ready. One cardboard box, two cushions, zero actual engines.'],
 ['hipi','Perfect. Actual engines would make it very hard to park behind the sofa.'],
 ['ricky','This round window shows the planets I painted on a wheel. I turn this handle outside.'],
 ['mimi','Can our first mission be a delivery? The moon is waiting for its lunch.'],
 ['hipi','I packed one pretend sandwich. It weighs absolutely nothing and has surprisingly strong mustard.'],
 ['ricky','I will work the moving sky. You two can tell me what the planets look like.']]
 },{chapter:'Liftoff and a sock',set:'living-room',cast:['hipi','mimi','ricky'],mood:'play',sound:'wind',action:'test',table:false,laugh:[3],shots:['wide','speaker','action','detail','reverse','pair'],lines:[
 ['hipi','Seat cushions ready. Sandwich ready. Count down, Crew Mouse. Start with three.'],
 ['mimi','Three! Two! One! Blast off! Shake your knees to make the ship rumble.'],
 ['ricky','Here comes the first star. I am rolling it past the window now.'],
 ['mimi','Captain, something stripy is orbiting us. Correction. Your sock is hanging off my ear.'],
 ['hipi','My right foot has discovered a cold planet. Send down the emergency sock.'],
 ['ricky','Did you see the star wink? I drew a tiny eyelid just for that.']]
 },{chapter:'The sneezy planet',set:'shadow-room',cast:['hipi','mimi','ricky'],mood:'wonder',sound:'chime',action:'inspect',table:false,laugh:[1,5],shots:['detail','pair','reverse','detail','speaker','action'],lines:[
 ['mimi','A round green planet with three bumps. Could that be the moon waiting for lunch?'],
 ['hipi','It looks like a gigantic pea. I would usually ask a gigantic fork.'],
 ['ricky','Look for the little speckles. I painted those bumps as pepper pots.'],
 ['mimi','Then it is Planet Pepper! Everybody take one very careful imaginary sniff.'],
 ['hipi','Ah, ah, ah! Close the sandwich! We are coming in for a sneeze!'],
 ['ricky','I felt the whole box jump. Did the pepper pots do their little dance?']]
 },{chapter:'Planet Too Fast',set:'shadow-room',cast:['mimi','hipi','ricky'],mood:'rush',sound:'wood',action:'test',table:false,laugh:[0,4],shots:['action','detail','speaker','pair','reverse','detail'],lines:[
 ['hipi','Full pretend speed! We have a very important appointment with an imaginary lunch.'],
 ['ricky','Turning faster, Captain. Here comes the planet with the enormous tumbling rings.'],
 ['mimi','Green, pink, blue, green! All I can see is a stripey pancake!'],
 ['hipi','Slow down. We might have flown past our moon three times already.'],
 ['mimi','Good thing pretend sandwiches do not get travel sick. This one looks pale.'],
 ['ricky','Was my comet in there anywhere? It has seven spots on its tail.']]
 },{chapter:'The empty seat',set:'living-room',cast:['hipi','ricky','mimi'],mood:'hush',sound:'cloth',action:'listen',table:false,laugh:[2],shots:['wide','reverse','speaker','pair','detail','action'],lines:[
 ['hipi','Ricky, you keep asking what we saw. Can you see anything from your handle?'],
 ['ricky','Quite a lot of brown cardboard. I know all its dents by name.'],
 ['mimi','I think this dent is called Gerald. It has a rather serious chin.'],
 ['ricky','I wanted to see my planets move too. But who would turn the sky?'],
 ['hipi','The captain, for a start. Come sit in my cushion. You can be the lookout.'],
 ['ricky','Really? Give me a moment. I want to see the very first star wink.']]
 },{chapter:'Everyone gets a window',set:'shadow-room',cast:['mimi','ricky','hipi'],mood:'warm',sound:'wood',action:'test',table:false,laugh:[2,5],shots:['detail','speaker','action','reverse','pair','detail'],lines:[
 ['hipi','I turn the handle one little click and stop. Look out on your left.'],
 ['ricky','It winked! My own little star winked right at me. Another click, please.'],
 ['mimi','There are the pepper pots! Even their lids look as if they might sneeze.'],
 ['ricky','Wait at the comet. One, two, three, four, five, six, seven bright spots.'],
 ['hipi','I can hear you counting from out here. That is much better than hearing only knees rumbling.'],
 ['mimi','My turn to crank. Captain, take your sock and report to the window.']]
 },{chapter:'Lunch on the moon',set:'shadow-room',cast:['ricky','hipi','mimi'],mood:'play',sound:'tap',action:'celebrate',table:false,laugh:[1,4],shots:['action','detail','pair','speaker','reverse','wide'],lines:[
 ['ricky','That silver moon has a huge round mouth. There is our customer! Prepare to deliver lunch.'],
 ['hipi','Dear Moon, one invisible sandwich with extremely visible mustard. Please sign this crumb.'],
 ['mimi','I made the moon open its mouth. Slide the sandwich through the little flap.'],
 ['ricky','It went in one side of the box. Where does a pretend lunch come out?'],
 ['hipi','Behind my left cushion! The moon sent back the crusts. A very particular customer.'],
 ['mimi','Fold the flap. Next delivery, one enormously important sandwich for the hungry captain.']]
 },{chapter:'The Captain’s review',set:'living-room',cast:['rocky','hipi','ricky','mimi'],mood:'warm',sound:'chime',action:'celebrate',table:false,laugh:[2,5],shots:['wide','pair','detail','reverse','speaker','action'],lines:[
 ['rocky','I heard there is a trip to the moon leaving from behind this sofa. Any seats left?'],
 ['ricky','Two seats and one job turning the stars. We swap at every planet now.'],
 ['hipi','The window seat has a wonderful view. The handle seat has an excellent dent called Gerald.'],
 ['mimi','Here is your ticket, Rocky. Bring your knees for rumbling and your nose for pepper.'],
 ['rocky','Can I take my real sandwich along? I would like to eat it myself.'],
 ['hipi','Of course. If the moon opens its mouth, tell it the kitchen is closed.']]
 }];
function prop({scene,t,beat,beatU,C,W}){
 const {p,e,g,line,repeat}=C,ink='#534454',phase=beat+beatU;
 const clamp=v=>Math.max(0,Math.min(1,v));const smooth=v=>{v=clamp(v);return v*v*(3-2*v);};
 function star(x,y,z,fill='#ffe49c'){return g('translate('+x+' '+y+') scale('+z+')',p('M0 -10l3 6l7 1l-5 5l1 7l-6 -3l-6 3l1 -7l-5 -5l7 -1Z',fill));}
 function planet(kind,x,y,z=1){
   const shapes=[star(0,0,1.65)+e(-5,-2,1.3,1.7,ink)+line('M2 -2q3 2 6 -1',ink,1.2), e(0,0,16,16,'#9ac889')+repeat(3,i=>g('translate('+(-9+i*10)+' '+(-8+(i%2)*9)+')',p('M-2 -3l4 -1l2 8l-6 1Z','#e4b18b',ink,.75)+e(0,-3,2.7,1.1,'#e4d6bd',ink,.6))),
     e(0,0,12,12,'#ed9eaa')+g('rotate(-20)',e(0,0,24,6,'none','#efc487',3)),
     p('M-23 13q10 -19 32 -22q-9 13 -32 22Z','#e8b886')+e(10,-7,8,8,'#efcf93')+repeat(7,i=>e(-16+i*3.5,8-i*2,1,1,'#fff6ca')),
     e(0,0,18,18,'#e7dfbf')+e(-7,-5,4,3,'#d1c6a6')+e(6,-6,2,2,ink)+e(4,5,5,4,ink)+e(15,1,2.6,2,'#d1c6a6')];
   return g('translate('+x+' '+y+') scale('+z+')',shapes[kind]);
 }
 const labels=[0,0,1,2,0,3,4,4];
 const k=labels[scene],speed=scene===3?7:1.2,offset=scene===3&&beat<4?t*speed:scene===5?Math.min(3,Math.floor(phase*.82)):k;
 const wheel=g('translate(-17 -16)',W.r(-52,-38,108,76,'#454867',ink,2.3,19)+repeat(9,i=>star(-42+i*11,-25+(i*13)%50,.17+(i%3)*.04,'#f7e4ae'))+
     (scene===3&&beat<4?repeat(3,i=>{const n=Math.floor(offset+i)%5,x=-35+((offset+i*1.22)%3)*24;return planet(n,x,-6+6*Math.sin(i+t*4),.58);}):planet(Math.floor(offset)%5,5*Math.sin(t*.85),2*Math.sin(t*1.4),1.43)));
 const handleAngle=scene===3&&beat<4?t*340:scene===5?Math.floor(phase)*45+45*smooth((phase%1)*2):t*37;
 const crank=g('translate(94 -9)',e(0,0,12,12,'#9a8b9e',ink,2)+g('rotate('+handleAngle+')',line('M0 0l20 3','#755766',5)+e(21,3,6,6,'#d6a37d',ink,1.5)));
 const sock=scene===1?g('translate('+(28+16*Math.sin(t*2))+' '+(-54+5*Math.sin(t*4))+') rotate('+(15*Math.sin(t*3))+')',p('M-7 -9H3l-2 12l10 6q1 7 -8 6l-15 -8Z','#acd0c5',ink,1.2)+line('M-6 -5h7m-8 5h7','#e4bd88',2)): '';
 const sandwich=g('translate('+(scene===6?(-39+24*Math.sin(phase)):42)+' '+(scene===6?33:38)+') rotate(-7)',p('M-16 5l6 -14l28 10l-4 8Z','#edc983',ink,1.3)+p('M-13 3l4 -8l23 7l-3 4Z','#fff2c9'));
 const rumble=scene===1||scene===3?Math.sin(t*(scene===3?11:7))*1.9:0;
 return g('translate('+rumble+' '+(Math.abs(rumble)*.6)+')',e(0,71,120,6,'#69536322')+p('M-100 -45L-55 -64L98 -44L100 52L48 70L-100 53Z','#c89d71',ink,2.6)+p('M69 -43l29 -1l2 96l-31 10Z','#b48668',ink,1.8)+p('M-100 -45l24 -20l141 10l4 14Z','#e5ba88',ink,1.9)+wheel+W.r(-70,-54,110,77,'none','#a48367',2.6,19)+line('M-86 34q63 13 143 10','#a77d5f',1.5)+repeat(3,i=>e(-70+i*18,38,4.5,3.5,['#d88687','#e5bd70','#81b8ad'][i],ink,1))+crank+sock+(scene===0||scene>=6?sandwich:'')+(scene===4?g('translate(47 27)',p('M-5 3l11 -9l4 9l-5 3Z','none','#8e6c59',1.5)):''));}
function accessory({name,scene,t,C}){if(scene===0||!['hipi','ricky'].includes(name)||name==='hipi'&&scene===5||name==='ricky'&&scene<4)return '';return C.g('translate(115 36) rotate(-5)',C.p('M-39 2l2 -19q36 -13 61 5l8 12l-32 -2Z','#b9c6d0','#675e70',2)+C.p('M-34 0q28 -4 65 1q-12 8 -34 6Z','#7b83a1','#675e70',1.5)+C.e(-4,-12,4.2,4.2,'#f1cd7e'));}
module.exports={title:'The Captain and the Cardboard Moon',slug:'the-captain-and-the-cardboard-moon',color:'#626487',logline:'While Hipi delivers an invisible sandwich to the moon, Ricky wonders when the friend turning the sky will get a window seat.',scenes,prop,accessory};
