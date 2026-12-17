import * as T from 'three'
import {group,mesh,mat,egg,box,cyl,tube,ring,pi,canvas,clamp} from './kit.js'
import {cast as friends,lane,arm,cues,single,two} from './lane.js'

const brass='#ffb32a',dark='#271b2c',cream='#fff7db'
function traveller(g){
 const jersey=friends.cap.costume(g)
 const bag=group(g)
 box(bag,'#6b2927',0,-.478,0,.894,.681,.419,.081)
 box(bag,'#d26425',0,-.478,.008,.865,.654,.434,.063)
 for(let s of [-1,1]){
  box(bag,'#843521',s*.272,-.478,.006,.084,.674,.45,.033)
  box(bag,brass,s*.272,-.337,.246,.113,.106,.038,.016)
  box(bag,dark,s*.285,-.817,0,.12,.051,.228,.021)
  box(bag,brass,.18*s,-.143,0,.092,.047,.088,.018)
 }
 tube(bag,'#6b2f27',[[-.184,-.157,0],[-.174,-.014,0],[0,0,0],[.174,-.014,0],[.184,-.157,0]],.035)
 const tag=group(bag,-.036,-.489,.238)
 tag.rotation.z=-.213
 box(tag,cream,0,0,0,.31,.227,.019,.012)
 box(tag,'#5acbd7',0,0,.01,.279,.196,.019,.011)
 egg(tag,'#fff479',.073,.043,.02,.042,.042,.008)
 for(let s of [-1,1])egg(tag,'#167653',s*.053,-.055,.021,.082,.035,.009)
 return q=>{
  jersey(q)
  bag.position.set(...q.left.end)
  bag.rotation.set(0,-.214,q.swingBag)
 }
}
export const cast={cap:{...friends.cap,costume:traveller},checks:friends.checks}
function newYear(scene){
 const root=group(scene),page=group(root)
 box(page,'#173855',0,0,0,.852,.923,.176,.069)
 box(page,cream,0,0,.061,.809,.894,.122,.049)
 const map=canvas(512,576,c=>{
  c.fillStyle=cream;c.fillRect(0,0,512,576)
  c.fillStyle='#dd2030';c.fillRect(0,0,512,186)
  c.fillStyle='white';c.textAlign='center';c.font='900 134px Arial';c.fillText('JAN',256,156)
  c.fillStyle='#1d294a';c.font='900 322px Arial';c.fillText('1',256,448)
  c.strokeStyle=dark;c.lineWidth=12;c.lineCap='round'
  c.beginPath();c.arc(256,444,79,.38,pi-.38);c.stroke()
  for(const s of [-1,1]){
   c.beginPath();c.ellipse(256+154*s,338,26,38,0,0,2*pi);c.fill()
   c.fillStyle='white';c.beginPath();c.arc(248+154*s,325,9,0,2*pi);c.fill()
   c.fillStyle='#ff8d71';c.beginPath();c.ellipse(256+162*s,403,29,14,0,0,2*pi);c.fill();c.fillStyle=dark
  }
 })
 mesh(page,new T.PlaneGeometry(.783,.866),mat('white',{map}),0,0,.124)
 for(let s of [-1,1])ring(page,brass,.212*s,.444,.044,.084,.023).rotation.y=pi/2
 const legs=[],arms=[]
 for(let s of [-1,1]){
  const leg=group(root,s*.184,-.37,0),hand=group(page,.371*s,-.052,0)
  legs.push(leg);arms.push(hand)
  cyl(leg,dark,0,-.156,0,.042,.04,.309)
  egg(leg,'#d82e35',0,-.303,.054,.108,.078,.147)
  egg(leg,cream,0,-.354,.057,.107,.028,.144)
  tube(hand,dark,[[0,0,0],[s*.214,-.073,0],[s*.304,-.214,.063]],.033)
  egg(hand,cream,s*.304,-.214,.063,.093,.099,.078)
  egg(hand,cream,s*.247,-.148,.093,.052,.053,.058)
 }
 return t=>{
  const {e,p}=cues(t)
  const u=clamp((t-7.811)/1.475),walk=1-e(9.141,9.373)
  const phase=pi*9*u,foot=Math.sin(phase)*walk
  const hi=e(9.206,9.541),wave=.467*Math.sin(17*(t-9.36))*hi
  root.visible=t>7.69
  root.position.set(3.141*(1-u)-.077*p(9.34,.114),.756+.081*Math.abs(foot)+.081*p(9.576),3.831+.371*u)
  page.rotation.z=.1*foot-.098*hi+.058*wave
  root.rotation.y=-.563*walk+.146*hi
  for(let i=0;i<2;i++){
   const s=2*i-1
   legs[i].rotation.x=s*.687*foot
   arms[i].rotation.x=-s*.788*foot
   arms[i].rotation.z=s*(.188+.137*foot)+(i?1.586*hi+wave:-.675*hi)
  }
 }
}
export function home(scene){
 const room=lane(scene),visitor=newYear(scene)
 const cord=[]
 for(let j=0;j<=18;j++){
  const x=(j-9)*.395,y=4.591-.617*Math.sin(j*pi/18)
  cord.push([x,y,.719])
  if(j===18)continue
  const g=group(scene,x+.181,y-.124,.716)
  const flag=new T.Shape()
  flag.moveTo(-.184,.102);flag.lineTo(.184,.102);flag.lineTo(0,-.29)
  mesh(g,new T.ShapeGeometry(flag),mat(['#ed2b56','#12bac5','#ffc225','#ff6639'][j%4],{side:T.DoubleSide}))
  g.rotation.z=-.245*Math.cos(j*pi/18)
 }
 tube(scene,dark,cord,.012,58,8)
 return (day,t)=>{room(day,t);visitor(t)}
}

