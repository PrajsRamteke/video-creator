// Miso & Fizz • 06. The same raspberry-and-honey twist, from lump to concert attire.
module.exports = {
  title: 'The Great Toffee Stretch',
  description: 'Miso wants to tie a perfect candy bow for a little sailor. But every pull plays a note, and two hiccups send the bakers dancing over Croissant Cove! Can Fizz and a tiny conductor turn that springy toffee into a present?',
  tags: 'Miso and Fizz, The Great Toffee Stretch, candy pull, toffee, bubble dragon, red panda, sailor crab, ballet, funny cartoon for kids, wordless animation, sharing, friendship, original 2D animation, Tiny Wiggle TV',
  chapters: [
    'A sticky fitting', 'A present for the sailor', 'Pull a little tune', 'Two hiccups',
    'Dancing in the clouds', 'The little conductor', 'A toffee tutu', 'One loop short',
    'The bubble ballet', 'A pinch in the middle', 'Dressed for the encore',
  ],
  thumb: {t:46,text:'TOFFEE STRETCH!',pos:'top',size:96,colors:['#ffdf3f','#ec346b']},
  build(E,T) {
    const {miso,fizz,shot,dolly,hover,fly,glance,sneeze,bubble,burst,spray,K,GY:G}=T;
    const {ell,rr,line,heart,star,smooth,paint}=K;
    const w=d=>E.wait(d), later=(d,fn)=>E.at(d,fn), music=(name,vol=1)=>E.music(name,{vol});
    const s=(name,gain=.67,pitch=1)=>E.sfx(name,{gain,pitch});
    const pluck=(midi,at)=>E.sfx('pizz',{midi,gain:.89,at});
    const glint=(x,y)=>{E.fx('twinkle',[x,y]); s('ting',.48);};
    const spring=(x,y)=>{E.fx('impact',[x,y],{s:.6}); E.cam.shake(9,.21); s('boing');};
    const ink='#502039',rose='#ff4775',gold='#ffbd39',cream='#fff8cb',red='#bc2658';

    // Four three-beat phrases across three bars. The claws give the downbeats.
    E.defTune('taffy',{
      bpm:120,ch:'C C C G7 G7 G7 F F F C C C',peak:.48,
      parts:[
        {inst:'pizz',vol:.46,pan:-.24,gate:.72,mel:`
          C3:2 E4:2 G4:2 C3:2 | E4:2 G4:2 C3:2 E4:2 | G4:2 C3:2 G4:2 E4:2 |
          G3:2 B4:2 D5:2 G3:2 | B4:2 D5:2 G3:2 F4:2 | D4:2 G3:2 B4:2 G4:2 |
          F3:2 A4:2 C5:2 F3:2 | A4:2 C5:2 F3:2 A4:2 | C5:2 F3:2 C5:2 A4:2 |
          C3:2 G4:2 E4:2 C3:2 | G4:2 E4:2 G3:2 B4:2 | D5:2 C3:2 E4:2 C4:2`},
        {inst:'violin',vol:.25,pan:.08,gate:.92,mel:`
          E5:3 G5:1 A5:2 G5:2 | E5:4 C5:2 D5:1 E5:1 | G5:2 D5:2 C5:2 R:2 |
          D5:3 F5:1 G5:2 B5:2 | A5:4 G5:2 D5:1 F5:1 | B5:2 A5:2 G5:2 R:2 |
          A5:3 C6:1 D6:2 C6:2 | A5:4 F5:2 G5:1 A5:1 | C6:2 G5:2 F5:2 R:2 |
          G5:3 E5:1 C5:2 E5:2 | G5:4 D5:2 B4:2 | D5:2 C5:4 R:2`},
        {inst:'glock',vol:.19,pan:.26,mel:'R:6 G5:2 | R:4 E6:2 R:2 | R:2 G5:2 E5:2 C5:2'},
      ],
    });

    // The candy compresses into a thick twist. Its pale stripe winds *along*
    // the curve rather than sliding across the world when the paws move.
    function twist(c,pts,r){
      c.save(); c.lineCap=c.lineJoin='round';
      const band=(p,col,lw)=>{smooth(c,p,false); paint(c,null,col,lw);};
      band(pts,ink,r*2+9); band(pts,red,r*2);
      const upper=pts.map(([x,y])=>[x,y-r*.15]);
      band(upper,rose,r*1.66);
      const stripe=pts.map(([x,y],i)=>{
        const [a,b]=pts[Math.max(0,i-1)], [u,v]=pts[Math.min(i+1,pts.length-1)];
        const f=.47*r*Math.sin(i*.84)/(Math.hypot(u-a,v-b)||1);
        return [x-(v-b)*f,y+(u-a)*f];
      });
      band(stripe,gold,r*.74); band(stripe.map(([x,y])=>[x,y-r*.105]),cream,r*.28);
      for(let i=1;i<pts.length-1;i+=6) ell(c,pts[i][0],pts[i][1]-.58*r,r*.24,r*.11,'white');
      c.restore();
    }
    // A hidden handle is an animatable control point, including in mid-flight.
    E.defProp('grip',{w:2,h:2,shadow:false,stretch:false,draw(){}});
    const grip=(x,y)=>E.prop('grip',x,y);
    const inHand=a=>grip(0,0).attach(a,'handR',{flip:false,rot:false});
    function ribbon(a,b,sag=30,z=2400){
      const ctrl=grip(0,0).set({sag,wave:0,fat:1});
      const draw=E.custom((c,t,S)=>{
        const [x,y]=S.anchor(a,'feet'),[u,v]=S.anchor(b,'feet'),{val}=S.state(ctrl);
        const span=Math.hypot(x-u,y-v),r=val('fat')*Math.min(43,15+7400/(span+140));
        const pts=[];
        for(let i=0;i<=36;i++){
          const p=i/36;
          pts.push([x+(u-x)*p,y+(v-y)*p+4*p*(1-p)*val('sag')
            +val('wave')*Math.sin(p*Math.PI)*Math.sin(p*Math.PI*4-t*10)]);
        }
        twist(c,pts,r);
      },{z});
      ctrl.remove=()=>{draw.t1=E.t;};
      return ctrl;
    }
    function bow(c,left=1,right=1,seal=1,fall=0){
      for(const d of [-1,1]){
        c.save(); c.scale(d,1);
        const h=d<0?left:right;
        const loop=[[0,0],[35,-45],[83,-86],[149,-100],[195,-64],[197,-4],[160,31],[94,24],[0,0]];
        const tail=[[3,4],[28,35],[60,69],[104,87],[131,82]];
        twist(c,tail.map(([x,y])=>[x*h,y*h]),18);
        twist(c,loop.map(([x,y])=>[x*h,(y+x*fall)*h]),24);
        c.restore();
      }
      ell(c,0,0,40,36,rose,ink,6);
      if(seal>.01) heart(c,0,-1,35*seal,gold,ink,4);
      ell(c,-13,-15,9,5,cream);
    }
    E.defProp('candyBow',{w:440,h:210,shadow:false,stretch:false,params:{left:1,right:1,seal:1,fall:0},
      anchors:()=>({center:[0,0]}),draw(c,p){bow(c,p.left,p.right,p.seal,p.fall);}});
    E.defProp('whiskers',{w:256,h:80,shadow:false,stretch:false,draw(c){
      for(const d of [-1,1]){
        c.save(); c.scale(d,1);
        twist(c,[[0,0],[39,10],[73,27],[108,20],[123,-9],[109,-30],[88,-28],[85,-13]],15);
        c.restore();
      }
    }});
    const moustache=(who,size=1)=>E.prop('whiskers',0,0,{size,layer:9}).attach(who,'nose',{dy:16});
    // Portrait on the tin doubles as an address label.
    E.defProp('sailorTin',{w:374,h:206,draw(c){
      rr(c,-171,-169,342,166,31,'#278ea8',ink,7);
      rr(c,-161,-142,322,119,22,'#59d9ce');
      for(const x of [-128,-89,89,128]) star(c,x,-76,14,cream,null,0,5,.6);
      rr(c,-185,-201,370,57,24,'#ff7768',ink,7);
      rr(c,-171,-194,342,14,7,'#ffb682');
      ell(c,0,-89,74,75,cream,ink,6);
      ell(c,0,-78,38,25,rose,ink,4);
      for(const d of [-1,1]){
        ell(c,d*43,-85,13,15,'#ff6250',ink,4);
        ell(c,d*15,-97,12,13,'white',ink,4); ell(c,d*15,-96,7,8,ink);
      }
      ell(c,0,-125,28,14,cream,ink,4); rr(c,-19,-119,38,9,4,'#247697',ink,3);
      line(c,[[-8,-72],[0,-68],[8,-72]],ink,4);
    }});
    E.defProp('coil',{w:224,h:205,shadow:false,draw(c){
      const pts=[];
      for(let i=0;i<=48;i++){
        const a=i*.31,r=92-i*1.62;
        pts.push([Math.cos(a)*r,-99+Math.sin(a)*r]);
      }
      twist(c,pts,22);
    }});
    E.defProp('frills',{w:478,h:120,shadow:false,stretch:false,draw(c,p){
      for(let j=0;j<3;j++){
        const pts=[];
        for(let i=0;i<=24;i++){
          const q=i/12-1;
          pts.push([q*(216-j*37),-j*32+29*(1-q*q)+10*Math.sin(q*13+p.t*9+j)]);
        }
        twist(c,pts,19);
      }
    }});
    const sailor=(x,y=G)=>E.prop('crab',x,y,{layer:650});
    const snap=(a,note=72)=>{
      a.keys('pinch',[[.1,1,'out'],[.35,0]]).squash(.11,.32);
      a.sfx('click',{pitch:1.24,gain:.57}); pluck(note,a);
    };
    const pose=(a,angle,arm,face,d=.32)=>a.tw({tilt:angle,armL:arm},d,'back').face(face);
    let m,f,c,tin,roll,l,r,band,b,loop,skirt,ba,bb;

    // Fitting room. The bow belongs under the chin, not under the nose.
    E.mark('A sticky fitting'); E.scene('bakery'); music('bake');
    m=miso(886,'determined').set({turn:0}).arms([30,30],0);
    l=grip(0,0).attach(m,'handL'); r=inHand(m); band=ribbon(l,r,56);
    shot(886,750,2.82); m.look(0,1).arms('out',.66); band.tw({sag:0},.7);
    s('stretch'); w(.78); band.osc('sag',27,5,.67,{decay:1}); pluck(67,m);
    dolly(886,578,1.75,1); m.face('grin').look(0,1).voice('hum'); w(1.22);
    m.arms([131,131],.62); band.tw({sag:15},.65); w(.74);
    band.remove(); loop=E.prop('candyBow',0,0,{size:.68}).attach(m,'feet',{dy:-217});
    m.arms('hips').face('smug').nod(); s('ding'); w(1.07);
    loop.osc('rot',6,4,1.35).tw({sx:.55,sy:.65},1.18,'in'); s('creak');
    m.look(-1,0); w(.61); m.look(1,0).face('sus'); w(.63);
    music(null); shot(890,556,2.56); m.look(0,1); w(.42);
    loop.hide(); const whisk=moustache(m); spring(890,582); m.face('shock').squash(.21).arms('out');
    whisk.osc('rot',16,4,1.1,{decay:1}); w(.96);
    m.look(-1,.7); w(.49); m.look(1,.7); w(.53);
    f=fizz(1550,673,'oh'); fly(f,1247,680,.78); dolly(1034,565,1.84,.74); w(.88);
    f.laugh(1.46); hover(f,2.15); glance(m,1.36); music('deflate'); w(2.04);
    E.scene('title',{title:E.meta.title}); music('theme'); s('pop'); later(.56,()=>s('ting')); w(3.33);

    // The little picture on the tin tells Fizz who the bow is for.
    E.mark('A present for the sailor'); E.scene('pier'); music('bake');
    tin=E.prop('sailorTin',950,G); roll=E.prop('coil',950,661,{layer:460});
    m=miso(-170,'happy'); f=fizz(2130,550,'grin'); shot(950,761,2.85);
    glint(1045,590); dolly(950,582,1.31,1.85); m.walkTo(502,2.32).voice('hum',{dur:1.93});
    fly(f,1470,749,2.17,61); w(2.35);
    f.face('yum').look(roll).voice('gulp').arms('beg'); hover(f,1.58); w(.92);
    f.tw({x:1166,y:680,lean:.2},.54,'in').face('grin'); s('slideUp',.46); w(.53);
    m.face('shock').arms('out').voice('hey'); f.shake(12,.36).face('gulp'); s('skid'); w(.73);
    shot(930,634,1.76); m.shakeHead().face('smile').arms('point').look(tin); w(1.06);
    f.look(tin).tw({tilt:17,y:845},.77); dolly(1056,740,2.47,.7);
    glint(950,750); w(.94); f.face('oh').voice('ooh').look(tin); w(.87);
    music('together');
    E.cutaway('dream',{color:'#86e9e0'},()=>{
      const model=sailor(960,808).set({size:3.05,happy:1});
      shot(960,552,1.22); snap(model); w(.64); snap(model,76); w(.65);
      const tie=E.prop('candyBow',0,0).attach(model,'feet',{dy:-18}).pop(.36,.62);
      s('harp'); model.tw({pinch:1},.3); tie.osc('rot',8,2,1.27); w(1.18);
      model.hop(2,90,.64).fx('hearts',{s:1.14}); dolly(960,535,1.46,1.45); w(1.7);
    });
    shot(951,568,1.45); f.face('love').emote('heart').voice('aww').arms('hug'); m.face('joy').nod(); w(1.4);
    m.walkTo(647,1.15).arms([40,107]); f.face('determined').tw({tilt:0,lean:0},.27);
    fly(f,1340,669,1.15,35,{back:true}); w(1.23);
    shot(953,610,2.08); m.look(roll); f.look(roll); roll.osc('rot',6,2,1.22);
    roll.arcTo(842,682,118,.92,{land:false,spin:-360}); s('swish'); w(.92);
    roll.attach(m,'handR',{dy:70,flip:false}).grow(.66,.35); m.squash(.12).voice('aha'); w(.95);
    f.arms([38,104]); fly(f,1100,748,1.28,45); m.tw({armR:106},.45); w(1.29);
    music('tiptoe'); l=inHand(m); r=inHand(f); band=ribbon(l,r,22);
    roll.tw({size:.04},.64,'in'); f.tw({armR:111},.4); s('splat',.44,1.42); w(.69); roll.hide();
    m.face('happy').look(f).nod(); f.face('smile').nod(); w(1.26);
    m.walkTo(463,1.5,{keepDir:true}); fly(f,1450,753,1.52,20,{back:true});
    dolly(956,569,1.29,1.52); s('stretch'); band.tw({sag:65},1.43); w(1.63);
    m.face('smug').tw({armL:17,tilt:-9},.4); f.look(0,1).face('sus'); w(1.08);

    // Call and response: every pull shortens the note. Fizz finds the bass.
    E.mark('Pull a little tune'); music('bake');
    shot(706,599,1.87,-3); m.look(r).tw({armR:59,sy:.9},.46); w(.5);
    function tug(who,note,a=123){
      who.tw({armR:a,sy:1.04},.14,'back').squash(-.09,.4).fx('notes',{s:.7,anchor:'handR'});
      band.osc('sag',46,4,.86,{decay:1}); pluck(note,who);
      later(.24,()=>who.tw({armR:98,sy:1},.42));
    }
    tug(m,64); m.face('oh').voice('huh'); w(1);
    tug(m,67); w(.5); tug(m,69); w(.5); tug(m,74); m.face('happy').look(f); w(1);
    shot(1312,639,2.13,4); f.look(l).tw({tilt:14},.4).voice('hmm'); w(1);
    tug(f,72,40); f.face('grin'); hover(f,2.75,12); w(1);
    tug(f,76); w(.5); tug(f,79,52); w(.5); tug(f,84); f.voice('yay'); w(1);
    shot(963,580,1.34); m.arms([125,100]).face('joy'); f.face('scheme');
    m.walkTo(260,1.84,{keepDir:true}); fly(f,1635,675,1.79,36,{back:true});
    dolly(960,499,1.13,1.71); band.tw({sag:3},1.76); s('stretch',.72,.88); w(2);
    m.tw({lean:-.18,armL:72},.45).face('determined').look(f);
    f.tw({lean:-.23,armL:146},.46).face('grin').look(m); w(.83);
    music(null); f.tw({y:822,armR:27},.28,'in'); s('windup'); w(.38);
    tug(f,36,146); s('twang',.86,.63); band.osc('wave',88,1.3,2.54,{decay:1});
    m.face('shock').jitter(7,1.69).voice('brr',{dur:1.13}); f.face('oh'); w(1.54);
    shot(363,563,1.97); m.tw({tilt:18,lean:.1},.3); m.look(0,.9); w(.55);
    m.tw({lean:-.27,armR:83},.57).face('gulp'); s('creak',.63); w(.86);
    music('teeter'); shot(945,570,1.1); m.tw({x:625,lean:0},.39,'out').sfx('zip');
    band.tw({sag:132},.39); f.tw({x:1337,lean:0,y:789},.39,'out'); w(.39);
    spring(970,776); m.squash(.23); f.squash(.25); tin.squash(.15); w(.85);
    // They try to let go. The palms open; the candy won't.
    shot(952,664,1.95); m.face('think').look(l); f.face('sus').look(r);
    m.arms([12,57],.68); f.arms([12,42],.68); band.tw({sag:8},.66); w(.8);
    m.tw({armR:124},.22,'back').sfx('squeak'); w(.55);
    f.tw({armR:134},.17,'back').sfx('squeak',{pitch:1.32}); w(.6);
    m.shake(9,1.24).osc('armR',24,4,1.23); f.shake(6,1.2).osc('armR',26,4,1.2);
    band.osc('wave',35,1.4,1.25); s('wobble'); w(1.31);
    f.face('plead').voice('whimper'); m.face('think').look(tin); w(1.04);
    dolly(955,558,1.24,1.52); m.walkTo(382,1.67,{keepDir:true});
    fly(f,1460,727,1.52,22,{back:true}); band.tw({sag:52},1.42); w(1.7);
    m.face('determined').arms([136,98]).voice('hey'); f.face('happy').nod(); w(1.11);

    // An involuntary hiccup puts a soap pearl directly underneath the string.
    E.mark('Two hiccups'); shot(1382,551,2.37); music(null);
    f.face('gulp').jitter(3,.55).tw({puff:.4},.35); s('squeak',.43); w(.77); sneeze(f,2);
    b=bubble(1284,604,83).set({size:.02}).tw({size:83/300,x:1002,y:887},1.28,'out');
    dolly(1127,703,1.91,1.22); f.face('oh').look(0,1); w(1.36);
    b.moveTo(993,827,.88).osc('x',11,1,.89); f.look(b).voice('huh'); w(.94);
    music('float'); shot(955,566,1.33); m.look(b).face('oh'); f.look(b);
    b.tw({x:967,y:640,size:.58},2.16); band.tw({sag:-202},2.16); s('inflate',.64,.87);
    m.arms([32,127],1.9); f.arms([36,115],1.88); w(2.2);
    m.face('grin').voice('ooh').look(1,-1); f.face('star').look(b); w(1.18);
    b.moveTo(972,467,1.68).osc('x',22,.65,1.7); band.tw({sag:-274},1.63);
    fly(f,1468,564,1.62,10,{back:true}); m.tw({sy:1.14,armR:151},1.59);
    dolly(960,471,1.17,1.54); w(1.73);
    shot(433,696,1.92); m.look(0,1).voice('gulp'); m.keys('y',[[.58,807],[1.1,850],[1.6,755]]);
    m.osc('rot',5,1,1.6); s('slideUp',.52); w(1.63);
    m.face('scared').tw({gait:1},.2).tw({walk:3},1.48,'lin'); s('scramble'); w(1.5);
    shot(944,464,1.2); m.tw({gait:0,sy:1,y:678},.79); f.tw({y:477},.79); b.tw({y:385},.8);
    band.tw({sag:-220},.8); f.face('grin').voice('yay'); w(.92);
    m.look(b).face('angry').shakeHead(); f.face('gulp').jitter(4,.66); w(.98);
    music(null); f.tw({puff:1,tilt:-14},.57); s('windup'); w(.7);
    f.tw({tilt:12,puff:0},.13).voice('hic'); spray(...f.anchor('mouth'),-1);
    b.tw({size:.89,y:452},.38,'back'); band.tw({sag:-272},.38); w(.42);
    s('whistleUp'); m.face('shock').tw({y:-133},.86,'in'); f.face('joy').tw({y:-393},.86,'in');
    b.tw({y:-245},.84,'in'); dolly(970,354,1.05,.76); w(1.06);
    shot(948,750,2.34); tin.osc('rot',7,3,1.32,{decay:1}); music('deflate');
    const last=bubble(949,534,32); last.moveTo(949,657,.83,'in'); w(.84);
    burst(last); tin.squash(.13); w(.85);

    // The wind plays seesaw with the two ends, then carries them in a lazy turn.
    E.mark('Dancing in the clouds'); E.scene('aloft'); music('float'); E.scroll(207,0);
    m=miso(417,'gulp',1,1364).shadow(false).arms([74,151],0);
    f=fizz(1493,1263,'joy').shadow(false).arms([92,139],0);
    b=bubble(960,1015,227); l=inHand(m); r=inHand(f); band=ribbon(l,r,-234);
    m.moveTo(417,887,2.36,'out2').osc('rot',8,.68,2.3);
    f.moveTo(1493,765,2.36,'out2'); b.moveTo(960,754,2.36,'out2'); band.tw({sag:-344},2.36);
    s('wind'); dolly(956,545,1.17,2.27); w(2.42);
    m.look(0,1).voice('whimper'); f.look(m).wave(1.24); hover(f,1.38); w(1.58);
    shot(488,638,1.83,-4); m.tw({rot:-18,armL:145},1.24); m.face('oh').look(f);
    f.tw({y:493},1.34); b.moveTo(1100,673,1.36); band.tw({sag:-312},1.36); w(1.39);
    m.voice('hmm').tw({tilt:11},.48); m.look(l); w(.93);
    shot(957,519,1.08); music('taffy');
    function tilt(x,y,fy,d,a,note){
      m.tw({y,rot:a,armL:90-a*3},d); f.tw({y:fy,rot:-a,armL:88+a*3},d);
      b.moveTo(x,630+.18*(y+fy-1360),d); band.tw({sag:-281},d);
      later(d*.69,()=>{pluck(note,x); band.osc('wave',33,2,.66,{decay:1});});
    }
    tilt(812,611,875,1.5,15,64); f.face('oh').look(0,1); w(1.5);
    tilt(1089,913,537,1.5,-16,67); m.face('ouch').voice('oof'); w(1.5);
    tilt(835,629,855,1.5,16,69); m.face('grin').voice('aha'); f.face('smile'); w(1.5);
    tilt(963,799,701,1.5,0,72); m.look(f); f.look(m); w(1.5);
    shot(1435,526,2.07); f.tw({tilt:-14},.3).face('scheme').snicker(.83); w(1);
    f.tw({armL:172,armR:148},.4).voice('hey'); w(.5);
    shot(961,520,1.11); m.face('oh').arms([152,138]); f.face('joy');
    f.arcTo(425,681,310,3,{spin:-360,land:false}); m.arcTo(1465,815,47,3,{land:false});
    m.tw({rot:18},1.35); b.tw({x:961,y:535},1.5); band.tw({sag:-65,wave:35},1.5);
    dolly(976,462,1.16,1.45,6); s('swish'); w(1.5);
    b.tw({y:687},1.5); band.tw({sag:-317,wave:0},1.5);
    m.turn(-1).tw({rot:0},1.5); f.turn(1); dolly(954,541,1.13,1.5); w(1.5);
    m.face('joy').voice('yay'); f.face('happy').nod(); w(1.5);
    // An encore, this time with the baker on top.
    f.arcTo(1483,747,27,3,{land:false}); m.arcTo(416,844,242,3,{spin:360,land:false});
    band.tw({sag:-32,wave:25},1.5); b.moveTo(1010,605,1.5); s('whistleUp'); w(1.5);
    m.turn(1); f.turn(-1); band.tw({sag:-346,wave:0},1.5); b.moveTo(965,762,1.5); w(1.5);
    shot(962,373,2.15); music(null); band.osc('sag',25,4,.76,{decay:1}); s('squeak'); w(.86);
    burst(b); band.tw({sag:48},.32,'back'); dolly(966,584,1.15,.37); m.face('shock'); f.face('gulp'); w(.46);
    glance(m,1.16); f.look(0,1).voice('gulp'); w(1.23);
    m.tw({y:1673},.86,'in').voice('wah'); f.tw({y:1493},.87,'in'); s('fall'); w(1);

    // The crab hears the bass note, then answers it with two tiny clicks.
    E.mark('The little conductor'); E.scene('pier'); music('tiptoe');
    c=sailor(292); tin=E.prop('sailorTin',1690,G);
    shot(515,769,2.57); c.moveTo(936,G,2.26).tw({lx:1},.36); dolly(910,760,2.69,2.28);
    for(let i=0;i<7;i++) later(.29*i,()=>s('pat',.31,1.32+i*.05)); w(2.3);
    c.tw({ly:-1,lx:0},.22).squash(.13); s('whistleUp',.4); w(.82);
    shot(938,511,1.22);
    m=miso(331,'scared',1,-150).arms([147,107],0); f=fizz(1450,-300,'shock').arms([124,124],0);
    l=inHand(m); r=inHand(f); band=ribbon(l,r,31);
    m.fallTo(G,.83,{sfx:'boing',shake:13}); f.fallTo(736,.84,{sfx:'pat',shake:3});
    c.tw({sy:.59},.79,'in'); s('slideDown'); w(.88);
    band.osc('sag',55,3,1.16,{decay:1}); m.face('dizzy'); f.face('dizzy').osc('rot',12,2,1.28);
    c.tw({sy:1},.64,'elastic'); pluck(48,c); w(1.36);
    shot(940,752,2.89); c.tw({lx:-1},.3); w(.58); c.tw({lx:1},.3); w(.64);
    c.tw({happy:1,lx:0,pinch:1},.46); c.arcTo(939,802,32,.57,{land:false}); w(.58);
    s('click'); band.osc('sag',58,4,1,{decay:1}); pluck(60,c); c.tw({y:G,pinch:0},.35); w(1);
    shot(588,612,1.84); m.face('oh').look(c).voice('huh'); c.tw({lx:-1},.18); w(.85);
    snap(c,64); w(.5); snap(c,67); w(.5); m.look(l); tug(m,69); w(1);
    shot(1204,681,1.94); c.tw({lx:1},.23); f.face('think').look(c); w(.72);
    snap(c,67); w(.5); snap(c,69); w(.5); f.face('grin'); tug(f,72); w(1);
    shot(890,552,1.31); music('taffy');
    // Pas de trois. First the two soloists, then the little sailor takes the floor.
    snap(c,60); m.tw({rot:-11,armL:166},.61).face('smug'); f.face('happy'); w(.75);
    m.tw({rot:0},.55); c.tw({lx:-1},.4); w(.75);
    m.arcTo(622,G,163,1.34,{sfx:'pat',squash:.12}).voice('hum',{dur:1.34});
    m.osc('tilt',14,.7,1.4); band.tw({sag:9},1.24); w(1.5);
    snap(c,67); f.arms([164,103]).face('joy'); fly(f,1242,755,1.5,198,{spin:-360}); w(1.5);
    snap(c,72); m.arms([129,141]); f.arms([136,134]); c.tw({lx:0},.25).hop(3,49,.5);
    dolly(946,640,1.76,1.46); w(1.5);
    m.tw({armR:34,tilt:16,sy:.8},.67); f.tw({armR:26,tilt:15,y:856},.67);
    c.tw({pinch:1},.52); band.tw({sag:32},.67); w(.75);
    // The candy dips beneath the sailor's feet and becomes a trampoline.
    c.arcTo(945,783,136,.75,{land:false}); s('hop'); w(.75);
    band.tw({sag:76},.25); c.tw({y:838},.25); m.face('oh'); f.face('oh'); s('stretch'); w(.31);
    shot(940,550,1.38); c.arcTo(945,638,384,1.19,{spin:360,land:false});
    m.tw({armR:109,tilt:0,sy:1},.34); f.tw({armR:108,tilt:0,y:741},.34);
    band.tw({sag:-12},.31,'back'); s('spring'); w(1.19);
    c.squash(.29); band.osc('sag',49,3,1.18,{decay:1}); pluck(72,c);
    m.look(c).face('joy'); f.face('star').voice('ooh'); w(1.5);
    c.arcTo(945,G,197,1.5,{sfx:'pat'}); m.walkTo(388,1.48,{keepDir:true});
    fly(f,1460,743,1.5,43,{back:true}); dolly(920,582,1.23,1.45); w(1.5);
    c.tw({pinch:0},.3).hop(2,22,.5); m.nod(); f.nod(); w(1.5);

    // Fizz's circle winds the candy into three fluttering tiers around Miso.
    E.mark('A toffee tutu'); music('rush');
    m.walkTo(773,1.77).arms([118,100]); c.moveTo(1350,G,1.56).tw({lx:-1},.35);
    fly(f,1212,593,1.74,124); f.face('scheme'); w(1.8);
    shot(910,578,1.5); f.look(m).voice('hey').arms('out'); m.look(f).face('happy'); w(.86);
    f.layer(-690); fly(f,389,720,1.22,132,{spin:-360}); s('whoosh'); m.face('oh').look(-1,0); w(1.23);
    l.attach(m,'feet',{dy:-127}); f.turn(1).layer(1120); m.arms('up').look(0,1);
    skirt=E.prop('frills',0,0,{layer:31}).attach(m,'feet',{dy:-94}).set({sx:.05,sy:.05});
    fly(f,1241,809,1.34,16); skirt.tw({sx:.71,sy:.44},1.34); s('rewind',.45); w(1.35);
    band.remove(); band=ribbon(l,r,16,120); f.layer(-690);
    fly(f,330,709,.98,47); skirt.tw({sx:.89,sy:.74},.98); m.tw({rot:-10},.95).voice('huh'); w(1);
    band.remove(); band=ribbon(l,r,19); f.layer(1120); fly(f,1298,785,.84,5);
    skirt.tw({sx:1,sy:1},.84,'back'); m.tw({rot:0},.79); s('zip'); w(.86);
    music(null); r.detach().moveTo(934,759,.25,'in'); f.face('shock').arms('out'); w(.26);
    band.remove(); skirt.squash(.19); s('snap'); m.face('gulp').look(0,1); w(.77);
    shot(769,749,2.69); skirt.osc('rot',7,3,1.28,{decay:1}); s('wobble'); w(1.31);
    dolly(773,536,2.01,.63); glance(m,1.42); music('deflate'); w(1.78);
    shot(1259,696,2.16); c.tw({happy:1},.26); snap(c); f.face('joy').laugh(1.45); hover(f,1.75);
    later(.53,()=>snap(c,76)); w(1.77);
    shot(868,553,1.36); m.face('sus').look(c); c.hop(2,23,.43); f.arms('cheer').voice('yay'); w(1.12);
    music('taffy');
    m.face('smug').arms('hips').tw({tilt:-16},.56).voice('hum',{dur:1.19}); w(1.5);
    m.arms([165,86]); m.arcTo(506,G,119,1.4,{sfx:'pat',squash:.1}); m.osc('rot',9,.72,1.4);
    c.tw({lx:-1},.3); f.look(m); w(1.5);
    m.arcTo(896,G,203,1.5,{spin:360,sfx:'pat'}).arms('out'); s('swish'); w(1.5);
    m.arms('up').face('joy').hop(3,68,.5); f.hop(3,44,.5); c.hop(3,35,.5); dolly(1020,606,1.62,1.46); w(1.5);
    m.tw({lean:.19,tilt:21,sy:.83},.75).arms('back'); c.tw({pinch:1,happy:1},.51);
    f.face('love').emote('heart'); w(.88);
    // The sailor spots a loose thread and pulls it like a bell rope.
    shot(1105,747,2.29); l=grip(0,0).attach(m,'feet',{dx:149,dy:-97}); r=grip(1080,792);
    band=ribbon(l,r,26); c.moveTo(1175,G,.58); c.tw({happy:0,ly:0},.37); w(.62);
    r.attach(c,'feet',{dx:-90,dy:-91}); c.sfx('click'); band.osc('sag',21,4,.69); w(.74);
    c.moveTo(1500,G,1.52); skirt.tw({sx:.37,sy:.4},1.52); band.tw({sag:8},1.44);
    s('stretch'); m.tw({lean:0,tilt:0,sy:1},1.36).face('shock'); dolly(1048,586,1.4,1.38); w(1.52);
    m.spinBy(-2,1.18,'out').arms('out'); skirt.tw({size:.01},.49);
    l.attach(m,'handR',{flip:false}); s('rewind'); f.face('scared').tw({y:515},1.1); w(1.23);
    skirt.hide(); m.face('dizzy').osc('rot',10,2,1.37,{decay:1}); music('deflate'); w(1.6);

    // Can one last bubble be a mould? Lift the strand along its rim.
    E.mark('One loop short'); E.scene('pier',{time:'sunset'}); music('tiptoe');
    m=miso(476,'think').arms([35,98],0); c=sailor(1410).set({pinch:1,lx:-1}); f=fizz(1074,463,'plead');
    l=inHand(m); r=grip(0,0).attach(c,'feet',{dx:-90,dy:-92}); band=ribbon(l,r,64);
    tin=E.prop('sailorTin',1746,G); shot(935,563,1.36); hover(f,2.4);
    m.look(f).voice('hmm'); f.look(l).arms('beg'); c.tw({ly:-1},.32); w(1.2);
    m.look(c).tw({tilt:15},.64); f.tw({puff:.4},.43).jitter(4,.58); s('squeak'); w(.88);
    shot(1031,382,2.27); f.face('gulp'); music(null); sneeze(f,2);
    b=bubble(942,393,111).set({size:.05}); b.tw({size:.37,x:905,y:861},1.63,'bounce');
    dolly(918,654,1.71,1.3); m.look(b); s('bubble',.51); w(1.68);
    music('float'); b.tw({y:759},1.62); band.tw({sag:-159},1.64); f.face('oh').look(b); w(1.73);
    shot(837,681,2.12); m.look(b).face('grin').emote('idea'); w(1.12);
    m.tw({armR:17,x:620},1.18); c.moveTo(1198,G,1.18); band.tw({sag:-251},1.16);
    f.moveTo(1375,552,1.35); s('stretch',.42); w(1.42);
    m.tw({x:766,armR:30},1); c.moveTo(1034,G,.96); band.tw({sag:-260},1); w(1);
    // Join the ends at the bottom and tip the loop over onto its side.
    band.remove(); loop=E.prop('candyBow',928,779,{left:.02,right:1,seal:0,layer:500})
      .set({rot:-78,size:1.13,sy:1.52});
    b.moveTo(900,760,.29); s('ding'); w(.72);
    m.face('grin').arms('out').tw({x:555},1); c.moveTo(1280,G,1); c.tw({pinch:0},.42);
    loop.tw({rot:-3,x:885,y:752,sy:1},1.22); b.tw({x:1019,y:805,size:.24},1.22);
    dolly(944,620,1.55,1.23); w(1.3);
    f.face('joy').voice('yay').arms('cheer'); m.nod().voice('aha'); c.tw({happy:1},.3); w(1);
    shot(975,718,2.61); b.osc('x',9,3,.86); s('squeak',.42); w(.91);
    burst(b); loop.tw({fall:.48,sy:.42},.48,'bounce'); s('pfft'); music('deflate'); w(1.14);
    shot(964,604,1.54); m.face('sad').look(loop).arms('down').voice('sigh');
    f.face('sad').arms('down').look(loop); c.tw({happy:0},.3); w(1.3);
    // The crab demonstrates how to lock the fold.
    music('tiptoe'); shot(1129,745,2.42); c.moveTo(982,G,1.31).tw({pinch:1},1.2);
    c.tw({ly:0},.7); w(1.42);
    s('click'); loop.tw({fall:0,sy:1},.42,'back'); glint(889,750); w(.84);
    c.tw({pinch:0},.3); loop.tw({fall:.48,sy:.42},.44); s('slideDown',.38); w(.76);
    c.tw({pinch:1},.18); s('click'); loop.tw({fall:0,sy:1},.36,'back'); c.tw({happy:1},.32); w(.93);
    shot(924,591,1.68); m.face('oh').look(c).voice('ooh'); f.face('think').look(loop); w(1.11);
    f.tw({tilt:14},.43).face('grin').emote('idea'); m.face('happy').nod(); w(1.34);
    f.moveTo(1341,702,1.28); m.arms('point').walkTo(650,1.24); c.tw({pinch:0},.5);
    loop.tw({sx:.32,sy:.36},1.24); s('rewind',.44); w(1.31);

    // Fizz conducts the breathing this time. Two bubbles take matching steps.
    E.mark('The bubble ballet'); music('bake'); shot(1000,609,1.63);
    m.arms([133,93]).face('determined').look(f); f.look(m).nod(); w(1);
    m.tw({armL:91,tilt:-7},.5); pluck(64,m); f.tw({puff:.5},.43); w(.5);
    m.tw({armL:43,tilt:7},.5); pluck(67,m); f.tw({puff:.86},.44); w(.5);
    f.face('gulp').arms('out').jitter(4,.67); m.face('oh').look(f); w(.82);
    music(null); shot(1320,552,2.41); sneeze(f,2);
    ba=bubble(1255,562,94).set({size:.02}).tw({size:94/300,x:817,y:604},1.68,'out');
    dolly(1051,548,1.57,1.28); w(.86);
    f.voice('hic',{pitch:1.26}).squash(.24); spray(...f.anchor('mouth'),-1,6,243);
    bb=bubble(1270,558,94).set({size:.02}).tw({size:94/300,x:1115,y:604},.97,'out'); w(1.03);
    music('taffy'); m.face('joy').look(ba); f.face('grin').look(bb); c.tw({pinch:1},.2);
    const dance=(x1,y1,x2,y2,note)=>{
      ba.moveTo(x1,y1,1.41); bb.moveTo(x2,y2,1.41); snap(c,note);
      m.look(ba); f.look(bb); w(1.5);
    };
    dance(698,479,1205,479,60); dance(840,632,1080,632,64);
    m.arms('up'); f.arms('up'); shot(944,487,1.51);
    ba.arcTo(1159,541,226,3,{land:false}); bb.moveTo(761,541,3).osc('y',96,.33,3);
    c.tw({lx:1},1.3); m.tw({tilt:-14},1.5); f.tw({tilt:14},1.5); s('harp',.53); w(1.5);
    m.look(ba).tw({tilt:5},1.39); f.look(bb).tw({tilt:-5},1.39); c.tw({lx:-1},1.3); w(1.5);
    shot(957,560,1.46); dance(1260,418,668,418,67); dance(1116,661,804,661,71);
    m.arms([74,92]); f.arms([74,92]); m.tw({x:477},1.48); f.moveTo(1460,791,1.48);
    c.moveTo(1050,G,1.49).tw({pinch:1,happy:0},1.33); loop.tw({x:960,y:768},1.47);
    dance(1112,788,808,788,72);
    // Unspool from the middle. Each paw takes a tail out over its soap pearl.
    loop.hide(); const knot=grip(0,0).attach(c,'feet',{dx:-90,dy:-92});
    l=inHand(m); r=inHand(f); const a1=ribbon(l,knot,-151),a2=ribbon(knot,r,-151);
    m.tw({armR:63},1.4); f.tw({armR:52},1.4); c.tw({lx:-1},.52);
    s('stretch'); w(1.5);
    m.tw({x:652,armR:17},1.42); f.tw({x:1271,armR:18,y:856},1.42);
    a1.tw({sag:-217},1.4); a2.tw({sag:-217},1.4); dolly(960,685,1.91,1.5); w(1.5);
    m.tw({x:718,armR:72},1.4); f.tw({x:1200,armR:77,y:823},1.4);
    a1.tw({sag:-174},1.4); a2.tw({sag:-174},1.4); s('creak',.5); w(1.5);
    a1.remove(); a2.remove(); loop.show().set({left:1,right:1,sx:1,sy:1.32,size:1.38,rot:0});
    ba.tw({y:797,size:.29},.43); bb.tw({y:797,size:.29},.43); s('ding');
    m.walkTo(493,1.47,{keepDir:true}); fly(f,1429,712,1.48,29,{back:true});
    dolly(958,604,1.46,1.49); w(1.5);

    // The sailor has both claws full. The baker supplies a heart-shaped clasp.
    E.mark('A pinch in the middle'); music('teeter');
    shot(963,736,2.26); loop.osc('sx',.06,2,1.84); c.osc('rot',7,2,1.8); s('stretch',.54,.79); w(1.37);
    c.jitter(3,.68); ba.osc('y',7,3,.75); bb.osc('y',7,3,.75); w(.82);
    shot(735,600,1.91); m.face('gulp').look(c).arms('cover').voice('gulp'); w(.87);
    m.look(1,0).face('think').tw({tilt:16},.42); w(.79);
    shot(1513,705,2.04); f.look(1,1).face('think'); f.turn(1).look(tin).face('oh'); glint(1743,670); w(1.14);
    f.voice('aha').arms('point'); fly(f,1612,727,.91,33); w(1);
    E.defProp('heartDrop',{w:92,h:82,shadow:false,draw(c){
      heart(c,0,-43,48,gold,ink,6); ell(c,-19,-60,10,6,cream,null,0,-.6);
    }});
    tin.squash(.13); const clasp=E.prop('heartDrop',1748,660,{layer:1350});
    clasp.arcTo(1699,691,149,1.24,{spin:360,land:false}); s('pop'); w(1.25);
    clasp.attach(f,'handR',{dy:36}); f.squash(.12).voice('yay'); tin.squash(.08); w(.8);
    f.turn(-1).look(c); fly(f,1262,543,1.64,22); dolly(1121,578,1.56,1.6); w(1.68);
    m.face('grin').look(clasp).arms('reach'); c.tw({ly:-1},.3); f.face('determined');
    f.tw({armR:35,sy:.81},.54); s('windup'); w(.68);
    f.tw({armR:126,sy:1},.12,'back'); w(.13);
    clasp.detach().arcTo(959,810,177,1.56,{spin:-720,land:false}); s('whistleUp');
    dolly(971,612,1.8,1.39); m.look(1,-1); f.look(-1,1); w(1.55);
    music(null); clasp.hide(); loop.tw({seal:1},.25,'back').squash(.14); s('click'); glint(951,749); w(.83);
    shot(958,731,2.13); c.tw({pinch:0},.73).tw({x:1358},1.4);
    loop.osc('rot',4,3,1.35,{decay:1}); s('creak',.45); w(1.57);
    burst(bb); loop.osc('left',.16,3,.86,{decay:1}); pluck(64,764); w(1.26);
    burst(ba); loop.osc('right',.16,3,.86,{decay:1}); pluck(67,1150); w(1.28);
    music('sprinkle'); loop.tw({sy:1,size:1.12,y:738},.79,'elastic').fx('sparkle',{r:261,n:17,dur:2});
    dolly(969,620,1.41,1.05); m.face('joy').cheer(1.38); f.face('joy').cheer(1.36);
    c.tw({happy:1},.2).hop(3,34,.43); w(1.75);
    // A gift after all. Fizz slides the tin in under the bow.
    music('together'); f.turn(1); fly(f,1916,814,1.73,19); dolly(1402,645,1.36,1.6);
    c.moveTo(1476,G,1.41); w(1.8);
    f.turn(-1).arms('reach').face('determined'); m.walkTo(716,1.27).arms('point');
    loop.moveTo(961,603,1.34).osc('rot',6,1,1.32); s('slideUp',.42); w(1.4);
    tin.layer(340).moveTo(963,G,2.17); f.moveTo(1242,827,2.17); f.voice('hum',{dur:1.67});
    c.tw({lx:-1,ly:0},.58); dolly(1021,612,1.49,2.08); s('skid',.36,.72); w(2.22);
    loop.tw({y:661,size:.84},.65,'bounce'); tin.squash(.09); glint(956,659); w(.95);
    m.walkTo(473,1.49,{keepDir:true}); fly(f,1338,524,1.48,32,{back:true});
    c.moveTo(1295,G,1.48); dolly(953,563,1.33,1.37); w(1.52);
    m.face('happy').arms('out').voice('tada'); f.face('love').emote('heart'); c.hop(1,47,.54); w(1.53);

    // The world's smallest maestro takes a bow. A very familiar spring answers.
    E.mark('Dressed for the encore'); shot(1170,728,2.1);
    c.tw({happy:0,lx:-1,ly:-1},.48); c.tw({pinch:1},.7); w(.96);
    c.look; c.tw({lx:0,ly:0,happy:1},.5).fx('hearts',{s:.62}); w(1.3);
    loop.arcTo(1296,837,163,1.72,{land:false}).tw({size:.34},1.72);
    s('harp'); dolly(1270,683,2.49,1.72); w(1.73);
    loop.attach(c,'feet',{dy:-20}).layer(19); c.tw({pinch:0},.4).squash(.14); s('ding'); w(.92);
    c.hop(2,47,.6).tw({lx:-1},.36); loop.osc('rot',11,1.65,1.25); w(1.32);
    shot(938,580,1.36); m.cheer(1.58); fly(f,1556,810,1.55,75,{back:true}); f.voice('yay'); w(1.65);
    music('taffy'); m.arms('out'); f.arms('out'); c.moveTo(1267,G,.61); snap(c,60); w(.75);
    m.tw({tilt:-13,armL:158},.5); f.tw({tilt:-13,armL:158},.5); w(.75);
    c.hop(3,42,.5); m.hop(3,53,.5); f.hop(3,53,.5); w(1.5);
    m.tw({lean:.23,sy:.79,tilt:22},.81).arms('back'); f.tw({lean:.2,sy:.82,tilt:20},.8).arms('back');
    c.tw({sy:.74,pinch:1},.77); w(.91);
    c.tw({sy:1},.52,'elastic'); m.tw({lean:0,sy:1,tilt:0},.59); f.tw({lean:0,sy:1,tilt:0},.59); w(.59);
    music(null); shot(1292,785,3.21); c.tw({lx:0,happy:0},.3); loop.tw({sx:.65,sy:.65},1.16,'in');
    loop.osc('rot',11,4,1.23); s('creak'); w(1.34);
    loop.hide(); const curls=E.prop('whiskers',0,0,{size:.51,layer:20}).attach(c,'feet',{dy:-51});
    spring(1267,806); c.tw({ly:1},.23).squash(.16); curls.osc('rot',13,4,1.14,{decay:1}); w(1.29);
    c.tw({lx:-1},.21); w(.5); c.tw({lx:1},.21); w(.5);
    shot(949,586,1.33); m.look(c).face('shock'); f.look(c).face('oh'); w(.82);
    m.tw({turn:0},.36); glance(m,1.23); f.laugh(1.8); music('deflate'); w(1.82);
    shot(1267,784,3.32); c.tw({lx:0,ly:0,pinch:1,happy:1},.4); curls.osc('rot',10,3,.82);
    pluck(72,c); w(.71); c.hop(1,27,.42); s('rimshot',.57); w(.62);
    E.end(c);
  },
};
