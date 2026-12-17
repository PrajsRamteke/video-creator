// Shared courtyard wall for the two friends. The seat top is at y=.79.
import * as T from 'three'
import {home as courtyard} from './courtyard.js'
import {group,box,tube,egg,mesh,mat,rand,pi,tau,clamp,ease} from './kit.js'
export {cast} from './friends.js'

export function lane(scene){
 const set=courtyard(scene)
 const tree=group(scene,-2.27,0,-.19)
 const bark='#794126'
 tube(tree,bark,[[0,0,0],[.18,1.45,0],[.09,2.36,0],[-.39,3.94,-.11],[-.26,5.46,-.13]],v=>.46-.29*v)
 tube(tree,bark,[[.075,2.11,0],[.345,3.1,-.08],[1.376,3.86,-.11],[3.087,4.39,-.17]],v=>.272-.182*v)
 for(let i=0;i<6;i++){
  const a=i*2.399
  tube(tree,bark,[[.04,.83,0],[.33*Math.sin(a),.211,.32*Math.cos(a)],[.85*Math.sin(a),.014,.87*Math.cos(a)]],v=>.173-.15*v,10,9)
 }
 for(let i=0;i<48;i++){
  const x=rand()*6.74-2.1
  egg(tree,['#398e48','#39702c','#659c38','#70ad40'][i%4],x,4.9+rand()*1.17+.14*Math.cos(x*3),rand()*2.9-1.72,.64+rand()*.64,.61+rand()*.38,.62+rand()*.55)
 }
 const vine=group(scene,0,0,.134)
 for(let j=0;j<13;j++){
  const a=j*.409-2.35,y=4.15+Math.sin(j*2.52)*.24
  const leaf=group(vine,a,y,.28*Math.sin(j))
  for(let i=-2;i<=2;i++){
   egg(leaf,i%2?'#62972e':'#458a3c',i*.118,-.103+.042*Math.abs(i),.049*i,.077,.237,.075).rotation.z=i*.46
  }
  if(j%3===0)egg(leaf,'#ffb324',-.046,-.227,.081,.114,.168,.11).rotation.z=.24
 }
 // Low brick ledge with one continuous stone cap.
 box(scene,'#e1a478',0,.337,2.159,6.35,.668,1.125,.021)
 for(let i=-5;i<=5;i++)for(let j=0;j<3;j++){
  box(scene,['#b34829','#bc552c','#ca6633','#bf4c26'][(i+7+j)%4],.609*i+(j%2)*.305,.113+.219*j,2.626,.596,.207,.233,.016)
 }
 box(scene,'#ffe0a2',0,.711,2.16,6.96,.159,1.257,.039)
 for(let side of [-1,1])for(let i=0;i<22;i++){
  const x=side*(1.39+rand()*2.3),y=.39+rand()*.86,z=.45+rand()*.84
  egg(scene,['#578b25','#6caa34','#518939'][i%3],x,y,z,.41,.46,.36)
  if(i%2)continue
  for(let k=0;k<5;k++)egg(scene,i%4?'#ff8032':'#ffccd6',x+.091*Math.sin(k*tau/5),y+.286+.091*Math.cos(k*tau/5),z+.312,.077,.086,.049)
  egg(scene,'#ffcb26',x,y+.286,z+.359,.065,.063,.051)
 }
 const bird=group(scene,-.28,3.591,.016)
 egg(bird,'#087990',0,0,0,.152,.183,.157)
 egg(bird,'#ffdc9a',0,-.065,.092,.117,.104,.091)
 egg(bird,'#1e94a7',0,.115,.045,.163,.141,.137)
 for(const s of [-1,1]){
  egg(bird,'#173143',.069*s,.138,.164,.024,.026,.022)
  egg(bird,'#00556d',s*.147,-.017,-.013,.057,.134,.099).rotation.x=.52
  tube(bird,'#ba6411',[[.057*s,-.13,0],[.058*s,-.25,0],[.058*s,-.253,.08]],.017,9,8)
 }
 egg(bird,'#ff9213',0,.082,.177,.049,.037,.073)
 bird.position.set(-1.073,3.997,-.237)
 return (day,t)=>{
  set(day,t)
  vine.rotation.z=.007*Math.sin(2*t)
  bird.rotation.y=.49*Math.sin(t*1.46)
  bird.rotation.z=.164*Math.sin(t*3.4)
 }
}

export function cues(t,talk){
 const e=(a,b)=>ease(t,a,b),hold=(a,b,c,d)=>e(a,b)-e(c,d)
 const p=(a,w=.088)=>Math.exp(-(((t-a)/w)**2))
 const beat=(...ts)=>ts.reduce((s,a)=>s+p(a),0)
 const blink=(...ts)=>clamp(ts.reduce((s,a)=>s+p(a,.052),0))
 const say=(id,...ts)=>clamp(1.15*talk(id,t)*(1-.932*Math.max(...ts.map(a=>p(a,.038)))))
 return {e,hold,p,beat,blink,say}
}
export const arm=(end,elbow,mode='fist',angle=0)=>({end,elbow,mode,angle})
export function two(u,z=0,high=0){
 return {eye:[-.358+.693*u,2.621-.433*u,11.285-.326*u+z],at:[0,1.821+.089*u+high,2.615],fov:46.71,focus:[0,2.32,2.876],aperture:83}
}
export function single(side,u,zoom=0,up=0){
 return {eye:[side*(.141-.588*u),2.42-.384*u,8.446-.285*u-.459*zoom],at:[side*(.986-.048*u),1.878+.181*u+.225*zoom+up,2.643],fov:38.95-1.87*zoom,focus:[side*.859,2.41,3.095],aperture:143}
}
