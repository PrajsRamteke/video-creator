import {ease,pi} from './kit.js'
export {cast,home} from './classroom.js'
export function direct(t,talk){
 const e=(a,b)=>ease(t,a,b),h=(a,b,c,d)=>e(a,b)-e(c,d)
 const p=(a,w=.094)=>Math.exp(-(((t-a)/w)**2)),beat=(...ts)=>ts.reduce((s,a)=>s+p(a),0)
 const blink=(...ts)=>Math.min(1,ts.reduce((s,a)=>s+p(a,.051),0))
 const arm=(end,elbow,mode='fist',angle=0)=>({end,elbow,mode,angle})
 const say=(id,...stops)=>talk(id,t)*(1-.95*Math.max(...stops.map(a=>p(a,.037))))
 const lesson=h(.064,.373,1.524,1.96),invite=h(1.54,1.932,2.599,2.949)
 const mad=h(4.146,4.483,8.46,8.62),jab=beat(4.741,5.638),listen=e(6.205,6.536)
 const shock=e(8.523,8.694),pop=p(8.664,.069),loss=e(8.709,9.203)
 const turn=h(.249,.831,1.396,1.88),up=h(4.872,5.319,5.769,6.204)
 const teacher={
  xyz:[0,0,0],yaw:-.088+.224*invite+.249*mad-.308*listen+.146*shock,
  nod:.05-.089*turn+.078*beat(.302,.945,1.821,2.128,4.78,5.62)+.08*mad-.135*pop,
  tilt:.095*turn-.138*invite+.111*mad-.232*jab+.081*loss,
  turn:-.203*turn+.144*invite-.048*listen+.246*shock,
  look:-.742*turn+.633*invite+.671*mad-.999*listen+.98*shock-.646*loss,
  lookY:.27+.248*mad-.389*shock,blink:blink(.634,1.648,2.523,4.345,5.164,6.102,8.502),
  smile:.542-1.612*mad,brow:.694*invite-.807*mad,stern:mad,
  squash:.034*beat(.963,1.998,4.819,5.715)+.103*p(8.505,.051)-.102*pop,
  lean:-.071*turn+.074*invite+.086*jab-.049*shock,bob:.037*lesson-.07*jab+.121*pop-.035*loss,
  open:say('teacher',.323,.723,1.556,1.964,5.043,5.532),round:beat(2.185)>.48?.82:0,
  protest:mad>.6,shock,gasp:shock*(.997-.309*loss),sweat:loss,
  pointer:.231+.143*lesson+.044*invite-.102*mad+.055*up-.106*jab-.074*shock,
  left:arm([-.644-.075*lesson-.053*mad-.009*shock,-.206+.379*lesson+.295*mad+.267*up+.19*jab-.156*shock,.474+.104*mad],
   [-.641-.126*mad,-.162+.133*lesson+.122*mad,.096]),
  right:arm([.425+.246*lesson+.355*invite+.19*mad+.211*shock,-.172+.597*lesson+.431*invite+.423*mad+.18*jab+.259*shock,.237+.224*invite+.213*mad],
   [.682+.067*invite,-.057+.19*mad,.069],lesson>.32||mad>.35?'point':invite>.13||shock>.14?'open':'fist',-.294*lesson-1.186*invite-.409*mad-1.146*shock)
 }
 const wave=h(2.313,2.764,3.198,3.774),reply=h(2.756,3.284,4.061,4.365)
 const sad=h(4.291,4.832,7.38,7.952),side=e(6.247,6.815)-e(7.931,8.448)
 const pupil={
  xyz:[.797,.105,5.68],yaw:pi,seated:true,swing:.147*Math.sin(9*t)*wave+.057*reply,lean:.055*wave+.089*side,
  nod:-.107+.124*beat(2.911,3.493,3.803)+.211*sad-.087*side,
  tilt:-.11*wave+.155*reply-.142*sad+.126*side,turn:.121+.469*side,
  look:.425+.523*side,lookY:-.61+.62*sad+.189*side,brow:.972*reply-.742*sad,
  smile:.336+.88*reply-1.298*sad+.412*e(7.694,8.25),
  blink:blink(.949,2.512,3.092,4.061,6.548,7.794),shock:.178*sad,
  bob:-.059*p(2.514)+.079*p(2.781)+.037*wave-.044*sad,
  squash:.075*p(2.507)-.066*p(2.793)+.05*beat(3.461,3.821),
  open:say('pupil',3.624),protest:false,
  left:arm([-.508-.442*wave,.062+1.134*wave+.044*sad-.045*wave,.767-.526*wave],[-.635-.291*wave,.061+.473*wave+.04*sad,.354-.298*wave],wave>.134?'open':'fist',.083+.12*Math.sin(t*19)),
  right:arm([.451+.162*reply,.068+.193*reply+.044*sad,.758-.201*reply],[.61+.068*reply,.033+.04*sad,.382],reply>.27?'open':'fist',-.933)
 }
 const explain=h(6.128,6.591,7.293,7.711),correct=h(7.161,7.549,8.259,8.618)
 const glance=h(3.316,3.763,4.313,4.625)+h(6.586,6.94,7.125,7.575)
 const friend={
  xyz:[-.797,.105,5.68],yaw:pi,seated:true,swing:.091*Math.sin(8*t)*correct,lean:-.039*explain-.061*glance,
  tilt:.126*glance-.131*correct,nod:-.098+.072*glance+.111*beat(6.581,6.971,7.261,7.665,8.279),
  turn:-.157-.484*glance,look:-.518-.462*glance,lookY:-.649+.776*glance,
  smile:.156-.777*glance+.696*correct,brow:.937*glance+.645*correct,
  blink:blink(.167,2.776,3.929,6.438,7.323,8.124),shock:.242*glance,
  open:say('friend',6.682,7.301,7.932,8.044),round:beat(7.012,8.154)>.506?.71:0,
  bob:.055*explain-.057*beat(6.925,7.714,8.297),squash:.046*beat(7.113,7.982),
  left:arm([-.493-.426*explain,.011+.357*explain,.729-.422*explain],[-.653-.035*explain,.012+.083*explain,.332],explain>.28?'point':'fist',1.041),
  right:arm([.48+.221*correct,.031+.537*correct,.744-.431*correct],[.605+.118*correct,.019+.075*correct,.318],correct>.26?'point':'fist',-.239)
 }
 let cam
 function shot(eye,at,fov,aperture=117,focus=at){cam={eye,at,fov,aperture,focus}}
 if(t<2.6){
  const a=e(0,2.704)
  shot([-.047+.103*a,3.061+.096*a,8.943-.332*a],[0,1.635+.116*a,.35],36.62-2.96*a,51,[0,2.291,.15])
 }else if(t<4.3){
  const a=e(2.585,4.294)
  shot([-.377+.682*a,1.842-.255*a,1.341+.282*a],[.813,1.542+.057*a,5.611],46.41,87,[.797,1.685,5.377])
 }else if(t<6.166){
  const a=e(4.294,4.721),b=e(5.031,5.963)
  shot([.312+.294*b,1.88-.14*a,4.954-.237*a-.082*b],[.005,1.718+.031*a,.038],46.36,73)
 }else if(t<8.533){
  const a=e(6.156,8.422)
  shot([.241-.424*a,2.091-.342*a,.862+.177*a],[.017-.029*a,1.497+.088*a,5.609],66.47,113,[0,1.788,5.295])
 }else{
  const a=e(8.522,8.839),b=e(8.836,9.532)
  shot([-.252+.345*a,2.23-.11*a,4.85-.724*a-.082*b],[.008,2.176+.134*a,.068],45.41,79,[0,2.453,.515])
  cam.roll=.057*pop-.024*loss
 }
 return {teacher,pupil,friend,day:true,cam}
}
