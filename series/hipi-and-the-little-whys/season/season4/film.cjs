const {createCanvas,loadImage,GlobalFonts,Path2D}=require('@napi-rs/canvas')
const fs=require('fs'),{spawn}=require('child_process'),{once}=require('events'),part=require('./parts.cjs')
const id=process.argv[2],N=+id,folder='work/'+id+'/',out='../../output/season-4/ep'+id+'/',edit=require('./'+folder+'edit.json'),{lines,title,total,opening,end}=edit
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

 let pic=createCanvas(1920,1080);c=pic.getContext('2d');c.scale(1.5,1.5);c.lineJoin=c.lineCap='round';seed=N*235+place.length*198
 let dusk=light===1,night=light===2,wood=place==='pier'||place==='shop',sandy=['beach','cove','cliff'].includes(place)
 let x=place==='pier'?1035:place==='hill'?240:place==='beach'?340:960
 R(0,0,1280,720,0,night?grad(0,440,'#252654','#714983','#f9967b'):dusk?grad(0,430,'#787bbc','#ffaca0','#ffe09b'):grad(0,440,'#439fc4','#81d8da','#fff3c9'))
 if(night)for(let i=0;i<180;i++)E(rand()*1280,rand()*350,1.5,1.5,'#fff6dfb0')
 let sx=place==='hill'?928:342,sy=night?127:dusk?294:114
 if(N!==4)halo(sx,sy,246,'#ffeb988c');if(N!==4)E(sx,sy,dusk?73:54,dusk?73:54,'#fff4c8')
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
 setDressing(place);let g=c.createRadialGradient(640,381,320,640,381,762);g.addColorStop(0,'#14102e00');g.addColorStop(1,'#14102e47');R(0,0,1280,720,0,g)
 c=ctx;return plates[k]=pic
}
const names={D:'hipi',A:'hipi',H:'hipi',B:'buddy',K:'kitty',R:'rocky',P:'poppy',Z:'ziggy',E:'ellie',T:'ricky',G:'gina',S:'spike',O:'ollie',M:'mimi'},actors={}
async function rig(w){
 let a=actors[w]=part(names[w])
 if('AD'.includes(w)){
 let col=w==='D'?'#36618e':'#a34877'
 a.body=a.body.replaceAll(a.shirt,col).replaceAll('#862f39','#46264e');a.shirt=col
 }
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
 let stride=t*12+local, hop=walk*(7-7*cos(stride*2))+skip*(sp?16:6)
 let bend=down? .48+.52*lift:0
 shadow(x,y,85*z);G(x,y-hop,0,dir*z,z)
 for(let i of [-1,1]){
 let v=i*walk*sin(stride),up=max(0,i*walk*cos(stride)),foot=i*27+22*v,h=-13-23*up+hop*(up<.04&&walk>.3?1:0)
 let knee=28*i+v*10+up*15,leg=28*i
 L(leg,-65,knee,-35,b,19);L(knee,-35,foot,h,b,18)
 L(leg,-65,knee,-35,f,12);L(knee,-35,foot,h,f,11)
 G(foot,h,.32*v)
 R(-10,-19,20,18,5,cream,b,2);L(-9,-14,8,-14,blue,3)
 P('M-18 7L-18 -6Q-17 -13 -8 -9Q1 -5 8 -13L21 -6Q35 -5 34 8Q32 14 -13 12Z',w=='H'?'#226c9a':'#be5034',ink,3)
 P('M-18 4Q2 8 34 4L34 10Q29 15 -15 12Z',cream,ink,2.6)
 P('M18 4Q19 -5 25 -5Q33 -3 34 4Z',cream)
 L(6,-8,12,-4,cream,2.6);L(1,-5,7,-1,cream,2.6);U()
 }
 G(0,-48+2*wave-2*lift+10*bend,.018*wave+.031*lift+walk*.125+.12*bend,1+.042*skip,1-.052*skip+.009*wave-.045*bend);c.translate(-110,-272)
 G(67,251,sin(t*(w=='B'?9:4)+local)*(w=='B'?.39:.16));c.translate(-67,-251);layer(a,'tail');U()
 function arm(i){
 // Both sleeve and forearm rotate about this shoulder. The cuff masks the arm root.
 let holding=N==1&&w==='B'&&l.s===0&&l.j===9&&i>0
 let reach=lift*(i>0?1:exc?.82:.26),swing=i*walk*sin(stride)*.84
 let ang=1.15-reach*(question?1.17:.88)-.07*wave+swing+.28*bend
 if(sp&&/quick|left!|ready|stand back|look up/i.test(l.text))ang-=reach*(.65+.16*sin(d*11))
 if(holding)ang=.23+.12*wave
 let elbow=ang-.35*reach-.68*walk+.14*wave
 G(110+46*i,185,0,i,1)
 let ex=39*cos(ang),ey=39*sin(ang),X=ex+34*cos(elbow),Y=ey+34*sin(elbow)
 c.beginPath();c.moveTo(6*cos(ang),6*sin(ang));c.lineTo(ex,ey);c.lineTo(X,Y);paint(null,b,22);paint(null,f,15)
 G(0,0,ang)
 P('M-9 -15Q4 -23 27 -16L27 16Q10 19 -8 13',a.shirt,w=='H'?'#862f39':w=='B'?'#174761':b,3.6)
 L(21,-14,21,14,w=='H'?'#ffaca1':'#ffffff9c',3)
 U()
 if(holding){G(X+18,Y-22,.55+.12*wave);E(0,-6,13,25,green,ink,2.8);L(0,16,0,-24,cream,2);U()}
 if(N>=7&&i===1){let tip=c.getTransform().transformPoint({x:X,y:Y});hands[w]=worldInverse.transformPoint(tip)}
 G(X,Y,elbow);P('M-6 -10Q-4 -19 4 -17Q9 -16 8 -11Q21 -14 18 -5Q25 0 18 5Q19 13 7 12Q-3 14 -9 7',f,b,3.4)
 P('M9 -7Q12 -4 17 -5M11 3L17 5',null,b,1.8);U();U()
 }
 arm(1);layer(a,'body')
 P('M57 242Q99 250 168 241',null,'#fff7dc6b',2)
 if(w==='H'){G(110,214,.08,.72);P('M-19 0H19L10 12H-10Z',cream);P('M-1 -22V-3H-16Z',gold);P('M2 -17V-3H12Z',cream);U()}
 else {G(116,213,-.12);E(0,4,10,7,cream);for(let k=-1;k<=1;k++)E(k*9,-6+abs(k)*3,3,4,cream);U()}
 arm(-1)
 let tilt=question?-.094:worry?.078:exc?-.055:.032
 G(116,163+wave*1.9+beat*2,tilt*lift+.018*sin(t*2+local)+.044*beat+(down?.09:0)+(active?.016*sin(d*10):0))
 c.translate(-116,-163)
 G(80,77,sin(t*3+local)*.024+skip*.11);c.translate(-80,-77);layer(a,'ears');U()
 layer(a,'base');layer(a,'face')
 let blink=max(0,1-abs(((t+local)%3.68)-1.8)*11)
 if(/ha!|laugh/i.test(l.text)&&sp&&d<.34)blink=1
 for(let i=0;i<2;i++){
 let [u,v]=a.eyes[i],q=i?1:-1,wide=1+.13*lift+.11*skip
 G(u,v,0,1,wide)
 G(0,-21-lift*(question&&i==1?9:4)+2*wave,q*(worry?.42:question?.2:.04));P('M-9 1Q-2 -5 9 0',null,b,3.7);U()
 if(blink>.79)P('M-11 0Q0 -8 11 0',null,b,4)
 else {G(0,0,0,1,1-blink);E(0,0,14,16,'#fffdf7',b,1.45)
 let pu=(phase==3?0:down?2.8:3.8)+sin(local+l.j*19)*1.2,pv=down?4.5:question&&sp?-2:1
 E(pu,pv,8.6,10,'#563849');E(pu+.3,pv,6.9,8.8,'#271d30')
 E(pu+2.6*dir,pv-4,3.35,3.5,'#fff');E(pu-3*dir,pv+3,1.5,1.5,'#ffebcf');U()}
 U()
 }
 if(w=='D'){for(let [u,v] of a.eyes)E(u,v,21,23,null,ink,3);L(113,62,115,61,ink,4)}
 if(w=='A'){flower(67,38,15,red);E(47,142,7,7,gold,ink)}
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
function scene(t){
 c=ctx;c.setTransform(1.5,0,0,1.5,0,0);c.lineCap=c.lineJoin='round'
 const intro=t>=opening&&t<opening+6,final=t>=end
 let index=lines.findLastIndex(k=>k.t<=t+.085),l=lines[max(0,index)],{s,j,w,place,event:ev}=l,u=t-l.end-.18
 const start=lines.find(k=>k.s==s).t,tt=t-start,light=0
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
 if(h>1.1)text(final?'Hipi and the Little Whys    •    Season 4':'SEASON FOUR    •    EPISODE '+Number(id),640,535,30,1050,gold)
 stars(303,211,t,5,86);stars(970,228,t,5,96)
 if(final&&h>5.8)R(0,0,1280,720,0,'rgba(23,20,49,'+smooth((h-5.8)/1.4)+')')
 return
 }
 if(N>1)return direct(t,l,u,tt)
 let D=t-l.t,p=smooth(D/l.dur),key=s*100+j, 
 run=[8,10,300,301,302,303,306,307].includes(key),close=[3,4,5,103,104,107,108,201,205,206,208,304,305,309,400,402,404,405,504,506,507,508,600,602,605,607,610,702,707,709].includes(key)
 let demo=ev&&u>-.13 && ev!='run',focus=close||demo
 let wide=[0,2,6,100,106,110,200,204,207,210,308,310,403,407,500,501,505,509,510,601,606,609,700,703,708,710].includes(key)
 if(key===2&&u<-.1)focus=false
 if(close&&!demo&&[4,103,201,400,405,506,602,605,607,707,709].includes(key)&&D<1.65)focus=false
 if(key===2&&u<-.1)wide=false
 let phase=run?4:focus?2:wide?0:1
 if(phase===2&&!demo&&l.dur>1.7&&D<1.25)phase=0
 let A=339,B=936,Y=612,za=1.36,zb=1.32
 let entry=cl(tt/1.28),wa=0,wb=0
 if([1,2,5,7].includes(s)&&entry<1){wa=sin(PI*entry);A-=138*(1-smooth(entry))}
 if(run){
 const chase=s===3&&j<=3?(j+p)/4:p
 A=204+110*chase;B=566+138*chase;wa=wb=1
 if(key===302){B+=64*sin(p*PI)}
 }
 if(key===9){B=912-98*sin(PI*p);wb=.5*sin(PI*p)}
 if(s===5||s===6){A+=54;B-=54}
 let zoom=1.035+.046*sin(tt*.46)**2,ax=640,ay=360
 let [px,py]=target(s,j,p,u,t)
 if(phase===1){
 let left=w=='H',front=j===5||j===9
 zoom=(front?1.9:1.55+.12*((s+j)%3))+.065*p
 ax=(left?A:B)+(left?1:-1)*(front?48:105);ay=337-22*p
 }else if(phase===2){
 zoom=(demo?1.87:2.18)+.1*p;ax=px;ay=py-20
 }else if(phase===4){zoom=1.08+.08*p;ax=627+38*sin(tt*.7);ay=397}
 if(phase===2&&!demo&&l.dur>3.5&&D>2.3){zoom=1.09;ax=640;ay=378}
 if(key==9){zoom=1.64;ax=B-104;ay=347}
 if(key==710){zoom=1.55+.26*p;ax=B-68;ay=330}
 const wrap=(x,z)=>max(z/zoom,min(2*z-z/zoom,x))
 ax=wrap(ax,640);ay=wrap(ay,360)
 G(640,360,0,zoom);c.translate(-ax,-ay)
 let bg=['school','hill','race','fork','pier','beach','pier','school'][s]
 c.drawImage(plate(bg,0),0,0,1280,720)
 if(bg!=='school'){
 for(let i=0;i<3;i++){let x=(300+142*i+t*30)%1480-90,y=90+30*i+33*cos(t*.54+i);G(x,y,0,.72);let k=sin(t*5+i)*9;L(-19,k,0,1,'#394670bd',3);L(0,1,19,k,'#394670bd',3);U()}
 for(let i=0;i<23;i++){let x=31+(i*186.3)%1240,y=392+(i*19.3)%82;L(x,y,x+8+7*sin(t*2+i),y,'#fffbd97e',2)}
 if(s==4||s==6)boat(155+tt*18,430,.38,t)
 }
 if(run){
 for(let k=0;k<9;k++){
 let x=(k*183+1647-(t*276)%1647)%1647-140
 G(x,504,0,.52);E(0,0,80,39,'#28725c');E(-16,-18,47,35,'#75b84e');flower(7,-23,11,cream);U()
 }}
 let down=focus||[6,100,200,207,400,500,601,606,700,708].includes(key)
 actor('H',A,Y,za,1,t,l,phase,down,wa)
 actor('B',B,Y,zb,run?1:-1,t,l,phase,down,wb)
 things(s,j,p,u,t,px,py,run,B)
 if(run)for(let k=0;k<8;k++){
 let x=(k*217+1736-(t*760)%1736)%1736-192
 E(x,695+10*sin(k),22,52,'#327551',null,0,.5);flower(x-12,665,11,k%2?gold:cream)}
 U()
 if(t>=opening+6&&t<opening+6.42||t>opening-.32&&t<opening){c.globalAlpha=t<opening?smooth(1-(opening-t)/.32):1-smooth((t-opening-6)/.42);R(0,0,1280,720,0,cream);c.globalAlpha=1}
}
async function main(){
 await Promise.all([...new Set(['M',...lines.map(l=>l.w)])].map(rig))
 if(process.argv[3]==='strip'){
 let pic=createCanvas(1440,1080),g=pic.getContext('2d')
 const samples=[[0,9,.6],[1,7,.6],[2,6,1.7],[3,1,.4],[3,5,.6],[3,9,.7],[4,2,1.7],[5,8,.7],[6,2,.5],[6,7,.8],[7,2,.6],[7,10,.8]]
 samples.forEach(([s,j,p],i)=>{let l=lines.find(a=>a.s==s&&a.j==j)||lines.filter(a=>a.s==s).at(-1);scene(l.t+l.dur*p);g.drawImage(film,480*(i%3),270*Math.floor(i/3),480,270)})
 fs.writeFileSync(folder+'action.jpg',pic.toBuffer('image/jpeg',94));return
 }
 if(process.argv[3]==='sheet'){
 let sheet=createCanvas(1280,720),v=sheet.getContext('2d')
 let times=[.94,opening+3,...Array.from({length:8},(_,s)=>{
 let a=lines.filter(l=>l.s==s),k=a.find(l=>l.event)||a[2];return k.event?k.end+.87:k.t+.44
 }),...lines.filter(l=>l.j==3).slice(0,5).map(l=>l.t+.5),end+2]
 times.forEach((t,i)=>{scene(t);v.drawImage(film,i%4*320,Math.floor(i/4)*180,320,180)})
 fs.writeFileSync(folder+'sheet.jpg',sheet.toBuffer('image/jpeg',90))
 return
 }
 if(process.argv[3]=='still'){scene(+process.argv[4]);fs.writeFileSync(folder+'still.jpg',film.toBuffer('image/jpeg',92));return}
 let pick=N==1?lines[8]:lines.find(l=>l.s==stories[N].poster&&l.j==0);scene(pick.t+.56)
 text(title,640,688,75,1180,cream)
 fs.writeFileSync(out+'poster.jpg',film.toBuffer('image/jpeg',96))
 if(process.argv[3]==="poster")return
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
function tree(x,y,z){
 G(x,y,0,z);E(0,0,166,18,'#183b5338')
 P('M-51 0Q-4 -49 -35 -195L-129 -288L-18 -231L9 -377L26 -212L116 -295L29 -162Q19 -22 61 0Z',grad(-310,0,'#653d40','#b06440','#744145'),'#663447',5)
 P('M-23 -12Q6 -102 -15 -184M28 -192L62 -237',null,'#e4995b',6)
 for(let k=0;k<16;k++){let X=147*cos(k*2.4)*Math.sqrt(k/16),Y=-339+101*sin(k*2.4)*Math.sqrt(k/16)
 E(X,Y,104,92,grad(Y-85,Y+90,'#acd959','#4b9f54','#1f6760'))
 for(let m=0;m<16;m++){let a=rand()*6.28;E(X+cos(a)*rand()*91,Y+sin(a)*rand()*76,6,14,m%2?'#d4ed7866':'#34795866',null,0,a)}
 }
 for(let k=0;k<11;k++){let X=rand()*358-179,Y=-417+rand()*183;E(X,Y,11,12,red);E(X-4,Y-4,3,3,cream);E(X+6,Y-13,5,9,green,null,0,.83)}
 U()
}
function setDressing(place){
 if(N>1)furniture(place)
 if(place==='school'){
 R(0,264,1280,249,0,grad(261,515,'#fff6bc','#f8bc73'))
 for(let x=26;x<1280;x+=158){
 R(x,314,98,128,37,'#a96557');R(x+6,319,86,116,33,grad(320,445,'#5b9dbf','#d4f2df'),cream,6)
 L(x+48,320,x+48,433,cream,5);L(x+6,369,x+92,369,cream,5)
 R(x-8,433,115,16,6,'#b6553c')
 }
 R(-20,213,1320,73,21,'#ba5140')
 for(let x=0;x<1340;x+=49)R(x,211,49,78,19,grad(211,290,'#e4714e','#c44b39'),'#a9453f',3)
 R(488,152,304,357,6,'#ffe4a5','#ac634e',6)
 P('M450 184L641 32L830 184Z',cream,'#ad493c',14)
 E(640,126,40,40,cream,blue,7);L(640,126,640,102,ink,6);L(640,126,659,126,ink,6)
 text('SCHOOL',640,246,48,242,cream,blue)
 R(538,277,204,230,49,'#844937',ink,6);R(547,285,186,218,44,blue,cream,4)
 L(640,285,640,504,ink,4)
 for(let k of [-1,1]){E(640+k*45,352,31,31,'#aae0df',cream,5);E(640+k*16,431,7,7,gold)}
 R(497,494,286,19,5,cream,'#ac7764');R(472,510,336,18,5,'#e8ba90','#ac7764')
 tree(60,543,1.17);tree(1224,541,1.26)
 }
 if(place==='race'||place==='hill'||place==='fork'){
 P('M-30 434Q306 352 672 442T1330 373V569H-30Z',grad(402,569,'#a7d858','#5b9e54'))
 for(let x=-21;x<1350;x+=87){
 let y=474+25*sin(x/186)
 R(x,y-72,20,104,8,'#ffefc0','#bd8751',3)
 for(let k of [0,35])L(x,y-k,x+87,474+25*sin((x+87)/186)-k,'#ffeac3',12)
 }
 if(place==='fork'){tree(1121,510,1.01);L(640,498,640,225,'#854737',20);P('M532 234H708L762 272L708 307H532Z',blue,cream,6);text('PIER',631,285,39,138)}
 if(place==='hill')tree(110,527,1.14)
 if(place==='race'){tree(1233,521,1.12);for(let i=0;i<16;i++)flower(80+i*74,499+18*cos(i),9,cream)}
 P('M-20 494L1300 561V690L-20 628Z',grad(490,666,'#f7d68e','#e9a968'))
 for(let i=0;i<235;i++){let X=rand()*1280;E(X,508+rand()*104+X*.051,2+rand()*7,1+rand()*2,i%2?'#c7825655':'#fff2b477')}
 }
 if(place==='beach'){
 for(let k of [174,1122]){
 L(k,544,k,312,'#a65a4a',10)
 G(k,314,0,.84);for(let i=-3;i<3;i++){let y=18*i*i;P('M0 -76L'+(i*63)+' 0q32 31 63 0Z',i%2?cream:red,'#994751',2)}U()
 R(k-78,511,161,22,6,blue,ink,3)
 }}
 if(place==='pier'){
 for(let k of [82,1190]){
 G(k,578);R(-75,-115,144,126,6,'#ce8751','#643b34',5)
 for(let u=-60;u<70;u+=29)L(u,-110,u,6,'#985336',3)
 L(-69,-103,61,4,'#ffc57b',18)
 E(0,-106,57,57,null,cream,25)
 for(let i=0;i<4;i++){G(0,-106,i*PI/2);R(-14,-70,28,26,4,red);U()}U()
 }}
 halo(225,80,365,'#fff1ba51')
}
function target(s,j,p,u,t){
 let k=s*100+j
 if(k==2)return [230+930*smooth((u+.2)/2.38),568]
 if(k==108||k==206){let v=cl((u+.14)/2.31);return [(k==206?514:562)+592*v**1.55,558+29*v]}
 if(k==402)return [578+506*smooth((u+.1)/2.13),570]
 if(k==510)return [40+557*smooth((u+.13)/2.33),563]
 if(k==709)return [670+482*smooth((u+.1)/2.16),568]
 return [640,k===304||k===305?281:548]
}
function tin(x,y,r,flat=1){
 shadow(x,y+58*flat,64)
 G(x,y,0,1,flat);G(0,0,r)
 E(0,0,62,62,grad(-60,60,'#ff9a74','#f6483c','#a72139'),'#651e39',5)
 E(0,0,52,52,'#e73938',cream,4)
 E(0,0,41,41,gold,'#b02832',3)
 flower(0,0,16,cream);E(0,0,10,10,red)
 for(let i=0;i<8;i++){c.rotate(PI/4);E(0,46,3,3,cream)}
 R(-18,-66,36,13,4,blue,ink,3);U()
 P('M-48 -13Q-43 -41 -15 -47',null,'#ffffff8c',6);U()
}
function box(x,y,open=false){
 G(x,y);shadow(0,0,94);R(-84,-122,168,124,17,grad(-144,0,'#54d6ca','#197599'),ink,5)
 R(-89,open?-208:-141,178,34,10,gold,ink,5);R(-22,-118,44,27,6,cream,ink,4)
 E(0,-52,19,14,cream);for(let i=-1;i<=1;i++)E(i*17,-74+5*abs(i),6,8,cream);U()
}
function apple(x,y){
 G(x,y,.15+x/42);P('M0 -28C-63 -54 -48 44 -9 36Q0 31 10 36C48 43 59 -57 0 -28Z',red,'#782737',4);L(0,-23,6,-51,ink,6);E(16,-45,18,8,green,null,0,-.45);E(-19,-9,6,12,cream,null,0,.27);U()
}
function roll(x,y,r){
 G(x,y,r);E(0,0,47,44,'#bc6f3f',ink,4);E(0,-6,45,39,'#ffdc8a','#a35a31',3)
 P('M-43 4Q-32 -9 -19 2T8 2T40 2',null,green,8);L(-37,10,37,10,red,5)
 for(let i=-2;i<=2;i++)E(i*12,-22+3*sin(i*7),2,5,cream,null,0,i*.36);U()
}
function towel(x,y,b){
 G(x,y);shadow(0,0,160)
 R(-148,-21,296,25,12,cream,ink,4)
 for(let i=-4;i<=4;i++)R(30*i,-18,13,19,2,'#ef6552')
 for(let i of [-1,1]){
 G(i*(136-40*b),-12-34*b,0,.38+.62*b)
 R(-45,-44,91,91,26,red,ink,4);E(-6,0,39,44,cream,ink,4)
 c.beginPath();for(let k=0;k<75;k++)c.lineTo(-6+.42*k*cos(k*.22),.47*k*sin(k*.22));paint(null,red,5)
 U()}U()
}
function things(s,j,p,u,t,x,y,run,B){
 let k=s*100+j
 if(run){let xx=908+124*(s==3&&j<4?(j+p)/4:p);tin(xx,552+4*sin(t*13),t*8);for(let i=0;i<3;i++)L(xx-106-i*9,532+i*19,xx-76,532+i*19,cream,4);return}
 if(s==0){
 if(j<8){
 G(617,628);shadow(0,0,115);R(-35,-184,71,74,28,null,ink,12);R(-88,-161,176,158,36,'#db692e',ink,6);R(-76,-158,152,117,28,gold,ink,4);R(-65,-85,130,74,16,red,ink,5);star(0,-48,21)
 R(100,-121,45,121,13,blue,ink,4);R(102,-134,41,22,6,cream,ink,4);L(111,-93,111,-30,'#98e7ef',6);U()
 }
 if(j===2)tin(x,y,x/60)

 }
 if(s===1){
 for(let i=-1;i<=1;i++){L(753+34*i,618,752+34*i,552+26*i,green,5);flower(753+34*i,552+26*i,13,cream)}
 if(j<9){let b=j<7?0:j==7?p:1;tin(j===8?x:562,j===8?y:585-25*b,j===8?x/60:0,.35+.65*b)}
 }
 if(s===2){
 L(460,624,750,640,cream,8);box(674,597)
 if(j<=6)tin(j===6?x:514,j===6?y:558,j===6?x/60:0)
 if(j===5&&u>0){G(542,395,.14,smooth(u*3));text('?',0,0,85,93,gold);U()}
 if(j===8){G(588,600);stars(0,0,t,6,29);U()}
 }
 if(k>=307&&k<=410){
 let fall=k<402?0:k===402?smooth((u-.14)/1.37):1
 for(let i=0;i<3;i++){
 let b=k<309?0:k==309?smooth((p*3-i)*1.5):1
 let X=mix(526+i*107,672,b)+fall*(i-1)*108,H=615-b*i*52+fall*(i*52-110*sin(fall*PI))
 G(X,H,fall*(i-1)*2.8);R(-37,-54,74,54,6,i==2?gold:blue,ink,4);R(-29,-47,58,38,4,null,cream,3);text('ABC'[i],0,-16,29,36);U()
 }
 if(k==310||k>=400&&k<=402){
 let xx=k===310?80+498*smooth(u/2.2):k===402?x:578
 let jump=k==402?164*abs(sin(PI*cl((u-.15)/1.98)*2))*cl(1-u*.24):0
 tin(xx,555-jump,xx/59)
 }
 if(k>=404)for(let i=0;i<3;i++){let a=470+[0,120,302][i];E(a,651,30,8,'#7f463c',cream,2);if(k==404&&abs(u-[0,.27,.78][i])<.22)stars(a,635,t,5,38)}
 }
 if(s===5){
 towel(641,633,j<7?0:j===7?p*.51:j===8?.51+p*.49:1)
 if(j===10)tin(x,y-63*Math.sin(PI*cl((x-493)/104)),x/57)
 }
 if(s===6){
 if(j<9)towel(640,640,1)
 if(j<7){let r=j===0?.52*sin(8*t)*(1-.7*p):0;tin(640+30*r,556,r,j<2?1:j==2?1-.53*p:.47)
 if(j>=2){E(640,555,49,18,ink);G(646,550,0,.64);roll(0,0,.12*sin(t*10));U()
 if(j===2){tin(640+121*p,550-131*p,p,.5)}}}
 if(j===7||j===8){roll(640,547-65*abs(sin(p*PI*2)),p*2.8);stars(640,511,t,9,95)}
 if(j>=9){box(648,626,true);if(j===10)tin(648,354+192*p,p)}
 }
 if(s===7){
 G(640,620,0,1,.43);R(-280,-119,560,278,18,'#ffebc9',ink,5);for(let k=-5;k<=5;k++)R(k*47-12,-118,24,276,2,'#ef645769');for(let k=-2;k<=2;k++)R(-279,k*47,558,25,2,'#ec645669');U()
 for(let i of [-1,1]){E(640+i*112,603,80,34,cream,blue,4);if(j>=2&&j<7){
 let f=j===2?p:1
 G(640+i*107*f,568-48*sin(PI*f),i*.2*f);c.beginPath();c.rect(i<0?-60:0,-60,60,120);c.clip();roll(0,0,0);U()
 }}
 if(j<2)roll(640,554,.25)
 if(j>=7&&j<=9)apple(j==9?x:654,568)
 if(j===10){towel(635,618,1);if(p>.6)apple(1002+337*smooth((p-.6)/.4),579)}
 }
}
function star(x,y,r){G(x,y,0,r);c.beginPath();for(let i=0;i<10;i++)c.lineTo(sin(i*PI/5)*(i%2?.47:1),-cos(i*PI/5)*(i%2?.47:1));paint(cream);U()}

// Episode-specific art runs in stage coordinates, with the current phoneme clock.
function direct(t,l,u,tt){
 const {s,j,w,place,event:ev}=l,k=s*100+j,d=t-l.t,p=smooth(d/l.dur)
 const stage=stories[N],other=stage.cast,day=stage.light?.[s]||0
 const run=stage.run?.includes(k),reaction=stage.reaction?.includes(k)
 let A=332+20*sin(s*5),B=948+22*cos(3*s),Y=613,wa=0,wb=0
 const adult='AD'.includes(other),za=1.35,zb=adult?1.65:other=='M'?1.17:1.29
 if(run){
  let step=cl(tt/8)
  A=210+78*step;B=584+92*step;wa=wb=1
 }else if(s&&tt<1.35){
  let v=cl(tt/1.35),q=112*(1-smooth(v))
  if(s%2){wa=sin(PI*v);A-=q}else{wb=sin(PI*v);B+=q}
 }
 if(process.argv[3]==='poster'){A=265;B=1020;wa=wb=0}
 const demo=ev&&u>-.12,detail=stage.detail.includes(k)&&d>min(1.18,.35*l.dur)
 let aim=stage.aim(s,j,p,u,t),[ax,ay,z=1.95]=aim
 let invite=/think|can you|which one|your finger|with us|listen|guess/i.test(l.text)
 let phase=run?4:detail||demo?2:invite?3:j==0||j==8||((s+j+N)%4==0)?0:1
 if(phase===1&&d>3.1)phase=0
 if(reaction&&d>l.dur*.64)phase=1
 if(phase==1||phase==3){
  let left=(w=='H')!==(reaction&&d>l.dur*.64),near=phase==3||j%3==1
  z=(near?1.87:1.49+.08*(j%3))+.082*p
  ax=(left?A:B)+(left?1:-1)*(near?45:120);ay=Y-(left?za:zb)*199-20*p
 }else if(phase!=2){z=run?1.08:1.02+.06*sin(tt*.37)**2;ax=640+19*sin(tt*.8);ay=376}
 else z+=.06*p
 if(process.argv[3]==='poster'||t<.6||l===lines[0]||stage.wide?.includes(k)&&!demo){z=1.028+.055*p;ax=640;ay=361}
 const wrap=(x,v)=>max(v/z,min(2*v-v/z,x))
 G(640,360,0,z);c.translate(-wrap(ax,640),-wrap(ay,360))
 c.drawImage(plate(place,day),0,0,1280,720)
 if(N>=7)worldInverse=c.getTransform().inverse()
 let info={s,j,k,t,u,p,tt,d,ev,A,B,Y,za,zb,phase,run,day}
 if(['hill','beach','pier','cove','cliff','yard','race','fork'].includes(place)){
 for(let i=0;i<26;i++){let x=31+(i*186.3)%1240,y=392+(i*19.3)%82;L(x,y,x+8+7*sin(t*2+i),y,'#fffbd97e',2)}
 if(day!==2)for(let i=0;i<3;i++){let x=(310+173*i+t*30)%1480-90,y=60+33*i+28*cos(t*.54+i);G(x,y,0,.69);let k=sin(t*5+i)*9;L(-19,k,0,1,'#394670bd',3);L(0,1,19,k,'#394670bd',3);U()}
 }
 stage.back?.(info)
 let down=phase===2||stage.low?.includes(k)
 actor('H',A,Y,za,1,t,l,phase,down,wa)
 actor(other,B,Y,zb,run?1:-1,t,l,phase,down,wb)
 stage.draw(info)
 if(run)for(let i=0;i<8;i++){let x=(i*203+1624-t*546%1624)%1624-170;E(x,697,16,45,green,null,0,.5);flower(x-10,670,10,i%2?cream:gold)}
 if(day===2)for(let i=0;i<14;i++)E(640+616*sin(i*16+t*.09),350+262*cos(i*33+t*.3),2.3,2.3,'#ffebad94')
 U()
 if(t>=opening+6&&t<opening+6.42||t>opening-.32&&t<opening){c.globalAlpha=t<opening?smooth(1-(opening-t)/.32):1-smooth((t-opening-6)/.42);R(0,0,1280,720,0,cream);c.globalAlpha=1}
}
function furniture(place){
 if(['kitchen','studio','library'].includes(place)){
 R(0,0,1280,720,0,grad(0,590,place==='kitchen'?'#f8c46b':'#6abbbb','#ffedbf'))
 for(let i=0;i<1280;i+=66)L(i,0,i,565,'#fffbd535',4)
 R(0,498,1280,222,0,grad(498,720,'#c87a51','#ffce8a'))
 for(let i=-8;i<9;i++)L(640+102*i,498,640+172*i,720,'#ad6347',3)
 R(0,472,1280,31,4,cream,'#985a46')
 R(428,66,424,320,60,grad(67,366,'#56c5e1','#ffe7ad'),cream,13)
 E(748,157,42,42,'#fff8c4');E(641,318,197,60,'#68b797');home(557,345,.65,gold)
 L(640,67,640,377,cream,12);L(430,227,846,227,cream,12)
 R(401,379,482,24,10,'#b05c41',ink,3)
 for(let x of [28,937]){
 R(x,65,316,414,18,'#8f4d45',ink,6)
 for(let j=0;j<3;j++){
 let y=188+j*124
 for(let i=0;i<9;i++){let X=x+17+32*i,h=55+rand()*46,col=[cream,gold,blue,green,red][(i+j)%5]
 R(X,y-h,29,h,5,col,ink,2);R(X+4,y-h+12,21,6,2,'#fffad299')
 if(place==='kitchen')R(X-1,y-h-6,31,11,3,'#733741')}
 R(x+6,y,304,14,5,'#db8e58',ink,3)}
 }
 if(place==='studio')for(let i=0;i<7;i++){G(440+i*66,58+22*sin(i*.5),.15*sin(i));R(-26,-32,52,64,1,cream);flower(0,0,10,i%2?red:blue);U()}
 }
 if(place==='stage'){
 R(0,0,1280,720,0,grad(0,640,'#19143b','#755691'))
 for(let i=0;i<95;i++)star(rand()*1280,rand()*510,rand()*5+2)
 R(0,508,1280,220,0,grad(508,720,'#ad5c4a','#f1a451'))
 for(let i=-6;i<=6;i++)L(640+99*i,508,640+161*i,720,'#783644',4)
 for(let i of [-1,1]){G(i===1?0:1280,0,0,i,1)
 for(let j=0;j<6;j++)R(j*35-54,0,75,609-31*j,36,grad(0,600,'#e94057','#8b1647'),'#791a37',3)
 P('M209 0H288L861 720H-41Z','#ffe8ae22');U()}
 }
 if(place==='court'){
 R(0,475,1280,245,0,grad(475,720,'#6b8490','#a8ac9e'))
 for(let i=-5;i<=5;i++)L(640+i*125,475,640+i*251,720,'#45596b66',3)
 for(let y of [530,619])L(0,y,1280,y,'#45596b66',3)
 tree(85,481,.95);tree(1173,476,1.12)
 for(let i=0;i<12;i++){let x=70+i*104;L(x,456,x+101,456,cream,10);R(x,419,19,74,8,cream)}
 }
}
function mug(x,y,r,col=blue){G(x,y,0,r);E(49,-47,36,29,null,ink,17);E(49,-47,36,29,null,col,10);R(-59,-92,118,94,26,col,ink,5);E(0,-83,56,13,'#314664',cream,5);flower(0,-39,12,cream);U()}
const stories={}

stories[2]={
 cast:'K',poster:4,detail:[2,4,9,105,202,206,305,406,409,509,603,607,609,706],reaction:[106,303,504],wide:[8,110,210,400,510,600,700],low:[0,3,104,209,305,406,503,702],
 aim:(s,j)=>[640,s==4||s==5?471:553,s==4||s==5?1.62:2.05],
 draw({s,j,t,p,u,k}){
 let wet=s==1||s>=3&&s<6,umbrella=k>=310&&s<6
 let ux=s==4?545:s==5?545+191*(j<8?0:j==8?p:1):640
 if(process.argv[3]==='poster')ux=640
 let uy=361+(s==4?j<2?51:51*(j==2?1-p:0):0)+6*sin(t*2)
 if(s!==2){
 if(s<6){
 G(640,576,0,1,.52)
 for(let i=-2;i<=2;i++){
 c.globalAlpha=1-.72*cl((k-103+p)/3)
 let x=87*i,y=62*cos(i*2);L(x,y,x+14,y+83,green,11);flower(x,y,29,[red,cream,gold,cream,red][i+2])
 if(k>=104){c.globalAlpha=.45;P('M'+x+' '+y+'q55 62 15 '+(132*cl((k-104+p)/3)),null,gold,16)}}
 if(s===0)for(let i=0;i<8;i++)E(-120+30*i,131+18*sin(i),17,15,green,cream)
 U()}
 if(k>=406){
 for(let i=0;i<(k<509?1:2);i++){
 let x=545+191*i,part=i===0?cl((k-406+p)/3):cl((k-509+p)*1.1)
 G(x,583,0,1,.57)
 for(let m=0;m<24*part;m++){let a=m*tau/24;E(78*cos(a),78*sin(a),6,6,k>=603?gold:blue)}
 if(k>=603){
 if(k>=609)L(0,60,0,140,green,10)
 for(let m=0;m<10*cl((k-603+p)/5);m++)E(59*cos(m*tau/10),59*sin(m*tau/10),18,29,i?red:cream,null,0,m*tau/10)
 E(0,0,34,34,gold,cream,5)}
 U()}
 if(k>=610){G(624+112*sin(t*1.9),487+23*sin(t*4),.2*sin(t));E(0,0,22,14,gold,ink);L(-6,-12,-6,12,ink,6);L(5,-12,5,12,ink,6);E(-8,-16,14,8,cream,blue,2,sin(31*t));U()}
 }}
 if(s==2||s===3&&j<10){
 for(let m=0;m<(k<206?1:3);m++){
 let x=640+[0,-1,1][m]*(k>=304?103:121);mug(x,615+7*cos(m),.74,[blue,red,gold][m])
 if(u>0&&u<3&&k==300)stars(x,521,t,4,22+8*sin(12*u+m))}}
 if(wet){
 for(let r=0;r<134;r++){let X=r*73%1300,Y=(r*79+t*587)%670
 if(umbrella&&abs(X-ux)<166&&Y>uy-83)continue
 L(X,Y,X-6,Y+17,'#c3f2ffc8',2.6)}
 if(umbrella){
 G(ux,uy,.028*sin(3*t),k===310?.08+.92*p:1)
 L(0,-110,0,168,ink,8);P('M0 164q0 44 30 15',null,ink,8)
 for(let m=-3;m<3;m++){let x=m*54;P('M0 -102Q'+(x*1.16)+' -88 '+x+' 0Q'+(x+27)+' -19 '+(x+54)+' 0Q'+((x+54)*1.16)+' -88 0 -102',m%2?red:gold,ink,3)}
 for(let m=0;m<9;m++)E(m%2?161:-161,(t*315+m*73)%205,4,8,'#8ddcff')
 U()}}
 if(k>=706){R(478,410,324,57,13,cream,ink);text(k<708?'Kitty + Hipi':'Kitty + Hipi + Rain',640,449,31,296,blue,cream)}
 }}

function panHat(x,y,r=0){
 G(x,y,r);R(-65,-85,130,85,26,gold,ink,5);R(-64,-36,129,30,7,red,ink,4);E(0,0,106,19,gold,ink,5);flower(44,-22,12,cream);U()
}
function counter(x,y){
 G(x,y)
 for(let i of [-1,1])R(i*126-14,-13,28,139,6,'#a56641',ink,4)
 R(-181,-23,362,32,11,gold,ink,5);L(-168,-14,166,-14,cream,3);U()
}
stories[3]={
 cast:'D',poster:6,detail:[2,9,103,106,108,202,209,301,307,405,407,502,506,609,610,705,710],wide:[8,204,303,400,500,600,700],reaction:[5,104,307,603,705],
 aim:(s,j)=>[640,s===5?496:423,s>=6?1.6:1.79],
 draw({t,k,j,s,p,u,ev}){
 let strike=ev==='drum'||ev==='plink',a=ev==='drum'?[0,.32,.84]:ev==='plink'?[.51]:[.57,1.49]
 let dt=min(...a.map(v=>abs(u-v))),b=cl(1-dt*6)
 if(s!==5)counter(640,497)
 if(s===0||k===710){
 R(492,364,296,113,32,blue,ink,5);R(506,380,268,79,21,'#54324d',gold,4)
 G(564,428,-1.55+.13*sin(t));L(0,0,0,-160,cream,14);E(0,0,21,37,'#a4cbd9',cream,5);U();return}
 if(s===5){
 for(let i=0;i<6;i++){let v=(t*2.3+i)%6;G(520+v*43,550+24*(i%2),.38);c.globalAlpha=sin(v*PI/6);E(0,0,19,29,'#82474588');E(0,32,14,9,'#82474599');U()}
 return}
 let X=ev==='plink'?740:ev==='drum'&&u>.52?740:545
 let y=474-8*b
 G(542,X===545?y:474,0,1,1-.04*b)
 R(-59,-125,118,125,12,grad(-125,0,'#e8f9ff','#79acb8'),ink,5);E(0,-125,58,13,'#587380',cream,5)
 for(let v=-91;v<0;v+=26)L(-52,v,52,v,'#548a9d',4)
 U()
 if(k>=106)mug(738,X===740?y:474,1.06)
 if(k>=307&&k<=400||k===607||k===610||k==705)panHat(644,327-66*abs(sin(t*4)),sin(t*3)*.19)
 if(s===4){let q=abs(sin((t*.86)%PI*2));L(640,465,640,365-q*104,blue,6);star(640,365-q*104,45)}
 if(k<307||k>=500){
 G(X,X===545?302+37*b:332+35*b,(X===545?1:-1)*(.72+.26*sin(t*3)))
 L(0,0,0,-141,ink,17);L(0,0,0,-141,cream,10);E(0,0,19,32,'#9cc9df',ink,4);E(-6,-9,6,15,cream);U()
 }
 if(strike&&b>0)stars(X,340,t,8,64+20*b)
 if(s>=6||ev==='solo'||ev==='clap')for(let m=0;m<4;m++){
 let f=(t*.63+m*.25)%1;G(504+89*m+24*sin(7*f),393-f*284,.17*sin(t+m));c.globalAlpha=sin(PI*f)
 E(0,0,12,8,gold);L(9,0,9,-39,gold,6);L(9,-39,23,-29,gold,7);U()}
 }}

function bookbag(X,Y){
 G(X,Y,0,.71);shadow(0,0,99);R(-38,-177,76,55,25,null,ink,14);R(-85,-151,170,150,28,red,ink,6)
 R(-70,-82,140,71,12,gold,ink,5);star(0,-47,25);U()
}
stories[4]={
 cast:'M',poster:6,light:[1,1,1,2,2,2,2,2],wide:[0,5,105,202,205,300,400,500,600,710],run:[101,102,705,706],reaction:[3,203,705],detail:[4,103,209,305,307,404,407,503,505,602,609,704,712],
 aim:(s,j)=>s==4||s==5?[640,385,1.56]:s===7&&j==4?[654,552,1.84]:[s===0?813:650,206,1.63],
 back({s,j,t,p,k,tt,phase,run}){
 let move=run?tt*132:s===3?120*sin(tt*.97):36*sin(t*.6)
 if(s===4||s===5)return
 let x=(s===0?813:656)+7*sin(tt*.83),y=s===0?82:140
 G(x,y,0,s===0?.64:1);halo(0,0,161,'#ffeda767')
 E(0,0,66,66,grad(-51,72,'#fffed5','#ffdf95'))
 E(-30,-33,18,14,'#d8be8f',null,0,-.63);E(-10,-39,11,10,'#d8be8f');E(33,22,13,16,'#ecd19e')
 E(9,44,7,7,'#efce90');U()
 if(s===1){let xx=j==0?1054-405*p:j<=2?649:j==3?649-544*p:105;tree(xx,441,.87)}
 if(s===3||s===2){
 for(let i=0;i<10;i++){let a=(i*167+1670-move%1670)%1670-133;R(a,251,28,277,13,'#df9253','#774740',4);L(a+7,276,a+7,498,'#ffdf8d',4)}
 for(let h of [342,434])L(0,h,1280,h,'#d89361',22)
 }
 if(s===6)boat(126+tt*17,434,.33,t)
 },
 draw({s,j,t,p,k,tt}){
 if(k==109||s==2||k>=704)bookbag(630,621)
 if(s===4||s===5){
 counter(640,520)
 let v=s===4?j<5?1:j===5?1-p:sin(tt*1.51):sin(tt*1.28)
 if(s===5&&j>=6){halo(641,223,120,'#ffe48a91');E(640,225,24,24,cream,gold,6)}
 else {let x=640+v*23;L(x,439,x,305,ink,8);star(x,302,s===4?39:64)}
 let x=640+v*134
 L(x,504,x,306,'#955438',12);star(x,306,s===4?69:48)
 if(k===405&&p>.86)stars(640,306,t,7,93)
 }
 }}

function cake(bite,candle,t,berry=1){
 for(let i=0;i<3;i++){
 let r=114-i*20,y=-67-i*55
 R(-r,y,2*r,61,15,grad(y,y+62,'#f6cd84','#d18145'),ink,4)
 R(-r,y+30,2*r,10,4,'#b9354c')
 R(-r-2,y,2*r+4,23,12,i===1?'#ff99a5':cream,ink,3)
 for(let m=-3;m<=3;m++){E(m*r*.26,y+19,8,11+5*sin(m*13),i===1?'#ff99a5':cream);E(m*r*.26,y+9,5,5,red)}
 E(0,y+3,r,10,'#fff6df',ink,3)
 }
 if(berry>0){G(0,-205,0,berry)
 P('M0 25C-59 -18 -17 -41 0 -26C30 -41 46 -10 0 25Z',red,ink,4)
 for(let i=-1;i<=1;i++)E(i*11,-5,2.6,4,gold)
 flower(0,-27,9,green)
 if(bite)E(23,-11,12,13,cream);U()}
 if(candle){
 R(16,-275,15,76,7,blue,ink,3)
 for(let j=0;j<4;j++)L(16,-259+j*15,31,-266+j*15,cream,4)
 halo(24,-296,75,'#ffe5998a');E(24,-296,10,18+3*sin(t*11),gold,red,2)
 }}
function football(x,y,theta,r=38){
 G(x,y,theta,r/40);E(0,0,40,40,cream,ink,4)
 for(let i=0;i<5;i++){c.rotate(tau/5);L(0,8,0,31,ink,2);E(0,32,10,7,blue,ink,2)}
 E(0,0,14,14,blue,ink,3);E(-13,-19,8,4,'#fff');U()
}
stories[5]={
 cast:'A',poster:7,wide:[0,8,100,105,200,207,300,500,508,601,607,700,710],detail:[4,103,108,204,207,303,306,309,401,405,501,507,602,605,609,705],reaction:[7,203,509,608],
 aim:(s,j)=>[640,s===4||s===5?503:382,s===4?1.88:1.57],
 back({s,tt,t}){if(s===7)boat(90+tt*16,412,.42,t)},
 draw({s,j,k,p,t,u}){
 let sink=process.argv[3]==='poster'?1:s===1?cl((j+p-2)*.5):s>=2&&s<=5?1:0
 let fixed=process.argv[3]==='poster'?0:k>=507?smooth(k-507+p):0
 if(s===4){
 E(640,585,193,57,'#c08452');E(640,577,187,50,'#f3bb70')
 E(555,568,18,14,'#925133')
 if(j>=5){G(711,569,0,j==5?p:1,.64*(j==5?p:1));E(0,14,46,37,'#bd8051')
 for(let i=-2;i<=2;i++)E(i*20,-23+abs(i)*7,9,27,'#bd8051',null,0,i*.15);U()}
 return}
 if(k>=507)for(let i of [-1,1])R(640+i*126-53,608,106*fixed,20,4,'#ad684b',ink,4)
 if(k===500||k===501||k===502){let f=k==500?0:k===501?smooth(u/2.1):1;football(783+560*f,593,f*12,30)}
 G(640,486,.128*sink*(1-fixed))
 counter(0,0);E(0,-28,151,15,'#83bbc8',ink,4);E(0,-33,138,10,cream)
 if(k<205||k>=607) {G(0,-33,0,k===607?p:1);cake(k>=609,k>=705,t,k<108?1:k===108?1-p:k<608?0:k===608?p:1);U()}
 if(s===3||k===509||k>=600&&k<=606){
 let a=k<305?0:k==305?165*smooth(u/1.75):s==3?210:0
 if(k>=602&&k<=606){
 R(-119,-140,96,109,16,gold,ink,4);R(-91,-171,39,30,6,red,ink,3);flower(-72,-96,18,cream)
 for(let m=0;m<3;m++)apple(75+m%2*57,-69-56*+!!(m===2))
 }
 if(k<306||s!==3){G(a,-54,a/22);E(0,0,22,21,'#90c842',green,4);E(5,-20,11,6,green);E(-9,-7,5,4,cream);U()}
 }
 U()
 if(s==2&&j>=5){let f=j==5?p:1;G(640,451+175*f,-.13*(1-f),1-.28*f);R(-193,-8,386,29,9,red,ink);cake(false,false,t,0);U()}
 if(s===1||s===3||s===5&&j<=7)E(745,629,59,10,'#ae6943aa')
 if(k===709||k===710)stars(640,313,t,17,196)
 }}

function goal(x,y,r){
 G(x,y,0,r);E(0,3,118,16,'#25423944')
 for(let i=-4;i<5;i++)L(i*19,-140,i*19,0,'#fff4ddbe',2)
 for(let i=0;i<=6;i++)L(-93,-i*22,93,-i*22,'#fff4ddbe',2)
 P('M-94 0V-146H94V0',null,ink,15);P('M-94 0V-146H94V0',null,cream,8);U()
}
function littleFlag(x,y,t,r,col=red,dir=1){
 G(x,y,0,r*dir,r);L(0,0,0,-185,ink,8);E(0,-190,9,9,gold,ink)
 P('M0 -177Q36 '+(-187+14*sin(5*t))+' 96 -153L0 -111Z',col,ink,4);U()
}
function snail(x,y,t,r){
 shadow(x,y,49*r)
 G(x,y-11*r,0,r*(1+.06*sin(4*t)),r)
 E(0,0,55,12,'#72c770',ink,3)
 E(-9,-28,34,34,'#fcaa52',ink,4)
 c.beginPath();for(let i=0;i<88;i++)c.lineTo(-9+.33*i*cos(i*.17),-28+.33*i*sin(i*.17));paint(null,'#aa4824',4)
 E(39,-12,16,20,'#82ca76',ink,3)
 for(let i of [-1,1]){let x=40+i*12+3*sin(t*3),y=-45-5*i
 L(40,-22,x,y,green,5);E(x,y,9,10,cream,ink,2.4);E(x+3,y,4,5,ink)}
 P('M38 -15Q44 -10 50 -17',null,ink,2);U()
}
stories[6]={
 cast:'B',poster:6,detail:[3,6,103,105,206,207,305,307,402,405,501,504,507,508,604,606,608,705,709],wide:[0,1,8,100,200,300,400,500,600,700,708],reaction:[5,108,204,302,403,703],low:[2,4,7,103,201,601,607,708],
 aim:(s,j)=>[s===6&&j>=6?735:640,s===3||s===4?495:554,[0,1,6,7].includes(s)?2.22:1.51],
 back({s}){
 if([1,2,6].includes(s)){
 R(0,493,1280,227,0,grad(493,720,'#95c953','#419865'))
 for(let i=0;i<12;i++)P('M'+(i*120)+' 493l75 0 90 227h-114Z','#ffffff0b')
 E(640,572,491,107,null,cream,6);L(640,493,640,718,cream,6)
 R(119,454,56,44,12,blue,ink,4);L(172,471,214,447,blue,11)
 for(let j=0;j<7;j++)E(817+14*j,520,22,56,green,ink,2,.35*j)
 }
 if(s===3||s===4)P('M0 650L1280 421V529L0 743Z','#a7ca5d')
 },
 draw({s,j,k,t,p,u,tt,ev}){
 if(s===0||s===1||s===6||s===7){
 let a=s===0?493+tt*2:s===1?569+tt*1.5:s===6?777+tt*.75:567+tt*3
 if(s===6)goal(771,590,.86)
 if(s===1||s===6){c.beginPath();for(let i=0;i<=100;i++){let x=181+(a-181)*i/100;c.lineTo(x,584+19*sin(x*.042))}paint(null,'#e1f9babb',5)}
 if(s===6&&j>=6)E(a+2,592,61,24,green,ink,3)
 snail(a,596+4*sin(a*.042),t,1)
 if(s===0||s===1)football(453,620,.2)
 if(k>=705&&k<710)stars(a,556,t,7,76)
 return}
 if(s===2){
 goal(530,517,.7);snail(650,611,t,.85)
 let v=k<206?0:k==206?smooth(u/2.16):1
 let a=841-320*v,y=581-154*sin(v*PI)
 if(k===207){v=smooth(u/1.76);a=521+54*v;y=581+37*v}
 if(k>=208){a=575;y=618}
 shadow(a,630,43);football(a,y,v*11)
 return}
 if(s===3||s===4){
 goal(794,527,.73)
 let v=0
 if(k===305||k===402)v=smooth(u/2.16)
 if(k===306||k===403||k===404)v=1
 if(k===307||k===405)v=1-smooth(u/2.21)
 let x=436+v*(s===3?174:318),y=619-(x-436)*.26
 if(s===4)littleFlag(611,560,t,.66,gold)
 shadow(x,y,36);football(x,y-34-34*sin(v*PI),x/39);return
 }
 goal(817,585,.74);littleFlag(736,585,t,.68,gold);littleFlag(899,585,t,.68,gold)
 let v=k<504?0:k===504?smooth(u/2.25):k<506?1:k===506?1-smooth(u/1.86):k<508?0:k===508?smooth(u/2.17):1
 let x=407+403*v;shadow(x,601,38);football(x,564-77*abs(sin(PI*v*2)),v*11)
 if(k===509)stars(814,526,t,12,123)
 }}

const hands={}
let worldInverse
function fishPose(s,j,p,t){
 let q=j+p
 let x=633,y=493,r=.1*sin(3*t),z=1
 if(s==1)y=568-32*sin(PI*cl(q/2))
 if(s==2||s==3){
 let h=cl(q-(s===2?5:1))
 y=541-329*sin(PI*h);x+=sin(h*tau)*73;r+=tau*h
 }
 if(s===5){let h=cl((q-1)/3);y=530-310*sin(PI*h);r+=tau*h;x+=sin(PI*2*h)*63}
 if(s===6){let f=smooth(q/1.16);x+=f*97*sin(t*1.36);y=mix(488,205-48*smooth(q-4)+29*cos(t*1.9),f);r=.17*sin(t*2.4);z=1-.25*smooth(q-4)}
 if(s===7){let f=smooth(q/3);y=mix(175,468,f);x+=sin(3*t)*44*(1-f);z=.75+.25*f}
 return [x,y,r,z]
}
function ribbon(x,y,r,t,len){
 G(x,y,r)
 c.beginPath()
 for(let m=0;m<36;m++){let f=m/35;c.lineTo(-len*f*.48+14*sin(f*8-6*t)*f,len*f*.81+9*sin(t*7-f*9)*f)}
 paint(null,ink,10);paint(null,red,6)
 G(-len*.48+14*sin(8-6*t),len*.81+9*sin(t*7-9),.27*sin(t*7))
 P('M-20 -17L20 13V-16L-20 15Z',gold,ink,3);E(0,0,6,6,red,ink,2);U();U()
}
stories[7]={
 cast:'K',poster:6,wide:[0,8,100,200,208,303,400,500,600,602,606,700,703],detail:[2,5,103,201,206,302,306,407,502,505,508,604,607,705],reaction:[3,102,207,402,609,709],
 aim:(s,j,p,u,t)=>{let [x,y]=fishPose(s,j,p,t);if(s===6&&j===7)return [637,507,1.61];return [x,y+30,1.76]},
 back({s,j,t,k}){
 if(s===6||s===7)boat(763+99*sin(t*.35),434,.39,t)
 if(s==1||s===2||s===5){
 L(488,511,488,205,ink,7)
 for(let m=0;m<3;m++){
 let a=s===1?0:.86+.2*sin(5*t+m)
 G(488,228+23*m,-a*1.3);L(0,0,12*sin(4*t+m)*a,118,[red,blue,gold][m],11);U()}
 if(s===2){L(510,136,781,136,ink,4)
 for(let m=0;m<3;m++){G(556+84*m,137,-.3+.2*sin(t*4));R(-35,0,70,82,4,m==1?gold:cream,ink,2);U()}}
 }},
 draw({s,j,k,p,t}){
 let [x,y,r,z]=fishPose(s,j,p,t)
 if(s===0||s===4)counter(640,549)
 if(s===6){G(640+150*sin(t*1.36),573,0,1,.37);P('M-64 0Q0 -83 81 0Q0 83 -64 0L-92 24V-24Z','#24223b50');U()}
 if(s!=0&&s!=4){
 let h=hands.H;G(h.x,h.y);E(0,0,16,17,blue,ink,3);E(0,0,7,7,cream);U()
 c.beginPath();c.moveTo(h.x,h.y);c.quadraticCurveTo((h.x+x)*.5,(h.y+y)*.5+33,x,y);paint(null,'#483642',4);paint(null,cream,2)
 }
 if(k===400||k===401)for(let i=0;i<2;i++){G(546+69*i,331,-.14);P('M0 0H43V68L73 91Q68 120 35 105L0 80Z',red,ink,4);L(0,14,42,14,cream,7);U()}
 G(x,y,r,z)
 if(k>=406)ribbon(-78,0,y>410?1:0,t,k>=508?138:68)
 P('M-87 0Q0 -123 109 0Q0 123 -87 0',gold,ink,5)
 L(-79,0,101,0,red,5);L(1,-55,1,55,red,6)
 for(let a of [-1,1])for(let m=0;m<3;m++)E(-48+m*19,a*19,9,10,m%2?red:blue,ink,2)
 E(52,-14,16,17,cream,ink,4);E(59,-12,8,9,ink)
 P('M53 19Q64 30 78 11',null,ink,4)
 if(k>=207&&k<704)flower(96,3,13,cream)
 U()
 if(k==705)flower(687+60*sin(p*10),118+474*p,12,cream)
 }}

function blueDoor(x,y,sign,opened=0){
 G(x,y);R(-76,-220,152,223,23,'#69454c',ink,4)
 R(-61,-208,122,204,12,'#33264b')
 if(opened>.15){R(-47,-72,94,68,6,'#cb7933',gold,4);R(-11,-51,22,27,6,gold,ink)}
 G(-65,0,0,1-opened*.94,1)
 R(0,-209,130,211,15,grad(-209,0,'#42b9ca','#206797'),ink,4)
 for(let i=0;i<3;i++)R(14+i*36,-86,29,72,4,null,'#275182',3)
 E(109,-105,10,10,gold,ink,3)
 if(sign)star(64,-153,37);else flower(64,-155,19,red)
 U();U()
}
function folded(x,y,z,t,fold){
 G(x,y,.04*sin(t*2),z)
 R(-146,-108,292,216,9,'#ffeab1','#6c4038',5)
 for(let m=0;m<26;m++)E(-101+8*m,15+27*sin(m*.36),3,3,'#8d4545')
 home(-91,3,.36,gold);star(43,-49,28)
 P('M-143 64Q-62 32 12 55T145 55V102H-143Z','#62cace')
 boat(81,64,.24,t)
 if(fold<1){G(105,41,0,1-fold,1);P('M-71 63L39 -74V63Z','#b87746',ink,2);P('M-71 63L39 -74H-71Z','#ffda87',ink,2);U()}
 U()
}
stories[8]={
 cast:'M',poster:1,wide:[0,8,100,102,109,200,300,400,500,600,700,708],detail:[2,4,104,106,108,204,206,301,304,307,402,405,407,501,505,509,600,605,608,703,707,710],reaction:[1,103,202,409,510,706],low:[3,7,108,209,408,507,601],
 aim:(s,j)=>[640,s===3?316:476,s===1||s===6?1.72:1.9],
 draw({s,j,k,t,p,u}){
 if(s===0||s===7){
 counter(640,539)
 for(let i=0;i<3;i++)R(512,412+i*33,249,33,6,[blue,gold,red][i],ink,5)
 if(k<708)folded(635,s===0?420-72*p:353+92*cl((j+p-3)/2),.82,t,0)
 if(k>=708)for(let i of [-1,1]){
 G(639+65*i,408+7*sin(t*3+i),t*.21);E(0,0,45,45,'#e9a456',ink,4)
 for(let m=0;m<9;m++)E(26*cos(m*2.4),22*sin(m*2.4),5,5,'#784120');U()}
 }
 if(s===1){
 for(let m=-1;m<=1;m++)blueDoor(640+m*158,595,m!=-1)
 if(j>=7){G(477,487);L(-46,-44,46,44,red,14);L(-46,44,46,-44,red,14);U()}
 }
 if(s===2){folded(640,461,1.36,t,cl(j+p-4));if(j>=6)stars(755,513,t,6,66)}
 if(s===3){
 blueDoor(489,574,true)
 boat(702,443,.58,t)
 littleFlag(643,425,t,.82,red)
 let q=cl((j+p-6)*.5)
 G(773,425,0,.08+q*.74,.82);littleFlag(0,0,t,1,red);U()
 if(k===308)stars(796,308,t,6,57)
 }
 if(s===4){
 if(j<=4)blueDoor(640,580,true,cl(j+p-2))
 if(j>=4){G(640,567,j===5?.09*sin(t*13):0,j===4?.45+.55*p:1)
 R(-121,-77,242,110,10,'#ae5936',ink,5);R(-12,-42,24,31,4,gold,ink)
 let f=cl(j+p-7)
 for(let i=0;i<6;i++)R(-108+i*37,-76-69*f,25,71,4,[cream,blue,red,green,gold,'#ae83d6'][i],ink,3)
 R(-125,-96-98*f,250,33,8,gold,ink,4);U()}
 }
 if(s===5||s===6){
 let n=s==6?1:cl((j+p-3)/4)
 G(640,526,0,.92)
 if(j<3&&s===5){R(-150,-117,300,173,6,cream,ink,4);text('Draw your wish!',0,-10,38,274,blue,cream)}
 if(n>0){
 for(let m=0;m<7*n;m++){let x=(m%3-1)*(88-m*6),y=-25-m*25
 E(x,y,53,48,'#ee97ac',cream,4);E(x-11,y-23,22,10,'#ffebdb')}
 if(k>=508)P('M-156 -37H156Q116 73 0 73Q-116 73 -156 -37Z',blue,cream,8)
 if(s===6)for(let i of [-1,1]){L(89*i,-48,149*i,-164,cream,12);E(153*i,-172,18,32,cream,null,0,.46*i)}
 if(k>=605){G(-203,-27,.46);E(0,0,26,57,red,cream,4);E(0,0,14,14,blue,cream);P('M-14 62L0 96L15 62Z',gold);U()
 home(211,-3,.52,'#9f76cf')}
 }
 U()
 }
 }}

function lightHippo(x,y,r,t,angle=0,lit=true){
 G(x,y,angle,r)
 if(lit)halo(0,-8,195,'#ffcb568c')
 for(let i of [-1,1]){
 G(46*i,-70,i<0?-.55:.2)
 E(0,0,25,33,gold,ink,5);E(0,0,15,21,red);U()}
 R(-73,-84,146,155,54,lit?grad(-85,80,'#ec623f','#fffac2','#ffb34e','#dd5141'):'#df9878',ink,5)
 for(let i=-2;i<=2;i++)L(-67,21*i,66,21*i,'#ad46234f',2)
 for(let i of [-1,1]){E(i*26,-27,8,10,ink);E(i*26-2,-29,3,3,cream)}
 E(0,12,47,31,'#ffb673',ink,4)
 for(let i of [-1,1])E(i*17,9,5,7,ink)
 P('M-15 49Q0 62 15 49',null,ink,4)
 P('M-33 61L30 88V60L-33 87Z',green,ink,4);E(0,73,10,11,'#7fc951',ink,3);U()
}
function procession(t,tt){
 for(let m=0;m<3;m++){
 let X=(tt*19+m*468)%1512-126,Y=430+22*sin(m*6+t*.54)
 boat(X,Y,.44,t);lightHippo(X-9,Y-56,.26,t,.1*sin(t))
 for(let j=0;j<6;j++)L(X-13+6*sin(t*4+j),Y+28+j*5,X+17-j*3,Y+28+j*5,'#ffe38ad9',3)
 }}
stories[10]={
 cast:'A',poster:7,light:[0,1,1,0,0,1,2,2],wide:[0,8,100,103,107,200,300,400,500,600,608,700,707,710],reaction:[4,105,307,603,703],detail:[1,4,102,104,108,203,205,208,302,305,308,402,404,408,501,506,601,604,609,703,709],low:[5,106,202,207,303,504,708],
 aim:(s,j)=>[640,s==1||s==2?482:411,s>=3?1.65:1.92],
 back({t,tt,k,s,p}){
 if(k>=606)procession(t,tt)
 if(k>=608){
 let f=cl(k+p-608)
 c.beginPath()
 for(let i=0;i<36;i++){let X=i*37,Y=36+52*abs(sin(i*PI/12));c.lineTo(X,Y)}
 paint(null,ink,4)
 for(let i=0;i<36*f;i++){let X=i*37,Y=36+52*abs(sin(i*PI/12));halo(X,Y,49,'#ffd55dba');E(X,Y+9,10,13,i%3?gold:cream,ink,2)}
 }},
 draw({s,j,k,t,p,tt}){
 let r=.07*sin(t*2.7)
 if(s===0){
 counter(640,543);lightHippo(640,432,.98,t,r,false)
 for(let i=0;i<3;i++){G(726+i*26,485,i*.15);R(-27,-37,54,61,2,[blue,cream,red][i],ink,3);U()}return}
 if(s===1||s===2){
 let x=640+(k===108?97*sin(p*tau):0)
 E(640,574,167,45,blue,ink,5);E(640,568,158,40,'#90d6da',cream,4)
 lightHippo(x,432,.9,t,r,k>=102)
 if(k>=104){
 G(x,567,0,.74,-.39);c.globalAlpha=.72;lightHippo(0,0,.87,t,-r);U()
 let wave=k===205||k===108?12:3
 for(let m=0;m<11;m++){let X=x+wave*sin(5*t+m*.61);L(X-57,537+6*m,X+32+22*sin(t*3+m),537+6*m,'#98e7f5ca',3)}}
 return}
 if(s===7){
 counter(640,540)
 lightHippo(640,416,1.03,t,r,k!==711||p<.73)
 if(k>=710)stars(640,392,t,13,170)
 return}
 counter(640,546)
 let angle=k===409||k===500?.38*p:k===501?.38*(1-p):.04*sin(t*.7)
 for(let i of [-1,1]){
 if(i===1&&k<304)continue
 G(640+i*119,398,i*angle)
 R(-66,-121,132,242,14,grad(-111,111,'#7297b8','#423b6d'),gold,6)
 let count=k<308?1:k<=309?1+Math.floor(4*p):7
 for(let m=count-1;m>=0;m--){
 let size=.59*.7**m,offset=112*(1-.72**m)
 lightHippo(i*(offset-27),37-offset*1.12,size,t,r*.6)
 }
 P('M-47 -82L14 -103L-48 -46Z','#f4ffff4d')
 U()}
 lightHippo(640,427,.89,t,r)
 if(k>=505){
 for(let i of [-1,1]){
 G(640+i*206,404,0,i,1)
 P('M-67 -167H24V136H-49Q9 -8 -67 -167Z','#b92e42',ink,5)
 L(-19,-4,21,-4,gold,13);U()}
 R(430,177,420,61,13,'#642640',gold,4)
 text('A Hundred Little Lights',640,219,35,388,cream)
 }
 }}

function shadowPuppet(x,y,mouse,z,r,t,col){
 G(x,y,r,z)
 let shade=col||'#35294c'
 L(0,48,0,144,shade,7)
 E(0,23,32,41,shade);E(0,-26,39,35,shade)
 for(let i of [-1,1]){
 if(mouse)E(30*i,-58,22,21,shade)
 else E(16*i,-85+5*i,12,45,shade,null,0,i*.22+(i<0?.2*sin(t*4):0))
 E(i*15,-31,4,5,cream);E(i*22,59,17,7,shade)
 G(i*20,12,i*(.69+.42*sin(t*3)));E(i*19,0,19,9,shade);U()
 }
 if(mouse)P('M20 55Q69 76 51 29Q40 5 73 17',null,shade,5)
 E(0,-20,5,3,'#f78296');P('M-8 -13Q0 -6 8 -13',null,cream,2)
 U()
}
stories[9]={
 cast:'R',poster:5,wide:[0,8,100,200,300,400,500,508,600,609,700],detail:[3,6,103,106,202,206,304,306,308,402,405,504,508,600,604,608,703,706,708],
 aim:(s,j)=>[640,372,s===5||s===6?1.46:1.54],reaction:[4,107,207,404,604,710],
 back({k}){
 if(k<708){
 R(402,79,476,440,26,'#6a4146',ink,7)
 R(418,94,444,404,15,k===109||k===200?'#816888':grad(105,502,'#fff9cb','#ffc375'))
 if(k!==109&&k!==200)halo(645,315,346,'#fffcbb91')
 }
 },
 draw({k,s,j,t,p,tt,u}){
 if(k<300){
 let on=k!==109&&k!==200
 if(on){
 G(630,297,.04*sin(t*3))
 let q='#322844'
 E(0,0,136,91,q)
 for(let i of [-1,1])E(83*i,-65,38,35,q)
 P('M-96 -10Q0 67 96 -10Q50 124 -96 -10','#fff2bd')
 for(let i=-2;i<=2;i++)if(i!==0||k<103||k>=106)P('M'+(i*26-11)+' 9l22 0 -7 23Z',q)
 G(-70,-55,k===206?.6*sin(10*t):.24);L(0,0,0,-86,q,16);E(0,-93,20,29,q);U()
 for(let i of [-1,1]){E(50*i,-42,20,16,cream);E(50*i+5*sin(t*3),-42,8,9,q)}
 U()}
 counter(640,559)
 G(626,529)
 for(let i=-2;i<=2;i++){if(i===0&&k>=103&&k<106)continue
 G(13*i,-32,i*.24+(k===206?.27*sin(t*11):0));L(0,0,0,-86,[blue,gold,red,green,blue][i+2],11);U()}
 R(-56,-75,112,76,19,blue,ink,4);flower(0,-34,16,cream);U()
 L(757,529,804,415,ink,10);P('M732 409L812 385L830 456L753 475Z',red,ink,5);if(on)halo(755,434,86,'#fff7b990')
 }else if(k<708){
 G(640,298);c.beginPath();c.rect(-218,-202,436,401);c.clip()
 if(s===3||s===7){
 let v=j<3?0:j<5?.18:j===5?p:j===6||j==7?1:j===8?1-p:abs(sin(4*t))
 if(s===7)v=j<=2?.18:j===3?p:1
 shadowPuppet(0,43,s===7,.73+1.04*v,.09*sin(3*t),t)
 }else{
 let mouseSize=k<406?.64:k<503?1.31:k<509?2.14:k==509?2.14-1.46*p:.68
 shadowPuppet(-99+(k===508?43*p:0),37,false,1.49,.058*sin(2*t),t)
 shadowPuppet(103,100-37*mouseSize,true,mouseSize,.13*sin(t*3),t)
 if(k>=603){G(6,154,0,.43);cake(false,false,t,0);P('M-21 -203L51 -203L-11 -178Z','#ef8633',ink,4);U()}
 }
 U()
 if(s===3||s===7)shadowPuppet(596+92*sin(tt*.95),557,s===7,.56,.22*sin(t*2),t,'#854e38')
 }else{
 counter(640,553);E(640,510,155,23,cream,blue,4)
 for(let i=-1;i<=1;i++){G(640+i*86,483+sin(t+i)*3,i*.44);E(0,0,44,42,'#e69440',ink,4);for(let m=0;m<6;m++)E(22*sin(m*2.2),19*cos(m*2.2),5,4,'#7e3831');U()}
 }
 }}

main().catch(e=>{console.error(e);process.exit(1)})
