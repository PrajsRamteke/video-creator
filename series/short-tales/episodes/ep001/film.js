import * as T from 'three'
import {V,group,box,mesh,mat,lit,tube,ring,egg,canvas,pi,tau,rand,ease,clamp} from './kit.js'
import {presenter,phone} from './human.js'
import {environments} from './talestudio.js'

export const cast={}
const ink='#21182e',cream='#fff9ec',gold='#ffbb28'
const at=(t,a,w=.084)=>Math.exp(-(((t-a)/w)**2))
function icon(g,kind){
 const p=group(g)
 if(kind===0){
  box(p,'#007fe9',0,0,0,1.04,.803,.254,.12)
  box(p,'#007fe9',-.237,-.325,0,.348,.319,.171,.069).rotation.z=.68
  for(let j=-1;j<=1;j++)egg(p,cream,j*.235,.014,.129,.072,.073,.049)
 }else if(kind===1){
  const heart=new T.Shape()
  heart.moveTo(0,-.449)
  heart.bezierCurveTo(-1.047,.258,-.313,.738,0,.326)
  heart.bezierCurveTo(.313,.738,1.047,.258,0,-.449)
  mesh(p,new T.ExtrudeGeometry(heart,{depth:.101,bevelSize:.048,bevelThickness:.068,bevelSegments:6}),mat('#ff1e4d',{roughness:.31}),0,0,-.062)
  egg(p,'#ffbbb9',-.252,.293,.115,.089,.039,.015).rotation.z=.414
 }else if(kind===2){
  tube(p,gold,[[-.342,.255,0],[-.198,.466,0],[.119,.508,0],[.342,.326,0],[.312,.096,0],[.017,-.098,0],[.014,-.268,0]],.126,53,24)
  egg(p,gold,-.342,.255,0,.126,.126,.126)
  egg(p,gold,.014,-.268,0,.126,.126,.126)
  egg(p,gold,.014,-.61,0,.148,.148,.141)
 }else{
  ring(p,'#d2ccec',0,0,0,.433,.062)
  box(p,'#d2ccec',0,0,0,.849,.112,.121,.05).rotation.z=.78
 }
 return p
}
function insert(scene){
 const g=group(scene),dev=phone(g)
 dev.g.scale.setScalar(2.57)
 // The index sweeps up the glass, removing the lock screen.
 const thumb=group(g)
 tube(thumb,ink,[[.932,-.687,-.193],[.448,-.192,.047],[0,0,0]],.106)
 egg(thumb,ink,0,0,0,.119,.127,.105)
 tube(g,ink,[[-1.211,-2.436,-.209],[-.677,-1.319,-.246],[-.536,-.58,-.067]],.145)
 for(let i=0;i<3;i++)egg(g,ink,-.543,-.669+i*.204,.092,.137,.084,.128)
 return (t,q)=>{
  g.visible=q.detail
  if(!g.visible)return
  const u=ease(t,5.282,6.12),sw=ease(t,6.135,6.662),v=ease(t,6.729,7.71)
  g.position.set(.027-.041*u,2.166+.084*u,.26)
  g.rotation.set(-.094+.033*u,-.279+.459*u-.218*v,.101-.164*u+.073*v)
  dev.update('mystery',sw)
  thumb.position.set(.574-.399*u+.122*sw+.623*v,-.879+.256*u+.897*sw-.589*v,.617-.347*u+.283*v)
 }
}
export function home(scene){
 const set=environments(scene),host=presenter(scene),detail=insert(scene)
 const shadowMap=canvas(256,256,c=>{
  const r=c.createRadialGradient(128,128,0,128,128,128)
  r.addColorStop(0,'rgba(18,8,58,.52)');r.addColorStop(1,'rgba(18,8,58,0)')
  c.fillStyle=r;c.fillRect(0,0,256,256)
 })
 const shadow=mesh(scene,new T.PlaneGeometry(2.42,.287),new T.MeshBasicMaterial({map:shadowMap,transparent:true,depthWrite:false}),0,.018,.007)
 const symbols=[0,1,2,3,2,0,1,3].map(k=>icon(scene,k))
 const sparks=Array.from({length:22},(_,j)=>box(scene,lit(['#fffbd2','#ffb222','#ff6284','#36e7ff'][j%4]),0,0,0,.043,.143,.034,.014))
 return (day,t,q)=>{
  shadow.visible=Number.isInteger(q.set)
  set(q.set,t);host(q.detail?null:q);detail(t,q)
  for(const obj of [...symbols,...sparks])obj.visible=false
  const e=(a,b)=>ease(t,a,b),p=(a,w)=>at(t,a,w)
  function show(i,x,y,z,k,r=0,tilt=0){
   const ob=symbols[i]
   ob.visible=k>.003;ob.position.set(x,y,z);ob.scale.setScalar(Math.max(.001,k));ob.rotation.set(0,r,tilt)
  }
  if(q.shot===1){
   const k=e(3.011,3.391)-e(4.899,5.274)
   show(2,-.783+.061*e(3.468,5.295),3.962+.089*Math.sin(6*t),.171,.656*k+.112*p(3.354),.351*Math.sin(5*t),.219)
   show(4,.852,3.687+.057*Math.sin(5*t),.296,.49*(e(3.478,3.764)-e(4.597,5.034)),-.351,-.309)
  }
  if(q.shot===3||q.shot===4){
   for(let i=0;i<2;i++){
    const start=i?9.056:7.954,up=e(start,start+.327),age=t-start
    const out=e(10.073,10.381),x=(i?.719:-.687)
    const k=(up+.116*p(start+.308))*(1-out)
    // Arc past the silhouette. The second icon rises from the open palm.
    const side=i?1:-1, source=i?.701:-.664, arc=Math.sin(pi*up)
    show(i,source+(x-source)*up+side*.363*arc,1.876+2.296*up+.077*Math.sin(age*5)+1.806*out,.859-.57*up,.75*k,.221*Math.sin(age*4),i?-.197:.153)
    for(let j=0;j<11;j++){
     const s=sparks[i*11+j],a=tau*j/11+.18,r=Math.max(0,(age-.16)/.589)
     if(r>0&&r<1){
      s.visible=true;s.position.set(x+Math.cos(a)*(.327+.536*r),4.031+Math.sin(a)*(.314+.536*r)-.136*r*r,.389)
      s.scale.setScalar(Math.sin(r*pi));s.rotation.z=a-pi*.5+r
     }
    }
   }
   if(q.shot===4)show(3,0,4.037+.081*Math.sin(t*5),.125,.61*(e(10.442,10.699)-e(11.286,11.602)),0,-.089)
  }
  if(q.shot===5){
   for(let i=0;i<8;i++){
    const a=t*2.554+i*tau/8,k=(.49+.038*Math.sin(a))*(e(11.553,11.837)-e(13.199,13.544))
    show(i,1.271*Math.cos(a),2.487+1.473*Math.sin(a),.26+.643*Math.sin(a*2),k,.313*Math.cos(3*a),.261*Math.sin(a*3))
   }
  }
 }
}
export function direct(t,talk){
 const e=(a,b)=>ease(t,a,b),h=(a,b,c,d)=>e(a,b)-e(c,d)
 const p=(a,w)=>at(t,a,w),beat=(...ts)=>ts.reduce((s,a)=>s+p(a),0)
 const blink=(...ts)=>clamp(ts.reduce((s,a)=>s+p(a,.055),0))
 const arm=(end,elbow,mode='fist',rot=0)=>({end,elbow,mode,rot})
 const starts=[0,2.943,5.301,7.933,10.176,11.553,13.467,14.2,14.963,15.865]
 const shot=starts.filter(a=>t>=a).length-1
 const set=['home',0,'home',1,2,3,'home','train','night','home'][shot]
 const invite=h(-.16,.293,.607,1.053),first=h(.571,1.237,2.759,3.151)
 const show=h(1.766,2.296,2.716,2.95),why=h(2.934,3.422,3.823,4.345),because=h(3.914,4.422,4.938,5.362)
 const msg=h(7.973,8.246,8.76,9.225),like=h(8.941,9.298,9.992,10.31)
 const zero=h(10.076,10.528,11.279,11.679),drop=p(10.639,.129)
 const orbit=h(11.516,11.908,13.184,13.568),spin=(t-11.53)*4.137
 const repeat=h(13.34,13.56,15.659,15.944)
 const tap=p(13.791,.142)+p(14.557,.143)+p(15.311,.149)
 const glance=h(13.421,13.706,13.931,14.205)+h(14.195,14.451,14.681,14.94)+h(14.951,15.22,15.619,15.891)
 const finish=e(15.795,16.281),count=e(16.593,16.989),hold=e(17.579,17.97)
 const emph=beat(.309,.921,1.603,2.13,2.556,3.629,4.391,5.037,8.236,9.438,10.736,11.821,12.362,13.071,13.688,14.237,15.44,16.198,16.831,17.183,17.699)
 const see=h(.734,1.142,1.73,2.196)+h(7.629,7.985,8.091,8.393)+h(10.374,10.777,11.014,11.365)+glance
 const phoneLift=first+.213*why+.33*because+.819*(e(7.338,7.791)-e(11.154,11.572))+.21*orbit+repeat*(.324+.583*glance)+.243*finish+.698*count
 const turnPhone=show+count
 const shrug=zero+orbit,joy=msg+like
 const pointing=invite+because+finish-count*.814
 const close=blink(.663,1.824,2.92,3.976,4.839,7.971,8.804,10.181,11.346,11.988,12.934,13.562,14.274,15.039,15.783,16.527,17.428)
 const stops=[.127,.516,.931,1.227,1.541,1.881,2.158,2.395,3.458,4.516,4.902,5.233,8.243,9.272,10.283,10.951,11.909,12.247,12.716,13.043,13.487,13.741,14.067,14.473,14.831,15.009,15.352,16.101,16.913,17.229,17.593]
 const open=clamp(talk('host',t)*1.185*(1-.919*Math.max(...stops.map(a=>p(a,.036)))))
 const q={
  xyz:[0,0,0],shot,set,detail:shot===2,
  yaw:-.139*first+.125*show+.109*why-.113*joy-.266*repeat+.116*finish,
  lean:.059*invite-.101*see+.074*show+.127*why-.044*because-.093*msg+.084*like+.057*orbit*Math.cos(spin)+.072*finish-.085*count,
  bob:.048*invite-.051*emph-.058*see+.061*show-.054*why+.057*because+.064*joy-.115*drop-.078*zero+.063*orbit*Math.sin(spin)-.054*tap+.065*count-.017*hold,
  step:.36*p(.108,.125)-.23*p(.349,.109)+.327*p(15.979,.112)-.247*p(16.217,.107),
  turn:-.137*invite-.192*see+.134*show-.182*why+.089*because-.223*msg+.317*like+.133*zero+.271*orbit*Math.cos(spin)+.154*repeat-.189*finish,
  tilt:-.099*invite-.128*see+.127*show+.161*why-.147*because+.136*msg-.116*like+.145*zero+.139*orbit*Math.sin(spin)-.113*finish+.218*count-.137*hold,
  nod:.016+.111*emph+.228*see-.049*show-.152*why-.103*because-.209*joy+.209*drop+.038*zero-.181*orbit*Math.sin(spin)+.067*tap+.051*finish-.099*count,
  hair:.067*emph+.089*drop-.079*tap,
  look:-.801*see+.167*show-.794*why-.287*because-.833*msg+.91*like+.103*zero+.904*orbit*Math.cos(spin)+.064*finish,
  lookY:.022+.924*see-.728*why-.84*joy-.27*zero-.882*orbit*Math.sin(spin)+.106*finish,
  blink:close,happy:joy>.32||finish>.7,open,
  smile:.514+.263*invite-.529*see+.356*show-.761*why+.131*because+.498*joy-1.29*zero-.74*orbit+.415*finish+.177*hold,
  shock:.182*invite+.268*show+.298*why+.198*msg+.234*like+.143*zero+.517*orbit+.197*tap+.221*count,
  brow:.66*invite-.567*see+.725*show+.864*why-.576*because-.744*zero+.719*orbit+.755*count-.494*hold,
  frown:.511*see+.259*why+.659*zero+.296*repeat,
  squash:.029*emph+.052*drop-.05*p(8.259)-.047*p(9.386)+.037*tap-.043*p(16.902),
  round:beat(.153,1.986,3.674,4.326,4.989,10.416,11.617,13.944,14.871,16.308)>.493,device:shot!==5,screen:count>.286?'ask':zero>.32?'empty':null,
  angle:[-.181+.114*turnPhone+.218*see,2.637*(1-turnPhone)+.037*turnPhone,-.124+.206*turnPhone+.187*see+.129*tap],
  left:arm([-.698+.166*see-.034*turnPhone-.072*shrug+.069*glance,-.28+.537*phoneLift+.036*emph-.083*see,.369+.39*phoneLift+.123*turnPhone],
    [-.624-.078*shrug,-.128+.143*phoneLift,.077+.154*phoneLift],shot===5?'open':'fist',.994*orbit),
  right:arm([.57+.074*invite+.114*show-.388*why+.052*because+.209*like+.155*shrug+.093*finish-.129*count-.806*tap,
    -.242+.929*pointing+.563*show+.713*why+.571*msg+.811*like+.428*shrug+.593*count-.232*hold+.491*tap,
    .239+.179*invite+.2*show+.483*why+.174*because+.247*joy+.114*shrug+.345*finish+.373*count+.559*tap],
    [.647+.105*shrug-.182*tap,-.121+.203*pointing+.199*why+.081*joy,.112+.12*finish+.163*tap],
    pointing+why+tap>.348?'point':show+joy+shrug+count>.227?'open':'fist',-.318*pointing-1.164*show+.397*why-.216*like-.993*shrug-.894*count+1.001*tap)
 }
 let cam
 function lens(eye,at,fov,aperture=117,roll=0,focus=[0,2.652,.535]){cam={eye,at,fov,aperture,roll,focus}}
 if(shot===0){
  const a=e(0,1.863),b=e(1.765,2.683)
  lens([-.679+.964*a,2.39-.428*a,8.316-.817*a-.095*b],[0,1.943+.13*a+.101*b,0],35.09+1.461*b,146)
 }else if(shot===1){
  const a=e(2.922,3.488),b=e(3.813,5.364)
  lens([.864-1.523*b,2.111+.359*b,6.793-.237*a+.216*b],[0,2.559+.128*a,0],38.08,109,-.026*p(3.459))
 }else if(shot===2){
  const a=e(5.274,7.941)
  lens([-.12+.507*a,2.356-.329*a,4.979-.14*a],[.031,2.151,.321],37.672,103,.047-.089*a,[0,2.114,.447])
 }else if(shot===3||shot===4){
  const a=e(7.948,10.157),b=e(10.15,10.771)
  lens([-.513+.971*a-.512*b,2.423-.503*a+.656*b,8.532-.447*a-.358*b],[0,2.231+.077*a+.058*b,0],36.738,122,-.031*drop)
 }else if(shot===5){
  const a=e(11.529,13.474)
  lens([.969-1.896*a,2.346-.467*a,8.694+.394*a],[0,2.047,.067],38.155,77,.067*Math.sin(3.22*t))
 }else if(shot<9){
  const a=e(starts[shot],starts[shot+1])
  lens([[-.739,.316,-1.233][shot-6]+.338*a,2.183+.584*(shot===7),7.689-.481*a],[0,2.053+.136*a,0],36.84,141)
 }else{
  const a=e(15.856,16.362),b=e(16.561,17.648)
  lens([.771-.74*a-.194*b,2.439-.077*a-.228*b,7.938-.422*a-.31*b],[-.038-.067*b,1.94+.097*a+.054*b,0],36.16,153)
 }
 return {cam,props:q,day:true}
}
