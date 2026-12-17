// Usage: node series/short-tales/captions.cjs series/short-tales/episodes/ep001
const {createCanvas,GlobalFonts}=require('@napi-rs/canvas')
const fs=require('node:fs'),{spawn}=require('node:child_process'),{once}=require('node:events'),path=require('node:path')
const root=process.argv[2],cfg=JSON.parse(fs.readFileSync(root+'/reel.json')),cues=JSON.parse(fs.readFileSync(root+'/captions.json'))
GlobalFonts.registerFromPath(path.resolve(__dirname,'../../assets/fonts/LilitaOne-Regular.ttf'),'Lilita')
const canvas=createCanvas(1080,206),ctx=canvas.getContext('2d')
const stamp=t=>new Date(Math.round(t*1000)).toISOString().slice(11,23).replace('.',',')
fs.writeFileSync(root+'/output/hinglish.srt',cues.map(([a,b,line],i)=>(i+1)+'\n'+stamp(a)+' --> '+stamp(b)+'\n'+line.replaceAll('*','')+'\n').join('\n'))
function render(t){
 ctx.clearRect(0,0,1080,206)
 const row=cues.find(([a,b])=>t>=a&&t<b)
 if(row){
  const [a,b,txt]=row,parts=txt.split('*')
  let size=78,w
  const measure=()=>parts.map(s=>ctx.measureText(s).width)
  do{ctx.font=size+'px Lilita';w=measure().reduce((x,y)=>x+y);size--}while(w>872)
  const age=t-a,ramp=Math.min(1,age/.108),scale=.934+.066*(1-(1-ramp)**3)+.021*Math.sin(ramp*Math.PI)
  ctx.save();ctx.translate(532,128+13*(1-ramp)**2);ctx.scale(scale,scale)
  ctx.lineJoin='round';ctx.lineCap='round'
  for(let k=0;k<3;k++){
   let x=-w/2
   parts.forEach((s,i)=>{
    if(k===0){
     ctx.shadowBlur=14;ctx.shadowColor='rgba(19,10,37,.52)';ctx.shadowOffsetY=6
     ctx.strokeStyle='#171229';ctx.lineWidth=15;ctx.strokeText(s,x,3)
    }else if(k===1){
     ctx.shadowColor='transparent';ctx.lineWidth=12;ctx.strokeStyle='#211b34';ctx.strokeText(s,x,0)
    }else{
     ctx.fillStyle=i%2?'#ffde54':'#fffdf5';ctx.fillText(s,x,0)
    }
    x+=ctx.measureText(s).width
   })
  }
  ctx.restore()
 }
 return canvas.data()
}
async function main(){
 const id=String(Number(path.basename(root).replace(/^ep/,''))).padStart(2,'0')
 const mark=cfg.watermark
 const inputs=[],graph=['[0:v][1:v]overlay=x=0:y=1392:format=yuv420']
 if(mark){
  const badge=createCanvas(388,88),c=badge.getContext('2d')
  c.font='37px Lilita';c.textAlign='center';c.lineJoin='round'
  c.shadowBlur=5;c.shadowColor='#10081999';c.shadowOffsetY=3
  c.lineWidth=5;c.strokeStyle='#211839ce';c.strokeText(mark,194,55,360)
  c.shadowColor='transparent';c.fillStyle='#fffffff2';c.fillText(mark,194,55,360)
  const png=path.join(root,'build','handle.png')
  fs.writeFileSync(png,badge.toBuffer('image/png'));inputs.push('-i',png)
  // Compare between frames so timestamp rounding cannot delay the switch.
  const halfway=(Math.ceil(cfg.cut/2)-.5)/cfg.fps
  graph.push("[sub];[sub][2:v]overlay=x=4:y='if(lt(t,"+halfway+"),H-h-98,50)':format=yuv420")
 }
 graph.push('[v]')
 const file=root+'/build/captioned.mp4'
 const enc=spawn('ffmpeg',['-y','-v','error','-i',root+'/output/reel.mp4','-f','rawvideo','-pixel_format','rgba','-video_size','1080x206','-framerate',String(cfg.fps),'-i','-',...inputs,'-filter_complex',graph.join(''),'-map','[v]','-map','0:a:0','-c:v','libx264','-crf','15','-preset','fast','-pix_fmt','yuv420p','-c:a','copy','-movflags','+faststart',file],{stdio:['pipe','inherit','inherit']})
 const done=once(enc,'close')
 for(let i=0;i<cfg.cut;i++){
  const rgba=Buffer.from(render(i/cfg.fps))
  if(!enc.stdin.write(rgba))await once(enc.stdin,'drain')
 }
 enc.stdin.end()
 if((await done)[0]!==0)throw Error('Caption render failed')
 fs.renameSync(file,root+'/output/short-tales-'+id+'.mp4')
}
main()
