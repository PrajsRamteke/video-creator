import * as T from 'three'
import {inks} from './cast-shade.js'

const PI=Math.PI, sin=Math.sin, cos=Math.cos, clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x))
const v=(x,y,z)=>new T.Vector3(x,y,z)
const finest=new T.SphereGeometry(1,48,32), orb=new T.SphereGeometry(1,24,16), pebble=new T.SphereGeometry(1,14,10)
function group(parent,x=0,y=0,z=0){
 const o=new T.Group()
 parent.add(o);o.position.set(x,y,z);return o
}
function sculpt(radiusX,radiusY,radiusZ,fn,count=28){
 const g=new T.SphereGeometry(1,count,Math.floor(count*.7)),a=g.attributes.position
 for(let i=0;i<a.count;i++){
  const x=a.getX(i),y=a.getY(i),z=a.getZ(i)
  const p=fn(x,y,z)
  a.setXYZ(i,p[0]*radiusX,p[1]*radiusY,p[2]*radiusZ)
 }
 g.computeVertexNormals()
 return g
}
function ribbon(parent,mat,r=0.12){
 const n=13,m=19
 const g=new T.BufferGeometry(),buf=new Float32Array((n+1)*(m+1)*3)
 const uv=[],idx=[]
 for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){
  uv.push(j/m,i/n)
  let a=i*(m+1)+j
  if(i<n&&j<m)idx.push(a,a+1,a+m+1,a+1,a+m+2,a+m+1)
 }
 g.setAttribute('position',new T.BufferAttribute(buf,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx)
 const mesh=new T.Mesh(g,mat)
 mesh.frustumCulled=false;parent.add(mesh)
 return {mesh,shape(a,b,c){
  const ab=b.clone().sub(a),bc=c.clone().sub(b)
  const side=v(1,0,0),up=v(0,1,0)
  let previous=null
  for(let i=0;i<=n;i++){
   const t=i/n,t1=1-t
   const centre=a.clone().multiplyScalar(t1*t1).addScaledVector(b,2*t*t1).addScaledVector(c,t*t)
   const d=ab.clone().lerp(bc,t).normalize()
   const u=previous?previous.clone().addScaledVector(d,-previous.dot(d)).normalize():(Math.abs(d.dot(side))>.95?up:side).clone().cross(d).normalize()
   previous=u
   const w=d.clone().cross(u)
   const R=r*(.96+.082*sin(t*PI)-.16*t)
   for(let j=0;j<=m;j++){
    let k=(i*(m+1)+j)*3
    const angle=j/m*2*PI,x=R*cos(angle),y=R*sin(angle)
    buf[k]=centre.x+x*u.x+y*w.x;buf[k+1]=centre.y+x*u.y+y*w.y;buf[k+2]=centre.z+x*u.z+y*w.z
   }
  }
  g.attributes.position.needsUpdate=true
  g.computeVertexNormals()
 }}
}

