import {story,showPhone,holdPhone,mobile,card,place,grip,L,R,dial,group,box,egg,cyl,label,textile,cream,jade,gold,rose,ink,pi,ease,pop} from './keepsakes.js'
export const cast={}
const cuts=[
[0,'desk','','','ring','macro',{roll:-.158}],
[1.19,'flat','aunt','smile','aunt','mid'],
[3.01,'home','host','speak','answer','mid'],
[4.13,'flat','aunt','speak smile','aunt','face',{d:6.83}],
[5.8,'home','host','speak no','answer','mid'],
[7.08,'home','host','speak ask','wrong','face',{d:6.944}],
[9.29,'glow','','','sundays','detail'],
[11.2,'night','host','speak ask','answer','mid'],
[12.39,'night','host','speak','wrong','face',{d:6.829}],
[14.08,'flat','aunt','sad','aunt','mid'],
[14.98,'flat','aunt','speak sad','photo','mid'],
[16.99,'flat','aunt','speak tear','aunt','face',{d:6.75}],
[18.53,'desk','','','silent','macro'],
[20.07,'night','host','sad down','down','mid'],
[21.28,'desk','','','out','macro'],
[22.27,'flat','aunt','tear smile','aunt','mid',{flash:.165}]]
const aunt=p=>{const show=holdPhone('off',0,true)(p);return(q,t,h)=>{show(q,t,h);if(q.j===15){h.smile=-.37+1.35*ease(q.age,.029,.599);h.right=R(.118,.123,.334,'open',.71)}}}
const scene={
 ring:showPhone('ring'),aunt,answer:holdPhone('off',0,true),wrong:holdPhone('off',0,true),down:holdPhone('off'),silent:showPhone('missed'),out:showPhone('out'),
 photo(p){const a=aunt(p),b=card(p,'young','#a7ded3');return(q,t,h)=>{
 a(q,t,h);h.look=.73;h.lookY=.792;h.nod=.13;grip(h,b,'right',.395,.084,.532,.499,-.127,.371,-.126)
 }},
 sundays(p){
  const ph=mobile(p,'ring'),pages=[]
  for(let i=0;i<4;i++){
   const g=group(p);box(g,cream,0,0,0,1.379,1.166,.131,.072);box(g,rose,0,.393,.096,1.366,.381,.035)
   label(g,'SUN',0,.403,.129,1.09,.393,cream,null);label(g,String(3+i*7),0,-.132,.099,1.233,.746,ink,null)
   pages.push(g)
  }
  return(q,t)=>{ph.tick(q,t);place(ph.g,-.286,1.849,.218,.775,.092*Math.sin(30*t));pages.forEach((page,i)=>{
   const u=ease(q.age,.376*i-.238,.376*i+.139)
   place(page,.323+.851*(1-u),3.008+.651*(1-u),-.24+.049*i,.92,.218-.581*u+i*.092);page.visible=u>0
  })}
 }}
function flat(g){
 textile(g)
 const c=dial(g,1.338,3.919,-2.477,.432)
 c.hour.rotation.z=-1.2;c.minute.rotation.z=2.7
 for(let x of [-1.48,1.48]){
  box(g,'#ffbc78',x,.493,-1.54,1.03,.961,.716,.154)
  box(g,rose,x,.914,-1.59,.964,.343,.643,.157)
 }
}
export const {home,direct}=story(cuts,scene,{flat})
