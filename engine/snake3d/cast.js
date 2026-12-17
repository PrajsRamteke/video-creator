import * as T from 'three'
import {V,group,mat,egg,box,ring,tube,skin,cloth,canvas,pi,rand,mix,clamp} from './kit.js'
import {head} from './face.js'
export const cast={
 dad:{dad:true,base:'#559843',accent:'#266238',belly:'#ffe5a0',size:1,headY:3.13},
 son:{dad:false,base:'#f5a229',accent:'#cc571b',belly:'#ffebac',size:.8,headY:2.88}
}
function report(p){
 const g=group(p)
 const paper=canvas(512,624,(c,w,h)=>{
  c.fillStyle='#fff1cc';c.fillRect(0,0,w,h)
  c.strokeStyle='#2a4b58';c.lineWidth=4;c.strokeRect(18,18,w-36,h-36)
  c.font='bold 53px Georgia';c.fillStyle='#223244';c.textAlign='center';c.fillText('REPORT',256,93)
  c.fillRect(53,116,407,4)
  for(let j=0;j<4;j++){
   c.fillRect(63,161+j*34,155+rand()*90,6);c.fillRect(355,161+j*34,65,6)
  }
  c.translate(256,418);c.rotate(-.22);c.strokeStyle=c.fillStyle='#c72222';c.lineWidth=13
  c.beginPath();c.ellipse(0,0,120,113,0,0,Math.PI*2);c.stroke();c.font='bold 192px Arial';c.fillText('F',0,68)
 })
 box(g,0xf1deb6,0,0,0,.94,1.15,.023,.009)
 box(g,mat(0xffffff,{map:paper}),0,0,.012,.94,1.15,.004)
 return g
}
function arm(p,s,opts,scales){
 const {base,dad}=opts
 const palm=group(p),hand=mat(base,{roughness:.46})
 const sleeve=tube(p,scales,[[0,0,0],[0,1,0]],.12,40,20)
 egg(palm,hand,0,0,0,.174,.188,.127)
 const fingers=[]
 for(let i=-1;i<=1;i++){
  const f=group(palm,i*.097,.086,0)
  const l=i===0?.226:.185
  tube(f,hand,[[0,0,0],[0,l*.6,.014],[i*.014,l,.049]],t=>.064-.01*t,12)
  egg(f,hand,i*.014,l,.049,.054,.054,.054)
  fingers.push(f)
 }
 egg(palm,hand,-s*.147,.019,.034,.08,.132,.088).rotation.z=s*.52
 const pen=group(palm,.012,.132,.135)
 if(!dad){
  tube(pen,0xffbb19,[[0,-.45,0],[0,.5,0]],.043)
  tube(pen,0xe2b379,[[0,-.45,0],[0,-.57,0]],v=>.043-.042*v)
  egg(pen,0x222130,0,-.558,0,.011,.026,.011)
  tube(pen,0xa4aaa3,[[0,.42,0],[0,.505,0]],.047)
  egg(pen,0xef6763,0,.53,0,.042,.058,.043)
  pen.rotation.z=.39
 }
 const card=dad?null:report(palm)
 if(card)card.position.set(-s*.34,.04,.05)
 return (control,torso)=>{
  const {at=[s*.46,-1.6,.24],rot=[0,0,-s*2.8],curl=.68,point=false,pencil=false,show=false,elbow}=control||{}
  pen.visible=!!pencil
  if(card)card.visible=!!show
  palm.position.set(...at);palm.rotation.set(...rot,'YXZ')
  for(let i=0;i<3;i++){
   const a=point&&i===1?0:curl
   fingers[i].rotation.x=a*1.88;fingers[i].rotation.z=-(i-1)*(.18-.14*a)
  }
  const start=[torso[0]+s*.335,torso[1]-.82,torso[2]]
  const e=elbow||[s*(Math.max(.71,Math.abs(at[0])*.82)+.04),Math.min(start[1]-.41,at[1]-.21),at[2]*.44]
  sleeve.bend([start,e,at],v=>.114+.038*(1-v)+.014*Math.sin(pi*v*2))
 }
}
function outfit(p,dad){
 const g=group(p)
 if(dad){
  const fabric=cloth('#b42e22','#ffc86a',true)
  for(let i=0;i<3;i++){
   const loop=ring(g,fabric,0,-.655-i*.104,0,.426,.116)
   loop.rotation.set(pi/2+.18,0,0);loop.rotateY(.18-i*.156)
  }
  const end=group(g,.285,-.85,.387)
  end.rotation.z=.145
  box(end,fabric,0,-.432,0,.33,1,.094,.044)
  for(let j=0;j<10;j++)tube(end,j%2?0xeaa337:0xa62c1b,[[j*.032-.144,-.907,0],[j*.032-.144,-1.047+rand()*.054,.018]],.014)
  return ()=>{}
 }
 const bag=group(g,0,-1.34,-.416)
 const blue=cloth('#09778d'),trim=cloth('#52d5c4'),gold=mat(0xfab547,{metalness:.42})
 box(bag,blue,0,0,0,1.48,1.44,.71,.27)
 box(bag,trim,0,-.11,-.288,1.31,1.02,.33,.15)
 const uniform=group(g)
 for(const s of [-1,1]){
  const strap=[[s*.62,-1.79,-.221],[s*.53,-1.57,.22],[s*.373,-1,.34],[s*.458,-.697,.102],[s*.474,-.636,-.41]]
  tube(bag,blue,strap.map(([x,y,z])=>[x,y+1.34,z+.416]),.095)
  tube(bag,trim,strap.map(([x,y,z])=>[x+s*.066,y+1.34,z+.466]),.026)
  box(bag,gold,s*.48,.008,.736,.195,.089,.105,.021).rotation.z=s*.239
  box(uniform,0xfff9e6,s*.193,-.827,.363,.29,.295,.079,.04).rotation.z=s*.58
 }
 const tie=cloth('#be231d','#f5a628')
 box(uniform,tie,0,-1.248,.466,.19,.671,.064,.038)
 box(uniform,tie,0,-.875,.48,.192,.192,.074,.041).rotation.z=pi/4
 ring(uniform,0xfff8d8,0,-.712,0,.41,.085).rotation.x=pi/2
 return school=>{bag.visible=uniform.visible=school}
}
export function actor(scene,opts){
 const {dad,base,accent,belly,size,headY}=opts
 const root=group(scene);root.scale.setScalar(size)
 const spine=group(root,0,headY,0)
 const face=head(spine,opts)
 const neck=tube(root,skin(base,accent,belly,'neck'),[[0,0,0],[0,1,0]],.42,64,56)
 const coilSkin=skin(base,accent,belly,'coil')
 const sign=dad?-1:1
 const coil=Array.from({length:38},(_,i)=>{
  const t=i/37,a=t*3.7*pi+1.78,r=1.56*(1-t*.78)
  return [sign*r*Math.cos(a),.12+.288*t+.38*t*t,r*.74*Math.sin(a)-.124]
 })
 coil.push([0,.67,0])
 tube(root,coilSkin,coil,t=>.015+.389*Math.min(1,Math.pow(t*2.1,.74)),144,36,[0,-1,0])
 const clothes=outfit(spine,dad), armskin=skin(base,accent,belly,'arm')
 const arms=[arm(spine,-1,opts,armskin),arm(spine,1,opts,armskin)]
 return (q)=>{
  const {xyz,yaw=0,offset=[0,0,0],turn=0,nod=0,tilt=0,school=false}=q
  root.position.set(...xyz);root.rotation.y=yaw
  const [x,y,z]=offset
  spine.position.set(x,headY+y,z)
  const bend=-.16
  neck.bend([[0,.376,0],[-.116,.86,bend],[x*.48,1.56+y*.5,z*.47+bend*.52],[x,headY+y-.93,z],[x,headY+y-.19,z]],v=>.392+.062*Math.sin(v*pi*1.78+.21)+.069*v)
  face.h.rotation.set(nod,turn,tilt,'YXZ');face.pose(q)
  clothes(school)
  arms[0](q.left,[0,0,0]);arms[1](q.right,[0,0,0])
 }
}
