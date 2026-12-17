const {createCanvas,Path2D}=require('@napi-rs/canvas')
const W=1080,H=1920,ink='#241833',tau=Math.PI*2
const frame=createCanvas(W,H),c=frame.getContext('2d')
c.lineCap=c.lineJoin='round'
const clamp=t=>Math.max(0,Math.min(1,t)),mix=(a,b,t)=>a+(b-a)*t
function ease(x,a,b){let t=clamp((x-a)/(b-a));return t*t*(3-2*t)}
let seed=2
const random=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
const reset=n=>seed=n
function group(x,y,s,a,f,sy=s){c.save();c.translate(x,y);c.rotate(a);c.scale(s,sy);f();c.restore()}
function fade(k,f){c.save();c.globalAlpha*=clamp(k);f();c.restore()}
function mask(d,f){c.save();c.clip(new Path2D(d));f();c.restore()}
function grad(x,y,X,Y,...cols){
 let g=c.createLinearGradient(x,y,X,Y);cols.forEach((v,i)=>g.addColorStop(i/(cols.length-1),v));return g
}
function glow(x,y,r,col){
 let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00')
 c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)
}
function paint(path,f,l,w){if(f){c.fillStyle=f;c.fill(path)}if(l){c.strokeStyle=l;c.lineWidth=w;c.stroke(path)}}
function P(d,f,l,w=6){paint(new Path2D(d),f,l,w)}
const L=(d,l=ink,w=5)=>P(d,null,l,w)
function O(x,y,a,b,f,l,w=5,r=0){let d=new Path2D();d.ellipse(x,y,a,b,r,0,tau);paint(d,f,l,w)}
function B(x,y,a,b,f,r=0,l,w=5){let d=new Path2D();d.roundRect(x,y,a,b,r);paint(d,f,l,w)}
function line(x,y,X,Y,l=ink,w=5){c.strokeStyle=l;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()}
function poly(pts,f,l,w=4){P('M'+pts.join(' L')+'Z',f,l,w)}
function text(msg,x,y,size,color,font='Arial'){c.fillStyle=color;c.font='900 '+size+'px '+font;c.textAlign='center';c.fillText(msg,x,y)}
function star(x,y,r,col){group(x,y,r/10,0,()=>P('M0 -14 Q1 -1 10 0 Q1 1 0 14 Q-1 1 -10 0 Q-1 -1 0 -14',col))}
module.exports={W,H,c,frame,createCanvas,tau,reset,random,ink,clamp,mix,ease,group,fade,mask,grad,glow,P,L,B,O,poly,line,text,star}
