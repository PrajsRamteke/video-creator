// Sets and puppets for The Last Drawer. Coordinates use the shared stage and foot anchors.
const ink = '#30303b', butter = '#ffe8ae', berry = '#ac4455';
module.exports = function drawerArt({ rr, ell, poly, paint, eye, mouth, rnd }) {
  function stroke(c, points, color, width) {
    c.beginPath();
    points.forEach(([x,y], i) => i ? c.lineTo(x,y) : c.moveTo(x,y));
    paint(c, null, color, width);
  }
  function gradient(c, x, width, stops) {
    const g = c.createLinearGradient(x,0,x+width,0);
    stops.forEach(([at,color]) => g.addColorStop(at,color));
    return g;
  }
  function arms(c, a, w, y) {
    const reach = Math.sin(a.t*3+a.seed)*5 + a.open*25;
    for (const side of [-1,1]) {
      const x = side*w, hand = y + (side === 1 ? -reach : 6);
      stroke(c,[[x,y],[x+side*18,y+16],[x+side*30,hand]],ink,7);
      ell(c,x+side*30,hand,9,9,butter,ink,4);
    }
  }
  function boots(c,a,w) {
    const step = a.moving ? 12*Math.sin(a.t*12) : 0;
    for(const s of [-1,1]) {
      stroke(c,[[s*w,-43],[s*w+s*step,-11]],ink,7);
      rr(c,s*w+s*step-11,-16,30,14,7,ink);
    }
  }
  function face(c,a,w,y) {
    const gaze = a.mood === 'think' ? -0.6 : 0.7;
    for (const s of [-1,1]) eye(c, s*w,y,14,{ ...a, look:gaze,side:s,skin:a.col });
    mouth(c,3,y+26,38,a.mood,a.open);
  }
  const rigs = {
    drawerPencil(c,a) {
      boots(c,a,18); arms(c,a,38,-99);
      rr(c,-42,-203,84,172,11,'#df6157',ink,6);
      rr(c,-30,-186,12,145,5,'#ff9e7e'); rr(c,22,-187,10,148,4,'#bf4c50');
      poly(c,[[-42,-199],[-2,-284],[42,-199],[24,-189],[5,-199],[-16,-188]],'#f5cf91',ink,5);
      poly(c,[[-13,-260],[-2,-284],[12,-256],[1,-248]],ink);
      rr(c,-47,-64,94,22,5,'#80bbbc',ink,4);
      rr(c,-40,-43,80,17,5,'#e98b9d',ink,4);
      face(c,a,20,-145);
    },
    drawerTape(c,a) {
      boots(c,a,46); arms(c,a,79,-94);
      rr(c,-89,-201,171,165,45,'#297979',ink,6);
      rr(c,-89,-201,153,151,43,gradient(c,-89,153,[[0,'#a6d5b9'],[0.4,'#63bbb0'],[1,'#3e9895']]),ink,5);
      rr(c,-38,-212,61,17,6,'#255253',ink,4);
      rr(c,-82,-71,166,27,7,'#ffcd72',ink,4);
      const end = 100 + 11*Math.sin(a.t*2+a.seed) + a.open*19;
      rr(c,52,-69,end-49,19,4,'#ffd783',ink,3);
      for(let x=-72;x<end-6;x+=10) stroke(c,[[x,-66],[x,-60+(x%20===8?5:0)]],ink,2);
      rr(c,end-3,-74,8,24,3,'#a9b7bd',ink,3);
      face(c,a,24,-146);
    },
    drawerBell(c,a) {
      boots(c,a,45); arms(c,a,76,-92);
      rr(c,-8,-205,16,39,7,'#957359',ink,4);
      ell(c,0,-204+5*a.open,24,10,'#f9df93',ink,4);
      c.beginPath(); c.moveTo(-101,-63); c.bezierCurveTo(-79,-75,-92,-178,-3,-181);
      c.bezierCurveTo(86,-184,74,-80,101,-63); c.closePath();
      paint(c,gradient(c,-100,202,[[0,'#c3833d'],[0.28,'#ffe9a2'],[0.53,'#efba56'],[0.9,'#d99a43'],[1,'#b47a38']]),ink,6);
      rr(c,-109,-68,218,24,11,'#a76c40',ink,5);
      rr(c,-113,-49,226,20,9,'#464557',ink,5);
      face(c,a,23,-128);
    }
  };
  function rabbit(c,color,wire) {
    const edge = wire ? '#36434e' : color, fill = wire ? '#91b3ae' : color;
    ell(c,-14,-86,8,31,fill,edge,3,-0.23); ell(c,10,-86,8,33,fill,edge,3,0.26);
    ell(c,-21,-25,22,24,fill,edge,3); ell(c,-2,-51,23,20,fill,edge,3);
    ell(c,-47,-20,9,10,fill,edge,3); ell(c,-10,-5,22,6,fill,edge,3);
    ell(c,5,-55,3,3,wire ? ink : '#ffeeac');
    if(wire) stroke(c,[[-25,-14],[-32,-25],[-24,-37],[-13,-32],[-15,-24]],'#eaf2da',3);
  }
  function ticket(c, cells) {
    for(let i=0;i<cells;i++) {
      const x=(i-cells/2)*65;
      rr(c,x,-46,66,45,6,'#ffd277',ink,3);
      for(let j=0;j<5;j++) stroke(c,[[x+3,-41+j*8],[x+3,-38+j*8]],'#b56b50',2);
      ell(c,x+34,-24,10,10,'#d95e60');ell(c,x+34,-24,4,4,'#ffe3a8');
    }
  }
  const props = {
    longticket(c){ticket(c,5);}, stub(c){ticket(c,1);},
    envelope(c){rr(c,-59,-80,118,76,5,'#ffe8be',ink,4);stroke(c,[[-58,-78],[0,-36],[58,-78]],'#b26958',4);ell(c,0,-37,9,9,'#db605a');},
    bluefan(c){for(let i=0;i<8;i++){const a=-1.25+i*.31,b=a+.32;poly(c,[[0,-4],[92*Math.sin(a),-4-92*Math.cos(a)],[92*Math.sin(b),-4-92*Math.cos(b)]],i%2?'#88cecd':'#65a4bf',ink,2);}ell(c,0,-4,6,6,'#ffca65',ink,2);},
    stripe(c){rr(c,-91,-10,182,10,5,'#393242');},
    paperboat(c){poly(c,[[-80,-42],[79,-42],[41,-3],[-44,-3]],'#eedac1',ink,4);poly(c,[[-44,-43],[13,-94],[47,-43]],'#fff8de',ink,4);stroke(c,[[13,-94],[12,-44]],'#c39068',3);},
    lantern(c){rr(c,-19,-114,38,33,12,null,ink,4);ell(c,0,-53,41,44,'#f4bc5b',ink,4);ell(c,0,-53,20,43,null,'#e9884b',3);rr(c,-23,-98,46,12,4,'#bd534d',ink,3);rr(c,-23,-16,46,12,4,'#bd534d',ink,3);},
    knitcap(c) {
      c.beginPath();c.moveTo(-57,-23);c.bezierCurveTo(-54,-112,56,-109,55,-23);c.closePath();paint(c,'#51987d',ink,4);
      rr(c,-60,-28,122,23,8,'#88b89b',ink,4);
      for(let x=-50;x<60;x+=12)stroke(c,[[x,-23],[x,-12]],'#4b7c6d',3);
      ell(c,0,-92,8,8,null,'#d27b9d',3);
    },
    pomhat(c) {props.knitcap(c);ell(c,0,-103,19,18,'#e29ab1',ink,3);},
    yarn(c) {
      ell(c,0,-51,52,50,'#ea95b1',ink,4);
      c.save();c.clip();
      for(let i=-4;i<=4;i++) {
        c.beginPath();c.moveTo(-60,i*12-60);c.quadraticCurveTo(5,i*12-18,60,i*12-60);paint(c,null,'#ca678b',3);
      }
      c.restore();
      stroke(c,[[37,-22],[60,-13],[65,-18],[76,-12]],'#c45d85',4);
    },
    floorbutton(c) { button(c,0,-42,42,"#da8e85"); },
    drawersock(c) {
      c.beginPath();c.moveTo(-17,-64);c.lineTo(16,-64);c.lineTo(13,-29);c.bezierCurveTo(65,-27,57,3,28,1);c.lineTo(-9,-1);c.quadraticCurveTo(-23,-3,-20,-24);c.closePath();paint(c,'#e37794',ink,4);
      rr(c,-21,-66,41,11,3,'#f4bec6',ink,3); stroke(c,[[-16,-46],[11,-45]],'#ffcfba',5);
    },
    rabbitshadow(c) {rabbit(c,'#52475a',false);}, bunnyclip(c) {rabbit(c,ink,true);},
    papercarrot(c) {poly(c,[[-20,-40],[27,-53],[3,0]],'#e58648',ink,3);stroke(c,[[2,-48],[-4,-68],[10,-52],[16,-73]],'#388774',5);}
  };
  const palettes = {
    ballroom:['#294e54','#406c69','#d79b69'], cubbies:['#77544c','#a67d64','#dfa978'],
    spoolhall:['#384c61','#536c7d','#c5907c'], paperbay:['#7c7566','#b6ab88','#e9c99a'],
    theatre:['#344559','#47596a','#c49175'], lamproom:['#41585b','#627a77','#deb681']
  };
  function button(c,x,y,r,col) {
    ell(c,x,y,r,r,col,ink,3); ell(c,x,y,r*0.73,r*0.73,null,'#ffffff50',3);
    for(const dx of [-1,1])for(const dy of [-1,1])ell(c,x+dx*r*.2,y+dy*r*.2,r*.095,r*.095,ink);
  }
  function set(c,place) {
    const [deep,light,floor] = palettes[place];
    c.fillStyle=deep;c.fillRect(0,0,1920,1080);
    rr(c,56,-90,1810,820,42,light,'#382f36',13);
    for(let i=0;i<135;i++) {
      const x=rnd(i+10)*1920, y=rnd(i+194)*720;
      stroke(c,[[x,y],[x+4+rnd(i+45)*18,y-2]],'#fff4d116',2);
    }
    if(place==='theatre') {
      rr(c,310,26,1300,660,36,'#bb9164',ink,9);rr(c,350,54,1220,597,30,'#eee0b9',ink,6);
      ell(c,995,370,266,266,'#ffefad');
      for(const s of [0,1]){c.save();c.translate(s?1920:0,0);c.scale(s?-1:1,1);
        poly(c,[[0,0],[550,0],[460,198],[251,385],[320,729],[0,729]],'#9a4b5b',ink,8);
        stroke(c,[[75,0],[145,220],[230,377]],'#bb6977',18);stroke(c,[[160,396],[255,373]],'#f2c97c',18);c.restore();}
    } else if(place==='cubbies'){
      for(let i=0;i<4;i++)for(let j=0;j<2;j++){
        const x=100+435*i,y=38+310*j;
        rr(c,x,y,410,286,18,'#be9473',ink,6);rr(c,x+14,y+14,382,251,14,'#8f6859');
        rr(c,x+166,y+97,78,44,12,'#bca179',ink,4);rr(c,x+183,y+108,44,18,5,'#514451');
      }
    } else if(place==='spoolhall'){
      for(let i=0;i<7;i++){const x=i*305-60,y=660, ht=300+rnd(i)*240;
        rr(c,x,y-ht,205,ht,20,['#d19387','#6eaaa5','#c9af7e'][i%3],ink,6);
        for(let k=1;k<12;k++)stroke(c,[[x+5,y-ht+k*ht/12],[x+201,y-ht+k*ht/12-14]],'#49394c44',4);
        for(const h of [y-ht,y-20])rr(c,x-22,h-16,250,28,12,'#c5a785',ink,5);}
    } else if(place==='ballroom'){
      for(let i=0;i<11;i++){const x=24+i*184,y=74+100*Math.sin(i*Math.PI/10);
        if(i)stroke(c,[[x-184,74+100*Math.sin((i-1)*Math.PI/10)],[x,y]],'#dfc497',5);
        poly(c,[[x-35,y],[x+36,y],[x+9,y+75]],['#ddb373','#c57c77','#83b4aa'][i%3],ink,3);}
      for(let i=0;i<17;i++)button(c,35+i*118,655+19*Math.sin(i*1.3),45+rnd(i)*12,['#ce8b78','#86aea9','#dbb779'][i%3]);
    } else if(place==='paperbay'){
      for(let i=0;i<9;i++){c.save();c.translate(-80+i*256,685);c.rotate((rnd(i)-.5)*.3);
        rr(c,-100,-415,269,430,5,['#e0c5a7','#bed0be','#dcb3a8'][i%3],ink,4);
        for(let j=0;j<7;j++)stroke(c,[[-80,-350+45*j],[142,-350+45*j]],'#847f7438',2);c.restore();}
    } else {
      stroke(c,[[290,661],[520,366],[359,177],[690,144]],'#233d41',28);
      ell(c,520,366,26,26,'#b0ac86',ink,5);
      poly(c,[[645,100],[738,111],[841,270],[569,239]],'#dcad70',ink,7);
      poly(c,[[572,244],[838,272],[1400,728],[368,728]],'#fff3ba39');
    }
    rr(c,-20,701,1970,400,6,floor,ink,7);
    for(let i=0;i<50;i++){const x=rnd(i+22)*1920,y=727+rnd(i+72)*357;
      stroke(c,[[x,y],[x+32,y-2],[x+93+rnd(i)*155,y]],'#73504726',3);}
    rr(c,-5,694,1930,16,4,'#f4d8a6',ink,3);
  }
  return { rigs, props, set, places:Object.keys(palettes) };
};
