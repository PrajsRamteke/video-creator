import * as T from 'three'
import {V,add,group,mat,lit,egg,mesh,box,cyl,ring,tube,canvas,cloth,pi,tau,rand} from './kit.js'

function timber(base,vertical=false){
 const map=canvas(1024,512,(c,w,h)=>{
  c.fillStyle=base;c.fillRect(0,0,w,h)
  for(let i=0;i<4300;i++){
   const y=rand()*h,x=rand()*w
   c.strokeStyle=rand()>.52?'rgba(255,189,108,.12)':'rgba(40,7,0,.17)'
   c.lineWidth=rand()**4*3+.27
   c.beginPath();c.moveTo(x,y)
   for(let k=0;k<28;k++)c.lineTo(x+k*13,y+Math.sin(.006*(x+k*13)+y*.018)*9+rand()*.9)
   c.stroke()
  }
 })
 if(vertical)map.rotation=pi/2
 return mat(0xffffff,{map,bumpMap:map,bumpScale:.13,roughness:.55})
}
const wood=timber('#924522'),dark=timber('#522719',true),edge=timber('#bd713d'),brass=mat(0xe69b42,{roughness:.28,metalness:.74})
const bookColors=[0x214b58,0xa63929,0xca702b,0x35604a,0x643639,0xb18b39]
function book(p,x,y,z,i){
 const g=group(p,x,y,z)
 const m=bookColors[i%6]
 box(g,0xecd7b3,0,0,0,.775,.137,.555,.013)
 for(let s of [-1,1])box(g,m,0,s*.077,0,.812,.031,.593,.011)
 box(g,m,0,0,.282,.827,.179,.062,.027)
 for(let s of [-1,1])box(g,brass,s*.319,0,.315,.029,.17,.006)
 return g
}
function plant(p,x,y,z,scale){
 const g=group(p,x,y,z);g.scale.setScalar(scale)
 cyl(g,0xb24d2a,0,.225,0,.304,.214,.45)
 for(let j=0;j<3;j++)cyl(g,j===1?0xec9d4c:0x87381d,0,.4-.058*j,0,.328-j*.009,.319-j*.007,.052)
 cyl(g,0x352017,0,.437,0,.294,.294,.014)
 for(let j=0;j<20;j++){
  const a=j*2.4,r=.11+rand()*.235
  const leaf=group(g,r*Math.sin(a),.48,r*Math.cos(a));leaf.rotation.y=a
  const l=egg(leaf,[0x346531,0x6a922a,0x92af3e,0x205037][j%4],0,.186,.091,.087,.324+rand()*.238,.051)
  l.rotation.x=r*3
 }
}
function study(scene){
 const desk=group(scene,1.56,1.36,1.47)
 box(desk,wood,0,-.09,0,3.09,.18,1.36,.05)
 box(desk,edge,0,-.128,.66,3.084,.043,.051,.017)
 for(let x of [-1.34,1.34])for(let z of [-.51,.51])box(desk,dark,x,-.739,z,.155,1.4,.155,.02)
 for(let j=0;j<4;j++)book(desk,1.014,.099+j*.191,.257,j).rotation.y=.08*Math.sin(j*12)
 const page=canvas(512,624,(c,w,h)=>{
  c.fillStyle='#ffefcf';c.fillRect(0,0,w,h)
  c.fillStyle='#b3a895';for(let i=1;i<19;i++)c.fillRect(13,i*32,486,2)
  c.fillStyle='#d29082';c.fillRect(59,0,2,h)
  c.fillStyle='#46424a';c.font='italic 27px Georgia'
  ;['Homework','12 + 8 = 20','26 + 1 = 27','7 × 8 = 54','14 ÷ 2 = 7','6 + 8 = 14','25 × 4 = 100'].forEach((v,i)=>c.fillText(v,82,i*64+63))
 })
 const grade=canvas(512,624,c=>{
  c.fillStyle='#fff1cd';c.fillRect(0,0,512,624)
  c.fillStyle='#b6a697'
  for(let j=1;j<20;j++)c.fillRect(10,32*j,492,2)
  c.fillStyle='#243653';c.font='italic 34px Georgia'
  ;['Homework','12 + 8 = 28','26 + 1 = 21','7 × 8 = 54','14 ÷ 2 = 9','6 + 8 = 68','25 × 4 = 29'].forEach((v,i)=>c.fillText(v,80,i*68+63))
  c.strokeStyle=c.fillStyle='#e81821';c.lineWidth=16
  c.beginPath();c.ellipse(302,336,156,139,-.21,0,tau);c.stroke()
  c.font='900 199px Arial';c.fillText('0',242,404)
  c.font='900 79px Arial';c.fillText('×',19,143);c.fillText('×',19,209);c.fillText('×',19,281)
 })
 const open=group(desk,-.56,.06,-.173);open.rotation.y=.14
 const hinge=group(open,0,0,0);const marks=[]
 for(let s of [-1,1]){
  const half=group(s<0?hinge:open,s*.361,.02,0);half.rotation.z=s*.052
  box(half,0x225056,0,-.04,0,.73,.027,.92,.009)
  box(half,0xf4d7a2,0,0,0,.703,.064,.884,.012)
  const result=mesh(half,new T.PlaneGeometry(.695,.87),mat('white',{map:grade,transparent:true,alphaTest:.25}),0,.035,0)
  marks.push(result);result.rotation.x=-pi/2
  mesh(half,new T.PlaneGeometry(.702,.879),mat(0xffffff,{map:page}),0,.034,0).rotation.x=-pi/2
 }
 const lamp=group(desk,.456,0,-.358),enamel=mat(0x124853,{roughness:.29,metalness:.35})
 cyl(lamp,enamel,0,.063,0,.214,.279,.126)
 const joints=[[0,.12,0],[.19,.982,0],[-.245,1.658,0]]
 tube(lamp,brass,joints,.041)
 for(const pos of joints)egg(lamp,enamel,...pos,.073,.073,.073)
 const shade=group(lamp,-.245,1.6,0);shade.rotation.z=-.54
 cyl(shade,enamel,0,-.165,0,.143,.357,.366)
 cyl(shade,brass,0,-.346,0,.366,.369,.037)
 const bulb=lit(0xffd486)
 cyl(shade,bulb,0,-.369,0,.337,.333,.01)
 egg(shade,bulb,0,-.384,0,.154,.107,.154)
 const light=add(shade,new T.PointLight(0xffbf63,5,4),0,-.59,.046)
 const chair=group(scene,1.12,0,-.256)
 box(chair,wood,0,.579,0,1.33,.142,1.227,.065)
 for(const x of [-.548,.548])for(const z of [-.463,.463])box(chair,dark,x,z<0?1:.26,z,.106,z<0?2:.547,.106,.033)
 box(chair,wood,0,1.742,-.472,1.326,.495,.135,.053)
 return (day,q)=>{
  lamp.position.x=day?1.396:q.lampX??.456
  light.intensity=day?0:1.77*(1-(q.dark||0))
  bulb.color.set(day?0xffe2ac:0xffcc78).multiplyScalar(day?1:5-4.88*(q.dark||0))
  marks.forEach(m=>m.visible=!!q.grade)
  hinge.rotation.z=-(q.close||0)*(pi-.006)
  hinge.position.y=(q.close||0)*.109
 }
}
function interior(scene){
 box(scene,dark,0,7.55,0,12,.2,15).castShadow=false
 box(scene,wood,0,7,-3.5,12,.9,.36)
 const plaster=canvas(1024,1024,(c,w,h)=>{
  c.fillStyle='#e5a46b';c.fillRect(0,0,w,h)
  for(let i=0;i<85000;i++){
   c.fillStyle=rand()>.5?'#fff4bf21':'#80331a18'
   const r=rand()**7*8+1;c.fillRect(rand()*w,rand()*h,r,r)
  }
 })
 const wall=mat(0xffffff,{map:plaster,bumpMap:plaster,bumpScale:.09})
 for(let s of [-1,1])box(scene,wall,s*6,4.9,0,.16,10,16).castShadow=false
 box(scene,wall,1.35,3.5,-3.5,9.3,7,.16)
 box(scene,wall,-5.38,3.5,-3.5,1.38,7,.16)
 for(const [y,h] of [[.593,1.19],[5.967,2.1]])box(scene,wall,-4,y,-3.5,1.5,h,.16)
 const sky=lit(0xa2ccfd)
 box(scene,sky,-4,3,-4,2.4,5,.04)
 for(let i=0;i<18;i++)egg(scene,0x397149,-5+rand()*2,1+rand()*2,-3.841,.38,.38,.18)
 for(let x of [-4.78,-4,-3.22])box(scene,dark,x,3,-3.38,.104,3.78,.215)
 for(let y of [1.22,3.22,4.92])box(scene,wood,-4,y,-3.355,1.84,.133,.281)
 for(let j=0;j<30;j++){
  box(scene,wood,0,-.058,j*.49-3.3,12,.113,.49,.008)
  box(scene,dark,-5.8+j*.4,.423,-3.352,.396,.846,.109,.018)
 }
 box(scene,edge,0,.884,-3.309,12,.096,.161,.015)
 const rug=group(scene,0,.013,2.6);rug.scale.z=.76
 cyl(rug,cloth('#8d3125'),0,0,0,2.75,2.75,.017)
 for(let i=0;i<7;i++)ring(rug,i%2?0xd88740:0xffca72,0,.009,0,2.71-i*.097,i%2?.032:.017).rotation.x=pi/2
 for(let j=0;j<38;j++){
  const a=j*tau/38
  box(rug,0xebb56a,2.368*Math.sin(a),.02,2.368*Math.cos(a),.134,.012,.134).rotation.y=a+pi/4
 }
 for(const x of [-.91,3.24]){
  const shelf=group(scene,x,0,-3.043)
  box(shelf,wood,0,.732,0,2.43,1.436,.68,.055)
  for(let s of [-1,1]){
   box(shelf,dark,s*.587,.744,.345,1.11,1.195,.064,.033)
   box(shelf,wood,s*.587,.744,.385,.959,1.045,.055,.028)
   egg(shelf,brass,s*.164,.792,.463,.067,.067,.062)
  }
  for(let i=0;i<3;i++){
   const y=1.47+i*1.21
   box(shelf,wood,0,y,0,2.6,.124,.874,.028)
   for(const s of [-1,1])box(shelf,dark,s*.944,y-.18,0,.099,.352,.35,.019)
   for(let j=0;j<6;j++){
    const b=book(shelf,-1.04+j*.193,y+.484,0,j+i)
    b.rotation.z=pi/2;b.scale.x=.82+rand()*.25
   }
   if(i===1){
    for(let j=0;j<3;j++) book(shelf,.655,y+.16+j*.189,0,j+3).rotation.y=rand()*.3
   }else plant(shelf,.652,y+.059,0,.78)
  }
 }
 // Hand-painted wall clock with a stepped brass bezel.
 const clock=group(scene,1.184,3.65,-3.25)
 cyl(clock,dark,0,0,0,.616,.616,.183).rotation.x=pi/2
 cyl(clock,0xffe5ae,0,0,.102,.519,.519,.026).rotation.x=pi/2
 ring(clock,brass,0,0,.133,.534,.032)
 for(let j=0;j<12;j++){
  const a=j*pi/6
  box(clock,0x60291a,.448*Math.sin(a),.448*Math.cos(a),.125,.028,.084,.014).rotation.z=-a
 }
 const hour=group(clock),minute=group(clock)
 box(hour,0x29181b,0,.115,.144,.046,.302,.025,.012)
 box(minute,0x29181b,0,.17,.171,.029,.406,.022,.009)
 egg(clock,brass,0,0,.19,.06,.06,.028)
 // Warm festoon across the rear wall.
 const festoon=lit(new T.Color(0xffbd58).multiplyScalar(3.2))
 const cord=[]
 for(let i=0;i<=30;i++){
  const x=-5+i*.34,y=5+.384*Math.cos(x*1.39)
  cord.push([x,y,-3.071])
  egg(scene,festoon,x,y-.085,-3.071,.051,.067,.051)
 }
 tube(scene,dark,cord,.013,90,8)
 plant(scene,-2.84,0,-2.53,1.65)
 return (day,q)=>{festoon.color.set(0xffbd58).multiplyScalar(3.2-3.14*(q.dark||0));sky.color.set(day?0xadddff:0x193364).multiplyScalar(day?3:1);hour.rotation.z=day?1.27:1.53;minute.rotation.z=day?-1.67:-3.67}
}
export function home(scene){
 const wall=interior(scene),desk=study(scene)
 const key=add(scene,new T.DirectionalLight(),4,7,5)
 key.castShadow=true;key.shadow.mapSize.set(2048,2048)
 Object.assign(key.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:.2,far:20})
 key.shadow.camera.updateProjectionMatrix();key.shadow.normalBias=.009;key.shadow.bias=-.00021;key.shadow.radius=4
 const fill=add(scene,new T.HemisphereLight(0xffe6cc,0xffaf92))
 const rim=add(scene,new T.DirectionalLight(),-3,4,-4)
 const softbox=add(scene,new T.PointLight(0xffce82,3,6),-1.2,4.1,5.99)
 const bounce=add(scene,new T.PointLight(0xffb051,3.7,5),.8,3.2,-1.6)
 return (day,t,q={})=>{
  scene.environmentIntensity=day?.24:.136
  wall(day,q);desk(day,q)
  softbox.position.set(day?1.52:-1.44,day?3.52:3.89,day?5.83:3.32)
  softbox.intensity=day?3.38:5.2
  key.position.set(day?-6:5,6.7,day?4.6:2.6)
  key.color.set(day?0xffdda0:0xffac60);key.intensity=day?1.95:.82
  rim.color.set(day?0xffedba:0x88bdff);rim.intensity=day?3.7:2.27
  fill.intensity=day?.32:.19
  bounce.intensity=day?1.5:1.2
  const dark=q.dark||0
  key.color.lerp(new T.Color(0x689fff),dark)
  softbox.color.set(0xffce82).lerp(new T.Color(0x739bff),dark)
  fill.color.set(0xffe6cc).lerp(new T.Color(0x657cfe),dark)
  scene.environmentIntensity*=1-.54*dark
  key.intensity*=1-.53*dark;softbox.intensity*=1-.48*dark;bounce.intensity*=1-dark
  rim.intensity+=.3*dark;rim.color.lerp(new T.Color(0x6097ff),dark)
 }
}
