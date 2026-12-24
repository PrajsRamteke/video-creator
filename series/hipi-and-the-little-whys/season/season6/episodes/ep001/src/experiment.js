// The little red clue. The two lanes are concentric in the camera's
// perspective and all three runs share the same start, lens and acceleration.
import * as T from 'three'
import * as P from './props.js'

const {sin,cos,min,max,abs,PI}=Math
const mix=(a,b,q)=>a+(b-a)*q
const clip=a=>min(1,max(0,a))
const smooth=a=>clip(a)**2*(3-2*clip(a))
const start=-2.12, long=2.29, flower=.25, stop=.135, near=.76, far=-.76
const entry=flower-1.24
const kits=new WeakMap()

function tools(extra){
 const twig=P.group(extra),grooves=P.group(extra),fibre=P.group(extra),glint=P.group(extra)
 P.tube(twig,0x723021,[[0,0,0],[.016,.22,0],[-.071,.479,0]],.022,.004)
 P.tube(twig,0x944325,[[.012,.185,0],[.129,.339,0],[.153,.395,0]],.016,.003)
 P.tube(twig,0x90402a,[[.008,.26,0],[-.111,.29,0],[-.144,.34,0]],.014)
 for(const [x,y] of [[-.07,.49],[.135,.405],[-.159,.348]]){
   P.ball(twig,0x2856e7,x,y,.02,.072,.077,.071,.006)
   P.ball(twig,0xc9fdff,x+.022,y+.029,.081,.018,.015,.009)
   const leaf=P.ball(twig,0x16a36d,x+.065,y-.049,.012,.081,.032,.023)
   leaf.rotation.z=.39
 }
 for(let j=-1;j<=1;j+=2){
   for(let k=-1;k<=1;k+=2){
     // A pair of blue furrows in the snow, with brighter kicked-up rims.
     const color=new T.MeshBasicMaterial({color:0x7396de,transparent:true,opacity:.45,depthWrite:false})
     const z=j*near+k*.694
     P.ball(grooves,color,0,.004,z,2.95,.005,.027)
     P.ball(grooves,0xd3e9fb,0,.003,z+.027,2.94,.021,.019)
   }
 }
 const loops=[],under=[]
 for(let i=0;i<21;i++){
   const x=(i-10)*.041
   const knot=P.group(fibre,x,.027,0)
   const thread=i%2?0x6ad793:0x0e9d79
   P.tube(knot,thread,[[-.016,0,0],[-.012,.036,.004],[.001,.047,0],[.017,.036,-.002],[.018,0,0]],.007)
   loops.push(knot)
 }
 for(let i=0;i<8;i++){
   const granule=P.ball(fibre,0xf7faff,0,0,0,.006+i%3*.003)
   under.push(granule)
 }
 // Graphic echo of the actual runner on the glossy cap.
 P.tube(glint,0xffac97,[[-.114,0,.027],[.037,0,.027],[.077,0,0],[.059,0,-.045],[.027,0,-.045],[.021,0,-.023]],.009)
 P.tube(glint,0xcf162a,[[-.115,.003,.011],[.03,.003,.011],[.051,.003,.002]],.01)
 const kit={grooves,twig,fibre,loops,under,glint}
 kits.set(extra,kit)
 return kit
}

// Integrate identical acceleration up to the change of surface. Acceleration
// ceases at the first mat contact, or much later on the flat snow. From
// there use fixed deceleration so the initial and final velocity match.
function slide(time,grip){
 const dt=max(time-.28,0),a=1.1,edge=grip?entry:.64,end=grip?stop:long
 const transition=Math.sqrt(2*(edge-start)/a)
 if(dt<transition)return start+.5*a*dt*dt
 const run=end-edge, braking=2*run/(transition*a),q=clip((dt-transition)/braking)
 return edge+run*(2*q-q*q)
}

