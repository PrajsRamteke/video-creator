// Rehearsal. The daisy centre, snowman and marked spot share fixed world coordinates.
import * as T from 'three'
import * as P from './props.js'

const {sin,cos,PI,abs,max,min}=Math
const clamp=x=>min(1,max(0,x)), mix=(a,b,q)=>a+(b-a)*q
const V=(x,y,z)=>new T.Vector3(x,y,z)
const RX=1.68,RZ=.18, HX=.037,HZ=.394
function setup(extra,mat){
 const o=P.group(extra)
 const roll=P.group(o)
 P.mesh(roll,new T.CylinderGeometry(.151,.151,1.36,32),0x168462,0,0,0).rotation.x=PI/2
 for(const s of [-1,1]){
  P.mesh(roll,new T.TorusGeometry(.151,.015,8,32),0xffdd70,0,0,.614*s)
  for(const r of [.11,.075,.034])P.mesh(roll,new T.TorusGeometry(r,.009,8,28),0x164732,0,0,.681*s)
 }
 // A short cylinder unrolls as the exposed stretch of weave grows behind it.
 const unfurled=mat.clone()
 const panel=unfurled.children[0]
 panel.geometry=panel.geometry.clone()
 const texU=panel.geometry.attributes.uv.clone()
 o.add(unfurled)
 const sketch=P.group(o),tracks=P.group(o)
 const blue=0x7a9ace
 const oval=(p,x,z,w,h)=>P.tube(p,blue,Array.from({length:33},(_,j)=>[x+w*cos(j*PI/16),.011,z+h*sin(j*PI/16)]),.011)
 for(let j=0;j<4;j++){
  const x=.433*j
  oval(sketch,x,0,.167,.152)
  for(let s of [-1,1]){
   P.ball(sketch,blue,x+s*.054,.015,.0,.016,.009,.016)
   if(j<3)oval(sketch,x+s*.131,-.112,j===1?.037:.066,j===1?.109:.061)
  }
  if(j===3)P.tube(sketch,0xf99b36,[[x,.017,.013],[x+.09,.014,.063]],.019)
  P.tube(sketch,blue,[[x-.05,.018,.063],[x,.018,.081],[x+.05,.018,.063]],.01)
 }
 for(let j=0;j<3;j++)for(let s of [-1,1]){
  const x=[-1.969,-.948,-.043][j]+s*.177
  const print=P.ball(tracks,0x98badf,x,0,.21,.09,.011,.165)
  print.rotation.y=s*.176
  for(const d of [-1,0,1])P.ball(tracks,0x98badf,x+.051*d,.002,.415-.022*abs(d),.025,.012,.034)
 }
 const heartPen=P.group(o)
 const curve=Array.from({length:51},(_,i)=>{const a=PI+i*PI/25;return [.38*sin(a)**3,0,-.023*(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a))]})
 const traced=P.tube(heartPen,0xdd4d55,curve,.023)
 const knit=new T.MeshPhongMaterial({color:0xffb50e,shininess:21})
 const scarf=P.group(o),folds=[]
 for(let j=0;j<21;j++)folds.push(P.box(scarf,knit,0,0,0,.099,.123,.061,.025))
 const threads=[]
 for(let j=-2;j<=2;j++)threads.push(P.ball(scarf,0xf9a312,0,0,0,.012,.068,.013))
 const strap=P.group(o)
 P.tube(strap,0x174561,[[-1.06,0,-.85],[-1.29,.15,-.19],[-1.15,.05,.55],[-.56,.04,.88],[0,.04,1.14],[.93,.06,1.19]],.038)
 return {o,unfurled,panel,texU,roll,tracks,sketch,heartPen,traced,folds,threads,scarf,strap}
}
export function rehearsal({n,t,u,E,K,beat,cam,put,cast,buttons,shadow,attach,carry,H,B,M,S,C,heart,heap,mat,mark,lid,clump,tail,puff,extra,sprays}){
 const q=extra.userData.rehearsal??=setup(extra,mat)
 extra.visible=true
 for(const k of q.o.children)k.visible=false
 const parked=(wrap=0)=>{put(mat,RX,0,RZ);buttons(RX,RZ,0,wrap,0,.031)}
 const paw=(x,z,angle,tx,ty,tz)=>[(tx-x)*cos(angle)-(tz-z)*sin(angle),ty,(tz-z)*cos(angle)+(tx-x)*sin(angle)]
 const air=(s,f=.97)=>[s*f,1.35+.115*sin(3*t+s),.25]
 const grass=()=>put(mark,-.937,.004,.026,0,.56)
 const place=()=>put(heart,HX,.024,HZ)
 const stand=(x,z,r=0,y=1.024)=>{put(C.root,x,y,z,r);shadow(x,z,1.09,.582)}
 const mouthPuff=(x,y,z,a)=>{if(a>0&&a<1)put(puff,x+.18*a,y+.117*a,z,0,.95*sin(a*PI))}
 if(n===34){
  const up=beat(.14,2.54),haul=E(.19,2.55),turn=E(2.2,3.33),spread=E(3.29,5.58)
  const x=mix(-.16,-.924,haul),z=mix(-.85,RZ,haul)
  if(u<2.68)cam(.297-.526*haul,1.04,7.09-.62*haul,.211,-.12,-.17,-.025)
  else cam(1.351,.781,4.82-.471*spread,.384,.11,.11)
  put(heap,-.619,0,-1.384,0,.86)
  buttons(x,z,.54*up,1-E(.027,1.12),0,.318*up)
  const hx=x-1.19
  cast(H,hx,z-.131,.96,{walk:.56*up,crouch:.91-.66*up,gx:.84,gy:-.64,nod:.175,
   arms:[paw(hx,z-.131,.96,x-.788,.301+.318*up,z-.29),paw(hx,z-.131,.96,x-.803,.301+.318*up,z+.311)]})
  const bx=mix(.68,2.438,spread),bz=-.773+.212*turn
  const px=mix(bx,RX-1.24+2.48*spread,turn),py=mix(.853,.153,turn),pz=mix(bz+.455,RZ,turn)
  const flick=beat(4.97,5.29)+beat(5.48,5.81)
  cast(B,bx,bz,.09,{gx:-.49+.732*spread,gy:-.73,nod:.222,tilt:.14*sin(t*6),crouch:turn,walk:.57*beat(3.3,5.6),
    arms:[paw(bx,bz,.09,px-.22,py+.076+.177*flick,pz-.36),paw(bx,bz,.09,px+.16,py+.037,pz-.231)]})
  if(spread<.994)put(q.roll,px,py,pz,0,1,spread*-14,-(1-turn)*PI/2)
  if(spread>.001){
   put(q.unfurled,RX-1.24+spread*1.24,.006+.044*flick,RZ,0,1,.037*flick)
   q.unfurled.scale.x=spread
   const uv=q.panel.geometry.attributes.uv
   for(let i=0;i<uv.count;i++)uv.setX(i,q.texU.getX(i)*spread)
   uv.needsUpdate=true
  }
  if(u>3.32)sprays.push([px,.012,RZ,.23*beat(3.34,5.58),.46])
  cast(M,3.267,.085,-.693,{gx:-.636,gy:-.314,mood:'determined',tilt:.062-.184*beat(3.68,4.7),arms:[[-.257,.624,.506],[.257,.624,.506]]})
  carry(M)
 }else if(n===35){
  if(u<1.32){
   const closed=E(.084,.934)
   cam(-.026,1.071,1.862-.191*closed,.072,-.245,.267)
   stand(0,.011)
   const x=-.575+.567*closed,y=.722+.285*closed,z=.695-.461*closed
   put(lid,x,y,z,0,.91,-.31*(1-closed),PI*.5-.68*(1-closed))
   cast(M,-.717,.077,.527,{gy:-.325,gx:.62,nod:.146,arms:[[-.279,.47,.12],paw(-.717,.077,.527,x-.121,y-.066,z+.045)]})
  }else{
   const pat=beat(1.41,2.116)+beat(2.181,2.819),smooth=E(3.14,4.904)
   if(u<3.13)cam(1.522,.283,2.817,.879,.075,.012)
   else cam(.079+.171*smooth,1.025,6.68,.228,-.189,.193)
   put(mat,RX,0,RZ);grass()
   buttons(-.924,RZ)
   cast(H,-2.089,.054,.731,{gx:.83,gy:-.65,crouch:.844,nod:.286,arms:[[-.31,.408,.451],[.144,.327,.628]]})
   cast(B,1.339,-.71,.091,{crouch:.952-.241*smooth,nod:.493,gx:.383,gy:-.892,tilt:.088*pat,arms:[[-.423,.47,.217],paw(1.339,-.71,.091,RX,.332-.19*pat+.16*smooth,RZ)]})
   cast(M,3.02,.031,-.26,{gx:-.87,gy:-.87,crouch:.882,nod:.287,arms:[paw(3.02,.031,-.26,2.288+.54*smooth,.122+.076*sin(smooth*PI),.301),[.272,.414,.352]]})
  }
 }else if(n===36){
  const release=E(1.01,1.64)
  // Constant acceleration on snow followed by a long easing brake on the mat.
  const a=clamp((u-1.238)/2.647)
  const d=a<.46?a*a/.46:1-(1-a)**2/.54
  const speed=a<.46?a/.46:(1-a)/.54
  const x=mix(-.924,RX,d), bob=beat(3.689,4.547)
  put(mat,RX,0,RZ);grass()
  buttons(x,RZ,.87*speed+.374*bob,0,.393*bob,.031*E(2.23,3.421))
  if(u<1.84)cam(-.39,1.117,5.851,.07,.414,-.09,.012,59)
  else if(u<4.039)cam(x+.239,.537,3.785-.364*d,.177,-.016,RZ,-.025)
  else cam(.145,1.118,6.534-.231*E(4.039,6),.161,-.091,.017)
  cast(H,-2.132,.009,.558,{gx:.774,gy:-.544,crouch:.87*(1-release),nod:.217*(1-release),mood:'wow',
   arms:[[-.338-.43*release,.402+.976*release,.451],[.185+.673*release,.345+.973*release,.557]]})
  cast(B,-.77,-.966,.125,{gx:-.039+.833*d,gy:-.626-.155*speed,mood:'wow',tilt:.14-.214*d,nod:.213*speed,arms:[[-.211,.784,.353],[.214,.779,.348]]})
  cast(M,.432,-.913,-.21+.65*d,{gx:-.742+1.604*d,gy:-.463,mood:'wow',tilt:-.117,nod:.311-.232*E(3.79,4.751)})
  if(speed>0)sprays.push([x-.701,.035,.363,speed*.17,.46])

}else if(n===37){
  parked()
  let s=E(.241,1.811),r=E(2.372,3.675)
  cast(H,-1.52,-.538,.441,{gx:.834,mood:'laugh',arms:[air(-1,.691),air(1,.782)]})
  cast(M,.98,-.726,-.18,{gx:-.57,mood:'laugh',arms:[air(-1,.55),air(1,.61)]})
  cast(B,-.26,.591,.238-.54*s+.294*r,{gx:.85-1.751*s+.97*r,gy:-.54+.8*r,tilt:.14-.36*r,mood:r>.3?'laugh':'wow',arms:[[-.51,.514+.757*r,.37],[.519,.511+.829*r,.37]]})
  if(u<2.639)cam(.193,1.086,6.17-.691*s,.14,-.079)
  else cam(-.106,1.363,2.551-.249*r,.081,.013,.562)
 }else if(n===38||n===39){
  parked()
  const drift=E(.689,2.268)-E(2.445,4.143)+E(4.308,5.984)
  cast(B,-1.991+.33*beat(.07,1.774),.194,.106,{gx:.52,tilt:-.183*beat(.07,1.774),mood:'laugh',arms:[[-.44,.634,.24],[.635,1.284+.141*sin(7*t),.27]]})
  cast(H,-.593,-.112,.083,{gx:.49-.873*drift,mood:'think',tilt:-.117+.259*drift,crouch:.37})
  if(n===38&&u<2.452){
    cast(M,-.266,1.668,.066,{gx:.287,mood:'happy',arms:[[-.277,.684,.52],[.264,.678,.517]]})
    carry(M);cam(-.259,.978,2.83-.413*E(0,2.7),.074,.14,1.88);return false
  }
  cam(-.91+(n===39?1.851*drift:.994*E(3.19,5.252)),1.326,3.977,.024,.012,.083,0,41)
  return true
 }else if(n===40||n===41){
   const q1=K(230.69,232.137),p=K(234.12,238.06),b=.032*sin(t*11)*beat(.111,4.09)
   parked();place()
   let x=-1.011-.34*p,z=1.155+1.55*p
   cast(H,-.558,-.328,-.142+.5*(1-q1),{gx:.751-1.433*q1,mood:'think',crouch:.73-.49*q1,arms:[null,[.721,.71+.21*q1,.297]]})
   cast(M,.387,.643,-.48,{gx:-.841,mood:'happy',arms:[[-.558,.789+.135*sin(t*7),.257],null]})
   cast(B,x-.643,z-.112,.22,{gx:.421,mood:'happy',walk:.73*beat(.122,4.09),arms:[null,[.543,.762+.179*q1+b,.23]]})
   stand(x,z,-.118,1.022+q1*.109*(1-p)+b)
   if(n===40)cam(-.344,1.138,6.385-.781*q1,.219,-.039,.671)
   else if(u<4.197)cam(x+.384,.841,3.929+.57*p,.148,-.49,z-.128)
   else{C.root.visible=false;B.root.visible=false;cam(-.106,1.135,6.217+.263*E(4.197,5.961),.097,-.032,.128);return true}
 }else if(n===42){
  parked()
  const r=E(.48,3.181),a=PI+2*PI*r
  put(q.heartPen,HX,.029,HZ)
  q.traced.geometry.setDrawRange(0,Math.floor(q.traced.geometry.index.count*r/6)*6)
  cast(B,-.428,-.183,.083,{crouch:1-.68*E(3.533,4.48),gx:.36+.48*r,gy:-.763+.53*E(3.49,4.57),nod:.281-.258*E(3.53,4.58),tilt:.172,mood:'soft',
  arms:[null,[.427+.34*sin(a)**3,.121+.672*E(3.49,4.57),.51-.021*(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a))]]})
  if(u<3.471)cam(.072,.028,1.784,.962,-.044,.453)
  else cam(.572,1.119,4.147-.421*E(3.47,6),.091,-.102)
 }else if(n===43||n===44||n===45){
   const p=K(246.19,247.172),lift=K(251.677,252.945),drop=K(254.4,255.669),fall=K(255.022,255.688)
   const laugh=beat(1.073,3.965)*(n===44),share=K(258.357,261.543)
   parked(share);place()
   let bx=-.593+.761*share
   cast(B,bx,.032,.297,{gy:-.694*p+1.52*lift-.931*drop,gx:.591,nod:.283*p-.354*lift,tilt:-.157-.149*drop,crouch:.7*share+.46*beat(.051,1.484)*(n===44),mood:n===43?'think':n===44?'laugh':'soft',arms:[null,[.538,.558+lift*(1-drop)*.96+.38*share,.355]]})
   if(n>=44){
    cast(H,-1.888,-.292,.35,{mood:'laugh',gx:.581,crouch:.26+.201*abs(sin(t*10))*laugh,arms:[null,[.664,1.176+.101*sin(t*6),.21]]})
    cast(M,.538,-1.136,-.161,{mood:'laugh',gx:-.55,tilt:-.159})
   }
   put(clump,1.477-1.426*p-.583*lift+.692*drop,1.947-p*p*1.832+1.912*lift-1.92*fall*fall,.321-.281*lift,0,.94)
   if(n===45){
     put(q.scarf,0,0,0)
     for(const [j,m] of q.folds.entries()){
       let d=j/20
       m.position.set(1.382-.936*d,1.041-.772*d+.635*share*d+.214*share*sin(PI*d),.494-.164*d);m.rotation.z=.61-.495*share
     }
     for(const [j,m]of q.threads.entries())m.position.set(.424+.024*j,.231+.61*share,.322)
     cam(.886,1.012,3.481-.369*share,.073,.006,.116)
   }else if(n===43&&u<1.886)cam(.935,.941,4.391,.182,.035)
   else if(n===43)cam(-.19,.928,3.511-.19*beat(2,6),.213,.12)
   else cam(-.309,1.287,5.142+.897*E(3.56,5.996),.067,.08)
 }
 return false
}
