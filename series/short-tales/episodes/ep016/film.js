import {story,group,mesh,T,canvas,place,mat,ring,egg,tube,box,cyl,dial,label,heart,pi,ink,jade,wood,rose,gold,white,cream,lit,hand,L,R,ease,pop,textile} from './keepsakes.js'
export const cast={}
const cuts=[
[0,'glow','','','frozen','macro',{d:5.78,roll:-.153}],
[1.33,'home','grand','smile','worn','mid'],
[2.61,'home','grand','down','worn','face',{y:2.116,d:6.67}],
[4.43,'home','host+grand','speak ask+smile','pair','wide'],
[5.26,'home','host','speak ask','','mid'],
[6.57,'desk','','','top','detail'],
[7.81,'home','grand','speak offer','show','mid'],
[9.14,'glow','','','turn','detail',{d:6.432,push:1.56}],
[10.69,'glow','','','back','detail',{d:4.92,pan:.16}],
[12.09,'hall','groom+bride','smile+smile','gift','wide',{mem:.244,flash:.372}],
[13.26,'glow','','','open','detail'],
[14.19,'night','grand','tear down','worn','mid'],
[16.49,'home','host','speak sad heart','','face'],
[18.07,'glow','','','last','macro'],
[19.28,'night','grand','eyes','hold','mid',{out:.416}],
[21.56,'hall','groom+bride','smile+love','close','pair',{mem:.29,flash:.339,push:1.086}]]
function watch(p){
 const g=group(p),f=dial(g,0,0,.008,.605)
 f.hour.rotation.z=-1.18;f.minute.rotation.z=-5.17
 for(let s of [-1,1]){
  box(g,'#76392f',0,.967*s,-.066,.548,1.095,.162,.062)
  for(let i=0;i<5;i++)for(let d of [-1,1])box(g,'#fec379',d*.202,(.699+.166*i)*s,.021,.022,.083,.015)
  box(g,gold,0,.573*s,-.047,.659,.157,.231,.052)
 }
 cyl(g,gold,.626,0,-.019,.109,.109,.135).rotation.z=pi/2
 ring(g,gold,0,0,.048,.599,.05)
 egg(g,'#fcb746',0,0,-.112,.644,.644,.117)
 const back=group(g,0,0,-.233);back.rotation.y=pi
 ring(back,'#935527',0,0,.003,.508,.014)
 const map=canvas(768,256,c=>{c.font='italic bold 172px Georgia,serif';c.textAlign='center';c.fillStyle='#783125';c.fillText('Meera',384,187)})
 mesh(back,new T.PlaneGeometry(.946,.356),new T.MeshBasicMaterial({map,transparent:true,alphaTest:.26}),0,.056,.014)
 heart(back,0,-.194,.041,.188)
 return g
}
const handWatch=(n,show=false)=>p=>{
 const w=watch(p)
 return(q,t,...a)=>{
  const h=a[n],z=.468,up=show?.222*q.beat:.086+.092*Math.sin(t*4)
  h.left=hand(.019,up,z,-.617,-.24,.272,'fist')
  h.right=R(.226,up-.181,z)
  const k=h.size;place(w,h.xyz[0]+k*(h.lean-.184),h.xyz[1]+k*(1.46+h.bob+up-.089),.518*k,.259*k,-1.164,show?.649*q.u:0)
 }
}
const insert=(what)=>p=>{
 const w=watch(p)
 return(q,t)=>{
  const turn=what==='turn',back=what==='back',rear=back?pi:turn?pi*ease(q.age,.143,1.341):.246-.491*q.u
  place(w,0,2.238,0,what==='last'?1.106:1.011,back?.044:what==='top'?-.61:.21-.291*q.u,rear)
  if(back)w.rotation.z=.028
 }
}
function hall(p){
 textile(p)
 for(let s of [-1,1]){
  for(let i=0;i<7;i++)egg(p,i%2?'#bb1939':'#cf3246',s*(1.594+i*.197),2.53,-1.53,.216,3.7,.16)
  for(let i=0;i<18;i++)egg(p,i%2?gold:rose,s*i*.109,4.727-.578*Math.sin(pi*i/18),-1.422,.102,.112,.102)
 }
 heart(p,0,3.688,-1.032,.664)
 const petals=Array.from({length:36},(_,i)=>egg(p,i%3?rose:gold,0,0,-.854+i%4*.179,.052,.028,.023))
 return(q,t)=>petals.forEach((v,i)=>{v.position.set(Math.sin(i*72+t*.659)*1.898,4.991-(i*13.12+1.48*q.age)%5.227,v.position.z);v.rotation.z=4*t+i})
}
function present(p){
 const g=group(p),caseTop=group(g,0,.749,-.148)
 box(g,'#b52545',0,0,0,1.537,1.53,.297,.114);box(g,cream,0,0,.143,1.32,1.33,.136,.052)
 place(watch(g),0,0,.288,.426)
 box(caseTop,rose,0,.756,.039,1.514,1.53,.14,.074)
 box(caseTop,gold,0,.756,.126,.231,1.526,.025)
 return(q,t,h,b)=>{
  if(h){caseTop.rotation.x=-1.53;const v=ease(q.age,.081,.83)
   h.right=R(.907,.001,.512);b.left=L(-.854,.136,.398)
   place(g,.263-.335*v,1.279+.109*v,.582,.481,-.089)
  }else{place(g,0,1.939,0,1.16,.071-.141*q.u);caseTop.rotation.x=-.76*ease(q.age,0,.663)}
 }
}
const business={frozen:insert('front'),top:insert('top'),turn:insert('turn'),back:insert('back'),last:insert('last'),pair:handWatch(1),worn:handWatch(0),show:handWatch(0,true),hold:handWatch(0),
 gift:present,open:present,close:p=>{const w=watch(p);return(q,t,h,b)=>{
 h.right=R(.956,.055,.351);b.left=L(-.937,.078,.389);b.right=R(.146,.132,.347,'open',.539)
 h.tilt=-.118;b.tilt=.131;h.blink=b.blink=ease(q.age,.634,1.313)
 place(w,-.181,1.313,.431,.187,-.963)
 }}}
export const {home,direct}=story(cuts,business,{hall})
