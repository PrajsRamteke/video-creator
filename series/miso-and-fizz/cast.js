// Miso & Fizz. All paths use local model coordinates. Positive x is the
// direction of travel, even when the stage mirrors a character to face left.
const { Path2D } = require('@napi-rs/canvas');

module.exports = function cast(E, T) {
  const { K, CH, WHO, RIG, clamp, TAU, rad, tinter } = T;
  const { ell, paint, line, vgrad, mixc } = K;
  const { sin, cos, max, min, abs } = Math;
  const ink = '#432335', dark = '#2c1c30', cream = '#fff3d6';
  CH.miso = { walk: 360, run: 1130, step: 132, h: 490, w: 315, voice: 'miso' };
  CH.fizz = { walk: 270, run: 940, step: 83, h: 265, w: 215, voice: 'fizz' };
  WHO.miso = { f0: 217, fs: 1.06, lv: 'a', rate: 1.06 };
  WHO.fizz = { f0: 435, fs: 1.46, lv: 'i', rate: 0.86 };

  const paths = new Map();
  // Only constant drawings are cached. Animated shapes are drawn directly.
  const shape = d => {
    if (!paths.has(d)) paths.set(d, new Path2D(d));
    return paths.get(d);
  };
  function path(c, d, fill, stroke = null, w = 5) {
    const p = shape(d);
    if (fill) { c.fillStyle = fill; c.fill(p); }
    if (stroke) {
      c.lineJoin = c.lineCap = 'round';
      c.lineWidth = w; c.strokeStyle = stroke; c.stroke(p);
    }
  }
  function quadratic(c, x, y, cx, cy, endX, endY, col, w) {
    c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(cx, cy, endX, endY);
    paint(c, null, col, w);
  }
  const sides = [-1, 1];
  function local(c, x, y, a = 0, sx = 1, sy = 1) {
    c.save(); c.translate(x, y); c.rotate(a); c.scale(sx, sy);
  }
  const place = (x, y, a) => (u, v) => [x + u * cos(a) - v * sin(a), y + u * sin(a) + v * cos(a)];

  // Each eye is a lens clipped with two independent lids. The coloured iris
  // and the pupil can track a target even when the brow narrows to a squint.
  function eye(c, P, side, x, y, r, dragon) {
    const F = P.F, style = F.style;
    const size = clamp(F.es, .6, 1.45), blink = clamp(P.blink);
    const open = clamp(F.eo, 0, 1.16) * (1 - blink);
    const w = r * size, h = w * 1.1 * open;
    const lw = r * .145;
    const foreshorten = max(0, side*P.turn);
    local(c, x, y,0,1-foreshorten*foreshorten*.26,1);
    if (style === 'x') {
      line(c, [[-side*w*.66,-w*.72],[side*w*.55,0],[-side*w*.66,w*.72]], dark, lw*1.65);
    } else if (open < .14) {
      const dir = F.ec < 0 || blink > .4 ? 1 : -1;
      quadratic(c, -.82*w,-dir*w*.12, 0,dir*w*.78,.82*w,-dir*w*.12,dark,lw*1.65);
    } else {
      // Use the same outline for the lid edge and the clipping boundary.
      c.save(); c.beginPath(); c.ellipse(0,0,w,h,0,0,TAU); c.clip();
      const base = h * (-1.03 + 1.9*F.lid);
      const l = base - side * F.la*h*.62, u = base + side * F.la*h*.62;
      const b = h * (1.14 - 1.5*F.lo);
      c.beginPath(); c.moveTo(-w*1.1,l); c.quadraticCurveTo(0,base - .16*h,1.1*w,u);
      c.lineTo(w*1.1,b+h*.25); c.quadraticCurveTo(0,b-.28*h,-1.1*w,b+h*.25); c.closePath();
      paint(c, '#fffefa'); c.clip();
      ell(c, 0,-h*1.3,w*1.5,h*.62,'#ece8fa');
      if (style === 'heart') K.heart(c,0,1,w*.82,'#ff4482','#b5215c',lw*.72);
      else if (style === 'star') K.star(c,0,0,w*.9,'#ffe559','#cf7221',lw*.72,5,.58,P.t*2);
      else if (style === 'spiral') K.spiral(c,0,0,w*.87,ink,lw,-P.t*9*side);
      else {
        const pr = w * clamp(.73 * F.ps,.13,.95);
        // Actors sometimes look diagonally with lx and ly both at ±1.
        // Constrain the gaze to the visible ellipse instead of its bounds.
        const dx = F.lx + P.turn*.13, dy = F.ly;
        const distance = max(1,Math.hypot(dx,dy));
        const px = dx/distance*(w*.82-pr*.66) - side*w*.06;
        const aperture = Math.sqrt(max(0,1-(px/w)**2))*h;
        const top = max(-aperture,base + side*F.la*h*.56*px/w - h*.06);
        const bot = min(aperture,b+h*.22*(px/w)**2);
        const center = (top+bot)*.5;
        const py = center + dy/distance*max(0,(bot-top)*.41-pr*.52);
        const iris = dragon ? '#0e97a6' : '#bb5a2b';
        ell(c,px,py,pr,pr*1.1,dark);
        ell(c,px,py+.17*pr,pr*.87,pr*.81,iris);
        ell(c,px,py-.13*pr,pr*.83,pr*.83,dark);
        ell(c,px-pr*.32,py-pr*.47,pr*.33,pr*.33,'white');
        ell(c,px+pr*.42,py+.33*pr,pr*.145,pr*.145,'#fffbeb');
        if (F.shine > .05) {
          c.save(); c.globalAlpha *= clamp(F.shine);
          K.twinkle(c,px+.45*pr,py-.42*pr,.35*pr,'white',P.t);
          ell(c,px,py+pr*(.58+.08*sin(P.t*7)),pr*.7,pr*.19,'#dafaff'); c.restore();
        }
      }
      c.restore();
      const lid = base + 1.03*h;
      if (lid > .01 || abs(F.la) > .03 || F.lo > .01) {
        // Restore the two curved edges where they intersect the white.
        c.save(); c.beginPath(); c.ellipse(0,0,w+lw*.3,h+lw*.3,0,0,TAU); c.clip();
        quadratic(c,-1.1*w,l,0,base-.16*h,w*1.1,u,dark,lw*1.5);
        quadratic(c,-1.1*w,b+.25*h,0,b-.28*h,w*1.1,b+.25*h,dark,lw*1.25);
        c.restore();
      }
      // Partial outlines for half-closed eyes, with a heavier upper lash.
      c.save(); c.beginPath(); c.moveTo(-w*1.1,l-lw*.65);
      c.quadraticCurveTo(0,base-.16*h-lw*.65,w*1.1,u-lw*.65);
      c.lineTo(w*1.1,b+.25*h+lw*.55); c.quadraticCurveTo(0,b-.28*h+lw*.55,-w*1.1,b+.25*h+lw*.55);
      c.closePath(); c.clip(); ell(c,0,0,w,h,null,dark,lw);
      c.beginPath(); c.ellipse(0,0,w,h,0,Math.PI*1.12,Math.PI*1.88); paint(c,null,dark,lw*1.45);
      c.restore();
    }
    const rise = min(r*1.9, r*1.52 + F.by*r*.36 + F.asym*side*r*.35);
    const angle = F.ba*.5;
    local(c,0,-rise, side*angle,side*r/31,r/31);
    path(c,'M-19 3 Q-23 -2 -16 -7 Q1 -17 21 0 Q23 4 18 3 Q1 -4 -11 5 Q-16 9 -19 3Z',dragon ? '#18505a' : '#642b33');
    c.restore(); c.restore();
  }

  // Mouth blends from a delicate double curve into a pear shaped open pose.
  function mouth(c, P, x, y, r, dragon) {
    const F = P.F, talk = clamp(P.val ? P.val('talk') : 0);
    const open = .5+.36*sin(P.t*TAU*5.22+P.seed)+.14*sin(P.t*TAU*2.63);
    const w = r * clamp(F.mw,.22,1.38) * (1-.18*P.turn*P.turn);
    const h = r * clamp(F.mo*(1-talk*.42) + talk*open*.81,0,1.42);
    const sm = clamp(F.sm,-1,1), curl = sm*w*.41, lw = r*.146;
    local(c,x,y);
    if (h < r*.075) {
      if (F.wv > .1) {
        c.beginPath(); for (let i = 0; i <= 28; i++) {
          const p = i/14-1; c[i ? 'lineTo' : 'moveTo'](p*w, -curl*p*p + sin(p*9+P.t*22)*F.wv*3);
        }
      } else {
        c.beginPath(); c.moveTo(-w,-curl);
        const dip = max(0,curl)*.68;
        c.quadraticCurveTo(-w*.54,curl*.82,0,-dip*.56); c.quadraticCurveTo(w*.54,curl*.82,w,-curl);
      }
      paint(c,null,dark,lw*1.13);
    } else if (F.mw < .6 && abs(F.sm) < .18) {
      const ry = h*.71;
      c.save(); ell(c,0,h*.23,w*.76,ry,'#64223c'); c.clip();
      ell(c,-w*.13,h*.93,w*.78,h*.38,'#ff8795'); c.restore();
      ell(c,0,h*.23,w*.76,ry,null,dark,lw);
    } else {
      const top = -h*.25, bot = h*.84, yc = -curl + h*.09;
      const round = clamp(1.05-abs(sm)*.68);
      const opening = () => {
        c.beginPath(); c.moveTo(-w,yc);
        c.bezierCurveTo(-w-round*.1*w,top + (top-yc)*.33,w+round*.1*w,top+(top-yc)*.33,w,yc);
        c.bezierCurveTo(w*.72,bot+(bot-yc)*.33,-w*.72,bot+(bot-yc)*.33,-w,yc);
        c.closePath();
      };
      c.save(); opening(); paint(c,'#6c2035'); c.clip();
      ell(c,-.12*w,bot,w*.76,h*.48,'#ff7c8c');
      ell(c,-.25*w,bot-.28*h,w*.22,h*.08,'#ffb1a5');
      if (F.te > .07) {
        if (F.te >= .9 && F.mo < .9) {
          opening(); paint(c,'#fffdf2');
          quadratic(c,-w,yc,0,h*.54-yc,w,yc,'#d9c2bb',lw*.68);
        } else { opening(); paint(c,null,'#fffdf2',r*.5*clamp(F.te)); }
      } else if (dragon && F.mw>.65 && F.sm>.15) {
        for (const s of sides) {
          const k = min(h*.57,w*.35);
          c.beginPath(); c.moveTo(s*w*.34,top-k*.35); c.quadraticCurveTo(s*w*.52,top+k*2,s*w*.75,top-k);
          paint(c,'white');
        }
      }
      c.restore(); opening(); paint(c,null,dark,lw);
      if (F.tg > .55 && F.te < .8) {
        const d = r*(F.tg-.55)*1.5;
        c.beginPath(); c.moveTo(-w*.18,bot-h*.22); c.bezierCurveTo(-w*.25,bot+d,w*.52,bot+d,w*.46,bot-h*.2);
        paint(c,'#ff7a91',ink,lw*.85);
      }
    }
    c.restore();
  }

  // The paws and the attachment points share one forward kinematics pass.
  // Fold negative poses inward and round the elbow to keep both palms visible.
  function limb(P, s, x, y, len, gait) {
    const angle = s > 0 ? P.armR : P.armL;
    // Keep a hand with an explicit gesture (e.g. carrying a platter) steady.
    const swing = gait * clamp(1-abs(angle-12)/36);
    const a = rad(angle < 0 ? max(-149,angle*2.64 + 8) : angle*.82+9);
    const reach = len * (1-.39*clamp(-angle/34) + .39*clamp((-angle-36)/21));
    const hand = [x + s*sin(a)*reach,y + cos(a)*reach];
    const bend = clamp((8-angle)/32)*len*.42 + len*.09;
    const elbow = [(x+hand[0])*.5+s*bend*cos(a),(y+hand[1])*.5-bend*sin(a)];
    if (angle < -35) {
      const fold = clamp((-angle-35)/18);
      elbow[0] += s*len*.76*fold;
      elbow[1] += len*.24*fold;
    }
    if (swing > 0) {
      const phase = -s*cos(P.walk*TAU-.22);
      const walk = clamp(1-abs(P.vx)/940 - (P.val ? abs(P.val('lean'))*4.8 : 0));
      const step = phase*(1-walk*.34);
      x *= 1-swing*.33;
      hand[0] += (x + len*step - hand[0])*swing;
      hand[1] += (y + len*(.7-.31*step-.35*abs(step)) - hand[1])*swing;
      elbow[0] += (x + len*(step*.51-.34) - elbow[0])*swing;
      elbow[1] += (y + len*(.8-.32*abs(step)) - elbow[1])*swing;
    }
    return { x,y,s,hand,elbow,angle };
  }
  function paw(c, A, col, shade, dragon) {
    const { x,y,hand:[u,v],elbow:[a,b],s } = A;
    const r = dragon ? 15 : 29, lw = dragon ? 4.7 : 6;
    const arc = (dx,dy,color,w) => quadratic(c,x+dx,y+dy,a+dx,b+dy,u+dx,v+dy,color,w);
    arc(0,0,ink,r*1.78+lw*2); ell(c,u,v,r*1.06,r,ink,ink,lw*1.8);
    arc(0,0,shade,r*1.78); ell(c,u,v,r*1.06,r,shade);
    arc(-r*.09,-r*.13,col,r*1.47); ell(c,u-r*.11,v-r*.11,r*.92,r*.86,col);
    local(c,u,v,Math.atan2(v-b,u-a)-Math.PI/2,s*r/29,r/29);
    path(c,'M-9 26 Q-11 18 -8 15 M8 26 Q6 20 9 17',null,shade,4);
    path(c,'M-23 5 Q-22 -6 -12 -7 Q-7 -7 -10 -3 Q-17 1 -18 7Z','rgba(255,251,221,.2)');
    c.restore();
  }

  function feet(c, P, bob, fur, shade, dragon, fly) {
    const scale = dragon ? .59 : 1, stride = dragon ? 41.5 : 66;
    const run = clamp(max(abs(P.vx)/1000, P.val ? abs(P.val('lean'))*5 : 0));
    const gait = P.gait*(1-fly);
    for (const s of [1,-1]) {
      // Heel strike through toe-off moves backward in stage space. Recover
      // on an arc so the planted paw does not skate forward on the floor.
      const phase = (P.walk+(s>0 ? 0 : .5))%1, ph = phase*TAU;
      const lift = max(0,-sin(ph))*gait;
      const contact = phase < .5 ? 1-4*phase : cos(ph);
      const fw = (contact + (cos(ph)-contact)*run)*gait*stride*(1+run*.28);
      const x = scale*(s*49*(1-gait*.78) + 5) + fw - fly*(s<0 ? 34 : 14);
      const air = max(0,1-abs(sin(ph))*2.2)*run*gait;
      const y = scale*(-18 - lift*29 - air*13 + s*fly*8 - fly*6);
      const hip = s*43*scale;
      quadratic(c,hip,-60*scale+bob,hip+fw*.32,-41*scale+bob,x,y,ink,scale*55);
      quadratic(c,hip,-60*scale+bob,hip+fw*.32,-41*scale+bob,x,y,shade,scale*43);
      local(c,x,y,-.81*lift*cos(ph)+.66*fly-.37*air*cos(ph),scale,scale);
      path(c,'M-26 7 Q-32 -18 -5 -23 C18 -28 42 -15 38 6 Q36 20 5 18 Q-23 20 -26 7Z',shade,ink,6);
      path(c,'M-24 3 Q-25 -23 6 -20 Q35 -19 35 3 Q9 14 -24 3Z',fur);
      path(c,'M16 3 Q16 -4 12 -5 M29 -1 Q27 -8 23 -8',null,shade,4);
      c.restore();
    }
  }

  function brushTail(c, P, C, bob) {
    const sway = .13*sin(P.t*2.9+P.seed) + .07*P.gait*sin(P.walk*TAU-.5);
    const lag = clamp(P.vy/5800,-.14,.22) - clamp(P.vx/12500,0,.08);
    local(c,-57,-68+bob,sway+lag);
    const d = 'M26 -27 C-44 -3 -71 -70 -88 -116 C-114 -186 -157 -203 -179 -181 Q-215 -188 -236 -158 L-220 -157 C-283 -109 -219 -2 -135 19 C-94 33 -33 37 22 14Z';
    path(c,d,C('#f25b33'));
    c.save(); c.clip(shape(d));
    path(c,'M-250 -203 L-126 -219 Q-189 -160 -145 -112 Q-198 -107 -257 -48Z M-202 -3 Q-158 -93 -95 -97 L-76 -55 Q-139 -40 -130 26Z M-75 47 Q-108 -33 -40 -48 L-19 -35 Q-58 -2 -31 40Z',C('#9c3841'));
    path(c,'M-265 -91 Q-178 17 -67 3 L23 0 L33 61 L-269 60Z','rgba(72,22,58,.24)');
    path(c,'M-245 -84 Q-242 -205 -144 -178 Q-206 -177 -245 -84Z','rgba(255,226,144,.47)');
    c.restore(); path(c,d,null,ink,6); c.restore();
  }

  function toque(c, P, C, phase) {
    const drift = clamp(-P.vx*.00009,-.15,.05) + .05*sin(phase-.9)*P.gait;
    local(c,-8,-87,-.12 + drift,1,1 + clamp(-P.vy*.00008,-.12,.12));
    path(c,'M-56 -10 C-102 -20 -87 -72 -47 -68 C-36 -102 19 -107 33 -79 C76 -89 98 -37 60 -20 L56 8 L-50 6Z',C('#d7d4ec'),ink,6);
    path(c,'M-56 -27 C-81 -32 -86 -65 -46 -65 Q-43 -54 -35 -48 C-45 -85 -4 -109 26 -77 Q36 -66 30 -56 Q44 -63 36 -75 C78 -81 83 -36 51 -28 L42 -25 Q52 -38 44 -46 Q46 -35 30 -27 Q21 -30 8 -27 Q19 -40 11 -53 Q10 -38 -10 -27 L-25 -26 Q-38 -40 -46 -38 Q-39 -33 -39 -26Z',C('#fffdfa'));
    path(c,'M-59 -19 Q-57 -25 -49 -25 Q12 -31 57 -24 Q63 -23 62 -15 L59 5 Q57 10 47 8 Q-3 2 -51 9 Q-58 8 -59 1Z',C('#fffaf2'),ink,5);
    path(c,'M-54 -9 Q-5 -17 58 -10',null,C('#38b6b5'),6);
    c.restore();
  }

  function pandaHead(c, P, C, tx, phase) {
    const t = P.t, F = P.F;
    for (const s of sides) {
      const twitch = Math.pow(max(0,sin(t*2.1+s*.84+P.seed)),26);
      local(c,s*91+tx*.29,-59,s*(.08+.25*twitch + .1*P.gait*sin(phase)),s*(1-s*P.turn*.13),1);
      path(c,'M-38 -9 C-29 -55 42 -95 53 -65 C62 -46 66 10 36 28Z',C(cream),ink,6);
      path(c,'M-14 -5 C-3 -32 39 -66 42 -45 Q51 -6 24 17Z',C('#6f3141'));
      path(c,'M-7 0 Q33 -41 37 -28 Q38 -2 19 15Z',C('#ff8f82'));
      path(c,'M1 -8 L9 -25 L17 -10 L29 -19 L27 0Z',C('#ffdfb2'));
      c.restore();
    }
    const head = 'M-135 -13 C-126 -77 -85 -107 -3 -107 C76 -107 126 -74 135 -10 Q146 0 157 7 L144 14 Q155 21 161 35 Q155 32 145 33 C128 90 66 104 0 104 C-67 104 -124 89 -146 38 L-162 39 Q-161 25 -146 17 L-160 11 Q-145 1 -135 -13Z';
    path(c,head,vgrad(c,-90,73,[C('#ff9036'),C('#ff672b'),C('#d44239')]));
    c.save(); c.clip(shape(head));
    path(c,'M-159 21 Q-147 -83 -55 -98 C-115 -77 -115 -31 -146 6Z',C('#ffbd65'));
    c.translate(tx,0);
    // Reddish chocolate tear marks and pale whisker fans.
    for (const s of sides) {
      local(c,0,0,0,s*(1-s*P.turn*.21),1);
      path(c,'M26 5 Q52 -69 101 -6 L95 27 L119 77 L88 108 L41 52Z',C('#a33531'));
      path(c,'M51 75 C119 42 61 -40 141 -42 Q123 -32 124 -24 Q155 -37 205 -12 L230 107 L67 110Z',C('#ffefce'));
      c.restore();
    }
    local(c,tx*.13,0,0,1-P.turn*P.turn*.12,1);
    path(c,'M-106 92 C-90 86 -81 60 -74 42 Q-67 23 -41 24 C-23 24 -29 6 0 6 C26 6 23 24 42 24 Q68 24 74 42 Q81 60 108 95 L80 117 L-89 117Z',C('#fff4d9'));
    c.restore();
    path(c,'M-188 11 Q-112 108 -5 89 C112 92 151 32 192 2 L200 161 L-180 158Z','rgba(156,53,48,.18)');
    c.restore(); path(c,head,null,ink,6.5);
    local(c,tx*.41,0); toque(c,P,C,phase); c.restore();
    for (const s of sides) {
      const ex = tx+s*56*(1-.19*P.turn*P.turn), ey = -7;
      const k = 1-max(0,s*P.turn)*.57;
      ell(c,ex,ey-41,27*(1-.21*P.turn*s),14,C('#ffe8b3'),null,0,s*.13);
      eye(c,P,s,ex,ey,32*(1-s*P.turn*.04),false);
      const bx = tx*.57+s*104;
      ell(c,bx,38,k*(21+F.bl*6),11+F.bl*4,mixc('#ffaf85','#ff6988',F.bl),null,0,-s*.13);
      for (const d of [-1,0,1]) line(c,[[bx+d*8*k-2,41],[bx+d*8*k+2,35]],'#eb7164',2.6*k);
    }
    local(c,tx*1.24,20-F.sm*2);
    path(c,'M-18 -4 Q-17 -14 2 -13 Q22 -13 19 -3 Q17 6 2 11 Q-11 11 -18 -4Z',dark,ink,2);
    ell(c,-4,-6,7,3,'#b67f7a',null,0,-.15); c.restore();
    mouth(c,P,tx*1.18,48,36,false);
  }

  RIG.miso = P => {
    const V = P.val || (()=>0), C = tinter(P);
    const ph = P.walk*TAU, t = P.t, g = P.gait, tx = P.turn*55;
    const breath = sin(t*3+P.seed);
    const bob = -g*(1-cos(2*ph))*7 + breath*2.6;
    const hx = sin(ph)*g*13 + sin(t*1.8+P.seed)*1.7;
    const hy = -312+bob+breath*1.6;
    const tilt = rad(V('tilt')) + .038*g*sin(ph-.6) + .019*sin(t*2.1+P.seed);
    const at = place(hx,hy,tilt);
    const arms = sides.map(s => limb(P,s,s*77,-165+bob,113,g));
    const fur = C('#743843'), dk = C('#512738');
    return {
      h:490, w:315,
      anchors: { head:at(tx*.41,-169),top:at(tx*.41-10,-181),face:at(tx,0),nose:at(tx*1.24,20),mouth:at(tx*1.18,48),
        center:[0,-231+bob],feet:[0,0],handL:arms[0].hand,handR:arms[1].hand },
      draw(c) {
        brushTail(c,P,C,bob);
        feet(c,P,bob,fur,dk,false,0);
        if (arms[1].angle<=120 && arms[1].angle>=0) paw(c,arms[1],fur,dk,false);
        local(c,0,bob);
        path(c,'M-64 -209 Q-104 -146 -104 -82 C-104 -6 93 -13 103 -74 Q110 -134 66 -209Z',dk,ink,6);
        const cloth = 'M-41 -223 Q-44 -141 -100 -122 L-112 -64 Q-5 -13 112 -64 L101 -122 Q71 -138 69 -224Z';
        path(c,cloth,vgrad(c,-174,-50,[C('#15788c'),C('#1dbaaf')]),ink,6);
        c.save(); c.clip(shape(cloth));
        path(c,'M-113 -126 Q-66 -75 10 -68 Q84 -66 115 -89 L134 -23 L-119 -20Z',C('#15899a'));
        path(c,'M-120 -85 Q0 -29 122 -87',null,C('#fdf2c6'),5);
        local(c,tx*.6,-109);
        path(c,'M-41 -20 Q0 -16 39 -20 C44 41 -41 44 -41 -20Z',C('#1d9d9f'),C('#14667c'),3.5);
        path(c,'M-39 -18 Q2 -15 37 -18',null,C('#67e4ce'),4);
        K.heart(c,0,1,15,C('#ffdb64'),C('#fffae0'),3);
        c.restore();
        for (const s of sides) {
          ell(c,tx*.6+s*48,-160,9,9,C('#ffbe43'),C('#715041'),3.5);
          ell(c,tx*.6+s*48-2,-163,4,3,C('#fff5bd'));
        }
        c.restore();
        path(c,'M-80 -220 L75 -226 Q69 -193 25 -174 Q-56 -181 -80 -220Z',C('#ffb734'),ink,5);
        path(c,'M-20 -192 L-54 -158 L-34 -161 L-25 -151 L-9 -187Z',C('#ffcd45'),ink,4);
        c.restore();
        // A raised palm clears the cheek, a lowered one tucks behind it.
        for (const a of arms) if ((a.s<0 || a.angle<0) && a.angle<=120 && a.angle>=-32) paw(c,a,fur,dk,false);
        local(c,hx,hy,tilt); pandaHead(c,P,C,tx,ph); c.restore();
        for (const a of arms) if (a.angle > 120 || a.angle < -32) paw(c,a,fur,dk,false);
      },
    };
  };

  function rudder(c, P, C, bob, fly) {
    const wave = sin(4.3*P.t+P.seed);
    const flow = fly*.12 + clamp(-P.vx/3100,-.27,.22) + clamp(P.vy/2900,-.23,.25);
    local(c,-30,-41+bob,.1*wave+flow);
    const d = 'M30 -17 Q-38 20 -76 -23 Q-81 -30 -88 -25 Q-94 -17 -80 -4 Q-37 37 17 21Z';
    path(c,d,C('#21c7be'),ink,5);
    path(c,'M6 18 Q-42 30 -77 -4 Q-44 21 11 6Z',C('#138ba7'));
    local(c,-82,-21,.18*sin(P.t*4.3+P.seed-.9));
    path(c,'M-2 5 C-4 -7 -37 2 -33 -36 Q-25 -31 -19 -34 Q-2 -44 -2 -55 C17 -38 9 -15 -2 5Z',C('#ff9364'),ink,4.2);
    path(c,'M-6 -6 Q-10 -19 -26 -30 Q-11 -25 -3 -42 Q3 -26 -6 -6Z',C('#ffda6e'));
    c.restore(); c.restore();
  }
  function sails(c, P, C, bob, fly) {
    // The tip folds late at the end of each upstroke. The root stays on the
    // shoulder as the dragon leans into a gust or the body bobs while walking.
    const cycle = TAU*P.t*3.91+P.seed;
    for (const s of sides) {
      const flap = sin(cycle+s*.13);
      const angle = -.49+.07*cos(P.t*3.4)+fly*(.69+flap*.72);
      local(c,s*30,-86+bob,.16*s*P.turn,s*(.8+fly*.31-.13*s*P.turn),.87+fly*.18);
      c.rotate(-angle);
      local(c,0,0,0,1,1+fly*.2*cos(cycle-.66));
      const wing = 'M-6 -1 C13 -41 46 -74 96 -48 Q81 -41 79 -24 Q107 -23 107 -5 Q85 -13 70 7 Q36 -1 21 24 Q14 8 -6 -1Z';
      path(c,wing,C('#ff8878'),ink,5);
      path(c,'M1 -3 Q37 -65 89 -47 Q50 -42 42 -9 Q22 -1 21 12 Q16 0 1 -3Z',C('#ffd884'));
      path(c,'M44 -12 Q51 -37 84 -45 Q72 -33 74 -25 Q56 -25 44 -12Z M50 -9 Q71 -29 99 -10 Q80 -14 69 1 Q62 -6 50 -9Z',C('#ffb48b'));
      path(c,'M19 8 Q40 -21 79 -24 M34 -7 Q47 -38 89 -46',null,C('#b95158'),3.5);
      c.restore(); c.restore();
    }
  }

  function dragonHead(c, P, C, tx, puff) {
    const F = P.F, t = P.t;
    for (const s of sides) {
      // Honey-coloured curled horns.
      local(c,s*46+tx*.42,-47,-.07*s,s*(1-.17*P.turn*s),1);
      path(c,'M-14 -4 C-3 -32 17 -28 16 -57 C45 -51 39 -17 17 6Z',C('#ff9939'),ink,4.5);
      path(c,'M-8 -8 C4 -31 21 -27 18 -53 Q40 -34 6 -5Z',C('#ffe468'));
      path(c,'M8 -29 Q14 -16 27 -18',null,C('#c86737'),3.4);
      ell(c,23,-41,3,5,'#fff7c8',null,0,-.32); c.restore();
      // Foldable gill fins.
      local(c,s*74,-14,s*(.12*sin(t*5+P.seed)+.14*F.ba),s*(1-.38*P.turn*s),1);
      path(c,'M-3 -11 Q19 -33 41 -25 Q45 -6 32 2 Q38 3 41 9 Q33 25 4 18Z',C('#35cebf'),ink,4.5);
      path(c,'M8 -2 Q23 -19 35 -19 Q33 -6 23 -3 Q26 3 33 8 Q22 12 10 10Z',C('#a1ffee'));
      quadratic(c,4,8,15,-2,24,-4,C('#17879b'),3); c.restore();
    }
    const pool = vgrad(c,-72,42,[C('#8ff7d9'),C('#39e1c8'),C('#23bac4')]);
    const w = puff*19;
    c.beginPath(); c.moveTo(-84,-4); c.bezierCurveTo(-87,-51,-51,-73,-6,-73);
    c.quadraticCurveTo(71,-75,84,-13);
    c.bezierCurveTo(106+w,18,81+w,66,11,67);
    c.bezierCurveTo(-60-w,73,-104-w,43,-84,-4);
    c.closePath(); paint(c,pool,ink,5);
    // An elastic crest flicks sideways during acceleration.
    local(c,-2+tx*.55,-62,.09*sin(P.t*4)+clamp(-P.vx*.00021,-.21,.17));
    path(c,'M-27 -2 Q-16 -17 -24 -25 Q-12 -28 0 -16 Q8 -36 23 -31 Q11 -22 15 -3',C('#6fecd2'),ink,4.5);
    path(c,'M-17 -21 Q-8 -20 -3 -9 M7 -18 Q8 -24 16 -28',null,C('#ceffdc'),3.5); c.restore();
    for (const s of sides) {
      const k = 1-.52*max(0,s*P.turn);
      ell(c,tx*.42+s*(64+w*.59),23,k*(13+F.bl*3+puff*3),8+F.bl*3,'#ff9588',null,0,-s*.21);
      for(const [dx,dy,r] of [[8,-19,3.3],[12,-11,2.5],[4,-11,1.9]]) {
        ell(c,tx*.38+s*(62+dx*k+w*.34),22+dy,r*k,r*k,'#d1ffe9');
      }
    }
    // Low, broad muzzle with a pair of freckles above the smile.
    const mx = tx*1.19, my = 32 + puff*2;
    local(c,mx*.91,my,0,1+puff*.11-P.turn*P.turn*.22,1);
    path(c,'M-56 1 C-52 -17 -34 -13 -24 -20 Q-6 -30 14 -23 C23 -18 52 -23 52 -1 C52 15 25 29 -5 29 Q-53 25 -56 1Z',C('#d4ffd9'));
    c.restore();
    for (const s of sides) {
      eye(c,P,s,tx+s*35*(1-.16*P.turn*P.turn),-9,20.8*(1-s*P.turn*.053),true);
    }
    for (const s of sides) ell(c,mx+s*6,17+puff*2,2.5,3.3,C('#146679'),null,0,-s*.38);
    mouth(c,P,mx,my,23,true);
  }

  RIG.fizz = P => {
    const V = P.val || (()=>0), C = tinter(P), t = P.t, ph = P.walk*TAU;
    const fly = clamp(V('fly')), puff = clamp(V('puff')), g = P.gait*(1-fly);
    const bob = 1.8*sin(t*3.8+P.seed) - (1-cos(ph*2))*g*4 + 2.9*fly*cos(t*TAU*3.91+P.seed);
    const hx = 7*g*sin(ph)+fly*5, hy = -159+bob+1.7*sin(t*3.8+.11+P.seed);
    const tilt = rad(V('tilt')) + .042*g*sin(ph-.7) + .022*sin(t*3.7+P.seed);
    const tx = 31*P.turn, at = place(hx,hy,tilt);
    const arms = sides.map(s => limb(P,s,s*42,-75+bob,57,g));
    const hue = C('#47e0c4'), darkHue = C('#158c9d');
    return {
      h:265, w:215,
      anchors: { head:at(0,-99),top:at(0,-106),face:at(tx,0),nose:at(tx*1.19,17),mouth:at(tx*1.19,32+puff*2),
        center:[0,-127+bob],feet:[0,0],handL:arms[0].hand,handR:arms[1].hand },
      draw(c) {
        rudder(c,P,C,bob,fly);
        sails(c,P,C,bob,fly);
        feet(c,P,bob,hue,darkHue,true,fly);
        if (arms[1].angle<=120 && arms[1].angle>=0) paw(c,arms[1],hue,darkHue,true);
        local(c,0,bob);
        const body = 'M-28 -112 C-94 -38 -42 -12 3 -13 C49 -10 82 -57 28 -111Z';
        path(c,body,vgrad(c,-102,-20,[darkHue,C('#2fcdbc'),C('#118f9e')]),ink,5);
        local(c,tx*.62,-57);
        ell(c,0,1,34,38,C('#fff3a9'));
        quadratic(c,-29,-4,0,4,30,-4,C('#f6c46d'),3);
        quadratic(c,-25,14,1,24,25,14,C('#f6c46d'),3);
        c.restore(); c.restore();
        for (const a of arms) if ((a.s<0 || a.angle<0) && a.angle<=120 && a.angle>=-32) paw(c,a,hue,darkHue,true);
        local(c,hx,hy,tilt); dragonHead(c,P,C,tx,puff); c.restore();
        for (const a of arms) if (a.angle > 120 || a.angle < -32) paw(c,a,hue,darkHue,true);
      },
    };
  };
};
