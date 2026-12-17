import {mix,ease,pi} from './kit.js'
export {cast} from './village.js'
export {home} from './courtyard.js'

export function direct(t,talk){
 const e=(a,b)=>ease(t,a,b), hold=(a,b,c,d)=>e(a,b)-e(c,d)
 const pulse=(a,w)=>Math.exp(-(((t-a)/w)**2))
 const beat=(...a)=>a.reduce((v,x)=>v+pulse(x,.105),0)
 const blink=(...a)=>Math.min(1,a.reduce((v,x)=>v+pulse(x,.052),0))
 const key=(...keys)=>{
  let v=keys[0].slice(1)
  for(let i=1;i<keys.length;i++){
   const a=e(keys[i-1][0],keys[i][0])
   v=v.map((x,j)=>mix(x,keys[i][j+1],a))
   if(t<=keys[i][0])break
  }
  return v
 }
 const arm=(end,elbow,mode='fist',angle=0)=>({end,elbow,mode,angle})
 const lip=(who,stops)=>talk(who,t)*(1-.94*Math.max(...stops.map(x=>pulse(x,.042))))
 const move=e(6.64,7.28), back=e(6.77,7.36),shock=e(9.39,9.61),snap=pulse(9.61,.085)
 const offer=hold(.03,.55,1.11,1.66),more=hold(2.74,3.08,3.46,3.98),ok=hold(5.28,5.67,6.66,7.21)
 const lift=.127*offer+.185*more+.248*ok+.057*beat(.86,3.36,6.28)-.156*shock
 const doubt=hold(1.94,2.44,2.75,2.93)+hold(4.06,4.54,5.15,5.52)
 const peek=hold(2.04,2.27,2.48,2.79)+hold(4.28,4.56,4.91,5.32)
 const ask=hold(.18,.55,1.27,1.71)+hold(2.72,3.01,3.5,3.88)
 const accept=hold(5.16,5.54,6.53,7.05),mummyLook=e(6.67,6.948)
 const bihari={
  xyz:[-.917-.541*back,0,2.58+.108*back],yaw:.435-.238*shock,
  bob:.044*lift-.051*beat(.44,1.004,3.34,5.131,6.21)+.072*pulse(7.274,.122)+.118*snap,
  step:-Math.sin(pi*back),lean:.077*offer+.066*more+.118*ok-.081*doubt-.064*shock,
  turn:.04-.236*peek-.23*shock+.122*accept+.162*mummyLook,
  tilt:.104*doubt-.088*offer-.117*accept+.091*shock,
  nod:.154+.175*peek+.077*beat(.43,1.03,3.325,5.11,5.92,6.317)-.177*mummyLook-.084*snap,
  look:.79-.96*peek-.93*shock,lookY:.61+.39*peek-.74*mummyLook,
  blink:blink(1.426,2.62,3.746,4.735,6.753,8.368,9.373),
  brow:.51+1.02*doubt-.97*accept,smile:-.39-.65*doubt+1.451*accept,
  open:lip('bihari',[.625,3.064,5.797,6.019]),protest:t<1.2,
  round:beat(.839,1.102,2.963,3.491,5.566,6.416)>.51?.83:0,
  shock:.247*doubt+.962*shock,sweat:e(9.57,9.84),squash:.069*beat(5.148,9.376)-.102*snap,
  bowl:[.159+.087*peek+.258*shock,-.058*lift-.287*shock],
  right:arm([.31-.04*more-.018*ok,-.244+lift,.814+.035*ok+.025*offer+.026*more],[.466,-.398+.95*lift,.451]),
  left:arm([-.569+.364*ask+.287*accept-.067*shock,-.362+.491*ask+.634*accept+.47*shock,.18+.27*ask+.341*accept],
   [-.651-.042*ask,-.149+.104*shock,.117+.072*accept],ask>.3||shock>.25?'open':accept>.25?'point':'fist',-.63*ask-.54*accept+.43*shock)
 }
 const first=hold(1.41,1.78,2.43,2.785),again=hold(3.57,3.923,4.53,4.89)
 const reply=first+again, flourish=hold(2.07,2.37,2.53,2.823)+hold(4.152,4.409,4.584,4.835)
 const up=e(6.53,6.875),proud=e(8.34,8.87)
 const girl={
  xyz:[.919+.678*move,0,2.594+.354*move],yaw:-.565-.144*up+.086*proud,
  step:Math.sin(pi*move),lean:-.06*first-.11*again+.076*move,
  bob:-.085*beat(1.58,3.729,6.856,9.234)+.091*beat(1.817,3.95,7.112,9.635),
  nod:-.17+.148*beat(1.9,2.391,4.023,4.425,8.157,9.727)-.106*up+.128*proud,
  turn:.055+.197*reply-.163*up+.068*proud,tilt:-.084+.233*first+.314*again-.104*up+.158*proud,
  look:-.833+.108*proud,lookY:-.778-.111*up+.38*proud,
  blink:blink(.665,1.533,2.84,3.719,5.366,6.84,8.36,9.213),
  brow:-.211+.921*reply+.366*up,smile:.618+.62*reply+.542*proud,
  squash:.095*beat(1.591,3.73,9.24)-.064*beat(1.794,3.91,9.57),
  open:lip('girl',[1.793,2.009,3.88,4.108]),round:beat(2.487,4.536)>.5?.83:0,
  left:arm([-.578-.046*reply-.234*flourish,-.287+.624*reply-.214*flourish,.185+.202*reply+.122*flourish],
   [-.651-.055*reply,-.087+.121*reply,.154],flourish>.32?'open':reply>.36?'point':'fist',.218*reply+.995*flourish),
  right:arm([.438+.392*again-.035*up,-.226+.334*again+.098*up,.263+.036*again],
   [.694+.021*again,.024,.073],again>.29?'open':'fist',-1.087*again)
 }
 // Walk out from the doorway. Alternate support feet on the way into the two-shot.
 const enter=e(5.87,7.521),walk=Math.sin(enter*6*pi)
 const wave=hold(6.558,6.939,7.546,7.944),explain=hold(7.829,8.229,8.627,9.09)
 const earn=hold(9.006,9.381,9.671,9.987),eat=e(9.57,9.897)
 const glance=hold(7.781,8.057,8.452,8.836)
 const mummy={
  xyz:[1.931*(1-enter)+.318*enter,t<5.87?-5:.26*(1-e(5.89,6.27)), -2.083+3.925*enter],
  yaw:-.381+.942*glance,step:walk,bob:.062*walk**2-.054*beat(7.354,7.79,8.522,9.482,9.874),
  lean:-.062*wave+.07*glance-.092*earn,
  turn:-.062+.078*glance+.168*earn,tilt:.097*wave-.14*glance+.132*earn,
  nod:.01+.281*glance+.083*beat(7.389,7.8,8.527,9.472,9.848)-.1*earn,
  look:-.869+1.71*hold(7.694,7.899,8.36,8.656),lookY:.045+.813*glance,
  blink:blink(6.531,7.141,7.952,8.716,9.79),brow:-.95*wave+.76*explain-.91*earn,smile:.493+.59*eat,
  open:lip('mummy',[7.347,7.683,7.839,8.156,9.482]),round:beat(7.539,8.321,9.971)>.5?.74:0,
  left:arm([-.553-.273*wave-.145*earn+.29*eat,-.298+.736*wave+.57*earn+.611*eat,.211+.182*wave+.276*earn+.315*eat+.166*walk],
    [-.674-.095*wave,-.082+.203*wave,.095+.114*earn],wave>.24||eat>.35?'open':earn>.24?'point':'fist',.672*wave+.296*earn-.661*eat),
  right:arm([.39+.438*explain,-.141+.294*explain,.241+.142*explain-.178*walk],
    [.693,-.033,.056],explain>.21?'open':'fist',-1.21*explain)
 }
 let cam
 const shot=(eye,at,fov,aperture=125)=>cam={eye,at,fov,aperture}
 if(t<1.5){
  const a=e(0,1.67)
  shot([.315-.51*a,2.15-.245*a,10.25-.658*a],[-.065,1.693+.072*a,2.56],46.2)
 }else if(t<2.733){
  const a=e(1.48,2.838)
  shot([.202+.168*a,2.302,6.835-.319*a],[.783,1.373,2.58],44.1,108)
 }else if(t<3.7){
  const a=e(2.72,3.81)
  shot([.283,2.061,7.268-.105*a],[-.807,2.134,2.597],44.32)
 }else if(t<4.8){
  const a=e(3.7,4.7)
  shot([.513,1.57-.26*a,6.861-.224*a],[.844,1.28,2.561],44)
 }else if(t<6.7){
  const a=e(4.797,5.522),b=e(5.39,6.716)
  shot([.394+.085*b,2.268-.31*b,7.266-.149*a+.166*b],[-.805+.066*b,2.175-.032*b,2.6],44.03)
 }else if(t<7.966){
  const a=e(6.681,7.621)
  shot([.105+.186*a,2.29,10.695+1.627*a],[-.048+.034*a,1.71,2.398],48.57)
 }else if(t<9.366){
  const a=e(7.954,9.412)
  shot([.135-.211*a,2.263,6.672-.244*a],[.364-.161*a,2.165,1.866],44.13,88)
 }else{
  const a=e(9.354,9.67)
  shot([.281,2.133,12.593-.229*a],[-.027,1.762,2.531],48.65)
 }
 return {day:true,cam,bihari,girl,mummy}
}
