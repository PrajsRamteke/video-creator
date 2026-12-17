import {story,group,box,place,egg,tube,cyl,ring,note,label,skin,mesh,T,canvas,lit,ink,rose,jade,wood,white,cream,blue,gold,pi,ease,pop,grip,L,R,plant} from './keepsakes.js'
export const cast={}
const cuts=[
[0,'stage','grad','smile','cap','mid',{h:-.566}],
[1.23,'stage','grad+dad','shy+wave','stage','wide'],
[2.48,'stage','dad','smile','patch','detail',{y:1.428,d:3.639,f:.071,ap:48}],
[3.38,'stage','grad+friend','shy+smile','friends','wide'],
[4.59,'stage','grad','shy down','cap','face'],
[5.78,'home','host','speak ask','','mid'],
[6.71,'home','host+dad','speak offer+smile','','wide'],
[8.48,'home','dad','smile','quiet','face'],
[10.29,'home','','','closet','mid',{d:9.08,y:2.25}],
[11.87,'desk','','','fees','detail'],
[13.76,'desk','','','saving','detail'],
[15.36,'desk','','','years','mid'],
[17.43,'stage','dad','smile','patch','detail',{y:1.411,d:3.58,f:.094,ap:43}],
[18.67,'stage','grad','tear heart','cap','mid'],
[19.44,'stage','grad+dad','smile+smile','together','pair',{flash:.231}],
[21.16,'glow','','','diploma','detail']]
function stage(g){
 box(g,'#2c2862',0,2.268,-2.29,15,12,.257)
 box(g,wood,0,-.118,0,13,.216,13)
 for(let j of [-1,1]){
  for(let i=0;i<7;i++)egg(g,i%2?'#b11938':'#dd354f',j*(1.604+i*.197),2.235,-1.76,.187,3.535,.179)
  tube(g,gold,[[j*1.493,1.363,-1.582],[j*2.139,1.274,-1.37],[j*2.761,1.381,-1.577]],.063)
  for(let i=0;i<6;i++)egg(g,lit('#ffc769'),j*1.438,1.382+i*.519,-1.907,.047,.047,.024)
 }
 const banner=label(g,'GRADUATION',0,3.983,-2.021,2.921,1.157,gold,null)
 const bits=Array.from({length:46},(_,i)=>box(g,[rose,gold,cream,blue][i%4],0,0,0,.046,.12,.026,.012))
 return(q,t)=>{banner.visible=[1,3,14].includes(q.j);bits.forEach((o,i)=>{o.position.set(Math.sin(i*13+t*.839)*2.116,5.037-(i*3.738+t*.75)%5,-1.375+i%5*.267);o.rotation.z=t*4.621+i})}
}
function degree(p){
 const g=group(p)
 cyl(g,cream,0,0,0,.144,.137,1.291)
 cyl(g,rose,0,0,0,.155,.155,.214)
 for(let s of [-1,1])ring(g,rose,.096*s,0,.174,.096,.031)
 egg(g,gold,0,0,.21,.077,.077,.039)
 return g
}
function proud(p){const d=degree(p)
 return(q,t,h,b)=>{
  const shy=q.j===4||q.j===1||q.j===3
  grip(h,d,'right',.539,.13+.11*q.beat,.461,.794,-.349,-.061,-.107)
  if(shy){h.turn=-.359;h.tilt=.164;h.look=-.833;h.lookY=.864;h.blink=Math.max(h.blink,pop(q.age,.63,.094));h.nod=.207}
  if(q.j===3){b.size=.862;b.xyz[0]=.857}
  if(q.j===14){
   grip(h,d,'left',-.611,.147,.421,.765,.27,.064,-.135);h.right=R(.817,.13,.421);const v=ease(q.age,.067,.822)
   h.xyz[0]+=.091*v;b.xyz[0]-=.082*v;h.tilt=-.118*v;b.tilt=.141*v
   h.blink=b.blink=ease(q.age,.82,1.337);b.left=L(-.703,.09,.621)
  }
 }}
