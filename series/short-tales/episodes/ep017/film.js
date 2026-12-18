// Apna Hotel — One Rupee. World coordinates in metres of the miniature.
import {T,wood,group,box,cyl,egg,ring,tube,mesh,canvas,mat,pi,tau,ink,cream,gold,rose,white,lit,human,skin,neutral,hand,L,R,plant,dial,heart,ease,pop,mix,clamp,place} from './keepsakes.js'
import {add,rand,V} from './kit.js'
export const cast={}
const teal='#066460',deep='#063c45',lime='#7cbb3e',sun='#ffab18',red='#d6362e',brick='#a34b32',peach='#ffbf7a',walnut='#642e24',maple='#ac552d',rice='#fff4cf',jade='#008577'
const steel=mat('#dde7ee',{metalness:.81,roughness:.242})
const silver=mat('#f1f5fa',{metalness:.57,roughness:.287})
const brass=mat('#ed9c39',{metalness:.58,roughness:.29})
const bulb=lit('#fff1ae'),shine=lit('#fffbd8')
const flatRing=(...args)=>{const o=ring(...args);o.rotation.x=pi/2;return o}
function type(p,txt,x,y,z,w,h,col=cream,weight=900){
 const map=canvas(1152,352,c=>{
  c.font=weight+' 292px Arial,sans-serif';c.fillStyle=col;c.textAlign='center';c.textBaseline='middle'
  const k=c.measureText(txt).width
  c.translate(576,189);c.scale(1098/k,1);c.fillText(txt,0,0)
 })
 return mesh(p,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,alphaTest:.32,side:T.DoubleSide,toneMapped:false}),x,y,z)
}
function timber(a,b){
 const map=canvas(768,384,(c,w,h)=>{
  c.fillStyle=a;c.fillRect(0,0,w,h)
  for(let i=0;i<396;i++){
   const y=rand()*h;c.lineWidth=.37+rand()*2.04;c.strokeStyle=i%4?b:'#ffe090'
   c.globalAlpha=.026+rand()*.136;c.beginPath();c.moveTo(0,y);c.bezierCurveTo(305,y+rand()*23-11,511,y+rand()*13-6,w,y);c.stroke()
  }
 })
 return mat(white,{map,roughness:.53})
}
const top=()=>timber('#bf6735','#512416')
function spin(p,m,x,y,z,points){
 const a=mesh(p,new T.LatheGeometry(points.map(([r,h])=>new T.Vector2(r,h)),96),m,x,y,z)
 return a
}
// Real revolved steel dishes. The inner wall rolls into a raised rim and a ring foot.
function platter(g,r=1){
 const dish=group(g)
 spin(dish,steel,0,0,0,[[0,.024],[.76,.024],[.781,.005],[.817,.005],[.832,.025],[.907,.032],[.944,.071],[.978,.142],[1,.148],[1.006,.163],[.989,.176],[.968,.174],[.953,.157],[.931,.106],[.902,.078],[ .849,.069],[0,.069]])
 for(const [a,h,b] of [[.994,.166,.01],[.853,.073,.009],[.813,.014,.012]])flatRing(dish,silver,0,h,0,a,b)
 dish.scale.setScalar(r)
 return dish
}
function sprinkle(p,col,count,point){
 const obj=new T.InstancedMesh(new T.SphereGeometry(1,9,6),mat(col),count),s=new T.Object3D()
 for(let i=0;i<count;i++){
  const [x,y,z,a,b,d,ry,rx=0]=point(i)
  s.position.set(x,y,z);s.scale.set(a,b,d);s.rotation.set(rx,ry,0);s.updateMatrix();obj.setMatrixAt(i,s.matrix)
 }
 obj.castShadow=true;obj.receiveShadow=true;p.add(obj)
}
function bowl(p,x,z,sauce,veg){
 const g=group(p,x,.071,z)
 spin(g,silver,0,0,0,[[0,0],[.169,0],[.19,.008],[.221,.053],[.247,.208],[.247,.244],[.233,.247],[.219,.186],[.179,.033],[0,.027]])
 flatRing(g,steel,0,.24,0,.244,.012)
 cyl(g,sauce,0,.196,0,.231,.207,.051)
 for(let i=0;i<11;i++){
  const a=i*2.4,r=.046*Math.sqrt(i),x=r*Math.cos(a),z=r*Math.sin(a)
  if(veg&&i%2===0)box(g,'#ffcf64',x,.233,z,.078,.054,.077,.011).rotation.y=a
  else egg(g,i%4===1?'#c83516':veg?'#66a715':'#ed9213',x,.229,z,.031,.024,.022)
 }
 for(let i=0;i<6;i++)egg(g,i%2?lime:'#2b8919',.039*Math.sin(7*i),.271,.027*Math.cos(13*i),.044,.009,.019).rotation.y=i*1.4
}
function thali(p,fine=false){
 const plate=group(p);platter(plate)
 bowl(plate,-.474,-.379,'#ffae00',false);bowl(plate,.119,-.568,'#ed4917',true)
 const bread=group(plate,.425,.095,.115)
 for(let j=0;j<2;j++){
  const roti=group(bread,j*-.043,j*.059,j*.067)
  cyl(roti,'#d27b28',0,.022,0,.357,.36,.042)
  egg(roti,'#febd59',0,.036,0,.362,.046,.36)
  if(j)for(let i=0;i<2;i++)sprinkle(roti,i?'#a15221':'#df8528',fine?39:16,k=>{
   const a=k*2.4,r=.329*Math.sqrt(rand())
   return [Math.cos(a)*r,.035+.047*Math.sqrt(1-r*r/.135),Math.sin(a)*r,.011+rand()*.026,.005,.008+rand()*.013,a*8]
  })
 }
 const mound=group(plate,-.352,.071,.201)
 egg(mound,rice,0,0,0,.334,.301,.313)
 sprinkle(mound,'#fff8da',fine?504:135,()=>{
  const h=rand(),r=Math.sqrt(1-h*h),a=tau*rand()
  return [.331*r*Math.cos(a),h*.289,.303*r*Math.sin(a),.034,.014,.015,rand()*pi,rand()*pi]
 })
 for(let j=0;j<6;j++)egg(mound,j%2?'#88ad13':'#368f19',.045*Math.sin(j*3),.304,.071*Math.cos(j*8),.046,.008,.019).rotation.y=j
 for(let j=0;j<3;j++){
  const x=-.145+j*.137,z=.655-Math.abs(j-1)*.042
  cyl(plate,'#6b9c24',x,.102+j*.016,z,.108,.111,.054)
  cyl(plate,'#d4ed8d',x,.13+j*.016,z,.087,.087,.009)
 }
 for(let j=0;j<2;j++)flatRing(plate,'#de8baf',-.673,.118+j*.05,.067+.039*j,.123,.026)
 egg(plate,'#f8d132',.576,.166,-.371,.132,.096,.115)
 return plate
}
function steam(p,n=3){
 const g=group(p),m=mat('#fffad9',{transparent:true,opacity:.374,depthWrite:false})
 const lines=Array.from({length:n},()=>tube(g,m,[[0,0,0],[0,1,0]],.011,14,6))
 return (t,x,y,z,s=1)=>{
  place(g,x,y,z,s)
  lines.forEach((o,i)=>o.bend(Array.from({length:7},(_,k)=>[(i-(n-1)/2)*.116+.044*Math.sin(k*1.06-5*t+2*i),k*(.071+.014*Math.cos(4*t+i)),.031*Math.cos(i+5*t+k)]),u=>.015*(.16+Math.sin(pi*u))))
 }
}
function cup(g,x,y,z,s=1){
 const a=group(g,x,y,z);a.scale.setScalar(s)
 spin(a,steel,0,0,0,[[0,0],[.105,0],[.139,.344],[.139,.366],[.127,.366],[.094,.021],[0,.02]])
 flatRing(a,silver,0,.359,0,.137,.009)
 cyl(a,'#619295',0,.281,0,.124,.119,.021)
}
function coin(p){
 const g=group(p)
 cyl(g,brass,0,0,0,.236,.236,.047).rotation.x=pi/2
 for(const s of [-1,1]){
  const front=group(g);front.rotation.y=s<0?pi:0
  ring(front,gold,0,0,.023,.213,.012)
  type(front,'₹1',0,.006,.026,.293,.29,'#6b3013')
 }
 return g
}
function pendant(p,x,y,z){
 const g=group(p,x,y,z)
 cyl(g,ink,0,1.398,0,.018,.018,2.756)
 cyl(g,brass,0,.163,0,.074,.094,.222)
 spin(g,teal,0,0,0,[[0,.147],[.136,.113],[.263,.026],[.365,-.173],[.344,-.173],[.112,.082],[0,.114]])
 flatRing(g,brass,0,-.172,0,.356,.018)
 cyl(g,bulb,0,-.176,0,.34,.341,.018)
 egg(g,shine,0,-.192,0,.111,.083,.11)
}
function arch(p,x,y,z,r,h,color){
 const sh=new T.Shape()
 sh.moveTo(-r,0);sh.lineTo(-r,h);sh.absarc(0,h,r,pi,0,true);sh.lineTo(r,0);sh.closePath()
 const m=mesh(p,new T.ShapeGeometry(sh,48),color,x,y,z)
 m.material.side=T.DoubleSide
}
function garland(p,x,y,z,w,d,n){
 const pts=Array.from({length:n+1},(_,i)=>[x+(i/n-.5)*w,y-Math.sin(pi*i/n)*d,z])
 tube(p,walnut,pts,.018)
 pts.forEach(([x,y,z],i)=>{egg(p,i%4?sun:red,x,y,z,.078,.09,.061);if(i%3===1)egg(p,'#6fa632',x,y-.137,z,.042,.097,.027).rotation.z=.294})
}
function sign(p,x,y,z,w){
 const a=group(p,x,y,z);a.scale.setScalar(w/5)
 box(a,walnut,0,0,0,5.09,1.29,.177,.075)
 box(a,brass,0,0,.105,5,1.235,.115,.057)
 box(a,deep,0,0,.178,4.881,1.128,.069,.034)
 type(a,'APNA HOTEL',0,.029,.238,4.282,.878,'#ffe39a')
 for(let i=-8;i<=8;i++)for(let s of [-1,1])egg(a,bulb,i*.275,s*.46,.234,.027,.027,.023)
}
function rate(p,x,y,z,w=1){
 const a=group(p,x,y,z);a.scale.setScalar(w)
 box(a,maple,0,0,0,1.235,1.464,.141,.045)
 box(a,deep,0,0,.083,1.113,1.321,.034,.014)
 type(a,'THALI',0,.388,.108,.831,.372,white)
 type(a,'₹1',0,-.166,.11,.775,.824,'#ffda48')
}


