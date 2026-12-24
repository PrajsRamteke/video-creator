import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {createRequire} from 'node:module'
import http from 'node:http'
import {spawn,execFileSync} from 'node:child_process'
import {once} from 'node:events'
import {createHash} from 'node:crypto'
const dir=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..')
process.chdir(dir)
const deps=fs.existsSync('node_modules/three')?dir:path.resolve('../../../../../../engine/snake3d')
const require=createRequire(deps+'/package.json')
const {launch}=require('puppeteer-core')
const args=process.argv.slice(2)
const opt=(key,def)=>args.find(v=>v.startsWith('--'+key+'='))?.split('=')[1]??def
const flag=key=>args.includes('--'+key)
const width=Number(opt('width',flag('draft')?960:1920)),height=width*9/16
const timeline=JSON.parse(fs.readFileSync('timeline.json'))
const lips=fs.existsSync('build/lips.json')?JSON.parse(fs.readFileSync('build/lips.json','utf8')):[]
if(!flag('probe') && lips.length!==105)throw Error('Expected 105 voice cues. Run src/sound/assemble.py first.')
for(const d of ['build','output','build/frames','build/chunks']) fs.mkdirSync(d,{recursive:true})
const app=http.createServer((req,res)=>{
  let u=req.url.split('?')[0]
  if(u==='/favicon.ico'){res.writeHead(204);res.end();return}
  if(u==='/')return res.end('<!doctype html><meta charset="utf-8"><script type="importmap">{"imports":{"three":"/lib/build/three.module.js","three/addons/":"/lib/examples/jsm/"}}</script>')
  let lib=u.startsWith('/lib/'),base=lib?deps+'/node_modules/three':dir+'/src'
  let p=path.resolve(base,'.'+(lib?u.slice(4):u))
  if(!p.startsWith(base+'/')||!p.endsWith('.js')||!fs.existsSync(p)){res.writeHead(404);res.end();return}
  res.setHeader('Content-Type','text/javascript');fs.createReadStream(p).pipe(res)
})
app.listen(0,'127.0.0.1')
await once(app,'listening')
let browser
try{
browser=await launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,protocolTimeout:240000,args:['--enable-gpu','--disable-background-timer-throttling','--disable-backgrounding-occluded-windows','--disable-renderer-backgrounding',...(flag('metal')?['--use-angle=metal']:[]),...(flag('software')?['--enable-unsafe-swiftshader','--use-angle=swiftshader']:[])]})
let page=await browser.newPage()
page.on('pageerror',e=>console.error(e.stack))
page.on('console',m=>{if(m.type()!=='debug')console.log(m.text().slice(0,1600))})
await page.goto('http://127.0.0.1:'+app.address().port+'/')
let info=await page.evaluate(async()=>{
let gl=document.createElement('canvas').getContext('webgl2')
if(!gl)throw Error('No WebGL 2')
let ext=gl.getExtension('WEBGL_debug_renderer_info')
return [gl.getParameter(ext?.UNMASKED_RENDERER_WEBGL??gl.RENDERER),(await import('three')).REVISION]
})
console.log('GPU and Three',info)
fs.writeFileSync('build/backend.json',JSON.stringify(info))
if(!flag('probe')) {
const start=Date.now()
await page.evaluate(async(data)=>{window.film=await (await import('/stage.js')).makeFilm(data)}, {width,height,timeline,lips})
console.log('Scene ready',Date.now()-start,'ms,',width,height,lips.length,'voice cues')
async function frame(i,still=false){
 let s=await page.evaluate(([i,png])=>window.film.frame(i,png),[i,still])
 return Buffer.from(s,'base64')
}
if(opt('stills')){
 for(let i of opt('stills').split(',').map(Number)){let p='build/frames/f'+i+'.png';fs.writeFileSync(p,await frame(i,true));console.log(p,Date.now()-start)}
 console.log(await page.evaluate(()=>window.film.stats()))
} else {
 const draft=flag('draft'), tag=opt('tag',draft?'draft':'main')
 const subsample=Number(opt('step','1'))
 const cuts=(opt('range')?[opt('range').split(',').map(Number)]:Array.from({length:30},(_,j)=>[j*360,(j+1)*360]))
 if(opt('only')){const ids=opt('only').split(',').map(Number);cuts.splice(0,cuts.length,...ids.map(j=>[360*j,360*j+360]))}
 if(opt('sections')){let [a,b]=opt('sections').split(',').map(Number);cuts.splice(b);cuts.splice(0,a)}
 const hash=createHash('sha256')
 for(const f of [...fs.readdirSync('src').filter(x=>x.endsWith('.js')).sort().map(x=>'src/'+x),'timeline.json',...(lips.length?['build/lips.json']:[])])hash.update(fs.readFileSync(f))
 const revision=hash.update(JSON.stringify([width,subsample,draft,info])).digest('hex')
 const list=[]
 for(const [a,b] of cuts){
  const base='build/chunks/'+tag+'-'+a+'-'+b, target=base+'.mp4',temp=base+'.part.mp4', count=Math.ceil((b-a)/subsample)
  if(!(a>=0&&b<=10800&&b>a))throw Error('bad range')
  list.push("file '"+path.basename(target)+"'")
  if(flag('resume')&&fs.existsSync(target)&&fs.existsSync(base+'.sha')&&fs.readFileSync(base+'.sha','utf8')===revision)continue
  const space=fs.statfsSync('.')
  if(space.bavail*space.bsize<15*2**30)throw Error('Storage headroom fell below 15 GiB')
  const t0=Date.now()
  const enc=spawn('ffmpeg',['-loglevel','error','-y','-f','image2pipe','-framerate',String(30/subsample),'-vcodec','mjpeg','-i','pipe:0','-vf','scale=in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p,setsar=1','-c:v','libx264','-preset',draft?'ultrafast':'veryfast','-crf',draft?'19':'15','-threads','5','-colorspace','bt709','-color_trc','bt709','-color_primaries','bt709','-movflags','+faststart',temp],{stdio:['pipe','ignore','inherit']})
  const done=once(enc,'close')
  for(let i=a;i<b;i+=subsample) {
    const f=await frame(i)
    if(!enc.stdin.write(f))await once(enc.stdin,'drain')
    if(i===a+subsample*15)console.log('first 16 frames',Date.now()-t0,'ms',await page.evaluate(()=>window.film.stats()))
  }
  enc.stdin.end()
  if((await done)[0]!==0)throw Error('encoder failed')
  const actual=parseInt(execFileSync('ffprobe',['-v','error','-select_streams','v:0','-show_entries','stream=nb_frames','-of','csv=p=0',temp]).toString(),10)
  if(actual!==count)throw Error('frame count '+actual+' vs '+count)
  fs.renameSync(temp,target);fs.writeFileSync(base+'.sha',revision)
  const perf={target,count,ms:Date.now()-t0,bytes:fs.statSync(target).size}
  fs.appendFileSync('build/speed.jsonl',JSON.stringify(perf)+'\n'); console.log(JSON.stringify(perf))
 }
 if(!opt('range')&&!opt('sections')&&!opt('only')){
   const listFile='build/chunks/'+tag+'.txt'
   fs.writeFileSync(listFile,list.join('\n')+'\n')
   execFileSync('ffmpeg',['-y','-v','error','-f','concat','-safe','0','-i',listFile,'-c','copy','build/'+tag+'.mp4'])
 }
}
}
}finally{await browser?.close();app.close()}
