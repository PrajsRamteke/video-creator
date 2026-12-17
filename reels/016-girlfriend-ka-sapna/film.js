import * as T from 'three'
import {group,mesh,egg,tube,box,ring,mat,pi,clamp} from './kit.js'
import {lane,arm,cues,single,two} from './lane.js'
export {cast} from './lane.js'

function heart(g){
 const shape=new T.Shape()
 shape.moveTo(0,-.32)
 shape.bezierCurveTo(-.83,.235,-.181,.513,0,.211)
 shape.bezierCurveTo(.181,.513,.83,.235,0,-.32)
 mesh(g,new T.ExtrudeGeometry(shape,{depth:.091,bevelThickness:.036,bevelSize:.036,bevelSegments:6}),mat('#f71b54',{roughness:.28}))
 egg(g,'#ffb8b0',-.164,.196,.129,.068,.026,.013).rotation.z=.427
}
function alarm(g){
 const red='#e6223e',ink='#302239',brass='#ffae19'
 egg(g,red,0,0,0,.451,.451,.163)
 egg(g,'#fff3cf',0,0,.12,.393,.393,.056)
 ring(g,brass,0,0,.148,.382,.023)
 for(let i=0;i<12;i++){
  const a=i*pi/6
  box(g,ink,.311*Math.sin(a),.311*Math.cos(a),.166,.019,i%3?.042:.073,.016).rotation.z=-a
 }
 box(g,ink,0,.14,.179,.035,.278,.016,.008)
 box(g,ink,-.096,-.052,.181,.235,.042,.016,.012).rotation.z=.477
 egg(g,red,0,0,.197,.054,.054,.029)
 ring(g,brass,0,.452,0,.118,.023)
 for(const s of [-1,1]){
  egg(g,red,s*.332,.374,0,.203,.109,.131).rotation.z=-s*.727
  egg(g,brass,s*.254,-.372,0,.054,.129,.061).rotation.z=s*.496
  for(let j=0;j<2;j++)tube(g,brass,[[s*(.531+.1*j),.298,0],[s*(.596+.1*j),.167,0],[s*(.604+.1*j),.082,0]],.023)
 }
}
export function home(scene){
 const bg=lane(scene),clock=group(scene)
 alarm(clock)
 const hearts=[0,1,2].map(()=>{const g=group(scene);heart(g);return g})
 return (day,t,q)=>{
  bg(day,t)
  const {e,hold,p}=cues(t)
  hearts.forEach((g,i)=>{
   const s=[.44,1.84,4.12][i],age=t-s,k=hold(s,s+.26,s+1.017,s+1.31)
   g.visible=k>.001
   if(!g.visible)return
   g.position.set(-.358+.171*Math.sin(age*3.9)-.327*i,3.208+.538*age,2.86)
   g.scale.setScalar(k*(.674+.193*p(s+.234)))
   g.rotation.set(.062,.221*Math.sin(4*age),.199*Math.cos(age*5))
  })
  const show=hold(8.196,8.473,9.038,9.341)
  clock.visible=show>.001
  clock.scale.setScalar(show*(.765+.157*p(8.443)))
  clock.position.set(-.622,3.634+.054*Math.sin(42*t),2.721)
  clock.rotation.set(0,.168,.139*Math.sin(t*53))
 }
}