function shop(p){
 const wall='#ea8b55'
 for(const s of [-1,1]){
  box(p,wall,5.235*s,3.236,4.92,5.204,7.1,.358)
  box(p,teal,5.142*s,.63,5.129,4.999,1.249,.22)
  box(p,walnut,s*2.662,2.157,5.128,.231,4.352,.306)
  box(p,gold,s*2.85,2.126,5.105,.084,4.252,.214)
  plant(p,2.612*s,0,5.749,1.304)
  for(let k=0;k<11;k++)box(p,k%2?'#ffda8a':'#eeaa6c',3.928*s,1.692+.294*k,5.106,1.647,.028,.068)
  for(let j=0;j<3;j++)egg(p,j%2?rose:sun,s*(2.917+.067*j),4.41-.174*j,5.391,.115,.141,.12)
  garland(p,s*1.266,3.956,5.156,2.535,.428,21)
 }
 box(p,wall,0,6.98,4.916,15,5.821,.417)
 box(p,teal,0,5.926,5.092,9,.217,.541)
 for(let i=-4;i<=4;i++){
  box(p,'#ffc577',i*.99,6.436,5.193,.96,.839,.153,.024)
  for(let k=-1;k<=1;k++)box(p,brick,i*.99+.253*k,6.434,5.287,.112,.31,.028,.014)
 }
 box(p,teal,0,6.914,5.133,9,.161,.471)
 sign(p,0,5.134,5.281,5.42)
 for(let i=-8;i<=8;i++){
  const c=i%2?'#e6402f':'#fff1bc'
  box(p,c,i*.387,4.222,5.593,.39,.088,1.167).rotation.x=.329
  box(p,c,i*.387,3.961,6.136,.388,.21,.084)
  egg(p,c,i*.387,3.85,6.136,.193,.109,.042)
 }
 for(let i=-5;i<=5;i++){
  box(p,i%2?'#b07666':'#c48471',i*1.16,-.106,6.391,1.151,.191,2.892,.013)
  box(p,i%2?cream:ink,i*1.16,-.173,7.827,1.15,.28,.19,.022)
 }
 box(p,'#60526a',0,-.414,9.54,35,.194,6)
 const board=group(p,1.682,1.143,6.003)
 board.rotation.y=-.245;board.rotation.x=-.129;rate(board,0,0,0,1.114)
 for(let s of [-1,1])box(board,walnut,s*.521,-.773,-.078,.095,.832,.122)
 // A bicycle parked outside the entrance.
 const bike=group(p,-2.543,.006,6.488);bike.rotation.y=.4;bike.scale.setScalar(.822)
 for(let s of [-1,1]){
  ring(bike,ink,.819*s,.413,0,.403,.049);ring(bike,silver,.819*s,.413,.009,.347,.019)
  for(let i=0;i<8;i++)box(bike,silver,.819*s,.413,0,.013,.694,.012).rotation.z=i*pi/8
 }
 const A=[-.819,.413,.053],B=[-.438,1.094,.053],C=[-.028,.419,.053],D=[.564,1.057,.053],E=[.819,.413,.053]
 for(const [a,b] of [[A,B],[B,C],[A,C],[B,D],[C,D],[D,E],[D,[.481,1.327,.058]]])tube(bike,red,[a,b],.046,4,8)
 box(bike,ink,-.442,1.151,.061,.422,.117,.142,.057);box(bike,ink,.478,1.326,.07,.239,.082,.515,.029)
 box(bike,'#be7538',.873,1.114,.047,.548,.382,.51,.056)
 for(let i=0;i<4;i++)box(bike,gold,.873,.981+i*.081,.31,.547,.029,.028)
 const canopy=group(p,0,0,7.016)
 for(let i=0;i<72;i++)egg(canopy,i%3?'#197960':'#86b640',(i%2?1:-1)*(2.496+rand()*2.09),5.656+rand()*1.73,rand()*.847,.174,.379,.118).rotation.z=i
 return t=>canopy.rotation.z=.019*Math.sin(3*t)
}
function tile(p){
 const map=canvas(512,512,(c,w,h)=>{
  c.fillStyle='#ffe4b8';c.fillRect(0,0,w,h)
  for(let x of [0,256])for(let y of [0,256]){
   c.fillStyle=x===y?'#e6b684':'#fcd7a1';c.fillRect(x+2,y+2,252,252)
   c.fillStyle='#307873';c.beginPath();c.moveTo(x,y+34);c.lineTo(x+34,y);c.lineTo(x+64,y+34);c.lineTo(x+34,y+64);c.fill()
  }
 })
 map.repeat.set(12,11)
 const floor=mesh(p,new T.PlaneGeometry(20,14.3),mat(white,{map,roughness:.675}),0,-.004,0)
 floor.rotation.x=-pi/2
}
function interior(p){
 tile(p)
 const ceiling=group(p),fan=group(ceiling,0,4.588,.85)
 cyl(fan,walnut,0,.761,0,.046,.046,1.549)
 cyl(fan,teal,0,0,0,.213,.167,.196)
 for(let i=0;i<3;i++){const blade=group(fan);blade.rotation.y=i*tau/3;box(blade,walnut,0,0,.729,.228,.042,1.227,.02)}
 for(let s of [-1,1]){
  const a=group(p,3.829*s,0,0);a.rotation.y=-s*pi/2
  box(a,peach,0,3,-.277,12,7,.414)
  box(a,teal,0,.69,-.051,11,1.376,.166)
  box(a,maple,0,1.359,.046,11,.089,.148)
  for(let i=-1;i<=1;i++){
   const x=i*3.182
   arch(a,x,1.606,.021,1.195,1.824,walnut)
   arch(a,x,1.686,.038,1.071,1.724,lit('#a6e3e3'))
   for(let j=-2;j<=2;j++)box(a,lit(j%2?'#87b4b6':'#d3bf9a'),x+j*.406,1.991,.057,.399,.544+.29*Math.cos(j*3),.024)
   for(let j=-1;j<=1;j++)box(a,walnut,x+j*.597,2.946,.097,.059,2.659,.052)
   for(let y of [2.62,3.46])box(a,walnut,x,y,.104,2.204,.068,.072)
   box(a,maple,x,1.659,.158,2.561,.149,.479,.034)
   plant(a,x-.633,1.751,.157,.561)
  }
  for(const z of [-1.594,1.569,4.434]){
   box(p,walnut,s*3.725,2.616,z,.231,5.413,.233)
   pendant(p,s*2.238,3.893,z)
  }
 }
 box(ceiling,'#fceed3',0,5.487,-.294,7.572,.109,10.449)
 for(let i=-2;i<=2;i++)box(ceiling,maple,0,5.269,i*2.298,7.648,.278,.216)
 return (t,j)=>{ceiling.visible=j!==2&&j!==16;fan.rotation.y=4.3*t}
}
function bench(g,x,z,w=2.25){
 box(g,walnut,x,.594,z,w,.178,.691,.049)
 box(g,'#b6412b',x,.729,z,w,.136,.659,.061)
 for(let s of [-1,1])box(g,maple,x+s*w*.386,.274,z,.123,.54,.451)
}
function table(g,x,z,w,d,m,level=1.156){
 box(g,walnut,x,level-.142,z,w-.097,.211,d-.042,.032)
 box(g,m,x,level-.053,z,w,.101,d,.042)
 for(let s of [-1,1])for(let i of [-1,1])box(g,teal,x+s*(w/2-.196),level*.45,z+i*(d/2-.163),.148,level*.91,.154,.022)
}
function condiments(p,x,y,z){
 const g=group(p,x,y,z)
 box(g,maple,0,.081,0,.458,.16,.249,.019)
 for(const s of [-1,1]){
  cyl(g,s===1?rose:cream,s*.111,.231,0,.081,.088,.281)
  cyl(g,silver,s*.111,.382,0,.081,.081,.074)
 }
}
function kitchen(p){
 const wood=top()
 box(p,'#efaa61',0,2.884,-4.255,12,6.21,.221)
 for(let i=-11;i<=11;i++)for(let j=0;j<6;j++)box(p,['#0c726d','#117d71','#258983'][(i+2*j+24)%3],.344*i,1.29+j*.295,-4.093,.337,.289,.062)
 table(p,0,-3.326,7.622,1.166,wood)
 for(let i=-4;i<=4;i++)box(p,teal,i*.827,.547,-2.736,.809,1.031,.072,.029)
 for(const s of [-1,1]){
  for(let j=0;j<2;j++){
   box(p,walnut,s*2.398,2.873+j*.827,-3.803,2.476,.101,.571)
   for(let i=0;i<6;i++){
    const x=s*(1.426+i*.386),y=2.923+j*.827
    if(j===1){
     cyl(p,[red,gold,cream,jade][i%4],x,y+.195,-3.769,.136,.141,.377)
     cyl(p,walnut,x,y+.408,-3.769,.154,.154,.069)
     box(p,cream,x,y+.212,-3.624,.149,.098,.012)
    }else{cyl(p,silver,x,y+.17,-3.741,.146,.114,.32);flatRing(p,steel,x,y+.342,-3.741,.141,.018)}
   }
  }
 }
 sign(p,0,3.636,-3.609,2.528)
 for(let x of [-.854,-.436,0,.436,.854]){
  tube(p,ink,[[x,3.071,-3.87],[x,2.572,-3.829]],.022)
  egg(p,silver,x,2.49,-3.811,.092,.131,.047)
 }
 box(p,walnut,0,3.041,-3.949,2.19,.089,.126)
 const fog=[]
 for(let x of [-2.476,-.876,.946,2.314]){
  cyl(p,ink,x,1.223,-3.169,.462,.476,.107)
  cyl(p,silver,x,1.56,-3.18,.489,.404,.559)
  flatRing(p,steel,x,1.833,-3.18,.49,.027)
  cyl(p,'#f59a23',x,1.826,-3.18,.466,.461,.007)
  for(let s of [-1,1])ring(p,ink,x+s*.482,1.668,-3.18,.119,.03)
  fog.push([steam(p,2),x])
 }
 for(let s of [-1,1])pendant(p,1.623*s,3.592,-2.489)
 return t=>fog.forEach(([fn,x])=>fn(t+x,x,1.845,-3.18,1.34))
}
function counter(p){
 const wood=top()
 table(p,0,.978,5.216,1.831,wood)
 box(p,teal,0,.51,1.787,5.035,1.031,.114)
 for(let j=-11;j<=11;j++)box(p,'#095057',j*.217,.469,1.853,.049,.961,.04)
 box(p,brass,0,.942,1.85,5.047,.05,.043)
 for(let i=0;i<5;i++)platter(group(p,1.966,1.163+i*.071,.674),.431)
 condiments(p,-2.224,1.157,.569)
 const board=group(p);board.name='price';rate(board,-1.929,1.632,.81,.641)
 cup(p,1.474,1.159,1.351)
}
function wings(g){
 const wood=top()
 for(let s of [-1,1])for(let j=0;j<2;j++){
  const z=.167+3.163*j,x=2.531*s
  table(g,x,z,1.872,1.238,wood)
  bench(g,x,z-.99,1.594);bench(g,x,z+.928,1.594)
  condiments(g,x+.521*s,1.161,z)
  cup(g,x-.682*s,1.159,z+.318,.915)
  const meal=thali(g)
  place(meal,x-.109*s,1.16,z-.081,.443)
 }
}


