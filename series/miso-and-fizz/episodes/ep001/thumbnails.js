// Alternate key art for The Runaway Donut. Run with node thumbnails.js from this folder.
// Each cover stages a moment from the story using the show's actual rigs and set pieces.
const path = require('node:path');
const fs = require('node:fs');
const {Stage} = require('../../../../engine/toon/stage');
const T = require('../../../../engine/toon/api');
const E = new Stage();
const {donut,soap} = require('../../series').setup(E,T);
const {K,TAU,hash} = T;
const {ell,line,poly,paint,createCanvas,vgrad} = K;
const out=path.join(__dirname,'output');
fs.mkdirSync(out,{recursive:true});
const W=1920,H=1080,S=1.5, ink='#361633';
function surface() {
  const c=createCanvas(W*S,H*S).getContext('2d');
  c.scale(S,S); c.lineJoin=c.lineCap='round'; return c;
}
function at(c,x,y,angle,scale,fn) {
  c.save(); c.translate(x,y); c.rotate(angle); c.scale(scale,scale); fn(c); c.restore();
}
function cover(slug,render) {
  const c=surface(); render(c);
  const result=createCanvas(1280,720),ctx=result.getContext('2d');
  ctx.imageSmoothingEnabled=true; ctx.imageSmoothingQuality='high';
  ctx.drawImage(c.canvas,0,0,1280,720);
  const file=path.join(out,'ep001-'+slug+'.png');
  fs.writeFileSync(file,result.toBuffer('image/png'));
  previews.push(result); console.log(file);
}
const previews=[];
// Build an even cream keyline around the outside of the art without tracing interior details.
function sticker(c,draw,stroke=12,shadow=12) {
  const art=surface(); draw(art);
  const mask=surface(); mask.drawImage(art.canvas,0,0,W,H);
  mask.globalCompositeOperation='source-in'; mask.fillStyle='#fffff4'; mask.fillRect(0,0,W,H);
  c.save(); c.shadowColor='rgba(35,15,75,.42)'; c.shadowBlur=18*S; c.shadowOffsetY=(shadow+stroke)*S;
  c.drawImage(mask.canvas,0,0,W,H); c.restore();
  for (let i=0;i<24;i++){
    const a=TAU*i/24;
    c.drawImage(mask.canvas,Math.cos(a)*stroke,Math.sin(a)*stroke,W,H);
  }
  c.drawImage(art.canvas,0,0,W,H);
}
// Position by head centre so that the eye line stays fixed as poses change.
function actor(c,rig,x,y,scale,rot,face,o={}) {
  const P={t:1.3,seed:2,blink:0,armL:12,armR:12,walk:0,gait:0,turn:.35,
    vx:0,vy:0,red:0,frost:0,soot:0,look:{},...o,
    F:{...K.faceOf(face),...o.expr},val:k=>o[k]||0};
  at(c,x,y,rot,scale,q=>{
    q.scale(o.dir||1,1); q.translate(0,rig==='miso'?312:159);
    T.RIG[rig](P).draw(q);
  });
}
function prop(c,kind,x,y,s,a=0,opts={}) {
  at(c,x,y,a,s,q=>E.props[kind].draw(q,{t:.5,seed:1,vx:0,vy:0,opts:{},...opts}));
}
function radial(c,x,y,r,colors){
  const g=c.createRadialGradient(x,y,0,x,y,r);
  colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));
  c.fillStyle=g; c.fillRect(0,0,W,H);
}
function burst(c,x,y,n,col,offset=0){
  at(c,x,y,offset,1,q=>{
    for(let i=0;i<n;i++){
      q.rotate(TAU/n); const d=2300*Math.tan(TAU/n*.21);
      poly(q,[[0,0],[2300,-d],[2300,d]],col);
    }
  });
}
function dotFade(c,x,y,r,col){
  for(let i=-r;i<r;i+=28) for(let j=-r;j<r;j+=28){
    const a=9*(1-Math.hypot(i,j)/r);
    if(a>.5) ell(c,x+i+(j/28%2)*7,y+j,a,a,col);
  }
}
function sparkle(c,x,y,s){
  K.glow(c,x,y,s*1.55,'#fff7ad',.84);
  K.twinkle(c,x,y,s,'#ffffff',.12);
}
function shock(c,x,y,a,s=1){
  at(c,x,y,a,s,q=>{
    for(const [r,len] of [[-.58,81],[0,116],[.61,75]]) {
      at(q,0,0,r,1,p=>{
        p.beginPath(); p.moveTo(-4,-25); p.lineTo(-18,-len);
        p.quadraticCurveTo(0,-len-35,18,-len); p.lineTo(4,-25); p.closePath();
        paint(p,'#ffef3a',ink,8);
      });
    }
  });
}
function sugar(c,x,y,s,a,col){
  at(c,x,y,a,s,q=>{
    line(q,[[-18,3],[18,3]],'#5b163e57',22);
    line(q,[[-18,0],[18,0]],col,21);
    line(q,[[-17,-4],[1,-4]],'#ffffff9c',5);
  });
}
function confetti(c,points){
  points.forEach(([x,y,s],i)=>sugar(c,x,y,s,hash(i+7)*4.3,['#ffeb42','#ff5193','#6affca','#ffa03a','#9251ff'][i%5]));
}
function scene(c,place,time,dx=0,dy=0,scale=1,rot=0){
  const p=E.places[place], opts={time};
  const plate=surface();
  p.sky(plate,2,opts,{cx:960,cy:540});
  at(plate,960+dx,540+dy,rot,scale,q=>{
    q.translate(-960,-540);
    for(const layer of p.layers) layer.draw(q,opts);
    if(p.live) p.live(q,2,opts);
  });
  c.save(); c.filter='blur(5px)'; c.drawImage(plate.canvas,-12,-8,1944,1096); c.restore();
}
function word(c,txt,x,y,sz,angle,colors){
  at(c,x,y,angle,1,q=>{
    const g=vgrad(q,-sz*.38,sz*.35,colors);
    K.text(q,txt,0,sz*.096,sz,ink,'#fffbea',sz*.265);
    K.text(q,txt,0,sz*.067,sz,'#a32049',ink,sz*.215);
    K.text(q,txt,0,sz*.052,sz,'#ed4566','#ed4566',sz*.099);
    K.text(q,txt,0,0,sz,g,ink,sz*.132);
  });
}

