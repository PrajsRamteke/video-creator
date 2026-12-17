import {ease,pi,mix} from './kit.js'
export function direct(t,talk){
 const ramp=(a,b)=>ease(t,a,b),beat=(c,w)=>Math.exp(-(((t-c)/w)**2))
 const warn=ramp(1.35,1.79),second=ramp(2.94,3.35),pop=beat(2.51,.174),wag=beat(3.59,.13)-beat(3.94,.16)
 const day=t>4.46,ask=ramp(5.9,6.41)-ramp(6.88,7.31),reply=ramp(7.54,8.09),shrug=beat(8.36,.39)+beat(9.53,.28),joke=ramp(8.88,9.45)
 const dad={xyz:[-1.37,0,3.12],yaw:.391,turn:.203,nod:.22+.08*pop,look:.95,lookY:.79,
  lean:.073*warn+.065*pop-.076*joke,bob:.018*Math.sin(t*5)-pop*.073+.048*talk('dad',t),tilt:.046-.136*pop+.061*second,
  open:talk('dad',t),brow:day?ask:.56*second,blink:beat(2.97,.055)+beat(6.039,.044),
  left:{end:[-.408,-.142,.182],elbow:[-.665,.033,.061]},right:day?{end:[.602+.024*ask,-.23+.427*ask,.21],elbow:[.58,-.142,.049],angle:-1.15,mode:ask>.16?'open':'fist'}:
  {end:[.6+.16*warn-.126*second,.005+.242*warn-.073*pop,.298],elbow:[.539,-.066,.142],angle:-1.57+.311*warn+.911*second+.283*wag,mode:'point'}}
 const son={xyz:[.395,0,3.19],yaw:-.389,turn:-.15,nod:-.185+.26*beat(7.43,.265),tilt:-.09+.146*reply-.16*joke,
  look:-.912,lookY:-.69,open:talk('son',t),smile:-.415+joke*1.32,brow:-.573+.76*reply,blink:beat(1.58,.056)+beat(2.64,.052)+beat(4.14,.056)+beat(7.43,.095)+beat(8.85,.048),
  lean:.121*pop+.077*warn-.144*joke,bob:.023*Math.sin(t*5)-.059*pop+.086*shrug,
  left:{end:[-.555-.196*reply,-.352+.443*reply+.147*shrug,.173],elbow:[-.558,-.113,.04],angle:.8,mode:reply>.2?'open':'fist'},
  right:{end:[.546+.197*shrug,-.341+.566*shrug,.084],elbow:[.571,-.133,.079],angle:-1,mode:shrug>.27?'open':'fist'}}
 const angle=day?.495-1.144*ramp(5.97,10.8):-.574+1.141*ramp(1.17,4.473)
 const push=ramp(9.12,10.45)
 const d=day?7.9-3.49*push:8.41-.82*ramp(1.23,4.39)
 let cam={eye:[-.49+d*Math.sin(angle),2.173+.813*Math.cos(1.92*angle)+.46*push,3.17+d*Math.cos(angle)],at:[-.49+.893*push,1.522+.112*push,3.193],fov:45-15*push,aperture:157,exposure:day?1.03:1.25}
 if(!day){
  // Footsteps draw the son's eyes off the page before Dad delivers the warning.
  const enter=ramp(.03,1.4),up=ramp(.83,1.48),scratch=Math.sin(t*29)*(1-up)
  const stride=Math.sin(2*pi*(t-.24)/.85)*(1-ramp(1.02,1.44))
  Object.assign(dad,{xyz:[-2.36+1.56*enter,0,.65],yaw:.565,turn:.382,
    step:stride,bob:dad.bob+.071*Math.abs(stride),nod:.13+.097*pop-.072*second,
    tilt:dad.tilt+.119*wag,lookY:.25,lean:.071*warn+.094*pop-.051*second,
    squash:.057*pop-.035*beat(2.73,.092)})
  dad.right.end=[.45+.129*warn-.094*second,-.253+.498*warn+.073*pop,.292+.132*warn]
  dad.right.angle=-2.72+1.64*warn+.861*second+.393*wag
  dad.right.mode=warn>.19?'point':'fist'
  Object.assign(son,{xyz:[1.046,.707,.188],yaw:-.035,school:false,seated:true,
    lean:.033*scratch+.04*pop,nod:.534-.578*up,turn:-.948*up,look:-.13-.71*up,lookY:.834-1.15*up,
    blink:beat(.923,.075)+beat(2.76,.074)+beat(4.18,.067),tilt:-.14*up+.07*scratch,
    sweat:ramp(1.95,2.94),squash:.075*beat(2.97,.09),smile:-.21-.41*up,
    left:{end:[-.451,-.185,1.084],elbow:[-.587,-.201,.497],angle:-1.4},
    right:{end:[.32+.052*scratch,.153+.089*up,1.19+.073*Math.sin(t*11)],elbow:[.554,-.129,.594]},pencil:[-.31,0,-.366]})
  const widen=ramp(.1,1.37)
  if(t<1.433)cam={eye:[-.43-1.02*widen,3.05,4.04+2.31*widen],at:[.98-.79*widen,2.065-.126*widen,.344],fov:39+6*widen,focus:[.91,2.2,.66],exposure:1.12}
  else if(t>=2.967&&t<3.333)cam={eye:[-1.27,2.79,3.81],at:[.887,2.361,.347],fov:31-1.8*ramp(2.967,3.33),focus:[.676,2.47,.449],aperture:126}
  else{
   const arc=ramp(1.43,4.46)
   cam={eye:[.19+1.51*arc,2.29+.16*arc,5.29-.407*arc],at:[-.484,2.019,.747],fov:39.8-3*arc-.71*pop,focus:[-.293,2.29,1.08],aperture:145,exposure:1.36}
  }
 }else{
  // The close-up of the result turns into the two-shot from the approved sample.
  const pull=ramp(4.65,6),settle=beat(5.61,.159),raise=ramp(8.96,9.482)
  const lift=.144*(1-pull)+.095*shrug
  son.report=[-.075,.614-.484*pull+.231*raise,-.148+.173*settle-.083*raise]
  son.right={end:[.553,-.14+lift-.162*pull+.07*raise,.873],elbow:[.598,-.081,.391]}
  son.nod+=.394*(1-pull)+.172*beat(8.94,.146)
  son.lookY+=1.33*(1-pull)+.942*beat(8.94,.126)
  son.bob+=.041*settle
  son.squash=.051*beat(7.447,.108)-.029*shrug
  dad.lookY+=.31*(1-pull)
  dad.nod+=.245*(1-pull)
  dad.brow+=.77*beat(8.823,.222)
  if(t<6){
   const move=(a,b)=>mix(a,b,pull)
   cam={eye:[move(1.189,cam.eye[0]),move(1.57,cam.eye[1]),move(5.981,cam.eye[2])],
    at:[move(.306,cam.at[0]),move(.983,cam.at[1]),move(3.786,cam.at[2])],fov:move(39,45),
    exposure:1.03,aperture:80}
  }
  if(t>=10.867){
   const hit=ramp(10.867,11.087),bounce=beat(11.11,.074),drop=ramp(11.17,11.44)
   Object.assign(dad,{shock:hit,turn:.264-.231*hit,look:.87-.89*hit,lookY:.61-.63*hit,
    lean:-.147*hit,nod:.173-.335*hit+.156*drop,tilt:.053+.097*bounce-.086*drop,
    bob:.13*hit+.13*bounce-.061*drop,squash:.12*beat(10.912,.049)-.106*bounce+.026*drop})
   cam={eye:[.65,2.26,6.26],at:[-1.397-.119*hit,2.115+.265*hit,3.154],fov:58-18*hit-2.6*bounce,
    aperture:84,focus:[-1.145,2.47,3.529]}
  }
 }
 return {dad,son,day,cam}
}