function ownerArt(){
 const art=skin('poor')
 art.skin='#e89556'
 art.drawHair=({shape,dot})=>{
  shape('M83 304Q29 178 97 129Q120 29 241 70Q364 14 458 96Q569 118 518 315L470 223Q401 239 372 171Q270 232 125 218Z','#432134',ink,12)
  shape('M69 156Q269 67 531 157L530 203Q308 130 65 204Z','#fff3c8',ink,10)
  shape('M77 172Q289 94 521 169',null,red,12)
  shape('M80 212L110 232L86 266ZM484 226L513 209L510 273Z','#e8c2a6')
 }
 art.drawShirt=({shape,dot})=>{
  shape('M211 0H389V119H211Z','#c46b43',ink,14)
  shape('M206 97L115 123Q68 143 80 244L88 543H510L520 201Q520 126 409 104Z',cream,ink,14)
  shape('M163 132L190 270H410L442 132',null,'#842132',25)
  shape('M161 221H439L508 364V544H92V364Z','#e44731',ink,12)
  shape('M103 424H502M105 458H501',null,'#ffb342',13)
  shape('M212 290H388Q306 427 212 290',cream)
  for(let x of [261,301,341])shape('M'+x+' 269q-12 -15 0 -28',null,cream,9)
  shape('M362 401L461 407L444 570L345 554Z',white,ink,8)
  shape('M355 519L441 532M356 534L440 547',null,jade,6)
 }
 return art
}
// The three students keep their hairstyles and accessories in the framed portraits.
function alum(n,now){
 const spec=skin(['girl','friend','kid'][n])
 const accent=['#de3154','#00838e','#6751bc'][n]
 if(n===1)spec.faceDetail=({c,shape})=>{
  for(const x of [-85,85]){c.beginPath();c.arc(x,0,68,0,tau);c.lineWidth=10;c.strokeStyle='#312344';c.stroke()}
  shape('M-15 -1Q0 -10 15 -1M-151 -8L-187 -25M151 -8L187 -25',null,ink,11)
 }
 if(n===2){spec.skin='#d5864e';spec.faceDetail=({dot})=>dot(166,54,6,6,'#7b3c37')}
 if(n===1&&now){
  spec.drawHair=({shape,dot})=>{
   shape('M83 318L69 163H529L512 320L474 226L111 221Z',ink)
   shape('M81 167Q116 24 268 35H328Q483 41 517 167Z',gold,ink,10)
   shape('M265 131L263 28H336V133','#ffcb39',ink,9)
   shape('M54 155Q288 138 545 155L558 203Q302 191 42 208Z',sun,ink,10)
   shape('M159 119Q179 77 214 72',null,'#ffeda8',16)
  }
 }
 spec.drawShirt=({shape,dot})=>{
  const col=now?[white,'#ffd247','#283e6f'][n]:['#f15a7c','#27b9b6','#9375e6'][n]
  shape('M202 0H398V145H207Z','#d8824f',ink,12)
  shape('M212 83L99 142L84 532Q310 576 519 532L506 142L382 83Z',col,ink,14)
  shape('M213 98L302 163L383 98L432 145L348 240L300 188L242 239L165 152Z',white,ink,9)
  if(!now){
   for(let x of [137,459])shape('M'+x+' 146v347',null,'#3a2944',37)
   shape('M284 217L319 217L341 363L299 405L259 363Z',accent,ink,8)
   shape('M352 409V474H426V409Z',cream,ink,6)
   return
  }
  if(n===0){
   shape('M297 191L352 234L299 413L243 234Z',jade,ink,8)
   shape('M196 140Q71 417 205 384Q284 376 223 143M386 151Q470 204 423 321',null,ink,19)
   dot(418,335,45,45,ink);dot(418,335,30,30,'#72cee4')
   shape('M167 455H229M198 424V484',null,rose,22)
  }else if(n===1){
   shape('M151 128L163 536M449 130L435 536',null,'#ff571d',61)
   shape('M96 327H504M96 458H504',null,white,29)
  }else{
   shape('M182 117L300 448L419 123L297 169Z',cream,ink,8)
   shape('M264 191H341L317 241L336 354L300 413L263 346L286 239Z',red,ink,10)
   shape('M374 358H459',null,white,19)
  }
 }
 return spec
}
function photoWall(g){
 box(g,'#efa259',0,3.12,-3.961,11,8,.218)
 box(g,jade,0,.659,-3.749,10,1.339,.213)
 box(g,walnut,0,1.363,-3.584,10,.111,.361)
 for(let j=-15;j<=15;j++)box(g,teal,.242*j,.684,-3.634,.064,1.298,.087)
 const faces=[]
 for(let i=0;i<3;i++){
  const f=group(g,(i-1)*2.047,2.867,-3.618)
  box(f,walnut,0,0,0,1.827,2.367,.179,.073)
  box(f,brass,0,0,.093,1.726,2.261,.072,.036)
  box(f,cream,0,0,.148,1.623,2.151,.062)
  box(f,['#8bd7d1','#70bee4','#ffba6d'][i],0,.126,.189,1.447,1.731,.044)
  const flat=group(f,0,-.744,.24);flat.scale.z=.19
  const who=human(flat,alum(i,true))
  const pose={...neutral(0,0,0,.459),tilt:[.054,-.061,.082][i],smile:1}
  pose.right=i===0?R(.701,.593,.246,'open',-.328):i===1?R(.188,.17,.321,'open',.842):R(.561,-.156,.292)
  who(pose)
  type(f,['DOCTOR','ENGINEER','BUSINESS'][i],0,-.907,.286,1.117,.231,deep)
  faces.push(f)
 }
 for(let s of [-1,1]){
  garland(g,s*1.695,4.814,-3.434,3.376,.382,22)
  plant(g,3.245*s,0,-2.917,1.327)
 }
 const d=dial(g,0,4.512,-3.221,.386);d.hour.rotation.z=-.086;d.minute.rotation.z=-pi/2
 return faces
}
function laptops(p){
 // Dual displays at the engineer's workstation.
 for(let s of [-1,1]){
  const monitor=group(p,s*1.178,2.144,-2.674);monitor.rotation.y=-s*.21
  box(monitor,ink,0,-.556,0,.113,.582,.162)
  box(monitor,ink,0,0,0,1.609,1.124,.108,.058)
  box(monitor,lit('#123856'),0,0,.057,1.489,.975,.023)
  for(let i=0;i<8;i++)box(monitor,lit('#33738a'),0,-.377+.109*i,.073,1.424,.006,.01)
  if(s<0){
   for(let i=0;i<5;i++)box(monitor,lit('#84fff6'),-.497+i*.241,-.233+i*.056,.084,.147,.21+i*.112,.016)
  }else{
   for(let i=0;i<4;i++)ring(monitor,lit('#8cefe0'),0,0,.081,.097+i*.097,.01)
   for(let i=0;i<8;i++)box(monitor,lit('#b5fff6'),0,0,.081,.012,.846,.013).rotation.z=i*pi/8
  }
 }
}
function lab(p){
 box(p,deep,0,2.62,-3.263,18,9.81,.257)
 for(let j=-5;j<=5;j++)box(p,'#104757',j*.667,3.671,-3.067,.632,2.167,.048)
 box(p,lit('#ffb542'),0,3.968,-2.978,5.625,.067,.063)
 type(p,'TECH LAB',0,3.472,-3.012,2.197,.689,'#d9fffa')
 for(let i of [-1,1])pendant(p,i*1.716,3.993,-1.34)
 box(p,teal,0,0,0,13,.072,12)
 table(p,0,-2.488,6.811,1.45,top())
 laptops(p)
 for(let s of [-1,1]){
  box(p,lit('#99e9ff'),s*2.032,3.004,-2.983,.07,5.34,.038)
  for(let j=0;j<6;j++){
   box(p,ink,s*2.689,.468+.665*j,-2.697,1.001,.554,.319)
   for(let k=0;k<5;k++)box(p,lit(k%2?gold:jade),s*2.688+.136*(k-2),.468+.665*j,-2.488,.063,.063,.052)
  }
 }
 table(p,0,.722,3.876,1.204,top())
 const computer=group(p,.69,1.243,.681)
 box(computer,silver,0,0,0,1.225,.066,.645,.029)
 box(computer,'#477086',0,.411,.302,1.203,.839,.087,.043).rotation.x=.169
 type(computer,'</>',0,.413,.387,.422,.294,cream)
 cup(p,-1.238,1.161,.734)
}
function lights(scene){
 scene.environmentIntensity=.333;scene.background=new T.Color('#ffa974')
 const sun=add(scene,new T.DirectionalLight(0xffefd9,2.188),-5.5,7.88,6.6)
 sun.castShadow=true;sun.shadow.mapSize.set(2048,2048)
 Object.assign(sun.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:.1,far:30});sun.shadow.camera.updateProjectionMatrix()
 sun.shadow.normalBias=.003;sun.shadow.bias=-.00013
 const rim=add(scene,new T.DirectionalLight(0xffcc83,1.571),1.843,4,-3.85)
 const sky=add(scene,new T.HemisphereLight(0xfff2d3,0xffb490,.572))
 for(let x of [-2.07,2.07])add(scene,new T.PointLight(0xffbe57,3.581,4.95),x,3.531,-1.234)
 const glow=add(scene,new T.PointLight(0xffac42,1.456,5.8),0,3.836,5.837)
 return q=>{
  const dusk=q.j===20
  sun.intensity=dusk?.703:2.188;sky.intensity=dusk?.393:.572;rim.intensity=dusk?2.11:1.571
  sun.color.set(dusk?'#8da9ff':'#fff1d9');glow.intensity=dusk?14.08:1.546
 }
}


