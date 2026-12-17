// Miso & Fizz • 09. One giant friendship cookie, and every split goes sideways.
module.exports = {
  title: 'The Last Cookie',
  description: 'One giant friendship cookie is left after a busy day in Croissant Cove. Miso wants to share fairly, but Fizz only wants a nibble “just to check.” The cookie becomes a sliding saucer, a wheel down the lane, a frisbee on the pier and a moon aloft — until two equal bubbles bring perfect halves home for tea.',
  tags: 'Miso and Fizz, The Last Cookie, sharing, friendship cookie, red panda, bubble dragon, sailor crab, bakery cartoon, funny cartoon for kids, slapstick, wordless animation, original 2D animation, Tiny Wiggle TV',
  chapters: [
    'One left on the plate', 'Fair shares', 'Just one nibble', 'Cookie on wheels',
    'Frisbee catch', 'A moon for two', 'A new shell', 'Two equal bubbles',
    'Crumbs for the sailor', 'Under the hat', 'Tea for three',
  ],
  thumb: {t:165, text:'LAST COOKIE!', pos:'top', size:100, colors:['#ffe64c','#dc2767']},
  build(E,T) {
    const {miso,fizz,shot,dolly,hover,fly,sneeze,bubble,wrap,burst,glance,spray,stride,K,GY:G}=T;
    const {ell,rr,line,heart,star}=K;
    const w=d=>E.wait(d), later=(d,fn)=>E.at(d,fn), music=(name,vol=1)=>E.music(name,{vol});
    const s=(name,gain=.66,pitch=1)=>E.sfx(name,{gain,pitch});
    const shine=(x,y)=>{E.fx('twinkle',[x,y]); s('ting',.48);};
    const bump=(x,y,g=.66)=>{E.fx('impact',[x,y],{s:.72}); E.cam.shake(10,.22); s('boing',g);};
    const ink='#4a2438', cream='#fff8df', gold='#ffc94a', rose='#ff4f78', cocoa='#c45a2e', glaze='#ffb45a';

    function biscuit(c,r,heartOn=1){
      ell(c,0,6,r*1.02,r*.28,'#9a4828',ink,5);
      ell(c,0,0,r,r,cocoa,ink,7);
      ell(c,0,-6,r*.92,r*.9,glaze);
      ell(c,-r*.28,-r*.38,r*.22,r*.14,cream,null,0,-.7);
      for(let i=0;i<18;i++){
        const a=i*Math.PI*2/18, rr0=r*(.55+.18*(i%3===0));
        const x=Math.cos(a)*rr0, y=Math.sin(a)*rr0-4;
        if(i%4===0) star(c,x,y,11,gold,ink,2,5,.55,a);
        else ell(c,x,y,5,5,i%2?rose:'#ff8ec8',ink,2);
      }
      if(heartOn>.01){
        c.save(); c.globalAlpha*=heartOn;
        heart(c,0,-4,r*.42,rose,ink,5);
        ell(c,-r*.1,-r*.16,r*.08,r*.05,cream,null,0,-.6);
        c.restore();
      }
    }
    E.defProp('giantCookie',{w:360,h:360,stretch:false,params:{heart:1},
      anchors:()=>({center:[0,-180],top:[0,-340],rim:[160,-180]}),
      draw(c,p){ c.translate(0,-180); biscuit(c,168,p.heart); }});
    E.defProp('cookieHalf',{w:210,h:360,stretch:false,params:{side:-1,heart:1},
      anchors:()=>({center:[0,-180],hand:[0,-120]}),
      draw(c,p){
        const side=p.side||p.opts.side||-1;
        c.translate(0,-180); c.save();
        c.beginPath(); c.rect(side<0?-180:-4,-180,184,360); c.clip();
        biscuit(c,168,p.heart); c.restore();
        line(c,[[0,-150],[0,150]],'#9a4828',8);
        for(let i=-2;i<=2;i++) ell(c,side*6,i*36,7,4,cream);
      }});
    E.defProp('crumb',{w:48,h:40,shadow:false,draw(c){
      ell(c,0,0,18,14,glaze,ink,3); ell(c,-4,-4,7,5,cream); star(c,6,2,7,gold);
    }});
    E.defProp('tinyCookie',{w:96,h:96,stretch:false,draw(c){
      c.translate(0,-40); biscuit(c,38,1);
    }});
    E.defProp('saucer',{w:320,h:60,draw(c){
      ell(c,0,-8,148,22,ink); ell(c,0,-12,142,18,'#f3d7a4',ink,5);
      ell(c,0,-18,118,12,cream); rr(c,-40,-34,80,10,5,rose,ink,3);
    }});

    const cookie=(x,y,size=1)=>E.prop('giantCookie',x,y,{size,layer:900});
    const half=(side,x,y,size=1)=>E.prop('cookieHalf',x,y,{side,size,layer:920});
    const crumb=(x,y)=>E.prop('crumb',x,y,{layer:1100});
    const sailor=(x,y=G)=>E.prop('crab',x,y,{layer:650});
    const roll=(obj,t)=>{obj.sfx('roll',{gain:.2,dur:t});};
    let m,f,k,c,stand,plate,ba,bb,hL,hR,pin,bits,soap1,tiny;

    // Closing time. One cookie, two hungry friends, zero plan.
    E.mark('One left on the plate'); E.scene('bakery'); music('bake');
    m=miso(470,'smug'); stand=E.prop('stand',960);
    plate=E.prop('saucer',960,615,{layer:850});
    k=cookie(960,615,.92); f=fizz(2080,620,'happy');
    shot(640,560,1.75); m.arms('hips').look(k).voice('hum',{dur:1.5});
    k.fx('sparkle',{n:12,r:180,dur:2.4}); shine(960,420); w(1.8);
    m.face('grin').nod().arms('out'); dolly(900,500,1.35,1.5); w(1.6);
    shot(960,520,1.8); m.tw({tilt:10},.45).look(k); k.osc('rot',4,1,1.2); w(1.4);
    m.look(0,-1); glance(m,1.3); w(1.8);
    // Proud reveal of the heart icing.
    shot(960,420,2.1); k.tw({heart:1},.3); shine(980,360); m.arms('point').voice('tada'); w(1.6);
    shot(960,480,1.22); fly(f,1380,540,1.7,48); f.face('star').look(k); w(1.8);
    f.arms('beg').voice('ooh'); hover(f,2.8); m.look(f).face('happy').wave(.85); w(2.3);
    shot(1200,390,2.2); f.face('yum').tw({tilt:-12},.4).emote('heart',1.3); w(1.6);
    f.voice('gulp').arms('reach'); hover(f,2); dolly(1100,450,1.6,1.2); w(1.8);
    shot(700,560,1.55); m.arms('point').face('determined').look(k).voice('hmm',{dur:1}); w(1.4);
    m.nod().arms('out'); f.look(m).face('plead').voice('whimper',{gain:.55}); w(1.3);
    music(null); f.face('scheme').look(k).snicker(1.2); w(1.6);
    m.face('smug').arms('hips').look(f); w(1.2);
    E.scene('title',{title:E.meta.title}); music('theme'); s('pop');
    later(.55,()=>s('ting')); w(3.33);

    // Miso measures carefully. The cookie declines to cooperate.
    E.mark('Fair shares'); E.scene('bakery'); music('tiptoe');
    m=miso(500,'determined'); stand=E.prop('stand',960);
    plate=E.prop('saucer',960,615,{layer:850}); k=cookie(960,615,.92);
    f=fizz(1450,640,'plead').layer(900);
    pin=E.prop('pin',0,0,{layer:20}).attach(m,'handR',{dy:40});
    shot(940,520,1.22); f.arms('beg').voice('whimper',{gain:.62}); hover(f,3.5);
    m.look(f).face('smile').nod(); w(1.6);
    m.look(k).arms('point').voice('hmm',{dur:1.1}); dolly(960,500,1.55,1.5); w(1.7);
    // Measure with pin like a ruler.
    shot(960,560,2.15); m.tw({armR:100,tilt:8},.5); pin.tw({rot:-20},.5); s('creak',.4); w(1.3);
    m.tw({armR:130,tilt:-6},.5); pin.tw({rot:25},.5); w(1.2);
    m.face('smug').look(0,-1).voice('aha'); w(1);
    m.tw({armR:150,lean:.18},.22,'snap'); s('swish');
    k.tw({x:1240,y:550,rot:32},.7,'out2'); plate.osc('rot',9,3,.9); s('slideUp',.58);
    m.face('oh').look(1,-1); f.face('oh').look(k); dolly(1140,500,1.45,.85); w(1);
    k.moveTo(1140,615,.55,'bounce').tw({rot:0},.55); bump(1140,615,.52); w(.9);
    // Second try from the other side.
    music('teeter'); m.turn(-1).walkTo(1320,2); f.moveTo(680,560,1.8); hover(f,2.5);
    dolly(1120,540,1.32,1.8); w(2.1);
    m.turn(1).face('determined').look(k).arms('point'); pin.osc('rot',12,3,1.1); w(1.3);
    m.tw({armR:142,lean:.2},.16,'snap'); s('swish');
    k.tw({x:760,y:490,rot:-40},.65,'out2'); s('slideUp',.52); w(.75);
    k.arcTo(960,615,80,.85,{spin:200,land:false}); bump(960,615); plate.squash(.16); w(1);
    // Third try: both push gently — cookie spins in place.
    music('bake'); m.walkTo(780,1.5); fly(f,1180,560,1.4,25); w(1.6);
    m.arms('reach').face('determined'); f.arms('reach').face('determined'); hover(f,1.5);
    dolly(960,560,1.7,1.2); w(1.4);
    m.tw({armR:120},.2); f.tw({armR:120},.2); s('pat');
    k.spinBy(3,1.8,'lin').osc('y',20,2,1.8); s('stretch',.45); w(1.9);
    m.face('sus').arms('hips'); f.face('gulp').arms('cover');
    glance(m,1.5); music('deflate'); w(2.2);
    f.face('plead').arms('beg').voice('whimper',{gain:.5}); hover(f,1.5); w(1.5);

    // One nibble “just to check.” Dream, then physics.
    E.mark('Just one nibble'); music('bake');
    pin.hide(); m.walkTo(600,1.6).face('happy').look(f).arms('out');
    f.face('grin').arms('cheer').voice('yay'); fly(f,1220,520,1.4,38); w(1.8);
    shot(1050,480,1.48); f.face('scheme').look(k).tw({tilt:12},.4); hover(f,2.4); w(1.5);
    f.emote('heart',1.1); k.fx('sparkle',{n:8,r:150,dur:1.5}); w(1.4);
    // Tiny dream of equal halves.
    E.cutaway('dream',{color:'#ffe0a8'},()=>{
      const a=miso(700,'joy',1), b=fizz(1220,700,'love',-1);
      const L=half(-1,820,620,.8), R=half(1,1100,620,.8);
      shot(960,560,1.3); a.cheer(1.3); b.cheer(1.3); hover(b,4);
      L.osc('y',12,1,3.5); R.osc('y',12,1,3.5,{ph:.5});
      shine(960,480); w(2.8);
      a.tw({x:860,armR:110},1); b.tw({x:1060,armR:110,y:720},1); w(1.2);
      shine(960,600); E.fx('hearts',[960,560],{n:6,s:.65}); w(1.5);
      a.face('yum').look(L); b.face('yum').look(R); w(1.2);
    });
    music('tiptoe'); f.snicker(1.2); w(1.3);
    f.face('determined').arms('reach'); fly(f,1100,485,.8,14); s('zip'); w(.85);
    f.tw({sy:.8,puff:.5},.28); s('munch',.44); k.osc('rot',18,4,1.1,{decay:1});
    m.face('scared').look(k).arms('cover'); w(.9);
    music(null); k.tw({rot:720,x:960,y:340},1.2,'out').sfx('whistleUp',{gain:.54});
    f.face('shock').look(k); m.take('shock',{h:44}); dolly(960,380,1.5,1); w(1.3);
    k.spinBy(3,1.6,'lin').moveTo(960,615,1.6,'bounce'); s('boing'); w(1.7);
    k.osc('rot',14,3,1.2,{decay:1}); m.face('deadpan'); f.face('gulp').arms('cover');
    f.tw({eo:0},.08).sfx('blink',{gain:.42}); later(.14,()=>f.tw({eo:1},.1)); w(1.3);
    // Coordinated sneak.
    music('teeter'); m.sneakTo(740,2.4); m.face('determined').look(k);
    f.moveTo(1280,550,2.2); hover(f,3); dolly(1000,540,1.7,2.3); w(2.5);
    m.arms([38,100],.4).tw({tilt:12},.45); f.face('determined').arms('reach'); w(1.1);
    m.tw({armR:145,lean:.22},.15,'snap'); f.tw({x:1080,y:490},.35); s('pat');
    k.tw({rot:-60,x:600,y:460},.65,'out2'); s('slideUp'); m.face('oh'); f.face('oh'); w(.75);
    k.arcTo(240,G,100,1,{spin:-240,land:false}); bump(240,G); w(.6);
    k.rollTo(-320,1.4,'in'); roll(k,1.4); music('rush');
    m.face('shock').look(-1,0).arms('reach').voice('hey');
    f.turn(-1).face('scared').voice('eek'); fly(f,-100,450,1.3);
    dolly(80,560,1.22,1.1); w(1.5);

    // Lane chase, then roof hop.
    E.mark('Cookie on wheels'); E.scene('lane'); music('rush');
    m=miso(-240,'determined'); f=fizz(-450,460,'scared',1); k=cookie(-140,G,.92);
    shot(560,560,1.1); E.scroll(860,0);
    k.rollTo(2800,7.2,'lin'); roll(k,7.2); k.spinBy(14,7.2,'lin');
    stride(m,7.2,860); m.tw({x:1200},6.6,'lin'); m.arms('reach').voice('hey');
    fly(f,1400,390,6,75); f.arms('point').face('determined');
    dolly(1400,500,1.15,6); w(5.2);
    // Near miss: Miso almost tags the rim.
    m.jumpTo(m.v('x')+80,G,140,.7); m.tw({armR:140},.15); s('swish'); w(.85);
    k.osc('y',30,2,.7); m.face('oh'); w(.9);
    f.face('scared').voice('eek'); fly(f,m.v('x')+200,420,.8,30); w(.9);
    f.look(k); fly(f,1700,350,1.2,28); w(1.25);
    f.tw({sy:.65},.2).arms('reach'); s('windup'); w(.35);
    f.tw({sy:1},.12); fly(f,1800,500,.45,0); s('zip'); w(.45);
    bump(1800,520); k.tw({y:G-55,rot:k.v('rot')+140},.4); f.face('dizzy').set({turn:0});
    m.face('oh').look(f); w(.9);
    f.face('oh').look(k); k.rollTo(3200,1.7,'in'); roll(k,1.7);
    m.face('shock').look(1,0); fly(f,2900,360,1.3); dolly(2400,520,1.12,1.2); w(1.7);
    // Roof.
    music('teeter'); E.scene('roof'); m=miso(380,'determined',1,650); m.shadow(false);
    f=fizz(560,400,'scared',1); k=cookie(160,650,.9); k.shadow(false);
    shot(880,500,1.18); E.scroll(420,0);
    k.rollTo(1900,3.8,'lin'); roll(k,3.8); k.spinBy(5,3.8,'lin');
    stride(m,4.5,420); m.tw({x:1300},4.2,'lin'); fly(f,1600,330,4,55);
    dolly(1400,460,1.22,4); w(3.4);
    f.face('determined'); fly(f,1550,460,.85,22); w(.9);
    f.tw({armR:130},.18); s('swish');
    k.arcTo(2200,180,160,1.3,{spin:540,land:false}); s('whistleUp',.52);
    m.face('shock').look(1,-1); f.face('shock').look(k); dolly(1800,320,1.18,1.1); w(1.4);

    // Pier frisbee game.
    E.mark('Frisbee catch'); E.scene('pier'); music('teeter');
    m=miso(340,'dizzy'); f=fizz(620,470,'oh',1); k=cookie(-160,360,.92);
    shot(680,500,1.15); k.arcTo(960,280,55,1.6,{spin:1080,land:false}); s('whistleUp',.6);
    m.look(k).arms('cover'); f.look(k).arms('reach'); dolly(960,360,1.32,1.5); w(1.7);
    k.osc('y',40,1.1,2.8); k.spinBy(2.5,2.8,'lin'); hover(f,3); w(2.2);
    m.face('determined').arms('reach').jumpTo(800,G,120,.9); w(1);
    m.tw({armR:130},.15); s('swish'); k.tw({x:1100,y:240},.6,'out2'); m.face('oh'); w(.8);
    f.face('determined'); fly(f,1100,260,1.4,60); w(1.5);
    f.tw({armR:138},.2); s('swish');
    k.arcTo(1520,240,130,1.25,{spin:-700,land:false}); f.face('shock'); m.face('oh').look(1,-1);
    dolly(1320,320,1.25,1.1); w(1.35);
    music('rush'); f.turn(1); fly(f,1540,280,.7,22); w(.75);
    f.tw({armR:40},.14); s('swish');
    k.arcTo(680,320,110,1.4,{spin:800,land:false}); m.arms('reach').face('determined');
    dolly(780,380,1.28,1.3); w(1.5);
    m.jumpTo(700,G,180,.85); m.tw({armR:145},.18); s('pat');
    k.arcTo(1200,250,100,1.1,{spin:-360,land:false}); m.face('oh'); w(1.2);
    // Volley miss into crab territory.
    f.turn(-1); fly(f,1180,300,1,40); w(1.05);
    f.tw({armR:130},.15); s('swish');
    k.arcTo(1680,280,90,1.15,{spin:480,land:false}); w(1.2);
    c=sailor(1720); c.tw({lx:-1,ly:-1,happy:0},.3);
    k.arcTo(1700,690,75,1,{spin:360,land:false}); w(1.05);
    bump(1700,720,.55); k.moveTo(1700,G-20,.4,'bounce'); c.tw({ly:0},.3).sfx('tweet');
    m.walkTo(880,1.8); fly(f,1340,510,1.6,45,{back:true}); music('bake'); w(2);
    m.face('plead').arms('beg').voice('aww'); f.face('plead').arms('beg'); hover(f,2.5);
    c.tw({pinch:1,happy:1},.4).hop(2,36,.5); w(2.2);
    // Cookie wobbles between crab and friends.
    k.osc('x',40,2,1.8); c.tw({lx:-1},.4); m.sneakTo(1100,1.6); w(1.8);
    c.tw({pinch:1},.2).sfx('click'); k.tw({x:1700},.5); m.face('oh'); f.face('oh'); w(1);

    // Aloft moon cookie.
    E.mark('A moon for two'); E.scene('aloft'); music('float');
    m=miso(460,'oh',1,630); f=fizz(660,360,'star',1); k=cookie(960,240,1.2);
    m.shadow(false); f.set({fly:1}); k.shadow(false);
    shot(960,380,1.1); k.osc('y',24,1.6,5); k.fx('sparkle',{n:16,r:240,dur:3.5});
    shine(960,160); f.look(k).voice('ooh'); hover(f,3.5);
    m.look(k).arms('reach').face('star'); E.scroll(150,0); w(3.2);
    fly(f,860,210,1.7,40); f.arms('beg'); dolly(960,280,1.4,1.6); w(2.2);
    f.face('love').emote('heart',1.2); w(1.8);
    // Circle the “moon” once.
    fly(f,1180,200,1.5,50,{spin:20}); k.osc('rot',8,1,1.5); w(1.6);
    fly(f,860,220,1.4,40,{back:true}); w(1.5);
    shot(960,300,1.6); k.tw({size:1.35},1.2); shine(960,200); w(1.6);
    k.tw({size:1.2},.8); f.face('gulp').jitter(3,.7); s('squeak',.5); m.face('scared').look(f); w(1);
    music(null); sneeze(f,2);
    soap1=wrap(k,155,-20,.45);
    k.tw({x:1280,y:140},1.8,'out2').osc('rot',12,1,1.8); spray(860,210,1,11,360);
    m.face('shock').look(k); f.face('oh').look(k); music('float'); dolly(1160,240,1.28,1.7); w(2);
    k.moveTo(1580,300,1.6); soap1.osc('y',18,1,1.6); hover(f,1.8); w(1.8);
    m.jumpTo(1120,630,120,1.2); m.arms('reach').voice('hey'); w(1.3);
    burst(soap1); k.arcTo(2000,600,110,1.25,{spin:240,land:false}); s('pfft');
    m.face('sad'); f.face('sad'); dolly(1600,380,1.12,1.2); w(1.4);

    // Crab nearly claims a new shell.
    E.mark('A new shell'); E.scene('pier',{time:'sunset'}); music('tiptoe');
    m=miso(340,'scared'); f=fizz(560,460,'oh',1); c=sailor(1160).set({happy:1,lx:-1});
    k=cookie(1560,-120,1);
    shot(1080,530,1.15); k.arcTo(1160,690,150,1.5,{spin:480,land:false}); s('whistleUp',.54);
    c.tw({ly:-1},.35); m.look(k); f.look(k); dolly(1160,560,1.42,1.4); w(1.6);
    k.attach(c,'top',{dy:-8}).squash(.22); c.squash(.24).sfx('bonk'); bump(1160,780,.44);
    c.tw({happy:1,pinch:1,lx:0},.4).sfx('tweet'); k.tw({size:.7},.7);
    m.face('oh').arms('cover'); f.face('oh').arms('cover'); hover(f,2); w(1.6);
    shot(1160,680,2.2); c.hop(3,48,.55); k.osc('rot',16,2,1.8); s('creak',.44); w(2.4);
    // Proud parade with the new “shell.”
    music('teeter'); c.moveTo(960,G,2.2).bounce(8,10,2.2); k.osc('x',20,3,2.2);
    m.walkTo(660,2); fly(f,860,480,2,35); dolly(960,550,1.32,2); w(2.4);
    c.hop(2,36,.5).sfx('tweet'); m.face('plead').arms('beg'); f.face('plead').arms('beg'); w(1.5);
    // Shell too big — wobble comedy.
    c.tw({sy:.8,rot:-14},.5); k.tw({size:.92},.55); s('stretch',.5); w(.9);
    c.tw({sy:1,rot:14},.5); k.osc('rot',22,3,1); s('creak',.42); w(1.1);
    c.tw({rot:-10,sy:.88},.4); m.face('gulp').arms('cover'); f.face('gulp'); w(.9);
    c.tw({rot:10},.4); w(.7);
    c.tw({rot:0,sy:1},.35,'elastic'); k.detach().layer(1000);
    k.arcTo(960,360,110,1.15,{spin:-320,land:false}); c.tw({happy:0,ly:-1},.3).sfx('squeak');
    m.face('determined').look(k); f.face('think').look(k); w(1.3);
    k.moveTo(960,G,.65,'bounce'); bump(960,G,.55); w(.9);
    m.face('sad').arms('down').look(k); f.face('sad').arms('down').look(k);
    c.tw({lx:-1,happy:0},.4); music('deflate'); w(2.2);
    glance(m,1.5); w(1.8);
    f.look(k).face('think').tw({tilt:16},.5); m.look(f); w(1.3);

    // Two hiccups, two bubbles, two perfect halves.
    E.mark('Two equal bubbles'); music('bake');
    shot(960,550,1.25); m.look(f).face('plead').arms('beg').voice('aww');
    f.look(m).face('think').tw({tilt:14},.5); hover(f,2.5); w(1.7);
    f.emote('idea'); m.face('oh').nod().arms('out'); c.tw({ly:-1},.35); w(1.5);
    f.face('determined').look(k); fly(f,1220,460,1.4,40); hover(f,2); w(1.7);
    music(null); shot(1220,430,2.05); f.jitter(4,.75).face('gulp'); s('squeak',.54); w(1);
    sneeze(f,2);
    ba=bubble(1140,480,120).set({size:.02}).tw({size:120/300,x:780,y:500},1.5,'out');
    later(.45,()=>{
      f.voice('hic',{pitch:1.22}).squash(.24);
      spray(...f.anchor('mouth'),-1,9,300);
      bb=bubble(1260,480,120).set({size:.02}).tw({size:120/300,x:1140,y:500},1.1,'out');
    });
    dolly(960,490,1.3,1.7); m.face('joy').look(0,-1); w(2);
    music('float');
    k.layer(950).moveTo(960,460,1.3,'out2');
    ba.moveTo(740,460,1.3); bb.moveTo(1180,460,1.3);
    m.look(k); f.look(k); c.tw({ly:-1,happy:1},.4); w(1.5);
    // Ceremonial pause before the split.
    shot(960,440,1.7); k.osc('rot',6,1,1.2); ba.osc('y',10,1,1.2); bb.osc('y',10,1,1.2,{ph:.5}); w(1.4);
    music('sprinkle'); s('magic'); E.fx('poof',[960,460],{s:1.7,col:cream});
    k.hide();
    hL=half(-1,900,460,.95); hR=half(1,1020,460,.95);
    shine(960,380); w(.55);
    hL.attach(ba,'center',{dy:0,rot:false}).layer(50);
    hR.attach(bb,'center',{dy:0,rot:false}).layer(50);
    ba.squash(.15); bb.squash(.15); s('pop'); w(.8);
    m.face('star').arms('reach'); f.face('star').arms('cheer').voice('yay');
    c.hop(2,40,.5); w(1.5);
    ba.moveTo(520,600,2,'io').osc('y',24,1,2);
    bb.moveTo(1400,600,2,'io').osc('y',24,1,2);
    m.walkTo(440,1.9); fly(f,1520,540,1.9,48,{back:true});
    dolly(960,550,1.15,1.9); w(2.1);
    burst(ba); hL.detach().layer(920); hL.attach(m,'handR',{dy:25,flip:false});
    m.squash(.15).sfx('pat').face('joy');
    burst(bb); hR.detach().layer(920); hR.attach(f,'handR',{dy:20,dx:10,flip:false});
    f.squash(.15).sfx('pat').face('joy').voice('ooh');
    shine(460,690); shine(1500,630); w(1.2);
    music('together'); m.look(f).cheer(1.5); f.look(m).cheer(1.4);
    c.tw({happy:1,pinch:1},.4).sfx('tweet'); w(2.4);

    // Crumbs rain as confetti for the sailor.
    E.mark('Crumbs for the sailor');
    shot(1000,570,1.2); bits=[];
    for(let i=0;i<14;i++){
      later(i*.1,()=>{
        const b=crumb(900+Math.sin(i*1.7)*100,380);
        bits.push(b);
        b.arcTo(1100+(i-7)*50,G-8,80+i*8,1.15+i*.05,{spin:220+i*30,land:false});
        later(1.2+i*.05,()=>{b.squash(.24); s('pat',.2,1.12+i*.04);});
      });
    }
    E.fx('confetti',[980,460],{n:55,dur:2.8}); s('harp',.55);
    c.moveTo(1140,G,1.6).tw({lx:0,ly:0,happy:1},.5); w(2.5);
    c.hop(4,48,.5).sfx('tweet'); m.face('happy').nod(); f.laugh(1.5); w(2.3);
    for(const b of bits) b.hide();
    c.tw({pinch:1},.3); E.fx('hearts',c,{anchor:'top',n:7,s:.7}); w(1.8);
    // Friends offer a polite bow of the halves.
    shot(960,560,1.25); m.tw({x:700,armR:100},1.2); f.tw({x:1220,armR:100,y:700},1.2); hover(f,2);
    c.hop(2,28,.45); shine(960,540); w(2);
    m.face('smile').look(c); f.face('smile').look(c); w(1.8);
    m.look(f).face('happy'); f.look(m).face('happy'); hover(f,2); w(1.8);
    m.tw({x:640,armR:95},1); f.tw({x:1280,armR:95,y:690},1); shine(960,560); w(1.5);
    c.hop(1,24,.4).sfx('tweet'); w(1.2);

    // Empty plate… then a secret under the hat.
    E.mark('Under the hat'); E.scene('bakery',{time:'sunset',tr:'iris',trDur:.75}); music('tiptoe');
    m=miso(500,'smile'); f=fizz(1420,560,'happy'); c=sailor(1580).set({happy:1,lx:-1});
    stand=E.prop('stand',960); plate=E.prop('saucer',960,615,{layer:850});
    hL=half(-1,0,0,.7).attach(m,'handR',{dy:25,flip:false});
    hR=half(1,0,0,.7).attach(f,'handR',{dy:20,flip:false});
    shot(960,540,1.15); m.wave(.8); f.wave(.75); hover(f,3); c.hop(1,32,.5); w(1.8);
    m.look(plate).face('oh'); f.look(plate).face('oh'); dolly(960,560,1.7,1.2); w(1.5);
    music(null); plate.osc('rot',6,2,1.2); s('squeak',.38); w(1.4);
    m.face('sad').look(0,-1).arms('down'); f.face('sad').arms('down');
    c.tw({happy:0,ly:0},.4); music('deflate'); w(1.8);
    shot(520,460,2.2); m.tw({tilt:12},.5).face('think'); w(1.2);
    m.look(0,-1).face('sus'); s('squeak',.34); w(1);
    m.tw({sy:.86,tilt:-10},.5).arms('cover'); s('stretch',.45); w(.65);
    const secret=crumb(0,0).attach(m,'top',{dy:8});
    m.tw({sy:1,tilt:0},.5,'elastic').arms('out').sfx('boing');
    secret.detach().layer(1200).arcTo(720,480,100,1.15,{spin:450,land:false});
    m.face('oh').look(secret); f.face('oh').look(secret); c.tw({ly:-1},.3);
    music('sprinkle'); dolly(820,500,1.5,1.15); w(1.3);
    s('magic'); E.fx('poof',[720,480],{s:1.1,col:cream});
    secret.hide();
    tiny=E.prop('tinyCookie',720,480,{layer:1200});
    tiny.tw({size:1.3},.55,'back'); shine(720,430); w(1.1);
    tiny.arcTo(1540,760,120,1.55,{spin:420,land:false}); s('harp',.5);
    m.face('joy').look(1,0); f.face('joy').look(1,0); dolly(1340,630,1.3,1.45); w(1.7);
    tiny.attach(c,'top',{dy:22,dx:55}).layer(40);
    c.squash(.18).sfx('ding').tw({happy:1,pinch:1,lx:-1},.4);
    E.fx('hearts',c,{anchor:'top',n:8,s:.7}); w(1.5);
    m.cheer(1.35); f.cheer(1.3); c.hop(2,40,.5); w(1.8);

    // Soft finish. Sunset tea for three.
    E.mark('Tea for three'); music('together');
    shot(980,550,1.1); m.face('happy').look(f); f.face('love').look(m); hover(f,4);
    m.tw({x:600,armR:115},1.1); f.tw({x:1240,armR:110,y:680},1.1);
    w(1.2); shine(920,540); E.fx('hearts',[960,500],{n:8,s:.75}); w(1.1);
    m.tw({x:520,armR:90},1); f.tw({x:1360,armR:85},1);
    m.face('yum').look(hL); f.face('yum').look(hR); c.tw({happy:1},.35); w(1.3);
    music(null); m.eat(hL); later(.45,()=>f.eat(hR)); s('munch',.64);
    later(.7,()=>s('munch',.58,1.2)); w(1.5);
    m.arms('hips').face('joy').voice('hum',{dur:1.4}); f.arms('hips').face('joy');
    hover(f,3.5); c.moveTo(1440,G,1.4); w(1.8);
    tiny.osc('rot',14,2,1.8); c.sfx('tweet'); w(1.6);
    shot(1300,690,1.8); c.tw({lx:0,ly:0,happy:1},.4);
    m.look(c).face('love'); f.look(c).face('love'); music('together'); w(2);
    dolly(1040,570,1.15,1.4); m.laugh(1.5); f.laugh(1.4); c.hop(2,34,.5); w(2.2);
    shot(960,560,1.2); m.wave(.8); f.wave(.75); hover(f,2.5); c.hop(1,26,.4); w(2.2);
    m.look(tiny).face('love'); f.look(tiny).face('love'); E.fx('hearts',[1400,700],{n:5,s:.55}); w(1.8);
    // Soft settle: empty plate forgotten, three friends full.
    shot(960,600,1.35); plate.osc('rot',3,1,1.5); w(1.8);
    m.face('happy').look(f); f.face('happy').look(m); hover(f,1.5); w(1.5);
    glance(m,1.5); w(2.5);
    shot(1280,700,1.7); tiny.fx('sparkle',{n:6,r:60,dur:1.2}); c.hop(2,30,.45); w(2);
    m.laugh(1.2); f.laugh(1.2); w(2.5);
    c.tw({pinch:1},.2).sfx('tweet'); E.end(c,{r:210,hold:1.2});
  },
};
