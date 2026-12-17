// Croissant Cove's tiny sailor. Match the centre anchor to a ring's centre
// for a peek through the hole, or put the ring behind him for a shell.
const { Path2D } = require('@napi-rs/canvas');

module.exports = function crab(E, T) {
  const { ell, paint, line } = T.K;
  const { sin, cos, abs, max } = Math;
  const ink = '#482039', dark = '#30182e', coral = '#ff5e54', light = '#ff9567';
  const trim = '#206997', cream = '#fff8df', sides = [-1, 1];
  const paths = new Map();
  function path(c, d, fill, stroke = null, lw = 4) {
    if (!paths.has(d)) paths.set(d, new Path2D(d));
    const p = paths.get(d);
    if (fill) { c.fillStyle = fill; c.fill(p); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(p); }
  }
  function sailor(c) {
    path(c, 'M-22-7C-51-21-24-37-2-36C28-39 44-20 22-8Z', cream, ink);
    path(c, 'M-25-17Q20-11 31-24Q34-12 23-9H-22Z', '#bbecfa');
    path(c, 'M-25-15Q-2-8 24-16L21-3Q3 5-20-2Z',trim,ink,3.5);
    path(c,'M-16-8Q0-4 16-9',null,'#68e3e7',2);
    path(c,'M-2-30V-19M-10-26Q-2-12 7-26',null,trim,3.3);
    ell(c,-2,-31,3,3,cream,trim,3);
  }
  function claw(c, t, pinch, side, move) {
    c.save(); c.scale(side,1);
    const lift = pinch*32 + 3*sin(5*t+side) + 3*move*sin(21*t+side);
    const arm = [[39,-40],[72,-34-lift*0.5],[88,-56-lift]];
    line(c, arm, ink, 19); line(c, arm, '#e83b4e', 11);
    c.translate(89,-59-lift);
    c.rotate(0.55-0.68*pinch+0.1*sin(6*t-side));
    // The smaller finger pivots toward the fixed outer claw.
    c.save(); c.rotate(-0.05+pinch*(0.17+0.17*cos(27*t)));
    path(c,'M-5 11C-24 9-30-17-14-29Q-6-26 3-7L9 8Z',light,ink);
    c.restore();
    path(c,'M-18 6C-17 0-7 0-2-7Q4-12 11-32C25-31 34 10 10 18Q-12 26-18 6Z',coral,ink);
    path(c,'M-14 5Q9 12 23-5Q19 18 2 17Q-11 17-14 5Z','#df2d4e');
    ell(c,15,-16,3.5,7,'#ffb78f',null,0,-0.3);
    c.restore();
  }
  function eye(c,t,side,dx,dy,blink) {
    const x = side*(25+1.2*sin(3*t)), y = -94+2*sin(5*t+side);
    line(c,[[x*0.71,-66],[x,y]],ink,18);
    line(c,[[x*0.71,-66],[x,y]],coral,10);
    c.save(); c.translate(x,y);
    ell(c,0,0,23,24,coral,ink,4.2);
    if (blink>0.67) {
      path(c,'M-15 3Q0-10 15 3',null,ink,4);
      c.restore(); return;
    }
    c.scale(1,max(0.07,1-blink));
    ell(c,0,0,21,22,'#fffdf1');
    c.translate(-side*2+6*dx,5*dy);
    ell(c,0,0,13,15,'#834148',dark,2.8);
    ell(c,0,-2,12,12,dark);
    ell(c,-5,-6,5.5,5.5,'white');
    ell(c,4,3,2.6,2.6,'white');
    c.restore();
  }
  E.defProp('crab', {
    w:230,h:150,stretch:false,params:{ pinch:0,happy:0,lx:0,ly:0 },
    anchors:()=>({head:[0,-105],face:[0,-77],mouth:[0,-48]}),
    draw(c,P) {
      const {t} = P, mov = T.clamp(abs(P.vx)/185), happy=T.clamp(P.happy), p=T.clamp(P.pinch);
      const step=26*t, bob=1.8*sin(t*4) - 3.3*mov*abs(sin(step));
      c.lineJoin=c.lineCap='round';
      for(const d of sides) for(let i=2;i>=0;i--){
        const a=step+i*2.12+d*0.9;
        const end=d*(28+i*23)+mov*11*sin(a), lift=mov*max(0,cos(a))*15;
        const leg = [[d*(21+i*12),-30+bob],[d*(27+i*20)+mov*4*sin(a),-32-lift*0.6],[end,-6-lift]];
        line(c,leg,ink,14); line(c,leg,i===1?coral:'#e8394e',6);
      }
      c.translate(0,bob);
      for(const d of sides) claw(c,t,p,d,mov);
      path(c,'M-61-47C-60-92 60-92 61-47Q61-13 0-15Q-61-13-61-47Z','#de3452',ink);
      ell(c,-1,-50,58,26,coral);
      ell(c,0,-35,40,16,'#ff936d');
      for(const d of sides) {
        ell(c,d*37,-51,12,7,'#ffb184');
        for(let i=0;i<3;i++) ell(c,d*(30+i*6),-51+(i%2?0:-3),1.6,1.6,'#fff0ae');
      }
      c.beginPath(); c.moveTo(-15,-52); c.quadraticCurveTo(0,-45,15,-52);
      c.bezierCurveTo(11,-43+17*happy,-11,-43+17*happy,-15,-52);
      paint(c,ink, ink,3.8);
      if(happy>0.25) ell(c,0,-42+5*happy,8*happy,4*happy,'#ff7590');
      const blink=max(0,1-abs((t+P.seed*0.01)%3.21-1.39)*11.4);
      for(const d of sides) eye(c,t,d,P.lx,P.ly,blink);
      c.translate(-2,-112); c.rotate(-0.14+0.06*sin(t*4)-0.12*mov*sin(step));
      sailor(c);
    }
  });
};
