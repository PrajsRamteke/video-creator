import * as T from 'three'
import {add,mat,mesh,egg,box,group,ring,cyl,tube,canvas,V,lit,tau,pi,rand} from './kit.js'
const navy='#28203d',milk='#fff1ca',wood='#b35932',sun='#ffad26',mint='#12ae9a'
function plant(g,x,y,z,scale){
 const p=group(g,x,y,z);p.scale.setScalar(scale)
 cyl(p,milk,0,.217,0,.283,.211,.43)
 cyl(p,'#f9803a',0,.358,0,.316,.302,.104)
 cyl(p,'#653442',0,.414,0,.275,.281,.029)
 for(let i=0;i<10;i++){
  const a=group(p,0,.403,0);a.rotation.y=i*2.4
  const h=.357+rand()*.331,r=.13+rand()*.36
  tube(a,'#195450',[[0,0,0],[0,h*.651,.112],[0,h,r]],.017,12,7)
  egg(a,['#007c67','#48ba70','#168963','#559d36'][i%4],0,h,r,.135,.318,.049).rotation.x=.574+.74*rand()
 }
}
function print(g,x,y,z,s){
 const p=group(g,x,y,z);p.scale.setScalar(s)
 box(p,wood,0,0,0,1.56,1.968,.112,.043)
 const map=canvas(512,660,c=>{
  c.fillStyle='#fff6d6';c.fillRect(0,0,512,660)
  c.fillStyle='#ffd783';c.fillRect(27,27,458,606)
  c.beginPath();c.rect(27,27,458,606);c.clip()
  c.fillStyle='#ff5846';c.beginPath();c.arc(331,209,112,0,tau);c.fill()
  for(let i=0;i<3;i++){
   c.fillStyle=['#e77e35','#159999','#20476b'][i];c.beginPath()
   c.moveTo(-20,278+i*118);c.quadraticCurveTo(145,156+i*266,389,398+i*36)
   c.lineTo(529,289+i*68);c.lineTo(533,655);c.lineTo(-20,652);c.fill()
  }
 })
 mesh(p,new T.PlaneGeometry(1.466,1.85),mat('white',{map}),0,0,.062)
}
function stack(g,x,y,z){
 for(let i=0;i<4;i++){
  const b=group(g,x,y+.069+i*.148,z);b.rotation.y=Math.sin(i*4)*.182
  box(b,[mint,'#d9423a',navy,sun][i],0,0,0,.796,.138,.497,.025)
  for(let j of [-1,1])box(b,milk,j*.263,0,.251,.021,.088,.012)
 }
}
function studio(scene){
 const g=group(scene)
 const paint=mat('#ffce91'),shutter=mat('#dc693b')
 box(g,paint,0,3,-3.6,24,12,.25)
 box(g,'#338a91',0,.634,-3.438,24,1.268,.13)
 box(g,'#0d5363',0,1.259,-3.374,24,.077,.11)
 for(let j=0;j<26;j++)box(g,'#ca7942',0,-.083,j*.575-3.3,18,.166,.572,.009)
 const rug=group(g,0,.009,0)
 cyl(rug,'#196796',0,0,0,2.324,2.324,.013)
 for(let i=0;i<3;i++)ring(rug,i===1?'#e96849':milk,0,.009,0,2.242-.064*i,.014).rotation.x=pi/2
 const window=group(g,-1.919,2.971,-3.322)
 const city=[]
 box(window,wood,0,0,0,3.226,4.383,.225,.08)
 const sky=lit('#8de1ff')
 box(window,sky,0,0,.129,3.072,4.18,.06)
 for(let j=0;j<10;j++){
  const h=.709+rand()*1.43,x=-1.364+.3*j
  const m=lit(['#60a6d0','#99bedc','#629bcc'][j%3])
  box(window,m,x,-2.081+.5*h,.179,.3,h,.022)
  for(let k=0;k<Math.floor(h/.244);k++)box(window,lit(k%3?'#ffe78e':'#d6f8ff'),x,-1.94+.228*k,.198,.142,.101,.012)
  city.push(m)
 }
 for(let s of [-1,1]){
  box(window,milk,.656*s,0,.217,.082,4.211,.107,.017)
  for(let j=0;j<5;j++)egg(window,shutter,(1.397+j*.118)*s,.01,.214,.149,2.283,.124)
 }
 box(window,milk,0,.172,.211,3.13,.086,.097,.009)
 box(window,wood,0,-2.124,.224,3.742,.114,.43,.032)
 print(g,1.081,3.451,-3.391,1.061)
 for(let i=0;i<3;i++){
  box(g,wood,3.166,1.568+i*1.146,-3.082,2.127,.109,.733,.025)
  stack(g,2.814,1.631+i*1.146,-3.074)
  plant(g,3.699,1.627+i*1.146,-3.143,.596)
 }
 const table=group(g,1.227,1.257,-1.891)
 box(table,'#dc8642',0,0,0,3.851,.181,1.236,.062)
 for(let s of [-1,1])for(let j of [-1,1])box(table,wood,1.659*s,-.65,j*.39,.129,1.288,.136,.012)
 stack(table,.172,.094,.116)
 const lamp=group(table,-1.295,.109,0)
 cyl(lamp,navy,0,.044,0,.218,.221,.088)
 tube(lamp,navy,[[0,.034,0],[-.146,.556,0],[.167,1.001,0]],.038)
 cyl(lamp,sun,.204,.932,0,.147,.311,.323).rotation.z=.373
 egg(lamp,lit('#fff8c3'),.266,.783,0,.147,.114,.118)
 const light=add(lamp,new T.PointLight(0xffa83a,2,3),.319,.661,.076)
 plant(table,1.233,.109,-.048,.86)
 plant(g,-1.926,0,-.942,1.65)
 return (visible,night)=>{
  g.visible=visible
  light.intensity=night?6:.74
  sky.color.set(night?'#273774':'#90e6ff')
  city.forEach((m,j)=>m.color.set(night?['#22234f','#364b8b','#1e2b65'][j%3]:['#60a6d0','#99bedc','#629bcc'][j%3]))
  paint.color.set(night?'#6574b4':'#ffcc96')
  shutter.color.set(night?'#572d66':'#dd6535')
 }
}
function platform(scene){
 const g=group(scene)
 box(g,'#92bcc8',0,-.097,0,19,.191,19)
 box(g,'#074a69',0,3,-4.1,24,6,.3)
 for(let j=-5;j<=5;j++){
  box(g,'#20858c',j*2,2.9,-3.91,1.945,5.68,.048)
  box(g,'#ffad23',j*2,1.442,-3.798,2,.15,.05)
  box(g,lit('#fffbc8'),j*2,4.506,-3.853,1.926,.088,.092)
 }
 const train=group(g,0,0,-2.794)
 box(train,milk,0,1.834,0,32,3.634,1.37,.16)
 for(let i=-7;i<=7;i++){
  box(train,'#182c58',i*2,2.227,.694,1.746,1.327,.124,.06)
  box(train,'#468da4',i*2,2.233,.76,1.591,1.209,.083,.04)
  box(train,'#84c5cd',i*2-.231,2.217,.811,.174,1.172,.034).rotation.z=-.347
 }
 box(train,'#f95c39',0,1.174,.719,32,.248,.071)
 box(train,'#142742',0,.37,.714,32,.675,.057)
 for(let j=-4;j<=4;j++)box(g,sun,j*1.1,.006,-1.412,1.057,.018,.186,.008)
 return (on,t)=>{g.visible=on;train.position.x=(t-14.6)*5.72}
}
export function environments(scene){
 const room=studio(scene),rail=platform(scene)
 const graphic=group(scene),palette=['#5525b7','#009da1','#263462','#492099']
 const washes=palette.map((col,i)=>new T.MeshBasicMaterial({map:canvas(512,768,(c,w,h)=>{
  const ramp=c.createRadialGradient(245,340,12,256,360,418)
  ramp.addColorStop(0,['#d6a7ff','#a8ffde','#6c8eea','#aa7aff'][i]);ramp.addColorStop(1,col)
  c.fillStyle=ramp;c.fillRect(0,0,w,h)
 })}))
 const backdrop=mesh(graphic,new T.PlaneGeometry(15,15),washes[0],0,2,-4)
 const orbit=group(graphic,0,2.353,-1.795)
 for(let j=0;j<5;j++){
  const m=new T.MeshBasicMaterial({color:0xfff5fc,transparent:true,opacity:.168,depthWrite:false})
  const circ=ring(orbit,m,0,0,0,1.546+j*.746,.018+j*.006)
  circ.scale.y=1.207
 }
 for(let j=0;j<38;j++){
  const a=rand()*tau,r=1.343+rand()*3.643,w=.017+rand()*.034
  const obj=box(orbit,lit(j%3?'#fff0cf':'#c3afff'),r*Math.cos(a),r*Math.sin(a),rand()*.687,w,w*2.334,w,.007)
  obj.rotation.z=a
 }
 const key=add(scene,new T.DirectionalLight(0xffecd9,2.168),-4,6,5)
 key.castShadow=true;key.shadow.mapSize.set(2048,2048)
 Object.assign(key.shadow.camera,{left:-5,right:5,bottom:-5,top:5,near:.1,far:22});key.shadow.camera.updateProjectionMatrix()
 key.shadow.normalBias=.007;key.shadow.bias=-.00018
 const rim=add(scene,new T.DirectionalLight(0xffebba,3.65),3.74,4.324,-4.13)
 const soft=add(scene,new T.HemisphereLight(0xfff2e4,0xffbfa8,.49))
 const front=add(scene,new T.PointLight(0x76d4ff,0,3),-.424,2.316,1.28)
 return (id,t)=>{
  const night=id==='night',i=Number.isInteger(id)?id:-1
  room(id==='home'||night,night);rail(id==='train',t);graphic.visible=i>=0
  if(i>=0){backdrop.material=washes[i];orbit.rotation.z=t*(i===3?.568:.114);orbit.scale.setScalar(1+.062*Math.sin(3*t))}
  key.intensity=night?.791:2.08;key.color.set(night?'#91a5ff':'#ffebd5')
  soft.intensity=night?.208:.453;rim.color.set(night?'#86a9ff':i>=0?'#ffd6ff':'#fff1c1')
  rim.intensity=night?2.28:3.235
  scene.environmentIntensity=night?.106:.239
  front.intensity=night?1.427:0
 }
}
