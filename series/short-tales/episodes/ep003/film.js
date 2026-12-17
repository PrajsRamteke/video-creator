import {episode,human,group,box,egg,ring,mesh,T,mat,hand,cream,ink,aqua,red,yellow,neutral,ease,pop,star,pi,tau,dial,label,burst} from './tales.js'
import {skyline} from './taleprops.js'
export const cast={}
const shots=[
 [0,3,'top','up','wow','time'],[1.925,'night','mid','give','ask','door'],
 [3.336,0,'pair','give','ask','empty'],[5.049,'home','close','shrug','ask'],
 [6.586,3,'pair','give','wow','future'],[8.066,'train','wide','think','ask','people'],
 [9.988,'night','close','point','stern'],[12.059,2,'prop','me','sad','city']]
function setup({time,door,empty,future,people,city}){
 const clock=dial(time,0,4.021,0,.702)
 const wormholes=[door,empty,future].map((set,j)=>{
  const p=group(set,j===0?0:.898,j===0?2.347:1.827,j===0?-1.2:-.443)
  const gates=[]
  for(let i=0;i<8;i++){
   const m=new T.MeshBasicMaterial({color:i%2?'#43fff8':'#bd81ff'})
   const r=ring(p,m,0,0,0,.942,.039);gates.push(r)
  }
  const tunnel=egg(p,'#161237',0,0,-.03,.941,1.513,.044)
  const sparks=burst(p,21)
  return (t,u)=>{
   p.scale.setScalar(j===0?1.563:.975)
   gates.forEach((r,i)=>{
    const a=(i/8+t*.757)%1
    r.position.z=a*.083
    r.scale.set(a,1.581*a,1)
    r.material.opacity=.17+a*.594;r.material.transparent=true
   })
   sparks(ease(u,.165,.796),0,0,.168,1.48)
  }
 })
 const guest=human(future,{color:'#a178fb',hair:'#563959',grey:true}),crowd=[0,1].map(i=>human(people,{color:i?'#a178fb':'#ff714a',hair:i?'#563959':'#372336',grey:i,bun:!i}))
 const goggles=group(future)
 for(let s of [-1,1]){ring(goggles,ink,s*.196,0,0,.156,.024);egg(goggles,aqua,s*.196,0,0,.15,.15,.015)}
 const fall=skyline(city,true),clock2=dial(city,0,3.002,0,.896)
 const fragments=Array.from({length:37},(_,i)=>box(city,i%3?ink:'#944157',0,0,0,.085,.136,.111))
 const line=label(city,'?',0,1.436,.37,1.676,.742,yellow)
 return (q,t)=>{
  const {age:a,u,prop}=q
  if(prop==='time'){
   clock.hour.rotation.z=-t*3.17;clock.minute.rotation.z=-t*11
   clock.g.rotation.y=.39*Math.sin(3*t)
  }
  const k=['door','empty','future'].indexOf(prop)
  if(k>=0)wormholes[k](t,u)
  if(prop==='future'){
   const emerge=ease(a,.018,.691),y=.324-.236*emerge
   guest({...neutral(.894,y,.296*emerge,.124+.676*emerge),look:-.78,tilt:.085,blink:pop(a,.812,.057),right:hand(.597,.553,.299,.611,.027,.145,'open',-.41+.357*Math.sin(t*13))})
   goggles.position.set(.894,y+(.124+.676*emerge)*2.663,.538);goggles.scale.setScalar(emerge)
  }
  if(prop==='people')crowd.forEach((actor,i)=>{
   const s=i*2-1
   actor({...neutral(s*(1.32-.255*u),0,-.474,.742),step:Math.sin(a*11+s)*.47,tilt:-s*.118,turn:-s*.338,look:-s*.816,blink:pop(a,.48+.493*i,.055),smile:i?.08:.621})
  })
  if(prop==='city'){
   const d=ease(a,.891,2.353)
   fall(t,d);clock2.hour.rotation.z=-Math.min(a,1.535)*3.252;clock2.minute.rotation.z=-Math.min(a,1.535)*13.36
   clock2.g.rotation.z=-.32*d;clock2.g.position.y=3.056-.368*d
   line.scale.setScalar(.001+ease(a,1.68,2.21))
   fragments.forEach((o,i)=>{const v=(a*.45+i*.147)%1;o.visible=d>.02;o.position.set(Math.cos(i*21)*1.62,4.11-4*v*v,-.624);o.rotation.z=t+i;o.scale.setScalar(d)})
  }
 }
}
function act(q,cam,t){
 if(q.j===1){cam.eye[0]=-1.341+q.u*2.77;cam.eye[2]+=.794;q.look=.662-.98*q.u}
 if(q.j===3){cam.eye[2]+=.449;q.look=-.827+1.781*q.u;q.turn=q.look*.348}
 if(q.j===5){cam.eye[2]+=.66;q.right.end[1]-=.189;q.look=.957*Math.cos(4*q.age);q.turn=.33*q.look;cam.at[1]=1.863}
 if(q.j===6){q.brow=.829;q.smile=-.714;q.nod+=.091*q.u}
 if(q.j===7){cam.eye[1]=1.144+.693*q.u;cam.eye[2]+=.417;cam.roll=.037*pop(q.age,1.646)}
}
export const {home,direct}=episode(shots,setup,act)
