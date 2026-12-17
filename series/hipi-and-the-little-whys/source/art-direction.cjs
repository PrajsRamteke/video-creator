// Hero assets are constructed in layers so the same drawings can be restaged or animated.
function finishWorld(C,W) {
 const {p,e,g,line,repeat}=C,{items,r,shape,bar,tr,flower}=W;
 const edge='#514353', walnut='#97644d', maple='#c28a64',grain='#e0af83';
 const seam=(d,c,w=1.35)=>line(d,c,w);
 const twinkle=(x,y,s,col)=>tr(x,y,s,p('M0 -6L1.8 -1.9L6 -.8L2.7 2.1L3.6 6L0 3.8L-3.9 6L-3 1.9L-6 -.9L-1.7 -2Z',col));
 const leg=(x,y,h)=>g('translate('+x+' '+y+')',p('M0 0l7 1v'+h+'q-4 3 -7 0Z',walnut,edge,1.8)+bar('M2 2v'+(h-3),grain,1));
 const bedParts={};
 bedParts.shadow=e(101,141,90,10,'#614c6423');
 bedParts.frame=leg(27,96,29)+leg(83,75,38)+leg(105,118,28)+leg(179,98,28)+
  p('M22 85L87 67L183 103L111 133L22 100Z',maple,edge,2.3)+p('M24 96L111 126L182 100V110L111 141L24 109Z',walnut,edge,2)+
  p('M26 98l82 29v3l-82 -28Z',grain);
 bedParts.headboard=p('M17 99V55Q17 45 24 43Q47 32 75 24Q84 21 86 30V78L22 103Z','#bda2ca',edge,2.6)+
  p('M23 87V55Q46 44 79 34V72Z','#d7bfdc','#8b709d',1.4)+
  seam('M28 59q26 -12 47 -18','#edd9e8',1.7)+
  p('M45 58q7 -9 11 -3q7 -10 10 -7q7 5 -9 20q-12 -2 -12 -10Z','#c296b6')+
  leg(14,48,63)+leg(81,25,59)+e(18,47,5.4,5.1,grain,edge,1.6)+e(84,24,5.4,5.1,grain,edge,1.6);
 bedParts.mattress=p('M21 80Q20 74 27 71L81 55Q88 54 96 58L179 88Q186 91 183 99L113 126Q106 128 98 124L25 97Q20 96 21 90Z','#f0dfc7',edge,2.2)+
  p('M23 79Q19 75 29 71L82 55Q87 54 95 58L177 87Q184 90 177 93L112 117Q106 119 100 116L25 89Q21 87 23 79Z','#fff5dc','#a68a79',1.3)+
  seam('M25 94L99 122Q105 125 111 123L179 98','#d4bc9f',1.5);
 bedParts.pillow=p('M29 74Q30 69 40 64L65 56Q74 53 82 56L96 64Q100 66 96 71Q91 76 80 78L54 87Q46 90 38 85L29 81Q25 78 29 74Z','#ead5ba','#a08377',1.5)+
  p('M27 72Q28 66 36 62L64 53Q69 50 76 53L95 61Q98 65 91 68Q82 70 76 73L52 83Q45 85 39 80L29 77Q26 79 27 72Z','#fff9e8','#907e75',1.6)+
  seam('M34 70q4 -4 13 -5m27 -8l6 2M83 66l6 -2','#d9bfaf',1.15);
 bedParts.quilt=p('M57 91Q62 85 70 81L110 66Q120 64 129 70L179 87Q187 90 185 96L184 109L111 140Q107 142 102 140L56 122Q52 119 53 114Z','#aa82a8',edge,2.15)+
  p('M57 89Q76 83 83 78L110 67Q118 63 127 68L181 87Q188 89 182 93L111 122Q106 124 102 122L59 106Z','#827bae',edge,1.7)+
  p('M58 101Q80 110 104 119Q108 121 112 119L184 91V107L111 136Q106 139 101 136L56 119Z','#6f6596','#665479',1.5)+
  p('M56 90Q74 83 80 80L110 67Q116 64 121 65L130 69Q106 77 92 85L66 96Z','#b1a4c7','#89749b',1.1)+
  seam('M58 116l44 17q5 2 10 0l69 -28','#d0b1c1',1.2)+seam('M66 96l-2 20m13 -17l-2 19M113 123l-1 9m32 -22l-1 8m20 -16l1 10','#a18cb2',1);
 bedParts.embroidery=twinkle(95,96,.68,'#ffdd8c')+twinkle(119,80,.53,'#ffe6a0')+twinkle(147,89,.73,'#ffdf91')+twinkle(122,107,.56,'#ffdda1')+
  p('M114 86q-5 11 5 13q5 2 9 -2q-4 8 -12 6q-11 -4 -2 -17Z','#ffe4a2')+
  [[78,98],[133,94],[139,81],[111,110],[158,94],[98,87],[105,102],[151,97]].map(([x,y])=>e(x,y,1.25,1,'#fce7bb')).join('');
 bedParts.footboard=p('M101 139V123Q103 116 111 113L178 88Q186 85 187 94V113L110 145Z','#a88db9',edge,2.2)+
  p('M107 136V125Q109 120 117 117L181 94V108Z','#bea7cb','#8d719d',1.2)+seam('M115 120l61 -22','#ddc9df',1.3)+leg(100,120,24)+leg(182,92,27)+e(104,119,4.7,4.2,grain,edge,1.4)+e(185,91,4.7,4.2,grain,edge,1.4);
 items.bed=Object.entries(bedParts).map(([n,s])=>'<g data-part="'+n+'">'+s+'</g>').join('');
 // Organic tree crowns, with a lit top plane and a cool shadow under the lower branches.
 function canopy(lit,mid,shade,fruit=false,blossom=false){
 const crown='M22 94Q8 87 14 72Q17 62 30 61Q20 46 31 35Q40 24 56 29Q60 13 77 14Q91 3 107 15Q126 4 137 23Q161 16 169 37Q190 40 187 58Q202 72 187 89Q181 100 163 101Q148 113 131 105Q113 121 94 111Q79 117 62 107Q43 114 34 101Q25 103 22 94Z';
 let s=e(99,145,51,6,'#5c70562b')+p('M76 146Q88 135 86 110L74 88L60 76L67 72L88 88L94 98L99 70L110 71L107 101L129 81L139 82L118 104Q104 122 112 138L124 146Q113 149 104 145Q94 150 87 146Z','#ba845d','#645247',2.6)+seam('M94 136q6 -15 1 -29m12 -3l14 -12','#94664b',2)+p(crown,mid,'#467359',2.5)+
 p('M18 78Q30 89 42 78Q55 95 71 84Q90 99 106 86Q122 95 136 84Q151 95 163 81Q180 84 188 71Q199 85 181 97Q166 107 156 102Q145 113 130 105Q113 120 94 110Q74 117 61 106Q41 113 34 101Q18 102 18 78Z',shade)+
 p('M32 56Q28 36 52 34Q62 36 66 41Q57 20 78 19Q89 12 102 23Q115 15 128 23Q141 31 136 41Q123 30 111 40Q97 29 83 43Q65 38 59 52Q44 45 32 56Z',lit)+
 seam('M42 76q5 5 9 -1m20 -17q4 -6 9 -4m46 7q5 5 10 -1m15 -21q4 -3 7 1m-55 42q5 -5 9 -3',shade,2.2);
 if(fruit||blossom)s+=[[42,63],[80,47],[113,65],[147,47],[161,77],[58,87]].map(([x,y],i)=>blossom?flower(x,y,i%2?'#fff0d9':'#f7c6bf',.5):e(x,y,5,5.3,'#f7c956','#c78f46',1)+e(x-1,y-1.5,1.4,1.4,'#ffe59a')).join('');
 return s;
 }
 items.tree=canopy('#b4d98a','#8ec178','#69a06c');items['fruit-tree']=canopy('#bcda80','#91bd68','#6f9d63',true);
 items['autumn-tree']=canopy('#ffdc92','#edb369','#cd9256');items['blossom-tree']=canopy('#f9c6bf','#eaa7ae','#ca8798',false,true);
 const chairWood='#c9996c';
 items.table=e(101,144,71,5,'#705b5320')+p('M45 85l9 2l-5 50l-6 1Z M144 87l8 -1l8 52l-7 1Z M88 86l7 1v38h-6Z',chairWood,edge,2.2)+
 p('M19 78Q22 65 95 60Q156 55 179 67Q191 76 180 83Q152 94 90 98Q42 99 22 89Z','#ba8059',edge,2.4)+e(101,77,82,17,'#e6b87f',edge,2.3)+seam('M38 76q27 -10 61 -9m37 2l21 2m-101 9q19 2 32 1','#cd9566',1.5);
 items.sofa=e(101,144,81,6,'#66516324')+leg(28,125,16)+leg(164,124,16)+r(23,43,154,75,'#b696c4',edge,2.4,21)+r(30,48,140,63,'#c7aad1','#9d80aa',1.8,16)+seam('M99 54q-3 19 0 41','#ae92bd',1.6)+
 p('M21 94Q44 82 76 87Q101 84 113 88Q151 82 176 93L172 120Q98 133 26 120Z','#cbb0d3',edge,2.2)+p('M23 108Q82 118 171 105L173 121Q98 135 24 122Z','#ac87ba','#95759f',1.6)+
 p('M16 76Q28 70 36 79Q40 83 40 96L41 116Q38 132 21 129Q12 128 12 119V88Q11 79 16 76Z','#bb9bc9',edge,2.5)+p('M162 88Q163 72 176 71Q190 70 190 84L186 116Q185 126 171 128Q158 126 159 114Z','#bb9bc9',edge,2.5)+
 g('rotate(-12 65 83)',r(46,65,35,30,'#f5d071','#9c7760',1.9,6)+seam('M51 70l4 3m20 16l3 3','#e8b965',1.5))+g('rotate(10 134 77)',r(117,62,33,30,'#eea3ae','#a16f85',1.9,6)+seam('M120 65l4 4m20 17l4 3','#d58d9f',1.5));
 items.armchair=g('translate(30 3) scale(.69 .98)',items.sofa);
 const rack=items.bookshelf;items.bookshelf=rack+repeat(11,i=>bar('M'+(43+(i%6)*17)+' '+(50+Math.floor(i/6)*49)+'h6','#f3d8ac',1.6));
 items.wardrobe=e(102,145,67,4,'#63535f26')+leg(37,129,14)+leg(154,129,14)+r(31,24,139,112,'#ab8db7',edge,2.6,6)+r(37,31,61,99,'#cfb6d4','#92759f',1.5,4)+r(103,31,60,99,'#c6abcc','#92759f',1.5,4)+r(40,34,54,66,'none','#b89cc2',1.3,4)+r(106,34,53,66,'none','#b89cc2',1.3,4)+r(27,19,147,10,'#d6bfd9',edge,2,4)+e(90,80,3.8,4,'#edc685','#866b57',1.2)+e(111,80,3.8,4,'#edc685','#866b57',1.2);
 items.lamp=e(101,139,32,4,'#72596023')+e(100,133,26,6,'#b9875d',edge,2.1)+p('M90 130Q99 119 96 84h7q-3 37 8 46Z','#d3ab78',edge,1.8)+p('M77 37Q97 31 119 37L139 84Q99 94 58 84Z','#edaa88',edge,2.3)+p('M85 38L77 84Q88 86 95 85L98 37Z','#f7c89f')+seam('M64 81q31 6 69 -2','#bc806f',1.6);
 items.window=r(22,23,156,111,'#bf936a',edge,3,5)+W.window4(30,31,140,93)+r(15,129,170,11,'#e9bd8a',edge,2,3);
 items['plant']=items.plant+seam('M75 110l4 19m3 -3l2 7','#f5c396',2);
 items.bench=items.bench+seam('M34 57q37 3 70 0m6 19h37m-110 22q29 2 58 0','#f5c387',1.5)+[34,164].map(x=>e(x,64,1.5,1.5,'#9c765b')+e(x,76,1.5,1.5,'#9c765b')).join('');
 items.bridge=items.bridge+seam('M18 108Q98 57 179 108','#fbd29b',2)+repeat(8,i=>bar('M'+(22+i*21)+' '+(99-26*Math.sin(i*Math.PI/7))+'l3 7','#c59169',1.2));
 // Letterforms on road signs are vector paths for reliable rendering in every SVG viewer.
 items.stop=items.stop.replace(/<text[\s\S]*?<\/text>/,'')+g('translate(73 46) scale(.9)',bar('M10 1H3q-3 1 -2 4t5 3q5 0 5 3t-5 4H0M15 1h12m-6 0v14M34 1q-5 0 -5 6v2q0 6 5 6t5 -6V7q0 -6 -5 -6M44 15V1h5q6 0 6 4t-6 4h-5','#fff9e8',2.6));
 items.speed=items.speed.replace(/<text[\s\S]*?<\/text>/,'')+bar('M84 40q16 -6 15 5q0 6 -11 7q13 -1 12 8q-1 9 -16 4m25 -23q11 -9 13 8q2 20 -8 18q-11 1 -9 -14q0 -7 4 -12',edge,3.7);
 items.parking=items.parking.replace(/<text[\s\S]*?<\/text>/,'')+bar('M90 69V33h13q13 1 11 12q-1 11 -16 10h-8',creamColor(),5);
 function creamColor(){return '#fff7df';}
 items['recycle-bin']+=g('translate(100 95) scale(.58)',repeat(3,i=>g('rotate('+i*120+')',p('M-5 -19L2 -29L15 -12L9 -8L1 -19L-2 -13Z','#e4f0cd'))));
 for(const kind of ['car','bus']){
 const bus=kind==='bus';
 items[kind]=e(101,139,82,6,'#4b4c5725')+items[kind]+(bus?
  p('M23 28Q41 23 89 26H153Q165 26 171 33H25Z','#ffe59a')+seam('M22 84h153m-153 19h153','#dfa855',2)+r(166,49,10,43,'#b9dfde','#aa8b67',1.5,3)+r(18,87,6,14,'#f4a186','none',0,2)+r(172,103,9,4,'#fff1c5','none',0,2):
  seam('M31 88q11 -5 24 -6m39 0v26m45 -23l3 19','#b75b58',1.4)+bar('M98 88h8','#824f51',2)+bar('M36 105q20 -10 38 -2','#f39683',2)+r(14,98,6,9,'#ffb684','none',0,2))+
 [48,148].map(x=>e(x,123,11,11,'#626371','#454451',1.4)+e(x,123,7.5,7.5,'#bdc4c5')+e(x,123,3,3,'#9199a3')+seam('M'+(x-6)+' 122q1 -5 6 -5','#e1ded4',1.25)).join('');}
 items['fridge']+=seam('M69 29q1 -7 7 -7h50','#d7ebe6',2.4)+seam('M133 79v54','#85b6bb',2.6)+r(73,88,4,19,'#86b5ba','none',0,1.8)+e(119,120,3,3,'#e8c97a')+e(112,117,3,3,'#dba4a4');
 items['oven']+=p('M66 78h59l-47 36H66Z','#727683')+r(64,69,71,4,woodColor(),'none',0,2)+repeat(2,i=>bar('M'+(70+i*40)+' 34h19','#6e6970',3.5));
 function woodColor(){return '#cec3b7';}
 items['mug']+=seam('M67 78v22','#a6d7e0',3)+seam('M73 122q21 5 44 -2','#609fb3',2);
 items['trash-bin']+=r(84,43,31,7,'#63a886',edge,1.7,3);
 items['recycle-bin']=items['recycle-bin'].replace(/<path d="M84 77l4 44m20 -43l-2 44"[^>]*\/>/,'')+r(85,44,30,6,'#70a4ca',edge,1.5,2);
 items['street-lamp']+=p('M85 46h11l-3 19h-5Z','#fff1c1')+r(89,136,21,6,'#748477',edge,1.7,2);
 items.cloud=p('M23 113Q9 101 18 90Q21 82 34 83Q32 65 52 63Q62 35 88 48Q109 31 129 47Q139 50 144 66Q167 62 174 81Q190 81 191 97Q190 113 170 115Z','#fff9eb','#b0d9d8',2.3)+p('M22 103Q65 109 102 105Q148 109 185 96Q185 113 168 112H37Q26 111 22 103Z','#e4efdf');
 items['picnic-table']=p('M37 82L49 83L36 137H22Z M151 81L162 80L180 139H165Z',maple,edge,2.4)+p('M15 72L132 59L188 70L70 87Z','#e7ae76',edge,2.5)+p('M15 72L70 87L188 70V79L71 98L15 82Z',walnut,edge,2.2)+g('rotate(-5 102 85)',p('M59 69h69l-16 16l-1 25l-44 -12l1 -16Z','#fff1d6','#b57569',1.3)+bar('M66 72l16 26m-4 -27l17 29m0 -28l12 19m-36 -11l47 -4m-45 11l36 -2','#df8d86',3))+p('M14 106l48 -3l16 5l-51 5Z M135 101l49 -7l11 5l-51 9Z',maple,edge,2);
}
if(typeof module!=='undefined')module.exports=finishWorld;
