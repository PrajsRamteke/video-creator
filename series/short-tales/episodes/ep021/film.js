import {stage,skin,room,desk,type,box,ink,cream,navy,coral,gold,sign,touch,L,R,ease,pop,label,plant,lit} from './quiet.js'
export {cast} from './quiet.js'
const rows=[[0,0,2.13,10.89,-.15],[1.25,-.97,2.48,6.11,-.19],[2.97,0,1.72,4.67,0,.58],[4.73,0,2.11,10.64,.12],[6.6,1,2.47,5.8,.13],[8.99,-1,2.5,5.74],[11.13,0,2.25,9.43,.19],[13.17,0,2.08,10.68],[15.98,1,2.31,6.52,.14],[17,.07,1.64,4.36,0,.5],[18.33,-1,2.41,6.5,-.11],[19.48,0,2.09,10.63],[20.79,-.89,2.36,6.4],[22.42,0,1.69,4.14,0,.55],[24,0,2.26,12.88,-.11],[26.31,0,2.49,8.73,.12]]
const dev={drawShirt:({shape,dot})=>{
 shape('M194 64H406L519 156V536H81V156Z','#764dcc',ink,15)
 shape('M184 75Q298 280 416 75L376 55H217Z',cream,ink,11)
 shape('M90 434H510V490H90Z','#ffaf24')
 shape('M253 258L209 299L253 336M347 258L391 299L347 336M322 245L280 352',null,cream,16)
}}
export const {direct,home}=stage(rows,dev,['dad','kid','girl','friend'],(g,prop)=>{
 const office=prop(),studio=prop(),table=prop(),offer=prop(),board=prop(),app=prop(),paid=prop(),free=prop()
 room(office);room(studio,true);desk(table)
 sign(offer,0,0,0,1.34,.63,'1,00,00,000',cream,navy)
 box(offer,gold,0,.264,.034,1.29,.068,.009)
 sign(board,0,3.98,-2,3.31,.86,'MATHS  /  01',navy)
 box(app,navy,0,0,0,1.15,1.48,.1,.044)
 sign(app,0,.43,.066,.99,.33,'LEARN',cream,navy)
 label(app,'2 + 3 = 5',0,.03,.12,.91,.28,cream,null)
 sign(paid,0,0,0,.93,.34,'PAID',coral)
 sign(free,0,0,0,.93,.34,'FREE','#007552')
 return ({j,t,a,actor,show,v})=>{
  show(j===6||j===15?studio:office,0,0,0)
  if(j===6||j===15){
   show(table,0,0,0)
   const p=actor(0,0,.12,.77);type(p,t)
   if(j===15){show(free,0,1.64,1.68,1.27);p.nod+=.14*pop(a,.54,.21)}
  }else if(j===7||j===14){
   show(board,0,0,0)
   const p=actor(2,0,.1,.92,.86)
   for(let s of [-1,1]){
    const h=actor(s<0?3:4,s*1.59,-s*.9,.98,.81,-.23)
    h.lookY=.65;h.bob+=.12*pop(a,.67+.26*s,.18)
    h[s<0?'left':'right']=(s<0?L:R)(s*.64,.53+.16*Math.sin(6*t+s),.3,'open',-.4*s)
   }
   show(app,0,1.28,.47,.79);show(free,0,.948,.59,.79)
   for(let s of [-1,1])touch(p,s,.45*s,1.19,.54)
  }else if(j===9||j===13){
   show(app,0,1.73,.52)
   const f=j===13?ease(a,.27,.7):0
   show(f>.5?free:paid,0,1.31,.64,1-.13*Math.sin(Math.PI*f))
   const s=j===9?1:-1,p=actor(s<0?0:1,s,.5,.6)
   touch(p,-s,s*(.74-.43*Math.sin(Math.PI*v)),1.08,.79,'point',.31*s)
  }else{
   const p=actor(0,-1,.79,-.14),r=actor(1,1,-.81,.76)
   const x=.71-.68*ease(t,1.3,3.47)+.35*ease(t,4.93,6.26)
   show(offer,x,1.67,.56,1,.09*Math.sin(3*t))
   touch(r,-1,x+.625,1.47,.63)
   p.lookY=.71-.77*ease(t,4.75,6)
   if(j===3||j===11){
    p.right=R(.59,.36,.49,'open',-.11)
    p.turn+=.24*Math.sin(t*11);r.smile=-.58;r.shock=.46
   }else if(j>=4){
    p.right=R(.18,.23,.38,'open',.67)
    p.smile=j>=10?.73:-.59;p.nod+=.13*Math.sin(4*t)
    r.right=R(.65,.21+.23*Math.sin(t*5),.28,'open',-.97)
    r.brow=.92;r.smile=-.53
   }
  }
 }
})
