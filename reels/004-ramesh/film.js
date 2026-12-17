import {mix,ease,pi} from './kit.js'
const sin=Math.sin
export function direct(t,talk){
 const day=t>=4.4333
 const ramp=(a,b)=>ease(t,a,b),pulse=(a,d)=>Math.exp(-(((t-a)/d)**2))
 const blink=(...times)=>Math.max(...times.map(a=>pulse(a,.052)))
 const warn=ramp(1.28,1.77),fail=pulse(2.52,.18),second=ramp(2.69,3.18),shocked=ramp(10.83,11.09)
 const walk=ramp(4.41,5.53)
 const ask=ramp(5.88,6.42)-ramp(6.91,7.31), wag=pulse(3.71,.127)-pulse(4.04,.106)
 const scold=ramp(3.18,3.52)-ramp(4.22,4.51),sigh=pulse(7.46,.17)
 const impact=ramp(10.86,11.07),snap=pulse(11.056,.084),drop=ramp(11.18,11.41)
 const dadVoice=talk('dad',t),sonVoice=talk('son',t)
 const dad={
  xyz:day?[-1.06,0,3.28]:[-1.18-1.14*ramp(1.35,.06),0,.04],yaw:day?.57:.65,
  offset:[.085*sin(6*t)+.132*fail-.12*shocked,.042*sin(t*4)-.09*fail+.15*shocked+.057*snap+.075*dadVoice,.135*warn+.15*fail-.23*shocked],
  turn:day?.31-.29*shocked-.052*ask:.26-.085*second,nod:day?.26-.25*shocked+.096*ask-.105*snap:.24+.14*fail-.102*dadVoice-.097*scold,tilt:.052*sin(t*4)-.085*fail+.12*ask+.086*scold-.112*drop,
  blink:blink(.48,2.94,5.52,6.94,9.04),lookX:.136-.14*shocked,lookY:-.087+.16*shocked,
  anger:day?.34+shocked*.41-.75*snap:.72+.26*fail-.35*scold,arch:day?.74*(1-shocked):.2+.6*scold,
  wide:shocked+.39*snap,open:dadVoice*.85+.49*pulse(11.066,.099)+.093*drop,smile:-.35,droop:drop,
  purse:.63*pulse(2.255,.109)+.45*pulse(3.36,.07)+.51*pulse(6.29,.112),
  left:{at:[-.51-.182*ask,-1.5+.363*ask,.32+.432*ask],curl:.77-.57*ask,rot:[1.545*ask,0,2.42-2.1*ask]},
  right:day?{at:[.62+.14*ask,-1.48+.664*ask,.47+.401*ask],rot:[1.4*ask,-.35,-2.65+2.11*ask],curl:.73-.56*ask}:{at:[.534-.255*scold,-1.53+warn*.86+.149*fail-.149*scold,.36+.64*warn-.36*scold],point:true,rot:[.21+.95*(1-second)-.21*scold,.56,-.09+.45*wag]}
 }
 const read=ramp(.78,1.52),retort=ramp(7.53,8.02),cheek=ramp(8.91,9.3),reveal=ramp(9.31,9.72)
 const shrug=pulse(8.335,.327),beat=pulse(9.402,.151),jab=pulse(10.365,.137)
 const son={
  xyz:day?[1.08+1.91*(1-walk),0,3.35]:[1.024,.16,.217],yaw:day?-.6:-.078,
  turn:day?-.164*retort+.105*beat:-.845*read+.12*pulse(3.13,.126),nod:day?.26-.385*retort+.051*cheek-.065*sonVoice+.109*jab+.098*beat:.47-.76*read,
  tilt:day?.074*sin(5*t)*retort+.13*cheek+.127*shrug-.17*jab:.093*sin(6*t),
  offset:[.05*sin(6*t),day?.082*sin(14*t)*(1-walk)+.035*sin(7*t)+.068*sonVoice-.096*sigh+.099*shrug:-.1+.062*read+.073*pulse(3.18,.14),.061+.06*sin(4*t)-.179*pulse(3.165,.15)],
  lookX:day?-.135+.133*ramp(8.37,8.51)-.155*ramp(8.78,9.1):-.18*read,lookY:day?-.131+.219*retort-.263*pulse(9.554,.141):-.092+.257*read,school:day,
  open:sonVoice*.81+.067*sigh,purse:.39*pulse(8.099,.07)+.61*pulse(9.216,.077),anger:day?-.33+.78*cheek:0,blink:blink(.87,2.6,4.18,5.19,7.44,8.94),wide:day?-.38+.71*retort:.08+.71*read,arch:cheek*.84,smile:day?-.57+1.42*cheek:-.4*read,
  left:day?{at:[-.591-.092*shrug,-1.53+.451*retort+.31*shrug+.39*beat,.35+.49*retort],rot:[.6+.77*shrug,-.55,2.51-1.79*retort-.66*beat],curl:.67-.47*retort+.33*beat,point:beat>.22}:{at:[-.453,-1.019,.99],rot:[1.25,0,0],curl:.215},
  right:day?{at:[.694,-1.76+.555*reveal+.047*jab,.962-.212*reveal],rot:[-.052,.24,-.126],show:true}:{at:[.267+.09*sin(24*t)*(1-read),-.94+.083*read,1.01+.057*sin(10*t)],rot:[.11,0,-.716],pencil:true}
 }
 let cam
 if(t<1.46)cam={eye:[-1.52,3.23,7.49-t*.33],at:[.745-.72*ramp(.6,1.46),2.018,.33],fov:45,aperture:92}
 else if(t>=2.965&&t<3.317)cam={eye:[-1.58,3.08,4.499],at:[.861,2.271,.317],fov:34,focus:[.539,2.57,.855]}
 else if(!day)cam={eye:[1.098,2.784,5.56],at:[-.789,2.547,.343],fov:40-1.1*warn-1.31*second,focus:[-.49,3.11,.735]}
 else if(t<6.06)cam={eye:[.27,3.75,11.61-.27*walk],at:[.067,1.94,3.38],fov:50,aperture:84}
 else if(t<7.19)cam={eye:[.398,2.45,8.51],at:[-.811,2.651,3.577],fov:41-2.63*(t-6.05),focus:[-.51,3,4.09]}
 else if(t<10.867)cam={eye:[-.362,2.778,7.96],at:[.884,1.903-.021*reveal,3.54],fov:38-3*retort+4*reveal,focus:[.721,2.32,3.95]}
 else cam={eye:[1.04,3.3,6.51],at:[-1.09,3.177+.067*impact,3.415],fov:53-11*impact-3*snap,focus:[-.445,3.374,3.92],aperture:54}
 return {day,dad,son,cam}
}
