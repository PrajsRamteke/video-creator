import {story,hand,group,place,box,egg,ring,tube,cyl,plant,lit,gold,ink,rose,jade,wood,label,white,cream,blue,L,R,pi,dial,heart,ease,pop} from './keepsakes.js'
export const cast={}
const cuts=[
[0,'school','kid','tired','nod','child',{y:1.812,push:1.04}],
[1.64,'school','teacher+kid','+tired','lesson','wide'],
[3.29,'school','teacher','speak','scold','mid'],
[4.61,'school','host+friend','smile+smile','laugh','pair',{d:9.476,y:1.808}],
[6.43,'school','kid','tired','awake','child'],
[7.67,'home','host','speak ask','','face'],
[8.95,'door','teacher','sad','visit','low'],
[10.54,'night','teacher','sad','see','face'],
[11.35,'night','','','time','detail',{y:1.91,push:.438}],
[12.25,'night','mom+kid','sad+tired','nurse','wide',{y:1.89,h:1.019}],
[14.54,'school','teacher+kid','smile+tired','kind','wide'],
[16.63,'school','host','speak heart','','mid'],
[18.54,'desk','','','book','detail',{d:7.65,h:.812}],
[20.26,'night','host','speak sad','','face'],
[22.39,'school','kid','tired','rest','child',{push:.99}]]
function school(g){
 box(g,'#f7c482',0,3,-2.88,17,13,.251)
 box(g,wood,0,2.657,-2.596,5.724,3.611,.166,.058)
 box(g,'#095956',0,2.66,-2.469,5.424,3.327,.076,.035)
 box(g,wood,0,-.114,0,17,.218,14)
 box(g,wood,0,1.009,-2.346,5.68,.087,.181)
 label(g,'5 + 3 = 8',0,3.716,-2.347,3.524,1.005,cream,null)
 label(g,'9 – 4 = 5',0,2.91,-2.345,3.524,1.005,cream,null)
 plant(g,-1.99,0,-.96,1.17)
}
function door(g){
 box(g,'#faba7f',0,3,-2.24,14,10,.39)
 box(g,wood,0,-.088,0,18,.161,14)
 box(g,'#7c3734',.701,2.13,-1.839,2.934,4.427,.341,.065)
 box(g,jade,.701,2.121,-1.567,2.612,4.211,.334,.037)
 for(let h of [1,3])box(g,'#155062',.701,h,-1.38,2.252,1.751,.077,.057)
 egg(g,gold,-.439,1.693,-1.201,.138,.133,.122);plant(g,-1.399,0,-1.302,1.102)
}
function desk(g,x,y){
 const p=group(g,x,y,0)
 box(p,'#995434',0,-.343,.574,1.547,.668,.19,.022)
 box(p,'#ffb459',0,0,.51,1.734,.132,.762,.042)
 for(let d of [-1,1])box(p,wood,.662*d,-.536,.437,.132,1.034,.143)
 box(p,cream,.066,.071,.437,.888,.051,.596)
}
const sleep=(type)=>p=>{
 const pair=['lesson','kind'].includes(type),x=pair?.75:0
 desk(p,x,pair?1.021:1.294)
 const zs=Array.from({length:3},(_,i)=>label(p,'Z',0,0,.24,1.079,.41,white))
 const cover=group(p)
 box(cover,'#ffb33b',0,0,0,1.234,.222,.632,.115)
 for(let s of [-1,1])box(cover,rose,.439*s,0,0,.073,.226,.644,.026)
 return(q,t,h,b)=>{
  const a=pair?b:h,drop=type==='awake'?.27+.106*Math.sin(q.age*6):type==='nod'?ease(q.age,.024,.797):1
  a.lean=-.133*drop;a.tilt=.137+.286*drop;a.bob=-.073-.271*drop+.038*Math.cos(t*5.141)
  a.nod=.284*drop;a.blink=.19+.81*drop;a.turn=0;a.lookY=.768;a.smile=type==='rest'||type==='kind'?.45:-.394
  a.left=L(-.41,.251*drop+.11,.445);a.right=R(.438,.257*drop+.116,.463)
  a.left.elbow=[-.621,.321*drop+.063,.347];a.right.elbow=[.696,.316*drop+.064,.389]
  zs.forEach((o,i)=>{const v=(t*.631+i/3)%1;o.visible=drop>.846;place(o,x+.453+.229*Math.sin(3*v),a.size*2.347+.87*v,.496,(.29+.63*v)*Math.sin(pi*v))})
  const v=type==='rest'?1:ease(q.age,.112,1.242)
  cover.visible=type==='kind'||type==='rest'
  place(cover,x-.797*(1-v),(pair?1.155:1.448)+.41*(1-v),.687,pair?.832:1,.193*(1-v))
  if(pair){h.lookY=.861;h.nod=.222;h.tilt=-.123;h.right=type==='kind'?R(.623+.561*v,.281-.313*v,.421):R(.683,.375,.348,'point',-.982)}
 }
}
const scene={
 nod:sleep('nod'),lesson:sleep('lesson'),awake:sleep('awake'),kind:sleep('kind'),rest:sleep('rest'),
 scold:g=>(q,t,h)=>{h.smile=-.832;h.frown=.968;h.look=.85;h.lookY=.861;h.right=R(.67,.43+.12*Math.sin(11*t),.378,'point',-.677+.209*Math.sin(13*t));h.lean=.13*q.beat},
 laugh:g=>{desk(g,-.649,.947);desk(g,.771,.947);return(q,t,h,b)=>[h,b].forEach((a,i)=>{
  a.size=.718;a.xyz[0]=i?.73:-.712;a.blink=.994;a.open=.594+.321*Math.sin(t*18+i);a.bob=.103*Math.sin(t*16+i);a.tilt=(i?1:-1)*.21;a.left=L(-.18,.11,.36,'open',-.757);a.right=R(.634,.39,.23,'point',-.633)
 })},
 visit:g=>(q,t,h)=>{h.xyz=[-.462,.014,-.704];h.turn=.382;h.look=.83;h.right=R(.95,.435+.153*Math.cos(18*q.age),-.281);h.brow=.893;h.step=.54*(1-q.beat)},
 see:g=>(q,t,h)=>{h.shock=.439;h.brow=.432;h.left=L(-.196,.175,.316,'open',-.46);h.lookY=.831;h.look=.415},
 time(g){const d=dial(g,0,2.397,0,.853);label(g,'3:00 AM',0,1.294,.423,1.952,.707,cream);return q=>{d.hour.rotation.z=-pi/2;d.minute.rotation.z=-.037*q.u;d.g.rotation.y=.193-.422*q.u}},
 nurse(g){
  const bed=group(g,-.643,0,0)
  for(let s of [-1,1])box(bed,wood,s*.809,.299,.514,.172,.592,.179,.036)
  box(bed,wood,0,.662,0,1.975,.333,1.706,.08);box(bed,cream,0,.89,0,1.974,.352,1.741,.149)
  box(bed,'#748ac5',0,1.081,.613,1.967,.627,.78,.138)
  box(bed,cream,0,1.148,.844,1.988,.182,.437,.062)
  box(bed,white,0,1.579,-.38,1.744,1.268,.654,.235)
  const cloth=box(g,'#94d6dd',0,0,.59,.572,.124,.118,.055)
  const glass=group(g);cyl(glass,'#8ad5ff',0,0,0,.154,.118,.353);cyl(glass,white,0,.159,0,.145,.145,.036)
  return(q,t,m,k)=>{
   m.size=.743;m.xyz=[-.614,.588,.131];m.bob=-.584+.036*Math.sin(4*t);m.tilt=.167;m.blink=1;m.smile=-.44
   k.size=.715;k.lookY=-.43;k.tilt=.136;k.turn=-.391
   const v=ease(q.age,.001,.817)
   k.left=hand(-1.163-.448*v,1.775+.11*v,.608,-.627,.991,.409)
   cloth.position.set(-.151-.429*v,2.336+.068*v,.589);cloth.rotation.z=.192*v
   place(glass,1.134,1.215,.532);k.right=R(.444,.128,.807)
  }
 },
 book(g){
  for(let s of [-1,1]){
   const a=group(g,0,2.234,0);a.rotation.y=.224*s
   box(a,jade,.584*s,0,-.153,1.201,1.746,.154,.04)
   box(a,cream,.564*s,0,-.053,1.121,1.634,.156,.046)
   for(let j=0;j<8;j++)box(a,'#8299a0',.556*s,.61-.165*j,.03,.786,.024,.019)
  }
  const h=heart(g,0,2.221,.09,.792);return q=>h.scale.setScalar(.004+.81*ease(q.age,.207,.764)+.141*pop(q.age,.842))
 }
}
export const {home,direct}=story(cuts,scene,{school,door})
