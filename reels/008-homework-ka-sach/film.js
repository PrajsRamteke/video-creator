import {ease,mix,pi} from './kit.js'
export function direct(t,talk){
 const r=(a,b)=>ease(t,a,b),hit=(a,w)=>Math.exp(-(((t-a)/w)**2))
 const da=talk('dad',t),sa=talk('son',t)
 const accuse=r(1.06,1.7)-r(2.54,3.06),who=r(5.25,5.56)-r(6.18,6.55)
 const shrug=r(3.38,3.95)-r(4.74,5.21),you=r(6.99,7.42)-r(8.16,8.48)
 const remember=r(8.29,8.653),night=t>=8.717&&t<9.366
 const close=r(9.586,9.951),release=r(9.714,10.22),hide=r(9.94,10.42)
 const dad={xyz:[-.536,0,1.31],yaw:.844,turn:.115+.349*who-.227*remember,nod:.343-.179*accuse-.295*who+.207*hide,
  open:da,brow:.71*who-.71*accuse,look:.672+.205*who-.798*remember,lookY:.542-.641*who+.307*hide,
  blink:hit(.81,.062)+hit(3.64,.062)+hit(5.216,.059)+hit(9.95,.078),
  lean:.098*accuse+.108*who-.011*remember,bob:.059*da-.076*hit(2.34,.134)+.064*who-.091*hide,tilt:-.121*accuse+.141*who-.14*hide,
  sweat:remember,shock:.62*remember-.42*hide,smile:-.43+.918*hide,
  left:{end:[-.404,-.17,.161],elbow:[-.67,.04,.19]},
  right:{end:[.522,.352+.034*accuse+.14*who,.398+.105*who],elbow:[.536,-.137,.201],angle:-1.19-.297*accuse+.911*who,mode:who>.19?'open':'point'}}
 dad.xyz[0]-=.331*(1-r(.427,1.07))
 dad.step=hit(.574,.086)-hit(.923,.097)
 dad.bob+=.058*Math.abs(dad.step)
 const son={xyz:[1.046,.707,.188],yaw:-.071,school:true,seated:true,turn:-.77+.613*hit(4.06,.319),nod:-.021+.421*hit(4.06,.319)+.145*hit(7.827,.126),
  open:sa,brow:.43*shrug+.621*you,smile:-.461+.797*r(6.54,7.16),tilt:.036-.122*shrug+.115*you,look:-.768,lookY:.121+.846*hit(4.06,.306),
  blink:hit(1.66,.052)+hit(3.064,.049)+hit(5.91,.066)+hit(8.362,.068),sly:you,
  lean:-.046*you+.026*shrug,bob:.042*sa+.092*shrug,squash:.061*hit(5.7,.179),
  left:{end:[-.502-.204*shrug-.156*you,-.143+.311*shrug+.295*you,.953-.626*shrug-.44*you],elbow:[-.551,-.122,.493],mode:you>.13?'point':shrug>.18?'open':'fist',angle:1.471-.397*shrug},
  right:{end:[.466+.218*shrug,-.147+.32*shrug,1.01-.625*shrug],elbow:[.537,-.114,.556],mode:shrug>.23?'open':'fist',angle:-.916}}
 // Open on the zero. Tilt up to see who is asking about it.
 let cam
 if(t<.614)cam={eye:[.586,3.25,1.807],at:[.647,1.496,1.327],fov:42-6*r(0,.62),aperture:29}
 else if(t<3.013){
  const sweep=r(.61,3)
  cam={eye:[-.31+1.047*sweep,2.909,7.73],at:[.244,1.963,.781],fov:47-4*sweep,focus:[-.101,2.17,1.486],aperture:110}
 }else if(t<5.239)cam={eye:[-.484-.261*r(3,5.25),2.79,4.655],at:[.887,2.123,.419],fov:37-2.3*shrug,focus:[.766,2.406,.573],aperture:126}
 else if(t<6.52)cam={eye:[2.603,2.28,4.849],at:[-.366,2.099,1.409],fov:43-2.35*who,focus:[-.042,2.239,1.646],aperture:123}
 else if(t<8.717){
  const dolly=r(6.51,8.48)
  cam={eye:[-.29-.314*dolly,3.011,5.472-1.358*dolly],at:[.94,2.078+.236*dolly,.359],fov:39-3.6*dolly,focus:[.793,2.427,.591],aperture:128}
 }else if(night){
  // A warm flash of last night's homework, with Papa's pencil still scratching.
  const scribble=Math.sin(t*36),zoom=r(8.715,9.366)
  Object.assign(dad,{xyz:[1.006,.49,.196],seated:true,yaw:0,turn:0,tilt:.073*scribble,nod:.547,
   pride:1,shock:0,sweat:0,look:0,lookY:.91,bob:0,lean:0,smile:.762,
   pencil:[-.32,0,-.358],right:{end:[.219+.099*scribble,.116,.976],elbow:[.612,-.078,.464]},
   left:{end:[-.409,-.185,.919],elbow:[-.599,-.161,.563]}})
  son.xyz=[22,0,0]
  cam={eye:[-.281,3.331,5.06-1.324*zoom],at:[1,2.081,.551],fov:46-5*zoom,focus:[1,2.164,.941],aperture:49,roll:-.084+.119*zoom,exposure:1.37}
 }else{
  // Track the outside edge of the front cover. Release it at the balance point.
  const reach=r(9.349,9.597),a=Math.min(close,.327)*pi
  const x=.765-.721*Math.cos(a)+.744,y=1.476+.721*Math.sin(a)-1.254,z=1.29+.099*Math.cos(a)-1.31
  const u=x*Math.cos(dad.yaw)-z*Math.sin(dad.yaw),v=x*Math.sin(dad.yaw)+z*Math.cos(dad.yaw)
  const amount=reach*(1-release)
  dad.right={end:[mix(.482,u,amount),mix(.088-.312*release,y,amount),mix(.363,v,amount)],elbow:[.594,-.064+.16*amount,.384],angle:-1,mode:'fist'}
  son.left.end=[-.444,-.303,.487];son.right.end=[.456,-.263,.417]
  cam={eye:[.182,3.995,6.975],at:[.262,1.907,.96],fov:44-3.38*hide,focus:[.49,1.945,1.406],aperture:85}
 }
 const flash=hit(8.719,.042)+hit(9.359,.042)
 return {dad,son,cam,day:!night,props:{grade:!night,lampX:.889,close,memory:night?.718:0,flare:flash*.764}}
}
