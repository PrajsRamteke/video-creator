import * as T from 'three'
import {add,V,group,egg,mat,mesh,box,cyl,ring,surface,canvas,tube,pi,tau,rand} from './kit.js'

const red='#ba482a',umber='#69331d',turquoise='#087877',ochre='#f2af50'
function plaster(base,scale){
 const map=canvas(768,768,c=>{
  c.fillStyle=base;c.fillRect(0,0,768,768)
  for(let i=0;i<42000;i++){
   c.fillStyle=i%2?'#84230010':'#fffabb23'
   c.fillRect(rand()*768,rand()*768,1+rand()*4,rand()*4)
  }
 })
 map.repeat.set(scale,scale)
 return mat('white',{map,bumpMap:map,bumpScale:.086})
}
function clay(g,x,y,z,s,plants){
 const p=group(g,x,y,z)
 p.scale.setScalar(s)
 egg(p,red,0,.39,0,.444,.426,.444)
 cyl(p,'#a33b25',0,.751,0,.279,.259,.205)
 for(const [h,r,m] of [[.841,.276,red],[.35,.441,'#ffb469'],[.41,.445,'#ffbc62'],[.132,.362,'#7e2919']])
  ring(p,m,0,h,0,r,.023).rotation.x=pi/2
 cyl(p,'#48201d',0,.852,0,.246,.249,.01)
 if(!plants)return
 for(let j=0;j<15;j++){
  const a=j*2.4
  const b=group(p,0,.745,0)
  b.rotation.y=a
  const h=.19+rand()*.245
  egg(b,j%3?'#68b83b':'#259556',0,h,.245,.121,.446,.058).rotation.x=.46+rand()*.67
  if(j%2===0)egg(b,j%4?'#ff8319':'#ffd439',0,h*2+.098,.328,.117,.107,.104)
 }
}
function house(scene,x,z,angle,color){
 const h=group(scene,x,0,z)
 h.rotation.y=angle
 const wall=plaster(color,2)
 box(h,wall,0,1.969,-2.166,7.6,4,4.3,.086)
 box(h,red,0,.326,-.018,7.62,.668,4*.04,.04)
 const border=canvas(1024,96,c=>{
  c.fillStyle=red;c.fillRect(0,0,1024,96);c.strokeStyle='#ffe7a7';c.lineWidth=4
  for(let i=0;i<16;i++){
   c.beginPath();c.moveTo(i*64,75);c.lineTo(i*64+32,21);c.lineTo(i*64+64,75);c.stroke()
   for(const y of [12,84])c.fillStyle='#ffe7a7',c.fillRect(i*64,y,64,3)
   c.beginPath();c.arc(i*64+32,56,6,0,tau);c.fill()
  }
 })
 mesh(h,new T.PlaneGeometry(7.526,.383),mat('white',{map:border}),0,.482,.072)
 // Two rows of curved clay tiles with shaded ends and a deep eave.
 box(h,umber,0,3.783,-2.093,8.07,.196,5.53,.056)
 for(const s of [-1,1]){
  const roof=group(h,0,3.881,-2.093+2.79*s)
  roof.rotation.x=s*.456
  box(roof,red,0,0,-s*1.561,8.24,.163,3.122)
  for(let j=0;j<32;j++){
   const m=['#d95926','#ac3823','#db6a37','#cc4524'][j%4]
   const tile=mesh(roof,new T.CylinderGeometry(.134,.134,3.166,10),m,(j-15.5)*.257,.075,-s*1.552)
   tile.rotation.x=pi/2
  }
 }
 for(let j=-3;j<=3;j++)box(h,umber,j*1.164,3.65,.261,.117,.217,.952,.024)
 const door=group(h,-.56,0,.062)
 box(door,umber,0,1.644,.071,1.969,3.263,.174,.052)
 box(door,'#271e26',0,1.635,.163,1.654,3,.02)
 for(const s of [-1,1]){
  const panel=group(door,s*.963,1.658,.191)
  panel.rotation.y=s*.211
  box(panel,turquoise,s*.331,0,0,.726,2.982,.103,.032)
  for(const dy of [-.869,-.04,.791]){
   box(panel,'#159795',s*.331,dy,.057,.56,.689,.061,.022)
   box(panel,'#0a6466',s*.331,dy,.084,.437,.553,.043,.02)
  }
  box(door,ochre,s*.816,1.715,.194,.037,2.88,.034)
  ring(panel,ochre,s*.18,-.145,.156,.057,.013)
 }
 for(let j=0;j<2;j++)box(door,j?'#df8652':'#e79966',0,.084+j*.143,.68-.279*j,2.49-.263*j,.19,1.31-.555*j,.054)
 for(const i of [-1,1]){
  const w=group(h,i<0?-2.887:2.274,2.048,.016)
  box(w,umber,0,0,.064,1.345,1.465,.129,.051)
  box(w,'#392034',0,0,.138,1.138,1.236,.038)
  for(let k=-2;k<=2;k++)box(w,'#92623c',k*.218,0,.183,.044,1.278,.045)
  box(w,turquoise,0,-.753,.11,1.56,.121,.364,.024)
 }
 for(const s of [-1,1]){
  for(let i=0;i<=14;i++){
   const u=i/14,y=3.463-.34*Math.sin(pi*u)
   egg(door,i%4===0?'#ffe12b':'#ff8617',s*1.44*u,y,.296,.064,.079,.064)
   if(i%2===0)egg(door,'#518223',s*1.44*u,y-.153,.285,.059,.151,.046).rotation.z=.25
  }
 }
 clay(h,-2.171,0,.727,.794,true)
 clay(h,1.579,0,.756,1.038,false)
 clay(h,2.218,0,1.039,.634,true)
 return h
}
function palm(scene,x,z,H){
 const p=group(scene,x,0,z)
 tube(p,'#91512c',[[0,0,0],[-.41,H*.41,0],[.13,H,.02]],v=>.25-.139*v)
 for(let i=0;i<11;i++){
  const g=group(p,.13,H,.02);g.rotation.y=i*2.4
  const reach=2.12+rand()*1.29, lift=.45+rand()*1.28
  surface(g,mat(i%2?'#5da134':'#85b82e',{side:T.DoubleSide}),8,48,(u,v)=>{
   const w=Math.sin(v*pi)**.72*(Math.floor(v*47)%3===0?.34:.45)
   return V(w*(u*2-1),Math.sin(pi*v*.93)*lift-v*v*1.48-w*Math.abs(u-.5),v*reach)
  })
 }
}
export function home(scene){
 scene.background=new T.Color('#8ee2ff')
 scene.fog=new T.Fog('#ffefc6',10.45,30)
 scene.environmentIntensity=.241
 box(scene,plaster('#e1a963',7),0,-.111,0,45,.222,45)
 house(scene,2.79,-2.862,-.23,'#ffcc7b')
 house(scene,-6.14,-4.752,.43,'#ffe096')
 house(scene,.59,-12.632,.11,'#f8a663')
 palm(scene,-1.973,-6.684,5.156)
 palm(scene,.268,-8.02,6.741)
 palm(scene,4.321,-5.82,6.519)
 for(let i=0;i<34;i++){
  const x=rand()*18-9
  egg(scene,['#79af35','#448932','#a8bb3d'][i%3],x,1+rand()*2,-8-rand()*3,1.66,1.302,1.38)
 }
 for(let i=0;i<23;i++){
  const x=i*.27-4.3
  if(x>-.95&&x<.69)continue
  box(scene,'#aa6633',x,.596,-4.15,.178,1.113+rand()*.418,.14,.047).rotation.z=(rand()-.5)*.14
  egg(scene,i%2?'#72b436':'#9bba30',x,.211,-3.786,.34,.134+rand()*.344,.36)
 }
 for(let y of [.469,1.021])box(scene,umber,-2.628,y,-4.023,3.51,.086,.066)
 clay(scene,-2.584,0,-.831,1.101,true)
 clay(scene,-3.173,0,-.46,.663,false)
 for(let i=0;i<197;i++){
  const x=rand()*13-6.5,z=rand()*9-5
  if(Math.abs(x)<2&&z>1)continue
  egg(scene,i%2?'#c38751':'#ffd079',x,.003,z,.025+rand()*.05,.009,.044)
 }
 const key=add(scene,new T.DirectionalLight(0xffefcf,2.05),-5.1,6.25,4.2)
 key.castShadow=true;key.shadow.mapSize.set(2048,2048)
 Object.assign(key.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:.1,far:23})
 key.shadow.camera.updateProjectionMatrix();key.shadow.normalBias=.009;key.shadow.bias=-.00018
 add(scene,new T.HemisphereLight(0xbdf2ff,0xffc491,.36))
 add(scene,new T.DirectionalLight(0xffe09c,3.75),3.1,4.12,-4.1)
 return ()=>{}
}
