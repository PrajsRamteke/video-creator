import {ease,mix,pi} from './kit.js'
export function direct(t,talk){
 const r=(a,b)=>ease(t,a,b),hit=(a,w)=>Math.exp(-(((t-a)/w)**2))
 const da=talk('dad',t),sa=talk('son',t)
 const read=1-r(1.18,1.83),woah=hit(1.16,.169),ask=r(1.89,2.38)-r(3.06,3.51),again=r(6.24,6.72)-r(7.68,8.09)
 const switchOff=r(4.89,4.948),snap=hit(4.907,.083),cue=r(4.104,4.571)-r(5.013,5.446)
 const smug=r(8.47,8.971),shrug=r(8.614,9.069)-r(9.593,9.906)
 const away=r(7.93,8.694),silent=r(9.732,10.05),turn=r(9.966,11.088),flinch=hit(11.066,.151)
 const dad={xyz:[-1.37,0,3.12],yaw:.368-.92*away+.902*turn,turn:.256-.411*read-.452*away+.658*turn,
  nod:.173+.312*read-.122*woah-.225*hit(4.98,.246)+.146*away-.248*turn,
  look:.91-1.176*read-1.17*away+1.22*r(9.768,10.12),lookY:.661+.261*read-1.36*hit(5.075,.46)-.627*turn,
  blink:hit(1.382,.057)+hit(3.546,.05)+hit(4.981,.071)+hit(7.922,.063),
  open:da,shock:.409*woah+.356*hit(5.23,.27)+.678*silent,brow:-.719*ask+.782*again+.32*read,
  tilt:.053-.129*read+.119*woah+.091*again-.133*turn,lean:.084*ask-.071*woah-.054*away+.109*turn,
  bob:.043*da+.105*woah+.036*again-.046*away+.048*flinch,squash:.087*snap-.046*flinch,
  sweat:r(10.654,11.243),
  bill:[-.068,.182-.421*read+.37*away-.285*turn,.129+.144*woah-.093*ask],
  left:{end:[-.532,.077*read-.357*(1-read)+.051*silent,.884-.207*away],elbow:[-.611,-.161,.372]},
  right:{end:[.53+.091*ask+.155*again,-.224+.385*read+.489*ask+.484*again,.192+.322*read],
    elbow:[.573,-.111,.109],mode:ask+again>.17?'open':read>.14?'point':'fist',angle:-1.163-.545*read+.361*again}}
 dad.xyz[0]-=.251*(1-r(.813,1.589))
 dad.step=hit(.982,.109)-hit(1.431,.116)+hit(8.116,.097)-hit(10.292,.121)
 dad.bob+=.068*Math.abs(dad.step)
 const son={xyz:[.463,0,3.287],yaw:-.358,school:false,turn:-.223+.782*cue-.072*turn,
  nod:-.147-.214*cue+.151*hit(5.62,.128)+.091*shrug,look:-.84+1.589*cue+.591*shrug,lookY:-.61-.245*cue+.583*shrug,
  tilt:.113-.143*cue-.239*shrug,open:sa,smile:.092+.65*smug+.237*switchOff,blink:hit(.72,.056)+hit(2.91,.068)+hit(4.917,.091)+hit(8.332,.064)+hit(9.911,.062),
  sly:smug,brow:-.3+.497*cue+.79*smug,lean:.072*cue-.057*shrug,bob:.057*sa+.094*shrug+.076*cue-.065*snap,
  left:{end:[-.526-.116*shrug,-.328+.607*shrug+.399*hit(3.94,.318),.196+.166*hit(3.94,.318)],elbow:[-.539,-.16,.103],angle:1.37-.342*shrug,mode:shrug>.14?'open':'fist'},
  right:{end:[.564+.178*cue+.117*shrug,-.317+.71*cue+.613*shrug,.162],elbow:[.607,-.152+.194*cue,.062],angle:-1.34+.981*cue-.69*snap,mode:snap>.53?'fist':cue>.25?'point':shrug>.15?'open':'fist'}}
 let cam
 const exposure=1.29+.525*switchOff
 if(t<3.366){
  const open=r(.4,1.93),theta=.152-.465*r(1.271,3.41)
  cam={eye:[mix(-1.499,-.449+8.021*Math.sin(theta),open),mix(1.323,2.984,open),mix(6.69,3.2+8.021*Math.cos(theta),open)],
    at:[mix(-1.471,-.461,open),mix(1.351,1.527,open),mix(3.846,3.205,open)],fov:37+11*open,aperture:119,exposure}
 }else if(t<6.14){
  const pan=r(3.383,5.181)
  cam={eye:[-1.336+1.709*pan,2.049,7.696+.568*pan],at:[.465+.127*cue,1.536+.139*cue,3.34],
   fov:39+3.031*cue,exposure,focus:[.354,1.76,3.658],aperture:110}
 }else if(t<8.226){
  const dolly=r(6.163,8.156)
  cam={eye:[.085+.823*dolly,2.038+.33*dolly,8.197-.797*dolly],at:[-1.177,1.936,3.213],fov:43-4*dolly,exposure,focus:[-1.025,2.216,3.53]}
 }else if(t<9.716){
  const z=r(8.367,9.423)
  cam={eye:[-1.493+.647*z,2.447,7.586-.54*z],at:[.388,1.51+.13*z,3.326],fov:42-5*z,aperture:112,exposure,focus:[.232,1.824,3.648]}
 }else{
  const slow=r(9.805,11.26)
  cam={eye:[.372+.793*slow,2.77-.611*slow,8.053-1.633*slow],at:[-1.383+.074*slow,1.983+.249*slow,3.194],
    fov:43-2*slow,aperture:113,exposure,focus:[-1.242,2.28,3.639],roll:-.053*slow}
 }
 return {dad,son,day:false,cam,props:{dark:switchOff}}
}
