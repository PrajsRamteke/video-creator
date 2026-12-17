// Short Tales host. Face artwork wraps around a solid head so it turns with the actor.
import * as T from 'three'
import {V,pi,tau,group,mesh,mat,egg,box,cyl,tube,ring,canvas,clamp,lit} from './kit.js'
const peach='#ed985d',ink='#20192b',cream='#fff6df',teal='#00a799',dark='#08465b',gold='#ffb021'
const velvet=mat('#241c30',{roughness:.92}),rubber=mat(ink,{roughness:.96})
function face(parent){
 const g=group(parent)
 const texture=canvas(2048,1024,()=>{})
 const skull=new T.SphereGeometry(1,104,76)
 const a=skull.attributes.position
 for(let j=0;j<a.count;j++){
  const y=a.getY(j),d=1-.14*Math.max(0,-y-.36)+.045*Math.exp(-((y+.35)**2)*12)
  a.setXYZ(j,a.getX(j)*d,Math.sign(y)*Math.abs(y)**.945,a.getZ(j)*d)
 }
 skull.computeVertexNormals()
 const head=mesh(g,skull,mat('white',{map:texture,roughness:.96}))
 head.rotation.y=-pi/2;head.scale.set(.645,.763,.737)
 for(const s of [-1,1]){
  egg(g,peach,s*.73,-.056,.011,.144,.183,.104)
  egg(g,'#cd6343',s*.761,-.055,.081,.078,.105,.029)
  egg(g,peach,s*.723,-.1,.093,.04,.051,.022)
 }
 // Sculpted side-part, lifted fringe and flyaway.
 egg(g,velvet,0,.363,-.161,.781,.545,.628)
 for(const s of [-1,1]){
  egg(g,velvet,s*.612,.302,.047,.159,.384,.341).rotation.z=.324*s
  egg(g,velvet,s*.656,.198,.168,.071,.234,.122).rotation.z=.145*s
 }
 const hair=group(g)
 egg(hair,velvet,-.163,.651,.289,.677,.293,.336).rotation.z=.281
 egg(hair,velvet,-.172,.767,.065,.607,.289,.494).rotation.z=.265
 egg(hair,velvet,.496,.546,.282,.332,.204,.263).rotation.z=-.738
 egg(hair,velvet,-.366,.578,.41,.392,.167,.149).rotation.z=.316
 tube(hair,velvet,[[.224,.765,.336],[.003,.959,.362],[-.344,1.019,.297],[-.635,1.138,.147]],u=>.013+.141*(1-u),34,18)
 tube(hair,'#463348',[[-.63,.625,.512],[-.357,.727,.605],[-.114,.832,.587],[.086,.868,.516]],u=>.004+.021*Math.sin(u*pi))
 const c=texture.image.getContext('2d')
 const ellipse=(x,y,w,h,col,angle=0)=>{c.fillStyle=col;c.beginPath();c.ellipse(x,y,w,h,angle,0,tau);c.fill()}
 const line=(s,col,w=0)=>{const p=new Path2D(s);if(w){c.lineWidth=w;c.strokeStyle=col;c.stroke(p)}else{c.fillStyle=col;c.fill(p)}}
 const faceInk='#311829'
 return q=>{
  const {turn=0,nod=0,tilt=0,blink=0,look=0,lookY=0,shock=0,open=0,smile=0,squash=0,brow=0}=q
  g.rotation.set(nod,turn,tilt,'YXZ')
  g.scale.set(1+squash*.43,1-squash,1+squash*.38)
  hair.rotation.z=tilt*.113+q.hair
  c.save();c.fillStyle=peach;c.fillRect(0,0,2048,1024)
  c.translate(1024,512);c.lineJoin=c.lineCap='round'
  for(let s of [-1,1]){
   c.save();c.translate(124*s,4)
   ellipse(s*64,86,56,23,'#ef7853',s*.12)
   for(let i=-1;i<2;i++)ellipse(s*(54+19*i),85+(i===0?6:-4),4.3,4.6,'#c75a40')
   const lid=clamp(blink)
   if(lid>.83)line('M-51 5Q0 '+(q.happy?-35:36)+' 51 5',faceInk,13)
   else{
    c.save();c.scale(1+.123*shock,(1+.173*shock)*(1-lid))
    ellipse(0,0,66,77,faceInk)
    ellipse(0,2,61,70,'#fff9e9')
    const dx=look*(22+6*shock)-5*s,dy=lookY*17
    ellipse(dx,dy,37-16*shock,51-22*shock,'#67301f')
    ellipse(dx,dy-3,32-15*shock,45-21*shock,'#23152b')
    ellipse(dx-10,dy-20+7*shock,11,13,'white')
    ellipse(dx+12,dy+10,5,5,'#fff4d6')
    c.restore()
   }
   c.translate(0,-109-31*shock-23*brow*s+(q.frown||0)*8)
   c.rotate(s*(.19-.584*(q.frown||0))+.236*brow)
   line('M-50 3Q0 -21 50 2',faceInk,19)
   c.restore()
  }
  line('M-9 37Q-20 51 -11 56Q2 61 15 53','#ae492b',7)
  const y=98
  if(q.gasp||q.round&&open>.082){
   const d=q.gasp||open
   ellipse(0,133,21+17*d,19+36*d,faceInk)
   ellipse(0,144+23*d,14+9*d,6+8*d,'#ff7b73')
  }else if(open>.062){
   const h=16+open*66,w=61+14*smile
   c.save();c.translate(0,y);c.scale(w/72,1)
   const shape=new Path2D('M-72 1 Q0 '+(smile*19-7)+' 72 1 C65 '+(h+21)+' -62 '+(h+21)+' -72 1')
   c.fillStyle=faceInk;c.fill(shape);c.clip()
   ellipse(2,h+11,48,14+9*open,'#ff757d')
   if(open>.18)line('M-60 -12 L57 -12 L52 13 Q0 24 -51 13Z',cream)
   c.restore()
  }else line('M-59 113 Q0 '+(113+50*smile)+' 59 113',faceInk,11)
  c.restore();texture.needsUpdate=true
 }
}
function hand(g,s){
 const wrist=group(g)
 egg(wrist,rubber,0,0,0,.099,.104,.084)
 const open=group(wrist),finger=group(wrist)
 function digit(obj,x,y,X,Y,r=.037){
  tube(obj,rubber,[[x,y,0],[X,Y,0]],r,7,10)
  egg(obj,rubber,X,Y,0,r,r,r)
 }
 for(let j=-1;j<=1;j++)digit(open,.042*j,.027,.133*j,j?.165:.218)
 digit(open,-s*.039,0,-s*.154,.06)
 digit(finger,0,.04,0,.263,.043);digit(finger,-s*.046,0,-s*.107,.071,.039)
 return q=>{
  wrist.position.set(...q.end);wrist.rotation.z=q.rot||0
  finger.visible=q.mode==='point';open.visible=q.mode==='open'
 }
}
function lightning(g,x,y,z,size){
 const bolt=new T.Shape()
 ;[[-.07,.16],[.078,.16],[.01,.035],[.117,.035],[-.084,-.182],[-.034,-.035],[-.126,-.035]].forEach(([a,b],i)=>bolt[i?'lineTo':'moveTo'](a*size,b*size))
 mesh(g,new T.ExtrudeGeometry(bolt,{depth:.01,bevelThickness:.005,bevelSize:.005,bevelSegments:2}),gold,x,y,z)
}
export function phone(parent){
 const g=group(parent)
 const shell=mat('#763ada',{roughness:.34,metalness:.16})
 box(g,shell,0,0,0,.458,.858,.098,.047)
 box(g,'#191729',0,0,.031,.447,.848,.061,.028)
 box(g,'#442276',.113,.292,-.051,.197,.211,.037,.016)
 for(let y of [.247,.338]){
  egg(g,'#1d1a31',.141,y,-.079,.044,.044,.016)
  egg(g,'#62caff',.131,y+.014,-.091,.013,.013,.004)
 }
 egg(g,cream,.066,.294,-.073,.018,.018,.008)
 box(g,'#dbb8ff',.23,.153,0,.012,.104,.03,.005)
 egg(g,'#311f5e',0,-.013,-.048,.102,.102,.012)
 const logo=group(g,0,-.013,-.057);logo.rotation.y=pi;lightning(logo,0,0,0,.422)
 const map=canvas(480,960,()=>{}),c=map.image.getContext('2d')
 const screen=mesh(g,new T.PlaneGeometry(.413,.807),new T.MeshBasicMaterial({map,transparent:true,alphaTest:.28,toneMapped:false}),0,0,.063)
 const round=(x,y,w,h,r,col)=>{c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
 const text=(str,y,f,col='white')=>{c.fillStyle=col;c.font='bold '+f+'px Arial';c.textAlign='center';c.fillText(str,240,y)}
 function update(state,swipe=0){
  c.clearRect(0,0,480,960);c.save()
  c.beginPath();c.roundRect(0,0,480,960,46);c.clip()
  const grad=c.createLinearGradient(0,0,240,960)
  grad.addColorStop(0,'#221554');grad.addColorStop(.59,'#6041cf');grad.addColorStop(1,'#17b6c7')
  c.fillStyle=grad;c.fillRect(0,0,480,960)
  for(let j=0;j<3;j++){
   c.fillStyle=['#1fdfdb50','#682cc157','#f393f548'][j]
   c.beginPath();c.arc(j*258-30,814+j*71,274,0,tau);c.fill()
  }
  c.save();c.translate(0,-swipe*960)
  text('9:41',244,142);text('MONDAY',313,28,'#ddd4ff')
  round(88,451,304,83,41,'#2717628f');text('No notifications',503,30)
  c.strokeStyle='white';c.lineWidth=10;c.beginPath();c.arc(240,101,17,pi,2*pi);c.stroke()
  round(215,100,50,37,9,'white')
  c.restore()
  if(state==='mystery'){
   c.save();c.translate(0,(1-swipe)*960)
   text('?',575,350,'#ffe468');c.restore()
  }else if(state==='ask')text('?',602,386,'#ffe468')
  else if(state==='empty'){text('0',572,268);text('NOTIFICATIONS',660,31)}
  round(166,19,148,33,19,'#16142a');round(161,924,158,8,5,'white')
  for(let i=0;i<4;i++)round(351+11*i,45-5*i,7,8+5*i,3,'white')
  round(409,33,36,17,5,'#b8ffee')
  c.restore();map.needsUpdate=true
 }
 update('locked')
 return {g,update}
}
export function presenter(scene){
 const root=group(scene),body=group(root),neck=group(body,0,1.216,0)
 const poseHead=face(neck)
 cyl(body,peach,0,.526,0,.185,.172,.342)
 egg(body,teal,0,.019,0,.464,.617,.352)
 box(body,teal,0,-.165,.014,.878,.712,.633,.223)
 box(body,'#087b79',0,-.471,.006,.868,.127,.596,.061)
 egg(body,'#067574',0,.419,-.106,.547,.262,.39)
 egg(body,teal,0,.434,0,.51,.137,.431)
 box(body,'#048d85',0,-.288,.33,.541,.241,.049,.024)
 for(let s of [-1,1]){
  tube(body,cream,[[s*.127,.434,.394],[s*.17,.337,.359],[s*.183,.151,.35]],.015,12,10)
  egg(body,gold,s*.183,.151,.35,.023,.041,.019)
  egg(body,teal,s*.394,.242,0,.137,.192,.194)
 }
 lightning(body,0,.022,.355,.838)
 const arms=[],hands=[],feet=[],legs=[]
 for(let s of [-1,1]){
  arms.push(tube(body,rubber,[[0,0,0],[0,1,0]],.056,28,14))
  hands.push(hand(body,s))
  const shoe=group(root)
  feet.push(shoe)
  shoe.rotation.y=s*.203
  box(shoe,'#fdf6e1',0,.048,.039,.349,.096,.494,.046)
  box(shoe,'#f65b37',0,.122,.023,.342,.164,.472,.079)
  box(shoe,cream,0,.157,.182,.327,.107,.156,.05)
  for(let z of [.022,.084])box(shoe,cream,0,.203,z,.175,.021,.025,.01)
  legs.push(tube(root,rubber,[[0,0,0],[0,1,0]],.068))
 }
 const device=phone(body),grip=[]
 for(let j=0;j<3;j++)grip.push(egg(device.g,rubber,.21,-.21+.077*j,.036,.049,.036,.051))
 return q=>{
  root.visible=!!q
  if(!q)return
  root.position.set(...q.xyz);root.rotation.y=q.yaw
  body.position.set(q.lean,1.46+q.bob,0)
  poseHead(q)
  for(let j=0;j<2;j++){
   const s=j*2-1,step=Math.max(0,s*q.step)
   const x=s*.282+s*.049*step,y=.011+.208*step
   feet[j].position.set(x,y,.057+.207*step)
   legs[j].bend([[s*.202+q.lean,1.043+q.bob,0],[s*.257+.31*q.lean,.612+.105*step,.031+.143*step],[x,y+.121,.066+.204*step]])
   const h=j?q.right:q.left
   arms[j].bend([[s*.413,.24,.042],h.elbow,h.end])
   hands[j](h)
  }
  device.g.visible=q.device!==false
  if(device.g.visible){
   const d=device.g
   d.rotation.set(...q.angle,'YXZ')
   d.position.copy(V(...q.left.end)).add(V(.073,.187,.115))
   const front=Math.cos(q.angle[1])
   for(let i=0;i<3;i++)grip[i].position.set(front>0?-.205:.205,-.22+.072*i,.061*front)
   device.update(q.screen||'locked',q.screen?1:0)
  }
 }
}
