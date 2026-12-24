import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
const tau=Math.PI*2, {sin,cos}=Math
export function group(p,x=0,y=0,z=0){const o=new T.Group();p?.add(o);o.position.set(x,y,z);return o}
export function canvas(w,h,paint){
 const a=document.createElement('canvas');a.width=w;a.height=h;const g=a.getContext('2d');paint(g,w,h)
 const t=new T.CanvasTexture(a);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t
}
export function mesh(p,geo,c,x,y,z,edge=0){
 const m=new T.Mesh(geo,c.isMaterial?c:new T.MeshPhongMaterial({color:c,specular:0x221726,shininess:24}))
 p.add(m);m.position.set(x,y,z)
 if(edge){
 const j=new T.Mesh(geo,new T.MeshBasicMaterial({color:0x462040,side:T.BackSide}))
 geo.computeBoundingBox();const v=geo.boundingBox.getSize(new T.Vector3());j.scale.set(1+2*edge/v.x,1+2*edge/v.y,1+2*edge/v.z);m.add(j)
 }
 return m
}
export function ball(p,c,x,y,z,a,b=a,d=a,edge=0){return mesh(p,new T.SphereGeometry(1,32,20).scale(a,b,d),c,x,y,z,edge)}
export function box(p,c,x,y,z,a,b,d,r=.01,e=0){return mesh(p,new RoundedBoxGeometry(a,b,d,2,r),c,x,y,z,e)}
function ring(p,c,x,y,z,r,w){return mesh(p,new T.TorusGeometry(r,w,10,40),c,x,y,z)}
export function tube(p,c,pts,r,edge=0){
 const path=new T.CatmullRomCurve3(pts.map(v=>new T.Vector3(...v)))
 return mesh(p,new T.TubeGeometry(path,Math.max(10,pts.length*3),r,10),c,0,0,0,edge)
}
function disk(p,c,x,y,z,r,h){return mesh(p,new T.CylinderGeometry(r,r,h,48),c,x,y,z)}
const ink=0x241531,red=0xc7142e,ice=0xf6f5ff,gold=0xfca10c
const pearl=new T.MeshPhongMaterial({color:0xfffaff,specular:0x63556c,shininess:12})
const knit=(color,repeat)=>{
 let mat=new T.MeshPhongMaterial({color,specular:0x12080a})
 const tex=canvas(128,128,g=>{g.fillStyle='#e8dedd';g.fillRect(0,0,128,128)
 for(let i=-1;i<5;i++)for(let j=-1;j<9;j++){
 let x=i*32,y=j*16
 for(let d of [-1,1]){g.beginPath();g.ellipse(x+6*d,y,6,11,d*.68,0,tau);g.fillStyle='#fff7ef';g.fill();g.strokeStyle='#d2b8b3';g.lineWidth=1.4;g.stroke()}}})
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(...repeat);mat.map=tex;return mat
}
const scarlet=knit(0xef1b32,[10,3]),honey=knit(0xffb611,[9,1.6])
export function snowman(){
 const root=group(),sled=group(root),body=group(root,0,.235,0)
 const varnish=new T.MeshPhongMaterial({color:0xe81725,specular:0xff9588,shininess:35})
 for(const z of [-.355,.355]){
 let path=[[-.96,.215,z],[-.91,.112,z],[-.75,.067,z],[.69,.067,z],[.91,.16,z],[.95,.34,z],[.87,.44,z],[.735,.424,z],[.712,.317,z],[.777,.286,z]]
 tube(sled,varnish,path,.066,.012)
 tube(sled,0xff7760,path.map(([x,y])=>[x,y+.028,z+.057]),.009)
 box(sled,0xac0f2c,-.01,.159,z,1.57,.15,.098,.03,.008)
 }
 for(let j=-2;j<=2;j++)box(sled,varnish,-.04,.239,j*.17,1.76,.084,.161,.038,.008)
 for(let x of [-.74,.62])for(let z of [-.326,.326])ball(sled,0xffb029,x,.278,z,.023,.011,.023)
 for(let i=0;i<14;i++)ball(sled,ice,-.83+.103*i,.266,.414,.03+.026*cos(i*8),.022,.031)
 ball(body,pearl,0,.438,0,.55,.506,.487,.007)
 const head=group(body,0,1.085,0)
 ball(head,pearl,0,0,0,.442,.416,.414,.008)
 for(let i=-1;i<=1;i++)ball(body,ink,0,.485+i*.173,.49-.028*i*i,.052,.053,.043,.007)
 const twig=0x613227
 for(let s of [-1,1]){
  tube(body,twig,[[s*.34,.625,.008],[s*.56,.786,.025],[s*.794,1.03,.04]],.035,.008)
  tube(body,twig,[[s*.621,.85,.02],[s*.827,.858,.02]],.032)
  tube(body,twig,[[s*.665,.893,.02],[s*.681,1.065,.02]],.032)
  for(const [x,y] of [[.794,1.03],[.827,.858],[.681,1.065]])ball(body,twig,x*s,y,.026,.035)
  const arc=Array.from({length:10},(_,i)=>[s*.162+.075*cos(Math.PI*i/9),.045+.064*sin(Math.PI*i/9),.402-s*.027*cos(Math.PI*i/9)])
  tube(head,0x21172c,arc,.019)
  for(let i of [0,9])ball(head,ink,...arc[i],.019)
 }
 for(let i=0;i<6;i++){let x=(i-2.5)*.078,y=-.161+1.57*x*x;ball(head,ink,x,y,.419-1.12*x*x-y*y,.033,.032,.035)}
 const nose=group(head,0,-.017,.39)
 nose.rotation.set(1.42,.74,0,'YXZ')
 mesh(nose,new T.ConeGeometry(.094,.36,30),new T.MeshPhongMaterial({color:0xff6900,specular:0xffa130}),0,.168,0,.005)
 for(let i=0;i<3;i++)ring(nose,0xc54608,0,.04+i*.087,0,.082-i*.022,.0035).rotation.x=Math.PI/2
const hat=group(head,-.037,.228,-.012);hat.rotation.z=.15
 ball(hat,scarlet,0,.028,0,.447,.338,.422,.009)
 const band=ring(hat,scarlet,0,.012,0,.383,.084);band.scale.z=1.18;band.rotation.x=Math.PI/2
 const pom=group(hat,-.215,.39,0)
 ball(pom,scarlet,0,0,0,.137,.139,.134,.007)
 for(let i=0;i<15;i++)ball(pom,scarlet,.112*cos(tau*i/15),.112*sin(tau*i/15),.022*cos(31*i),.035)
 for(let i=0;i<9;i++)ball(hat,ice,(i-4)*.054,.111+.02*cos(i*1.4),.392-.02*(i-4)**2,.046,.019,.034)
 let neck=ring(body,honey,0,.778,0,.356,.102);neck.rotation.x=Math.PI/2;neck.scale.z=1.12
 ball(body,honey,-.279,.79,.29,.129,.115,.128,.005)
 const scarf=group(body,-.296,.763,.307),ribs=[]
 for(let i=0,p=scarf;i<8;i++){
   const joint=group(p,i?-.125:0,0,0);p=joint;ribs.push(joint)
   box(joint,honey,-.064,0,0,.168,.143,.07,.034)
 }
 for(let i=-2;i<=2;i++)tube(ribs[7],gold,[[-.119,.026*i,0],[-.191,.031*i,.009],[-.254,.039*i+.02,.022]],.011)
 return {root,body,head,animate(t,speed=0,wrap=0,flip=0){
   pom.position.y=.395+speed*.039*sin(18*t)
   body.rotation.z=.022*speed*sin(9*t)
   head.rotation.z=-.09
   scarf.rotation.z=(1-speed)*1.06-flip*.65;scarf.scale.x=1+flip*.34
   ribs.forEach((r,i)=>{r.rotation.z=.237*sin(t*6-i*1.15)*(.37+speed)+.025;r.rotation.y=wrap*-.48})
   scarf.visible=wrap<.96
 }}
}
export function cameraProp(){
 const root=group(),cam=group(root),legs=group(root)
 box(cam,0x009da6,0,0,0,.59,.39,.22,.062,.012)
 box(cam,0x22cfd1,0,.089,.005,.58,.162,.224,.05)
 box(cam,0x263149,.045,.216,-.012,.292,.067,.18,.02)
 box(cam,ink,.04,.251,.003,.24,.01,.044)
 box(cam,0xffd374,.191,.116,.119,.12,.067,.017,.015,.005)
 disk(cam,red,-.206,.207,0,.054,.053)
 for(const [r,z,c] of [[.146,.125,ink],[.128,.152,0xacdfeb],[.109,.172,0x13223a],[.083,.198,0x14487a],[.056,.205,0x240f3b]])disk(cam,c,-.009,-.015,z,r,.03).rotation.x=Math.PI/2
 ball(cam,0xffffff,-.043,.029,.22,.024,.013,.012)
 const timer=[],counter=[]
 for(let i=0;i<3;i++){
  timer.push(ball(cam,new T.MeshBasicMaterial(),-.228+i*.041,.127,.12,.016))
  counter.push(ball(cam,new T.MeshBasicMaterial(),.224,.029-i*.057,.117,.02))
 }
 for(let i=0;i<3;i++){let a=i*tau/3
 tube(legs,0x563348,[[0,-.194,0],[cos(a)*.42,-1,sin(a)*.42]],.033)
 ball(legs,0x20213d,cos(a)*.42,-.995,sin(a)*.42,.06,.04,.056)}
 box(legs,ink,0,-.225,0,.247,.078,.169,.025)
 return {root,cam,legs,lights(n,k){counter.forEach((m,i)=>m.material.color.set(i<n?0xfffbee:0x114a5c));timer.forEach((m,i)=>m.material.color.set(i<k?0xffc327:0x165270))}}
}
export function cap(){
 const r=group()
 disk(r,0x94162e,0,.031,0,.171,.06)
 disk(r,0xf63232,0,.066,0,.17,.031)
 ring(r,0xff9275,0,.084,0,.145,.005).rotation.x=Math.PI/2
 for(let i=0;i<6;i++){let a=i*tau/6
 const p=ball(r,0xffeee4,.057*cos(a),.085,.057*sin(a),.038,.005,.019)
 p.rotation.y=-a}
 disk(r,gold,0,.087,0,.028,.011)
 return r
}
export function rug(){
 const root=group()
 const tex=canvas(1024,560,(g,w,h)=>{
 g.fillStyle='#248765';g.fillRect(0,0,w,h)
 g.lineWidth=28;g.strokeStyle='#115749';g.strokeRect(14,14,w-28,h-28)
 g.setLineDash([22,12]);g.lineWidth=6;g.strokeStyle='#ffda77';g.strokeRect(17,17,w-34,h-34)
 g.translate(w/2,h/2)
 for(let i=0;i<10;i++){g.rotate(tau/10);g.beginPath();g.ellipse(0,111,46,96,0,0,tau);g.fillStyle='#ffda39';g.fill()}
 g.beginPath();g.arc(0,0,73,0,tau);g.fillStyle='#fff0bc';g.fill()
 for(let i=-w/2;i<w/2;i+=7)for(let j=-h/2;j<h/2;j+=9){g.fillStyle='#0d193833';g.fillRect(i,j,4,8);g.fillStyle='#ffffeb40';g.fillRect(i+1,j+3,2,4)}
 })
 const panel=mesh(root,new T.PlaneGeometry(2.48,1.36),new T.MeshLambertMaterial({map:tex}),0,.026,0);panel.rotation.x=-Math.PI/2
 box(root,0x145446,0,.005,0,2.48,.038,1.36,.015)
 return root
}
export function paper(){
 const o=group()
 box(o,0xfff9e9,0,0,0,.64,.472,.016,.011,.002)
 box(o,0x504b65,0,.016,-.009,.571,.387,.003,.004)
 const front=mesh(o,new T.PlaneGeometry(.59,.332),new T.MeshBasicMaterial({color:0xfffdfa}),0,.024,.011)
 return {root:o,front}
}
export function album(){
 const root=group()
 box(root,0x24436f,0,0,0,2.99,1.77,.135,.062,.008)
 for(let d of [-1,1]){
   box(root,0xf6d08b,d*.704,.008,.076,1.398,1.59,.091,.026)
   box(root,0xffe5b4,d*.704,.008,.101,1.398,1.58,.076,.025)
   box(root,0xfff2d4,d*.704,.008,.132,1.394,1.57,.044,.022)
   for(let i of [-1,1])for(let j of [-1,1])box(root,0xf79042,d*.704+.566*i,.595*j,.162,.171,.047,.011,.005).rotation.z=-i*j*.8
 }
 box(root,0xe64a38,-.097,-.825,.171,.096,.329,.021,.004)
 for(let j=-2;j<=2;j++)ball(root,0x3b2945,0,j*.29,.154,.022,.022,.012)
 return root
}
export function powder(parent){
 const g=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.MeshLambertMaterial({color:0xf4fcff}),600)
 const tmp=new T.Object3D();g.frustumCulled=false;parent.add(g)
 const rand=i=>{const q=sin(i*772.63)*3372.17;return q-Math.floor(q)}
 return (t,sources)=>{
 let k=0
 for(let [x,y,z,amount,wide=1] of sources)for(let i=0;i<Math.floor(amount*114)&&k<600;i++){
  const f=(t*(1.47+rand(i+90))+rand(i+3))%1
  let r=(.009+.046*rand(i+18)**3)*wide*(1-f*f)
  tmp.position.set(x+wide*(.31*rand(i)-1.21*f*rand(i+16)),y+.035+wide*1.49*rand(i+48)*f*(1-f),z+wide*(rand(i+41)-.44)*.85)
  tmp.scale.setScalar(r);tmp.updateMatrix();g.setMatrixAt(k++,tmp.matrix)
 }
 g.count=k;g.instanceMatrix.needsUpdate=true
 }
}
export function effects(eye){
 const m=new T.MeshBasicMaterial({transparent:true,depthWrite:false,depthTest:false})
 const p=mesh(eye,new T.PlaneGeometry(1,1),m,0,0,-.1);p.renderOrder=999
 const tex=canvas(1280,720,(g,w,h)=>{
 g.strokeStyle='rgba(255,255,255,.95)';g.lineWidth=5;g.lineCap='round'
 for(let a of [1,-1])for(let b of [1,-1]){
 g.save();g.translate(a>0?54:w-54,b>0?54:h-54);g.scale(a,b)
 g.beginPath();g.moveTo(0,61);g.lineTo(0,0);g.lineTo(72,0);g.stroke();g.restore()}
 g.beginPath();g.arc(w-99,95,12,0,tau);g.fillStyle='#f13e51';g.fill()
 })
 const white=new T.MeshBasicMaterial({color:0xfff7e9,transparent:true,depthWrite:false,depthTest:false})
 const flash=mesh(eye,p.geometry,white,0,0,-.099);flash.renderOrder=1000;m.map=tex
 const iris=new T.ShaderMaterial({depthTest:false,depthWrite:false,transparent:true,uniforms:{radius:{value:1.1}},vertexShader:'varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v; uniform float radius;void main(){gl_FragColor=vec4(.105,.064,.18,smoothstep(radius-.014,radius,length((v-.5)*vec2(1.77778,1.))));}'})
 const end=mesh(eye,p.geometry,iris,0,0,-.098);end.renderOrder=1002
 return (t,finder,blaze)=>{
 let w=.201*Math.tan(eye.fov*Math.PI/360)
 for(let q of [p,flash,end])q.scale.set(w*16/9,w,1)
 p.visible=finder;flash.visible=blaze>0;white.opacity=blaze;end.visible=t>=358.64
 iris.uniforms.radius.value=1.12-(t-358.64)*.932
 }
}
