// Miso & Fizz • 08. A shadow theatre on the pier, then the real night sky.
module.exports = {
  title: 'A Bite of the Moon',
  description: 'Miso cuts a crescent cookie and a bite disappears from the moon! A tiny sailor, a very leaky scoop and a pair of dragon hiccups turn the mystery into a moonlight concert on the pier at Croissant Cove.',
  tags: 'Miso and Fizz, A Bite of the Moon, crescent cookie, moonlight, shadow puppets, reflections, bubbles, red panda, bubble dragon, seaside cartoon, wordless animation, funny cartoons for kids, Tiny Wiggle TV',
  chapters: ['The missing bite', 'A cookie with powers', 'Behind the stars', 'Shadow supper',
    'A moon in the pool', 'The leaky scoop', 'A bowl of sky', 'One little hiccup',
    'Catch a moonbeam', 'The moonlight concert', 'A seat in the sky', 'One last bite'],
  thumb: {t:6.9,text:'MOON BITE!',pos:'top',size:99,colors:['#ffe473','#fa5776']},
  build(E,T) {
    const {K,miso,fizz,shot,dolly,fly,hover,glance,sneeze,burst,soap,GY:G,hash,TAU}=T;
    const {ell,rr,line,poly,paint,twinkle,glow,star}=K;
    const w=d=>E.wait(d), after=(d,fn)=>E.at(d,fn), music=(name,vol=.92)=>E.music(name,{vol});
    const snd=(name,gain=.65,pitch=1)=>E.sfx(name,{gain,pitch});
    const pluck=(midi,x=960)=>E.sfx('pizz',{midi,at:x,gain:.75});
    const shine=(x,y,r=94)=>{E.fx('sparkle',[x,y],{n:9,r,dur:1.1});snd('ting',.49);};
    const ink='#43233f',gold='#ffbf51',butter='#fff6ac',cream='#fffbed',night='#252052';
    const {sin,cos,PI}=Math;
    const seq=(a,x,y,d,h=50,spin=0)=>a.arcTo(x,y,h,d,{spin,land:false});
    const blink=a=>{a.tw({eo:0},.085).sfx('blink',{gain:.46});after(.1,()=>a.tw({eo:1},.12));};
    const crab=(x,y=G)=>E.prop('crab',x,y,{layer:710});
    const pinch=(a,n=1)=>{for(let i=0;i<n;i++) after(.33*i,()=>{
      a.keys('pinch',[[.09,1,'back'],[.29,.1]]).sfx('click',{pitch:1+.16*i,gain:.64});
    });};
    const hit=(x,y)=>{E.fx('impact',[x,y],{s:.63});E.cam.shake(9,.2);snd('boing');};
    // A music-box answer to the show's two-bar call, played on the water and in the sky.
    E.defTune('moonbox',{bpm:90,ch:'C Am F G7 C Am F.G7 C',
      parts:[{inst:'musicbox',vol:.44,gate:1,pan:.14,mel:`
        E5:2 G5:1 A5:1 D6:2 C6:2 | E5:3 C5:1 A4:2 R:2 | A4:2 C5:2 F5:2 E5:2 | D5:4 R:2 G4:2 |
        E5:2 G5:1 A5:1 D6:2 C6:2 | A5:2 E5:2 C5:2 A4:2 | F5:3 E5:1 D5:2 B4:2 | C5:6 R:2`},
      {inst:'clar',vol:.2,pan:-.18,gate:.85,mel:`
        R:4 G4:2 E4:2 | R:4 C4:2 E4:2 | F4:4 A4:4 | G4:6 R:2 |
        C4:4 E4:4 | R:4 E4:4 | A4:4 G4:4 | E4:2 G4:2 C4:4`} ]});

    // The moon and the shortbread share two intersecting arcs. The cut-out
    // lens is the *other* arc, so the two crumbs fit back together exactly.
    function phase(c,r,cut,plug=false) {
      c.beginPath();
      if(cut<.001){c.arc(0,0,r,0,TAU);return;}
      const a=Math.acos(1-.66*cut), x=2*r*cos(a);
      c.arc(0,0,r,a,TAU-a,plug);
      c.arc(x,0,r,PI+a,PI-a,!plug);
      c.closePath();
    }
    function light(c,r,cut=1,halo=1){
      if(halo) glow(c,-r*.26,0,2*r,'#ffe485',.32*halo);
      phase(c,r,cut);paint(c,'#ffda70',cream,r*.036);
      c.save();c.clip();
      ell(c,0,-r*.086,r*.97,r*.97,butter);
      for(const [x,y,s] of [[-.66,.28,.14],[-.47,.49,.073],[-.7,-.39,.095],[.08,-.7,.11],[.49,.28,.16]]){
        ell(c,x*r,y*r,s*r,s*r,'#ffdc80');ell(c,x*r,(y+.037)*r,s*r*.92,s*r*.88,'#ffe99b');
      }
      c.restore();
    }
    const point={shadow:false,stretch:false,anchors:()=>({center:[0,0],face:[0,0],head:[0,0]})};
    E.defProp('biscuit',{...point,w:220,h:220,params:{cut:1,glint:0},draw(c,P){
      const plug=P.opts.plug;
      if(plug)c.translate(-37,0);
      if(P.glint)glow(c,0,0,196,'#fff4b4',P.glint*.6);
      for(const y of [10,0]){
        c.save();c.translate(0,y);phase(c,108,P.cut,plug);
        paint(c,y?'#ba542e':'#ffa13f',ink,7);c.restore();
      }
      phase(c,108,P.cut,plug);c.clip();
      ell(c,0,-6,101,99,'#ffce60');
      for(let i=0;i<34;i++){
        const a=i*2.4,r=15+77*Math.sqrt(i/34),x=cos(a)*r,y=sin(a)*r;
        if(i%4===1){star(c,x,y,11,cream,'#e69033',2,5,.57,a);continue;}
        ell(c,x,y,5,5,'#f69339');ell(c,x,y+2,4,4,i%3?'#a64838':'#fd7281');
      }
      if(P.glint){c.globalAlpha*=P.glint;ell(c,0,0,115,115,butter);}
    }});
    E.defProp('luna',{...point,w:300,h:300,params:{cut:1,wink:0,awake:0},draw(c,P){
      light(c,150,P.cut);
      if(P.awake>0){
        c.globalAlpha*=P.awake;
        for(const d of [-1,1]){
          const x=d*49;
          ell(c,x*1.6,19,17,10,'#ff9c7e');
          if(d===1&&P.wink>.48)line(c,[[34,0],[49,-9],[65,0]],ink,9);
          else {ell(c,x,-8,12,20,ink);ell(c,x-3,-16,4,6,cream);}
        }
        c.beginPath();c.arc(0,4,38,.24*PI,.76*PI);paint(c,null,ink,8);
      }
    }});
    // The light travels with its soap film. It rotates independently of the rim.
    E.defProp('pearl',{...point,w:300,h:300,layer:1500,params:{lit:0,angle:0},draw(c,P){
      const k=1+.018*sin(P.t*4+P.seed);
      c.scale(k,1/k);
      if(P.lit>.01){
        c.save();c.rotate(P.angle*PI/180);c.globalAlpha*=P.lit;
        light(c,104,1,1.8);c.restore();
      }
      soap(c,150,P.t);
    }});
    const pearl=(x,y,r=100,lit=0)=>E.prop('pearl',x,y,{size:r/150,lit});
    const cookie=(x,y,cut=1,size=1,plug=false)=>E.prop('biscuit',x,y,{size,cut,plug,layer:1030});
    const luna=(x=960,y=292,size=1,cut=1)=>E.prop('luna',x,y,{cut,size,layer:-1500});
    const hold=(a,p,dx=25,dy=-14)=>p.attach(a,'handR',{dx,dy,flip:false,rot:false,scale:false});
    E.defProp('hoop',{...point,w:230,h:230,draw(c,P){
      ell(c,0,0,109,109,null,ink,17);ell(c,0,0,109,109,null,'#dbfeff',9);
      if(!P.opts.mesh)return;
      c.save();c.beginPath();c.arc(0,0,104,0,TAU);c.clip();
      ell(c,0,0,108,108,'#98eaff48');
      for(let j=-9;j<10;j++)for(const s of [-1,1])
        line(c,[[j*24-110,-110*s],[j*24+110,110*s]],'#ade7f4',3);
      c.restore();
      rr(c,-288,-15,182,30,14,'#ec7161',ink,6);ell(c,-263,0,7,7,cream);
    }});
    E.defProp('pan',{...point,w:225,h:225,draw(c){
      rr(c,-19,70,38,219,18,'#e76856',ink,7);
      ell(c,0,0,112,112,'#ce7e45',ink,8);ell(c,0,-4,104,103,'#ffce79');
      ell(c,0,-4,90,90,'#c86f4d',ink,5);ell(c,0,2,86,84,'#e99a58');
      star(c,0,0,58,'#ffce78','#c26948',6,5,.53,.15);
      ell(c,0,262,9,9,cream,ink,4);
    }});
    E.defProp('projector',{w:315,h:420,draw(c){
      rr(c,-159,-38,310,39,18,'#dd7963',ink,7);
      rr(c,-40,-266,80,231,21,'#40c7bf',ink,7);
      rr(c,-138,-384,232,212,55,'#26869f',ink,9);
      rr(c,-119,-359,190,142,37,'#53e3cd');
      star(c,-32,-289,55,cream,ink,6);
      poly(c,[[72,-344],[167,-389],[167,-172],[72,-214]],gold,ink,7);
      ell(c,162,-281,28,110,cream,ink,8);glow(c,173,-281,146,butter,.73);
    }});

    // Painted sets. On the front of the sail the stitched stars look like
    // a night sky; only at the wider angle can we see the footlights and hem.
    function boards(c,y){
      for(let i=0;i<8;i++){
        const h=y+74*i;
        rr(c,-800,h,3600,74,6,i%2?'#97586b':'#ac6671',night,5);
        line(c,[[-800,h+7],[2800,h+7]],'#d9887e',5);
        for(let j=0;j<6;j++){
          const x=j*630-630+(i%2)*315;
          line(c,[[x,h],[x+8,h+73]],night,5);
          ell(c,x+22,h+28,6,6,night);ell(c,x-19,h+51,6,6,night);
          ell(c,x+321,h+39,67,6,'#7c475e55');
        }
      }
    }
    function stars(c,t){
      for(let i=0;i<103;i++){
        const x=hash(i+6)*3000-510,y=hash(i+97)*1010-355;
        if(i%5)ell(c,x,y,3,3,'#fffdceaf');
        else twinkle(c,x,y,10+6*sin(i+2*t),cream,.24);
      }
    }
    function harbour(c,t){
      for(let i=-6;i<25;i++){
        const x=i*115,y=505-112*hash(i+19);
        rr(c,x,y,124,193,6,'#353472',night,5);
        poly(c,[[x-6,y],[x+62,y-47],[x+130,y]],'#573d83',night,5);
        for(let j=0;j<3;j++)rr(c,x+15+j*35,y+24,18,34,8,j!==1?'#ffb376':'#af81bc');
      }
      for(const x of [80,1740]){
        poly(c,[[x-62,561],[x-33,283],[x+33,283],[x+59,561]],'#adafdb',night,6);
        poly(c,[[x-54,466],[x-46,397],[x+42,350],[x+50,419]],'#ee7489',night,5);
        rr(c,x-49,223,98,72,11,butter,night,7);
        poly(c,[[x-66,224],[x,171],[x+67,224]],'#ff7981',night,7);glow(c,x,254,137,gold,.59);
      }
      c.fillStyle='#1d6497';c.fillRect(-800,553,3600,1000);
      for(let i=0;i<100;i++){
        const x=hash(i+64)*2900-520+14*sin(2*t+i),y=562+hash(i+20)*224;
        ell(c,x,y,12+39*hash(i+36),3,i%4?'#66cae7':'#fff6ac');
      }
    }
    E.defPlace('nightPier',{sky(c,t,o){
      const g=c.createLinearGradient(0,0,0,735);
      g.addColorStop(0,'#181948');g.addColorStop(.56,o.sail?'#343579':'#7453ad');g.addColorStop(1,'#fb88aa');
      c.fillStyle=g;c.fillRect(0,0,1920,1080);
    },live(c,t,o){
      if(o.sail){
        rr(c,79,-412,1764,1130,24,'#30316f',night,10);
        for(const x of [104,1816])for(let y=-180;y<680;y+=43)rr(c,x,y,6,23,3,'#9b8acc');
        for(const d of [-1,1]) {
          c.save();c.translate(960,0);c.scale(d,1);
          for(let i=0;i<8;i++)ell(c,993+94*i,88,184,672,i%2?'#962f70':'#cd4071',night,7,.13);
          rr(c,803,465,432,48,18,gold,night,7);c.restore();
        }
        for(let i=0;i<18;i++)ell(c,171+i*93,710,15,15,butter,'#925075',5);
      } else harbour(c,t);
      stars(c,t);
      boards(c,733);
    }});
    const pier=(o={})=>E.scene('nightPier',o);
    const stage=()=>pier({sail:true});
    // The tidal pool is set into a low step of the pier. A moving ripple
    // separates the reflected crescent into ribbons and joins it again.
    E.defPlace('lowTide',{live(c,t){
      c.fillStyle='#3b3c80';c.fillRect(-800,-500,3600,2000);stars(c,t);
      boards(c,348);
      ell(c,1100,804,588,220,'#733f62',night,10);
      ell(c,1100,794,565,207,'#74dddb',night,6);
      ell(c,1100,794,546,192,'#164d83');
      for(let j=0;j<48;j++){
        const a=j*2.4,q=Math.sqrt((j+1)/48);
        ell(c,1100+490*q*cos(a)+9*sin(j+t),794+174*q*sin(a),25,3,j%3?'#75ccf3':'#ffdbc5');
      }
      for(const x of [140,1810]){
        rr(c,x-80,163,160,371,26,'#9f586b',night,8);
        for(let i=0;i<3;i++)rr(c,x-96,222+i*34,192,38,16,'#ffbd88',night,5);
        ell(c,x,171,80,25,'#efa082',night,6);
      }
    }});
    E.defProp('ripple',{...point,w:270,h:195,layer:-740,params:{wave:0},draw(c,P){
      c.scale(1,-.72);glow(c,-30,0,216,'#ffe697',.48);
      for(let j=-5;j<=5;j++){
        c.save();c.translate((3+47*P.wave)*sin(P.t*7+j*1.7),0);
        c.beginPath();c.rect(-180,25*j-12,360,24-9*P.wave);c.clip();
        light(c,127,1,0);c.restore();
      }
    }});
    const ripple=(q,x,y)=>{
      q.keys('wave',[[.13,1,'out'],[1.53,0]]);snd('drip',.67);
      const start=E.t;
      E.custom((c,t)=>{for(let i=0;i<3;i++){
        const p=(t-start-i*.11)/1.1;if(p<0||p>1)continue;
        c.globalAlpha=1-p;ell(c,x,y,p*182,p*47,null,'#c9fcff',7);
      }},{dur:1.5,z:1620});
    };
    function pool(tr='cut'){
      E.scene('lowTide',{tr});
      return E.prop('ripple',1070,780);
    }
    const drop=(x,y,X,Y,d=.64)=>{const v=E.prop({ ...point,draw(c){
      ell(c,0,0,12,18,'#77deff','#286fba',3);ell(c,-3,-4,4,6,cream);
    }},x,y,{layer:1900});seq(v,X,Y,d,37);after(d,()=>{v.hide();snd('drip',.39,1.13);});};
    let m,f,p,q,b,a,r,h;

    // OPEN: the hoop comes down. A round plug of shortbread flips into
    // Fizz's mouth; just then the puppeteer raises his frying pan.
    E.mark('The missing bite');stage();music('bake');
    m=miso(514,'determined');f=fizz(1405,679,'yum');q=luna(960,258,1.14,0);
    E.prop('stand',960);p=cookie(941,502,0);
    h=E.prop('hoop',728,485,{layer:1220});m.arms([29,115],0).look(h);
    shot(911,498,2.23,-4);
    h.moveTo(1014,502,.68,'back').sfx('swish');m.tw({lean:.25,armR:93},.64);w(.76);
    m.face('smug').nod();h.jitter(3,.45);snd('creak',.52);w(.58);
    h.squash(.12);p.set({cut:1});a=cookie(978,502,1,1,true);snd('snap');w(.23);
    dolly(1003,476,1.37,.8);h.moveTo(681,677,.55).tw({size:.71},.55);
    m.tw({lean:0,armR:62},.51).face('grin');f.arms('reach').look(a);
    seq(a,1256,493,176,1.08,360);snd('whistleUp',.52);w(1.09);
    f.eat(a);f.sfx('chomp');music(null);w(.26);
    q.tw({cut:1},.26,'out');snd('zip');q.squash(.08);f.tw({puff:1},.2);w(.53);
    f.look(1,-1).face('oh').look(q);m.face('happy').arms('hips').voice('hum');h.hide();w(.58);
    shot(1011,337,1.89);shine(986,98);f.voice('huh');w(1.08);
    dolly(969,391,1.5,.58);m.look(q).tw({tilt:-14},.33);
    f.tw({puff:0},.22).face('gulp').voice('gulp');w(.81);
    m.take('shock',{h:27,mark:false});f.face('shock').arms('cover').jitter(4,.76);
    music('deflate');w(1.17);
    shot(563,544,2.45);glance(m,1.18);w(1.4);
    E.scene('title',{title:E.meta.title});music('theme');snd('pop');after(.55,()=>snd('ting'));w(3.33);

    E.mark('A cookie with powers');stage();music('tiptoe');
    m=miso(552,'sus');f=fizz(1392,628,'plead');q=luna(960,237,1.08);
    E.prop('stand',960);p=cookie(955,502);
    shot(966,470,1.4);m.look(p).arms('think');hover(f,3.3,11);
    f.look(m).shakeHead().voice('whimper');w(1.13);
    m.look(q).voice('hmm').tw({tilt:-16},.55);w(1.08);
    f.arms('point').face('oh').look(p);m.look(p).tw({tilt:8},.32);pluck(60);w(.87);
    shot(815,528,2.15);m.sneakTo(701,1.55);m.face('determined').look(p);w(1.62);
    m.arms([22,114],.48).tw({lean:.14},.4);w(.53);
    hold(m,p,59,-16);m.tw({lean:0,armR:76},.74);snd('pizz');w(.87);
    dolly(953,435,1.43,.7);f.face('sus').look(p);hover(f,4.2);w(.83);
    // Two tilts and a delayed third one: someone behind the sail is copying.
    for(const [rot,d,delay,note] of [[-55,.53,.24,64],[47,.37,.18,67],[-90,.51,1.16,72]]){
      p.tw({rot},d,'back');m.tw({tilt:rot*.19},d);f.look(p);pluck(note);
      w(delay);q.tw({rot},d,'back');f.look(q).tw({tilt:rot*.24},d);pluck(note+7);
      w(d+.53);
    }
    f.face('joy').voice('aha').arms('up');m.face('smug').look(f).nod();w(1.18);
    shot(850,399,1.65);music('teeter');
    m.tw({armR:56,sy:.86,tilt:17},.54);snd('windup');w(.57);
    m.tw({armR:142,sy:1,tilt:-11},.22,'back');w(.15);
    p.detach().tw({rot:630},1.51,'lin');seq(p,1218,546,328,1.51);
    q.tw({rot:630},1.51,'lin');f.face('oh').arms('reach').look(1,-1);
    dolly(1001,375,1.48,1.28);snd('whistleUp');w(1.51);
    hold(f,p,56,-18);f.squash(.17).voice('oof');q.squash(.19);snd('ding');w(.83);
    m.arms('hips').face('grin').look(q);f.face('scheme').look(p);w(.94);
    shot(1191,391,1.83);f.tw({tilt:0,armR:77},.46).voice('hmm');w(.66);
    // Edge on. The cookie comes back; the moon doesn't.
    p.tw({sx:.05},.48);q.tw({sx:.03},.58);snd('squeak');w(.81);
    music(null);p.tw({sx:1},.23,'back');q.hide();snd('pop');w(.79);
    f.look(1,-1).face('scared').look(1,-1).jitter(3,.65);w(.77);
    dolly(960,493,1.24,.59);m.doubleTake({h:35});w(1.44);
    f.arms('beg').face('sad').voice('whimper');m.arms('out').look(f).face('oh');w(1.04);
    // A telltale little claw peeks under the canvas.
    a=crab(1582,847);a.set({sy:.09,ly:-1}).tw({sy:1},.47,'back');
    shot(1550,726,2.45);a.sfx('spring');w(.66);pinch(a,2);w(.84);
    f.face('sus').turn(1).look(a);p.detach().moveTo(947,502,.76).tw({rot:720},.76);
    a.moveTo(2230,G,1.29,'in');music('rush');w(.49);
    shot(1082,551,1.2);m.face('determined').arms('point').voice('hey');
    fly(f,2240,517,1.27,64);m.runTo(2270,2);w(2.1);

    E.mark('Behind the stars');pier({tr:'whip'});music('tiptoe');
    // Reverse angle. A lantern, a cook's pan and the little showman.
    E.prop('projector',351);a=crab(887);a.set({lx:1,pinch:1});
    h=E.prop('pan',975,510,{layer:200});f=fizz(-200,368,'think',1);m=miso(-350,'sus');
    E.custom((c,t,S)=>{
      const [x,y]=S.anchor(h);
      poly(c,[[518,520],[1386,80],[1386,752],[518,634]],'#fff2a75c');
      rr(c,1339,6,440,779,36,night,ink,13);rr(c,1358,18,403,742,28,'#454484',gold,6);
      c.save();c.translate(1560,374);c.scale(.61,1);
      ell(c,0,0,259,259,butter,cream,6);c.clip();
      c.translate((x-873)*1.74,(y-510)*1.9);
      rr(c,-23,190,46,327,19,night);ell(c,0,0,260,260,night);c.restore();
    },{z:-1300});
    shot(1186,483,1.18);h.moveTo(873,510,.49);snd('click');w(.72);
    a.tw({x:990},1.07);h.moveTo(1080,510,1.07);snd('slideUp',.49);w(1.38);
    dolly(683,531,1.37,1.34);fly(f,565,378,1.22,16);m.sneakTo(173,2);
    f.look(h).voice('huh');w(1.37);f.arms('point').look(a);w(.83);
    a.tw({lx:-1,ly:-1},.13).shake(3,.56);pinch(a);w(.83);
    shot(1010,445,1.14);m.face('oh').look(h).voice('ooh');
    a.tw({x:1142},.77);h.moveTo(1232,507,.77);shine(1644,221);
    f.look(1,0).tw({tilt:-14},.43);w(1.14);
    // The crab shows them both phases and takes a bow.
    music('bake');shot(1340,441,1.56);
    for(const [x,d,note] of [[1050,1,64],[874,.56,60],[1225,.81,72]]){
      h.moveTo(x,510,d);a.moveTo(x-90,G,d);pluck(note,x);w(d+.38);
    }
    h.tw({rot:73,x:1406,y:611},.65,'back');a.tw({sy:.62,happy:1},.5);snd('tada',.44);w(.73);
    a.tw({sy:1},.32,'back');pinch(a,2);w(.77);
    shot(569,460,1.54);m.face('joy').laugh(1.21);f.face('grin').voice('aha');hover(f,2);w(1.45);
    m.look(1,-1).arms('think').face('scheme').emote('idea',1.22);snd('ding');w(1.45);
    f.turn(1).look(1,0).face('star');fly(f,1098,446,1.1,88);
    m.walkTo(687,1.5).voice('hum',{dur:1.4});dolly(980,520,1.16,1.2);w(1.6);

    E.mark('Shadow supper');stage();music('teeter');
    // The circle is a puppet screen. Shadows converge on the cookie from
    // opposite edges: first a beak, then two snapping claws, then a chef.
    const screen=luna(960,393,2.05,0);
    p=cookie(961,419,1,.87);p.set({rot:-25});p.osc('y',12,.73,7.8);
    const puppet=(kind,x,y,dir=1)=>E.prop({...point,params:{jaw:0},draw(c,P){
      const col='#302053';
      if(kind==='chef'){
        ell(c,0,36,139,114,col);
        for(const d of [-1,1]){
          ell(c,102*d,-35,53,50,col);ell(c,45*d,34,18,24,butter);ell(c,45*d,40,11,15,col);
          ell(c,64*d,-129,58,47,col);
        }
        rr(c,-83,-139,166,96,16,col);ell(c,0,-150,61,60,col);
        ell(c,0,92,40,7+37*P.jaw,butter);
      }else{
        line(c,[[-313,52],[-130,26],[-54,0]],col,58);
        for(const d of [-1,1]){
          c.save();c.rotate(d*P.jaw*.62);
          c.beginPath();c.moveTo(-69,0);c.quadraticCurveTo(16,d*138,133,d*3);
          c.quadraticCurveTo(80,d*25,-69,0);paint(c,col);c.restore();
        }
        ell(c,-51,0,47,47,col);
      }
    }},x,y,{dir,layer:600});
    const left=puppet('claw',350,405),right=puppet('claw',1570,388,-1),chef=puppet('chef',960,1002);
    shot(959,400,1.51);p.tw({rot:28},1.27);snd('harp',.46);w(1.49);
    for(const [who,x,x2,pitch] of [[left,775,1175,.83],[right,1360,872,1.19]]){
      who.tw({x,jaw:1},1.41,'out');snd('creak',.44,pitch);
      p.tw({rot:who===left?-28:28},.59);w(1.48);
      who.tw({jaw:0},.11);seq(p,x2,399,.64,92);snd('snap',.78,pitch);
      who.shake(8,.4);w(.82);
      who.moveTo(who===left?437:1483,415,.83);p.moveTo(960,427,1);
      pluck(who===left?62:67);w(1.08);
    }
    dolly(961,449,1.27,.71);left.tw({x:784,jaw:1},.92);right.tw({x:1136,jaw:1},.92);
    p.jitter(3,.96);snd('windup');w(.98);
    p.tw({y:221},.46,'out');left.tw({x:866,jaw:0},.27);right.tw({x:1054,jaw:0},.27);
    w(.28);hit(959,414);left.shake();right.shake();w(.83);
    left.tw({x:170},.74);right.tw({x:1740},.74);chef.tw({y:512,jaw:1},.95,'back');
    p.tw({rot:-90,y:364},.78,'in');snd('slideUp');w(.88);
    // The shortbread hooks onto the chef's nose like a moustache.
    p.tw({y:541},.44,'in');chef.tw({jaw:0},.45);music(null);w(.46);
    snd('pat');shot(960,448,1.76);p.osc('rot',13,4,1.26,{decay:1});w(1.24);
    chef.tw({jaw:1},.12);p.jitter(6,.98);snd('chatter');w(.91);
    chef.tw({y:1090},.89,'in');p.tw({y:970},.89,'in');screen.tw({sy:.05},.69);snd('slideDown');w(.99);
    // Everybody takes a curtain call. Fizz spots the *other* moon.
    pier({tr:'fade'});music('together');
    m=miso(584,'joy');f=fizz(1336,663,'grin');a=crab(967);q=luna(1074,209,1.12);
    shot(951,503,1.13);m.wave(1.34);a.set({happy:1}).hop(3,36,.45);f.cheer(1.19);w(1.52);
    m.tw({lean:.26,sy:.81},.67).arms('out');a.tw({sy:.57},.6);f.tw({tilt:32,y:741},.69);
    w(.89);m.tw({lean:0,sy:1},.56,'back');a.tw({sy:1},.47);f.tw({tilt:0,y:608},.59);
    f.face('oh').look(q).voice('ooh');w(1.13);
    dolly(1152,332,1.62,1.41);shine(1012,127);f.arms('point').face('star').look(q);w(1.88);
    f.look(1,1).face('sus').tw({tilt:22},.34);snd('drip');w(.91);
    fly(f,1044,1100,1.06,24);dolly(1040,716,1.37,.96);a.tw({ly:1});w(1.08);

    E.mark('A moon in the pool');q=pool();music('moonbox');
    m=miso(364,'happy');f=fizz(1492,466,'oh');a=crab(2027);
    shot(1069,771,2.77);shine(991,725);q.tw({wave:.5},.33).osc('wave',.19,.6,1.55);w(1.62);
    q.tw({wave:0},.91);dolly(1226,596,1.59,1.54);
    fly(f,1300,675,1.32,29);f.look(q).voice('huh');w(1.54);
    f.tw({tilt:23,lean:.18},.53).arms('point');hover(f,2.12,8);w(.85);
    // A curious nose, a drop, then a broken moon.
    const nose=f.anchor('mouth');drop(...nose,1072,748,.68);f.face('oh').look(q);w(.69);
    ripple(q,1072,750);q.tw({sx:1.28},.38);f.take('scared',{h:33,mark:false});w(.9);
    q.tw({sx:1},.63);f.face('plead').arms('beg').voice('whimper');w(1.12);
    shot(885,644,1.24);m.walkTo(606,1.43).face('think').look(q);
    f.tw({lean:0,tilt:0},.3).face('sad').look(m);w(1.52);
    m.arms('point').look(q).voice('hmm');dolly(773,641,1.62,.89);w(1.05);
    m.tw({lean:.28,armR:57},.75).face('sus');w(.79);
    m.think((c)=>{ell(c,0,36,87,35,'#47c8cd',ink,5);light(c,51,1);},2.29);snd('harp',.38);
    f.look(m).face('happy');w(2.47);
    m.arms('up').face('grin').tw({lean:0},.26).voice('aha');w(.84);
    m.runTo(-520,1.29);f.wave(.85);dolly(1250,637,1.61,1.26);w(1.38);
    f.tw({tilt:12},.42).face('smile').look(q);hover(f,1.24);
    q.osc('wave',.24,.7,1.46);snd('drip');w(1.48);

    E.mark('The leaky scoop');music('bake');
    shot(932,621,1.24);m.at(-201,G).turn(1).face('smug').arms('point',0);
    h=hold(m,E.prop('hoop',0,0,{mesh:true}),259,0);
    m.walkTo(595,2.6).voice('hum',{dur:2.38});f.face('star').arms('beg').look(h);w(2.7);
    shot(937,665,1.87);m.look(q).tw({armR:50,lean:.11},.94);h.tw({sy:.5},.94);
    f.tw({x:1460},.96);snd('creak',.39);w(1.02);
    h.detach().moveTo(1070,790,.66);m.tw({armR:31,lean:.29},.62);w(.63);
    ripple(q,1035,774);h.tw({sy:.78},.64);snd('splash',.52);w(1.19);
    // The wet mesh carries the image for a moment, then drains through it.
    q.hide();r=luna(1064,778,.57).layer(850);r.set({sy:.91});
    h.layer(930).moveTo(1015,525,1.58);r.moveTo(1015,525,1.58);
    m.tw({lean:0,armR:121},1.58);f.look(h);dolly(891,581,1.56,1.56);snd('slideUp',.5);w(1.64);
    m.face('grin').look(f).voice('tada');f.arms('up').face('joy');w(1.15);
    music(null);shot(1026,614,2.17);r.tw({sy:.14,y:601},1.03,'in');
    for(let j=0;j<6;j++)after(.19*j,()=>drop(978+j*13,589,1006+j*18,790,.59));
    w(1.05);r.tw({size:.06,y:780},.56,'in');w(.57);
    r.hide();q.show();ripple(q,1054,780);snd('pfft');w(1.06);
    dolly(792,564,1.59,.91);m.look(q).face('oh').look(1,1);w(1.08);glance(m,1.11);music('deflate');w(1.44);
    // Fizz proposes speed. The scoop flips the puddle straight up.
    shot(1043,616,1.38);f.face('determined').arms('point').voice('hey');m.face('sus').look(f);
    fly(f,1308,542,.89,52);w(1.18);
    f.osc('armR',41,2,1.3).look(h).voice('mumble',{dur:1.2});
    m.face('scheme').nod();w(1.43);music('rush');
    h.moveTo(1015,785,.41,'in');m.tw({armR:34,lean:.25},.39);w(.41);
    ripple(q,1026,781);h.moveTo(961,394,.44,'out');m.tw({armR:143,lean:0},.39);
    f.face('shock').look(1,-1);snd('splash');E.fx('splash',[1043,753]);w(.45);
    for(let j=0;j<11;j++)drop(928+j*8,363,372+39*j,701,.91+.063*j);
    h.tw({rot:-90,x:592,y:379},.72,'out');m.face('gulp').look(0,-1);
    dolly(615,513,1.92,.71);w(.75);
    h.tw({y:446},.21,'in');w(.22);hit(614,406);m.squash(.2).face('ouch');
    E.fx('splash',[571,493]);snd('splash');w(.86);
    m.face('deadpan').look(0,-1);h.osc('rot',8,3,1.25,{decay:1});f.laugh(1.52);
    dolly(929,557,1.38,1.1);w(1.57);

    E.mark('A bowl of sky');music('tiptoe');
    shot(1499,783,2.05);a.moveTo(1486,904,1.6);
    b=E.prop('bowl',2010,762,{size:.8,layer:400}).attach(a,'head',{dy:-38,rot:false});
    a.set({lx:-1});snd('roll',.36);w(1.71);
    a.hop(1,39,.51);pinch(a,2);w(.85);
    dolly(1086,610,1.24,1.25);f.face('think').look(a);m.face('oh').look(b);
    h.tw({x:181,y:948,rot:-355},1.11,'in');w(1.15);
    h.hide();m.nod().voice('aha');f.arms('reach').look(b);w(.91);
    a.tw({sy:.64},.37);w(.4);a.tw({sy:1},.36,'elastic');snd('spring');
    b.detach().layer(960);seq(b,1094,862,236,1.43,360);
    f.face('grin').look(1,1);m.arms('reach').face('determined');
    dolly(1076,747,1.85,1.34);w(1.47);
    E.fx('splash',[1069,819]);snd('splash');ripple(q,1041,798);w(.72);
    q.hide();r=luna(1090,749,.55).layer(863);r.set({sy:.65});
    b.osc('rot',7,.84,2.55);r.osc('x',11,.84,2.55);
    shine(1045,686);music('sprinkle');w(1.44);
    shot(1002,623,1.32);f.face('joy').cheer(1.12);a.set({happy:1});pinch(a,3);
    m.face('smug').arms('hips').voice('hum');w(1.34);
    // The reflection refuses to go with its container.
    music('teeter');m.arms('point');b.moveTo(808,709,1.87);r.moveTo(805,594,1.87);
    f.face('happy').look(r);dolly(849,642,1.6,1.65);w(1.91);
    m.look(1,1).face('joy');r.moveTo(1071,781,.82,'back');r.tw({size:.83,sy:.73},.82);
    snd('slideDown',.68,1.36);w(.84);
    r.hide();q.show();ripple(q,1075,784);m.doubleTake({h:33,mark:false});w(1.28);
    b.tw({x:1123,y:884},.92);m.tw({armR:46,lean:.29,x:719},.92);w(1);
    q.hide();r.at(1083,774).set({size:.52,sy:.61}).show();snd('ding');w(.69);
    shot(1021,663,1.49);m.face('determined').tw({armR:118,lean:0,x:568},1.09);
    b.moveTo(803,682,1.09);r.moveTo(815,568,1.09);w(1.12);
    m.face('sus').look(r);f.arms('cover').face('gulp').look(r);music(null);w(1.14);
    m.look(-1,0);r.moveTo(1068,780,.37,'out');snd('zip');w(.39);
    q.show();r.hide();m.look(q).voice('huh');f.snicker(1.34);w(1.44);
    // The crab points up. Reveal the source and its mirror image together.
    shot(1393,735,1.98);a.tw({ly:-1,pinch:1},.52);a.hop(2,41,.61);snd('click');w(1.4);
    f.look(0,-1).face('oh').look(0,-1);dolly(1293,425,1.43,.87);w(.97);
    E.cutaway('nightPier',{},()=>{
      const moon=luna(960,277,1.59);shot(960,279,1.84);music('moonbox');
      moon.fx('sparkle',{n:13,r:247,dur:2.1});snd('harp');dolly(960,312,1.34,2.23);w(2.36);
    });
    shot(979,592,1.28);m.arms('down').face('smile').look(1,-1);b.moveTo(360,891,.96);
    f.look(q).tw({tilt:18},.47).voice('aww');a.set({happy:1});w(1.42);
    m.look(q).nod();f.face('think').look(0,1).jitter(4,.85);snd('squeak',.47);w(1.09);

    E.mark('One little hiccup');shot(1273,411,2.55);music(null);
    f.tw({tilt:0},.23);sneeze(f,2);
    const [mx,my]=f.anchor('mouth');b=pearl(mx,my,16);
    b.tw({size:.68,x:980,y:571},1.27,'out');f.look(1,1);
    dolly(1093,573,1.69,1.18);w(1.35);
    b.osc('x',41,.56,2.5).tw({y:756},1.55,'in');f.face('oh').look(b).voice('ooh');
    m.face('sus').look(b);snd('bubble',.52);w(1.61);
    ripple(q,978,782);b.squash(.18);b.tw({lit:1,x:1054},.92);snd('magic',.65);w(1.13);
    music('moonbox');shot(1074,722,2.38);b.moveTo(1102,533,2.13,'io').osc('angle',21,.59,2.14);
    q.tw({wave:.32},1);dolly(1063,603,1.85,1.86);w(2.19);
    shine(1115,478);f.arms('up').face('star').look(b).voice('yay');b.osc('y',14,.74,1.7);w(1.57);
    shot(951,558,1.29);m.face('happy').arms('point').voice('hey');a.tw({pinch:1},.4);
    b.moveTo(805,557,1.81).tw({angle:-90},1.76);f.look(b);w(1.86);
    m.look(b).tw({armR:116,lean:.14},.51);dolly(723,532,2.17,.61);w(.81);
    // It makes a note when touched. His ears follow it.
    for(const [angle,note,head] of [[0,64,-11],[90,67,12],[-90,72,-8]]){
      m.tw({armR:127,tilt:head},.2);b.tw({angle},.55,'back').squash(.12);
      pluck(note,805);b.hop(1,38,.52);after(.21,()=>m.tw({armR:101},.25));w(.95);
    }
    m.face('joy').voice('aha');b.moveTo(1062,356,1.77).osc('x',29,.65,1.76);
    dolly(1017,507,1.29,1.43);f.face('scheme').nod();w(1.81);

    E.mark('Catch a moonbeam');music('float');
    f.moveTo(1434,659,1.14).face('determined').arms('out');
    b.tw({x:287,y:177},3.15);m.look(b).tw({lean:0},.27);w(1.21);
    shot(1273,599,1.78);sneeze(f,2);
    // A falling scale becomes a rising scale when each bubble kisses the water.
    const pearls=[];
    for(let i=0;i<5;i++){
      const [x,y]=f.anchor('mouth'),u=pearl(x,y,8),jx=876+94*i;
      pearls.push(u);seq(u,jx,767,80-i*15,1.26);u.grow(.39+.045*i,1.2,'out');
      pluck(76-i*2,x);w(.33);
      after(.93,()=>{
        u.tw({lit:1,angle:-90,x:531+i*222,y:419-91*sin(PI*i/4)},1.93,'out');
        u.osc('y',16,.52,3.8);pluck([60,64,67,72,76][i],jx);shine(jx,756,46);
      });
      if(i===2)dolly(967,525,1.18,2.03);
    }
    q.osc('wave',.65,.53,1.86);a.hop(3,32,.48);m.arms('out').face('star').look(1,-1);w(2.82);
    f.face('joy').wave(.88);m.face('happy').voice('ooh');w(1.18);
    // The smallest sailor wants a turn too. His reach is all of three inches.
    shot(1445,656,1.93);a.tw({lx:0,ly:-1,pinch:1},.39);f.moveTo(1639,641,1.37);w(.92);
    a.hop(1,108,.87);pearls[4].tw({y:456},.64);w(1.06);
    a.tw({sy:.53},.49);snd('stretch');w(.53);
    a.tw({sy:1},.31,'elastic').hop(1,229,1.21);after(.54,()=>{pinch(a);pearls[4].squash(.16);pluck(79,1433);});
    w(1.35);a.squash(.21);f.look(a).laugh(1.19);w(1.29);
    shot(965,512,1.18);music('teeter');m.look(a).arms('point').voice('aha');
    // Miso brings the row down to claw height. Crab scuttles a glissando.
    for(let i=0;i<5;i++) after((4-i)*.17,()=>pearls[i].moveTo(716+184*i,678,1.21));
    m.walkTo(355,1.19,{keepDir:true});f.moveTo(1710,461,1.06);w(2.05);
    a.tw({x:715,y:860},2.53,'lin');snd('roll',.34);
    for(let i=4;i>=0;i--)after((4-i)*.6,()=>{
      const u=pearls[i];u.tw({angle:270,y:319-i*24},1.55,'out');pinch(a);pluck(72-3*i,u.v('x'));
    });
    dolly(975,548,1.38,2.24);w(2.64);
    m.tw({tilt:-16},.54).look(1,-1);a.tw({happy:1,ly:-1},.34);w(1.41);
    for(const [i,u] of pearls.entries())u.tw({x:423+i*283,y:-327},2.46-i*.18,'in');
    f.voice('hey');fly(f,975,-287,2.06,29);m.wave(1.41);
    dolly(1001,314,1.14,1.8);snd('harp',.48);w(2.42);

    E.mark('The moonlight concert');pier({tr:'fade'});music('moonbox');
    q=luna(960,129,.67);m=miso(439,'grin');a=crab(962);f=fizz(1505,707,'happy');
    const notes=[];
    for(let i=0;i<5;i++){
      const x=530+i*219,u=pearl(x,1137,75+i*5,1);notes.push(u);
      after(.31*i,()=>{u.moveTo(x,299+85*sin(i*.79),1.93,'out').tw({angle:-90},1.9);pluck(60+i*3,x);});
    }
    shot(963,523,1.07);m.look(1,-1).arms('out');hover(f,3.6,9);
    f.look(1,-1);a.tw({ly:-1},.36);dolly(964,388,1.23,3.11);w(3.28);
    m.face('grin').voice('hum',{dur:1.7}).arms([32,135]);f.nod().face('joy');
    a.set({happy:1});pinch(a,2);w(1.89);
    // The series motif in call and response, conducted from the pier.
    music(null);shot(955,480,1.21);
    function play(i,who,beats){
      const u=notes[i],d=beats/3;
      u.squash(.17).tw({angle:u.v('angle')+90},d*.74,'back');
      u.osc('y',-42,.5/d,d);pluck([60,64,67,69,74][i],u.v('x'));
      E.fx('notes',u,{dur:.74,s:.61});
      who.tw({armR:154,tilt:-14+i*6},d*.37);after(d*.45,()=>who.tw({armR:74},d*.4));
      w(d);
    }
    m.face('determined');f.face('smile');m.look(1,-1);f.look(1,-1);
    play(1,m,2);play(2,m,1);play(3,m,1);play(4,m,2);play(0,m,2);
    shot(1091,388,1.41);f.face('grin').voice('hum',{dur:2.14});m.face('happy');
    play(4,f,1);play(3,f,1);play(2,f,2);play(0,f,2);play(1,f,2);
    shot(980,744,2.33);a.hop(1,51,.48);pinch(a,2);w(.94);
    // A claw snaps shut on the wrong beat. The tune turns into popcorn.
    notes[2].moveTo(969,641,.84,'bounce');a.tw({pinch:1},.82);snd('slideDown',.45);w(.91);
    burst(notes[2]);a.squash(.28).set({happy:0});music('rush');w(.58);
    dolly(985,492,1.16,.78);m.take('shock',{mark:false,h:31});f.face('scared').arms('cover');w(.98);
    // Left, right, cross and collide. The friends catch the last pair on the rebound.
    for(const [i,x,y,d] of [[0,1656,497,1.31],[4,242,468,1.3],[1,1100,631,1.54],[3,860,631,1.54]]){
      seq(notes[i],x,y,d,91);notes[i].tw({angle:540},d);snd('swish',.26,.87+i*.08);
    }
    m.tw({sy:.57},.44).face('gulp');f.moveTo(1453,798,.56);
    a.tw({sy:.49},.67);w(1.31);
    burst(notes[4]);burst(notes[0]);f.squash(.22);m.tw({sy:1},.47,'elastic');w(.25);
    hit(972,634);notes[1].moveTo(661,560,.63,'out');notes[3].moveTo(1274,553,.63,'out');
    m.arms('reach').look(1,0);f.arms('reach').moveTo(1446,674,.57);w(.68);
    notes[1].squash(.16);notes[3].squash(.16);snd('spring');a.tw({sy:1},.42,'elastic');w(.85);
    shot(965,568,1.43);m.face('think').look(f);f.face('scheme').look(m);a.tw({ly:-1},.38);w(1.12);
    m.nod();f.nod();music(null);w(.81);
    // Merge two halves into a single enormous floating hammock.
    notes[1].moveTo(950,579,1.38);notes[3].moveTo(983,579,1.38).tw({angle:720},1.35);
    m.tw({lean:.29},.77);f.moveTo(1346,692,.8);snd('stretch');w(1.42);
    notes[1].hide();notes[3].hide();b=pearl(967,574,98,1);b.set({angle:-90}).grow(1.61,1.29,'back');
    snd('inflate');dolly(947,511,1.22,1.07);m.face('star').tw({lean:0},.44);
    f.arms('up').face('joy').voice('yay');w(1.56);

    E.mark('A seat in the sky');music('float');
    shot(965,618,1.67);a.tw({happy:1,pinch:1},.51);
    a.tw({sy:.51},.48);snd('creak');w(.55);
    a.tw({sy:1},.34,'elastic');seq(a,967,676,193,1.36);snd('spring');w(1.38);
    a.layer(2200).squash(.16);b.squash(.13);pluck(60);a.attach(b,'center',{dy:64,scale:false,rot:false});
    a.set({happy:1});pinch(a,2);w(1.25);
    dolly(963,441,1.21,1.61);b.moveTo(859,352,2.27).osc('x',41,.51,2.27);
    m.look(1,-1).wave(1.25);f.look(b).voice('ooh');fly(f,1256,452,2,52);w(2.39);
    // The first moon rocks into the second, making two horns and a grin.
    b.tw({x:1096,y:304,rot:19},1.63);q.tw({x:1286,y:298},1.62);
    f.moveTo(1558,639,1.64);shot(1078,326,1.59);w(1.69);
    b.tw({rot:-18,x:834},1.8);q.tw({x:959,y:137},1.58);a.osc('rot',13,.73,1.84);
    snd('wobble',.5);w(1.88);
    a.tw({pinch:0,ly:1},.54);b.tw({rot:0},.65);dolly(820,459,1.31,1.13);
    m.face('oh').look(b).arms('point');w(1.26);
    // Fizz blows a constellation to light his way home.
    shot(1416,510,1.97);f.turn(-1).face('grin');sneeze(f,2);music('together');
    dolly(987,490,1.07,1.35);
    for(let i=0;i<12;i++){
      const x=218+i*138,y=228+206*sin(PI*i/11);
      after(.125*i,()=>{
        const u=pearl(1431,506,12);u.tw({x,y,size:.26+(i%3)*.047,lit:1,angle:-90},1.46,'out');
        after(1.46,()=>{u.osc('y',15,.42,9,{ph:i*.37});pluck(60+(i%5)*3,x);});
      });
    }
    b.layer(2420).moveTo(963,571,3.1);m.look(1,0).arms('out');f.face('joy');w(3.32);
    // A safe step off the bottom of the hammock, then a finale in the rigging.
    a.detach().layer(2500);seq(a,1200,G,92,1.32);snd('whistleUp',.51);w(1.34);
    a.squash(.18).set({happy:1});pinch(a,3);m.cheer(1.3);f.laugh(1.29);w(1.48);
    b.tw({x:962,y:182,size:.63,angle:0},2.46,'io');q.tw({size:.97,y:182,cut:0},2.47);
    m.tw({tilt:-16},.56).look(1,-1);f.face('star').look(1,-1);dolly(970,373,1.3,2.18);w(2.51);
    burst(b);shine(999,201,205);snd('harp',.55);w(1.55);

    E.mark('One last bite');pier({tr:'fade'});music('moonbox');
    q=luna(961,234,1.08,0);m=miso(561,'happy');f=fizz(1377,671,'smile');a=crab(973);
    p=hold(m,cookie(0,0,1,.84),49,-16);m.arms([29,103],0);
    shot(948,477,1.28);m.look(f).voice('hey').nod();f.arms('beg').look(p);hover(f,2.23);
    a.tw({ly:-1,happy:1},.53);w(1.25);
    // Three friends, three little crescents.
    m.tw({armR:128},.39);w(.43);
    const treat=cookie(...p.anchor(),1,.62),tiny=cookie(...p.anchor(),1,.39);
    seq(treat,1240,568,204,1.43,360);snd('swish');f.arms('reach').face('yum');
    after(.39,()=>seq(tiny,976,797,97,1.38,360));w(1.45);
    hold(f,treat,49,-12);snd('ding');w(.35);
    tiny.set({rot:-90});pinch(a);a.tw({happy:1},.23);w(.91);
    shot(999,676,2.13);tiny.tw({size:.04,y:810},.37,'in');snd('munch');w(.42);
    tiny.hide();a.squash(.15);a.hop(2,21,.41);w(1.08);
    shot(1275,529,2.03);f.eat(treat);f.tw({puff:1},.36);snd('chomp');w(.81);
    f.tw({puff:0},.26).face('joy').voice('hum',{dur:.87});w(1.08);
    shot(719,492,1.91);m.look(p).voice('hmm').face('sus');w(.9);
    m.look(1,-1);dolly(952,396,1.39,.94);w(1.17);
    m.look(p).face('yum').tw({tilt:8},.36);music(null);w(.77);
    m.eat(p);snd('munch');w(.32);
    // This time there is no sail. Someone really IS copying him.
    q.tw({cut:1},.18,'out');snd('chomp',.84,.65);q.squash(.16);
    f.face('shock').arms('cover').look(q);a.tw({happy:0,pinch:1},.24);w(.84);
    m.face('smug').look(f).voice('hum',{dur:.62});w(.78);
    m.tw({tilt:-14},.27).look(q);w(.62);m.take('shock',{h:25,mark:false});snd('sting',.55);w(1.15);
    shot(620,514,2.16);glance(m,1.21);w(1.47);
    shot(961,238,2.36);q.tw({cut:0},.76,'back');snd('rewind',.42);w(.87);
    q.tw({awake:1},.38);snd('pop');w(.73);
    q.tw({wink:1},.12);shine(1062,211,61);snd('kiss');w(.63);
    q.tw({wink:0},.17);w(.46);E.end(q,{r:302,hold:.77});
  }
};
