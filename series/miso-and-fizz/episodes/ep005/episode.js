// 05 • Special Delivery. At the top of the harbour the wind blows west.
// Down among the boats, the little streamers tell a different story.
module.exports = {
  title: 'Special Delivery',
  description: 'A birthday parcel for the sailor crab is all wrapped up. Then a gust turns the bow into a kite! Miso and Fizz follow two very different winds across Croissant Cove, with a little help from a pair of bubbles and a very clever birthday sailor.',
  tags: 'Miso and Fizz, Special Delivery, birthday surprise, sailor crab, bubble dragon, red panda, kite, birthday cake, friendship, funny cartoon for kids, silent comedy, original 2D animation, Tiny Wiggle TV',
  chapters: [
    'A bow for whom?', 'Three places on the pier', 'The walking present',
    'A kite on a string', 'Above the chimneys', 'The wrong wind',
    'A message from the sailor', 'Two little pontoons', 'Across the bay',
    'Coming in to dock', 'The birthday fleet', 'One more delivery'
  ],
  thumb: {t:90,text:'AIR MAIL!',pos:'top',size:104,colors:['#ffe64c','#dc2767']},
  build(E,T) {
    const {K,miso,fizz,shot,dolly,glance,hover,fly,stride,sneeze,wrap,burst,spray,hash,GY:G}=T;
    const {ell,rr,poly,line,heart,star,smooth,paint}=K;
    const ink='#47203e', coral='#ff355f', wine='#c91a55', blush='#ff94a0',
      cream='#fff9dc', gold='#ffcb34', mint='#56ebcd', blue='#207bab', sides=[-1,1];
    const w=d=>E.wait(d), later=(d,fn)=>E.at(d,fn), score=(cue,vol=1)=>E.music(cue,{vol});
    const s=(name,gain=.66,pitch=1)=>E.sfx(name,{gain,pitch});
    const shine=(x,y)=>{E.fx('twinkle',[x,y]); s('ting',.5);};
    const bump=(x,y)=>{E.fx('impact',[x,y],{s:.68}); E.cam.shake(9,.24); s('boing');};
    const hop=(a,x,y,h,d,spin=0)=>a.arcTo(x,y,h,d,{spin,land:false});
    const start=(mark,place,music,opts={})=>{E.mark(mark); E.scene(place,opts); score(music);};
    const blink=a=>{a.tw({eo:0},.08).sfx('blink',{gain:.4}); later(.14,()=>a.tw({eo:1},.1));};

    // Three embroidered badges: on the address label, the saucers and the sails.
    function badge(c,x,y,i,r){
      c.save(); c.translate(x,y); c.scale(r/40,r/40);
      const colour=['#ff8c39','#ff5b51','#30d6c9'][i];
      for(const d of sides){
        c.save(); c.scale(d,1);
        if(i===1){
          line(c,[[24,12],[44,11],[49,-5]],ink,9);
          line(c,[[24,12],[44,11],[49,-5]],colour,5);
          poly(c,[[49,0],[37,-5],[36,-21],[48,-12],[56,-23],[61,-5]],colour,ink,3.6);
        }else if(!i){
          ell(c,24,-17,15,19,cream,ink,4,.5); ell(c,24,-17,8,12,colour);
        }else{
          poly(c,[[19,0],[20,-33],[33,-18],[44,-22],[38,3],[27,12]],gold,ink,3.5);
        }
        c.restore();
      }
      ell(c,0,6,35,23,colour,ink,4);
      for(const d of sides){
        const h=i===1?-13:4;
        if(i===1) ell(c,d*14,h,11,12,cream,ink,3);
        if(!i) ell(c,d*18,h+2,12,10,cream);
        ell(c,d*14,h,5,6,ink); ell(c,d*14-1,h-2,1.7,1.7,'white');
      }
      line(c,[[-6,12],[0,16],[6,12]],ink,3.4);
      if(i===1){
        ell(c,0,-32,19,10,cream,ink,3); rr(c,-14,-31,28,7,3,blue,ink,2);
      }
      c.restore();
    }
    function candle(c,t,on){
      rr(c,-9,-54,18,54,5,cream,ink,4);
      for(let j=-45;j<0;j+=15) line(c,[[-7,j+5],[7,j-2]],coral,5);
      line(c,[[0,-55],[0,-62]],ink,4);
      if(on){
        c.save(); c.translate(0,-76); c.rotate(.16*Math.sin(13*t));
        smooth(c,[[0,-24],[14,4],[7,16],[-10,14],[-12,1]]); paint(c,'#ff8427',ink,3);
        ell(c,0,6,7,9,'#fff76a'); c.restore();
      }
    }
    E.defProp('parcel',{w:350,h:235,stretch:false,params:{lid:1},draw(c,p){
      rr(c,-163,-203,326,202,22,'#df752c',ink,7);
      rr(c,-159,-196,303,175,17,gold);
      for(let j=0;j<3;j++) for(let i=0;i<6;i++) star(c,-129+51*i,-146+52*j,11,'#ffed78');
      rr(c,-87,-199,53,196,4,wine,ink,5); rr(c,-82,-194,35,188,4,coral);
      if(p.lid){
        rr(c,-174,-235,348,58,14,'#ff9b39',ink,7); rr(c,-169,-230,328,36,10,'#ffdf62');
        line(c,[[-150,-221],[118,-221]],cream,5);
        rr(c,-85,-234,58,56,5,coral,ink,4); line(c,[[-72,-226],[-72,-190]],blush,6);
      }
      c.save(); c.translate(47,-100); c.rotate(-.11);
      rr(c,-86,-63,172,126,20,cream,ink,5);
      rr(c,-77,-54,154,108,14,null,'#fa9253',3);
      badge(c,-19,8,1,34); c.translate(52,31); c.scale(.72,.72); candle(c,p.t,true); c.restore();
    }});
    // The loops stretch into the two halves of the diamond. The centre seam,
    // gold heart clasp and forked tails stay identifiable at every size.
    E.defProp('silk',{w:240,h:100,stretch:false,shadow:false,params:{sail:0},
      anchors:()=>({knot:[0,-40],center:[0,-40]}),draw(c,p){
        const a=T.clamp(p.sail), wave=Math.sin(p.t*8);
        c.translate(0,-40);
        for(const d of sides){
          c.save(); c.scale(d,1);
          const tip=85+80*a+wave*10*d;
          poly(c,[[0,4],[36,4],[tip,42+129*a],[tip-34,38+116*a],[tip-35,67+130*a]],
            d===1?wine:coral,ink,5);
          const u=114+80*a,h=-68-96*a,b=33+157*a;
          smooth(c,[[0,0],[0,-166*a],[u*.81,h*(1-a)+(-26)*a],[u,-21],[u*.85,26],[0,b]],true,.78*(1-a));
          paint(c,d===1?coral:'#f53079',ink,7);
          if(a>.03){
            c.save(); c.globalAlpha*=a;
            poly(c,[[4,3],[u-7,-17],[u*.85-5,23],[4,b-8]],d===1?'#ff9e43':'#ff6482');
            line(c,[[0,0],[u-3,-21]],ink,5); star(c,u*.48,-38,19,cream); c.restore();
          }
          if(a<.99) {
            c.save(); c.globalAlpha*=1-a;
            ell(c,58,4,42,13,wine,ink,4,-.12);
            line(c,[[33,-22],[76,-47],[91,-47]],blush,8); c.restore();
          }
          c.restore();
        }
        heart(c,0,0,35,gold,ink,6); ell(c,-11,-11,7,4,cream,null,0,-.7);
      }});
    E.defProp('pennant',{w:168,h:224,shadow:false,params:{flow:1},draw(c,p){
      rr(c,-6,-213,12,217,6,'#f3a054',ink,4); ell(c,0,-215,12,12,gold,ink,4);
      c.scale(p.flow,1);
      const y=14*Math.sin(8*p.t);
      poly(c,[[5,-195],[168,-193+y],[125,-151+y],[168,-110+y],[5,-112]],p.opts.col||mint,ink,5);
      star(c,60,-152+y*.32,26,cream);
    }});
    E.defProp('china',{w:248,h:61,draw(c,p){
      rr(c,-90,-26,180,27,12,blue,ink,5);
      ell(c,0,-32,122,30,cream,ink,6); ell(c,0,-32,99,19,'#b0eff0',blue,3);
      badge(c,0,-33,p.opts.i,16);
    }});
    E.defProp('spongeBoat',{w:206,h:212,params:{lit:1},draw(c,p){
      const i=p.opts.i, col=['#ff9934','#fa4e73','#15c0c6'][i];
      line(c,[[-12,-67],[-12,-190]],ink,10); line(c,[[-12,-67],[-12,-190]],'#be662e',4);
      poly(c,[[-7,-87],[-7,-189],[59,-161],[89,-88]],cream,ink,5);
      poly(c,[[-20,-86],[-20,-168],[-89,-87]],col,ink,5);
      poly(c,[[-12,-188],[39,-200],[-12,-213]],gold,ink,4); badge(c,33,-121,i,25);
      if(i===1){c.save(); c.translate(-55,-92); candle(c,p.t,p.lit); c.restore();}
      smooth(c,[[-99,-69],[-58,-5],[47,-4],[100,-69]]); paint(c,'#b15734',ink,6);
      rr(c,-73,-45,146,15,7,cream); rr(c,-84,-58,168,16,7,col);
      smooth(c,[[-102,-76],[-55,-97],[60,-96],[99,-79],[89,-57],[53,-65],[33,-46],[9,-64],[-21,-57],[-64,-65],[-90,-53]]);
      paint(c,cream,ink,5);
      for(let j=-2;j<=2;j++) line(c,[[j*34,-81],[j*34+7,-76]],j%2?col:gold,7);
    }});
    // Streaks of curling air and a handful of fluttering flower petals.
    function gust(dir=-1,d=2,y=140,depth=530){
      const t0=E.t;
      E.sfx('wind',{dur:d,gain:.56});
      E.custom((c,t)=>{
        for(let i=0;i<13;i++){
          const k=(t-t0-.38*d*hash(i+2))/(d*.62);
          if(k<=0||k>=1) continue;
          c.save(); c.translate(960+dir*(k-.5)*2800,y+depth*hash(i+9)+38*Math.sin(7*k+i));
          c.scale(dir,1);
          if(i%3===0){
            smooth(c,[[-287,12],[-119,5],[-54,-30],[-66,-67],[-100,-47],[-63,-10],[55,-12]],false,1);
            paint(c,null,'#ffffffc9',6);
          }else{
            line(c,[[-106,1],[-30,0]],'#ffffffa0',4);
            ell(c,0,0,19,8,i%2?blush:'#ffe868',null,0,t*10+i);
          }
          c.restore();
        }
      },{dur:d,z:20});
    }
    // The bow is a separate, tethered performer. Shorten the string by moving
    // the knot, not the box, so the weight stays under the point of lift.
    const gift=(x,y)=>E.prop('parcel',x,y,{layer:650});
    const bow=(x,y,a=0)=>E.prop('silk',x,y,{sail:a,layer:990});
    const tie=(k,p)=>k.attach(p,'top',{dx:-56,dy:24});
    const lace=(k,p,slack=15)=>E.rope([k,'knot'],[p,'top',-56],{color:coral,w:13,slack,z:120});
    const crab=x=>E.prop('crab',x,G,{size:1.35,layer:600,lx:-1});
    const plates=()=>[0,1,2].map(i=>E.prop('china',600+360*i,G,{i,layer:85}));
    const flag=(x,y,flow=1,col=coral)=>E.prop('pennant',x,y,{flow,col,layer:-550});
    const port=()=>{
      E.prop('pennant',1670,743,{flow:1,layer:-810});
      E.custom(c=>{rr(c,1657,178,25,564,11,'#d78154',ink,6);},{z:-900});
      return flag(1670,392,-1);
    };
    let m,f,p,k,b,a,r,cord;

    // Cold open: the address is quite clear. The bow has other ideas.
    start('A bow for whom?','bakery','bake');
    m=miso(491,'grin').arms([26,72],0); f=fizz(1450,631,'happy');
    E.prop('stand',960); p=gift(960,615); k=bow(0,0).attach(m,'handR',{dy:18});
    shot(742,614,2.15,-3); m.look(k).tw({armR:45,tilt:9,sy:.88},.37); s('windup',.45);
    hover(f,4.6); w(.39);
    m.tw({armR:142,sy:1,tilt:-8},.19,'back').face('joy'); w(.14);
    hop(k.detach(),904,404,122,1,360); dolly(933,435,1.56,.8); s('whistleUp',.55); w(1);
    tie(k,p).squash(.21); shine(900,346); m.face('smug').arms('hips').voice('tada'); f.arms('cheer'); w(.95);
    shot(1000,491,3.16); p.fx('sparkle',{n:7,r:149,dur:1.35}); s('harp',.47); w(1.32);
    score(null); dolly(1135,444,1.56,.59); gust(1,1.8); k.osc('rot',18,5,.76); s('squeak',.44); w(.77);
    hop(k.detach(),1450,410,101,.82,360); f.face('oh').look(0,-1); s('swish'); w(.82);
    k.attach(f,'top',{dy:49,flip:false}); f.squash(.22).arms('out').sfx('bonk'); w(.44);
    shot(1438,445,2.38); f.face('sus').look(0,-1).voice('huh'); k.osc('rot',12,2,.84); w(1.02);
    f.face('grin').tw({turn:0,tilt:-9},.3).wave(.8); score('sprinkle'); w(1.13);
    shot(985,525,1.25); m.face('oh').look(f); f.tw({tilt:12},.32).voice('nya'); w(.63);
    glance(m,1.14); f.laugh(1.25); w(1.42);
    E.scene('title',{title:E.meta.title}); score('theme'); s('pop'); later(.55,()=>s('ting')); w(3.33);

    // Match the embroidered crab to the birthday guest. Two empty seats.
    start('Three places on the pier','pier','tiptoe'); port();
    a=crab(420).set({happy:1,pinch:1,lx:1});
    const china=plates();
    for(let i=0;i<3;i++) china[i].attach(a,'top',{dy:14-i*23,scale:false}).layer(680+i*74);
    shot(415,596,1.66); a.moveTo(645,G,1.59).bounce(5,6,1.59).sfx('chatter',{dur:1.4,gain:.33});
    china[2].osc('rot',7,1.8,1.56); w(1.6);
    dolly(940,648,1.37,2.08);
    for(const i of [2,1,0]){
      const dish=china[i].detach().layer(93);
      hop(dish,600+i*360,G,64+i*24,.93+i*.18,360); s('swish',.48,.86+i*.2);
      later(.93+i*.18,()=>dish.squash(.12).sfx('pizz',{midi:60+i*4}));
      a.squash(.09).tw({lx:i-1},.21); w(.67);
    }
    a.moveTo(780,G,1.05).tw({pinch:0},.27); w(1.24);
    shot(870,787,2.14); a.tw({lx:-1,ly:.6},.31).sfx('tweet'); w(.89);
    a.moveTo(1140,G,1.4).hop(2,61,.56).tw({lx:1},.22); dolly(1145,755,2.15,1.35); w(1.42);
    a.tw({lx:-1,ly:-1,pinch:1},.29).sfx('horn',{pitch:1.8,gain:.38}); w(.98);
    shot(1130,521,1.12); gust(-1,2.27,125,272); a.osc('rot',9,3,1).tw({happy:0},.32); w(1.35);
    a.moveTo(766,G,1.55).tw({pinch:0,ly:0},.45); s('slideDown',.38); w(1.62);
    shot(778,721,2.65); a.tw({sy:.8,ly:.4},.65); s('squeak',.38,.7); w(1.3);

    // A puff traps the hat in still air. Miso uses the bubble like a hatbox.
    E.scene('bakery'); score('bake');
    E.prop('stand',960); p=gift(960,615); m=miso(485,'smile').arms('point',0);
    f=fizz(1430,654,'smug'); k=bow(0,0).attach(f,'top',{dy:49,flip:false});
    shot(963,501,1.25); m.voice('hey').look(f).wave(.74); hover(f,2.5); w(.83);
    m.arms('point').look(p).nod(); f.look(p).face('oh').voice('aww'); w(1.2);
    shot(1376,484,2.04); f.tw({tilt:14},.31).look(0,-1).jitter(3,.48).sfx('squeak'); w(.66);
    score(null); sneeze(f,2);
    k.detach().turn(1).tw({y:327},.62,'out'); b=wrap(k,169,0,.47);
    f.face('oh').look(0,-1); dolly(1256,367,1.63,.72); w(.88);
    score('float'); k.moveTo(1050,320,1.9).osc('y',20,.9,1.95); f.turn(-1).arms('reach').voice('ooh');
    dolly(982,426,1.35,1.73); m.face('think').arms('think').look(1,-1); w(1.95);
    fly(f,1302,492,1.06,29); f.face('determined'); k.moveTo(906,372,1.21); w(1.23);
    shot(911,390,1.99); f.arms('point').nod(); m.tw({armR:144},.34).voice('aha'); w(.94);
    burst(b); k.moveTo(904,404,.24,'in'); w(.25);
    tie(k,p).squash(.2); shine(908,349); score('sprinkle'); f.cheer(.96); w(1.28);
    shot(906,533,1.29); m.walkTo(618,.81).arms('point'); f.face('joy').tw({y:599},.69); w(.93);
    m.face('happy').look(p); p.tw({x:858,y:737},.63); m.tw({armR:71},.53); s('pat'); w(.66);
    p.attach(m,'handR',{dx:86,dy:24,rot:false}); m.nod().voice('hum',{dur:1}); f.wave(.82); w(1.23);

    // A walk to the right. Each time Miso stops looking, the bow takes a
    // longer step to the left. Keep both feet planted for the last pull.
    start('The walking present','lane','bake',{tr:'whip'}); E.scroll(316,0);
    m=miso(720,'happy').arms([12,76],0); f=fizz(1345,518,'joy',1);
    p=gift(0,0).attach(m,'handR',{dx:86,dy:24,rot:false}); k=tie(bow(0,0),p);
    shot(978,575,1.34); stride(m,3.93,316); m.voice('hum',{dur:2.9,gain:.58}); hover(f,3.85,31);
    f.wave(1.17); w(1.41);
    gust(-1,2.35,190,304); k.osc('rot',21,3,1.35); f.turn(-1).face('sus').look(k); w(1.54);
    k.detach().moveTo(899,392,.78); cord=lace(k,p,28);
    m.look(1,1).face('oh'); E.scroll(0,.94); w(.99);
    shot(891,542,1.82); m.tw({tilt:-9},.38).look(k).voice('huh'); w(.69);
    k.tw({x:929,y:526,rot:0},.39,'in'); s('slideDown',.4); w(.4);
    cord.t1=E.t; tie(k,p).squash(.18); s('pat'); f.arms('point').voice('hey'); w(.88);
    m.nod().tw({tilt:0},.34).face('smug'); dolly(997,549,1.31,.75); w(.91);
    score('tiptoe'); E.scroll(388,.3); stride(m,3.36,388); hover(f,3.35,11);
    m.voice('hum',{dur:1.67}); f.face('sus').arms('hips'); w(.87);
    k.detach().tw({x:784,y:251,sail:.37,rot:-22},1.31,'back'); cord=lace(k,p);
    gust(-1,2.28); f.face('shock').arms('up'); s('stretch'); w(1.37);
    m.look(0,-1).face('gulp').tw({armR:108},.45); E.scroll(0,1); w(1.14);
    m.tw({armR:49,sy:.88},.23,'in').face('determined');
    k.tw({x:925,y:571,sail:0,rot:0},.35,'in'); s('zip'); w(.36);
    cord.t1=E.t; tie(k,p).squash(.32); m.tw({sy:1,armR:74},.65,'elastic'); s('boing'); w(.87);
    shot(1176,481,1.76); f.face('think').tw({tilt:13},.36).arms('think').voice('hmm'); w(1.02);
    fly(f,972,488,1.39,94); f.face('grin').arms('out'); w(1.4);
    // A dragon paperweight.
    f.tw({fly:0,y:479},.32).squash(.16); k.tw({sy:.4},.22); s('squeak'); m.look(f); w(.58);
    f.arms('hips').voice('tada').nod(); m.face('grin').nod(); w(1.32);
    score(null); shot(947,532,1.36); k.jitter(6,.89); f.jitter(6,.89).face('gulp');
    m.face('sus').look(1,-1); s('creak'); w(.96);
    gust(-1,2.33); k.tw({sy:1},.22,'big'); fly(f,1281,362,.91,106,{back:true,spin:360});
    bump(962,452); f.face('shock').arms('up').voice('eek'); w(.92);
    f.face('dizzy').osc('rot',12,1.42,1.3); m.arms([70,110]).face('scared'); w(.78);

    // Ribbon silk fills out, the little gold clasp becomes the kite's hub.
    E.mark('A kite on a string'); score('teeter');
    k.detach().tw({x:765,y:219,rot:-16,sail:1},1.52,'back'); cord=lace(k,p);
    s('inflate',.78,.77); dolly(915,432,1.16,1.31); m.look(0,-1).voice('ooh'); w(1.63);
    shot(777,200,1.89,-4); k.osc('rot',6,1.2,1.9); E.fx('sparkle',k,{n:12,r:217}); s('harp'); w(1.9);
    shot(917,459,1.13); f.face('star').voice('ooh').arms('out'); hover(f,3.8);
    k.moveTo(562,255,1.18); m.tw({rot:-11,armR:136},1.1).face('gulp'); w(1.25);
    k.tw({x:1247,y:286,rot:19},1.04); m.tw({rot:13,armR:95},1.08); s('swish');
    fly(f,1604,510,1,25,{back:true}); w(1.1);
    k.tw({x:432,y:221,rot:-24},.73); m.tw({rot:-16,armR:134,x:566},.78); s('skid'); w(.83);
    m.face('determined').voice('grumble').jitter(4,.75); f.face('scared').look(m); w(.86);
    // Miso lets out a hand strap instead of the whole parcel.
    p.detach().tw({x:935,y:636},.66); m.tw({rot:0,armR:91,sy:.78},.6).arms([44,91],.54);
    r=E.rope([m,'handR'],[p,'handL'],{color:gold,w:10,z:855}); k.moveTo(923,244,.73); w(.81);
    score('rush'); gust(1,2.47); k.tw({rot:24,x:1467,y:249},.88);
    p.moveTo(1193,617,.96); m.tw({x:664,rot:18,sy:1},.91); s('stretch'); w(1);
    m.face('shock').voice('wah'); m.moveTo(849,G,.62,'in'); f.turn(1).arms('point').voice('hey');
    E.scroll(970,.72); p.tw({rot:9,x:1275},.55); w(.63);
    stride(m,4.72,970); m.tw({rot:0},.39); m.arms([155,99]); m.face('determined');
    k.osc('rot',9,1.29,4.67).osc('y',31,.7,4.73); p.osc('y',54,.7,4.7);
    fly(f,535,463,2,45); gust(-1,3.41); dolly(1098,502,1.04,1.77,5); w(2);
    m.voice('brr',{dur:1.21}); f.turn(1).arms('reach').face('determined');
    fly(f,665,675,1.33,11); shot(953,660,1.77,3); w(1.47);
    m.tw({sy:.72},.49).face('ouch'); f.squash(.18).voice('oof'); E.scroll(0,1.24); w(1.26);
    score(null); shot(1032,490,1.04); k.tw({rot:-18,x:962},1.02);
    p.tw({x:1190,rot:-6,y:520},.86); m.tw({armR:143,sy:1.13},.74); w(.96);
    m.face('gulp').look(0,1).voice('gulp'); m.tw({y:757},.79); f.face('oh').look(m); w(.97);
    glance(m,1.14); m.osc('armL',31,4,1.14); w(1.27);
    score('rush'); s('whistleUp'); gust(-1,1.5);
    k.moveTo(55,-888,1.28,'in'); p.moveTo(391,-481,1.29,'in'); m.moveTo(173,-131,1.31,'in').face('shock').voice('eek');
    f.face('scared'); w(.74); fly(f,80,-297,.97,6); w(.96);

    // High above the ridge. The kite swings like a pendulum; Fizz tries
    // catching the clasp three different ways before sneezing on the silk.
    start('Above the chimneys','aloft','rush',{tr:'whip'}); E.scroll(-512,0);
    m=miso(602,'scared',1,991).arms([47,132],0).set({rot:9});
    p=gift(1090,662); k=bow(1302,273,1).set({rot:18}); cord=lace(k,p);
    r=E.rope([m,'handR'],[p,'handL'],{color:gold,w:10,z:1500});
    f=fizz(2090,660,'determined'); fly(f,1614,511,1.82,48); gust(-1,2.44);
    m.osc('rot',8,.81,2.6).voice('wah'); p.osc('rot',8,.81,2.6); k.osc('y',29,.81,2.6); w(1.88);
    f.arms('reach').look(k); m.face('gulp').look(f).wave(.6); w(.74);
    m.arms([30,142]); shot(1448,320,1.59); f.voice('aha'); fly(f,1520,341,1.04,27); w(1.05);
    k.tw({x:896,rot:-15},.68); s('swish'); f.tw({x:1322,rot:-19},.45).face('shock'); w(.68);
    dolly(1040,314,1.57,.73); f.face('sus').tw({rot:0,tilt:12},.35); w(.81);
    f.face('determined').arms('out').voice('hmm'); fly(f,1081,363,.7,13); w(.74);
    score('tiptoe'); k.tw({x:1351,rot:23},.82); f.tw({y:609,spin:-360},.78);
    s('twang'); dolly(1173,462,1.15,.52); w(.86);
    f.layer(1600).moveTo(720,446,.85).turn(1).face('dizzy'); m.face('oh').look(f); w(.98);
    shot(681,587,1.55); f.face('sad').arms('down').voice('whimper'); hover(f,1.9);
    m.face('think').tw({tilt:11},.38).arms([95,126]); w(1.2);
    m.face('grin').arms([169,135]).voice('hey').look(1,-1); f.face('oh').look(k); w(.96);
    shot(986,538,1.02); k.moveTo(1250,245,1.54); p.moveTo(1110,641,1.61);
    fly(f,862,407,1.67,122); f.face('scheme').arms('reach'); w(1.74);
    dolly(1084,319,1.6,.78); f.tw({sy:.81,tilt:-9},.44).voice('grumble'); s('windup'); w(.84);
    f.tw({x:1073,y:329,sy:1},.3,'in'); w(.3);
    k.squash(.21); f.tw({x:810,tilt:0},.47,'out').face('ouch').voice('oof'); bump(1118,241); w(.73);
    score(null); f.face('gulp').jitter(4,.62); m.look(f); s('squeak'); w(.69);
    sneeze(f,2); b=wrap(k,307,6,.62); k.tw({rot:0,sail:0},1.21,'io'); E.scroll(0,1.24);
    dolly(1018,470,1.07,1.13); m.face('oh').arms([23,113]); s('pfft',.49,.72); w(1.36);
    score('float'); k.osc('y',17,.57,2.55); p.osc('y',21,.57,2.55);
    m.tw({rot:0,tilt:0},.57).face('happy').voice('phew'); hover(f,2.46);
    f.face('grin').nod().voice('aha'); w(1.27);
    m.face('oh').look(0,1); f.look(0,1).arms('point'); s('slideDown',.51,.67); w(1.15);

    E.scene('roof'); shot(931,414,1.14); E.scroll(-240,0);
    m=miso(582,'oh',1,251).shadow(false).arms([60,132],0); f=fizz(1470,174,'happy').shadow(false);
    p=gift(1037,-54).shadow(false); k=bow(1005,-441); cord=lace(k,p); b=wrap(k,258);
    r=E.rope([m,'handR'],[p,'handL'],{color:gold,w:10,z:1500});
    m.moveTo(633,655,2.27,'out2'); p.moveTo(1037,459,2.31,'out2'); k.moveTo(1005,137,2.36,'out2');
    fly(f,1435,429,2.27,7); E.scroll(0,2.24); w(2.36);
    m.squash(.29).face('joy').voice('phew'); s('land'); m.arms('point'); w(.85);
    r.t1=E.t; p.moveTo(1037,651,1.46); k.moveTo(999,275,1.47);
    m.arms('hips').look(p); f.face('happy').look(p); hover(f,2.8); w(1.52);
    p.squash(.14); s('pat'); score('sprinkle'); m.nod().face('grin'); f.cheer(1.14); w(1.44);

    // A covered sail still catches the wrong current. First a gentle test,
    // then a giant soap envelope which mails the gift back to its sender.
    E.mark('The wrong wind'); score('teeter'); shot(1025,358,1.31);
    m.face('smug').arms('point').voice('tada'); f.face('joy').wave(.76); w(1.15);
    gust(-1,2.2); k.moveTo(638,253,1.22); p.tw({x:937,rot:-10},1.19);
    m.face('oh').look(0,-1).arms('out'); f.face('oh').look(k); w(1.22);
    m.tw({sy:.72},.35).face('gulp'); k.moveTo(480,289,.7); p.moveTo(856,610,.7); w(.74);
    burst(b); k.tw({x:809,y:406,rot:0},.65,'out'); p.tw({rot:0,y:651},.46,'bounce'); s('rewind'); w(.68);
    cord.t1=E.t; tie(k,p).squash(.13); m.tw({sy:1},.32,'back').face('deadpan'); w(.63);
    shot(866,396,1.69); f.moveTo(1228,558,1.21); f.face('think').arms('think').voice('hmm');
    m.look(f); p.moveTo(920,651,.83); w(1.39);
    f.face('grin').arms('out').emote('idea',1.29).voice('aha'); m.face('sus').look(f); w(1.47);
    score(null); shot(1068,441,1.76); sneeze(f,2);
    b=wrap(p,283,-31,.78); m.walkTo(371,1.28).face('shock').arms('up');
    f.tw({x:1380},.69).face('happy'); dolly(962,338,1.16,1.14); w(1.33);
    m.turn(1).arms('point').face('grin'); score('float'); f.face('determined').arms('reach');
    p.tw({x:1143,y:432},1.84).osc('rot',6,1,1.84); f.moveTo(1535,526,1.8); w(1.9);
    m.wave(1.1).voice('yay'); f.wave(.8); p.tw({x:1257,y:364},1); w(1.14);
    score(null); gust(-1,2.18); p.moveTo(1110,344,.94); f.face('gulp').arms('down'); m.face('oh'); w(.98);
    p.tw({x:358,y:267,spin:-360},1.19,'in'); s('zip'); m.look(0,-1).face('gulp').arms('cover');
    dolly(474,294,1.43,1.08); w(1.19);
    burst(b); m.tw({sy:.65},.2,'in'); p.moveTo(374,337,.22); w(.22);
    bump(374,333); p.squash(.24); m.face('ouch').voice('oof'); score('deflate'); w(.65);
    glance(m,1.21); k.osc('rot',11,2.5,1.43); w(1.39);
    m.tw({sy:1},.39,'back').arms('out'); hop(p,886,651,139,1.49,360);
    s('spring'); dolly(858,377,1.22,1.24); fly(f,1279,588,1.53,57); w(1.55);
    p.squash(.18).sfx('pat'); f.arms('beg').face('sad').voice('whimper'); m.face('sad').arms('down'); w(1.22);

    // Semaphore lesson: follow the two flags, then follow the bubbles.
    start('A message from the sailor','pier','tiptoe'); port(); plates(); a=crab(1482);
    shot(1530,526,1.32); a.hop(2,65,.5).tw({pinch:1,ly:-1},.32).sfx('tweet'); w(1.11);
    gust(-1,1.91,127,206); dolly(1560,246,2.17,.78); s('wind',.33); w(1.74);
    gust(1,1.88,533,157); dolly(1660,648,2.03,.79); a.tw({lx:1,ly:-1},.39); w(1.86);
    shot(1570,678,1.87); a.tw({pinch:0,lx:-1,ly:0},.35).sfx('click'); w(.64);
    a.tw({pinch:1,happy:1},.34,'back').hop(1,41,.4).sfx('ding'); w(.8);
    const baton=flag(0,0,1,mint).attach(a,'feet',{dx:87,dy:-89,scale:false,flip:false}).layer(1300);
    baton.pop(.83,.23); a.moveTo(1138,G,1.34).sfx('chatter',{gain:.32,dur:1.31});
    dolly(1238,666,1.84,1.4); w(1.52);
    for(const [ang,note] of [[-50,69],[54,74],[-48,69],[65,79]]){
      baton.tw({rot:ang},.33,'back'); a.squash(.12); E.sfx('pizz',{midi:note}); w(.52);
    }
    a.hop(2,41,.39); baton.tw({rot:4},.59); s('horn',.57,1.46); w(1.22);

    E.scene('roof'); score('bake'); p=gift(911,651).shadow(false); k=tie(bow(0,0),p);
    m=miso(528,'oh',1,651).shadow(false); f=fizz(1292,540,'think',1).shadow(false);
    shot(940,376,1.36); m.look(1,.4).wave(1); f.look(1,.6).arms('think').voice('hmm'); hover(f,2.55); w(1.29);
    f.face('oh').arms('point').voice('hey').tw({tilt:9},.38); m.face('think').arms('think'); w(1.17);
    shot(1316,403,1.83); f.tw({puff:.8},.53).face('gulp').sfx('stretch',{gain:.34}); w(.62);
    const pair=[];
    for(const y of [210,558]){
      f.face('oh').tw({puff:0},.14).voice('hic'); const q=T.bubble(1362,424,66).pop(.22,.26);
      q.moveTo(1540,y+66,.91); pair.push(q); w(.62);
    }
    dolly(1141,403,1.26,.83); f.tw({tilt:0},.24).face('sus').look(1,-1); w(.82);
    gust(-1,2.45,121,155); gust(1,2.37,492,97); f.look(1,1);
    pair[0].moveTo(542,202,2.51).osc('y',17,1.13,2.52); pair[1].moveTo(2176,611,2.23);
    m.look(1,-1); w(1.28);
    f.turn(-1).look(pair[0]).face('oh'); m.look(0,-1).face('sus'); w(1.25);
    burst(pair[0]); m.squash(.14).voice('huh'); f.face('grin').emote('idea',1.28).voice('aha'); w(1.42);
    // A quick blueprint in pictures: low down, two bubbles make a boat.
    E.cutaway('dream',{color:'#87e5ed'},()=>{
      const hull=gift(872,685), sail=bow(973,341,1).set({size:.77});
      lace(sail,hull); hull.osc('y',18,.62,4.2); sail.osc('rot',9,.76,4.2);
      shot(931,557,1.08);
      for(const d of sides){
        const q=T.bubble(0,0,107).attach(hull,'base',{dx:131*d,dy:182,scale:false});
        q.pop(.36,.34); w(.52);
      }
      gust(1,2,473,244); hull.moveTo(1599,618,2.29,'in'); sail.moveTo(1733,287,2.29,'in');
      spray(676,761,-1); s('harp'); w(2.36);
    });
    shot(932,385,1.31); m.face('joy').arms('cheer').nod().voice('yay'); f.turn(-1).cheer(1.27); w(1.51);

    // Test the hull on the tiles. One bubble makes an unrideable unicycle.
    E.mark('Two little pontoons'); score('teeter');
    m.face('determined').arms('point').walkTo(649,.86); f.face('happy').moveTo(1309,665,.91); w(1.04);
    m.tw({armR:135,lean:.14},.75); p.moveTo(932,466,.76); s('stretch',.5); w(.84);
    shot(1028,476,1.55); f.look(0,.5); sneeze(f,2);
    function pontoon(box,d,pop=false){
      const q=T.bubble(0,0,107).attach(box,'base',{dx:131*d,dy:184,scale:false});
      if(pop) q.pop(.357,.43);
      return q;
    }
    const right=pontoon(p,1,true); w(.69);
    m.tw({armR:61,lean:0},.5).face('smug'); p.tw({x:970,y:537,rot:-33},.64,'back'); s('creak'); w(.73);
    f.face('oh').arms('out').voice('huh'); m.face('gulp').look(p); right.osc('sx',.11,2,1.06); w(1.16);
    p.tw({rot:16,y:431},.65,'back'); m.tw({armR:137,lean:.14},.46).face('determined'); s('boing');
    dolly(941,377,1.23,.68); w(.77);
    p.tw({x:922,y:466,rot:0},.64); f.face('grin').arms('point').voice('aha'); w(.84);
    f.layer(1760); fly(f,626,647,1.66,179); m.walkTo(352,1.37); w(1.75);
    f.turn(1); m.turn(1).face('oh'); shot(772,453,1.51);
    f.tw({puff:.87},.58).face('gulp'); s('stretch',.36); w(.69);
    f.face('ouch').voice('hic').tw({puff:0},.12); spray(681,531,1,6,227,78);
    const left=pontoon(p,-1,true); w(.58);
    p.moveTo(959,468,.54); p.osc('rot',10,1.27,1.83,{decay:1}); s('wobble'); f.face('oh').look(p);
    right.osc('sy',.14,1.26,1.83,{decay:1}); left.osc('sx',.14,1.26,1.83,{decay:1}); w(1.88);
    score('sprinkle'); shine(976,555); m.cheer(1.16); f.face('joy').arms('cheer').voice('yay'); w(1.38);
    // Try the low breeze. With the sail still folded, nothing happens.
    shot(976,342,1.21); score(null); m.face('smile').arms('point'); f.arms('out').face('grin');
    gust(1,2.01,496,112); p.moveTo(987,465,1.37); w(1.47);
    p.moveTo(957,466,.55); s('squeak',.44,.64); m.face('deadpan'); f.face('sus').arms('hips'); w(.96);
    glance(m,1.05); f.look(k).tw({tilt:14},.4); w(1.21);
    score('bake'); f.face('joy').voice('aha'); fly(f,761,304,1.35,32); f.arms('reach'); w(1.38);
    k.detach(); cord=lace(k,p); k.tw({x:1037,y:96,rot:11,sail:1,size:.65},1.25,'back');
    f.moveTo(847,224,1.16); dolly(969,292,1.18,1.13); s('inflate',.66,1.4); w(1.41);
    gust(1,2.45,128,467); p.moveTo(1428,471,1.69,'in'); k.moveTo(1580,124,1.69,'in');
    m.face('oh').arms('up'); f.face('oh').arms('out'); w(1.71);
    score('rush'); m.face('grin').voice('yay'); p.moveTo(2301,433,1.09,'lin'); k.moveTo(2420,95,1.09,'lin');
    fly(f,2190,424,1.28,7); m.runTo(2170,1.73,{skid:false}); w(1.72);

    // A low camera at water level. Let the bubbles deform at each crest.
    function waves(speed){
      const t0=E.t;
      E.custom((c,t)=>{
        const offset=(t-t0)*speed;
        rr(c,-700,812,3360,520,0,'#12acc5');
        for(let j=0;j<3;j++){
          const y=811+j*114;
          for(let i=-5;i<=14;i++){
            const x=226*i-offset%226+70*j;
            ell(c,x,y+12*Math.sin(i*.0+t*4+j),139,45,['#b0fbeb','#6ce4df','#39c8d7'][j]);
            line(c,[[x-61,y-8],[x-12,y-10]],cream,7);
            ell(c,x+13,y-10,7,4,cream);
          }
        }
      },{z:5});
    }
    function launchBoat(x,y){
      p=gift(x,y); k=bow(0,0,1).set({size:.74,rot:13}).attach(p,'top',{dx:104,dy:-121});
      cord=lace(k,p); return [pontoon(p,-1),pontoon(p,1)];
    }
    start('Across the bay','aloft','float',{tr:'whip'}); waves(385); E.scroll(467,0);
    const floats=launchBoat(507,292); f=fizz(43,404,'joy',1); m=miso(-484,'oh',1,702).arms('out',0);
    p.moveTo(1053,626,1.9,'in'); fly(f,537,533,1.96,73); s('slideDown',.41); w(1.92);
    for(const q of floats) q.squash(.34);
    p.osc('y',41,1.26,1.75,{decay:1}); E.fx('splash',[1089,792]); s('splash'); E.cam.shake(7,.32);
    f.face('star').voice('ooh'); hover(f,2.1); w(1.68);
    gust(1,2.4,262,487); p.moveTo(1368,613,2.29); p.osc('rot',5,.78,2.32); k.osc('rot',8,.75,2.31);
    f.turn(-1).face('oh').arms('point').voice('hey'); dolly(782,531,1.05,1.22); w(1.06);
    // The baker follows on a much larger bubble, running inside it.
    b=wrap(m,339,-10,.51); m.moveTo(361,721,1.68,'out'); m.set({gait:1}).tw({walk:6},2.4,'lin');
    s('scramble',.44); fly(f,875,405,1.27,39,{back:true}); w(1.74);
    shot(528,515,1.35); m.face('determined').tw({walk:15},2.56,'lin').voice('brr',{dur:.73});
    b.spinBy(2,2.57,'lin'); f.face('grin').turn(-1).wave(1.04); hover(f,2.6); w(1.38);
    m.tw({gait:0},.33).face('smug').wave(.68); s('skid'); w(.84);
    score('teeter'); m.spinBy(1,1.43,'in').face('shock').arms('out').voice('wah');
    f.face('gulp').arms('cover'); b.squash(.18); dolly(868,527,1.04,1.22); w(1.46);
    m.face('dizzy').osc('rot',12,2,1.5); f.snicker(1.14); p.osc('y',13,.68,1.53); w(1.54);
    // One tall roller, then the trough. A pontoon comes off at the crest.
    score('rush'); shot(1098,491,1.11,-4); E.scroll(816,.48); gust(1,2.89,271,439);
    p.tw({rot:-15,y:472,x:1265},1.44,'in'); k.osc('rot',11,1.09,1.67); s('slideUp');
    E.fx('splash',[1206,770],{s:1.45}); f.turn(1).face('scared').voice('eek'); w(1.46);
    p.tw({rot:17,y:639,x:1380},1.03,'in'); f.moveTo(799,651,.97); m.face('oh').look(p); w(1.04);
    for(const q of floats) q.squash(.35);
    E.fx('splash',[1453,792]); bump(1426,786); burst(floats[1]); p.tw({rot:26},.37);
    f.arms('reach').look(p); w(.73);
    shot(1249,579,1.37); f.face('determined').tw({puff:1},.53).voice('hmm'); s('stretch'); w(.64);
    f.tw({puff:0},.12).voice('hic'); spray(857,513,1,9,512,135);
    const spare=T.bubble(916,521,107).pop(.357,.24); spare.moveTo(1434,789,.96);
    p.tw({rot:0,y:623,x:1304},1); w(1.03);
    spare.attach(p,'base',{dx:131,dy:184}).squash(.21); s('pop',.39,1.68); shine(1480,690);
    f.face('joy').cheer(1); m.face('grin'); w(1.21);
    shot(977,507,1.04); p.osc('y',21,.67,1.91); m.moveTo(589,718,1.8).tw({walk:24,gait:1},1.85,'lin');
    fly(f,998,414,1.77,88); f.arms('point').voice('hey'); s('horn',.59); w(1.95);

    // A flagman and three round targets. Freeze the incoming parcel for
    // a split second on the two soap springs, then let it hop onto the pier.
    start('Coming in to dock','pier','teeter'); port(); a=crab(1167).set({happy:1,pinch:1});
    const signals=sides.map(d=>flag(0,0,d,d===1?mint:coral).attach(a,'feet',{dx:d*88,dy:-89,scale:false}).layer(975));
    shot(1164,665,1.68); a.hop(2,51,.48).sfx('tweet');
    for(let i=0;i<3;i++){
      signals.forEach((v,j)=>v.tw({rot:(j===0?-1:1)*(i===1?72:14)},.39,'back'));
      E.sfx('pizz',{midi:67+i*4}); w(.57);
    }
    a.moveTo(1544,G,1.31).tw({happy:0,lx:-1},.23); dolly(960,535,1.04,1.12); w(1.38);
    const brakes=launchBoat(-430,664);
    p.moveTo(844,666,1.81,'out2').osc('rot',5,1.21,1.84); gust(1,1.62,470,210); s('skid');
    signals.forEach((v,i)=>v.tw({rot:i?67:-67},.34)); w(1.86);
    score(null); p.tw({y:764,sy:.88},.51); brakes.forEach(v=>v.tw({sy:.48},.44));
    a.tw({sy:.77,ly:-1},.41); s('stretch'); w(.84);
    brakes.forEach(v=>burst(v)); p.tw({sy:1},.23); hop(p,1007,G,248,1.76);
    k.tw({size:1,sail:0,rot:0},1.27); k.detach().tw({x:951,y:431},1.32);
    s('boing'); a.tw({sy:1},.33).hop(1,72,.84); w(1.32);
    k.moveTo(951,649,.44,'in'); w(.45);
    cord.t1=E.t; tie(k,p).squash(.13); p.squash(.25); bump(1000,G); a.tw({happy:1},.26); w(.67);
    score('sprinkle'); shot(1254,676,1.56); a.hop(2,46,.42).sfx('tweet');
    signals.forEach((v,i)=>{v.detach(); hop(v,1840+i*146,G,100,1.14,360); v.tw({rot:90},1.13);}); w(1.28);
    a.moveTo(1322,G,1.1).tw({pinch:0},.35); p.fx('sparkle',{r:195,dur:1.3}); w(1.28);
    // Friends arrive, one by wing, one by wheel.
    score('bake'); shot(907,547,1.12); m=miso(-427,'dizzy',1,742); b=wrap(m,326,-8,.24);
    m.moveTo(477,747,1.64,'out').spinBy(1,1.64); f=fizz(-174,260,'joy',1);
    fly(f,1364,467,1.88,76); s('roll'); a.tw({ly:-1},.27); w(1.81);
    burst(b); m.fallTo(G,.36,{sfx:'pat',shake:6}); f.turn(-1).wave(.79); w(.79);
    m.face('happy').arms('point').voice('tada'); a.tw({pinch:1,happy:1}).hop(2,53,.41);
    f.face('grin').arms('cheer'); hover(f,1.34); w(1.42);

    // The label matches. A tug at the heart opens the entire box.
    start('The birthday fleet','pier','together',{time:'sunset',tr:'iris',trDur:.72});
    m=miso(397,'smile'); f=fizz(1512,564,'happy'); a=crab(1320).set({happy:1});
    p=gift(960,G); k=tie(bow(0,0),p);
    shot(1035,670,1.55); m.wave(.78); f.wave(.83); hover(f,4);
    a.moveTo(1241,G,.93).tw({ly:0},.39); w(1.11);
    shot(1098,743,2.71); a.tw({lx:-1,ly:.32},.33); shine(1024,749); w(1.05);
    a.tw({lx:0,ly:0,happy:1,pinch:1},.29).sfx('tweet').hop(1,36,.51); w(.97);
    shot(1024,580,1.46); a.tw({ly:-1},.29).hop(1,42,.45); k.osc('rot',11,2,1.06);
    m.face('oh').look(k); f.face('star').look(k); w(1.08);
    score(null); a.layer(1320).arcTo(1060,624,97,1.08,{dust:false,sfx:'pat'}); w(1.17);
    a.tw({pinch:0,lx:-1},.3); k.tw({rot:-22},.46); s('creak'); w(.7);
    a.tw({pinch:1,rot:12},.34); k.tw({rot:12,sx:1.4},.58); E.sfx('drumroll',{dur:1.42});
    p.jitter(4,1.34); m.face('gulp').arms('cover'); f.face('gulp').arms('cover'); w(1.43);
    shot(959,526,1.07); score('sprinkle'); s('magic'); E.fx('confetti',[960,563],{n:62,dur:2.28});
    E.fx('poof',[960,700],{s:1.85,col:cream});
    k.detach().tw({sx:1,rot:0},.45); hop(k,1694,G,252,1.87,720);
    p.tw({sy:.02,alpha:0},.55); a.tw({rot:0},.35); hop(a,1132,G,241,1.89,360);
    const dishes=plates(), cakes=[];
    for(const i of [0,1,2]){
      const x=600+360*i, cake=E.prop('spongeBoat',960,684,{i,layer:920,size:.21});
      dishes[i].pop(1,.56); cakes.push(cake); cake.tw({size:1},.81);
      hop(cake,x,826,226+113*(i===1),1.48+.22*i,360);
      later(1.48+.22*i,()=>{cake.squash(.15); E.sfx('pizz',{midi:72+i*4});});
    }
    m.face('joy').arms('cheer'); f.face('love').arms('out').voice('ooh'); w(2.08);
    score('together'); m.face('happy').look(cakes[0]); f.moveTo(1551,793,1.38).face('star').look(cakes[2]);
    a.tw({happy:1,lx:-1,pinch:0,ly:-1},.41).sfx('tweet'); w(1.53);
    shot(981,701,1.88); dolly(941,684,2.02,1.74);
    for(const [i,cake] of cakes.entries()){
      shine(628+360*i,680); cake.hop(1,29,.43); w(.72);
    }
    shot(1046,712,2.33); a.tw({pinch:1,sy:1.15},.63); s('inflate',.52,1.32); w(.92);
    a.tw({sy:.84,rot:-13},.27).sfx('pfft'); cakes[1].tw({lit:0},.12);
    E.fx('steam',[907,642],{s:.34,dur:.79}); w(.76);
    a.tw({sy:1,rot:0},.45,'back').hop(2,46,.47); E.fx('hearts',a,{anchor:'top',n:7}); s('tada'); w(1.23);
    shot(962,616,1.25); m.cheer(1.38); f.cheer(1.29); w(1.57);
    // The crab sends the little ships back to their owners.
    a.tw({lx:-1,pinch:1},.27).sfx('click'); m.arms('point').face('love').voice('aww');
    hop(cakes[0],587,705,116,1.2); f.face('happy').arms('point'); w(1.23);
    cakes[0].attach(m,'handR',{dy:37,dx:34}).layer(780); a.tw({lx:1},.22).sfx('click');
    hop(cakes[2],1410,730,109,1.02); w(1.06);
    cakes[2].attach(f,'handR',{dx:35,dy:41,flip:false}).layer(790); f.face('love').voice('aww');
    a.tw({lx:-1,pinch:0},.38); w(.98);
    score('bake'); m.face('yum').look(cakes[0]); f.face('yum').look(cakes[2]);
    m.tw({armR:107},.46); f.tw({armR:111},.42); a.hop(1,26,.46); w(.72);
    m.eat(cakes[0]); s('munch',.55); w(.69); f.eat(cakes[2]); s('munch',.51,1.23); w(.78);
    shot(1057,723,2.05); a.tw({pinch:1},.26); hop(cakes[1],1132,810,87,.91); cakes[1].tw({size:.04},.91,'in'); w(.93);
    cakes[1].hide(); a.squash(.28).sfx('munch').tw({happy:1,lx:0},.27);
    E.fx('hearts',a,{anchor:'top',n:5,s:.68}); w(1.37);

    // The bow picks a new birthday head. A tiny pair of bubble skates
    // turns the sailor himself into the return delivery.
    E.mark('One more delivery'); score(null); shot(1455,709,1.66);
    f.face('smug').arms('hips').voice('hum',{dur:.81}); k.jitter(4,.75); s('squeak'); w(.91);
    gust(-1,2.07,456,383); k.tw({x:1591,y:484,rot:-14},1.06,'out'); f.turn(1).face('oh').look(0,-1); w(1.16);
    f.tw({sy:.53},.19).face('gulp').arms('cover'); k.tw({x:1133,y:697,rot:0},1.04); s('swish');
    dolly(1186,619,1.66,.99); a.tw({ly:-1,happy:0},.23); w(1.06);
    k.attach(a,'top',{dy:31,scale:false}); a.squash(.19).sfx('bonk'); f.tw({sy:1},.39,'back').turn(-1); w(.76);
    shot(1141,670,2.06); a.tw({lx:0,ly:-1,pinch:1},.32).sfx('tweet'); f.face('grin').arms('out'); w(.93);
    k.detach().tw({x:1057,y:396,sail:1,size:.62,rot:-13},1.25,'back');
    E.rope([k,'knot'],[a,'top'],{w:10,color:coral,z:483}); s('inflate'); dolly(1082,553,1.36,1.15); w(1.28);
    a.moveTo(1106,783,.83); a.osc('rot',8,2,.88); f.face('oh').tw({puff:.91},.51).voice('huh'); w(.92);
    f.voice('hic').tw({puff:0},.1).face('ouch'); spray(1441,679,-1,8,363,84);
    for(const d of sides){
      T.bubble(0,0,53).attach(a,'feet',{dx:d*51,dy:58,scale:false}).pop(.178,.27); w(.31);
    }
    score('sprinkle'); a.tw({happy:1,lx:-1,pinch:1},.23); f.laugh(1.31); m.face('oh').arms('out');
    a.moveTo(763,779,1.66).osc('y',23,1.06,1.68); k.moveTo(577,426,1.64);
    dolly(779,563,1.33,1.52); gust(-1,1.71,370,349); w(1.72);
    m.look(a); glance(m,1.04); a.tw({lx:0,ly:0},.3).sfx('tweet'); k.osc('rot',9,.9,3.2); w(1.21);
    m.laugh(1.18); a.hop(2,29,.48); E.fx('hearts',a,{anchor:'head',n:5,s:.62}); w(1.24);
    a.tw({pinch:1},.19).sfx('click'); E.end(a,{r:212,hold:1.04});
  }
};
