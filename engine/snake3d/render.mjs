import {launch} from 'puppeteer-core'
import {spawn,execFileSync} from 'node:child_process'
import {once} from 'node:events'
import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import http from 'node:http'
import {createCanvas,loadImage} from '@napi-rs/canvas'
const root=path.dirname(fileURLToPath(import.meta.url))
const [dir,...args]=process.argv.slice(2)
if(!dir) throw Error('Pass a reel directory, optionally --sheet, --draft, or --at=seconds')
const reel=path.resolve(dir), out=reel+'/output', scratch=reel+'/build'
for(const d of [scratch,out]) fs.mkdirSync(d,{recursive:true})
const config=JSON.parse(fs.readFileSync(reel+'/reel.json')), source=path.join(reel,config.source)
const {fps,cut}=config
const check=JSON.parse(execFileSync('ffprobe',['-v','error','-show_streams','-of','json',source])).streams
const video=check.find(s=>s.codec_type==='video'), [num,den]=video.r_frame_rate.split('/').map(Number)
if(num/den!==fps || cut>+video.nb_frames || !Number.isInteger(cut)) throw Error('Check fps and live cut (zero-based frame number)')
const opt=k=>args.find(x=>x.startsWith('--'+k+'='))?.split('=')[1]
const sheet=args.includes('--sheet')||opt('sheet'), draft=args.includes('--draft'), still=opt('at')
const width=+(opt('width')||(sheet?432:draft?540:1080)), height=width*16/9
const samples=execFileSync('ffmpeg',['-v','error','-i',source,'-ac','1','-ar','16000','-f','f32le','-'],{maxBuffer:32000000})
const pcm=new Float32Array(samples.buffer,samples.byteOffset,samples.length/4)
const rms=Array.from({length:cut+2},(_,i)=>{
 let s=0,n=0
 for(let k=Math.floor(i*16000/fps)-200;k<Math.floor(i*16000/fps)+510;k++){s+=(pcm[k]||0)**2;n++}
 return Math.sqrt(s/n)
})
// Normalise dialogue independently so even quiet lines drive the jaw.
const speech=config.dialogue.map(([who,a,b])=>{
 const peaks=rms.slice(Math.floor(a*fps),Math.ceil(b*fps)).sort((a,b)=>a-b)
 const high=peaks[Math.floor(peaks.length*.9)]||1
 const values=rms.map(x=>Math.pow(Math.min(1,Math.max(0,x/high-.06)),.72))
 return {who,a,b,values:values.map((x,i)=>.64*x+.18*((values[i-1]||0)+(values[i+1]||0)))}
})
if(args.includes('--viewer')){
 const {viewer}=await import('./viewer.mjs')
 await viewer({root,reel,source,out,config,speech})
 process.exit(0)
}
const server=http.createServer((req,res)=>{
 const url=req.url.split('?')[0]
 if(url==='/')return res.end('<!doctype html><link rel="icon" href="data:,"><style>body{margin:0}</style><script type="importmap">{"imports":{"three":"/node_modules/three/build/three.module.js","three/addons/":"/node_modules/three/examples/jsm/"}}</script>')
  const file=url==='/cast.js'&&config.rig==='stick'?root+'/stick.js':url==='/home.js'&&config.set==='beach'?root+'/beach.js':url==='/film.js'?reel+'/film.js':path.resolve(root,'.'+url)
 if((!file.startsWith(root+'/')&&file!==reel+'/film.js')||!file.endsWith('.js')||!fs.existsSync(file)){res.writeHead(404);return res.end()}
 res.setHeader('Content-Type','application/javascript')
 fs.createReadStream(file).pipe(res)
})
server.listen(0,'127.0.0.1')
await once(server,'listening')
let browser,enc
try{
 browser=await launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-gpu','--enable-unsafe-swiftshader','--disable-background-timer-throttling']})
 const page=await browser.newPage()
 page.on('console',m=>console.log(m.text()))
 page.on('pageerror',e=>console.error(e))
 await page.goto('http://127.0.0.1:'+server.address().port+'/')
 await page.evaluate(async data=>{window.draw=await (await import('/stage.js')).stage(data)}, {width,height,config,speech})
 const frame=async t=>Buffer.from(await page.evaluate(t=>window.draw(t),t),'base64')
 if(sheet){
  const times=opt('sheet')?.split(',').map(Number)||config.review, cols=Math.min(4,times.length)
  const w=324,h=w*16/9,board=createCanvas(w*cols,h*Math.ceil(times.length/cols)),ctx=board.getContext('2d')
  for(const [i,t] of times.entries())ctx.drawImage(await loadImage(await frame(t)),i%cols*w,Math.floor(i/cols)*h,w,h)
  fs.writeFileSync(scratch+'/sheet.jpg',board.toBuffer('image/jpeg',95))
 }else if(still!==undefined){
  fs.writeFileSync(scratch+'/frame-'+still+'.jpg',await frame(+still))
 }else{
  const range=opt('clip')?.split(',').map(t=>Math.round(+t*fps))
  const [startFrame,endFrame]=range||[0,cut]
  if(!(startFrame>=0&&startFrame<endFrame&&endFrame<=cut))throw Error('Clip must be inside the animated section')
  const target=range?'test.mp4':draft?'draft.mp4':'reel.mp4'
  const tail=!range&&cut<+video.nb_frames
  const graph='[0:v]scale=out_color_matrix=bt709:out_range=tv,format=yuv420p,setsar=1,setpts=PTS-STARTPTS[cg]'+(tail?
    ';[1:v]trim=start_frame='+cut+',setpts=PTS-STARTPTS,scale='+width+':'+height+':flags=lanczos,setsar=1,format=yuv420p[real];[cg][real]concat=n=2:v=1:a=0[final]':'')
  enc=spawn('ffmpeg',['-y','-v','error','-framerate',String(fps),'-f','image2pipe','-c:v','mjpeg','-i','-','-i',source,'-filter_complex',graph,'-map',tail?'[final]':'[cg]','-map','1:a:0',...(range?['-af','atrim=start='+startFrame/fps+':end='+endFrame/fps+',asetpts=PTS-STARTPTS','-c:a','aac','-b:a','160k']:['-c:a','copy']),'-r',String(fps),'-c:v','libx264','-pix_fmt','yuv420p','-preset','fast','-crf',draft?'19':'15','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-movflags','+faststart',scratch+'/'+target],{stdio:['pipe','inherit','inherit']})
  const done=once(enc,'close'), start=Date.now()
  for(let i=startFrame;i<endFrame;i++){
   const buf=await frame(i/fps)
   if(!enc.stdin.write(buf))await once(enc.stdin,'drain')
   if(i%30===0)console.log(i+'/'+endFrame,((Date.now()-start)/1000).toFixed(1)+'s')
  }
  enc.stdin.end()
  if((await done)[0])throw Error('Encoding failed')
  fs.renameSync(scratch+'/'+target,out+'/'+target)
  console.log(out+'/'+target)
 }
}finally{
 if(enc && !enc.stdin.writableEnded)enc.stdin.end()
 server.close();server.closeAllConnections()
 await browser?.close()
}
// No pending work after the browser and encoder have closed.
process.exit(0)