export function experiment({n,t,u,E,K,beat,cam,put,cast,buttons,shadow,H,B,M,S,heap,mat,mark,lid,extra}){
 const {grooves,twig,fibre,loops,under,glint}=kits.get(extra)||tools(extra)
 extra.visible=true
 for(const obj of [grooves,twig,fibre,glint])obj.visible=false
 function parked(x=1.05,z=-3.43){
   buttons(x,z,0,1)
   put(heap,x-.21,0,z+.22,0,.57)
 }
 function tracks(z,berry=false,planted=1,matLift=0){
   put(grooves,0,0,0)
   put(mark,start-.224,0,0,0,1.07)
   put(mat,flower,matLift,z)
   if(berry)put(twig,long+.125,.025+.52*(1-planted),.31,.04,.96,.07+.17*(1-planted))
 }
 function cap(x,z,y=0,k=1,turn=0,tipping=0){
   put(lid,x,y,z,turn,k,0,tipping)
   shadow(x,z,.52*k,.49*k,y<=.033?y+.005:.008)
 }
 function reach(x,z,pick,face='think',gaze=.31){
   cast(H,x-.536,z-.723,0,{crouch:.85-.31*pick,nod:.30-.07*pick,tilt:-.06,gx:gaze,gy:-.84,mood:face,
     arms:[[-.38,.52,.24],[.535,.226+.487*pick,.713]]})
 }
 if(n===21){
   // The accidental first test is a shorter round trip.
   const v=clip((u-1.12)/2.53),stopAt=E(3.65,4.22)
   const x=.18-2.43*(4*v*(1-v))-.046*stopAt
   const p=E(.5,1.12),flick=E(1.12,1.31),look=E(3.45,4.18)
   put(mat,flower,0,0)
   cap(x,0,.027*smooth((x-entry+.06)/.21),1,2.4*v)
   cast(B,.859,-.694,-.02,{crouch:.91-.31*look,tilt:.16-.32*look,nod:.25,gx:-.97+.4*look,gy:-.74,mood:u<3.6?'think':'wow',
     arms:[[-.32-.13*p-.32*flick,.55-.42*p+.4*flick,.39+.29*p-.18*flick],[.46,.41,.24]]})
   cast(M,-1.21,-1.38,.31,{gx:.72,gy:-.82,nod:.28,arms:[[-.41,.44,.22],[.53,.45,.47]]})
   if(u<1.36)cam(-.04,.539,3.84-.43*p,.155,-.05,-.24,.028,42)
   else if(u<3.87)cam(x*.73-.15,.109,2.06,.245,-.04,0,.073,43)
   else cam(.492,.785,3.694-.23*look,.319,.112,-.21,0,39)
 }else if(n===22){
   const lift=E(.85,2.12),curl=E(2.42,3.71),again=beat(3.81,5.88)
   put(mat,flower,0,0)
   parked(1.28,-2.68)
   const x=.135-.165*lift+.066*again,y=.027+.827*lift
   cap(x,0,y,1,.14*lift,-.46*lift)
   cast(H,-.407,-.665,0,{crouch:.89-.61*lift,nod:.32-.18*lift,tilt:.12-.245*curl,gx:.32+.41*curl,gy:-.61,mood:u<1.6?'wow':'think',
     arms:[[-.53-.23*curl,.53+.38*curl,.28],[x+.407,y+.189-.111*lift,.666-.166*lift]]})
   if(u<.83){
     put(glint,x,.096+y,0,0,1)
     cam(x,.08,.545+.12*E(0,.88),.885,0,0,0,40)
   }else if(u<3.78)cam(-.297,1.16+.22*lift,2.67-.35*lift,.105,-.16,-.46,0,37)
   else cam(-.391,.72,3.88-.26*again,.46,.17,-.27,.016,47)

}else if(n===23){
   const q=E(.92,3.38)
   tracks(far,false,0,.277*(1-q))
   cap(start,near)
   parked()
   cast(M,.51,-1.613,.09,{gx:-.67,gy:-.56,mood:'happy',nod:.137+.149*q,arms:[[-.517,.83-.54*q,.391],[.405,.73-.435*q,.51]]})
   cast(B,-1.97,-1.72,.226,{gx:.47,gy:-.63,mood:'think',crouch:q,arms:[null,[.58,.763-.45*q,.47]]})
   cam(-.076,.349,6.492-.295*q,.842+.331*q,-.052)
 }else if(n===24||n===26){
   const wait=n===26,z=wait?far:near,lower=E(.328,1.339)
   tracks(far,wait)
   cap(start,z,.455*(1-lower))
   reach(start,z,1-lower,'soft',.52)
   if(!wait){
    cast(B,-1.162,-.294,-.276,{mood:'determined',gx:-.663,gy:-.744,nod:.291,crouch:.852,tilt:.131,arms:[[-.582,.756,.39],null]})
    if(u<2.77)cam(-1.919,1.32,3.889-.242*lower,.151,.226)
    else cam(-2.193,.224,1.973-.259*E(3,6),.297,.291,near)
   }else{
    cast(M,-.542,-1.55,.07,{gx:.045,gy:.08,mood:'happy',tilt:.187*beat(0,3),arms:[[-.521,.73,.389],[.568,.82,.31]]})
    cast(B,1.627,-1.674,-.349,{mood:'think',gx:-.97+1.59*smooth((sin(u*4)+1)*.5),gy:-.711,tilt:.19*cos(u*4)})
    if(u<2.61)cam(-.54,1.06,2.471+.33*E(.2,2.68),.028,0,-1.51)
    else cam(.081,.362,6.99-.524*E(2.61,6),.911,.024,0)
   }
 }else if(n===25||n===27||n===30){
   let grip=n!==25,z=n===27?far:near
   const x=slide(u,grip),ret=E(3.84,5.08),p=E(.22,.68)
   tracks(n===30?near:far,true,n===25?E(4.31,5.21):1)
   cap(x,z,grip?.027*smooth((x-entry+.199)/.364):0)
   reach(start,z,p,'wow',.86)
   let bx=n===30?2.21:-.839+2.92*E(.3,3.722)-(n===27?1.162*ret:0)
   cast(B,bx,-1.82,n===30?-.43:.418-.77*ret,{gx:clip((x-bx)/1.5+.5)*1.89-.95,gy:-.76,nod:.251,crouch:.366,mood:grip?'wow':'laugh',run:n===30?0:beat(.32,3.83)*.691,tilt:.151*ret})
   if(u<3.635)cam(.043,.221,6.583,.441,0,0,.034,39)
   else if(n===25)cam(1.986,.652,3.98-.45*ret,.285,.238,-.154)
   else cam(.64+(n===30?.52:.17)*ret,.617,4.951-.39*ret,.372,-.038,-.441)
 }else if(n===28){
   const d=E(.66,3.17),x=-1.374+1.126*d+.072*sin(13*t)*d
   put(mat,flower,0,0);cap(stop,0,.027)
   cast(B,-.877,-.695,.031,{gx:-.43+.91*d,gy:-.87,crouch:1,nod:.27,tilt:.17-.242*d,mood:'think',arms:[[-.492,.517,.338],[x+.862,.139,.68]]})
   if(u<3.754)cam(x+.15,.241,1.563+.535*d,.45,-.152,.03)
   else cam(-.719,1.138,2.53-.22*beat(3.77,6),.043,.173,-.558)
 }else if(n===29){
   let m=E(.591,4.361),h=.27*beat(.59,4.37)
   tracks(mix(far,near,m),true,1,h)
   const p=E(.544,4.514)
   const x=mix(stop,start,p)
   cap(x,mix(far,near,p),.027+.56*beat(.544,4.514))
   cast(M,.138,-1.892+1.435*m,.109,{gy:-.665,nod:.27,crouch:.97,arms:[[-.375,.15+h,.501],[.382,.175+h,.487]]})
   cast(H,-.689-1.775*p,-1.362+1.413*p,-.028,{walk:.591*beat(.55,4.52),mood:'soft',gy:-.662,nod:.303,crouch:.72,arms:[null,[x+.699+1.775*p,.18+2*h,.606]]})
   cam(-.18,.215,6.86-.626*m,1.041+.19*m,.024)
 }else if(n===31){
   const slide=E(.153,4.328),x=-.36+.549*slide
   put(mat,0,0,0);put(fibre,0,.002,.063)
   cap(x,0,.069)
   loops.forEach((loop,j)=>{const f=smooth((.183-abs((j-10)*.041-x))/.066);loop.rotation.z=-.791*f;loop.scale.y=1-.23*f})
   under.forEach((g,i)=>g.position.set(-.31+i*.028+.594*E(.13+i*.051,4.521+i*.171),.067+.016*abs(sin(t*8+i)),.102))
   if(u<4.372)cam(-.154+.201*slide,.086,.689,.058,-.033,.121,0,32)
   else cam(.089,.097,1.411+.293*E(4.4,6),.726,-.07)
 }else if(n===32){
   let q=E(.064,1.53),rub=.131*sin(t*6.5)*beat(1.21,4.668)
   cast(B,-.648,.02,.18,{gx:.62,gy:-.422,mood:'happy',tilt:-.133,arms:[null,[.442+.071*q,.731+.222*q+rub,.592]]})
   cast(H,.676,-.017,-.169,{gx:-.619,gy:-.619,nod:.178,crouch:.79,mood:'happy',arms:[[-.446-.141*q,.899+.059*q,.59],null]})
   if(u>1.54&&u<3.11)cam(0,.956,1.219,.143,.043,.481)
   else cam(-.016,1.27,3.327-.158*q,.047,-.072)
 }else{
   const p=E(2.445,4.409)
   parked(1.081,-1.664);put(mat,0,0,.417)
   cap(.135,.316,.038+.973*p,1+.188*p,.02,.28*p)
   cast(M,-1.462,-.631,.29,{gx:.762,gy:-.626+.732*p,mood:'soft',tilt:-.074,arms:[null,[.592,.785,.371]]})
   cast(B,-.33,-.367,.107,{gx:.614,gy:-.821+.711*p,mood:p>.52?'wow':'think',crouch:.819*(1-p),arms:[null,[.396,.119+.85*p,.682]]})
   cam(-.135+.192*p,.964+.19*p,4.871-1.29*p,.248-.204*p,-.147)
 }
}
