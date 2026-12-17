// Shared acting and camera blocking for the family stories.
import {T,mesh,box,group,egg,cyl,ring,tube,canvas,mat,label,pi,tau,ink,cream,red,blue,yellow,aqua,episode,human,neutral,hand,ease,clamp,mix,pop} from './tales.js'
export * from './tales.js'
export const lit=color=>new T.MeshBasicMaterial({color}),wood='#b65e37',dark='#693444',jade='#006d68',gold='#ffbf40',rose='#e73e54',white='#fff8e8'
export const L=(x,y,z=.35,mode='fist',rot=0)=>hand(x,y,z,Math.min(-.61,x*.786),y*.39-.11,z*.42,mode,rot)
export const R=(x,y,z=.35,mode='fist',rot=0)=>hand(x,y,z,Math.max(.61,x*.786),y*.39-.11,z*.42,mode,rot)
export function skin(role){
 const old=['grand','aunt','teacher'].includes(role),girl=['wife','aunt','mom','girl','daughter','bride'].includes(role)
 const father=['dad','grand','teacher','young','poor','groom'].includes(role)
 const hair=old?'#ddd5ca':role==='poor'?'#4a302f':girl?'#44213a':'#302035'
 const formal={grad:ink,waiter:white,dad:'#7faed5',teacher:'#fdb34a',grand:'#ffba4b',poor:'#89968a',young:'#ffba4b',groom:cream,kid:'#83c2ec',friend:'#83c2ec',wife:'#eb4462',aunt:'#b654ad',mom:'#f25950',bride:'#dd293e',girl:'#ffb044',daughter:'#f36e9e'}
 if(role==='host')return {}
 const style={skin:role==='poor'||role==='kid'||role==='girl'?'#d88855':father?'#e6a066':'#ffb379',shoe:girl?'#ae2146':'#463042',hair,bun:girl}
 style.faceDetail=({shape,dot,c},q)=>{
  if(old||role==='dad'||role==='young'){
   for(const x of [-85,85]){c.beginPath();c.arc(x,0,68,0,tau);c.lineWidth=10;c.strokeStyle='#312344';c.stroke()}
   shape('M-15 -1Q0 -10 15 -1M-151 -8L-187 -25M151 -8L187 -25',null,ink,11)
  }
  if(girl&&role!=='girl'&&role!=='daughter')dot(0,-52,12,14,'#c72b3d')
  if(father)for(let d of [-1,1]){dot(d*35,57,39,14,ink,d*.177);dot(d*35,57,34,10,hair,d*.177)}
  if(q.tear>.02){let f=q.tear;dot(96,48+42*f,14*f,19*f,'#8fe9ff');dot(93,45+42*f,5*f,7*f,white)}
 }
 if(father||girl||role==='kid'||role==='grad')style.drawHair=({shape,dot},q)=>{
  if(girl){
   shape('M90 317Q34 254 69 148Q133 17 304 57Q526 31 541 224L509 316L477 225Q347 207 291 121Q248 206 115 224Z',hair,ink,12)
   shape('M121 174Q211 156 256 98M339 104Q375 168 476 176',null,'#ffffff45',14)
   if(role==='girl'||role==='daughter'){for(let s of [-1,1]){dot(300+s*215,152,56,58,ink);dot(300+s*215,152,49,51,hair);dot(300+s*177,164,17,26,rose)}}
   else{for(let i=0;i<5;i++)dot(395+22*i,67+i*9,15,15,i%2?gold:white)}
  }else if(old){
   shape('M89 333Q23 187 124 126L167 142Q116 187 117 238ZM512 320Q573 177 474 111L432 144Q480 194 480 242Z',hair,ink,11)
   shape('M208 114Q289 6 368 94Q285 71 257 127Z',hair,ink,9)
  }else{
   shape('M86 318Q30 181 101 120Q119 35 275 75Q400 -4 447 88Q559 111 514 315L478 237Q420 235 387 174Q318 229 118 215Z',hair,ink,12)
   shape('M115 174Q203 167 295 110M430 116Q486 140 489 191',null,'#ffffff35',15)
   if(role==='dad'||role==='poor')shape('M84 221L118 219L92 295ZM478 225L524 200L509 281Z','#cebdaf')
   if(role==='grad'){
    shape('M127 91H471V192Q299 146 127 192Z',ink,ink,7)
    shape('M20 77L295 5L579 74L296 146Z','#39365a',ink,10)
    shape('M303 72L540 83V222',null,gold,10);dot(540,238,14,36,gold)
   }
  }
 }
 style.drawShirt=({shape,dot,c})=>{
  const base=formal[role]||aqua
  shape('M202 0H398V127H202Z','#e68951',ink,12)
  shape('M217 84L120 114Q72 126 86 242L90 536Q299 565 510 536L514 242Q523 125 473 115L383 84Z',base,ink,15)
  shape('M95 181Q291 257 505 167L498 527L99 535V482L455 483L459 229Q261 263 95 181','#22163825')
  if(girl){
   if(role==='girl'||role==='daughter'){
    shape('M176 116Q296 269 433 116Q395 266 300 213Q220 267 176 116Z',white,ink,9)
    dot(300,348,63,63,cream);dot(300,348,30,30,rose)
   }else{
    shape('M212 124Q307 257 384 118',null,gold,17)
    shape('M87 244L168 112L508 405L510 535H436Z',role==='mom'?jade:role==='aunt'?'#653288':burgundy,ink,10)
    shape('M109 211L485 522M161 161L482 424',null,gold,14)
    for(let i=0;i<4;i++)dot(201+57*i,245+49*i,12,13,gold)
   }
  }else{
   shape('M198 101L300 158L401 101L441 164L361 227L300 172L239 227L157 164Z',role==='grad'?cream:white,ink,10)
   if(['kid','friend','grad'].includes(role))shape('M269 181H331L316 224L349 383L300 431L251 383L284 224Z',role==='grad'?rose:'#28529a',ink,9)
   else if(role==='waiter'){
    shape('M233 143L377 223V143L233 223Z',rose,ink,10)
    shape('M96 339H504V534H96Z',ink)
   }else{
    shape('M300 183V540M356 281H461V378L407 408L356 378Z',null,ink,8)
    for(let i=0;i<3;i++)dot(275,262+88*i,10,10,white)
    if(role==='dad'||role==='poor'){
     c.save();c.translate(165,422);c.rotate(-.186)
     shape('M-54 -56H54V51H-54Z','#b8d8d4','#3d5170',6)
     c.setLineDash([12,10]);shape('M-43 -43H43V40H-43Z',null,'#3d5170',5);c.restore()
    }
    if(role==='groom')shape('M151 140Q216 485 299 488Q396 477 448 140',null,rose,33)
   }
  }
 }
 return style
}
const burgundy='#9e2047'
export function place(obj,x,y,z,s=1,roll=0,yaw=0){
 obj.position.set(x,y,z);obj.rotation.set(0,yaw,roll);obj.scale.setScalar(s);return obj
}
export function grip(actor,obj,side,x,y,z,size,roll=0,dx=0,dy=0){
 const a=actor,[X,Y,Z]=a.xyz,k=a.size
 a[side]=side==='left'?L(x+dx,y+dy,z+.097):R(x+dx,y+dy,z+.097)
 return place(obj,X+k*(a.lean+x),Y+k*(1.46+a.bob+y),Z+k*z,k*size,roll)
}
export function card(parent,role,back='#ffc571'){
 const g=group(parent)
 box(g,cream,0,0,-.06,1.656,1.831,.09,.042)
 box(g,back,0,.062,0,1.484,1.489,.031,.016)
 const flat=group(g,0,-.653,.058);flat.scale.z=.17
 const person=human(flat,skin(role))
 person({...neutral(0,0,0,.369),tilt:.081,smile:.99,right:R(.675,.487,.26,'open',-.223)})
 heart(g,0,-.768,.024,.139)
 return g
}
export function heart(g,x,y,z,r){
 const shape=new T.Shape()
 shape.moveTo(0,-.43);shape.bezierCurveTo(-1,.26,-.293,.736,0,.303);shape.bezierCurveTo(.293,.736,1,.26,0,-.43)
 const v=mesh(g,new T.ExtrudeGeometry(shape,{depth:.074,bevelSize:.02,bevelThickness:.018,bevelSegments:2}),rose,x,y,z);v.scale.setScalar(r)
 return v
}
export function lamp(p,x,h,z){
 const g=group(p,x,h,z)
 cyl(g,ink,0,2,0,.023,.023,4)
 cyl(g,jade,0,0,0,.109,.341,.266)
 egg(g,lit('#fff4af'),0,-.134,0,.179,.112,.173)
 ring(g,gold,0,-.12,0,.326,.025).rotation.x=pi/2
}
export function plant(p,x,y,z,s=1){
 const g=group(p,x,y,z);g.scale.setScalar(s)
 cyl(g,'#e5643e',0,.271,0,.27,.179,.54)
 cyl(g,gold,0,.471,0,.31,.317,.08)
 for(let i=0;i<9;i++){
  const a=group(g,0,.47,0);a.rotation.y=i*2.39;a.rotation.z=.18+i*.136
  egg(a,['#1b8867','#71b24e','#0d7059'][i%3],0,.416,0,.147,.471,.064)
 }
}
function bokeh(g){
 const paint=canvas(512,768,(c,w,h)=>{
  const r=c.createRadialGradient(258,380,16,256,390,372)
  r.addColorStop(0,'#b25453');r.addColorStop(.48,'#652d52');r.addColorStop(1,'#1b1739')
  c.fillStyle=r;c.fillRect(0,0,w,h)
 })
 mesh(g,new T.PlaneGeometry(11,14),new T.MeshBasicMaterial({map:paint}),0,2,-3.41)
 const dots=Array.from({length:61},(_,i)=>{
  const r=.024+.113*(.5+.5*Math.cos(13*i))
  return egg(g,new T.MeshBasicMaterial({color:i%3?'#ffc05a':'#ffefd4',transparent:true,opacity:.29,depthWrite:false}),Math.sin(17.77*i)*3.414,0,-1.51-.92*Math.cos(3*i),r,r,.012)
 })
 return (q,t)=>dots.forEach((o,i)=>{o.position.y=(i*2.466+t*.173)%8-2;o.material.opacity=.236+.153*Math.sin(3*t+i)})
}
function tabletop(g){
 for(let j=-5;j<=5;j++)box(g,j%2?'#b35a36':'#bf693e',j*1.403,2,-.832,1.395,14,.348,.027)
 const pen=group(g,1.45,1.94,-.48);pen.rotation.z=-.137
 cyl(pen,jade,0,0,0,.059,.059,1.797);cyl(pen,gold,0,.877,0,.071,.071,.155);cyl(pen,gold,0,-1.012,0,.061,.004,.236)
 plant(g,-1.825,3.152,-.446,.945)
}
function act(role,action,q,t,i,count){
 const {u,age:a,pulse,beat}=q,side=i?1:-1,pair=count===2
 const young=['kid','friend','girl','daughter'].includes(role)
 const k=pair?(young?.62:.876):(young?.793:1)
 const h=neutral(pair?side*(young?.767:.842):0,.009,0,k)
 const sad=/sad|tear|loss|shy|tired|lonely/.test(action),ask=action.includes('ask'),smile=/smile|glad|love|hug/.test(action)
 const talk=action.includes('speak')
 const blink=pop(a,.437+i*.347,.049)+pop(a,1.798-i*.396,.056)
 Object.assign(h,{blink,shadow:true,open:talk?q.vo:0,smile:sad?-.673:ask?-.169:smile?.962:.452,happy:smile,
  frown:sad?-.573:0,brow:ask?.814*beat:sad?-.167:.177*side,
  tilt:side*(.051+.069*u-.059*pulse)+.045*Math.sin(t*3+i),nod:.058*pulse+.108*sad-.082*ask,
  turn:pair?-side*.362:.091-.193*u,look:pair?-side*.89:.157-.324*u,lookY:pair&&young?-.741:sad?.576:0,
  bob:.026*Math.sin(4*t+i)+.029*beat-.051*pulse-.052*sad,lean:(pair?-side:1)*.036*beat,
  somber:sad,shock:ask?.44:.093,squash:.023*pulse,tear:action.includes('tear')?ease(a,.382,1.079)*.89:0})
 if(ask){h.right=R(.714,.148+.206*beat,.36,'open',-1.162);h.tilt+=.128*beat}
 if(action.includes('heart')||action.includes('love'))h.left=L(-.129,.112+.058*beat,.382,'open',-.784)
 if(action.includes('offer'))h.right=R(.603+.236*beat,.003+.135*beat,.448,'open',-1.17)
 if(action.includes('refuse')){h.left=L(-.771,.039+.519*beat,.357,'open',.307+.213*Math.sin(10*a));h.turn+=.237*Math.sin(11*a)*Math.sin(pi*u);h.right=R(.136,.165,.416,'open',.795)}
 if(action.includes('wave'))h.right=R(.711,.537+.15*beat,.355,'open',-.45+.287*Math.sin(12*t))
 if(action.includes('down')){h.lookY=.963;h.nod=.177;h.look=-.572}
 if(action.includes('eyes'))h.blink=Math.max(h.blink,ease(a,.27,.77))
 if(action.includes('no'))h.turn+=.198*Math.sin(8*a)
 return h
}
// Each row is [time, location, actors, acting notes, business, lens].
export function story(rows,build,locations={}){
 const shots=rows.map(([t,set])=>[t,set,'prop','still','happy','film'])
 function setup(s){
  const g=s.film,decor={},players={},props={}
  const env={glow:bokeh,desk:tabletop,...locations}
  for(const [,set,who,,key] of rows){
   if(env[set]&&!decor[set]){const root=group(g);decor[set]={root,step:env[set](root)}}
   if(who)for(const role of who.split('+'))players[role]??=human(g,skin(role))
   if(key&&!props[key]){const root=group(g);props[key]={root,step:build[key](root)}}
  }
  return (q,t)=>{
   const [,set,who,moves,key]=rows[q.j]
   for(const [name,d] of Object.entries(decor)){d.root.visible=name===set;if(d.root.visible)d.step?.(q,t)}
   const roles=who?who.split('+'):[],actions=moves.split('+')
   const people=roles.map((r,i)=>act(r,actions[i]||'',q,t,i,roles.length))
   for(const [name,d] of Object.entries(props)){d.root.visible=name===key;if(d.root.visible)d.step?.(q,t,...people)}
   for(const [name,fn] of Object.entries(players))fn(people[roles.indexOf(name)])
  }
 }
 function directShot(q,cam,t){
  const [,set,who,moves,key,lens='mid',opt={}]=rows[q.j],{age:a,u}=q
  const side=q.j%2?1:-1
  const [y,d]=({wide:[2.038,10.266],pair:[2.107,9.893],mid:[2.15,7.978],face:[2.546,6.237],detail:[2.191,6.903],macro:[2.171,5.827],child:[1.865,6.683],low:[1.965,8.582]})[lens]
  const x=opt.x||0,Y=opt.y??y,dist=(opt.d||d)-(opt.push??.651)*u
  const pan=(opt.pan??side*.732)*(1-1.748*u)
  cam.eye=[x+pan,Y+(opt.h??(lens==='low'?-.814:.37))*(1-.731*u),dist]
  cam.at=[x,Y+.054*u,0];cam.focus=[x,Y,opt.f??.23];cam.fov=36
  cam.aperture=opt.ap||118;cam.roll=(opt.roll||0)*(1-u);q.memory=opt.mem||0
  if(opt.flash)q.flare=opt.flash*(1-ease(a,0,.263))
  if(opt.out)q.flare=(opt.out)*ease(a,q.dur-.221,q.dur)
 }
 const base=episode(shots,setup,directShot)
 return {home:base.home,direct(t,talk){
  const v=base.direct(t,talk);v.props.vo=clamp(1.144*talk('host',t));return v
 }}
}

