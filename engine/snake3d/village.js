// Reusable stick cast. All accessory positions are local to the head or upper body.
import * as T from 'three'
import {V,pi,tau,mat,mesh,egg,group,ring,tube,box,surface,canvas,cyl,cloth} from './kit.js'

const gold=mat('#ffbb32',{roughness:.32,metalness:.43}),rose='#eb1656',violet='#722495'
const wire=(g,m,x,y,z,r,w)=>ring(g,m,x,y,z,r,w).rotateX(pi/2)
function flower(g,x,y,z,r,c){
 const bud=group(g,x,y,z)
 for(let i=0;i<6;i++)egg(bud,c,r*.65*Math.sin(i*pi/3),r*.65*Math.cos(i*pi/3),0,r*.39,r*.43,r*.34)
 egg(bud,gold,0,0,r*.23,r*.49,r*.49,r*.29)
 return bud
}
function gamcha(head){
 const fabric=cloth('#fff1ce','#c12832',true)
 const wrap=group(head,0,.499,0)
 wrap.rotation.z=.048
 egg(wrap,fabric,0,.048,0,.643,.224,.48)
 for(const s of [-1,1]){
  const band=group(wrap,0,s*.052,0)
  band.rotation.z=-s*.098
  surface(band,fabric,88,16,(u,v)=>{
   const a=u*tau, r=1-.21*v+.035*Math.sin(pi*v)
   return V(.766*r*Math.sin(a),.208*(v-.5)+.026*Math.cos(a*2),.581*r*Math.cos(a))
  })
 }
 const knot=group(wrap,-.643,-.094,.07)
 for(const s of [-1,1]){
  const end=box(knot,fabric,-.081,-.176,s*.062,.14,.386,.107,.045)
  end.rotation.z=-.37+s*.23
 }
 egg(knot,'#ca3333',0,0,0,.125,.123,.139)
}
function bow(head){
 const g=group(head,.336,.58,.146)
 g.rotation.z=-.41
 for(const s of [-1,1]){
  egg(g,rose,.146*s,.021,0,.193,.156,.081).rotation.z=.27*s
  egg(g,'#ac1241',.132*s,.011,.069,.08,.029,.02).rotation.z=.29*s
  for(const [x,y] of [[.246,.084],[.267,-.017]])egg(g,'#ffdaa2',x*s,y,.065,.023,.023,.016)
 }
 egg(g,gold,0,0,.063,.095,.1,.075)
 egg(g,'#ffd17e',-.023,.024,.135,.032,.035,.015)
}
function bun(head){
 const hair='#321b29'
 egg(head,hair,0,.381,-.307,.732,.324,.392)
 egg(head,hair,.169,.589,-.467,.382,.31,.302)
 for(let i=0;i<10;i++)flower(head,.169+.366*Math.cos(i*tau/10),.572+.042*Math.sin(i*tau/10),-.45+.29*Math.sin(i*tau/10),.076,'#fff5c2')
 flower(head,.57,.53,-.292,.148,'#ff7426')
 for(const s of [-1,1]){
  const e=group(head,s*.789,-.151,.11)
  egg(e,gold,0,0,0,.058,.058,.048)
  ring(e,gold,0,-.076,0,.054,.015)
  cyl(e,gold,0,-.153,0,.038,.096,.085)
  egg(e,'#fff7c6',0,-.215,0,.034,.046,.034)
 }
}
function print(base,trim){
 const map=canvas(1024,512,c=>{
  c.fillStyle=base;c.fillRect(0,0,1024,512)
  c.fillStyle=trim;c.fillRect(0,443,1024,69)
  c.fillStyle='#ffce59'
  for(const y of [28,44,428,448,495])c.fillRect(0,y,1024,8)
  for(let x=0;x<1024;x+=32){
   c.save();c.translate(x,475);c.rotate(pi/4);c.fillRect(-7,-7,14,14);c.restore()
  }
  for(let j=0;j<4;j++)for(let i=0;i<10;i++){
   c.save();c.translate(102.4*(i+.5*(j%2)),105+91*j)
   for(let a=0;a<5;a++){
    c.rotate(tau/5);c.beginPath();c.ellipse(0,11,4.7,7,0,0,tau);c.fill()
   }
   c.restore()
  }
 })
 return mat('white',{map,side:T.DoubleSide})
}
function dress(torso,mom){
 const fabric=print(mom?violet:rose,mom?'#b73475':'#ff8426')
 const n=mom?1.31:1.08
 surface(torso,fabric,96,32,(u,v)=>{
  const a=(u-.5)*tau, w=(1-v)
  const r=.376+.132*w+.022*Math.cos(a*16)*w*w+.041*Math.sin(pi*w)
  return V(Math.sin(a)*r,.395-w*n+.011*w*Math.sin(8*a),Math.cos(a)*r*.86)
 })
 if(mom){
  // Pallu curves around the chest from the shoulder to the opposite hip.
  const sash=print('#9a32ad','#d0255c')
  surface(torso,sash,64,16,(u,v)=>{
   const a=-1.4+2.66*u
   return V(.482*Math.sin(a),.058-.63*(u-.5)+.333*(v-.5),.433*Math.cos(a))
  })
  box(torso,violet,-.35,-.178,-.244,.29,1.2,.084,.041).rotation.z=-.105
  flower(torso,-.29,.29,.363,.082,'#ffae26')
 }else{
  const scarf=wire(torso,'#ff9717',0,.376,0,.378,.072)
  scarf.rotation.y=-.123
  for(const h of [.185,.122])tube(torso,gold,[[-.33,.338,.205],[-.225,h+.045,.363],[0,h,.411],[.225,h+.045,.363],[.33,.338,.205]],.023)
  flower(torso,0,.098,.423,.084,'#fff8bc')
 }
 const wrists=[-1,1].map(()=>group(torso))
 for(const w of wrists)for(let i=0;i<3;i++)wire(w,i===1?'#06ad95':gold,0,i*.041,0,.071,.021)
 return q=>wrists.forEach((w,i)=>{
  const hand=i?q.right:q.left
  w.visible=!!hand
  if(!hand)return
  const dir=V(...hand.elbow).sub(V(...hand.end)).normalize()
  w.position.copy(V(...hand.end)).addScaledVector(dir,.103)
  w.quaternion.setFromUnitVectors(V(0,1,0),dir)
 })
}
function kurta(torso){
 const teal=cloth('#23868c','#ffcf78')
 surface(torso,teal,64,24,(u,v)=>{
  const a=u*tau,r=.35+.112*Math.sin(pi*v)+.073*(1-v)**4
  return V(r*Math.sin(a),v*1.01-.578,r*.876*Math.cos(a))
 })
 tube(torso,'#113e52',[[0,.444,.334],[0,.299,.393],[0,-.055,.405]],.033)
 for(let j=0;j<3;j++)egg(torso,gold,0,.233-j*.122,.419,.027,.027,.019)
 const patch=box(torso,'#ffc048',-.251,-.244,.34,.177,.182,.021,.009)
 patch.rotation.set(0,-.56,-.18)
 for(let i=-1;i<=1;i++)box(patch,'#872a26',.055*i,.082,.015,.014,.064,.009)
 const bowl=group(torso)
 const steel=mat('#c6d8de',{roughness:.28,metalness:.78,side:T.DoubleSide,envMapIntensity:1.45})
 const profile=[[0,0],[.168,0],[.234,.021],[.302,.061],[.361,.136],[.394,.238],[.398,.292],[.377,.288],[.365,.204],[.327,.124],[.26,.068],[.16,.033],[0,.033]]
 mesh(bowl,new T.LatheGeometry(profile.map(a=>new T.Vector2(...a)),96),steel)
 wire(bowl,steel,0,.291,0,.398,.023)
 wire(bowl,steel,0,.218,0,.39,.009)
 wire(bowl,steel,0,.19,0,.383,.009)
 return q=>{
  bowl.visible=!!q.bowl
  if(bowl.visible){
   bowl.position.copy(V(...q.right.end)).add(V(0,.071,0))
   bowl.rotation.set(q.bowl[0],0,q.bowl[1])
  }
 }
}
export const cast={
 bihari:{size:1,skin:'#9ac74c',accent:'#4b9238',blush:'#d1db53',hat:gamcha,stubble:true,costume:kurta},
 girl:{size:.709,skin:'#fbb83d',accent:'#f27b30',blush:'#ff6643',lashes:true,hat:bow,costume:g=>dress(g,false)},
 mummy:{size:.985,skin:'#71ce82',accent:'#259365',blush:'#fe9768',lashes:true,bindi:'#dc1633',hat:bun,costume:g=>dress(g,true)}
}
