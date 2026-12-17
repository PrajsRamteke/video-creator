// The Biggest Tip. The spectacles, school portrait and hand over the heart
// link the visitor's three appearances.
import {T,group,box,egg,tube,ring,mesh,cyl,canvas,ink,cream,red,yellow,blue,aqua,label,human,neutral,hand,episode,pi,tau,ease,pop,clamp,mix} from './tales.js'
export const cast={}
const shots=[
 [0,'door','prop','still','happy','porch'],
 [1.49,'door','pair','give','happy','porch'],
 [3.00,'door','pair','give','happy','porch'],
 [4.62,'door','prop','still','happy','porch'],
 [6.37,'home','close','think','ask','why'],
 [8.38,'door','prop','still','sad','porch'],
 [10.49,'home','prop','still','happy','months'],
 [11.54,'door','prop','still','happy','porch'],
 [13.86,'home','close','me','wow'],
 [14.74,'night','prop','still','happy','study'],
 [17.48,'door','prop','still','happy','porch'],
 [18.57,'door','prop','still','happy','porch'],
 [19.72,'school','pair','give','happy','school'],
 [21.43,'home','prop','still','happy','fees'],
 [22.97,'school','prop','still','happy','school'],
 [23.56,'door','prop','still','happy','porch'],
 [24.27,'home','close','me','wow'],
 [25.05,'door','prop','still','happy','porch'],
 [27.79,'door','prop','still','happy','porch'],
 [28.75,'door','pair','me','happy','porch']]
