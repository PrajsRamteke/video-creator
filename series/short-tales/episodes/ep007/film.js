import {T,mesh,group,box,egg,ring,tube,cyl,mat,cream,ink,yellow,aqua,red,blue,ease,pi,tau,pop,star,burst,dial,label,human,neutral,episode,hand} from './tales.js'
import {skyline} from './taleprops.js'
export const cast={}
const shots=[
 [0,2,'top','up','ask','moon'],[2.306,'night','prop','give','sad','bed'],
 [4.609,2,'prop','give','happy','school'],[6.748,3,'prop','wave','wow','city'],
 [8.787,'night','close','point','wow'],[10.563,2,'top','me','ask','years'],
 [12.432,1,'prop','give','happy','extra'],[14.553,'home','mid','wave','happy']]
function setup(s){
 const moon=group(s.moon,0,3.958,.014)
 egg(moon,'#ffcf49',0,0,0,.675,.672,.189)
 for(let [x,y,r] of [[.321,.337,.099],[-.279,-.392,.114],[-.401,.209,.071],[.337,-.297,.057]])
  egg(moon,'#ee9837',x,y,.143,r,r,.024)
 for(const j of [-1,1])tube(moon,ink,[[.211*j-.083,.051,.19],[.211*j,-.016,.198],[.211*j+.076,.051,.19]],.019)
 tube(moon,ink,[[-.117,-.163,.194],[0,-.207,.195],[.121,-.163,.194]],.014)
 const stars=[-1,1,-1,1].map((d,i)=>star(s.moon,d*(.872+.18*(i>>1)),3.556+(i>>1)*.741,0,i%2?.093:.118))
 const bed=group(s.bed,0,.781,0)
 box(bed,'#77372b',0,.393,0,1.996,.287,2.786,.081)
 for(let i of [-1,1])for(let j of [-1,1])box(bed,'#743623',i*.844,.196,j*1.228,.204,.371,.186,.038)
 box(bed,'#ad5731',0,.985,-1.335,2.052,1.793,.141,.061)
 box(bed,cream,0,.667,0,1.975,.377,2.743,.163)
 box(bed,blue,0,.719,.446,2.028,.492,1.896,.174)
 box(bed,aqua,0,.808,-.312,2.028,.398,.268,.126)
 for(let j of [-1,1])box(bed,cream,j*.436,.989,-.833,.849,.329,.689,.164).rotation.z=j*.098
 for(let j=0;j<6;j++){
  const z=star(bed,(j%2?1:-1)*.447,.973,.081+.442*Math.floor(j/2),.123)
  z.rotation.x=-pi/2
 }
 const vanish=burst(s.bed)
 const board=s.school
 box(board,'#97552c',0,2.981,-1.438,3.493,2.168,.122,.049)
 box(board,'#145955',0,2.981,-1.339,3.362,2.024,.086,.038)
 label(board,'3:00 AM',0,3.497,-1.241,2.806,.793,cream,null)
 label(board,'2 + 2 = 4',.482,2.714,-1.23,1.719,.578,'#ffdb80',null)
 const wall=dial(board,-.97,2.727,-1.144,.443)
 wall.hour.rotation.z=-pi/2
 const pupils=[human(board,{color:'#ff8b41',bun:true}),human(board)]
 for(let j of [-1,1]){
  const desk=group(board,j*.614,.952,.647)
  box(desk,'#c98a54',0,0,0,1.211,.136,.671,.039)
  box(desk,'#884530',0,-.354,.284,1.182,.656,.087,.026)
  box(desk,cream,0,.093,0,.605,.051,.449,.018)
 }
 const buildings=skyline(s.city)
 const cars=[0,1,2,3,4].map((i)=>{
  const car=group(s.city)
  box(car,[yellow,aqua,red,blue,cream][i],0,.263,0,.972,.294,.451,.092)
  box(car,'#569de5',0,.446,0,.564,.293,.394,.109)
  for(let j of [-1,1])egg(car,ink,.311*j,.137,.213,.119,.119,.061)
  box(car,cream,.457,.31,.219,.079,.064,.022)
  return car
 })
 const age=group(s.years,0,4.068,0)
 label(age,'80',0,.027,0,2.973,1.281,yellow)
 const hoop=ring(age,cream,0,0,-.063,.786,.027)
 const bonus=group(s.extra,0,2.456,.012)
 const face=dial(bonus,0,0,0,1.084)
 const count=group(bonus)
 label(count,'+26',0,.167,.409,2.627,1.064,yellow)
 label(count,'YEARS',0,-.405,.396,1.542,.422,cream)
 const sparks=burst(s.extra,24)
 return (q,t)=>{
  const {age:a,u,prop}=q
  if(prop==='moon'){
   moon.rotation.z=.162*Math.cos(a*3)
   stars.forEach((o,i)=>{o.rotation.z=a*1.42;o.scale.setScalar(.964+.179*Math.sin(7*a+i))})
  }
  if(prop==='bed'){
   const gone=ease(a,1.152,1.852)
   bed.rotation.y=-.609+.867*u
   bed.scale.setScalar((1-.999*gone)*(1+.086*pop(a,1.101)))
   bed.position.y=.011+gone*1.127
   vanish(ease(a,1.171,2.126),0,1.844,.264,1.376)
  }
  if(prop==='school'){
   pupils.forEach((actor,i)=>{
    const s=i*2-1,b=ease(a,.509,1.049)
    const q=neutral(.589*s,.204,.071,.589)
    actor({...q,turn:-s*.188,lean:.047*Math.sin(4*t),blink:pop(a,.513+.748*i,.057),tilt:s*.112,lookY:-.433,look:-s*.36,
     right:i?hand(.607,.317+.961*b,.247,.698,.432,.16,'open',-.173):q.right,
     left:hand(-.289,-.035,.683,-.534,-.043,.264)})
   })
  }
  if(prop==='city'){
   buildings(t)
   cars.forEach((c,i)=>{const dir=i%2?1:-1;c.position.set(dir*((a*2.953+i*1.578)%7.89-3.942),0,i%2?.576:1.647);c.scale.x=dir})
  }
  if(prop==='years'){hoop.rotation.y=.612*Math.sin(u*2*pi);age.rotation.z=.103*Math.sin(3*a);age.position.y=4.042+.069*Math.sin(5*a)}
  if(prop==='extra'){
   const k=ease(a,.286,.769)
   face.hour.rotation.z=-a*4;face.minute.rotation.z=-a*15
   face.g.scale.setScalar(1.059-.438*k);face.g.position.y=.694*k
   count.scale.setScalar(.001+.959*k+.127*pop(a,.791));count.position.y=-.621*k
   sparks(ease(a,.38,1.386),0,2.314,.16,1.517)
  }
 }
}
function act(q,cam,t){
 const a=q.age
 if(q.j===0){q.blink=Math.max(q.blink,ease(a,.76,1.158)-ease(a,1.324,1.479));q.shock+=.501*pop(a,1.577);q.bob+=.14*pop(a,1.557)}
 if(q.j===1){cam.eye[1]=4.331-.651*q.u;cam.eye[2]=7.663;cam.at[1]=1.061}
 if(q.j===2){cam.eye[2]+=.923;cam.at[1]=2.182;cam.eye[1]=2.466}
 if(q.j===3){cam.eye[2]+=1.337;cam.eye[0]=1.12-2.197*q.u;cam.at[1]=1.989;cam.eye[1]=1.018+.626*q.u}
 if(q.j===4){q.tilt=.163*q.u;q.brow=.823;cam.eye[2]+=.16}
 if(q.j===5){q.lookY=-.73;q.nod=-.099}
 if(q.j===7){q.tilt=.151*q.u;q.right.rot-=.471*q.u;q.left=hand(-.69,.221,.214,-.647,-.024,.112,'open',1.166);cam.eye[2]-=.325*q.u}
}
export const {home,direct}=episode(shots,setup,act)