export function mobile(p,mode='old'){
 const g=group(p),old=['old','broken','play'].includes(mode)
 box(g,old?'#343250':'#22213c',0,0,0,1.21,2.174,.229,.143)
 box(g,old?'#766877':'#91a5b8',0,0,.105,1.118,2.064,.067,.086)
 box(g,ink,0,0,.133,1.068,2.021,.063,.075)
 const screen=lit(old?'#afd699':mode==='off'?'#292444':'#197a84')
 box(g,screen,0,old?.409:0,.168,.969,old?.794:1.843,.014,.006)
 box(g,ink,0,.906,.188,.368,.067,.046,.022)
 const lines=[],waves=[]
 if(old){
  for(let i=-1;i<=1;i++)for(let k=0;k<4;k++)box(g,k===0?i===-1?'#54c278':i===1?red:gold:'#ccc9b2',i*.317,-.147-k*.226,.191,.26,.147,.054,.024)
  for(let i=0;i<4;i++)box(g,cream,-.563,.697-i*.411,.135,.058,.117,.029).rotation.z=-.408
  if(mode==='play'){
   label(g,'MUMMY',0,.604,.189,.923,.342,ink,null)
   for(let i=-7;i<=7;i++)lines.push(box(g,jade,i*.054,.271,.211,.029,.273,.027,.009))
  }else{
   label(g,'12:05',0,.419,.188,.905,.465,ink,null)
   for(const pts of [[[.451,.779],[.136,.481],[.231,.389],[-.316,.018]],[[.156,.476],[-.087,.514],[-.374,.338]]])tube(g,ink,pts.map(([x,y])=>[x,y,.2]),.013)
   const black=box(g,lit('#15142a'),0,.41,.221,.978,.799,.021)
   lines.push(black)
  }
 }else if(mode!=='off'){
  const call=mode!=='new'
  if(call){
   egg(g,'#a3ebd7',0,.417,.183,.277,.277,.01)
   egg(g,cream,0,.515,.2,.091,.091,.013);egg(g,cream,0,.335,.196,.15,.085,.021)
   label(g,mode==='out'?'AUNTY':mode==='missed'?'SUNDAY':'UNKNOWN',0,.009,.192,.91,.303,cream,null)
   label(g,mode==='out'?'Calling...':mode==='missed'?'No calls':'Calling...',0,-.232,.191,.708,.239,cream,null)
   if(mode!=='missed')for(let s of [-1,1]){
    egg(g,s===1?'#2ccb74':rose,.251*s,-.624,.193,.144,.144,.018)
    tube(g,white,[[s*.251-.063,-.58,.221],[s*.251,-.644,.221],[s*.251+.06,-.657,.221]],.024)
    for(let i=0;i<2;i++)waves.push([ring(g,cream,s*.44,.014,-.132,.309,.02),s,i])
   }
  }else{
   label(g,'12:05',0,.559,.199,.907,.466,white,null)
   for(let j=0;j<9;j++)box(g,[red,cream,gold,blue][j%4],(j%3-1)*.299,.062-.301*Math.floor(j/3),.211,.21,.214,.04,.02)
  }
 }
 return {g,tick:(q,t)=>{
  if(mode==='play')lines.forEach((o,i)=>o.scale.y=.253+Math.abs(Math.sin(8*t+i*7))*(.41+q.vo))
  else if(old)lines[0].visible=mode==='broken'&&(q.age>.42||Math.sin(36*t)<0)
  for(let [v,s,i] of waves){const a=(t*1.437+i*.5)%1;v.scale.setScalar(.464+1.05*a);v.position.x=s*(.426+a*.269);v.visible=a<.923}
 }}
}
export const showPhone=mode=>p=>{
 const {g,tick}=mobile(p,mode)
 return(q,t)=>{
  tick(q,t);const shake=mode==='broken'?.051*Math.sin(t*56)*(1-q.u):mode==='ring'?.068*Math.sin(t*29):0
  place(g,0,2.227,0,1+.074*q.u,-.135+.231*q.u+shake,.284-.582*q.u)
 }
}
export const holdPhone=(mode,who=0,ear=false)=>p=>{
 const {g,tick}=mobile(p,mode)
 return(q,t,...actors)=>{
  tick(q,t);const a=actors[who],k=ear?ease(q.age,-.23,.32):0
  const x=who?-.55:ear?-.757:-.498
  grip(a,g,'left',x,.148+.743*k,.438,.329,.183-.457*k,.069,-.123)
  if(ear){a.tilt=.127*k;a.look=.526}
 }
}
export function textile(p){
 box(p,'#ffc28b',0,3,-3.1,18,15,.247)
 box(p,'#b37855',0,-.131,0,24,.25,12)
 box(p,jade,0,1.006,-2.89,16,2.012,.135)
 for(let j=-10;j<=10;j++)box(p,'#00484d',j*.475,.971,-2.788,.041,1.952,.064)
 box(p,wood,0,2.023,-2.72,16,.116,.21)
 for(let x of [-2.04,2.04])lamp(p,x,4.213,-1.96)
 plant(p,1.769,0,-1.42,1.229)
}
export function memoryPhoto(role){
 return p=>{
  const pic=card(p,role)
  return q=>place(pic,0,2.283,.02,1.063+.142*q.u,.137-.248*q.u,-.251+.348*q.u)
 }
}


