import * as T from 'three'
import {V,group,egg,box,mat,mesh,tube,canvas,pi,tau,clamp,ring} from './kit.js'

export const cast={
 dad:{father:true,skin:'#82c95b',accent:'#39934e',size:1},
 son:{father:false,skin:'#ffaf37',accent:'#e56823',size:.757}
}
const ink=mat('#261821',{roughness:.85}),edge=mat('#34202a',{side:T.BackSide,roughness:1})
function rim(m,w=.013){
 const o=new T.Mesh(m.geometry,edge)
 o.scale.set(1+w/m.scale.x,1+w/m.scale.y,1+w/m.scale.z)
 m.add(o)
 return m
}

// Artwork uses longitude & latitude on a single rounded head. No camera-facing sprites.
function head(parent,spec){
 const {father,skin,accent}=spec
 const g=group(parent)
 const tex=canvas(2048,1024,()=>{})
 tex.wrapT=T.ClampToEdgeWrapping
 const shape=new T.SphereGeometry(1,112,72)
 const pos=shape.attributes.position
 for(let j=0;j<pos.count;j++){
  const y=pos.getY(j),a=pos.getX(j),z=pos.getZ(j)
  const cheek=1-.115*y
  pos.setXYZ(j,a*cheek*(a>0?1+.135*Math.exp(-((y+.3)**2)*12):1),Math.sign(y)*Math.pow(Math.abs(y),.94),z*cheek)
 }
 shape.computeVertexNormals()
 const face=mesh(g,shape,mat(0xffffff,{map:tex,roughness:.82}))
 face.rotation.y=-pi/2
 // Sphere starts at -X. Place the centre of our UV canvas toward +Z.
 face.scale.set(.614,.661,.826);rim(face)
 const ctx=tex.image.getContext('2d')
 const dark='#28151f',cream='#ffe7ac'
 function oval(x,y,w,h,color,a=0){
  ctx.beginPath();ctx.ellipse(x,y,w,h,a,0,tau);ctx.fillStyle=color;ctx.fill()
 }
 function path(d,color,w=0){
  const p=new Path2D(d)
  if(w){ctx.lineWidth=w;ctx.strokeStyle=color;ctx.stroke(p)}
  else{ctx.fillStyle=color;ctx.fill(p)}
 }
 // A detachable prop takes over from the drawn moustache on the reaction frame.
 const loose=group(g,0,-.21,.69)
 if(father)for(const s of [-1,1]){
  const half=group(loose)
  tube(half,ink,[[0,0,0],[s*.109,-.021,0],[s*.247,-.039,-.025],[s*.342,.014,-.056]],v=>.004+.056*Math.pow(Math.sin(pi*Math.pow(v,.65)),.65),30,16)
 }
 const tuft=group(g,0,.586,.02)
 if(spec.hat)spec.hat(g)
 else if(!father){
  egg(tuft,skin,-.083,.095,0,.072,.177,.072).rotation.z=.84
  egg(tuft,skin,.045,.078,.014,.061,.13,.061).rotation.z=-.65
 }
 return (q)=>{
  const {look=0,lookY=0,blink=0,brow=0,open=0,smile=0,tilt=0,turn=0,nod=0}=q
  g.rotation.set(nod,turn,tilt,'YXZ')
  loose.visible=!!q.drop
  if(q.drop){
   loose.position.set(.055*q.drop,-.219-.669*q.drop,.717-.113*q.drop)
   loose.rotation.z=-.264*q.drop
   for(let i=0;i<loose.children.length;i++)loose.children[i].rotation.z=(1-2*i)*.762*q.drop
  }
  const shock=q.shock||0, squash=q.squash||0, pride=q.pride||0
  g.scale.set(1+squash*.55,1-squash,1+squash*.4)
  tuft.rotation.z=tilt*.82
  ctx.save();ctx.translate(1024,512);ctx.lineCap=ctx.lineJoin='round'
  ctx.fillStyle=skin;ctx.fillRect(-1024,-512,2048,1024)
  for(const s of [-1,1]){
   ctx.save();ctx.scale(s,1)
   oval(385,-189,82,71,accent,.48)
   oval(287,-236,38,33,accent)
   oval(433,-67,38,31,accent)
   oval(243,38,38,18,spec.blush||(father?'#acd34b':'#ff7141'))
   ctx.restore()
  }
  path('M-1024 173 Q-390 185 -297 98 Q-245 60 -141 81 Q0 102 141 81 Q245 60 297 98 Q390 185 1024 173V520H-1024Z',cream)
  for(const s of [-1,1]){
   const x=s*125,y=-32
   if(blink>.83)path('M'+(x-38)+' -21 q36 16 76 0',dark,10)
   else{
    ctx.save();ctx.translate(x,y);ctx.scale(1+.21*shock,(1-blink)*(1+.33*shock))
    if(spec.lashes){
     ctx.save();ctx.scale(s,1)
     path('M32 -49 Q54 -41 68 -60 M43 -33 Q67 -27 78 -42',dark,9)
     ctx.restore()
    }
    oval(0,0,57,67,dark);oval(0,1,52,62,'#fffceb')
    const px=look*19-s*5,py=lookY*13
    oval(px,py,31-20*shock,43-29*shock,dark);oval(px-8+5*shock,py-17+12*shock,9-6*shock,10-6*shock,'#fff');ctx.restore()
   }
   ctx.save();ctx.translate(s*137,-127-13*brow*s-53*shock-(spec.browLift||0));ctx.rotate(s*(father?-.34+.55*shock+pride*.41:.27-.29*(q.sly||0)-.67*(q.stern||0))+brow*.15)
   path('M-43 0 Q0 -13 43 0',dark,father?23:14)
   ctx.restore()
   oval(s*24,43,6,10,father?'#274833':'#8c401f',s*.3)
  }
  if(q.sweat){
   ctx.save();ctx.translate(263,-111+q.sweat*79);ctx.scale(q.sweat,q.sweat)
   path('M0 -52Q-5 -35 -22 -5C-54 52 51 49 21 -4Z','#477a89')
   path('M0 -43Q-5 -25 -18 -2C-43 43 39 42 17 -1Z','#abf3ff')
   oval(-10,9,5,8,'white');ctx.restore()
  }
  if(father)oval(0,-168,13,26,'#d83522')
  if(spec.bindi){
   oval(0,-147,21,21,'#ffd063');oval(0,-147,17,17,spec.bindi)
  }
  if(spec.stubble)for(const s of [-1,1]){
   ctx.save();ctx.scale(s,1)
   for(const [x,y] of [[114,144],[144,128],[153,166],[189,141],[102,179],[209,112],[183,187]])
    oval(x,y,3,9,'#835033',.48)
   ctx.restore()
  }
  const m=father?135:106
  if(q.gasp){
   const r=24+45*q.gasp
   oval(0,m+r+1,42+27*q.gasp,r,dark)
   oval(0,m+1.58*r,22+11*q.gasp,.23*r,'#fd7080')
   for(const s of [-1,1])oval(31*s,m+.29*r,8,.14*r,'#fffbe6')
  }else if(q.round&&open>.08){
   const ry=9+open*44
   oval(0,m+ry+3,48-20*q.round,ry,dark)
   oval(0,m+ry*1.54+3,15,ry*.25,'#ff7981')
  }else if(q.protest&&open>.06){
   const d=24+65*open
   path('M-62 '+(m+23)+' Q0 '+(m-25)+' 62 '+(m+23)+' Q87 '+(m+d)+' 0 '+(m+d)+' Q-87 '+(m+d)+' -62 '+(m+23),dark)
   if(open>.33)path('M-45 '+(m+19)+'q45 -23 90 0 l-7 9 q-38 -15 -76 0Z','#fff9d9')
   oval(0,m+d*.84,28,6+6*open,'#ff7981')
  }else if(shock>.52){oval(0,174,24,27,dark)}else if(open>.06){
   const gap=10+open*89
   path('M-74 '+m+' q74 17 148 0 Q45 '+(m+gap+12)+' 0 '+(m+gap+12)+' Q-54 '+(m+gap+12)+' -74 '+m,dark)
   oval(2,m+gap*.8+6,28,gap*.13,'#ff7981')
   if(open>.27)path('M-55 '+(m+4)+'l18 2 -6 17Z M55 '+(m+4)+'l-18 2 6 17Z','#fff')
  }else path('M-56 '+(m+10)+'q56 '+(smile*43)+' 112 0',dark,10)
  if(father&&!q.drop)for(const s of [-1,1]){
   ctx.save();ctx.translate(0,shock*3);ctx.scale(s,1);ctx.rotate(shock*.31)
   path('M-3 105C10 56 54 77 89 90Q127 105 160 71C151 149 52 149 -3 105Z',dark)
   ctx.restore()
  }
  ctx.restore();tex.needsUpdate=true
 }
}
function limb(parent,points,r=.047){
 const stick=tube(parent,ink,points,r,28,14)
 return pts=>stick.bend(pts)
}
// A wrist is a ball and a handful of round-ended strokes, posed with a single angle.
function hand(parent){
 const g=group(parent)
 egg(g,ink,0,0,0,.102,.105,.083)
 const finger=group(g), wave=group(g), three=group(g),two=group(g)
 function dash(p,x,y,X,Y,r){
  tube(p,ink,[[x,y,0],[X,Y,0]],r,8,14)
  egg(p,ink,X,Y,0,r,r,r)
 }
 dash(finger,0,.018,0,.239,.043)
 dash(finger,-.041,.016,-.1,.075,.04)
 for(const s of [-1,0,1])dash(wave,.045*s,.018,.138*s,s?.153:.21,.041)
 for(const s of [-1,0,1])dash(three,.048*s,.02,.143*s,s?.257:.291,.039)
 for(const s of [-1,1])dash(two,.035*s,.02,.093*s,.256,.04)
 return (pt,angle,mode)=>{
  g.position.set(...pt);g.rotation.z=angle
  finger.visible=mode==='point';wave.visible=mode==='open'
  three.visible=mode==='three';two.visible=mode==='two'
 }
}
function schoolProps(torso){
 const card=group(torso), pen=group(torso),bag=group(torso)
 const map=canvas(512,624,c=>{
  c.fillStyle='#fff5d5';c.fillRect(0,0,512,624)
  c.lineWidth=6;c.strokeStyle=c.fillStyle='#243b57';c.strokeRect(16,16,480,592)
  c.textAlign='center';c.font='900 62px Arial';c.fillText('REPORT',256,99)
  c.fillRect(52,126,406,6)
  for(let i=0;i<4;i++){c.fillRect(54,163+31*i,212+i%2*69,8);c.fillRect(369,163+31*i,78,8)}
  c.translate(256,429);c.rotate(-.19);c.strokeStyle=c.fillStyle='#dc1924';c.lineWidth=14
  c.beginPath();c.ellipse(0,0,145,134,0,0,2*pi);c.stroke()
  c.font='900 234px Arial';c.fillText('F',0,83)
 })
 box(card,'#ffe1b1',-.411,0,-.067,.99,1.2,.028,.012)
 mesh(card,new T.PlaneGeometry(.99,1.2),mat('#ffffff',{map}),-.411,0,-.051)
 tube(pen,'#ef4c24',[[0,-.33,0],[0,.459,0]],.035)
 tube(pen,'#f8cb80',[[0,-.33,0],[0,-.43,0]],t=>.035-.033*t)
 egg(pen,ink,0,-.424,0,.009,.016,.009)
 tube(pen,'#f1ce61',[[0,.357,0],[0,.421,0]],.041)
 egg(pen,'#ffac96',0,.46,0,.035,.055,.035)
 box(bag,'#087989',0,.038,-.284,.986,1.03,.453,.21)
 for(const s of [-1,1])tube(bag,'#149daa',[[s*.339,-.255,.161],[s*.291,.104,.289],[s*.303,.38,.136],[s*.313,.435,-.203]],.054)
 return q=>{
  bag.visible=q.school!==false
  card.visible=!!q.report;pen.visible=!!q.pencil
  if(card.visible){card.scale.setScalar(.79);card.position.set(...q.right.end);card.rotation.set(...q.report,'YXZ')}
  if(pen.visible){pen.position.set(...q.right.end);pen.rotation.set(...q.pencil)}
 }
}
function handset(torso){
 const g=group(torso)
 const red=mat('#eb2b2f',{roughness:.23,metalness:.23}),trim=mat('#ffd59a',{metalness:.56,roughness:.25})
 box(g,red,0,0,0,.319,.547,.119,.053)
 box(g,trim,0,0,0,.327,.531,.055,.025)
 box(g,red,0,0,.034,.313,.536,.066,.031)
 box(g,'#202033',0,.057,-.058,.278,.358,.018,.009)
 box(g,'#5fdbed',0,.079,-.07,.252,.285,.01)
 box(g,'#262534',0,.207,-.067,.088,.019,.012,.005)
 box(g,trim,.158,.083,0,.024,.093,.04,.011)
 box(g,'#6c1d31',-.067,.163,.073,.12,.135,.024,.011)
 ring(g,trim,-.064,.164,.092,.041,.008)
 egg(g,'#18182e',-.064,.164,.091,.036,.036,.012)
 egg(g,'#9bbcea',-.075,.175,.102,.011,.011,.003)
 egg(g,'#fff3b3',.033,.174,.071,.018,.018,.009)
 // Fingers follow the edge of the case as the wrist rolls into typing position.
 for(const y of [-.144,-.071]){
  tube(g,ink,[[-.172,y,-.014],[-.176,y,.044],[-.15,y,.073],[-.087,y,.073]],.035,10,12)
  egg(g,ink,-.087,y,.073,.036,.035,.035)
 }
 for(let i=0;i<5;i++)box(g,'#841228',.031*i-.062,-.201,.069,.014,.026,.005)
 return q=>{
  g.visible=!!q.phone
  if(!g.visible)return
  const [x,y,z]=q.left.end
  g.position.set(x+.094,y+.112,z+.011)
  g.rotation.set(...q.phone,'YXZ')
 }
}
function dadProps(torso){
 const phone=handset(torso)
 const medal=group(torso,0,.341,.344),bill=group(torso),pen=group(torso)
 for(const s of [-1,1]){
  const ribbon=box(medal,'#28429e',s*.116,-.159,.038,.089,.51,.043,.015)
  ribbon.rotation.z=-s*.5
 }
 const disc=group(medal,0,-.42,.09)
 const gold=mat('#ffc239',{metalness:.43,roughness:.29})
 egg(disc,gold,0,0,0,.207,.207,.046)
 ring(disc,'#fff092',0,0,.022,.17,.012)
 const one=canvas(192,192,c=>{
  c.textAlign='center';c.fillStyle='#974012';c.font='900 159px Arial';c.fillText('1',96,153)
 })
 mesh(disc,new T.PlaneGeometry(.311,.311),mat('#ffffff',{map:one,transparent:true,alphaTest:.35}),0,0,.05)
 const paper=canvas(512,704,c=>{
  c.fillStyle='#fffbdf';c.fillRect(0,0,512,704)
  c.fillStyle='#15395b';c.fillRect(0,0,512,160)
  c.fillStyle='#ffe252';c.beginPath()
  for(const [x,y] of [[80,17],[39,91],[78,91],[65,144],[137,61],[96,61],[121,17]])c.lineTo(x,y)
  c.fill()
  c.fillStyle='#fff';c.font='900 58px Arial';c.fillText('POWER',162,74);c.fillText('BILL',162,136)
  c.fillStyle='#fcaa23';c.fillRect(0,160,512,13)
  for(let i=0;i<7;i++){c.fillStyle=i===6?'#d33122':'#5788ad';c.fillRect(56+i*60,389-([43,68,88,51,84,102,194][i]),43,[43,68,88,51,84,102,194][i])}
  c.fillStyle='#15395b';c.fillRect(47,390,423,5)
  c.font='bold 40px Arial';c.fillText('AMOUNT DUE',57,465)
  c.fillStyle='#c6291b';c.font='900 89px Arial';c.fillText('Rs 9,999',46,558)
  c.fillStyle='#15395b'
  for(let i=0;i<61;i++)c.fillRect(46+7*i,601,i%3?2:6,54)
 })
 box(bill,'#fbeabc',.321,0,-.081,.851,1.17,.019,.008)
 mesh(bill,new T.PlaneGeometry(.852,1.17),mat('white',{map:paper}),.321,0,-.069)
 tube(pen,'#dc3524',[[0,-.35,0],[0,.499,0]],.039)
 tube(pen,'#f9bf78',[[0,-.35,0],[0,-.458,0]],v=>.038-.037*v)
 egg(pen,ink,0,-.453,0,.011,.016,.011)
 tube(pen,'#ffca55',[[0,.398,0],[0,.456,0]],.044)
 return q=>{
  phone(q)
  medal.visible=!!q.medal;bill.visible=!!q.bill;pen.visible=!!q.pencil
  medal.rotation.z=q.swing||0
  if(bill.visible){bill.scale.setScalar(.909);bill.position.set(...q.left.end);bill.rotation.set(...q.bill,'YXZ')}
  if(pen.visible){pen.position.set(...q.right.end);pen.rotation.set(...q.pencil)}
 }
}
export function actor(scene,spec){
 const {father,skin,size}=spec
 const root=group(scene);root.scale.setScalar(size)
 const torso=group(root)
 rim(egg(torso,skin,0,0,0,.426,.597,.344))
 const tummy=egg(torso,'#ffe3a0',0,-.072,.135,.321,.462,.24)
 tummy.geometry=new T.SphereGeometry(1,96,64)
 const neck=group(torso,0,1.055,0)
 const face=head(neck,spec)
 if(father){
  const scarf=group(torso,0,.421,0)
  scarf.rotation.z=-.11
  egg(scarf,'#c43023',0,0,0,.481,.148,.429)
  box(scarf,'#db3523',-.268,-.318,.274,.192,.655,.116,.051).rotation.z=-.17
  for(const dy of [-.522,-.577])box(scarf,'#ffd453',-.318,dy,.337,.184,.022,.018,.008).rotation.z=-.17
 }
 const props=spec.costume?spec.costume(torso):father?dadProps(torso):schoolProps(torso)
 const legs=[],arms=[],feet=[]
 for(const s of [-1,1]){
  const foot=group(root)
  rim(egg(foot,ink,0,0,0,.19,.092,.187),.002)
  feet.push(foot)
  legs.push(limb(root,[[0,0,0],[0,.81,0]],.055))
  arms.push({bend:limb(torso,[[0,0,0],[0,.4,0]]),pose:hand(torso)})
 }
 return q=>{
  const {xyz,yaw=0,lean=0,bob=0,left,right,step=0}=q
  root.position.set(...xyz);root.rotation.y=yaw
  torso.position.set(lean,1.254+bob,0)
  face(q);props?.(q)
  for(const i of [0,1]){
   const s=i*2-1,lift=Math.max(0,s*step)
   const x=s*.268+s*lift*.12,y=.122+lift*.24
   if(q.seated && q.swing!=null){
    const z=.59+s*q.swing
    feet[i].position.set(x+s*.043,y+.021,z+.042)
    legs[i]([[x,y,z],[s*.265,.628,.518],[s*.254,.767,.443],[s*.171+lean,.86+bob,0]])
   }else{
    feet[i].position.set(x+s*.043,y,q.seated?.51:.064)
    legs[i]([[x,y,q.seated?.51:0],[s*.248+lean*.31,.43+lift*.12,q.seated?.46:.047+lift*.167],[s*.171+lean,.908+bob,0]])
   }
   const {end=[s*.573,-.337,.112],elbow=[s*.58,-.062,.055],angle=0,mode='fist'}=(i?right:left)||{}
   arms[i].bend([[s*.29,.207,.04],elbow,end])
   arms[i].pose(end,angle,mode)
  }
 }
}
