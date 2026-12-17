// Pure shot evaluation, including the camera, at any time in the narration.
const {sin,cos,PI}=Math
function actors(k,t){
 const {group:G,oval:O,box:B,shape:F,line:L,ink,paper,yellow,clamp}=k
 const red='#fa4436'
 function burst(x,y,dt,color=yellow){
   if(dt<0||dt>.36)return
   const p=dt/.36
   for(let i=0;i<10;i++){
     const a=i*PI/5+.13,r=(1-(1-p)**3)*(116+54*(i%2))
     const start=r*.73,end=r+52*(1-p)
     const pts=[x+cos(a)*start,y+sin(a)*start,x+cos(a)*end,y+sin(a)*end]
     L(pts,ink,16*(1-p)+1); L(pts,color,10*(1-p)+1)
   }
 }
 function eyes(x,y,s,gaze=0,surprise=0){
   const blink=1-.94*Math.max(0,cos(2.31*t+.6))**160
   G(x,y,s,0,()=>{
     for(const side of [-1,1]){
       G(34*side,0,1,side*.08,()=>{
         O(0,0,33,43+7*surprise,paper,ink,6)
         O(clamp((gaze+1)/2)*24-12,2,15,25,ink)
         O(clamp((gaze+1)/2)*24-16,-8,6,8,'white')
       },blink)
       const top=-54-10*surprise
       L([side*14,top,side*38,top-7,side*58,top],ink,7)
     }
     O(0,67,13,4+15*surprise,ink)
   })
 }
function person(x,y,s,shock=0,face=-1){
 shock=clamp(shock)
 G(x,y,face>0?-s:s,0,()=>{
 O(0,0,86,14,'#13163788')
 for(let i of [-1,1]){
 L([i*20,-122,i*25,-65,i*42,-15],ink,34);L([i*20,-122,i*25,-65,i*42,-15],'#3a68c4',22)
 B(i*42-25,-22,44,21,9,paper,ink,5)
 }
 G(0,-118+2*sin(t*5),1,shock*.18,()=>{
 B(15,-95,52,89,18,red,ink,7)
 F('M-38 6 L-31 -78 Q-18 -111 17 -103 Q38 -91 35 6Z',yellow,ink,7)
 for(let i of [-1,1]){
 let X=i*(48+shock*18),Y=-20-shock*(110+20*i)
 L([i*29,-81,i*57,-56-47*shock,X,Y],ink,23);L([i*29,-81,i*57,-56-47*shock,X,Y],yellow,13)
 O(X,Y,12,13,'#b9704c',ink,5)
 }
 G(-7,-135,1,-.2-shock*.34,()=>{
 O(4,-16,44,46,ink);O(-6,-4,38,43,'#ce794e',ink,6)
 O(-38,-1,12,9,'#ce794e',ink,4);O(21,2,11,13,'#ce794e',ink,4)
 O(-21,-11,14,18,paper,ink,4);O(-27,-16,6,9,ink)
 O(-21,18,7,3+8*shock,ink)
 F('M-42 -24 Q-40 -79 6 -70 Q49 -68 45 -27 L18 -23 Q7 -44 -42 -24',red,ink,6)
 B(-70,-36,87,14,6,red,ink,5)
 })
 })
  },s)
}
 return {person,burst,eyes}
}

