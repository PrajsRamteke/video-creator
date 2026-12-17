import {story,box,cyl,egg,ring,tube,group,mat,wood,cream,ink,gold,jade,rose,lit,pi,place,textile,ease,pop,R,L} from './keepsakes.js'
export const cast={}
const cuts=[
[0,'cafe','','','macro','detail',{d:6.673,y:1.64,h:1.427,f:.74}],
[1.45,'cafe','grand','smile','order','wide'],
[3.71,'cafe','grand','down','sip','mid'],
[5.79,'cafe','','','alone','detail',{d:6.668,y:1.937,h:.713}],
[7.41,'cafe','waiter+grand','speak ask+sad','ask','wide'],
[9.79,'cafe','grand','lonely','look','wide',{push:1.03}],
[11.46,'cafe','','','alone','mid',{y:1.749,d:6.86}],
[12.38,'cafe','grand','speak heart','tell','face'],
[14.31,'cafe','young+wife','smile+smile','past','wide',{mem:.375,flash:.34,out:.247}],
[16.89,'cafe','grand','speak tear','loss','wide',{flash:.223}],
[18.01,'cafe','grand','speak heart','tell','mid'],
[20.21,'cafe','','','macro','detail',{d:6.77,y:1.69,h:1.229,f:.78}],
[22.08,'cafe','grand+wife','smile+love','dream','wide',{mem:.395,flash:.362}]]
function cafe(g){
 textile(g)
 box(g,wood,0,3.537,-2.716,3.144,2.967,.173,.056)
 box(g,lit('#ffc17b'),0,3.539,-2.609,2.98,2.799,.068)
 egg(g,lit('#fff3bd'),.682,3.957,-2.558,.41,.41,.026)
 for(let j=0;j<9;j++){const h=.68+.403*Math.sin(j*7);box(g,j%2?'#d88366':'#ba5c53',-1.314+j*.328,2.137+h/2,-2.519,.331,h,.082)}
 for(let i of [-1,1])box(g,wood,i*.472,3.537,-2.398,.062,2.883,.051)
 box(g,wood,0,3.56,-2.355,3.018,.069,.067)
}
function chai(p,col){
 const g=group(p)
 cyl(g,cream,0,.046,0,.326,.263,.063)
 ring(g,col,.245,.21,0,.121,.037)
 cyl(g,col,0,.226,0,.238,.173,.312)
 cyl(g,cream,0,.371,0,.242,.242,.044)
 cyl(g,'#98401c',0,.397,0,.219,.218,.018)
 const steam=[-1,1].map(s=>tube(g,mat('#fff3cb',{transparent:true,opacity:.56,depthWrite:false}),[[0,0,0],[0,1,0]],.02,12,7))
 return (x,y,z,k,t,lift=0)=>{
  place(g,x,y,z,k,-.312*lift)
  steam.forEach((v,i)=>{v.visible=lift<.368;v.bend(Array.from({length:6},(_,j)=>[(i-.5)*.145+.034*Math.sin(j*1.395+t*5),.418+j*.089,.001]),f=>.021-.016*f)})
 }
}
function chair(g,x){
 const a=group(g,x,0,-.402)
 box(a,wood,0,1.854,0,1.12,1.537,.16,.156)
 box(a,'#9c3f47',0,1.893,.087,.924,1.202,.089,.102)
 box(a,wood,0,.694,.401,1.061,.148,1.02,.063)
 for(let s of [-1,1])box(a,wood,s*.414,.318,.32,.116,.636,.124)
}
function service(id){
 return p=>{
  const macro=id==='macro',alone=id==='alone',pair=['past','dream','ask','loss','order','look'].includes(id)
  const x=alone?.005:pair?.85:0
  if(alone||pair)chair(p,x)
  if(pair)chair(p,-x)
  box(p,wood,0,1.091,.839,4.45,.177,1.252,.079)
  box(p,'#efac5c',0,1.165,.842,4.46,.056,1.268,.026)
  for(let s of [-1,1])box(p,wood,1.491*s,.509,.775,.149,1.02,.154)
  const a=chai(p,jade),b=chai(p,rose)
  return(q,t,h,w)=>{
   const v=id==='sip'?ease(q.age,.106,.759)*(1-ease(q.age,1.423,2.032)):0
   const k=macro?1.264:1
   if(pair&&!w){h.xyz[0]=-.834;h.size=.859;h.turn=.388;h.look=.86;h.lookY=.372;h.right=R(.388,-.023,.566)}
   if(id==='look'){h.turn=.081+.469*q.u;h.lookY=.693-.596*q.u;h.nod=.108-.094*q.u}
   if(id==='sip'){h.right=R(.567-.352*v,-.065+.656*v,.741);h.nod=.181-.224*v;h.blink=Math.max(h.blink,.997*v);h.look=.692}
   a(alone?-1.77:macro?-.542:pair?-.641:.321-.397*v,1.198+.872*v,.808,k,t,v)
   b(alone?-.087:macro?.457:pair?.532:-.682,1.198,.846,k,t+.414)
   if(w&&id!=='ask'){h.right=R(.698,.158,.582,'open',-1.433);w.left=L(-.691,.181,.563,'open',1.391);h.nod=.083*Math.sin(5*t);w.blink=Math.max(w.blink,.931*pop(q.age,.787,.119))}
  }
 }
}
const scene=Object.fromEntries([...new Set(cuts.map(c=>c[4]))].map(id=>[id,service(id)]))
export const {home,direct}=story(cuts,scene,{cafe})
