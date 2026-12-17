const {c,frame,W,H,createCanvas,tau,reset,random,ink,group,fade,mask,grad,glow,P,L,B,O,poly,line,text,star}=require('./ink')
function plank(x,y,w,h){
 B(x,y,w,h,grad(x,y,x,y+h,'#d88747','#914235','#5e2b31'),5,'#371d2b',4)
 line(x+6,y+4,x+w-6,y+4,'#fdbe72',3)
 for(let i=0;i<15;i++){let a=x+random()*(w-67),b=y+random()*(h-10)+6;line(a,b,a+random()*63,b,'#47142656',1+random()*2)}
}
function plant(x,y,s){
 group(x,y,s,0,()=>{
  for(let i=0;i<17;i++)group(0,-73,.56+.55*random(),(random()-.5)*2.95,()=>{
   P('M0 0 Q-52 -59 7 -130 Q43 -51 0 0','#183b40','#232138',3)
   P('M0 0 Q-36 -65 7 -130 Q-2 -75 0 0',i%2?'#91b454':'#46966a')
   L('M0 0 Q-7 -54 6 -114','#fece6c88',2)
  })
  P('M-61 -75 L-44 -6 Q-4 7 44 -6 L61 -75Z',grad(-56,0,55,0,'#6f3040','#c95732','#ffab55'),'#411e2b',4)
  B(-67,-92,134,25,'#e07540',7,'#411e2b',4)
  for(let i=-2;i<3;i++)poly([[i*19,-55],[i*19+8,-40],[i*19,-26],[i*19-8,-40]],'#ffce73')
 })
}
function book(x,y,h,w,col,a){
 group(x,y,1,a,()=>{
 B(0,-h,w,h,col,5,'#391f31',4)
 B(4,-h+3,w*.25,h-7,'#fff2932c',3)
 for(let j of [12,21,h-14,h-29])line(2,-j,w-2,-j,'#f3b867',3)
 B(w*.2,-h*.72,w*.6,h*.32,'#ffe29f',2)
 for(let j=0;j<3;j++)B(w*.29,-h*.68+j*7,w*.43,2,'#a64231')
 })
}
function room(){
 reset(18)
 B(0,0,W,H,grad(0,0,730,1460,'#352640','#984039','#ffb151','#8d3935'))
 for(let j=0;j<16000;j++)O(random()*W,random()*H,random()*3,random()*1.4,'#ffdf8b16')
 for(let x of [28,522,1056]){B(x,0,44,1580,'#542534');B(x+4,0,5,1580,'#b44e38')}
 for(let i=0;i<8;i++)plank(0,1380+i*91,W,92)
 // Indigo window and moonlit tiled roofs
 B(-100,160,598,985,'#3b2130',16,'#de8151',7)
 B(-30,186,500,913,grad(0,173,0,1050,'#161747','#294594','#699cce'))
 glow(108,335,182,'#83d8ff92')
 O(108,335,56,56,'#fff7c1')
 for(let j=0;j<100;j++) O(random()*469,185+random()*610,random()*2+1,1.3,'#fffbe8ad')
 for(let j=-1;j<=2;j++)group(j*166,613+random()*240,1,0,()=>{
  B(0,0,200,433,'#2a3762')
  poly([[-20,14],[18,-99],[181,-99],[219,14]],'#1d2448')
  for(let i=0;i<4;i++)B(21+i*39,41,25,64,i%3?'#ffb14c':'#171b3a',4)
 })
 for(let i=0;i<3;i++)B(-49,469+i*315,528,22,'#382138')
 B(262,182,24,932,'#291e37')
 L('M277 182V1100 M0 468H469','#6b7ea8',4)
 plank(-20,1098,543,43)
 // Gilded floral arch on the window frame
 P('M-20 187H477 V422 Q411 305 377 325 Q370 230 254 232 Q223 231 208 203 Q188 233 143 233 Q39 238 33 328 Q-25 296 -56 440Z','#562534','#d07642',7)
 // Shelves
 for(let j=0;j<3;j++){
  const y=410+354*j
  B(596,y-210,495,264,grad(0,y-215,0,y,'#57263700','#452133a9'))
  if(j===0)plant(930,y,1.02)
  if(j===1)plant(654,y,.89)
  let x=j===1?745:583
  for(let k=0;k<6;k++){
   const w=27+random()*21
   book(x,y,149+58*random(),w,['#185059','#b4492a','#d38e32','#395549','#76253b','#34547c'][(k+j)%6],k===5?.18:0);x+=w+3
  }
  P('M600 '+(y+21)+'v90l88 -90 M979 '+(y+21)+'v90l88 -90','#462333')
  plank(556,y,559,35)
 }
 // Diwali garland
 L('M-20 49 Q247 255 528 55 Q781 245 1120 24','#322132',6)
 for(let j=0;j<2;j++)for(let i=0;i<8;i++){
  const t=(i+.52)/8,x=j?528+t*592:-20+t*548,y=50+395*t*(1-t)-j*23*t
  B(x-7,y-6,14,24,'#492735',3)
  glow(x,y+24,68,'#ff8b1ee5');O(x,y+25,12,18,'#ffbd39');O(x-2,y+21,9,15,'#fff9b9')
 }
 glow(945,1092,668,'#ff9e3580')
 const plate=createCanvas(W,H)
 const b=plate.getContext('2d');b.filter='blur(4px)';b.drawImage(frame,0,0)
 c.drawImage(plate,0,0)
 for(let i=0;i<85;i++)O(random()*W,random()*H,random()*3,random()*3,'#ffda788a')
}
function desk(){
 P('M353 1312H1170V1704H254Z',grad(450,1450,1010,1560,'#a8482e','#ee9441','#e37932'),'#38192e',8)
 for(let x of [312,1008]){B(x,1680,86,400,'#602432',8,ink,7);B(x+6,1690,16,380,'#954033')}
 for(let j=0;j<65;j++){let x=367+random()*795,y=1317+random()*372;line(x,y,x+random()*115,y,'#90302b6e',2)}
 plank(242,1692,910,76)
 // Warm pool of lamplight
 glow(795,1427,467,'#ffdf6099')
 group(682,1528,1.07,-.095,()=>{
  O(5,23,324,149,'#62273370')
  P('M-312 111L-232 -133Q-102 -166 1 -125Q154 -171 240 -130L311 116Q151 80 0 131Q-108 77 -312 111','#713134',ink,7)
  for(let j=3;j>=0;j--)group(0,j*7,1,0,()=>{
   P('M-301 85L-230 -148Q-88 -186 0 -128Q94 -186 237 -144L300 83Q142 43 0 105Q-131 35 -301 85',j?'#eba966':'#fff4bd','#8b473b',3)
  })
  P('M0 105Q-35 63 -41 -145L0 -128Q33 -149 59 -149Q13 -14 0 105','#ebba754d')
  L('M0 -128V104','#b67550',3)
  for(let j=0;j<9;j++)for(let s of [-1,1])L('M'+s*22+' '+(-102+j*21)+'q'+s*93+' -34 '+s*(180+6*j)+' -15','#b29486',1.7)
  for(let j=0;j<6;j++)text(['12 + 8 = 20','7 × 8 = 54','26 + 1 = 27','14 ÷ 2 = 7','9 + 6 = 15','6 × 7 = 42'][j],-133,-105+j*21,16,'#5b5663','Georgia')
 })
}
function lamp(){
 group(1089,1005,1,-.44,()=>{
  P('M-140 41Q-123 -53 -52 -101L-39 -153H39L50 -101Q121 -51 140 41Z',grad(-92,0,119,0,'#48b2a7','#266174','#17253d'),ink,8)
  L('M-110 -6Q-91 -55 -44 -78','#adf7d3',9)
  O(0,36,140,38,'#ffcb57',ink,7);O(0,38,121,30,'#fff6ba')
  O(0,48,62,38,'#fffbe1')
  glow(0,64,237,'#ffdd7399')
 })
}
module.exports={room,desk,lamp}