// Lens marks follow the dialogue, with the camera moving in the room.
const shots=[
[0,'street'],
[1.014,'counter'],
[1.85,'overhead'],
[2.717,'rim'],
[3.659,'question'],
[4.614,'profit'],
[6.351,'reply'],
[7.985,'gallery'],
[9.437,'doctor'],
[10.339,'computers'],
[11.197,'business'],
[12.696,'connection'],
[15.055,'student'],
[16.613,'slide'],
[17.719,'friends'],
[18.915,'now'],
[20.032,'payment'],
[21.589,'give'],
[23.407,'learn'],
[24.716,'future'],
[25.614,'dusk']]
export function direct(t,talk){
 const j=Math.max(0,shots.findLastIndex(v=>v[0]<=t)),a=t-shots[j][0],d=(shots[j+1]?.[0]??26.7)-shots[j][0],u=ease(a,0,d),f=a/d
 const q={j,t,a,d,u,f,vo:clamp(1.118*talk('host',t)),memory:j>=12&&j<=14?.225:0,flare:0}
 const shot=(eye,at,fov=38,aperture=95,focus=at,roll=0)=>({cam:{eye,at,focus,fov,aperture,roll},props:q,day:true})
 if(j===0)return shot([-2.66+2.414*u,2.225+1.025*u,19.21-2.291*f],[.057,2.753,5.106],47.223,92)
 if(j===1)return shot([1.63-2.222*u,4.239-.979*u,12.292-2.129*f],[0,2.024,.431],39,101)
 if(j===2)return shot([.001,6.95-.456*u,1.047],[0,1.151,1.038],37.41,42,[0,1.388,.867],.146-.223*u)
 if(j===3)return shot([-1.58+2.962*u,2.729-.795*u,6.381-.19*u],[0,1.701,1.029],38,117,[0,1.32,1.11])
 if(j===4)return shot([-2.362+1.061*u,2.85-.563*f,10.851-.919*u],[0,2.116,.023],40.5,97)
 if(j===5)return shot([3.529-1.334*u,2.487-.397*u,6.785+.35*f],[-.756,1.683,.109],36,131,[-.751,2.291,.247])
 if(j===6){
  const pan=ease(a,1.159,1.719)
  return shot([-.48+1.766*u,2.114-.54*f,8.363-.531*f],[.264+.644*pan,2.154+.428*pan,.104],36.79,115,[0,2.16,.283],-.044*pan)
 }
 if(j===7)return shot([-3.338+4.09*u,2.137+1.107*u,10.898-1.144*f],[-1.331+1.632*u,2.719,-3.651],46.276,106)
 if(j===8)return shot([-2.746+1.035*u,3.103-.528*f,2.924-.535*f],[-2.047,2.51,-3.463],37.992,69)
 if(j===9)return shot([-2.133+3.514*f,3.583-.583*u,10.897-1.27*f],[.035,2.062,-.377],40,86)
 if(j===10)return shot([.028+2.753*u,2.246+.773*u,4.98-2.23*u],[1.529+.543*u,2.599,-3.392],37,93)
 if(j===11){
  q.flare=.339*ease(a,2.085,2.364)
  return shot([-1.227+2.38*u,3.345-1.626*f,11.936-3.843*u],[-.628*u,2.389,-1.266+1.26*u],42.535,69,[-.69,2.103,-.173])
 }
 if(j===12){
  q.flare=.412*(1-ease(a,0,.326))
  return shot([-3.295+1.56*u,3.383-1.427*u,7.882-.901*f],[0,1.907,.27],36.383,115)
 }
 if(j===13)return shot([-1.981+2.099*u,3.838-1.346*f,7.545+.287*f],[-.751+.224*u,1.599,.82],40.41,84,[.22,1.361,.817])
 if(j===14||j===15){
  const b=ease(t,17.719,20.032)
  q.flare=.149*pop(t,18.919,.104)
  return shot([-3.834+6.886*b,5.312-2.46*b,12.689-.237*b],[0,1.787+.359*b,.29],41.1,82)
 }
 if(j===16)return shot([.883-.865*u,6.534-.486*u,4.599-.241*u],[.041,1.234,.997],37.524,52,[.236,1.221,.872],-.078+.096*u)
 if(j===17)return shot([3.68-3.92*u,3.835-1.326*u,11.333-1.988*f],[.188,1.993,.091],40.814,91)
 if(j===18||j===19){
  const v=ease(t,23.407,25.614)
  q.flare=.316*pop(t,24.728,.114)
  return shot([-.82+1.631*v,2.276+.876*v,7.691+1.207*v],[0,2.043+.152*v,.116],37.644,101)
 }
 return shot([.207+1.674*u,2.692+.837*u,16.789+2.397*f],[0,2.783,5.328],47.1,76)
}
function person(x,y,z,k,q,offset=0){
 const {a,u,t}=q
 const wave=a+offset
 return {...neutral(x,y,z,k),shadow:true,smile:.72,blink:Math.max(pop(wave,.628,.053),pop(wave,1.704,.058)),bob:.027*Math.sin(t*4.653+offset)-.032*pop(wave,.33,.127),
  tilt:.051*Math.sin(wave*5.664),nod:.061*pop(wave,.427,.15),brow:.263*Math.sin(4.57*wave),lean:.037*Math.sin(t*2.814+offset),
  hair:.028*Math.sin(3.334*wave),squash:.014*Math.cos(4.513*wave)}
}
// Reach a world-space target without drifting as the torso leans and breathes.
function reach(a,s,x,y,z,mode='fist',rot=0){
 const [X,Y,Z]=a.xyz,h=a.size
 const dx=(x-X)/h-a.lean,dy=(y-Y)/h-1.46-a.bob,dz=(z-Z)/h
 a[s===1?'right':'left']=hand(dx,dy,dz,s*.526+dx*.287,dy*.476-.141,dz*.476,mode,rot)
}
function notebook(p){
 const g=group(p)
 for(let i of [-1,1]){
  const half=group(g)
  half.rotation.z=.114*i
  box(half,teal,.269*i,0,0,.544,.049,.774,.022)
  box(half,cream,.263*i,.046,0,.509,.057,.749,.019)
  for(let k=0;k<7;k++)box(half,'#77a5a1',.277*i,.077,-.279+k*.087,.348,.006,.009)
 }
 return g
}
function tablet(p){
 const g=group(p)
 box(g,ink,0,0,0,1.035,1.736,.109,.078)
 box(g,lit('#fffee3'),0,0,.061,.923,1.584,.034,.017)
 box(g,teal,0,.553,.09,.911,.453,.023)
 type(g,'APNA HOTEL',0,.57,.111,.821,.246,white)
 type(g,'BILLS',0,.215,.104,.443,.196,deep)
 const paid=group(g,0,-.119,.102)
 egg(paid,lit('#008369'),0,0,0,.198,.198,.034)
 tube(paid,white,[[-.104,0,.045],[-.021,-.061,.045],[.108,.093,.045]],.026,12,8)
 type(paid,'PAID',0,-.377,.021,.488,.253,jade)
 const button=group(g,0,-.415,.117)
 box(button,jade,0,0,0,.762,.372,.053,.026);type(button,'PAY',0,.006,.031,.52,.258)
 return {g,paid,button}
}
function setupObjects(g){
 const meal=thali(g,true),steam1=steam(g),steam2=steam(g,2),rupee=coin(g)
 const books=notebook(g),pencil=group(g)
 cyl(pencil,gold,0,.155,0,.019,.019,.402);cyl(pencil,wood,0,-.074,0,.022,.001,.063);cyl(pencil,rose,0,.381,0,.021,.021,.05)
 const trays=[-1,0,1].map((i)=>thali(g))
 const dishes=[-1,0,1].map(()=>{const p=group(g);return {p,draw:steam(p,2)}})
 const spoon=group(g);box(spoon,silver,0,0,.163,.056,.024,.398,.011);egg(spoon,silver,0,0,-.061,.088,.031,.137)
 const pay=tablet(g),digit=group(g)
 tube(digit,ink,[[1.941,-.041,2.317],[.484,.018,.442],[.202,0,.211]],.09,14,12)
 egg(digit,ink,.169,.002,.147,.127,.074,.138)
 tube(digit,ink,[[.188,.013,.201],[.098,.033,.067],[0,0,0]],.048,12,9)
 egg(digit,ink,0,0,0,.051,.054,.054)
 const bill=group(g)
 box(bill,cream,0,0,0,.845,1.193,.041,.018)
 type(bill,'RENT',0,.386,.029,.557,.251,ink)
 for(let i=0;i<5;i++)box(bill,wood,0,.156-.105*i,.027,.611,.013,.009)
 const closedBook=group(g)
 for(let i=0;i<3;i++){const b=group(closedBook,0,i*.127,0);b.rotation.y=.16*Math.cos(i*2)
  box(b,[rose,teal,gold][i],0,.064,0,.622,.121,.54,.024)
  box(b,cream,0,.068,.264,.576,.071,.027)
 }
 const purse=group(g)
 for(let i of [-1,1]){
  box(purse,walnut,i*.19,0,0,.398,.474,.093,.039)
  box(purse,maple,i*.19,0,.037,.361,.428,.06,.022)
  for(let k=0;k<2;k++)box(purse,walnut,.188*i,.068-.156*k,.081,.286,.029,.016)
 }
 return {meal,rupee,steam1,steam2,books,pencil,trays,dishes,spoon,pay,bill,digit,closedBook,purse}
}


