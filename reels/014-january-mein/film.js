import {ease,pi} from './kit.js'
export {cast,home} from './friends.js'
export function direct(t,talk){
 const e=(a,b)=>ease(t,a,b),hold=(a,b,c,d)=>e(a,b)-e(c,d)
 const hit=(a,w=.097)=>Math.exp(-(((t-a)/w)**2))
 const beat=(...ts)=>ts.reduce((v,a)=>v+hit(a),0)
 const blink=(...ts)=>Math.min(1,ts.reduce((v,a)=>v+hit(a,.046),0))
 const arm=(end,elbow,mode='fist',angle=0)=>({end,elbow,mode,angle})
 const lip=(name,...ts)=>talk(name,t)*(1-.933*Math.max(...ts.map(a=>hit(a,.031))))
 const show=hold(.219,.736,1.634,2.05),invite=hold(1.768,2.182,2.842,3.29)
 const reveal=hold(4.44,4.975,5.65,6.19),wind=hit(4.682,.158),flick=hit(5.201,.075)
 const smirk=e(4.217,4.838),laugh=e(6.122,6.346),roar=e(7.235,7.522)
 const heave=beat(6.36,6.674,6.883,7.388,7.693,7.932,8.19,8.485,8.729,9.104,9.361)
 const fold=hold(7.64,8.076,8.227,8.54)+hold(8.834,9.162,9.33,9.671)
 const tuck=hold(.58,.898,1.244,1.682)+hold(4.243,4.563,4.69,4.966)
 const cap={
  xyz:[-.979,.124,2.653],yaw:.333,seated:true,swing:.055*Math.sin(6*t)+.14*heave,
  lean:.046*show+.097*invite-.056*wind+.059*reveal-.046*heave-.093*fold,
  bob:.041*show-.068*wind+.056*flick-.057*beat(1.315,1.836,2.562,5.457)+.062*heave-.098*fold,
  tilt:-.084+.157*invite-.151*wind+.267*reveal-.127*roar+.122*heave,
  nod:.041+.228*tuck+.101*beat(.497,1.736,2.713,5.43)-.125*reveal-.158*laugh+.143*heave+.365*fold,
  turn:.173-.296*tuck+.13*invite-.161*reveal-.246*roar,
  look:.819-.995*tuck-.374*reveal,lookY:.117+.868*tuck-.211*invite+.13*roar,
  blink:Math.min(1,blink(.256,1.506,2.947,3.877,4.557,5.916)+laugh*(.84+.21*heave)),
  smile:.137+.424*invite+.942*smirk,brow:invite+.751*reveal,stern:.226*smirk,
  open:Math.max(lip('cap',.594,.902,1.148,2.12,2.66,5.431),laugh*(.4+.56*heave)),
  round:beat(1.919,2.173,5.336)>.59?.83:0,
  squash:.059*wind-.053*flick+.054*heave+.061*fold,
  left:arm([-.413+.178*show-.289*invite+.31*laugh,-.134+.382*show+.404*invite+.138*laugh,.335+.162*show+.107*invite+.163*laugh],
    [-.662-.061*invite,-.072+.093*invite,.102+.063*laugh],invite>.28?'open':show>.35?'point':'fist',1.174*invite-1.116*show),
  right:arm([.289+.024*show-.094*reveal+.069*flick,-.311+.232*show+.229*reveal+.071*flick-.133*wind-.022*laugh,.617+.105*show+.133*reveal],
   [.526,-.203+.218*show+.238*reveal,.413]),
  book:[-.313+.284*show+.311*reveal-.29*flick,-.379+.154*reveal,-.18+.206*show+.147*reveal-.213*flick+.156*heave]
 }
 const question=hold(2.806,3.264,4.041,4.388),confuse=hold(2.179,2.707,4.362,4.883)
 const track=hold(5.084,5.474,5.753,6.012),brace=hit(5.965,.056)
 const smack=e(5.967,6.061),jolt=hit(6.076,.067),drop=e(6.29,6.926)
 const stare=e(6.855,7.229),glare=hold(7.667,8.071,8.764,9.183)
 const stun=hold(6.279,6.619,7.135,7.392),fedup=e(7.206,7.558)
 const checks={
  xyz:[.991,.085,2.647],yaw:-.31,seated:true,swing:-.047*Math.sin(4.2*t)+.173*jolt,
  lean:-.083*question+.047*track+.103*jolt-.045*glare,
  bob:-.051*beat(3.443,3.916,5.964)+.171*jolt-.066*hit(6.252)-.056*fedup,
  tilt:.037-.231*confuse+.082*question+.122*track-.108*smack+.158*stare-.119*glare,
  nod:.017+.182*show+.096*beat(3.242,3.714,3.951)-.179*track-.174*jolt+.186*drop-.177*stare,
  turn:-.176+.197*question+.29*track+.397*smack+.094*stare-.617*glare,
  look:-.804+.182*show+.351*track+.741*smack-.968*glare,
  lookY:.026+.813*show+.19*invite-.946*track+1.017*drop-1.034*stare,
  blink:Math.min(1,blink(.635,1.667,2.974,4.419,5.062,7.442,9.015)+hold(5.879,6.004,6.373,6.589)+.268*fedup),
  smile:.327-.823*confuse-.993*smack-.43*fedup,brow:1.145*confuse+.327*track-1.09*fedup,
  open:lip('checks',3.618,3.866),round:beat(3.248,3.731)>.53?.69:0,protest:true,
  shock:.318*track+.969*stun,sweat:e(6.654,7.22),stern:.77*fedup,
  squash:.09*brace-.119*jolt+.063*hit(6.222)+.034*fedup,
  left:arm([-.424-.264*question-.227*smack+.235*fedup,-.17+.433*question+.666*jolt+.376*smack-.253*fedup,.408+.029*question-.17*smack+.17*fedup],
   [-.624-.089*question,-.109+.21*jolt+.074*question,.139],question>.22||smack-fedup>.22?'open':'fist',1.111*question+.343*smack),
  right:arm([.46+.154*question+.238*smack-.389*fedup,-.111+.309*question+.483*smack+.45*jolt-.399*fedup,.365-.132*smack+.23*fedup],
   [.617+.142*smack,-.073+.26*jolt,.157],question>.21||smack-fedup>.22?'open':'fist',-1.018*question-.689*smack)
 }
 let cam
 function shot(eye,at,fov,aperture=128,roll=0){cam={eye,at,fov,aperture,roll}}
 if(t<1.567){
  const a=e(0,1.637)
  shot([.355-.829*a,2.296-.227*a,11.21-.516*a],[-.034-.022*a,1.601+.186*a,2.571],46.38)
 }else if(t<3.033){
  const a=e(1.52,3.099)
  shot([-.221+.365*a,1.982-.198*a,7.826-.307*a],[-.891,1.949,2.558],44.17,91)
 }else if(t<4.367){
  const a=e(3.023,3.543)
  shot([.964-.173*a,2.43+.075*a,7.837-.465*a],[.95,1.988+.107*a,2.537],43.9,92,-.043*a)
 }else if(t<5.433){
  const a=e(4.465,5.374)
  shot([-.248+.201*a,2.11-.217*a,7.872-.131*a],[-.902,1.894,2.579],44.037,96)
 }else if(t<6.25){
  const a=e(5.489,6.092)
  shot([-.206+.315*a,2.21,10.837-.081*a],[.027,1.894+.011*a,2.56],47.1,122,-.058*jolt)
 }else if(t<7.533){
  const a=e(6.248,6.984)
  shot([.639+.39*a,2.323+.134*a,7.698-.614*a],[.997,2.176+.165*a,2.561],45.32,88,.059*(1-a))
 }else{
  const a=e(7.533,9.432)
  shot([-.219+.573*a,1.869+.193*a,11.066+.329*a],[0,1.66,2.644],46.8,113,.018*heave)
 }
 return {day:true,cam,cap,checks,props:{cap,checks}}
}
