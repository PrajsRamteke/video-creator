import {ease,mix,pi} from './kit.js'
export function direct(t,talk){
 const r=(a,b)=>ease(t,a,b),hit=(a,w)=>Math.exp(-(((t-a)/w)**2))
 const da=talk('dad',t),sa=talk('son',t)
 const chest=r(.12,.54)-r(1.35,1.81),first=r(1.57,2.05)-r(3.07,3.61),yes=hit(6.05,.206)
 const q=r(3.54,4.06)-r(5.3,5.82),hand=r(4,4.45)-r(5.43,5.98),punch=r(6.69,7.19),shrug=r(7.46,8.12)-r(9.06,9.56)
 const caught=r(9.21,9.45),snap=hit(9.4,.093),drop=r(9.48,9.87)+.132*hit(9.874,.05)-.034*hit(9.958,.056)
 const dad={xyz:[-1.37,0,3.12],yaw:.363,turn:.145+.111*q-.338*caught,nod:.156-.258*first-.123*chest+.158*yes-.239*caught+.158*drop,
  look:.873-.872*caught,lookY:.71+.164*first-1.04*caught+1.18*drop,pride:1-caught,tilt:-.078*chest+.131*first-.081*q-.104*snap+.051*drop,
  open:da,smile:.79-.97*caught,brow:.32+.43*q,medal:true,swing:.095*Math.sin(t*6)*first+.25*snap-.13*drop,
  shock:caught,drop,blink:hit(.746,.057)+hit(3.396,.064)+hit(5.78,.053)+hit(8.14,.058),
  squash:.054*yes-.093*snap+.076*hit(9.87,.082),bob:.06*da+.112*first-.065*yes+.132*snap-.097*drop,
  lean:.107*chest-.086*first+.062*q-.084*caught,
  left:{end:[-.402,-.156,.16],elbow:[-.688,.035,.097]},
  right:{end:[.537-.272*chest+.112*first,-.315+.463*chest+.633*first+.485*yes,.154+.318*chest+.153*first],elbow:[.569,-.168,.084],angle:-2.37+3.21*chest+2.24*first+1.42*yes,mode:first>.13?'point':yes>.12?'open':'fist'}}
 const walk=r(0,.604)
 dad.xyz[0]-=.311*(1-walk)
 dad.step=hit(.091,.056)-hit(.452,.103)
 dad.bob+=.076*Math.abs(dad.step)
 const son={xyz:[.395,0,3.19],yaw:-.396,turn:-.169+.065*shrug,nod:-.19+.198*hit(1.96,.29)+.127*hit(3.94,.135)+.114*hit(8.73,.149),
  open:sa,brow:-.74*q+.85*punch,smile:.4+.55*punch,tilt:-.052+.176*q-.191*shrug,look:-.87+.794*hit(7.45,.21),lookY:-.71+1.435*hit(1.98,.26),
  blink:hit(1.394,.065)+hit(3.235,.058)+hit(5.81,.07)+hit(7.68,.046)+hit(9.28,.062),
  lean:-.092*q+.043*shrug,bob:.058*sa+.033*q+.112*shrug,squash:.051*hit(8.71,.126),sly:punch,
  left:{end:[-.567-.136*shrug,-.354+.655*hand+.584*shrug,.174+.141*hand],elbow:[-.56,-.154,.079],mode:hand>.16?'point':shrug>.14?'open':'fist',angle:2.49-2.26*hand-1.41*shrug},
  right:{end:[.527+.192*shrug,-.322+.582*shrug,.134],elbow:[.594,-.11,.051],mode:shrug>.14?'open':'fist',angle:-1.143}}
 const a=-.385+.804*r(.48,3.341),d=7.75
 let cam={eye:[-.49+d*Math.sin(a),2.92-.936*first,3.17+d*Math.cos(a)],at:[-.49,1.552,3.17],fov:46-3*first,aperture:141}
 if(t<1.44)cam={eye:[.686,1.379+.567*r(0,1.44),7.75],at:[-1.244,1.949,3.21],fov:40-1.6*chest,focus:[-1.11,2.198,3.57]}
 else if(t>=3.35&&t<5.75)cam={eye:[-1.37-.81*r(3.36,5.75),2.539,7.058],at:[.309,1.479,3.221],fov:41-4*hand,focus:[.158,1.768,3.52]}
 else if(t>=5.75&&t<6.63)cam={eye:[.726,2.05,7.37],at:[-1.243,2.01,3.145],fov:39-1.59*yes,focus:[-1.11,2.248,3.611]}
 else if(t>=6.63&&t<9.22){
  const z=r(6.79,8.68)
  cam={eye:[-2.63+1.23*z,2.684,10.43-3.67*z],at:[-.485+.815*z,1.566,3.21],fov:46-5.6*z,focus:[.115,1.76,3.54],aperture:137}
 }else if(t>=9.22)cam={eye:[-.249,2.271,6.98],at:[-1.386,2.047+.094*snap-.115*drop,3.16],fov:52-10*caught-2*snap,roll:-.052*snap,focus:[-1.244,2.278,3.586],aperture:105}
 return {cam,day:true,dad,son}
}
