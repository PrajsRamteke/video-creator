import * as T from 'three'
import {home as village} from './courtyard.js'
import {group,egg,mat,box,mesh,cyl,ring,tube,canvas,pi,tau,cloth,ease,mix,V} from './kit.js'

const wine='#ad1237',ivory='#fff4d5',indigo='#252549',brass='#ffa934'
function cap(g){
 const c=group(g,0,.454,-.024)
 c.rotation.set(-.08,-.26,.058)
 egg(c,indigo,0,.028,0,.738,.329,.57)
 egg(c,wine,0,-.022,.444,.682,.049,.462)
 egg(c,'#fa4840',0,.34,0,.067,.049,.062)
 for(const s of [-1,1])tube(c,'#4e4a78',[[0,.352,.005],[.196*s,.295,.27],[.341*s,.191,.41],[.413*s,.013,.474]],.009)
 const emblem=group(c,0,.14,.535)
 emblem.rotation.x=-.377
 egg(emblem,brass,0,0,0,.119,.112,.028)
 for(const x of [-1,1])box(emblem,indigo,x*.033,0,.03,.036,.137,.016,.006).rotation.z=-x*.559
}
function dateMap(month,day,color){
 return canvas(440,480,c=>{
  c.fillStyle='#fff9e5';c.fillRect(0,0,440,480)
  c.fillStyle=color;c.fillRect(0,0,440,156)
  c.fillStyle='white';c.textAlign='center';c.font='900 101px Arial';c.fillText(month,220,128)
  c.fillStyle='#212042';c.font='900 314px Arial';c.fillText(day,220,427)
 })
}
function page(g,map){
 box(g,'#fff3ce',0,0,0,.747,.816,.014,.006)
 mesh(g,new T.PlaneGeometry(.741,.809),mat('white',{map}),0,0,.008)
}
function jersey(g){
 egg(g,ivory,0,0,0,.459,.596,.403)
 for(const s of [-1,1]){
  egg(g,wine,s*.337,.185,.002,.159,.228,.211)
  tube(g,wine,[[s*.108,.395,.309],[s*.282,.306,.258],[s*.345,.125,.252]],.032)
 }
 ring(g,wine,0,.396,0,.341,.045).rotation.x=pi/2
 const badge=group(g,.006,-.02,.404)
 const map=canvas(256,256,c=>{c.fillStyle=wine;c.textAlign='center';c.font='900 211px Arial';c.fillText('7',128,204)})
 mesh(badge,new T.PlaneGeometry(.369,.411),mat('white',{map,alphaTest:.32}))
 const book=group(g)
 box(book,'#143a4a',0,0,-.045,.789,.862,.076,.036)
 page(book,dateMap('JAN','1','#04806f'))
 for(const s of [-1,1])ring(book,'#362539',s*.21,.413,.002,.061,.014).rotation.y=pi/2
 return q=>{
  book.visible=!!q.book
  if(!book.visible)return
  book.position.set(...q.right.end);book.position.y+=.226;book.position.z+=.179
  book.rotation.set(q.book[0],q.book[1],q.book[2],'YXZ')
 }
}
function shirt(g){
 const map=canvas(512,512,c=>{
  c.fillStyle='#16879a';c.fillRect(0,0,512,512)
  for(let i=0;i<512;i+=64){
   for(const [k,col,width] of [[0,'#1231548c',27],[32,'#9ee2d6',3],[37,'#ffe5ae',2]]){
    c.fillStyle=col;c.fillRect(i+k,0,width,512);c.fillRect(0,i+k,512,width)
   }
  }
 })
 const fabric=mat('white',{map})
 egg(g,fabric,0,0,0,.461,.603,.409)
 egg(g,indigo,0,.196,.339,.169,.24,.069)
 for(const s of [-1,1]){
  egg(g,fabric,s*.342,.171,0,.147,.183,.195)
  box(g,'#087183',s*.162,.294,.344,.169,.249,.068,.025).rotation.z=-s*.43
 }
 for(const y of [-.267,-.123,.014])egg(g,ivory,0,y,.419-.1*Math.abs(y),.022,.022,.022)
}
function curl(g){
 for(const [x,a,h] of [[-.23,.82,.143],[-.087,.52,.168],[.052,-.43,.115]])
  egg(g,'#244443',x,.604,.076,.086,h,.094).rotation.z=a
}
export const cast={
 cap:{skin:'#ffad31',accent:'#e96227',size:.958,hat:cap,costume:jersey},
 checks:{skin:'#87d563',accent:'#2d9b53',blush:'#c7dd51',size:1,hat:curl,costume:shirt,stubble:true}
}

