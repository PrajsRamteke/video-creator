// The five-note tiptoe belongs to the visitor. We hear it before we ever see a face.
module.exports = {
  title: 'The Flour Phantom',
  description: 'Five little points, not a single toe! A trail of stars has appeared in the flour at Croissant Cove Bakery. Detective Miso tries a magnifying glass, a footprint parade and a very wobbly stakeout. It takes a pair of dragon hiccups to find out who really needs a helping paw.',
  tags: 'Miso and Fizz, The Flour Phantom, bakery mystery, detective cartoon, funny red panda, bubble dragon, seaside adventure, footprints, friendship, wordless cartoon, original 2D animation, Tiny Wiggle TV',
  chapters: ['A perfect dusting', 'Detective Miso', 'The footprint test', 'Six little feet',
    'The phantom', 'Follow the cherry', 'The flying flour', 'A bubble for each bump',
    'Five little points', 'Back to the bay', 'A thank-you kiss'],
  thumb: {t: 108, text:'WHO DID IT?', pos:'top', size:105, colors:['#ffdf38','#d72564']},
  build(E,T) {
    const {miso,fizz,shot,dolly,fly,hover,glance,sneeze,wrap,burst,bubble,stride,K,hash,TAU,GY:G} = T;
    const {ell,line,rr,paint,smooth,star,blob,heart} = K;
    const ink='#51263e', snow='#fffef4', shade='#cad6f2', gold='#ffbf32', teal='#17b6bf';
    const w=d=>E.wait(d), at=(dt,fn)=>E.at(dt,fn), music=(name,vol=1)=>E.music(name,{vol});
    const s=(name,gain=.66,pitch=1)=>E.sfx(name,{gain,pitch});
    const note=(x,i)=>E.sfx('pizz',{midi:[72,76,79,83,81][i%5],at:x,gain:.86});
    const glint=(x,y)=>{E.fx('twinkle',[x,y]); s('ting',.52);};
    const mark=i=>E.mark(module.exports.chapters[i]);
    const bake=()=>E.scene('bakery');

    // The flour bed and the tracks use the same shallow perspective.
    E.defProp('flourBed',{w:1760,h:200,shadow:false,stretch:false,layer:-900,draw(c){
      ell(c,0,7,886,118,'#a04c453e');
      for(const lift of [8,0]) {
        const col=lift?shade:snow;
        ell(c,0,lift,876,113,col);
        for(let i=0;i<47;i++){
          const a=i*TAU/47;
          ell(c,832*Math.cos(a),104*Math.sin(a)+lift,37+hash(i+4)*48,11+hash(i)*14,col);
        }
      }
      for(let i=0;i<114;i++){
        const a=i*2.4,r=.66+.52*hash(i+2);
        ell(c,840*r*Math.cos(a),119*r*Math.sin(a),2+hash(i)*6,2+hash(i)*3,r>1?snow:'#f4e8d8');
      }
    }});
    E.defProp('track',{w:140,h:80,shadow:false,layer:-490,stretch:false,draw(c,P){
      c.scale(1,.61);
      for(const dy of [-6,0]){
        const col=dy?'#a08595':'#d78958', rim=dy?'#dfd4e3':'#ba6747';
        if(P.opts.type==='dragon'){
          for(let d of [-1,1]){
            ell(c,d*47,12+dy,30,38,col,rim,4);
            for(let j=-1;j<=1;j++) ell(c,d*47+j*23,-38+dy+6*j*j,10,14,col,rim,3);
          }
        } else if(P.opts.type==='crab'){
          for(const d of [-1,1]) for(let j=0;j<3;j++) ell(c,d*(27+j*22),dy+27*j-28,8,16,col,rim,3,d*.52);
        } else star(c,0,dy,71,col,rim,6,5,.52,P.opts.angle||0);
      }
    }});
    E.defProp('sifter',{w:235,h:105,shadow:false,draw(c){
      rr(c,-27,-12,152,26,13,'#f2505a',ink,6);
      rr(c,102,-47,206,96,19,teal,ink,7);
      for(let x=125;x<=296;x+=16) line(c,[[x,15],[x,34]],'#12748b',6);
      ell(c,205,-42,103,20,'#27798c',ink,6);
      for(let i=-1;i<=1;i++) ell(c,205+52*i,-47,42,25-10*i*i,snow);
      heart(c,204,-5,17,gold,ink,3);
    }});
    // The magnified eye blinks independently, then the glass swings down to the clue.
    E.defProp('loupe',{w:178,h:244,shadow:false,params:{eye:0,gaze:0,open:1},draw(c,P){
      rr(c,-16,-112,32,141,15,'#913e51',ink,7);
      rr(c,-21,-96,42,47,9,gold,ink,6);
      c.translate(0,-158);
      ell(c,0,0,89,89,gold,ink,7); ell(c,0,0,76,76,'#b4fafd64',ink,6);
      if(P.eye>.01){
        c.save(); c.globalAlpha*=P.eye;
        ell(c,0,0,74,74,'#ed8c43'); c.scale(1,Math.max(.04,P.open));
        ell(c,0,0,68,71,snow,ink,4); c.translate(19*P.gaze,3);
        ell(c,0,0,46,53,'#95444c',ink,6); ell(c,0,-4,39,44,'#35142d');
        ell(c,-16,-24,14,15,'white'); ell(c,17,6,7,7,'white'); c.restore();
      }
      c.beginPath(); c.arc(0,0,65,3.52,4.32); paint(c,null,'#ffffffce',10);
      ell(c,48,38,6,11,'#ffffffcd',null,0,.68);
    }});
    const heapPath=c=>smooth(c,[[-148,-15],[-129,-49],[-111,-54],[-96,-102],[-67,-125],
      [-46,-177],[-14,-196],[31,-185],[63,-151],[87,-135],[99,-87],[130,-59],[139,-28],
      [150,-8],[100,1],[63,-5],[22,4],[-27,0],[-74,7],[-117,-1]]);
    E.defProp('heap',{w:300,h:198,params:{peek:0,gaze:0},draw(c,P){
      ell(c,0,4,158,17,'#8d72963f');
      blob(c,heapPath,snow,{ink:'#756389',dark:shade,lw:5,sh:[-18,-16]});
      for(let i=0;i<14;i++){
        const y=16+hash(i+.3)*138,x=(hash(i+9)-.5)*(220-y);
        ell(c,x,-y,2+hash(i)*4,3,'#e4e1ed');
      }
      if(P.peek>.01) for(const d of [-1,1]){
        ell(c,d*27,-91,19,26*P.peek,ink);
        ell(c,d*27+P.gaze*7-4,-91-P.peek*9,7,7*P.peek,'white');
      }
    }});
    // A rounded sea star. Each tip waves on a slight delay, even in a held pose.
    E.defProp('pippin',{w:214,h:200,params:{look:0,joy:0,blink:0,wave:0},draw(c,P){
      const mama=P.opts.mama, color=mama?'#ba85ff':'#ff797a';
      const shape=[];
      c.translate(0,-94);
      for(let i=0;i<10;i++){
        const a=i*TAU/10-TAU/4, r=i%2?53:106+Math.sin(P.t*5+i)*3;
        shape.push([Math.cos(a)*r,Math.sin(a)*r-(i===2?P.wave:0)]);
      }
      blob(c,c=>smooth(c,shape,true,.92),color,{ink,dark:mama?'#8850b3':'#df395e',lw:5,sh:[-4,-10]});
      for(let i=0;i<10;i+=2){
        const [x,y]=shape[i];
        for(const r of [.6,.74,.83]) ell(c,x*r,y*r,5-(r-.6)*9,4,'#ffdb80');
      }
      for(const d of [-1,1]){
        ell(c,34*d,13,12,6,'#f54975');
        if(P.blink>.65) {
          c.beginPath(); c.arc(cosX(d),-1,10,3.4,6.04); paint(c,null,ink,5);
        } else {
          ell(c,19*d,-6,16,21,snow,ink,3.5);
          ell(c,19*d+5*P.look,-5,10,15,'#321730');
          ell(c,19*d+5*P.look-3,-11,4,5,'white');
        }
      }
      c.beginPath(); c.moveTo(-11,19); c.quadraticCurveTo(0,10+23*P.joy,11,19);
      c.quadraticCurveTo(0,10+42*P.joy,-11,19); paint(c,ink,ink,4);
      if(mama){
        for(let i=0;i<5;i++) ell(c,32+15*Math.sin(i*TAU/5),-64+15*Math.cos(i*TAU/5),11,11,'#fff7ce',ink,2);
        ell(c,32,-64,9,9,gold,ink,2);
      }
      function cosX(d){return 19*d;}
    }});
    E.defProp('kissMark',{w:110,h:110,shadow:false,draw(c,P){
      star(c,0,0,54,P.opts.mama?'#bb73ff65':'#ff65848f',P.opts.mama?'#913ecc':'#db3b63',6,5,.54,.16);
      for(let j=0;j<5;j++) ell(c,39*Math.sin(j*TAU/5+.16),-39*Math.cos(j*TAU/5+.16),3,3,snow);
    }});
    const flour=()=>E.prop('flourBed',960,877);
    const trail=(x,y=885,type,angle=0)=>E.prop('track',x,y,{type,angle});
    const heap=(x,peek=0)=>E.prop('heap',x,G,{peek,layer:430});
    const dust=(x,y,k=1)=>E.fx('poof',[x,y],{col:snow,s:.6*k,dur:.55});
    const wink=a=>a.keys('blink',[[.1,1],[.25,0]]).sfx('blink',{gain:.4});
    const print=(x,i,y=887)=>{
      trail(x,y,undefined,(i%2?1:-1)*.2).set({sx:.45,sy:.22}).tw({sx:1,sy:1},.18,'back');
      note(x,i);
    };
    function bound(a,x,i,d=.65,h=83){
      print(a.v('x'),i);
      a.arcTo(x,G,h,d,{land:false}).osc('rot',9,1/d,d);
      at(d,()=>{a.squash(.19,.38);s('pat',.5);});
    }
    let m,f,c,lens,p,b,guest,mama;

    // Cold open. The baker looks up at the sifter exactly when the flour starts to hop.
    mark(0); bake(); music('bake');
    m=miso(159,'happy').arms('point',0); const sieve=E.prop('sifter').attach(m);
    const bed=flour().at(398,877).set({sx:.035,sy:.11});
    shot(503,713,2.04,-3); m.walkTo(1150,3.32,{ease:'lin'}).voice('hum',{dur:3.15,gain:.6});
    m.osc('armR',6,4.1,3.38); sieve.osc('rot',4,4.1,3.4);
    bed.tw({x:960,sx:1,sy:1},3.48,'lin'); dolly(1180,603,1.4,3.28);
    const start=E.t;
    E.custom((ctx,t,S)=>{
      for(let i=0;i<76;i++){
        const q=((t-start)*2.15+hash(i))%1;
        if(t-start<q*.46||t-start-q*.46>3.34) continue;
        const [x,y]=S.anchor(sieve,'base');
        ell(ctx,x+124+hash(i+3)*161-q*130,y+41+q*155,3+hash(i)*5,6,snow);
      }
    },{dur:3.85,z:1220});
    s('wind',.36,1.4); w(3.55);
    m.face('smug').tw({armR:126,tilt:-8},.44).look(1,-1); glint(1520,593);
    shot(960,553,1.08); p=heap(262); p.grow(1,.55,'back').set({sy:.04}).tw({sy:1},.59,'back'); w(.8);
    m.nod().voice('aha'); music(null);
    for(const [i,x] of [452,637,839].entries()){
      bound(p,x,i,.51,56); w(.7);
    }
    m.face('sus').look(-1,1).tw({tilt:8},.35); p.squash(.22); w(.81);
    m.turn(-1).arms('hold').voice('huh'); dolly(644,810,2.06,.74); w(.87);
    p.tw({peek:1,gaze:1},.25).sfx('blink'); w(.56);
    p.tw({peek:0},.08); bound(p,238,3,.83,164); w(.83); bound(p,-215,4,.61,86);
    m.take('shock'); dolly(1020,562,1.45,.46); w(1.15);
    glance(m,1.05); music('deflate'); w(1.34);
    E.scene('title',{title:E.meta.title}); music('theme'); s('pop'); at(.56,()=>s('ting')); w(3.33);

    // A detective's equipment is only as good as the end you look through.
    mark(1); bake(); music('tiptoe');
    flour(); [392,594,792,984].forEach((x,i)=>trail(x,866+36*(i%2),null,i*.19));
    m=miso(1322,'think',-1); f=fizz(-300,576,'grin',1);
    shot(613,883,3.35,3); dolly(945,856,2.73,2.22);
    for(let i=0;i<4;i++) at(i*.57,()=>note(392+200*i,i)); w(2.4);
    shot(1202,629,1.74); m.look(.7,1).arms('think').voice('hmm').tw({tilt:21},.7); w(1.19);
    m.tw({sy:.78,lean:.19},.65).arms('point'); s('creak',.42); w(.8);
    lens=E.prop('loupe').attach(f,'handR'); f.arms('point',0);
    dolly(922,557,1.32,1.55); fly(f,824,776,1.84,26); f.voice('hey'); w(1.92);
    m.tw({sy:1,lean:0,tilt:0},.44,'back').face('happy').look(f).voice('ooh');
    hover(f,2.22,8); lens.osc('rot',9,1.32,1.4); glint(986,458); w(1.38);
    m.walkTo(1142,.61).arms('point'); f.face('smug').nod(); w(.71);
    lens.attach(m); s('pat'); f.arms('hips'); w(.38);
    fly(f,565,607,1.25,69,{back:true}); m.face('determined').look(.5,.7); shot(1107,543,2.16);
    m.tw({armR:46},.6); lens.tw({rot:-37},.6); w(.74);
    // Match cut to the lens over Miso's right eye.
    lens.attach(m,'face',{dx:58,dy:158}).set({eye:1}); m.arms('think').tw({turn:.17},.28);
    s('boing'); lens.keys('gaze',[[.36,1],[1.04,-1],[1.92,0]]); dolly(1115,557,2.88,1.96);
    at(.89,()=>s('tick')); at(1.85,()=>s('tick')); w(2.15);
    lens.keys('open',[[.11,.03],[.29,1]]).sfx('blink'); w(.64);
    shot(905,622,1.72); lens.attach(m).set({eye:0,rot:-30}); m.arms('point').tw({turn:.65},.35);
    f.face('oh').look(lens); hover(f,5.2); w(.54);
    lens.tw({rot:171},.54,'back').sfx('swish'); m.face('sus').tw({armR:85,tilt:14},.44); w(.82);
    shot(946,856,3.25); m.walkTo(935,1.44,{sfx:false}); lens.osc('rot',6,1.12,1.41);
    dolly(740,856,3.25,1.44); s('scratch',.45); w(1.64);
    m.walkTo(755,1.21,{sfx:false}); dolly(570,831,2.55,1.22); w(1.36);
    // The next shoe in the lineup has a dragon on it.
    fly(f,526,G,.78,13,{back:true}); f.face('happy'); w(.91);
    lens.tw({rot:188},.53); m.face('oh').voice('huh'); w(.74);
    shot(671,655,1.81); f.face('gulp').look(0,1); m.look(f); w(.95);
    lens.tw({rot:-5},.46).sfx('slideUp',{pitch:1.28}); m.walkTo(1044,1.3,{keepDir:true}).arms('point');
    f.look(m).face('plead').arms('beg'); dolly(788,626,1.58,1.31); w(1.55);
    m.tw({tilt:-9},.3).voice('hmm'); f.shakeHead().voice('whimper'); w(1.25);
    m.face('smile').nod().arms('hold'); lens.tw({rot:46},.52); w(1.01);

    mark(2); bake(); music('bake');
    flour(); trail(842); m=miso(441,'smile'); f=fizz(1420,620,'think');
    shot(938,612,1.22); hover(f,2.1); m.arms('point').look(.85,1).voice('hey'); w(.88);
    m.hop(2,55,.47).arms('out'); f.look(m).tw({tilt:14},.58); w(1.2);
    f.face('grin').emote('idea').arms('cheer'); fly(f,1100,569,1.05,79); w(1.24);
    dolly(977,716,1.92,.69); f.look(0,1).face('determined').arms('out').tw({sy:.83},.36); w(.67);
    f.tw({sy:1.14,y:G},.42,'in').sfx('slideDown',{pitch:1.4}); w(.42);
    f.set({fly:0,sy:1}).squash(.35,.62).voice('oof'); dust(1100,G); trail(1100,878,'dragon'); s('thump'); w(.81);
    f.face('smug').arms('hips'); fly(f,1383,673,1.13,33,{back:true}); w(1.24);
    shot(971,872,3.13); note(842,1); w(.82); s('honk',.44,1.38); w(1.09);
    shot(899,606,1.24); m.face('smile').shakeHead().arms('shrug'); f.face('happy').voice('yay'); w(1.12);
    // Fizz tries to spread out into the same silhouette. The belly makes a different print.
    f.arms('out').tw({sx:1.25,sy:.9,tilt:9},.36); hover(f,1.25); m.face('sus').look(f); w(1.16);
    fly(f,742,542,1.47,86,{spin:-360}); f.voice('hum',{dur:1.04}); w(1.5);
    f.tw({rot:-88,x:690,y:838},.63,'in').sfx('fall',{pitch:1.5});
    m.face('gulp').tw({lean:-.28},.28).arms('up'); w(.63);
    s('splat'); E.cam.shake(9,.24); dust(821,834,2); f.squash(.29).face('ouch');
    const flourSpot=E.prop('heap',0,0,{size:.29}).attach(m,'nose',{dy:7});
    flourSpot.grow(.29); w(.91);
    f.tw({rot:0,x:1195,y:687,sy:1,sx:1,tilt:0},1.08,'back').face('dizzy').sfx('boing');
    m.face('sus').tw({lean:0},.4).look(0,.91); w(1.27);
    E.cam.on(m,2.61); m.tw({tilt:13},.47).voice('huh'); flourSpot.osc('rot',14,1.48,1.3); w(1.39);
    shot(879,508,1.54); f.face('grin').look(m).laugh(1.16); hover(f,1.57); w(1.2);
    music(null); f.face('gulp').look(0,1).jitter(4,.54); s('squeak'); w(.69);
    sneeze(f,2);
    const soap=bubble(1050,551,79); soap.moveTo(...flourSpot.anchor(),1.07).tw({y:623},1.07);
    dolly(575,509,1.95,1.03); m.face('oh').arms('cover'); w(1.08);
    soap.hide(); flourSpot.detach().layer(800); b=wrap(flourSpot,79,-5,.18);
    flourSpot.moveTo(734,336,1.74).osc('rot',17,.68,1.72);
    m.look(.77,-1).voice('ooh'); music('float'); w(1.91);
    burst(b); dust(734,323); flourSpot.hide(); m.face('joy').voice('aha').arms('cheer'); w(1.05);
    shot(859,567,1.39); f.face('smile').wave(.79); m.look(f).nod(); w(1.09);

    // Six dots, two claws, one loud alibi.
    mark(3); bake(); music('tiptoe');
    flour(); [675,867,1058].forEach((x,i)=>trail(x,868+i*16));
    m=miso(349,'sus'); f=fizz(1302,560,'think'); c=E.prop('crab',2110,G);
    p=heap(1632); shot(1045,635,1.07); hover(f,4.4);
    c.moveTo(1644,G,1.56).sfx('run',{pitch:1.55,dur:1.5,gain:.32}); p.shake(4,.58); w(1.75);
    c.tw({pinch:1},.17).sfx('snap'); w(.45); c.sfx('snap',{pitch:1.28});
    m.face('oh').look(p).arms('point'); f.turn(1).look(p).voice('huh'); w(.86);
    shot(1628,765,2.66); p.tw({sx:1.18,sy:.74},.43); s('stretch',.46); w(.52);
    p.tw({sx:1,sy:1},.43,'elastic').arcTo(1984,G,148,1.07,{land:false,spin:360});
    c.hop(1,47,.54).tw({happy:1,lx:-1},.31); s('boing'); w(1.26);
    dust(1984,G); p.hide(); c.sfx('tweet').osc('pinch',.48,3,1.12); w(1.18);
    shot(1021,583,1.12); m.face('determined').arms('think').voice('hmm');
    f.face('grin').arms('point'); fly(f,1157,638,.92,26,{back:true}); w(1.11);
    c.tw({pinch:0,happy:0},.2).moveTo(1280,G,1.47).bounce(9,4,1.46);
    m.sneakTo(662,1.69); dolly(1068,691,1.56,1.66); w(1.83);
    f.look(c).voice('hey').hop(1,61,.63); c.tw({ly:-1},.33); w(.89);
    c.hop(1,128,.85).sfx('whistleUp',{gain:.4,pitch:1.4}); f.face('oh').arms('up');
    shot(1251,709,2.14); w(.85); trail(1280,883,'crab'); dust(1280,G); s('tick'); w(.63);
    c.moveTo(1560,G,1.14).tw({pinch:1,happy:1},.56); w(1.28);
    shot(1166,888,3.55); music(null); note(1058,4); w(.73);
    for(let j=0;j<6;j++) at(j*.18,()=>{s('tick',.53,.8+j*.14); E.fx('twinkle',[1280+(j<3?-1:1)*(27+j%3*22),866+j%3*16],{s:.29});});
    w(1.42); music('deflate'); shot(1082,601,1.39); m.arms('down').face('deadpan').voice('sigh');
    f.face('think').look(.41,1); c.tw({pinch:0,happy:0},.35); w(1.58);
    // The printmaker comes out behind Miso. Only the sailor is looking that way.
    p=heap(72); p.set({peek:1,gaze:1}); shot(883,611,1.03); music('tiptoe');
    m.look(f).arms('shrug'); hover(f,4.12); f.turn(-1).look(m).shakeHead(); w(1.23);
    bound(p,265,0,.77,54); c.shake(5,.52).tw({lx:-1,ly:0},.32); w(.96);
    bound(p,457,1,.71,83); c.hop(2,48,.39).tw({pinch:1},.19).sfx('snap'); w(.94);
    m.turn(-1).face('sus').look(1,1); p.tw({peek:0},.09); f.face('oh'); w(1.02);
    dolly(534,671,1.79,.76); m.tw({lean:.23,tilt:16},.6).arms('think'); w(1.06);
    p.jitter(4,.78).tw({peek:1},.18); music(null); s('blink'); w(.89);
    m.take('shock',{h:48}); p.hop(1,56,.47).tw({peek:0},.19); dolly(730,574,1.26,.44); w(1.12);
    f.face('gulp').voice('eek').arms('cover'); m.turn(1).face('scared').arms('out').voice('mumble',{dur:1}); w(1.41);

    // Miso's version grows each time he tells it.
    mark(4); music('teeter'); shot(916,590,1.42);
    m.tw({sx:.8,sy:.76},.62).arms('beg'); f.tw({tilt:18},.54).look(m); w(.95);
    m.tw({sx:1.15,sy:1.18},.56,'back').arms('up').voice('yell',{dur:.62,gain:.54});
    f.take('scared',{h:26}); w(1.11);
    E.cutaway('dream',{color:'#7554ad'},()=>{
      const tiny=miso(415,'gulp').set({size:.72});
      const ghost=heap(1310,1).set({size:.63,gaze:-1});
      shot(965,635,1.17,3); tiny.sneakTo(796,2.03).look(ghost); ghost.jitter(4,1.76); w(2.22);
      for(const [i,z] of [1.4,2.27,3.49].entries()){
        ghost.grow(z,.58,'back').sfx('boing',{pitch:1.28-i*.28});
        tiny.tw({x:719-i*138,tilt:-8-8*i},.65).look(1,-1).arms(i?'up':'out'); w(.91);
      }
      ghost.osc('rot',7,.82,2.7).osc('sy',.08,2.5,2.31); s('wind',.5,.57);
      tiny.face('scared').jitter(6,1.17).voice('whimper'); dolly(965,511,1.04,.94,-5); w(1.25);
      ghost.hop(1,158,1.04).tw({x:855},1.04); tiny.exit('left','run',.87).voice('scream',{gain:.48}); w(1.09);
      E.cam.shake(18,.38); dust(855,G,3); s('thud'); w(.68);
    });
    m.set({sy:1,sx:1}).arms('down').face('gulp'); f.face('sus').look(p);
    music(null); shot(811,612,1.24); p.tw({peek:1},.14).sfx('squeak',{pitch:1.76}); w(1.14);
    f.tw({tilt:0},.34).laugh(1.38); m.face('deadpan'); c.tw({happy:1},.27).hop(2,31,.34); w(1.61);
    music('bake'); m.walkTo(1009,1.48,{keepDir:true}); fly(f,687,716,1.88,226);
    f.face('smile').wave(.9); p.tw({gaze:1},.35); dolly(632,709,1.88,1.82); w(2.05);
    f.arms('beg').voice('aww').tw({tilt:13},.59); p.osc('rot',7,1,1.1); w(1.26);
    f.tw({sy:.76,y:831},.49); p.tw({sy:.76},.4); s('squeak',.46); w(.69);
    f.tw({sy:1,y:601},.68,'back').arms('out'); p.tw({sy:1},.39,'back').hop(1,159,.7); s('boing'); w(.98);
    f.face('happy').voice('yay'); p.tw({peek:0},.16); w(.85);
    // A sniff sends the little pile skittering out of sight.
    f.face('gulp').tw({puff:.65},.41).jitter(3,.48); s('windup'); w(.58);
    p.arcTo(-215,G,133,1.06,{land:false}); print(457,2); f.tw({puff:0},.26).face('oh').voice('huh');
    dolly(378,737,1.56,.74); w(1.27);
    shot(1059,581,1.25); f.turn(1).arms('shrug'); m.face('think').tw({tilt:0},.43).arms('think');
    c.moveTo(1309,G,1.21).sfx('click'); w(1.44);
    m.face('grin').emote('idea'); f.face('oh').look(m); w(1.27);

    // Give the moving heap a red marker. When it ducks, the marker changes heads.
    mark(5); bake(); music('tiptoe');
    flour(); m=miso(305,'determined'); f=fizz(746,562,'happy',1);
    const left=heap(750), mid=heap(1080), right=heap(1410);
    p=mid; c=E.prop('crab',1753,G,{lx:-1});
    const cherry=E.prop('cherry').attach(f,'handR',{dy:24}); f.arms('point',0);
    shot(1036,585,1.08); m.arms('point').look(p); hover(f,1.5,9);
    c.tw({pinch:1},.32).sfx('snap'); w(.89); p.tw({peek:1,gaze:-1},.24); s('blink'); w(.85);
    fly(f,971,708,1.48,78); f.look(p).face('determined'); dolly(1049,601,1.87,1.48); w(1.57);
    f.tw({armR:42},.47); p.tw({peek:0},.15); w(.53);
    cherry.detach().layer(1120).moveTo(1080,666,.26); w(.27);
    cherry.attach(p,'top',{dy:5}).squash(.16); p.squash(.14); glint(1107,585); w(.82);
    fly(f,476,569,1.4,129,{back:true}); f.face('smug').arms('hips'); dolly(1010,622,1.14,1.46); w(1.67);
    m.face('smug').nod().voice('aha'); c.tw({happy:1},.27); w(1.1);
    // A sweep, a hurdle and a fake-out. Let the audience track the cherry in a wide.
    music('teeter'); shot(1061,671,1.31); hover(f,6,12);
    function swap(a,z,d,h){
      const x=a.v('x'), dest=z.v('x');
      a.arcTo(dest,G,h,d,{land:false}).sfx('swish',{gain:.5}); z.moveTo(x,G,d,'io').squash(.22);
      at(d,()=>{a.squash(.21); z.squash(.13); s('pat');});
      w(d+.35);
    }
    f.face('sus').look(1,.8); m.face('oh'); swap(mid,right,1.07,226);
    c.hop(1,59,.45); swap(mid,left,1.24,291);
    m.tw({tilt:19},.37); f.tw({tilt:-14},.45).voice('huh'); swap(right,left,.79,214);
    p.tw({peek:1},.13).sfx('squeak'); w(.71);
    shot(1031,629,1.58); music(null);
    p.tw({sy:.54,sx:1.3},.47).sfx('stretch'); w(.48);
    cherry.detach().layer(1220).arcTo(1410,666,315,1.69,{land:false,spin:360});
    p.tw({sy:1,sx:1,peek:0},.35,'elastic'); s('whistleUp'); w(.32);
    swap(mid,left,.96,193); w(.07);
    cherry.attach(right,'top',{dy:5}); right.squash(.22); s('pop'); w(.87);
    shot(955,586,1.08); m.face('grin').voice('aha').arms('point'); f.face('dizzy').shakeHead();
    c.shake(7,.63).tw({pinch:1,happy:0},.25); w(1.19);
    music('tiptoe'); m.sneakTo(1195,2.66); f.face('think').look(p); hover(f,3.3);
    dolly(1346,650,1.67,2.58); w(2.86);
    m.tw({lean:.27,sy:.82,tilt:14},.54).arms('hold'); w(.8);
    m.tw({armR:65},.22); right.squash(.16); s('pat'); w(.52);
    right.shake(7,.55); m.face('sus').look(1,.8); s('creak'); w(.8);
    right.tw({sy:.12,sx:1.45},.22,'in'); dust(1410,774,1.42); s('pfft');
    m.face('shock').tw({lean:0,sy:1,tilt:-7},.31,'back'); w(.25);
    cherry.detach().layer(1310).arcTo(1195,374,156,1.15,{spin:360,land:false});
    dolly(1231,552,1.68,1.14); m.look(0,-1); w(1.15);
    cherry.attach(m,'top',{dy:12}); m.squash(.19).sfx('bonk'); music('deflate'); w(.71);
    glance(m,1.05); w(1.29);
    shot(997,567,1.12); mid.tw({peek:1,gaze:1},.15); f.face('grin').arms('point').voice('hey');
    c.moveTo(1544,G,.64).sfx('click'); m.turn(-1).look(p).face('gulp'); w(1.07);

    // First the little ghost goes over Miso. Then it goes UNDER him.
    mark(6); music('rush'); p.shake(6,.46); m.arms('out'); w(.52);
    bound(p,1638,0,1.46,592); p.tw({peek:0},.21); m.tw({sy:.61,sx:1.24},.51).face('scared');
    c.moveTo(1920,G,1.07); f.face('oh').look(1,-1); dolly(1296,520,1.25,1.44); w(1.53);
    m.tw({sy:1,sx:1},.46,'elastic').turn(1).look(p); cherry.osc('rot',23,2,1,{decay:1}); w(.78);
    p.tw({peek:1,gaze:-1},.15); m.sneakTo(1411,1.13); p.squash(.21); w(1.22);
    p.tw({sy:.41,sx:1.19},.24); m.tw({lean:.21},.29).arms('reach'); s('windup'); w(.37);
    p.moveTo(548,G,1.08,'lin').sfx('zip'); m.jumpTo(1456,G,212,.68).voice('eek');
    dolly(875,609,1.19,1); w(1.16);
    p.tw({sy:1,sx:1},.46,'elastic'); m.turn(-1).face('sus').tw({lean:0},.24); f.turn(-1).face('gulp'); w(.87);
    bound(p,164,1,.73,116); f.arms('reach'); m.runTo(869,1.01); w(.78);
    bound(p,-276,2,.72,156); fly(f,-271,602,1.24,86); w(.76);
    m.exit('left','run',1.22); dolly(399,643,1.34,.91); w(1.43);

    // A low tracking shot along the flour trail. Fizz tries to keep up by bouncing.
    E.scene('bakery',{tr:'whip'}); E.scroll(-536,0); flour();
    p=heap(442,1).set({gaze:1}); m=miso(1562,'determined',-1); f=fizz(964,677,'determined');
    const berry=E.prop('cherry').attach(m,'top',{dy:12});
    shot(1020,566,1.15,-3); stride(m,6.34,536); m.tw({x:1214},5.98);
    for(let i=0;i<5;i++){
      const jump=[96,126,190,109,243][i];
      p.arcTo(442,G,jump,1.01,{land:false});
      const stamp=trail(442,882,null,i*.18); stamp.moveTo(2260,882,3.39,'lin'); note(442,i);
      at(.24,()=>{f.arcTo(886,702,jump,1.01,{land:false}); f.sfx('hop',{gain:.44});});
      at(1.01,()=>p.squash(.25,.29));
      if(i===2) {m.voice('hey'); f.face('scared'); dolly(829,636,1.28,1.52,2);}
      w(1.2);
    }
    E.scroll(0,.68); m.face('oh').tw({lean:-.32},.31); p.jitter(7,.66); s('skid'); w(.88);
    // The bubble dragon overshoots. The heap takes the chair on top of the chef.
    music(null); f.face('shock').moveTo(59,736,.57,'out2').spinBy(-1,.63).sfx('zip');
    p.squash(.24); w(.7);
    m.tw({lean:0},.39).arms('point').face('smug'); p.tw({gaze:1},.28); f.face('dizzy'); w(.91);
    shot(840,566,1.21); p.tw({sy:.57,sx:1.24},.55); s('stretch'); w(.61);
    p.tw({sy:1,sx:1},.31,'back').arcTo(1214,379,159,1.58,{land:false}); s('whistleUp');
    m.face('gulp').look(0,-1).arms('cover'); dolly(1206,457,1.55,1.42);
    at(1.21,()=>berry.detach().arcTo(1540,G,97,1.12,{spin:540,land:false})); w(1.6);
    p.attach(m,'top',{dy:9}).tw({peek:1},.24); m.squash(.24).sfx('bonk'); s('tweet'); w(1.06);
    m.face('think').look(0,-1).tw({tilt:7},.55); p.osc('rot',11,1,1.17); w(1.21);
    music('teeter'); m.turn(1).shakeHead(); p.tw({gaze:-1},.36); f.turn(1).face('oh'); w(.86);
    m.turn(-1).arms('shrug').voice('huh'); p.tw({gaze:1},.26); w(.83);
    dolly(841,489,1.11,1.02); fly(f,669,473,1.34,52); f.face('grin').arms('point').voice('hey'); w(1.52);
    m.face('sus').look(f); f.look(p).tw({armR:145},.37); hover(f,1.69); w(1.19);
    m.face('oh').look(0,-1); p.tw({peek:0},.1); s('blink'); w(.74);
    // Tilt the hat like a slide, right into the two decoys.
    m.tw({rot:-23,sy:.85},.51).arms('out'); s('creak'); w(.55);
    p.detach().layer(520).arcTo(902,G,21,1.17,{land:false,spin:-360});
    dolly(982,665,1.47,1.06); m.tw({rot:0,sy:1,tilt:0},.43,'back'); w(1.18);
    p.squash(.27); dust(902,G,1.6); s('thump'); w(.91);

    // Recover the earlier bubble trick, in three parts. Flour is lighter than a friend.
    mark(7); bake(); music('tiptoe'); flour();
    m=miso(270,'think'); c=E.prop('crab',1699,G,{lx:-1}); f=fizz(1398,556,'sus');
    const piles=[heap(626),heap(965),heap(1304)]; p=piles[1];
    shot(989,579,1.12); m.arms('think'); hover(f,2.34); c.tw({pinch:1},.38).sfx('click'); w(.96);
    f.look(m).tw({tilt:12},.5); m.look(1,1).shakeHead().voice('hmm'); w(1.36);
    shot(1320,468,2.18); f.face('think').arms('beg').tw({tilt:0},.39);
    f.think(ctx=>{ctx.save();ctx.translate(0,53);ctx.scale(.53,.53);blob(ctx,heapPath,snow,{ink,dark:shade});ctx.restore();ctx.translate(0,-3);T.soap(ctx,88,0);},2.21);
    w(1.38); f.face('grin').voice('aha').arms('out'); w(1.19);
    dolly(1011,584,1.19,1.26); fly(f,1543,587,1.12,87,{back:true});
    m.face('oh').look(f).arms('down'); w(1.35);
    music(null); sneeze(f,2);
    const suds=piles.map((a,i)=>{
      const orb=bubble(1426,487,185);
      orb.set({sx:.07,sy:.07}).tw({sx:1,sy:1},.73,'back');
      orb.arcTo(a.v('x'),957,86+86*i,1.92-i*.35,{land:false});
      at(1.92-i*.35,()=>{a.squash(.1); s('bubble',.34,1+i*.2);});
      return orb;
    });
    f.look(.82,.86); m.look(1,.89).arms('beg'); c.tw({ly:-1},.47); w(2.17);
    music('float'); hover(f,6.31,12);
    function lift(i,toX,toY,d){
      const a=piles[i]; suds[i].hide(); const film=wrap(a,185,5,.12);
      a.moveTo(toX,toY,d).osc('rot',8,1,d); s('slideUp',.44,1.3);
      return film;
    }
    shot(514,639,1.65); const one=lift(0,686,516,1.97); m.look(1,-.43).voice('ooh'); w(2.04);
    burst(one); piles[0].hide(); dust(686,418); m.face('think').look(1,.9); w(1.23);
    shot(1407,617,1.56); const two=lift(2,1185,513,1.71); c.tw({pinch:1},.3).hop(2,52,.48); w(1.85);
    burst(two); piles[2].hide(); dust(1185,416); f.face('think').look(1,1).arms('think'); w(1.21);
    // Two eyes in the very last bubble. Everybody holds their breath.
    m.walkTo(573,1.25); fly(f,1327,669,1.19,18); dolly(963,620,1.37,1.24); w(1.42);
    p.tw({peek:1,gaze:1},.23); m.face('shock').look(p); f.face('oh').look(p); s('blink'); music(null); w(1.01);
    E.mark('Two eyes in a bubble');
    p.tw({gaze:-1},.46); f.tw({tilt:14},.51).voice('huh'); m.arms('out'); w(1.06);
    shot(964,761,2.55); p.jitter(4,1.18).tw({peek:0},.39); s('heartbeat'); w(1.27);
    // The crust lifts intact; two little points stay on the floor.
    guest=E.prop('pippin',965,G,{blink:1,layer:270}).set({sy:.56,sx:1.05});
    const last=lift(1,967,492,3.17); E.sfx('drumroll',{dur:3.1,gain:.49});
    dolly(962,612,1.55,2.92); m.face('gulp').arms('cover'); f.arms('beg');
    at(1.36,()=>guest.tw({sy:1,sx:1},1.24,'back')); w(3.26);
    burst(last); p.hide(); dust(967,388); guest.tw({blink:0},.14); music('sprinkle'); w(1.27);

    // Reconstruct the entire crime, including its five-note signature.
    mark(8); shot(968,749,3.33); guest.tw({look:1},.34).sfx('squeak',{pitch:1.7}); w(.88);
    wink(guest); guest.tw({look:-1},.39).osc('rot',6,.76,1.36); w(1.34);
    shot(965,606,1.41); music('together'); m.face('smile').arms('down').voice('aww');
    f.face('love').emote('heart',1.13); hover(f,2.71); w(1.45);
    f.tw({y:815,tilt:0},.9).arms('out'); m.tw({sy:.82,lean:.16,tilt:12},.67); w(1.13);
    guest.tw({joy:1,look:1},.33).hop(1,77,.67); f.hop(1,77,.67).voice('yay'); w(.86);
    shot(1026,785,2.17);
    // Turn flat, then spring away, exposing the print in exactly the same orientation.
    guest.tw({sy:.38,sx:.76},.37).sfx('squeak'); w(.52);
    guest.tw({sy:1,sx:1},.45,'back'); bound(guest,1164,0,.93,126); w(1.04);
    glint(965,880); guest.tw({look:-1},.27); w(1.23);
    shot(1045,595,1.22); m.face('oh').voice('aha').tw({sy:1,lean:0,tilt:0},.46);
    f.face('grin').arms('point'); fly(f,1530,573,1.43,11,{back:true}); w(1.66);
    E.cutaway('bakery',()=>{
      flour(); const a=E.prop('pippin',558,G,{joy:1,look:1}); shot(872,771,1.88);
      dolly(1094,750,1.76,3.5);
      for(let i=0;i<5;i++){
        a.tw({sy:1},.22); bound(a,732+174*i,i,.51,58+20*i);
        at(.5,()=>a.tw({sy:.39},.13,'in')); w(.7);
      }
      a.tw({sy:1},.46,'elastic').osc('wave',14,2,1.42); s('tweet',.48,1.43); w(1.42);
    });
    m.laugh(1.38); f.laugh(1.68); c.moveTo(1393,G,1.32).tw({happy:1},.38); w(1.73);
    // A call from the bay interrupts the celebration. The sailor recognizes it.
    music(null); s('honk',.34,.73); at(.53,()=>s('honk',.34,.91));
    guest.tw({joy:0,look:1},.29); c.tw({lx:1,happy:0,pinch:1},.32); f.face('oh').turn(1); w(1.39);
    shot(1304,753,2.2); guest.osc('wave',16,2,1.04).sfx('squeak',{pitch:1.44});
    at(.54,()=>guest.sfx('squeak',{pitch:1.75})); c.tw({lx:-1},.23); w(1.16);
    guest.tw({sy:.76},.54).shake(3,.82); c.moveTo(1316,G,.72).tw({pinch:.15},.5); w(1.16);
    shot(1054,570,1.21); f.turn(-1).face('plead').look(guest); m.face('sad').arms('beg').voice('aww'); w(1.22);
    c.tw({lx:1,pinch:1},.23).hop(2,42,.36).sfx('snap'); c.moveTo(1830,G,1.47); w(1.52);
    m.face('grin').nod().arms('point'); fly(f,1032,635,1.31,53); f.face('smile'); w(1.42);
    f.turn(1).look(guest).tw({puff:.8},.43).voice('ooh'); w(.65);
    f.tw({puff:0},.13).voice('hic'); T.spray(1105,511,1,6,194,96);
    b=wrap(guest,155); guest.tw({sy:1,joy:1},.43).moveTo(1300,576,1.72).osc('rot',13,.74,1.68);
    music('float'); dolly(1210,544,1.53,1.56); w(1.86);
    guest.moveTo(2250,451,1.83,'in'); fly(f,2110,568,1.92,65); m.exit('right','run',1.79); w(2.04);

    mark(9); E.scene('lane',{tr:'whip'}); E.scroll(620,0); music('rush',.84);
    m=miso(444,'grin'); f=fizz(842,435,'happy',1); c=E.prop('crab',1532,G,{pinch:1});
    guest=E.prop('pippin',1245,609,{joy:1,look:1}); b=wrap(guest,155,0,.02);
    stride(m,5.66,620); hover(f,5.88,33); c.bounce(13,5,5.81).osc('pinch',.43,2.5,5.8);
    shot(991,563,1.14,-3); guest.osc('y',78,.53,5.8).osc('rot',17,.54,5.77);
    f.wave(1.1); dolly(1237,532,1.43,2.25,2); w(2.34);
    c.sfx('snap').hop(1,156,.76); guest.osc('wave',24,3,1.47); f.voice('yay'); w(1.37);
    m.tw({x:793},1.73); f.tw({x:1100,y:575},1.96); guest.moveTo(1725,493,2.07); c.moveTo(2242,G,1.94);
    dolly(1280,548,1.07,1.88); w(2.09);

    E.scene('pier',{time:'sunset'}); music('float');
    // End of the jetty: draw the near water over the right end of the boardwalk.
    E.custom((ctx,t)=>{
      const wave=(x,k)=>695+19*Math.sin(.016*x+2.2*t+k)+9*Math.cos(.044*x-t*1.8)+k*35;
      for(let k=0;k<4;k++){
        const pts=[];
        for(let x=1080;x<=2600;x+=16) pts.push([x,wave(x,k)]);
        K.poly(ctx,[...pts,[2600,1310],[1080,1310]],['#fff7cd','#75e1db','#43bad0','#339ac2'][k]);
      }
      for(let i=0;i<37;i++){
        const x=1115+hash(i)*1200+17*Math.sin(t+i);
        ell(ctx,x,828+hash(i+5)*264,9+hash(i+1)*26,3,'#affff7aa');
      }
      rr(ctx,1048,703,46,531,16,'#c67559','#944255',5);
      for(let j=0;j<6;j++) rr(ctx,1046,743+j*86,49,13,6,'#ffd89b');
    },{z:1600});
    c=E.prop('crab',611,G,{lx:1}); m=miso(-234,'happy'); f=fizz(71,561,'happy',1);
    guest=E.prop('pippin',582,584,{look:1,layer:1900}).shadow(false); b=wrap(guest,155,0,.01);
    shot(902,575,1.04); m.walkTo(368,2.17); c.moveTo(916,G,1.89).bounce(9,4,1.83);
    guest.moveTo(1215,542,2.26).osc('rot',9,.77,2.25); fly(f,822,576,2.13,89); w(2.32);
    guest.osc('y',15,.84,5.74); hover(f,5.55);
    c.tw({pinch:1},.26).sfx('snap'); guest.osc('wave',16,2,1).sfx('squeak',{pitch:1.44});
    at(.53,()=>guest.sfx('squeak',{pitch:1.75})); m.look(1,-.25).face('think'); w(1.45);
    shot(1445,556,1.68); music(null);
    for(let i=0;i<3;i++){
      const foam=bubble(1510+i*61,752,27+i*8).layer(1140);
      foam.tw({y:618-i*37},.82,'out2'); at(.82,()=>burst(foam)); w(.42);
    }
    w(.81); s('honk',.4,.73); at(.53,()=>s('honk',.4,.91)); guest.tw({joy:1},.21).squash(.16); w(1.06);
    mama=E.prop('pippin',1610,1190,{mama:true,size:1.72,look:-1,joy:1,layer:410}).shadow(false);
    mama.tw({y:816},1.11,'back').osc('wave',18,2,1.72); s('splash'); music('sprinkle'); w(1.31);
    mama.osc('y',21,.68,8.47); guest.osc('wave',18,2.21,1.02); wink(mama); w(1.11);
    shot(1105,532,1.08); m.face('joy').cheer(1.24); f.face('love').arms('beg'); c.tw({happy:1},.26);
    music('together'); w(1.38);
    fly(f,1040,612,1.14,38); f.arms('point'); guest.moveTo(1283,552,1.15); w(1.26);
    burst(b); guest.arcTo(1490,736,116,1.39,{land:false,spin:360}); s('whistleUp',.42);
    dolly(1464,582,1.66,1.29); w(1.43);
    s('splash',.45); guest.squash(.23).tw({blink:1,rot:19},.47); mama.tw({blink:1,rot:-14},.56);
    E.fx('hearts',[1530,482],{n:7,dur:1.58}); w(1.79);

    // First a little thank-you stamp. Then a very BIG one.
    mark(10); shot(997,552,1.09);
    m.walkTo(637,1.48).wave(1.36); fly(f,441,471,1.54,55,{back:true}); f.face('happy').wave(1.11);
    mama.tw({rot:0,blink:0},.36); guest.tw({rot:0,blink:0,look:-1},.32); w(1.63);
    mama.osc('y',17,.72,6.12); guest.osc('y',13,.76,2.1); hover(f,6.76);
    c.tw({pinch:1},.28).sfx('snap'); guest.osc('wave',17,2,1.16); m.face('smile').look(guest); w(1.29);
    guest.tw({y:800,sy:.74},.31); s('windup'); w(.35);
    guest.tw({sy:1,size:.69},.83).arcTo(739,648,246,1.59,{land:false,spin:-360});
    m.face('oh').tw({turn:0},.61); dolly(758,535,1.69,1.46); w(1.61);
    guest.tw({blink:1},.12).squash(.27); s('kiss'); E.fx('hearts',[778,483],{s:.58});
    m.face('joy').squash(.08); w(.66);
    E.prop('kissMark',0,0,{size:.58}).attach(m,'face',{dx:85,dy:43});
    guest.tw({blink:0,size:1},.66).arcTo(1345,781,184,1.48,{land:false,spin:360});
    m.face('happy').look(.85,.67).voice('aww'); w(1.59);
    shot(645,530,2.37); glint(742,578); m.tw({tilt:13},.47); w(1.03);
    f.laugh(1.17); m.face('smug').arms('hips').voice('hum',{dur:.79}); w(1.35);
    music(null); shot(1132,568,1.13); s('honk',.49,.73); mama.osc('wave',25,2,1.24);
    m.face('oh').look(mama).tw({tilt:0},.37); f.face('gulp'); c.tw({happy:0,lx:1},.28); w(1.27);
    mama.tw({sy:.52,y:862},.62).sfx('stretch'); m.arms('cover').face('gulp'); w(.78);
    mama.layer(2560).tw({sy:1},.52).arcTo(637,704,301,1.76,{land:false,spin:-360});
    s('whistleUp',.72,.79); c.hop(1,47,.4); dolly(668,544,1.66,1.67); w(1.77);
    mama.squash(.22,.59).tw({blink:1},.17); s('kiss',.97,.6); E.cam.shake(9,.22);
    E.fx('hearts',[639,401],{s:1.05,n:9}); w(.87);
    mama.tw({blink:0},.33).arcTo(1600,825,148,1.44,{land:false,spin:360});
    at(1.39,()=>{mama.layer(410);s('splash');});
    E.prop('kissMark',0,0,{size:2.61,mama:true}).attach(m,'face');
    m.face('shock').arms('out').squash(.14); music('deflate'); w(1.58);
    dolly(640,553,2.25,.65); f.laugh(1.75); m.look(0,1); w(.92);
    glance(m,1.21); w(1.37); m.face('joy').voice('laugh',{dur:1.3}); s('rimshot',.42);
    E.end(m,{r:318,hold:1.12});
  }
};
