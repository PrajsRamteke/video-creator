import fs from 'node:fs'
import {execFileSync} from 'node:child_process'
import {launch} from 'puppeteer-core'
import {pathToFileURL} from 'node:url'

// Embed authored modules and their small Three.js dependency graph in one offline file.
export async function viewer({root,reel,source,out,config,speech}){
 const dir=root+'/node_modules/three/'
 const imports={}
 function include(key,file){
  const code=fs.readFileSync(file,'utf8').replaceAll('./three.core.min.js','three-core').replace(/from '([.][/]|[/])([a-z]+\.js)'/g,"from 'studio/$2'")
  imports[key]='data:text/javascript;base64,'+Buffer.from(code).toString('base64')
 }
 include('three',dir+'build/three.module.min.js')
 include('three-core',dir+'build/three.core.min.js')
 for(const addon of ['controls/OrbitControls.js','environments/RoomEnvironment.js','geometries/RoundedBoxGeometry.js'])
  include('three/addons/'+addon,dir+'examples/jsm/'+addon)
 for(const file of ['cast','kit','face','home','stage'])include('studio/'+file+'.js',root+'/'+file+'.js')
 if(config.rig==='stick')include('studio/cast.js',root+'/stick.js')
 if(config.set==='beach')include('studio/home.js',root+'/beach.js')
 if(config.set==='village')for(const name of ['village','courtyard'])
  include('studio/'+name+'.js',root+'/'+name+'.js')
 include('studio/film.js',reel+'/film.js')
 const [begin,end]=config.preview||[0,config.cut/config.fps]
 const track=execFileSync('ffmpeg',['-v','error','-i',source,'-ss',String(begin),'-t',String(end-begin),'-ac','1','-ar','32000','-f','wav','-'],{maxBuffer:16000000})
 const html=fs.readFileSync(root+'/viewer.html','utf8')
  .replace('<!--THREE LICENSE-->','<!--'+fs.readFileSync(dir+'LICENSE','utf8')+'-->')
  .replace('__MAP__',()=>JSON.stringify({imports}))
  .replace('__SHOT__',()=>JSON.stringify({config,speech,width:540,height:960}).replaceAll('<','\\u003c'))
  .replace('__TRACK__',track.toString('base64'))
 const output=out+'/studio.html'
 fs.writeFileSync(output,html)
 const browser=await launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-gpu','--enable-unsafe-swiftshader']})
 try{
  const page=await browser.newPage()
  page.on('pageerror',e=>console.error(e.message.slice(0,200)))
  await page.setViewport({width:1050,height:810})
  await page.goto(pathToFileURL(output).href)
  await page.waitForSelector('body.ready',{timeout:20000})
  if(config.set==='village'){
   for(const name of ['mummy','girl','bihari'])await page.click('[data-view="'+name+'"]')
  }else await page.click('[data-view="dad"]')
  await page.mouse.move(280,378);await page.mouse.down();await page.mouse.move(316,386,{steps:3});await page.mouse.up()
  await page.click('#save')
  console.log('Viewer camera',await page.$eval('textarea',el=>el.value))
  await page.click('[data-view="shot"]')
  await page.screenshot({path:reel+'/build/studio.png'})
 }finally{await browser.close()}
}