export function direct(t,talk){
 const {e,hold:h,p,beat,blink,say}=cues(t,talk)
 const me=h(.116,.546,1.224,1.781),both=h(1.645,2.103,2.516,2.983)
 const bliss=h(2.55,3.029,3.484,3.891)+h(4.234,4.618,5.112,5.55)
 const boast=h(3.647,4.163,5.578,6.006),listen=h(5.721,6.053,6.6,6.95)
 const slump=h(6.524,7.096,7.613,8.171),sleep=h(7.44,7.897,8.095,8.337)
 const awake=e(8.113,8.382),pop=p(8.396,.085),shame=e(8.664,9.248),dodge=e(9.328,9.605)
 const wave=beat(.594,1.19,2.124,2.617,3.31,3.811,4.296,4.761,5.267,5.517,7.608,8.479)
 const laugh=e(10.809,11.177),giggle=beat(11.23,11.433,11.766,12.004)
 const cap={
  xyz:[-1.018,.145,2.661],yaw:.323+.092*boast-.163*slump-.207*shame,seated:true,swing:.051*wave+.128*pop+.056*giggle,
  turn:.115-.176*me+.088*both-.294*bliss+.14*listen-.184*slump+.237*awake-.471*shame+.247*dodge,
  tilt:-.157*me+.126*both-.168*bliss+.111*boast-.18*listen+.157*slump+.323*sleep-.09*pop-.126*shame+.131*laugh,
  nod:-.115*me+.086*wave-.157*bliss+.194*slump+.226*sleep-.188*pop+.136*shame-.102*dodge+.104*giggle,
  lean:.074*me+.082*both-.053*bliss+.118*boast-.091*slump-.079*sleep-.096*dodge+.08*shame,
  bob:.049*me-.061*wave+.063*bliss+.046*boast-.123*slump-.075*sleep+.171*pop-.047*shame+.047*giggle,
  look:.824-.611*me-.742*bliss+.112*listen-1.123*slump-.417*shame+.449*dodge,
  lookY:.051-.861*me-.472*bliss+.863*slump+.812*shame-.727*dodge,
  blink:clamp(blink(.329,1.438,2.345,3.708,4.273,5.465,6.787,8.757,9.343,10.33)+.939*bliss+sleep+.777*laugh+.277*giggle),
  smile:.67+.624*me+.45*boast-.416*listen-.738*slump-.912*awake+.75*shame+.497*laugh,
  brow:.62*me+.85*boast-.819*slump+.697*shame,sly:.983*bliss+.771*boast,
  shock:.382*pop+.198*awake-.141*shame+.271*p(9.514),sweat:shame,
  squash:.036*wave+.076*p(8.188)-.106*pop+.056*p(8.562)+.026*giggle,
  open:Math.max(say('cap',.694,1.068,2.255,2.478,2.946,3.169,3.546,4.074,4.518,4.856,5.268,7.879,8.219,8.562),laugh*(.131+.374*giggle)),
  round:beat(1.004,2.055,3.137,4.63,8.414)>.42?.94:0,
  left:arm([-.439+.261*me+.143*both+.292*bliss-.249*boast-.183*pop+.192*shame,-.217+.446*me+.398*both+.314*bliss+.393*boast+.561*pop+.062*shame,.45+.098*both+.087*bliss],[-.641,-.096+.107*boast,.158],boast+pop>.3?'open':'fist',1.264*boast+.468*pop),
  right:arm([.464-.253*me+.116*both-.306*bliss+.24*boast+.016*listen-.354*sleep+.147*pop-.199*shame,
   -.182+.341*me+.381*both+.366*bliss+.371*boast+.109*listen+.561*sleep+.624*pop-.156*shame,
   .391+.131*me+.119*both+.173*bliss+.185*sleep+.183*shame],
   [.648,-.146+.12*both+.082*boast,.181],both>.28?'two':boast+pop>.21?'open':me>.25?'point':'fist',.861*me+.147*both-1.148*boast-.426*pop)
 }
 const curious=h(.316,1.251,2.448,3.18),wow=h(2.95,3.641,4.27,4.953)
 const question=h(5.527,6.054,6.625,7.193),pause=h(7.144,7.642,8.626,9.201)
 const smash=e(9.273,9.396),jolt=p(9.417,.08),sink=e(9.634,10.013),roar=e(10.537,10.968)
 const fold=h(10.871,11.217,11.382,11.612)+h(11.744,11.974,12.032,12.34)
 const ha=beat(10.884,11.158,11.422,11.766,12.016)
 const checks={
  xyz:[1.023,.098,2.648],yaw:-.349-.073*question+.191*smash,seated:true,swing:.077*question+.163*jolt+.071*ha,
  nod:.061-.098*curious-.116*wow+.112*beat(6.185,6.479)-.165*jolt+.133*sink-.268*roar+.427*fold+.129*ha,
  lean:-.044*curious-.119*question-.091*pause+.093*jolt-.097*fold,
  bob:.046*curious+.031*question-.069*beat(6.184,6.483)+.209*jolt-.076*sink+.109*ha-.107*fold,
  tilt:.103*curious-.149*wow-.127*question+.209*pause-.121*smash+.153*roar-.118*ha,
  turn:-.18+.138*question+.133*smash+.216*sink-.167*roar,
  look:-.914+.139*curious+.794*sink-.661*roar,lookY:.131-.49*wow+.081*pause+.169*sink,
  blink:clamp(blink(.78,1.757,3.926,5.601,6.039,7.17,8.617,9.26,10.552)+.906*roar+.222*ha),
  shock:.328*wow+.281*pause+.977*smash-.185*sink-.778*roar,gasp:smash*(.986-.533*sink)*(1-roar),
  smile:.19+.536*curious+.607*question-.706*pause+.891*roar,brow:.767*curious-.924*question+.803*pause,
  open:Math.max(say('checks',6.241,6.433),roar*(.485+.512*ha)),round:p(6.487)>.6?.63:0,
  squash:.091*p(9.282,.048)-.114*jolt+.084*p(9.593)+.061*ha+.038*fold,
  left:arm([-.48-.116*question-.103*smash+.185*sink+.348*roar,-.235+.543*question+.533*smash-.427*sink+.097*roar,.392+.124*question+.139*roar],[-.652,-.148+.105*question+.133*smash,.144],question+smash-sink>.246?'open':'fist',1.161*question+.641*smash),
  right:arm([.486+.101*question+.126*smash-.214*sink+.168*roar,-.21+.35*question+.566*smash-.581*sink+.358*roar+.164*ha,.298+.091*roar],[.615,-.114+.15*smash,.123],question+smash-sink+roar>.186?'open':'fist',-1.19*question-.568*smash-.639*roar)
 }
 let cam
 if(t<1.79)cam=two(e(0,1.87),.232,.157)
 else if(t<3.983)cam=single(-1,e(1.791,3.898),-.435,.237)
 else if(t<5.933)cam=two(1-e(3.977,5.962),.167,.159)
 else if(t<6.766)cam=single(1,e(5.919,6.649),-.53)
 else if(t<9.3){
  const a=e(6.732,7.799),u=e(8.103,8.456)
  cam=single(-1,a,-.24,.01+.318*u)
  cam.at[0]-=.092*sleep
 }else if(t<10.8){
  const u=e(9.298,9.551)
  cam=single(1,u,.768)
  cam.at[1]+=.149*jolt;cam.roll=-.066*jolt+.022*p(9.636)
 }else cam=two(e(10.774,12.26),.1)
 return {cap,checks,day:true,cam}
}