function backdrop(k,set,t,pan){
 const {c,box:B,grad:D,oval:O,line:L,ink,paper}=k
 if(set==='lab'||set==='space'){
   B(0,0,1080,1920,0,D(0,0,800,1900,'#151733',set==='lab'?'#16506a':'#492965','#11152e'))
   if(set==='lab'){
     for(let j=-1;j<=26;j++){
       let a=j*80+(14*t)%80
       L([a,0,a,1920],'#90dcf51c',2); L([0,a,1080,a],'#90dcf51c',2)
     }
     O(530,1040,461,461,'#172d4870','#6dd5ee30',5)
   }else{
     for(let j=1;j<=126;j++){
       const r=1.6+1.3*cos(j*7+t*2)
       O((j*173.43+pan*.19+1100)%1100-10,j*497%1920,r,r,paper)
     }
   }
   return
 }
 const day=set==='day'
 B(0,0,1080,1920,0,D(0,0,0,1190,...(day?['#228fd7','#59d9ef','#ffefc5']:['#504288','#ff7867','#ffd382'])))
 O(795+pan*.12,836,263,263,'#fff4be')
 for(let i=0;i<5;i++){
   const x=(i*341+pan*.24+17*t+1700)%1700-300,y=493+112*(i%3)
   O(x,y,154,29,'#ffffff84');O(x+15,y-25,69,45,'#ffffff80')
 }
 for(let j=0;j<2;j++)for(let i=-2;i<9;i++){
   const x=174*i+pan*(j?.7:.3)+52*j,y=838+168*j+113*sin(i*8+j)
   B(x,y,171,720,2,day?(j?'#347b92':'#70b6c6'):(j?'#473968':'#926089'))
   B(x+10,y-18,45,22,1,day?'#5098af':'#744e82')
   for(let m=0;m<4;m++)for(let n=0;n<5;n++)
     B(x+15+m*36,y+22+n*58,20,32,1,day?'#b6e5ed66':(i+m*n)%3?'#ffdf9eaa':'#251c46aa')
 }
 B(0,1260,1080,680,0,D(0,1260,0,1920,'#535c7c','#202039'),ink,9)
 L([0,1270,1080,1270],paper,9)
 for(let x=-500;x<1500;x+=362)L([x+pan,1640,x+pan+215,1640],'#ffdf69',17)
}
function camera(k,b){
 const {smooth}=k
 const u=smooth(b.u,0,1)
 const punch=smooth(b.dt,-.1,.065)
 const zoom=({hold:1,push:1+.23*u,reveal:1+.48*(1-smooth(b.u,0,.77)),track:1.08,snap:1+.26*punch-.12*smooth(b.dt,.065,.4)})[b.move||'hold']
 const pan=b.move==='track'?136-272*u:0
 const [x,y]=b.aim||[510,1070]
 return {x,y,zoom,pan}
}
module.exports=function stage(r){
 const {lines,duration}=require(require('node:path').resolve('build/cues.json'))
 const start=i=>i===0?0:i===lines.length?duration:Math.max(lines[i-1].end,lines[i].words[0]-.12)
 function shot(t){
   const i=lines.findLastIndex((_,i)=>start(i)<=t)
   const b=r.beats[i], cue=lines[i], a=start(i), end=start(i+1)
   const hit=cue.words[b.word??cue.words.length-1]
   return {...b,i,t,start:a,end,hit,dt:t-hit,u:(t-a)/(end-a),cue}
 }
 function draw(k,t){
   const b=shot(t), cam=camera(k,b)
   const tools={...k,...actors(k,t)}
   if(r.background) r.background(tools,b,cam)
   else backdrop(k,b.set||'day',t,cam.pan)
   k.group(cam.x+cam.pan,cam.y,cam.zoom,0,()=>{
     k.c.translate(-cam.x,-cam.y)
     r.art(tools,b)
   })
   if(r.foreground)r.foreground(tools,b,cam)
 }
 function caption(k,t){
   const b=shot(t)
   const rows=b.say.split('|').map(x=>x.trim().replace(/\s+/g,' '))
   let j=0
   for(const [i,row] of rows.entries()){
     const n=row.split(' ').length
     const active=(b.word??b.cue.words.length-1)
     const accent=active>=j&&active<j+n
     const entry=i===0?1:k.pop(t,b.cue.words[j]-.095,.155)
     const size=rows.length===1?174:rows.length===2?143:119
     k.title(row.toUpperCase(),512,rows.length===1?360:280+i*143,size,
       accent?(b.set==='lab'?k.mint:k.yellow):k.paper,804,-.034,entry)
     j+=n
   }
 }
 // Sample opening, the key word and completed captions. Manual strips can target any cut.
 const review=[0,...lines.flatMap((l,i)=>[Math.min(l.end,l.words[r.beats[i].word??l.words.length-1]+.08),l.end]),duration-.08]
 return {draw,caption:r.caption||caption,review}
}
