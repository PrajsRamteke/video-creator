// Pack the shared SVG stage into the editable, frame-seekable HyperFrames composition.
const fs=require('node:fs'), path=require('node:path');
const project=path.dirname(__dirname);
const bundle=['cast.cjs','art-direction.cjs','world.cjs','sets.cjs','cues.cjs','lettering.cjs','scenes.cjs'].map(n=>fs.readFileSync(path.join(__dirname,n),'utf8')).join('\n');
const html=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Hipi and the Little Whys · Sample reel</title>
<script src="source/gsap.min.js"></script><style>*{box-sizing:border-box}html,body,#root,#stage,#picture{width:100%;height:100%;margin:0;overflow:hidden}body{background:#373651}#picture svg{display:block;width:100%;height:100%}</style></head>
<body><div id="root" data-composition-id="hipi-samples" data-start="0" data-duration="54" data-width="1920" data-height="1080"><div id="stage" class="clip" data-start="0" data-duration="54" data-track-index="0"><div id="picture"></div></div>
<audio id="picnic-mix" src="source/biscuit.wav" data-start="0" data-duration="26" data-track-index="1"></audio><audio id="moon-mix" src="source/moon.wav" data-start="26" data-duration="28" data-track-index="1"></audio></div><script>
${bundle}
const playhead={seconds:0}, picture=document.getElementById('picture');
function redraw(){const t=playhead.seconds;picture.innerHTML=Show.frame(t<26?0:1,t<26?t:t-26);}
redraw();
const tl=gsap.timeline({paused:true}).to(playhead,{seconds:54,duration:54,ease:"none",onUpdate:redraw});
window.__timelines=window.__timelines||{};window.__timelines["hipi-samples"]=tl;
</script></body></html>`;
fs.writeFileSync(path.join(project,'index.html'),html);
