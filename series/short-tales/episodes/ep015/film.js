import {story,box,group,egg,cyl,ring,tube,label,place,note,money,read,letter,closed,grip,card,heart,ink,rose,wood,jade,white,cream,gold,R,L,pi,ease,pop} from './keepsakes.js'
export const cast={}
const cuts=[
[0,'home','mom','smile','cash','mid'],
[1.93,'glow','','','jar','detail'],
[3.57,'home','mom','refuse','shop','mid'],
[5.04,'home','mom','down','cash','face',{d:7.18,y:2.121}],
[6.13,'home','host','speak ask','','mid'],
[7.87,'night','','','photo','detail',{out:.191}],
[9.08,'desk','','','bank','detail',{flash:.19}],
[10.81,'home','host','sad down','passbook','mid'],
[11.58,'glow','','','owner','detail'],
[12.53,'desk','','','note','mid'],
[14.61,'glow','mom','speak love','','face',{mem:.183,flash:.227}],
[16.02,'night','host','sad down','read','mid'],
[18.27,'desk','','','words','detail'],
[19.48,'glow','mom','speak offer','','mid',{mem:.252}],
[21.21,'glow','','','money','detail'],
[23.17,'home','host+mom','sad+love','memory','wide',{mem:.209,flash:.261}],
[24.73,'home','host','heart','light','face']]
function book(p){
 const g=group(p)
 box(g,cream,0,0,0,1.787,2.283,.182,.066)
 box(g,jade,0,0,.096,1.819,2.31,.081,.037)
 box(g,'#14364e',-.793,0,.119,.145,2.28,.096,.039)
 label(g,'BANK',.039,.256,.154,1.38,.571,gold,null)
 label(g,'PASSBOOK',.049,-.127,.155,1.471,.544,white,null)
 for(let i=-1;i<=1;i++)box(g,white,.051+i*.182,.665,.143,.094,.279,.037)
 box(g,white,.051,.519,.145,.649,.045,.039)
 box(g,white,.051,.837,.145,.649,.047,.039)
 box(g,cream,.063,-.669,.141,1.366,.334,.021)
 label(g,'₹500',.054,-.675,.156,1.069,.368,ink,null)
 return g
}
const scene={
 cash(p){const n=note(p);return(q,t,h)=>{
  const v=ease(q.age,-.07,.813)
  grip(h,n,'left',-.357+.23*v,.03+.129*v,.511,.614,.136-.151*v,-.421,-.067)
  h.right=R(.507-.198*v,.032+.033*v,.584);h.lookY=.78;h.nod=.094
 }},
 jar(p){
  const jar=group(p,0,1.986,0),n=note(p)
  box(jar,'#037d7d',0,0,0,1.882,1.328,.85,.194)
  box(jar,gold,0,.64,0,1.968,.184,.893,.052)
  box(jar,ink,0,.74,0,1.574,.024,.168)
  heart(jar,0,.023,.441,.629)
  return q=>{const v=ease(q.age,.347,1.336);place(n,0,3.432-1.595*v,0,.826,.13-.151*v);jar.scale.y=1-.059*pop(q.age,1.036,.138);jar.rotation.y=-.188+.319*q.u}
 },
 shop(p){
  const jewellery=group(p)
  ring(jewellery,gold,0,0,0,.291,.034)
  heart(jewellery,0,-.265,.056,.207)
  return(q,t,h)=>{place(jewellery,.718,1.473+.061*Math.sin(t*6),.624,.927,.115,-q.u);h.look=.786;h.lookY=.813;h.right=R(.693,.306,.641)}
 },
 photo(p){
  const a=card(p,'mom')
  for(let s of [-1,1])for(let i=0;i<12;i++)egg(a,i%2?gold:rose,s*(.78-.065*i),.839-i*.144,.182,.058,.061,.049)
  return q=>place(a,0,2.166,.191,1.121,-.048+.128*q.u)
 },
 bank(p){const b=book(p);return q=>place(b,0,2.261,.042,.983,.158-.276*q.u,-.342+.46*q.u)},
 passbook(p){const b=book(p);return(q,t,h)=>grip(h,b,'left',-.446,.093,.483,.38,.177,-.284,-.043)},
 owner(p){
  const b=book(p),a=card(p,'host')
  return q=>{place(b,-.27,2.428,-.189,.911,.107);place(a,.412,1.918,.171,.701,-.22+.188*q.u)}
 },
 note:closed,read,
 words(p){const n=letter(p,['Beta,','In paison se','dobara','shuruaat kar','lena.']);return q=>place(n,0,2.236,0,.965,.114-.196*q.u)},
 money(p){
  const m=group(p),cash=money(m),h=heart(p,0,2.196,.343,1)
  return(q,t)=>{
   const u=ease(q.age,.87,1.732);cash(q)
   m.scale.setScalar(1-.999*u);m.position.y=2.134*u
   h.scale.setScalar(.006+1.444*u+.249*pop(q.age,1.604,.149))
  }
 },
 memory:p=>(q,t,h,m)=>{
  m.left=L(-.936,.397,.358,'open',.862);m.right=R(.153,.09,.389,'open',.852);h.smile=-.649+1.47*q.u;h.nod=.183*(1-q.u)
 },
 light(p){const h=heart(p,.041,1.706,.527,.284);return(q,t,a)=>{
  h.scale.setScalar(.314+.107*pop(q.age,.61,.127));a.left=L(-.062,.091,.517,'open',-.747);a.tear=.842;a.smile=.81;a.blink=ease(q.age,.228,.716);a.nod=.114*q.u
 }}
}
export const {home,direct}=story(cuts,scene)
