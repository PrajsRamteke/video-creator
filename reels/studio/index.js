// Usage: node reels/studio new giant-ants female | node reels/studio preview 003-giant-ants
const fs = require('node:fs')
const path = require('node:path')
const crypto = require('node:crypto')
const {execFileSync} = require('node:child_process')
const root = path.dirname(__dirname)
const py = path.resolve(root,'../series/hipi-and-the-little-whys/season/season3/work/env/bin/python')
const voices = {
  female: ['af_heart','af_bella',.28],
  male: ['am_michael','am_fenrir',.26],
  bright: ['af_bella','af_heart',.25],
  playful: ['am_puck','am_fenrir',.22]
}
const choices = {
  move: 'hold push reveal track snap',
  fx: 'none ping drop whoosh thud sparkle',
  set: 'day sunset space lab'
}
function check(ok,msg){if(!ok)throw Error(msg)}
function run(bin,...args){execFileSync(bin,args,{stdio:'inherit'})}
const json = file => JSON.parse(fs.readFileSync(file))
const write = (file,data) => fs.writeFileSync(file,JSON.stringify(data,null,2)+'\n')
function compile(r){
  check(Object.hasOwn(voices,r.host),'Choose '+Object.keys(voices).join(', '))
  check(r.title && Array.isArray(r.beats) && r.beats.length,'Add title and beats to reel.js')
  const lines=r.beats.map((b,i)=>{
    const fail=msg=>'Beat '+i+' — '+msg
    const rows=b.say.split('|').map(v=>v.trim())
    check(rows.length<=3 && rows.every(x=>x && x.length<=20),fail('Use 1–3 caption rows, 1–20 characters each'))
    const text=rows.join(' ').replace(/\s+/g,' ')
    const n=text.split(' ').length
    for(const [key,options] of Object.entries(choices)){
      if(b[key]!=null)check(options.split(' ').includes(b[key]),fail(key+' must be '+options))
    }
    const focus=b.word??n-1
    check(Number.isInteger(focus)&&focus>=0&&focus<n,fail('word index outside 0..'+(n-1)))
    const speed=b.speed??.91, pause=b.pause??(i===0?.05:.3)
    check(Number.isFinite(speed)&&speed>0&&Number.isFinite(pause)&&pause>=0,fail('Invalid speed or pause'))
    return [text,speed,pause]
  })
  const tail=r.tail??.56
  check(Number.isFinite(tail)&&tail>=0,'Invalid tail')
  return {title:r.title,voice:voices[r.host],lines,tail}
}
function digest(parts){const h=crypto.createHash('sha256'); for(const s of parts)h.update(s);return h.digest('hex')}
function stamp(){return digest(['reel.js','story.json','build/cues.json','build/mix.wav','film.js','score.py',
  '../studio/stage.js','../studio/score.py','../render.js'].map(f=>fs.readFileSync(f)))}
function voice(story){
  const key=digest([JSON.stringify(story),fs.readFileSync('../voice.py')])
  write('story.json',story)
  if(!fs.existsSync('build/voice.wav')||!fs.existsSync('build/cues.json')||
    !fs.existsSync('build/voice.key')||fs.readFileSync('build/voice.key','utf8')!==key){
    run(py,'../voice.py')
    fs.writeFileSync('build/voice.key',key)
  }
  return json('build/cues.json')
}
function main([cmd,name,host='female']){
  if(cmd==='new'){
    check(/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(name||''),'Use a lowercase slug without a number prefix')
    check(Object.hasOwn(voices,host),'Unknown host')
    const next=1+Math.max(0,...fs.readdirSync(root).filter(n=>/^\d{3,}-/.test(n)).map(n=>Number(n.split('-')[0])))
    const dir=String(next).padStart(3,'0')+'-'+name
    fs.mkdirSync(path.join(root,dir))
    process.chdir(path.join(root,dir))
    fs.mkdirSync('build')
    fs.writeFileSync('reel.js',fs.readFileSync(path.join(__dirname,'starter.js'),'utf8').replace("host: 'female'", "host: '"+host+"'"))
    fs.writeFileSync('film.js',"module.exports = require('../studio/stage')(require('./reel'))\n")
    fs.writeFileSync('score.py',"import runpy\nrunpy.run_path('../studio/score.py')\n")
    console.log('Edit reels/'+dir+'/reel.js')
    return
  }
  check(['audition','voice','preview','final'].includes(cmd)&&/^\d{3,}-[a-z0-9-]+$/.test(name||''),'Use new SLUG HOST or audition|voice|preview|final NNN-slug')
  process.chdir(path.join(root,name))
  check(fs.existsSync('reel.js'),'Legacy reel. Use sh reels/build.sh instead.')
  const r=require(path.resolve('reel.js'))
  const story=compile(r)
  if(cmd==='audition'){
    for(const v of [r.host,host==='female'&&r.host==='female'?'male':host].filter((v,i,a)=>a.indexOf(v)===i)){
      check(Object.hasOwn(voices,v),'Unknown comparison voice')
      const dir=path.resolve('build','audition-'+v)
      fs.mkdirSync(dir,{recursive:true})
      write(path.join(dir,'story.json'),{...story,voice:voices[v],lines:[story.lines[0],story.lines.at(-1)]})
      execFileSync(py,[path.join(root,'voice.py')],{cwd:dir,stdio:'inherit'})
      fs.copyFileSync(path.join(dir,'build/voice.wav'),'build/'+v+'.wav')
      console.log('Listen to build/'+v+'.wav')
    }
    return
  }
  if(cmd==='final'){
    check(fs.existsSync('build/review.key')&&fs.readFileSync('build/review.key','utf8')===stamp(),'Run preview after changes before final')
    run('sh','../build.sh',name,'final')
    return
  }
  const cue=voice(story)
  console.table(cue.lines.map(({words,text,end},i)=>({i,start:words[0],accent:words[r.beats[i].word??words.length-1],end,text})))
  console.log(cue.duration+' seconds')
  if(cmd==='voice')return
  check(cue.duration>=15&&cue.duration<=20,'Adjust copy and pauses for 15–20 seconds')
  check(typeof r.art==='function','Add the art function')
  const cover=r.cover??cue.lines[0].end
  check(Number.isFinite(cover)&&cover>=0&&cover<cue.duration,'Cover time outside reel')
  write('story.json',{...story,cover})
  write('build/score.json',r.beats.map((b,i)=>({time:cue.lines[i].words[b.word??cue.lines[i].words.length-1],fx:b.fx??'none'})))
  run(py,'score.py')
  run('sh','../mix.sh')
  run(process.execPath,'../render.js','sheet')
  fs.writeFileSync('build/review.key',stamp())
  console.log('Inspect build/review.jpg and listen to build/mix.wav before final')
}
try { main(process.argv.slice(2)) } catch(e){console.error(e.message);process.exitCode=1}
