// Short Tales, second model. Draw the host directly from expression and pose controls.
// The head and sweatshirt occupy distinct planes. Feet and limbs move in world space.
import * as T from 'three'
import {V,mesh,group,box,egg,tube,canvas,clamp,pi,tau} from './kit.js'
const ink='#241a34', peach='#ffb67b',shadow='#e78254',white='#fff8e6'
function sheet(p,w,h,W,H,x,y,z){
 const map=canvas(W,H,()=>{})
 const obj=mesh(p,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,alphaTest:.36,side:T.DoubleSide,toneMapped:false}),x,y,z)
 const c=map.image.getContext('2d')
 const shape=(s,fill,stroke=ink,n=0)=>{
  const path=new Path2D(s)
  if(fill){c.fillStyle=fill;c.fill(path)}
  if(n){c.strokeStyle=stroke;c.lineWidth=n;c.stroke(path)}
 }
 const dot=(x,y,w,h,col,a=0)=>{c.beginPath();c.ellipse(x,y,w,h,a,0,tau);c.fillStyle=col;c.fill()}
 c.scale(W/600,H/600);c.lineJoin='round';c.lineCap='round'
 return {map,c,obj,shape,dot}
}
function sweatshirt(parent,color,draw){
 const art=sheet(parent,1.304,1.394,528,528,0,0,.069)
 if(draw)return draw(art)
 const {shape,dot}=art
 shape('M229 -2L372 -2L366 154H236Z',shadow,ink,14)
 shape('M104 197Q-6 31 260 74L356 74Q600 41 496 204L523 470Q537 534 484 535L464 568H138L114 534Q61 531 76 472Z',color,ink,16)
 shape('M82 115Q161 158 299 167Q463 167 512 115Q466 197 301 205Q147 200 82 115M484 169Q450 207 456 348L470 470Q437 510 98 493L112 535L147 565H466L485 534Q536 528 518 454Z','#09254946')
 shape('M105 185Q80 159 78 132M494 190L511 144M111 524Q296 543 488 524M154 463L185 378Q298 390 412 378L451 459',null,ink,9)
 shape('M151 174Q161 151 200 163L189 313M442 174Q431 151 398 163L410 295',null,ink,20)
 shape('M200 165L189 310M398 165L410 292',null,white,11)
 for(const [x,y] of [[188,312],[411,294]])dot(x,y,12,18,'#ffbd32')
 shape('M270 192L343 192L310 253L362 253L264 361L283 288L234 288Z','#ffcd29',ink,10)
 shape('M126 242L110 386',null,'#ffffff66',13)
}
function portrait(parent,style){
 const {shape,dot,obj,map,c}=sheet(parent,2.069,2.069,936,936,0,1.285,.162)
 const skin=style.skin||peach,hair=style.hair||'#2b213e'
 return q=>{
  const {tilt=0,nod=0,turn=0,blink=0,look=0,lookY=0,brow=0,smile=0,shock=0,open=0,squash=0}=q
  obj.rotation.set(.16*nod,.28*turn,tilt,'YXZ')
  obj.scale.set(1+.415*squash,1-squash,1)
  obj.position.x=.138*turn
  obj.position.y=1.285-.167*nod-.527*squash
  c.clearRect(0,0,600,600)
  c.save()
  const f=clamp(turn*.82+.5)-.5
  for(let s of [-1,1]){
   const x=300+s*212
   dot(x,356,48,53,ink);dot(x,356,38,43,skin)
   dot(x+s*6,358,19,24,shadow)
   if(style.bun)dot(x,399,14,16,'#ffc432')
  }
  const head='M81 329C81 154 160 98 300 98S519 175 519 329C536 463 444 520 300 520S66 463 81 329Z'
  shape(head,skin,ink,11)
  shape('M87 362Q107 476 303 486Q473 488 508 387Q483 516 300 515Q111 515 87 362',shadow+'b0')
  c.save()
  c.translate(300+f*148,323+nod*103)
  c.scale(1-.206*Math.abs(f),1)
  for(let s of [-1,1]){
   c.save();c.translate(s*85,0)
   dot(42*s,73,39,16,'#fa8565',s*.092)
   for(let j=-1;j<=1;j++)dot(41*s+j*13,72+3*(j===0),3,3.5,'#bc5542')
   if(blink>.82)shape('M-39 6Q0 '+(q.happy?-33:31)+' 39 6',null,ink,10)
   else{
    c.save();c.scale(1+shock*.154,(1-clamp(blink))*(1+shock*.165))
    dot(0,0,49,60,ink);dot(0,0,43,54,white)
    const xx=16*look-4*s,yy=13*lookY
    dot(xx,yy,26-shock*11,38-shock*16,'#6a382c');dot(xx,yy-3,23-10*shock,33-15*shock,ink)
    dot(xx-6,yy-16+8*shock,8,9,'white');dot(xx+8,yy+6,3.7,4.2,'#ffcf98')
    c.restore()
   }
   c.translate(0,-81-17*brow*s-24*shock+6*(q.frown||0));c.rotate(s*(.149-.524*(q.frown||0))+.15*brow)
   shape('M-37 2Q0 -16 38 1',null,ink,14)
   c.restore()
  }
  style.faceDetail?.({shape,dot,c},q)
  shape('M-6 23Q-21 43 9 41',null,'#b65436',6)
  c.save();c.translate(0,77)
  if(q.gasp||q.round&&open>.08){
   const a=q.gasp||open
   dot(0,20,16+16*a,13+25*a,ink);dot(0,27+14*a,10+9*a,5+6*a,'#ff7984')
  }else if(q.somber&&open>.074){
   const h=7+open*22
   dot(0,6+h*.43,29+13*open,h,ink)
   dot(0,6+h,16,.29*h,'#f47880')
  }else if(open>.074){
   const H=9+open*51
   c.scale(.973+.16*smile,1)
   const s='M-51 2Q0 '+(13*smile-6)+' 51 2C46 '+(H+17)+' -46 '+(H+17)+' -51 2'
   shape(s,ink,ink,6);c.clip(new Path2D(s))
   dot(0,H+5,36,10+open*9,'#ff7b88')
   if(open>.217)shape('M-44 -9H44L36 11Q0 19 -36 11Z',white)
  }else shape('M-42 8Q0 '+(8+37*smile)+' 42 8',null,ink,9)
  c.restore();c.restore()
  c.translate(f*29,-nod*22)
  if(style.bun)dot(444,103,91,87,hair)
  c.translate(300,195);c.rotate(q.hair||0);c.translate(-300,-195)
  if(style.drawHair)style.drawHair({shape,dot,c},q)
  else {
  shape('M89 335Q47 284 67 177L23 182Q49 141 112 115Q89 106 72 66Q146 99 256 52Q367 6 441 96Q548 112 529 285L509 325L486 249Q434 240 398 165Q322 247 132 227Q98 238 89 335Z',hair,ink,12)
  shape('M83 187Q231 184 353 97Q294 185 83 187M383 136Q428 59 495 171Q438 121 383 136','#ffffff22')
  shape('M143 120Q204 117 277 79',null,'#ffffff31',11)
  if(style.grey)shape('M79 233L102 257L91 303Z M490 246L518 222L507 309Z','#d7d5e3')
  }
  c.restore();map.needsUpdate=true
 }
}
function palm(p,s){
 const g=group(p),point=group(g),wave=group(g)
 const black=new T.MeshBasicMaterial({color:ink})
 egg(g,black,0,0,0,.101,.105,.073)
 function stroke(o,x,y){
  tube(o,black,[[0,0,0],[x,y,0]],.039,5,10);egg(o,black,x,y,0,.039,.039,.039)
 }
 stroke(point,0,.261);stroke(point,-s*.112,.068)
 for(let j=-1;j<=1;j++)stroke(wave,j*.119,j?.156:.222)
 stroke(wave,-s*.164,.032)
 return h=>{g.position.set(...h.end);g.rotation.z=h.rot;point.visible=h.mode==='point';wave.visible=h.mode==='open'}
}
export function human(scene,style={}){
 const root=group(scene),body=group(root)
 sweatshirt(body,style.color||'#0ec1ac',style.drawShirt)
 const head=portrait(body,style),arms=[],hands=[],feet=[],legs=[]
 for(let s of [-1,1]){
  const foot=group(root);feet.push(foot)
  box(foot,ink,0,.078,0,.371,.152,.49,.073)
  box(foot,'#fff3d3',0,.071,.012,.366,.082,.49,.039)
  box(foot,style.shoe||'#ff5535',0,.151,0,.349,.151,.469,.069)
  for(let j of [0,1])box(foot,white,0,.202,.044+.071*j,.156,.038,.039,.012)
  foot.rotation.y=.24*s
  legs.push(tube(root,ink,[[0,0,0],[0,1,0]],.068))
  arms.push(tube(body,ink,[[0,0,0],[0,1,0]],.056))
  hands.push(palm(body,s))
 }
 const shadow=canvas(128,128,c=>{
  let r=c.createRadialGradient(64,64,0,64,64,64)
  r.addColorStop(0,'#220c4d86');r.addColorStop(1,'#220c4d00');c.fillStyle=r;c.fillRect(0,0,128,128)
 })
 const floor=mesh(root,new T.PlaneGeometry(1.79,.221),new T.MeshBasicMaterial({map:shadow,transparent:true,depthWrite:false}),0,.046,-.082)
 return q=>{
  root.visible=!!q
  if(!q)return
  root.position.set(...q.xyz);root.rotation.set(0,q.yaw||0,q.roll||0)
  root.scale.setScalar(q.size||1);if(q.flip)root.scale.x*=-1
  body.position.set(q.lean||0,1.46+(q.bob||0),0)
  floor.visible=!!q.shadow
  head(q)
  for(let j=0;j<2;j++){
   const s=2*j-1,h=j?q.right:q.left,k=Math.max(0,s*(q.step||0))
   const x=s*(.266+.106*k),y=.014+k*.258,z=.053+k*.324
   feet[j].position.set(x,y,z)
   legs[j].bend([[s*.192+body.position.x,body.position.y-.452,0],[s*.247+body.position.x*.44,.562+.179*k,.078+.28*k],[x,y+.117,z]])
   hands[j](h);arms[j].bend([[s*.406,.259,.065],h.elbow,h.end])
  }
 }
}
