// Miso & Fizz • 01. Everything is timed in seconds. Each sequence starts a new shot or location.
module.exports = {
  title: 'The Runaway Donut',
  chapters: [
    'The cherry on top', 'Just one nibble', 'A baker on wheels',
    'Something in the middle', 'A new shell', 'Flying lessons', 'Sock in the wind',
    'Who is who?', 'The biggest bubble', 'Catch of the day', 'Tea for three',
  ],
  description: 'One cherry, one enormous strawberry donut and a very tickly dragon nose. When a sneeze sends their treat rolling through Croissant Cove, Miso and Fizz race past a fruit stall, bounce along the pier and float up into the clouds. Can they bring it home in time for tea?',
  tags: 'Miso and Fizz, The Runaway Donut, red panda, bubble dragon, bakery cartoon, funny cartoon for kids, slapstick, kids animation, sharing, friendship, original 2D animation, no dialogue, Tiny Wiggle TV',
  thumb: {t:211.34,text:'RUNAWAY DONUT!',pos:'top',size:92,colors:['#ffe246','#d63069']},
  build(E,T) {
    const {miso,fizz,shot,dolly,hover,fly,glance,spray,sneeze,bubble,wrap,burst,stride,K,GY:G} = T;
    const w=d=>E.wait(d), after=(d,fn)=>E.at(d,fn), music=(name,vol=1)=>E.music(name,{vol});
    const sound=(name,gain=.75,pitch=1)=>E.sfx(name,{gain,pitch});
    const roll=(d,t)=>{d.sfx('roll',{gain:.21,dur:t});};
    const ring=(x,y=G,layer=40)=>E.prop('donut',x,y,{layer});
    const twinkle=(x,y)=>{E.fx('twinkle',[x,y]); E.sfx('ting',{gain:.55,at:x});};
    const twirl=(d,dx,dt,ease='lin')=>d.tw({spin:d.v('spin')+dx*180/(202*Math.PI)},dt,ease);
    const surprise=(a)=>a.take('shock',{h:48,sweat:true});
    const peep=(a)=>a.tw({eo:0},.085).sfx('blink',{gain:.46}).w(.06).tw({eo:1},.1).w(.24);
    const hit=(x,y,g=.7)=>{ E.fx('impact',[x,y],{s:.8}); E.cam.shake(12,.24); sound('boing',g); };
    let m,f,d,b,p,c,stand;

    // A perfect throw. The garnish has other ideas.
    E.mark('The cherry on top'); E.scene('bakery'); music('bake');
    m=miso(468,'grin'); m.arms([20,104],0); stand=E.prop('stand',960);
    d=ring(960,615); c=E.prop('cherry',0,0,{layer:9}).attach(m,'handR',{dy:9});
    f=fizz(2090,645,'happy');
    shot(613,592,2.44,-5); m.look(c).tw({armR:51,sy:.9,tilt:10},.28);
    sound('windup',.44,1.4); w(.29);
    m.tw({armR:141,sy:1.05,tilt:-9},.16,'back').face('joy');
    dolly(873,380,1.31,.72); w(.09);
    c.detach().layer(1000).arcTo(960,216,86,.94,{spin:360,land:false}).sfx('whistleUp',{gain:.56});
    m.tw({sy:1},.42).look(1,-1); w(.5);
    m.face('happy').look(1,-1); w(.44);
    d.squash(.06); c.squash(.26).sfx('ding'); twinkle(1070,258);
    m.arms('hips').face('smug').voice('hum',{dur:.76}); w(.84);
    shot(973,360,1.66); d.fx('sparkle',{n:10,r:228,dur:1.6}); sound('harp',.5);
    fly(f,1390,515,1.25,44); f.face('star').look(d); w(1.25);
    f.voice('ooh'); hover(f,1.1); dolly(1160,367,1.62,.72);
    f.tw({tilt:14},.45).arms('beg'); w(.9);
    music(null); f.face('think').look(0,1).jitter(3,.44); sound('squeak',.4); w(.54);
    shot(1340,386,2.52); sneeze(f,1);
    c.detach().tw({x:477,y:378,spin:720},.68,'out2'); sound('zip',.6);
    dolly(557,447,1.62,.64,0,'out2'); m.face('oh').look(1,-1); w(.68);
    c.attach(m,'top',{dy:13,rot:false}); m.squash(.22).sfx('bonk',{gain:.7});
    m.face('sus').look(0,-1); c.osc('rot',17,3,.82,{decay:1}); w(.63);
    glance(m,1.15); music('deflate'); w(1.4);
    E.scene('title',{title:E.meta.title}); music('theme'); sound('pop'); after(.55,()=>sound('ting')); w(3.33);

    // A little bubble carries the cherry. Miso discovers what a paw tap does.
    E.mark('Pop goes the cherry'); E.scene('bakery'); music('tiptoe');
    m=miso(478,'sus'); c=E.prop('cherry').attach(m,'top',{dy:13});
    stand=E.prop('stand',960); d=ring(960,615); f=fizz(1430,648,'plead').layer(900);
    shot(927,514,1.23); f.arms('beg').voice('whimper',{gain:.69}); hover(f,3);
    m.look(f).arms('hips').tw({tilt:8},.36); w(.78);
    f.shakeHead().tw({tilt:-11},.45); m.face('happy').voice('aww').nod(); w(1.03);
    E.cam.on(m,1.82,.4,{dy:-56}); m.look(0,-1); w(.65);
    m.tw({sy:.72,tilt:-8},.3,'in').arms('cover'); sound('stretch',.58); w(.32);
    m.tw({sy:1,tilt:0},.38,'elastic').arms('out').sfx('boing');
    c.detach().layer(1000).arcTo(670,685,245,1.08,{spin:360,land:false});
    after(.53,()=>m.arms('point').face('smile').look(1,.65));
    dolly(650,493,1.46,1); w(1.08);
    c.attach(m,'handR',{dy:3}); m.squash(.08).sfx('pat'); w(.44);
    m.face('grin').look(f).voice('hey').tw({armR:113},.3);
    shot(920,545,1.28); f.face('joy').arms('cheer').voice('yay');
    fly(f,1060,827,1.13,5); w(1.25);
    f.face('happy').look(c); m.face('happy').nod(); hover(f,1.38,9); w(.8);
    // The same tickle the audience saw in the opening.
    shot(798,655,1.7); music(null); f.jitter(3,.5).face('gulp').look(0,1); sound('squeak',.52); w(.64);
    m.face('scared').look(f); sneeze(f,2); w(.16);
    c.detach().layer(1200); b=wrap(c,98,-7,.4); c.tw({x:500,y:385},1.36,'out2').osc('rot',6,1,1.35);
    m.face('oh').arms('reach').look(0,-1); f.face('oh').look(c); dolly(690,480,1.43,1.37);
    music('float'); w(1.5);
    m.face('sus').look(0,-1).voice('huh'); c.moveTo(231,480,1.75).osc('y',17,1,1.75);
    after(.6,()=>m.turn(-1).face('determined').look(c).arms('point'));
    dolly(376,573,1.7,1.58); w(1.75);
    c.osc('y',12,1,1.15); m.tw({armR:145,lean:.18},.35).voice('hmm',{dur:.58});
    w(.97); m.jumpTo(290,G,202,.91).arms('up'); w(.54);
    c.moveTo(698,339,.72,'out2').sfx('slideUp',{gain:.66}); m.face('shock').look(-1,-1);
    dolly(489,493,1.36,.58); w(.75);
    m.turn(1).arms('down').face('deadpan'); c.osc('y',22,.86,1.4); f.laugh(1.37);
    shot(709,520,1.36); m.look(c); w(.76); m.look(f).tw({tilt:9},.3); w(.58);
    // A tiny tap, then a slow-motion catch.
    music('teeter'); m.sneakTo(441,1.81); m.face('determined').look(c);
    f.face('gulp').arms('cover'); hover(f,4.3,10);
    c.moveTo(700,621,2.1).osc('rot',5,.77,2.54);
    dolly(644,567,1.93,1.88); w(2.22);
    m.arms([40,93],.38).tw({tilt:12},.4); c.osc('y',7,1,.9); w(.75);
    m.tw({armR:124,lean:.18},.12,'snap'); w(.13);
    music(null); burst(b); m.face('shock').look(1,-1);
    c.arcTo(960,214,121,1.48,{spin:360,land:false}); sound('whistleUp',.47);
    dolly(932,330,1.31,.86); w(1.46);
    c.attach(d,'top',{dy:4}).squash(.16); d.squash(.09); twinkle(947,128); music('sprinkle');
    w(.86); shot(940,493,1.21); m.face('joy').tw({lean:0,tilt:0},.18).cheer(1.28);
    f.face('joy').cheer(1.05); w(1.58);

    // Fizz wants a bite. He takes a flying run at the hole instead.
    E.mark('Just one nibble'); music('bake');
    m.face('happy').wave(.68); f.face('grin').wave(.62); w(.92);
    m.walkTo(-390,2.5).voice('hum',{dur:2.2,gain:.6});
    f.face('smile').look(m).arms('hips'); hover(f,2,8);
    dolly(1045,515,1.35,1.75); w(1.97);
    f.look(d).face('yum').voice('gulp').tw({tilt:-10},.26); w(.63);
    fly(f,1380,528,1.28,40,{back:true}); f.arms('beg').face('star'); w(1.36);
    shot(1180,398,1.72); f.look(d); hover(f,2.4); w(.65);
    f.emote('heart',.96).voice('ooh'); d.fx('sparkle',{r:210,dur:1.2,n:7}); w(1.35);
    E.cutaway('dream',{color:'#ffabb6'},()=>{
      const a=fizz(930,752,'love',1).set({size:1.56,turn:0}); hover(a,4.7);
      for(let i=0;i<5;i++){
        const r=ring(317+i*320,345-(i%2)*80).set({size:.48});
        r.spinBy(1.1,3,'lin'); r.osc('y',26,.68,3,{ph:i});
        after(.28+i*.57,()=>{r.layer(2000).moveTo(932,585,.37,'in').tw({size:.12},.36,'in');});
        after(.65+i*.57,()=>{r.hide(); a.sfx('munch',{pitch:.8+i*.12}).squash(.18).face('yum').tw({puff:1},.1).fx('hearts',{s:.58,anchor:'mouth'});});
        after(.94+i*.57,()=>a.face('joy',{mo:1.14}).tw({puff:0},.14));
      }
      a.arms('up').voice('yay'); dolly(956,478,1.18,3.82); w(3.52); a.laugh(.7); w(.83);
    });
    f.face('scheme').look(-1,0).tw({tilt:0},.3); music('tiptoe'); w(.58);
    f.look(1,0).snicker(.98); w(1.11); f.face('determined').arms('reach');
    f.tw({x:1536,y:583,lean:-.12},.72,'out'); sound('windup',.58); w(.8);
    f.layer(-350); fly(f,964,576,.46,0); f.sfx('zip'); w(.46);
    hit(1080,428); d.osc('rot',8,3,1.08,{decay:1}); f.face('shock').set({turn:0});
    music(null); shot(960,395,2.03); w(.77);
    f.face('deadpan').look(0,0); w(.43); peep(f);
    f.face('gulp').jitter(4,.72).voice('hmm'); c.osc('rot',16,4,.68); w(.86);
    shot(976,485,1.35); f.moveTo(1370,580,.33,'out').sfx('pop').face('scared');
    d.rollTo(1191,.5,'in'); c.detach().layer(1000).arcTo(1480,860,90,1.14,{spin:720,land:false});
    w(.5); f.layer(800).tw({turn:.55},.13); surprise(f); d.arcTo(1420,G,7,.51,{spin:72,sfx:'boing'}); w(.54);
    d.rollTo(2440,1.05,'in'); roll(d,1.1); f.turn(1).look(d);
    after(.25,()=>c.rollTo(2210,.85,'in')); music('rush');
    dolly(1433,614,1.33,.77); w(.87); f.voice('eek'); fly(f,2340,500,.82); w(.67);

    // Off the pedestal, right under the mixing bowl. Or so Miso thinks.
    E.mark('The mixing bowl'); E.scene('bakery'); shot(1240,597,1.25);
    m=miso(1470,'happy',-1); p=E.prop('bowl',0,0,{layer:10}).attach(m,'handR',{dy:116});
    m.arms('point',0).voice('hum',{dur:1.14}); p.osc('rot',4,1.9,1.2);
    d=ring(-230); f=fizz(-530,420,'scared',1); c=E.prop('cherry',-510,G);
    d.rollTo(873,1.53,'out2'); c.rollTo(516,1.45,'out2'); roll(d,1.53);
    fly(f,459,569,1.64,29); after(.73,()=>m.face('oh').look(d)); w(1.53);
    m.take('shock',{h:42}); music(null); d.rollTo(995,1.38,'out'); f.arms('point').voice('hey'); w(.9);
    m.arms('point').face('determined').look(d); p.tw({spin:180},.33,'back');
    c.rollTo(976,1.55,'out2');
    shot(1207,486,1.17); sound('sting',.64); w(.72);
    m.tw({armR:149,lean:.12},.27).sfx('swish');
    p.detach().layer(1500).arcTo(988,360,58,.68,{land:false});
    after(.28,()=>d.rollTo(259,1.18,'in'));
    f.take('shock',{mark:false,h:36}); w(.69);
    p.tw({y:G},.39,'in'); sound('slideDown',.52,1.38); m.arms('hips').face('smug');
    // Snap the trap shut with a single plunk.
    w(.39); p.squash(.22,.39); sound('clang'); E.cam.shake(9,.28);
    E.fx('dust',[993,G],{s:1.3}); w(.48);
    d.rollTo(246,.42,'out'); f.moveTo(622,572,.28).face('oh').look(d); w(.4);
    m.nod().voice('aha'); p.shake(3,.36); music('tiptoe'); w(.93);
    shot(985,734,2.36); w(.5); p.tw({spin:165,x:967},.61,'io'); sound('creak',.52);
    // The cherry rolls out instead.
    c.at(959,G).rollTo(1260,1.28,'out2'); c.layer(0);
    after(.83,()=>p.tw({spin:180,x:988},.19,'in').sfx('clang',{gain:.48}));
    w(1.67); twinkle(1260,771); w(.59);
    music('deflate'); shot(1394,593,1.74); m.face('sus').look(c).arms('down'); w(.73);
    glance(m); w(1.07); m.face('shock').look(1,0).voice('gasp');
    dolly(610,563,1.24,.59); m.arms('point'); f.face('grin').turn(-1).look(d); w(.73);
    d.osc('spin',8,.85,1.35); f.arms('out').voice('nya').wave(.78);
    w(1.12); music('rush');
    // A return trip. The bowl is a ramp.
    d.rollTo(780,.82,'in'); f.take('scared'); fly(f,530,395,.8,0,{back:true});
    m.face('scared').arms('up'); roll(d,.85); w(.82);
    d.arcTo(1690,G,457,1.23,{spin:266,sfx:'boing'}); sound('boing'); p.shake(); dolly(1384,454,1.1,.93);
    after(.34,()=>m.face('gulp').tw({sy:.49,sx:1.26},.18).sfx('squeak')); w(1.23);
    d.rollTo(2400,.76,'lin'); m.tw({sy:1,sx:1},.47,'elastic').turn(1).face('angry').sfx('pop');
    w(.56); m.exit('right','run',.8); fly(f,2220,544,1.45,18); c.rollTo(2370,1.32,'in'); w(1.26);

    // Out into Croissant Cove. The rolling pin becomes a skateboard.
    E.mark('A baker on wheels'); E.scene('lane',{tr:'whip'}); E.scroll(745,0);
    m=miso(355,'determined').set({turn:.93}); f=fizz(710,419,'gulp',1);
    d=ring(1510); d.set({spin:42}); c=E.prop('cherry',990,G);
    shot(931,551,1.07,-3); dolly(1000,540,1.15,2.7,1);
    stride(m,4.8,745); m.tw({x:624},3.8,'out2'); hover(f,3.28,38); f.tw({x:1190},3.1);
    twirl(d,3950,5.13); roll(d,4.8); d.bounce(23,3,4.8);
    c.spinBy(6,4.6,'lin').bounce(76,2.21,4.4); c.tw({x:2130},4.4,'in');
    after(1.18,()=>m.voice('hey').arms('reach')); w(2.56);
    f.face('determined').look(d); w(.72);
    fly(f,1492,478,.81,24); f.arms('reach'); E.cam.on(f,1.49,.51,{dy:130}); w(.81);
    f.face('smug').arms('hips'); d.sfx('boing'); d.arcTo(1709,G,241,.74,{sfx:'land'});
    w(.31); f.voice('eek').spinBy(1,.75).moveTo(830,374,.74,'out2'); f.face('dizzy').fx('stars'); w(.36);
    shot(976,562,1.12); E.scroll(0,.87); m.tw({lean:-.28},.22).sfx('skid',{gain:.55});
    d.rollTo(2500,.69,'in'); w(.65); m.face('gulp').tw({lean:0},.29);
    f.set({spin:0}).tw({x:1377,y:550},.88); hover(f,2.8);
    music('tiptoe'); p=E.prop('pin',2230,G); p.moveTo(924,G,1.29,'out2'); sound('roll',.38); w(1.39);
    m.face('think').look(p).arms('think'); f.face('sus').turn(m).look(p);
    shot(762,706,1.73); p.osc('spin',5,1.5,1.13); w(.71);
    m.face('grin').emote('idea',.88); dolly(801,540,1.48,.4); w(1.2);
    f.shakeHead().face('scared').arms('cover').voice('no');
    m.jumpTo(929,753,178,.73).arms('out'); w(.88);
    p.squash(.15); m.face('smug').voice('aha'); w(.9);
    m.osc('rot',13,1.7,1.49); p.osc('x',24,1.7,1.49); f.face('oh').look(m);
    m.face('scared').osc('armR',36,3,1.43).osc('armL',35,3,1.43);
    sound('wobble'); dolly(1059,521,1.26,1.34); w(1.53);
    m.face('determined').tw({lean:.17},.33); sound('windup',.5); w(.43);
    music('rush'); E.scroll(1000,1.1); m.tw({x:1470},1.16,'in'); p.tw({x:1465},1.16,'in');
    p.sfx('zip'); f.face('shock').tw({y:376,x:860},.5,'out'); w(1.17);

    // A tracking shot, then a low angle on the rolling pin as it clears three oranges.
    E.mark('The fruit stall'); E.scene('lane'); E.scroll(1020,0);
    m=miso(495,'grin',1,753).set({turn:.97}).arms('out',0); p=E.prop('pin',495,G);
    d=ring(1472); f=fizz(80,494,'determined',1);
    shot(995,521,1.12,3); twirl(d,7300,7.1); roll(d,6.83);
    d.bounce(18,2.9,6.9); m.osc('rot',7,.72,7.25); m.osc('armR',12,1.4,6.6);
    fly(f,1027,446,2.35,102); f.arms('reach'); dolly(821,528,1.2,2,-3);
    m.sfx('wind',{gain:.21,dur:5.9}); w(1.64);
    f.face('gulp').look(1,.5).voice('hey'); m.arms('up').face('oh'); w(.71);
    shot(566,740,1.9,-2);
    for(const [i,h] of [140,192,248].entries()){
      const fruit=E.prop('orange',1512,G); fruit.rollTo(-570,2.04,'lin');
      after(.65,()=>{
        p.arcTo(495,G,h,.75,{land:false});
        m.arcTo(495,753,h,.75,{sfx:'pat',squash:.12}); m.sfx('pizz',{midi:64+3*i});
        m.arms(i===1?'cheer':'out'); m.face(['gulp','smile','joy'][i]);
        if(i===2) p.spinBy(1,.75,'lin');
      });
      if(i===1){ shot(855,548,1.15,4); f.face('joy').voice('yay'); hover(f,3.16); }
      w(1.51);
    }
    m.face('smug').voice('hum',{dur:.48}); w(.42);

    // The donut rolls through a gap. The wider board catches the fruit.
    E.scene('lane'); music('teeter'); shot(1130,625,1.19);
    const crate=E.prop('crateCove',1435,G);
    const fruit=[];
    for(let i=0;i<3;i++) for(let j=0;j<3-i;j++) fruit.push(E.prop('orange',1435+(j-1+i/2)*110,644-i*99,{layer:-15}));
    d=ring(-130); d.rollTo(1060,1.06,'lin'); roll(d,2); w(.98);
    d.arcTo(2320,G,520,1.27,{spin:285,land:false}); d.sfx('boing'); dolly(1400,439,1.02,.47);
    w(.83); m=miso(-200,'smug',1,753).arms('hips',0); p=E.prop('pin',-200,G);
    m.moveTo(1047,753,1.24,'lin'); p.moveTo(1047,G,1.24,'lin'); f=fizz(94,473,'scared',1);
    fly(f,635,511,1.1); after(.68,()=>surprise(m)); w(1.22);
    music(null); m.set({x:1050}).tw({lean:-.23},.15).voice('gulp'); p.at(1050,G);
    E.cam.punch(m,1.83,{dx:83,dy:24}); w(.59);
    shot(1144,554,1.24); p.tw({x:1280},.16,'in'); m.tw({x:1214,lean:.3},.15);
    w(.16); hit(1260,784); sound('crash',.63,1.1); E.fx('poof',[1350,682],{s:1.55});
    p.layer(500).arcTo(2050,G,394,1.4,{spin:690,sfx:'clang'});
    m.arcTo(1451,667,104,.81,{spin:360,sfx:'splat'}); m.face('ouch'); m.layer(-600).tw({lean:0},.36);
    f.face('shock').arms('up'); crate.shake(18,.68);
    for (const [i,a] of fruit.entries()){
      const end=[220,485,884,1840,2064,1190][i];
      a.layer(i%2?330:0).arcTo(end,G,288+26*i,1.24+i*.091,{spin:i%2?440:-330,sfx:'pat'});
      after(1.24+i*.091,()=>a.rollTo(end+(end<1400?-448:448),1.48,'out'));
    }
    dolly(1070,492,1,1); w(.84);
    m.at(1447,674).tw({y:870,sy:.46},.37,'in').sfx('squeak'); m.shadow(false);
    w(.41); m.hide(); crate.squash(.23); w(.92);
    music('deflate'); f.turn(1).face('oh').look(crate); fly(f,976,646,1.23,8);
    dolly(1261,574,1.44,1.41); w(1.37);
    f.voice('huh').tw({tilt:15},.34); crate.shake(7,.66); sound('rumble',.36);
    w(.81); m.show().face('dizzy').tw({y:832,sy:1},.38,'back').fx('stars',{anchor:'face'}).sfx('pop');
    w(.52); f.face('joy').laugh(1.3); w(.53);
    const last=E.prop('orange',1450,79); last.layer(1500).fallTo(347,.53,{sfx:'bonk',dust:false}); w(.55);
    last.attach(m,'top',{dy:14}); m.squash(.14).face('deadpan'); glance(m,1.18);
    music('bake'); hover(f,2.42); w(1.37);
    // A distant roll reminds them of the job.
    sound('roll',.5); m.face('oh').look(1,0); f.face('oh').look(1,0); w(.72);
    m.face('determined').arms('cheer'); last.detach().arcTo(1020,G,116,1.01,{spin:-320,sfx:'pat'});
    m.jumpTo(1975,G,234,1.17); f.voice('aha'); fly(f,2220,337,1.33,38);
    dolly(1589,499,1.15,.65); w(1.42);

    // At the harbour a very small sailor finds a very large hat.
    E.mark('Something in the middle'); E.scene('pier'); music('bake');
    shot(948,548,1.03); d=ring(-221); d.rollTo(1120,2.72,'out2'); roll(d,2.6);
    d.bounce(26,2.1,2.5); c=E.prop('cherry',-589,G);
    c.rollTo(695,3.32,'out2'); after(1.72,()=>sound('drip',.58)); w(2.73);
    c.tw({spin:1800},.58,'back'); d.tw({spin:360},.83,'elastic'); sound('wobble',.54); dolly(1110,694,1.65,1.32);
    const crab=E.prop('crab',1960,G,{layer:510}); w(.82);
    const scuttle=(x,dt)=>{
      crab.moveTo(x,G,dt,'io').bounce(5,8,dt);
      for(let i=0;i<dt*5;i++) after(i*.2,()=>crab.sfx('click',{gain:.34,pitch:i%2?1.31:1.54}));
    };
    scuttle(1475,1.13); crab.tw({lx:-1,ly:-.58},.7); w(1.32);
    crab.tw({pinch:1},.19,'back').sfx('tweet',{gain:.7}); w(.73);
    crab.tw({pinch:0},.3); scuttle(1110,1.14); w(1.24);
    shot(1115,695,2.08); crab.tw({ly:-1,lx:0},.3); w(.68);
    // Through the hole, then hoist it like an enormous shell.
    crab.layer(-300).arcTo(1115,745,33,.51,{land:false}).sfx('hop',{pitch:1.46});
    w(.59); crab.tw({lx:-1},.2); sound('blink',.6); w(.61);
    crab.tw({lx:1},.18); sound('blink',.6); w(.62);
    crab.tw({lx:0,ly:0,happy:1},.22).sfx('tweet',{pitch:1.23}); w(.82);
    crab.layer(500).moveTo(1120,G,.44,'in').tw({pinch:1},.28);
    d.tw({y:774},.47,'back').sfx('slideUp',{gain:.66}); w(.53);
    d.attach(crab,'top',{dy:65,rot:false}).layer(-6);
    crab.hop(2,43,.33); d.osc('spin',12,1.47,1.21); music('tiptoe'); w(.91);
    shot(942,557,1.12); scuttle(1487,1.65); d.osc('spin',9,1.91,1.62);
    m=miso(-350,'determined'); m.runTo(432,1.44,{scramble:false});
    f=fizz(-230,451,'gulp',1); fly(f,765,584,1.85,38); w(1.92);
    f.face('oh').look(d); hover(f,5.27); m.face('gulp').arms('hips').voice('phew');
    m.tw({lean:.23},.41).osc('sy',.036,1.57,1.56);
    after(.67,()=>f.arms('point').voice('hey')); w(1.12);
    m.tw({lean:0},.27).face('happy').look(d); w(.64);
    scuttle(1288,.86); d.osc('spin',11,2,.93); crab.tw({lx:-1,happy:0},.32);
    m.face('sus').look(d); f.face('sus').look(d); w(.93);
    music(null); shot(1221,634,1.73); crab.tw({pinch:0},.28);
    d.detach().tw({y:G,spin:360},.3,'in'); crab.layer(-250); w(.32);
    sound('pat'); E.fx('dust',[1288,G],{s:.7}); w(.61);
    shot(594,526,1.89); m.face('think').arms('think').voice('hmm');
    f.face('think').tw({tilt:14},.26); w(.96);
    m.turn(f).look(f); f.turn(m).look(m); w(.7);
    m.shakeHead(); f.arms('shrug').voice('huh'); w(.9);

    // The children see the trick one beat before the two bakers.
    E.mark('The sideways shuffle'); shot(918,540,1.17); music('tiptoe');
    crab.layer(450).tw({pinch:1},.18);
    d.tw({y:775},.24,'back'); w(.24); d.attach(crab,'top',{dy:65}).layer(-7);
    scuttle(1699,1.46); d.osc('spin',11,1.96,1.53);
    f.tw({tilt:0},.18).turn(1).face('oh').look(d).arms('point'); w(1.23);
    m.look(d).face('shock').arms('out').voice('huh'); w(.27);
    d.detach().tw({y:G},.19,'in'); crab.layer(-450); w(.21);
    d.squash(.14).sfx('pat'); m.walkTo(805,1.43); f.turn(1); fly(f,1108,493,1.16,21);
    dolly(1245,583,1.27,1.46); w(1.48); m.face('sus').look(d);
    f.face('sus').look(d); hover(f,4,10); m.arms('hips'); w(.86);
    // A crack of the claw and the crab steps out.
    crab.tw({pinch:0},.21); scuttle(1378,1.08); w(.72);
    f.take('shock',{h:20}); surprise(m); music('sprinkle'); w(.87);
    shot(1404,705,1.89); crab.tw({happy:1,pinch:1,lx:0,ly:-1},.25,'back');
    crab.hop(2,27,.35).sfx('tweet'); E.fx('hearts',crab,{anchor:'top',n:5,s:.71}); w(1.5);
    crab.tw({lx:1,ly:-.6},.34); scuttle(1580,.74); w(.85);
    crab.layer(550).tw({happy:0,pinch:.25},.26); d.osc('spin',5,1.4,1.5);
    sound('squeak',.51); w(.94);
    shot(1230,524,1.18); music('together'); m.face('plead').arms('beg').voice('aww');
    f.face('sad').arms('cover'); fly(f,1174,671,1.1,7); w(1.25);
    f.tw({tilt:-12},.3).face('think').look(-1,-.5); hover(f,3.26);
    m.face('think').arms('think').look(f); w(.81);
    f.emote('idea',.98).face('grin').voice('aha'); m.face('oh'); w(1.18);
    f.turn(-1).arms('reach'); fly(f,-380,465,1.03,18); m.turn(-1).look(f); w(1.28);

    // A fair exchange. A round thing that really belongs at the pier.
    E.mark('A new shell'); music('bake');
    E.cutaway('rays',{color:'#1cc3c1'},()=>{
      const q=E.prop('buoy',960,840,{size:1.25}); q.spinBy(1,2.3,'out').sfx('harp');
      q.fx('sparkle',{n:14,r:360,dur:2.3}); dolly(960,540,1.15,2.34); w(2.42);
    });
    const tire=E.prop('buoy',-442,736,{size:.76,layer:900});
    f.at(-430,506).turn(1).face('grin'); fly(f,1179,521,2.12,42);
    tire.attach(f,'feet',{dy:284,flip:false,rot:false}).layer(8); m.face('happy').arms('cheer');
    m.turn(1).look(f); after(1,()=>crab.tw({lx:-1,happy:1},.29)); w(2.28);
    tire.detach().layer(43).moveTo(1194,G,.35,'in'); f.arms('out').voice('tada');
    w(.37); tire.squash(.13).sfx('boing',{gain:.63}); w(.6);
    shot(1414,624,1.55); crab.tw({pinch:1},.26); scuttle(1194,1.35);
    tire.osc('spin',6,2,1.47); fly(f,1086,378,1,33); w(1.49);
    crab.tw({happy:1,lx:0},.2).sfx('tweet',{pitch:1.28});
    tire.tw({y:771},.51,'back').sfx('slideUp'); w(.55); tire.attach(crab,'top',{dy:61}).layer(-9);
    crab.hop(3,59,.38); tire.osc('spin',13,1.39,1.28); w(1.32);
    shot(1252,550,1.17); scuttle(2890,2.48); tire.osc('spin',11,1.93,2.46);
    m.face('joy').wave(1.4); f.turn(1).wave(1.55).voice('yay'); hover(f,2.96);
    after(1.64,()=>m.face('happy').look(d)); w(2.48);
    m.walkTo(1294,1.42); f.face('grin'); fly(f,1632,420,1.48,63); w(1.59);
    m.arms('reach').face('smug').voice('phew'); f.arms('hips').face('smug'); w(1.21);

    // One tiny tickle. The whole pastry is now lighter than air.
    E.mark('Up, up, and away'); music(null); shot(1461,411,1.65);
    f.layer(1100).jitter(4,.6).face('gulp').look(0,1).sfx('squeak'); m.face('sus').look(f); w(.78);
    m.face('scared').arms('cover').shakeHead().voice('no'); f.face('scared');
    f.tw({y:433},.68); w(.79);
    sneeze(f,2); dolly(1500,573,1.34,.5); w(.24);
    d.layer(250); b=wrap(d,262,0,.67); m.face('oh').look(d); music('float');
    f.tw({x:890,y:461},1.18,'out'); w(1.16);
    d.moveTo(1650,603,2.3,'io').osc('spin',4,.5,2.34); d.sfx('magic',{gain:.6});
    m.arms('point').look(d); f.face('gulp').arms('beg').voice('huh'); hover(f,3.6);
    dolly(1408,455,1.23,1.86); w(2.37);
    m.face('determined').arms('up'); m.jumpTo(1555,G,253,.98);
    after(.38,()=>d.moveTo(1824,341,1.05,'out2')); m.voice('hey');
    w(1.27); m.turn(1).face('scared').look(1,-1);
    f.face('determined').arms('cheer'); w(.72);
    d.tw({x:1870,y:-130},1.48,'in'); f.turn(1); fly(f,1860,-110,1.59,4);
    m.take('shock',{h:32}); E.cam.to({y:344,x:1597,zoom:1.1},1);
    after(.7,()=>m.runTo(2460,1,{scramble:false,skid:false}));
    sound('whistleUp',.61); w(1.61);

    // The first flying lesson. A little bubble is too little. Two are still too little.
    E.mark('Flying lessons'); E.scene('pier'); shot(958,475,1.03);
    m=miso(724,'sad'); m.look(.6,-1).arms('down');
    f=fizz(1424,-260,'determined'); f.moveTo(1255,503,1.48,'out2').spinBy(-1,1.48,'out2');
    m.voice('sigh').tw({tilt:14},.85); sound('fall',.3,1.24); w(1.56);
    f.face('oh').look(m); hover(f,3.72);
    m.tw({tilt:0},.26).face('plead').arms('beg').voice('hmm'); w(.85);
    dolly(951,477,1.24,.78);
    m.think((ctx,t,env)=>{
      ctx.save(); ctx.translate(0,5*Math.sin(t*4)); env.icon(ctx,'miso',129,t); T.soap(ctx,89,t); ctx.restore();
    },2.44,{s:.94}); f.face('think').arms('think').look(-.2,-1); w(1.5);
    f.face('grin').arms('up').voice('aha').nod(); w(1.24);
    shot(1097,487,1.69); music('tiptoe');
    f.face('determined').tw({y:649},.76,'io').arms('hips'); m.face('happy').look(f); w(.83);
    const blow=(actor,seconds=.65)=>{
      actor.face('oh').tw({puff:.93,tilt:-8},seconds,'io').arms('out').sfx('inflate',{dur:seconds,gain:.46});
      w(seconds); actor.face('whistle').tw({puff:0,tilt:8},.21).voice('hic',{gain:.66}); 
    };
    blow(f); m.face('grin').tw({turn:0},.21);
    const cheeks=[];
    for (let i=0;i<2;i++){
      const a=bubble(...f.anchor('mouth'),63); cheeks.push(a); a.pop(.21,.22);
      const dx=i?83:-83; a.moveTo(724+dx,661,1.05,'out2'); m.look(1,i*.4);
      after(.72,()=>m.face('oh').look(dx/112,.62)); w(1.08);
      a.attach(m,'face',{dx,dy:108,rot:false}).sfx('bubble'); a.squash(.15);
      if(i===0){ shot(934,572,1.77); f.face('sus'); w(.66); blow(f,.56); }
    }
    shot(725,567,2.45); m.face('deadpan'); glance(m,1.22);
    m.osc('tilt',5,1.65,1.33); w(1.34);
    m.jumpTo(724,G,107,.63).arms('out'); sound('pfft',.53);
    dolly(903,535,1.36,.42); w(.8); cheeks.forEach(burst);
    music('deflate'); m.face('deadpan'); f.face('sad').voice('wah'); w(1.68);
    // A soft brush of Miso's fluffy tail does the trick.
    m.face('think').tw({turn:.55,tilt:0},.32); m.look(-1,.5); f.face('plead').arms('down'); w(.83);
    m.emote('idea',1.02).face('smile'); music('bake'); w(1.18);
    m.turn(-1).walkTo(942,1.05,{keepDir:true}); m.face('smug').look(-1,0);
    f.face('sus').look(m).tw({y:826},1); dolly(1136,678,1.8,1.22); w(1.08);
    m.osc('rot',6,2.5,1.44).osc('x',22,2.5,1.44); sound('swish',.58); w(.53);
    f.face('oh').jitter(2,1).voice('huh'); w(.71);
    f.face('gulp').look(0,1); m.turn(1).moveTo(726,G,.43).arms('out');
    music(null); shot(986,612,1.46); w(.54);
    sneeze(f,3); w(.08); m.face('shock').arms('up'); wrap(m,345,0,.71);
    m.sfx('magic'); music('float'); dolly(930,496,1.06,.65); w(.96);
    m.face('plead').look(.3,1); m.moveTo(684,607,2.29,'io');
    m.osc('rot',5,.76,2.3); f.face('happy').look(m).arms('cheer').voice('yay');
    after(.85,()=>m.tw({gait:1,walk:3.8},1.27,'lin').voice('ooh')); w(2.38);
    m.tw({gait:0},.29).face('joy').arms('out'); hover(f,2.1);
    dolly(759,394,1.16,1); w(1.2);
    m.moveTo(1021,-418,1.97,'in').voice('yay'); f.turn(1).face('determined');
    after(.45,()=>fly(f,1434,-70,1.81,15)); sound('slideUp',.53); w(2.04);

    // Rooftop laundry. A flapping sock catches a passing dragon.
    E.mark('Sock in the wind'); E.scene('roof'); E.scroll(197,0);
    shot(884,432,1.04); d=ring(1263,582); b=wrap(d,260,0,.01); b.set({sx:1,sy:1});
    d.moveTo(2180,372,5.83,'lin').osc('y',34,.44,5.9); d.spinBy(.49,5.94,'lin');
    const balloon=(x,y,face)=>{
      const orb=bubble(x,y,351);
      const a=miso(x,face,1,y+245).attach(orb,'center',{dy:245,scale:false,flip:false}).layer(-4).shadow(false);
      return [orb,a];
    };
    let orb; [orb,m]=balloon(304,1422,'joy');
    orb.tw({x:563,y:791},2.2,'out2'); m.arms('cheer'); f=fizz(993,1276,'happy',1).shadow(false);
    fly(f,1075,554,2.32,37); m.voice('yay',{gain:.65}); w(2.32);
    m.face('star').look(d).arms('point'); f.face('grin').look(d); hover(f,2.24);
    orb.osc('y',31,.41,2.46); dolly(1097,436,1.11,1.73,-3);
    m.voice('hey'); w(1.95);
    // Running inside the bubble sends Miso spinning.
    m.set({gait:1}).face('determined').tw({walk:7},2.47,'lin'); music('rush');
    m.sfx('scramble'); orb.moveTo(900,835,2.41,'io'); f.moveTo(1510,508,2.42);
    E.scroll(682,1.54); m.spinBy(-1,1.71,'in'); w(1.74);
    m.set({gait:0}).face('dizzy').arms('out').voice('oof'); orb.osc('x',38,2,.84);
    shot(1169,452,1.18); f.turn(m).laugh(1.25); w(1.27);
    const blue='#253763', pink='#ff537b';
    E.defProp('sock',{w:161,h:246,shadow:false,draw(ctx,P){
      ctx.translate(0,-241); ctx.rotate(.08*Math.sin(P.t*7));
      const pts=[[-48,0],[48,0],[47,110],[95,150],[82,203],[4,235],[-48,224],[-48,150]];
      K.smooth(ctx,pts); K.paint(ctx,'#fff6cc',blue,7);
      ctx.save(); ctx.clip(); for(const y of [50,103,156,210])K.rr(ctx,-64,y,180,27,0,pink);
      ctx.restore(); K.rr(ctx,-62,-4,124,43,12,'#ffbf33',blue,7); K.heart(ctx,0,89,20,pink);
    }});
    const laundry=E.prop('sock',2292,472,{layer:1650,size:1.17});
    const t0=E.t;
    E.custom((ctx,t)=>{
      const x=2292-(t-t0)*650;
      ctx.beginPath();ctx.moveTo(x-1353,46);ctx.quadraticCurveTo(x,320,x+1353,49);K.paint(ctx,null,blue,6);
      for(const i of [-2,-1,1,2]){
        ctx.save();ctx.translate(x+i*452,185-16*i*i); ctx.rotate(.075*Math.sin(t*5+i));
        const color=[pink,'#906eda','#ffbc29','#18d6c3'][i<0?i+2:i+1];
        K.rr(ctx,-170,0,340,425,17,color,blue,7);
        for(const y of [35,360,388]) K.line(ctx,[[-166,y],[166,y]],'#fff8cc',12);
        K.star(ctx,0,205,76,'#fff5d7',null,0,5,.57,.21);
        for(const u of [-121,121]) K.rr(ctx,u,-16,21,51,6,'#f5b54d',blue,4);
        ctx.restore();
      }
    },{z:1830,dur:5.9});
    m.face('oh'); f.turn(1).face('grin'); laundry.moveTo(1510,472,1.203,'lin');
    after(.6,()=>f.face('shock').arms('out')); w(1.2);
    sound('splat',.61); laundry.attach(f,'top',{dy:206}).layer(40); f.shake(14,.42).face('ouch');
    E.cam.shake(7,.3); music('deflate');
    orb.tw({x:730},1.42); f.osc('rot',21,1.55,1.6).voice('mumble',{dur:1.23}); w(1.84);
    shot(1492,399,1.94); f.arms('up').shake(13,.68); sound('stretch',.48); w(.85);
    laundry.detach().layer(1800).arcTo(-449,1314,31,1.23,{land:false,spin:-530});
    sound('pop'); f.squash(-.19).face('sus').tw({tilt:12},.33); hover(f,2.35); w(.69);
    glance(f,1.06); w(1.34); shot(1136,421,1.11);
    m.laugh(1.38); orb.osc('y',21,.65,1.7); f.turn(m).face('deadpan'); w(1.16);
    music('rush'); f.turn(1).face('determined').arms('reach'); m.face('grin').arms('out');
    fly(f,2390,354,1.16,69); orb.moveTo(2500,644,1.72,'in'); sound('zip',.58); w(1.66);

    // Far above the boats. Drift with the bubbles as they meet in midair.
    E.mark('The cloud bank'); E.scene('aloft'); music('float'); E.scroll(267,0);
    const mist=(x,y,s,dt,z=2100,dx=-2600)=>{
      const start=E.t;
      E.custom((ctx,t)=>{
        const u=(t-start)/dt; ctx.translate(x+u*dx,y+38*Math.sin(u*6.28)); ctx.scale(s,s);
        for(let i=0;i<2;i++) {
          const paint=i?'#fffefa':'#cfebff', lift=i?-21:0;
          for(let j=-3;j<=3;j++) {
            const top=(j%3?66:0)+Math.cos(2*j)*36;
            K.ell(ctx,j*104,top+lift,158,125+38*Math.cos(j*1.83),paint);
          }
          K.ell(ctx,0,110+lift,377,97,paint);
        }
      },{dur:dt,z});
    };
    const drift=(a,n=4,r=26)=>a.osc('y',r,.46,n).osc('x',r*.6,.26,n);
    [orb,m]=balloon(376,543,'happy'); m.arms('out'); d=ring(1390,564); b=wrap(d,266,0,.01);
    f=fizz(973,428,'joy',1); hover(f,5.8,38);
    shot(950,506,1,-4); dolly(978,478,1.13,4,3);
    m.spinBy(1,3.44,'io'); orb.moveTo(507,867,4.15); f.moveTo(1000,630,3.58);
    d.moveTo(1508,711,4).spinBy(.7,4.5,'lin'); f.arms('cheer'); m.voice('ooh');
    mist(1680,830,1.07,3.45); mist(2290,127,.42,2.65);
    w(3.84); m.face('smile').look(d); f.face('grin').look(d); w(.64);
    // The two bubbles rebound like billiard balls.
    music('bake'); shot(1017,542,1.04);
    f.arms('point').voice('hey'); fly(f,1390,302,1.03,8); w(1.14);
    m.face('determined').arms('reach'); orb.moveTo(892,857,1.19,'in'); d.osc('y',12,.5,1.22);
    f.face('gulp').turn(-1).look(m); hover(f,2.64); w(1.19);
    function bump(x,y) {
      hit(x,y,.67); orb.osc('sx',.143,3,.7,{ph:4.71,decay:1});
      b.osc('sx',.17,3,.7,{ph:4.71,decay:1}); m.squash(.14);
    }
    bump(1235,518); m.face('shock').voice('oof'); orb.moveTo(478,860,1.06,'out2');
    d.moveTo(1721,754,1.08,'out2').spinBy(.49,1.19); dolly(1088,541,1,1,-4); w(1.24);
    m.face('sus').arms('hips'); f.face('think').arms('think').tw({y:408},.89);
    drift(d,2.76); drift(orb,2.76); w(1);
    f.emote('idea',.97,{s:.76}).voice('aha').face('happy'); m.look(f); w(1.18);
    fly(f,2072,650,1.35,4); m.face('oh').arms('out'); dolly(1552,565,1.38,1.19); w(1.45);
    f.turn(-1).face('determined').arms('reach').tw({lean:.17},.33);
    f.tw({gait:1,walk:7},1.5,'lin').voice('grumble',{gain:.57,dur:1.04});
    f.fx('sweat',{anchor:'head'}); d.shake(6,1.08); E.scroll(40,1); w(.86);
    f.tw({x:1449},1.35,'in'); d.moveTo(1063,706,1.35,'in');
    dolly(929,494,1.05,1.18); m.arms('out'); sound('slideDown',.54); w(1.35);
    bump(803,494); m.spinBy(-1,1.39).face('scared'); f.face('shock').tw({gait:0,lean:0},.17);
    orb.moveTo(284,782,1.33,'out2'); d.moveTo(1608,681,1.45,'out2').spinBy(1,2.43);
    f.layer(1800).spinBy(1,1.02).moveTo(1041,495,1.16,'out'); w(1.45);
    shot(943,416,1.04); music('deflate'); m.face('dizzy').arms('down');
    f.face('dizzy').fx('stars',{anchor:'head'}).voice('huh'); hover(f,2.54);
    drift(orb,2.1); drift(d,2.1); w(1.67);

    // A cloud hides all three. The shapes come out one at a time.
    E.mark('Who is who?'); music('tiptoe'); E.scroll(680,1);
    m.face('happy'); f.face('determined').turn(1); d.moveTo(1285,729,2.6);
    mist(2730,551,3.52,3.46,4100,-3760);
    sound('wind',.36); w(1.77);
    E.scene('aloft'); E.scroll(289,0);
    const fluff=(a,r)=>{
      const start=E.t;
      return E.custom((ctx,t,S)=>{
        if(!S.state(a).vis) return;
        const [x,y]=S.anchor(a); ctx.translate(x,y); ctx.rotate(.22*(t-start));
        for(let i=0;i<12;i++){
          const th=i*Math.PI/6; K.ell(ctx,Math.cos(th)*r*.66,Math.sin(th)*r*.66,
            r*.43,r*(.41+.061*Math.sin(2*t+i)),i<=6?'#dbf5ff':'#fffdf8');
        }
        K.ell(ctx,-.03*r,-.06*r,r*.87,r*.88,'#fffefa');
        K.ell(ctx,-.38*r,-.37*r,.36*r,.29*r,'#ffffff');
      },{z:3600});
    };
    shot(942,513,1.01); mist(912,551,3.52,1.86,4000,-3181);
    [orb,m]=balloon(1433,520,'gulp'); m.turn(-1); d=ring(476,686); b=wrap(d,261,0,.01);
    f=fizz(912,594,'oh'); hover(f,11.8,34); f.tw({turn:0},.24);
    const fm=fluff(orb,343), fd=fluff(d,267), ff=fluff(f,148);
    drift(orb,10.2,38); drift(d,10.8,39); w(1.66);
    for(const [i,obj] of [d,f,orb].entries()){
      obj.bounce(62,2,.57); obj.sfx('pizz',{midi:[60,72,55][i]}); w(.73);
    }
    f.jitter(8,.47); sound('squeak',.53); dolly(910,511,1.74,.57); w(.62);
    ff.t1=E.t; f.shake(15,.48).fx('poof',{col:'#fffdfa'}).voice('hic');
    w(.72); f.face('sus').look(1,0); w(.69); f.look(-1,0); w(.86);
    f.layer(2050).tw({turn:.58},.25).face('smug').arms('point').turn(1).voice('aha'); w(.51);
    shot(1281,505,1.23); fly(f,1014,634,.76,33); w(.81);
    f.arms('point').face('yum'); f.tw({x:1082,lean:.11},.42);
    sound('chomp'); w(.45); fm.t1=E.t; orb.fx('poof',{col:'#ffffff',s:1.4}); m.face('sus').look(f);
    m.arms('hips').voice('huh'); f.face('shock').tw({lean:0,x:905},.37,'back'); w(.89);
    f.face('whistle').look(-.45,-1).arms('down'); w(.82);
    music('sprinkle'); shot(550,485,1.55); d.shake(11,.46); w(.46);
    fd.t1=E.t; d.fx('poof',{col:'#fff',s:1.65}); d.fx('sparkle',{r:230,dur:1.53}); twinkle(516,313);
    f.turn(-1).face('star').voice('ooh'); w(1.52);

    // Brushing the last bit of fluff off a dragon's nose is a delicate operation.
    E.mark('One breath too many'); shot(967,539,1.03); music('teeter');
    drift(d,5.6,22); drift(orb,5.6,22); f.face('gulp').look(0,1); hover(f,4.2);
    const puff=E.prop({w:83,h:48,shadow:false,draw(ctx){
      for(let i=-1;i<=1;i++)K.ell(ctx,i*21,-14+4*i*i,21,19,'#fffefa','#ccedff',2);
    }}).attach(f,'nose',{dy:14}).layer(5);
    f.jitter(3,.72).tw({tilt:9},.32); sound('squeak',.41); w(.89);
    m.face('gulp').arms('cover').voice('no'); f.face('scared').shakeHead(); w(1.09);
    shot(927,491,2.36); f.tw({puff:1},.57).face('oh').voice('ooh'); w(.68);
    f.arms('cover').face('deadpan').tw({puff:0,tilt:0},.3); music(null); w(.92);
    peep(f); f.voice('phew'); w(.27);
    shot(951,498,1.03); f.turn(1); sneeze(f,1); puff.hide(); f.tw({x:815},.38,'out');
    w(.29); burst(orb); m.detach().set({spin:0}).face('shock').arms('up').voice('gasp');
    music('teeter'); m.tw({walk:4,gait:1},1.3,'lin').look(.21,1);
    d.moveTo(460,527,2.45); f.face('shock').turn(m); w(.56);
    E.cam.punch(m,1.91); glance(m,1.06); w(1.14);
    m.face('scared').voice('eek').tw({y:1730},.88,'in'); sound('fall',.58);
    dolly(1050,626,1.17,.56); f.arms('reach').face('determined'); w(.68);
    fly(f,1313,1660,.79,0); w(.57);

    // Down through the cotton. Fizz gets below Miso and blows a wobbly landing pad.
    E.mark('The biggest bubble'); E.scene('aloft'); music('rush'); E.scroll(187,0);
    const fallStart=E.t;
    E.custom((ctx,t)=>{
      for(let i=0;i<35;i++) {
        const x=2440*T.hash(i+.85)-300;
        const y=(T.hash(7*i)*1740-(t-fallStart)*(650+700*T.hash(i+2))+14700)%1740-311;
        K.line(ctx,[[x,y],[x+19,y+139*T.hash(i+.5)+66]],'#ffffff85',3+8*T.hash(i+1));
      }
    },{z:-400,dur:5.11});
    m=miso(715,'scared',1,546).arms('up',0); m.voice('wah'); m.osc('armL',25,2.2,4.13).osc('armR',25,2.2,4.13);
    m.tw({gait:1,walk:8},3.55,'lin').moveTo(814,810,4.51,'lin'); m.osc('rot',11,.97,3.86);
    shot(975,420,1.1,-7); f=fizz(1410,0,'determined');
    f.moveTo(1306,693,1.41,'out2').tw({spin:-26},.72);
    sound('wind',.55); mist(2320,302,.7,2.34,4500,-3050); w(1.46);
    f.tw({spin:0},.29).face('gulp').look(m).voice('huh'); dolly(1026,550,1.2,.9,1); w(1.06);
    f.arms('reach').face('determined').tw({y:895},.7); m.face('gulp').look(f); w(.7);
    blow(f,.67); f.tw({tilt:0},.24); spray(...f.anchor('mouth'),-1,8);
    // Anchor the centre of the expanding sphere, rather than scaling about the floor.
    const pad=(x,top,r,dur)=>{
      const q=bubble(x,top+r,r); q.set({size:.06,y:top+r+18});
      q.tw({size:r/300,y:top+2*r},dur,'out2').sfx('inflate',{gain:.65,dur});
      return q;
    };
    let cushion=pad(824,848,392,.6); m.tw({gait:0},.12).arms('out');
    dolly(967,511,1.03,.64,0); w(.64);
    const spring=(a,power=1)=>{
      a.osc('sy',.049*power,2.63,.83,{ph:4.71,decay:1}).osc('sx',.12*power,2.63,.82,{ph:1.57,decay:1});
      m.squash(.29*power,.62); m.sfx('boing',{pitch:1.07/power}); E.cam.shake(7,.26);
    };
    m.at(824,848); spring(cushion); f.face('oh').arms('point'); w(.16);
    m.arcTo(728,853,291,1.68,{land:false,spin:-360}); m.face('shock'); f.look(m);
    f.tw({y:527},1.15,'out2'); music('sprinkle'); w(1.69);
    spring(cushion,.7); m.face('happy').voice('phew'); f.face('joy').arms('cheer').voice('yay');
    w(.79);
    music('together'); shot(1030,582,1.42); hover(f,5.14,21);
    m.turn(1).look(f).arms('beg').voice('aww'); f.face('plead').look(m);
    m.fx('hearts',{anchor:'handR',n:4}); w(1.52);
    f.face('happy').tw({tilt:12},.37).nod(); m.face('joy').wave(.84);
    w(1.2); sound('ting'); m.face('oh').look(0,-1); f.face('oh').look(.4,-1);
    dolly(988,475,1.07,.9); w(1.05);
    // There's the donut. How can they get up there?
    E.cutaway('aloft',{},()=>{
      const far=ring(874,510).set({size:.53}); wrap(far,150,0,.01);
      far.spinBy(.37,2.39,'lin').moveTo(1197,451,2.5,'lin'); far.fx('sparkle',{r:139,dur:2.37});
      dolly(1047,368,1.51,2.27); sound('harp',.46); w(2.44);
    });
    m.face('think').look(.15,1).arms('think'); f.face('think').arms('think'); w(.84);
    m.arms('point').face('grin').emote('idea',1.05).voice('aha'); f.look(cushion); w(1.29);

    // A springboard made of bubbles. Each leap reaches one step higher.
    E.mark('Three bounces'); music('bake'); shot(935,425,1.03);
    f.turn(-1).face('determined').arms('reach'); hover(f,1.08);
    m.face('determined').arms('out').tw({sy:.78},.4); sound('stretch',.54); w(.45);
    m.tw({sy:1},.2); spring(cushion); m.arcTo(1067,726,240,1.64,{land:false});
    m.arms('cheer').face('joy').voice('yay'); after(.4,()=>{blow(f,.36); spray(...f.anchor('mouth'),-1,6,247);});
    w(.86);
    const small=pad(1082,726,194,.53); f.tw({x:1497,tilt:0},.43); w(.8);
    spring(small,.79); m.face('grin').look(f); f.face('smug').nod(); w(.6);
    m.turn(-1).arcTo(607,616,145,1.46,{land:false,spin:-360}); m.voice('yay');
    f.face('oh'); f.moveTo(1213,516,.69); w(.54);
    spray(...f.anchor('mouth'),-1,8,353,211); f.face('whistle').sfx('pfft',{gain:.4});
    const upper=pad(607,617,159,.61);
    dolly(841,392,1.07,.68); w(.93); spring(upper,.74);
    m.face('determined').turn(1).arms('up'); f.arms('up').face('grin').voice('hey');
    w(.62); m.tw({sy:.7},.35); sound('windup'); music(null); w(.48);
    m.tw({sy:1},.15); spring(upper,1.17); m.moveTo(1138,-503,1.42,'in');
    f.face('shock').arms('reach'); fly(f,1372,-197,1.6,10);
    sound('whistleUp',.71); after(.66,()=>burst(upper)); w(1.45);

    // For an instant, everything hangs still at the top of the arc.
    E.mark('Got it!'); E.scene('aloft'); music('float');
    d=ring(1253,582); b=wrap(d,269,0,.01); d.osc('y',21,.6,2.01);
    m=miso(431,'determined',1,1590); m.arms('up',0);
    shot(1018,459,1.04,6); m.moveTo(777,679,1.69,'out2').tw({spin:360},1.61,'out2');
    f=fizz(1466,1525,'oh'); fly(f,1666,690,2.21,4,{back:true}); w(1.73);
    m.face('oh').look(d).arms('reach').tw({x:844,y:615},.84,'out2');
    dolly(1154,452,1.28,1.21); hover(f,3.78); w(1.05);
    m.look(f).face('gulp'); f.face('determined').nod().voice('aha'); w(.89);
    music(null); m.face('determined').tw({armR:139,lean:.17},.51);
    d.osc('spin',4,2,.79); sound('stretch',.46); w(.67);
    burst(b); d.tw({x:1184,y:641},.38,'in').spinBy(1,.68,'out2'); m.arms('point');
    dolly(1110,548,1.06,.48); w(.4);
    m.face('joy').tw({lean:0},.17); d.tw({x:1188,y:661,size:.9},.28,'out');
    E.fx('confetti',[1120,558],{n:55}); music('theme'); f.cheer(1.33); m.voice('yay');
    w(1.24);
    // They remembered the donut. They forgot the way down.
    m.face('oh').look(0,1); f.face('gulp').look(.4,1); music(null); w(.71);
    m.face('deadpan').tw({turn:0},.22); sound('blink'); w(.86);
    m.face('scared').voice('eek').arms('up'); m.moveTo(786,1672,1.17,'in');
    d.moveTo(1321,1773,1.17,'in').spinBy(1,1.17,'in'); f.face('shock').arms('reach');
    sound('fall',.61); after(.51,()=>fly(f,1528,1415,1.09,0)); w(1.37);

    // The sailor repays the favour.
    E.mark('Catch of the day'); E.scene('pier',{time:'sunset'}); music('rush');
    const pal=E.prop('crab',446,G,{lx:1,layer:65,happy:1});
    const raft=E.prop('buoy',0,0,{size:.76}).attach(pal,'top',{dy:61}).layer(-9);
    shot(561,643,1.54); pal.moveTo(730,G,1.4).bounce(6,7,1.4);
    raft.osc('spin',7,2,1.4); pal.sfx('tweet'); w(1.42);
    sound('fall',.44); pal.tw({lx:0,ly:-1,pinch:1,happy:0},.22).hop(1,48,.39); w(.65);
    shot(956,497,1.06); raft.detach().tw({x:960,y:862,sy:.44,sx:1.62},.68,'io').layer(21);
    pal.moveTo(474,G,.81); sound('slideUp'); w(.89);
    m=miso(856,'scared',1,-149).arms('up',0); m.moveTo(959,735,.78,'in');
    f=fizz(1566,36,'scared'); f.moveTo(1460,536,1.2);
    w(.79); m.squash(.32).face('ouch'); raft.osc('sy',.21,2.5,.72,{ph:4.71,decay:1});
    hit(953,718); dolly(1027,435,1.02,.47); w(.17);
    m.layer(550).arcTo(626,G,256,1.54,{spin:-360,sfx:'pat'}); m.face('oh').look(-1,-1);
    d=ring(1027,-167); d.arcTo(953,776,0,1.39,{land:false,spin:360});
    f.arms('reach'); pal.moveTo(282,G,.67); w(1.4);
    d.squash(.28); raft.squash(.23); E.cam.shake(11,.32); sound('boing');
    w(.23); d.arcTo(1028,756,118,.95,{sfx:'pat',dust:false,spin:360}); music('sprinkle');
    m.turn(1).arms('down').face('dizzy'); f.face('oh').look(d); hover(f,3.05); w(1.15);
    m.face('star').look(d); f.face('star').arms('cheer').voice('ooh');
    d.fx('sparkle',{n:14,r:240,dur:1.6}); w(1.51);
    music('together'); shot(589,607,1.44);
    pal.hop(2,46,.38).tw({happy:1,lx:1,ly:-1},.21).sfx('tweet');
    m.turn(-1).face('love').arms('beg').voice('aww'); m.nod(); w(1.15);
    m.fx('hearts',{anchor:'handR',n:6,s:.83}); pal.tw({pinch:0},.34); w(1.65);
    // The cherry catches up with them at last.
    shot(986,570,1.08); c=E.prop('cherry',-128,G,{layer:1700});
    c.rollTo(935,1.41,'lin'); roll(c,1.2); m.turn(1).face('oh').look(c); f.face('oh').look(c);
    w(1.4); c.arcTo(1028,355,78,1.17,{land:false}); c.tw({spin:2520},1.17,'lin');
    m.look(1,-1); f.look(1,-1); sound('boing'); dolly(1053,467,1.19,1.12); w(1.2);
    c.squash(.19); twinkle(1020,296); f.cheer(1.31); m.cheer(1.4); pal.hop(3,45,.43);
    w(1.71);

    // Home at tea time. Two halves, three hungry friends.
    E.mark('Tea for three'); E.scene('bakery',{time:'sunset',tr:'iris',trDur:.83}); music('bake');
    shot(972,484,1.09); m=miso(485,'smile'); f=fizz(1440,617,'happy');
    stand=E.prop('stand',960); d=ring(960,615); c=E.prop('cherry',960,218,{layer:1510});
    const guest=E.prop('crab',1590,G,{happy:1,lx:-1,ly:-1,layer:500});
    m.arms('point').voice('tada'); f.arms('cheer').hop(2,35,.39); hover(f,3.7);
    guest.hop(2,43,.47); d.fx('sparkle',{dur:1.8,r:214}); w(1.52);
    f.face('yum').look(d).arms('beg').voice('gulp');
    guest.tw({pinch:1},.24).sfx('tweet'); m.face('oh').tw({tilt:8},.44); w(1.37);
    m.face('smug').nod().arms('out'); dolly(962,423,1.38,.86); w(1);
    // A pastry trick, split on the beat.
    m.arms('up').jumpTo(633,G,145,.8); m.voice('aha');
    after(.44,()=>{ d.squash(.22); c.arcTo(1388,615,18,1.43,{land:false,spin:360}); sound('boing'); });
    w(.68); d.moveTo(959,469,.47,'out2').spinBy(1,.54); w(.51);
    stand.tw({y:1460},.78,'in'); stand.shadow(false);
    sound('magic'); E.fx('poof',[960,304],{s:1.72,col:'#fffbea'}); d.hide();
    const halves=[E.prop('piece',945,367,{layer:855}),E.prop('piece',978,360,{layer:852})];
    halves[0].arcTo(813,664,39,1.12,{land:false,spin:-360});
    halves[1].arcTo(1300,673,17,1.12,{land:false,spin:360});
    f.arms('point').face('oh').moveTo(1394,709,1.05); f.layer(900);
    m.arms('point').face('grin'); dolly(1023,578,1.41,1.19);
    w(.66); c.layer(1710).moveTo(1714,861,.61,'in'); w(.47);
    for(const [i,h] of halves.entries()) {
      h.attach(i?f:m,'handR',{dy:20,flip:false}).layer(50); h.squash(.11).sfx('pat');
    }
    f.face('star').voice('ooh'); hover(f,6.2,9); m.face('joy').voice('yay');
    after(.28,()=>{c.squash(.29); sound('pat');}); w(.96);
    shot(1058,585,1.5); m.face('happy').look(f).tw({tilt:0},.24);
    // Clink the pieces like teacups.
    m.tw({x:746,armR:107},.71); f.tw({x:1232,armR:102},.71); f.face('happy').look(m);
    w(.71); twinkle(1031,563); E.fx('hearts',[1022,553],{s:.72,n:5}); w(.67);
    m.tw({x:601,armR:85},.73); f.tw({x:1344,armR:77},.71);
    m.face('yum').look(halves[0]); f.face('yum').look(halves[1]); w(.9);
    music(null); guest.tw({happy:0,pinch:0,ly:0},.3).sfx('squeak');
    m.face('oh').look(guest); f.face('oh').tw({turn:0,tilt:-9},.34).look(guest); w(.8);
    // The biggest piece of fruit for the smallest friend.
    shot(1708,736,2.29); guest.tw({lx:1,ly:.27},.33); w(.87);
    c.rollTo(1820,.85,'out').tw({spin:2880},.87,'out'); guest.tw({pinch:1},.33).sfx('click');
    w(1.06); music('together'); guest.tw({happy:1},.29).hop(2,42,.33); w(.8);
    f.turn(-1).tw({turn:.55,tilt:0,x:1170,y:592},.85); m.arms('point').nod();
    dolly(1063,596,1.13,1.11); w(1.24);
    m.eat(halves[0]); after(.3,()=>f.eat(halves[1])); sound('munch',.68);
    after(.62,()=>sound('munch',.73,1.2)); w(1.06);
    m.arms('hips').face('joy').voice('hum',{dur:.73}); f.arms('hips').face('joy'); hover(f,2.6);
    guest.moveTo(1692,G,.51); c.moveTo(1780,777,.51); w(.72);
    c.attach(guest,'head',{dx:75,dy:4}); guest.sfx('tweet'); w(.81);
    // The very same tickle. Miso knows exactly where the cherry will land.
    E.mark('One last tickle'); music(null);
    f.face('gulp').look(0,1).sfx('squeak').jitter(3,.73); m.face('sus').look(f); w(.82);
    f.tw({y:727},.57).turn(1); guest.tw({happy:0,lx:-1,ly:-1},.18); w(.69);
    shot(1423,650,1.55); sneeze(f,1);
    c.detach().layer(1300).arcTo(604,390,119,1.79,{land:false,spin:720}); w(.26);
    dolly(661,461,1.46,1.23); m.arms('cover').face('gulp').look(0,-1);
    sound('whistleUp',.61); w(1.53);
    c.attach(m,'top',{dy:14}); m.squash(.22).face('deadpan').sfx('bonk'); music('deflate');
    glance(m,1.18); w(1.34);
    shot(1038,534,1.12); guest.moveTo(939,G,1.36).bounce(6,7,1.31).tw({pinch:1},.48);
    f.turn(m).laugh(1.32); m.look(guest).face('smile'); w(1.42);
    m.arms('point').tw({tilt:19,sy:.84},.32,'in'); f.face('oh'); w(.33);
    c.detach().arcTo(940,822,55,.99,{land:false,spin:360}); sound('slideDown',.64,1.52);
    m.tw({sy:1,tilt:0},.43,'back'); dolly(954,725,1.77,.9); w(.88);
    c.tw({size:.01},.16,'in'); w(.16); c.hide(); guest.squash(.24).sfx('munch',{pitch:1.47});
    guest.tw({happy:1,lx:0,ly:0},.21).hop(2,32,.34); music('sprinkle');
    E.fx('hearts',guest,{anchor:'top',n:6,s:.71}); w(1.34);
    dolly(985,612,1.24,.62); m.laugh(1.35); f.laugh(1.26); w(1.25);
    guest.tw({pinch:1},.15).sfx('tweet'); E.end(guest,{r:188,hold:1.01});

  }
};
