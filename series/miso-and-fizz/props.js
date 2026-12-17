// Croissant Cove props. The ring has a real opening so actors can pass through it.
module.exports = function props(E, T) {
  const { K, TAU, hash } = T;
  const { paint, ell, rr, smooth, line, star, twinkle, heart } = K;
  const ink = '#55283c', teal = '#197e8c', cream = '#fff9da', gold = '#ffba32';
  const sweets = ['#fffdb2', '#4ff3cf', '#fffef4', '#994cca', '#ffc136', '#f53154'];
  function arc(c,x,y,r,a,b,color,w) {
    c.beginPath(); c.arc(x,y,r,a,b); paint(c,null,color,w);
  }
  function glaze(c, r, hole, fill, stroke, lw, waviness=0) {
    c.beginPath();
    for (const [radius,d] of [[r,1],[hole,-1]]) {
      if (!waviness) { c.moveTo(radius,0); c.arc(0,0,radius,0,d*TAU,d<0); continue; }
      const pt = (a) => {
        const v = radius + waviness*(Math.sin(11*a)+0.52*Math.cos(6*a-0.8)+0.5*Math.cos(19*a+1));
        return [v*Math.cos(a),v*Math.sin(a)];
      };
      c.moveTo(...pt(0));
      for (let i=1; i<=64; i++) c.quadraticCurveTo(...pt(d*TAU*(i-.5)/64),...pt(d*TAU*i/64));
      c.closePath();
    }
    paint(c,fill,stroke,lw);
  }
  function donut(c, color='#ff72a6') {
    glaze(c,198,75,'#c75a27',ink,8);
    c.save(); c.translate(-2,-7);
    glaze(c,190,84,'#ffac47','#ffcd63',4);
    c.translate(0,3); glaze(c,174,89,'#cf493f',null,0,7);
    c.translate(0,-7); glaze(c,173,93,'#e33875','#a52b55',4,7);
    c.translate(-2,-4); glaze(c,171,98,color,null,0,6.2);
    c.restore();
    arc(c,-5,-6,161,3.45,4.22,'#ffbdd7',11);
    arc(c,-5,-6,161,4.36,4.46,'#fff0f6',9);
    arc(c,0,-7,103,.66,1.59,'#ffa5c4',8);
    // Two alternating rings of sugar strands with tiny coloured shadows.
    for(let i=0; i<38; i++){
      const a = i*TAU/38, r = (i%2?115:148) + 9*hash(i+9);
      if (Math.abs(a-4.71)<.24) continue;
      c.save(); c.translate(Math.cos(a)*r, Math.sin(a)*r-11); c.rotate(4*hash(i+.24));
      const col=sweets[i%6];
      if (i%5) {
        line(c,[[-8,3],[8,3]],'#dc467e',11); line(c,[[-8,0],[8,0]],col,10);
        line(c,[[-7,-2],[-2,-2]],'#ffffffad',3);
      } else { ell(c,0,0,7,7,col,'#db447a',2); ell(c,-2,-2,2,2,'white'); }
      c.restore();
    }
    star(c,0,-149,35,gold,'#b7494a',5,5,.62,.06);
    star(c,0,-154,28,'#ffeb62',null,0,5,.62,.06);
    ell(c,-5,-162,6,3,cream,null,0,-.65);
  }
  E.defProp('donut',{ w:404,h:404, stretch:false, draw(c,P){
    c.translate(0,-202); donut(c,P.opts.color);
  }});
  E.defProp('piece',{ w:220,h:131,draw(c,P) {
    c.translate(0,67); c.scale(.59,.59);
    c.beginPath(); c.rect(-215,-220,430,222); c.clip(); donut(c,P.opts.color);
    for (const x of [-137,137]){
      ell(c,x,-9,59,10,'#ffe197','#9b4339',3);
      for (let i=-1;i<=1;i++) ell(c,x+i*26,-10,5,2,'#f9ae54');
    }
  }});
  E.defProp('cherry',{ w:86,h:88,shadow:false,anchors:()=>({stem:[35,-132]}),draw(c,P){
    c.beginPath(); c.moveTo(-4,-63); c.quadraticCurveTo(0,-114,32,-132); paint(c,null,ink,9); paint(c,null,'#6fbc4c',4);
    c.save(); c.translate(22,-123); c.rotate(.08*Math.sin(P.t*6));
    smooth(c,[[0,0],[10,-18],[48,-15],[28,6],[11,7]]); paint(c,'#64d858','#395037',4);
    line(c,[[4,0],[31,-10]],'#349062',3); c.restore();
    smooth(c,[[0,-78],[26,-79],[42,-56],[33,-17],[5,-3],[-29,-12],[-43,-44],[-29,-80]]);
    paint(c,'#d8194b',ink,6); ell(c,-7,-49,32,29,'#ff3548'); ell(c,-20,-60,12,7,cream,null,0,-.72);
    ell(c,-28,-41,3,3,'#ffd8cb');
  }});
  // A light transparent rim lets the audience follow whatever Fizz traps inside.
  function soap(c,r,t) {
    const g=c.createRadialGradient(0,0,r*.45,0,0,r);
    g.addColorStop(0,'#99ffff05'); g.addColorStop(.75,'#90f6ff21'); g.addColorStop(1,'#3addff88');
    ell(c,0,0,r,r,g,'#277eab',r*.027);
    const rim=c.createLinearGradient(-r*.7,-r*.7,r*.7,r*.7);
    ['#fffef9','#90fff0','#fff9af','#ffa4e0','#b7a1ff','#60f5ff'].forEach((s,i)=>rim.addColorStop(i/5,s));
    arc(c,0,0,r*.978,0,TAU,rim,r*.042);
    arc(c,0,0,r*.92,.48,1.86,'#ffd3f2a6',r*.054);
    arc(c,0,0,r*.887,3.78,4.28,'#ffffffed',r*.083);
    arc(c,0,0,r*.904,4.42,4.49,'white',r*.056);
    arc(c,0,0,r*.888,2.3,2.89,'#80ffff',r*.04);
    arc(c,0,0,r*.858,.16,.59,'#fffbd9',r*.035);
    ell(c,.34*r,.79*r, .075*r,.038*r,'#fffff5',null,0,-.5);
    twinkle(c,r*.8,-r*.59,r*(.077+.045*Math.sin(5*t)),'white',.1*t);
  }
  E.defProp('suds',{w:600,h:600,shadow:false,stretch:false,layer:2000,
    anchors:P=>P.opts.centered ? {center:[0,0]} : {},
    draw(c,P){
    c.translate(0,P.opts.centered ? 0 : -300); const k = 1+.012*Math.sin(5*P.t+P.seed);
    c.scale(k,1/k); soap(c,296,P.t);
  }});
  E.defProp('stand',{w:490,h:246,anchors:()=>({top:[0,-239]}),draw(c){
    ell(c,0,-17,158,22,teal,ink,7);
    smooth(c,[[-38,-197],[38,-197],[43,-64],[136,-25],[0,-13],[-136,-25],[-43,-64]]);
    paint(c,'#5eddd4',ink,6); ell(c,0,-133,54,29,'#fcad2e',ink,6);
    rr(c,-190,-231,380,50,22,teal,ink,6); rr(c,-245,-250,490,36,18,'#74f4de',ink,7);
    line(c,[[-218,-239],[211,-239]],cream,6);
    for(let i=-3;i<=3;i++) ell(c,i*50,-197,7,7,'#ffca46');
  }});
  E.defProp('bowl',{w:392,h:174,params:{full:0},draw(c,P) {
    rr(c,-90,-39,180,38,16,teal,ink,7);
    c.beginPath(); c.moveTo(-185,-144); c.bezierCurveTo(-155,19,155,19,185,-144); c.closePath();
    paint(c,'#158eac',ink,8);
    c.beginPath(); c.moveTo(-175,-144); c.bezierCurveTo(-123,5,114,-25,127,-144); c.closePath(); paint(c,'#3bd9db');
    rr(c,-198,-176,396,41,20,cream,ink,8);
    for (let x=-1;x<=1;x++) heart(c,x*88,-91-13*x*x,23,cream);
    if(P.full) for(let i=-1;i<=1;i++) ell(c,i*90,-174,65,35+(1-i*i)*29,cream);
  }});
  E.defProp('pin',{w:395,h:110,draw(c){
    rr(c,-195,-73,390,36,18,'#ff5859',ink,7); rr(c,-130,-107,260,105,35,'#d47437',ink,7);
    rr(c,-125,-102,245,81,30,'#ffce7b'); line(c,[[-91,-86],[66,-86]],cream,8);
    for (let i=-1;i<=1;i++) heart(c,60*i,-50,15,'#d88249');
  }});
  E.defProp('orange',{w:120,h:118,draw(c){
    ell(c,0,-59,58,56,'#ed7826',ink,6); ell(c,-6,-67,49,44,'#ffb321');
    ell(c,-27,-84,13,6,'#ffe792',null,0,-.72);
    ell(c,16,-115,26,10,'#69cf59','#3e5334',4,-.4);
    for(const x of [0,12,20]) ell(c,x,-45+9*Math.sin(x*2),3,3,'#ed7826');
  }});
  E.defProp('crateCove',{w:410,h:244,draw(c){
    for(let i=0;i<3;i++) rr(c,-194,-76*(i+1),388,77,10,i===1?'#f8ac58':'#f5ba6e',ink,6);
    for(const x of [-204,156]){
      rr(c,x,-240,48,242,9,'#cc753a',ink,6);
      for(const y of [-20,-210]) ell(c,x+24,y,7,7,'#ffe79e',ink,3);
    }
    ell(c,0,-112,98,72,cream,'#aa582b',4); c.translate(0,-52); E.props.orange.draw(c);
  }});
  E.defProp('buoy',{w:490,h:490,stretch:false,draw(c) {
    c.translate(0,-245);
    glaze(c,241,155,'#fffde6','#37357a',7);
    for(let i=0;i<4;i++) { arc(c,0,0,198,-.4,.4,'#ff504f',80); c.rotate(Math.PI/2); }
    arc(c,0,0,220,3.6,5.2,'#ffffff99',10);
    arc(c,0,0,171,0,TAU,'#92266033',22);
  }});
  return { soap, donut };
};
