import {story,showPhone,holdPhone,mobile,memoryPhoto,card,place,grip,R,L,box,egg,cyl,group,wood,jade,gold,ink,red,cream,pi,ease,pop} from './keepsakes.js'
export const cast={}
const cuts=[
[0,'desk','','','old','macro',{roll:.14}],
[1.51,'home','dad','smile down','keeps','mid'],
[3.03,'home','host','speak offer','','face'],
[4.79,'home','host+dad','offer+smile','offer','wide'],
[7.18,'home','dad','refuse','save','mid'],
[8.59,'night','host','speak ask','','face'],
[9.68,'desk','','','broken','macro'],
[11.54,'desk','','','repair','detail'],
[12.81,'glow','','','play','macro',{out:.18}],
[15.48,'home','mom+dad','wave+love','','pair',{mem:.43,flash:.32}],
[17.03,'glow','','','photo','detail'],
[17.84,'night','host','speak sad heart','','face'],
[19.72,'night','dad','tear eyes','listen','mid',{push:1.06}],
[21.14,'glow','','','together','detail',{flash:.15}]]
const scene={
 old:showPhone('old'),keeps:holdPhone('old'),broken:showPhone('broken'),play:showPhone('play'),photo:memoryPhoto('mom'),
 offer(p){const a=mobile(p,'new'),b=mobile(p);return(q,t,h,d)=>{
  const v=ease(q.age,.147,1.153)
  grip(h,a.g,'right',.462+.548*v,.197,.524,.383,-.188,-.083,-.116);grip(d,b.g,'right',.407,.123,.454,.321,-.124,-.108,-.083)
  h.lookY=.47;d.lookY=.592;a.tick(q,t);b.tick(q,t)
 }},
 save(p){const a=mobile(p);return(q,t,h)=>{a.tick(q,t);grip(h,a.g,'right',.204,.13,.348,.331,-.178,.111,-.129)}},
 repair(p){
  const a=mobile(p,'broken'),tool=group(p)
  cyl(tool,cream,0,-.413,0,.048,.048,.809);cyl(tool,red,0,.262,0,.142,.142,.651)
  return(q,t)=>{a.tick(q,t);place(a.g,-.145,2.16,0,.968,.066);place(tool,.791,2.625,.321,.902,.492-.083*Math.sin(t*17));tool.rotation.y=12*t}
 },
 listen(p){const a=mobile(p,'play');return(q,t,h)=>{
  a.tick(q,t);grip(h,a.g,'right',.727,.791,.419,.291,.189,-.035,-.137)
  h.left=L(-.124,.126,.339,'open',-.738);h.tilt=-.164;h.smile=.24
 }},
 together(p){const a=mobile(p,'play'),b=card(p,'mom');return(q,t)=>{place(b,.353,2.42,-.061,.886,-.149+.094*q.u);place(a.g,-.57,1.98,.187,.787,.136);a.tick(q,t)}}
}
export const {home,direct}=story(cuts,scene)
