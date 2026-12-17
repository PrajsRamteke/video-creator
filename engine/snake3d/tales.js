import * as T from 'three'
import {V,group,box,mat,mesh,egg,canvas,tube,ring,pi,tau,cyl,clamp,ease,mix} from './kit.js'
import {human} from './paper.js'
import {environments} from './talestudio.js'
export {T,V,group,box,mat,mesh,egg,canvas,tube,ring,pi,tau,cyl,clamp,ease,mix,human}
export const ink='#27203f',cream='#fff7de',red='#eb3949',blue='#3056d8',aqua='#00b6ac',yellow='#ffb321'
export const pop=(t,a,w=.095)=>Math.exp(-(((t-a)/w)**2))
export function label(p,str,x,y,z,w,h,fill=cream,stroke=ink){
 const map=canvas(1024,384,c=>{
  c.textAlign='center';c.textBaseline='middle';c.lineJoin='round'
  let size=297
  do{c.font='900 '+size+'px Arial';size-=4}while(c.measureText(str).width>944)
  if(stroke){c.strokeStyle=stroke;c.lineWidth=28;c.strokeText(str,512,205)}
  c.fillStyle=fill;c.fillText(str,512,205)
 })
 return mesh(p,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true,alphaTest:.28,toneMapped:false,side:T.DoubleSide}),x,y,z)
}
export function star(p,x,y,z,r,color=yellow,points=5){
 const shape=new T.Shape()
 for(let i=0;i<2*points;i++){const a=pi*i/points,b=i%2?.46*r:r;shape[i?'lineTo':'moveTo'](b*Math.sin(a),b*Math.cos(a))}
 return mesh(p,new T.ExtrudeGeometry(shape,{depth:.04,bevelSize:.018,bevelThickness:.025,bevelSegments:2}),color,x,y,z)
}
export function dial(p,x,y,z,r){
 const g=group(p,x,y,z);g.scale.setScalar(r)
 egg(g,red,0,0,0,1,1,.276)
 ring(g,yellow,0,0,.231,.896,.058)
 egg(g,cream,0,0,.187,.89,.89,.106)
 for(let j=0;j<12;j++){
  let a=j*pi/6
  box(g,ink,.704*Math.sin(a),.704*Math.cos(a),.278,.047,j%3?.103:.184,.048).rotation.z=-a
 }
 const hour=group(g),minute=group(g)
 box(hour,ink,0,.234,.322,.096,.532,.054,.022)
 box(minute,ink,0,.318,.365,.056,.68,.037,.016)
 egg(g,red,0,0,.414,.085,.085,.056)
 return {g,hour,minute}
}
export function burst(p,n=13){
 const bits=Array.from({length:n},(_,i)=>box(p,[yellow,cream,red,aqua][i%4],0,0,0,.061,.169,.045,.018))
 return (a,x,y,z,r)=>{
  bits.forEach((b,i)=>{
   b.visible=a>0&&a<1
   const angle=i*tau/n+.13,d=(.56+.47*a)*r
   b.scale.setScalar(Math.max(.001,Math.sin(pi*a)))
   b.position.set(x+Math.cos(angle)*d,y+Math.sin(angle)*d-a*a*.369,z+.125*Math.sin(i))
   b.rotation.z=angle+pi/2+a*1.469
  })
 }
}
export const hand=(x,y,z,ex,ey,ez,mode='fist',rot=0)=>({end:[x,y,z],elbow:[ex,ey,ez],mode,rot})
export function neutral(x=0,y=0,z=0,size=1){
 return {xyz:[x,y,z],size,lean:0,bob:0,look:0,lookY:0,tilt:0,yaw:0,nod:0,turn:0,blink:0,smile:.6,open:0,left:hand(-.574,-.298,.195,-.607,-.018,.084),right:hand(.574,-.298,.195,.607,-.018,.084)}
}
// Each cut describes camera blocking, the next idea and a specific acting beat.
export function episode(shots,setup,act){
 function home(scene){
  const bg=environments(scene),host=human(scene)
  const sets={}
  for(const s of shots)if(s[5]&&!sets[s[5]])sets[s[5]]=group(scene)
  const update=setup(sets,scene)
  return (day,t,q)=>{
   bg(q.set,q.set==='train'?14.6+q.age-.987:t)
   host(q.hide?null:q)
   for(const [key,o] of Object.entries(sets))o.visible=key===q.prop
   update(q,t)
  }
 }
 function direct(t,talk){
  let j=shots.findLastIndex(a=>a[0]<=t)
  if(j<0)j=0
  const [start,set,lens,move,mood,prop]=shots[j]
  const age=t-start,dur=(shots[j+1]?.[0]||start+2.23)-start
  const u=ease(age,0,dur),s=j%2?-1:1
  const rise=ease(age,-.05,.341),release=ease(age,dur*.72,dur+.125)
  const pulse=pop(age,.362,.131)+.72*pop(age,dur*.647,.126)
  const beat=ease(age,-.093,.392)*(1-.31*release)
  const b=pop(age,.136,.046)+pop(age,1.453+.121*s,.053)+pop(age,2.534,.056)
  const sad=mood==='sad',wow=mood==='wow',ask=mood==='ask',happy=mood==='happy',stern=mood==='stern'
  const pt=move==='point'?beat:0,shrug=move==='shrug'?beat:0,offer=move==='give'?beat:0,think=move==='think'?beat:0,me=move==='me'?beat:0
  const pointL=move==='left'?beat:0,wave=move==='wave'?beat:0,up=move==='up'?beat:0
  const q=neutral()
  Object.assign(q,{j,set,lens,move,mood,prop,u,age,dur,rise,pulse,beat,shadow:Number.isInteger(set),hide:lens==='prop',
   open:clamp(talk('host',t)*1.171*(1-.79*pop(age,.586,.028)-.67*pop(age,1.231,.033))),
   round:pop(age,.356,.083)>.677&&ask,happy,blink:clamp(b),shock:(wow?.342:ask?.112:.019)+.123*pulse,
   look:(.168-.354*u)*s-.561*think+.113*offer,lookY:-.669*up-.529*think+.477*sad+.224*me,
   tilt:s*(.102*beat-.172*pulse)+.173*think-.078*sad,turn:.167*s*(1-2*u)-.207*think+.174*offer,
   yaw:s*(.094-.168*u),lean:.058*s*beat-.078*think+.047*offer,
   nod:.088*pulse-.11*up+.15*sad-.103*wow-.045*happy,bob:.053*beat-.06*pulse-.083*sad+.023*Math.sin(age*4.33),
   hair:.052*pulse-.023*beat,squash:.039*pulse-.055*pop(age,.204,.084),
   smile:happy?.947:sad?-.876:stern?-.395:ask?-.162:.39,brow:ask?.88*beat:stern?-.651:.381*s*beat,frown:stern?.829:sad?-.475:0,
   left:hand(-.544-.186*shrug-.147*pointL-.146*up+.368*me,-.261+.522*shrug+.773*pointL+.737*up+.415*me,.268+.147*shrug+.079*up+.075*me,-.641-.113*shrug,.005+.102*pointL,.109,pointL+up>.198?'point':shrug+me>.207?'open':'fist',.899*shrug+.38*pointL+.271*up-.754*me),
   right:hand(.544+.126*pt+.197*shrug+.189*offer-.407*think+.201*wave+.109*up,-.268+.834*pt+.54*shrug+.634*offer+.841*think+.94*wave+.84*up,.273+.151*pt+.094*offer+.19*think,.621+.095*offer+.121*shrug,-.072+.217*pt+.235*think+.197*wave,.124,pt+think+up>.169?'point':shrug+offer+wave>.189?'open':'fist',-.312*pt-1.061*shrug-1.303*offer+.479*think-.216*up+(-.393+.27*Math.sin(age*13))*wave)
  })
  const cam={eye:[s*(.796-1.384*u),2.216+.373*s*(.5-u),8.293-.59*u],at:[0,1.923+.102*u,0],fov:35.394,aperture:138,focus:[0,2.677,.155]}
  if(lens==='close')Object.assign(cam,{eye:[s*(.86-1.423*u),2.852-.446*u,6.594-.294*u],at:[0,2.487+.107*u,0],fov:35.1})
  if(lens==='wide'||lens==='top')Object.assign(cam,{eye:[s*(.573-1.092*u),2.549-.353*u,9.264-.265*u],at:[0,2.285,0],fov:36.6,aperture:72})
  if(lens==='top'){q.size=.807;q.xyz[1]=.161;q.lookY-=.288*beat;q.nod-=.079*beat}
  if(lens==='prop')Object.assign(cam,{eye:[s*(.824-1.502*u),2.481-.693*u,7.052-.471*u],at:[0,2.121,0],fov:37.293,aperture:87,focus:[0,2.1,.116]})
  if(lens==='pair'){q.xyz[0]=-.843;q.size=.871;cam.at[1]=1.827;cam.eye[2]=9.76-.229*u;cam.fov=38.22;cam.aperture=73;q.look=.858;q.turn=.359*beat;q.yaw=.153}
  act?.(q,cam,t)
  return {cam,props:q,day:true}
 }
 return {home,direct}
}
