import * as P from './props.js'
const {sin,cos,PI,abs,min,max}=Math
let sketch,ribbon
function doodle(parent){
 const root=P.group(parent)
 for(let i=0;i<4;i++){
  let f=P.group(root,(i-1.5)*.51,0,0),c=0x789ec8
  const oval=(x,z,w,d,r=.016)=>P.tube(f,c,Array.from({length:25},(_,k)=>[x+w*cos(k*PI/12),0,z+d*sin(k*PI/12)]),r)
  oval(0,0,.186,.164)
  if(i===3){
    P.tube(f,0xea701e,[[0,0,0],[.227,0,-.014]],.025)
    P.tube(f,0xc43a3d,[[-.159,0,-.096],[0,0,-.187],[.133,0,-.115]],.03)
  }
  for(let s of [-1,1]){
   if(i<3)oval(.147*s,-.126,i===1?.052:.069,i===1?.145:.059)
   P.ball(f,c,.07*s,.012,-.028,.018)
  }
  P.tube(f,c,[[-.075,0,.058],[0,0,.109],[.075,0,.058]],.012)
 }
 return root
}
export function direct(o){
 const {n,t,u,E,K,beat,cam,put,cast,buttons,shadow,attach,carry,H,B,M,S,C,heart,heap,mat,mark,lid,clump,tail,puff,extra,sprays,pics,album,paper,read,holds,reads}=o
 let finder=false,blaze=0
 const drift=E(0,6),arc=beat(0,6),beat2=beat(2,5),breath=sin(t*3.1),quick=sin(t*9)
 const up=h=>[[-.64*h,1.21*h,.24],[.64*h,1.23*h,.24]]
 const tripod=(x,y=1,z=0,turn=0,k=1)=>{put(C.root,x,y,z,turn,k);shadow(x,z,1.25,.84)}
 const shutter=s=>{finder=true;blaze=t<s?0:1-K(s,s+.34)}
 const print=(k,x,y,z,scale=1,tilt=0,yaw=0,down=0)=>put(pics[k],x,y,z,yaw,scale,tilt,-down)
 const portrait=()=>{
   const final=n===53||n===61,second=n===13
   const react=final?0:second?E(.37,1.09):E(1.14,1.72)
   const gone=second?E(1.04,2.61):0
   const smile=react>.41?'wow':'laugh'
   const mt=final?.61:-.73
   let bx=final?-.565:.49+gone*1.59,hx=final?-1.69:-1.78
   const rise=final?beat(0,.74):0
   cast(H,hx,-.19,.12,{gx:react*.89,head:react*.33,gy:-.24,mood:smile,crouch:.5,tilt:-.13,arms:[[-.72,1.38+.07*breath,.17],[.655,1,.18]]})
   cast(M,mt,.055,.05,{gx:.86*react,head:react*.29,mood:smile,gy:.14,tilt:.084,arms:final?[[-.54,1.1+.23*rise,.42],[.4,.78,.24]]:[[-.58,.806,.21],[.54,.97,.24]]})
   if(gone<.94)cast(B,bx,-.05-.48*gone,.1+gone*.78,{gx:react*.92,head:.34*react,gy:-.09,mood:smile,tilt:-.037,lean:-.222*gone,crouch:gone,run:final?1-E(.61,1.72):gone,y:-gone*.45,arms:final?up(.83):[[-.49,.78,.21],[.64,.59+.31*react,.3]]})
   let dx=second?.161*E(.025,2.11):final?0:3.76*E(.86,3.95)
   const sx=1.795+dx
   if(final)put(mat,sx,.001,.02)
   buttons(sx,.05,final?0:react,second||final?1:0,0,final?.034:0)
   if(final){
    extra.visible=true
    if(!ribbon){
     ribbon=P.group(extra);extra.userData.ribbon=ribbon
     for(let j=0;j<42;j++)P.box(ribbon,0xf7ad0b,0,0,0,.093,.114,.051,.023)
     for(let j=0;j<5;j++)P.ball(ribbon,0xffbd1a,0,0,0,.066,.012,.011)
    }
    ribbon.visible=true
    const air=E(0,.258)*(1-E(1.27,2.32)),lift=E(.426,.89)*(1-E(1.127,2.018))
    const pos=q=>[1.501-q*(.768+1.487*air),1.068+q*(-.728+air*1.121+lift*.582)+.121*sin(PI*q)+.111*air*sin(q*6.283+u*5),.463+.297*q]
    ribbon.children.forEach((m,j)=>{
      let q=Math.min(1,j/41),[x,y,z]=pos(q),[nx,ny]=pos(q+.021)
      m.position.set(x,y,z);m.rotation.z=Math.atan2(ny-y,nx-x)
      if(j>=42){m.position.x-=.089;m.position.y+=.019*(j-44)}
    })
   }
   if(gone>.62)put(tail,sx+.117,1.764,-.063,0,1.15,.336*sin(10*t))
   cam(.078,1.232,final?5.97:5.55,.018,0,.01,0,38)
 }
 const showBook=(late=false)=>{
   put(album,0,.125,0,0,1,0,-PI/2)
   if(late){
     const d=K(330.71,332.84)
     print(2,.678+.47*(1-d),.312+.5*(1-d),0,1.82,-.08+.13*(1-d),0,PI/2)
     for(let k=0;k<2;k++){
       const q=K(336.4+k*1.28,337.58+k*1.28)
       print(k,-.708-.98*(1-q),.312+.05*(1-q),k?.357:-.348,1.292,k?-.064:.08,0,PI/2)
     }
   }
 }
 switch(n){
 case 1:case 13:case 53:{
  portrait();shutter(n===1?3:n===13?69:307)
  if(n===53&&u>2.01){
   finder=false
   cam(-.354+.701*E(2,5.88),1.391,3.299+.31*arc,.06,.071,0,0,36)
  }
  break
 }
 case 2:{
  let p=E(.09,1.75)
  cast(M,-1.32+p*.44,0,.28,{run:p,mood:'wow',gx:.9,arms:holds});carry(M)
  cast(H,-.119+.9*p,-.16,.69,{mood:'wow',gx:1,run:p,arms:up(.99)})
  cast(B,1.23+p*1.7,-.3,.59,{gx:1,mood:'laugh',run:1})
  cam(-.16+.95*p,1.37,3.54+.78*p,.05,-.067)
  break
 }
 case 4:{
  const a=E(0,1.17),stop=E(.58,1.91),sink=E(1.01,1.77),pop=E(1.852,2.773)
  put(heap,1.14,0,.018,0,1.21)
  buttons(-.64+1.87*a,-.071,1-a,0,0,-.135*a)
  cast(H,-2.43+1.985*stop,-.28,.45,{gx:.74,mood:'wow',lean:-.29*beat(.71,2.2),run:1-stop,crouch:.28,arms:up(.97)})
  cast(B,-3.19+2.84*sink,.63,.29,{run:1-sink,gx:.6,crouch:sink,mood:pop>.4?'laugh':'wow',y:-1.62*sink+.833*pop+.072*beat(2.78,3.571),tilt:.27*pop})
  if(u<2.3)sprays.push([.62,.09,.481,1.34*beat(0,2.3),2.29],[-.433,.04,.928,1.16*beat(.99,2.3),1.5])
  if(u<2)cam(-.41+a*.81,.879,4.94,.051,-.12)
  else {cam(-.309,.455+.068*pop,2.879-.227*pop,.152,.052,.68);if(u<3.46)sprays.push([-.21,.061,.983,.72*beat(2.16,3.46),1.054])}
  break
 }
case 5:case 14:case 55:{
  let k=n===5?0:n===14?1:2,flip=E(0,.91),show=E(.021,2.51)
  if(n===55||u<3.35){
    cam(0,1,1.23-.247*drift,.03,.036)
    print(k,0,1-.319*(1-flip),0,1,-.116+.117*show+.017*breath,.263-.292*flip,.057)
    paper[k].front.material.opacity=k===2?show:.3+.7*show
    cast(B,.197,-1.51,.13,{mood:'laugh',gy:-.6,arms:reads})
  }else{
    let p=E(3.4,5.72)
    cast(B,.592,0,-.149,{gx:-.56,gy:-.38,mood:k===1?'laugh':'think',tilt:-.09+.241*p,arms:reads});read(B)
    cast(M,-.648,0,.24,{gx:.52,gy:-.3,mood:'happy',arms:[null,[.509,.839,.4]]})
    cam(.01,1.138,3.36-.19*p,.039,-.046)
  }
  break
 }
 case 6:{
   if(u<3.42){
    cast(H,0,-.33,.02,{gx:.35,gy:-.56,mood:'happy',crouch:.71,arms:[[-.688,.602,.464],[.637,.618,.487]]})
    cast(B,1.429,.095,-.32,{gx:-.6,gy:-.38,tilt:.11})
    cast(M,-1.172,.201,.219,{gx:.31,gy:-.25,mood:'laugh'})
    put(album,0,.489,.49,0,.703,0,-.87+.1*arc)
    cam(0,1.157,4.67-.57*drift,.147,.11)
   }else{
    showBook(false);cam(.061,.274,3.961-.678*E(3.5,5.9),1.265,-.066)
    print(0,.713,.33+.494*beat(3.42,5.99),0,1.61,.091,0,PI/2)
   }
   break
 }
 case 7:{
  if(u<2.64){
   cast(B,-.55,0,.26,{gx:.82,mood:'soft',arms:[null,[.642,.885,.35]],tilt:.141})
   buttons(.785,-.107)
   cam(.002,1.205,3.51-.21*arc,.056,-.164)
  }else{
   extra.visible=true;sketch??=doodle(extra)
   put(sketch,0,.032,0);sketch.children.forEach((q,j)=>q.scale.setScalar(.001+.999*E(2.69+.47*j,3.25+.47*j)))
   cam(.116,.028,2.68,1.339,-.014)
   put(heart,.216,.046,.367,0,.39*E(4.64,5.33))
  }
  break
 }
 case 8:{
  let q=E(.98,3.97)
  tripod(-1.158)
  cast(M,-1.96,-.13,.297,{gx:.592,gy:-.27,arms:[null,[.525,.924,.24]],mood:'think'})
  put(mat,1.354,0,.386,0,.667)
  put(lid,-1+2.34*q,.032+.759*(1-E(.845,1.65)),.36,3*q,.96)
  if(u<1.5)cam(-1.194,1.01,1.26,.151,.174)
  else if(u<3.91)cam(-1+2.34*q,.134,2.217,.37,.034,.37,.067)
  else{
   cast(H,.531,0,-.25,{mood:'happy',gx:-.865,arms:[[-.694,1.21,.44],[.34,.98,.4]]})
   cast(B,-.943,-.21,.32,{mood:'laugh',gx:.606})
   cam(.259,1.68,2.807,.012,.106)
  }
  break
 }
 case 9:case 10:case 11:{
   let tow=1-K(42.1,46.18),wrap=K(54.39,57.94),sail=beat(.12,3.42)*(n===10),x=tow*3.74
   buttons(x+1.22,.172,.87*(1-wrap),wrap,.76*sail)
   cast(H,x+2.672,-.379,-.65,{crouch:.64,walk:.6*tow,gx:-.8,gy:-.78,arms:[[-.558,.308,.422],[.164,.368,.591]]})
   cast(B,x-.115,-.148,.317,{gx:.678,gy:-.354+.69*sail,tilt:-.064-.17*sail,nod:.111*wrap,walk:tow*.63,mood:n===10?'wow':n===11?'determined':'think',arms:[[-.467,.68+.48*sail,.391],[.469+.254*wrap,.97+.42*sail,.453]]})
   cast(M,x-1.538,.086,.45,{gx:.677,gy:.221,walk:.5*tow,mood:n===10?'laugh':'happy',tilt:.169,arms:holds});carry(M)
   if(n===9)cam(x+.282,1.174,6.84-2.665*drift,.136,-.14)
   if(n===10)cam(.332-1.166*E(2.246,4.77),1.211,3.964-.16*drift,.022,-.113)
   if(n===11)cam(.52-.177*drift,1.184,3.606+.479*drift,.119,.013,.334)
   break
 }
 case 12:{
  let p=E(2,5.67)
  tripod(0);C.lights(2,(u>=2)+(u>=5))
  cast(M,-.63-1.52*p,-p*2,.12-.94*p,{gx:.615,gy:-.092,arms:[null,[.494,.991-.398*p,.24]],run:beat(2,6)})
  if(u<2.57)cam(-.177,1.07,1.774-.29*arc,.112,.101)
  else{
   cast(B,.86,0,-.08,{gx:-.437,mood:'laugh',arms:[null,[.442,.87+.592*beat(2.7,4.67),.49]]})
   cam(.482,1.334,2.91+.144*arc,.07,-.061)
  }
  break
 }
 case 15:{
  if(u<3){
   for(let j of [0,1])print(j,j*.711-.34,.068,0,1.02,j?.081:-.112,0,PI/2)
   cam(-.18+.419*E(.292,2.64),.076,1.94-.269*arc,1.281,0)
  }else{
   cast(B,.04,0,.12,{gx:-.18,gy:-.7,arms:reads,mood:'sad',nod:.188*drift,tilt:-.083});read(B)
   cam(0,1.291,2.58-.27*drift,.027,.14)
  }
  break
 }
 case 16:{
   let p=E(2.521,4.81)
   tripod(-1.81)
   cast(M,-1.031,.067,-.38+.88*p,{gx:-.63+1.13*p,mood:'think',arms:[[-.422,.812,.148],null]})
   cast(B,.307+.19*p,-.25,.51,{mood:'soft',gy:-.53,gx:.69,crouch:.25+.62*p,arms:[null,[.524,.73-.466*p,.498]]})
   buttons(1.685,.094,0,1)
   cam(-1.234+2.278*E(1.314,4.221),1.093-.219*drift,3.744+.467*drift,.14,-.104)
   break
 }
 case 17:case 19:case 20:{
   let hope=K(103.13,105.59),p=K(109,112.2)
   cast(B,-.62,.012,.112+.162*hope,{gx:.11+.711*hope,gy:-.59+.929*hope,mood:hope<.5?'sad':'soft',wag:.06+.42*hope,nod:.147-.246*hope,tilt:-.074-.139*hope,arms:reads,crouch:.54})
   read(B)
   cast(H,.687,-.096,-.27,{gx:-.766,gy:-.42,mood:'soft',tilt:.22-.211*p,nod:.09,arms:[[-.881,.824,.378],[.429+.318*p,.531+.58*p,.21]],crouch:1})
   if(n===17)cam(-.616,1.24,2.519-.156*arc,.068,.091)
   if(n===19)cam(.603-.449*drift,1.448,2.51+.642*drift,.035,-.29,0,0,34)
   if(n===20)cam(0,1.183,3.99+.394*arc,.225,.07)
   break
 }
}
 return {finder,blaze}
}
