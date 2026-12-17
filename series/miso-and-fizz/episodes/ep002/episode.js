// Miso & Fizz • 02. One perfect shake becomes a rainbow storm across Croissant Cove.
module.exports = {
  title: 'The Sprinkle Storm',
  description: 'Miso finishes a cupcake with a perfect shake of rainbow sprinkles. Then Fizz leans in for a sniff, hiccups, and the jar erupts! Sprinkles chase them past the fruit stall and onto the pier, until a glittery bubble cloud (and a very helpful crab) puts every speck back where it belongs.',
  tags: 'Miso and Fizz, The Sprinkle Storm, cupcake, rainbow sprinkles, bubble dragon, red panda, sailor crab, bakery cartoon, funny cartoon for kids, slapstick, kids animation, sharing, friendship, original 2D animation, no dialogue, Tiny Wiggle TV',
  chapters: [
    'A perfect shake', 'Just one sniff', 'Sweeping up', 'Umbrella theory',
    'Storm on the lane', 'Fruit salad weather', 'Sprinkles at sea',
    'Claws to the rescue', 'The glitter cloud', 'Gently does it',
    'One last sprinkle', 'Tea for three',
  ],
  thumb: {t:168,text:'SPRINKLE STORM!',pos:'top',size:96,colors:['#ffe246','#d63069']},
  build(E,T) {
    const {miso,fizz,shot,dolly,hover,fly,glance,sneeze,wrap,burst,spray,stride,K,GY:G,hash}=T;
    const {ell,rr,line,star,poly,smooth,paint}=K;
    const w=d=>E.wait(d), later=(d,fn)=>E.at(d,fn), music=(name,vol=1)=>E.music(name,{vol});
    const s=(name,gain=.66,pitch=1)=>E.sfx(name,{gain,pitch});
    const shine=(x,y)=>{E.fx('twinkle',[x,y]); s('ting',.48);};
    const bump=(x,y)=>{E.fx('impact',[x,y],{s:.7}); E.cam.shake(10,.24); s('boing');};
    const ink='#49223f', cream='#fff9e6', gold='#ffcb34', rose='#ff4775';
    const cols=['#ff5b7a','#ff9c39','#ffe246','#7dff9a','#56ebcd','#7ab8ff','#c98cff'];

    E.defProp('cupcake',{w:168,h:210,stretch:false,
      anchors:()=>({top:[0,-168],cherry:[0,-168],frost:[0,-110]}),
      draw(c,p){
        rr(c,-54,-18,108,52,18,'#f0b46a',ink,6);
        poly(c,[[-62,-8],[-48,42],[48,42],[62,-8]],'#e89a4a',ink,5);
        for(let i=-2;i<=2;i++) line(c,[[i*22,-4],[i*22,34]],'#d4823a',4);
        smooth(c,[[-70,-22],[-58,-78],[-18,-98],[22,-98],[62,-78],[72,-22],[-70,-22]],true,.55);
        paint(c,'#ff9eb8',ink,6);
        ell(c,-18,-72,18,12,'#ffc4d4'); ell(c,22,-68,14,10,'#ffc4d4');
        if(p.topped>.02){
          for(let i=0;i<10;i++){
            const a=hash(i+2.1)*Math.PI*2, r=28+22*hash(i+4);
            c.save(); c.translate(Math.cos(a)*r*.7,-78+Math.sin(a)*r*.35);
            c.rotate(a+p.t); rr(c,-5,-2,10,4,2,cols[i%cols.length],ink,1.5); c.restore();
          }
        }
        if(p.opts.bare) return;
        ell(c,0,-158,22,20,rose,ink,5); ell(c,-6,-164,6,4,cream);
        line(c,[[0,-170],[8,-196],[18,-188]],ink,4);
        line(c,[[0,-170],[8,-196],[18,-188]],'#2d8f4e',2.5);
      }});
    E.defProp('jar',{w:210,h:280,stretch:false,params:{spill:0,lid:1,open:0},
      anchors:()=>({top:[0,-248],mouth:[0,-210],center:[0,-110]}),
      draw(c,p){
        const spill=T.clamp(p.spill), open=T.clamp(p.open);
        rr(c,-78,-210,156,210,42,'#a8eef2',ink,7);
        rr(c,-68,-198,136,178,34,'#d4f8fb');
        rr(c,-74,-18,148,28,12,'#7ec8d4',ink,5);
        for(let row=0;row<5;row++) for(let j=0;j<4;j++){
          c.save(); c.translate(-42+j*28+(row%2)*8,-40-row*32);
          c.rotate(.4+row*.2); rr(c,-7,-2.5,14,5,2,cols[(row*3+j)%cols.length],ink,1.4); c.restore();
        }
        if(spill>.02){
          for(let i=0;i<18;i++){
            const u=hash(i+9), ang=-1.1+u*2.2, dist=40+spill*180*hash(i+3);
            c.save(); c.translate(Math.sin(ang)*dist*.55,-210-Math.cos(Math.abs(ang))*dist*spill);
            c.rotate(ang+p.t*3+i); c.globalAlpha=Math.min(1,spill*1.4);
            rr(c,-6,-2,12+6*u,4,2,cols[i%cols.length],ink,1.2); c.restore();
          }
        }
        if(p.lid){
          c.save(); c.translate(0,-228-open*40); c.rotate(open*1.1);
          rr(c,-86,-28,172,36,14,'#79cddd',ink,6);
          rr(c,-70,-38,140,22,10,cream,ink,5);
          star(c,0,-28,16,gold,ink,3); c.restore();
        }
        rr(c,-62,-170,14,90,6,'#ffffffb0');
      }});
    E.defProp('swarm',{w:640,h:640,shadow:false,stretch:false,layer:1800,
      params:{density:1,spin:1,glow:0},
      anchors:()=>({center:[0,0]}),
      draw(c,p){
        const n=Math.floor(28+42*T.clamp(p.density));
        for(let i=0;i<n;i++){
          const u=hash(i+(p.seed||1)), v=hash(i*1.7+3);
          const a=u*Math.PI*2+p.t*p.spin*(.8+v), r=40+220*v*T.clamp(p.density);
          c.save(); c.translate(Math.cos(a)*r,Math.sin(a)*r*.72);
          c.rotate(a*2+p.t*4); c.globalAlpha=.55+.45*u;
          rr(c,-8,-2.5,16+8*u,5,2,cols[i%cols.length],ink,1.3);
          if(p.glow>.3 && i%4===0) ell(c,0,0,10,10,'#ffffff88');
          c.restore();
        }
      }});
    E.defProp('speck',{w:36,h:20,shadow:false,stretch:false,draw(c,p){
      c.rotate(p.t*2); rr(c,-10,-3,20,6,2,p.opts.col||cols[0],ink,1.6);
    }});

    const cake=(x,y,o={})=>E.prop('cupcake',x,y,{layer:o.layer||700,...o});
    const makeJar=(x,y)=>E.prop('jar',x,y,{layer:650});
    const storm=(x,y,d=1)=>E.prop('swarm',x,y,{density:d,layer:1900});
    const sailor=x=>E.prop('crab',x,G,{layer:620,lx:-1});
    const rain=(cx,cy,n=10,spread=400)=>{
      for(let i=0;i<n;i++) later(i*.1,()=>{
        const sp=E.prop('speck',cx+hash(i)*60,cy,{col:cols[i%cols.length],layer:2000});
        sp.arcTo(cx-spread/2+i*(spread/n),G-40-i%3*25,80+i*12,.85+i*.05,{spin:540,land:false});
        later(.85,()=>{sp.squash(.18); s('pat',.22,1+i*.06);});
      });
    };
    let m,f,c,j,sw,b,stand,guest,fruit,bowl,hatSpeck,last,coat,piles,oranges;

    // ——— 1. Cold open ———
    E.mark('A perfect shake'); E.scene('bakery'); music('bake');
    m=miso(520,'grin').arms([20,90],0); stand=E.prop('stand',960);
    c=cake(960,615); j=makeJar(0,0).attach(m,'handR',{dy:40,flip:false});
    f=fizz(1780,620,'happy');
    shot(640,560,2.15,-4); m.look(j).tw({armR:48,tilt:10,sy:.88},.45); s('windup',.42); w(.55);
    m.tw({armR:150,sy:1.05,tilt:-8},.22,'back').face('joy');
    j.tw({spill:.6,open:.4},.35,'out'); s('whoosh',.52); dolly(920,400,1.4,.95); w(.35);
    c.set({topped:1}); E.fx('sparkle',c,{n:14,r:170,dur:1.6}); shine(960,430);
    j.tw({spill:0,open:0},.6,'back'); m.arms('hips').face('smug').voice('tada'); w(1.35);
    // Insert: cupcake close-up with rainbow top.
    shot(960,380,2.4); c.fx('sparkle',{n:12,r:160,dur:1.5}); music('sprinkle'); s('harp',.5); w(1.7);
    shot(960,500,1.35); m.look(0,-1).face('happy').nod().voice('hum',{dur:1.1}); w(1.4);
    fly(f,1340,530,1.55,44); f.face('star').look(c).arms('beg').voice('ooh'); hover(f,2.4);
    dolly(1140,370,1.55,1); w(1.7);
    f.tw({tilt:14},.5).face('yum').emote('heart',1.15); m.look(f).face('happy').wave(.85); w(1.55);
    shot(1280,430,2.1); f.look(j).tw({lean:.14},.45).voice('gulp'); hover(f,2.2,10); w(1.5);
    m.arms('point').look(f).face('smug').tw({tilt:8},.4); w(1.25);
    // Dream cutaway: Fizz imagines bathing in sprinkles.
    music('float');
    E.cutaway('dream',{color:'#ffe6f0'},()=>{
      const df=fizz(960,720,'love',1).set({size:1.4,turn:0});
      const cloud=storm(960,400,1.2).set({glow:1,spin:1.5});
      shot(960,500,1.2); hover(df,3.5); cloud.osc('y',30,1,3.2);
      for(let i=0;i<6;i++) later(i*.4,()=>shine(700+i*90,350+i%2*40));
      df.arms('cheer').voice('yay'); dolly(960,460,1.35,2.8); w(3.2);
    });
    shot(1200,450,1.5); f.face('scheme').snicker(1.2); m.face('sus').look(f); w(1.55);
    f.tw({x:1180,y:500,tilt:8},.9).look(c).face('yum'); m.arms('hips').voice('aww'); w(1.4);
    hover(f,1.6); dolly(1100,420,1.45,1.2); w(1.35);

    // ——— 2. Sniff / eruption / title ———
    E.mark('Just one sniff'); music(null);
    shot(1320,400,2.45); f.jitter(3,.6).face('gulp').look(0,1).sfx('squeak',{gain:.52}); w(.85);
    m.face('oh').look(f); sneeze(f,2);
    j.detach().layer(1600).tw({x:1180,y:470,spill:1,open:1,rot:-28},.65,'out');
    s('pfft',.72,1.1); E.cam.shake(15,.4); w(.25);
    sw=storm(1180,350,1.45).set({size:.15}).tw({size:1.2,x:1060,y:290},1.35,'out');
    music('rush'); E.fx('confetti',[1100,380],{n:60,dur:2.2});
    m.take('shock',{h:44,sweat:true}); f.face('oh').arms('up').look(sw); dolly(1020,360,1.22,1.35); w(1.5);
    rain(1100,280,10,900); stand.shake(5,1.3); c.osc('rot',7,2.2,1.7); w(2);
    hatSpeck=E.prop('speck',0,0,{col:gold,layer:50}).attach(m,'top',{dy:8});
    m.squash(.2).sfx('bonk',{gain:.6}); m.face('sus').look(0,-1); hatSpeck.osc('rot',16,3,1.2,{decay:1}); w(1.15);
    shot(560,400,2.3); glance(m,1.35); music('deflate'); w(1.7);
    f.laugh(1.4); hover(f,1.8); m.look(f).face('deadpan'); w(1.55);
    // Bakery coated — pan across the mess.
    shot(400,520,1.3); dolly(1400,480,1.15,2.4); sw.osc('x',60,1.2,2.4); w(2.5);
    m.arms('up').face('scared').voice('wah'); f.face('gulp').arms('cover'); w(1.2);
    E.scene('title',{title:E.meta.title}); music('theme'); s('pop'); later(.55,()=>s('ting')); w(3.33);

    // ——— 3. Bowl sweep ———
    E.mark('Sweeping up'); E.scene('bakery'); music('tiptoe');
    m=miso(420,'determined'); stand=E.prop('stand',980);
    c=cake(980,615,{topped:1}); j=makeJar(600,G).set({spill:.25,open:.45});
    sw=storm(1240,400,1); f=fizz(1540,560,'plead');
    bowl=E.prop('bowl',0,0,{layer:20}).attach(m,'handR',{dy:110});
    shot(920,520,1.2); m.arms('point').look(sw).voice('hmm',{dur:.85}); hover(f,3.2); w(1.4);
    f.arms('beg').voice('whimper',{gain:.62}); m.tw({tilt:9},.45).face('think'); w(1.45);
    m.face('smug').emote('idea',1.15).nod(); f.face('oh').look(m); w(1.45);
    music('bake'); m.walkTo(760,1.9); bowl.osc('rot',9,1.6,1.9); dolly(1020,470,1.22,1.8); w(2.1);
    shot(1080,520,1.55); m.tw({armR:145,lean:.16},.35).sfx('swish');
    bowl.detach().layer(1500).arcTo(1160,490,70,.7,{land:false,spin:200}); w(.7);
    bowl.tw({y:G,spin:220},.45,'in'); bump(1160,790); w(.6);
    sw.tw({x:1160,y:700,density:1.3},1,'out'); s('whoosh',.55); m.face('grin').voice('aha'); w(1.15);
    shot(1160,640,2); sw.osc('x',48,1.3,1.7); bowl.shake(6,1.2); f.face('oh').look(sw); w(1.8);
    music('rush'); sw.tw({y:360,density:1.6,x:980},1.15,'back'); s('spring');
    bowl.osc('rot',14,3,1.1,{decay:1}); m.take('shock',{h:34}); f.arms('cover').voice('eek'); w(1.4);
    // Second scoop — miss, bowl becomes a helmet.
    m.face('angry').arms('out').voice('hey'); bowl.moveTo(900,G,.8); w(1);
    m.jumpTo(920,G,170,.95).arms('up'); bowl.tw({y:620,spin:90},.55); w(1);
    sw.tw({x:1450,y:290,density:1.75},1,'out'); s('zip');
    bowl.arcTo(520,480,40,.55,{land:false,spin:180}); w(.55);
    bowl.attach(m,'top',{dy:20,flip:false}); m.squash(.2).sfx('bonk'); m.face('deadpan'); w(.9);
    glance(m,1.3); f.laugh(1.3); music('deflate'); w(1.7);
    bowl.detach().tw({y:G},.5,'in'); bump(520,820); m.face('think').arms('think');
    j.tw({spill:.55,rot:-12},.55); sw.moveTo(700,340,1.4); w(1.6);
    m.look(j).look(sw); f.turn(-1).look(sw).face('plead').arms('beg'); w(1.55);
    // Cupcake insert still perfect — stakes for the baker.
    shot(980,420,2.3); c.fx('sparkle',{n:8,r:120,dur:1.2}); m.face('determined').look(c); w(1.5);
    shot(900,520,1.25); sw.osc('y',35,1,1.4); f.arms('point').voice('hey'); w(1.4);

    // ——— 4. Umbrella ———
    E.mark('Umbrella theory'); music('teeter');
    shot(980,470,1.18); f.face('scheme').emote('idea',1.2).voice('aha'); m.look(f).face('sus'); w(1.5);
    fly(f,980,270,1.5,55); f.arms('up').face('smug').voice('tada'); hover(f,2.4,12); w(1.7);
    sw.tw({x:980,y:190,density:1.7},1.35,'out'); s('wind',.48); dolly(980,300,1.6,1.25); w(1.5);
    f.squash(.22).sfx('pat'); f.face('gulp').tw({sy:.8},.4); sw.attach(f,'top',{dy:-45,rot:false});
    m.face('oh').arms('out').voice('huh'); shine(980,200); w(1.35);
    shot(980,280,2.25); f.jitter(5,1.1).look(0,1); s('creak',.5); sw.osc('rot',10,2,1.5); w(1.55);
    m.walkTo(700,1.6).arms('point').face('scared').look(f); w(1.7);
    // Fizz tries to walk the cloud to the jar.
    music('tiptoe'); f.tw({x:700,y:300},1.8); j.tw({x:620},1.5); dolly(780,360,1.4,1.7); w(1.9);
    f.face('smug').nod(); m.face('happy').arms('cheer'); w(1.2);
    music(null); f.face('scared').tw({puff:.55},.45); s('squeak',.45); w(.8);
    sneeze(f,1);
    sw.detach().layer(1900).tw({x:1520,y:250,spin:3.2,density:2},1.45,'out');
    f.tw({sy:1},.5,'elastic').face('dizzy').fx('stars'); s('boing'); E.cam.shake(12,.32); w(1.4);
    music('rush'); j.tw({x:1000,spill:.9,rot:-48},1,'out'); s('slideUp',.55);
    m.take('shock',{h:38}); f.look(sw).arms('reach'); dolly(1240,370,1.25,1.15); w(1.35);
    // Rolling chase out of bakery.
    j.moveTo(1580,G,1.4); sw.moveTo(1680,320,1.4); rain(1400,300,6,300);
    m.runTo(1180,1.5); fly(f,1500,470,1.4,28); w(1.65);
    m.face('determined').voice('hey'); f.face('determined'); j.bounce(14,2.2,1.4); w(1.5);
    sw.moveTo(2200,280,1.15); j.moveTo(2150,G,1.1); m.exit('right','run',1); fly(f,2300,450,1.15); w(1.3);

    // ——— 5. Lane chase ———
    E.mark('Storm on the lane'); E.scene('lane',{tr:'whip'}); music('rush'); E.scroll(900,0);
    m=miso(340,'determined').set({turn:.92}); f=fizz(660,410,'gulp',1);
    j=makeJar(1180,G).set({spill:.8,open:1,rot:-18}); sw=storm(1420,350,1.8).set({spin:2.5});
    shot(960,540,1.08,-3); stride(m,6,900); m.tw({x:600},5,'out2');
    hover(f,5.5,42); f.tw({x:1240},5); j.bounce(26,3,6); j.tw({x:2300},6,'lin');
    sw.tw({x:2500},6,'lin').osc('y',58,.7,6); s('wind',.58); dolly(1200,510,1.12,3.5,2); w(3.4);
    // Near miss: Fizz dives, bounce off swarm.
    f.face('determined').arms('reach').look(sw).voice('hey'); fly(f,1580,320,1.15,34); w(1.15);
    f.sfx('boing'); sw.arcTo(1820,G-90,150,1,{land:false}); f.spinBy(1,1).face('dizzy').fx('stars');
    m.face('oh').look(f).arms('out'); w(.85);
    shot(1400,540,1.28); E.scroll(400,1.2); m.tw({lean:-.3},.28).sfx('skid',{gain:.55}); w(1);
    // Rolling pin skateboard beat.
    music('teeter'); const pin=E.prop('pin',2100,G); pin.moveTo(1100,G,1.5,'out2'); s('roll',.4); w(1.6);
    m.face('grin').emote('idea',1); f.set({spin:0}).tw({x:1400,y:500},1); hover(f,2); w(1.35);
    f.shakeHead().face('scared').arms('cover').voice('no'); w(1.1);
    m.jumpTo(1100,740,160,.9).arms('out'); w(1);
    pin.squash(.14); m.face('smug').voice('aha'); w(1);
    m.osc('rot',14,1.8,1.7); pin.osc('x',28,1.8,1.7); s('wobble'); dolly(1180,520,1.25,1.6); w(1.8);
    music('rush'); m.face('determined').tw({lean:.2},.35); s('windup',.5); w(.55);
    m.tw({x:1600,rot:0},1.2,'in'); pin.moveTo(1700,G,1.2); sw.tw({x:2100},1.2); j.moveTo(2000,G,1.2);
    fly(f,1800,420,1.2,20); E.scroll(700,1); w(1.4);
    E.scroll(0,1); m.tw({lean:0},.4).sfx('skid'); pin.rollTo(2400,.8,'in'); w(1.25);
    m.face('gulp'); f.face('plead'); w(1.35);
    // Recover, then spot the storm ahead again.
    shot(1200,540,1.3); m.shakeHead().arms('down'); f.tw({y:480},.8); hover(f,1.8); w(1.5);
    m.face('determined').look(1,0).arms('point'); f.face('scared').look(1,0); music('rush'); w(1.2);
    m.exit('right','run',1.2); fly(f,2200,440,1.3); w(1.4);

    // ——— 6. Fruit stall ———
    E.mark('Fruit salad weather'); E.scene('lane'); music('teeter'); E.scroll(180,0);
    fruit=E.prop('crateCove',940,G); oranges=[];
    for(let i=0;i<5;i++) oranges.push(E.prop('orange',820+i*68,610-i%2*28,{layer:500+i}));
    j=makeJar(-300,G).set({spill:.6,open:1}); sw=storm(-180,270,1.5);
    m=miso(-250,'scared'); f=fizz(40,470,'oh',1);
    shot(900,560,1.2); j.rollTo(720,1.7,'out2'); sw.moveTo(800,290,1.7); s('roll',.42);
    m.runTo(450,1.7); fly(f,1080,460,1.75,36); dolly(920,470,1.18,1.7); w(1.9);
    bump(720,790); fruit.shake(8,1); E.fx('dust',[940,G],{s:1.3}); w(.7);
    oranges.forEach((o,i)=>later(i*.14,()=>{
      o.arcTo(760+i*95,370-i*35,95,1.05,{spin:420,land:false});
      later(1,()=>{
        const sp=E.prop('speck',0,0,{col:cols[i%cols.length],layer:40}).attach(o,'top',{dy:-12});
        o.squash(.16); s('pat',.32,1+i*.08); later(2.2,()=>sp.hide());
      });
    }));
    m.face('oh').arms('cover'); f.face('joy').laugh(1.35); hover(f,2.6); w(1.9);
    // Insert: rainbow orange close-up.
    shot(900,520,2.1); oranges[2].osc('rot',14,2,1.6); shine(900,480); w(1.7);
    shot(1000,500,1.45); oranges[1].bounce(12,2.2,1.5); oranges[4].osc('y',20,1,1.5); w(1.6);
    m.look(oranges[2]).face('sus').tw({tilt:10},.45); glance(m,1.25); music('deflate'); w(1.7);
    // Fizz tries to peel a sprinkle off an orange — sticky comedy.
    shot(1080,520,1.9); fly(f,980,520,.9,20); f.arms('reach').face('determined'); w(1);
    oranges[2].squash(.2); f.sfx('squeak'); f.face('ouch').tw({x:1200},.5,'out'); bump(980,520); w(1.15);
    m.face('deadpan').look(f); f.face('dizzy').fx('stars'); w(1.3);
    music('rush'); sw.tw({x:1750,density:2.1},1.5); j.moveTo(1700,G,1.5);
    for(let i=0;i<3;i++) later(i*.2,()=>oranges[i].rollTo(1600+i*80,1.2,'in'));
    m.face('shock').arms('up'); w(1);
    m.exit('right','run',1.15); fly(f,2050,430,1.3); E.scroll(650,1.2); w(1.5);

    // ——— 7. Pier ———
    E.mark('Sprinkles at sea'); E.scene('pier',{tr:'whip'}); music('rush');
    guest=sailor(1540); j=makeJar(-240,G).set({spill:.7,open:1,rot:-14});
    sw=storm(-120,310,1.7); m=miso(-260,'determined'); f=fizz(40,460,'scared',1);
    E.prop('buoy',1720,G,{layer:-200});
    shot(960,550,1.1); j.rollTo(930,2,'out2'); sw.moveTo(1010,280,2);
    m.runTo(540,1.9); fly(f,740,480,1.9,30); dolly(1050,500,1.14,1.9); w(2.15);
    bump(930,810); guest.tw({lx:-1,ly:-1},.28); s('clang',.42); w(.6);
    // Swarm circles guest before landing.
    sw.tw({x:1400,y:400,density:1.6},1); f.voice('eek'); m.arms('out'); w(1.1);
    sw.tw({x:1540,y:500,density:1.9},1.1); s('whoosh'); w(1.15);
    coat=storm(0,0,.65).attach(guest,'top',{dy:-22,rot:false}).set({size:.52,glow:.6});
    guest.squash(.25).sfx('bonk'); guest.tw({happy:0,pinch:0},.32); E.cam.shake(10,.34); w(1);
    shot(1540,690,2.2); guest.tw({lx:0,ly:0},.4).shake(7,1.2); s('squeak',.44); w(1.4);
    guest.tw({lx:-1},.35); w(.7); guest.tw({lx:1},.35); w(.7); guest.tw({lx:0,ly:-1},.4); w(1);
    // Wide: friends react, jar still spilling on the boards.
    shot(1100,560,1.2); j.osc('rot',8,2,1.5); rain(930,400,7,500); w(1.7);
    m.face('oh').look(guest).arms('cover'); f.face('oh').look(guest).arms('cover'); music('deflate'); w(1.45);
    glance(m,1.35); guest.osc('rot',9,2.2,1.5,{decay:1}); f.face('sad').voice('whimper'); w(1.75);
    music('tiptoe'); guest.tw({ly:0,happy:.4},.45).hop(2,30,.42).sfx('tweet'); w(1.35);
    m.face('happy').nod().arms('point'); f.face('grin').wave(.85); hover(f,2.2); w(1.45);
    // Pier wide: storm still swirling over the water.
    shot(1100,480,1.15); sw.osc('x',70,1.3,2); j.bounce(8,2,2); dolly(1200,500,1.2,2); w(2.15);
    guest.hop(1,24,.4).sfx('tweet'); m.look(guest).face('oh'); f.look(guest); w(1.25);

    // ——— 8. Crab scoops ———
    E.mark('Claws to the rescue'); music('bake');
    shot(1280,600,1.3); guest.tw({happy:1,lx:-1,pinch:1},.4).hop(2,44,.44).sfx('tweet');
    coat.tw({density:.12},.85); w(1.35);
    m.arms('cheer').voice('yay'); f.arms('cheer').voice('ooh'); dolly(1160,550,1.2,1.2); w(1.5);
    guest.moveTo(1100,G,1.6); s('chatter',{dur:1.4,gain:.32}); w(1.75);
    piles=[];
    for(let i=0;i<4;i++){
      shot(980+i*50,640,1.75);
      guest.tw({pinch:1,lx:i%2?1:-1},.3).sfx('click',{pitch:1.05+i*.1});
      later(.28,()=>guest.tw({pinch:0},.24));
      const pile=storm(920+i*120,G-35,.42).set({size:.3,spin:.35,layer:400});
      piles.push(pile); pile.pop(.5,.38); s('pat',.4); shine(920+i*120,745);
      sw.tw({density:1.6-i*.22,x:1380-i*95},.8); guest.squash(.12); w(1.25);
    }
    coat.hide(); guest.tw({happy:1,pinch:1,lx:0},.35).hop(2,38,.4); music('sprinkle'); w(1.35);
    m.cheer(1.35); f.cheer(1.15); j.tw({spill:.2,rot:0,x:800},1.15); dolly(1000,530,1.18,1.15); w(1.7);
    // Proud beat — then piles leap.
    shot(1100,560,1.25); m.face('smug').arms('hips'); f.face('happy').nod(); guest.tw({lx:-1},.3); w(1.4);
    music('teeter'); shot(1120,470,1.28);
    piles.forEach((p,i)=>later(i*.2,()=>{
      p.tw({y:370,x:1200,density:.95,size:.8},1.15,'out'); s('zip',.44,1+i*.08);
    }));
    sw.tw({x:1200,y:330,density:1.6,size:1.1},1.35,'back'); guest.tw({happy:0,ly:-1},.35);
    m.face('shock').arms('up'); f.face('gulp').arms('cover'); w(1.75);
    m.look(f).face('scared'); f.look(m).face('think').tw({tilt:12},.45); w(1.4);

    // ——— 9. Glitter bubble ———
    E.mark('The glitter cloud'); music(null);
    shot(1320,380,1.9); f.face('think').arms('think').voice('hmm',{dur:1}); hover(f,2.4); w(1.55);
    m.look(f).face('sus'); guest.tw({lx:1,ly:-1},.35); w(1.3);
    f.face('grin').emote('idea',1.35).voice('aha'); m.face('oh').nod(); w(1.55);
    // Practice puff — tiny bubble demo on a speck.
    const demo=E.prop('speck',1400,500,{col:cols[3],layer:1800});
    f.jitter(2,.45).sfx('squeak'); w(.55);
    f.tw({puff:.6},.35).voice('hic'); spray(...f.anchor('mouth'),-1,6,200,80,.5); w(.45);
    const db=wrap(demo,70,0,.35); demo.tw({y:420},.8); f.face('smug'); m.face('happy'); w(1.1);
    burst(db); demo.hide(); shine(1400,420); w(.9);
    f.jitter(3,.65).face('gulp').look(0,1).sfx('squeak'); w(.85);
    sneeze(f,2);
    b=wrap(sw,250,-12,.65); sw.set({glow:1}); music('float');
    f.face('star').arms('cheer').voice('ooh'); m.face('joy').arms('out');
    guest.tw({pinch:1,happy:1},.28).sfx('tweet'); dolly(1180,370,1.32,1.55); w(1.75);
    piles.forEach((p,i)=>later(i*.25,()=>{
      p.tw({x:1200,y:330,size:.04},1.05,'in'); later(1,()=>p.hide());
    }));
    sw.osc('y',28,1,3).osc('rot',5,1.1,3); E.fx('sparkle',sw,{n:18,r:240,dur:2.8}); w(2.2);
    // Glittery bubble cloud insert — rainbow rods spinning inside suds.
    shot(1200,330,2.15); sw.set({glow:1}).osc('spin',.4,1,2); s('harp',.4); w(2);
    shot(1100,400,1.35); m.face('star').voice('ooh'); f.face('star'); w(1.35);
    fly(f,1340,290,1.35,24); f.look(sw).face('happy'); hover(f,2.6);
    m.walkTo(660,1.8).face('happy').arms('point'); w(1.95);
    shot(1040,390,1.45); sw.tw({x:860,y:300},1.8); j.moveTo(820,G,1.4);
    dolly(900,420,1.38,1.7); s('harp',.42); w(1.95);
    m.look(j).voice('hey').tw({armR:125},.45); f.nod().face('determined').arms('reach'); w(1.4);
    sw.tw({x:820,y:250},1.6); f.tw({x:1080,y:340},1.5); m.tw({x:600},1.4); w(1.75);
    shot(840,400,1.9); j.tw({open:.35,lid:1},.55); sw.osc('y',14,.85,1.6); w(1.65);

    // ——— 10. Soft return ———
    E.mark('Gently does it'); music('tiptoe');
    shot(840,450,1.8); f.tw({y:380},.7); m.face('smug').tw({armR:48,tilt:9},.45); w(1.2);
    m.look(j).voice('hum',{dur:.9}); f.look(sw).tw({tilt:8},.4); guest.moveTo(1300,G,1.4); w(1.5);
    // Countdown nods.
    m.nod(); f.nod(); guest.tw({pinch:1},.2).sfx('click'); w(.9);
    m.tw({armR:128},.16,'snap'); music(null); burst(b);
    for(let i=0;i<18;i++) later(i*.09,()=>{
      const sp=E.prop('speck',780+hash(i)*100,160,{col:cols[i%cols.length],layer:2100});
      sp.arcTo(820+(i%5-2)*14,G-205,50,.65+i*.02,{spin:220,land:false});
      later(.62,()=>{sp.hide(); j.squash(.07); s('pat',.2,1.12+i*.04);});
    });
    sw.tw({density:0,size:.04,y:G-215},1.2,'in'); j.tw({spill:0,open:0,lid:1},.95,'back');
    s('magic',.6); E.cam.shake(7,.24); dolly(840,490,1.55,1.15); w(1.5);
    sw.hide(); j.fx('sparkle',{n:18,r:180,dur:1.8}); music('sprinkle'); shine(820,600); w(1.6);
    // Jar close-up: lid sealed, star glints.
    shot(820,620,2.4); j.shake(3,.6); shine(820,560); w(1.4);
    m.cheer(1.5); f.cheer(1.3); guest.hop(3,42,.4).tw({happy:1},.3); w(2.15);
    music('together'); shot(1040,530,1.12);
    m.face('joy').look(f).wave(1); f.face('joy').wave(.95); hover(f,2.8);
    guest.moveTo(1400,G,1.5).tw({lx:-1},.35); w(2.2);
    m.walkTo(720,1.4).arms('hips'); fly(f,1220,570,1.4,18); j.moveTo(1340,G,1.2); w(1.65);
    shot(1000,520,1.3); m.face('happy').nod(); f.face('star').voice('ooh'); guest.hop(1,28,.4); w(1.4);

    // ——— 11. Callback ———
    E.mark('One last sprinkle'); E.scene('bakery',{time:'sunset',tr:'iris',trDur:.9}); music('bake');
    stand=E.prop('stand',960); c=cake(960,615,{topped:1}); j=makeJar(1340,G).set({spill:0,open:0});
    m=miso(500,'smile'); f=fizz(1440,600,'happy'); guest=sailor(1640).set({happy:1,lx:-1});
    last=E.prop('speck',0,0,{col:'#ffe246',layer:40}).attach(m,'top',{dy:10});
    shot(980,490,1.14); m.arms('hips').voice('hum',{dur:1.2}); hover(f,3.2); guest.hop(1,30,.42); w(1.6);
    last.osc('rot',12,2.2,1.5); m.look(0,-1).face('sus'); f.look(m).face('oh'); w(1.45);
    shot(540,400,2.3); m.tw({tilt:6},.4); glance(m,1.1); w(1.4);
    music(null); f.jitter(2,.55).face('gulp').sfx('squeak',{gain:.42}); w(.75);
    sneeze(f,1);
    last.detach().layer(2000).arcTo(960,415,85,1.45,{spin:640,land:false});
    s('whistleUp',.5); m.face('oh').look(1,-1); f.face('oh').look(c); dolly(960,450,1.55,1.35); w(1.6);
    last.attach(c,'cherry',{dy:-8}).set({size:.75}); c.squash(.12); shine(960,415);
    E.fx('sparkle',[960,415],{n:12,r:85,dur:1.5}); music('sprinkle');
    m.face('star').arms('cheer').voice('yay'); f.face('star').cheer(1.15); guest.hop(2,36,.38); w(1.9);
    shot(1000,510,1.2); m.look(f).face('love').fx('hearts',{n:6,s:.75}); f.emote('heart',1.1); w(1.55);
    // Quiet beat: all three admire the sparkle.
    dolly(1100,540,1.15,1.5); m.arms('hips').face('happy'); f.face('happy'); hover(f,2); w(1.7);

    // ——— 12. Tea for three ———
    E.mark('Tea for three'); music('together');
    shot(1080,560,1.18); m.walkTo(640,1.45).arms('point'); fly(f,1240,640,1.35,16); w(1.6);
    m.tw({armR:108},.5); c.moveTo(780,700,.8); w(.7);
    c.attach(m,'handR',{dy:28,flip:false}); m.squash(.12).sfx('pat'); w(1);
    m.look(f).face('happy').nod(); f.face('yum').arms('beg').voice('gulp'); hover(f,2.8); w(1.5);
    guest.tw({lx:-1,ly:-1,pinch:1},.3).sfx('tweet'); w(1);
    c.detach().moveTo(960,615,1.05); s('pat'); shine(960,430); w(1.3);
    dolly(1140,560,1.22,1.25); m.tw({x:550},1.25); f.tw({x:1280,y:620},1.25);
    guest.moveTo(1520,G,1.4); w(1.55);
    m.face('yum').look(c); f.face('yum').look(c); guest.tw({ly:-1,pinch:1},.32).sfx('click'); w(1.35);
    // Share: Miso offers, Fizz leans in for a sniff (safe this time), crab gets the speck.
    shot(900,560,1.5); f.tw({x:1100,y:580,tilt:10},1).face('yum'); m.face('smug').nod(); w(1.3);
    f.face('happy').tw({tilt:0,x:1260},.8); w(1);
    shot(1520,700,2.1); last.detach().layer(1800).arcTo(1600,790,50,.95,{spin:420,land:false});
    guest.tw({pinch:1},.25); w(1);
    last.tw({size:.01},.25,'in'); later(.25,()=>{last.hide(); guest.squash(.22).sfx('munch',{pitch:1.42});});
    w(.65); guest.tw({happy:1,lx:0,ly:0},.35).hop(2,38,.36); music('sprinkle');
    E.fx('hearts',guest,{anchor:'top',n:7,s:.75}); w(1.55);
    shot(1080,560,1.14); m.laugh(1.45); f.laugh(1.35); hover(f,2); w(1.8);
    // Final group hug energy — then iris on the sailor.
    m.face('love').arms('hug'); f.face('love').arms('hug'); guest.tw({happy:1},.3); w(1.7);
    shot(1200,560,1.2); m.wave(.9); f.wave(.85); hover(f,2); w(1.85);
    guest.tw({pinch:1},.18).sfx('tweet'); w(.8); E.end(guest,{r:210,hold:1.25});
  }
};