export function home(scene){
 const light=lights(scene),building=group(scene),street=group(building),kitchenSet=group(building),bar=group(building),gallery=group(building),seating=group(building),row=group(building),studio=group(scene)
 const inside=interior(building)
 // Keep the roof and facade out of the shadow map for the indoor key.
 building.traverse(o=>{if(o.isMesh)o.castShadow=false})
 const leaves=shop(street),pots=kitchen(kitchenSet),images=photoWall(gallery)
 counter(bar);wings(seating);lab(studio)
 table(row,0,.951,4.862,1.674,top())
 bench(row,0,-.334,4.589)
 for(let s of [-1,1]){
  cup(row,2.139*s,1.157,.826);condiments(row,2.11*s,1.161,1.375)
 }
 const props=group(scene)
 const {meal,steam1,steam2,rupee,books,pencil,trays,dishes,spoon,pay,bill,digit,closedBook,purse}=setupObjects(props)
 const steamRoot=props.children.slice(1,3)
 const timberInsert=box(scene,top(),0,1.073,1.016,5.254,.165,4.801,.034)
 const artist={
  owner:human(scene,ownerArt()),host:human(scene),
  ...Object.fromEntries(Array.from({length:6},(_,k)=>['A'+k,human(scene,alum(k%3,k>=3))]))
 }
 const guests=Array.from({length:4},(_,i)=>human(seating,skin(['friend','mom','kid','dad'][i])))
 const rear=group(building)
 box(rear,peach,0,3.08,-3.674,9,7,.162);box(rear,teal,0,1.046,-3.493,9,2.083,.088)
 sign(rear,0,3.659,-3.278,4.397)
 for(let s of [-1,1]){pendant(rear,s*2.779,3.493,-2.709);plant(rear,s*2.49,0,-2.167,1.383)}
 const labKeys=group(studio)
 // A narrow handwoven runner and a pair of marigold pots mark the long table.
 const runner=group(row,0,1.157,.956)
 box(runner,'#923437',0,0,0,4.851,.009,.662)
 for(let s of [-1,1]){
  box(runner,'#ffc857',0,.006,s*.294,4.848,.005,.023)
  const flowers=group(row,s*2.063,1.179,.462)
  cyl(flowers,brass,0,.137,0,.102,.128,.281)
  for(let k=-1;k<=1;k++){
   tube(flowers,jade,[[0,.19,0],[k*.105,.419+.069*Math.cos(k*3),0]],.013,6,6)
   egg(flowers,k?sun:rose,k*.105,.429+.069*Math.cos(k*3),0,.083,.082,.083)
  }
 }
 box(labKeys,ink,-.206,1.198,.674,1.041,.069,.367,.026)
 for(let i=-5;i<=5;i++)for(let k=0;k<3;k++)box(labKeys,'#93cdca',-.206+i*.091,1.239,.571+.106*k,.071,.027,.078,.012)
 return(day,t,q)=>{
  const {j,u,a,vo,d}=q,kitchenView=j<7||j===17||j===20
  light(q);inside(t,j)
  street.visible=j===0||j===20
  building.visible=j!==9;studio.visible=j===9
  kitchenSet.visible=kitchenView;bar.visible=kitchenView&&j!==2;timberInsert.visible=j===2
  bar.getObjectByName('price').position.x=j===1?.54:0;bar.getObjectByName('price').visible=![4,5,6,17].includes(j);gallery.visible=[7,8,10,11,15,16,19].includes(j)
  rear.visible=!kitchenView&&!gallery.visible
  seating.visible=[0,7,11,20].includes(j)
  row.visible=[12,13,14,15,16,18,19].includes(j)
  if(street.visible)leaves(t)
  if(kitchenView)pots(t)
  if(seating.visible)guests.forEach((paint,i)=>{
   const s=i%2?1:-1
   if(i<2||j===11||j===7||j===1){paint(null);return}
   const p=person(s*2.479,.121,i<2?-.741:2.196,.697,q,i*.14)
   p.look=-.63*s;p.lookY=.691;p.nod=.093+.11*Math.sin(5*t+i)
   p.turn=-s*.24;p.right=R(.114+.232*Math.sin(5*t+i),.451+.3*Math.sin(5*t+i),.566)
   p.left=L(-.487,.082,.565);paint(p)
  })
  for(const c of props.children)c.visible=false
  const people={}
  function on(name,x,z,k=.865,y=.018,off=.106){
   const h=person(x,y,z,k,q,off);people[name]=h;return h
  }
  function serve(x,y,z,size,yaw=0){
   meal.visible=true;place(meal,x,y,z,size,0,yaw)
   for(let g of steamRoot)g.visible=j!==2
   steam1(t,x-.249*size,y+.354*size,z+.134*size,.956*size)
   steam2(t+.308,x+.106*size,y+.334*size,z-.474*size,.851*size)
  }
  if(street.visible){
   const h=on('owner',-.086,-.281,.937);h.look=.221;h.right=R(.724,.703+.079*Math.sin(8*t),.327,'open',-.393+.371*Math.sin(12*t));h.left=L(-.307,.042,.445)
   serve(0,1.161,.86,.688)
  }
  if(j>=1&&j<=3){
   const h=on('owner',0,-.217,.957)
   const r=ease(t,1.107,1.814)
   const w=.697,x=0,y=1.163+.412*(1-r),z=.38+.723*r
   serve(x,y,z,w)
   const pull=ease(t,2.469,3.64),bounce=Math.sin(pi*pull)
   for(let s of [-1,1])reach(h,s,(.721+.269*pull)*s,y+.091+.254*bounce,z-.033-.647*pull,pull>.273?'open':'fist',-s*(.52+.57*pull))
   h.lookY=.816-.648*pull;h.nod=.146-.212*pull;h.smile=.948;h.lean=.082*(1-r);h.blink=pop(t,1.929,.057)
   rupee.visible=j===2||j===3
   const land=ease(a,.009,.466)
   place(rupee,.012+.118*(1-land),j===2?1.193+.702*(1-land)+.081*pop(a,.514,.054):1.193,-.073,1.298)
   rupee.rotation.x=-pi/2+(j===2?(1-land)*pi*1.5:0)
   rupee.rotation.z=-.066
   if(j===2)delete people.owner
  }
  if(j===4||j===5){
   const host=on('host',-.804,-.078,.854),man=on('owner',.868,-.084,.901)
   if(j===5)delete people.owner
   const offer=ease(t,3.71,4.362),lift=ease(t,4.397,5.18),nod=pop(t,5.689,.148)
   host.turn=.388;host.look=.823;host.lookY=.521-.736*offer;host.smile=.094;host.brow=.87;host.open=vo
   host.tilt=.128-.229*lift;host.nod=.148*nod-.053
   host.right=R(.587+.266*offer,.115+.209*offer+.089*Math.sin(5*t),.596,'open',-.543-.812*offer)
   host.left=L(-.339-.211*lift,.059+.369*lift,.5)
   man.look=-.927;man.turn=-.382;man.nod=.104*pop(t,5.956,.196);man.smile=.701
   man.right=R(.336,.044,.381);man.left=L(-.509,-.02,.564)
   serve(-.234,1.161,1.016,.624)
   rupee.visible=true
   const h=host.left.end
   place(rupee,host.xyz[0]+(h[0]+host.lean)*host.size,host.xyz[1]+(1.46+host.bob+h[1])*host.size+.125,host.xyz[2]+h[2]*host.size+.071,.674,-.102+.271*nod,.289-.602*lift)
  }
  if(j===6){
   const h=on('owner',0,-.039,.958)
   const v=ease(a,.416,1.033),b=pop(a,1.055,.103)
   h.open=t>=7.29?vo:0;h.look=-.313+1.228*v;h.turn=-.176+.648*v;h.lookY=-.564*v
   h.tilt=.145*v-.061;h.nod=.163*pop(a,.31,.133)-.079*v
   h.lean=.088*v;h.left=L(-.135,.133,.341,'open',-.82)
   h.right=hand(.419+.742*v+.081*b,.023+.772*v,.443,.654+.101*v,.039+.306*v,.229,v>.337?'point':'open',-.231-.794*v)
   serve(-.46,1.159,.88,.583)
  }
  if(j===9||j===19){
   const h=on('A4',j===9?-.318:0,-.086,.885)
   h.blink=pop(a,.179,.046);h.lookY=.781;h.look=.761;h.nod=.116+.032*Math.cos(t*8)
   h.right=R(.305,.054+.081*Math.sin(25*t),.861);h.left=L(-.297,.059+.079*Math.cos(22*t),.916)
   if(j===19){
    h.blink=pop(a,.19,.047);h.lookY=-.054;h.smile=.947;h.look=.138;h.nod=.014;h.left=L(-.447,.122,.541);h.right=R(.728,.556,.38,'open',-.21+.283*Math.sin(t*14))
    serve(-.446,1.158,.956,.609)
    books.visible=true;place(books,.688,1.175,1.046,.783,0,-.37)
   }
  }
  if(j===11){
   const h=on('host',-.573,-.419,.825)
   const v=ease(a,.021,.919)
   h.open=vo;h.brow=.954;h.smile=-.053;h.look=.818-.782*v;h.turn=.388-.374*v;h.nod=-.204+.249*v;h.lookY=-.791+.931*v
   h.right=R(.856,.658-.437*v,.429,v<.42?'point':'open',-.383-.812*v)
   h.left=L(-.557,.19+.277*Math.sin(4*a),.438,'open',1.086)
   h.tilt=.176*v-.096;h.step=.433*Math.sin(10*a)*(1-v)
  }
  if(j===12||j===13){
   const h=on('A1',.126,-.181,.776,.136)
   const s=ease(t,15.304,16.482)
   h.lookY=.978;h.nod=.208;h.smile=-.594;h.frown=-.551
   closedBook.visible=true;place(closedBook,1.356,1.161,.834,1,0,-.204)
   if(j===12){
    purse.visible=true;place(purse,.039,1.327+.141*s,.444,1,.078-.11*s,.139)
    for(let i of [-1,1])reach(h,i,.039+i*.385,1.299+.142*s,.521)
    h.look=-.145+.284*Math.sin(5*t);h.tilt=-.149;h.blink=Math.max(h.blink,pop(a,1.089,.124))
   }else{
    const chef=on('owner',-1.612,-.043,.916)
    const v=ease(a,.021,.874),x=-.832+1.028*v,y=1.163+.124*(1-v)
    serve(x,y,.971,.653)
    h.lookY=.626-.882*v;h.look=-.679;h.smile=-.13+1.016*v
    h.left=L(-.426,.162,.754);h.right=R(.696,.204,.798,'open',-.744)
    chef.lean=.182*v;reach(chef,1,x-.631,y+.074,.909)
    chef.look=.817;chef.turn=.368;chef.nod=.216
   }
  }
  if(j===14||j===15){
   const grown=j===15,phase=ease(a,0,.773)
   for(let i=0;i<3;i++){
    const s=i-1,x=1.406*s
    const h=on('A'+(i+(grown?3:0)),x,-.136,grown?.819:.731,grown?.055:.171,.321*i)
    h.turn=-.298*s;h.look=-.831*s;h.lookY=grown?-.104:.432;h.nod=.089*Math.sin(5*a+i);h.tilt=.081*Math.sin(3*t+i)
    h.right=R(.572,.144,.776);h.left=L(-.543,.077,.726)
    h.smile=.886
    if(!grown){
     trays[i].visible=true;place(trays[i],x,1.161,.847,.581);dishes[i].p.visible=true;dishes[i].draw(t+i,x+.037,1.36,.676,.482)
     if(i===1){
      spoon.visible=true;const v=ease(a,.034,.693)*(1-ease(a,.792,1.217))
      place(spoon,-.183+.229*v,1.409+.532*v,.828-.643*v,.863,-.09,.815)
      reach(h,1,.092+.229*v,1.454+.53*v,1.009-.643*v)
      h.open=.429*pop(a,.685,.164);h.blink=Math.max(h.blink,.946*pop(a,.794,.123))
     }else{h.left=L(-.154,.258,.464,'open',-.518);h.open=.294+.26*Math.sin(17*t+i)}
    }else{
     if(i===1){h.right=R(.142,.133,.367,'open',.713);h.smile=.982;h.open=.231+.197*Math.sin(18*t)}
     if(i===0)h.right=R(.711,.534,.285,'open',-.236+.187*Math.sin(7*a))
     if(i===2)h.left=L(-.821,.281*phase,.558,'open',1.327)
    }
   }
  }
  if(j===15||j===16){
   const v=j===16?ease(q.a,.065,.443)*(1-ease(q.a,.51,.94)):0
   pay.g.visible=true;bill.visible=true;place(bill,-.624,1.187,.875,.972,0,-.142);bill.rotation.x=-pi/2
   place(pay.g,.401,1.224,.95,.853);pay.g.rotation.x=-pi/2
   pay.paid.visible=t>=20.487;pay.button.visible=!pay.paid.visible
   if(j===16){digit.visible=true;place(digit,.427+.367*(1-v),1.409+.259*(1-v),1.302+.699*(1-v))}
  }
  if(j===17){
   const h=on('owner',-.771,-.044,.918),student=on('A1',.914,.002,.754,.055)
   const v=ease(a,.103,1.335),x=-.544+1.01*v
   h.turn=.382;h.look=.871;h.lookY=.545;h.nod=.134*pop(a,1.211,.159)
   student.look=-.817;student.turn=-.318;student.lookY=.817-.943*v;student.smile=.064+.928*v;student.brow=.539*(1-v)
   const y=1.161+.196*(1-v)
   serve(x,y,.812,.666)
   reach(h,1,x-.558,y+.104,.755)
   reach(student,-1,1.071-.263*v,1.257+.036*v,.768)
   student.right=R(.121,.141,.338,'open',.722)
   closedBook.visible=true;place(closedBook,1.727,1.156,1.251,.794)
  }
  if(j===18){
   const h=on('A1',0,-.141,.789,.138)
   serve(-.682,1.163,1.01,.531)
   books.visible=pencil.visible=closedBook.visible=true
   place(books,.436,1.164,.837,1.07,0,-.072);place(closedBook,1.461,1.166,.742,.896)
   const x=.573+.125*Math.sin(13*a),z=.613+.359*u+.029*Math.sin(29*t)
   place(pencil,x,1.349,z,1,-.394)
   reach(h,1,x+.047,1.407,z);reach(h,-1,.041,1.281,.589)
   h.nod=.231;h.lookY=.909;h.look=.612;h.tilt=-.149+.044*Math.sin(4*t)
  }
  for(let name in artist)artist[name](people[name])
 }
}