export function makeActor(name){
 const h=name==='Hipi',b=name==='Buddy',m=!h&&!b
 const root=new T.Group(),S=h?1:b?.82:.70,rig=group(root)
 rig.scale.setScalar(S)
 root.name=name
 const body=group(rig),head=group(body),{stroke,mat,lips,jaw}=inks()
 const ink=mat(0x301325),cream=mat(0xffe8c4,.05),gold=mat(0xffb71e,.75),amber=mat(0xffad33,.09),teal=mat(0x0797a6,.32)
 const base=h?mat(0xb896ec,.028):b?amber:mat(0xffbb65,.06)
 const paw=h?mat(0xd5b2fd,.045):b?cream:mat(0xffca87,.033)
 const dark=h?mat(0x653590,.16):mat(b?0x884128:0xa14923,.065)
 const coat=mat(0xb82c73,.074,.8)
 const bib=mat(0xffbd20,.086,.74),bibEdge=mat(0xd97a11,.048)
 const trim=mat(0xffe9c5,.045,.5),wine=mat(0x7d2048,.14)
 const green=mat(0x21804e,.064,.84,3),greenLine=mat(0x0e452e,.035)
 const boot=h?mat(0xe91a39,.47,.4):m?mat(0x86284d,.29,.5):cream
 const white=mat(0xfff6ed,.04)
 function shell(mesh){
  const hull=new T.Mesh(mesh.geometry,stroke)
  mesh.add(hull);hull.frustumCulled=false
  return mesh
 }
 function add(p,g,c,x,y,z,outline=false){
  const o=new T.Mesh(g,c)
  o.position.set(x,y,z);p.add(o)
  if(outline)shell(o)
  return o
 }
 function ball(p,c,x,y,z,rx,ry=rx,rz=rx,outline=false,detail=0){
  const g=detail>0?finest:detail<0?pebble:orb
  const o=add(p,g,c,x,y,z,outline)
  o.scale.set(rx,ry,rz)
  return o
 }
 function tube(p,c,pts,r,outline=false){
  const curve=new T.CatmullRomCurve3(pts.map(q=>v(...q)))
  const g=new T.TubeGeometry(curve,Math.max(9,pts.length*4),r,8,false)
  return add(p,g,c,0,0,0,outline)
 }
 function ring(p,c,x,y,z,rx,ry,r,outline=false){
  const geo=new T.TorusGeometry(1,r/rx,10,36)
  const o=add(p,geo,c,x,y,z,outline)
  o.scale.set(rx,ry,rx)
  return o
 }
 const eyes=[],ears=[],brows=[],hair=group(head),blinkLines=[]
 const skullMat=b?mat(0xffaf41,.034,0,4):base
 const skull=ball(head,skullMat,0,0,0,h?.609:.634,h?.555:.576,h?.528:.537,true,1)
 const eyeY=h?.105:b?.109:.106, eyeX=h?.232:.242
 const eyeZ=h?.465:.475
 const faceY=h?-.235:-.254
 const mz=ball(head,mat(h?0xdab8fc:0xffeac6,.032,0,0,'muzzle'),0,faceY,h?.322:.31,h?.633:.456,h?.316:.297,h?.354:.322,false,1)
 const chin=ball(head,stroke,0,faceY,h?.322:.31,h?.633:.456,h?.316:.297,h?.354:.322,false,1)
 for(const s of [-1,1]){
  const ear=group(head,s*(m?.542:h?.528:.455),m?.402:h?.356:.372,b?.036:-.018)
  ears.push(ear)
  if(h||m){
   let size=m?.317:.177
   ball(ear,base,0,0,0,size,size,.111,true)
   ball(ear,mat(m?0xff9293:0xaf78dc,.068),0,0,.058,size*.824,size*.819,.063)
  }else{
   const flop=sculpt(.22,.413,.154,(x,y,z)=>[x*(1-.28*y)+s*(.56-.45*y),y-0.76,z*(1-.18*y)+.08],36)
   add(ear,flop,mat(0x8d4125,.055,.23),0,0,.091,true)
  }
  const eye=group(head,s*eyeX,eyeY,eyeZ)
  eye.rotation.y=s*.251
  let eyePaint=mat(0xffffff,0,0,0,'eye'+s)
  let lens=ball(eye,eyePaint,0,0,0,.17,.193,.099,false,1)
  eyes.push(lens)
  const brow=group(head,s*(eyeX+.026),.333,.387)
  const bg=sculpt(.092,.022,.018,(x,y,z)=>[x,y*(1-s*x*.4)-1.11*x*x,z])
  add(brow,bg,ink,0,0,0)
  brows.push(brow)
  const closed=tube(eye,ink,[[-.141,-.046,.06],[-.069,-.009,.095],[0,.001,.104],[.07,-.009,.095],[.141,-.046,.06]],.012)
  blinkLines.push(closed)
  if(h){
   const d=ball(head,mat(0x623480),s*.144,-.061,.608,.04,.038,.019)
   d.rotation.x=-.5
   const dot=ball(head,mat(0x8c52b5),s*.387,-.115,.568,.023,.02,.018)
   dot.rotation.y=s*.44
  }
  if(m){
   ring(head,mat(0x007e8e,.31),s*.235,.099,.544,.221,.211,.024,true).rotation.y=s*.15
   tube(head,teal,[[s*.443,.153,.51],[s*.557,.174,.321],[s*.655,.157,.036]],.018,true)
   for(let q=0;q<3;q++){
    const y=-.192-.066*q
    tube(head,mat(0x71322b),[[s*.29,y,.55],[s*.47,y+.006,.496],[s*(.746-q*.044),y+.071-.05*q,.418]],.006)
   }
  }
 }
 if(m)tube(head,teal,[[-.035,.132,.553],[0,.15,.569],[.035,.132,.553]],.022)
 if(!h){
  const nose=add(head,sculpt(.117,.084,.077,(x,y,z)=>[x*(1+.29*y),y,z]),m?mat(0xef3556,.58):mat(0x431a21,.45),0,-.102,.611,true)
  ball(nose,mat(m?0xffbfc4:0xcf906c),-.009,.028,.071,.055,.014,.008)
 }
 // Swept locks, each tapered to a fine point.
 for(const s of [-1,0,1]){
  const plume=sculpt(.086,.118,.078,(x,y,z)=>[x*(1-.57*y)-(.44-.32*s)*(y+.41)**2,y,z*(1-.58*y)])
  let tuft=add(hair,plume,h?dark:b?mat(0xffb547,.103):mat(0x8c3927,.05),s*.083,.558+(s===0?.044:0),.118,true)
  tuft.rotation.z=-s*.53
 }
 if(h){
  // Coral head strap sits on a circle cut obliquely through the skull.
  const band=ring(head,mat(0xf04454,.24),0,.297,.012,.518,.475,.039,true)
  band.rotation.x=PI*.5+.112
  tube(head,ink,[[-.108,.409,.411],[0,.417,.418],[.108,.409,.411]],.039)
  for(const s of [-1,1]){
   const glass=group(head,s*.191,.419,.425)
   glass.rotation.set(-.42,s*.259,-s*.099)
   ball(glass,mat(0x542339),0,0,-.024,.191,.144,.082,true)
   ball(glass,mat(0x27cceb,.25,0,6),0,0,.003,.149,.103,.068)
   ring(glass,gold,0,0,.032,.157,.115,.025,true)
   tube(glass,mat(0xfff7cf),[[-.117,.074,.055],[-.088,.094,.056],[0,.114,.056],[.051,.109,.056]],.005)
  }
 }

 // Bellied winter clothing with a fitted collar and embroidered trims.
 const suit=group(body),waist=group(suit,0,.767,0)
 if(h){
  ball(waist,mat(0x008d98,.044,.53,5),0,.19,0,.38,.331,.32,true)
  ball(waist,bib,0,-.076,0,.437,.384,.363,true,1)
  for(const s of [-1,1]){
   const strap=tube(waist,bib,[[s*.244,.103,.289],[s*.266,.273,.248],[s*.255,.411,.06],[s*.269,.351,-.177],[s*.231,.094,-.316]],.056,true)
   ball(waist,gold,s*.245,.111,.344,.070,.070,.039,true)
   ball(waist,mat(0xffef9c,.478),s*.245,.118,.375,.046,.046,.015)
  }
  const pocket=tube(waist,bibEdge,[[-.179,.055,.319],[-.173,-.099,.337],[0,-.17,.361],[.173,-.099,.337],[.179,.055,.319],[0,.055,.345],[-.179,.055,.319]],.009)
  for(let i=-4;i<5;i++)ball(waist,bibEdge,i*.035,.023,.351-.024*(i/4)**2,.012,.004,.005,false,-1)
 }else{
  ball(waist,b?mat(0x0b835d,.057,.85,1):coat,0,-.005,0,.447,.437,.369,true,1)
  if(b){
   ball(waist,green,0,.348,0,.483,.135,.402,true,1)
   ball(waist,green,0,-.288,.004,.377,.092,.321,true)
  }else{
   tube(waist,wine,[[0,.324,.263],[0,.012,.369],[0,-.297,.272]],.019)
   for(let i=-1;i<=1;i++)ball(waist,gold,.02,i*.171,.398-Math.abs(i)*.032,.061,.061,.037,true)
   for(let i=0;i<15;i++){
    const u=i*2*PI/15
    ball(waist,trim,.396*sin(u),.345,.322*cos(u),.103,.098,.097,false,-1)
   }
   for(const s of [-1,1]){
    const k=ball(waist,mat(0xdc4281,.07,.56),s*.27,-.109,.279,.104,.094,.035,true)
    k.rotation.y=s*.549
   }
  }
 }
 const arms=[],hands=[],legs=[],feet=[],fingers=[]
 for(const s of [-1,1]){
  const sleeve=ribbon(rig,h?mat(0x0098a3,.053,.47,2):b?mat(0x12835c,.054,.68,8):coat,h?.143:.156)
  shell(sleeve.mesh)
  const cuff=group(rig)
  ball(cuff,h?teal:b?mat(0x21804e,.065,.62):trim,0,0,0,.149,.093,.149,true)
  if(b)ring(cuff,greenLine,0,.026,0,.142,.143,.008).rotation.x=PI*.5
  if(m){
   for(let i=0;i<8;i++)ball(cuff,trim,.129*sin(i*PI/4),0,.129*cos(i*PI/4),.055,.066,.055,false,-1)
  }
  const hand=group(rig)
  ball(hand,paw,0,0,0,.142,.151,.129,true)
  const digits=[]
  for(let i=-1;i<=1;i++){
   const tip=ball(hand,paw,i*.077,.07,.033,.065,.107,.078)
   digits.push(tip)
  }
  const thumb=ball(hand,paw,-s*.097,.008,.055,.065,.086,.063)
  thumb.rotation.z=s*.69
  digits.push(thumb)
  fingers.push(digits)
  arms.push({sleeve,cuff});hands.push(hand)
  const leg=ribbon(rig,b?amber:h?base:coat,.141)
  shell(leg.mesh)
  const bootRoot=group(rig),pants=group(rig)
  ball(pants,h?bib:b?green:coat,0,0,0,.188,.181,.19,true)
  if(!b){
   ball(bootRoot,boot,0,.092,0,.162,.15,.159,true)
   ball(bootRoot,m?trim:boot,0,.209,-.002,.188,.062,.186,true)
   ball(bootRoot,m?wine:mat(0xb31439,.15),0,.001,.066,.178,.06,.234,true)
  }
  ball(bootRoot,boot,0,.061,.073,.174,b?.124:.117,.231,true)
  if(b)for(let i=-1;i<=1;i++) ball(bootRoot,cream,i*.095,.043,.186,.07,.083,.11)
  legs.push({leg,pants});feet.push(bootRoot)
 }
 const tail=group(body,.0,.61,-.273)
 if(b||m){
  // Curled shape remains readable in front and rear silhouettes.
  const tuft=sculpt(.142,.274,.139,(x,y,z)=>[x*(1-.4*y)-1.04*(y+.06)**2,y,z*(1-.24*y)],32)
  tube(tail,b?amber:mat(0xc9682e),[[0,0,0],[-.224,.004,-.154],[-.464,.144,-.218],[-.528,.29,-.235]],.088,true)
  const plume=add(tail,tuft,b?mat(0xeb8623,.091):mat(0xc9682e,.106),0,0,0)
  plume.position.set(-.582,.351,-.224);plume.rotation.y=PI
  shell(plume)
 }else ball(tail,base,0,.074,-.126,.107,.103,.124,true)

 function pose(a={}){
  const {t=0,yaw=0,tilt=0,nod=0,gazeX=0,gazeY=0,blink=0,mood='happy',run=0,stride=0,crouch=0,wag=.1,open=0,wide=0,round=0}=a
  const sad=mood==='sad',soft=mood==='soft',thinking=mood==='think',wow=mood==='wow',laugh=mood==='laugh',focused=mood==='determined'
  const breathe=.012*sin(t*3.5+(h?0:b?2:4)),dip=.27*crouch,bob=run*.068*stride*stride
  const shift=-dip+bob
  body.position.y=shift
  suit.position.y=breathe
  suit.rotation.y=run*stride*.09
  head.position.set(0,(h?1.705:b?1.756:1.72)+breathe,.028+crouch*.13)
  head.rotation.set(nod,yaw,tilt,'YXZ')
  const smile=sad?-.456:soft?.74:thinking?.14:wow?0:focused?.16:1
  lips.value.set(smile,round,wide,h?1:0)
  jaw.value=clamp(open)
  chin.position.y=faceY-open*.012
  chin.scale.y=(h?.316:.297)+open*.008
  hair.rotation.z=.023*sin(t*4.11)+run*.082*stride
  const tailSpeed=b?10:5
  tail.rotation.set(.072+wag*.211*cos(t*tailSpeed),-.36+wag*.55*sin(t*tailSpeed),.08-wag*.269*sin(t*tailSpeed*.5))
  for(let i=0;i<2;i++){
   const s=i?1:-1,ear=ears[i],brow=brows[i]
   let lift=(run*.874+(wow?.511:laugh?.221:0))*(s<0?1:.7)
   if(b)ear.rotation.z=s*(lift+.22*run*sin(t*13+s*.8)+.025*sin(t*4.9))
   else ear.rotation.z=s*(.147+.122*lift)
   let lid=sad?.677:thinking?.33:focused?.34:soft?.24:0
   eyes[i].material.uniforms.features.value.set(clamp(gazeX,-1,1)*.345-s*.069,clamp(gazeY,-1,1)*.304-.008-(sad?.052:0),blink,lid)
   eyes[i].visible=blink<.91
   blinkLines[i].visible=blink>=.91
   const browY=(h?.304:.333)+(wow?.039:sad?.032:focused?-.043:0)+(thinking?s*.05:0)
   brow.position.set(s*(eyeX+.042),browY,.429-(browY-.333)*.65)
   brow.rotation.set(-.42,s*.48,s*(sad?-.38:soft?-.21:focused?.39:thinking?.18:.036))
   const step=s*stride,fo=feet[i],strideScale=.397*run
   const foot=v(s*.217,.061+Math.max(0,-step)*run*.244,step*strideScale+.12*crouch)
   // During the hero runs, solve each plant in the ground frame.
   // Undo body pitch and yaw for the planted part of the step, then
   // fold the trailing leg under on an arc as the heel rises.
   let plant=0
   if(a.sprint){
    const {phase,rate,speed,lean,yaw,lift,amount}=a.sprint
    const angle=phase-(s>0?PI:0)
    const cycle=Math.atan2(Math.sin(angle),Math.cos(angle))
    const onGround=clamp(1-(Math.abs(cycle)-.46)/.81)
    plant=onGround*onGround*(3-2*onGround)*amount
    const dx=-speed*cycle/(rate*S)
    const x=s*.217+dx*Math.cos(yaw)
    const y=.061-lift/S
    foot.lerp(v(x*Math.cos(lean)+y*Math.sin(lean),y*Math.cos(lean)-x*Math.sin(lean),dx*sin(yaw)),plant)
    foot.y+=.085*amount*(1-plant)*(.5-.5*cos(cycle))
   }
   fo.position.copy(foot)
   fo.rotation.x=step*run*-.49*(1-plant)
   fo.rotation.z=a.sprint?-a.sprint.lean*plant:0
   fo.rotation.y=s*.099
   const hip=v(s*.198,.55+shift,0)
   const ankle=foot.clone().add(v(0,.108,0))
   const knee=hip.clone().lerp(ankle,.45).add(v(0,0,.048+.12*run+.17*crouch))
   legs[i].leg.shape(hip,knee,ankle)
   legs[i].pants.position.copy(hip.clone().lerp(knee,.422))
   const shoulder=v(s*.313,1.056+shift+breathe,.014)
   const supplied=a.arms?.[i]
   const palm=supplied?v(...supplied).multiplyScalar(1/S):v(s*(.58-.098*run),.68+shift+.074*run-.155*step*run,.19+.17*run-step*run*.357)
   const arm=arms[i],palmDir=palm.clone().sub(shoulder)
   const elbow=palm.clone().lerp(shoulder,.54)
   const across=1-clamp(Math.abs(palm.x)-.15)
   elbow.x+=s*(.049+.131*across)
   elbow.y-=.048+.119*across
   elbow.z-=.033
   const axis=palm.clone().sub(elbow).normalize()
   const wrist=palm.clone().addScaledVector(axis,-.116)
   arm.sleeve.shape(shoulder,elbow,wrist)
   arm.cuff.position.copy(wrist).addScaledVector(axis,-.029)
   arm.cuff.quaternion.setFromUnitVectors(v(0,1,0),axis)
   hands[i].position.copy(palm)
   const spread=clamp((palmDir.length()-.5)*2.8)*clamp((palm.y-.69)*2.4)
   hands[i].rotation.z=-s*clamp(1.49-(palm.y-.87)*1.4,.07,2.89)
   for(let j=0;j<3;j++){
    const f=fingers[i][j],q=j-1
    f.position.set(q*(.064+.051*spread),.073+spread*(.129-.044*Math.abs(q)),.049)
    f.rotation.z=-q*.46*spread
    f.scale.y=.067+.056*spread
   }
  }
 }
 pose()
 return {root,head,hands,pose,feet,tail}
}
