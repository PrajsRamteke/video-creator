// Run from a reel folder. A shot is a pure function of time, in 1080x1920 coordinates.
const {createCanvas,GlobalFonts,Path2D}=require('@napi-rs/canvas')
const fs=require('fs'), path=require('path'), {spawn}=require('child_process')
GlobalFonts.registerFromPath(path.join(__dirname,'../assets/fonts/LilitaOne-Regular.ttf'),'Lilita')
const {duration,lines}=JSON.parse(fs.readFileSync('build/cues.json'))
const {draw,review,caption}=require(path.resolve('film.js'))
const frame=createCanvas(1080,1920), c=frame.getContext('2d')
const ink='#141731',paper='#fff9df',yellow='#ffdb33',mint='#46f2cf'
const clamp=x=>Math.max(0,Math.min(1,x)), p=(t,a,b)=>clamp((t-a)/(b-a))
const smooth=(t,a,b)=>{let u=p(t,a,b);return u*u*(3-2*u)}
const pop=(t,a,d=.23)=>{let x=p(t,a,a+d)-1;return 1+3*x*x*x+2*x*x}
function group(x,y,s,r,fn,sy=s){c.save();c.translate(x,y);c.rotate(r);c.scale(s,sy);fn();c.restore()}
function paint(f,l,w=6,q){if(f){c.fillStyle=f;q?c.fill(q):c.fill()}if(l){c.strokeStyle=l;c.lineWidth=w;q?c.stroke(q):c.stroke()}}
function shape(d,f,l,w){paint(f,l,w,new Path2D(d))}
function oval(x,y,w,h,...a){c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);paint(...a)}
function box(x,y,w,h,r,...a){c.beginPath();c.roundRect(x,y,w,h,r);paint(...a)}
function line(points,l=ink,w=7){c.beginPath();for(let i=0;i<points.length;i+=2)c.lineTo(points[i],points[i+1]);paint(null,l,w)}
function grad(x,y,X,Y,...cols){let g=c.createLinearGradient(x,y,X,Y);cols.forEach((v,i)=>g.addColorStop(i/(cols.length-1),v));return g}
function label(txt,x,y,size,f=paper,max=900,l=null,w=12){
 c.font=size+'px Lilita';c.textAlign='center';c.textBaseline='alphabetic'
 let m=c.measureText(txt), sc=Math.min(1,max/m.width)
 group(x,y,sc,0,()=>{let b=(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2
 if(l){c.strokeStyle=l;c.lineWidth=w;c.strokeText(txt,0,b)}
 c.fillStyle=f;c.fillText(txt,0,b)})
}
function title(txt,x,y,size,f,max=880,r=0,s=1){
 if(s<=0)return
 group(x,y,s,r,()=>{label(txt,3,10,size,ink,max,ink,22);label(txt,0,0,size,f,max,ink,18)})
}
const at=(i,j=0)=>lines[i].words[j]
const kit={c,ink,paper,yellow,mint,clamp,p,smooth,pop,group,shape,oval,box,line,grad,label,title,at,lines,duration}
function render(t){
 c.save();c.lineJoin=c.lineCap='round'
 draw(kit,t)
 caption(kit,t)
 c.restore()
}
const ts=x=>new Date(Math.round(x*1000)).toISOString().slice(11,23).replace('.',',')
fs.mkdirSync('output',{recursive:true})
fs.writeFileSync('output/English.srt',lines.map(({text,words,end},i)=>
 [i+1,ts(words[0])+' --> '+ts(Math.min(lines[i+1]?.words[0]??duration,end+.16)),text,''].join('\n')).join('\n'))
async function main(){
 if(process.argv[2]==='sheet'){
  const times=process.argv[3]?.split(',').map(Number)||review
  let sheet=createCanvas(270*4,480*Math.ceil(times.length/4)),b=sheet.getContext('2d')
  for(let [i,t] of times.entries()){render(t); b.drawImage(frame,i%4*270,Math.floor(i/4)*480,270,480)}
  fs.writeFileSync('build/review.jpg',sheet.toBuffer('image/jpeg',92));return
 }
 if(process.argv[2]==='still'){
  render(+process.argv[3]);fs.writeFileSync('output/cover.png',frame.toBuffer('image/png'));return
 }
 const enc=spawn('ffmpeg',('-loglevel error -y -f rawvideo -pix_fmt rgba -s 1080x1920 -r 30 -i pipe:0 -i build/mix.wav -map 0:v -map 1:a -c:v libx264 -threads 5 -preset veryfast -crf 16 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -vf scale=out_color_matrix=bt709 -c:a aac -b:a 192k -ar 48000 -movflags +faststart output/reel.mp4').split(' '),{stdio:['pipe','inherit','inherit']})
 const once=require('events').once, done=once(enc,'close')
 for(let i=0;i<Math.round(duration*30);i++){render(i/30);if(!enc.stdin.write(frame.data()))await once(enc.stdin,'drain')}
 enc.stdin.end()
 if((await done)[0]!==0)throw Error('ffmpeg failed')
}
main().catch(e=>{console.error(e);process.exitCode=1})
