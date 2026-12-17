import {episode,human,group,box,egg,ring,mesh,T,mat,hand,cream,ink,aqua,red,yellow,neutral,ease,pop,star} from './tales.js'
export const cast={}
const shots=[
 [0,'home','mid','me','ask'],
 [1.773,0,'close','point','wow'],
 [3.785,'home','mid','think','ask'],
 [5.346,1,'pair','wave','happy','mirror'],
 [7.023,'home','prop','wave','happy','camera'],
 [8.523,0,'close','think','ask'],
 [11.276,'train','wide','shrug','happy','crowd'],
 [13.031,3,'mid','give','wow','angle'],
 [14.616,'home','close','me','sad']
]
function setup({mirror,camera,crowd,angle}){
 const frame=group(mirror,.843,1.823,0)
 box(frame,ink,0,0,-.232,1.824,3.754,.201,.099)
 box(frame,yellow,0,0,-.183,1.749,3.67,.173,.083)
 box(frame,'#c1f7ff',0,0,-.127,1.635,3.51,.111,.054)
 for(let i of [-1,1])box(frame,cream,i*.502,1.548,-.04,.377,.048,.034).rotation.z=.448
 const reflection=human(mirror)
 const cell=group(camera,0,2.246,0)
 box(cell,ink,0,0,-.122,1.796,3.216,.197,.097)
 box(cell,'#96dfe3',0,0,-.015,1.651,3.081,.034,.017)
 box(cell,ink,0,1.47,.036,.535,.104,.057,.026)
 for(const s of [-1,1])for(let i=0;i<3;i++)egg(cell,ink,s*.88,-.914+.173*i,.011,.113,.076,.115)
 for(let s of [-1,1])for(let k of [-1,1]){
  box(cell,cream,s*.71,k*.83+.19,.36,.029,.231,.026)
  box(cell,cream,s*.609,k*.94+.19,.36,.224,.029,.026)
 }
 ring(cell,cream,0,-1.241,.219,.159,.022)
 egg(cell,red,0,-1.241,.211,.132,.132,.027)
 const selfie=human(cell)
 const friends=[human(crowd,{skin:'#c77f56',hair:'#482136',bun:true,color:'#fe7981'}),human(crowd,{skin:'#ffd294',hair:'#683831',color:'#ffb42b'})]
 const arc=ring(angle,'#ffde64',0,2.694,-.146,1.322,.031)
 arc.scale.y=.452
 const iris=group(angle)
 egg(iris,cream,0,0,0,.317,.226,.119)
 egg(iris,ink,0,0,.115,.121,.154,.053);egg(iris,cream,-.041,.046,.166,.036,.046,.018)
 const flash=box(camera,new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0}),0,2,1.172,6,8,.01)
 return q=>{
  const {age:a,u}=q
  if(q.prop==='mirror')reflection({...q,xyz:[.843,.176,.091],size:.791,flip:true,shadow:false})
  if(q.prop==='camera'){
   cell.rotation.set(.042,.238-.467*u,-.097+.171*u)
   const snap=pop(a,.868,.062)
   selfie({...q,xyz:[0,-1.01,.142],size:.609,flip:true,look:0,blink:snap,tilt:-.19+.29*u,shadow:false})
   flash.material.opacity=snap*.463
  }
  if(q.prop==='crowd')friends.forEach((pose,j)=>{
   const s=j*2-1
   pose({...neutral(s*(1.34-.112*ease(a,0,.553)),-.021,-.571,.789+.041*j),turn:-s*.344,look:-s*.923,lookY:-.421,blink:pop(a,.416+.477*j,.066),tilt:-s*.136,lean:-s*.088*u,nod:.144*pop(a,.71+.39*j)})
  })
  const r=a*2.647
  iris.position.set(1.254*Math.cos(r),2.723+.55*Math.sin(r),-.263+.27*Math.sin(r));arc.rotation.z=.207*Math.sin(r)
 }
}
function act(q,cam,t){
 const a=q.age
 if(q.j===1){q.brow=.8;q.look=.323-.643*q.u;cam.roll=-.029*pop(a,.43,.19)}
 if(q.j===2){q.right=hand(.628,.367,.378,.687,.124,.16,'open',-.253);q.lookY=-.42*q.u}
 if(q.j===3){q.xyz[0]=-.91;q.size=.81;q.yaw=.153;q.look=.873;q.tilt=.171*Math.sin(a*4);q.turn=.322}
 if(q.j===4)cam.eye[2]+=.279
 if(q.j===5){
  const eye=ease(a,.079,.418)-ease(a,1.059,1.491)
  q.right=hand(.578-.081*eye,.217+.542*eye,.394,.663,.148,.133,'point',.227*eye)
  q.left=hand(-.599+.091*eye,.148+.596*eye,.41,-.671,.137,.12,'point',-.297*eye)
  q.shock=.254+.178*q.u;q.look=.772*Math.sin(5.22*a);q.tilt=-.108+.301*q.u
  cam.eye[2]+=.156*q.u
 }
 if(q.j===6){q.look=.764*Math.sin(a*4.37);q.turn=.34*q.look;cam.at[1]=1.806;cam.eye[2]+=.536}
 if(q.j===7){q.look=.936*Math.cos(a*2.647);q.turn=.461*q.look;q.lookY=-.616*Math.sin(a*2.647);cam.eye[0]=1.847-3.694*q.u;cam.eye[2]+=.544}
 if(q.j===8){q.smile=-.433+1.318*ease(a,1.31,2.045);q.lookY=.798*(1-ease(a,.344,.822));q.tilt=.14*q.u}
}
export const {home,direct}=episode(shots,setup,act)
