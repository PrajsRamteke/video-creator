import * as T from 'three'
import {home as coast} from './beach.js'
import {group,mat,egg,cyl,ring,box,tube,mesh,canvas,pi,ease,clamp} from './kit.js'

const ink='#25213a',gold='#ffbf42',uniform='#c69155'
function star(p,x,y,z,r){
 const s=new T.Shape()
 for(let i=0;i<10;i++){
  const a=pi*i/5,R=i%2?r*.48:r
  s[i?'lineTo':'moveTo'](R*Math.sin(a),R*Math.cos(a))
 }
 mesh(p,new T.ExtrudeGeometry(s,{depth:.01,bevelThickness:.005,bevelSize:.005,bevelSegments:2}),gold,x,y,z)
}
function cap(g){
 const peak=group(g,0,.573,0)
 cyl(peak,ink,0,0,0,.638,.589,.15).scale.z=.84
 egg(peak,'#b98147',0,.11,-.02,.731,.195,.603)
 egg(peak,ink,0,-.05,.434,.546,.043,.313)
 egg(peak,'#ffcc69',0,-.01,.514,.458,.018,.034)
 egg(peak,'#233754',0,.08,.564,.124,.142,.035)
 star(peak,0,.086,.596,.097)
}
function jacket(g){
 egg(g,uniform,0,-.005,0,.465,.626,.41)
 for(let s of [-1,1]){
  box(g,uniform,s*.34,.239,.006,.273,.165,.305,.07).rotation.z=-s*.32
  box(g,'#80503a',s*.344,.321,.049,.226,.052,.164,.015).rotation.z=-s*.32
  box(g,'#976032',s*.171,.018,.367,.194,.135,.026,.023).rotation.y=s*.29
  egg(g,gold,s*.17,.041,.386,.017,.017,.014)
  box(g,'#e4b87e',s*.106,.288,.346,.145,.21,.058,.026).rotation.z=s*.5
 }
 cyl(g,'#542f2b',0,-.215,0,.469,.433,.135).scale.z=.89
 box(g,gold,0,-.21,.408,.175,.103,.026,.017)
 star(g,.19,.173,.357,.075)
}
function stripes(g){
 const map=canvas(128,512,c=>{
  c.fillStyle='#fff3dc';c.fillRect(0,0,128,512)
  for(let i=0;i<12;i++){c.fillStyle=i%2?'#ec4146':'#12649c';c.fillRect(0,i*45,128,19)}
 })
 egg(g,mat('white',{map}),0,-.005,0,.465,.607,.403)
 egg(g,'#174576',0,.406,0,.377,.092,.321)
 const tie=group(g)
 // The wrist wraps and loose ends share the centre of both hands.
 for(let j=-1;j<=1;j++){
  const b=ring(tie,j?'#f4cd82':'#cd904a',0,-.107+j*.047,-.032,.136,.031)
  b.scale.x=1.65;b.rotation.x=pi/2-.24;b.rotation.y=.11*j
 }
 egg(tie,'#e0a754',.121,-.105,.108,.071,.074,.05)
 const ends=group(tie,.122,-.11,.105)
 for(const s of [-1,1]){
  tube(ends,'#ffe3a5',[[0,0,0],[.056*s,-.088,.042],[s*.084,-.214+.047*s,.045]],.023)
  for(let k=-1;k<=1;k++)tube(ends,'#ffebba',[[s*.084,-.21+.047*s,.045],[s*.091+k*.023,-.273+.047*s,.05+k*.011]],.009,6,8)
 }
 return q=>{tie.position.set(...q.knot);ends.rotation.z=q.swing}
}
export const cast={
 dad:{father:true,skin:'#82c95b',accent:'#39934e',size:1},
 son:{skin:'#ffaf37',accent:'#e56823',size:.882,costume:stripes,stubble:true},
 cop:{skin:'#51b7b5',accent:'#178899',blush:'#6eccba',size:1.105,hat:cap,costume:jacket}
}
export function home(scene){
 const surf=coast(scene)
 // Open the centre of the shoreline and turn the jeep into a patrol car.
 for(const o of scene.children){
  if(o.isGroup&&o.position.x===.17)o.position.x=7.54
  if(o.isGroup&&o.position.x===4.92)o.position.x=6.97
  if(o.isGroup&&o.position.x===-3.3){
   o.position.x=-3.67
   for(const m of o.children)if(m.material?.color?.getHexString()==='ed3525')m.material.color.set('#185390')
   box(o,'#f6efe0',-.55,1.05,.863,1.77,.257,.047,.02)
   for(let s of [-1,1])cyl(o,s>0?'#e9232d':'#367aff',0,2.22,s*.21,.113,.126,.187)
  }
 }
 const hut=group(scene,3.65,0,-1.6)
 hut.rotation.y=-.31
 box(hut,'#267883',0,1.51,0,3.32,3.02,1.94,.041)
 for(let j=-7;j<=7;j++)box(hut,'#33949b',.22*j,1.53,.976,.195,2.87,.049,.012)
 box(hut,'#fff4d5',0,1.514,1,2.46,1.465,.109,.057)
 box(hut,'#173d54',0,1.514,1.058,2.26,1.273,.041)
 for(let j=-3;j<=3;j++)box(hut,'#72bcbe',j*.311,1.514,1.091,.047,1.283,.044)
 box(hut,'#f4b24d',0,.737,1.1,2.792,.154,.372,.021)
 box(hut,'#254068',0,3.057,0,3.879,.215,2.56,.052)
 const sign=canvas(768,160,c=>{
  c.fillStyle='#122955';c.fillRect(0,0,768,160)
  c.fillStyle='#fff7d3';c.font='bold 117px Arial';c.textAlign='center';c.fillText('POLICE',384,123)
  for(const x of [65,703]){c.fillStyle='#ffb744';c.fillRect(x-23,69,46,22)}
 })
 box(hut,'#ffb54c',-.56,3.413,1.093,2.095,.488,.115,.038)
 mesh(hut,new T.PlaneGeometry(2.02,.42),mat('white',{map:sign}),-.56,3.413,1.154)
 const life=group(hut,-1.31,1.44,1.274)
 ring(life,'#fe4c25',0,0,0,.441,.107)
 for(let j=0;j<4;j++){
  const a=group(life);a.rotation.z=j*pi/2+.6
  cyl(a,'#fff8e1',.439,0,0,.11,.11,.154)
 }
 for(let i=-2;i<=2;i++)box(scene,i%2?'#c78954':'#cb9254',i*.448,.205,-.48,.442,.412,1.24,.02)
 return (day,t)=>surf(day,t)
}

