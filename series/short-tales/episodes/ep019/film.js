import {stage,skin,group,room,desk,type,box,navy,cream,gold,sign,touch,dial,L,R,ease,pop,mint,label} from './quiet.js'
export {cast} from './quiet.js'
const rows=[[0,0,2.11,10,-.21],[1.66,0,2.46,6.34,.16],[3.32,0,2.1,10.58,-.13],[5.16,0,2.21,10.7],[6.49,0,2.1,10.7,.12],[8,-.93,2.54,5.94],[9.26,0,2.04,10.9,-.11],[10.02,0,1.69,4.42,0,.59],[11.26,.91,2.49,6.12],[12.38,0,2.16,10.71],[13.78,0,2.59,10.68,-.19],[15.44,0,2.26,6.99,.21],[17.63,0,2.33,12.44],[19,0,2.33,16.4,-.12],[20.8,0,2.12,10.65],[23.27,0,2.43,6.97,-.19],[24.36,0,2.11,9.8,.19]]
export const {direct,home}=stage(rows,{drawShirt:skin('dad').drawShirt,shoe:navy},['young','mom','friend','girl','dad','aunt'],(g,prop)=>{
 const day=prop(),night=prop(),table=prop(),paper=prop(),clock=prop(),team=prop(),pay=prop()
 room(day);room(night,true);desk(table);dial(clock,-.93,4.12,-2,.51)
 sign(paper,0,0,0,1.13,.74,'RESIGN',cream,navy)
 for(let i=0;i<3;i++)box(paper,navy,0,-.22-.045*i,.034,.74,.018,.01)
 sign(team,0,4.39,-2,3.98,.78,'TEAM  /  20',navy)
 sign(pay,0,0,0,.81,.52,'PAY +',gold,navy)
 const years=Array.from({length:4},(_,i)=>{const o=prop();sign(o,0,4,-2,2.24,.7,'YEAR 0'+(i+1));return o})
 return ({j,actor,show,a,t,v})=>{
  const late=j===10||j===11
  show(late?night:day,0,0,0)
  if(j<2||late||j>=15){
   show(table,0,0,0)
   if(late)show(years[Math.min(3,Math.floor(t-13.78))],0,0,0)
   else show(clock,0,0,0)
   const p=actor(0,.02,.16,j>=15?.9:.23)
   type(p,t);p.look=.28*Math.sin(4*t)
   if(j===1){p.look=-.8*v;p.lookY-=.8*v;p.right=R(.7,.42,.4,'open',-.41)}
  }else if(j===3){
   show(clock,0,0,0)
   const p=actor(0,-1+2*v,.87,.8);p.step=Math.sin(a*12)*Math.sin(Math.PI*v)
   p.right=R(.72,.65+.08*Math.sin(16*a),.39,'open',-.4)
  }else if(j===2||j===6||j===7||j===8){
   const p=actor(0,-1,.81,.53),r=actor(1,1,-.88,.5)
   if(j===2){
    show(pay,.36,1.71,.51);touch(r,-1,.71,1.62)
    p.right=R(.68,.48,.4,'open',-.08);p.turn+=.24*Math.sin(t*11)
   }else{
    const f=ease(t,9.36,10.82),x=-.39+.78*f
    show(paper,x,1.71,.59,1,.12*(1-2*f))
    touch(p,1,x-.49,1.55,.62);touch(r,-1,x+.49,1.55,.62)
    r.shock=.58*f;r.smile-=1.28*f;r.lookY=.73*f;r.bob+=.17*pop(t,11.59,.14)
   }
  }else if(j===12||j===13){
   show(team,0,0,0)
   actor(0,0,.44*Math.sin(t*3),.98).right=R(.73,.6,.37,'open',-.35+.34*Math.sin(a*9))
   for(let i=1;i<=6;i++){
    const s=i%2?1:-1,p=actor(i,s*(1.62+Math.floor((i-1)/2)*1.47),-.73*s,.94,.85,-.55)
    p.bob+=.16*pop(t,18.31+i*.19,.14)
    p.left=L(-.63,.39+.24*Math.sin(6*t+i),.32,'open',.38)
   }
  }else{
   const p=actor(2,-1,.91,-.34),r=actor(1,1,-.86,-.3)
   p.left=L(-.66,.19,.43,'open',1.15);p.right=R(.67,.23+.19*Math.sin(t*5),.41,'open',-1)
   r.left=L(-.21,.52,.46,'point',.25);r.brow=.94
   if(j===9)for(let h of [p,r]){h.shock=.56;h.bob+=.2*pop(a,.36,.17);h.right=R(.64,.56,.38,'open')}
  }
 }
})
