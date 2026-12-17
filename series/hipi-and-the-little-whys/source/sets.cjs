function paintedSets(C,W) {
 const {p,e,g,line,repeat}=C,{items,r,bar,tr,flower}=W;
 const A=(id,x,y,s)=>tr(x,y,s,items[id]);
 const ink='#665768',wood='#ba8a65',cream='#fff0cc';
 const five=(x,y,z,c)=>tr(x,y,z,p('M0 -7l2.3 4.6l5 .9L3.6 2l.8 5L0 4.6L-4.6 7l.8 -5l-3.5 -3.5l5.1 -.9Z',c));
 function window(x,y,w,h,night=false){
   let inside=r(0,0,w,h,night?'#8584aa':'#a9dfeb');
   if(night)inside+=e(w*.65,h*.28,21,21,'#fff0bd')+e(w*.69,h*.23,20,20,'#8584aa')+repeat(9,i=>five(12+i*31%w,18+i*19%(h-40),.3,'#ffebc5'));
   else inside+=e(w*.73,h*.24,21,21,'#fff0b2')+A('cloud',w*.19,-2,.32);
   inside+=p(`M0 ${h*.85}Q${w*.27} ${h*.41} ${w*.56} ${h*.78}Q${w*.85} ${h*.54} ${w} ${h*.62}V${h}H0Z`,night?'#849491':'#97c28b')+p(`M0 ${h*.90}Q${w*.45} ${h*.65} ${w} ${h*.90}V${h}H0Z`,night?'#73867e':'#70a67d');
   const drapes=(flip)=>g(flip?`translate(${w} 0) scale(-1 1)`:'translate(0 0)',p(`M-16 -14H67Q59 ${h*.38} 20 ${h*.57}L39 ${h+4}Q15 ${h+15} -21 ${h+6}Z`,'#e9b466','#927563',3)+p(`M-10 -8H5L0 ${h*.52}L4 ${h+6}H-10Z`,'#f5cd83')+bar(`M30 -4Q27 ${h*.32} 10 ${h*.53}m-9 16l-2 ${h*.32}`,'#c99352',2)+bar(`M-13 ${h*.57}l32 -2`,'#b77d57',6));
   return g(`translate(${x} ${y})`,r(-10,-9,w+20,h+20,'#d0a780',ink,3,4)+inside+bar(`M${w/2} 0v${h}M0 ${h*.57}h${w}`,'#fff0d4',7)+r(-18,h+5,w+36,11,'#e3b58b',ink,2.5,4)+drapes(false)+drapes(true)+bar(`M-32 -16h${w+64}`,'#8a6e63',6)+e(-33,-16,5,5,'#d0a978')+e(w+33,-16,5,5,'#d0a978'));
 }
 function floor(variant){const corner=982,base=441;return p('M-20 458L982 430L1320 496V760H-20Z',variant==='bedroom'?'#dfae88':'#e3b68c')+
  repeat(11,i=>{const x=-450+i*213;return bar(`M${316+(x-316)*.49} 446L${x} 747`,'#c99879',2);})+
  repeat(4,i=>{const y=475+i*i*24;return bar(`M-20 ${y+16}L1300 ${y-20}`,'#c99879',2)+bar(`M-20 ${y+19}L1300 ${y-17}`,'#ebc6a0',2);})+
  repeat(28,i=>{let x=i*133%1310,y=480+i*37%243;return bar(`M${x} ${y}q12 -2 31 -1m4 0h10`,'#cf9f7e',1.35);});}
 function roomBase(kind){
 const bed=kind==='bedroom',k=kind==='kitchen';
 let s=r(-64,-64,1450,850,bed?'#f3d5c6':k?'#f6e6c9':'#f1d4be')+p('M982 -40L1330 -40V535L982 431Z',bed?'#e8c2b9':k?'#ead7b9':'#e6c2b1');
 s+=repeat(95,i=>{let x=(i%18)*75+((Math.floor(i/18)%2)*36)-12,y=Math.floor(i/18)*66+36;return (x<985?1:0)?g(`translate(${x} ${y})`,p('M0 0q-6 -3 -5 -8q6 1 6 7q2 -7 7 -7q0 6 -7 8Z',bed?'#e9bfb6':k?'#e4d6b7':'#e8c6b2')):'';});
 s+=p('M0 330L982 312V431L0 458Z',bed?'#ecd0bd':'#e9cdb3')+repeat(17,i=>bar(`M${i*63} ${329-i}v115`,'#dac0ad',1.5))+bar('M0 329L982 310L1296 349','#c09682',6)+bar('M0 325L982 306L1296 345','#f9e6cd',6)+floor(kind)+
 p('M0 438L982 414L1295 471V490L982 431L0 458Z','#d7ad8e','#b88e79',2)+bar('M0 439L982 415L1290 471','#f5d4b3',3)+bar('M982 -10V307','#d6b4a6',2);
 return s;}
 const ellrug=(x,y,rx,ry)=>e(x,y+5,rx,ry,'#bf99852b')+e(x,y,rx,ry,'#cd9295','#ac7d83',2.5)+e(x,y,rx-9,ry-4,'none','#f0c3af',2.5)+e(x,y,rx-23,ry-10,'none','#e7b2a6',3)+repeat(25,i=>{const a=i*Math.PI*2/25,xx=x+(rx-17)*Math.cos(a),yy=y+(ry-7)*Math.sin(a);return e(xx,yy,2.4,1.1,'#f2d0b1');});
 function picture(x,y,w,h,col,night=false){return g(`translate(${x} ${y})`,r(4,6,w,h,'#9e796e35','none',0,3)+r(0,0,w,h,'#c5916b',ink,2.5,4)+r(6,6,w-12,h-12,cream,'none',0,1)+r(12,12,w-24,h-24,col)+e(w*.66,h*.38,w*.13,w*.13,night?'#ffdc8c':'#ffe6aa')+
 (night?e(w*.71,h*.33,w*.12,w*.12,col)+five(w*.34,h*.57,.75,'#fff0be'):p(`M12 ${h*.7}Q${w*.35} ${h*.35} ${w*.53} ${h*.66}Q${w*.72} ${h*.43} ${w-12} ${h*.66}V${h-12}H12Z`,'#83ad89')));}
 function shelf(x,y,s){return tr(x,y,s,p('M6 16H186L180 26H11Z',wood,ink,2)+p('M28 26v17l17 -17Z M152 26v16l16 -16Z','#a17965',ink,2)+repeat(4,i=>g('rotate('+[-6,2,-3,8][i]+' '+(28+i*15)+' 12)',r(20+i*15,-22-(i%2)*5,13,38+(i%2)*5,['#83b8b3','#e1af6c','#ab99bd','#d99c97'][i],ink,1.4,2)+bar('M'+(23+i*15)+' 6h7','#ffebcd',1.2)))+A('plant',87,-71,.62));}
 function bedside(x,y,z){return tr(x,y,z,e(52,111,57,9,'#ae89732d')+p('M3 27l74 -9l37 10l-77 13Z','#e7b388',ink,2.4)+p('M4 28l33 13v58L6 87Z','#bd896d',ink,2.4)+p('M37 41l75 -12v59l-75 14Z','#d6a17a',ink,2.4)+p('M43 49l62 -11v15l-62 12Z','#e6b28a',ink,1.3)+e(75,52,3,2,'#826856')+p('M7 86l8 4v14l-7 -2Z M38 99l8 -1v14l-8 2Z M101 90l8 -2v12l-8 2Z','#ad775d',ink,1.7));}
 function bedroom(){
 let s=roomBase('bedroom')+window(449,66,299,192,true)+picture(117,93,122,141,'#9c92ba',true)+shelf(823,145,.66)+
  p('M542 263L751 255L1086 533L831 586Z','#ffe5b6').replace('/>',' opacity=".19"/>')+
  A('wardrobe',931,135,2.28)+ellrug(688,586,420,95)+bedside(67,357,1.5)+A('lamp',66,226,1.38)+
  e(196,431,21,4,'#a4817033')+e(197,411,17,16,'#dd9291',ink,2.6)+e(197,411,12,12,'#fff3d4',ink,1.2)+bar('M197 402v9l7 3',ink,2)+bar('M184 425l-2 6m25 -5l3 4',ink,2.5)+
  A('bed',209,129,3.78)+A('books',921,482,.64);
 // A small moon mobile echoes Mimi's mystery and gives the room a recognizable identity.
 s+=bar('M887 0v34m-46 17q47 -23 89 -9M848 48v32m39 -42v53m34 -48v27','#ad8e80',2)+five(849,84,1.2,'#e6b46e')+five(921,74,.9,'#dc9b94')+
 p('M881 91q-9 21 8 27q9 4 17 -2q-9 18 -25 12q-22 -8 0 -37Z','#e8bd7b','#ae886e',1.6);
 return s;}
 function living(){
 let s=roomBase('living-room')+window(274,66,316,178)+picture(709,89,156,110,'#a4ced0')+shelf(1000,162,.91)+
  A('plant',-42,258,1.75)+ellrug(630,563,356,81)+A('sofa',134,200,3.0)+
  bedside(881,320,1.57)+A('tv',875,172,1.38)+A('table',477,359,1.94)+A('books',656,434,.5)+A('mug',576,443,.43);
 return s;}
 function kitchen(){let s=roomBase('kitchen')+r(264,156,729,136,'#f4e2c8')+repeat(72,i=>r(265+i%18*41,156+Math.floor(i/18)*36,40,35,i%5===0?'#f5e8d7':'#f9ecd8','#e1cdb7',.8,2))+
 window(706,58,190,129)+shelf(326,103,.91)+picture(1046,114,115,91,'#accfbe')+
 A('fridge',-164,34,3.23)+r(52,155,43,47,'#f7e4a2','#ba987d',1.7,2)+five(69,176,1,'#da9592')+e(76,155,5,5,'#bc7e80')+
 p('M282 308L959 295L1114 325L432 350Z','#f8e3bc',ink,3.5)+p('M282 308L431 348V476L282 449Z','#c69366',ink,3)+p('M431 348L1114 325V463L431 488Z','#d5a576',ink,3)+
 repeat(4,i=>g('translate('+i*166+' '+(-i*5.7)+')',r(443,358,143,104,'#e9c191','#b78d69',2,5)+r(452,366,125,86,'none','#d8ad7f',2,4)+r(500,367,37,4,'#98775f','none',0,2)))+
 A('oven',507,252,1.67)+A('pot',571,249,.75)+A('plant',941,226,.72)+A('kettle',790,230,.75)+g('translate(740 302)',e(0,0,52,10,'#b7c8c8',ink,2.5)+e(0,-1,42,6,'#8faaaa')+bar('M15 -6v-27q0 -14 -13 -13q-14 0 -14 15','#899fa6',7))+
 bar('M531 178h117','#8d786f',4)+repeat(3,i=>bar('M'+(550+i*36)+' 179v27','#725f64',2.8)+e(550+i*36,212,5,9,['#b0abae','#bda27d','#c0b2aa'][i],ink,1.5))+
 g('translate(612 533) rotate(-3)',r(-130,-19,274,43,'#96b8a8','#829f94',2,13)+repeat(11,i=>bar('M'+(-114+i*23)+' -11v25','#c5d4b6',2.2)));
 return s;}
 function cottage(){const k='#795c53';return p('M15 87L69 64L70 131L15 143Z','#e9bc76',k,2.6)+p('M64 76L123 27L185 77V137L63 142Z','#ffda94',k,2.6)+p('M40 39L149 20L121 32L65 80L8 92Z','#d7735c',k,2.8)+p('M146 44V15l14 1v42Z','#c7785d',k,2.2)+r(143,11,20,8,'#e49472',k,2,2)+p('M59 77L119 22Q122 19 126 22L192 72L189 80L123 32L65 85Z','#ec8b6b',k,2.6)+bar('M25 77l40 -8m-18 -17l58 -13','#e99476',1.2)+W.window4(76,91,29,29)+p('M25 104l20 -6v24l-20 6Z','#9ed6db',k,2.2)+bar('M35 102v23m-9 -9l17 -5',k,1.6)+r(137,87,26,49,'#ce7c65',k,2.2,12)+p('M140 108q1 -15 10 -17q10 1 10 14Z','#e5a18a')+e(158,115,1.8,1.8,k)+e(123,63,12,12,'#a9d8d8',k,2.4)+bar('M111 63h23m-11 -11v23',k,1.5)+p('M125 141l44 -2l6 5l-49 3Z','#dcb68d',k,1.4)+p('M14 141l50 -9v10l-50 7Z','#c99a75')+p('M20 140q-8 -6 -2 -11q2 -8 9 -5q5 -9 13 -5q9 3 7 10q9 5 6 10Z','#8fb37a','#617d5b',1.7);}
 items.house=cottage();
 function garden(kind,t=0){let s=r(-150,-120,1650,950,'url(#sky)')+e(972,90,47,47,'#fff0a8')+e(964,84,32,31,'#fff4bb')+
 [[7,10,.68],[386,30,.44],[712,-6,.55],[1130,38,.63]].map(([x,y,z])=>A('cloud',x+6*Math.sin(t*.08+x),y,z)).join('')+
 p('M-150 333Q87 139 298 239Q443 133 676 224Q851 137 1030 214Q1154 150 1395 229V403H-150Z','#a1cfc2')+
 p('M-150 359Q154 203 369 285Q585 204 789 280Q1081 195 1394 276V510H-150Z','#a5ca9b');
 const grounds=p('M-200 359Q111 290 391 315Q691 366 925 310Q1131 279 1425 321V855H-200Z','#b4d090')+p('M-100 465Q151 356 474 384Q846 420 1004 379Q1200 347 1400 367V841H-100Z','#bfdc99');
 if(kind==='town'){
 s+=grounds+p('M-165 341Q513 292 1440 384V740H-165Z','#d1c0b2')+p('M-160 440Q531 344 1430 444V811H-160Z','#8e929e')+p('M-100 453Q533 366 1412 461','none','#eadbc4',8)+
 repeat(4,i=>bar('M'+(i*330-28)+' '+(513-Math.sin(i)*20)+'l92 -5','#ebdfcf',4))+
 A('apartment',-80,30,2.29)+A('shop',212,52,2.05)+A('school',562,73,1.80)+A('clinic',875,100,1.61)+A('house',1112,148,1.35)+A('tree',-61,201,1.29)+A('street-lamp',188,185,1.28)+A('bus-stop',837,241,1.14)+A('bench',449,274,.88)+A('car',336,348,1.27)+A('bus',790,379,1.64)+repeat(5,i=>p('M'+(40+i*58)+' '+(652-i*4)+'l34 -3l-58 55l-42 2Z','#ebe3d2'))+A('flower-bush',1131,517,1.53);return s;}
 s+=grounds;
 if(kind==='neighborhood'){
 s+=A('tree',925,104,1.37)+A('house',947,115,1.37)+A('house',179,-30,2.84)+A('garage',715,185,1.26)+
 p('M587 370Q666 377 645 402Q569 444 736 469Q909 513 762 572Q683 603 734 757H391Q346 623 514 549Q656 502 555 475Q459 450 526 420Q607 389 556 372Z','#ead4a5')+
 repeat(5,i=>A('picket-fence',-128+i*156,302,.88))+repeat(5,i=>A('picket-fence',782+i*155,286,.88))+A('mailbox',652,318,1.04)+A('blossom-tree',-79,70,2.35)+A('flower-bush',194,312,.85);
 }else{
 s+=A('house',114,170,.84)+A('house',282,201,.58)+A('blossom-tree',598,185,.69)+A('tree',871,170,.8)+
 p('M752 336Q864 320 1033 331Q1197 337 1214 356Q1242 378 1080 402Q977 417 1036 447Q1111 476 1407 496L1410 608Q1125 549 1002 489Q860 419 1001 392Q1153 366 1131 353Q1098 337 947 340Z','#82cbd4','#88b7a1',2.1)+
 repeat(13,i=>bar(`M${1051+(i*51)%193} ${353+(i*43)%19}q13 3 27 -1`,'#b8e0da',1.8))+A('bridge',922,232,1.16)+A('bench',737,294,.69)+
 A('tree',-185,-9,2.64)+A('fruit-tree',1125,32,2.13);
 }
 s+=(kind==='neighborhood'?'':p('M-90 681Q273 594 611 631Q1022 689 1425 603V826H-90Z','#b1d188'))+A('flower-bush',-62,338,.91)+A('bush',1182,354,.93)+
 repeat(53,i=>{const x=(i*151)%1370-35,y=461+(i*43)%278,sc=.56+(y-461)/421;return g('translate('+x+' '+y+') scale('+sc+')',i%4===0?bar('M0 4q0 -8 -4 -12','#719e69',1.8)+flower(-4,-10,['#f7b1ae','#fff2c6','#f9d479'][i%3],.6):bar('M0 1q-2 -6 -6 -6m8 6l2 -6','#94b574',2));});
 const foreground=(x,y,z)=>tr(x,y,z,p('M-14 55Q-29 25 -6 22Q-3 2 17 7Q32 -10 47 5Q70 -2 79 18Q99 14 109 33Q127 33 130 53Z','#74a778','#668e68',2)+p('M-7 45Q5 29 18 38Q29 21 42 31Q53 18 66 32Q83 25 89 38Q107 34 116 46Z','#8ab782')+flower(24,30,'#f4b2a8',.9)+flower(62,18,'#ffe9bc',.8)+flower(92,39,'#f4b2a8',.8));
 s+=foreground(-42,624,2.02)+foreground(1134,646,1.72);
 return s;}
 return {bedroom,living,kitchen,garden};
}
if(typeof module!=='undefined')module.exports=paintedSets;