export function direct(t,talk){
 const {p,e,beat,blink,hold:h,say}=cues(t,talk)
 const heard=h(.182,.62,.974,1.362),ask=h(.974,1.427,2.073,2.541)
 const wait=h(2.129,2.633,3.141,3.833),tell=h(3.514,3.991,4.755,5.118)
 const no=h(4.679,5.053,5.654,6.024),trip=h(5.48,5.968,6.674,7.287)
 const shake=no*Math.sin((t-4.85)*17),exit=e(6.239,7.038),notice=e(8.369,8.901)
 const take=e(9.136,9.535),stun=p(9.498,.099),loss=e(9.727,10.371)
 const stress=beat(.389,.855,1.31,1.79,4.005,4.435,4.777,5.183,5.634,6.146,6.481)
 const lean=.105*heard+.082*ask-.073*wait+.125*tell-.065*trip-.139*exit+.211*notice-.081*take
 const bob=.053*ask-.053*stress-.083*wait+.047*tell+.056*trip-.067*exit+.166*stun-.044*loss
 const cap={
  xyz:[-1.019,.145,2.651],yaw:.274-.512*exit+.395*notice,seated:true,swing:.063*stress+.086*trip+.097*stun,
  lean,bob,turn:.196+.116*heard-.246*wait+.138*tell+.201*shake-.318*trip-.186*exit+.431*notice,
  nod:-.083*ask+.117*stress+.218*wait-.076*tell+.186*exit+.116*notice-.171*stun-.092*take,
  tilt:-.163*heard+.133*ask-.107*wait+.131*tell-.157*trip-.097*exit+.243*notice-.151*take+.098*loss,
  look:.831-.131*heard-1.442*wait-.28*no-1.703*trip-1.763*exit+1.804*notice,
  lookY:.117-.461*ask+.812*wait+.259*trip+.519*exit+.263*notice,
  blink:blink(.273,1.131,2.098,3.189,4.503,5.077,5.696,6.721,7.896,9.278,10.584),
  brow:.797*heard+.703*ask-.577*wait+.839*tell-.836*no,smile:.136+.426*ask-.672*wait+.452*tell-.389*no+.499*trip-.864*notice,
  shock:.271*notice+.725*take-.229*loss,gasp:take*(.831-.627*loss),sweat:loss,stern:.68*no,
  open:say('cap',.524,.799,1.178,1.534,1.783,4.184,4.429,4.758,5.093,5.363,5.618,5.93,6.259,6.478),
  round:beat(.688,1.728,4.336,5.305,6.51)>.53?.851:0,
  squash:.043*stress+.079*p(9.296)-.114*stun+.072*p(9.697),
  left:arm([-.755-lean+.119*trip,.264-bob+.248*trip+.078*stun,.108+.176*trip],[-.563,-.126,.152]),
  swingBag:-.156*p(5.941)+.083*p(6.191)-.091*p(6.516),
  right:arm([.491+.061*heard+.211*ask-.144*wait+.119*tell+.063*no-.103*trip+.124*take,
   -.155+.678*heard+.469*ask-.123*wait+.577*tell+.571*no+.398*trip+.148*notice+.281*take,
   .324+.173*heard+.132*ask+.156*wait+.19*tell+.184*no+.203*trip+.166*notice],
   [.624+.079*ask,-.084+.238*heard+.127*no,.157],heard+tell+no+trip>.36?'point':ask+take>.22?'open':'fist',
   -.403*heard-1.074*ask-.711*tell+.459*shake+1.151*trip-.753*take)
 }
 const answer=h(2.093,2.382,2.998,3.533),nod=beat(2.451,2.895)
 const glance=h(3.137,3.462,3.674,4.096),puzzle=h(4.712,5.27,6.893,7.208)
 const impact=e(7.243,7.351),jolt=p(7.369,.074),sink=e(7.567,8.077),track=e(8.236,8.935)
 const laugh=e(9.421,9.912),ha=beat(9.916,10.178,10.464,10.726),bend=h(10.11,10.361,10.479,10.827)
 const checks={
  xyz:[1.043,.094,2.639],yaw:-.296+.151*impact-.219*track,seated:true,swing:.072*nod+.117*jolt+.076*ha,
  lean:-.069*answer-.071*puzzle+.089*jolt-.138*track+.067*laugh-.095*bend,
  bob:-.073*nod-.064*puzzle+.217*jolt-.071*sink+.097*ha-.123*bend,
  tilt:.147*heard-.199*ask+.111*answer-.138*glance+.209*puzzle-.176*impact-.159*track+.161*ha,
  nod:.035+.169*nod+.185*glance-.083*puzzle-.177*jolt+.127*sink+.211*track-.279*laugh+.163*ha+.313*bend,
  turn:-.216+.143*answer+.341*impact+.176*sink-.493*track+.147*laugh,
  look:-.883+.106*answer+.663*impact+1.007*sink-1.55*track,
  lookY:.061+.789*glance-.169*puzzle+.477*sink+.541*track-.425*laugh,
  blink:clamp(blink(.571,1.786,2.442,3.286,4.249,5.072,6.119,7.221,8.257,9.357)+.889*laugh+.236*ha),
  smile:.246+.599*answer-.352*glance-.888*puzzle+.672*laugh,brow:.698*ask-.889*puzzle,
  shock:.221*ask+.196*puzzle+.996*impact-.217*sink-.277*track-.502*laugh,
  gasp:impact*(1-laugh)*(.973-.516*sink),sweat:sink*(1-laugh),
  squash:.048*nod+.074*p(7.256,.044)-.114*jolt+.071*p(7.537)+.064*ha+.046*bend,
  open:Math.max(say('checks',2.517,2.856,2.995),laugh*(.459+.522*ha)),
  left:arm([-.429-.196*answer-.096*puzzle-.161*impact+.17*sink+.283*laugh,-.219+.544*answer+.238*puzzle+.533*impact-.511*sink+.132*laugh,.381+.133*answer+.177*laugh],
   [-.629,-.113+.075*answer+.149*impact,.144],answer+impact-sink>.23?'open':'fist',1.183*answer+.421*impact),
  right:arm([.453+.127*answer+.076*puzzle+.161*impact-.234*sink+.249*laugh,-.223+.381*answer+.547*impact-.512*sink+.47*laugh+.228*ha,.337+.112*answer],
   [.631,-.115+.163*impact,.127],answer+impact-sink+laugh>.24?'open':'fist',-.96*answer-.521*impact-.674*laugh)
 }
 let cam
 if(t<2.137){cam=two(e(0,2.155),.895,.129);cam.at[0]-=.141}
 else if(t<3.775)cam=single(1,e(2.128,3.696),-.269)
 else if(t<5.639){
  cam=single(-1,e(3.76,5.622),-.819);cam.at[0]-=.087
 }else if(t<7.266){cam=two(1-e(5.62,7.244),.923,.146);cam.at[0]-=.15}
 else if(t<8.267){
  cam=single(1,e(7.235,7.563),.79);cam.roll=.067*jolt;cam.at[1]+=.136*jolt
 }else{
  const u=e(8.236,9.481),v=e(9.533,10.943)
  cam=two(u,.944-.259*v,.065-.186*u);cam.eye[1]+=.574;cam.at[0]-=.133
  cam.focus=[0,1.69,3.452];cam.aperture=37
 }
 return {cam,cap,checks,day:true}
}
