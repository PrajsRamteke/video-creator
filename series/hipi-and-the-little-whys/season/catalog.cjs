const fs=require('node:fs');
const path=require('node:path');
const {execFileSync}=require('node:child_process');
const entries=Array.from({length:10},(_,i)=>{
 const id=String(i+1).padStart(2,'0'),ep=require('./episodes/'+id+'.cjs');
 const episode=id+'-'+ep.slug;
 const folder='../output/season-1/ep'+id;
 const location=fs.existsSync(path.join(__dirname,folder,'output.mp4'))?folder:null;
 const url=location?location+'/output.mp4':'films/'+episode+'.mp4';
 const info=JSON.parse(execFileSync('ffprobe',['-v','error','-show_entries','format=duration','-of','json',path.join(__dirname,url)]));
 const sec=Math.round(Number(info.format.duration));
 return {id,title:ep.title,summary:ep.logline,url,poster:location?location+'/poster.jpg':'films/'+id+'-poster.jpg',seconds:Number(info.format.duration),runtime:Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')};
});
const escape=x=>x.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const rows=entries.map((ep,i)=>`<li><a class="item" href="${ep.url}" data-index="${i}" ${i===0?'aria-current="true"':''}><span class="number">${ep.id}</span><span>${escape(ep.title)}</span><time>${ep.runtime}</time></a></li>`).join('');
const first=entries[0];
const html=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Hipi and the Little Whys · Season 1</title><style>
@font-face{font-family:Lilita;src:url('../../../assets/fonts/LilitaOne-Regular.ttf') format('truetype');font-display:swap}
*{box-sizing:border-box}body{background:#fff8e9;color:#3d304a;margin:0;font:17px/1.5 system-ui,sans-serif}main{max-width:1550px;margin:auto;padding:clamp(22px,4vw,64px)}header{display:flex;gap:14px;justify-content:space-between;align-items:baseline;border-bottom:2px solid #e6d8bd;margin-bottom:28px;padding-bottom:18px}h1,h2{font-family:Lilita,system-ui,sans-serif;font-weight:normal;line-height:1.12;margin:0}h1{font-size:clamp(33px,4.4vw,72px)}header span{white-space:nowrap;color:#6c576f;font-weight:650}.layout{display:grid;grid-template-columns:minmax(0,1.9fr) minmax(280px,1fr);gap:clamp(20px,3vw,44px)}video{display:block;width:100%;aspect-ratio:16/9;background:#39304c;border-radius:12px}h2{font-size:clamp(25px,3vw,43px);margin:22px 0 8px}p{max-width:63ch;margin:0 0 14px}#open{color:#64466e;font-weight:650}ol{list-style:none;margin:0;padding:0;border-top:1px solid #e4d5bb}.item{padding:13px 10px;display:grid;grid-template-columns:27px 1fr auto;align-items:center;gap:10px;text-decoration:none;color:inherit;border-bottom:1px solid #e4d5bb;font-weight:650}.item[aria-current]{background:#f3e7f6;box-shadow:inset 4px 0 #7f598d}.item:focus-visible,.item:hover{background:#f5ecda}.number,time{font:14px ui-monospace,monospace;color:#725f70}@media(max-width:880px){.layout{grid-template-columns:1fr}main{padding:20px}header{margin-bottom:18px}.item{padding:12px}}
</style></head><body><main><header><h1>Hipi and the Little Whys</h1><span>Season 1</span></header><div class="layout"><section><video id="player" controls playsinline preload="metadata" poster="${first.poster}" src="${first.url}"></video><h2 id="title">${escape(first.title)}</h2><p id="summary">${escape(first.summary)}</p><a id="open" href="${first.url}">Open MP4</a></section><nav aria-label="Season one episodes"><ol>${rows}</ol></nav></div></main><script>
const episodes=${JSON.stringify(entries).replaceAll('<','\\u003c')},player=document.getElementById('player'),links=[...document.querySelectorAll('.item')];
function select(index,play){const ep=episodes[index];if(!ep)return;player.poster=ep.poster;player.src=ep.url;document.getElementById('title').textContent=ep.title;document.getElementById('summary').textContent=ep.summary;document.getElementById('open').href=ep.url;links.forEach((link,i)=>{if(i===index)link.setAttribute('aria-current','true');else link.removeAttribute('aria-current');});if(play)player.play().catch(()=>{});}
links.forEach((link,i)=>link.addEventListener('click',event=>{if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;event.preventDefault();location.hash='ep'+episodes[i].id;select(i,true);}));
const initial=episodes.findIndex(ep=>location.hash==='#ep'+ep.id);if(initial>0)select(initial,false);
</script></body></html>`;
fs.writeFileSync(path.join(__dirname,'index.html'),html);
console.log(entries.map(e=>e.id+' '+e.runtime+' '+e.title).join('\n'));
console.log('Total runtime: '+Math.round(entries.reduce((t,e)=>t+e.seconds,0))+' seconds');
