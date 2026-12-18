import {T,group,box,egg,label,ink,cream,gold,lit,plant,dial,human,skin,neutral,L,R,place,pop,ease} from './keepsakes.js'
export * from './keepsakes.js'
export const cast={}, navy='#12344a',mint='#00a397',oak='#aa5536',coral='#ed5150'
export function sign(g,x,y,z,w,h,s,c=navy,f=cream){
 box(g,c,x,y,z,w,h,.06,.026)
 label(g,s,x,y,z+.034,w*.94,h*.92,f,null)
}
export function touch(p,s,x,y,z=.5,mode='fist',rot=0){
 const [X,Y,Z]=p.xyz,k=p.size
 p[s<0?'left':'right']=(s<0?L:R)((x-X)/k-p.lean,(y-Y)/k-1.46-p.bob,(z-Z)/k,mode,rot)
}
export function stage(rows,style,roles,build){
 function direct(t){
  const j=rows.findLastIndex(r=>r[0]<=t),[b,x,y,d,h=0,z=0]=rows[j],a=t-b,u=ease(a,0,(rows[j+1]?.[0]??b+2.5)-b)
  return {day:true,props:{j,a,u},cam:{eye:[x+d*(h+.11*(u-.5)),y+d*(j%2?.09:-.035),z+d*(1-.085*u)],at:[x,y,z],fov:39,aperture:86}}
 }
 function home(scene){
  scene.background=new T.Color('#ffdfae')
  scene.add(new T.HemisphereLight(0xfff4dc,0xffa975,.78))
  const key=new T.DirectionalLight(0xffebcb,1.63);key.position.set(-4,8,4);scene.add(key)
  const actors=[style,...roles.map(s=>typeof s==='string'?skin(s):s)].map(s=>human(scene,s))
  const props=[],prop=()=>{const o=group(scene);props.push(o);return o}
  const run=build(scene,prop)
  return (_,t,q)=>{
   props.forEach(o=>o.visible=false)
   const poses=[]
   function actor(i,x,look,smile=.3,k=1,z=0,y=0){
    const w=t*3.7+i*2
    return poses[i]={...neutral(x,y,z,k),shadow:true,look,turn:.36*look,smile,tilt:.057*Math.sin(w*.67)-.09*look,bob:.031*Math.sin(w),lean:.046*Math.sin(w*.7),blink:pop((t+i*.47)%2.47,.83,.058),nod:.042*Math.cos(w),brow:-.38*smile}
   }
   function show(o,...args){o.visible=true;return place(o,...args)}
   run({...q,t,actor,show,v:ease(q.a,.1,1.08)})
   actors.forEach((draw,i)=>draw(poses[i]))
  }
 }
 return {direct,home}
}
export function room(g,night=false){
 box(g,night?'#344057':'#c48a5e',0,-.1,0,26,.2,21)
 for(let i=-9;i<=9;i++)box(g,oak,i,0,0,.012,.005,19)
 box(g,lit(night?'#243269':'#96daed'),0,4,-10,35,19,.2)
 for(let i=-10;i<=10;i++){
  const h=2+2*Math.sin(47*i)
  box(g,night?'#23314a':'#83aaba',i,h-3,-7,1,6,1)
  for(let j=0;j<6;j++)box(g,night?lit('#ffc673'):'#cce8e6',i,h-.32-j*.63,-6.48,.68,.24,.02)
 }
 for(let i=-5;i<=5;i++)box(g,navy,i*1.67,3,-4,.094,7,.14)
 for(let y of [.63,4.6,5.7])box(g,navy,0,y,-4,19,.13,.2)
 box(g,night?navy:'#126761',0,.36,-3.9,20,.72,.26)
 for(let s of [-1,1]){
  plant(g,2.39*s,0,-1.35,1.42)
  box(g,ink,s*1.94,5.35,-2,.028,3,.028)
  egg(g,lit('#ffda86'),s*1.94,3.85,-2,.266,.24,.266)
  egg(g,oak,s*1.94,3.98,-2,.36,.24,.36)
 }
}
export function desk(g){
 box(g,oak,0,1.04,1.28,5,.16,1.27,.05)
 for(let s of [-1,1])box(g,navy,s*1.86,.52,1.25,.14,1,.89)
 box(g,navy,0,1.17,1.13,1.54,.08,.87,.035)
 box(g,'#405979',0,1.625,1.55,1.55,.95,.08,.039)
 egg(g,lit(cream),0,1.64,1.6,.105,.105,.018)
 plant(g,-1.62,1.12,1.35,.5)
}
export function type(p,t){
 p.lookY=.76;p.nod=.14+.048*Math.sin(t*6)
 for(let s of [-1,1])touch(p,s,.39*s,1.32+.066*Math.sin(t*17+s),.89)
}
