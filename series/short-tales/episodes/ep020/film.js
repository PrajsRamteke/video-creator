import {stage,skin,room,box,egg,lit,ink,navy,cream,oak,sign,touch,heart,L,R,ease,pop,plant} from './quiet.js'
export {cast} from './quiet.js'
const rows=[[0,0,2.17,11.84,.16],[1.83,0,1.65,4.5,0,.45],[3.4,.97,2.49,5.66,.09],[4.68,0,2.05,10.58,-.1],[6.14,-1,2.43,5.7,-.14],[8.93,0,2.1,10.71],[10.44,0,1.96,7.9,.1],[12.46,0,2.52,5.83,-.15],[14.33,0,1.48,3.51,0,.61],[16.42,0,1.48,3.32,0,.61],[19.19,0,2.33,6.8,.15],[21,0,2.22,9.27,-.2],[22.66,0,2.06,11.83],[24.9,1.54,2.09,7.82,.12]]
export const {direct,home}=stage(rows,{color:'#da4059',faceDetail:skin('girl').faceDetail},['girl'],(g,prop)=>{
 const park=prop(),night=prop(),phone=prop(),chat=prop(),token=prop()
 room(night,true)
 box(park,'#eca766',0,-.08,0,30,.16,20)
 box(park,lit('#ffae86'),0,4,-10,36,20,.1)
 egg(park,lit('#ffed9e'),1,5.45,-9,1.41,1.41,.2)
 for(let i=-6;i<=6;i++){
  const x=1.44*i
  box(park,'#664062',x,-1+Math.sin(i*8),-7,1.42,7,1)
  for(let k=0;k<4;k++)box(park,lit('#ffca77'),x,1.26-k*.48,-6.48,.61,.21,.05)
  egg(park,'#317763',x,.22,-3.43,1,.64+.23*Math.sin(i*5),.87)
 }
 for(let s of [-1,1]){
  box(park,oak,3.14*s,2,-2,.44,5,.44)
  for(let k=0;k<9;k++)egg(park,k%2?'#dc4936':'#ff8037',s*(3.16+1.16*Math.sin(k)),4.89+.62*Math.cos(4*k),-2+.6*Math.cos(k),1.04,.82,.8)
  box(park,navy,1.57*s,.64,-1.9,.11,1.25,.29)
 }
 for(let k=0;k<4;k++)box(park,oak,0,.79+k*.22,-1.96,4.14,.19,.14,.045)
 box(park,oak,0,.66,-1.71,4.14,.12,.63)
 const leaves=Array.from({length:23},()=>egg(park,'#ed6334',0,0,0,.087,.043,.018))
 heart(token,0,0,0,.48)
 box(phone,navy,0,0,0,.43,.76,.093,.045);egg(phone,ink,-.11,.25,.046,.061,.061,.021)
 box(chat,ink,0,0,0,.93,1.83,.1,.045)
 box(chat,cream,0,0,.05,.86,1.73,.04,.02)
 sign(chat,0,.73,.08,.83,.23,'OLD CHATS',navy)
 const msgs=['Bad day :(','Kya hua?','Office stress','Main hoon na','Meri job...','Aur mera boss','Mera project']
 const bubbles=msgs.map((s,i)=>{const o=prop(),me=![1,3].includes(i);sign(o,me?.09:-.09,.49-i*.198,0,.61,.163,s,me?'#146578':'#94456c');return o})
 return ({j,t,a,v,actor,show})=>{
  const out=j<7||j>=12
  show(out?park:night,0,0,0)
  leaves.forEach((o,i)=>{o.position.set(3.5*Math.sin(i*34)+.68*Math.sin(t+i),5-(i*1.67+t*.71)%5,-1.21);o.rotation.z=t*2+i})
  if(j===8||j===9){
   show(chat,0,1.7,.61)
   bubbles.forEach((o,i)=>{const f=ease(t,14.32+i*.51,14.6+i*.51);if(f)show(o,0,1.7-.08*(1-f),.71,f)})
   return
  }
  const p=actor(0,out?-1:0,out?.8:.25,-.79)
  p.lookY=.64;p.nod=.13;p.tear=ease(t,17,21)
  if(out){
   const exit=ease(t,22.79,26.61),x=1+.62*exit
   const r=actor(1,x,-.81+1.68*exit,-.79+1.66*exit)
   r.step=Math.sin(t*11)*Math.sin(Math.PI*exit)
   r.left=L(-.18,.17,.43,'open',-.62);r.lookY=.42-.73*exit
   if(j<2){
    const f=ease(t,1.75,2.82)
    show(token,0,1.7-1.49*f*f,.48,1,-f)
    touch(p,1,-.18-.35*f,1.57-.25*f);touch(r,-1,.18+.47*f,1.57+.21*f)
    p.smile=.61-1.5*f
   }else if(j<5){
    p.left=L(-.71,.13,.36,'open',1);p.right=R(.71,.14,.39,'open',-1)
    p.lookY=-.28;p.brow=.8;p.shock=.26
    r.tilt=-.17+.05*Math.sin(t*5)
   }else if(j<7){
    const y=1.32+.52*ease(t,9,10.52)
    show(phone,-.33,y,.56,1,-.11);touch(p,1,-.39,y-.21,.61)
    r.left=L(-.77,.32,.47,'point',1.41)
   }else{p.nod=.24;p.lookY=.91;r.right=R(.61,-.16+.19*r.step)}
  }else{
   const f=ease(t,19.3,22.4),y=1.81-.52*f
   show(phone,.28,y,.56,1,-.11);touch(p,1,.39,y-.21,.62)
   p.left=L(-.21,.15,.39,'open',-.36);p.nod+=.16*f;p.tilt=-.13
  }
 }
})
