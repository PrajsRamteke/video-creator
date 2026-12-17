import {T,episode,group,box,ring,egg,cyl,mesh,mat,hand,ink,red,blue,yellow,cream,aqua,ease,pop,pi,tau,star,burst} from './tales.js'
import {world} from './taleprops.js'
import {phone} from './human.js'
export const cast={}
const shots=[
 [0,1,'pair','give','wow','ancient'],[1.579,3,'prop','wave','sad','gone'],
 [3.09,'home','mid','point','ask','phone'],[4.806,2,'prop','me','wow','vanish'],
 [6.409,0,'close','point','happy'],[7.872,'train','wide','give','happy','car'],
 [9.996,2,'prop','give','wow','gears'],[12.914,3,'prop','think','wow','factory'],
 [15.069,'home','pair','give','happy','wheel'],[17.033,1,'prop','wave','wow','earth']]
function wheel(p,r,old=false){
 const g=group(p);g.scale.setScalar(r)
 ring(g,old?'#824022':ink,0,0,0,.835,.155)
 ring(g,old?yellow:cream,0,0,.094,.693,.069)
 for(let j=0;j<6;j++)box(g,old?'#d48e49':'#8bccde',0,0,.052,.082,1.424,.109,.028).rotation.z=j*pi/6
 egg(g,old?'#653425':blue,0,0,.082,.221,.221,.116)
 egg(g,yellow,0,0,.187,.113,.113,.053)
 return g
}
function gear(p,x,y,n,color,depth=.149){
 const g=group(p,x,y,0),r=n*.054
 const shape=new T.Shape()
 for(let j=0;j<n;j++)for(const [k,d] of [[0,-.05],[.15,.064],[.5,.064],[.65,-.05]]){
  const a=(j+k)*tau/n
  shape[j+k?'lineTo':'moveTo']((r+d)*Math.cos(a),(r+d)*Math.sin(a))
 }
 let h=new T.Path();h.absarc(0,0,r*.42,0,tau,true);shape.holes.push(h)
 mesh(g,new T.ExtrudeGeometry(shape,{depth,bevelSize:.009,bevelThickness:.009,bevelSegments:2}),mat(color,{metalness:.161,roughness:.347}))
 for(let i=0;i<3;i++)box(g,color,0,0,.09,r*.132,r*1.116,.095,.017).rotation.z=i*pi/3
 egg(g,cream,0,0,.133,r*.193,r*.193,.104);egg(g,ink,0,0,.225,r*.088,r*.088,.036)
 ring(g,cream,0,0,.156,r*.741,.015)
 return g
}
function cross(p){
 const g=group(p)
 ring(g,red,0,0,0,1.03,.089);box(g,red,0,0,0,2.036,.164,.129,.061).rotation.z=-.779
 return g
}
// Match the centre of one tooth to the gap on the mating gear.
function paired(first,second,n,m){
 const d=Math.atan2(second.position.y-first.position.y,second.position.x-first.position.x)
 return (n*(d-first.rotation.z)+m*(d+pi)-.15*tau)/m
}
function setup(s){
 const old=wheel(s.ancient,.841,true);old.position.set(.896,1.864,.212)
 const x=wheel(s.gone,1.042,true);x.position.y=2.213
 const ban=cross(s.gone);ban.position.set(0,2.213,.364)
 const tel=phone(s.phone),zoom=phone(s.vanish)
 const ban2=cross(s.vanish);ban2.position.set(0,2.217,.393)
 const car=group(s.car,0,.681,1.167)
 box(car,red,0,.343,0,2.171,.548,.731,.183)
 box(car,red,.078,.711,0,1.307,.723,.682,.216)
 for(let i of [-1,1])box(car,'#8adae6',.054+i*.272,.803,.321,.513,.364,.089,.041)
 egg(car,cream,1.007,.411,.334,.099,.108,.066)
 const tyres=[-1,1].map(s=>{const w=wheel(car,.302);w.position.set(s*.704,.05,.384);return w})
 const a=gear(s.gears,-.225,2.88,15,yellow),b=gear(s.gears,.272,1.57,11,aqua),c=gear(s.gears,-.568,1.083,7,red)
 const plant=s.factory
 box(plant,'#20446b',0,2,-.64,7.312,7,.212)
 for(let i=-4;i<=4;i++)box(plant,'#17324e',i*.67,2,-.471,.079,7,.09)
 const top=gear(plant,-.57,3.32,14,red),little=gear(plant,.65,3.043,9,yellow)
 const belt=group(plant,0,1.13,0)
 box(belt,ink,0,0,0,7,.454,1.123,.164)
 const rollers=Array.from({length:15},(_,i)=>{
  const r=group(belt,(i-7)*.391,0,.515)
  egg(r,aqua,0,0,0,.175,.175,.116);box(r,cream,0,0,.109,.199,.046,.027)
  return r
 })
 const devices=Array.from({length:5},()=>phone(belt).g)
 const press=group(plant,0,3.034,.238)
 box(press,'#6084a4',0,1.21,0,.166,2.208,.241)
 box(press,yellow,0,-.064,0,.936,.283,.39,.067)
 for(let j=-1;j<=1;j++)box(press,ink,j*.238,-.073,.202,.088,.217,.014).rotation.z=-.463
 const modern=wheel(s.wheel,.814);modern.position.set(.889,1.80,.222)
 const globe=group(s.earth,0,2.669,0),turn=world(globe,.948)
 const base=wheel(s.earth,.577);base.position.y=1.159
 const shine=burst(s.earth,19)
 return (q,t)=>{
  const {age:d,u,prop}=q
  if(prop==='ancient'){old.rotation.z=-t*2.392;old.rotation.y=.347-.629*u;old.position.y=1.841+.14*Math.sin(4*d)}
  if(prop==='gone'){
   x.rotation.z=-3*d;x.rotation.y=.394*(1-u)
   ban.scale.setScalar(.001+ease(d,.165,.494)+.114*pop(d,.497))
  }
  if(prop==='phone'){
   tel.g.position.set(-.639,1.743+.237*q.beat,.487)
   tel.g.rotation.set(-.151,.837-.924*u,.087)
  }
  if(prop==='vanish'){
   zoom.g.position.set(0,2.169,0);zoom.g.rotation.set(-.139,.729-1.311*u,-.117)
   zoom.g.scale.setScalar(2.363*(1-.999*ease(d,.761,1.247)))
   ban2.scale.setScalar(.001+ease(d,.368,.69))
  }
  if(prop==='car'){
   const move=ease(d,0,2.13)
   car.position.x=-2.979+5.937*move;car.position.y=.266+.008*Math.sin(t*27)
   tyres.forEach(y=>y.rotation.z=-car.position.x/.302)
  }
  if(prop==='gears'){a.rotation.z=-1.677*d;b.rotation.z=paired(a,b,15,11);c.rotation.z=paired(b,c,11,7)}
  if(prop==='factory'){
   top.rotation.z=-1.452*d;little.rotation.z=paired(top,little,14,9)
   rollers.forEach(x=>x.rotation.z=-9.144*d)
   const phase=d*1.43
   devices.forEach((o,j)=>{o.position.set((j-2)*1.103+(phase%5-2)*1.103,.776,.338);o.rotation.y=-.17;o.scale.setScalar(1.268)})
   press.position.y=3.025-.39*Math.cos(phase*tau)
  }
  if(prop==='wheel'){modern.rotation.z=-2.673*d;modern.rotation.y=-.482+u*.857}
  if(prop==='earth'){
   base.rotation.z=-d*2.57
   const grow=ease(d,.037,.794)
   globe.position.y=1.748+.938*grow;globe.scale.setScalar(.035+.956*grow+.072*pop(d,.82))
   turn(d);shine(ease(d,.523,1.342),0,2.71,.013,1.551)
  }
 }
}
function act(q,cam,t){
 if(q.j===2){q.left=hand(-.732,.143+.237*q.beat,.314,-.699,-.104,.162);q.look=-.83*(1-q.u);q.turn=-.191*(1-q.u)}
 if(q.j===5){q.look=-.9+1.8*q.u;q.lookY=.774;q.turn=.4*q.look;q.nod=.201;cam.at[1]=1.74}
 if(q.j===6){cam.eye[0]=1.92-3.694*q.u;cam.roll=.067*Math.sin(q.age);cam.eye[2]+=.351}
 if(q.j===7){cam.eye[0]=-.812+1.493*q.u;cam.eye[1]=1.878+.491*q.u;cam.eye[2]+=.236}
 if(q.j===9){cam.eye[1]=1.878;cam.eye[2]+=.227;cam.at[1]=2.217}
}
export const {home,direct}=episode(shots,setup,act)
