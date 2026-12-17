// Original cover illustrations. The camera and expressions are independent of the episode edit.
module.exports=async function({N,id,film,c,actors,rig,layer,plate,G,U,L,P,E,R,ink,red,gold,cream,blue,green,grad,halo,stars,boat,tower,flower,shadow,flag,pin,shell,cup,chime,props,umbrella,fs,out}){
 const {sin,cos,PI}=Math,navy='#201844',white='#fffdf1',yellow='#ffdb34',pink='#ff4279'
 const [who,top,bottom,deep,bright,side]=[
 [],['H','MISSING','A NOTE?','#143281','#00d1da',1],
 ['K','MY BAG','WALKS?!','#bd284f','#ffb831',-1],
 ['R','SQUARE','WHEELS?!','#523592','#a07af2',1],
 ['P','WHO TOOK','THE WIND?','#007274','#42d995',-1],
 ['Z','DID I','WIN?','#bd2e46','#ff9428',1],
 ['E','WHO SAID','PICKLE?','#243c9a','#26bfe1',-1],
 ['T','AN OCEAN','IN HERE?','#12538b','#00d1b9',1],
 ['G','DUCK','EGGS?!','#602584','#ed70b2',-1],
 ['S','TOO','TINY?','#ca452a','#ffb438',1],
 ['M','THE LAST','NOTE!','#232056','#8a53d8',-1]][N]
 await Promise.all([...new Set([who,'H','M','B'])].map(rig))
 c.setTransform(1.5,0,0,1.5,0,0);c.lineJoin=c.lineCap='round'
 const obj=side>0?920:351,face=side>0?304:976
 R(0,0,1280,720,0,grad(0,715,deep,bright))
 halo(obj,500,580,'#fff797a6')
 G(obj,470);for(let i=0;i<19;i++){c.rotate(2*PI/19);P('M0 0L-108 -1350H93Z','#ffffff15')}U()
 for(let i=0;i<65;i++){let x=640+640*sin(783*i+N),y=360+357*cos(i*9);E(x,y,i%7+1,i%7+1,'#ffffff51')}
 for(let i=0;i<3;i++){G(0,608+i*64);P('M-20 0Q135 -95 340 0T698 0T1060 0T1440 0V220H-20Z',[deep+'67',deep+'9a',deep][i],'#ffffff4b',6);U()}
 function bigface(w,x,y,size,dir,tilt,exp){
 let a=actors[w],b=a.ink
 G(x,y,tilt,dir*size,size);c.translate(-116,-100)
 if(w==='S')layer(a,'tail')
 layer(a,'body')
 G(46,201,.23);E(0,0,19,44,a.fur,b,4);U()
 layer(a,'ears')
 P(a.outline,null,white,9)
 layer(a,'base');layer(a,'face')
 let [mx,my]=a.mouth
 for(let i=0;i<2;i++){
 let [u,v]=a.eyes[i];G(u,v+(i?0:3)+(w==='S'?16:0),-.08,w==='S'||w==='G'?1:1.14)
 G(0,-24-(i?3:0),exp===1?.31*(1-i*2):.22*(2*i-1));P('M-11 2Q-1 -6 10 0',null,b,4.3);U()
 if(exp===3&&i===0)P('M-13 3Q-3 -13 13 2',null,b,5)
 else{
 E(0,0,16,19,white,b,1.8);E(5,3,10.5,13,navy);E(4,7,7,6,'#533452');E(6,1,8.5,9,navy)
 E(8,-3,4.4,4.4,'white');E(0,6,2,2,white)
 }U()}
 G(mx,my,-.12,w==='G'?.70:1)
 if(exp===0){E(0,1,13,16,'#451932',b,3);E(-1,10,8,4,'#ff7e8d')}
 if(exp===1)P('M-16 0Q-3 10 17 -6',null,b,4.2)
 if(exp>=2){P('M-23 -8Q0 -2 24 -10C19 32 -16 28 -23 -8Z','#46162f',b,3)
 P('M-19 -6Q2 -2 20 -8L18 -2Q0 5 -17 -1Z',white);P('M-11 11Q0 1 12 10Q2 22 -11 11Z','#ff788f')}
 U()
 if(exp===0){G(51,145,-.21);E(0,34,18,37,a.fur,b,4);for(let r=-1;r<=1;r++)E(10*r,10-4*cos(r*2),8,12,a.fur,b,3);E(0,20,16,12,a.fur);U()}
 U()
 }
 function label(s,x,y,px,w,col,r){
  G(x,y,r);c.textAlign='center';c.font=px+'px Lilita'
  for(let [z,b,k] of [[24,navy,9],[20,navy,0],[5,white,0]]){
   c.strokeStyle=b;c.lineWidth=z;c.strokeText(s,0,k,w)}
  c.fillStyle=col;c.fillText(s,0,0,w);U()
 }
 function accent(x,y,r=.04,z=1){
  G(x,y,r,z);for(let i=-1;i<=1;i++){G(0,0,i*.47);L(0,-20,0,i?-52:-75,navy,18);L(0,-20,0,i?-52:-75,yellow,10);U()}U()
 }
 function note(x,y,z,ang,col){
  G(x,y,ang,z);P('M0 0V-76Q36 -76 40 -34L11 -45V-3Q11 25 -26 22Q-47 -1 0 0Z',col,navy,6);U()
 }
 if(N===10){
  tower(665,658,.94,true)
  bigface('H',248,434,2.42,1,-.11,2)
  bigface('M',1008,424,2.45,-1,.12,2)
  note(579,437,1.12,.32,yellow);note(722,334,.82,-.22,pink);boat(632,651,1.29,1.2,true)
  stars(642,447,1.1,13,193)
  label('THE LAST NOTE!',640,174,157,1100,yellow,-.028)
 }else{
 let size=[0,2.98,2.89,2.89,2.8,2.96,2.87,2.8,3.18,2.93][N]
 bigface(who,face,N===4?426:N===8?342:354,size,side,-side*.136,[0,0,0,1,2,2,0,1,0,0][N])
 if(N===1){
  G(obj+14,453,-.12,1.34);c.translate(-640,-244);chime(1.75,1.04);U()
  label('?',obj+184,552,176,110,yellow,.18);note(693,539,.81,-.4,pink)
 }else if(N===2){
  G(obj,552,.12,1.44)
  for(let v of [-1,1]){for(let k=0;k<3;k++){let a=v*(67+k*23);L(v*48,8,a,37,navy,10);L(a,37,a+v*12,59,navy,9)}
   G(104*v,0,.54*v,v,1);L(-33,13,8,-24,navy,12);P('M0 0Q-50 -43 4 -68L14 -39L31 -66Q71 -9 0 0Z',red,navy,5);U()}
  E(0,5,81,47,red,navy,6);for(let v of [-1,1]){E(v*31,-3,19,24,white,navy,4);E(v*31+6,0,9,13,navy)}
  P('M-11 25Q0 35 14 24',null,navy,5)
  G(0,-44,-.19)
  E(0,-105,67,57,null,navy,21);E(0,-105,67,57,null,gold,9)
  R(-112,-119,224,122,22,'#00787c',navy,7)
  P('M-111 -103Q0 -40 111 -103V-57Q0 5 -111 -57Z','#48e0cc',navy,6)
  E(0,-43,15,15,yellow,navy,5);U();U()
  accent(obj+181,420,.93,.83)
 }else if(N===3){
  G(obj+13,524,.17,1.28);R(-169,-149,338,85,13,'#19cdb9',navy,8);R(-149,-134,293,17,6,'#91fff3')
  G(0,0,.22);R(-101,-101,202,202,9,red,navy,9);R(-81,-81,162,162,5,null,'#ffa34e',10);E(0,0,31,31,yellow,navy,8);U();U()
  accent(673,544,-1.15)
 }else if(N===4){
  G(obj,495,.06,1.62);c.translate(-640,-300);pin(2,.35,300);U()
  P('M44 430Q72 408 143 433M52 460Q97 445 163 468M492 589Q631 657 608 576Q589 550 559 581',null,white,12)
 }else if(N===5){
  G(obj,507,.24,.93);R(-41,-228,82,62,8,yellow,navy,9);E(0,0,184,184,gold,navy,12);E(0,0,151,151,white,navy,9)
  for(let i=0;i<12;i++){c.rotate(PI/6);L(0,-114,0,-134,navy,9)}
  L(0,0,-65,-63,navy,20);L(0,0,70,-110,red,19);E(0,0,17,17,navy);U();accent(1157,420,.9)
 }else if(N===6){
  G(obj+27,472,.55,1.44);R(-74,-144,148,288,73,'#9ddb3a',navy,8);for(let i=0;i<12;i++)E(sin(i*4.3)*49,i*18-105,7,9,'#5b9d21')
  for(let r of [-1,1]){E(29*r,-30,19,25,white,navy,4);E(29*r+6,-27,10,16,navy)}E(0,18,14,19,navy);U()
  for(let i=0;i<3;i++){G(484+i*38,516);P('M-13 -38Q27 -17 3 36',null,white,10);U()}
 }else if(N===7){
  G(obj,656,.16,1.04);shell(0,0,2.55,-.16)
  P('M-167 -126C-241 -264 -39 -360 39 -269Q-45 -285 -12 -208Q82 -150 177 -224Q208 -94 81 -75Q8 -41 -167 -126Z','#00a7dd',navy,8)
  P('M-174 -142Q-199 -318 36 -268Q-49 -333 -132 -268Q-212 -223 -174 -142Z',white);boat(40,-179,.58,2);U()
  stars(obj,466,4,9,237)
 }else if(N===8){
  G(obj,534,.055,1.07);P('M-279 117Q-209 -150 0 -113Q222 -150 279 117Q161 47 93 118Q0 51 -93 118Q-197 62 -279 117Z','#16c4a3',navy,8);P('M-92 113Q-118 -39 0 -114Q116 -39 93 118Q0 51 -92 113',red,navy,7)
  E(0,-130,92,48,yellow,navy,7);E(45,-194,53,53,yellow,navy,7);E(56,-198,10,13,navy);E(104,-181,29,13,'#ff7d26',navy,6);E(-24,-122,41,24,'#ff9d24');U()
  G(149,282,-.24,1.64);P('M0 -13C-6 17 -81 85 0 95C81 85 6 17 0 -13Z','#4edfff',navy,5);E(-12,61,6,15,white);U();accent(545,364,.68)
 }else if(N===9){
  G(obj,469,.16);E(0,0,174,174,'#67dbfc',navy,20);E(0,0,149,149,'#cbfdff',navy,7);L(125,135,232,248,navy,58);L(125,135,232,248,red,36)
  flag(-76,577-469,.82,.2);P('M-135 -30Q-95 -141 31 -132',null,white,14);U();accent(716,385,-.68)
 }
 label(top,obj,129,N===5||N===9?139:113,615,white,-.056)
 label(bottom,obj,252,139,634,yellow,-.056)
 }
 fs.writeFileSync(out+'thumbnail.png',film.toBuffer('image/png'))
}
