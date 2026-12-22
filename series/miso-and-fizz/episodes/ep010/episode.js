// Miso & Fizz 10 • The Little Lost Cloud
// Pip calls C–E–A. The answer, G–E–C, always comes from somewhere higher.
'use strict';
const { Path2D } = require('@napi-rs/canvas');

module.exports = {
  title: 'The Little Lost Cloud',
  description: 'Miso spins a stick of cotton candy. It blinks. Then it rains! A little cloud has lost its family above Croissant Cove. A wind machine, a runaway water balloon and one very silly pink moustache give Fizz an idea. Can a tiny laugh reach all the way to the sky?',
  tags: 'Miso and Fizz, The Little Lost Cloud, Tiny Wiggle TV, lost baby cloud, rainbow, cotton candy, red panda, bubble dragon, funny cartoons for kids, helping a friend, family, seaside, wordless animation, original cartoon',
  chapters: ['Did my candy blink?', 'Copy me', 'Three notes for home', 'The wind machine',
    'A very fancy moustache', 'A bubble lift', 'The water balloon', 'Catch it, Captain!',
    'Under one umbrella', 'A giggle in colour', 'The rainbow call', 'Home in the clouds', 'Down the rainbow', 'One more stick'],
  thumb: {t:6.97, zoom:1.08, x:966, y:523, text:'IT BLINKED!', pos:'top', size:101, colors:['#ffed64','#d73577']},
  build(E,T) {
    const {miso,fizz,shot,dolly,fly,hover,glance,sneeze,spray,soap,stride,K,hash,clamp,lerp,TAU,GY:G}=T;
    const {sin,cos,PI,abs}=Math;
    const {ell,line,rr,poly,paint,heart,star,twinkle,glow,mixc,vgrad}=K;
    const wait=d=>E.wait(d), at=(d,fn)=>E.at(d,fn), mark=label=>E.mark(label);
    const cue=(name,vol=.88,fade=.18)=>E.music(name,{vol,fade});
    const sound=(name,gain=.58,pitch=1,x=960,dur)=>E.sfx(name,{gain,pitch,at:x,dur});
    const pluck=(midi,x=960,gain=.67)=>E.sfx('pizz',{midi,at:x,gain});
    const sparkle=(x,y,r=93)=>{E.fx('sparkle',[x,y],{r,n:10,dur:1.15,s:.77});sound('ting',.38,1.04,x);};
    const arc=(p,x,y,h,d)=>p.arcTo(x,y,h,d,{land:false});
    const blink=a=>a.keys('eo',[[.08,.03,'in'],[.21,1,'out']]).sfx('blink',{gain:.3});
    const crab=(x,y=G)=>E.prop('crab',x,y,{layer:830});
    function clap(a,n=2,d=.31){
      for(let i=0;i<n;i++) at(i*d,()=>a.keys('pinch',[[d*.36,1,'back'],[d,.05]]).sfx('click',{gain:.52,pitch:1.05+.13*(i%2)}));
    }
    const ink='#42223f',cream='#fffbe6',gold='#ffbf36',ruby='#f63d65',sky='#59e7f7',navy='#30315b';
    const spectrum=['#ff5066','#ff9545','#ffdf53','#7eed82','#3ae8e3','#6195ff','#bd74f6'];
    const point={stretch:false,shadow:false,anchors:()=>({center:[0,0],face:[0,0],top:[0,0]})};
    const paths=new Map();
    function path(c,str,fill,stroke,lw=4){
      if(!paths.has(str))paths.set(str,new Path2D(str));
      const p=paths.get(str);
      if(fill){c.fillStyle=fill;c.fill(p);}
      if(stroke){c.lineWidth=lw;c.strokeStyle=stroke;c.stroke(p);}
    }
    const local=(c,x,y,s=1,a=0)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);};

    // The cloud has a separate flight cycle for its side puffs, forelock and paws.
    // The lavender shadow deepens and the lower edge sags as the rain builds.
    const puffPath='M-97 70C-167 85-198 3-150-32Q-137-44-120-44C-119-86-78-103-49-91C-12-154 79-126 82-72Q132-82 145-27C215-6 172 93 108 73Q85 110 33 89Q-5 112-43 88Q-83 100-97 70Z';
    const cloudPose={eye:1,smile:.5,open:0,lx:0,ly:0,wet:0,reach:0,shy:0,purse:0,tears:0,awake:1};
    function drawCloud(c,P){
      const {t,smile,open,lx,ly,reach,shy,purse,awake}=P, mom=P.opts.mom, wet=clamp(P.wet);
      const a=t*(mom?2.6:4.5)+P.seed, rim=mom?'#604478':'#49346b';
      const base=mixc('#fffef8','#b9b6ed',wet),blue=mixc('#a3cdfb','#7773bc',wet);
      c.scale(1+.013*sin(a),1-.018*sin(a));
      for(const s of [-1,1]){
        const y=17+5*cos(a+s)+16*wet;
        ell(c,168*s,y+3,24,23,blue,rim,5.4);
        ell(c,165*s,y-2,22,19,base);
        ell(c,208*s,y-9+6*sin(a*1.25+s),8,8,base,rim,4);
      }
      c.save();c.scale(1,1+.08*wet);
      path(c,puffPath,blue,rim,6);
      c.save();c.clip(paths.get(puffPath));
      c.translate(-3,-10);
      path(c,puffPath,mixc('#dcf3ff','#9892d9',wet));
      c.translate(-4,-12);
      path(c,puffPath,vgrad(c,-110,94,[mixc('#fff7da','#dfdaf9',wet),base,base,mixc('#e1f8ff','#aba7e0',wet)]));
      c.restore();
      path(c,puffPath,null,rim,6);
      path(c,'M-103-52Q-91-82-65-77M-28-92Q-2-118 28-102',null,'#ffffff',9);
      path(c,'M-145-8Q-131-33-108-20M90-38Q120-52 132-20',null,blue,4);
      c.restore();
      local(c,14,-99,1,.125*sin(a-.75));
      path(c,'M-21 1C-43-35-6-56 21-39Q40-32 42-51C61-22 32 3 9-11Q-2-17 2-5',base,rim,5);
      path(c,'M-17-9Q-17-34 2-31',null,'#ffffff',6); c.restore();
      if(awake<.01)return;
      c.save();c.globalAlpha*=clamp(awake);
      local(c,-98,-73,1,-.21+.07*sin(a));
      star(c,0,0,29,'#ffaf39',rim,5,5,.63);star(c,-1,-4,23,'#ffe950',null,0,5,.61);
      ell(c,-6,-9,7,4,cream,null,0,-.6);
      if(mom)star(c,37,-20,14,'#ffe15a',rim,3,5,.58);c.restore();
      c.translate(lx*10,ly*6+wet*8);
      const auto=Math.min(1,abs((t+P.seed+.5)%3.87-1.5)*13);
      const eye=clamp(P.eye*auto);
      for(const s of [-1,1]){
        local(c,s*(mom?55:49),-2);
        ell(c,s*33,27,23+5*purse,12,'#ff91ad');
        for(let k=0;k<3;k++)ell(c,s*(24+k*9),26-k%2*4,2.6,2.3,'#fff6ce');
        const brow=smile<0?smile:smile*.2;
        c.beginPath();c.moveTo(-s*12,-35+11*brow);c.quadraticCurveTo(0,-43,14*s,-35-8*brow);paint(c,null,rim,4.7);
        if(eye<.13){
          c.beginPath();c.moveTo(-19,6);c.quadraticCurveTo(0,smile>.2?-15:20,19,6);paint(c,null,navy,6);
        }else{
          c.save();c.scale(1,eye);
          ell(c,0,0,23,28,'#fffefd',navy,4.3);
          c.translate(lx*5-s*2,ly*5);
          ell(c,0,0,17.2,21.8,navy);
          ell(c,0,10,11,7,'#556ac0');
          ell(c,-6,-8,7.2,8.2,'white');ell(c,6,6,3.4,3.4,'white');
          c.restore();
          if(mom)line(c,[[s*17,-15*eye],[s*26,-21*eye]],navy,4.7);
          if(P.tears>.01)ell(c,4*s,21*eye,18*P.tears,7*P.tears,sky,'#447aca',2);
        }
        c.restore();
      }
      const mw=20-10*purse+6*smile, lift=smile*10;
      c.beginPath();c.moveTo(-mw,21-lift*.4);c.quadraticCurveTo(0,21+lift, mw,21-lift*.4);
      if(open>.05){
        c.bezierCurveTo(mw*.85,22+lift+32*open,-mw*.85,22+lift+32*open,-mw,21-lift*.4);
        paint(c,ink,ink,4.6);c.save();c.clip();ell(c,0,24+22*open+lift,15,10,'#ff7998');c.restore();
      }else paint(c,null,ink,5);
      c.restore();
      for(const s of [-1,1]){
        local(c,s*(116+reach*33-68*shy),47+6*sin(a+s)-20*reach-1*shy,1,s*(.26-.68*reach+.34*shy+.12*cos(a)));
        path(c,'M-21 16Q-39 3-27-8Q-23-24-9-20Q0-32 12-21C36-22 32 13 17 18Q-5 31-21 16Z',blue,rim,4.6);
        path(c,'M-23-4Q-19-20-7-15Q0-27 11-16C31-17 28 4 13 9Q-21 21-23-4',base);c.restore();
      }
    }
    E.defProp('pip',{...point,w:390,h:225,params:cloudPose,anchors:()=>({center:[0,0],face:[0,0],mouth:[0,21],top:[0,-136],drip:[0,89]}),draw:drawCloud});
    const puff=(x,y,size=.84,opt={})=>E.prop('pip',x,y,{size,layer:1230,...opt});
    const bob=(p,d,range=15)=>p.osc('y',range,.63,d).osc('rot',3.3,.57,d,{ph:1});
    const beam=p=>p.tw({eye:.02,smile:1,open:1,purse:0,wet:0,shy:0,reach:.85,tears:0},.28,'out');
    const peek=p=>p.tw({eye:1,smile:.67,open:.18,purse:0,shy:0,reach:0},.21);
    const worry=p=>p.tw({eye:.91,smile:-1,open:.02,shy:.91,reach:0,wet:.65,tears:.85},.68);
    function call(p,answer=false,step=.38,gain=.63){
      const ns=answer?[67,64,60]:[72,76,81];
      ns.forEach((note,i)=>at(i*step,()=>{
        const x=p.pos()[0];
        pluck(note,x,gain);
        sound('ding',gain*.46,2**((note-91)/12),x);
        p.keys('open',[[.08,.91,'out'],[step*.94,.03]]).keys('purse',[[.09,1],[step,0]])
          .squash(-.09,.36).imp_({k:'hop',amp:14+i*6,dur:step});
        if(!i)p.fx('notes',{anchor:'mouth',dx:answer?-408:98,dy:-10,dur:step*3.5,n:3});
      }));
    }
    function giggle(p,d=1.24){
      beam(p).bounce(13,5.3,d).osc('rot',5,2.65,d);
      sound('voice:dot:laugh',.52,1.1,p.pos()[0],d);
      at(d,()=>peek(p));
    }

    // Spun sugar and the little cloud share a silhouette for the opening reveal.
    function floss(c,t){
      path(c,puffPath,'#fc6698',ink,7);
      c.save();c.clip(paths.get(puffPath));
      c.translate(-6,-14);path(c,puffPath,vgrad(c,-105,93,['#ffeebd','#ffc1d7','#ff96c0']));
      for(let i=0;i<14;i++){
        const y=i*17-122;
        c.beginPath();c.moveTo(-191,y+30);c.bezierCurveTo(-63,y-14,45,y+50,193,y-11);
        paint(c,null,i%3?'#ffdeea':'#f988ac',i%3?3:6);
      }
      c.restore();
      for(let i=0;i<17;i++){
        const x=264*hash(i+1)-132,y=hash(i+7)*107-53;
        line(c,[[x,y],[x+7,y+3*cos(i)]],i%2?'#fff3a1':'#fffefb',5);
      }
      twinkle(c,-90,-51,11+5*cos(6*t),'white',.3);
    }
    E.defProp('floss',{...point,w:340,h:220,draw(c,P){floss(c,P.t);}});
    E.defProp('stick',{w:35,h:198,stretch:false,shadow:false,draw(c){
      poly(c,[[-10,0],[-26,-192],[26,-192],[10,0]],cream,ink,5);
      for(let i=0;i<5;i++){
        const x=10+i*3,y=-7-i*36;
        poly(c,[[-x,y],[-x-1,y-16],[x+2,y-30],[x+1,y-14]],ruby);
      }
    }});
    E.defProp('spinner',{w:536,h:315,stretch:false,params:{rev:0},draw(c,P){
      for(const s of [-1,1]){
        local(c,s*151,-56,1,P.rev*.51);ell(c,0,0,55,55,'#187c9c',ink,7);
        ell(c,0,0,39,39,cream,ink,5);
        for(let i=0;i<6;i++){c.rotate(PI/3);line(c,[[0,0],[35,0]],'#fc7972',8);}
        ell(c,0,0,16,16,gold,ink,5);c.restore();
      }
      rr(c,-202,-217,404,142,31,'#b92451',ink,7);
      rr(c,-195,-207,390,113,28,ruby);
      rr(c,-177,-122,354,10,5,'#ff947b');
      for(let i=-2;i<=2;i++)star(c,i*72,-144,i===0?28:17,cream,'#ab324c',4,5,.56,.14*i);
      path(c,'M-253-280Q-234-175-149-175H149Q233-175 253-280Z','#1793af',ink,7);
      path(c,'M-242-275Q-208-190-118-193H128Q196-197 218-275Z','#47ded3');
      rr(c,-268,-301,536,48,23,cream,ink,7);
      ell(c,0,-290,256,29,'#965171',ink,6);
      ell(c,0,-287,225,19,'#f87aaa');
      for(let i=0;i<10;i++){
        const a=i*TAU/10+P.rev;
        ell(c,201*sin(a),-288+14*cos(a),16,5,'#ffe8bf');
      }
      ell(c,0,-299,56,22,gold,ink,6);ell(c,-5,-304,39,10,cream);
    }});
    function drop(c,x,y,r){
      local(c,x,y,r/18);
      path(c,'M0-33C-5-20-19-9-19 1A19 19 0 0 0 19 1Q19-8 0-33Z','#3ecbf2','#34497f',3.8);
      ell(c,0,3,14,12,'#83f5ff');ell(c,-7,-3,4,8,'white',null,0,.4);
      c.restore();
    }
    E.defProp('drop',{...point,w:38,h:50,layer:2700,draw(c){drop(c,0,0,18);}});
    function drip(p,x,y,d=.61,size=1,dx=0){
      const [u,v]=p.anchor('drip');
      const a=E.prop('drop',u+dx,v-6,{size:.025});
      a.grow(size,.22,'out').keys('sy',[[.2,1.26],[d,.91]]);sound('drip',.44,1.24,u);
      at(.18,()=>a.moveTo(x,y,d-.18,'in'));
      at(d,()=>{a.hide();E.fx('splash',[x,y],{s:.36*size,dur:.39,col:'#67eaff'});sound('drip',.67,.72,x);});
      return a;
    }
    // Little puffs of wind roll over one another, with the ends of the streaks tapered.
    function breeze(x,y,dx,dy,d,width=160){
      const start=E.t,l=Math.hypot(dx,dy);
      E.custom((c,t)=>{
        c.translate(x,y);c.rotate(Math.atan2(dy,dx));
        for(let i=0;i<13;i++){
          const k=(t-start)/d, u=(k*(1.6+hash(i))+.4*hash(i+.3))%1;
          const v=(hash(i+3.2)-.5)*width;
          c.globalAlpha=.79*sin(PI*u)*Math.min(1,k*9,(1-k)*6);
          c.beginPath();c.moveTo(u*l,v+8*sin(11*k+i));c.quadraticCurveTo(u*l-93,v+17*cos(8*k+i),u*l-175,v);
          paint(c,null,'#fffef3',3+5*hash(i+1));
        }
      },{dur:d,z:1100});sound('wind',.3,.98,x,d);
    }

    // Cold open. The second helping arrives from above, while the chef is bowing.
    mark('Did my candy blink?'); E.scene('pier'); cue('bake');
    let m=miso(487,'grin'),f=fizz(1398,570,'star'),a=crab(1592),p,q,b,u;
    let cart=E.prop('spinner',960,G), stick=E.prop('stick',960,557,{layer:165});
    let sweet=E.prop('floss',960,399,{size:.2,layer:650});
    shot(940,477,1.39,-3);dolly(962,528,1.21,1.91);
    cart.tw({rev:17},1.57,'out2').shake(3,1.5);sweet.grow(.86,1.39,'out2').osc('rot',9,3,1.6);
    sweet.osc('x',26,2.3,1.4);stick.osc('rot',9,2.3,1.4);
    m.arms('point',0).tw({armR:147,tilt:-12},1.17).voice('hum',{dur:1.11});
    f.arms('beg',0).look(sweet);hover(f,2.7);a.tw({lx:-1,ly:-1},.2);
    sound('roll',.25,1.37,930,1.95);sound('windup',.33,1.3);wait(1.42);
    sparkle(1020,325);m.face('smug').arms('out').voice('tada');clap(a);wait(.88);
    arc(sweet,1592,648,129,1.04).tw({rot:360,size:.59},1.04,'out2').sfx('swish');
    fly(f,1340,777,.7,-8,{back:true});f.face('oh').look(-1,-1);dolly(1118,564,1.22,.98);
    a.tw({pinch:1},.35);m.tw({sy:.76,tilt:24},.53).arms('down');wait(1.05);
    sweet.squash(.22).sfx('pat');a.tw({happy:1},.16);f.look(sweet).face('plead');wait(.48);
    cue(null);shot(955,454,1.41);breeze(1554,80,-560,276,.83);
    p=puff(1494,-185,.78,{awake:0,eye:0,smile:0,shy:1});
    p.tw({x:960},.84,'out2').tw({y:399,rot:-360},.84,'in');
    sound('fall',.31,1.22,1250);m.tw({sy:1,tilt:0},.79);wait(.84);
    p.squash(.34,.74).sfx('boing',{gain:.56,pitch:1.24});stick.osc('rot',7,4,.61);
    f.turn(-1).face('grin').look(p);fly(f,1233,553,.88,28);dolly(1082,408,2.12,.78);
    m.arms('hips').face('smug');wait(.99);
    f.face('yum').arms('reach').tw({lean:.22,x:1184},.75,'in').voice('ooh');wait(.65);
    p.tw({awake:1,eye:1,shy:0,lx:1,purse:1,open:.56},.2,'out').squash(-.14);
    sound('blink',.73,.91);f.face('shock',.09).tw({lean:0,x:1278},.16,'back').voice('gasp');wait(.72);
    p.keys('eye',[[.08,0],[.19,1]]);sound('blink',.45);wait(.32);blink(f);wait(.53);
    shot(926,477,1.51);m.face('happy').arms('point').look(p).voice('huh');
    p.tw({lx:-1,ly:.9,smile:.86,open:.3,purse:0},.28);arc(p,493,205,18,1.07);
    dolly(543,369,1.68,1.11);sound('slideUp',.4,1.21);wait(1.1);
    m.look(0,-1).face('oh',{ly:-1});p.tw({eye:0,shy:1,smile:-.6},.24).jitter(5,.44);
    sound('squeak',.49,.83);wait(.47);
    drip(p,494,369,.57,1.26);wait(.57);
    m.squash(.21).arms('down').face('ouch',.05);p.squash(-.18);cue('deflate');wait(.44);
    shot(505,548,2.19);glance(m,1.1);giggle(p,1.1);wait(1.28);
    E.scene('title',{title:E.meta.title});cue('theme',1);sound('pop');at(.55,()=>sound('ting',.43));wait(3.33);

    // The search waltz leaves the question hanging. Both voices resolve at the reunion.
    const part=(inst,vol,pan,mel,gate=.92)=>({inst,vol,pan,mel,gate});
    const question='C5:1 E5:1 A5:3 G5:1 | E5:3 D5:1 C5:2 | F5:2 E5:1 D5:1 C5:2 | D5:4 R:2';
    const answer='G4:1 E4:1 C4:4 | A3:2 C4:1 E4:1 F4:2 | D4:2 B3:2 D4:2 | C4:5 R:1';
    for(const home of [false,true])E.defTune(home?'home':'missing',{
      bpm:home?96:84,beats:3,ch:home?'C Am F G7 C F G7 C':'Am Em F G7 Am Dm Em Am',
      bass:['waltz','bassp',.21],comp:['arp','uke',.145,-.25],peak:.45,
      parts:[
        part('musicbox',.34,.23,question+' | '+(home?
          'R:2 E5:1 G5:1 C6:2 | A5:3 G5:1 F5:2 | B4:2 D5:2 G5:2 | E5:4 C5:2':
          'C5:1 E5:1 A5:3 R:1 | R:6 | B4:2 G4:2 E4:2 | A4:4 R:2')),
        part('clar',.29,-.17,'R:6 | G4:1 E4:1 '+(home?'C4':'B3')+':4 | A3:4 C4:2 | B3:4 R:2 | '+
          (home?answer:'R:6 | F4:4 D4:2 | E4:3 D4:1 B3:2 | C4:4 R:2')),
        part('strings',.18,.02,home?
          'E4:6 | A4:6 | C5:3 A4:1 F4:2 | G4:6 | G4:2 C5:4 | F4:2 A4:2 C5:2 | B4:3 A4:1 G4:2 | C5:6':
          'E4:6 | B3:6 | C4:6 | D4:6 | E4:3 C4:3 | A3:6 | G3:6 | E4:4 R:2')
      ]});
    function bubble(x,y,r,d=.47){
      const s=E.prop('suds',x,y,{size:r/300,centered:true,layer:2150});
      s.set({sx:.01,sy:.01}).tw({sx:1,sy:1},d,'back').sfx('inflate',{gain:.44,dur:d});
      return s;
    }
    function pop(s){
      const [x,y]=s.pos(),r=s.v('size')*300;
      s.hide();E.fx('ring',[x,y],{s:r/170,dur:.35});sparkle(x,y,r);
      sound('pop',.63,clamp(130/r,.71,1.34),x);
    }
    // The first hint of colour only lives for a moment. Later, the same
    // effect grows from a raindrop to a bridge that fills the whole bay.
    function bow(c,x,y,r,progress=1,opacity=1,t=0){
      if(progress<=0||opacity<=0)return;
      local(c,x,y,r/300);c.globalAlpha*=opacity;
      const end=PI+PI*clamp(progress),stroke=(r,col,w)=>{
        c.beginPath();c.arc(0,0,r,PI,end);paint(c,null,col,w);
      };
      stroke(300,'#fffbd6aa',101);stroke(300,'#ffffff',84);
      spectrum.forEach((col,i)=>stroke(333-11*i,col,12.2));
      stroke(334,'#fff8ad80',3);
      for(let i=0;i<19;i++){
        const k=(hash(i)+t*.053)%1;
        if(k>progress)continue;
        const a=PI*(1+k),rr=265+hash(i+8)*83;
        twinkle(c,rr*cos(a),rr*sin(a),5+10*(.5+.5*sin(6*t+i*3)),'white',.42*t+i);
      }
      glow(c,300*cos(end),300*sin(end),75,'#fff8a8',.48);
      c.restore();
    }
    function littleBow(x,y,r,d=2){
      const start=E.t;
      E.custom((c,t)=>{const k=(t-start)/d;bow(c,x,y,r,k*3.1,clamp((1-k)*4),t);},{dur:d,z:2260});
      sound('harp',.48,1.23,x);
    }

    // Curiosity. The pair mirror one another right down to the hiccups.
    mark('Copy me'); E.scene('pier');cue('tiptoe',.82);
    m=miso(432,'sus');p=puff(466,208,.78,{smile:1,lx:1,ly:1});
    f=fizz(1417,674,'think');cart=E.prop('spinner',960,G);
    stick=E.prop('stick',960,557,{layer:165});a=crab(1618);sweet=E.prop('floss',1618,648,{size:.59});
    shot(966,502,1.18);m.arms('hips').look(0,-1);f.look(p).wave(.97).voice('hey');
    p.tw({x:1033,y:344,rot:5},1.74).osc('y',21,1.13,1.87);m.look(1,-1).tw({tilt:-12},.83);
    a.tw({x:2680},2.02);sweet.tw({x:2680},2.02).osc('y',6,4,2);
    cart.tw({x:2310,rev:25},2.02);stick.tw({x:2310},2.02);sound('roll',.16,1.13,1350,2);
    fly(f,1323,507,1.49,17);dolly(1176,367,2.22,1.88);wait(1.97);
    f.arms('out').face('oh').tw({tilt:24},.29,'back');pluck(64,1310);wait(.56);
    p.tw({rot:-24,reach:1,open:.6,purse:1,ly:0},.26,'back');pluck(76,1033);wait(.72);
    f.tw({tilt:-24},.22,'back').face('smile').arms('cover');pluck(67,1323);wait(.43);
    p.tw({rot:24,reach:0,open:0,purse:0,shy:1},.24,'back');pluck(79,1033);wait(.65);
    f.tw({tilt:0},.16).face('joy').arms('up').bounce(41,2.5,.85);
    at(.24,()=>beam(p).tw({rot:0},.17).bounce(41,2.5,.85));sound('boing',.4,1.39);wait(1.15);
    f.face('oh').tw({puff:.72},.28).jitter(3,.38);peek(p).tw({purse:.8},.3);cue(null);
    sound('squeak',.46);wait(.54);
    shot(1204,411,1.95);p.moveTo(943,293,1.29).tw({shy:.63},.33);
    sneeze(f,2);
    b=bubble(1230,405,75);b.moveTo(945,464,1.09,'out2');p.tw({ly:1,shy:0,lx:0,open:.64},.42);
    f.tw({x:1385},.53,'out').look(-.9,.6);wait(1.19);
    p.tw({shy:1,eye:.04,smile:-.6},.26).jitter(4,.44);
    sound('voice:dot:hic',.58,1.05,940);wait(.48);drip(p,945,392,.53,.76);
    f.arms('beg').face('think').look(b);wait(.54);
    b.squash(.23);littleBow(945,435,55,1.54);peek(p);f.face('star').voice('ooh');
    dolly(1097,394,2.31,.84);wait(1.48);pop(b);
    shot(948,492,1.35);m.face('happy').arms('shrug').voice('aww');f.laugh(1.19);giggle(p);
    p.moveTo(798,426,1.5);fly(f,1131,613,1.35,19);wait(1.7);
    // Beyond the lighthouse, a lower voice calls. Pip goes completely still.
    cue(null);sound('wind',.17,1,1470,3.8);
    [67,64,60].forEach((n,i)=>at(i*.44,()=>{pluck(n,1700,.42);sound('ding',.26,2**((n-91)/12),1700);}));
    p.tw({eye:1.09,smile:0,purse:1,lx:1,ly:-1,open:.66},.23);
    shot(977,422,2.25);f.face('think').look(p);hover(f,3.1,7);
    p.tw({y:330,rot:-11},1.41,'out2');wait(1.65);
    call(p);dolly(956,349,2.33,1.49);wait(1.7);
    p.tw({rot:5,ly:0,lx:-1,shy:.8},.31);sound('wind',.16,1.08,450,2.6);wait(.81);
    worry(p);p.moveTo(814,490,1.45);f.face('sad').arms('down');
    dolly(901,468,1.37,1.66);wait(1.57);

    mark('Three notes for home');cue('missing',.93,.5);
    shot(813,492,1.41);m.face('sad').arms('beg').tw({tilt:11},.5).look(p);
    f.look(p).tw({tilt:14},.47);bob(p,3.35,7);p.tw({ly:-1,lx:.3},.61);
    E.fx('think',p,{anchor:'top',dur:3.72,w:398,h:246,dy:31,content(c,t){
      for(const [x,y,s,mom] of [[-33,-12,.47,true],[84,28,.235,false]]){
        local(c,x,y+5*sin(4*t+x),s);
        drawCloud(c,{...cloudPose,t,seed:3,opts:{mom},eye:.02,smile:1,open:.7,reach:.7});c.restore();
      }
      heart(c,65,-43,17+2*sin(t*7),ruby,ink,3);
    }});
    sound('bubble',.41);m.look(1,-1);f.look(.6,-1);dolly(843,398,1.56,3.35);wait(3.81);
    E.cutaway('aloft',{tr:'fade',trDur:.65},()=>{
      E.scroll(185,0);q=puff(1549,355,1.69,{mom:true,wet:.3,lx:-1,ly:1,smile:-.62,reach:.48});
      shot(1031,451,1.17);q.moveTo(905,413,3.58,'out2');bob(q,7.36,29);
      sound('wind',.15,1.02,1120,7);dolly(888,403,1.59,3.67);
      wait(1.4);call(q,true,.47,.6);wait(2.21);
      q.tw({lx:1,shy:.56,rot:-5},.48);wait(.85);q.tw({lx:-1,rot:6},.59);wait(1.11);
      q.tw({x:65,y:258,rot:-14},2,'in');dolly(992,524,1,1.9);wait(1.95);
    });
    shot(827,552,1.65);p.tw({ly:.72,lx:1,y:611},1.47);m.look(p).face('think').arms('think');
    fly(f,1015,747,1.42,3);f.face('plead').arms('hug').tw({tilt:9},.57);wait(1.55);
    f.voice('aww',{gain:.6});p.tw({shy:0,reach:.61,eye:.1,tears:0,smile:.69,wet:.22,x:854},.65);
    f.face('happy').tw({eo:.05,x:993,tilt:-14},.62);E.fx('hearts',[939,517],{n:3});
    sound('kiss',.33,1.12,940);dolly(957,603,2.51,1.22);wait(1.59);
    sound('click',.68,1,1470);peek(p).tw({lx:1,ly:1},.23);f.face('oh').turn(1).look(1,.83);
    shot(1060,563,1.17);a.at(2043).tw({x:1493},1.24,'out2').hop(3,34,.39);m.face('oh').look(a);wait(1.32);
    a.tw({lx:-1,ly:-1,happy:.84},.38);clap(a,3);m.face('grin').emote('idea').voice('aha').arms('point');wait(1.32);

    // A pinwheel turns the candy spinner into an updraft. The crank has
    // three detents. At the third one the whole machine takes off.
    E.defProp('mill',{...point,w:501,h:116,params:{angle:0},draw(c,P){
      ell(c,0,13,47,28,navy,ink,6);
      c.save();c.scale(1,.32);c.rotate(P.angle);
      for(let i=0;i<4;i++){
        c.rotate(PI*.5);
        path(c,'M15-9C64-69 184-96 231-44Q270 0 196 20Q78 45 15 10Z',i%2?gold:'#fe7258',ink,9);
        path(c,'M80-20Q170-66 201-43',null,cream,12);
      }
      c.restore();
      ell(c,0,-11,39,26,'#31dbd4',ink,6);ell(c,-8,-17,19,9,cream);
    }});
    E.defProp('throttle',{...point,w:104,h:147,params:{speed:0},draw(c,P){
      rr(c,-42,-105,86,151,21,'#268ea4',ink,6);
      for(let k=0;k<=3;k++)rr(c,-28+14*k,-79+31*k,20,11,5,k===3?ruby:cream,ink,3);
      const y=-83+P.speed*32;
      line(c,[[0,0],[64,y]],ink,21);line(c,[[0,0],[64,y]],gold,10);
      ell(c,64,y,22,22,ruby,ink,5);ell(c,58,y-8,8,5,cream);
    }});
    E.defProp('whiskers',{...point,w:249,h:89,draw(c,P){
      for(const d of [-1,1]){
        c.save();c.scale(d,1);c.rotate(.065*sin(7*P.t+d));
        path(c,'M-4 9Q1-26 34-12Q103 23 106-23C135 11 78 61 19 28Q-4 35-4 9Z','#f64878',ink,5);
        path(c,'M0 7Q4-20 31-7Q94 23 108-13Q100 34 36 22Q6 15 4 23Z','#ff9ebc');
        path(c,'M9 1Q22-5 38 6',null,'#ffe9c9',5);c.restore();
      }
    }});
    function moustache(m){
      return E.prop('whiskers',0,0,{size:.02}).attach(m,'nose',{dy:10}).grow(.94,.38,'back');
    }
    E.defTune('gears',{bpm:120,ch:'C G7 C C7 F C D7 G7',swing:.14,
      bass:['habanera','bassp',.46],comp:['ands','pizz',.115,-.33],drums:'brush',
      parts:[
        part('bassoon',.37,-.21,`
          C3:1 E3:1 A3:2 G3:1 R:1 E3:2 | D3:3 F3:1 G3:2 R:2 | E3:1 G3:1 C4:1 R:1 E4:1 R:1 C4:2 | Bb3:2 G3:2 E3:2 C3:2 |
          F3:1 A3:1 D4:2 C4:2 A3:2 | E3:1 G3:1 C4:2 G3:2 R:2 | D3:1 F#3:1 A3:1 C4:1 D4:2 C4:2 | B3:1 G3:1 B3:1 D4:1 G4:2 R:2`,.73),
        part('marimba',.38,.27,`
          R:4 G4:1 E4:1 C4:2 | R:2 B4:1 G4:1 D5:2 B4:2 | R:4 C5:1 E5:1 A5:2 | G5:2 E5:2 C5:2 R:2 |
          R:2 A4:2 C5:1 D5:1 F5:2 | E5:2 C5:1 G4:1 E4:2 G4:2 | A4:1 R:1 C5:1 R:1 F#5:2 E5:2 | D5:3 B4:1 G4:2 D5:2`),
        part('clar',.24,-.09,'R:8 | R:8 | R:4 G4:4 | E4:4 C4:4 | A4:4 F4:2 D4:2 | G4:3 E4:1 C4:4 | F#4:3 A4:1 C5:2 A4:2 | G4:3 D4:1 B3:2 R:2')
      ]});
    mark('The wind machine');E.scene('pier',{tr:'whip'});cue('gears');
    cart=E.prop('spinner',940);m=miso(458,'grin');a=crab(1355);p=puff(931,354,.79,{shy:1,ly:1});
    f=fizz(1540,491,'happy');let fan=E.prop('mill',940,529,{layer:550}),lever=E.prop('throttle',1200,787,{layer:355});
    m.arms('point',0).look(p);f.look(p);hover(f,8);bob(p,6.98,11);
    shot(970,509,1.32,-3);fan.set({angle:-.5}).tw({angle:5},2.02,'out');
    sound('click',.68);sound('creak',.23,1.4);dolly(982,538,1.25,2.11);wait(2.22);
    m.tw({armR:151,tilt:-14},.48).look(1,-1).voice('hey');p.tw({ly:-1,lx:-.3,shy:0},.46);
    at(.68,()=>{f.arms('up').nod().voice('yay');p.squash(.14).tw({smile:1,open:.73,reach:.85},.27);});
    wait(1.68);
    function gear(n,angle,d){
      lever.tw({speed:n},.24,'back').sfx('click',{pitch:1+n*.19});
      a.tw({pinch:n===1?1:0,happy:.64,lx:-1,ly:-1},.23).squash(.12);
      fan.tw({angle:fan.v('angle')+angle},d,'lin');cart.shake(3*n,d,10);
      sound('roll',.145+n*.028,.76+n*.19,951,d*(.76+n*.19));
      pluck(60+4*n,1250,.6);
    }
    shot(1244,744,2.94);a.tw({pinch:1,lx:-1},.38);wait(.52);gear(1,24,5.2);wait(.71);
    shot(979,423,1.28);breeze(940,511,0,-410,3.8,258);
    p.tw({y:217},1.91,'out2').osc('rot',10,1.5,3.7);m.face('happy').arms('beg');dolly(935,320,1.41,1.72);
    f.wave(.95);sound('whistleUp',.29,.74);wait(2.06);
    p.tw({eye:.72,lx:1,ly:1,shy:.73,smile:-.68,open:0},.6).moveTo(965,393,1.52,'bounce');
    m.face('sus').look(p);f.face('oh').arms('down');sound('pfft',.47,.8);wait(1.76);
    shot(1340,708,2.88);a.shake(4,.36);wait(.41);gear(2,69,6.46);wait(.59);
    shot(978,468,1.15);breeze(940,541,29,-748,5.67,376);
    p.tw({shy:0,reach:1,open:.88,eye:1,smile:.71,lx:0,ly:-1},.29).tw({y:100,rot:12},1.9,'out');
    sound('slideUp',.56,.81);m.arms('up').face('star').look(1,-1);
    fly(f,1262,328,1.57,44);f.face('grin').look(p);dolly(1040,318,1.31,1.84);wait(1.95);
    call(p);f.arms('cheer').voice('ooh');wait(1.26);
    // The jet is very narrow. A stray wisp catches Fizz's nose.
    f.tw({puff:.83,tilt:-13},.33).face('gulp').jitter(3,.4);
    p.tw({lx:1,ly:.5},.3);shot(1088,204,2.14);cue(null);wait(.62);
    f.squash(.19).voice('hic').face('ouch').tw({puff:0,tilt:12},.16);
    spray(1233,186,-1,9,356,85,.7);p.tw({x:672,rot:-28},.71,'out2').squash(.13);
    p.tw({y:278},1.1,'in');dolly(545,309,1.7,.85);wait(1.1);
    p.tw({x:464,y:293,rot:0},.48,'out2');m.arms('shrug').face('oh',{ly:-1});
    sound('swish',.34);wait(.49);p.squash(.38,.78);m.squash(.2,.68).sfx('boing');
    cue('deflate');dolly(472,428,1.7,.71);wait(.87);
    p.tw({eye:0,smile:1,shy:1,open:.17},.45);glance(m,1.36);sound('voice:dot:yawn',.41,1.08,470);wait(1.63);
    E.fx('zzz',p,{anchor:'top',dx:88,dur:1.49,s:.67});m.look(0,-1).arms('hips');wait(1.51);

    mark('A very fancy moustache');cue('tiptoe');
    shot(930,454,1.26);peek(p);f.tw({tilt:0},.28).face('happy').arms('reach');fly(f,1279,517,1.36,25,{back:true});
    m.face('smile').tw({sy:.79,tilt:9},.55).arms('cover');p.tw({y:400},.56);sound('stretch',.39,.91);wait(.69);
    m.tw({sy:1,tilt:0},.59,'elastic').arms('up').voice('oof');
    arc(p,932,337,225,1.66).tw({rot:360},1.6,'io');sound('boing',.57,1.06);
    dolly(884,347,1.29,1.49);wait(1.69);
    p.set({rot:0}).squash(.22).tw({ly:1,smile:0},.33);m.arms('hips').face('determined');
    f.look(p).face('gulp').arms('beg');bob(p,6.75);hover(f,6);wait(1.02);
    shot(1222,724,2.63);a.tw({pinch:1,happy:1},.32).bounce(4,4,.71);sound('drumroll',.42,1.06,1252,1.45);wait(.93);
    a.hop(1,46,.43);wait(.38);gear(3,129,8.03);cue('gears',.95);sound('clang',.29,1.5,1162);wait(.37);
    shot(957,530,1.14);breeze(941,525,0,-838,6.98,443);
    cart.tw({y:730},2.3,'in');fan.tw({y:399},2.3,'in');lever.tw({y:657},2.3,'in');
    p.tw({y:119},1.42,'out2').tw({smile:.91,open:.9,reach:1,ly:-1},.32);
    a.tw({ly:-1,happy:0},.18);m.face('shock').arms('out').look(cart);f.face('scared').look(cart);
    sound('rumble',.23,1.06,960,2.63);dolly(946,423,1.06,2.1);wait(2.47);
    // With the wheels airborne the friends have to catch the machine.
    m.walkTo(604,.78).arms('reach').tw({lean:.13},.6);fly(f,1291,592,.75,2,{back:true});
    f.arms('reach').voice('eek');a.tw({x:1477},.88,'out2');p.tw({lx:-1,ly:1,smile:-.93,shy:.77,open:0},.52);
    wait(.87);cart.osc('x',14,2.5,2);fan.osc('x',14,2.5,2);lever.osc('x',14,2.5,2);
    m.shake(6,1.7).face('ouch').voice('grumble',{gain:.52});f.face('ouch').shake(6,1.7);sound('creak',.5,.66);
    dolly(958,577,1.56,.64);wait(.92);
    // A last twist of sugar unwinds from the drum.
    sweet=E.prop('floss',783,429,{size:.025,layer:1400});
    sweet.grow(.49,.81,'out').osc('rot',24,3,.94);m.face('oh').look(sweet);sound('stretch',.43,1.25);wait(.91);
    cue(null);sweet.moveTo(...m.anchor('nose'),.29,'in').tw({rot:-160},.29);sound('zip',.38,1.08);wait(.29);
    sweet.hide();let stache=moustache(m);m.squash(.12).face('ouch',.05);sound('splat',.49,1.11,623);
    E.fx('poof',m,{anchor:'mouth',s:.55,col:'#ffa9c9'});wait(.41);
    shot(597,558,2.37);m.tw({lean:0},.25).face('sus',{ly:1}).arms('down');
    stache.osc('rot',19,3.5,.87,{decay:1});sound('spring',.31,1.26);wait(1.19);
    glance(m,1.32);stache.tw({rot:-18},.36);at(.57,()=>{stache.tw({rot:16},.29);sound('squeak',.44,1.32);});wait(1.42);
    shot(915,361,1.25);giggle(p,2.34);p.moveTo(970,2,2.14,'out2');
    f.laugh(1.74);m.face('smug').arms('hips');a.tw({happy:1},.21);clap(a);
    dolly(944,271,1.34,1.78);wait(2.39);
    // The giggle lifts Pip a little higher. The motor winds down.
    cue('teeter',.82);sound('pfft',.44,.55,940);
    fan.tw({angle:fan.v('angle')+6},1.2,'out');p.tw({eye:1,ly:1,smile:-.84,open:.49},.48);
    shot(924,442,1.08);m.walkTo(444,.8,{keepDir:true}).face('oh');f.face('oh');fly(f,1526,535,.85,53,{back:true});
    for(const e of [cart,fan,lever])e.tw({y:e.v('y')+130},.87,'in');
    wait(.87);E.cam.shake(12,.39);sound('thud',.7);cart.squash(.16);fan.squash(.13);a.hop(1,59,.4);
    p.moveTo(945,365,1.73,'in');p.tw({wet:.52,shy:.7,reach:0},1.66);sound('fall',.31,.64,941);
    dolly(901,354,1.33,1.7);wait(1.7);p.squash(.24).sfx('pat');m.face('sad').look(p);
    f.arms('think').face('think').look(p);bob(p,3.4,7);wait(1.14);
    shot(1286,364,1.69);f.tw({tilt:19},.34);f.look(-.21,-.6);wait(.7);
    f.face('happy').emote('idea',1.37).voice('aha').arms('point');wait(1.46);

    // The water surface stays level as the film deforms. Impacts excite a
    // separate damped wave, and the passenger bobs independently of the rim.
    E.defProp('lift',{...point,w:500,h:500,layer:1990,params:{water:0,slope:0,rain:0,surf:0,shine:0},draw(c,P){
      const {t,water,slope,rain,surf}=P;
      const base=250-500*water, wave=x=>base+x*slope+sin(x*.027+t*6.3)*(5+surf)+3*cos(.06*x-t*4);
      c.save();c.beginPath();c.arc(0,0,246,0,TAU);c.clip();
      if(rain>.01){
        for(let i=0;i<26;i++){
          const v=(hash(i+1.1)+t*(1.1+.52*hash(i)))%1,x=(hash(i+2)-.5)*288;
          const y=lerp(12,wave(x),v);
          drop(c,x,y,(4+hash(i+9)*6)*rain);
          if(v>.83)ell(c,x,wave(x),20*(1-v)*5,3,null,'#fffefa',2);
        }
      }
      if(water>0){
        c.beginPath();c.moveTo(-260,270);
        for(let x=-260;x<=260;x+=5)c.lineTo(x,wave(x));c.lineTo(260,270);c.closePath();
        paint(c,vgrad(c,base-15,267,['#6bfff8df','#28dbeaee','#3979ddd9']),'#1979bc',7);
        c.save();c.clip();
        for(let i=0;i<31;i++){
          const x=hash(i+.23)*500-250,y=268-((hash(i+3)+.23*t)%1)*330;
          ell(c,x,y,4+4*hash(i),5+4*hash(i),null,'#daffff84',2.3);
        }
        c.restore();c.beginPath();
        for(let x=-260;x<=260;x+=4)c.lineTo(x,wave(x)+3);paint(c,null,'#edfff9',5);
      }
      c.restore();soap(c,247,t);
      if(P.shine>.01)bow(c,0,-3,184,clamp(P.shine*1.4),P.shine,t);
    }});
    function lift(x,y,r=240,wet=0,opts={}){
      const b=E.prop('lift',x,y,{size:r/250,water:wet,...opts});
      const p=puff(x,y-52,.79,{ly:.6,smile:.4}).attach(b,'center',{dy:-47,scale:false}).layer(-10);
      return {b,p};
    }
    function wobble(b,p,force=1){
      b.squash(.24*force,.78,2.25).osc('slope',.34*force,1.8,1.16,{decay:1})
        .keys('surf',[[.1,14*force],[1.2,0,'out']]);
      p.osc('rot',19*force,1.48,1.02,{decay:1}).bounce(22*force,2.3,.92);
      sound('boing',.55,.92/force,b.pos()[0]);sound('splash',.23,1.16,b.pos()[0]);
    }
    function rainSound(d,x=963,intensity=.25){
      sound('wind',intensity*.57,1.42,x,d*1.42);
      for(let i=0;i<d*4.7;i++)at((i+.4*hash(i))/4.7,()=>sound('drip',intensity*(.4+hash(i)),.59+hash(4+i)*.77,x+280*hash(i)-140));
    }
    mark('A bubble lift');E.scene('pier',{tr:'fade',trDur:.55});cue('bake',.76);
    m=miso(445,'think');stache=moustache(m).set({size:.94});a=crab(1515);
    f=fizz(1292,565,'grin');p=puff(863,548,.8,{wet:.45,shy:.7,smile:-.51,lx:1});
    shot(946,559,1.27);m.look(f).arms('hips');a.tw({lx:-1,ly:-1},.3);bob(p,6.7,12);
    f.turn(1).look(a).wave(.81).voice('hey');hover(f,2.44);wait(1.18);
    // A test passenger. The captain gives a double click from inside.
    shot(1544,589,1.67);a.hop(1,47,.45);clap(a);
    f.tw({puff:.77},.44).face('gulp').tw({tilt:19},.36);sound('stretch',.35,1.46,1366);wait(.57);
    f.tw({puff:0},.18).face('oh').squash(.17);spray(1345,439,1,6,216,152,.78);
    b=bubble(1364,444,142);b.moveTo(1515,788,.8);wait(.8);
    a.attach(b,'center',{dy:74}).layer(-1);b.squash(.21).tw({y:417},2.4,'out2').osc('x',23,.78,3.74);
    a.tw({happy:1},.33);clap(a,3,.42);f.look(1,-1).face('happy').tw({tilt:-14},.4);
    sound('slideUp',.33,.68,1461);dolly(1522,485,1.94,2.19);wait(2.56);
    a.tw({lx:0,ly:1},.31);clap(a);wait(.76);
    a.detach().layer(830);pop(b);a.arcTo(1544,G,37,.71,{squash:.26,sfx:'pat'});
    f.tw({tilt:0},.21).face('smug').arms('out');dolly(1036,533,1.21,.63);wait(.85);
    m.face('star').arms('up').voice('aha');p.tw({smile:.95,shy:0,open:.65,lx:.71,ly:0,wet:0},.56).squash(-.17);
    f.turn(-1).look(p).face('happy');bob(p,3.93,8);wait(1.22);
    cue(null);shot(1104,498,1.79);p.tw({reach:.72,ly:0},.34);m.face('gulp').arms('cover');
    sneeze(f,2);b=E.prop('lift',1197,450,{size:.04});b.tw({x:866,y:545,size:.98},.86,'out2');
    sound('inflate',.5,.92,1000,1);p.tw({y:499,x:866,eye:0,open:.9,reach:0},.88);wait(.89);
    p.attach(b,'center',{dy:-47,scale:false}).layer(-10);b.squash(.14,.88);
    f.face('happy').arms('cheer').voice('yay');peek(p);dolly(964,477,1.26,1.05);wait(1.31);
    cue('float',.89);b.moveTo(891,265,3.14).osc('x',38,.41,4.54);
    p.tw({lx:-1,ly:.72,reach:1},.47);m.wave(2.3).face('happy').look(1,-1);a.tw({ly:-1},.33);clap(a,4,.51);
    fly(f,1317,352,2.72,25,{back:true});f.wave(1.7);dolly(935,411,1.11,2.89);wait(3.19);
    b.tw({y:-407},1.86,'in');fly(f,1243,-195,1.82,3);m.face('grin').arms('out').voice('phew');
    sound('swish',.25,.53,991);wait(1.8);

    // For a few bars we really fly. A pair of gold stars disappears
    // behind a moving cloud bank before the family can see each other.
    E.scene('aloft');E.scroll(224,0);({b,p}=lift(614,1117,241));
    f=fizz(1232,1152,'joy');shot(993,602,1.1);sound('wind',.13,1,1290,12.4);
    b.moveTo(709,478,3.26,'out2').osc('x',24,.42,4.8).osc('rot',7,.46,4.71);
    p.tw({eye:.01,smile:1,open:1,reach:1},.31);
    fly(f,1241,612,3.44,37,{quiet:true});f.arms('out').osc('rot',12,.54,3.43);
    dolly(982,500,1.34,3.2);wait(3.54);
    f.voice('hum',{dur:1.4,gain:.55}).face('happy');hover(f,2.6);peek(p).tw({lx:1,ly:0},.35);
    b.osc('y',24,.42,6.2);dolly(963,451,1.47,2.16);wait(2.27);
    q=puff(1845,260,.67,{mom:true,lx:1,ly:1,smile:-.42,layer:-1700});
    shot(1102,415,1.09);q.moveTo(1505,220,2.21,'out2');bob(q,3.47);
    p.tw({ly:-1,reach:1,open:.86},.38).squash(-.15);f.turn(1).face('oh').look(q).voice('hey');
    fly(f,1116,675,1.46,4,{back:true});wait(1.21);call(p);
    b.tw({x:808,y:403},2.74);dolly(1238,364,1.35,2.59);wait(1.61);
    q.tw({x:2190,y:110},2.41,'in');
    // The bank passes between the two planes, hiding only the distant parent.
    {const start=E.t;
      E.custom((c,t)=>{
        const x=2565-(t-start)*716;
        local(c,x,223,2.3);path(c,puffPath,'#c3e9ff');
        c.translate(-8,-12);path(c,puffPath,'#fffef0');c.restore();
      },{dur:5.2,z:-200});}
    sound('wind',.31,.88,1639,3.9);
    f.face('sad').arms('down');hover(f,3.08);p.tw({reach:0,open:0,smile:-.65},1.36);
    wait(2.71);cue('missing',.76,.48);
    shot(866,401,1.96);worry(p);p.tw({ly:.82,lx:-.36},.92);b.osc('y',12,.54,3.6);
    f.turn(-1).look(p);fly(f,1165,564,1.47,19,{back:true});f.arms('beg').voice('whimper',{gain:.49});
    dolly(868,384,2.1,1.77);wait(1.84);
    p.tw({eye:.08,shy:1},.56).jitter(4,1.1);sound('voice:dot:whimper',.47,.98,818);
    wait(.88);b.tw({rain:.78,water:.24},2,'in');rainSound(4.91,790,.16);
    b.tw({y:531},2.74,'in');p.tw({wet:1},1.17);dolly(967,550,1.48,2.51);wait(2.6);
    b.tw({rain:1,water:.43},2.25).osc('slope',.11,.73,2.47).tw({y:713},2.51,'in');
    f.face('oh').look(b);fly(f,1183,795,2,3,{back:true});dolly(978,641,1.4,2.34);wait(2.54);
    cue(null);p.tw({eye:1,lx:0,ly:1,tears:.3,open:.74,shy:0},.23);
    b.tw({rain:0},.25).squash(.1);f.face('shock').arms('out').voice('gasp');sound('creak',.51,.82,811);
    wait(.98);b.moveTo(830,1500,.81,'in');sound('fall',.49,.98,821);
    f.look(.7,1).face('gulp').arms('down');wait(.83);f.tw({rot:-27,y:1400},.62,'in').sfx('zip');wait(.59);

    mark('The water balloon');cue('teeter',.94);
    E.scene('roof');E.scroll(423,0);({b,p}=lift(504,-271,237,.43));
    p.set({wet:.37,lx:1,ly:1,open:.77,shy:.58,smile:-.59});
    f=fizz(25,-175,'shock',1).layer(3100);shot(867,399,1.08);
    const spring=(x,y,force=1)=>{
      wobble(b,p,force);E.fx('impact',[x,y],{s:.61*force});E.cam.shake(8*force,.3);
      p.tw({eye:0},.09);at(.31,()=>p.tw({eye:1},.13));
    };
    b.moveTo(845,420,1.12,'in');fly(f,419,506,1.62,1);sound('swish',.32,.57);wait(1.12);
    spring(845,650);arc(b,1282,419,329,2.19);dolly(1100,393,1.12,2.16);
    f.face('determined').look(b).arms('reach');at(.58,()=>fly(f,872,594,1.76,185));wait(2.2);
    spring(1282,650,1.17);p.tw({lx:-1,ly:.57},.32);b.tw({x:1236,y:230},1.1,'out2');
    f.face('oh');fly(f,881,359,1.07,12);dolly(1090,297,1.7,1);wait(1.1);
    f.arms('reach').tw({x:920,lean:.095},.41).voice('oof');b.squash(-.12);
    p.tw({eye:.92,open:.12,reach:1,shy:0},.38).tw({ly:0},.36);wait(.63);
    // The bubble slips through Fizz's paws as the water rolls to one side.
    b.tw({slope:-.48},.86,'in').tw({x:1285,rot:7},.96);
    f.tw({x:968},.93).jitter(4,.99).face('ouch');sound('stretch',.55,.73,1208);
    dolly(1116,254,1.99,1.11);wait(1.22);
    b.tw({slope:0,rot:0},.42).moveTo(1561,419,.54,'in');
    f.tw({lean:0},.37).face('shock',.07).arms('out');sound('snap',.43);dolly(1294,395,1.27,.51);wait(.54);
    spring(1561,650,1.21);arc(b,2222,1044,284,1.47);
    f.voice('eek').arms('up');fly(f,2209,897,1.63,109);wait(1.69);

    // The downbeat lands on the paving stones. Miso is out for a dignified
    // stroll and doesn't notice the new shadow until it overtakes his own.
    E.scene('lane');cue('gears',.86);shot(933,543,1.25);
    m=miso(578,'smug');stache=moustache(m).set({size:.94,rot:-5});
    m.walkTo(1094,3.82,{ease:'lin'}).arms('hips').voice('hum',{dur:2.6,gain:.62});
    dolly(1058,575,1.52,3.71);wait(1.27);
    const arrival=E.t;
    E.custom((c,t)=>{
      const k=clamp((t-arrival)/3.55);
      ell(c,lerp(372,1514,k),867,40+208*k,9+36*k,'#40265d44');
    },{dur:3.6,z:0});
    sound('wind',.16,.84,454,3.1);wait(1.31);
    m.tw({ly:.96,lx:-.41,tilt:11},.34).face('sus',{ly:1,lx:-.8});wait(.64);
    m.look(1,1);sound('roll',.24,.81,1153,1.72);wait(.79);cue(null);
    m.face('oh').tw({tilt:-18},.29).look(1,-1).voice('huh');
    shot(1095,538,2.26);stache.osc('rot',8,4,.6);wait(.73);
    shot(1123,504,1.09);({b,p}=lift(1378,-297,217,.43));p.set({wet:.46,lx:-1,ly:.8,open:.62,smile:-.4});
    b.moveTo(1527,644,.78,'in');m.arms('up').take('shock',{h:53});sound('fall',.53,1.21,1422);wait(.79);
    spring(1527,G,1.05);m.squash(.27).arms('cover').face('ouch');stache.osc('rot',23,3,.91);
    arc(b,2217,644,394,1.47);f=fizz(-181,402,'scared',1);fly(f,2127,537,1.77,104);
    m.face('oh').look(1,-1);at(.67,()=>m.face('determined').arms('reach').runTo(2098,1.13,{skid:false}));
    dolly(1448,489,1.14,1.83);wait(2.09);

    E.scene('lane',{tr:'whip'});E.scroll(894,0);cue('rush',.94);
    m=miso(546,'determined');stache=moustache(m).set({size:.94});stride(m,12.1,894);
    f=fizz(986,385,'scared',1);({b,p}=lift(1414,643,217,.43));
    p.set({wet:.32,lx:-1,ly:.48,smile:-.23,purse:.85,open:.72});
    m.arms('reach').look(b);f.look(b);hover(f,3.93,27);shot(975,485,1.16,-3);
    // Three 4-beat bounds, first chased, then neck and neck, then over Miso.
    const bar=4/3;
    for(const [i,x,h] of [[0,1344,217],[1,1381,320],[2,1249,437]]){
      spring(b.v('x'),G,.81+i*.08);arc(b,x,643,h,bar);
      m.tw({x:643+94*i},bar,'out2');p.tw({ly:i%2?1:-.58},.27);
      f.tw({x:947-i*124,y:317+i*37},bar);
      if(i===1){dolly(1066,491,1.35,bar,3);m.face('grin').voice('aha');}
      if(i===2){m.face('oh').look(1,-1);f.tw({x:494},bar);dolly(931,412,1.07,bar);}
      wait(bar);
    }
    spring(1249,G);arc(b,1140,643,406,bar);p.tw({reach:.8},.4);
    m.tw({x:1074},bar).face('determined').arms('up');m.look(0,-1);
    fly(f,569,461,1.16,47);f.face('gulp');wait(bar*.52);
    // He reaches the shadow first. The ball squashes him flat, then acts as a wheel.
    m.face('shock').voice('gasp').tw({sy:.52,sx:1.3},.43,'in');dolly(1040,473,1.16,.57);
    wait(bar*.48);spring(1140,G,1.18);m.tw({sy:.19,sx:1.48},.14,'out').face('ouch').arms('out');
    sound('splat',.46,.71,1010);b.tw({x:1093,y:556},.32,'out2');f.face('shock').arms('out');
    wait(.38);m.tw({sy:1,sx:1,x:934},.54,'elastic').sfx('spring',{gain:.64});
    arc(b,1405,643,385,1.62);dolly(1082,370,1.02,.55);
    f.face('oh').voice('ooh');fly(f,657,323,1.47,44);wait(1.62);
    spring(1405,G);b.tw({x:1282},2.07);b.osc('slope',.16,.93,4.19).osc('y',9,3.4,4.31);
    m.face('determined').arms('reach');m.tw({x:1063},1.02);f.look(b).arms('point');
    stache.osc('rot',11,3.2,3.65);sound('roll',.26,.88,1330,3.6);
    // A somersault lands the baker running on top of the moving bubble.
    m.tw({sy:.74},.24);wait(.29);
    m.tw({sy:.78,x:1298},1.26,'out2').keys('y',[[.76,307,'out2'],[1.31,430,'in']]);
    m.spinBy(1,1.24,'io').sfx('jump',{gain:.47});f.face('star');
    dolly(1179,396,1.03,1.19,-2);wait(1.32);
    wobble(b,p,.66);m.squash(.15).tw({lean:0},.19).face('shock').arms('out');
    m.osc('rot',16,1.22,2.59).osc('y',9,3.4,2.59);p.tw({ly:-1,lx:0,open:.74},.36);
    fly(f,818,523,1.57,49);f.arms('out').voice('eek');wait(1.18);
    m.face('smug').arms('hips').voice('hum',{dur:.94});dolly(1173,386,1.09,1.2);wait(1.21);
    E.scroll(0,.92);cue(null);sound('skid',.74,.76);m.face('shock').arms('up');
    b.moveTo(2116,643,1.22,'in');f.tw({x:664},.85);m.tw({x:1040,y:347},.73,'out2');f.face('gulp');hover(f,2.67);wait(1.03);
    m.look(0,1);sound('blink',.48);wait(.56);
    m.tw({size:1,sy:1,y:G},.52,'in').sfx('slideDown');dolly(982,560,1.35,.53);wait(.52);
    m.squash(.45,.78).face('dizzy');E.fx('dust',[1040,G],{s:1.37});sound('thud',.58);E.cam.shake(11,.36);
    f.tw({tilt:16},.31).face('sus');wait(.84);
    m.face('oh').look(1,0);f.turn(1).face('shock').look(1,0);sound('horn',.35,.94,1637);wait(.81);

    // A parasol opens rib by rib. Turning it over converts it into a catcher's mitt.
    E.defProp('parasol',{w:620,h:412,stretch:false,shadow:false,params:{spread:1,fold:0},draw(c,P){
      const k=clamp(P.spread);
      c.save();c.translate(0,-361*P.fold);c.scale(1,1-P.fold*.986);
      path(c,'M0-361V-40Q0 8-38-8Q-57-16-46-36',null,ink,22);
      path(c,'M0-361V-40Q0 8-38-8Q-57-16-46-36',null,gold,10);
      c.restore();c.translate(0,-365);c.scale(.12+.88*k,1+.55*(1-k));
      for(let i=-2;i<=1;i++){
        const u=i*151,v=u+151;
        c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(u*.84,11,u,161);c.quadraticCurveTo((u+v)/2,109,v,161);
        c.quadraticCurveTo(v*.84,11,0,0);paint(c,i%2?'#ff6573':'#ffd455',ink,6);
        ell(c,u,161,8,10,gold,ink,4);
        c.beginPath();c.moveTo(u*.92,125);c.quadraticCurveTo((u+v)*.46,78,v*.92,125);paint(c,null,cream,6);
      }
      ell(c,302,161,8,10,gold,ink,4);
      ell(c,0,-3,15,19,'#ffae39',ink,5);
      for(let i=-1;i<=1;i+=2)heart(c,i*58,71,18,cream);
    }});
    const para=(x,y,size=1,k=1)=>E.prop('parasol',x,y,{layer:1050,size,spread:k});
    function open(u){
      u.tw({spread:1},.36,'out').squash(-.08).sfx('snap',{gain:.57,pitch:.82});
      at(.16,()=>sound('boing',.42,1.43,u.pos()[0]));
    }
    mark('Catch it, Captain!');E.scene('pier');cue('tiptoe',.87);
    a=crab(1279);a.set({lx:-1});u=para(1385,825,.75,0);shot(1312,701,2.22);
    a.tw({pinch:.75,ly:-1},.34);u.tw({rot:10},.67);clap(a,2);wait(.97);
    open(u);a.hop(1,49,.4).tw({happy:1},.19);dolly(1339,654,1.91,.9);wait(1.02);
    a.tw({lx:0,ly:1},.42);u.tw({rot:-9},.83);sound('voice:dot:hum',.34,.84,1260,1.1);wait(1.23);
    sound('boing',.4,.69,211);a.tw({lx:-1,ly:0,happy:0},.1).squash(-.11);wait(.86);
    {const start=E.t;
      E.custom((c,t)=>{const k=clamp((t-start)/1.49);ell(c,1200*k+118,855,k*278,42*k,'#48295944');},{z:1,dur:1.49});}
    sound('roll',.32,.76,410,1.46);a.tw({ly:-1},.31).jitter(4,.69);dolly(1169,672,1.58,1.27);wait(1.09);
    cue('teeter');shot(1014,503,1.16);({b,p}=lift(-214,644,219,.43));
    p.set({wet:.42,lx:1,ly:1,smile:-.68,open:.51});
    arc(b,573,644,261,1.53);u.tw({rot:-65},.48).moveTo(1221,798,.49);a.hop(2,29,.32);
    sound('swish',.42,.87);wait(1.54);spring(573,G);
    // Flip the parasol high, handle first. The crab braces for the catch.
    arc(b,1085,422,343,2.21);u.tw({rot:-180,x:1084,y:259,size:1.07},1.37,'back').tw({fold:1},.54);
    at(1.27,()=>u.layer(3190));
    a.moveTo(1092,G,1.32).tw({pinch:1,ly:-1},.53);sound('whistleUp',.37,.8);
    dolly(1054,431,1.09,1.63);wait(2.21);
    spring(1085,621,1.12);u.tw({y:357},.27,'out2');b.tw({y:514},.27,'out2');
    a.squash(.33);sound('stretch',.4,.74,1011);wait(.29);
    u.keys('y',[[.4,287,'out'],[.71,321],[1,298]]);b.keys('y',[[.4,438,'out'],[.71,470],[1,451]]);
    p.tw({eye:1,lx:0,ly:1,open:0,smile:.2},.5);a.tw({happy:1},.21);clap(a);
    dolly(1096,558,1.44,1.32);wait(1.53);
    // The upside-down dome teeters over the sailor's head. Each correction
    // is a little later, until a paw and a wing arrive from opposite sides.
    cue('gears');m=miso(-237,'scared');stache=moustache(m).set({size:.94});
    f=fizz(2100,417,'determined');shot(985,506,1.17);
    for(const [x,k,d] of [[922,-7,1.43],[1282,9,1.49],[867,-12,1.24],[1102,0,1.23]]){
      b.tw({x,y:451+abs(k)*1.38,slope:k/35},d).osc('surf',4,1,d);
      u.tw({x:x+5.7*k,rot:-180+k},d);
      at(.16,()=>{a.moveTo(x,G,d-.16).tw({lx:Math.sign(k)},.15);clap(a,2,.24);});
      p.tw({lx:-Math.sign(k),ly:.52,open:abs(k)/14},d*.43);
      sound('creak',.34,1.03+k*.028,x);
      if(k===-12){m.runTo(449,1.55);fly(f,1514,583,1.64,76);}
      if(!k){m.arms('reach').face('gulp');f.arms('reach');dolly(1026,499,1.24,1.23);}
      wait(d);
    }
    m.face('happy').voice('phew');f.face('happy').arms('out').bounce(12,3,.82);peek(p);
    a.tw({happy:1,lx:0},.31);wait(1.24);
    // The gold tip sits exactly underneath the film.
    shot(1091,694,3.14);a.tw({ly:-1,happy:0},.41);b.tw({y:469},1.14,'in');
    sound('stretch',.45,.85,1102);cue(null);wait(1.07);
    sparkle(1102,673,38);p.tw({ly:1,smile:-.65},.13);wait(.64);
    shot(1024,532,1.3);
    p.detach().layer(1230);pop(b);p.squash(-.16).tw({y:325},.83,'out2');
    u.tw({rot:5,x:1192,y:809,size:.75,fold:0},.63,'out2');a.tw({pinch:1},.15);
    m.face('shock',.06).arms('up');f.face('ouch').arms('cover');
    // The umbrella saves the smallest bystander. The pink sugar washes off.
    function deluge(x,y,tx,ty,d,n=48){
      const start=E.t;
      E.custom((c,t)=>{
        for(let i=0;i<n;i++){
          const k=(t-start-.24*hash(i))/d;
          if(k<0||k>=1)continue;
          const dx=(hash(i+.11)-.5)*161;
          const u=lerp(x,tx,k)+dx,v=lerp(y,ty,k)-4*k*(1-k)*hash(i+7)*219;
          drop(c,u,v,(8+20*hash(i+.74))*sin(PI*k)**.48);
        }
      },{dur:d+.26,z:3300});
      sound('splash',.54,.75,x);at(d,()=>{E.fx('splash',[tx,ty],{s:1.51});sound('splash',.52,1.15,tx);});
    }
    deluge(1102,590,620,533,.81);deluge(1130,590,1480,671,.76,24);
    wait(.62);m.face('ouch',.04).jitter(9,.49).squash(.23,.66);stache.tw({size:.025,y:877},.47);
    f.shake(7,.42);E.cam.shake(10,.32);wait(.67);
    stache.hide();cue('deflate');u.tw({rot:-14},.49);a.tw({happy:1},.31);clap(a,3);
    f.face('deadpan');p.tw({wet:.6,shy:1,ly:.68,lx:-1},.51);
    dolly(735,494,1.73,1.11);glance(m,1.37);wait(1.75);

    // In the quiet after the splash, the little parasol stretches wide enough for two.
    // Fizz can't stop the rain. He can sit in it too.
    mark('Under one umbrella');E.scene('pier',{time:'sunset',tr:'fade',trDur:1.18});cue('missing',.86,.54);
    m=miso(438,'sad');p=puff(927,548,.84,{eye:.84,smile:-1,shy:.88,wet:.8,tears:.91,ly:.8});
    f=fizz(1430,753,'sad');a=crab(653);u=para(734,804,.64);
    shot(953,516,1.14);sound('wind',.13,.9,557,8.3);
    m.arms('beg',0).look(p);f.look(p);a.set({lx:1,ly:-1});u.tw({rot:18},1.68);
    p.tw({y:653},2.49).osc('rot',3.5,.57,2.48);
    dolly(1063,642,1.93,2.81);wait(2.53);
    call(p,false,.62,.39);p.tw({lx:0,ly:-1},.69);
    f.tw({tilt:9},.61);hover(f,3.64,11);wait(2.17);
    p.tw({ly:.83,eye:.04},.8);drip(p,922,852,.72,.94);
    at(.9,()=>drip(p,969,853,.73,.78,21));sound('voice:dot:sigh',.35,.94,923);
    dolly(1071,679,2.06,1.64);wait(1.74);
    fly(f,1164,G,1.59,13);f.arms('beg').look(p);
    a.tw({x:755},.94);u.tw({x:836,rot:25},1.17);dolly(921,633,1.4,1.74);wait(1.82);
    f.tw({tilt:17},.53).voice('hmm',{gain:.56,dur:.89});m.face('think').look(u).tw({tilt:-11},.51);
    f.look(u);wait(1.12);
    // Slide the handle across the planks, then pull it over both friends.
    a.tw({pinch:1},.15);u.moveTo(1092,815,1.42).tw({rot:1,size:1.36},1.46,'out2');
    f.arms('point').tw({x:1191,tilt:0},1.46);p.tw({eye:1,ly:-1,shy:.33},1.23);
    sound('swish',.29,.62,983);dolly(1104,554,1.79,1.41);wait(1.66);
    u.layer(-550).tw({rot:-4},.81);f.face('smile').arms('hug').tw({x:1169,tilt:-11},.83);
    p.tw({x:963,lx:1,ly:.4,wet:.36,tears:0,eye:.01,smile:.72,shy:.3},1.21);
    f.tw({eo:.04},.56).voice('aww',{gain:.48});E.fx('hearts',[1037,611],{n:3,dur:2.22});
    dolly(1142,588,1.91,1.83);wait(2.24);
    // The captain checks the bare chin. Something is missing.
    shot(546,626,1.74);a.tw({x:673,lx:-1},.73);clap(a,2);
    m.face('oh').arms('think').look(0,1);m.tw({tilt:8},.54);wait(.98);
    m.arms('cover').tw({tilt:-3},.42).voice('huh');a.hop(1,41,.52);wait(.85);
    m.tw({turn:0,tilt:0},.34).face('sus',{ly:1});sound('blink',.44);wait(.77);
    a.tw({x:-160},1.27,'in');m.turn(-1).look(a).arms('down');sound('run',.24,1.31,437,1.48);
    dolly(344,636,1.79,1.33);wait(1.59);
    // The captain has saved the very first candy puff.
    cue('tiptoe',.79);sweet=E.prop('floss',-142,649,{size:.56,layer:1110});
    a.tw({x:159,ly:-1,lx:1},1.17,'out2');sweet.tw({x:159},1.17,'out2').osc('y',7,3.43,1.19);
    m.face('oh').look(sweet).arms('point');sound('roll',.16,1.57,128,1.76);wait(1.31);
    a.tw({pinch:1,happy:1},.18);sweet.arcTo(...m.anchor('handR'),101,.7,{land:false}).tw({rot:360},.67);
    sweet.sfx('pop',{gain:.52});wait(.72);
    sweet.attach(m,'handR',{dy:-29}).set({rot:0});m.squash(.08).face('think').look(sweet).voice('hmm');
    dolly(364,566,2.08,1.13);wait(1.23);
    m.face('scheme').look(0,0).tw({turn:0},.3);sound('ding',.38,.88,451);wait(.87);
    sweet.detach().layer(2560).moveTo(...m.anchor('nose'),.45,'in').tw({sy:.34},.45);
    m.arms('cover').face('ouch');sound('stretch',.51,1.1,363);wait(.46);
    sweet.hide();stache=moustache(m);E.fx('poof',m,{anchor:'mouth',col:'#ffb3d0',s:.6});m.squash(.16);
    sound('pat',.54);wait(.63);
    m.arms('hips').face('smug');stache.tw({rot:15},.23,'back');sound('squeak',.44,.88,375);wait(.97);

    mark('A giggle in colour');shot(948,575,1.27);
    m.turn(1).tw({turn:.5},.29).sneakTo(605,1.84);a.tw({x:315},1.62);
    f.face('oh').look(m);peek(p).tw({lx:-1,ly:-.54,smile:-.26,wet:.34},.53);
    sound('voice:miso:hey',.47,.78,508);wait(2.08);
    // An extravagant bow. The moustache bows a beat later.
    shot(854,591,1.86);m.tw({turn:0,tilt:12,sy:.74},.56,'in').arms('out');
    stache.tw({rot:0},.36);sound('swish',.25,.71);wait(.59);
    stache.tw({rot:84},.23,'back');sound('spring',.44,1.4);wait(.69);
    m.tw({sy:1,tilt:0},.58,'elastic');stache.tw({rot:0},.51,'elastic');
    p.tw({shy:1,eye:.67,smile:.44},.28).shake(4,.85);sound('voice:dot:snicker',.39,.94,971);
    wait(1.06);
    // A bare chin, a pink eyebrow, then a very small flying moustache.
    cue(null);m.face('sus').look(0,-1).tw({sy:.87},.3);
    stache.osc('rot',16,5,.41);sound('windup',.39,1.45,571);wait(.33);
    m.tw({sy:1},.34,'elastic');stache.detach().layer(2450).turn(1);
    arc(stache,966,565,177,1.47).tw({rot:720,size:.71},1.42,'out2');
    m.arms('up').look(1,-1).voice('oof');sound('whistleUp',.45,1.35);f.tw({tilt:0},.3);
    dolly(902,548,1.78,1.35);wait(1.47);
    stache.attach(p,'face',{dy:-45}).set({rot:0,size:.73});p.squash(.21).tw({eye:1,ly:-1,lx:0,shy:.2},.27);
    f.face('shock').look(p);sound('pat',.54,1.32);wait(.77);
    stache.detach().moveTo(970,684,.38,'bounce');sound('slideDown',.38,1.54);
    p.tw({ly:1},.28);m.face('deadpan').arms('down');wait(.45);
    stache.attach(p,'mouth',{dy:6}).set({size:.75,rot:0});stache.osc('rot',19,4,.86);
    m.tw({turn:0},.26);glance(m,1.03);p.tw({smile:1},.62);sound('squeak',.36,1.43,942);wait(1.18);
    cue('sprinkle');giggle(p,2.23);f.laugh(1.89);m.face('joy').laugh(1.62);
    p.tw({y:511},2.16,'out2');u.tw({rot:51,x:1395},1.61).tw({spread:0},1.21);
    dolly(954,571,1.39,1.76);wait(1.75);
    stache.detach().tw({x:712,y:912,rot:181},1.36,'in').tw({size:0},1.29,'in');
    sound('pfft',.44,1.13,835);wait(.69);
    m.face('happy').arms('hips');p.tw({ly:.69,lx:1},.26);f.face('oh').jitter(3,.35);
    m.walkTo(419,1.2,{keepDir:true});shot(1137,587,2.05);f.tw({x:1236},.74).tw({puff:.63},.24).voice('hic');wait(.46);
    f.tw({puff:0},.24).squash(.17);b=bubble(1167,716,95);
    b.moveTo(965,732,.87,'out2');p.tw({ly:1,lx:0,purse:.8,open:.62},.42);wait(.92);
    drip(p,965,643,.68,1.09);f.face('think').look(b);m.face('oh').look(b);wait(.68);
    b.squash(.22);littleBow(966,740,76,3.27);sparkle(995,675,49);
    f.face('star').arms('beg').voice('ooh');p.tw({reach:.87,open:.8,smile:1,purse:0},.35);
    dolly(1110,612,2.44,1.29);wait(1.64);
    f.look(p).tw({tilt:17},.53);p.tw({lx:1},.36);wait(.85);
    f.face('grin').arms('point').voice('aha');b.tw({y:591,x:838},1.38);
    dolly(865,560,1.47,1.18);wait(1.3);pop(b);m.face('happy').nod();
    a.tw({x:780},1.32).hop(4,31,.33);fly(f,1347,554,1.24,35,{back:true});p.moveTo(945,366,1.83);
    shot(954,515,1.21);wait(1.88);

    // Build a call big enough to see. Each new colour is sounded by a
    // droplet on a different bubble. Rising thirds become the orchestral cue.
    E.defTune('rainbow',{bpm:108,ch:'C Am F G7 C Em F G7 Am Em F C Dm Em F.G7 C',peak:.54,
      bass:['hold','tuba',.24],comp:['arp','marimba',.17,.25],drums:'none',
      parts:[
        part('strings',.26,-.09,`
          E4:6 G4:2 | A4:4 E4:4 | F4:6 A4:2 | G4:6 B4:2 | C5:6 B4:2 | G4:4 B4:4 | A4:6 C5:2 | D5:4 G4:4 |
          A4:2 C5:2 E5:4 | B4:3 G4:1 E4:4 | F4:2 A4:2 C5:2 A4:2 | G4:4 E4:4 | F4:4 A4:4 | G4:4 B4:4 | A4:2 C5:2 D5:2 B4:2 | E5:6 C5:2`,1),
        part('musicbox',.28,.2,`
          C5:2 E5:2 A5:4 | R:4 E5:2 C5:2 | A4:2 C5:2 F5:4 | R:4 D5:2 G5:2 | E5:2 G5:2 C6:4 | B5:4 G5:4 | A5:3 F5:1 E5:2 C5:2 | D5:4 R:4 |
          C5:2 E5:2 A5:4 | R:8 | A5:4 G5:2 F5:2 | E5:2 G5:2 C6:4 | D5:2 F5:2 A5:2 F5:2 | E5:2 G5:2 B5:2 G5:2 | F5:2 A5:2 B5:1 C6:1 D6:2 | C6:4 G5:2 E5:2`),
        part('clar',.265,-.22,`
          R:8 | E4:2 C4:2 A3:4 | R:8 | D4:2 B3:2 G3:4 | R:2 E4:2 G4:2 A4:2 | B4:3 A4:1 G4:4 | F4:2 A4:2 C5:4 | B4:3 A4:1 G4:4 |
          C5:4 E5:4 | B4:2 G4:2 E4:4 | C4:2 F4:2 A4:2 C5:2 | G4:4 E4:4 | A4:6 F4:2 | B4:6 G4:2 | A4:2 F4:2 G4:2 B4:2 | C5:6 R:2`),
        part('glock',.13,.34,'R:8 | R:8 | R:8 | R:6 B5:2 | C6:4 R:4 | R:8 | F5:2 A5:2 C6:4 | G5:4 D5:4 | R:8 | R:8 | R:8 | R:8 | R:8 | R:8 | F5:4 G5:4 | C6:4 R:4')
      ]});
    function fireflies(d,n=48){
      const start=E.t;
      E.custom((c,t)=>{
        const u=t-start, fade=clamp(u*.61)*clamp((d-u)*.71);
        for(let i=0;i<n;i++){
          const k=hash(i+2),x=k*2300-200+38*sin(u*1.2+i),y=1180-(hash(i)*1603+u*(41+61*hash(i+.3)))%1470;
          const a=fade*(.5+.5*sin(t*(2+hash(i))+i)),r=4+6*hash(i+8);
          c.globalAlpha=.79*a;glow(c,x,y,3*r,'#ffdb97',.5);
          if(i%3)twinkle(c,x,y,r,'#fff8be',i+t*.42);else ell(c,x,y,.56*r,.56*r,cream);
        }
      },{dur:d,z:1620});
    }
    function jewel(x,y,r,k=0){
      const b=E.prop('lift',x,y,{size:.013,shine:k});
      b.tw({size:r/250},.47,'back').sfx('bubble',{gain:.41,pitch:.89+r/300});return b;
    }
    function sing(b,n){
      const [x,y]=b.pos();
      b.tw({shine:1},.58,'out2').squash(.18,.83);
      pluck(n,x,.71);sound('ding',.5,2**((n-91)/12),x);
      E.fx('sparkle',[x,y],{r:108,n:11,dur:1.29,s:.67});
    }
    mark('The rainbow call');E.scene('pier',{time:'sunset'});cue('together',.83);
    m=miso(387,'grin');a=crab(959);f=fizz(1487,536,'happy');p=puff(901,338,.8,{ly:.9,lx:1});
    shot(948,515,1.18);a.tw({ly:-1,happy:.91},.24);clap(a,3,.45);
    m.arms('point').look(p);hover(f,1.81);bob(p,3.6);
    p.tw({ly:1,lx:0,reach:1},.5);wait(1.59);
    f.face('oh').tw({puff:.51,tilt:-8},.57);dolly(1150,444,1.55,.86);wait(.91);
    sneeze(f,2);let choir=[];
    for(let i=0;i<3;i++){
      const x=693+265*i;const s=jewel(1416,416,87+i*9);
      s.moveTo(x,645,1.43-.19*i,'out2');choir.push(s);wait(.29);
    }
    dolly(942,498,1.27,.95);m.face('happy').arms('out');p.moveTo(693,336,1.16);
    f.face('happy').look(choir[0]);wait(1.24);
    cue(null);shot(931,499,1.27);
    for(const [i,n] of [72,76,81].entries()){
      const s=choir[i],x=s.v('x');p.tw({eye:.04,smile:1,open:.9,shy:.71,reach:0},.22).squash(.14);
      a.tw({lx:i-1},.25);clap(a,1);
      sound('voice:dot:hic',.39,.98+.14*i,x);wait(.23);
      drip(p,x,558-i*9,.61,.83);wait(.61);
      sing(s,n);peek(p);s.osc('y',7,.77,3.87);
      if(i<2)arc(p,x+265,336,56,.94);else p.tw({ly:-1,reach:.8},.66);
      wait(.98);
    }
    cue('rainbow',.91,.33);const beat=60/108;
    fireflies(18);shot(960,482,1.12);p.moveTo(969,291,1.76);bob(p,5.2);
    m.look(1,-1).face('star').arms('cheer');f.face('joy').arms('cheer').voice('yay');
    for(let i=0;i<3;i++)at(i*beat,()=>{
      const s=choir[i];s.tw({x:666+i*300,y:-224},beat*6.66,'in').osc('x',39,.63,beat*6.66);
      sound('slideUp',.27,.68+i*.09,s.pos()[0]);E.fx('sparkle',s,{r:143,n:13,dur:3.22,s:.58});
    });
    fly(f,1334,323,2.97,5);a.hop(2,44,.59);p.tw({lx:-1,ly:-1},1.14);dolly(963,339,1.14,3.56);
    wait(8*beat);
    // Above the sea mist. Hand-painted cloud banks at three depths
    // drift in opposite directions as the camera rises through the gap.
    E.defPlace('afterglow',{bounds:[-490,-250,2400,1300],noShadow:true,sky(c,t,o,cam){
      c.fillStyle=vgrad(c,-70,1057,['#372e82','#8852ba','#ff8d99','#ffd37b','#fff4cc']);
      c.fillRect(0,0,1920,1080);
      const x=1240-cam.cx*.25,y=779-cam.cy*.15;
      glow(c,x,y,663,'#ffdc88',.84);ell(c,x,y,162,162,'#ffeb96');ell(c,x,y,144,144,'#fffbce');
      for(let i=0;i<87;i++){
        const xx=hash(i)*1920,yy=hash(i+2)*703,k=sin(i+2.4*t);
        if(i%4)ell(c,xx,yy,2.5+k,2.5+k,'#fffaf2b3');else twinkle(c,xx,yy,9+6*k,cream,.2);
      }
      for(let j=0;j<3;j++){
        const y0=781+130*j-(cam.cy-540)*(.24+.17*j);
        for(let i=-2;i<=12;i++){
          const xx=((i*224+3600+(j===1?-17:12)*t+67*j)%3200)-500;
          const yy=y0-abs(xx-960)*(.13+j*.02)+31*sin(.63*t+i+9*j)+43*hash(i*j+7);
          const r=102+hash(i+j*.7)*144;
          ell(c,xx,yy+127,r*1.23,r,'#ffe7c0');
          ell(c,xx,yy+145,r*1.26,r,vgrad(c,yy-r+119,yy+130,
            j===0?['#ffdbb9','#ff93ac']:j===1?['#ffbabb','#be77c7']:['#ff9bb5','#7663ba']));
        }
      }
    }});
    E.scene('afterglow');q=puff(1399,431,1.38,{mom:true,smile:-.79,lx:-1,ly:1,wet:.39,shy:.73});
    shot(1067,556,1.09);q.moveTo(1303,495,beat*8);bob(q,beat*16,23);
    choir=[];fireflies(16);
    for(let i=0;i<3;i++)at(i*beat,()=>{
      const s=jewel(613+168*i,1206,74+i*8,1);choir.push(s);
      s.tw({y:273+119*i},beat*5.15,'out2').osc('x',28,.68,5.11);
      s.osc('y',12,.52,6.1);E.fx('sparkle',s,{n:11,r:141,s:.6,dur:3.1});
    });
    dolly(1039,429,1.32,beat*6.61);
    at(beat*2.4,()=>q.tw({ly:0,eye:1.11,open:.69,purse:.8,shy:0},.54));
    wait(8*beat);
    choir.forEach((s,i)=>at(i*beat,()=>{pop(s);pluck([72,76,81][i],s.pos()[0]);}));
    q.tw({ly:-.48,lx:-1,smile:.94,open:.83,reach:.91,wet:0},1.21);
    at(beat*2,()=>q.tw({ly:1},.41));wait(4*beat);
    call(q,true,beat);dolly(1222,509,1.7,beat*3.2);wait(4*beat);
    q.tw({x:882,y:1370,rot:-21},beat*4,'in');breeze(1359,413,-341,697,1.99);
    dolly(968,585,1.03,beat*3.7);wait(4*beat);

    // The answer rolls down to the pier. Tiny arcs merge in the evening sun.
    E.scene('pier',{time:'sunset'});m=miso(330,'oh');a=crab(905);f=fizz(1394,556,'oh');
    p=puff(926,423,.86,{ly:-1,purse:1,open:.56});shot(922,493,1.22);
    m.look(1,-1).arms('out');f.look(.71,-1);hover(f,beat*8);
    p.tw({ly:-1,lx:.68,smile:1,purse:.07,reach:1,open:1},beat*2).bounce(31,1.8,beat*4);
    sound('voice:dot:yay',.51,.97,921);a.tw({pinch:1,ly:-1},.15);
    dolly(949,462,1,beat*3.9);wait(4*beat);
    {const start=E.t;E.custom((c,t)=>{
      const u=t-start;bow(c,960,800,654,T.EASE.io(clamp(u/(beat*7.85))),clamp(u*2),t);
    },{z:-224});}
    sound('harp',.57,.74,539);at(beat*3.6,()=>sound('magic',.5,1.04,1221));
    p.moveTo(891,265,beat*6);p.tw({lx:-1},.33);at(beat*3.46,()=>p.tw({lx:1},.54));
    fly(f,1332,482,beat*5,72);m.face('star').arms('up').look(1,-1);
    fireflies(11.7,63);f.face('star').look(p);a.hop(3,54,beat);wait(8*beat);
    m.cheer(1.53);a.tw({happy:1},.31);clap(a,4);f.cheer(1.66);
    p.tw({y:-304},beat*5.16,'in').osc('rot',15,.72,2.8);
    E.fx('sparkle',p,{n:18,r:218,dur:3.43});dolly(964,381,1.15,beat*5.8);
    at(beat*1.87,()=>fly(f,1224,-210,beat*4.18,3));wait(6*beat);

    mark('Home in the clouds');E.scene('afterglow');cue('home',.98,.54);
    E.custom((c,t)=>bow(c,944,1136,696,1,.93,t),{z:-424});
    fireflies(23,65);p=puff(423,1218,.87,{smile:1,reach:1,open:.81,lx:1,ly:-1});
    q=puff(1534,-310,1.68,{mom:true,lx:-1,ly:1,open:.48,smile:.77,reach:.73});
    shot(982,544,1.01);p.moveTo(663,543,2.92,'out2');q.moveTo(1302,377,2.78,'out2');
    sound('wind',.15,.91,980,5.67);dolly(1004,466,1.31,3.37);wait(3.39);
    // No dialogue. First a question, then a real answer in the same shot.
    call(p,false,.3125,.53);p.tw({ly:-.32},.31);q.tw({shy:.2},.4).osc('y',15,.62,2.34);
    wait(1.36);call(q,true,.3125,.52);p.tw({shy:.87,eye:.1},.37);wait(1.38);
    p.moveTo(902,529,1.48).tw({rot:-12,reach:1,shy:0},.68);
    q.moveTo(1208,433,1.48).tw({rot:11,eye:0,smile:1,open:.81,reach:0},.94);
    p.layer(2350);dolly(1063,435,1.52,1.82);wait(1.39);
    p.squash(.14,.85);q.squash(.09,.88);
    sound('kiss',.38,.83,1071);E.fx('hearts',[988,362],{n:6,dur:2.53});
    bob(p,3.66,13);bob(q,3.66,13);wait(2.35);
    f=fizz(-170,676,'love',1);fly(f,518,548,2.47,101);f.arms('beg').look(p);
    dolly(953,482,1.18,2.59);peek(p).tw({lx:-1,ly:.1,rot:3},.63);q.tw({eye:1,open:.46,lx:-1,ly:.6,rot:0},.83);wait(2.54);
    f.voice('aww',{gain:.56});hover(f,4.7,14);p.moveTo(842,539,1.1);q.moveTo(1346,455,1.49);
    wait(1.4);
    // Copy me, once more. This time all three know the game.
    f.face('oh').tw({tilt:22},.23,'back').arms('out');pluck(64,518);wait(.55);
    p.tw({rot:-22,open:.68,reach:.83},.28,'back');pluck(76,849);wait(.56);
    q.tw({rot:-22,open:.68,reach:1},.31,'back');pluck(52,1312);wait(.86);
    f.face('grin').tw({tilt:-21},.26).arms('cover');pluck(67,518);wait(.38);
    p.tw({rot:21,shy:1,reach:0},.24);pluck(79,841);wait(.39);
    q.tw({rot:21,shy:1,reach:0},.3);pluck(55,1344);wait(.81);
    f.tw({tilt:0},.39);p.tw({rot:0},.4);q.tw({rot:0},.41);
    f.laugh(1.72);giggle(p,1.88);beam(q).bounce(15,4,1.86);
    dolly(994,518,1.12,1.9);wait(2.08);

    // One ride home. Follow the tangent of the rainbow with a short delay
    // on the body roll, then let the wings catch the air at the bottom.
    mark('Down the rainbow');cue('float',.94);
    q.tw({x:1396,y:263,rot:-7},2.5);p.tw({x:938,y:232,rot:8},2.34);
    f.face('happy').wave(1.74).voice('yay');hover(f,2.1);peek(q);p.tw({reach:1,lx:-1,ly:1},.64);
    E.fx('hearts',[1102,246],{dur:2.37});dolly(979,456,1.06,2.43);wait(2.54);
    f.tw({tilt:13},.41).look(1,1).arms('point').face('oh');sound('ding',.43,.74,567);wait(.88);
    const rail=t=>{const a=(-119+109*t)*PI/180;return [944+780*cos(a),1136+780*sin(a)];};
    arc(f,...rail(0),66,1.09);f.arms('up').face('joy');sound('hop',.6,1.29,502);
    p.tw({x:1104,y:-200},2.8,'io');q.tw({x:1597,y:-306},2.31,'io');
    dolly(831,364,1.37,1.07);wait(1.08);
    f.tw({fly:0,rot:-12},.21).squash(.16).arms('out');
    sound('roll',.18,1.17,1012,4.63);sound('harp',.41,1.02,534);
    const ride=3.99;
    for(let j=0;j<48;j++){
      const k=(j+1)/48,h=.38*k+.62*k*k,[x,y]=rail(h);
      at(j*ride/48,()=>{
        f.tw({x,y,rot:-18+66*h},ride/48,'lin');
        if(j%2===0){
          const col=spectrum[(j/2)%7];
          E.fx('sparkle',[x-26,y],{col,r:89,n:6,s:.62,dur:.7});
          if(j%6===0)pluck([72,76,81,79,76,72,67,64][j/6],x,.34);
        }
      });
    }
    dolly(1154,337,1.46,ride*.59,-4);
    at(ride*.48,()=>f.voice('yay',{pitch:1.1,dur:1.32}));
    at(ride*.59,()=>dolly(1585,782,1.24,ride*.41,5));
    wait(ride);f.tw({x:2266,y:1430,rot:22,fly:1},.88,'in').sfx('swish',{gain:.55});wait(.85);
    E.scene('pier',{time:'sunset',tr:'whip'});
    m=miso(535,'happy');a=crab(975);f=fizz(112,-90,'grin',1);p=puff(1072,284,.76,{smile:1,open:.65,reach:1,ly:1});
    q=puff(1533,224,1.09,{mom:true,lx:-1,ly:1,smile:1,open:.55});
    shot(1006,464,1.08);fireflies(9);
    m.wave(1.42).look(0,-1);a.tw({ly:-1,happy:1},.24);clap(a,3);
    f.set({rot:42}).tw({x:1295,rot:-7},1.58,'out2').tw({y:769},1.58,'in');
    p.tw({x:924,y:367},1.73);bob(q,7.69,14);sound('whistleUp',.29,.75,999);wait(1.6);
    f.squash(.25).tw({rot:0},.4).turn(-1).face('joy').sfx('boing');
    fly(f,1241,618,.99,21);f.voice('yay');m.arms('cheer').face('grin');p.tw({lx:1},.31);
    dolly(1022,485,1.14,1.14);wait(1.21);
    p.tw({x:851,y:482,reach:0,lx:-1},1.47);q.tw({x:1382,y:218},1.27);
    f.face('happy').look(p).wave(1.46);m.look(p).arms('hug').voice('aww');
    dolly(916,472,1.36,1.35);wait(1.58);
    p.tw({x:731,y:528,eye:0,smile:1,shy:.49},1.04);m.face('happy').tw({tilt:16,eo:0},.81);
    E.fx('hearts',[682,483],{dur:2.29,n:4});sound('kiss',.44,.91,765);hover(f,4.8,10);
    dolly(973,470,1.16,1.21);wait(1.68);
    q.tw({y:-248,x:1544},3.51,'in');peek(p);p.tw({x:1024,y:274,reach:1},1.67);
    m.face('happy').tw({tilt:-9},.61).wave(2.71);f.look(1,-1);a.hop(3,43,.52);
    dolly(983,427,1.04,1.84);wait(1.76);
    call(p,false,.33,.48);p.tw({x:1468,y:-266},2.47,'in').osc('rot',7,.82,2.38);
    m.look(1,-1);f.turn(1).wave(2.14);wait(2.52);

    mark('One more stick');E.scene('pier',{time:'sunset',tr:'fade',trDur:.81});cue('bake');
    cart=E.prop('spinner',960);stick=E.prop('stick',960,557,{layer:321});
    sweet=E.prop('floss',960,398,{size:.1,layer:722});
    f=fizz(1277,548,'grin');a=crab(1573);m=miso(478,'happy');
    shot(945,492,1.27);cart.tw({rev:19},2.13,'out2');sweet.grow(.81,1.86,'out2');
    sweet.osc('x',23,2.17,1.84);stick.osc('rot',8,2.17,1.84);m.arms('point').look(sweet).voice('hum',{dur:1.46});
    sound('roll',.25,1.27,959,2.47);hover(f,2.48);f.arms('beg').look(sweet);
    dolly(1138,433,1.88,2.17);wait(2.31);
    sparkle(930,335);f.face('yum').tw({x:1193,lean:.21},.74).arms('reach');wait(.73);
    // A cautious check for eyes. It passes.
    cue(null);sound('wind',.073,.82,1323,6.1);shot(1079,392,2.19);f.face('sus').tw({tilt:21,lean:0},.46);
    sound('scratch',.27,.73,1203);wait(.76);blink(f);wait(.52);
    sweet.osc('rot',4,2.31,.51,{decay:1});sound('creak',.21,1.42,958);wait(.75);
    f.tw({tilt:0},.35).face('grin').voice('phew');wait(.92);
    f.tw({lean:.24,x:1154},.42).face('yum',{mo:1});wait(.43);
    sweet.moveTo(...f.anchor('mouth'),.35,'in').tw({size:.02},.35,'in');sound('munch',.59,1.21,1156);
    wait(.36);sweet.hide();f.tw({lean:0,x:1250},.55,'back').squash(.19);
    let mini=moustache(f).set({size:.02}).tw({size:.56},.34,'back');
    f.voice('gulp');wait(.73);f.face('deadpan',{ly:1});mini.osc('rot',12,3.8,.79);
    sound('squeak',.48,1.21,1245);dolly(1237,412,2.4,.74);wait(1.18);
    shot(937,517,1.21);m.laugh(1.36);a.tw({happy:1},.14);clap(a,4);f.face('smug').arms('hips');
    wait(1.29);
    // Three faraway notes. Miso is ready for that drop this time.
    [72,76,81].forEach((n,i)=>at(.35*i,()=>{pluck(n,433,.49);sound('ding',.26,2**((n-91)/12),433);}));
    m.face('oh').look(0,-1).arms('down');f.look(1,-1).face('happy');
    dolly(507,425,1.68,1.2);wait(1.33);
    sound('wind',.071,.95,474,4.55);m.face('scheme').tw({tilt:-7},.3).arms('up');
    u=para(0,0,.75,0).attach(m,'handR',{dx:8,dy:23,rot:false}).layer(-3).set({rot:-12,size:.04});
    u.grow(1.28,.52,'out');sound('zip',.31,1.43,579);wait(.55);open(u);
    m.face('smug').voice('hum',{dur:.58});dolly(510,395,1.49,.68);wait(.91);
    const tip=u.anchor('base'),ux=tip[0]-98,uy=tip[1]-466;
    const last=E.prop('drop',ux,-69,{size:1.34}).tw({y:uy},.77,'in');
    sound('fall',.36,1.34,ux);wait(.78);
    last.hide();u.squash(.17);sound('drip',.76,.73,ux);E.fx('splash',[ux,uy],{s:.61});wait(.7);
    // A second drop sneaks through a pinhole in the canopy.
    m.face('sus',{ly:-1});f.face('oh');sound('drip',.47,1.18,484);
    let bead=E.prop('drop',509,258,{size:.02}).tw({size:.74},.53,'out2');wait(.58);
    bead.moveTo(...m.anchor('nose'),.47,'in');m.tw({tilt:0},.43);wait(.48);
    bead.hide();m.squash(.13);E.fx('splash',m,{anchor:'nose',s:.36});
    E.defProp('rainstache',{...point,w:210,h:74,draw(c,P){
      for(const s of [-1,1]){
        c.save();c.scale(s,1);c.rotate(.084*sin(P.t*7));
        for(let i=-1;i<8;i++){
          c.beginPath();c.moveTo(2,10+1.95*i);
          c.bezierCurveTo(28,-17+4.9*i,65,38+3.1*i,99,4+i);
          paint(c,null,i<0||i>6?'#512348':spectrum[i],i<0||i>6?5:4.6);
        }
        twinkle(c,78,14,7+4*sin(9*P.t),cream,.48);c.restore();
      }
    }});
    cue('sprinkle');const prize=E.prop('rainstache',0,0,{size:.02}).attach(m,'nose',{dy:9}).grow(1.04,.54,'elastic');
    sparkle(528,578,98);m.face('oh').look(0,1);u.tw({size:.03},.26,'out');at(.3,()=>m.arms('down'));
    dolly(499,536,2.33,.84);wait(1.03);glance(m,1.47);prize.osc('rot',12,3,1.09,{decay:1});
    sound('voice:fizz:laugh',.57,1.04,1365,1.54);wait(1.46);
    m.face('grin').tw({turn:0,tilt:0},.21);sound('ding',.41,1.01,521);wait(.42);
    E.end(m,{r:296,hold:.82});
  }
};
