#!/usr/bin/env node
// Keep previews and animation builds on the same renderer. Check the final export
// against the timeline and turn selected story marks into YouTube chapters.
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { load } = require('../../engine/toon/load');
const { FPS } = require('../../engine/toon/core');

const args = process.argv.slice(2);
const number = args.find(s => /^\d+$/.test(s)) || '1';
const id = 'ep' + number.padStart(3, '0');
const folder = path.join(__dirname, 'episodes', id);
const file = path.join(folder, 'episode.js');
const output = path.join(folder, 'output');
const preview = args.some(s => /^--(marks|sheet|strip|at|draft|from|to|thumb|audio)(=|$)/.test(s));
const check = args.includes('--check');
const build = path.resolve(__dirname,'../../engine/toon/build.js');
function run(command, argv, capture=false) {
  const proc=spawnSync(command,argv,{stdio:capture?'pipe':'inherit',encoding:'utf8'});
  if(proc.error) throw proc.error;
  if(proc.status!==0) throw new Error(proc.stderr || command+' exited with '+proc.status);
  return proc.stdout;
}
function chapters(E,ep) {
  const labels=new Set(ep.chapters || []);
  const marks=E.marks.filter(m=>labels.has(m.label));
  if(!marks.length) return;
  const stamp=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
  const list=marks.map(({t,label})=>stamp(t)+' '+label).join('\n');
  const name=path.join(output,'youtube.md');
  const old=fs.readFileSync(name,'utf8');
  const next=old.replace(/(## Description\n```\n[\s\S]*?)(?:\n\nChapters\n[^#]*?)?(\n\n#[^\n]+\n```)/,
    (_,desc,tags)=>desc+'\n\nChapters\n'+list+tags);
  if(next!==old) fs.writeFileSync(name,next);
}
function verify(E,ep) {
  const name=id+'-'+ep.title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')+'.mp4';
  const video=path.join(output,name);
  const info=JSON.parse(run('ffprobe',['-v','error','-show_streams','-of','json',video],true));
  const v=info.streams.find(s=>s.codec_type==='video'), a=info.streams.find(s=>s.codec_type==='audio');
  const frames=Math.ceil(E.total*FPS);
  if(!v || v.width!==1920 || v.height!==1080 || v.codec_name!=='h264') throw new Error('Expected a 1080p H.264 video.');
  if(!a || a.channels!==2 || a.codec_name!=='aac' || +a.sample_rate!==48000) throw new Error('Expected a 48 kHz stereo AAC track.');
  if(+v.nb_frames!==frames || !(Math.abs(v.duration-E.total)<=1/FPS) || !(Math.abs(a.duration-v.duration)<.06)) {
    throw new Error('Check render timing. Expected '+frames+' frames at '+FPS+' fps. Found '+v.nb_frames+' frames, video '+v.duration+' s, audio '+a.duration+' s.');
  }
  const thumb=fs.readFileSync(path.join(output,id+'-thumbnail.png'));
  if(thumb.readUInt32BE(16)!==1280 || thumb.readUInt32BE(20)!==720) throw new Error('Check thumbnail size.');
  console.log('Verified '+name+' · '+frames+' frames · 1080p at '+FPS+' fps · '+a.duration+' s of stereo audio · 1280×720 thumbnail');
  if(E.total<300 || E.total>600) console.warn('Outside the usual 5 to 10 minute runtime for this series.');
}
try {
  if(!fs.existsSync(file)) throw new Error('Write '+file+' first. See series/miso-and-fizz/SERIES.md.');
  if(!check) run(process.execPath,[build,number,'--series=miso-and-fizz',...args.filter(s=>s.startsWith('--')&&!s.startsWith('--series'))]);
  if(check || !preview || args.includes('--thumb')) {
    const {E,ep}=load(file);
    if(check || !preview) verify(E,ep);
    chapters(E,ep);
  }
} catch(err) {
  console.error(err.message);
  process.exitCode=1;
}
