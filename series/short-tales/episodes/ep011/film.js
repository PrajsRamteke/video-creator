import {story,box,group,egg,cyl,ring,place,grip,card,letter,closed,read,note,money,ease,pop,ink,cream,jade,rose,wood,gold,hand,L,R,label,pi,white,tube} from './keepsakes.js'
export const cast={}
const cuts=[
[0,'train','','','theft','macro',{h:-.281}],
[1.24,'train','host','speak ask','check','mid'],
[2.51,'home','','','parcel','detail',{d:7.745}],
[3.71,'home','host','down','read','mid'],
[5,'desk','','','empty','detail'],
[6.21,'desk','','','note','detail',{d:7.728}],
[7.48,'desk','','','letter','detail'],
[8.51,'night','poor','sad down','took','mid',{mem:.228,flash:.22}],
[9.69,'night','poor+girl','sad+sad','meal','wide',{mem:.178}],
[11.41,'desk','','','inside','detail'],
[12.65,'glow','','','photo','macro'],
[13.92,'home','host+daughter','smile+wave','family','wide',{mem:.19}],
[16.03,'night','host','speak sad down','check','mid'],
[17.75,'home','host','speak heart','','face'],
[19.56,'night','poor','sad down','return','mid'],
[21.12,'glow','','','end','detail',{flash:.194}]]
function wallet(p,open=false,pic=false){
 const w=group(p),side=group(w)
 for(let s of [-1,1]){
  const g=s===1?w:side
  box(g,'#632930',s*.618,0,0,1.263,1.495,.141,.086)
  box(g,'#a9532f',s*.614,0,.077,1.177,1.411,.056,.024)
  for(let d of [-1,1])for(let i=0;i<8;i++)box(g,'#ffc789',s*.617+d*.516,-.583+i*.165,.118,.023,.084,.01)
  if(s===-1)for(let i=0;i<3;i++)box(g,'#572537',s*.615,.328-.354*i,.126,.883,.056,.035,.016)
 }
 if(pic)place(card(w,'daughter','#8dd2d5'),.613,0,.211,.566,.035)
 box(side,'#91452a',-.618,0,-.099,1.209,1.447,.109,.038)
 box(side,'#622836',-.231,0,-.185,.562,.436,.074,.037)
 egg(side,gold,-.388,0,-.232,.107,.109,.034)
 if(!open)side.rotation.y=pi;side.position.z=open?0:.243
 return {w,side}
}
function inside(pic){
 return p=>{const {w,side}=wallet(p,true,pic)
 return q=>{const f=ease(q.age,-.051,.692);side.rotation.y=pic?0:pi*(1-f);side.position.z=.243*(1-f)*(pic?0:1)
 place(w,pic?-.255*q.u:-.477*(1-f),2.199,0,.823+.076*q.u,.146-.229*q.u,-.21+.453*q.u)}}
}
const scene={
 theft(p){
  const {w}=wallet(p)
  const arm=group(p)
  tube(arm,ink,[[.154,.145,.111],[1.297,.826,.123],[2.72,1.375,0]],.098)
  egg(arm,ink,.144,.125,.119,.19,.191,.115)
  for(let i=0;i<3;i++)egg(arm,ink,.009,.003+i*.129,.146,.212,.067,.062).rotation.z=.264
  return q=>{
   const a=q.age,v=ease(a,.514,1.141),l=ease(a,.042,.493)
   place(w,-.504+2.644*v,2.196+.877*v,0,1.064,.127-.63*v,.227-.346*q.u)
   place(arm,.543+2.644*v+1.198*(1-l),2.26+.869*v+.681*(1-l),.312)
  }
 },
 check(p){return(q,t,h)=>{h.left=L(-.486,-.371,.234);h.lookY=.901;h.look=-.786;h.nod=.222-.197*q.u;h.brow=.784;h.lean=-.132*q.beat}},
 parcel(p){const e=closed(p);label(p,'3 DAYS',0,3.584,0,1.998,.716,gold);return e},
 read,empty:inside(false),note:closed,inside:inside(true),
 letter(p){const n=letter(p,['Paise maine','liye the...']);return q=>place(n,0,2.138,0,.989,-.182+.22*q.u)},
 took(p){const n=note(p);n.children[n.children.length-1].visible=false;label(n,'₹',0,0,.074,1,.627,jade,null);return(q,t,h)=>{grip(h,n,'left',-.412,.071,.537,.516,.138,-.287,-.041);h.right=R(.083,.16,.322,'open',.831)}},
 meal(p){
  const a=group(p);cyl(a,cream,0,0,0,.391,.269,.083)
  for(let i=0;i<3;i++)cyl(a,'#d99643',0,.067+.029*i,0,.294,.282,.032)
  for(let i=0;i<9;i++)egg(a,wood,Math.cos(i*3)*.192,.151,Math.sin(i*3)*.194,.024,.011,.029)
  return(q,t,h,b)=>{
   const v=ease(q.age,.029,1.183)
   place(a,-.376+.529*v,1.123,.434,.927);a.rotation.x=.34
   h.right=R(.469+.56*v,-.235,.51);h.lookY=.613;h.nod=.132;b.left=L(-.673,.249,.553);b.right=R(.006,-.012,.371);b.lookY=.422;b.smile=-.712+.994*v
  }
 },
 photo(p){const c=card(p,'daughter','#8dd2d5');return q=>place(c,0,2.226,.072,1.043,-.158+.179*q.u)},
 family(p){return(q,t,h,b)=>{b.left=L(-.862,.387,.411);h.right=R(.939,-.135,.307);h.lookY=.672;h.nod=.184;b.bob+=Math.abs(Math.sin(t*5))*.125;b.step=Math.sin(8*t)*.345}},
 return:read,end(p){
  const {w}=wallet(p,true,true),n=letter(p,['Paise maine','liye the...','Meri beti','bhookhi thi.'])
  return q=>{place(n,-.148,2.625,-.194,.889,.091);place(w,.123,1.534,.175,.746,-.136+.145*q.u)}
 }
}
export const {home,direct}=story(cuts,scene)
