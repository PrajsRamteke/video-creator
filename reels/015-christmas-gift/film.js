import * as T from 'three'
import {home as courtyard} from './courtyard.js'
import {cast as pair} from './friends.js'
import {group,box,egg,mat,mesh,tube,cyl,ring,pi,tau,lit,add,ease,clamp,cloth} from './kit.js'

const red='#d81939',cream='#fff6de',navy='#242041',gold='#ffc035'
const pulse=(t,a,w)=>Math.exp(-(((t-a)/w)**2))
function parcel(g,x,y,z,L,color,ribbon){
 const p=group(g,x,y,z)
 p.scale.setScalar(L)
 box(p,color,0,0,0,1,.84,.91,.055)
 box(p,color,0,.332,0,1.046,.203,.952,.045)
 box(p,ribbon,0,.015,0,.152,.902,.971,.018)
 box(p,ribbon,0,.015,0,1.064,.9,.144,.019)
 for(const s of [-1,1])ring(p,ribbon,s*.153,.568,0,.13,.036).scale.set(1.26,.76,1)
 egg(p,ribbon,0,.491,.02,.107,.094,.104)
 return p
}
function santa(g){
 const h=group(g,0,.5,0)
 tube(h,red,[[0,0,0],[-.045,.236,0],[-.236,.395,0],[-.538,.367,.037],[-.747,.114,.155]],u=>.031+.634*(1-u)**1.76,56,52)
 egg(h,red,0,.024,0,.686,.3,.525)
 egg(h,cream,-.743,.062,.167,.162,.166,.163)
 for(let i=0;i<25;i++){
  const a=i*tau/25
  egg(h,cream,.65*Math.sin(a),-.068,.49*Math.cos(a),.148,.113,.125)
 }
}
function jumper(g){
 egg(g,cloth('#c92243','#ffba5a'),0,0,0,.463,.61,.407)
 for(let s of [-1,1])egg(g,red,s*.344,.182,0,.153,.193,.206)
 for(let j=0;j<3;j++)box(g,cream,0,.054,.416,.046,.344,.016,.007).rotation.z=j*pi/3
 for(let i=-2;i<=2;i++)box(g,cream,i*.116,-.209,.395-i*i*.015,.071,.071,.021,.006).rotation.z=pi/4
 const gift=parcel(g,0,0,0,.53,'#00a6a0',gold)
 return q=>{
  const [x,y,z]=q.left.end
  gift.position.set(x,y+.315,z+.034)
  gift.rotation.set(-.098,-.18,q.wrap)
 }
}
function warm(g){
 pair.checks.costume(g)
 egg(g,gold,0,.387,.003,.465,.122,.4)
 box(g,gold,.241,.103,.372,.154,.495,.072,.035).rotation.z=.129
 for(let i=0;i<2;i++)box(g,red,.271,-.048-i*.052,.413,.15,.028,.013).rotation.z=.129
}
export const cast={cap:{...pair.cap,hat:santa,costume:jumper},checks:{...pair.checks,costume:warm}}
export function home(scene){
 const room=courtyard(scene)
 scene.background=new T.Color('#798dd9')
 scene.fog=new T.Fog('#e5acd1',10.7,27)
 for(const l of scene.children)if(l.isDirectionalLight&&!l.castShadow)l.color.set('#b6d4ff')
 const tree=group(scene,0,0,-.13)
 const bulbs=[0xffce55,0xff4461,0x47edff].map(c=>lit(new T.Color(c).multiplyScalar(2.25)))
 cyl(tree,'#875337',0,.475,0,.135,.16,.95)
 for(let j=0;j<5;j++){
  const R=1.43-.202*j,Y=.65+.77*j,H=1.47
  cyl(tree,j%2?'#107957':'#095446',0,Y+H*.5,0,.047,R,H)
  const wire=[]
  for(let i=0;i<=72;i++){
   const a=tau*i/72+.32*j,u=.126+.118*(1+Math.sin(5*a)),r=R*(1-u)+.023
   const pt=[r*Math.sin(a),Y+H*u,r*Math.cos(a)]
   wire.push(pt)
   if(i%4===0)egg(tree,bulbs[(i/4+j)%3],...pt,.049,.065,.049)
   if(i%9===1){
    const rr=.865*R
    egg(tree,i%2?red:gold,rr*Math.sin(a),Y+.157,rr*Math.cos(a),.106,.117,.106)
   }
  }
  tube(tree,gold,wire,.018,128,8)
 }
 const star=new T.Shape()
 for(let j=0;j<10;j++){
  const r=j%2?.169:.366
  star[j?'lineTo':'moveTo'](r*Math.sin(j*pi/5),r*Math.cos(j*pi/5))
 }
 mesh(tree,new T.ExtrudeGeometry(star,{depth:.074,bevelThickness:.025,bevelSize:.018,bevelSegments:3}),bulbs[0],0,5.28,0)
 for(let i=-3;i<=3;i++)parcel(tree,.628*i,.271,1-Math.abs(i)*.24,.53+.093*Math.cos(i*3),i%2?red:'#228cc4',i%2?gold:cream).rotation.y=i*.34
 for(let s of [-1,1]){
  const pts=[]
  for(let j=0;j<=38;j++){
   const u=j/38,x=s*6.5*u,y=4.85-.971*Math.sin(pi*u)+.25*u
   pts.push([x,y,-.89])
   if(j%2===0)egg(scene,bulbs[(j/2)%3],x,y-.106,-.89,.073,.113,.073)
  }
  tube(scene,navy,pts,.019)
 }
 const bench=group(scene,0,0,2.203)
 for(let j=-2;j<=2;j++)box(bench,j%2?'#ae5326':'#ca6b2f',0,.726,j*.246,4.88,.147,.239,.03)
 for(let s of [-1,1]){
  box(bench,'#81402a',0,.567,s*.47,4.617,.19,.133,.035)
  for(let k of [-1,1]){
   box(bench,'#71362a',s*2.051,.337,k*.449,.204,.671,.18,.03)
   egg(bench,gold,2.051*s,.56,.551,.047,.047,.017)
  }
 }
 add(scene,new T.PointLight(0xffbd58,3.1,5),0,3.363,1.1)
 return (day,t)=>{
  room(day,t)
  bulbs.forEach((b,j)=>b.color.set([0xffce55,0xff4461,0x47edff][j]).multiplyScalar(2.68+.973*Math.sin(4*t+j*2)))
 }
}

