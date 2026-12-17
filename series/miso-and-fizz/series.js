// A series-local toolkit. All scheduling and drawing is deterministic for the parallel renderer.
exports.setup = (E,T) => {
  require('./cast')(E,T);
  require('./crab')(E,T);
  require('./places')(E,T);
  require('./score')(E,T);
  const {soap,donut} = require('./props')(E,T);
  const {K,clamp,hash,TAU,EASE} = T;
  const ink='#49223f', cream='#fff9e6';
  const wait = d => E.wait(d);
  function badge(c,s,x,y,size,col,r=0){
    K.text(c,s,x,y+size*.068,size,ink,cream,size*.26,r);
    K.text(c,s,x,y+size*.045,size,ink,ink,size*.18,r);
    K.text(c,s,x,y,size,col,ink,size*.136,r);
  }
  // Animate each part of the logo independently. Re-use the episode cast for the two cameos.
  function card(end) {
    return {abstract:true,draw(c,t,o){
      T.sunburst(c,t,end?'#fe9279':'#56d9d7',end?'#fc727b':'#26bbc7');
      for(let i=0;i<24;i++){
        c.save(); c.translate(hash(i+3.1)*1920, (1480+hash(i)*1300-(30+hash(i*8)*47)*t)%1300-95);
        if(i%3) K.twinkle(c,0,0,12+11*Math.cos(t*2+i),cream,i+.4*t);
        else soap(c,34+54*hash(i*4),t);
        c.restore();
      }
      const pop=(at,x,y,draw)=>{
        const p=EASE.back(clamp((t-at)/.38)); if(!p) return;
        c.save(); c.translate(x,y); c.scale(p,p); draw(); c.restore();
      };
      for (const i of [0,1]) {
        pop(i*.14,i?1162:777,571,()=>{
          const P={t,seed:4+i,F:K.faceOf(i?'grin':'happy'),blink:Math.max(0,1-Math.abs(t-1.76-i*.27)*13),armL:119+24*Math.sin(t*11),armR:43,walk:0,gait:0,turn:.22,vx:0,vy:0,red:0,frost:0,soot:0,look:{},val:k=>k==='fly'?1:0};
          c.translate(0,10*Math.sin(t*5+i)); c.rotate(i?.14:-.13); c.scale(i?-1.47:.96,i?1.47:.96);
          T.RIG[i?'fizz':'miso'](P).draw(c);
        });
      }
      pop(.17,960,590,()=>{
        c.rotate(-.04);
        badge(c,'MISO',-358,-10,274,'#ff9c39',-.025);
        badge(c,'FIZZ',367,9,274,'#71fff1',.035);
        badge(c,'&',23,6,175,'#ffed7b',.12);
      });
      pop(.55,960,845,()=>{
        const s=end?'THE END':o.title;
        c.font='120px '+K.FONT;
        const size=Math.min(120,120*1430/Math.max(c.measureText(s).width,1));
        const width=c.measureText(s).width*size/120;
        K.rr(c,-width/2-78,-83,width+156,178,87,ink,cream,12);
        K.text(c,s,0,5,size,cream);
        for(const d of [-1,1]) K.star(c,d*(width/2+127),3,44,'#ffe353',ink,7,5,.57,d*t*.54);
      });
    }};
  }
  E.defPlace('title',card(false)); E.defPlace('endcard',card(true));
  // Choreography functions start together unless documented as blocking.
  const shot=(x=960,y=540,zoom=1,rot=0)=>E.cam.unfollow().cut({x,y,zoom,rot});
  const dolly=(x,y,zoom,d,rot=0,ease='io')=>E.cam.to({x,y,zoom,rot},d,ease);
  // Drive a jaw cycle only during voiced beats. Actions such as laugh call the same method.
  function voiced(actor) {
    const voice=actor.voice;
    actor.voice=function(name,opts={}){
      const len=opts.dur || ({sigh:.72,hmm:.73,laugh:1.1,hum:1,ooh:.58,yay:.67,whimper:.69}[name] || .35);
      actor.keys('talk',[[.05,.83],[len*.81,.83,'lin'],[len,0]]);
      return voice.call(actor,name,opts);
    };
    return actor;
  }
  const miso=(x,face='happy',dir=1,y=T.GY)=>voiced(E.add('miso',x,y,{face,dir}));
  const fizz=(x,y,face='happy',dir=-1)=>voiced(E.add('fizz',x,y,{face,dir})).set({fly:y<T.GY?1:0});
  function hover(f,d,range=16){
    return f.set({fly:1}).osc('y',range,.86,d).osc('tilt',4,.64,d).osc('rot',2,.66,d);
  }
  function fly(f,x,y,d,arc=45,opts={}) {
    if(!opts.back && x!==f.v('x')) f.turn(Math.sign(x-f.v('x')));
    f.tw({fly:1},.12).keys('lean',[[.18*d,.16],[d,0]]);
    f.arcTo(x,y,arc,d,{land:false,spin:opts.spin});
    if(!opts.quiet) f.sfx('swish',{gain:.36,pitch:1.23});
    if (y===T.GY) E.at(d,()=>f.tw({fly:0},.14).squash(.16,.35).sfx('pat',{gain:.55}));
    return f;
  }
  function glance(who,d=.8) {
    who.face('deadpan').tw({turn:0,tilt:5,lx:0,ly:0},.16,'out');
    E.at(d*.45,()=>who.tw({eo:0},.07,'in').sfx('blink',{gain:.52}));
    E.at(d*.45+.08,()=>who.tw({eo:1},.09,'out'));
    E.at(d,()=>who.tw({turn:.55,tilt:0},.18));
  }
  // Small bubbles trailing an accelerating object or a sneeze, in world space.
  function spray(x,y,dir=1,n=9,reach=440,spread=165,dur=.93) {
    const start=E.t;
    E.custom((c,t)=>{
      for(let i=0;i<n;i++) {
        const p=(t-start-.22*dur*hash(i+2))/(.76*dur); if(p<=0||p>=1) continue;
        c.save(); c.translate(x+dir*(.2+.8*hash(i+7))*reach*EASE.out2(p),
          y+spread*(2*hash(i+3.24)-1)*p-68*p*p);
        soap(c,(11+28*hash(i+.61))*Math.sin(Math.PI*Math.sqrt(p)),t); c.restore();
      }
    },{z:2800,dur});
    E.sfx('bubble',{at:x,gain:.6,pitch:1.18});
  }
  // Blocks until the sneeze. The caller decides what happens at the release frame.
  function sneeze(f,beats=2) {
    for(let i=0;i<beats;i++) {
      f.face('oh').arms('out').tw({puff:.48+.24*i,tilt:-15,sy:1.1},.38,'out');
      f.voice(i?'ooh':'huh',{gain:.74,pitch:1+.12*i}); wait(.42);
      f.face('gulp').tw({tilt:-3,sy:.95},.19); wait(.28);
    }
    f.face('scared',{eo:.14}).jitter(5,.47).tw({puff:1,tilt:-20,sy:1.15},.37);
    f.sfx('stretch',{gain:.52,pitch:1.22}); wait(.48);
    f.face('ouch',.055,'out',{mo:1.26,mw:1.2}).arms('up',.09).tw({puff:0,tilt:20,sy:.84},.09);
    f.voice('hic',{pitch:.93}).sfx('pfft',{gain:.64,pitch:1.32});
    spray(...f.anchor('mouth'),f.dir,13,515,175);
    E.at(.12,()=>f.tw({tilt:0,sy:1},.43,'elastic'));
    E.at(.38,()=>f.face('oh').arms('down'));
  }
  function bubble(x,y,r=300) { return E.prop('suds',x,y+r,{size:r/300}); }
  function wrap(obj,r=300,offset=0,dur=.5) {
    const a = E.prop('suds',0,0,{size:r/300,centered:true}).attach(obj,'center',{dy:offset,rot:false,flip:false,scale:false});
    a.set({sx:.04,sy:.04}).tw({sx:1,sy:1},dur,'back').sfx('inflate',{gain:.56,dur});
    return a;
  }
  function burst(b) {
    const p=b.anchor(); b.hide(); E.fx('ring',p,{s:b.v('size')*1.75,dur:.36});
    E.fx('sparkle',p,{n:13,r:320*b.v('size'),dur:.7});
    E.sfx('pop',{at:p[0],pitch:.92,gain:.9});
    for(const d of [-1,1]) spray(...p,d,6,520*b.v('size'),385*b.v('size'),.67);
  }
  // For a scrolling background. Keep stride and speed in sync through each tracking shot.
  function stride(who,d,v=870) {
    who.tw({gait:1,lean:.19},.13).tw({walk:who.v('walk')+v*d/280},d,'lin');
    who.sfx('run',{dur:d,gain:.35});
    for(let i=.05;i<d-.1;i+=.215) E.at(i,()=>E.fx('dust',[who.v('x')-95,who.v('y')],{dir:-1,s:.56,back:true}));
    E.at(d,()=>who.tw({gait:0,lean:0},.15));
  }
  return {miso,fizz,shot,dolly,hover,fly,glance,spray,sneeze,bubble,wrap,burst,stride,donut,soap};
};
