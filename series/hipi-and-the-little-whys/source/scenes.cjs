const Show=(()=>{
const C=typeof Cast!=='undefined'?Cast:require('./cast.cjs');
const W=typeof World!=='undefined'?World:require('./world.cjs');
const cues=typeof CUES!=='undefined'?CUES:require('./cues.cjs');
const {p,e,g,line,repeat}=C,{r,shape,bar,tr,flower,items}=W;
const words=typeof LETTERS!=='undefined'?LETTERS:require('./lettering.cjs');
const defs=`<defs>
 <linearGradient id="sky" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#8bd7e9"/><stop offset="1" stop-color="#e2f2dd"/></linearGradient>
 <linearGradient id="night" x2="0" y2="1"><stop stop-color="#454469"/><stop offset="1" stop-color="#80759a"/></linearGradient>
 <linearGradient id="beam" x1="0" x2="1" y2="0"><stop stop-color="#fff3a7" stop-opacity=".29"/><stop offset="1" stop-color="#fff3a7" stop-opacity=".05"/></linearGradient>
 <pattern id="cloth" width="36" height="36" patternUnits="userSpaceOnUse" patternTransform="rotate(4)"><rect width="36" height="36" fill="#fff0ce"/><path d="M0 0h18v36H0Z M0 0h36v18H0Z" fill="#ee8a80" fill-opacity=".68"/><rect width="18" height="18" fill="#d86661" opacity=".6"/></pattern>
 <pattern id="wall" width="72" height="72" patternUnits="userSpaceOnUse"><path d="M32 35l3 -5l3 5l-3 5Z" fill="#e8b7ad"/></pattern>
 <clipPath id="light-disc"><circle cx="868" cy="240" r="142"/></clipPath>
 </defs>`;
const asset=(id,x,y,s)=>tr(x,y,s,items[id]);
const clamp=x=>Math.max(0,Math.min(1,x));
const smooth=x=>{x=clamp(x);return x*x*(3-2*x);};
const ease=(t,a,b)=>smooth((t-a)/(b-a));
const hop=(t,start,d=.55,h=1)=>t<start||t>start+d?0:h*Math.sin(Math.PI*(t-start)/d);
const pulse=(t,at,d=.6)=>hop(t,at,d);
function star(x,y,s,col='#ffdc74'){return tr(x,y,s,p('M0 -12Q1 -2 9 0Q1 3 0 13Q-2 2 -10 0Q-1 -2 0 -12Z',col));}
function spark(x,y,s,angle=0,col='#fff3a7'){return g(`translate(${x} ${y}) rotate(${angle}) scale(${s})`,bar('M6 -16l-3 -13M15 -10l8 -13M20 0l13 -5',col,4.4));}
const camera=(cx,cy,z,svg)=>g(`translate(640 360) scale(${z}) translate(${-cx} ${-cy})`,svg);
function flowers(x,y,count,scale,t){return repeat(count,i=>{const xx=x+i*43, yy=y+Math.sin(i*8)*12, col=['#ffe789','#fff8df','#ec9c9d'][i%3];return g(`translate(${xx} ${yy}) scale(${scale}) rotate(${3*Math.sin(t*.7+i)})`,bar('M0 12q2 -10 0 -24','#5c9766',2.8)+p('M0 9q-11 -2 -12 -10q11 1 12 10Z','#6ba56e')+flower(0,-12,col,.78));});}
function flagline(t){return bar('M-10 38Q347 182 736 60Q1005 -21 1290 37','#8b7861',2.6)+repeat(18,i=>{let x=30+i*69;let y=x<735?39+70*Math.sin(x/737*Math.PI)+21*x/737:60-44*Math.sin((x-735)/555*Math.PI)-23*(x-735)/555;return g(`translate(${x} ${y}) rotate(${4*Math.sin(t*1.3+i)-6})`,p('M-11 0L0 23L13 0Z',['#e69377','#f1cf68','#78b9ae','#e69da1'][i%4]));});}
const designSets=(typeof paintedSets!=='undefined'?paintedSets:require('./sets.cjs'))(C,W);
const outdoor=(kind,t)=>designSets.garden(kind,t);
const room=kind=>kind==='bedroom'?designSets.bedroom():kind==='kitchen'?designSets.kitchen():designSets.living();
function shadowRoom(t){
 let s=r(-250,-180,1900,1100,'url(#night)')+r(-50,502,1410,256,'#64677f')+r(0,495,1280,15,'#535675')+
  repeat(10,i=>bar('M'+(i*173-80)+' 515l-78 224','#565c76',2.2))+e(694,642,443,61,'#55526e')+e(693,637,405,44,'none','#81768c',3);
 s+=r(38,61,188,174,'#8a8296','#343953',5,6)+r(50,72,165,148,'#2f3a60')+e(111,114,23,23,'#f5df9b')+e(121,104,24,23,'#2f3a60')+star(172,110,.5)+star(147,155,.3)+bar('M130 72v148M52 148h161','#867f97',5);
 s+=asset('bookshelf',-40,297,1.23)+g('translate(21 285) scale(.48)',items.plant)+r(1163,145,88,8,'#ab8f76','none',0,4)+tr(1173,74,.49,items.books);
 // Hung sheet, curtain hems, clamp pegs, and a round pool of torchlight.
 s+=bar('M400 78Q815 28 1207 80','#bda88a',4)+shape('M436 67Q800 88 1154 61L1174 482Q825 507 412 479Z','#c6bfcd',3)+p('M445 78Q789 98 1143 75L1158 466Q789 488 427 466Z','#ccc7cf')+
  p('M456 88Q439 249 443 451M1131 87Q1150 308 1135 453','none','#b6b0bf',4)+r(454,51,14,31,'#d29d71','#66586a',2,3)+r(1120,49,14,31,'#d29d71','#66586a',2,3);
 s+=e(868,240,146,146,'#e7d7b4')+e(868,240,142,142,'#ffedb2')+e(843,200,21,15,'#fae4aa')+e(926,265,11,9,'#fae4aa')+e(896,153,12,10,'#fae4aa');
 s+=bar('M-23 11Q231 94 433 32Q840 -20 1300 27','#383955',3)+repeat(16,i=>{let x=i*86+16,y=x<433?18+45*Math.sin(x/445*Math.PI):24-17*Math.sin((x-433)/860*Math.PI);return bar(`M${x} ${y}v9`,'#41435b',2.5)+e(x,y+12,3.6,5.6,i%3?'#ffdb91':'#e9b5a0');});
 return s;
}
const capital=s=>s[0].toUpperCase()+s.slice(1);
function actor(name,x,y,scale,dir,t,story,a={}){
 const phase=Object.keys(C.colors).indexOf(name)*1.7;
 const cue=cues.find(c=>c.story===story&&c.who===name&&t>=c.time&&t<c.time+c.mouth.length/24);
 const mouth=cue?.mouth[Math.floor((t-cue.time)*24)]||0;
 const pose={t,nod:Math.sin(t*2+phase)*1.2+(cue?Math.sin(t*8)*1.8:0),bob:1.7*Math.sin(t*2.5+phase),mouth, ...a};
 return e(x,y+1,scale*77,scale*9,story?'#45435e':'#8dab73')+g(`translate(${x} ${y}) scale(${dir*scale} ${scale}) translate(-110 -319)`,C.puppet(name,pose));
}
function duck(x,y,z,tilt=0){return g(`translate(${x} ${y}) rotate(${tilt}) scale(${z})`,shape('M-42 -6Q-25 4 -12 -9Q-15 -32 4 -38Q28 -46 35 -21Q41 -13 33 -6Q39 3 32 15Q19 32 -12 30Q-42 30 -48 7Q-58 -10 -51 -13Z','#ffce49',3.4)+p('M24 -17Q39 -21 50 -14Q48 -5 29 -6Z','#f2984d','#8f5839',2.2)+e(18,-24,3.4,4.3,'#3d3041')+p('M-28 12Q-15 17 -4 4Q-4 24 -23 21Z','#eeb339')+e(12,-9,5,3.5,'#f4a666'));}
function biscuit(x,y,z=1,rot=0){const edge=Array.from({length:96},(_,i)=>{const a=i*Math.PI/48,rad=52+2.4*Math.cos(a*12);return (i?'L':'M')+(rad*Math.cos(a)).toFixed(2)+' '+(rad*.72*Math.sin(a)).toFixed(2);}).join('')+'Z';
 return g(`translate(${x} ${y}) rotate(${rot}) scale(${z})`,g('translate(0 6)',p(edge,'#be7d49','#825538',3))+p(edge,'#f0bf78','#92633d',2.8)+e(0,-1,42,29,'none','#dc9b5b',2.4)+[[-21,-9],[-6,9],[10,-15],[25,3],[5,21],[-30,7],[8,0]].map(([a,b])=>e(a,b,2.7,2.2,'#aa734a')+e(a,b+1,1.6,.8,'#dca664')).join(''));}
function plate(x,y,z,angle=0){return g(`translate(${x} ${y}) rotate(${angle}) scale(${z})`,p('M-78 0Q-69 28 0 29Q63 28 80 0Z','#a4bfca','#56576c',3)+e(0,0,80,17,'#fffae9','#56576c',3)+e(0,0,65,10,'none','#b6c9cc',2));}
function picnic(t){let s=outdoor('park',t)+flagline(t);
 const A=(name,x,y,z,dir,a)=>actor(name,x,y,z,dir,t,0,a);
 // Background friends play by the bridge, well behind the question at the table.
 s+=A('rocky',907,350,.27,1,{arm:21*Math.sin(t*1.4)})+A('ziggy',1017+9*Math.sin(t*.6),352,.28,-1,{step:6*Math.sin(t*5)})+A('gina',1113,358,.32,-1,{nod:3*Math.sin(t)});
 s+=A('buddy',285+40*ease(t,3.6,4.3),572-19*hop(t,4.1),.99,1,{arm:55*hop(t,4.13,1.6)+51*pulse(t,18,1.4),surprise:t<3.8,look:4});
 s+=A('kitty',915+110*ease(t,13,14.1),563,1,-1,{arm:56*ease(t,6.5,7.1)*(1-ease(t,9.8,10.3)),nod:2*Math.sin(t*2),look:4});
 const popX=1023-236*ease(t,13.6,16.45);
 s+=A('poppy',popX,507,.83,-1,{arm:63*ease(t,15.2,16.55),step:8*Math.sin(t*12)*(ease(t,13.6,14)*(1-ease(t,16,16.5)))});
 const strain=hop(t,12.46,.55),reach=ease(t,7.7,8.4)*(1-ease(t,10.1,10.6));
 s+=A('hipi',524,582,1.16,1,{arm:22+63*reach+42*strain,lean:2+5*strain,nod:3*Math.sin(t*1.8)+4*strain,surprise:t<1,look:5});
 s+=A('mimi',775-72*ease(t,13.1,14.2)+210*ease(t,15.15,16.65),586+58*ease(t,15.15,16.65),.72,-1,{arm:58*ease(t,13.8,14.6),surprise:t>13.5&&t<14.1});
 s+=p('M413 463L438 467L410 603L388 605Z M806 464L830 464L865 599L839 602Z','#c38c61','#765b50',3.5)+
  p('M379 450Q595 423 826 447L855 467Q614 490 372 475Z','#e8b982','#8b6d57',3.5)+p('M373 474Q597 484 855 466L855 480Q580 504 374 488Z','#cc986d','#8b6d57',3)+
  p('M466 445Q568 431 674 438L701 478L697 522Q590 545 475 526L471 480Z','url(#cloth)','#b97069',2.3)+asset('basket',373,375,.54)+asset('water-bottle',399,401,.34);
 const lift=ease(t,15.68,17.3),jolt=hop(t,.22,.48,5)+hop(t,12.88,.33,6)+hop(t,13.24,.28,4),liftCookie=ease(t,8,9.25);
 const cookieX=632-46*liftCookie,cookieY=440-30*liftCookie;
 // The inverted plate hides the duck until the beak peeks out of the rim.
 if(t>13.55)s+=duck(645+18*lift,458-12*lift,.54+.19*lift,-8+8*Math.sin(t*8)*pulse(t,19.5,.6));
 if(t>13.6&&lift<.92){const peek=ease(t,13.65,14.65)*(1-lift);s+=g(`translate(${694+25*peek} 462)`,p('M-17 -8Q-2 -13 11 -5Q13 2 -14 5Z','#f2984d','#8f5839',2));}
 s+=plate(631+41*lift,451-95*lift+jolt,1.02,(-32*lift)+jolt*.63);
 s+=biscuit(cookieX,cookieY-jolt,1.02-0.13*liftCookie,-13*liftCookie+3*Math.sin(t*11)*pulse(t,.22,.6));
 // Hipi's lilac paw moves with the lifted biscuit. Poppy holds the opposite rim.
 if(liftCookie>.03)s+=g(`translate(${cookieX-38} ${cookieY+15}) rotate(-10)`,p('M-31 16Q-33 5 -23 1L-13 -5Q-12 -15 -6 -14Q-2 -13 -3 -7Q3 -18 8 -12Q11 -8 5 -2Q14 -9 17 -3Q18 3 8 9L-13 20Z','#c9b4db','#554362',3));
 if(lift>.01)s+=g(`translate(${712+24*lift} ${451-117*lift})`,p('M33 9Q28 -2 14 -2Q8 -11 4 -6Q1 -4 5 1Q-5 -4 -6 2Q-5 7 2 9Q-3 13 4 16L27 16Z','#fff2c7','#684735',2.8));
 if(t>20.4){const crumb=ease(t,21.9,23.25);s+=g(`translate(${586+71*crumb} ${412+25*crumb-68*Math.sin(crumb*Math.PI)}) rotate(${crumb*155})`,shape('M-5 -3L5 -5L7 2L0 7L-7 3Z','#e8b473',1.4));}
 for(const at of [.25,12.9,13.25,19.65,23.44,23.75]){let v=pulse(t,at,.52);if(v)s+=spark(679+lift*9,427,v*1.4,7,'#d58c38');}
 const soundMark=pulse(t,.22,.7);
 if(soundMark)s+=g(`translate(659 ${420-8*soundMark}) rotate(-9) scale(${.52+.16*soundMark})`,words.squeak);
 if(t<3.65){const zoom=3.03-1.72*ease(t,.64,1.26);return camera(619-90*ease(t,.64,1.14),433-65*ease(t,.64,1.14),zoom,s);}
 if(t<6.65)return camera(406+10*ease(t,3.65,6.65),393,1.36+.035*ease(t,3.65,6.65),s);
 if(t<10.3)return camera(738-107*ease(t,7.75,9.65),385+6*ease(t,7.8,9.8),1.56,s);
 if(t<13.65){ // Overhead insert makes the test legible. The tap has a physical contact frame.
 const tap=hop(t,12.62,.58);let top=r(0,0,1280,720,'#dab486')+repeat(9,i=>bar('M-20 '+(i*93)+'q560 -20 1330 3','#c49c75',4))+g('rotate(-8 649 355)',r(225,-100,733,960,'url(#cloth)','#bd8077',4))+e(653,385,220,165,'#bd8e7d')+e(636,362,221,165,'#d6e6e0','#5f6475',5)+e(636,361,200,144,'#fff8e6','#88999d',3)+e(639,358,164,119,'none','#d5ded2',3)+biscuit(238,195,1.92,-15);
 top+=g(`translate(${365+110*tap} ${549-105*tap}) rotate(-32)`,p('M-825 -22H6Q33 -48 49 -34Q60 -22 47 -10L66 -13Q84 -14 82 -1Q80 9 58 12Q78 14 72 26Q67 37 39 31L-825 51Z','#c9b4db','#554362',5));
 top+=g('translate(190 220) rotate(-18)',p('M-300 -16H-8Q6 -34 15 -26Q19 -19 12 -12Q30 -23 35 -12Q37 -3 21 3Q36 1 32 12Q24 23 -8 16L-300 33Z','#c9b4db','#554362',4));
 if(t>12.87){let v=pulse(t,12.87,.5)+pulse(t,13.22,.38);top+=spark(470,422,v*2.5,-32,'#d78c47');}
 return camera(640,360,1+.035*ease(t,10.3,13.65),top);}
 if(t<15.45)return camera(734-16*ease(t,13.7,15.45),412,1.93,s);
 if(t<17.7)return camera(726,413,1.52+.20*ease(t,15.5,17.7),s);
 if(t<21)return camera(491+7*ease(t,17.7,20.9),404,1.26,s);
 return camera(594+19*ease(t,21,25),401+10*ease(t,21,25),1.35+.27*ease(t,22.5,25),s);
}
function night(t){
 const A=(name,x,y,z,dir,a)=>actor(name,x,y,z,dir,t,1,a);
 const wig=Math.sin((t-8.4)*10)*(ease(t,8.4,8.9)*(1-ease(t,11.7,12.2)));
 const nose=ease(t,21.5,23.25),first=ease(t,.12,.54);
 let s=shadowRoom(t);
 const silhouettes=e(842,357,78,84,'#514965')+g(`rotate(${wig*23-8} 816 336)`,e(793,337-40*first,34,39,'#514965'))+e(870,307-29*first,32,37,'#514965')+
  g(`translate(${110*(1-nose)} ${88*(1-nose)})`,g('translate(863 248) scale(.64)',e(59,39,13,20,'#514965')+e(92,19,13,19,'#514965')+p('M28 107Q27 59 76 44Q143 5 196 29Q234 44 223 80Q217 101 185 112Q183 146 150 162Q65 202 28 142Z','#514965')));
 s+='<g clip-path="url(#light-disc)">'+silhouettes+'</g>';
 // The reverse angle reveals the ray from the torch to its landing point.
 s+=p('M330 422L792 123Q873 77 957 130L341 429Z','url(#beam)');
 s+=A('spike',169,512,.43,1,{nod:2*Math.sin(t*2)})+A('ellie',84,538,.48,1,{arm:19*Math.sin(t*2)})+
 A('ricky',1237,543,.54,-1,{look:3})+A('ollie',260,563,.80,1,{arm:71+3*Math.sin(t*1.6),look:4});
 s+=g('translate(325 416) rotate(-17)',r(-32,-9,48,19,'#5fadb0','#344b59',3,6)+shape('M7 -9L28 -16L30 14L7 9Z','#efb864')+e(29,-1,5,14,'#ffeba1','#88664e',2));
 s+=A('buddy',1090,632,1.06,-1,{arm:32+25*pulse(t,4.2,.85),nod:3*Math.sin(t*2),look:3});
 s+=A('kitty',487,608,.91,1,{arm:18+57*ease(t,6.9,7.55)*(1-ease(t,9.4,10)),nod:-3+1.5*Math.sin(t*2.2)});
 const mimiY=609-6*hop(t,10.55,.7);s+=A('mimi',686,mimiY,.95,1,{ear:wig*24,nod:-6+2*Math.sin(t*2),surprise:t<.65,arm:27+30*pulse(t,10.9,.95)});
 let hX=126+200*ease(t,12.3,13.8)+475*ease(t,20.0,23.25);
 s+=A('hipi',hX,696,.95,1,{arm:12+10*Math.sin(t*4),step:10*Math.sin(t*12)*ease(t,20,20.7)*(1-ease(t,22.8,23.4)),nod:-3-6*nose,look:5});
 if(t<3.3)return camera(854-38*ease(t,1.6,3.2),262+46*ease(t,1.5,3.25),1.88-.47*ease(t,1.5,3.25),s);
 if(t<6.8)return camera(1001-17*ease(t,3.3,6.8),433,1.48+.04*ease(t,3.3,6.8),s);
 if(t<10.5)return camera(587+120*ease(t,8.05,9.9),410-84*ease(t,8.4,9.9),1.53,s);
 if(t<13.35)return camera(756,350,1.52+.16*ease(t,10.5,13.35),s);
 if(t<15.3)return camera(412,467,1.55,s);
 if(t<17.14){
   // Reverse to the light source with Mimi's near ear framing Ollie.
   const glow=.45+.16*Math.sin(t*3.2);
   let reverse=room('bedroom')+r(0,0,1280,720,'#38334d', 'none',0).replace('/>',' opacity=".63"/>')+
    A('ollie',696,654,1.53,-1,{arm:76,nod:-2+2*Math.sin(t*2)})+
    g('translate(574 439) rotate(11)',r(-18,-12,89,23,'#75b0b5','#384655',3,7)+shape('M-11 -12L-37 -26V24L-11 12Z','#f0ba61')+e(-35,0,9,25,'#fff1ad','#9b805b',3))+
    p('M541 414L-100 173V681L540 466Z','#fff2b3').replace('/>',' opacity="'+glow*.48+'"/>')+
    C.g('translate(-141 489) scale(1.86)',C.puppet('mimi',{t,look:4,nod:-8}))+star(550,411,.65);
   return camera(638-6*ease(t,15.3,17.14),361,1.04,reverse);
 }
 if(t<20.1){const q=ease(t,17.14,18.75);return camera(303+338*q,402-43*q,1.78-.74*q,s);}
 if(t<23.4)return camera(620+196*ease(t,20.1,23.4),456-88*ease(t,20.1,23.4),1.37,s);
 return camera(940-16*ease(t,23.4,27.9),354-24*ease(t,23.4,27.9),1.49+.15*ease(t,24.3,27.8),s);
}
const svg=(inside,w=1280,h=720)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" stroke-linejoin="round" stroke-linecap="round">${defs}${inside}</svg>`;
function endcard(i,t){
 const local=t-(i?26:24.15), v=ease(local,0,.36), pop=hop(local,.13,.5,7);
 const f=i?'#373651':'#573d48',accent=i?'#77769b':'#b76e62';
 const name=i?'mimi':'hipi';
 const cast=g('translate(860 166) scale(1.52)',C.puppet(name,{t,arm:70+12*Math.sin(local*6),mouth:.87,nod:-3+3*Math.sin(local*3),blink:local>.9&&local<1.04}));
 const badge=i?g('translate(957 209)',e(0,0,118,118,'#ffedb2')+e(-22,-19,15,12,'#f3dc9e')):biscuit(984,231,2.75,8);
 const art=r(0,0,1280,720,f)+p('M727 720Q844 579 822 412Q767 163 1026 0H1280V720Z',accent)+badge+cast+
  g('translate(112 '+(198+12*(1-v))+')',words.series)+g('translate(108 '+(342-pop)+') scale(1.22)',i?words.title2:words.title1)+star(756,148,1.4)+star(1201,401,.8)+star(834,516,.7);
 return '<g opacity="'+v+'">'+art+'</g>';
}
return {svg,defs,actor,outdoor,room,shadowRoom,frame:(i,t)=>svg((i===0?picnic(t):night(t))+(t>(i?26:24.15)?endcard(i,t):'')),capital,star,camera};
})();
if(typeof module!=='undefined')module.exports=Show;