export function direct(t,talk){
 const e=(a,b)=>ease(t,a,b),h=(a,b,c,d)=>e(a,b)-e(c,d)
 const p=(a,w=.081)=>pulse(t,a,w),beat=(...ts)=>ts.reduce((v,a)=>v+p(a),0)
 const blink=(...ts)=>clamp(ts.reduce((v,a)=>v+p(a,.054),0))
 const say=(id,...stops)=>clamp(1.18*talk(id,t)*(1-.95*Math.max(...stops.map(a=>p(a,.033)))))
 const hand=(end,elbow,mode='fist',angle=0)=>({end,elbow,mode,angle})
 const peek=h(0,.245,.431,.754),announce=h(.272,.786,1.8,2.311),show=h(2.883,3.534,4.328,4.972)
 const ask=h(3.392,3.976,4.785,5.427)+h(7.701,8.179,8.873,9.468)
 const study=h(5.44,5.991,7.212,7.645),leanIn=h(8.879,9.437,11.627,12.249)
 const dawning=e(11.875,12.517),bang=e(12.607,12.705),jump=p(12.757,.104)
 const settle=e(12.913,13.321),lookDown=h(13.023,13.401,13.628,14.183),dead=e(14.041,14.493)
 const side=h(14.88,15.274,15.761,16.185),thump=p(16.632,.062)
 const emphasis=beat(.466,.934,1.613,3.431,3.916,4.514,8.207,8.642)
 const giftLift=.244*announce+.218*show+.092*ask+.161*bang-.196*settle+.164*thump
 const cap={
  xyz:[-1.063,.154,2.654],yaw:.321+.068*ask-.223*settle,seated:true,swing:.067*emphasis+.074*jump-.022*settle,
  lean:.066*announce+.134*ask+.077*leanIn-.173*bang+.078*settle+.093*side,
  bob:.062*announce-.06*emphasis-.057*study-.077*p(12.568,.055)+.231*jump-.08*settle+.087*thump,
  tilt:.183*peek-.084*announce+.162*ask-.171*study+.213*leanIn-.242*bang+.083*dead+.132*side,
  turn:.181-.35*peek-.457*show+.119*ask-.24*bang-.155*dead+.579*side,
  nod:-.162*announce+.092*emphasis+.21*show-.076*ask+.132*study-.102*leanIn-.187*jump+.317*lookDown+.039*dead-.094*thump,
  look:.861-1.456*peek-1.633*show+.117*ask-.705*bang-.22*dead+.996*side,
  lookY:.052+.821*peek-.682*announce+.789*show+.19*study-.131*leanIn+.851*lookDown,
  blink:blink(.306,1.249,2.378,3.146,4.246,5.378,7.481,8.492,9.673,10.979,12.55,13.492,15.058,16.562),
  brow:.667*announce+.958*ask-.853*study+.746*leanIn,smile:.357+.68*announce+.496*show-.496*study-.621*leanIn-.735*dawning,
  shock:clamp(.144*peek+.196*leanIn+.208*dawning+.795*bang-.379*dead+.218*thump),
  gasp:bang*(.91-.817*settle+.146*side+.374*thump),sweat:e(13.657,14.207),
  open:say('cap',.616,.978,1.214,1.661,3.351,3.714,4.045,4.512,4.676,8.25,8.518),
  round:beat(3.727,4.716,8.154)>.462?.84:0,
  squash:.035*emphasis+.069*p(12.56,.059)-.126*jump+.091*p(12.958)+.026*dead-.042*thump,
  wrap:.068-.142*announce+.218*show-.216*jump-.08*settle+.149*thump,
  left:hand([-.433-.131*announce-.031*show-.046*bang,-.263+giftLift,.596+.071*show+.062*settle],[-.659-.096*announce,-.192+giftLift*.395,.143]),
  right:hand([.496+.158*announce-.345*show+.158*ask*(1-show)+.092*leanIn+.267*bang-.288*settle,-.211+.698*announce+.313*show+.529*ask*(1-show)+.172*leanIn+.668*bang-.691*settle+.193*jump,.337+.066*announce+.284*show+.142*ask+.121*settle],
   [.62+.111*ask+.117*bang-.163*settle,-.138+.193*announce+.191*bang-.15*settle,.129],announce+show>.34?'point':ask+bang-settle>.21?'open':'fist',-.312*announce+1.566*show-1.037*ask-.607*bang)
 }
 const yes=h(2.183,2.5,2.83,3.416),cold=h(5.164,5.64,6.366,6.853)
 const shake=cold*Math.sin(41*t),heat=h(6.306,6.782,7.355,7.802)
 const think=h(8.718,9.231,9.675,10.116),count=h(9.79,10.262,10.91,11.414)
 const explain=h(10.579,11.108,11.415,11.795),me=h(11.564,11.97,12.365,12.863)
 const proud=e(11.873,12.336),smug=h(12.547,12.971,14.031,14.384)
 const laugh=e(14.294,14.654),fold=h(15.219,15.756,15.831,16.097)+e(16.307,16.65)
 const heave=beat(14.555,14.861,15.11,15.373,15.673,16.116,16.372,16.608)
 const hit=p(15.41,.097)+p(16.622,.073),raise=h(14.799,15.208,15.217,15.412)+h(15.677,16.265,16.376,16.622)
 const stress=beat(2.658,5.798,6.166,6.772,7.139,9.933,10.36,10.735,11.26,11.936,12.198)
 const checks={
  xyz:[1.041,.111,2.624],yaw:-.327-.085*explain+.114*proud,seated:true,swing:.041*stress+.059*heave,
  lean:-.084*yes+.027*shake-.066*heat+.071*think-.101*count-.093*me+.081*smug-.084*heave-.071*fold,
  bob:.048*yes-.062*stress-.081*cold+.026*shake+.064*heat+.051*proud+.091*heave-.169*fold-.084*hit,
  tilt:-.173*yes+.166*show+.054*shake-.09*heat+.155*think-.132*count+.088*me-.163*smug+.132*heave,
  turn:-.188+.152*show+.194*think+.157*count-.064*me+.173*smug+.168*laugh,
  nod:.022+.137*stress+.08*show+.144*cold+.034*shake-.095*heat-.194*think-.111*proud-.207*laugh+.169*heave+.492*fold,
  look:-.846+.136*show+.602*think+.224*count+.624*smug,lookY:.114+.703*show-.214*heat-.996*think+.136*cold,
  blink:clamp(blink(.545,1.729,2.687,3.46,4.825,6.104,6.54,7.569,8.218,9.658,10.824,11.682,12.656,13.861)+.47*cold+.325*smug+.871*laugh+.209*heave),
  brow:.772*yes-.775*show+.927*think+.714*count-.646*smug,sly:.659*heat+.916*proud,
  smile:.124+.342*yes-.837*cold+.284*heat+.574*proud+.172*smug,shock:.153*show+.175*think+.172*count,
  open:Math.max(say('checks',5.823,6.194,6.685,6.968,7.19,10.08,10.363,10.666,11.122,11.338,11.965,12.181),laugh*(.446+.52*heave)),
  protest:cold>.21,round:beat(6.942,9.816,11.819,12.232)>.53?.87:0,squash:.044*stress+.028*shake+.063*heave+.061*fold,
  left:hand([-.473-.173*yes+.664*cold-.257*heat-.156*count-.271*explain+.29*me+.311*laugh,
    -.201+.417*yes+.274*cold+.527*heat+.571*count+.404*explain+.419*me+.193*laugh,.364+.171*cold+.111*heat+.145*me+.155*laugh],
    [-.595+.124*cold-.081*explain,-.138+.073*count,.134+.152*cold],yes+explain>.27?'open':heat+count>.28?'point':'fist',1.183*yes+.34*heat+.231*count+1.237*explain),
  right:hand([.502-.684*cold+.118*heat+.107*think+.112*count+.223*laugh+.017*raise,
   -.221+.469*cold+.425*heat+.594*think+.536*count-.206*laugh+.872*raise+.168*fold-.091*heave+.122*hit,.373+.146*cold+.073*think-.474*laugh+.224*raise],
   [.656-.163*cold+.121*laugh,-.111+.192*raise+.157*think,.121+.145*cold],heat+think>.23?'open':count>.26?'three':raise>.068?'open':'fist',-1.116*heat-.457*think-.241*count-1.125*raise)
 }
 // Keep the palm on the seat through each downbeat as the shoulders dip.
 const contact=h(15.347,15.402,15.55,15.723)+e(16.531,16.616)
 checks.right.end[1]+=contact*(.902-checks.xyz[1]-1.254-checks.bob-checks.right.end[1])
 let cam
 function wide(a){
  cam={eye:[.366-.654*a,2.352+.296*a,11.861-.503*a],at:[0,2.209-.141*a,2.525],fov:46.15,focus:[0,2.36,2.93],aperture:63}
 }
 function single(left,u,near=0){
  const s=left?-1:1
  cam={eye:[s*(.19-.531*u),2.469-.342*u,8.457-.249*u-.483*near],at:[s*(1.018-.025*u),1.922+.132*u+.164*near,2.693],fov:39.16-1.276*near,focus:[s*.945,2.413,3.136],aperture:128}
 }
 if(t<2.2)wide(e(0,2.24))
 else if(t<3.134)single(false,e(2.16,2.98))
 else if(t<4.94)single(true,e(3.116,4.88))
 else if(t<6.433)wide(1-e(4.91,6.491))
 else if(t<7.833)single(false,e(6.41,7.771))
 else if(t<9.033)single(true,e(7.798,8.98),.44)
 else if(t<11.566)single(false,e(9.018,11.576),.26)
 else if(t<12.6)wide(e(11.544,12.602))
 else if(t<14.3){
  single(true,e(12.597,13.031),.55)
  cam.at[0]-=.112*bang;cam.at[1]+=.116*jump-.114*lookDown;cam.roll=.057*jump-.039*p(12.913)
 }else if(t<15.57)single(false,e(14.284,15.578),.169)
 else{wide(.68);cam.roll=-.023*thump;cam.at[1]-=.051*thump}
 return {day:true,cam,cap,checks}
}