export function envelope(p){
 const g=group(p)
 box(g,'#fff3ce',0,0,0,1.96,1.238,.136,.033)
 for(const s of [-1,1]){
  tube(g,'#c27d49',[[s*.936,.572,.078],[0,-.068,.081]],.016,5,8)
  tube(g,'#d69659',[[s*.934,-.581,.076],[s*.175,.021,.079]],.013,5,8)
 }
 egg(g,rose,0,-.06,.098,.161,.161,.042)
 heart(g,0,-.066,.149,.16).material=lit(cream)
 return g
}
export function letter(p,rows){
 const g=group(p)
 box(g,'#fff2cd',0,0,0,2.088,2.493,.049,.044)
 const map=canvas(768,942,c=>{
  c.strokeStyle='#99bbc3';c.lineWidth=2.68
  for(let i=0;i<6;i++){c.beginPath();c.moveTo(48,193+i*118);c.lineTo(718,193+i*118);c.stroke()}
  c.strokeStyle='#f07d75';c.beginPath();c.moveTo(86,0);c.lineTo(86,942);c.stroke()
  rows.forEach((l,i)=>{c.fillStyle=i===0?'#b53043':'#1f3966';c.font='italic bold '+(i?69:76)+'px Georgia,serif';c.fillText(l,101,174+i*118,592)})
 })
 const plane=mesh(g,new T.PlaneGeometry(2.054,2.463),new T.MeshBasicMaterial({map,transparent:true,alphaTest:.36}),0,0,.037)
 heart(g,.571,-.969,.049,.249)
 return g
}
export function note(p){
 const g=group(p)
 box(g,'#8bc3a6',0,0,0,1.803,.833,.052,.016)
 box(g,'#deedc1',0,0,.035,1.649,.703,.014,.005)
 for(let s of [-1,1])egg(g,jade,s*.66,0,.057,.088,.089,.017)
 label(g,'₹500',0,0,.072,1.116,.534,jade,null)
 return g
}
export function closed(p){
 const e=envelope(p)
 return q=>place(e,0,2.27,.114,1.061+.122*q.u,-.219+.338*q.u,.29-.457*q.u)
}
export function read(p){
 const e=envelope(p)
 return(q,t,h)=>{
  h.left=L(-.452,.017,.492);h.right=R(.452,.017,.492);h.nod=.17;h.lookY=.874
  place(e,h.lean,1.489+h.bob,.428,.476,.068-.12*q.u)
 }
}
export function money(p){
 const notes=[0,1,2].map(()=>note(p))
 return q=>notes.forEach((o,i)=>{const a=ease(q.age,i*.197,.374+i*.197);place(o,1.564*(1-a),1.89+i*.297+.738*(1-a),i*.081,.98,-.159+.17*i);o.visible=a>.018})
}

