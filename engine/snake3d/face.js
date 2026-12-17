import * as T from 'three'
import {V,group,mat,lit,mesh,egg,tube,ring,surface,skin,canvas,pi,tau,rand,clamp,ease,mix} from './kit.js'

function irisTexture(){
 return canvas(512,512,c=>{
  c.translate(256,256)
  const g=c.createRadialGradient(0,0,0,0,0,255)
  ;['#160e16','#160d14','#271115','#ab541f','#ffba4d','#8d421b','#2c1920','#130e17'].forEach((col,i)=>g.addColorStop([0,.51,.54,.58,.68,.87,.95,1][i],col))
  c.fillStyle=g;c.fillRect(-256,-256,512,512)
  for(let i=0;i<1100;i++){
   c.rotate(rand()*.1);c.strokeStyle=rand()>.47?'#ffde8c56':'#290d0f44';c.lineWidth=rand()*3
   c.beginPath();c.moveTo(0,137+rand()*32);c.lineTo(rand()*13,188+rand()*54);c.stroke()
  }
 })
}
function eye(p,s,dad,color,hair,iris){
 const r=dad?.264:.292
 const socket=group(p,s*.366,.243,.525)
 socket.rotation.y=s*.225
 const sclera=group(socket)
 egg(sclera,0x472322,0,0,-.051,r*1.042,r*1.05,r*.963)
 egg(sclera,mat(0xfff8dc,{roughness:.25}),0,0,0,r,r*1.01,r)
 const gaze=group(sclera)
 const rad=dad?.157:.181
 const disc=surface(gaze,iris,64,18,(u,v)=>{
  const a=u*tau,rr=rad*(1-v)
  return V(rr*Math.cos(a),rr*Math.sin(a),Math.sqrt(r*r-rr*rr)+.005)
 })
 const uv=disc.geometry.attributes.uv
 for(let i=0;i<uv.count;i++){
  const a=uv.getX(i)*tau,b=.5*(1-uv.getY(i))
  uv.setXY(i,.5+b*Math.cos(a),.5+b*Math.sin(a))
 }
 const gleam=lit(0xfffdf3)
 const shine=egg(gaze,gleam,-.055,.065,r+.001,.03,.03,.013)
 egg(gaze,gleam,.037,-.04,r+.006,.014,.014,.009)
 const lids=[]
 for(let side of [1,-1]){
  const lid=group(socket);lids.push(lid)
  const R=r*1.094
  surface(lid,mat(color,{side:T.DoubleSide}),40,24,(u,v)=>{
   const a=(u-.5)*pi, b=v*pi
   return V(R*Math.sin(a),side*R*Math.cos(a)*Math.sin(b),R*Math.cos(a)*Math.cos(b))
  })
  tube(lid,side===1?0x34191d:color,Array.from({length:13},(_,i)=>{
   let a=(i/12-.5)*pi;return [R*Math.sin(a),0,R*Math.cos(a)]
  }),v=>.004+.011*Math.sin(v*pi),32,10)
 }
 const brow=group(socket,0,r,0)
 tube(brow,hair,[[-s*.245,0,.195],[-s*.145,.04,.204],[s*.045,.075,.198],[s*.19,.06,.144],[s*.29,.002,.068]],v=>.002+(dad?.074:.046)*Math.pow(Math.sin(pi*Math.pow(v,.67)),.48))
 return ({lookX=0,lookY=0,blink=0,wide=0,anger=0,lift=0,arch=0})=>{
  shine.visible=blink<.45;gaze.rotation.order='YXZ'
  gaze.rotation.y=lookX-s*.276
  gaze.rotation.x=-lookY
  const up=clamp(.74+wide*.24-anger*.23+arch*s*.08)
  lids[0].rotation.x=-mix(up*1.54,-.1,blink)
  lids[1].rotation.x=mix((.78+wide*.19)*1.5,.08,blink)
  brow.position.y=r-.077+lift+.044*wide+arch*s*.047-.044*anger
  brow.rotation.z=s*(.57*anger-.18-.18*wide)-arch*.31
  brow.position.z=.024+anger*.08-.058*wide-arch*s*.06
 }
}
export function head(parent,{dad,base,accent,belly}){
 const h=group(parent)
 const hair=mat(dad?0x342021:0x75301e,{roughness:.78})
 const upper=skin(base,accent,belly,'head')
 const lower=mat(belly,{roughness:.54})
 const dark=mat(0x310916,{side:T.DoubleSide})
 const iris=mat(0xffffff,{map:irisTexture(),roughness:.2})
 const eyes=[-1,1].map(s=>eye(h,s,dad,base,hair,iris))
 const skull=surface(h,upper,112,40),jaw=surface(h,lower,112,18),mouth=surface(h,dark,112,12)
 const tongue=surface(h,mat(0xe94856,{side:T.DoubleSide}),42,12)
 const teeth=[]
 for(const s of [-1,1]){
  const nose=group(h,s*.178,.056,.971)
  nose.rotation.y=s*.27;nose.rotation.x=-.45;nose.rotation.z=s*.28
  egg(nose,accent,0,0,0,.054,.069,.023)
  egg(nose,0x37141a,0,0,.009,.036,.049,.022)
  for(let i=0;i<5;i++){
   const a=.63+i*.086
   egg(h,accent,s*(.825*Math.sin(a)),.015+.032*Math.sin(i*4),.115+.858*Math.cos(a),.017,.017,.017)
  }
  const fang=group(h,s*.364,-.158,.835)
  tube(fang,0xffffed,[[0,0,0],[0,-.08,.009],[-s*.012,-.17,-.026]],t=>.002+.052*Math.pow(1-t,.69),16)
  teeth.push(fang)
 }
 const whiskers=group(h,0,-.088,1.005)
 if(dad){
  for(const s of [-1,1]){
   const pts=[[s*.008,0,.013],[s*.139,-.02,.019],[s*.295,-.046,-.021],[s*.484,-.046,-.088],[s*.623,.009,-.18],[s*.656,.099,-.231]]
   tube(whiskers,hair,pts,v=>.003+.108*Math.pow(Math.sin(pi*Math.pow(v,.58)),.6),42,24)
   for(let j=0;j<5;j++) tube(whiskers,j===2?0x75534a:0x4f3530,pts.map(([x,y,z],i)=>[x,y+(j-2)*.026*Math.sin(i*.7),z+.102*Math.sin(pi*Math.pow(i/5,.58))]),v=>.006*Math.sin(pi*v)+.001)
  }
  egg(h,0xad311e,0,.592,.502,.041,.089,.02).rotation.x=-.72
 }
 function pose(q){
  const {open=0,smile=0,purse=0,droop=0}=q
  const gap=.016+.322*open
  // Snout, cheek line and jaw share the same rim. Opening pivots from the rear corners.
  function rim(u){
   const a=(u-.5)*tau,c=Math.cos(a),s=Math.sin(a),front=ease(c,.04,.97)
   const y=-.176+.025*(1-front)+smile*.094*Math.sin(a)**2*ease(c,-.32,.24)
   const x=.848*s*(1-.17*purse*front),z=.116+.901*c+.065*purse*front
   return {c,s,x,y,z,front}
  }
  skull.update((u,v)=>{
   const {x,y,z,front,c,s}=rim(u),a=v*pi*.5
   const dome=Math.sin(a),fall=Math.cos(a),nose=Math.exp(-v*v*21)
   return V(x*fall*(1+.034*Math.sin(pi*v)),y+( .796-y)*dome,
    z*fall-(1-nose)*(.12+.158*front)*fall+.018*front*Math.sin(v*pi*5)*nose)
  })
  jaw.update((u,v)=>{
   const {x,y,z,front}=rim(u),a=(1-v)*pi*.5, fall=Math.cos(a)
   return V(x*fall,y-(.017+front*(gap-.017))-(.51+y)*Math.sin(a),z*fall-.17*open*front*fall-.062*Math.sin(a))
  })
  function inside(u,v){
   const {x,y,z,front}=rim(u),inset=.999-.074*front*Math.sin(v*pi)
   return V(x*inset,y-(.019+front*(gap-.017))*(1-v)+.001,z*inset-.17*open*front*(1-v)-.102*front*Math.sin(pi*v))
  }
  mouth.update(inside)
  tongue.visible=open>.14
  tongue.update((u,v)=>{
   const lobe=.35*Math.pow(Math.sin(pi*u),.61)*(1-.115*Math.exp(-(((u-.5)/.062)**2)))
   const pt=inside(.5+.137*(u-.5),v*lobe)
   pt.z+=.009+.029*Math.sin(v*pi)*Math.sin(u*pi)*open
   return pt
  })
  for(const tooth of teeth){tooth.scale.y=Math.min(1,open*1.35);tooth.visible=open>.055;tooth.position.z=.868-.033*open}
  whiskers.rotation.z=.042*smile;whiskers.position.y=-.08+.024*open-.099*droop;whiskers.rotation.z+=droop*.185
  eyes.forEach(animate=>animate(q))
 }
 pose({})
 return {h,pose}
}