// 00:49. Fizz has misjudged the size of the hole.
cover('a-stuck',c=>{
  radial(c,850,581,1260,['#fffcad','#30edf1','#0878e9','#2d279b']);
  burst(c,930,551,19,'#fdffff2e',-.1);
  dotFade(c,40,34,523,'#2d40bf50'); dotFade(c,1890,1034,408,'#2d40bf50');
  confetti(c,[[118,125,1.45],[1660,54,1.18],[1865,213,.93],[533,39,.94],[805,899,1.3],[1808,908,1.67],[182,978,1.15]]);
  const x=1326,y=540;
  sticker(c,q=>{
    at(q,x,y,.21,2.45,p=>donut(p,'#ff679d'));
  },15);
  // Let Fizz's horns and hands overlap the frosting while the belly stays inside the ring.
  at(c,x,y,-.1,1,q=>{
    ell(q,0,0,191,191,'#77283a');
    q.save(); q.beginPath();
    q.moveTo(-338,-312);q.lineTo(338,-312);q.lineTo(338,28);q.lineTo(204,28);
    q.lineTo(204,72);q.lineTo(168,72);q.arc(0,0,184,.4,Math.PI-.4);q.lineTo(-338,72);q.closePath();q.clip();
    actor(q,'fizz',0,-20,2.16,0,'oh',{turn:.06,dir:-1,armL:18,armR:18,
      expr:{lx:.52,ly:.06,mo:1.13,mw:.82,ps:.94,es:1.24,bl:.65,shine:.72,ba:.45,by:.75}});
    q.restore();
    for(const side of [-1,1]) at(q,side*166,142,.3*side,1,k=>{
      ell(k,0,11,53,39,'#168e9c',ink,10); ell(k,0,0,49,32,'#50e5c8');
      for (const i of [-1,1]) line(k,[[i*16,25],[i*16,10]],'#178795',6);
      ell(k,-13,-12,17,7,'#c7ffea',null,0,-.15);
    });
  });
  sticker(c,q=>actor(q,'miso',391,562,2.56,-.18,'shock',{turn:.42,tilt:8,armL:154,armR:154,
    expr:{ps:.88,lx:.89,ly:-.06,es:1.32,mo:1.32,mw:1,shine:.65,bl:.6}}),15);
  shock(c,788,257,.44,1.31);
  sparkle(c,970,264,59); sparkle(c,1677,758,61); sparkle(c,1801,340,30);
  sparkle(c,128,251,31);
});

