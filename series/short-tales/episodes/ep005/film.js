import {T,mesh,box,mat,group,egg,tube,cyl,ring,episode,hand,ink,red,cream,yellow,blue,aqua,human,neutral,ease,pop,burst,star,pi,tau,canvas} from './tales.js'
export const cast={}
const shots=[
 [0,'night','mid','think','ask','idea'],[1.511,3,'prop','me','happy','reel'],
 [3.035,2,'pair','give','wow','shop'],[4.839,0,'close','point','wow'],
 [6.169,0,'prop','wave','happy','love'],[8.155,1,'wide','up','happy','kid'],
 [10.084,'home','mid','me','sad','photo'],[11.94,2,'prop','me','sad','exchange'],
 [13.131,1,'pair','give','happy','gold'],[14.379,'night','close','think','sad'],
 [15.98,2,'prop','think','sad','empty']]
function heart(g){
 const shape=new T.Shape()
 shape.moveTo(0,-.431);shape.bezierCurveTo(-1.01,.268,-.293,.736,0,.306);shape.bezierCurveTo(.293,.736,1.01,.268,0,-.431)
 mesh(g,new T.ExtrudeGeometry(shape,{depth:.136,bevelThickness:.041,bevelSize:.049,bevelSegments:4}),'#ff315c')
 egg(g,'#ffbacc',-.233,.273,.184,.094,.037,.015).rotation.z=.42
}
function memory(p){
 const card=group(p)
 box(card,cream,0,0,-.081,1.966,1.919,.116,.047)
 box(card,'#62cad0',0,.086,-.013,1.763,1.544,.035,.015)
 egg(card,'#fff088',.53,.62,.014,.163,.163,.015)
 const faces=group(card)
 for(let j=-1;j<=1;j++){
  const g=group(faces,j*.438,(j?-.082:-.334),j?.009:.121)
  g.scale.setScalar(j?1:.773);g.rotation.z=j*.084
  const hair=j===1?'#433250':ink,skin=j===-1?'#e38654':'#ffb879'
  if(j===1)egg(g,hair,.17,.65,.016,.175,.17,.041)
  egg(g,hair,0,.34,.021,.392,.402,.04)
  egg(g,j>0?red:j<0?blue:aqua,0,-.187,.041,.379,.311,.032)
  egg(g,skin,0,.231,.071,.358,.337,.034)
  egg(g,hair,-.081,.548,.106,.303,.107,.039).rotation.z=.246
  for(let s of [-1,1])egg(g,ink,s*.128,.236,.112,.034,.053,.014)
  tube(g,ink,[[-.082,.117,.116],[0,.073,.116],[.082,.117,.116]],.015)
  if(j===1)egg(g,red,0,.343,.115,.023,.032,.011)
  if(j===-1)for(let s of [-1,1])egg(g,hair,s*.057,.135,.121,.07,.024,.017).rotation.z=-s*.266
 }
 const love=group(card,0,-.813,.392);love.scale.setScalar(.193);heart(love)
 const erase=mat('#fdf4e1',{transparent:true,opacity:0,depthWrite:false})
 box(card,erase,0,.089,.325,1.765,1.551,.016)
 return {card,erase,faces}
}
function coin(p){
 const g=group(p)
 egg(g,'#ffa42a',0,0,0,.337,.337,.073);ring(g,'#ffe471',0,0,.045,.286,.039);star(g,0,0,.066,.169,cream)
 return g
}
function setup(s){
 const glow=group(s.idea)
 for(let i=0;i<3;i++)egg(glow,'#ffda4c',0,.188*i,.01,.044+i*.036,.044+i*.036,.032)
 const cards={}
 for(const k of ['reel','photo','exchange','empty'])cards[k]=memory(s[k])
 const sp=burst(s.reel)
 const shelf=group(s.shop,.864,0,0)
 box(shelf,ink,0,1.596,0,1.515,3.003,.832,.103)
 box(shelf,'#178dac',0,1.968,.424,1.362,1.917,.054,.027)
 for(let i=0;i<3;i++)for(let j of [-1,1]){
  const ph=memory(shelf).card;ph.position.set(.326*j,1.348+i*.606,.486);ph.scale.setScalar(.264)
 }
 box(shelf,cream,0,.651,.431,1.242,.173,.035,.012)
 box(shelf,ink,0,.651,.45,1.02,.079,.026)
 const token=coin(s.shop)
 const h=group(s.love,0,2.226,.21);heart(h)
 const ribbon=ring(s.love,'#ffbb40',0,2.216,.13,1.167,.039)
 const dust=burst(s.love,22)
 const kite=group(s.kid,0,4.121,.08)
 for(let j=0;j<4;j++){
  const corner=group(kite);corner.rotation.z=j*pi/2
  const tri=new T.Shape();tri.moveTo(0,0);tri.lineTo(.49,0);tri.lineTo(0,.49)
  mesh(corner,new T.ShapeGeometry(tri),j%2?yellow:red)
 }
 const string=tube(s.kid,cream,[[0,0,0],[0,1,0]],.012)
 const money=Array.from({length:8},(_,i)=>coin(s.exchange))
 const stack=group(s.gold,.93,0,.164)
 const stacks=Array.from({length:18},(_,j)=>cyl(stack,j%2?yellow:'#ffe473',.348*(j%2?1:-1),0,0,.329,.329,.113))
 const top=coin(stack)
 const falling=Array.from({length:33},(_,i)=>box(s.empty,cream,0,0,0,.044,.049,.026))
 return (q,t)=>{
  const {prop,age:a,u}=q
  if(prop==='idea')glow.position.set(.791,3.252+.093*Math.sin(5*t),.303)
  if(cards[prop]){
   const {card,erase}=cards[prop]
   card.position.set(0,2.232,.021);card.rotation.set(.017,.31-.592*u,-.123+.227*u);card.scale.setScalar(1.016)
   if(prop==='reel'){card.scale.setScalar(.797+.245*ease(a,0,.431));sp(ease(a,.127,.856),0,2.265,.02,1.763)}
   if(prop==='photo'){card.position.set(-.52,1.485+.153*q.beat,.483);card.scale.setScalar(.414);card.rotation.z=.107}
   if(prop==='exchange'){
    const v=ease(a,.217,.892)
    card.position.y+=1.708*v;card.scale.setScalar(1-.999*v)
    money.forEach((o,i)=>{const b=ease(a,.328+.034*i,.744+.036*i);o.position.set(Math.cos(i*pi/4)*b*.814,2.241+Math.sin(i*pi/4)*b*.841,.332);o.rotation.y=3*a+i;o.scale.setScalar(.892*b+.001)})
   }
   if(prop==='empty'){
    const loss=ease(a,.296,1.586)
    erase.opacity=loss;cards.empty.faces.visible=loss<.957;card.rotation.z=-.036-.109*loss;card.position.y-=.161*loss
    falling.forEach((o,i)=>{const v=ease(a,.19+i*.019,1.52+i*.019);o.position.set(Math.sin(i*13)*(.693+.419*v),2.42+.511*Math.cos(i)+2.318*v,.539);o.rotation.z=6*t+i;o.scale.setScalar(.001+Math.sin(pi*v))})
   }
  }
  if(prop==='shop'){token.position.set(.879,.746+.221*Math.sin(t*5),.819);token.rotation.y=t*5}
  if(prop==='love'){
   h.scale.setScalar(1.59+.287*pop(a,.709)+.191*pop(a,1.066));h.rotation.y=.434*Math.sin(t*4)
   ribbon.rotation.y=.638*Math.cos(4*a);dust(ease(a,.251,1.52),0,2.253,.163,1.591)
  }
  if(prop==='kid'){
   const x=.831*Math.cos(t*3.16)
   kite.position.set(x,3.992+.256*Math.sin(t*4),.138);kite.rotation.z=-x*.54
   string.bend([[.46,1.433,.24],[.773,2.659,.116],[x,kite.position.y,.129]])
  }
  if(prop==='gold'){
   stacks.forEach((o,i)=>{const u=ease(a,.036*i,.036*i+.249);o.position.y=.115+.126*Math.floor(i/2)+2.814*(1-u);o.visible=u>.003})
   top.position.y=1.883+.234*Math.sin(a*5);top.rotation.y=t*4;top.scale.setScalar(1.351)
  }
 }
}
function act(q,cam,t){
 if(q.j===6||q.j===9)q.somber=true
 if(q.j===0){q.right.end[1]-=.157;q.look=.636;q.lookY=-.72}
 if(q.j===5){q.size=.669;q.step=.476*Math.sin(q.age*11);q.lean=.122*Math.sin(q.age*3);q.look=Math.cos(t*3.16);q.nod=-.169;q.lookY=-.819;q.right=hand(.694,.642,.35,.608,.276,.139,'fist');q.left=hand(-.716,.137,.216,-.604,-.059,.088,'open',1.32)}
 if(q.j===6){q.left=hand(-.666,-.081,.317,-.617,-.101,.141);q.look=-.725;q.lookY=.78;q.nod=.176}
 if(q.j===9){q.right.end[1]-=.182;q.lookY=.746;q.look=-.65;q.nod=.15;q.smile=-.969;q.tilt=.114}
 if(q.j===10){cam.eye[2]-=.465*q.u;cam.at[1]=2.17}
}
export const {home,direct}=episode(shots,setup,act)
