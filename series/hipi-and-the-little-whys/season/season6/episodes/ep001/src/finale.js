// The last picture. Pass the running job from Mimi to Buddy, then pay off the two misprints.
import * as P from './props.js'
const {sin,cos,PI,abs}=Math, mix=(a,b,q)=>a+q*(b-a)
const question=0x58aee4
let star
function makeStar(o){
 const s=P.group(o)
 for(let i=0;i<5;i++){
 const b=P.group(s);b.rotation.z=i*2*PI/5
 P.ball(b,0xffb72d,0,.076,0,.058,.111,.026)
 }
 return s
}
export function finale(o){
 const {n,t,u,E,K,beat,cam,put,cast,buttons,shadow,attach,carry,H,B,M,S,C,heart,heap,mat,mark,lid,clump,tail,puff,extra,sprays,pics,album,paper,read,holds,reads}=o
 const d=E(0,6),b=beat(0,5.99),tick=sin(3.65*t)
 const stand=(x=0,z=0,turn=0,lamps=0)=>{put(C.root,x,1.03,z,turn);shadow(x,z,1.18,.696);C.lights(t<307?1:0,lamps)}
 const sled=(x,z)=>{put(mat,x,.001,z);buttons(x,z,0,0,0,.034)}
 const reach=(q,r=1)=>[[-.539,.629+.613*q,.26],[.569,.632+.533*r,.34]]
 switch(n){
 case 46:{
   const a=E(1.23,3.48)
   stand(.39,0,-.29)
   cast(M,-.389,-.043,.152-.432*a,{gx:.678-1.562*a,gy:-.328+.52*a,nod:.074+.127*a,tilt:.072-.183*a,mood:a<.44?'think':'sad',arms:[[-.373,.533,.22],[.494,.862-.32*a,.311]]})
   if(u<3.51)cam(-.081-.264*a,1.134,2.48-.481*a,.047,.108)
   else {
    cast(H,-2.139,-.457,.529,{gx:.69,gy:-.45,crouch:.63,mood:'think',arms:[null,[.622,.73,.326]]})
    cam(-1.41+.088*E(3.5,5.92),1.189,3.572+.17*b,.079,.215)
   }
   break
 }
 case 47:{
   let p=E(.131,3.387),v=beat(.24,3.29),stop=beat(3.17,3.79)
   const taps=beat(.18,.654)+beat(1.298,1.844)+beat(2.47,2.928)
   stand(-2.509,-.179,.22)
   cast(B,1.936,-.659,-.53,{gx:-.777,gy:-.21,mood:'happy',tilt:-.067+.089*taps,crouch:.59,arms:[[-.234,.658-.271*taps,.46],[.23,.629-.234*taps,.427]]})
   cast(M,-1.969+2.328*p,.176,.816-.621*E(2.814,3.933),{gx:.814-.78*E(3,4.74),mood:u<3.282?'determined':'sad',run:v,tilt:.112*stop,lean:-.157*v+.201*stop,crouch:.529*stop,nod:.181*E(3.64,5.21)})
   if(u<3.68)cam(-.334+.56*p,.908,6.993-1.264*p,.117,.032)
   else cam(.371,1.012,2.47-.254*E(3.691,5.9),.017,-.16,.156)
   if(v>.13)sprays.push([-2.066+2.34*p,.033,.29,v*.37,.69])
   break
 }
 case 48:case 49:{
   const pivot=K(278.21,280.59),look=K(282.63,284.517),offer=K(282.371,283.89)
   const ax=.746-.163*offer
   cast(B,ax,-.086,-.091-.133*pivot,{gx:-.291-.497*pivot,gy:-.668+.45*offer,mood:offer>.31?'soft':'think',crouch:.169+.513*offer,tilt:.123+.128*offer,nod:.139-.076*offer,arms:[[-.227-.614*offer,.782-.049*offer,.435],[.427,.597,.245]]})
   cast(M,-.591,.057,.148+.149*look,{mood:look>.41?'soft':'sad',gy:-.537+.937*look,gx:.178+.524*look,nod:.162-.33*look,tilt:-.209+.284*look,arms:[[-.272,.599,.281],[.233,.602,.31]]})
   const q=(t*.47)%1
   put(puff,-.228+q*.21,.866+q*.115,.666,0,.891*sin(q*PI))
   if(n===48)cam(-.357+.619*pivot,1.21,2.96+.19*pivot,.042,-.177+.328*pivot)
   else if(u<4.278)cam(-.031,1.175,3.041-.316*offer,.032,.098)
   else{
    cast(H,-1.853,-.229,.359,{gx:.633,gy:-.41,tilt:-.217,crouch:1,mood:'soft',arms:[null,[.764,.841,.321]]})
    cam(-.463,1.136,4.73-.369*E(4.24,6),.032,-.131)
   }
   break
 }
 case 50:{
   const q=E(.22,2.26),r=E(1.53,5.58)
   sled(1.83,.044);put(heart,.491,.017,.034)
   cast(M,-.221+.722*q,.114,.56-1.006*q,{gx:-.51,gy:.169,mood:'happy',walk:.57*beat(.134,2.44),arms:reach(.471,.351)})
   cast(B,-1.942-.37*r,.743-.169*r,.421,{walk:.71*beat(1.54,5.81),gx:.718,gy:-.11,mood:'happy',arms:[null,[.723,1.084-.297*r,.21]]})
   cast(H,-1.129,-1.427,.143-.438*r,{gx:-.771,gy:-.315,crouch:.352,mood:'happy'})
   cam(-.147-.295*r,1.164,7.168-.426*r,.148,.047)
   break
 }
 case 51:{
   const q=E(1.48,3.301),l=E(4.769,5.93)
   stand(.52,0,-.074)
   cast(B,-.368,.017,.162-.131*l,{gx:.194+.676*l,gy:.084-.457*l,crouch:.291+.64*l,tilt:-.139*q+.258*l,lean:-.111*l,mood:'determined',wag:1,arms:[[-.504,.612-.287*l,.336],[.556,.907+.335*l,.089]]})
   if(u<4.49)cam(-.24,1.359,2.91-.742*q,.065,.092)
   else cam(.404,1.211,1.629+.17*l,.283,.191)
   break
 }
 case 52:{
   const p=E(.168,5.988),run=beat(.041,6),s=E(0,.986)*(1-E(5.463,6))
   let bx=-5.391+4.828*p
   if(u<1.22){
     stand(-4.684,.053,.23,1)
     const release=E(.15,1.216)
     cam(-4.941+.104*p,1.168,2.51+.826*release,.28-.147*release,.318-.19*release,.06)
   }else if(u<4.212){
     cam(bx+.188,1.057,4.175+.316*run,.052,.113,-.003,.047*run)
   }else{
     sled(1.824,.069)
     cast(M,.615,.078,.07,{mood:'laugh',gx:-.856,arms:[[-.539,.937+.163*sin(8*t),.382],null]})
     cast(H,-1.676,-.458,.072,{mood:'laugh',gx:-.731,gy:-.29,crouch:.54,arms:reach(.97,.51)})
     cam(-.417+.496*p,1.233,6.309-.282*E(4.22,6),.055,.026)
   }
   cast(B,bx,.49*run-.035,.056+.763*E(.48,1.481)*(1-E(5.463,6))-.019*p,{gx:.883*(1-p),mood:'laugh',crouch:.92*(1-E(.256,.652)),lean:-.212*run,run:s,arms:u<1?[null,[.531,1.246-.51*E(.201,.941),.114+.173*E(.2,.93)]]:undefined,y:.175*beat(5.419,6)})
   sprays.push([bx-.173,.034,.51*run,.823*run,1.121])
   break
 }
case 54:case 56:{
  const p=E(.42,1.458),happy=n===56,r=E(1.99,3.65),close=happy?E(3.53,5.244):0
  if(!happy&&u<1.43){
    stand()
    put(pics[2],0,1.249+.228*p,-.02,0,.582,0,-.08)
    cam(.073,1.214,1.381-.193*p,.06,.183)
  }else{
   cast(B,0,.07,.052+.225*close,{gx:happy?.852*r:.196,gy:happy?-.64+.51*r:-.651,mood:happy?'laugh':'think',blink:!happy&&u<3.61?1:undefined,nod:happy?.216-.21*r:.132,tilt:-.081+.176*r,arms:happy?[reads[0],[.263+.443*r,.723+.147*r,.624-.446*r]]:reads})
   B.root.updateMatrix();attach(pics[2],B,0,.727,.591,PI,.963,-.071,-.171)
   cast(M,1.164-.197*close,.012,-.34,{gx:-.67,gy:-.53+.662*close,mood:happy?'laugh':'happy',tilt:.162-.352*close,arms:[[-.55,.622+.277*close,.337],null]})
   cast(H,-1.389+.226*close,-.316,.31,{gx:.759,gy:-.713+.412*close,tilt:-.184,crouch:.82,mood:happy?'laugh':'soft',arms:[null,[.65+.134*close,.771,.471]]})
   if(happy&&u<2.51)cam(.209,1.305,2.767+.114*b,.047,.173)
   else cam(.107-.236*close,1.191,4.394-.267*r,.104,-.023)
  }
  break
 }
 case 57:case 58:case 59:case 61:{
  if(n===61&&u<4.192){
    cast(H,0,0,.048,{mood:'happy',gy:-.079,tilt:.124-.236*E(0,6),arms:reach(.372+.598*b,.676)})
    cast(B,-1.29,.05,.217,{gx:.285,mood:'laugh',run:.364*b,tilt:-.13})
    cast(M,1.198,-.029,-.184,{gx:-.46,mood:'happy',arms:holds});carry(M)
    cam(0,1.352,4.41+.226*b,.069,.039);break
  }
  if(n===59&&u>2.987){
    const p=E(3.147,4.97)
    put(mat,.603,0,.047)
    put(lid,.37+.258*p,.041+.551*(1-p),.046)
    cast(B,-.163,-.516,.113,{gx:.551,gy:-.659,mood:'determined',crouch:.91,arms:[null,[.466+.258*p,.691-.554*p,.562]]})
    cam(.184,.77,3.233-.515*p,.264,.031)
    break
  }
  extra.visible=true
  if(extra.userData.ribbon)extra.userData.ribbon.visible=false
  star??=makeStar(extra)
  put(album,0,.125,0,0,1,0,-PI/2)
  const d=K(330.23,332.624)
  put(pics[2],.693+.378*(1-d),.316+.66*(1-d),0,-.031,1.86,0,-PI/2+.464*(1-d))
  for(let k=0;k<2;k++){
   const q=K(336.4+k*1.21,337.618+k*1.21)
   put(pics[k],-.705-1.099*(1-q),.312+.034*(1-q),k?.362:-.356,k?-.074:.103,1.344,0,-PI/2)
  }
  let drop=K(339.116,340.7)
  if(drop>0)put(star,0,.352+.984*(1-drop),.156,drop*6,.847*drop,0,-PI/2)
  if(n===57)cam(.331-.217*b,.316,3.34+.785*E(2.62,4.827),1.122+.217*b,.109)
  if(n===58)cam(-.2+.17*d,.29,3.928-.311*d,1.423,-.051)
  if(n===59)cam(.125+.462*b,.299,3.646-1.229*b,1.287,.048)
  if(n===61)cam(.683,.348,2.003-.429*E(4.2,5.83),1.487,-.04)
  break
 }
 case 60:{
  const flip=E(.097,.581),slide=E(.412,2.871),spin=E(1.331,3.953),sit=E(3.831,4.28)
  put(mat,-.462,0,0)
  put(lid,-.166+2.548*slide,.032*(1-E(1.07,1.25)),.031,3*slide)
  if(u<1.512){
   put(tail,-.532,.121,0,0,1,1.877-1.458*flip)
   cam(.022+.338*slide,.24,2.137,.329,.049)
  }else{
   let x=-.87+2.089*E(1.336,3.572)
   cast(B,x,.011,PI*2*spin+.184,{run:beat(1.339,4.052),wag:1,tilt:.17*sit,gy:-.34+.514*sit,mood:sit>.49?'laugh':'determined',crouch:sit,arms:sit>.64?reach(.752,.724):undefined})
   cast(M,-1.261,-.472,.29,{gx:.917,gy:.169,mood:'laugh',tilt:-.176})
   if(sit>.006)put(tail,x-.256,.131,.074,0,sit,1.41)
   cam(.088+1.009*E(3.35,5.087),1.047,4.768-1.846*E(3.78,5.491),.113,-.184)
   sprays.push([x,.011,.142,.81*beat(2.272,4.311),1.164])
  }
  break
 }
 }
}