const burgundy='#952342',tomato='#ff4838',walnut='#69352d',wood='#c77745',gold='#ffbd3b',teal='#126668'
const lit=color=>new T.MeshBasicMaterial({color})
const L=(x,y,z,m='fist',rot=0)=>hand(x,y,z,-.65,y*.34-.086,.175,m,rot)
const R=(x,y,z,m='fist',rot=0)=>hand(x,y,z,.65,y*.34-.086,.175,m,rot)
function visitor(job){
 const rider=job==='rider',doctor=job==='doctor',kid=job==='child'
 return {skin:'#db864b',shoe:doctor||kid?'#49385a':tomato,
 drawShirt({shape,dot}){
  const base=doctor?'#fffdfa':rider?tomato:kid?'#a4ddff':'#ffaf30'
  shape('M198 0H402V135H198Z','#bc5c3b',ink,13)
  shape('M217 88L118 119Q76 128 83 223L98 542Q288 572 502 542L517 223Q524 128 482 119L383 88Z',base,ink,16)
  shape('M95 175Q277 274 505 163L489 535L108 540L108 494L448 486L459 241Q174 262 95 175','#29325f29')
  if(doctor){
   shape('M204 107H394L300 353Z','#12a8ae',ink,10)
   shape('M203 87L298 341L392 87L459 158L403 176L439 205L301 355L301 541L301 355L161 205L197 176L141 158Z','#e3f2ff',ink,9)
   shape('M184 124Q113 350 214 354Q298 357 206 121M385 124Q466 220 416 315',null,ink,18)
   dot(417,315,39,39,ink);dot(417,315,27,27,'#78bada');dot(416,315,14,14,cream)
   shape('M360 387H472V461H360Z','#65dbda',ink,7)
   shape('M399 425H435M417 406V441',null,'white',14)
   for(let i of [392,471])dot(271,i,10,10,ink)
  }else if(kid){
   shape('M204 115H391L352 220L300 180L241 220Z',cream,ink,10)
   shape('M270 185H330L315 227L350 391L300 449L250 391L285 227Z','#2e4484',ink,10)
   for(let x of [142,458])shape('M'+x+' 143v335',null,'#433251',37)
  }else{
   shape('M194 114Q281 227 407 114L436 156Q277 282 163 156Z',cream,ink,11)
   if(rider){
    shape('M95 383H505V437H95Z',cream)
    shape('M133 129L435 551',null,ink,70);shape('M133 129L435 551',null,'#593153',40)
    dot(406,290,54,54,white);shape('M366 290H445Q411 369 366 290',tomato)
   }
  }
 },
 faceDetail({shape,c,dot},q){
  for(let s of [-1,1]){
   c.beginPath();c.arc(s*85,0,70,0,tau);c.lineWidth=12;c.strokeStyle='#292145';c.stroke()
   if(q.tear){const r=q.tear;dot(s*92,49+r*44,15*r,20*r,'#9be9ff');dot(s*92-3,43+r*35,5*r,6*r,white)}
  }
  shape('M-17 -2Q0 -13 17 -2M-154 -11L-185 -25M154 -11L185 -25',null,ink,12)
 },
 drawHair({shape,dot}){
  const hair='#462533'
  shape('M90 313Q25 243 74 149Q71 77 143 91Q177 8 246 62Q304 4 365 62Q460 15 476 97Q557 97 532 183Q568 215 509 312L475 206Q421 240 386 189Q347 230 302 191Q242 246 197 197Q155 241 118 221Z',hair,ink,12)
  shape('M119 155Q131 95 183 131Q193 81 239 112M353 131Q396 84 427 143',null,'#ffffff24',19)
  if(rider){
   shape('M64 172Q91 9 270 14Q503 -6 533 186Q300 151 64 172Z',tomato,ink,12)
   shape('M285 23Q393 58 400 167',null,burgundy,8)
   shape('M60 156Q243 134 533 179Q441 220 98 201Q-44 203 60 156Z',burgundy,ink,12)
   dot(248,95,44,43,white)
   shape('M214 93H282Q252 159 214 93',tomato)
  }
 }}
}
const white='#fffdf1'
function bag(p){
 const g=group(p)
 tube(g,walnut,[[-.205,.331,0],[-.15,.54,0],[0,.581,0],[.153,.54,0],[.205,.331,0]],.027)
 box(g,'#ed9639',0,0,0,.849,.751,.42,.047)
 box(g,'#ffca65',0,.316,0,.898,.133,.453,.019)
 egg(g,tomato,0,-.035,.221,.256,.252,.024)
 tube(g,white,[[-.16,-.042,.25],[.167,-.042,.25]],.016)
 egg(g,white,0,-.082,.249,.145,.081,.015)
 for(let i=-1;i<2;i++)tube(g,white,[[i*.074,.008,.249],[i*.074-.018,.067,.249],[i*.074+.012,.121,.249]],.013)
 return g
}
function tip(p){
 const g=group(p)
 egg(g,'#f0981a',0,0,0,.229,.229,.059)
 ring(g,gold,0,0,.042,.20,.023)
 label(g,'₹',0,.004,.064,.54,.303,'#68342a',null)
 return g
}
function plant(p,x,z,h){
 const g=group(p,x,.02,z);g.scale.setScalar(h)
 cyl(g,'#d85a3a',0,.304,0,.32,.206,.574)
 cyl(g,'#ffb239',0,.54,0,.359,.358,.124)
 for(let j=0;j<9;j++){
  const l=group(g,0,.54,0);l.rotation.y=j*2.39;l.rotation.z=.21+.126*j
  egg(l,['#0a8d69','#5dbc52','#087655'][j%3],0,.45,0,.134,.501,.066)
 }
}
function porch(p){
 const sky=lit('#ffcd96')
 box(p,sky,0,3,-11,42,24,.19)
 const sun=egg(p,lit('#fffacf'),.48,5.06,-9,.758,.758,.391)
 const city=[]
 for(let i=-6;i<=6;i++){
  const y=1.3+Math.cos(i*2)*.68,x=i*1.326
  const material=lit(['#e78772','#c57879','#ffb27a'][Math.abs(i)%3])
  city.push([material,material.color.clone()])
  box(p,material,x,y/2,-6,1.36,y+.86,1)
  for(let k=0;k<3;k++)for(let r=0;r<2;r++)box(p,lit('#ffe0aa'),x-.39+k*.385,y+.076-r*.504,-5.48,.163,.249,.02)
 }
 const salmon='#ea8b61'
 box(p,'#edb37c',0,-.118,-.418,21,.23,14)
 for(let z=-3;z<6;z++)box(p,'#bc7b63',0,0,z,16,.006,.015)
 for(let i=-8;i<=8;i++)box(p,'#bc7b63',i,0,0,.015,.006,11)
 for(let i=-7;i<=7;i++)box(p,teal,i*.49,.582,-3.254,.06,1.164,.074)
 box(p,teal,0,1.15,-3.25,9,.101,.161,.02)
 for(let s of [-1,1]){
  box(p,salmon,s*4.128,3.5,-1.68,5,8,.41)
  box(p,'#934033',s*1.654,2.307,-1.413,.24,4.84,.391,.047)
  box(p,cream,s*1.813,2.314,-1.512,.088,4.72,.344,.015)
  box(p,walnut,s*2.224,3.142,-1.322,.066,.63,.09)
  box(p,gold,s*2.224,3.223,-1.199,.317,.526,.26,.066)
  box(p,lit('#fff4a4'),s*2.224,3.223,-1.145,.327,.342,.211,.04)
  plant(p,s*1.987,-.82,s===1?1.076:.79)
 }
 box(p,salmon,0,6.97,-1.72,11,5,.46)
 box(p,walnut,0,4.601,-1.458,3.555,.26,.442,.048)
 const petals=[]
 for(let i=0;i<33;i++){
  let x=(i-16)*.096,y=4.39-.299*Math.abs(Math.sin(x*2))
  egg(p,i%3?'#fb9717':red,x,y,-1.332,.074,.091,.078)
  if(i%3===1)egg(p,'#338758',x,y-.177,-1.338,.054,.131,.04).rotation.z=.318
 }
 const mat=box(p,'#bd5140',0,.019,-.621,2.528,.035,1.56,.016)
 for(let s of [-1,1])box(p,'#ffbb44',0,.04,-.621+s*.662,2.46,.009,.047)
 for(let i=0;i<15;i++)petals.push(egg(p,lit(i%2?'#ffdb5a':'#ff8790'),0,0,-2-.13*i,.066,.028,.016))
 const dusk=new T.Color('#505887'),purple=new T.Color('#493558'),warm=new T.Color('#ffcc96')
 return (t,d)=>{
  sky.color.copy(warm).lerp(dusk,d);sun.position.y=5.31-5*d
  city.forEach(([m,col])=>m.color.copy(col).lerp(purple,d))
  petals.forEach((v,i)=>{v.position.x=(i*2.8+t*.83)%8-4;v.position.y=4.84-(i*1.782+t*.461)%4.81;v.rotation.z=i+t*2.82})
 }
}
function portrait(p){
 const g=group(p)
 box(g,'#fff2cf',0,0,-.115,1.84,2.045,.135,.043)
 box(g,'#e8b56e',0,.076,-.033,1.612,1.635,.044,.012)
 const child=group(g,0,-.629,.018);child.scale.set(1,1,.127)
 const pose=human(child,visitor('child'))
 pose({...neutral(0,0,0,.394),tilt:.081,smile:1,right:R(.649,.609,.349,'open',-.293)})
 label(g,'★',0,-.866,.009,.454,.177,burgundy,null)
 return g
}
function calendar(p){
 const g=group(p,0,2.31,.057)
 box(g,teal,0,0,0,2.22,2.125,.16,.083)
 box(g,tomato,0,.806,.147,2.21,.438,.25,.059)
 for(let s of [-1,1])ring(g,ink,s*.746,.946,.227,.194,.039).rotation.y=pi/2
 const pages=['JUN','JUL','AUG','SEP'].map((txt,i)=>{
  const pg=group(g,0,.526,.277-.035*i)
  box(pg,cream,0,-.71,0,2.078,1.47,.023,.01)
  label(pg,txt,0,-.376,.019,1.834,.677,teal,null)
  for(let j=0;j<14;j++)box(pg,j===10?red:'#e4b899',(j%7-3)*.238,-.858-.236*Math.floor(j/7),.026,.151,.148,.019,.009)
  return pg
 })
 return a=>pages.forEach((pg,i)=>{const v=i===3?0:ease(a,i*.26+.091,i*.26+.365);pg.rotation.x=-pi*.788*v;pg.position.y=.526+v*v;pg.visible=v<.86})
}
function school(g){
 box(g,'#ffcf87',0,2,-2.6,16,12,.175)
 box(g,wood,0,2.837,-2.42,5.796,3.844,.15,.075)
 box(g,'#096056',0,2.837,-2.32,5.436,3.497,.07)
 label(g,'A  B  C',0,3.823,-2.227,2.739,.817,cream,null)
 label(g,'1  2  3',0,2.81,-2.222,2.555,.714,gold,null)
 box(g,'#da9452',0,-.071,0,13,.14,12)
 plant(g,1.901,-.943,.884)
}
function fees(p){
 const g=group(p,0,2,.143)
 box(g,'#c6814e',0,0,-.328,8,9,.325)
 for(let j=-5;j<=5;j++)box(g,walnut,j*1.043,0,-.157,.014,8,.014)
 const bill=group(g);bill.rotation.z=.096
 box(bill,cream,0,0,0,2.386,3.15,.093,.046)
 label(bill,'SCHOOL FEES',0,1.08,.065,2.107,.838,teal,null)
 for(let i=0;i<4;i++)box(bill,'#d7b896',i%2?-.162:0,.654-i*.201,.057,i%2?1.65:1.974,.046,.018)
 const seal=group(bill,0,-.556,.069);seal.rotation.z=.153
 label(seal,'PAID',0,0,.02,1.513,.611,'#008965',null)
 for(let s of [-1,1]){
  box(seal,'#008965',s*.733,0,.02,.054,.642,.012)
  box(seal,'#008965',0,s*.321,.02,1.52,.054,.012)
 }
 const stamp=group(bill,0,-.556,.128);stamp.rotation.z=.153
 box(stamp,burgundy,0,0,0,1.677,.824,.256,.061)
 box(stamp,wood,0,0,.155,1.583,.741,.234,.052)
 egg(stamp,walnut,0,0,.428,.279,.276,.311)
 const pencil=group(g,1.421,.284,.004);pencil.rotation.z=-.112
 cyl(pencil,gold,0,0,0,.073,.073,2.27)
 cyl(pencil,red,0,1.219,0,.077,.077,.179)
 cyl(pencil,'#f0ca95',0,-1.263,0,.07,.001,.27)
 return a=>{const v=ease(a,.014,.366),h=ease(a,.458,.841);seal.visible=v>.966;stamp.position.set(2.86*(1-v+h),-.556+2.123*(1-v+h),.134+1.62*(1-v+h));stamp.rotation.x=.642*(1-v+h)}
}
function desk(p){
 const g=group(p,0,1.249,.802)
 box(g,wood,0,0,0,4.367,.223,1.407,.068)
 for(let s of [-1,1])box(g,walnut,1.422*s,-.634,0,.19,1.267,.362)
 const book=group(g,0,.274,.075)
 book.rotation.x=-.83
 for(let s of [-1,1]){
  const a=group(book);a.rotation.z=.137*s
  box(a,teal,s*.42,0,-.087,.859,.738,.067,.017)
  box(a,cream,s*.417,0,0,.825,.695,.135,.023)
  for(let i=0;i<5;i++)box(a,'#8e9daf',s*.402,.223-.102*i,.071,.579,.027,.007)
 }
 for(let i=0;i<4;i++){
  const b=group(g,1.234,.228+i*.219,.061);b.rotation.y=.125*Math.sin(i*3)
  box(b,[red,blue,teal,gold][i],0,0,0,.776,.219,.736,.039)
  box(b,cream,.021,0,.361,.704,.146,.03)
 }
 const lamp=group(g,-1.226,.13,.021)
 cyl(lamp,teal,0,.051,0,.281,.304,.089)
 tube(lamp,ink,[[0,.062,0],[-.158,.744,0],[.096,1.235,0]],.043)
 cyl(lamp,gold,.093,1.124,0,.16,.342,.369).rotation.z=.498
 egg(lamp,lit('#fff9c8'),.176,.954,0,.155,.114,.138)
 const pencil=group(g)
 cyl(pencil,yellow,0,.171,0,.034,.034,.612)
 cyl(pencil,red,0,.506,0,.036,.036,.069)
 cyl(pencil,cream,0,-.188,0,.034,.001,.121)
 return (t,a)=>{
  const cycle=(a*1.654)%1,x=.118+.295*(ease(cycle,0,.81)-ease(cycle,.81,1)),y=.473-.07*(Math.floor(a*1.654)+ease(cycle,.81,1))+.023*Math.sin(42*t)
  pencil.position.set(x,y,.181);pencil.rotation.z=-.402+.117*Math.cos(24*t)
  return [x+.019,y-.164,.996]
 }
}
function setup(s,scene){
 const g=s.porch,day=porch(g),carry=bag(g),coin=tip(g),photo=portrait(g)
 const courier=human(g,visitor('rider')),doc=human(g,visitor('doctor'))
 const calendarBeat=calendar(s.months),stamp=fees(s.fees)
 school(s.school)
 const pupil=human(s.school,visitor('child')),student=human(s.study,visitor('student'))
 const write=desk(s.study)
 const offer=group(g)
 tube(offer,ink,[[-1.17,-.614,-.124],[-.591,-.398,-.078],[-.154,-.211,0]],.064)
 egg(offer,ink,-.154,-.211,0,.125,.10,.087)
 for(let i=0;i<3;i++)tube(offer,ink,[[-.158,-.242,0],[-.065,-.248+.046*i,.023],[.077,-.239+.049*i,.044]],.041)
 const envelope=group(s.school)
 box(envelope,cream,0,0,0,.786,.493,.066,.025)
 tube(envelope,wood,[[-.37,.227,.038],[0,-.017,.038],[.37,.227,.038]],.012)
 egg(envelope,red,0,-.023,.047,.062,.062,.018)
 const mark=label(s.why,'?',.656,3.652,.242,1.547,.681,gold)
 return (q,t)=>{
  const {j,age:a,u,prop}=q
  if(prop==='why'){mark.position.y=3.77;mark.rotation.z=-.259+.182*Math.sin(6*a);mark.scale.setScalar(.01+ease(a,.257,.498)+.21*pop(a,1.478))}
  if(prop==='months')calendarBeat(a)
  if(prop==='fees')stamp(a)
  if(prop==='study'){
   const st=neutral(0,0,0,.954),[x,y,z]=write(t,a)
   student({...st,nod:.253+.046*Math.cos(8*t),lookY:1,look:.721*Math.sin(4*a),tilt:-.116,smile:.134,blink:pop(a,.87,.067)+pop(a,2.513,.058),bob:.061+.031*Math.sin(6*t),
    left:hand(-.679,.152,1.063,-.783,.054,.727),right:hand(x/.954,y/.954-.061,z/.954,.876,.013,.915)})
  }
  if(prop==='school'){
   const v=ease(a,.091,.767)
   envelope.visible=j===12
   envelope.position.set(-.243+.294*v,1.105+.016*v,.463);envelope.rotation.z=.084*v
   const k=j===12?neutral(.782,0,.115,.623):neutral(0,0,0,.816)
   pupil({...k,bob:.031*Math.sin(6*t),shadow:true,tilt:.107-.076*u,look:j===12?-.847:0,turn:j===12?-.315:0,lookY:j===12?-.79:0,smile:.23+.749*v,happy:true,blink:pop(a,.928,.066),
    left:j===12?L(-.695,.302*v,.578,'open',.28):k.left,right:j===12?R(.26,.19,.34,'open',.96):R(.649,.609,.349,'open',-.293)})
  }
  if(prop!=='porch')return
  day(t,j===5?ease(a,.427,1.712):0)
  carry.visible=j===0||j===1
  coin.visible=j===2||j===3;offer.visible=j===3
  photo.visible=j===10||j===11
  const c=q.guest
  courier(j<=3?c:null);doc(j>5&&j!==11?c:null)
  if(carry.visible){
   const [x,y,z]=c.xyz,sz=c.size
   const h=j===0?c.right.end:c.left.end
   carry.position.set(x+sz*(c.lean+h[0]),y+sz*(1.46+c.bob+h[1]-.577),z+sz*h[2])
   carry.scale.setScalar(sz);carry.rotation.z=.057*Math.sin(t*6)
  }
  if(j===2){
   const h=q.right.end
   coin.position.set(q.xyz[0]+q.size*(q.lean+h[0]+.162),q.size*(1.46+q.bob+h[1]+.171),q.size*h[2])
   coin.rotation.y=.398*Math.sin(4*a)
  }
  if(j===3){
   coin.position.set(-1.043-.818*ease(a,.66,1.249),1.813-.332*u,.882)
   coin.rotation.y=-.372+.34*u;offer.position.copy(coin.position)
  }
  if(j===10){
   photo.position.set(-.44,1.101+.497*ease(a,.021,.642),.642)
   photo.rotation.y=-.179;photo.rotation.z=.158-.122*u;photo.scale.setScalar(.485)
  }
  if(j===11){
   photo.position.set(0,2.19,.536)
   photo.rotation.set(.082-.105*u,.212-.244*u,.133-.112*u)
   photo.scale.setScalar(1.044+.137*u)
  }
 }
}
function act(q,cam,t){
 const {j,age:a,u}=q
 const frame=(x,y,d,pan=0,high=0,focus=.181)=>{
  cam.eye=[x+pan,y+high,d];cam.at=[x,y,0];cam.focus=[x,y,focus];cam.fov=36;cam.aperture=122
 }
 const v=ease(a,.069,.631)
 const c=q.guest=neutral()
 Object.assign(c,{shadow:true,blink:Math.max(pop(a,.848,.048),pop(a,1.968,.048)),smile:.831,happy:true,
 tilt:.069*Math.sin(3*a),bob:.038*Math.sin(4*t),lean:.03*Math.cos(3*t),nod:.051*Math.sin(6*a),look:-.262})
 if(j===0){
  const k=ease(a,-.336,.828)
  c.xyz=[.239-.198*k,.015,-.837+.913*k];c.size=.926;c.step=(1-k)*Math.sin(12*a)
  c.bob+=.098*Math.abs(c.step);c.right=R(.391-.483*k,.622,.629);c.left=L(-.787,.649+.188*k,.296,'open',.438+.231*Math.sin(12*a))
  c.look=0;c.nod+=.166*pop(a,1.153,.146)
  frame(0,2.071,7.89-.546*u,.66-1.069*u,-.64+.491*u)
 }
 if(j===1||j===2||j===19){
  q.size=.886;q.xyz=[-.857,.024,0];q.yaw=0;q.turn=.427;q.look=.954;q.tilt=-.096+.067*Math.sin(5*t)
  q.lean=.035*v;q.bob=.031*Math.sin(t*5);q.smile=.87;q.shadow=true;q.open=0
  c.xyz=[.863,.036,0];c.size=.883;c.look=-.954;c.turn=-.434
  if(j===1){
   c.left=L(-.568-.339*v,.452+.116*v,.608);c.nod=.112*pop(a,.793,.157)
   q.right=R(.47+.571*v,-.17+.196*v,.562,'open',-1.192);q.lookY=.611
   frame(0,2.026,10.63-.776*u,-.92+1.21*u,.346)
  }
  if(j===2){
   q.right=R(.369+.579*v,.102+.308*v,.615,'open',-1.408);q.nod=.116*pop(a,.715,.128)
   c.lookY=.795*v;c.nod=.174*v;c.smile=.736-.451*v;c.brow=.66*v
   frame(0,2.215,10.207-.489*u,.912-1.21*u,-.136)
  }
  if(j===19){
   c.tear=.857*(1-ease(a,0,.478));c.bob=q.bob;c.lean=0;q.lean=0;q.left=L(-.138,.146,.365,'open',-.629);q.right=R(.953,.089,.452,'fist',-1.047)
   q.blink=pop(a,.57,.117);q.nod=.164*pop(a,.556,.177);q.smile=1
   c.right=R(.119,.11,.374,'open',.854);c.left=L(-.907,.085,.397,'fist',1.126)
   c.open=0;c.nod=.181*pop(a,.496,.152);c.blink=pop(a,.537,.083);c.smile=.97
   frame(0,2.136,9.72-.434*u,-.386+.815*u,.12)
  }
 }
 if(j===3){
  c.turn=-.34+.289*Math.sin(10*a)*Math.sin(pi*u);c.look=-.787;c.lookY=.312;c.tilt=-.103+.081*Math.sin(8*a)
  c.left=L(-.737,.084+.433*v,.432,'open',.298+.257*Math.sin(11*a))
  c.right=R(.108,.146,.374,'open',.698);c.smile=.571;c.brow=.276
  frame(-.194,2.451,7.15-.437*u,-.514+.816*u,.24)
 }
 if(j===4){q.right.end[1]-=.16;q.lookY=-.794+.78*u;q.nod=-.105;q.look=.697-.77*u;q.somber=true;q.brow=.959;q.tilt=.15-.327*ease(a,1.119,1.541)}
 if(j===5){frame(0,2.19,9.629-1.794*u,1.13-1.394*u,.457);cam.exposure=1-.39*ease(a,.5,1.728)}
 if(j===6){frame(0,2.084,7.383-.471*u,-.422+.79*u,.42,.216)}
 if(j===7){
  const k=ease(a,.652,1.436)
  c.size=.933;c.xyz=[0,.035,-.315+.34*k];c.left=L(-.733,.396+.312*k,.28,'open',.208+.271*Math.sin(a*9))
  c.right=R(.582,-.182,.23);c.look=0;c.brow=.337;c.nod+=.153*pop(a,1.736,.184)
  frame(0,1.384+.834*k,2.278+5.144*k,.244-.616*u,-.064);cam.aperture=61+92*k;cam.focus=[0,1.349,-.242+.341*k]
 }
 if(j===8||j===16){
  q.shock=.619-.383*u;q.look=.715;q.turn=.283;q.somber=true;q.smile=.278+.581*u;q.tilt=.113*u;q.nod=-.139
  q.blink=pop(a,.627,.059);q.left=L(-.132,.196,.371,'open',-.683);cam.eye[2]-=.422*u
 }
 if(j===9){frame(0,2.162,8.854-1.47*u,-1.041+1.826*u,1.167-.728*u,.404)}
 if(j===10){
  c.xyz=[.217,0,0];c.look=-.689;c.nod=.196*v;c.lookY=.849*v
  c.left=L(-1.036,-.508+.497*ease(a,.021,.642),.711);c.right=R(.118,.062,.493,'open',1.006)
  frame(0,2.186,7.193-.796*u,.866-.608*u,.026)
 }
 if(j===11){frame(0,2.222,7.431-1.456*u,-.38+.428*u,.31,.587);q.memory=.347;q.flare=.382*ease(a,.984,1.154)}
 if(j===12){
  q.size=.868;q.turn=.39;q.lookY=.827;q.yaw=.045;q.nod=.211;q.tilt=-.078
  q.right=R(.413+.297*ease(a,.091,.767),-.19+.013*v,.463);q.open=0;q.memory=.474;q.shadow=true
  frame(0,1.992,9.938-.936*u,.928-1.399*u,.893-.59*u);q.flare=.223*(1-ease(a,0,.233))
 }
 if(j===13){frame(0,1.995,7.974-.373*u,-.469+.61*u,.512);q.memory=.296;cam.roll=.021+.033*pop(a,.383,.053)}
 if(j===14||j===15){
  c.size=.816;c.look=0;c.turn=0;c.tilt=.1;c.smile=.945;c.bob=0;c.nod=0;c.right=R(.649,.609,.349,'open',-.293)
  frame(0,2.091,j===14?5.996-.584*u:5.41+.684*u,.154,.007)
  q.memory=j===14?.467:0;q.flare=.186*pop(t,23.56,.098)
 }
 if(j===17||j===18){
  c.open=0;c.look=-.465+.181*u;c.turn=-.192;c.tilt=.061+.074*Math.sin(t*3);c.happy=false
  c.brow=-.18;c.frown=-.408;c.smile=.563+.381*u;c.right=R(.133,.128,.379,'open',.861)
  c.blink=pop(t,25.63,.074)+pop(t,26.994,.054)+pop(t,28.496,.071)
  c.nod=.139*pop(t,25.616,.223)+.073*Math.sin(6*t);c.lookY=.38*pop(t,25.531,.214)
  c.left=L(-.668,-.111+.381*ease(t,25.6,26.443),.367,'open',1.06)
  c.tear=.857*ease(t,27.14,28.117)
  if(j===17)frame(0,2.358,7.264-.899*u,-.896+1.038*u,.251)
  else frame(0,2.658,5.475-.383*u,.213+.11*u,.038)
 }
}
const reel=episode(shots,setup,act)
export const home=reel.home
export function direct(t,talk){
 const shot=reel.direct(t,talk),q=shot.props
 if(t>=25.05)q.guest.open=clamp(1.12*talk('host',t))
 return shot
}
