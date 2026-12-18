import {stage,group,box,egg,label,lit,navy,cream,ink,gold,coral,oak,sign,touch,dial,L,R,ease,pop} from './quiet.js'
export {cast} from './quiet.js'
const rows=[[0,0,2.22,11.7,-.17],[1.45,-.43,1.39,4,.1,.42],[2.55,0,2.22,6.4,-.16],[4.65,0,1.94,10.7,.12],[5.79,0,1.68,4,.03,.54],[7,-.39,2.22,8,-.17],[9.72,.91,2.54,5.7,.13],[10.98,-.89,2.47,6.1,-.1],[13.5,0,2.02,10.8],[15.24,1,2.47,6.3,.17],[17.34,0,2,10.6,-.1],[18.66,-.94,2.56,5.7],[20.1,0,2.1,11.1,.13],[22.93,0,1.56,4.4,0,.52],[24.1,0,1.94,10.4,-.13]]
export const {direct,home}=stage(rows,{color:'#ff9722'},['dad','girl'],(g,prop)=>{
 box(g,'#b6a895',0,-.09,1,32,.18,10)
 for(let i=-10;i<=10;i++)box(g,'#756863',i,0,1,.012,.005,10)
 box(g,gold,0,.01,-2.42,32,.02,.22)
 const train=group(g)
 box(train,'#185c98',0,2,-4.9,40,4,2,.12)
 box(train,'#9fdaef',0,2.13,-3.88,40,1.67,.06)
 for(let i=-10;i<=10;i++){
  box(train,navy,2*i,2.2,-3.83,1.64,1.22,.1,.05)
  box(train,'#437e97',2*i,2.2,-3.76,1.46,1.07,.08)
  for(let y of [1.9,2.2,2.5])box(train,ink,2*i,y,-3.7,1.56,.044,.04)
 }
 for(let s of [-1,1]){
  box(g,navy,2.84*s,3,-2,.24,6,.25)
  box(g,coral,2.84*s,.63,-2,.33,1.26,.34)
  box(g,navy,s*1.42,4.94,-2,.045,1.9,.04)
 }
 sign(g,0,4.09,-2,3.68,.75,'PUNE   •   02',gold,ink)
 box(g,navy,0,5.85,0,23,.21,9)
 for(let i=-6;i<=6;i++)box(g,lit(cream),i*1.7,5.71,0,.08,.05,8)
 const thief=prop();box(thief,ink,-.91,0,0,1.8,.114,.11);egg(thief,ink,0,0,0,.14,.14,.085)
 const ticket=prop(),wallet=prop(),phone=prop()
 sign(ticket,0,0,0,.73,.41,'TICKET',cream,navy)
 box(ticket,coral,0,.172,.034,.71,.043,.01)
 box(wallet,oak,0,0,0,.51,.33,.11,.05);egg(wallet,gold,.15,0,.06,.04,.04,.02)
 sign(phone,0,0,0,.42,.78,'+91',navy,cream)
 return ({t,j,a,v,actor,show})=>{
  train.position.x=13*Math.tanh(t/7)
  if(j<3){
   const w=ease(t,1.43,2.28),p=actor(0,0,-.8,.33-1.3*w)
   p.lookY=.88;p.nod=.21*w;p.shock=.35*w
   show(thief,-.55-2*w-2*(1-ease(t,.68,1.45)),1.33+.23*w,.622)
   show(wallet,-.35-2*w,1.33+.23*w,.52,1,.34*w)
   p.left=L(-.36-.39*w,-.23+.46*w,.37,'open',.91)
   p.right=R(.54+.16*w,-.18+.39*w,.36,'open',-.95)
   return
  }
  const end=j>=12,p=actor(0,-1,.84,end?.89:.1),r=actor(end?2:1,1,-.87,.72,end?.86:1)
  if(j<5||end){
   const b=ease(t,end?22.54:5.19,end?23.94:6.61),x=(end?1:-1)*(.99*b-.5),y=1.56+.18*Math.sin(3.14*b)
   show(ticket,x,y,.56,1,-.08+.16*b)
   touch(p,1,Math.min(x-.32,-.16)-.44*(end?b:1-b)**5,y-.06,.57)
   touch(r,-1,Math.max(x+.32,.16)+.44*(end?1-b:b)**5,y-.06,.57)
   p.lookY=r.lookY=.65;p.smile=end?.8:-.8+1.7*b;r.smile=end?-.91+1.88*b:.8
  }else if(j<7){
   const x=-.54+.31*ease(t,7,8)
   show(phone,x,1.9,.55,1,-.13);touch(p,1,x-.1,1.61,.58)
   r.left=L(-.73,.43,.47,'open',.22);r.turn=-.21+.25*Math.sin(t*13)
  }else{
   p.smile=-.52+1.4*ease(t,17.45,19.44)
   p.right=R(.67,.28,.39,'open',-1.13)
   r.left=L(-.68+.49*ease(t,16.8,17.87),.23+.34*Math.sin(t*2),.43,j===9?'point':'open',.65)
   p.nod+=.17*pop(t,19.34,.25)
  }
 }
})