function charpai(scene){
 const cot=group(scene,0,0,2.375)
 const map=canvas(1024,320,c=>{
  c.fillStyle='#8b4921';c.fillRect(0,0,1024,320)
  for(let i=0;i<128;i++)for(let j=0;j<40;j++){
   const x=i*8,y=j*8,k=(i+(j<20?j:39-j))%8
   c.fillStyle=k<4?(i%16<4?'#a73d24':'#edbc67'):(j%12<4?'#117a78':'#ffd790')
   c.fillRect(x,y,k<4?7:8,k<4?8:7)
  }
 })
 box(cot,mat('white',{map,bumpMap:map,bumpScale:.066}),0,.743,0,4.236,.079,1.183,.031)
 for(const s of [-1,1]){
  box(cot,'#894421',0,.692,s*.574,4.342,.139,.13,.053)
  box(cot,'#a55229',s*2.079,.692,0,.157,.142,1.309,.045)
  for(let i=0;i<62;i++)box(cot,i%13<4?'#15847e':'#fac374',.064*i-1.938,.702,s*.574,.047,.157,.158,.023)
  for(const v of [-1,1]){
   const leg=group(cot,s*2.095,0,v*.568)
   cyl(leg,'#994520',0,.447,0,.094,.075,.82)
   for(const y of [.139,.447,.843])egg(leg,'#b05827',0,y,0,.139,.101,.139)
   for(const y of [.251,.368,.566,.779])cyl(leg,'#ffb434',0,y,0,.107,.107,.036)
  }
 }
}
export function home(scene){
 const room=village(scene)
 charpai(scene)
 const leaf=group(scene)
 page(leaf,dateMap('DEC','31','#dc2532'))
 return (day,t,props)=>{
  room(day,t)
  const q=props.cap
  const anchor=V(...q.right.end).add(V(q.lean,1.48+q.bob,0)).add(V(0,0,.179)).multiplyScalar(cast.cap.size)
    .applyAxisAngle(V(0,1,0),q.yaw).add(V(...q.xyz))
  const [pitch,yaw,roll]=q.book
  const fly=Math.max(0,Math.min(1,(t-5.02)/.997)),u=1-(1-fly)**1.43
  const drop=ease(t,6.299,6.845),fall=Math.min(1,Math.max(0,(t-6.84)/.448))
  const b=props.checks
  const face=V(...b.xyz).add(V(b.lean-.083,2.341+b.bob,.761))
  leaf.position.lerpVectors(anchor,face,u)
  leaf.position.y+=Math.sin(pi*fly)*(.416+1.044*ease(fly,.225,.608))-drop*.808-fall*fall*1.671
  leaf.position.z+=.026+Math.sin(pi*fly)*.423+.102*drop+.486*fall
  leaf.position.x+=.116*Math.sin(pi*fly)+.187*drop+.261*fall
  leaf.rotation.set(mix(pitch,-.044,u)-.342*Math.sin(tau*fly)-fall*1.53,
   mix(q.yaw+yaw,-.105,u)+.174*fall,mix(roll,-.169,u)-.247*Math.sin(tau*fly)+drop*.242,'YXZ')
  if(fall===1){leaf.position.set(1.26,.015,3.981);leaf.rotation.x=-pi/2}
 }
}
