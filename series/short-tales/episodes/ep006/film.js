import {T,group,box,egg,cyl,mat,mesh,ring,tube,V,pi,tau,episode,label,hand,ease,pop,clamp,ink,cream,red,blue,yellow,aqua,star,burst} from './tales.js'
import {world} from './taleprops.js'
import {surface} from './kit.js'
export const cast={}
const shots=[
 [0,2,'top','up','wow','planet'],[1.705,0,'prop','me','ask','timer'],
 [3.614,'home','mid','shrug','ask'],[5.708,1,'prop','think','wow','sea'],
 [7.166,2,'prop','me','sad','air'],[8.419,'home','wide','shrug','wow','drift'],
 [10.264,3,'mid','give','ask','drift'],[12.037,'night','close','point','stern'],
 [13.887,2,'prop','me','wow','drop'],[15.216,'home','mid','shrug','wow','land']]
function book(p,color){
 const g=group(p)
 box(g,cream,0,0,0,.583,.143,.438,.032)
 for(let s of [-1,1])box(g,color,0,s*.077,0,.621,.033,.481,.014)
 box(g,color,-.291,0,0,.061,.16,.486,.021)
 return g
}
function kit(p){
 const mug=group(p),ball=group(p),a=book(p,red),b=book(p,'#9943b6')
 cyl(mug,yellow,0,0,0,.205,.174,.427)
 cyl(mug,'#754034',0,.215,0,.191,.184,.016)
 ring(mug,cream,0,.225,0,.201,.016).rotation.x=pi/2
 ring(mug,yellow,.191,.03,0,.121,.036)
 star(mug,0,0,.189,.11,red)
 egg(ball,'#fd7636',0,0,0,.227,.227,.227)
 for(let s of [-1,1])ring(ball,ink,0,0,0,.223,.009).rotation.y=.47+s*.968
 ring(ball,ink,0,0,0,.224,.009).rotation.x=pi/2
 return [mug,ball,a,b]
}
function setup(s){
 const earth=group(s.planet,0,4.022,0),turn=world(earth,.716)
 const counter=group(s.timer,0,2.535,0)
 ring(counter,ink,0,0,0,1.017,.109)
 const tick=[]
 for(let j=0;j<50;j++){
  const a=j*tau/50
  const bar=box(counter,j<10?red:yellow,Math.sin(a)*1.01,Math.cos(a)*1.01,.107,.074,.181,.063,.017)
  bar.rotation.z=-a;tick.push(bar)
 }
 label(counter,'5',0,0,.051,4.251,1.524)
 label(counter,'SECONDS',0,-1.387,0,1.71,.594,cream)
 const sea=s.sea
 const waves=Array.from({length:3},(_,i)=>surface(sea,mat(['#12639a','#008ccc','#17cbd2'][i],{side:T.DoubleSide}),86,13))
 const foam=Array.from({length:28},(_,j)=>egg(sea,j%4?'#8eeeff':'#ffffff',0,0,0,.038,.048,.038))
 const boat=group(sea,0,2.294,.14)
 egg(boat,red,0,0,0,.684,.188,.354)
 box(boat,cream,.034,.213,0,.693,.338,.43,.047)
 box(boat,ink,.034,.216,.223,.492,.171,.024,.011)
 cyl(boat,ink,0,.619,0,.021,.021,.491)
 box(boat,yellow,.104,.812,0,.241,.138,.024,.012)
 const air=group(s.air,0,2.195,0),spin=world(air,.883)
 const loops=[0,1,2].map((i)=>ring(air,new T.MeshBasicMaterial({color:'#7cf2ff',transparent:true,opacity:.6-i*.134}),0,0,0,.933,.024))
 const floating=kit(s.drift),fall=kit(s.drop),settle=kit(s.land),dust=burst(s.drop,23)
 box(s.drop,'#ffb969',0,.943,0,4.24,.153,1.64,.063)
 for(let j of [-1,1])box(s.drop,'#864225',j*.965,.422,0,.146,.934,.196,.024)
 return (q,t)=>{
  const {age:a,u,prop}=q
  if(prop==='planet')turn(t-2.4)
  if(prop==='timer'){
   tick.forEach((o,i)=>o.visible=i>=u*48)
   counter.rotation.y=.259*(1-2*u);counter.scale.setScalar(.861+.133*ease(a,0,.426)+.076*pop(a,.428))
  }
  if(prop==='sea'){
   const up=ease(a,.146,1.483)
   for(let i=0;i<3;i++)waves[i].update((u,v)=>{
    const x=(u-.5)*6
    const wave=Math.sin(x*3.471+4*t+1.062*i)*(.098+.157*up)
    return V(x,-.546+v*(2.81-.213*i+wave+up*(.496+.649*Math.sin(2.774*x+2*i))),-.631+i*.464)
   })
   foam.forEach((o,i)=>{
    const k=(i*117%29)/29
    o.position.set(Math.sin(i*11.73)*1.276,1.995+up*(.79+1.147*k),.446)
    o.scale.setScalar(.019+.081*k)
   })
   boat.position.set(-.477+.822*u,2.154+up*.976+.087*Math.sin(a*6),-.157)
   boat.rotation.z=.124*Math.sin(a*6)+.269*up
  }
  if(prop==='air'){
   spin(t);loops.forEach((o,i)=>{const f=ease(a,.045,.909);o.scale.setScalar(1+i*.037+f*(.151+i*.125));o.position.y=.245*f;o.rotation.y=.284*Math.sin(3*a+i)})
  }
  if(prop==='drift'){
   const life=t-8.419
   floating.forEach((o,i)=>{
    const d=ease(life,.054*i,3.34),s=i%2?-1:1
    o.position.set(s*(1.096+.073*Math.sin(life*1.183+i)),.369+.852*Math.floor(i/2)+d*(2.816-.171*i),.233+.318*Math.cos(life*1.55+i))
    o.rotation.set(.427*d,.654*life,life*.869*s)
    o.scale.setScalar(q.j===6?.769:.951)
   })
  }
  if(prop==='drop'){
   fall.forEach((o,i)=>{
    const d=Math.max(0,a-.249-i*.061),h=[2.134,1.657,1.968,2.429][i],impact=Math.sqrt(h/6.55),after=Math.max(0,d-impact)
    const dy=d<impact?h-6.55*d*d:Math.max(0,(i===1?2.996:.997)*after-6.55*after*after)
    o.position.set((i-1.5)*.649,1.023+[.221,.233,.095,.095][i]+dy,.137*Math.cos(i))
    o.rotation.z=(i%2?-1:1)*.637*clamp(1-d/impact)
   })
   dust(ease(a,.797,1.318),0,1.222,0,1.271)
  }
  if(prop==='land')settle.forEach((o,i)=>{
   const x=[-1.075,.852,-.672,.636][i]
   const dz=i===1?Math.abs(Math.sin(10*a))*.634*Math.exp(-3*a):0
   o.position.set(x,.031+[.218,.216,.097,.121][i]+dz,.273*i)
   o.rotation.y=.346*i
  })
 }
}
function act(q,cam,t){
 const a=q.age
 if(q.j===2){q.lookY=-.852+1.023*q.u;q.turn=.211*Math.sin(a*5);q.tilt=.104*Math.cos(a*4);cam.eye[1]=1.228+q.u*1.417}
 if(q.j===3){cam.eye[2]+=.78;cam.roll=.072*q.u}
 if(q.j===5||q.j===6){
  q.look=.877*Math.sin((t-8.46)*3.207);q.turn=.314*q.look;q.lookY=.669-1.432*ease(t,8.42,11.361);q.nod=.206*q.lookY
  cam.eye[2]+=1.146;cam.roll=.064*Math.sin(a*2.436);cam.at[1]=1.936
 }
 if(q.j===7){q.somber=true;q.frown=.791;cam.roll=.047*q.u}
 if(q.j===8){cam.eye[2]+=.554;cam.eye[1]=3.228-.65*q.u;cam.at[1]=2.112-.486*q.u;cam.roll=.043*pop(a,.919)}
 if(q.j===9){q.lookY=.943-.844*q.u;q.nod=.192*(1-q.u);q.bob-=.171*pop(a,.174);q.squash+=.137*pop(a,.158);q.shock+=.401*pop(a,.29);cam.eye[2]+=.971;cam.at[1]=1.774;cam.eye[1]=2.913}
}
export const {home,direct}=episode(shots,setup,act)
