import * as T from 'three'
import {add,V,group,egg,box,mesh,mat,lit,cyl,ring,tube,canvas,pi,tau,rand,cloth} from './kit.js'
const navy='#173565',wood='#9f502d',oak='#df9151',iron='#244054',ink='#281828',white='#fff4d8'
function uniform(g,teacher=false){
 const col=teacher?'#67313a':'#87cbfa'
 egg(g,col,0,0,0,.467,.611,.408)
 for(const s of [-1,1]){
  egg(g,teacher?white:col,s*.351,.208,0,.14,.161,.17)
  box(g,white,s*.138,.328,.312,.248,.214,.067,.028).rotation.z=s*.666
 }
 if(!teacher){
  box(g,navy,0,.032,.411,.103,.564,.041,.019)
  box(g,navy,0,.27,.39,.139,.138,.082,.026).rotation.z=.76
  for(const y of [-.179,-.073,.033])box(g,'#ffd340',0,y,.438,.11,.025,.01).rotation.z=.365
  egg(g,navy,-.237,.086,.35,.087,.093,.022)
  egg(g,'#ffc331',-.237,.086,.371,.053,.057,.012)
  return
 }
 for(const s of [-1,1])egg(g,'#dc1926',s*.101,.289,.402,.125,.088,.071).rotation.z=.24*s
 egg(g,'#ff4532',0,.295,.466,.065,.065,.048)
 for(let i=0;i<3;i++)egg(g,'#edb451',0,.117-i*.142,.405,.032,.033,.019)
 const pointer=group(g)
 tube(pointer,oak,[[0,-.18,0],[0,1.157,0]],v=>.032-.016*v)
 egg(pointer,'#ffeac5',0,1.156,0,.031,.043,.031)
 return q=>{
  pointer.position.set(...q.left.end);pointer.position.z+=.053
  pointer.rotation.set(.235,0,q.pointer)
 }
}
function specs(g){
 for(const s of [-1,1]){
  const frame=group(g,s*.302,.058,.671)
  frame.rotation.y=s*.299
  ring(frame,ink,0,0,0,.234,.025)
  tube(frame,ink,[[s*.227,0,0],[s*.321,.007,-.127],[s*.373,-.054,-.396]],.019)
  egg(frame,'#edac42',s*.237,0,.012,.033,.033,.022)
 }
 tube(g,ink,[[-.069,.073,.746],[0,.106,.769],[.069,.073,.746]],.022)
}
function quiff(g){
 for(let i=0;i<3;i++)egg(g,'#15436a',-.202+.149*i,.619,.017,.089,.176+.035*i,.119).rotation.z=.576+i*.211
}
export const cast={
 teacher:{skin:'#92c74d',accent:'#459446',blush:'#cfde57',size:1.066,browLift:39,hat:specs,costume:g=>uniform(g,true)},
 pupil:{skin:'#ffb233',accent:'#ed7327',size:.733,costume:g=>uniform(g)},
 friend:{skin:'#54d4c0',accent:'#128c90',blush:'#ffc26a',size:.764,hat:quiff,costume:g=>uniform(g)}
}
const boardMap=()=>canvas(1800,900,(c,w,h)=>{
 c.fillStyle='#15473f';c.fillRect(0,0,w,h)
 for(let i=0;i<36000;i++){
  c.fillStyle=i%2?'#eae6ba0c':'#08203114';c.fillRect(w*rand(),h*rand(),rand()*14,rand()*5)
 }
 c.lineWidth=6;c.lineCap='round'
 const line=(d,col='#e8ead6')=>{c.strokeStyle=col;c.stroke(new Path2D(d))}
 c.fillStyle='#fff7dc';c.textAlign='center';c.font='bold 102px Chalkboard SE, sans-serif';c.fillText('SCIENCE',900,134)
 line('M637 166 Q883 157 1164 167','#f7cb61')
 c.font='62px Chalkboard SE, sans-serif';c.fillText('a² + b² = c²',375,723)
 c.fillText('π ≈ 3.14',1447,274)
 line('M214 590 L214 335 L536 590 Z M214 551 h38 v39')
 c.fillStyle='#ffc863';c.font='50px Chalkboard SE, sans-serif'
 c.fillText('a',165,485);c.fillText('b',353,649);c.fillText('c',413,444)
 c.translate(1451,550)
 for(let i=0;i<3;i++){
  c.rotate(pi/3);c.beginPath();c.ellipse(0,0,207,82,0,0,tau);c.strokeStyle=i===1?'#ffba7d':'#f4f5cd';c.stroke()
  c.beginPath();c.arc(207,0,15,0,tau);c.fill()
 }
 c.beginPath();c.arc(0,0,32,0,tau);c.fill()
})
function panel(g,x,y,z,w,h,map){
 return mesh(g,new T.PlaneGeometry(w,h),mat('white',{map}),x,y,z)
}
function desk(scene,x,z){
 const g=group(scene,x,0,z);g.rotation.y=pi
 for(const s of [-1,1]){
  for(const k of [-1,1]){
   box(g,iron,s*.438,.285,k*.29,.066,.572,.071,.014)
   box(g,iron,s*.646,.459,.744+k*.324,.066,.932,.066,.015)
  }
  box(g,iron,s*.466,.815,-.322,.06,1.16,.07,.012)
 }
 box(g,wood,0,.552,0,1.096,.107,.784,.049)
 box(g,oak,0,1.242,-.354,1.294,.524,.087,.042)
 box(g,wood,0,.82,.753,1.397,.156,.841,.041)
 box(g,oak,0,.941,.752,1.514,.109,.963,.042)
 box(g,navy,0,1,.826,.919,.016,.569,.008)
 for(const s of [-1,1]){
  const page=group(g,s*.211,1.037,.817)
  page.rotation.z=-s*.094
  box(page,white,0,0,0,.432,.042,.531,.018)
  for(let j=0;j<7;j++)box(page,'#9eb8c9',0,.022,.059*j-.156,.361,.002,.007)
 }
 const pencil=group(g,-.554,1.022,.81);pencil.rotation.y=-.243
 tube(pencil,'#ffa919',[[0,0,-.29],[0,0,.197]],.024)
 tube(pencil,'#f6cc8e',[[0,0,.197],[0,0,.287]],u=>.023*(1-u))
 egg(pencil,'#ff5428',0,0,-.286,.025,.025,.044)
}
function shelves(g,x){
 const shelf=group(g,x,0,.32)
 box(shelf,wood,0,1.156,0,2.512,2.32,.543,.047)
 for(let i=0;i<3;i++){
  const h=.198+i*.68
  box(shelf,'#643423',0,h+.314,.28,2.311,.626,.029)
  let u=-1.08
  while(u<.98){
   const w=.10+.104*rand(),y=.34+rand()*.248
   box(shelf,['#dc442f','#ffbf31','#187372','#32558e','#f48632'][Math.floor(rand()*5)],u+w/2,h+y/2,.392,w-.012,y,.218,.012)
   box(shelf,'#ffd98d',u+w/2,h+.093,.508,w-.017,.024,.012)
   u+=w
  }
  box(shelf,oak,0,h,.42,2.48,.06,.43,.018)
 }
 const globe=group(shelf,0,2.975,.17)
 cyl(globe,wood,0,-.581,0,.238,.287,.114)
 cyl(globe,iron,0,-.467,0,.047,.047,.272)
 ring(globe,'#c67527',0,0,0,.492,.026)
 egg(globe,'#31a1cb',0,0,0,.43,.43,.43)
 for(let j=0;j<17;j++){
  const b=group(globe);b.rotation.set(rand()*1.8-.9,rand()*3-1.5,rand()*pi)
  egg(b,'#9ec239',0,0,.405,.134,.069,.024)
 }
}
export function home(scene){
 scene.environmentIntensity=.31
 scene.background=new T.Color('#ffe7b4')
 for(let i=0;i<23;i++)box(scene,i%3?'#d48a4b':'#e19956',0,-.058,-2.35+i*.537,12,.111,.534,.012)
 const front=group(scene,0,0,-1.456),back=group(scene,0,0,9.797)
 back.rotation.y=pi
 for(const w of [front,back]){
  box(w,'#ffdb9f',0,2.723,-.168,12,5.61,.269)
  box(w,'#69a6a0',0,.635,0,12,1.271,.104)
  for(const y of [.105,1.262])box(w,wood,0,y,.051,12,.119,.109,.023)
 }
 box(front,wood,0,2.403,.129,6.719,3.45,.167,.075)
 panel(front,0,2.403,.224,6.47,3.21,boardMap())
 box(front,oak,0,.807,.236,6.681,.129,.316,.031)
 for(const x of [-1.56,-1.29,1.76])box(front,white,x,.898,.314,.193,.047,.043,.019)
 box(front,'#b64525',1.157,.934,.311,.439,.131,.193,.022)
 const clock=group(front,0,4.686,.112)
 egg(clock,wood,0,0,0,.437,.437,.098)
 egg(clock,white,0,0,.061,.387,.387,.079)
 for(let i=0;i<12;i++)egg(clock,ink,.33*Math.cos(i*pi/6),.33*Math.sin(i*pi/6),.115,.016,.016,.017)
 tube(clock,ink,[[-.154,.113,.155],[0,0,.159]],.019)
 tube(clock,ink,[[0,0,.159],[.21,.164,.153]],.014)
 shelves(back,.219)
 for(const s of [-1,1]){
  const win=group(back,s*2.662,2.61,.097)
  box(win,wood,0,0,0,2.43,2.948,.106)
  box(win,lit('#b8edff'),0,0,.068,2.241,2.727,.021)
  for(let j=0;j<8;j++)egg(win,j%2?'#96d341':'#53a759',rand()*1.6-.8,-1.056+.286*rand(),.104,.306,.357,.014)
  for(const k of [-1,0,1])box(win,oak,k*1.096,0,.132,.064,2.79,.077)
  box(win,oak,0,.198,.151,2.321,.079,.088)
  box(win,oak,0,-1.416,.218,2.535,.135,.409,.024)
  desk(scene,.797*s,5.68)
 }
 const key=add(scene,new T.DirectionalLight(0xffedca,2.236),-5,6,3.45)
 key.castShadow=true;key.shadow.mapSize.set(2048,2048)
 Object.assign(key.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:.1,far:24})
 key.shadow.camera.updateProjectionMatrix();key.shadow.normalBias=.008;key.shadow.bias=-.00016
 add(scene,new T.HemisphereLight(0xfff7ed,0xffba84,.55))
 add(scene,new T.DirectionalLight(0xffedc8,1.822),4.3,5,-4.91)
 return ()=>{}
}
