import * as T from 'three'
import {add,group,lit,mat,mesh,egg,box,cyl,tube,ring,surface,canvas,V,tau,pi,rand} from './kit.js'

function shore(scene){
 const sky=canvas(1024,1024,(c,w,h)=>{
  const grad=c.createLinearGradient(0,0,0,h)
  grad.addColorStop(0,'#2687d8');grad.addColorStop(.64,'#48befa');grad.addColorStop(1,'#95e8fe')
  c.fillStyle=grad;c.fillRect(0,0,w,h)
  for(let i=0;i<18;i++){
   let x=rand()*w,y=670+rand()*309
   for(let j=0;j<11;j++){
    c.fillStyle='rgba(255,255,247,.54)'
    c.beginPath();c.ellipse(x+(rand()-.5)*132,y-rand()*20,15+rand()*33,9+rand()*30,0,0,tau);c.fill()
   }
  }
 })
 const wall=mesh(scene,new T.PlaneGeometry(84,24),new T.MeshBasicMaterial({map:sky,fog:false}),0,11.7,-34)
 wall.castShadow=false
 const water=canvas(1024,1024,(c,w,h)=>{
  const g=c.createLinearGradient(0,0,0,h)
  g.addColorStop(0,'#135293');g.addColorStop(.66,'#008fcd');g.addColorStop(1,'#55ebd7')
  c.fillStyle=g;c.fillRect(0,0,w,h)
  for(let i=0;i<6500;i++){
   c.fillStyle=i%2?'#eeffff7a':'#0064ae44'
   c.fillRect(w*rand(),h*rand(),.9+rand()*9,rand()*2.6)
  }
 })
 water.repeat.x=5;water.wrapT=T.ClampToEdgeWrapping
 const sea=mesh(scene,new T.PlaneGeometry(64,29.5),new T.MeshBasicMaterial({map:water}),0,-.068,-19.25)
 sea.rotation.x=-pi/2
 const sand=canvas(512,512,(c,w,h)=>{
  c.fillStyle='#ffda98';c.fillRect(0,0,w,h)
  for(let i=0;i<32000;i++){
   c.fillStyle=i%3?'#fff9da55':'#a35b483c';c.fillRect(rand()*w,rand()*h,1+rand(),1.5)
  }
 })
 sand.repeat.set(11,7)
 box(scene,mat('white',{map:sand,bumpMap:sand,bumpScale:.09}),0,-.102,2,32,.204,14)
 for(let i=0;i<2;i++)for(let j=0;j<6;j++){
  let x=(i?1:-1)*(4.25+1.65*j)
  egg(scene,i?'#4e9c94':'#548b95',x,-.14,-24-j,.95+j*.34,.29+j*.16,.83)
 }
 const crests=[]
 for(let k=0;k<6;k++){
  const o=surface(scene,lit(k<2?'#eafff6':'#b1f9ff'),96,2,(u,v)=>V((u-.5)*30,-.045, .13*v+Math.sin(u*30+k*9)*.2+Math.sin(u*68)*.09))
  o.material.side=T.DoubleSide;crests.push(o)
 }
 for(const [x,z,col] of [[-2.25,-14,'#fc6536'],[3.72,-12,'#ffb629']]){
  const ship=group(scene,x,0,z)
  egg(ship,'#8f4125',0,.05,0,.71,.105,.2)
  cyl(ship,'#694536',0,.75,0,.014,.014,1.5)
  for(const s of [-1,1])surface(ship,mat(s>0?col:'#fffcdf',{side:T.DoubleSide}),6,6,(u,v)=>V(s*(.038+u*(1-v)*.57),.24+v*(s>0?1.21:.87),.17*Math.sin(pi*u)))
 }
 return t=>{
  water.offset.x=t*.006
  crests.forEach((o,k)=>o.position.set(Math.sin(t+k)*.2,0,-5.38-k*1.65+.38*Math.sin(t*1.5+k)))
 }
}
function shade(scene,x,z,s,c){
 const g=group(scene,x,0,z);g.scale.setScalar(s)
 cyl(g,'#a26c35',0,1.26,0,.036,.043,2.52)
 const cap=group(g,0,2.44,0);cap.rotation.z=-.09
 for(let i=0;i<12;i++){
  const color=i%2?c:'#fff4d1'
  const m=mat(color,{side:T.DoubleSide})
  surface(cap,m,12,8,(u,v)=>{
   const a=tau*(i+u)/12,r=1.57*v
   return V(r*Math.cos(a),.54*(1-v*v)+v*Math.sin(u*pi)*.044,r*Math.sin(a))
  })
  surface(cap,m,12,2,(u,v)=>V(1.57*Math.cos(tau*(i+u)/12),.044*Math.sin(u*pi)-v*(.123+.107*Math.sin(u*pi)),1.57*Math.sin(tau*(i+u)/12)))
 }
 egg(cap,'#ffebad',0,.568,0,.076,.082,.076)
 for(let i of [-1,1]){
  const chair=group(g,.72*i,.44,.22)
  chair.rotation.y=-i*.28
  for(let sign of [-1,1]){
   for(let k of [-1,1])box(chair,'#b86d39',.415*sign,-.092,0,.049,.069,1.39,.018).rotation.x=k*.56
   box(chair,'#ffdb94',.413*sign,.235,-.46,.05,.064,1.46,.015).rotation.x=1.052
  }
  for(let j=-4;j<=4;j++){
   const m=j%2?'#fff2d4':c
   box(chair,m,j*.088,.347,-.51,.089,.027,1.05).rotation.x=1.052
   box(chair,m,j*.088,-.072,.14,.089,.026,.94).rotation.x=-.124
  }
 }
}
function palm(scene,x,z,s,flip){
 const g=group(scene,x,0,z);g.scale.set(s*flip,s,s)
 const p=v=>[.404*v*v,4.31*v,0]
 tube(g,'#955630',[0,.25,.5,.75,1].map(p),v=>.147-.061*v,18)
 for(let i=0;i<20;i++)cyl(g,'#b17044',...p(i/20),.157-i*.003,.154-i*.003,.056)
 const crown=group(g,...p(1))
 for(let j=0;j<12;j++){
  let a=j*2.399,h=j%2?.75:1.36,len=1.7+rand()*.66
  surface(crown,mat(['#279951','#57ac38','#0c7d50'][j%3],{side:T.DoubleSide}),4,36,(u,v)=>{
   const side=(u-.5)*Math.pow(Math.sin(pi*v),.62)*.89*(Math.round(v*36)%4===0?.67:1)
   return V(len*v*Math.cos(a)-side*Math.sin(a),h*Math.sin(v*2.5)-1.74*v*v-Math.abs(side)*.55,len*v*Math.sin(a)+side*Math.cos(a))
  })
 }
 for(let j=-1;j<2;j++)egg(crown,'#743e21',j*.154,-.14+Math.abs(j)*.075,.11,.112,.146,.114)
}
function jeep(scene){
 const g=group(scene,-3.3,0,-1.32)
 g.rotation.y=-.32
 const red=mat('#ed3525',{roughness:.26,metalness:.26}),chrome=mat('#eeeeeb',{roughness:.21,metalness:.8})
 box(g,red,0,.768,0,3.74,.71,1.66,.134)
 box(g,red,.973,1.182,0,1.71,.233,1.62,.091)
 box(g,chrome,1.91,.592,0,.16,.16,1.84,.042)
 box(g,'#232a31',1.857,.965,0,.045,.424,1.01,.013)
 for(let i=-4;i<=4;i++)box(g,chrome,1.889,.961,i*.107,.036,.4,.044,.016)
 for(let k of [-1,1]){
  egg(g,chrome,1.864,1.033,k*.652,.091,.18,.18)
  egg(g,'#ffe8a3',1.914,1.033,k*.652,.061,.141,.141)
  box(g,'#273640',.073,1.646,.729*k,.087,.924,.088,.028).rotation.z=.195
  box(g,'#452e28',-.806,1.276,.4*k,.23,.628,.67,.09)
  box(g,chrome,.013,.9,.84*k,3.56,.052,.04,.011)
 }
 box(g,'#273640',-.023,2.097,0,.081,.08,1.55,.015)
 box(g,mat('#6acded',{transparent:true,opacity:.36}),.066,1.68,0,.024,.85,1.39).rotation.z=.195
 for(let i of [-1,1]){
  const wheel=group(g,1.214*i,.479,.8)
  ring(wheel,'#282136',0,0,.087,.363,.136)
  egg(wheel,chrome,0,0,.117,.31,.31,.089)
  ring(wheel,'#3f474b',0,0,.18,.207,.044)
  egg(wheel,red,0,0,.186,.115,.115,.077)
  box(g,red,1.214*i,1.034,.83,1.18,.13,.372,.061)
 }
}
export function home(scene){
 scene.environmentIntensity=.253
 scene.background=new T.Color('#abe5ff')
 scene.fog=new T.FogExp2('#d7f5ff',.026)
 const waves=shore(scene)
 shade(scene,2.72,-2.45,.935,'#00b7bc')
 shade(scene,-4.25,-3.8,.82,'#f9af24')
 palm(scene,.17,-2.35,.956,-1)
 palm(scene,4.92,-1.25,.935,-1)
 palm(scene,-4.85,-2.31,1.08,1)
 jeep(scene)
 const flags=[]
 for(const [x,c] of [[-3.41,'#ff3154'],[-2.71,'#ffb20f'],[-.45,'#fd6744'],[3.91,'#fb4061']]){
  cyl(scene,'#ae7141',x,1.95,-3.37,.019,.027,3.9)
  const o=surface(scene,mat(c,{side:T.DoubleSide}),6,15);flags.push([o,x])
 }
 const key=add(scene,new T.DirectionalLight(0xffeed0,2.16),-6,7,4)
 key.castShadow=true;key.shadow.mapSize.set(2048,2048)
 Object.assign(key.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:.1,far:22})
 key.shadow.camera.updateProjectionMatrix();key.shadow.normalBias=.008;key.shadow.bias=-.00018
 add(scene,new T.HemisphereLight(0xb6e9ff,0xffbf83,.403))
 add(scene,new T.DirectionalLight(0xfff4cd,4.15),3.5,5,-5)
 return (day,t)=>{
  waves(t)
  for(const [o,x] of flags)o.update((u,v)=>V(x+u*(.39-.23*v)+.089*v*Math.sin(t*4+x+v*7)+v*.178,3.93-v*2.14+.086*u,.095*Math.sin(v*9+u*3+x+t*5)-3.38))
 }
}
