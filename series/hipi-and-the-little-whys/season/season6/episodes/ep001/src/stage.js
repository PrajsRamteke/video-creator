import {experiment} from './experiment.js'
import {rehearsal} from './rehearsal.js'
import {finale} from './finale.js'
import {direct} from './direct.js'
import * as T from 'three'
import {makeActor} from './cast.js'
import {makeValley} from './valley.js'
import * as P from './props.js'
const {sin,cos,abs,max,min,PI}=Math, tau=2*PI,cl=x=>min(1,max(0,x)),ease=x=>cl(x)**2*(3-2*cl(x)),lerp=(a,b,q)=>a+(b-a)*q
const seed=i=>sin(i*234.234+4)*9822.19-Math.floor(sin(i*234.234+4)*9822.19)
export function makeFilm({width,height,timeline,lips}){
 const view=new T.WebGLRenderer({antialias:true,alpha:false,powerPreference:'high-performance',preserveDrawingBuffer:true})
 view.setSize(width,height,false)
 const scene=new T.Scene(),eye=new T.PerspectiveCamera(30,16/9,.035,125)
 scene.background=new T.Color(0x78c4f6)
 scene.add(new T.HemisphereLight(0xfffcff,0x99b8f4,1.95))
 const light=(c,i,x,y,z)=>{let l=new T.DirectionalLight(c,i);l.position.set(x,y,z);scene.add(l)}
 light(0xffedd9,2.02,-5,8,6);light(0xffd292,2.2,4,4,-5)
 const valley=makeValley();scene.add(valley.root)
 const H=makeActor('Hipi'),B=makeActor('Buddy'),M=makeActor('Mimi')
 const S=P.snowman(),C=P.cameraProp(),mat=P.rug(),lid=P.cap()
 const paper=[P.paper(),P.paper(),P.paper()],photo=paper[1].root,album=P.album()
 const spray=P.powder(scene),fx=P.effects(eye);scene.add(eye)
 const puff=P.group(),heap=P.group(),clump=P.group()
 P.ball(clump,0xfbf8ff,0,0,0,.156,.11,.138)
 const heart=P.group(),mark=P.group()
 P.tube(heart,0xdd4d55,Array.from({length:41},(_,i)=>{const a=i*PI/20;return [.38*sin(a)**3,0,-.023*(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a))]}),.023)
 P.tube(mark,0x834329,[[0,.027,-1.18],[.033,.032,.15],[-.008,.028,1.26]],.025)
 const mist=new T.MeshBasicMaterial({map:shadowTexDummy(),transparent:true,depthWrite:false})
 function shadowTexDummy(){return P.canvas(64,64,g=>{let s=g.createRadialGradient(32,32,0,32,32,32);s.addColorStop(0,'rgba(255,255,255,.78)');s.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=s;g.fillRect(0,0,64,64)})}
 for(let j=0;j<6;j++){let q=new T.Sprite(new T.SpriteMaterial({map:mist.map,opacity:.45,depthWrite:false}));puff.add(q);q.position.set(.136*seed(j),.15*seed(j*7),0);q.scale.setScalar(.111+.085*seed(j+42))}
 for(let j=0;j<13;j++)P.ball(heap,0xe4edff,seed(j)*2.8-.9,-.19,.4*seed(j+10),.54,.32+.53*seed(j+2),.78)
 const tail=P.group()
 P.tube(tail,0xc96628,[[0,0,0],[.11,.25,0],[.32,.41,0],[.18,.587,0],[-.031,.48,0]],.084,.013)
 P.ball(tail,0xffc45a,-.034,.477,0,.082)
 const pics=paper.map(q=>q.root)
 const extras=[P.group(),P.group(),P.group(),P.group()]
 const pool=[...extras,H.root,B.root,M.root,C.root,S.root,mat,lid,...pics,album,puff,heap,clump,mark,heart,tail]
 const shadowTex=P.canvas(128,128,g=>{let f=g.createRadialGradient(64,64,1,64,64,63);for(let [a,c]of [[0,.78],[.48,.53],[.8,.19],[1,0]])f.addColorStop(a,'rgba(42,47,126,'+c+')');g.fillStyle=f;g.fillRect(0,0,128,128)})
 const shadows=Array.from({length:10},()=>{let m=P.mesh(nullParent(),new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:shadowTex,transparent:true,opacity:.67,depthWrite:false}),0,.015,0);m.rotation.x=-PI/2;return m})
 function nullParent(){return scene}
 let ns=0
 scene.add(...pool)
 function shadow(x,z,w,d,y=.013){let o=shadows[ns++];o.visible=true;o.scale.set(w,d,1);o.position.set(x,y,z)}
 const bubble=(name,t)=>{
   const line=lips.find(l=>l.speaker===name&&t>=l.start-.02&&t<l.end+.035)
   if(!line)return null
   const keys=line.keys,i=keys.findIndex(k=>k[0]>=t),a=keys[max(0,i-1)],b=keys[i]||keys.at(-1)
   let q=cl((t-a[0])/(b[0]-a[0]||1))
   return [1,2,3].map(k=>lerp(a[k],b[k],q))
 }
 function render(i,printing=false){
 const t=i/30,shot=timeline.shots.find(s=>t>=s.start&&t<s.end),n=+shot.id.slice(1),u=t-shot.start
 const E=(a,b)=>ease((u-a)/(b-a)),K=(a,b)=>ease((t-a)/(b-a)),beat=(a,b)=>sin(PI*cl((u-a)/(b-a)))
 for(const r of [...pool,...shadows])r.visible=false
 paper.forEach(r=>{r.front.material.opacity=1;r.front.material.transparent=true});ns=0;let sprays=[],finder=false,blaze=0;C.legs.visible=true;C.lights(t<3?3:t<69?2:t<307?1:0,0)
 function cam(x,y,w=5.6,down=0,angle=0,z=0,roll=0,fov=47){
  let d=.5*w/Math.tan(fov*PI/360)
  eye.fov=360/PI*Math.atan(Math.tan(fov*PI/360)*9/16)
  eye.position.set(x+d*sin(angle)*cos(down),y+d*sin(down),z+d*cos(angle)*cos(down))
  eye.lookAt(x,y,z);eye.rotateZ(roll);eye.updateProjectionMatrix()
 }
 function put(o,x,y,z,turn=0,scale=1,rz=0,rx=0){o.visible=true;o.position.set(x,y,z);o.scale.setScalar(scale);o.rotation.set(rx,turn,rz,'YXZ');return o}
 function cast(a,x,z,yaw,props={}){
  const h=a===H,b=a===B,j=h?1:b?2:3,name=h?'Hipi':b?'Buddy':'Mimi',Talk=bubble(name,t)
  const {run=0,walk=0,crouch=0,mood='happy',gx=0,gy=0,y=0,arms,phase=t*(b?14:h?11.8:16)+j,scale=1,tilt=0,lean=0,nod=0,head=0}=props
  const stride=sin(phase),jump=abs(stride)**2*.108*run
  const blink=1-ease((abs((t+j*.931)%(3.15+j*.44)-.19)-.017)/.089)
  put(a.root,x,y+jump,z,yaw,scale,lean+sin(phase)*.026*run)
  let idle=props.smile??(mood==='laugh'?.62:mood==='wow'?.36:.018)
  const [open,round,wide]=Talk||[idle,mood==='wow'?.85:.06,.44]
  const sprint=(n===3||n===52)&&run>0?{phase,rate:n===3?(b?13.3:h?11.5:16):14,speed:n===3?(h?.88+.17157*cos((u-3)*2.1):b?.88+.222*cos((u-3)*3):.88+.399*cos((u-3)*2.1)):4.828*6*cl((u-.168)/5.82)*(1-cl((u-.168)/5.82))/5.82,lean:a.root.rotation.z,yaw,lift:jump,amount:run}:null
  a.pose({t,sprint,open,round,wide,blink:props.blink??blink,gazeX:gx+.035*sin(t*4+j),gazeY:gy,mood,tilt:tilt+.023*sin(t*2.74+j),nod:nod+.016*cos(t*3.7)+open*.026, yaw:head+.029*cos(t*2.23+j),crouch,arms,run:run||walk,stride,wag:props.wag??(b?.67:.19)})
  shadow(x-.055,z,1.59*scale,.79*scale)
  return a.root
 }
 function buttons(x,z=0,speed=0,wrap=0,flip=0,y=0,scale=1){
  S.animate(t,speed,wrap,flip);put(S.root,x,y,z,-.11,scale);S.body.rotation.y=.11;S.head.rotation.y=-.11
  shadow(x,z,2.77,1.59,y+.021)
 }
 const holds=[[-.257,.624,.506],[.257,.624,.506]],reads=[[-.264,.73,.635],[.264,.73,.635]]
 function attach(obj,a,x,y,z,turn=0,k=1,rz=0,rx=0){
   put(obj,x,y,z,turn,k,rz,rx);obj.applyMatrix4(a.root.matrix)
 }
 function carry(a){
  a.root.updateMatrix()
  C.legs.visible=false;attach(C.root,a,0,.66,.446,0,.92)
 }
 function read(a){a.root.updateMatrix();attach(photo,a,0,.764,.587,PI,.95,-.05,-.21)}
 cam(0,1.21,6)
 const args={n,t,u,E,K,beat,cam,put,cast,buttons,shadow,attach,carry,H,B,M,S,C,heart,heap,mat,mark,lid,clump,tail,puff,extra:extras[n<=20?0:n<=33?1:n<=45?2:3],sprays,pics,album,paper,read,holds,reads}
 if(n!==3&&n!==18){
   if(n<=20||n===53||n===55){({finder,blaze}=direct(args))}
   else if(n<=33)experiment(args)
   else if(n<=45)finder=rehearsal(args)
   else finale(args)
 }else if(n===3){
   let j=u-3,r=beat(1,4.3),q=.19*sin(j*2.1),bias=j*.88
   cam(bias,1.086+.025*sin(4*j),6.63-.24*r,0,0,0,.095,51)
   cast(H,bias-.102+q*.43,-.035,.57,{head:-.135,lean:-.141,gx:.88,gy:-.34,mood:'laugh',run:1,phase:j*11.5+1.54,arms:[[-.639-.076*r,.845-.146*sin(j*11.5),-.079-.079*r],[.603+.11*r,1.095+.255*r+.049*sin(j*11.5),.41+.14*r]]})
   cast(B,bias-1.39+.074*sin(j*3),-.39,.66,{gx:.94,mood:'laugh',head:-.14,run:1,lean:-.17,phase:j*13.3-1.5})
   cast(M,bias-2.52+q,-.81,.44,{gx:.91,mood:'laugh',run:1,lean:-.12,arms:holds});carry(M)
   buttons(bias+1.756-q*.31,.195,1,0,0,0,1.04)
   sprays=[[bias+1.32,.025,.39,1.7,1.38],[bias-.37,0,.08,1.1,1.04],[bias-1.56,0,-.22,.7],[bias-2.61,0,-.59,.63],[bias+1.9,0,.72,1,1+E(5.44,6)*2.1]]
 }else{
  const quiet=n>=17&&n<=20
  cam(.056-.072*E(0,5),1.386,3.31-.19*E(0,5),0,0,.11,0,34)
  cast(B,-.62,.012,.118,{mood:'sad',gx:.28,gy:-.49-.32*E(.31,3.16),tilt:-.077-.072*E(1,4),nod:.077+.151*E(1,4),crouch:.54,arms:reads,wag:.03})
  cast(H,.687,-.096,-.198,{head:-.065,gx:-.77,gy:-.4,mood:'soft',tilt:.126+.118*E(.1,2.6),nod:.083+.048*beat(2,5),crouch:1,arms:[[-.897,.863+.197*(1-E(.06,1.58)),.401],[.42,.57,.34]]})
  read(B)
  const a=(t*.46)%1;put(puff,-.39+a*.24,.937+a*.111,.792,0,sin(a*PI)*.891)
 }
 spray(t,sprays);fx(t,finder&&!printing,printing?0:blaze)
 valley.update(t,eye)
 view.render(scene,eye)
 }
 for(let [k,i] of [90,2070,9210].entries()){
  render(i,true)
  const img=P.canvas(960,540,(g,w,h)=>g.drawImage(view.domElement,0,0,w,h))
  paper[k].front.material.map=img;paper[k].front.material.needsUpdate=true
 }
 return {frame(i,png){render(i);return view.domElement.toDataURL(png?'image/png':'image/jpeg',.985).split(',')[1]},stats(){return view.info.render}}
}
