const {createCanvas,loadImage,GlobalFonts,Path2D}=require('@napi-rs/canvas')
const fs=require('fs'),{spawn}=require('child_process'),{once}=require('events'),part=require('./parts.cjs')
const id=process.argv[2],N=+id,folder='work/'+id+'/',out='../../output/season-3/ep'+id+'/',edit=require('./'+folder+'edit.json'),{lines,title,total,opening,end}=edit
GlobalFonts.registerFromPath('../../../../assets/fonts/LilitaOne-Regular.ttf','Lilita')
const film=createCanvas(1920,1080),ctx=film.getContext('2d')
let c=ctx
const {PI,sin,cos,abs,min,max,pow}=Math,tau=PI*2,cl=x=>min(1,max(0,x)),smooth=x=>cl(x)**2*(3-2*cl(x)),mix=(a,b,z)=>a+(b-a)*z
const ink='#34243e',cream='#fff3ce',red='#f0524e',gold='#ffc44e',blue='#257997',green='#267d70'
const paths=new Map()
function path(s){if(!paths.has(s)){if(paths.size>3200)paths.clear();paths.set(s,new Path2D(s))}return paths.get(s)}
function paint(f,b,w=3,q){if(f){c.fillStyle=f;q?c.fill(q):c.fill()}if(b){c.lineWidth=w;c.strokeStyle=b;q?c.stroke(q):c.stroke()}}
function P(s,f,b,w){paint(f,b,w,path(s))}
function L(x,y,X,Y,b,w=3){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);paint(null,b,w)}
function E(x,y,a,d,f,b,w=3,r=0){c.beginPath();c.ellipse(x,y,a,d,r,0,tau);paint(f,b,w)}
function R(x,y,a,d,r,f,b,w=3){c.beginPath();c.roundRect(x,y,a,d,r);paint(f,b,w)}
function G(x,y,r=0,s=1,h=s){c.save();c.translate(x,y);if(r)c.rotate(r);c.scale(s,h)}
function U(){c.restore()}
function grad(y,y2,...cols){let g=c.createLinearGradient(0,y,0,y2);cols.forEach((a,i)=>g.addColorStop(i/(cols.length-1),a));return g}
function halo(x,y,r,color){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');E(x,y,r,r,g)}
function text(s,x,y,h,limit,col=cream,border=ink){c.textAlign='center';c.font=h+'px Lilita';c.lineWidth=h*.104;c.strokeStyle=border;c.strokeText(s,x,y,limit);c.fillStyle=col;c.fillText(s,x,y,limit)}
let seed=123
function rand(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
function flower(x,y,r,col){for(let i=0;i<5;i++)E(x+cos(i*tau/5)*r,y+sin(i*tau/5)*r,r*.78,r*.8,col);E(x,y,r*.73,r*.73,gold)}
function bush(x,y,size,front=false){
 G(x,y,0,size)
 E(0,0,113,61,front?'#10485a':'#2b7764')
 for(let i=0;i<90;i++){let u=rand()*214-107,v=-Math.sqrt(1-(u/109)**2)*rand()*80;E(u,v,8+rand()*9,23,front?['#126056','#188272','#194858','#51964f'][i%4]:['#4a9c68','#68b969','#9fca62','#258675'][i%4],null,0,u*.009+rand()-.5)}
 for(let i=0;i<10;i++)flower(rand()*165-82,-rand()*48-10,3+rand()*4,[cream,'#ff8871','#ffe087'][i%3]);U()
}
function tower(x,y,s,night){
 G(x,y,0,s)
 E(0,0,122,13,'#17234132')
 P('M-67 0L-42 -248H42L67 0Z',grad(-225,0,'#fffbe4','#ffdcac'),'#714455',4)
 P('M-49 -188L45 -222L51 -166L-55 -128Z M-60 -82L55 -125L61 -65L-65 -21Z',red)
 P('M14 -248H42L67 0H29Z','#7425502e')
 R(-17,-65,34,66,15,ink);R(-12,-61,24,58,12,'#5e6474');E(4,-30,3,3,gold)
 for(let j of [-192,-110]){E(0,j,14,14,blue,ink);E(-4,j-5,5,4,cream)}
 R(-48,-313,96,65,6,night?gold:'#ffe7a6',ink,5)
 for(let i of [-28,0,28])L(i,-310,i,-249,ink,4)
 R(-70,-254,140,12,5,ink);R(-66,-280,132,6,3,ink)
 for(let i=-65;i<=65;i+=13)L(i,-278,i,-250,ink,2)
 P('M-66 -309Q0 -397 66 -309Z',red,ink,5);L(0,-353,0,-374,ink,5);E(0,-376,7,7,gold,ink)
 if(night)halo(0,-284,120,'#ffde799e');U()
}
function home(x,y,s,a){
 G(x,y,0,s);R(-80,-132,160,132,3,a,'#93505b');R(33,-171,25,60,2,red,ink)
 P('M-98 -125L-7 -211L99 -125Z',cream,'#774351',6)
 P('M-102 -121L-7 -213L101 -121',null,'#be4e43',17)
 E(0,-153,17,17,blue,ink);L(-13,-153,13,-153,cream);L(0,-167,0,-140,cream)
 R(-19,-80,38,85,18,blue,ink)
 for(let u of [-53,53]){R(u-18,-89,36,49,6,gold,cream,5);L(u,-86,u,-41,cream,4);L(u-16,-64,u+16,-64,cream,4);R(u-23,-40,46,10,4,'#b14e46')}
 U()
}
let plates={}
function plate(place,light){
 let k=place+light;if(plates[k])return plates[k]
 if(Object.keys(plates).length>3)plates={}
 let pic=createCanvas(1920,1080);c=pic.getContext('2d');c.scale(1.5,1.5);c.lineJoin=c.lineCap='round';seed=N*235+place.length*198
 let dusk=light===1,night=light===2,wood=place==='pier'||place==='shop',sandy=['beach','cove','cliff'].includes(place)
 let x=place==='pier'?1035:place==='hill'?240:place==='beach'?340:960
 R(0,0,1280,720,0,night?grad(0,440,'#252654','#714983','#f9967b'):dusk?grad(0,430,'#787bbc','#ffaca0','#ffe09b'):grad(0,440,'#439fc4','#81d8da','#fff3c9'))
 if(night)for(let i=0;i<180;i++)E(rand()*1280,rand()*350,1.5,1.5,'#fff6dfb0')
 let sx=place==='hill'?928:342,sy=night?127:dusk?294:114
 halo(sx,sy,246,'#ffeb988c');E(sx,sy,dusk?73:54,dusk?73:54,'#fff4c8')
 for(let i=0;i<8;i++){let u=rand()*1370-50,v=rand()*230+40;G(u,v,0,.45+rand());c.globalAlpha=night?.16:.67
 P('M-170 0Q-152 -19 -111 -16Q-96 -50 -57 -42C-30 -110 45 -95 53 -40Q98 -53 118 -13L172 -5Q137 5 -170 0',grad(-77,4,'#fffae5',dusk?'#ffccac':'#fff5db'));U()}
 for(let i=0;i<3;i++){G(0,302+i*34);c.beginPath();c.moveTo(0,160);for(let u=0;u<1320;u+=12)c.lineTo(u,27*sin(.009*u+i)+sin(.023*u)*13-rand()*6);c.lineTo(1320,160);paint((night||dusk)?['#a7748e','#795986','#534f76'][i]:['#84bfb9','#579ca0','#377e8c'][i]);U()}
 R(0,381,1280,242,0,grad(381,568,night?'#464d83':dusk?'#917498':'#279eb5',night?'#183d62':dusk?'#54698d':'#77ddd0'))
 for(let i=0;i<350;i++){let u=rand()*1280,v=385+rand()*168;L(u,v,u+rand()*52,v,abs(u-sx)<rand()*178?'#ffe69e92':'#f3ffff45',rand()*3+.7)}
 if(place==='cliff'||place==='cove'){
 G(place==='cliff'?660:782,414,0,place==='cliff'?1.3:.83)
 P('M-254 0L-217 -72L-180 -86L-137 -162L-76 -189L-55 -214L90 -208L123 -178L182 -152L225 0H90C113 -205 -113 -175 -91 0Z',grad(-201,0,'#cd9270','#995d62','#684561'),'#805068',4)
 P('M-217 -72L-153 -90L-135 -149L-169 -47L-192 -14H-236ZM90 -208L76 -161L120 -120L167 -53L150 -129Z','#ffc98269')
 P('M-161 -131L-128 -178L-69 -193L-47 -222L99 -215L178 -160L100 -177L-21 -189Z','#83ad54');U()
 }else{
 E(x,391,200,35,night?'#224b60':'#39776b');tower(x,367,place==='hill'?.88:.55,night)
 for(let i=0;i<3;i++)home((x>600?70:995)+i*87,389,.53,[cream,'#febc71','#f89176'][i])
 }
 if(place==='shop'){
 R(0,0,1280,560,0,grad(0,550,'#a85d46','#ffbd76'));for(let i=0;i<1280;i+=94)L(i,0,i,560,'#8f474038',4)
 for(let i=0;i<2;i++){let u=i?1052:228;E(u,217,151,151,'#435477',ink,9);E(u,217,130,130,grad(72,327,'#86d8e3','#ffedb4','#3596aa'),cream,10);L(u,86,u,350,cream,9);L(u-135,214,u+135,214,cream,9)}
 R(440,48,400,392,28,'#7d433f',ink,6)
 for(let j=0;j<3;j++){for(let i=0;i<7;i++){let u=481+i*53,v=155+125*j,h=38+rand()*48;R(u-18,v-h,36,h,9,[red,blue,gold,'#72bba0'][i%4],ink);R(u-17,v-h+12,34,16,3,cream)}R(425,155+125*j,430,18,6,'#f1994f',ink)}
 P('M0 16L390 96L796 552H0Z','#fff8bb35')
 }
 if(wood){
 if(place==='pier'){for(let u=12;u<1400;u+=180){P('M'+u+' 413q90 86 180 0',null,'#795146',9);R(u-21,389,42,157,9,'#b57851','#634256',4);E(u,390,21,7,'#ffd18b','#634256')}}
 R(0,508,1280,212,0,grad(508,720,'#f7ba79','#cb805e'))
 for(let u=-1020;u<2200;u+=208){let a=640+(u-640)*.55,b=640+(u-640)*.98;L(a,508,b,722,'#8e5153',3);L(a+4,508,b+5,722,'#ffd991',3)}
 for(let i=0;i<143;i++){let u=rand()*1280,v=510+rand()*210;E(u,v,rand()*17,1+rand()*2,i%2?'#ffe3a357':'#9b504436')}
 }else{
 P('M0 462Q268 530 574 503T1280 472V720H0Z',sandy?grad(475,720,'#ffe5a8','#f6bd7c'):grad(485,720,'#a5cb5d','#6bac52'),sandy?cream:'#84b459',10)
 if(!sandy)P('M390 735Q462 549 870 480L980 481Q674 542 932 735Z','#f3ca83')
 for(let i=0;i<430;i++){let u=rand()*1280,v=518+rand()*207;E(u,v,rand()*5+1,rand()*2,i%3?'#fff3c579':'#85574a4a')}
 if(place==='yard'){home(110,510,1.81,'#ffcc84');home(1147,519,1.37,'#ff9377');P('M130 65Q620 250 1130 65',null,ink,4);for(let j=0;j<8;j++){let u=355+j*79,v=157-.00037*(u-630)**2;G(u,v,.12*sin(j));P('M0 0H38V55H56V79H0Z',[cream,red,blue,gold][j%4],ink);U()}}
 }
 if(place!=='shop')for(let i=0;i<6;i++)bush(i<3?i*76:1280-(i-3)*71,526,.62+rand()*.48)
 if(sandy)for(let i of [14,189,1118,1239]){E(i,566,79,41,'#8c7279');E(i-12,544,53,17,'#b6998a')}
 if(night||dusk)R(0,0,1280,720,0,night?'#27215a51':'#f2745f1a')
 for(let i of [0,1260])bush(i,735,1.43,true)
 let g=c.createRadialGradient(640,381,320,640,381,762);g.addColorStop(0,'#14102e00');g.addColorStop(1,'#14102e47');R(0,0,1280,720,0,g)
 c=ctx;return plates[k]=pic
}
const names={H:'hipi',B:'buddy',K:'kitty',R:'rocky',P:'poppy',Z:'ziggy',E:'ellie',T:'ricky',G:'gina',S:'spike',O:'ollie',M:'mimi'},actors={}
async function rig(w){
 let a=actors[w]=part(names[w])
 for(let key of ['base','face','tail','body','ears']){
 if(!a[key])continue
 let svg='<svg xmlns="http://www.w3.org/2000/svg" width="840" height="1200" viewBox="-30 -65 280 400" stroke-linejoin="round" stroke-linecap="round">'+a[key]+'</svg>'
 let pic=await loadImage(Buffer.from(svg)),tile=createCanvas(840,1200),v=tile.getContext('2d')
 v.drawImage(pic,0,0);v.globalCompositeOperation='source-atop'
 let g=v.createLinearGradient(320,key==='body'?660:226,450,key==='body'?1030:751)
 g.addColorStop(0,'#fff6cf35');g.addColorStop(.53,'#fff4ba00');g.addColorStop(1,'#5b255d47')
 v.fillStyle=g;v.fillRect(0,0,840,1200);v.globalCompositeOperation='source-over';a[key]=tile
 }
}
function layer(a,key){if(a[key])c.drawImage(a[key],-30,-65,280,400)}
function shadow(x,y,r){E(x,y,r,15,'#42253b23');E(x,y,r*.72,9,'#42253b2f')}
function actor(w,x,y,z,dir,t,l,phase,down,walk=0){
 let a=actors[w],{ink:b,fur:f}=a,d=t-l.t,sp=w==l.w,local=w.charCodeAt(0)*.78
 let active=sp&&d>=0&&t<l.end,lip=active?l.lips[Math.floor(24*d)]||0:0
 let question=l.text.endsWith('?'),exc=l.text.endsWith('!'),worry=/afraid|forgot|sorry|scared|worst|cross|scare|awful|what if|miss |lump|quiet|can't |oh no|gone|sad|lost|different|worry|too loud/i.test(l.text)
 let lift=sp?smooth(d*3.6)*smooth((l.end+.3-t)*3):.28*cl((d-.09)*4)*cl((l.end+.45-t)*3)
 let wave=sin(local+t*2.8),beat=sin(PI*cl((d-(sp?0:.24))/.49)),skip=exc&&!worry?beat:0
 let hop=walk*abs(sin(t*10))*11+skip*(sp?16:6)
 shadow(x,y,95*z);G(x,y-hop,0,dir*z,z)
 for(let i of [-1,1]){
 let u=31*i,v=i*walk*sin(t*10),foot=u+21*v,h=-10-18*max(0,walk*i*cos(10*t))
 L(u,-62,foot,h,b,13);L(u,-62,foot,h,f,6)
 E(foot+4,h,23,9,ink,null,0,v*.22);E(foot+7,h-4,9,1.5,'#ffffff42')
 }
 G(0,-48+2*wave-2*lift,.018*wave+.031*lift+walk*.09,1+.042*skip,1-.052*skip+.009*wave);c.translate(-110,-272)
 G(67,251,sin(t*(w=='B'?9:4)+local)*(w=='B'?.39:.16));c.translate(-67,-251);layer(a,'tail');U()
 function arm(i){
 let u=110+i*49,h=189,up=(i>0?lift:lift*(exc?.92:.31))*(worry?.48:1),angle=1.16-up*(question?1.27:1.05)-.11*wave+i*walk*sin(t*10)*.72
 if(sp&&/wave|hello|won!|mimi!|high|look up/i.test(l.text))angle-=up*(.58+.28*sin(14*d))
 let X=u+i*63*cos(angle),Y=h+63*sin(angle)
 c.beginPath();c.moveTo(u,h);c.quadraticCurveTo(u+27*i,h+18+13*wave*up,X,Y);paint(null,b,22);paint(null,w==='O'?'#ae7449':f,14)
 G(X,Y,(i>0?angle:PI-angle));E(2,0,14,12,f,b,3.5)
 for(let j of [-1,0,1])E(11-abs(j)*2,8*j,7,4.7,f,b,2.6,j*.27)
 E(3,0,11,10,f);U()
 }
 let owns=false
 if(N===9&&l.s===7||N===10&&l.s===6){
  let elapsed=t-lines.find(a=>a.s===l.s).t
  owns=N===9?(elapsed<7?w==='S':w==='H'):(elapsed<2?w==='H':w==='M')
 }
 if(!owns)arm(1);layer(a,'body')
 P('M57 242Q99 250 168 241',null,'#fff7dc6b',2)
 if(w==='H'){G(105,214,.14,.64);P('M-19 0H19L10 12H-10Z',cream);P('M-1 -22V-3H-16Z',gold);P('M2 -17V-3H12Z',cream);U()}
 arm(-1)
 let tilt=question?-.094:worry?.078:exc?-.055:.032
 G(116,163+wave*1.9+beat*2,tilt*lift+.018*sin(t*2+local)+.044*beat+(down?.09:0)+(active?.016*sin(d*10):0))
 c.translate(-116,-163)
 G(80,77,sin(t*3+local)*.024+skip*.11);c.translate(-80,-77);layer(a,'ears');U()
 layer(a,'base');layer(a,'face')
 let blink=max(0,1-abs(((t+local)%3.68)-1.8)*11)
 if(N==4&&l.s==2&&l.j>=1&&l.j<6&&w==='P')blink=1
 if(/ha!|laugh/i.test(l.text)&&sp&&d<.34)blink=1
 for(let i=0;i<2;i++){
 let [u,v]=a.eyes[i],q=i?1:-1,wide=1+.13*lift+.11*skip
 G(u,v,0,1,wide)
 G(0,-21-lift*(question&&i==1?9:4)+2*wave,q*(worry?.42:question?.2:.04));P('M-9 1Q-2 -5 9 0',null,b,3.7);U()
 if(blink>.79)P('M-11 0Q0 -8 11 0',null,b,4)
 else {G(0,0,0,1,1-blink);E(0,0,14,16,'#fffdf7',b,1.45)
 let pu=(phase==3?0:3.8)+sin(local+l.j*19)*1.2,pv=down?4.5:question&&sp?-2:1
 E(pu,pv,8.6,10,'#563849');E(pu+.3,pv,6.9,8.8,'#271d30')
 E(pu+2.6*dir,pv-4,3.35,3.5,'#fff');E(pu-3*dir,pv+3,1.5,1.5,'#ffebcf');U()}
 U()
 }
 if(w=='O'){for(let [u,v] of a.eyes)E(u,v,30,31,null,ink,5);L(126,83,130,82,ink,5)}
 let [mx,my]=a.mouth;G(mx,my,-.09,w=='G'?.72:1)
 if(w=='O')P('M-13 -6Q0 -17 13 -6L0 12Z',gold,b,2)
 if(!lip){if(exc&&!sp&&beat>.1)E(0,1,7,9,'#55223b');else P(worry?'M-13 4Q0 -5 13 4':active?'M-15 0Q0 4 16 0':'M-20 -4Q-3 16 18 -6',null,b,4)}
 else{
 G(0,0,0,[1,1,.48,.81,1.02,.64][lip],[1,1,.98,.32,.58,.48][lip])
 let m=path('M-21 -5Q1 -2 20 -8C25 0 15 18 1 18Q-16 18 -21 -5Z')
 paint('#571d38',b,3,m);c.clip(m);E(1,17,15,9,'#f88191')
 if(lip!==2)R(-22,-10,44,10,4,'#fffcea')
 if(lip===3)R(-17,9,35,9,3,cream);U()
 }
 U();U();U();U()
}
function boat(x,y,s,t,mouse=false){
 G(x,y+sin(2*t)*4,.025*sin(t*3),s)
 E(0,55,169,11,'#fff9d695')
 R(-72,-96,37,55,4,red,ink,5);R(-75,-96,43,13,4,ink)
 R(-5,-83,85,45,8,cream,ink,4);R(-11,-87,98,10,4,red,ink)
 R(-124,-50,250,72,13,cream,ink,5)
 for(let j=0;j<12;j++)R(-115+j*19.5,-36,14,24,6,'#2d6382')
 if(mouse){G(-10,-27,0,.12);c.translate(-116,-90);layer(actors.M,'ears');layer(actors.M,'base');layer(actors.M,'face');E(144,78,8,10,ink);U()}
 P('M-156 0H161L127 54H-115Z',red,ink,6)
 L(-122,24,132,24,cream,6)
 for(let u of [-69,68]){E(u,16,22,22,cream,ink,4);E(u,16,11,11,blue,ink)}
 U()
}
function stars(x,y,t,count=8,r=90){
 for(let j=0;j<count;j++){let a=j*tau/count+t*.15;G(x+cos(a)*r,y+sin(a)*r,a,.7+.34*cos(t*6+j));P('M0 -14Q2 -2 10 0Q2 2 0 14Q-2 2 -10 0Q-2 -2 0 -14',cream);U()}
}
function chime(t,u){
 G(640,137);L(0,-185,0,-15,ink,7);R(-152,-14,304,30,12,'#b16242',ink,5);L(-133,-7,137,-7,'#ffbd6b',5)
 for(let j=0;j<4;j++){
 let d=u-.69*j,k=d>=0&&d<2?Math.exp(-2*d):0
 G(-105+j*70,12,.065*sin(t*3+j)+.28*k*sin(18*d))
 P('M0 0v18q-10 22 8 16q9 -5 4 -12',null,ink,5)
 if(j<3){
 let h=164-j*25
 R(-22,30,44,h,13,grad(30,30+h,'#ffa849','#ffea86','#ed8e35'),ink,5)
 L(-10,47,-10,h+8,'#fffac5',6);E(0,h+24,17,6,'#99532d',ink)
 if(k>.13)stars(0,h+13,t,5,44)
 }else boat(3,-10,.175,0)
 U()
 }
 G(-28,0,.23*sin(t*3)+.32*sin(t*5)*cl(3-u)*cl(u+.2));L(0,0,0,246,ink,3);E(0,163,14,14,red,ink)
 G(0,255,.18*sin(3*t));P('M-25 0L-55 -20V21Z',gold,ink,4);E(0,0,36,21,'#3cb4b2',ink,4);E(13,-4,5,5,ink);U();U();U()
}
function cup(x,y,s){G(x,y,0,s);E(53,-43,29,23,null,ink,15);E(53,-43,29,23,null,'#52c5de',9);P('M-63 -87Q-60 7 -20 0H22Q57 5 63 -87Z',grad(-90,0,'#7ce4df','#2376b4'),ink,5);E(0,-86,63,11,'#2e5775',cream,6);flower(0,-40,11,cream);U()}
function shell(x,y,s,r){G(x,y,r,s);P('M-15 0Q-123 -79 -74 -113Q-49 -146 -24 -122Q0 -169 24 -122Q61 -144 80 -102Q111 -65 16 0Z','#ffb586',ink,5);for(let i=-2;i<=2;i++)L(0,-5,i*33,-112+abs(i)*9,'#e67265',6);E(0,0,26,11,'#fff2bd',ink);U()}
function flag(x,y,z,t,small=true){G(x,y,.08*sin(3*t),z);L(0,0,0,-241,ink,11);E(0,-247,11,11,gold,ink)
 G(0,-222,.048*sin(t*5),1+.063*sin(t*5),1);P('M0 0Q60 -25 110 0T214 -4L214 130Q172 153 109 133T0 136Z',red,ink,6);if(small)boat(107,75,.52,0,true);U();U()}
function pin(t,r,y){
 L(640,y,640,596,ink,14);L(640,y,640,596,'#d07f43',7)
 G(640,y,r);for(let i=0;i<4;i++){c.rotate(PI/2);P('M0 0L-88 -93Q-8 -147 0 0Z',i%2?'#ff7197':gold,ink,4);P('M0 0L-88 -93Q-103 -7 0 0Z',i%2?'#b83267':'#ed772f',ink,4)}E(0,0,17,17,cream,ink,4);U()
}
function props(n,t,l,u,sc){
 const {s,j,event:ev}=l,hit=u>=0&&ev,tt=t-sc,dx=sin(3*t)
 G(640,595)
 if(n===1){U();chime(t,ev==='tune'?u:-5);return}
 if(n===2){
 let moving=s==0?smooth((tt-3)/2):s==1&&j>=7?smooth((t-lines.find(a=>a.s===1&&a.j===7).end)/1.4):s>=2&&s<=4?.42+.35*sin(tt*1.23):0,X=-56+117*moving
 if(s==1&&j>=4&&j<7)X=0
 if(s>=5)X=-50
 for(let i=0;i<16;i++)for(let v of [-1,1])E(-160+9*i,31+v*12+sin(i)*3,3,5,'#bf7c57',null,0,v*.43)
 shadow(X,18,92)
 if(s<6){
 let go=s==5?(j>=6?1:j==5?smooth(u/1.4):0):0
 G(X+go*240,0,0,1-go*.45)
 for(let v of [-1,1]){
 for(let k=0;k<4;k++)L(33*v,-12,v*(49+12*k),13+sin(18*t+k)*6,ink,6)
 E(72*v,-22,21,14,red,ink,3,v*.5)}
 E(0,-15,55,31,red,ink,4)
 for(let v of [-1,1]){E(22*v,-31,10,13,cream,ink);E(22*v+3,-31,5,7,ink)}U()
 }
 G(X,10-(s>=5?51*(j<5&&s==5?1:j==5&&s==5?1-smooth(u/1.4):0):s>=3?51:26)-(hit?abs(sin(17*t))*6:0),s>=5?-.19:.045*dx)
 E(0,-115,49,48,null,ink,14);E(0,-115,49,48,null,'#f99743',6)
 R(-86,-124,172,123,21,'#119692',ink,5);P('M-87 -110Q0 -46 87 -110V-59Q0 -10 -87 -59Z','#87deba',ink,5);E(0,-52,13,13,gold,ink)
 if(s==7||s==0&&j>=3){G(25,-106,.2);R(-68,-90,136,98,6,cream,ink,4);boat(0,-34,.36,0);U()}U()
 }
 if(n===3){
 let square=s<4,roll=s===5&&N===3?smooth((t-lines.find(a=>a.event==="roll").end-.18)/2.2):s==6?smooth(tt/2):0
 let bTime=lines.find(a=>a.s===s&&a.event==='bump'),bp=bTime?t-bTime.end-.18:-1
 let q=bTime?smooth(bp/.57)*PI/2+smooth((bp-.86)/.63)*PI/2:0
 let angle=square?q:roll*3.95,up=square?48*(abs(cos(q))+abs(sin(q))-1):0
 let x=square?-76+48*q:s>=5?-104+roll*208:0
 shadow(x,12,130);G(x,-48-up)
 if(s<4||s>=6){R(-111,-48,222,51,8,'#169494',ink,6);L(-110,-33,-167,-84,ink,10)
 G(0,-50,0,1,1-(ev==='drum'&&hit?.065*abs(sin(u*12)):0))
 R(-82,-120,164,117,9,red,ink,5);for(let k=-72;k<67;k+=48)P('M'+k+' -107l24 92l24 -92',null,gold,7)
 E(0,-115,83,19,cream,ink,5);R(-85,-16,170,15,7,gold,ink);U()}
 G(0,0,angle)
 if(square)R(-48,-48,96,96,2,'#964638',ink,6)
 else{E(0,0,52,52,null,ink,20);E(0,0,52,52,null,red,11);if(s!=4||j>=2){L(-52,0,52,0,ink,9);L(0,-52,0,52,ink,9)}}
 if(s!=4||j>=3)E(0,0,14,14,gold,ink,4);U();U()
 }
 if(n===4){
 let a=lines.find(k=>k.s==s&&k.event==='blow'),d=a?t-a.end-.18:0
 let h=s==2?110*(smooth(d)-smooth(d-2.6)):s==5?142*smooth((tt-1)/6):s>5?145:0
 let angle=s>=5?max(0,tt-3)*5.7:a?11*(1-Math.exp(-1.4*max(0,d))):.04*dx
 U();pin(t,angle,385-h)
 if(s<=5){for(let k=0;k<3;k++)for(let i=-1;i<=1;i++)R(587+i*104,453+k*49,103,48,9,['#ce6953','#e89467','#db7c56'][(i+k+1)%3],'#9c5253',3)}
 return
 }
 if(n===5){
 if(s>=2){R(-123,-312,246,19,7,'#a4523a',ink,4);for(let i of [-1,1])L(111*i,-293,112*i,1,ink,10)
 G(0,-300,s==2&&j<3?0:.49*cos((ev==='tick'||ev==='march'?u:tt)*tau/.84));L(0,0,0,192,ink,5);E(0,204,37,37,gold,ink,5);E(-9,192,11,9,cream);U()}
 for(let i of [-1,1]){R(i*153-14,-118,28,126,7,i<0?blue:red,ink,4);E(i*153,-120,21,21,i<0?'#51beff':'#ff7057',ink,4)}
 }
 if(n===6&&(hit||s===7||j===0&&s<2)){
 if(s==7){G(0,-70,.44);R(-39,-98,78,179,38,'#84b647',ink,5);for(let i=0;i<9;i++)E(21*sin(i*2),i*16-74,5,7,'#558446');U()}
 else{G(0,-225);for(let j=0;j<4;j++){let v=(t*.84+j*.25)%1;c.globalAlpha=(hit?.98:.42)*(1-v);E(0,0,28+v*133,14+v*82,null,cream,5)}
 c.globalAlpha=1;G(0,10+dx*12,.16*dx);E(-19,9,22,16,gold,ink,4,-.32);L(0,5,0,-74,ink,9);P('M0 -76Q38 -71 34 -37L0 -46Z',red,ink,4);U();U()}
 }
 if(n===7){
 shadow(0,10,125)
 let near=ev==='sea'||ev==='hum'?smooth((u+.55)*2)*smooth((2.2-u)*3):0
 if(s>=2&&s<7)cup(57-222*near,-4-211*near,1.12)
 shell(s>=2&&s<7?-81:-160*near,-9-(s<2||s==7?213*near:0),.89,-.21+.09*dx)
 }
 U()
}
function umbrella(t,l,u){
 let {s,j,event:ev}=l,drop=ev=='drop'||ev=='rain'||ev=='plink',aside=s===3&&j>=2||s==5&&(j==1||j==2)
 let x=aside?847:640+sin(2*t)*8,y=196+4*sin(t*2)
 if(s===5)cup(640,599,.9)
 shadow(x,600,68);R(x-52,574,104,25,9,'#c76144',ink,5);L(x,583,x,y+120,ink,13);L(x,583,x,y+120,'#d07d49',7)
 G(x,y,.03*sin(t*2),aside?.61:.89)
 P('M0 0V339q0 55 44 23',null,ink,14);P('M0 0V339q0 55 44 23',null,'#ce7e41',7)
 P('M-260 82Q-201 -156 0 -103Q203 -150 260 82Q188 43 134 82Q60 39 0 82Q-64 42 -134 82Q-198 43 -260 82Z','#ff9142',ink,6)
 P('M-134 82Q-120 -62 0 -103V82Q-67 44 -134 82M134 82Q115 -52 0 -103Q194 -142 260 82Q190 46 134 82','#24a68e',ink,5)
 G(0,-107,.08*sin(4*t));E(0,-12,45,24,gold,ink,4);E(22,-41,24,24,gold,ink,4);E(30,-47,5,6,ink);E(50,-36,13,6,red,ink);E(-8,-13,21,11,'#ff9c37');U();U()
 if(drop){
 let q=ev=='rain'?u%.54:u,h=aside&&s==3?274:aside?509:39
 if(q<.51){let z=q<0?.2+.8*smooth(1+q):1;E(aside&&s==3?462:640,h*cl(q/.51)**2+10,11*z,16*z,'#77daea',blue,3)}
 if(q>=.51&&q<1)stars(aside&&s==3?462:640,h,t,7,140*(q-.5))
 }
}
function scene(t){
 c=ctx;c.setTransform(1.5,0,0,1.5,0,0);c.lineCap=c.lineJoin='round'
 const intro=t>=opening&&t<opening+6,final=t>=end
 let index=lines.findLastIndex(k=>k.t<=t+.085),l=lines[max(0,index)],{s,j,w,place,event:ev}=l,u=t-l.end-.18
 const start=lines.find(k=>k.s==s).t,tt=t-start,light=N===10?s>=7?2:s>=4?1:0:s===7?N%3===1?2:1:s===6||N===8?1:0
 if(intro||final){
 let h=t-(intro?opening:end)
 c.drawImage(plate('pier',final?2:0),0,0,1280,720)
 R(0,0,1280,720,0,'#19275350')
 for(let j=0;j<55;j++){let x=(j*173+27*t)%1300,y=370+215*sin(t*.47+j*2.71);E(x,y,3,3,'#fff8b3a0')}
 boat(125+h*154,625,.88,t,true)
 let v=.74+.26*smooth(h*2)
 G(640,260+110*(1-v),-.034,.82+.18*v)
 text('Hipi',0,-1,178,670,gold)
 text('and the Little Whys',0,81,71,950)
 U()
 if(h>.72){G(640,467+46*(1-smooth((h-.72)*2)));text(final?'The End':title,0,0,81,1110,'#fff7cc');U()}
 if(h>1.1)text(final?'Hipi and the Little Whys    •    Season 3':'SEASON THREE    •    EPISODE '+Number(id),640,535,30,1050,gold)
 stars(303,211,t,5,86);stars(970,228,t,5,96)
 if(final&&h>5.8)R(0,0,1280,720,0,'rgba(23,20,49,'+smooth((h-5.8)/1.4)+')')
 return
 }
 let friend=['','B','K','R','P','Z','E','T','G','S','O'][N],left='H'
 if(N==10){
 friend=['O','O','B','P','S','M','M','M'][s]
 if(s==3)friend=w=='H'?'P':w
 if(s==4&&j==5)friend='B'
 if(s==5&&j>=6)left='Z'
 }
 const talkLeft=w==left
 let demo=!!ev&&u>-.1,invite=/with us|can you |your hand|your finger|show us|ready\?|listen for|do you think|look closely/i.test(l.text)
 let phase=demo?2:invite?3:(j==0||j==1&&s==0)?0:[0,1,0,1,2,1,0,1,1][(j+s+N)%9]
 if(phase==2&&(!demo&&l.dur>2.3||N==10||N==8&&s>=6))phase=0
 if(phase==2&&ev==='think')phase=3
 if(N==7&&demo||N==1&&[3,5].includes(s)&&phase==2)phase=0
 if(N==6&&!demo&&phase===2)phase=0
 let n=N
 if(N==10)n=s<2?1:s==2?1:s==3?({P:4,K:2,R:3,Z:5,G:8,T:7,E:6,B:0,H:4}[w]):s==4?9:s==5?0:s==6||s==7&&j>=6?9:0
 let pad=[0,2,3,5,6].includes(s)?0:46
 let A=331-pad,B=949+pad,Y=603
 if(n==0||n==6){A=389;B=891}
 if(N==10&&s==7){A=416;B=814}
 if(N==9&&s==7||N==10&&s==6){A=392;B=865}
 if(N==10&&s==3){A=292;B=988}
 if(N==9&&[0,2,5].includes(s)){B=1020-(s==0?120*smooth((tt-10)/4):0)}
 let size=1.29+.04*cos(N+s),za=size,zb=size*({P:.91,M:.84,S:.92,G:1.09,K:.94}[friend]||1)
 let walkA=0,walkB=0
 if(s>0&&s!=5&&s!=6&&N!=10&&N!=8){
 let entry=1-smooth((tt+.5)/1.65);if(s%2){A-=entry*138;walkA=sin(PI*entry)}else{B+=entry*143;walkB=sin(PI*entry)}}
 if(n==5&&N==5&&(s==0||s==1||s==3||s==6)){
 let run=s==0?cl((tt+.22)/2):s==1&&(j==1||j==3)?smooth((t-l.t)/l.dur):ev=='tick'||ev=='march'?smooth(u/3.3):1
 if(run<1){B=1160-260*run;walkB=1;phase=0}
 }
 if(N==2&&s==3&&j<4){B+=sin(t*4)*42;walkB=.69}
 if(N==9&&s==7||N==10&&s==6)phase=j<4?0:phase===2?0:phase
 if(N==10&&s==5&&j==0){B+=240*(1-smooth((tt+.2)/2));walkB=1-smooth(tt/2)}
 let camX=640,camY=360,zoom=1,drift=smooth((t-l.t)/(l.dur+.4))
 if(phase==1||phase==3){let focus=talkLeft?A:B
 zoom=(phase==3?1.88:1.53+(j%3)*.135)+.068*drift
 camX=focus+(talkLeft?1:-1)*(phase==3?42:111);camY=Y-205*(talkLeft?za:zb)+18-6*drift-(w=='P'?38:0)
 }else if(phase==2){
 zoom=n===8?1.23:n===1?1.7:n==5?1.46:n==4?1.52:1.97
 camY=n===1?238:n===8?319:n==4?321:n==9?385:n==6?352:n==5?414:512
 }else{zoom=1.012+.048*(.5-.5*cos(.47*tt));camY=363+3*sin(tt*.41)}
 const wrap=(x,z)=>max(z/zoom,min(2*z-z/zoom,x))
 camX=wrap(camX,640);camY=wrap(camY,360)
 G(640,360,0,zoom);c.translate(-camX,-camY)
 c.drawImage(plate(place,light),0,0,1280,720)
 if(place!=='shop'){
 for(let i=0;i<4;i++){let x=(375+143*i+t*32)%1480-90,y=83+21*i+35*cos(t*.54+i)
 G(x,y,0,.66+.07*i);let k=sin(t*5+i)*10;L(-20,k,0,2,'#363957b0',3);L(0,2,20,k,'#363957b0',3);U()}
 for(let i=0;i<29;i++){let x=31+(i*186.3)%1240,y=392+(i*19.3)%82;L(x,y,x+8+7*sin(t*2+i),y,'#fffbd97e',2)}
 }
 if(N==10&&s>=2&&s<=5||N==1&&s==3||N==7&&s==6){
 let z=N==10?[0,0,.29,.58,.92,1.1][s]:.53
 boat(593+sin(tt*.1)*86,422,z,t,N==10&&!(s==4&&j>=6))
 }
 if(N==10&&s==7&&j>=8){G(623,415,.2*sin(t));P('M-80 0Q-16 -60 64 -8L105 -55Q134 -83 155 -60L112 -35Q70 5 -80 0','#526184',ink,4);U()}
 if(n==8)umbrella(t,l,u)
 const down=phase!==3&&((n==2||n==3||n==7||n==5)&&j%3!=1||demo&&n!=1)
 actor(left,A,Y,za,1,t,l,phase,down,walkA);actor(friend,B,Y,zb,-1,t,l,phase,down,walkB)
 if(n===7&&demo){
 let near=smooth((u+.55)*2)*smooth((2.2-u)*3)
 let handX=640+(s>=2&&s<7?57-222*near:-160*near),handY=595-211*near
 if(near>.3){L(A+42,449,handX,handY,ink,22);L(A+42,449,handX,handY,actors.H.fur,14);E(handX,handY,18,16,actors.H.fur,ink,4)}
 }
 if(n>=1&&n<=7&&!(N==1&&[3,5].includes(s)))props(n,t,l,u,start)
 if(n==9){
 let big=N==9&&(s==5||s==4&&j>=4||s==6)||N==10&&s==4
 let pass=N==9&&s==7?smooth((tt-6)/2):N==10&&s==6?smooth((tt-1)/2):0
 let handoff=N==9&&s==7||N==10&&s==6
 let fx=big?525:handoff?mix(627,523,pass):643
 if(N===10&&s==6)fx=mix(523,627,pass)
 let fy=big?518:handoff?550:493
 if(!(N==9&&s==7||N==10&&s==6)){
 shadow(fx,596,52);R(fx-40,576,80,22,7,'#c15a43',ink,4);L(fx,580,fx,fy,ink,8)
 }else{let from=N==9?B:A,to=N==9?A:B
 let a=actors[N==9?(pass<.5?friend:left):(pass<.5?left:friend)]
 let X=pass<.5?from:to,hand=X===B?fx+102:fx,hy=X===B?495:518
 L(X+Math.sign(fx-X)*64,461,hand,hy,ink,22);L(X+Math.sign(fx-X)*64,461,hand,hy,a.fur,14);E(hand,hy,18,16,a.fur,ink,4)}
 flag(fx,fy,big?1.06:handoff?.47:N==9&&(s==0&&j<6||s==2)?.32:.64,t,!big)
 }
 if(n===3&&s==7&&j>=4){G(143,38,0,.48);pin(t,t*4,254);U()}
 if(n===2&&s==5&&j>=5){E(859,603,68,38,'#78617a',ink,4);E(845,586,39,14,'#bb9b9a')}
 if(N==10&&s==4&&j>=4&&j<6)stars(640,265,t,17,172)
 if(light==2)for(let i=0;i<26;i++){let x=640+622*sin(i*19.2+t*.07),y=340+270*cos(i*3.38+.3*t);E(x,y,3,3,'#ffe579b5')}
 U()
 inserts(t,l)
 if(t>=opening+6&&t<opening+6.42||t>opening-.32&&t<opening){c.globalAlpha=t<opening?smooth(1-(opening-t)/.32):1-smooth((t-opening-6)/.42);R(0,0,1280,720,0,cream);c.globalAlpha=1}
}
async function main(){
 await Promise.all([...new Set(['M',...lines.map(l=>l.w)])].map(rig))
 if(process.argv[3]=='sheet'){
 let sheet=createCanvas(1280,720),v=sheet.getContext('2d')
 let times=[.94,opening+3,...Array.from({length:8},(_,s)=>{
 let a=lines.filter(l=>l.s==s),k=a.find(l=>l.event)||a[2];return k.event?k.end+.87:k.t+.44
 }),...lines.filter(l=>l.j==3).slice(0,5).map(l=>l.t+.5),end+2]
 times.forEach((t,i)=>{scene(t);v.drawImage(film,i%4*320,Math.floor(i/4)*180,320,180)})
 fs.writeFileSync(folder+'sheet.jpg',sheet.toBuffer('image/jpeg',90))
 return
 }
 if(process.argv[3]=='still'){scene(+process.argv[4]);fs.writeFileSync(folder+'still.jpg',film.toBuffer('image/jpeg',92));return}
 let pick=lines.find(l=>l.s==1&&l.j==0);scene(pick.t+.46)
 text(title,640,688,75,1180,cream)
 fs.writeFileSync(out+'poster.jpg',film.toBuffer('image/jpeg',96))
 let args=['-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgba','-s','1920x1080','-framerate','24','-i','-','-i',folder+'mix.wav','-i',out+'captions.en.srt','-map','0:v','-map','1:a','-map','2:s','-c:v','libx264','-preset','veryfast','-threads','3','-crf','16','-pix_fmt','yuv420p','-vf','scale=out_color_matrix=bt709:flags=fast_bilinear','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:a','aac','-b:a','192k','-ar','48000','-af','loudnorm=I=-16:LRA=11:TP=-1.8','-c:s','mov_text','-metadata:s:s:0','language=eng','-disposition:s:0','0','-metadata','title='+title,'-movflags','+faststart',out+'output.mp4']
 let ff=spawn('ffmpeg',args,{stdio:['pipe','inherit','inherit']})
 let done=once(ff,'exit'),begin=Date.now()
 for(let i=0;i<total*24;i++){
 scene(i/24)
 if(!ff.stdin.write(film.data()))await once(ff.stdin,'drain')
 if(i%480==0)console.log(id,i/24,total,Math.round((Date.now()-begin)/1000))
 }
 ff.stdin.end();let [code]=await done;if(code)throw Error('ffmpeg '+code)
}
if(process.argv[3]==='cover'){require('./thumbnail.cjs')({N,id,film,c,actors,rig,layer,plate,G,U,L,P,E,R,ink,red,gold,cream,blue,green,grad,halo,stars,boat,tower,flower,shadow,flag,pin,shell,cup,chime,props,umbrella,fs,out}).catch(e=>{console.error(e);process.exit(1)})}else if(require.main===module)main().catch(e=>{console.error(e);process.exit(1)})

// Story-specific views: close details, memories, and the band seen from the ferry.
function inserts(t,l){
 const {s,j}=l,d=t-l.t,k=s*10+j
 if(details(t,l)||lastViews(t,l))return
 if(N===1&&[30,32,51,55].includes(k)||N===10&&[14,15,16].includes(k)){
  c.drawImage(plate('pier',2),0,0,1280,720)
  for(let i=0;i<8;i++)halo(i*177,334,95,'#ffcf6a7d')
  G(315+112*cl(d/5),400+8*sin(t*2),.025*sin(t*2),1.5)
  actor('H',0,68,.77,1,t,{...l,w:'-'},0,false)
  L(-167,14,171,14,ink,18);L(-167,14,171,14,cream,10)
  for(let j of [-135,-38,58,146])L(j,18,j,128,ink,9)
  P('M-220 91H249L166 231H-204Z',red,ink,6);L(-202,125,214,125,cream,13);U()
  R(0,0,1280,720,0,'#ffbc802e')
  return
 }
 if(N===2&&[21,22,23,24,25,26,27,70,72,73].includes(k)){
  R(0,0,1280,720,0,grad(0,720,'#ffedb7','#f4b375'))
  for(let i=0;i<180;i++)E(640+630*sin(i*751),360+356*cos(i*39),i%4+2,i%3+1,'#ae613640')
  G(640-34*d,360,.15)
  if(s==7){
   R(-302,-247,604,494,14,cream,'#b67c5a',6);boat(0,33,1.55,0)
   P('M-290 137L292 -27L296 -12L-290 152Z','#b8734445')
   if(j>0)stars(106,57,t,9,74)
  }else{
   for(let i=0;i<5;i++){
    E(i*244-480,-176+53*cos(PI*i),66,47,'#bc774b','#f3d798',7)
    let u=i*208-486,v=46+49*cos(i*PI)
    E(u,v,32,26,'#be7042');for(let m=-1;m<=1;m++)E(u+40,v+m*29,12,11,'#be7042')
   }
   for(let i=0;i<29;i++)for(let m of [-1,1])E(-574+i*43,230+m*22+sin(i*1.3)*6,5,11,'#b06e3f',null,0,m*.63)
   if(j>4)stars(-276+cl(d/3)*670,218,t,7,78)
  }U();return
 }
 if(N===10&&s===3&&j===1||N===10&&s===4&&j===4){
  c.drawImage(plate('pier',1),0,0,1280,720)
  let order='ORTPZHKGBES'
  for(let i=0;i<11;i++){
   let row=i<6,h=row?i:i-6,x=(row?122:219)+h*206
   actor(order[i],x,row?475:658,row?.81:.94,x<640?1:-1,t,{...l,w:j===4?'H':l.w},3,false)
  }
  for(let i=0;i<73;i++){G((i*71+t*21)%1240,((i*53+t*71)%740)-30,t*4+i);R(-4,-10,8,20,2,[red,gold,'#67eee4',cream][i%4]);U()}
  return
 }
 if(N===10&&s===4&&[1,2,6,7].includes(j)){
  c.drawImage(plate('pier',1),0,0,1280,720)
  boat(619+sin(t)*55,514,2.8,t,j<6)
  if(j<6)stars(590+sin(t)*55,437,t,8,76)
  return
 }
 if(N===10&&s===7&&j>=8){
  c.drawImage(plate('pier',2),0,0,1280,720)
  G(640,360,0,1.9);c.translate(-640,-408)
  let v=(t-lines.find(a=>a.s===7&&a.j===8).t)
  G(430+v*27,429,0,.86)
  E(0,0,173,11,'#ffdc957a')
  P('M-164 0Q-95 -109 37 -34Q76 -12 145 -30L125 0Z','#424b70',ink,5)
  G(110,-4,-.38*smooth(v-2)+.18*sin(3*t));P('M0 0Q52 -26 37 -92Q-8 -69 -38 -134Q28 -136 48 -107Q63 -149 127 -143Q113 -79 63 -89L49 0Z','#424b70',ink,5);U()
  E(-117,-16,5,6,cream);P('M-81 -51Q-96 -110 -70 -131M-76 -76Q-62 -134 -23 -111',null,'#b1f0e6',5)
  U();U();return
 }
 if(N===8&&s===4&&[1,2,3,5].includes(j)){
  c.drawImage(plate('yard',1),0,0,1280,720)
  G(640+21*sin(t*1.08),230+6*sin(t*2),.024*sin(t*1.2),1.63+.08*sin(t*.82))
  for(let i=-6;i<=6;i++){R(i*94-47,-228,94,222,41,i%2?cream:red,ink,4)}
  let tm=lines.find(a=>a.s===4&&a.j===5).end+.18
  let scale=.60+.66*smooth((t-tm+12)/4.1)+.065*sin(t*8)
  if(t<tm+.53){
   if(t<tm-9.6)E(25+195*(1-smooth((t-tm+14)/4.4)),15,31,25,'#9de4f9',blue)
   G(0,5+258*cl((t-tm)/.51)**2,0,scale)
   P('M0 -11C-9 23 -74 78 0 90C74 78 9 23 0 -11Z','#77d2ec',blue,4)
   E(-13,56,7,13,cream);U()
  }else if(t<tm+1)stars(0,309,t,8,(t-tm-.5)*220)
  U();return
 }
 if(N===9&&[10,11,12].includes(k)||N===10&&[60,61,62].includes(k)){
  c.drawImage(plate('cove',1),0,0,1280,720)
  flag(176,993,4.15,t,true);stars(600,390,t,8,81)
 }
}
function details(t,l){
 const {s,j}=l,d=t-l.t,k=s*10+j
 function back(place=l.place){c.drawImage(plate(place,s>5?1:0),0,0,1280,720)}
 if(N===3&&[30,31,52,53].includes(k)){
  let ms=t-lines.find(a=>a.s===s&&a.event).end
  if(ms<-.62||ms>3.28)return false
  back();R(0,0,1280,720,0,'#31234a5a');L(0,579,1280,579,ink,18)
  let p=s===3?cl((t-lines.find(a=>a.event==='bump'&&a.s===3).end)/2.36):smooth((t-lines.find(a=>a.event==='roll').end)/2.2)
  let angle=p*(s===3?PI*1.5:5.5),x=234+p*805,y=421-(s===3?155*(abs(sin(angle))+abs(cos(angle))-1):0)
  for(let i=0;i<22;i++)L(43+i*58,421,73+i*58,421,cream,5)
  G(x,y,angle)
  if(s===3)R(-155,-155,310,310,6,'#a24f39',ink,10)
  else{E(0,0,144,144,null,ink,44);E(0,0,144,144,null,red,29);L(-140,0,140,0,ink,25);L(0,-140,0,140,ink,25)}
  E(0,0,33,33,gold,ink,6);E(-7,-10,9,8,cream);U()
  stars(x,y,t,7,64);return true
 }
 if(N===4&&[12,13,14,15,17].includes(k)){
  back();P('M-28 102Q640 338 1308 102',null,ink,10)
  for(let i=0;i<5;i++){
   let x=141+i*240,y=220-.000267*(x-640)**2
   G(x,y,-.18-.39*sin(t*4+i*.55),1.5)
   if(i==2)R(-118,-2,236,204,6,cream,ink,5)
   else{P('M-42 0H40V102H76Q133 152 70 172H-2Q-43 168 -42 129Z',[red,gold,cream,blue,'#b481d6'][i],ink,5)
   L(-36,22,34,22,cream,10);flower(0,78,13,cream)}
   R(-12,-22,24,40,4,'#dd8c4f',ink,4);U()
  }return true
 }
 if(N===4&&[51,52,53,54,55].includes(k)){
  back();let e=lines.find(a=>a.event==='wind').end
  G(640,326,0,2.05);c.translate(-640,-326);pin(t,(t-e)*1.18+max(0,t-e)*5.3,326);U()
  for(let i=0;i<7;i++){let x=(t*425+i*367)%1740-240;L(x,77+i*91,x+115,68+i*91,'#fffbea9a',5)}
  return true
 }
 if(N==5&&[11,13,32,33].includes(k)){
  back();let e=l.t,run=l.dur
  if(s===3){e=lines.find(a=>a.event==='tick').end+.18;run=3.36}
  let p=smooth((t-e)/run)
  for(let i of [-1,1]){let u=640+i*394;R(u-21,383,42,211,13,i<0?blue:red,ink,6);E(u,383,32,32,i<0?'#51beff':'#ff7057',ink,5)}
  let x=219+871*p
  for(let i=0;i<5;i++){let u=x-195-70*sin(t*14+i*17);L(u,350+i*51,u+58,350+i*51,cream,6)}
  actor('Z',x,637,1.47,1,t,l,0,false,sin(PI*p)**.5)
  return true
 }
 if(N===6&&[25,30,32,34,36,40,41,42].includes(k)){
  back(k>=30&&k<=34?'beach':'cliff')
  if(k===34){
   G(699,265+sin(t*3)*23,.12,2);E(0,0,60,33,cream,ink);E(34,-29,27,26,cream,ink);P('M54 -33L99 -14H54Z',gold,ink);E(40,-31,6,6,ink);P('M12 0Q-49 -62 -124 -44Q-76 -10 -15 14Z','#97b1c5',ink);U()
  }else if(s===4){
   let p=(t-lines.find(a=>a.s==4).t)%2.4/2.4
   R(983,121,117,440,15,'#c57654',ink,7)
   E(149+768*(1-abs(2*p-1)),446-161*sin(2*PI*p)**2,64,64,red,ink,6)
  }else{
   for(let i=0;i<5;i++){let p=(t*.62+i*.2)%1;G(0,0);c.globalAlpha=1-p;E(644,343,46+p*498,27+p*275,null,cream,7);U()}
  }
  return true
 }
 if(N===7&&[20,21,22,25,40,41,42,43,76].includes(k)){
  back();shadow(640,614,398)
  if(s===4&&j<2){for(let i=0;i<14;i++){let a=i*tau/14;let p=(t*1.5+i*.37)%1;E(640+350*p*cos(a),415-990*p*(1-p),11,18,'#99edef',blue)}E(640,528,418,57,'#62c3d1',ink,8)}
  shell(430,581,2.24,-.25+.04*sin(t*2));cup(812,590,2.11)
  if(s===2&&j===5||s===4)stars(796,366,t,11,154)
  return true
 }
 return false
}
function lastViews(t,l){
 const {s,j}=l,d=t-l.t,k=10*s+j
 if(N===8&&[32,33,34,35].includes(k)){
  c.drawImage(plate('yard',1),0,0,1280,720)
  let a=lines.find(z=>z.s===3&&z.j===3).end+.18,u=t-a
  G(640,360,0,1.75);c.translate(-467,-261)
  actor('H',298,603,1.29,1,t,l,0,false)
  G(642+328*smooth((t-lines.find(z=>z.s===3&&z.j===2).t)/1.05),195);P('M-240 0Q0 -281 240 0Q150 -42 90 0Q0 -35 -90 0Q-161 -35 -240 0Z',red,ink,6);U()
  if(u<.52)E(420,62+205*cl(u/.51)**2,8,13,'#89eaff',blue)
  else if(u<1.22)stars(420,259,t,9,(u-.5)*128)
  U();return true
 }
 if(N===8&&s===5&&j===5){
  let u=t-l.end-.18
  c.drawImage(plate('pier',1),0,0,1280,720)
  cup(440,588,1.76);G(754,150,0,.83);c.translate(-640,-165);umbrella(t,{s:5,j:4,event:''},-1);U()
  if(u>=0&&u<2.7){
   let i=Math.floor(u/.54),q=cl((u-i*.54)/.51),x=i%2?440:757
   E(x,(i%2?430:40)*q*q,14,20,'#9fe8fa',blue,4)
   if(q>.83)stars(x,i%2?430:50,t,9,59)
  }return true
 }
 if(N===9&&s===3&&(j===1||j===2||j===3)){
  c.drawImage(plate('hill',0),0,0,1280,720)
  let p=smooth((t-lines.find(a=>a.s===3&&a.j===2).t)/2.5)
  G(257+25*sin(t*1.7),687+10*sin(3*t),-.054+.04*cos(t*2),1.81-.97*p)
  P('M-96 79L-104 -154Q-99 -202 -56 -183L-56 -307C-56 -378 51 -378 51 -308L51 -186Q129 -213 130 -121L117 79Z','#c5addb','#553d63',6)
  P('M-97 -148H-35Q-3 -116 -39 -86L-95 -90M-36 -87Q-6 -63 -36 -31H-94M51 -183Q35 -112 62 -92',null,'#553d63',5);U()
  return true
 }
 if(N===10&&s===5&&j>=6){
  c.drawImage(plate('pier',1),0,0,1280,720)
  let p=smooth((t-lines.find(a=>a.s===5&&a.j===6).t+.35)/1.6)
  actor('H',212,563,1,1,t,l,0,false)
  actor('Z',302+p*170,645,1.27,1,t,l,0,false,1-p)
  actor('M',913-p*77,632,1.14,-1,t,l,0,false)
  return true
 }
 if(N===10&&s===7&&j<=5){
  c.drawImage(plate('pier',2),0,0,1280,720)
  let a=lines.find(z=>z.s===7&&z.j===3).end
  let v=smooth((t-a)/4.8),z=1.12+.17*v
  G(640,360,0,z);c.translate(-640,-360)
  if(t<a+3.48) {G(640,8,0,.72);c.translate(-640,0);chime(t,t-a-.18);U()}
  actor('H',394+76*v,604,1.22,1,t,l,0,false,v*(1-v)*2)
  actor('M',886-84*v,607,1.08,-1,t,l,0,false,v*(1-v)*2)
  if(v>.56)stars(637,266,t,8,47)
  U();return true
 }
 return false
}
