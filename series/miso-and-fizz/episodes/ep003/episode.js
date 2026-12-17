// Miso & Fizz • 03. The five flavours are always C D E G A, even in the dream.
module.exports = {
  title: 'The Musical Macarons',
  description: 'A sleepy sailor crab asks for three little notes. Miso has a rainbow of singing macarons and just the sugar pearl to play them with. But when the teacups, mixing bowls and a whole jar of bouncing pearls join in, can Fizz find a softer way to play?',
  tags: 'Miso and Fizz, The Musical Macarons, musical cartoon, lullaby, red panda, bubble dragon, sailor crab, funny cartoon for kids, wordless animation, bakery, friendship, Tiny Wiggle TV',
  chapters: [
    'A very short nap', 'Five flavours, five notes', 'A sailor’s wish', 'One sugar pearl',
    'High tea', 'The mixing bowl drums', 'The Croissant Cove orchestra',
    'Captain Crab takes charge', 'The quietest note', 'Bubble mallets', 'Sailing to sleep', 'One more time',
  ],
  thumb: {t:28.4,text:'MUSICAL MACARONS!',pos:'top',size:92,colors:['#ffeb58','#cf2462']},
  build(E,T) {
    const {K,miso,fizz,shot,dolly,fly,hover,glance,sneeze,bubble,wrap,burst,spray,GY:G} = T;
    const {ell,rr,line,paint,star,heart,shade,twinkle} = K;
    const ink='#4c233d',cream='#fff9db',gold='#ffcc43',sea='#227994';
    const cols=['#ff537e','#ff9944','#ffda44','#53deb0','#ad89fa'];
    const midi=[72,74,76,79,81], X=i=>620+170*i, top=646;
    const w=d=>E.wait(d), at=(d,fn)=>E.at(d,fn), music=(name,vol=1)=>E.music(name,{vol});
    const sfx=(name,gain=.65,pitch=1,x=960)=>E.sfx(name,{gain,pitch,at:x});
    const arc=(a,x,y,h,d,spin=0)=>a.arcTo(x,y,h,d,{spin,land:false});
    const cut=(label)=>E.mark(label);
    const flash=(x,y,s=.72)=>E.fx('impact',[x,y],{s,dur:.32});
    let m,f,crab,mask,bed,keys,ball,cups,bowlL,bowlR;

    // A piped cream layer, crinkly feet, two domed shells and a little sugar shine.
    E.defProp('mac',{w:156,h:106,stretch:false,shadow:false,params:{lit:0},draw(c,P){
      const col=cols[P.opts.flavour], hi=shade(col,1+.55*P.lit), lo=shade(col,.76);
      rr(c,-68,-68,136,33,15,cream,ink,5);
      for(const side of [-1,1]){
        c.save(); c.translate(0,-53); c.scale(1,side);
        c.beginPath(); c.moveTo(-73,-20); c.bezierCurveTo(-70,-65,67,-65,73,-20);
        c.quadraticCurveTo(77,-6,57,-9); c.lineTo(-57,-9); c.quadraticCurveTo(-77,-6,-73,-20);
        paint(c,hi,ink,6);
        rr(c,-74,-24,148,17,8,lo,ink,4);
        for(let j=-6;j<=6;j++) ell(c,10.7*j,-19+(j%2)*2,6,5,hi);
        c.restore();
      }
      ell(c,-30,-89,19,5,cream,null,0,-.24); ell(c,-5,-93,5,3,cream);
      for(let j=0;j<3;j++) ell(c,27+10*j,-85+4*(j%2),2.7,2.2,lo);
      if(P.lit>.03) twinkle(c,49,-91,24*P.lit,cream,P.t);
    }});
    E.defProp('keyboard',{w:902,h:117,draw(c){
      for(const x of [-338,338]){
        rr(c,x-37,-87,74,83,26,'#31829d',ink,7);
        rr(c,x-45,-27,90,24,12,gold,ink,6);
      }
      rr(c,-429,-96,858,59,21,sea,ink,7);
      for(let i=0;i<5;i++){
        const x=X(i)-960;
        rr(c,x-65,-79,130,31,13,cols[i],ink,5);
        for(const d of [-1,1]) ell(c,x+d*51,-64,4,4,cream);
        star(c,x,-64,12,cream);
      }
      rr(c,-452,-116,904,36,18,'#73e9df',ink,7);
      line(c,[[-424,-105],[422,-105]],cream,6);
    }});
    function note(c,x,y,i,k=1,angle=0) {
      c.save(); c.translate(x,y); c.rotate(angle); c.scale(k,k);
      const col=cols[i];
      line(c,[[11,-1],[11,-54],[32,-40]],ink,15);
      line(c,[[11,-1],[11,-54],[32,-40]],col,7);
      ell(c,-1,0,19,13,col,ink,4,-.38); ell(c,-8,-3,6,2.5,cream,null,0,-.45);
      c.restore();
    }
    E.defProp('chimeNote',{w:56,h:70,shadow:false,stretch:false,draw(c,P){
      note(c,0,-12,P.opts.i);
    }});
    E.defProp('pearl',{w:76,h:76,stretch:false,shadow:false,draw(c,P){
      ell(c,0,-38,36,36,'#e98637',ink,6); ell(c,-3,-43,31,29,gold);
      star(c,1,-37,23,cream,'#f09033',3,5,.54,P.t*.3);
      ell(c,-19,-57,9,4,'white',null,0,-.8);
    }});
    E.defProp('moonPillow',{w:344,h:80,draw(c){
      c.beginPath(); c.moveTo(-166,-83); c.quadraticCurveTo(-83,-41,0,-66);
      c.quadraticCurveTo(86,-41,166,-83); c.bezierCurveTo(200,18,-200,18,-166,-83);
      paint(c,'#6261bf',ink,7);
      c.beginPath(); c.moveTo(-162,-72); c.quadraticCurveTo(0,-8,162,-72);
      paint(c,null,'#a5c6ff',9);
      for(let j=-2;j<=2;j++) star(c,j*60,-27-4*j*j,j?10:15,gold);
    }});
    E.defProp('nightSpecs',{w:164,h:70,shadow:false,stretch:false,draw(c){
      rr(c,-80,-45,160,23,10,'#ffab36',ink,5);
      rr(c,-65,-65,130,59,26,'#4d479c',ink,5);
      rr(c,-58,-59,116,45,20,null,'#a8baff',3);
      for(const d of [-1,1]){
        const x=28*d;
        c.beginPath(); c.moveTo(x-14,-36); c.quadraticCurveTo(x,-18,x+14,-36);
        paint(c,null,cream,4);
        line(c,[[x,-28],[x,-22]],cream,3);
      }
      star(c,0,-46,9,gold);
    }});
    // Upside-down china, pivoting at the string. The bottom rim is 226 below the rail.
    E.defProp('teabell',{w:168,h:220,shadow:false,stretch:false,draw(c,P){
      const col=cols[P.opts.i];
      line(c,[[0,0],[0,98]],ink,8); line(c,[[0,0],[0,98]],gold,3);
      ell(c,62,155,31,28,null,ink,20); ell(c,62,155,31,28,null,cream,11);
      c.beginPath(); c.moveTo(-40,108); c.lineTo(-68,210); c.lineTo(68,210);
      c.lineTo(40,108); c.closePath(); paint(c,col,ink,6);
      rr(c,-47,92,94,23,11,cream,ink,5); rr(c,-77,202,154,22,11,cream,ink,5);
      line(c,[[-35,127],[-45,178]],shade(col,1.6),9); heart(c,4,157,23,cream,ink,3);
      ell(c,0,0,12,12,gold,ink,5);
    }});
    E.defProp('hanger',{w:1010,h:45,shadow:false,draw(c){
      for(const x of [-450,450]) line(c,[[x,-14],[x,-660]],ink,11);
      rr(c,-502,-41,1004,45,22,sea,ink,7);
      line(c,[[-464,-28],[461,-28]],'#82f3da',6);
      for(const d of [-1,1]) star(c,453*d,-18,18,gold,ink,3);
    }});
    function keyboard(){
      E.prop('keyboard',960,866,{layer:260});
      keys=cols.map((_,i)=>E.prop('mac',X(i),752,{flavour:i,layer:410}));
    }
    function sailor(x=1640,y=868,asleep=false,size=1){
      bed=E.prop('moonPillow',x,y,{size,layer:510});
      crab=E.prop('crab').attach(bed,'feet',{dy:-57}).layer(4);
      mask=E.prop('nightSpecs').attach(crab,'feet',{dy:-59}).layer(12);
      if(!asleep) mask.hide();
    }
    function tuck(d=.4){
      crab.tw({pinch:1,happy:.6},d*.6);
      mask.show().set({y:0,sy:.01}).tw({sy:1},d,'back');
      sfx('swish',.33,1.46); at(d,()=>crab.tw({pinch:0},.4));
    }
    function wake(h=93,d=.56){
      mask.hide(); crab.tw({happy:0,pinch:1,lx:-1},.1).hop(h,d);
      bed.squash(.23); sfx('boing',.48,1.4,bed.v('x'));
      E.fx('alert',crab,{anchor:'top',s:.65});
    }
    function wish(d=3.1){
      crab.fx('think',{anchor:'top',side:-1,dur:d,content(c,t){
        c.beginPath(); c.moveTo(-47,-65); c.bezierCurveTo(-129,-26,-69,90,13,47);
        c.bezierCurveTo(-35,40,-66,0,-47,-65); paint(c,gold,ink,5);
        [3,2,0].forEach((i,j)=>note(c,-9+40*j,-6+28*j+6*Math.sin(5*t+j),i,.72));
        star(c,66,-52,14,gold,ink,3);
      }});
      [3,2,0].forEach((i,j)=>at(.42+.69*j,()=>tone(i,.34,true)));
    }
    function tone(i,gain=1,soft=false){
      E.sfx('pizz',{at:X(i),midi:midi[i]-(soft?12:0),gain:.76*gain});
      sfx('ting',(soft?.22:.37)*gain,2**((midi[i]-88)/12),X(i));
    }
    function sing(i,gain=1,soft=false,side=1){
      const a=keys[i],x=X(i),d=soft?1.8:1.06;
      a.squash(soft?.11:.26,.46).set({lit:1}).tw({lit:0},soft?.95:.48,'out');
      tone(i,gain,soft);
      const n=E.prop('chimeNote',x+side*44,top-10,{i,layer:2200,size:.16});
      n.tw({x:x+side*115,y:top-217-18*i},d,'out2')
        .keys('size',[[.18,soft?.94:1.36,'back'],[d,soft?.62:.94]])
        .osc('rot',18,1,d).osc('x',15,1,d);
      at(d*.62,()=>n.tw({alpha:0},d*.38));
      if(!soft) E.fx('ring',[x,top+5],{s:.4,dur:.32,col:cols[i]});
    }
    function land(a,i,h,d,g=.95,spin=0,side=1){
      arc(a,X(i),top,h,d,spin); w(d); a.squash(.18,.34); sing(i,g,false,side);
    }
    function rack(){
      E.prop('hanger',960,112,{layer:-300});
      cups=cols.map((_,i)=>E.prop('teabell',X(i),112,{i,layer:-200}));
    }
    function chime(i,dir=1,g=.6){
      cups[i].osc('rot',-34*dir,1.95,1.92,{decay:1});
      sfx('clang',g*.68,1.03+.14*i,X(i)); tone(i,g);
      flash(X(i),330,.55); E.fx('notes',[X(i),270],{n:2,dur:1});
    }
    const pearl=(x,y)=>E.prop('pearl',x,y,{layer:1500});
    const snore=(d=1.5)=>{crab.fx('zzz',{anchor:'top',dur:d});crab.sfx('voice:flip:snore',{gain:.48,pitch:.9,dur:d});};
    const rock=(d,amount=6,freq=.5)=>bed.osc('rot',amount,freq,d).osc('y',6,freq*2,d);
    const tapBeat=(a,i,d=.5)=>{a.look(keys[i]).tw({tilt:i*5-10},d*.55);};

    // Three beats to a bar. The music box takes the sailor's part only in the dream;
    // in the kitchen the melody actually comes from the impacts.
    const song=[[3,2,0],[1,2,1],[4,3,2],[1,null,0],[2,3,4],[3,2,1],[3,2,0],[0,null,null]];
    const melody=song.map(bar=>bar.map(i=>(i===null?'R':['C4','D4','E4','G4','A4'][i])+':2').join(' ')).join(' | ');
    const seaSong={
      beats:3,bpm:60,ch:'C G7 Am C Am G7 C C',bass:['waltz','bassp',.22],comp:['pad','strings',.12],
      parts:[{inst:'uke',vol:.16,pan:-.25,mel:'C4:2 E4:2 G4:2 | G3:2 B3:2 D4:2 | A3:2 C4:2 E4:2 | C4:2 E4:2 G4:2 | A3:2 C4:2 E4:2 | G3:2 B3:2 D4:2 | C4:2 G3:2 E3:2 | C3:6'}],
    };
    E.defTune('rocking',seaSong);
    E.defTune('moonboat',{...seaSong,parts:[...seaSong.parts,{inst:'musicbox',oct:12,vol:.3,mel:melody}]});
    E.defTune('sugarRush',{bpm:150,ch:'C C Am G7 C Am G7 C',bass:['oompah','tuba',.44],comp:['ands','uke',.21],drums:'polka',
      parts:[{inst:'brass',vol:.34,mel:'G4:1 E4:1 C4:2 R:4 | R:4 C4:1 E4:1 G4:2 | A4:1 G4:1 E4:2 R:4 | D4:1 G4:1 B4:2 G4:2 D4:2 | E4:2 G4:2 C5:2 R:2 | C5:1 A4:1 E4:2 R:2 A3:2 | D4:1 R:1 G4:1 R:1 B4:1 R:1 D5:2 | C5:2 G4:2 C4:2 R:2'},
        {inst:'xylo',vol:.29,mel:'R:4 G5:1 E5:1 C5:2 | G5:1 E5:1 C5:2 R:4 | R:4 A5:1 G5:1 E5:2 | R:4 G5:2 D5:2 | R:6 G5:2 | A5:2 E5:2 C5:2 R:2 | R:1 D5:1 R:1 G5:1 R:1 B5:1 D6:2 | C6:4 R:4'}]});

    // Cold open: a dropped stitch in a lullaby. The sleep mask gets the last note.
    cut('A very short nap'); E.scene('bakery'); keyboard(); sailor();
    f=fizz(1150,481,'happy'); m=miso(392,'smile');
    shot(1390,606,1.8); f.look(keys[3]); land(f,3,28,.51,.63,0,-1);
    crab.tw({happy:1,lx:-1,ly:-.7},.31); rock(3.4);
    f.arms('out').face('joy'); w(.34); dolly(1158,629,1.27,1.13);
    land(f,2,76,.68,.56); f.face('sleepy'); w(.21);
    land(f,0,96,.79,.48); m.face('love').arms('beg').look(f);
    f.face('smug').arms('hips').voice('hum',{gain:.38}); w(.88);
    shot(1600,680,2.72); crab.tw({pinch:1},.28); w(.37); tuck(); rock(2.8,4);
    w(.63); snore(1.6); dolly(1544,658,2.23,1.52); w(1.51);
    shot(599,525,2.08); m.face('happy').look(f).nod(); f.face('oh').voice('huh').look(0,1);
    keys[0].jitter(3,.95); f.tw({sy:.79,tilt:-9},.49).arms('out');
    sfx('stretch',.51); w(.84);
    f.tw({sy:1,tilt:0},.15).face('shock'); keys[0].squash(-.3); sfx('spring');
    dolly(978,497,1.13,.46); arc(f,1300,top,382,1.37,360); f.voice('eek');
    m.face('oh').arms('reach').look(1,-1); w(1.37);
    sing(4,1.35); E.cam.shake(15,.26); f.squash(.35).face('ouch'); sfx('cymbal',.44);
    shot(1487,607,1.98); mask.detach().layer(1900); wake(155,.7);
    mask.show(); arc(mask,1300,522,286,1.12,360); w(1.12);
    mask.attach(f,'face',{dy:36,scale:false}).set({size:1.22}); f.face('shock').squash(.19);
    crab.tw({pinch:0,lx:-1},.34); sfx('pat'); music('deflate'); w(.54);
    f.arms('shrug').voice('huh').tw({tilt:18},.34); w(1.22);
    E.scene('title',{title:E.meta.title}); music('theme'); sfx('pop'); at(.55,()=>sfx('ting')); w(3.33);

    // Fizz finds out that the shells are a keyboard. Miso checks the tuning.
    cut('Five flavours, five notes'); E.scene('bakery'); keyboard(); sailor();
    m=miso(384,'sus'); f=fizz(1300,top,'gulp'); music('tiptoe');
    mask.show().attach(f,'face',{dy:36}).set({size:1.22});
    shot(1390,563,2.02); f.arms('cover').shakeHead(3).voice('mumble'); w(.74);
    f.tw({tilt:-22},.25).arms('up'); w(.26); f.tw({tilt:9},.15,'snap');
    mask.detach(); arc(mask,1640,754,171,.91,360); mask.tw({size:1},.8); sfx('zip',.44); w(.91);
    mask.attach(crab,'feet',{dy:-57}); crab.squash(.18).sfx('pat'); w(.57);
    crab.tw({pinch:1},.29); mask.tw({sy:.03},.36); w(.38); mask.hide();
    f.face('plead').arms('beg').voice('whimper'); crab.tw({pinch:0,happy:.7},.55); w(.92);
    shot(946,577,1.28); m.arms('point').look(keys[0]).voice('hmm'); f.turn(-1).face('think').arms('think');
    dolly(503,641,2.28,1.06); m.tw({armR:147,tilt:9},.68); w(1.23);
    music(null); m.tw({armR:128,lean:.19},.18,'in'); w(.18);
    sing(0); m.face('oh').tw({armR:155,lean:0},.27,'back'); w(.88);
    m.look(f).voice('hey').arms('point'); dolly(1080,548,1.42,.83); w(.92);
    f.face('determined').tw({tilt:11},.34).nod(); w(.68);
    shot(968,522,1.68); f.arms('out').face('happy');
    for(const i of [3,2,1,0]){
      tapBeat(m,i); land(f,i,86,.55,.87,0,1); w(.12);
    }
    f.turn(1).face('star').voice('ooh').arms('cheer'); m.face('grin').nod(); w(.9);
    dolly(1012,500,1.49,.66); f.face('joy');
    for(const i of [1,2,3,4]) land(f,i,61,.38,.8,0,-1);
    f.turn(-1).laugh(1.08); m.face('smug').arms('hips'); w(1.24);
    shot(1546,640,2.12); music('bake'); crab.tw({pinch:1,lx:-1},.21).hop(32,.44);
    sfx('snap',.43); w(.58); crab.tw({pinch:0},.22); f.face('think').arms('think').look(crab); w(.63);
    crab.tw({pinch:1},.16).hop(48,.48); sfx('snap',.49,1.25); w(.48);
    f.arms('point').face('grin').nod().voice('aha'); w(.94);
    // A very enthusiastic encore. It wasn't applause.
    shot(961,517,1.2); fly(f,610,473,.91,58); m.face('happy').dance(3,120); w(.93);
    fly(f,1330,609,2.25,6,{spin:720}); f.face('joy').voice('yay');
    const pin=E.prop('pin',584,top,{layer:830,size:.52,shadow:false});
    pin.rollTo(1342,2.25,'lin'); sfx('roll',.38);
    for(let i=0;i<5;i++) at(.1+i*.5,()=>sing(i,.85,false,i%2?1:-1));
    crab.jitter(6,2.28).tw({happy:0},.22); w(2.25);
    music(null); pin.tw({x:1428,y:858,spin:1620},.47,'in'); f.turn(-1).arms('up'); w(.48);
    pin.squash(.24).sfx('bonk'); crab.hop(103,.59); f.face('oh').look(crab); w(.68);
    m.arms('down').face('gulp'); f.face('sad').arms('beg'); w(.8);

    cut('A sailor’s wish'); shot(1535,572,1.82);
    crab.tw({pinch:0,lx:0,ly:-1},.65); f.look(crab).tw({tilt:15},.34); hover(f,4.8,7);
    w(.76); wish(3.65); rock(3.9,5,.46); f.face('oh').look(1,-1); w(1.58);
    f.face('love').voice('aww').arms('hug'); dolly(1501,589,1.69,1.92); w(2.29);
    tuck(.66); snore(1.62); f.face('sleepy').tw({tilt:22},.63); w(1.67);
    // In the sailor's mind, notes float over the water like little stepping stones.
    function moonTrip(end){
      E.scene('pier',{time:'sunset',tr:'fade'}); music('moonboat',.81);
      sailor(383,781,true,1.58); bed.st.shadow.set(E.t,false);
      shot(579,610,1.52); const d=end?15:9;
      bed.tw({x:1540},d,'lin').osc('y',32,1/3,d).osc('rot',7,1/3,d);
      dolly(1377,535,1.35,d); snore(2.65);
      for(let j=0;j<d;j++){
        const i=song[Math.floor(j/3)][j%3],x=383+1157*j/d;
        if(i!==null){
          const a=E.prop('chimeNote',x+233,637,{i,size:1.8,layer:940});
          a.tw({x:x+275,y:231-i*22},2.3,'out').osc('rot',17,.84,2.3);
          at(1.31,()=>a.tw({alpha:0},1));
          if(end){
            const b=wrap(a,97,0,.39); at(1.31,()=>b.tw({alpha:0},1));
          }
        }
        E.fx('sparkle',[x-174,750],{r:100,n:4,dur:1.8});
        if(j===3) crab.tw({happy:1},.76);
        if(j===6&&!end) mask.osc('rot',14,3,2.7);
        if(j===8&&end) snore(2.9);
        w(1);
      }
    }
    moonTrip(false); music(null); wake(107); sfx('scratch',.55); w(.92);
    E.scene('bakery'); keyboard(); sailor(); m=miso(415,'love'); f=fizz(1240,535,'sleepy');
    shot(962,558,1.25); music('together'); hover(f,3.72);
    m.look(crab).arms('hug').voice('aww').tw({tilt:14},.41); w(1.23);
    m.arms('think').face('think').look(0,-1); f.face('happy').turn(-1).arms('beg').look(m); w(1.35);
    m.face('grin').emote('idea',1.14); dolly(515,486,1.8,.75); w(1.37);

    cut('One sugar pearl'); music('bake'); m.tw({tilt:0},.25).arms('back'); w(.66);
    ball=pearl(0,0).attach(m,'handL',{dy:33});
    m.arms([149,32],.5).voice('tada'); shot(389,560,1.95); w(.59);
    ball.fx('sparkle',{r:88,n:7}); m.look(ball).face('smug'); w(1.04);
    m.tw({armL:166,armR:112},.29); w(.32);
    ball.detach(); arc(ball,605,707,324,1.23,360); sfx('whistleUp',.39);
    m.look(0,-1).face('oh'); dolly(528,499,1.59,.51); w(1.23);
    ball.attach(m,'handR',{dy:32}); m.squash(.12).face('grin'); sfx('pat'); w(.72);
    shot(965,536,1.18); f.face('star').arms('cheer').voice('ooh');
    fly(f,1471,478,1.24,33,{back:true}); crab.tw({happy:.86,pinch:1},.39);
    m.tw({armR:74,tilt:9,sy:.92},.47).look(keys[3]); w(1.32);
    m.tw({armR:154,tilt:-8,sy:1.07},.18,'snap'); w(.14);
    ball.detach(); sfx('swish'); music(null); m.tw({sy:1,tilt:0},.54);
    land(ball,3,245,1.34); crab.tw({pinch:0},.45); f.look(ball);
    dolly(876,552,1.62,1.68); land(ball,2,189,1); m.face('happy').arms('out');
    land(ball,0,125,1); arc(ball,600,721,109,.79); m.arms('point'); w(.79);
    ball.attach(m,'handR',{dy:31}); m.face('smug').nod().voice('hum'); w(1.04);
    shot(1548,604,1.94); f.face('love').arms('hug'); hover(f,3.1);
    tuck(.43); rock(3.4,6); w(.79); snore(2); music('rocking',.66); w(2.17);
    shot(474,541,2.06); m.face('happy').arms('hips').look(1,0); w(.61);
    // The pearl is still springy. It hops up the apron, climbs the hat and waits.
    m.arms([20,98],.45); w(.54); ball.detach();
    arc(ball,562,547,46,.73); m.face('sus').look(ball); sfx('boing',.38,1.38); w(.73);
    ball.sfx('pat'); m.tw({tilt:-10},.17); arc(ball,406,385,96,.92); m.look(0,-1); w(.92);
    ball.attach(m,'top',{dy:9}); m.squash(.13); ball.sfx('squeak',{gain:.51});
    dolly(439,502,2.35,.71); m.face('gulp').jitter(2,.61); w(.77);
    glance(m,1.12); w(1.31); music(null);
    m.face('determined').arms('out').tw({lean:.19,tilt:16},.71);
    ball.osc('rot',18,2.35,.91); sfx('creak',.48,1.45); w(.94);
    ball.detach(); m.face('shock').look(1,1); dolly(819,511,1.37,.58);
    land(ball,0,18,.94,1.12); m.arms('reach').voice('eek');
    for(const i of [1,2,3,4]) land(ball,i,148-i*19,.56-i*.046,1,0,-1);
    arc(ball,1582,715,84,.64); shot(1490,636,2.08);
    f.face('scared').look(crab).arms('cover'); w(.64);
    // A sleeping save. One claw sends it back without opening an eye.
    crab.tw({pinch:1},.11); sfx('snap'); flash(1570,719); ball.squash(.23);
    dolly(957,508,1.18,.62); arc(ball,588,708,327,1.5,720);
    m.tw({lean:0,tilt:0},.21).arms([12,111]).face('gulp'); w(1.5);
    ball.attach(m,'handR',{dy:30}); m.squash(.21).sfx('pat'); f.face('oh'); w(.67);
    shot(1638,690,2.73); crab.tw({pinch:0},.43); snore(1.51); rock(1.8); w(1.79);

    cut('High tea'); shot(910,544,1.28); music('tiptoe');
    f.face('determined').arms('reach'); fly(f,774,612,1.71,66); m.face('plead').look(f); w(1.78);
    m.tw({armR:134},.44); f.face('happy').nod().voice('hum',{gain:.53});
    dolly(646,578,2.05,.72); w(1.07); f.face('oh').look(0,1).jitter(3,.72);
    sfx('squeak',.45); m.face('gulp').look(f); w(.82); music(null); sneeze(f,2);
    const shell=wrap(ball,94,0,.52); m.face('shock').look(1,-1); w(.57);
    ball.detach().moveTo(925,431,1.67,'out2'); f.face('oh').look(ball); m.arms('reach');
    music('float'); dolly(799,476,1.59,1.38); w(1.69);
    // Reveal the overhead cup rack as the bubble climbs.
    rack(); shot(945,392,1.36); ball.moveTo(960,387,1.21).osc('x',22,.83,1.21);
    fly(f,1191,510,1.36,3,{back:true}); f.look(ball); w(1.43);
    f.face('gulp').arms('cover'); cups[2].osc('rot',7,1,1.24); sfx('stretch',.44);
    dolly(988,335,2.24,.75); w(1.19); music(null); burst(shell); chime(2);
    arc(ball,1130,top,11,.75); f.take('shock',{h:24,mark:false}); dolly(1038,469,1.42,.54); w(.75);
    sing(3); arc(ball,1300,410,0,.73); m.face('oh').look(1,-1); w(.73); chime(4,-1);
    fly(f,1490,530,.65,97,{back:true}); land(ball,2,4,.7);
    arc(ball,620,409,0,.69); w(.69); chime(0);
    shot(960,480,1.13); wake(); m.take('shock',{h:45}); f.face('scared').arms('up');
    land(ball,1,0,.6); arc(ball,961,409,0,.57); w(.57); chime(2,-1);
    music('teeter'); f.face('determined').arms('reach'); fly(f,1081,596,.64,4);
    land(ball,3,0,.62); arc(ball,1282,429,3,.79); f.turn(1).voice('huh'); w(.79);
    // Snag a handle. Its neighbour swats the pearl into the pantry.
    ball.attach(cups[4],'feet',{dx:64,dy:199}); chime(4,1,.42);
    shot(1238,321,2.22); f.face('smug').arms('hips').voice('phew'); w(1.16);
    cups[3].tw({rot:-32},.78,'in'); f.look(cups[3]).face('sus'); w(.78);
    chime(3,-1); chime(4,1); ball.detach(); sfx('zip');
    arc(ball,2090,471,115,.83,720); f.voice('eek').turn(1); dolly(1492,393,1.66,.61); w(.97);
    shot(1528,578,1.9); f.face('gulp').look(1,0); crab.tw({lx:1,ly:-1},.21);
    sfx('crash',.62,1.16,1850); E.cam.shake(10,.4); w(.76);
    for(let j=0;j<4;j++) at(j*.22,()=>sfx('pizz',.61,1+j*.16,1870));
    f.turn(-1).face('scared').look(m).voice('gulp'); w(1.36);

    cut('The mixing bowl drums'); E.scene('bakery',{tr:'whip'}); music('bake');
    // Pantry: the star jar tips like a watering can. A bowl will catch the spill...
    E.defProp('sprinkleJar',{w:301,h:350,stretch:false,draw(c,P){
      rr(c,-144,-302,288,298,70,'#a3f1f3',ink,8);
      rr(c,-103,-335,206,62,18,'#79cddd',ink,6);
      rr(c,-121,-350,242,39,17,cream,ink,7);
      for(let row=0;row<3;row++) for(let j=0;j<3;j++){
        c.save(); c.translate((j-1)*72+10*(row%2),-21-row*72); E.props.pearl.draw(c,P); c.restore();
      }
      rr(c,-122,-234,17,131,8,'#ffffffc4');
      ell(c,0,-144,81,60,'#d73260',ink,6); star(c,0,-144,46,cream,ink,5);
    }});
    E.prop('crateCove',1509,G); const jar=E.prop('sprinkleJar',1508,615,{layer:420});
    jar.set({rot:-21}).osc('rot',22,1.56,2,{decay:1});
    m=miso(-160,'scared'); f=fizz(203,571,'gulp',1); bowlL=E.prop('bowl',597,858,{layer:200});
    shot(1372,481,1.67); jar.sfx('wobble'); m.runTo(479,1.32); fly(f,949,466,1.55,31);
    dolly(967,529,1.12,1.45); w(1.63); m.face('determined').arms('point'); f.arms('reach').voice('eek');
    jar.tw({rot:-64},.91,'in'); sfx('creak',.57); m.tw({armR:67,lean:.19},.38); w(.76);
    bowlL.moveTo(1067,G,.73,'out2').sfx('skid'); m.tw({armR:117,lean:0},.31); w(.76);
    shot(1198,587,1.81); f.face('oh').arms('cover'); const pearls=[];
    for(let j=0;j<5;j++){
      const a=pearl(1211,483); pearls.push(a);
      arc(a,1003+j*34,785-j%2*58,72,.58,180);
      at(.58,()=>{a.layer(-400); bowlL.squash(.09); sfx('pizz',.54,1+j*.18);});
      w(.44);
    }
    jar.tw({rot:0},.76,'back'); w(.87); music(null); bowlL.osc('rot',6,3,1.41);
    sfx('rumble',.38,1.26); f.face('sus').look(bowlL); dolly(1080,644,2.04,.93); w(1.52);
    shot(827,574,1.39); m.face('smug').arms('hips').voice('hum'); f.turn(-1).face('happy').wave(.71);
    bowlL.jitter(5,.86); w(.97);
    // The pearls spring out as a chord; Fizz turns the bowl over to trap them.
    music('rush'); shot(961,485,1.14); bowlL.squash(.36); sfx('spring');
    pearls.forEach((a,j)=>{a.layer(1400); arc(a,740+j*120,774,493+j%2*127,2.03,720);});
    m.take('shock',{h:40}); f.turn(1).arms('out').face('determined'); w(.49);
    fly(f,1194,695,.54,3); bowlL.tw({y:676,spin:180},.64,'back'); sfx('whoosh'); w(.68);
    f.arms('down').face('grin'); bowlL.tw({y:G},.46,'in'); w(.46);
    bowlL.squash(.23); sfx('thud'); E.cam.shake(9,.2); w(.4);
    for(const [j,a] of pearls.entries()){
      a.squash(.21);
      if(j===2||j===3){a.at(1050+(j-2)*56,685); sfx('timp',.78,1+j*.18);}
      arc(a,114+j*280,859,231+j*47,1.34+j*.13,-360);
      at(1.34+j*.13,()=>a.rollTo(-170-j*90,1.34,'in'));
    }
    bowlL.osc('rot',10,3,.92,{decay:1}); f.face('shock').look(-1,1); m.arms('up'); w(.74);
    m.jumpTo(727,G,284,1.03).voice('eek'); dolly(693,555,1.34,1.09); w(1.46);
    m.turn(-1).face('scared').look(1,1); f.turn(-1).face('gulp').arms('cover'); w(.94);
    m.exit('left','run',.97); fly(f,-215,513,1.17,44); w(1.12);

    cut('The Croissant Cove orchestra'); E.scene('bakery',{tr:'whip'}); keyboard(); rack(); sailor();
    m=miso(389,'gulp'); f=fizz(1504,534,'scared');
    bowlL=E.prop('bowl',319,895,{size:.73,layer:570}).set({spin:180});
    bowlR=E.prop('bowl',1494,938,{size:.63,layer:590}).set({spin:180});
    shot(966,523,1.09); music('sugarRush');
    const band=[pearl(2030,760),pearl(2310,840),pearl(2590,853),pearl(2830,850),pearl(3150,840)];
    // A two-beat ostinato, alternating upstrokes on the cups and downstrokes on the shells.
    function duet(a,score,start=0,beat=.4){
      score.forEach((key,j)=>at(start+beat*j,()=>{
        const [kind,no]=key, i=Number(no);
        const x=kind==='L'?319:kind==='R'?1494:X(i);
        const y=kind==='L'?768:kind==='R'?828:kind==='C'?408:top;
        arc(a,x,y,kind==='C'||a.v('y')===408?0:126,beat,90);
        at(beat,()=>{
          a.squash(.18,.3);
          if(kind==='C') chime(i,j%2?1:-1,.34);
          else if(kind==='L'||kind==='R'){
            const drum=kind==='L'?bowlL:bowlR; drum.squash(.21,.38); flash(x,y,.58);
            sfx('timp',.65,kind==='L'?.96:1.55,x);
          } else sing(i,.61,false,i%2?1:-1);
        });
      }));
    }
    duet(band[0],['R','M4','M3','M2','M1','M0','L','M0','C0','M1','C1','M2','C2','M3','M4','R']);
    duet(band[1],['R','M4','C4','M3','C3','M2','C2','M1','M0','L','M0','M2','C3','M4'],.8);
    duet(band[2],['R','M4','R','M4','C4','M4','R','M4','M3','M2','C1','M1'],1.6);
    duet(band[3],['R','M4','R','M4','C4','M3','M2','M0','L','M0'],2.4);
    duet(band[4],['R','M4','R','M4','C4','M3','C2','M2'],3.2);
    f.arms('up').voice('eek'); fly(f,1744,496,1.07,42,{back:true});
    crab.tw({pinch:1,lx:-1},.22).bounce(32,2.5,6.4); w(1.2);
    m.face('oh').arms('out').look(1,1); dolly(538,582,1.52,1.1); w(1.2);
    m.arms('cover').tw({sy:.77},.26); w(.4); m.squash(.22).face('shock').voice('oof'); w(.4);
    shot(985,403,1.49,-4); m.tw({sy:1},.21); w(1.6);
    shot(969,528,1.09,3); f.face('oh').arms('out').dance(1.6,150); w(1.6);
    // The baker tries conducting. The band stubbornly plays the opposite dynamic.
    for(const [j,a] of band.entries()) a.bounce(93+j*21,2.5,3.2);
    m.face('determined').arms('up').voice('hey'); m.osc('armR',61,2.5,3.2).osc('armL',41,1.25,3.2);
    shot(493,573,1.8); f.face('joy').arms('up'); w(1.6);
    dolly(959,536,1.12,1.29); m.face('smug').nod(); f.arms('out');
    for(let i=0;i<4;i++) at(i*.4,()=>{sing(0,.56);sing(2,.56);sing(4,.56);});
    w(1.6);
    music(null); m.face('determined').arms('down',.09); f.arms('down',.11);
    band.forEach(a=>a.tw({sy:.69},.14)); w(.81);
    shot(501,577,1.95); m.face('smug').arms('hips').voice('phew'); w(1.12);
    m.face('sus').look(1,1); band[3].jitter(4,.73); sfx('stretch',.42); w(.86);
    shot(965,512,1.11); music('sugarRush');
    band.forEach(a=>a.tw({sy:1},.09));
    duet(band[0],['M4','C4','M4','R','M4','C3','M2','C1','M0','L','M0','M1']);
    duet(band[1],['C3','M3','C2','M2','C1','M1','M0','L','M1','C2','M3','M4']);
    duet(band[2],['C1','M0','L','M0','M1','M2','C3','M4','R','M4','C4','M3']);
    duet(band[3],['L','M1','M2','C3','M4','R','M4','M3','C2','M1','C0','M0']);
    duet(band[4],['C2','M2','M3','M4','C4','M4','C4','M4','C3','M2','M1','L']);
    m.take('shock',{h:54,sweat:true}); f.face('scared').shakeHead(); crab.jitter(6,2.4);
    E.cam.shake(11,.35); w(1.6); shot(968,500,1.47,5); dolly(960,498,1.17,1.6,-4);
    m.arms('up').face('scared'); w(1.6); shot(1479,584,1.69);
    crab.tw({lx:1,ly:-1},.29); f.look(crab).arms('shrug').voice('huh'); w(1.6);
    // Crab springs up on the drum. The two claws are much better at keeping time.
    cut('Captain Crab takes charge'); music('teeter');
    const tremolo=d=>band.forEach((a,j)=>a.bounce(90+j*36,2,d));
    tremolo(4); crab.detach().layer(2200); arc(crab,1495,824,202,.88); sfx('boing'); w(.88);
    bowlR.squash(.22); sfx('timp'); crab.tw({pinch:0},.17).tw({lx:-1},.17);
    f.face('think').arms('think'); w(.62);
    for(let j=0;j<3;j++){
      crab.keys('pinch',[[.09,1],[.42,0]]); sfx('snap',.75,1+j*.1); w(.5);
    }
    shot(969,513,1.11); m.face('oh').look(crab); f.face('grin').emote('idea'); w(1);
    // Swap the drum skins for bowls. Five staggered catches in the same shot.
    m.tw({lean:-.21,armL:42},.43); f.arms('reach'); fly(f,1596,787,.74,23);
    arc(crab,1640,811,110,.8); crab.tw({pinch:1},.31);
    bowlL.tw({spin:360,y:829},.68,'back'); bowlR.tw({spin:360,y:855},.7,'back');
    sfx('whoosh'); w(.8); bowlL.tw({y:895},.22,'in'); bowlR.tw({y:938},.22,'in'); w(.25);
    sfx('clang',.58); m.tw({lean:0},.26).arms('reach'); f.face('determined');
    music(null);
    for(let j=0;j<5;j++){
      const a=band[[4,1,3,2,0][j]], right=j%2;
      const x=right?1494:319;
      arc(a,x,864,221,1.01,360); crab.osc('pinch',.95,2,.5);
      at(.87,()=>a.layer(50));
      at(1.01,()=>{(right?bowlR:bowlL).squash(.11);sfx('pizz',.72,1+j*.19,x);});
      w(.5);
    }
    w(.66); m.face('smile').tw({tilt:7},.54); f.face('happy').voice('phew');
    music('sprinkle'); crab.tw({happy:1,pinch:0},.22); w(1.58);
    shot(364,629,2.13); m.face('smug').arms('hips').nod(); bowlL.jitter(4,1.2);
    sfx('rumble',.41,1.4); w(1.25); m.face('gulp').look(bowlL); music(null); w(.54);
    // Lids! A last ding gets out before Miso sits down on his.
    const lid=E.prop('pin',0,0,{size:.78,layer:12}).attach(m,'handR',{dy:21});
    m.arms([10,144],.39); m.turn(-1); w(.56);
    lid.detach().moveTo(319,770,.33,'in'); m.arms('cover'); w(.33); sfx('bonk'); lid.squash(.2); w(.6);
    lid.osc('rot',6,3,1.02); sfx('ding',.42,.74); m.look(1,1).face('sus'); w(.99);
    m.jumpTo(319,694,138,.81).arms('up'); dolly(424,483,1.6,.57); w(.96);
    lid.squash(.19); bowlL.squash(.15); m.arms('down'); w(.46); glance(m,1.21); w(1.39);

    cut('The quietest note'); E.scene('bakery',{time:'sunset'}); keyboard(); rack(); sailor();
    m=miso(386,'sleepy'); f=fizz(1311,544,'sad');
    shot(966,539,1.16); music('together',.78);
    m.voice('sigh').arms('down').tw({tilt:14},.81); f.look(crab).arms('beg'); hover(f,4.1);
    w(1.49); dolly(1510,596,1.86,1.02); crab.tw({pinch:.72,lx:-1,ly:-1},.36);
    f.voice('whimper').tw({tilt:13},.37); w(1.2); wish(3.25); f.look(1,-1).face('oh'); w(1.7);
    f.face('sad').arms('hug'); crab.tw({pinch:0},.51); w(1.76);
    f.turn(-1).face('determined').arms('out'); fly(f,1073,529,1.06,52);
    dolly(1017,519,1.59,1.01); w(1.08);
    // Even a single toenail rings. Then the first of the two hiccups...
    music(null); f.look(keys[3]).tw({x:1130,tilt:15,y:621},1.24,'io');
    sfx('creak',.32,1.31); w(1.38); f.tw({y:top},.26,'in'); w(.26);
    sing(3,1.07); f.squash(.19).face('gulp').arms('cover'); w(.6);
    shot(1430,625,1.98); crab.hop(62,.61).tw({pinch:1},.13); sfx('squeak',.54);
    f.turn(1).face('plead').voice('gulp'); w(.94);
    f.turn(-1).jitter(3,.59); m.face('gulp'); dolly(990,530,1.61,.62); w(.74);
    sneeze(f,2);
    const drop=bubble(...f.anchor('mouth'),65);
    drop.set({sx:.1,sy:.1}).tw({sx:1,sy:1,x:869,y:407},.8,'out2');
    f.face('oh').look(drop); music('float',.58); w(.86);
    f.face('scared').arms('reach'); drop.tw({x:791,y:598},1.91,'io').osc('x',22,.59,1.91);
    dolly(885,557,2.13,1.63); w(1.95);
    music(null); f.face('gulp').arms('cover'); drop.tw({y:top},.67,'in'); w(.67);
    drop.squash(.26,.67); sing(1,.5,true,-1); w(.36);
    arc(drop,962,top,105,1.64); f.face('oh').look(drop).voice('huh',{gain:.41}); w(1.64);
    sing(2,.54,true,-1); drop.squash(.2); f.face('star').arms('out'); w(.62);
    shot(1641,702,2.86); crab.tw({happy:1,pinch:0},.6); rock(2.4,5); w(.8);
    tuck(.53); snore(1.36); w(1.63);
    shot(949,545,1.61); f.face('grin').arms('up').emote('idea').voice('aha',{gain:.62});
    drop.moveTo(949,436,.91,'out2'); w(1.31);

    cut('Bubble mallets'); music('bake',.64);
    m.face('think').arms('think').look(f); shot(815,533,1.36);
    fly(f,837,506,1.12,112); drop.moveTo(631,594,1.16); w(1.25);
    f.arms('point').nod().face('smile'); m.face('oh').arms('point');
    dolly(609,567,1.91,1.18); w(1.27);
    m.tw({armR:157},.36); drop.tw({x:631,y:578},.48); w(.62);
    m.tw({armR:130},.25,'in'); drop.tw({x:621,y:top},.28,'in'); w(.28);
    drop.squash(.29); sing(0,.6,true); m.face('love').voice('aww',{gain:.47}); w(.81);
    f.face('smug').arms('hips'); arc(drop,966,451,38,1.48); dolly(895,512,1.43,1.33);
    m.arms('up').face('grin'); w(1.53);
    // Fizz makes a matching pair, then teaches Miso a slow, soft downbeat.
    f.turn(1); fly(f,1270,520,1.32,6); drop.moveTo(750,492,1.63); w(1.48);
    f.turn(-1).face('oh').tw({puff:.65,tilt:-13},.39).voice('hic',{gain:.52}); w(.53);
    f.tw({puff:.96,tilt:-5},.23).voice('hic',{gain:.55,pitch:1.18}); w(.41);
    f.tw({puff:0,tilt:8},.23); spray(1209,386,-1,6,251,85);
    const twin=bubble(...f.anchor('mouth'),65);
    twin.set({sx:.04,sy:.04}).tw({x:1106,y:480,sx:1,sy:1},.81,'back'); w(.98);
    shot(965,506,1.4); music(null); f.arms('cheer').face('happy'); m.arms('cheer').face('determined');
    for(const [a,i,player] of [[twin,3,f],[drop,2,m],[drop,0,m]]){
      player.tw({armR:90,tilt:12},.52).look(keys[i]); a.moveTo(X(i),top,.64,'in'); w(.64);
      sing(i,.64,true,player===m?1:-1); a.squash(.24); player.tw({armR:148,tilt:-5},.4);
      a.tw({y:506},.58,'out'); w(.67);
    }
    f.face('joy').arms('hug').voice('hum',{gain:.34}); m.face('love').nod(); w(1.18);
    shot(1553,664,2.35); rock(2.7); snore(2.41); w(1.08);
    // Two sleeping clicks: a count-in. The missing beat tells them to continue.
    crab.keys('pinch',[[.14,1],[.5,0],[.87,1],[1.28,0]]);
    sfx('snap',.26); at(.74,()=>sfx('snap',.24,1.1)); w(1.68);
    shot(940,522,1.19); f.turn(-1).face('smile').arms('out'); fly(f,1480,584,1.38,19,{back:true});
    m.arms('out').face('happy').tw({tilt:0},.35); drop.moveTo(X(2),511,1.22); twin.moveTo(X(3),517,1.22);
    w(1.52);
    // Each second is one quarter note. Odd and even hands trade the middle key.
    cut('Sailing to sleep'); music('rocking',.81);
    const strikes=song.flat();
    rock(24,6,1/3); hover(f,23,10);
    for(let j=0;j<strikes.length;j++){
      const i=strikes[j], a=i>=3?twin:drop, who=a===twin?f:m;
      if(j===0) shot(967,551,1.16);
      if(j===3) dolly(822,562,1.85,2.38);
      if(j===6) shot(1264,556,1.64);
      if(j===9){shot(1516,659,2.12); snore(2.8); f.face('sleepy');}
      if(j===12){shot(966,522,1.17); m.face('sleepy'); f.face('happy');}
      if(j===15) dolly(768,550,1.69,2.69);
      if(j===18){shot(962,537,1.36); f.face('sleepy').arms('hug'); m.face('happy');}
      if(j===21){dolly(1551,645,2.05,2.72); snore(2.7);}
      if(i!==null){
        who.look(keys[i]).tw({armR:86,tilt:9},.34);
        a.tw({x:X(i),y:top},.32,'in'); w(.32);
        sing(i,.56,true,a===twin?-1:1); a.squash(.24,.52);
        who.tw({armR:135,tilt:-7},.57);
        const next=strikes.slice(j+1).find(v=>v!==null&&(v>=3)===(a===twin));
        a.tw({x:X(next??i),y:473+(j%3)*14},.66,'out2'); w(.68);
      } else {
        m.tw({tilt:14},.72); twin.osc('y',9,1,1); w(1);
      }
    }
    moonTrip(true);

    cut('One more time'); E.scene('bakery',{time:'sunset',tr:'fade'}); keyboard(); sailor(1640,868,true);
    m=miso(379,'asleep').set({tilt:22}); f=fizz(1278,594,'sleepy');
    shot(958,547,1.19); music(null); rock(3.36,4);
    m.voice('snore',{dur:2.1,gain:.45}).fx('zzz',{anchor:'top',dur:2.3});
    f.tw({tilt:15},.59).voice('yawn',{gain:.56}); fly(f,1300,top,7,1.63,{quiet:true}); w(1.68);
    f.face('asleep').arms('hug'); f.fx('zzz',{anchor:'top',dur:2.5}); w(1.21);
    shot(1598,676,2.32); crab.tw({pinch:1},.36); mask.tw({sy:.01},.56); w(.63);
    mask.hide(); crab.tw({lx:-1,ly:-1,happy:.7},.26); sfx('blink',.43); w(.87);
    dolly(956,541,1.17,1.58); m.voice('snore',{dur:1.55,gain:.47}); f.voice('snore',{dur:1.41,gain:.32,pitch:1.31});
    w(1.72); crab.hop(45,.74); sfx('pizz',.44); w(.84);
    // The sailor, wide awake, takes the night shift. The mask is the soft mallet.
    mask.show().set({sy:1}).detach().layer(2200); crab.tw({pinch:0},.12); music('rocking',.65);
    sfx('swish',.4); dolly(997,497,1.36,.68);
    for(const i of [3,2,0]){
      arc(mask,X(i),top, i===3?356:162,1,i===3?-360:0); w(1);
      mask.squash(.19); sing(i,.51,true);
    }
    arc(mask,391,579,170,1.28,-360); dolly(468,532,1.91,1.14); w(1.28);
    mask.attach(m,'face',{dy:61}).set({size:1.74});
    m.squash(.09); sfx('pat',.39); m.voice('snore',{dur:1.65,gain:.54}); w(1.77);
    music(null); shot(1542,655,2.12); crab.tw({happy:1,pinch:1},.36); w(.7);
    // The last violet spring uncoils, just as in the opening. This time Crab is ready.
    keys[4].jitter(3,.74); sfx('stretch',.44); f.tw({sy:.77},.64); crab.tw({lx:-1},.27); w(.82);
    sfx('boing',.42); f.tw({sy:1},.22); keys[4].squash(-.22);
    shot(1468,540,1.7); arc(f,1637,668,284,1.44,360); crab.tw({pinch:0},.41); w(1.44);
    f.squash(.22); crab.squash(.25); bed.squash(.18); sfx('pfft',.46); w(.63);
    dolly(1640,610,2.15,.74); f.face('asleep').voice('snore',{gain:.43,dur:2}).fx('zzz',{anchor:'top',dur:2.43});
    crab.tw({lx:0,ly:-1,happy:0},.24); w(1.13);
    crab.tw({happy:1,pinch:1},.24); crab.fx('hearts',{anchor:'face',dx:98,n:2}); rock(2.84,4);
    sfx('pizz',.54,.96); w(1.1); E.end([1640,662],{r:225});
  },
};
