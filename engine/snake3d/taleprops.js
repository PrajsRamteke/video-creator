import {T,mesh,group,mat,box,egg,ring,cyl,pi,tau,cream,ink,red,mix,yellow,label,canvas} from './tales.js'
import {rand,lit} from './kit.js'
export function skyline(g,ruins=false){
 const blocks=[]
 for(let j=0;j<2;j++)for(let i=-7;i<=7;i++){
  const h=.837+rand()*3.9,p=group(g,i*.911+.31*j,-.112,-2.73+j*1.135)
  box(p,j?'#30325a':'#343d78',0,h/2,0,.892,h,.686,.032)
  if(i%2)box(p,'#27375a',0,h+.193,0,.034,.395,.043)
  for(let k=0;k<Math.floor((h-.202)/.273);k++)for(let n=-1;n<=1;n++){
   if(rand()<.33)continue
   box(p,lit(rand()>.52?'#ffdc79':'#64cfff'),n*.218,.243+k*.271,.353,.117,.149,.021)
  }
  blocks.push([p,h,rand()-.5])
 }
 box(g,'#171839',0,-.078,0,27,.153,10)
 for(let i=-5;i<=5;i++)box(g,cream,i*.892,.012,1.121,.602,.019,.057)
 const stars=[]
 for(let j=0;j<71;j++){
  const x=rand()*14-7,y=.481+rand()*7
  stars.push(egg(g,lit('#ffffdd'),x,y,-3.236,.022,.022,.017))
 }
 return (t,decay=0)=>{
  blocks.forEach(([p,h,r])=>{p.rotation.z=r*decay*1.687;p.position.y=-.112-h*decay*(.592+.535*r)})
  stars.forEach((p,j)=>p.scale.setScalar(.01+.016*Math.abs(Math.sin(2*t+j))))
 }
}
export function world(p,r=1){
 const g=group(p)
 const map=canvas(2048,1024,c=>{
  c.scale(2048/360,1024/180);c.translate(180,90);c.scale(1,-1)
  c.fillStyle='#1460d1';c.fillRect(-180,-90,360,180)
  const land=[
  [[-168,65],[-150,72],[-125,69],[-93,72],[-76,60],[-59,53],[-75,41],[-80,24],[-89,29],[-86,15],[-78,9],[-85,8],[-98,17],[-115,25],[-126,48],[-141,59],[-158,57]],
  [[-81,8],[-65,11],[-50,2],[-34,-7],[-47,-21],[-53,-32],[-68,-55],[-74,-43],[-71,-18],[-81,-5]],
  [[-17,14],[-10,33],[9,37],[31,31],[39,12],[52,11],[42,0],[35,-23],[19,-35],[11,-20],[9,2],[-7,4]],
  [[-10,36],[-9,44],[2,50],[16,56],[7,63],[24,72],[43,67],[59,71],[76,74],[100,78],[125,72],[164,69],[178,63],[149,55],[143,45],[127,40],[121,27],[106,17],[109,7],[103,2],[96,18],[86,20],[77,7],[69,22],[56,25],[48,18],[44,13],[37,28],[27,38],[13,45],[19,36],[8,43],[0,39]],
  [[112,-21],[134,-12],[143,-16],[152,-27],[143,-39],[130,-32],[115,-34]], [[-55,59],[-72,78],[-42,83],[-21,77],[-38,65]],
  [[-180,-76],[-62,-71],[-11,-75],[120,-68],[180,-76],[180,-90],[-180,-90]]]
  land.forEach((pts,j)=>{
   c.fillStyle=j===6?'#d6f4ff':'#39c683';c.beginPath()
   pts.forEach(([x,y])=>c.lineTo(x,y));c.closePath();c.fill()
  })
  c.fillStyle='#40c883'
  for(let [x,y,a] of [[-4,54,3],[47,-19,3],[141,39,3],[121,13,2],[116,-2,4],[134,-5,4],[171,-43,2]]){c.beginPath();c.ellipse(x,y,a,a*1.67,-.22,0,tau);c.fill()}
 })
 const ball=mesh(g,new T.SphereGeometry(r,96,64),mat('white',{map,roughness:.85}))
 const clouds=group(g)
 for(let j=0;j<34;j++){
  const a=j*2.4,h=(rand()-.5)*1.713
  const curl=group(clouds);curl.rotation.set(h,a,.11,'YXZ')
  egg(curl,mat('#ffffff',{transparent:true,opacity:.77}),0,0,r*1.001,r*.11,r*.031,r*.019)
 }
 const halo=ring(g,lit('#67d8ff'),0,0,-.025,r*1.007,r*.025)
 return (t,extra=0)=>{ball.rotation.y=-.68+t*.386;clouds.rotation.y=.47*t;halo.scale.setScalar(1+extra)}
}
