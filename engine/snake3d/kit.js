import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
export const V=(x,y,z)=>new T.Vector3(x,y,z), pi=Math.PI,tau=pi*2
export const clamp=x=>Math.min(1,Math.max(0,x))
export function ease(x,a,b){let t=clamp((x-a)/(b-a));return t*t*(3-2*t)}
export const mix=(a,b,t)=>a+(b-a)*t
let seed=7901
export function rand(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
export function add(p,o,x=0,y=0,z=0){p.add(o);o.position.set(x,y,z);return o}
export const group=(...a)=>{let [p,...pos]=a;return add(p,new T.Group(),...pos)}
export const mat=(color,opts={})=>new T.MeshStandardMaterial({color,...opts})
export const lit=color=>new T.MeshBasicMaterial({color})
const mats=new Map()
export function mesh(p,g,m,...pos){
 if(!m?.isMaterial){if(!mats.has(m))mats.set(m,mat(m));m=mats.get(m)}
 const o=add(p,new T.Mesh(g,m),...pos)
 o.castShadow=!m.transparent&&!m.isMeshBasicMaterial;o.receiveShadow=true
 return o
}
const ball=new T.SphereGeometry(1,48,32)
export function egg(p,m,x,y,z,w,h,d){const o=mesh(p,ball,m,x,y,z);o.scale.set(w,h,d);return o}
export function box(p,m,x,y,z,w,h,d,r=0){
 return mesh(p,r?new RoundedBoxGeometry(w,h,d,3,r):new T.BoxGeometry(w,h,d),m,x,y,z)
}
export const cyl=(p,m,x,y,z,a,b,h)=>mesh(p,new T.CylinderGeometry(a,b,h,56),m,x,y,z)
export function ring(p,m,x,y,z,r,b){return mesh(p,new T.TorusGeometry(r,b,14,72),m,x,y,z)}
export function canvas(w,h,paint,raw=false){
 const cv=document.createElement('canvas');cv.width=w;cv.height=h
 const c=cv.getContext('2d');paint(c,w,h)
 const t=new T.CanvasTexture(cv);if(!raw)t.colorSpace=T.SRGBColorSpace
 t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t
}
export function surface(p,m,n,k,fn){
 const g=new T.PlaneGeometry(1,1,n,k)
 const o=mesh(p,g,m)
 o.update=fun=>{
  const a=g.attributes.position
  for(let j=0,i=0;j<=k;j++)for(let l=0;l<=n;l++,i++){
   const pt=fun(l/n,1-j/k);a.setXYZ(i,pt.x,pt.y,pt.z)
  }
  a.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere()
 }
 if(fn)o.update(fn)
 return o
}
// Parallel transport keeps the belly and patterned skin aligned as the neck bends.
export function tube(p,m,points,r,n=32,k=18,axis=[0,0,1]){
 const o=surface(p,m,k,n)
 o.bend=(pts,rad=r)=>{
  const path=new T.CatmullRomCurve3(pts.map(v=>V(...v)))
  let z=V(...axis),x,pos,rr
  o.update((u,v)=>{
   if(!u){
    const tangent=path.getTangent(v)
    if(Math.abs(z.dot(tangent))>.99999)z=V(1,0,0)
    x=tangent.clone().cross(z).normalize()
    z=x.clone().cross(tangent).normalize()
    pos=path.getPoint(v);rr=typeof rad==='function'?rad(v):rad
   }
   return pos.clone().addScaledVector(x,Math.sin((u-.5)*tau)*rr).addScaledVector(z,Math.cos((u-.5)*tau)*rr)
  })
 }
 o.bend(points)
 return o
}
export function cloth(color,alt,checks=false){
 const map=canvas(512,512,(c,w)=>{
  c.fillStyle=color;c.fillRect(0,0,w,w)
  if(alt)for(let i of [10,25,44,459,478,493]){
   c.fillStyle=alt;c.fillRect(0,i,w,i===25||i===478?10:4)
   if(checks)c.fillRect(i,0,6,w)
  }
  for(let j=0;j<w;j+=3){c.fillStyle='rgba(255,242,198,.15)';c.fillRect(0,j,w,1);c.fillStyle='rgba(38,0,12,.16)';c.fillRect(j,0,1,w)}
 })
 return mat(0xffffff,{map,bumpMap:map,bumpScale:.18,roughness:.88})
}
export function skin(base,accent,belly,part){
 const n=1024
 // Staggered shields, individually tinted, with a raised crown and darker edges.
 const data=Array.from({length:2400},()=>rand())
 function draw(c,w,h,raw){
  c.fillStyle=raw?'#363636':new T.Color(base).multiplyScalar(.68).getStyle();c.fillRect(0,0,w,h)
  const nx=part==='head'?54:part==='arm'?14:32, ny=part==='head'?15:part==='arm'?24:part==='coil'?92:32
  const dx=w/nx,dy=h/ny
  c.save();c.scale(dx,dy)
  for(let j=-1;j<=ny;j++)for(let i=-1;i<=nx;i++){
   let x=i+(j%2?.5:0),y=j+.5,side=Math.abs(x/nx-.5),rnd=data[((j+1)*nx+i+1)%2400]
   const stripe=part==='head'?(side>.19&&side<.33&&y>5&&y<9+3*Math.sin(side*15))||(Math.abs(x-nx/2)+Math.abs(y-4)*.95<3.2):
    part!=='arm'&&side>.18+.075*Math.cos(j*.92)&&j%7<4
   const color=new T.Color(stripe?accent:base).multiplyScalar(.85+rnd*.26)
   c.beginPath();c.moveTo(x-.5,y-.18);c.quadraticCurveTo(x-.5,y-.53,x,y-.61);c.quadraticCurveTo(x+.5,y-.53,x+.5,y-.18);c.lineTo(x+.49,y+.24);c.quadraticCurveTo(x,y+.91,x-.49,y+.24);c.closePath()
   const g=c.createRadialGradient(x,y-.06,.06,x,y,.68)
   g.addColorStop(0,raw?'#eaeaea':color.getStyle());g.addColorStop(.65,raw?'#cacaca':color.multiplyScalar(.96).getStyle());g.addColorStop(1,raw?'#575757':color.multiplyScalar(.53).getStyle())
   c.fillStyle=g;c.fill()
  }
  c.restore()
  if(part==='neck'||part==='coil'){
   const w1=.294*w
   for(let j=0;j<ny*.66;j++){
    const ht=h/Math.floor(ny*.66)
    c.fillStyle=raw?'#797979':'#ac6d39';c.fillRect((w-w1)/2,j*ht,w1,ht)
    c.beginPath();c.roundRect((w-w1)/2,j*ht,w1,ht*.98,ht*.36)
    const g=c.createLinearGradient(0,j*ht,0,j*ht+ht)
    g.addColorStop(0,raw?'#777777':'#ce9158');g.addColorStop(.2,raw?'#cccccc':belly);g.addColorStop(.8,raw?'#dddddd':belly);g.addColorStop(1,raw?'#777777':'#da9b60')
    c.fillStyle=g;c.fill()
   }
  }
  if(part==='head'){
   const g=c.createLinearGradient(0,h*.78,0,h)
   g.addColorStop(0,'transparent');g.addColorStop(1,raw?'#aaa':belly);c.fillStyle=g;c.fillRect(0,h*.78,w,h*.22)
  }
 }
 const map=canvas(n,n,(...a)=>draw(...a,false)),bumpMap=canvas(n,n,(...a)=>draw(...a,true),true)
 return mat(0xffffff,{map,bumpMap,bumpScale:part==='head'?1.6:.77,roughness:.41})
}