export function direct(t,talk){
 const e=(a,b)=>ease(t,a,b),hold=(a,b,c,d)=>e(a,b)-e(c,d)
 const p=(a,w=.085)=>Math.exp(-(((t-a)/w)**2))
 const beat=(...ts)=>ts.reduce((v,a)=>v+p(a),0)
 const blink=(...ts)=>clamp(ts.reduce((v,a)=>v+p(a,.056),0))
 const hand=(end,elbow,mode='fist',angle=0)=>({end,elbow,mode,angle})
 const voice=(id,...ts)=>clamp(1.19*talk(id,t)*(1-.91*Math.max(...ts.map(a=>p(a,.039)))))
 const me=hold(.08,.48,.92,1.285),explain=hold(.85,1.322,1.773,2.155)
 const stare=hold(1.83,2.14,3.47,3.94),doubt=hold(3.21,3.81,5.16,5.5)
 const snap=hold(5.168,5.508,6.04,6.42),hey=hold(6.19,6.41,6.664,7.039)
 const boil=e(7.495,8.228),punch=e(8.367,8.651),thrust=e(8.782,8.987)
 const jab=beat(.69,1.47,6.52,8.59,9.016,9.44)
 const dad={
  xyz:[-1.014,0,2.44],yaw:.418+.092*me+.127*hey+.084*punch,
  turn:.079-.123*me+.13*stare-.18*doubt+.147*snap+.106*boil+.094*thrust,
  look:.83-.467*me+.111*stare-.46*doubt+.108*boil,lookY:.31-.77*me-.613*doubt+.165*punch,
  blink:blink(.855,1.78,3.568,4.755,6.162,7.612,8.208,9.187),
  brow:.76*me-.941*doubt+.81*stare-.64*boil,pride:.941*(me+explain*.73)+.559*doubt,
  smile:.26+.646*me+.31*doubt-.61*stare-1.035*boil-.71*hey,shock:.224*stare+.731*snap+.36*p(8.1,.164),
  tilt:-.119*me+.124*explain-.232*doubt+.103*snap-.109*hey+.146*boil-.226*thrust,
  nod:-.057*me+.098*jab+.054*stare-.086*doubt-.142*snap+.117*boil-.119*punch,
  lean:.078*me+.104*explain-.094*stare-.128*snap+.146*hey+.095*punch+.068*jab,
  bob:.037*me-.055*jab-.07*stare+.137*p(5.52)+.033*snap-.071*boil+.082*punch+.064*thrust,
  squash:.051*jab+.066*p(5.215)-.084*p(5.48)+.048*p(8.26)-.043*p(8.505),
  open:voice('dad',.463,.828,1.051,1.409,8.518,8.715,9.133,9.303),
  round:beat(.84,8.616,8.913)>.47?.93:0,protest:t>6,
  left:hand([-.544+.362*me-.078*explain-.145*snap+.084*boil,-.282+.514*me+.396*explain+.493*snap+.2*boil+.147*jab,.194+.286*me+.177*explain+.182*snap],[-.688,-.131+.169*explain+.226*snap,.136],me+explain+snap>.27?'open':'fist',-.802*me+1.19*explain+.63*snap),
  right:hand([.569-.364*me+.058*explain+.12*snap+.298*hey-.014*punch+.05*jab,-.248+.472*me+.688*explain+.398*doubt+.55*snap+.768*hey+.412*boil+.289*punch+.085*jab,.246+.235*me+.188*explain+.168*snap+.208*hey+.269*punch],[.686+.059*punch,-.102+.161*explain+.09*hey+.151*punch,.148],hey+punch+explain>.21?'point':me+snap+doubt>.27?'open':'fist',.64*me-.413*explain-.123*doubt-.987*hey-.281*punch-.182*thrust)
 }
 // Answer, wait for attention, then pronounce each half of "Hindi" with great care.
 const boast=hold(1.7,2.008,2.985,3.514),prep=hold(3.42,3.932,4.27,4.63)
 const inbreath=p(4.658,.139),stretch=hold(4.641,4.934,5.083,5.304),land=p(5.284,.093)
 const grin=hold(5.259,5.541,6.187,6.516),flinch=p(6.635,.145)
 const sir=hold(6.667,6.926,7.214,7.528),accuse=hold(7.223,7.657,8.065,8.619)
 const recoil=e(8.592,8.949),emph=beat(1.963,2.452,2.941,4.223,5.812,6.143,7.004,7.436,7.798,8.036)
 const kx=-.035-.166*boast-.208*prep+.112*stretch-.264*grin-.446*accuse
 const ky=-.106+.229*boast+.389*prep+.174*stretch+.281*land+.23*grin+.365*sir+.314*accuse+.098*emph+.127*flinch
 const kz=.667+.108*boast+.167*prep+.173*land+.117*grin+.148*sir+.164*accuse
 const bound=s=>hand([kx+s*.101,ky,kz],[s*(.563+.065*boast)+kx*.423,-.221+ky*.57,.221+.196*accuse],prep+sir+boast+grin>.354?'open':accuse>.28?'point':'fist',-s*.116+.997*accuse+.318*grin)
 const son={
  xyz:[1.006,0,2.52],yaw:-.404-.143*accuse-.115*sir,
  turn:-.131-.183*boast-.085*prep-.096*stretch-.075*grin-.212*sir-.119*accuse,
  look:-.871+.414*boast+.351*stretch+.307*grin-.104*flinch-.128*accuse,
  lookY:-.442-.51*sir+.573*prep+.175*stretch+.224*grin,
  tilt:.145*boast-.137*prep+.169*stretch-.193*land+.204*grin-.186*flinch+.104*sir-.141*accuse,
  nod:-.089+.125*emph-.17*stretch+.187*land-.092*grin-.138*sir+.054*accuse-.094*recoil,
  lean:-.095*boast-.082*prep+.083*stretch-.147*land-.126*grin+.153*flinch-.134*accuse+.133*recoil,
  bob:-.058*emph+.084*boast-.076*prep-.116*inbreath+.147*stretch-.112*land+.065*grin+.102*flinch-.052*accuse+.102*recoil,
  squash:.038*emph+.088*inbreath-.092*stretch+.111*land-.066*flinch-.05*recoil,
  brow:-.711*boast+.914*prep-.849*grin+.425*sir,smile:.081+.804*boast+.526*prep+1.154*grin-.568*sir+.583*accuse,
  shock:.206*prep+.163*stretch+.941*flinch+.306*sir+.962*recoil,sly:.862*boast+.842*grin+.577*accuse,
  blink:clamp(blink(.49,1.638,2.634,3.282,4.589,5.245,6.434,7.293,8.443)+.732*stretch+.29*grin),
  open:voice('son',2.177,2.392,2.538,2.807,4.303,5.091,5.922,6.095,7.319,7.59,7.901),
  round:beat(2.126,2.37,4.314,5.748)>.45?.965:0,sweat:recoil,
  knot:[kx,ky,kz],swing:.36*emph-.508*stretch+.63*land-.476*p(5.479)+.752*accuse-.42*flinch,left:bound(-1),right:bound(1)
 }
 const track=hold(1.751,2.126,3.215,3.524)+hold(3.925,4.193,6.29,6.509)+hold(6.78,7.091,7.804,8.149)
 const cop={
  xyz:[0,.41,-.48],yaw:-.069+.126*track,turn:-.168+.335*track,look:-.86+1.701*track,
  lookY:.656+.242*track,blink:blink(1.66,3.618,5.065,6.511,8.204),nod:.125,
  stern:1,smile:-.416,brow:.648*doubt-.697*grin,shock:.226*grin+.303*hey+.452*thrust,
  left:hand([-.433,-.211,.211],[-.697,-.057,.013]),right:hand([.433,-.211,.211],[.697,-.057,.013])
 }
 const f=Math.round(t*30)
 let cam
 function lens(eye,at,fov,focus,aperture=163,roll=0){cam={eye,at,fov,focus,aperture,roll}}
 function wide(u){
  lens([-.135+.23*u,2.593+.144*u,11.36-.21*u],[0,1.704,2.28],49,[0,2.3,2.76],64)
 }
 if(f<54){
  const u=e(0,1.658)
  lens([1.081+.35*u,2.301-.283*u,8.561-.341*u],[-.889,1.613+.094*u,2.548],36.24-1.1*u,[-.853,2.363,2.964])
 }else if(f<92){
  const u=e(1.802,2.951)
  lens([-1.711-.29*u,2.236-.215*u,8.067-.352*u],[.864,1.604+.135*u,2.587],32.25,[.827,2.052,2.991])
 }else if(f<122)wide(e(3.049,4.11))
 else if(f<169){
  const u=e(4.448,4.967),v=e(5.145,5.354)
  lens([-1.51+.2*u,2.189-.343*u,7.78-.337*u-.051*v],[.908+.122*u-.237*v,1.678+.341*u-.203*v,2.627],32.7-.85*u,[.876,2.062,2.955],161,.027*land)
 }else if(f<205)wide(1-e(5.61,6.837))
 else if(f<245){
  const u=e(6.84,7.941)
  lens([-1.232-.487*u,2.908-.691*u,8.111-.379*u],[.92-.161*u,1.679+.028*u,2.604],32.21,[.87,2.018,2.932])
 }else{
  const u=e(8.159,8.584),v=e(8.775,9.19)
  lens([1.716+.154*u-.276*v,2.246-.273*u-.171*v,8.075-.238*u-.424*v],[-.948+.139*u+.072*v,1.879+.128*u+.055*v,2.556],33.71-.43*v,[-.744,2.331,2.98],215,-.031*p(9.032,.142))
 }
 return {dad,son,cop,cam,day:true}
}