// 01:24. The donut rolls out ahead of the bakers.
cover('b-chase',c=>{
  scene(c,'lane','day',-48,71,1.07,-.083);
  radial(c,893,689,1180,['#ffffca77','#fffac733','#ff973d5c']);
  for(let i=0;i<35;i++){
    const y=645+(hash(i+31)-.5)*1440, x=hash(i)*2060;
    at(c,x,y,-.13,1,q=>poly(q,[[-330,0],[82,-9*hash(8+i)],[136,0],[80,8*hash(8+i)]],'#fffadbaf'));
  }
  ell(c,1495,944,409,55,'#98402b5e',null,0,-.07);
  ell(c,441,995,320,40,'#98402b61',null,0,-.07);
  for(const [x,y,w] of [[1035,467,325],[1150,642,370],[1218,746,359],[1198,807,553],[1215,875,267]]){
    at(c,x,y,-.12,1,q=>{
      poly(q,[[-w,0],[97,-20],[97,20]],'#ed1d58');
      poly(q,[[-w*.72,0],[112,-10],[112,10]],'#fff983');
    });
  }
  for(const [x,y,r] of [[18,975,86],[130,937,84],[235,965,67],[852,943,37],[978,898,71],[1102,902,53]]){
    ell(c,x,y,r*1.23,r,'#fff9e9','#efad5c',6);
    ell(c,x-7,y-r*.16,r*.98,r*.75,'#fff');
  }
  sticker(c,q=>actor(q,'fizz',948,300,1.52,.31,'happy',{fly:1,t:1.04,turn:.59,armL:118,armR:124,
    expr:{sm:1,mo:1,mw:1.15,lx:.86,ly:.42,bl:.55,es:1.13}}),10);
  sticker(c,q=>{
    prop(q,'pin',444,1021,1.39,-.09);
    actor(q,'miso',473,584,1.22,.16,'oh',{turn:.63,armL:135,armR:111,tilt:-9,
      expr:{mo:1.28,mw:.93,es:1.21,ps:.83,lx:.94,ly:-.21,by:.7}});
  },11);
  sticker(c,q=>at(q,1472,547,.6,1.98,p=>donut(p,'#ff609e')),15);
  word(c,'RUNAWAY',437,136,156,-.085,['#fffdd5','#ffed37','#ffad22']);
  word(c,'DONUT!',424,265,165,-.085,['#fffefa','#fffbe7','#ffdfbb']);
  sparkle(c,1245,320,69); sparkle(c,1761,667,46);
  shock(c,737,638,1.19,.93);
  prop(c,'orange',782,1029,1.43,.42);
  confetti(c,[[1325,75,1.22],[1585,99,1],[1849,259,1.48],[1032,747,1.23],[1012,72,.74]]);
});

// 01:56. Someone has borrowed the donut for a shell.
cover('c-sneaky-crab',c=>{
  scene(c,'pier','sunset',140,42,1.21,.024);
  radial(c,590,499,1430,['#ffe675ea','#ffbf4b91','#fb665e33','#880d720d']);
  burst(c,558,590,15,'#fff6ae3e',.16);
  ell(c,531,1003,324,46,'#9e294746');
  for (const [x,y,r] of [[917,959,30],[865,1005,16],[808,941,50],[768,978,30]]) {
    ell(c,x,y,r*1.17,r,'#ffcd89','#fff5ce',8);
    ell(c,x-4,y-9,r,r*.82,'#fffaf0');
  }
  for(const [x,y,w] of [[856,731,205],[777,797,166],[864,682,123]]) {
    at(c,x,y,.06,1,q=>poly(q,[[0,-8],[w,0],[0,8]],'#fffbea'));
  }
  at(c,851,588,.18,1,q=>{
    for (let i=0;i<2;i++) {
      q.beginPath(); q.moveTo(6+i*41,23); q.quadraticCurveTo(65+i*37,-59,40+i*44,-184);
      paint(q,null,'#fff2b9',12-i*4);
    }
  });
  sticker(c,q=>{
    at(q,505,434,-.32,1.92,p=>donut(p,'#ff619b'));
    prop(q,'crab',508,997,2.52,-.062,{happy:1,pinch:1,lx:.98,ly:-.42,vx:270});
  },14);
  sticker(c,q=>actor(q,'fizz',1539,538,3.59,.24,'oh',{turn:.36,dir:-1,fly:1,armL:130,armR:103,tilt:-7,
    expr:{ps:.91,mo:1.17,mw:.72,bl:.63,es:1.21,lx:.82,ly:.8,ba:.32,by:.8}}),14);
  word(c,'?',1007,270,421,.19,['#ffffd3','#fff535','#ffa122']);
  sparkle(c,248,239,58); sparkle(c,734,605,43); sparkle(c,154,605,39);
});

// Keep a small comparison in the scratch folder so all three can be viewed at once.
const preview=createCanvas(1176,216);
const grid=preview.getContext('2d');
grid.imageSmoothingQuality='high';
previews.forEach((p,i)=>grid.drawImage(p,i*396,0,384,216));
fs.mkdirSync(path.join(__dirname,'build'),{recursive:true});
fs.writeFileSync(path.join(__dirname,'build','thumbnail-options.png'),preview.toBuffer('image/png'));
