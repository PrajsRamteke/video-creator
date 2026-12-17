// Original modular environment drawings. Each library item fits a 200 by 160 view.
const World=(()=>{
const {p,e,g,line,repeat}=typeof Cast!=='undefined'?Cast:require('./cast.cjs');
const ink='#453b46',wood='#c88a58',cream='#fff2cc',green='#88b85c',leaf='#448d63',blue='#8ad7e8',red='#eb6963',pink='#ef95ac',yellow='#ffcc58',purple='#aa8bc5';
const r=(x,y,w,h,f,s='none',sw=3,rx=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`;
const shape=(d,f,w=3)=>p(d,f,ink,w), bar=(d,c,w=3)=>line(d,c,w);
const tr=(x,y,s,svg)=>g(`translate(${x} ${y}) scale(${s})`,svg);
const wheel=(x,y)=>e(x,y,16,16,'#41434e',ink,3)+e(x,y,8,8,'#aaa9b1');
const glass=(x,y,w,h)=>r(x,y,w,h,blue,ink,3,3)+p(`M${x+3} ${y+h*.65}l${w*.45} -${h*.56}h${w*.15}l-${w*.55} ${h*.82}Z`,'#bcebf1');
const flower=(x,y,c,s=1)=>tr(x,y,s,repeat(5,i=>g('rotate('+i*72+')',e(0,-6,4.7,6.8,c)))+e(0,0,3.7,3.7,'#ffd557'));
const bush=(c=green)=>shape('M13 132Q7 111 28 106Q21 82 46 80Q52 51 80 61Q100 33 126 64Q155 52 166 80Q195 86 186 106Q201 133 174 137Q93 145 13 132Z',c)+bar('M42 107q3 6 7 0m46 -32q4 6 8 0m43 36q4 5 7 -1',leaf,3.4);
function tree(c=green,fruit=false){return shape('M78 144Q94 128 88 85L64 67L69 61L94 76L107 45L114 50L106 84L134 66L139 71L110 96Q106 129 121 143Q102 151 78 144Z',wood)+tr(6,-34,.94,bush(c))+tr(18,-48,.79,bush(c))+ (fruit?[[62,53],[109,33],[139,60],[88,70]].map(([x,y])=>e(x,y,7,7,yellow)).join(''):'');}
const window4=(x,y,w,h)=>glass(x,y,w,h)+bar(`M${x+w/2} ${y+2}v${h-4}m-${w/2} -${h/2}h${w}`,'#577281',2.7);
function house(kind){const clinic=kind==='clinic',school=kind==='school',shop=kind==='shop',garage=kind==='garage',apt=kind==='apartment';let s=r(29,59,143,87,clinic?'#ffebcf':apt?'#efb1af':'#ffdb90',ink,3,4);
 if(shop){s+=r(32,34,136,30,yellow,ink,3,4)+shape('M27 60H174L189 89Q183 102 167 91Q157 103 145 91Q130 102 119 91Q105 103 94 91Q78 103 69 91Q55 103 45 91Q29 101 14 91Z',red)+p('M49 62H70L65 89Q55 99 43 90Z M96 62H117L120 90Q106 100 94 90Z M141 62H158L169 90Q157 100 146 90Z','#fff3da')+glass(41,101,61,32)+r(119,101,32,44,wood,ink,2,3)+e(100,48,9,9,'#fff6ce')+p('M94 45q5 -10 11 -3q8 4 0 9l-8 4Z','#ef8d9f');}
 else if(apt){s+=r(23,45,156,20,purple,ink,3,3)+repeat(6,i=>window4(42+i%3*44,75+Math.floor(i/3)*30,25,20));}
 else {s+=shape('M18 62L96 12L183 59L176 72L99 29L24 75Z',garage?yellow:clinic?blue:red);
 if(garage)s+=r(47,78,108,69,'#73b4d4',ink,3,3)+repeat(5,i=>bar('M51 '+(89+i*11)+'h99','#5190b3',2));
 else{s+=window4(42,91,35,34)+r(110,86,36,60,clinic?blue:red,ink,3,14)+e(139,121,2.4,2.4,ink)+(clinic?p('M94 45h9v8h8v8h-8v8h-9v-8h-8v-8h8Z',red):e(99,60,13,13,blue,ink,3)+bar('M87 60h24m-12 -12v24',ink,2));}
 if(school)s+=bar('M100 18V0',ink)+p('M102 0q14 6 25 1l-3 11q-12 4 -22 -1Z',red);}
 return s;}
function vehicle(kind){const bus=kind==='bus';if(kind==='car'||bus){return shape(bus?'M15 40Q17 26 36 26H158Q177 26 180 42L189 114Q186 126 174 126H21Q10 124 11 109Z':'M13 102Q14 84 43 81L62 51Q69 39 92 39H124Q138 40 146 56L157 80Q181 82 185 100L187 120H14Z',bus?yellow:red)+
 (bus?repeat(5,i=>glass(25+29*i,42,22,32)):glass(60,51,34,28)+glass(100,51,33,28))+r(17,109,165,12,bus?'#dc9d36':'#b45053','none',0,4)+e(180,100,6,7,cream)+wheel(48,123)+wheel(148,123);}
 if(kind==='bike')return [49,151].map(x=>e(x,113,28,28,'none',ink,6)+repeat(8,i=>g('rotate('+i*45+' '+x+' 113)',bar('M'+x+' 113v-24','#a2a3a5',1.5)))).join('')+bar('M49 114L81 73L103 113L50 113M103 113L135 69L81 73M151 113L129 47L118 45M80 72L74 59','#43759c',6)+bar('M62 59h23',ink,6)+shape('M140 61h34l-4 19h-25Z',wood);
 if(kind==='skateboard')return g('rotate(-5 100 100)',shape('M19 92Q62 107 166 92Q185 88 180 99Q171 114 38 112Q23 111 19 92Z',yellow)+e(51,121,7,8,ink)+e(152,121,7,8,ink));
 if(kind==='kick-scooter')return wheel(48,125)+wheel(160,125)+bar('M42 114h83l21 -22l-12 -64',purple,8)+bar('M121 29h25',ink,7);
 return wheel(48,124)+wheel(150,124)+shape('M20 112Q22 76 51 73Q74 72 76 107H107Q124 96 126 66L122 42L135 35L155 97Q179 100 180 116L168 119Q142 95 131 123H72Q60 93 34 117Z','#efa0b3')+r(36,61,38,12,ink,'none',0,6);}
function fence(kind){let s=bar('M10 97H192M10 121H192',kind==='picket'?'#bbb5a4':wood,9);
 return s+repeat(6,i=>g('translate('+i*32+' 0)',shape('M8 141V78L18 67L28 78V141Z',kind==='picket'?'#fff8e8':'#d99a63')));}
function basket(){return bar('M51 93Q64 0 112 42Q130 53 132 95',ink,12)+bar('M51 93Q64 0 112 42Q130 53 132 95','#dc9d53',6)+shape('M23 83H168L156 138Q100 151 38 138Z','#e3a54c')+repeat(6,i=>bar('M'+(37+i*19)+' 93l12 39','#c58a39',3))+bar('M34 104h125m-120 17h113','#efc474',5);}
const bench=()=>shape('M31 96h12l-6 43H25Z M149 96h11l14 43h-12Z','#635c5d')+r(24,51,149,34,'#e4a95e',ink,3,6)+bar('M31 68h136','#b67a45',2)+r(19,93,162,14,wood,ink,3,5);
const picnicTable=()=>shape('M49 77h13L43 142H28Z M139 77h13l22 65h-15Z',wood)+r(14,74,173,15,wood,ink,3,5)+r(10,112,47,10,wood,ink,3,3)+r(144,112,46,10,wood,ink,3,3)+shape('M63 74h76l-37 46Z','#fff2da')+bar('M74 77l31 32m-14 -32l23 23m-34 -8l16 -15m-4 27l30 -27','#e68181',5);
function bridge(){return shape('M4 103Q100 40 196 103L190 119Q100 67 9 120Z','#e9b779')+repeat(7,i=>{const x=14+i*28,y=75-25*Math.sin(i*Math.PI/6);return r(x,y,6,32,wood,ink,2,3);})+p('M10 79Q100 23 191 78L189 84Q100 33 10 87Z',wood,ink,2.5);}
function sofa(){return r(22,53,156,78,purple,ink,3,17)+r(32,96,134,34,'#b89cce',ink,3,10)+r(13,79,26,49,purple,ink,3,11)+r(161,79,26,49,purple,ink,3,11)+r(35,130,10,13,wood)+r(157,130,10,13,wood)+g('rotate(-9 65 91)',r(47,76,35,28,yellow,ink,2,5))+g('rotate(12 128 90)',r(111,76,34,27,pink,ink,2,5));}
const plant=()=>bar('M101 99V56M100 81L75 61M101 71L128 50',leaf,5)+g('rotate(-38 79 64)',e(79,64,11,21,green,leaf,2))+g('rotate(37 123 54)',e(123,54,11,21,green,leaf,2))+e(99,47,10,19,leaf)+shape('M69 98H133L124 140H79Z','#eaa16a')+r(65,91,71,12,'#f1b981',ink,3,4);
const books=()=>repeat(3,i=>r(39+i*4,116-17*i,109,16,[yellow,'#64b8ba',red][i],ink,2.7,4)+r(49+i*4,120-17*i,91,7,cream,'none',0,2));
const cupboard=()=>r(34,27,132,115,'#bc9ad3',ink,3,6)+bar('M100 30v108',ink,2.5)+r(85,79,5,18,cream,'none',0,2)+r(110,79,5,18,cream,'none',0,2);
const road=(kind)=>kind==='curve'||kind==='junction'?p(kind==='curve'?'M24 150Q22 46 175 34':'M101 10V136M20 79H181','none','#787a90',44)+p(kind==='curve'?'M24 150Q22 46 175 34':'M101 10V136M20 79H181','none','#fff8ec',3).replace('/>',' stroke-dasharray="11 10"/>'):r(6,54,188,68,'#777c8d',ink,3,5)+(kind==='crosswalk'?repeat(6,i=>p('M'+(20+i*27)+' 66h15l-9 39h-15Z',cream)):repeat(6,i=>r(14+i*31,86,19,4,cream)));
function sign(kind){const txt=(x,y,s,z)=>`<text x="${x}" y="${y}" font-family="Arial,sans-serif" font-weight="bold" font-size="${z}" text-anchor="middle" fill="${kind==='stop'?'white':ink}">${s}</text>`;let s=r(96,60,8,86,'#a3a4a2',ink,2,3);
 if(kind==='light')return s+r(78,10,44,96,'#414b52',ink,3,11)+[red,yellow,'#67bc7a'].map((c,i)=>e(100,30+28*i,11,11,c,ink,2)).join('');
 if(kind==='stop')return s+shape('M81 18h36l20 19v30l-20 18H81L62 67V37Z',red)+txt(99,59,'STOP',18);
 if(kind==='yield')return s+shape('M58 21H142L100 91Z',red)+p('M70 28h59l-29 49Z',cream);
 if(kind==='speed')return s+e(100,52,34,34,cream,red,6)+txt(100,63,'30',30);
 if(kind==='no-parking')return s+e(100,52,33,33,'#4c84bd',red,5)+bar('M79 30l43 43',red,6);
 if(kind==='direction')return s+shape('M50 22H125L145 38L125 52H50Z',wood)+shape('M139 58H74L55 71L74 86H139Z',wood);
 if(kind==='crossing')return s+shape('M100 10L142 52L100 94L58 52Z',yellow)+e(103,36,4,4,ink)+bar('M102 44l-7 12l-12 8m14 -12l15 5m-13 1l12 13m-15 -13l-7 15',ink,4);
 return s+r(69,19,62,68,'#6486c6',ink,3,5)+txt(100,66,'P',43);}
const items={};
function item(id,svg){items[id]=svg;}
for(const key of ['house','shop','garage','apartment','school','clinic'])item(key,house(key));
for(const key of ['car','bus','scooter','bike','skateboard','kick-scooter'])item(key,vehicle(key));
for(const key of ['road','curve','junction','crosswalk'])item(key,road(key));
for(const key of ['stop','yield','light','speed','no-parking','direction','parking','crossing'])item(key,sign(key));
item('tree',tree());item('blossom-tree',tree('#e9a0ac')+flower(63,50,'#fff1cf',.7));item('autumn-tree',tree('#edb953'));item('fruit-tree',tree(green,true));item('pine',shape('M91 144v-32H49l20 -24H56l22 -26H70l30 -47l31 47h-8l23 26h-14l20 24h-45v32Z','#508f75'));
item('bush',bush());item('hedge',r(15,102,171,35,wood,ink,3,3)+tr(5,10,.95,bush()));item('flower-bush',bush()+flower(67,93,'#ff9ead')+flower(112,82,'#fff0d0')+flower(138,111,'#ff9ead'));
item('flowers',bar('M72 133L61 95M97 134L99 68M119 132L139 93',leaf,5)+flower(61,88,pink,1.5)+flower(100,64,yellow,1.6)+flower(139,89,pink,1.5));item('grass',shape('M53 128Q50 99 35 86Q57 86 73 109Q70 80 80 66Q96 83 94 113Q102 81 122 77Q118 96 115 111Q136 96 155 101L136 128Z',green));item('stones',shape('M17 131Q25 82 67 82Q98 82 108 128Q92 141 17 131Z','#a8a4a9')+shape('M115 132Q128 99 153 105Q173 108 179 132Z','#c4bfc0'));
item('stump',shape('M57 57Q59 108 37 132Q64 145 85 131Q108 146 135 132Q158 139 171 123Q142 110 143 55Z',wood)+e(100,59,44,14,'#efc18c',ink,3)+e(101,59,25,6,'none','#be8551',2));item('picket-fence',fence('picket'));item('wood-fence',fence('wood'));item('stone-wall',repeat(8,i=>r(10+i%4*45+(i>=4?4:0),80+Math.floor(i/4)*25,44,24,i%3===0?'#b9b5bb':'#cac5c6',ink,1.8,6)));
item('stepping-stones',repeat(4,i=>e(43+(i%2)*80,58+Math.floor(i/2)*51+(i%2)*11,31,12,'#e9d7b7',ink,2)));item('pavement',repeat(4,i=>shape('M'+(14+i*39)+' 78h39l-10 37h-39Z','#d9cdd0',2)));
item('bench',bench());item('picnic-table',picnicTable());item('bridge',bridge());item('basket',basket());item('water-bottle',r(84,47,34,89,blue,ink,3,8)+r(89,37,23,16,'#547ba5',ink,2.5,4)+r(89,70,6,40,'#ceeff1','none',0,3));
item('pond',p('M10 98Q17 53 109 52Q180 49 188 99Q188 131 97 135Q16 139 10 98Z','#79c8d9','#599f9a',3)+e(63,99,14,4,leaf)+e(139,87,15,5,green)+bar('M77 116q12 3 27 -1M86 76q9 3 18 0','#d4f2e8',3));
item('sun',e(100,78,33,33,yellow)+repeat(10,i=>g('rotate('+36*i+' 100 78)',bar('M100 32v-11','#f5bb54',5))));item('cloud',p('M28 111Q13 90 34 82Q32 64 55 64Q64 35 92 50Q116 32 134 61Q162 54 167 82Q191 78 191 99Q191 112 169 113Z','#fff9ed'));item('hills',shape('M0 134Q53 44 97 83Q155 23 200 120V146H0Z',green,2));
item('mailbox',r(91,83,12,60,wood,ink,3)+shape('M49 92V59Q50 34 76 36H136Q156 40 156 61V92Z',red)+bar('M76 38q17 3 17 24v28m-28 -27h20',ink,3));
item('street-lamp',r(95,43,8,100,'#64716a',ink,2,4)+shape('M80 41L87 72H111L120 41Z','#ffe4a2')+shape('M75 42L100 21L125 42Z','#687674'));
item('bus-stop',r(29,55,7,88,blue,ink,2)+r(157,55,7,88,blue,ink,2)+r(39,53,115,72,'#b6e1e4',ink,2)+tr(39,65,.57,bench())+shape('M18 50Q27 25 52 26H146Q169 25 181 50Z','#589bc7'));
item('hydrant',r(80,55,40,79,red,ink,3,9)+e(100,55,21,15,red,ink,3)+r(67,78,66,17,red,ink,3,5)+r(71,130,58,9,red,ink,3,3));
for(const [key,c] of [['trash-bin','#68ac89'],['recycle-bin','#669fcb']])item(key,shape('M64 61H137L127 140H74Z',c)+r(57,50,86,14,c,ink,3,4)+bar('M84 77l4 44m20 -43l-2 44',cream,3));
item('traffic-cone',shape('M70 129L96 38Q100 28 105 38L133 129Z',red)+p('M83 88h37l5 15H79Z',cream)+r(57,126,87,12,red,ink,3,4));
item('barrier',bar('M43 87v51M153 87v51',ink,7)+r(25,64,150,35,cream,ink,3,3)+repeat(4,i=>p('M'+(32+i*34)+' 67h15l-15 29H'+(20+i*34)+'Z',red)));
item('sofa',sofa());item('armchair',g('translate(25 0) scale(.75 1)',sofa()));item('table',bar('M49 92l-7 45M147 92l8 45',wood,9)+e(100,82,81,20,'#e9ae71',ink,3));item('chair',r(69,43,60,51,wood,ink,3,7)+r(64,96,72,12,wood,ink,3,4)+bar('M73 106l-5 32m58 -32l5 32',wood,7));
item('bed',r(20,65,13,73,purple,ink,3,5)+shape('M29 82L126 66L182 99L80 124L29 106Z','#f9e8be')+shape('M68 81L127 69L180 98V112L80 128Z','#928cc7')+e(58,87,21,8,cream)+r(170,101,10,36,purple,ink,3));
item('wardrobe',cupboard());item('books',books());item('bookshelf',r(24,24,153,115,wood,ink,3,4)+r(33,33,135,97,'#ad744e')+repeat(12,i=>r(40+(i%6)*17,44+Math.floor(i/6)*49,12,34-(i%3)*3,[blue,red,yellow,purple][i%4],ink,1.5,2))+bar('M30 83h142','#e7b47b',6));
item('tv',r(26,31,147,90,'#37465c',ink,3,6)+p('M37 40h122L48 110H37Z','#465570')+r(94,121,12,13,ink)+r(76,134,50,5,ink,'none',0,2));
item('lamp',bar('M100 72v53',wood,7)+e(100,130,28,7,wood,ink,3)+shape('M80 37H119L139 86H60Z',pink));item('rug',e(100,106,86,28,'#e798ab','#bb7088',3)+e(100,106,67,18,'none','#f5bfd0',3));
item('plant',plant());item('hanging-plant',tr(8,18,.83,plant())+bar('M64 99L91 16L120 98',wood,3));item('vase',shape('M85 87H113Q106 102 123 117Q137 143 99 144Q60 143 75 118Q93 100 85 87Z',blue)+tr(35,6,.65,items.flowers));
item('mug',e(128,87,18,16,'none',ink,6)+r(59,64,68,64,'#75bcd8',ink,3,12)+e(93,65,33,7,'#c3e9e4',ink,2));item('plate',e(100,100,75,21,'#fff8ec','#605772',3)+e(100,99,60,13,'none','#b7c8d7',2));item('bowl',shape('M36 84Q48 135 102 137Q152 137 165 84Z',blue)+e(100,84,64,15,'#e4f5ec',ink,3));
item('cutlery',bar('M71 64v69M58 37v24q14 20 26 0V37M71 38v27M127 74v57','#8b96a2',5)+e(127,58,12,21,'#bac2c4',ink,2));item('pot',r(47,75,105,54,red,ink,3,8)+bar('M34 83h15m103 0h15',ink,6)+e(100,72,53,10,red,ink,3)+r(92,57,16,9,ink,'none',0,4));item('pan',e(88,99,52,26,'#59636e',ink,3)+bar('M130 88l44 -22',ink,9));
item('fridge',r(62,15,78,129,'#acd9df',ink,3,8)+bar('M64 72h74m-63 -26v15m0 24v19',ink,3));item('oven',r(47,37,106,103,'#a3a7b1',ink,3,4)+r(60,74,79,49,'#555966',ink,3,4)+repeat(4,i=>e(64+23*i,55,4,4,cream,ink,2)));item('microwave',r(28,56,144,71,'#b8bdc5',ink,3,6)+r(40,67,94,45,'#555b66',ink,2,3)+e(152,79,5,5,cream)+e(152,98,5,5,cream));
item('toaster',r(51,66,100,61,yellow,ink,3,12)+bar('M73 73h54',ink,4)+r(45,125,113,10,ink,'none',0,4));item('kettle',e(139,85,17,28,'none',ink,6)+shape('M69 68L53 66L62 93Q48 132 104 132Q151 132 135 88L125 59H83Z',yellow)+e(104,58,22,5,ink));item('blender',shape('M73 28H129L120 100H86Z',blue)+r(74,21,56,10,ink,'none',0,3)+shape('M83 101H124L139 137H68Z','#89aab0')+e(103,119,6,6,cream,ink,2));
item('clock',e(100,81,45,45,red,ink,3)+e(100,81,37,37,cream,ink,2)+bar('M100 55v26l17 9',ink,4));item('laundry-basket',basket()+p('M39 83Q47 54 71 71Q85 41 103 67Q128 47 148 83Z','#fff5d9',ink,2));
item('swing',bar('M37 142L60 30H144L168 142','#a57d55',7)+bar('M80 32v72m43 -72v72',ink,2)+r(72,105,59,10,red,ink,2,4));
item('slide',bar('M36 137L68 40H99',wood,7)+bar('M50 100h21m-16 -18h20m-15 -18h21',wood,4)+shape('M71 42H98Q118 116 170 123L177 137Q116 144 88 59H72Z',yellow));
item('seesaw',shape('M80 136L100 89L120 136Z',wood)+g('rotate(12 100 93)',r(20,85,159,13,blue,ink,3,5)+bar('M42 84v-14m114 14v-14',ink,4)));item('roundabout',r(95,87,9,48,ink)+e(100,100,75,22,red,ink,3)+bar('M62 95V55q0 -11 12 -11h45q12 0 12 11v38m-33 5V47',yellow,6));
const library={items,r,shape,bar,tr,flower,tree,ink,wood,cream,green,leaf,blue,red,pink,yellow,purple,glass,window4};
const finish=typeof finishWorld!=='undefined'?finishWorld:require('./art-direction.cjs');
finish({p,e,g,line,repeat},library);
return library;
})();
if(typeof module!=='undefined')module.exports=World;