function receipt(p,y){
 const g=group(p)
 box(g,cream,0,0,0,1.94,2.382,.075,.031)
 label(g,'COLLEGE FEES',0,.808,.056,1.803,.75,jade,null)
 label(g,'YEAR '+y,0,.423,.058,1.044,.357,ink,null)
 for(let i=0;i<3;i++)box(g,'#bc976b',0,.123-.147*i,.063,1.526,.023,.018)
 const stamp=group(g,0,-.661,.062);stamp.rotation.z=.126
 label(stamp,'PAID',0,0,.03,1.239,.446,'#00846a',null)
 for(let s of [-1,1]){box(stamp,jade,s*.59,0,0,.043,.516,.035);box(stamp,jade,0,s*.258,0,1.224,.039,.035)}
 return g
}
const scene={
 cap:proud,stage:proud,friends:proud,together:proud,
 quiet:p=>(q,t,a)=>{a.blink=Math.max(a.blink,ease(q.age,.718,1.135));a.smile=.293+.661*q.u;a.nod=.171*q.u;a.look=-.57},
 patch:p=>(q,t,a)=>{a.right=R(.398,-.363,.307);a.left=L(-.619,-.327,.301);a.bob*=.316},
 closet(p){
  box(p,'#703029',0,2.044,-.327,2.497,4.088,.268)
  for(let y of [.198,1.469,4.032])box(p,wood,0,y,0,2.682,.156,1.018)
  const doors=[]
  for(let s of [-1,1]){
   box(p,wood,s*1.283,2.046,.061,.134,4.042,.906)
   const hinge=group(p,s*1.314,2.083,.543)
   box(hinge,'#904633',-s*.645,0,0,1.296,3.997,.127,.053);box(hinge,wood,-s*.645,0,.065,1.099,3.774,.052,.033)
   egg(hinge,gold,-s*1.059,0,.182,.123,.123,.116)
   doors.push([s,hinge])
  }
  tube(p,white,[[0,3.885,.147],[0,3.611,.146],[-.723,3.263,.137],[.712,3.257,.137],[0,3.61,.147]],.028)
  const tex=canvas(600,600,c=>{c.lineJoin='round'
    skin('dad').drawShirt({c,shape:(s,fill,st,w)=>{const h=new Path2D(s);if(fill){c.fillStyle=fill;c.fill(h)}if(w){c.strokeStyle=st;c.lineWidth=w;c.stroke(h)}},dot:(x,y,r,b,color)=>{c.fillStyle=color;c.beginPath();c.ellipse(x,y,r,b,0,0,pi*2);c.fill()}})
   c.clearRect(195,0,215,93)
  })
  mesh(p,new T.PlaneGeometry(1.906,1.937),new T.MeshBasicMaterial({map:tex,alphaTest:.342}),0,2.669,.259)
  const slip=receipt(p,1)
  return q=>{
   const v=ease(q.age,.012,.841),u=ease(q.age,.838,1.641)
   for(let [s,o] of doors)o.rotation.y=s*1.527*v
   place(slip,0,.851+1.143*u,.177+1.558*u,.439+.286*u,-.123+.161*u)
  }
 },
 fees(p){const f=receipt(p,1);return q=>place(f,0,2.231,0,1.037,.157-.269*q.u)},
 saving(p){
  const n=note(p),bill=receipt(p,2)
  return q=>{const u=ease(q.age,.175,1.295);place(bill,0,2.294,.057,.923,.084);place(n,-.25+.25*u,1.332+1.47*u,.268,.966-.266*u,-.151+.186*u)}
 },
 years(p){
  const slips=[1,2,3,4].map(n=>receipt(p,n))
  return q=>slips.forEach((o,i)=>{const v=ease(q.age,i*.341,i*.341+.442);o.visible=v>.013;place(o,(i-1.5)*.292,2.569-i*.235+2.873*(1-v),i*.106,.833,(1.5-i)*.181)})
 },
 diploma(p){
  const d=degree(p),b=receipt(p,4)
  return q=>{place(b,-.089,2.342,0,.859,.11);place(d,.293,1.773,.37,1.224,-.988+.164*q.u)}
 }}
export const {home,direct}=story(cuts,scene,{stage})
