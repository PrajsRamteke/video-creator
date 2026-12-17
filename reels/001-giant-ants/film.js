const {sin,cos,PI}=Math
exports.review=[0,1.7,3.67,4.96,6.35,7.5,9.21,10.19,11.4,12.4,13.45,14.05,15.27,16.7,17.85,18.5]
exports.caption=({c,at,title,ink,yellow,paper,mint,pop,group,box,label,lines},t)=>{
 const i=Math.max(0,lines.findLastIndex((l,i)=>t>=at(i)-.15))
 const pairs=[
 ['WHAT IF ANTS','WERE TALLER','THAN YOU?',3,5],
 ['COULD ONE','CARRY OFF','YOUR CAR?',2,4],
 ['FORGET','THE CAR.',null,1],
 ['IT MIGHT','STRUGGLE','JUST TO STAND.',2,3],
 ['DOUBLE EVERY','DIMENSION.',null,2],
 ['ITS MUSCLES PULL','4× AS HARD',null,3],
 ['BUT IT WEIGHS','8× AS MUCH.',null,3],
 ["YOUR CAR’S",'SAFE.',null,2],
 ['YOUR','PARKING SPOT?',null,1],
 ['GONE!']
 ]
 let [a,b,d,j,k]=pairs[i], lab=i>=4&&i<=6
 const y=lab?282:290
 const first=i===0?1:pop(t,at(i)-.15,.18)
 if(i===9){title(a,520,370,287,yellow,810,-.08,first);return}
 title(a,520,y,i===2?166:117,paper,838,-.045,first)
 let second=pop(t,at(i,j)-.12,.18)
 title(b,520,y+143,lab?142:159,i===5?mint:yellow,846,-.045,second)
 if(d)title(d,520,y+288,147,paper,850,-.045,pop(t,at(i,k)-.1,.18))
}
exports.draw=(K,t)=>{
const {c,ink,paper,yellow,mint,clamp,p,smooth:S,pop,group:G,shape:F,oval:O,box:B,line:L,grad:D,label:T,title,at}=K
const red='#fa4436'
function shine(x,y,s){if(s>0)G(x,y,s,.17,()=>F('M0 -55 Q5 -6 39 0 Q4 5 0 55 Q-5 5 -39 0 Q-4 -5 0 -55',paper,ink,4))}
function dots(x,y,w,h,r,fill,step=18){
 for(let j=0;j<h/step;j++)for(let i=0;i<w/step;i++)O(x+(i+j%2*.5)*step,y+j*step,r,r,fill)
}
function city(dx=0){
 B(-1500,-1500,4200,3500,0,D(0,0,0,1080,'#169cd5','#59d9ef','#ffe791'))
 dots(-18,0,1120,180,3.5,'#075a9636',19)
 O(735-dx*.08,817,333,333,'#fff4b1')
 for(let i=0;i<14;i++)G(-150+i*450-(t*15+dx*.15)%450,570+(i%3)*93,.7+i%2*.3,0,()=>{
 F('M-210 45 Q-200 9 -124 10 Q-99 -50 -37 -19 Q44 -143 94 -21 Q166 -44 188 18 L264 33 Q122 52 -210 45','#ffffff96')
 })
 for(let i=-8;i<21;i++){
 let x=i*128-dx*.29,y=710+135*sin(i*38+1)
 B(x,y,137,700,0,'#64b6c6');B(x+11,y-32,33,36,0,'#64b6c6')
 for(let j=0;j<3;j++)B(x+15+37*j,y+20,13,600,0,'#a0d9d8')
 }
 for(let i=-5;i<14;i++){
 let x=i*244-dx*.57, y=870+140*sin(i*7+4)
 let col=['#ff9b69','#6db6af','#ffce69','#5190ac'][(i+8)%4]
 B(x,y,242,510,0,col,'#294366',5);B(x+176,y,66,510,0,'#24245a44')
 B(x-5,y-12,252,22,3,paper,'#294366',5)
 for(let j=0;j<3;j++)for(let k=0;k<4;k++){
 let a=x+j*74+18,b=y+34+k*92
 B(a,b,43,64,2,'#375575','#294366',4);B(a+4,b+5,34,18,0,'#85c6ce')
 B(a-5,b+61,54,8,0,paper,'#294366',3)
 }
 }
 for(let i=-6;i<14;i++){
 const x=i*201-dx*.75
 L([x,1120,x,1240],'#183852',22)
 for(let j=-1;j<=1;j++){
 let y=1084+29*Math.abs(j)+35*sin(i*5)
 O(x+j*46,y,64,66,'#117a73','#174260',6)
 O(x+j*46,y-20,58,45,'#50bf79')
 }
 }
 B(-1200,1216,4000,66,0,'#ffc47b',ink,6)
 B(-1200,1230,4000,20,0,paper)
 for(let i=-8;i<17;i++)L([i*186-dx,1251,i*186-dx,1281],ink,4)
 B(-1200,1280,4000,2500,0,D(0,1260,0,1930,'#526083','#242345'),ink,8)
 for(let i=-7;i<11;i++){
 let x=i*530-dx
 F('M'+x+' 1330 l280 0 28 13 -290 0Z','#fbe4b5')
 }
 for(let j=0;j<60;j++){let x=(j*183.2-dx+2600)%1720-270,y=1370+(j*127)%550;L([x,y,x+22+j%6*10,y],'#10143b48',5)}
 L([-650,1640,1850,1640],yellow,19)
 L([-650,1685,1850,1685],yellow,11)
}
function parking(x,y,s){
 G(x,y,s,0,()=>{
 L([0,0,0,-400],ink,25);L([0,0,0,-400],'#b4c2ca',11)
 B(-86,-491,172,185,24,paper,ink,9);B(-73,-478,146,159,16,'#2464cd')
 T('P',0,-399,152,'white')
 })
}
function car(x,y,s,angle=0){
 G(x,y,s,angle,()=>{
 O(0,-8,264,32,'#13163788')
 for(let i of [-1,1]){
 O(i*153,-50,57,57,ink);O(i*153,-50,38,38,'#97bed1',ink,7)
 O(i*153,-50,25,25,paper,ink,6);O(i*153,-50,9,9,ink)
 }
 F('M-253 -111 Q-252 -154 -160 -165 L-112 -225 Q-89 -250 45 -241 Q99 -240 154 -170 L203 -158 Q255 -154 250 -109 L255 -57 L219 -47 C214 -151 95 -151 87 -43 L-86 -43 C-90 -148 -215 -146 -218 -44 L-266 -55 Z',D(0,-200,0,-60,'#fff580','#ffc21b','#f58114'),ink,10)
 F('M-136 -168 L-91 -218 Q-80 -226 -13 -224 L-13 -171Z M6 -224 Q76 -226 129 -170 L6 -171Z','#3981a4',ink,8)
 F('M-91 -213 L-65 -219 L-99 -175 L-120 -175Z M23 -218 L46 -214 L13 -176 L11 -198Z','#a5ecf9')
 L([-3,-161,-3,-63,85,-63],ink,4)
 B(50,-149,38,11,5,ink);B(-241,-130,45,32,13,paper,ink,5);B(210,-133,39,34,9,red,ink,6)
 B(-272,-79,60,24,8,'#c1dee4',ink,6);B(207,-74,55,24,8,'#c1dee4',ink,6)
 B(-39,-167,45,28,13,yellow,ink,6)
 })
}
function person(x,y,s,shock){
 G(x,y,s,0,()=>{
 O(0,0,86,14,'#13163788')
 for(let i of [-1,1]){
 L([i*20,-122,i*25,-65,i*42,-15],ink,34);L([i*20,-122,i*25,-65,i*42,-15],'#3a68c4',22)
 B(i*42-25,-22,44,21,9,paper,ink,5)
 }
 G(0,-118,1,shock*.18,()=>{
 B(15,-95,52,89,18,red,ink,7)
 F('M-38 6 L-31 -78 Q-18 -111 17 -103 Q38 -91 35 6Z',yellow,ink,7)
 for(let i of [-1,1]){
 let X=i*(48+shock*18),Y=-20-shock*(110+20*i)
 L([i*29,-81,i*57,-56-47*shock,X,Y],ink,23);L([i*29,-81,i*57,-56-47*shock,X,Y],yellow,13)
 O(X,Y,12,13,'#b9704c',ink,5)
 }
 G(-7,-135,1,-.2-shock*.34,()=>{
 O(4,-16,44,46,ink);O(-6,-4,38,43,'#ce794e',ink,6)
 O(-38,-1,12,9,'#ce794e',ink,4);O(21,2,11,13,'#ce794e',ink,4)
 O(-21,-11,14,18,paper,ink,4);O(-27,-16,6,9,ink)
 O(-21,18,7,3+8*shock,ink)
 F('M-42 -24 Q-40 -79 6 -70 Q49 -68 45 -27 L18 -23 Q7 -44 -42 -24',red,ink,6)
 B(-70,-36,87,14,6,red,ink,5)
 })
 })
 })
}
function ant(x,y,s,{down=0,effort=0,walk=0,look=0,nap=0,tilt=0}={}){
 const trem=effort*sin(t*74), pulse=sin(5*t)
 G(x,y,s,0,()=>{
 O(0,-4,402,43,'#10133375');O(0,-4,296,29,'#12153460')
 let h=-335+down*186+walk*8*sin(t*22)+6*pulse+7*trem
 let ax=8*trem
 function legs(far){
 for(let j=-1;j<=1;j++){
 let phase=t*11+(j+far)*PI
 let foot=j*280+46-85*far+walk*44*sin(phase)+j*down*68
 let fy=-6-walk*54*Math.max(0,cos(phase))
 let knee=j*166+9+far*53+ax*2+j*down*108+walk*32*sin(phase+.6)
 let ky=Math.min(-57,h+122-54*Math.abs(j)+26*far+down*43)
 let start=j*68+ax
 let pts=[start,h+54,knee,ky,foot,fy-17,foot+24,fy-7]
 L(pts,ink,far?32:39);L(pts,far?'#872539':'#d53530',far?15:21)
 O(knee,ky,far?15:19,far?15:19,far?'#8c2d3e':'#eb4732',ink,6)
 if(!far){L([knee,ky+21,knee*.58+foot*.42,ky*.58+(fy-15)*.42],'#ff8c51',6);O(knee-3,ky-5,7,5,'#ffad59')}
 O(foot+17,fy-2,28,13,ink)
 }}
 legs(1)
 G(ax,h,1,0,()=>{
 G(-245,6,1,-.19+.07*pulse+.23*down,()=>{
 F('M128 -30 C60 -180 -167 -153 -182 0 C-164 151 73 152 127 29 Q148 0 128 -30Z',D(0,-120,0,130,'#ff9352',red,'#ab1f3c','#511a3c'),ink,12)
 F('M-107 -102 Q-179 -4 -107 101 Q-152 87 -180 0 Q-165 -66 -107 -102 M-6 -110 Q-78 0 -6 110 Q-12 115 -38 107 Q-120 0 -38 -113Z M65 -80 Q19 -10 67 80 L49 94 Q-1 -4 46 -95Z','#551632')
 F('M-126 -59 Q-72 -134 22 -85 Q-49 -83 -98 -49Z','#ffcc78')
 })
 O(-118,0,47,36,'#b52c38',ink,10)
 O(0,0,118,100,D(0,-110,0,100,'#ffac52','#fe4936','#9a1437'),ink,12)
 F('M-82 -42 Q-29 -115 27 -66 Q-37 -66 -67 -29Z','#ffe197')
 O(90,-8,62,76,red,ink,10)
 G(244+7*trem,-67+25*look+14*pulse+64*nap,1,tilt+.13*look+.11*down+.024*pulse,()=>{
 for(let j of [-1,1]){
 let u=sin(5*t+j)*19+30*effort*cos(15*t+j)
 let pts=[j*45,-112,j*91+u,-242+nap*58,j*(162+34*nap)+u+24,-275+u*.5+nap*190]
 L(pts,ink,21);L(pts,'#c83b34',8)
 O(pts[4],pts[5],18,23,'#ff6040',ink,8)
 }
 F('M-175 -6 C-175 -198 94 -226 154 -93 C228 87 101 159 -26 150 Q-181 136 -175 -6Z',D(0,-170,0,144,'#ff9c54','#fa432b','#d42135','#921840'),ink,12)
 F('M-140 -60 Q-90 -166 16 -142 Q-35 -130 -81 -94 Q-109 -60 -140 -60Z','#ffca7c')
 O(-131,-29,11,16,'#ffbb72')
 for(let j of [-1,1]){
 let xx=51+j*61,yy=-30+4*j
 let closed=Math.max(nap,effort*.46,Math.pow(Math.max(0,cos((t-2.1)*2.5)),140))
 G(xx,yy,j===1?.86:1,j*.08,()=>{
 if(closed>.84){F('M-42 3 Q0 34 42 2',null,ink,14)}
 else{
 G(0,0,1,0,()=>{
 O(0,0,58,77,paper,ink,9);O(19-7*nap,10+look*18,31,46,ink)
 O(9,-9+look*18,11,15,'white');O(29,20+look*18,6,6,'#89e2ed')
 },1-closed)
 }
 G(0,-86+16*effort,1,-j*(effort*.5+.08)+j*down*.4,()=>F('M-40 6 Q-10 -18 34 -4',null,ink,13))
 })
 }
 for(let j of [-1,1])G(55+j*68,104,1,j*(.25+.1*pulse-.49*effort),()=>{
 F('M0 -24 Q'+(j*56)+' 38 '+(-j*47)+' 64 Q'+(j*3)+' 24 -21 4Z','#57203a',ink,9)
 })
 if(nap>.55)O(49,92,19,11+5*pulse,ink)
 else if(effort>.28)F('M-12 94 Q45 45 102 84 L100 108 Q54 88 -12 114Z',paper,ink,7)
 else F('M-19 72 Q39 123 93 75 Q49 141 -19 72',ink,ink,7)
 for(let i=0;i<3;i++)O(-107+i*16,38+10*(i%2),5,6,'#9d203b')
 if(effort>.25)G(-144,-65+(t*134)%94,.77,-.24,()=>F('M0 -51 Q47 26 0 32 Q-46 26 0 -51','#6be8ff',ink,8))
 })
 })
 legs(0)
 })
}
const attempt=at(1)-.18,fail=at(2)-.14,lab=at(4)-.2,back=at(7)-.2,spot=at(8)-.19,drop=at(9)-.07
function street(){
 if(t<attempt){
 let z=S(t,.02,1.18),zoom=1.55-.55*z+.031*sin(2*t)
 G(540,998,zoom,0,()=>G(-540-123*(1-z),-998,1,0,()=>{
 city(0)
 ant(365-94*(1-z),1390,1.02,{look:z,walk:1-z,tilt:.07*z})
 person(868+15*z,1400,1.11,S(t,.67,1.22))
 for(let j=-1;j<=1;j++)G(864+39*j,996+10*Math.abs(j),pop(t,1.06+.06*j)*(.95+.1*sin(9*t)),.42*j,()=>F('M-12 -44 L13 -44 L4 6 L-3 6Z',yellow,ink,5))
 }))
 }else if(t<fail){
 let a=S(t,attempt,attempt+.6),z=1+.085*S(t,attempt,fail)
 G(540,1120,z,0,()=>G(-540,-1120,1,0,()=>{
 city(220+120*a);parking(966,1260,.86)
 car(1180-379*a,1410,.85,-.02*sin(17*t)*(1-a))
 ant(202+52*a,1395,.97,{look:1,walk:1-a,tilt:.1+.21*a,down:.39*a+.09*sin(10*t)*a})
 G(786,898,1,-.16,()=>title('?',0,0,226,yellow,200,0,pop(t,at(1,2),.33)))
 shine(867,1168,pop(t,3.28)*p(3.95-t,0,.32))
 }))
 }else if(t<lab){
 let u=S(t,fail,fail+.45),v=S(t,at(3)-.13,at(3,2)+.28),d=.22+.54*v+.10*sin(13*t)*v-.32*S(t,6.6,7.18)
 let z=1.05+.1*u-.18*v
 G(540+v*4*sin(t*63),1040,z,0,()=>G(-540,-1040,1,0,()=>{
 city(379+u*84);parking(97,1280,.88)
 car(820+u*646,1412,.85)
 ant(396+65*u,1398,1.08,{look:.6,effort:.54+.44*v,down:d,tilt:-.09})
 for(let j of [-1,1])for(let k=0;k<3;k++){
 let x=462+j*(390+k*22)+sin(34*t)*6,y=1190+k*28
 F('M'+x+' '+y+' q'+(j*23)+' 39 0 76',null,ink,7)
 }
 }))
 }else if(t<spot){
 let a=S(t,back,spot)
 city(74+45*a);parking(136,1267,1.04)
 car(624-104*a,1433,1.53,.015*sin(12*t))
 for(let j of [-1,1])shine(550+j*284,1020+103*j,1.24*pop(t,at(7,2)-.18+.15*j)*(.78+.19*sin(13*t)))
 }else{
 const u=S(t,spot,spot+.55),fall=p(t,drop-.36,drop),age=Math.max(0,t-drop)
 const bounce=sin(18*age)*Math.exp(-6*age)
 G(5*sin(age*82)*Math.exp(-6*age),19*sin(age*87)*Math.exp(-6*age),1,0,()=>{
 city(125+452*u)
 L([130,1320,36,1535,989,1535,853,1320],paper,15)
 parking(158,1270,1.02)
 car(577-985*u,1438,1.44)
 if(t>spot+.35&&fall<1){
 let rad=100+370*S(t,spot+.35,drop)
 O(509,1421,rad,rad*.176,'#16142d66')
 }
 if(fall>0){
 ant(510,1440-1650*(1-fall*fall)-Math.max(0,bounce)*84,1.06,{down:.12+.84*S(t,drop-.12,drop+.13),nap:S(t,drop-.06,drop+.22),tilt:.07})
 if(age>0)for(let j of [-1,1])for(let i=0;i<6;i++){
 let a=age*(1.96+.11*i)
 if(a<1)O(504+j*(235+61*i+160*a),1420-180*sin(PI*a)*(.47+i%3*.34),71*(1-a),52*(1-a),paper,ink,4)
 }
 if(age>.17)for(let j=0;j<3;j++){
 let k=pop(age,.17+j*.14);if(k>0)title('Z',803+j*51,915-j*95-age*44,71+j*21,paper,100,-.23+.18*sin(6*t+j),k)
 }
 }
 })
 }
}
function science(){
 B(0,0,1080,1920,0,D(0,0,800,1890,'#112042','#153d5f','#161a39'))
 for(let i=-10;i<28;i++){
 let v=i*80+(t*23)%80
 L([v,0,v-360,1920],'#92cdff17',2);L([0,v,1080,v],'#92cdff17',2)
 }
 O(530,1000,489,489,'#132c4b','#6dd5ee25',5)
 let m=at(5), w=at(6),sq=S(t,m-.19,m+.46)*(1-S(t,w-.17,w+.38))
 let double=S(t,at(4,1)-.15,at(4,2)+.35), mass=S(t,w-.11,w+.62)
 const size=155+43*sq-21*mass,ang=(1-sq)*(.71+.09*sin(2*t))
 let shrink=S(t,m-.27,m+.09), dim=double*(1-shrink)+S(t,m+.12,at(5,3)-.02)
 let blocks=double*(1-shrink)+mass
 function poly(arr,f){c.beginPath();for(let v of arr)c.lineTo(...v);c.closePath();c.fillStyle=f;c.fill();c.lineWidth=6;c.strokeStyle=ink;c.stroke()}
 function cube(i,j,k){
 let sc=Math.min(i?dim:1,j?dim:1,k?blocks:1)
 if(sc<.01)return
 let u=cos(ang)*size,v=sin(ang)*size,b=.54*(1-sq)
 let gap=1.08+mass*(.13+.04*sin(t*6))
 let a=(i-dim/2)*gap,h=(j-dim/2)*(gap+1.15*mass),z=(k-blocks/2)*gap
 function pt(x,y,d){
 let X=(a+sc*x),Y=(h+sc*y),Z=(z+sc*d)
 return [524+X*u-Z*v,994+Y*size+(X*v+Z*u)*b]
 }
 const p0=pt(-.5,-.5,.5),p1=pt(.5,-.5,.5),p2=pt(.5,.5,.5),p3=pt(-.5,.5,.5),p4=pt(.5,-.5,-.5),p5=pt(.5,.5,-.5),p6=pt(-.5,-.5,-.5)
 if(sq<.999){
 poly([p0,p1,p4,p6],mass>.1?'#fff8b0':'#befff9')
 poly([p1,p2,p5,p4],mass>.1?'#ed712b':'#179abe')
 }
 poly([p0,p1,p2,p3],mass>.1?yellow:mint)
 L([...pt(-.4,-.25,.5),...pt(-.4,-.4,.5),...pt(-.21,-.4,.5)],'#ffffffaa',6)
 }
 for(let j=1;j>=0;j--)for(let k=0;k<2;k++)for(let i=0;i<2;i++)cube(i,j,k)
 if(t<m-.24){
 for(let [x,y,a,start] of [[208,967,-PI/2,8.07],[384,1263,.49,8.38],[692,1253,-.49,8.74]]){
 let s=pop(t,start,.24)
 if(s>0)G(x,y,s,a,()=>{
 L([-128,0,128,0],paper,6)
 L([-112,-14,-130,0,-112,14],paper,6);L([112,-14,130,0,112,14],paper,6)
 T('2×',0,3,64,yellow,95,ink,18)
 })
 }
 }else{
 const weight=t>=w-.12
 let s=pop(t,(weight?w:m)-.12)
 if(s>0)G(520,1435,s,-.032,()=>{
 B(-363,-52,726,104,14,weight?yellow:mint,ink,7)
 T(weight?'VOLUME   2 × 2 × 2 = 8':'MUSCLE AREA   2 × 2 = 4',0,0,65,ink,665)
 })
 }
 
 for(let j=0;j<2;j++)L([160,572+j*8,881,572+j*8],'#70a0b9',2)
 T('SQUARE–CUBE LAW',520,575,48,paper,564,'#142e4f',21)
}
if(t>=lab&&t<back)science()
else street()
for(let cut of [lab,back]){
 let q=p(t,cut-.16,cut+.16)
 if(q>0&&q<1)G(540,(-410+2770*q),1,-.18,()=>{
 B(-900,-300,1800,600,0,yellow,ink,12)
 for(let i=0;i<12;i++)L([-750+i*136,-85,-640+i*136,-85],ink,7)
 })
}
}
