// Season 5 cast. Front and three-quarter heads with two symmetrical eyes, pale hands with
// fingers, and a mouth driven by aligned speech. Local coordinates: feet at 0,0, up is negative.
const { Path2D, createCanvas } = require('@napi-rs/canvas');

module.exports = function cast(E, T) {
  const { K, CH, WHO, RIG, clamp, lerp, rad, TAU } = T;
  const { ell, paint, line, vgrad, mixc } = K;
  const { sin, cos, max, min, abs, PI } = Math;
  const ink = '#35213f', cream = '#fff4dc';
  CH.hipi = { walk: 330, run: 900, step: 105, h: 455, w: 250, voice: 'hipi' };
  CH.buddy = { walk: 340, run: 980, step: 105, h: 455, w: 250, voice: 'buddy' };
  CH.mimi = { walk: 290, run: 860, step: 85, h: 385, w: 215, voice: 'mimi' };
  WHO.hipi = { f0: 330, fs: 1.25, lv: 'a', rate: 1 };
  WHO.buddy = { f0: 270, fs: 1.12, lv: 'o', rate: 1 };
  WHO.mimi = { f0: 420, fs: 1.42, lv: 'i', rate: .9 };

  const cache = new Map();
  const shape = d => { if (!cache.has(d)) cache.set(d, new Path2D(d)); return cache.get(d); };
  function path(c, d, fill, stroke, w = 6) {
    const p = shape(d);
    if (fill) { c.fillStyle = fill; c.fill(p); }
    if (stroke) { c.lineJoin = c.lineCap = 'round'; c.lineWidth = w; c.strokeStyle = stroke; c.stroke(p); }
  }
  const at = (c, x, y, a, sx, sy, fn) => { c.save(); c.translate(x, y); if (a) c.rotate(a); c.scale(sx, sy === undefined ? sx : sy); fn(); c.restore(); };
  const clip = (c, d, fn) => { c.save(); c.clip(shape(d)); fn(); c.restore(); };
  const quad = (c, x, y, a, b, u, v, col, w) => { c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(a, b, u, v); paint(c, null, col, w); };
  const sides = [-1, 1];

  // ---------- light ----------
  // Draw the whole character once on its own layer, then add a key-side rim, a shaded
  // far side and a soft dark edge, so the cast separates from every background.
  const pool = [];
  function layer(i, w, h) {
    let k = pool[i]; if (!k || k.width < w || k.height < h) k = pool[i] = createCanvas(max(w, k ? k.width : 0), max(h, k ? k.height : 0));
    const x = k.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, k.width, k.height); return [k, x];
  }
  function lit(c, P, box, draw) {
    const o = (P.e && P.e.sc.o) || {}, m = c.getTransform(), [bx, by, bw, bh] = box, W = c.canvas.width, H = c.canvas.height;
    const pts = [[bx, by], [bx + bw, by], [bx, by + bh], [bx + bw, by + bh]].map(([x, y]) => [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f]);
    const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
    const x0 = Math.floor(clamp(min(...xs), -40, W)), y0 = Math.floor(clamp(min(...ys), -40, H)), w = Math.ceil(clamp(max(...xs), 0, W + 40)) - x0, h = Math.ceil(clamp(max(...ys), 0, H + 40)) - y0;
    if (w < 2 || h < 2) return;
    const s = Math.hypot(m.a, m.b), [A, a] = layer(0, w, h), [B, b] = layer(1, w, h);
    a.setTransform(m.a, m.b, m.c, m.d, m.e - x0, m.f - y0); draw(a); a.setTransform(1, 0, 0, 1, 0, 0);
    const dir = o.keySide || 1, edge = (dx, dy, col, alpha, ix, iy) => {
      b.globalCompositeOperation = 'source-over'; b.globalAlpha = 1; b.clearRect(0, 0, w, h); b.drawImage(A, 0, 0, w, h, 0, 0, w, h);
      b.globalCompositeOperation = 'destination-out'; b.drawImage(A, 0, 0, w, h, dx, dy, w, h);
      if (ix) { b.globalCompositeOperation = 'destination-in'; b.drawImage(A, 0, 0, w, h, ix, iy, w, h); }
      b.globalCompositeOperation = 'source-in'; b.fillStyle = col; b.fillRect(0, 0, w, h);
      a.globalCompositeOperation = 'source-atop'; a.globalAlpha = alpha; a.drawImage(B, 0, 0, w, h, 0, 0, w, h); a.globalAlpha = 1;
    };
    edge(dir * 17 * s, -8 * s, o.shadeCol || '#3b2a78', o.shade === undefined ? .2 : o.shade);
    edge(-dir * 13 * s, 7 * s, o.rim || '#fff1b8', o.rimA === undefined ? .6 : o.rimA, -dir * 7 * s, 4.5 * s);
    if (o.amb) { a.globalCompositeOperation = 'source-atop'; a.globalAlpha = o.ambA || .15; a.fillStyle = o.amb; a.fillRect(0, 0, w, h); a.globalAlpha = 1; }
    c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.shadowColor = o.edge || 'rgba(45,24,70,.42)'; c.shadowBlur = 20 * s; c.drawImage(A, 0, 0, w, h, x0, y0, w, h); c.restore();
  }

  // ---------- face ----------
  function eye(c, P, s, x, y, r, iris, browCol) {
    const F = P.F, R = r * clamp(F.es, .6, 1.4), open = clamp(F.eo, 0, 1.2) * (1 - clamp(P.blink)), k = 1 - max(0, s * P.turn) * .24, lw = r * .16;
    at(c, x, y, 0, k, 1, () => {
      if (F.style === 'x') line(c, [[-s * R * .6, -R * .6], [s * R * .5, 0], [-s * R * .6, R * .6]], ink, lw * 1.7);
      else if (open < .15) { const d = F.ec < 0 || P.blink > .4 ? 1 : -1; quad(c, -R * .85, -d * R * .1, 0, d * R * .85, R * .85, -d * R * .1, ink, lw * 1.7); }
      else {
        const w = R * .92, h = R * 1.12 * open;
        c.save(); c.beginPath(); c.ellipse(0, 0, w, h, 0, 0, TAU); c.fillStyle = '#fffdf8'; c.fill(); c.clip();
        ell(c, 0, -h * 1.15, w * 1.4, h * .6, 'rgba(120,96,190,.25)');
        if (F.style === 'heart') K.heart(c, 0, 2, w * .8, '#ff4f7f', '#b8265a', lw * .7);
        else if (F.style === 'star') K.star(c, 0, 0, w * .92, '#ffd94d', '#c97a18', lw * .7, 5, .55, P.t * 1.5);
        else if (F.style === 'spiral') K.spiral(c, 0, 0, w * .85, ink, lw, -P.t * 9 * s);
        else {
          const q = w * clamp(.68 * F.ps, .14, .92), d = max(1, Math.hypot(F.lx, F.ly)), px = F.lx / d * (w - q * .8) * .82 - s * w * .07 + P.turn * w * .1, py = F.ly / d * (h - q * .8) * .72;
          ell(c, px, py, q, q * 1.08, ink); ell(c, px, py + q * .16, q * .84, q * .8, iris); ell(c, px, py + q * .34, q * .56, q * .42, mixc(iris, '#ffffff', .35)); ell(c, px, py - q * .06, q * .52, q * .58, ink);
          ell(c, px - q * .3, py - q * .42, q * .33, q * .35, '#fff'); ell(c, px + q * .38, py + q * .36, q * .15, q * .15, '#fff');
          if (F.shine > .05) { c.globalAlpha *= clamp(F.shine); ell(c, px + q * .34, py - q * .3, q * .2, q * .2, '#fff'); ell(c, px, py + q * .66 + sin(P.t * 7), q * .6, q * .16, '#e8f8ff'); }
        }
        c.restore();
        // lids sit in skin colour with an ink edge
        const lid = F.lid + (F.la ? .06 : 0);
        c.save(); c.beginPath(); c.ellipse(0, 0, w + lw * .6, h + lw * .6, 0, 0, TAU); c.clip();
        if (lid > .02 || abs(F.la) > .04) { const b = -h + 2 * h * lid, l = b + s * F.la * h * .6, u = b - s * F.la * h * .6; const yl = s < 0 ? u : u, yr = s < 0 ? l : l; c.beginPath(); c.moveTo(-w * 1.3, -h * 2); c.lineTo(w * 1.3, -h * 2); c.lineTo(w * 1.3, yr); c.quadraticCurveTo(0, b - h * .12, -w * 1.3, yl); c.closePath(); paint(c, P.lidCol, ink, lw); }
        if (F.lo > .02) { c.beginPath(); c.ellipse(0, h * (2.25 - 1.2 * F.lo), w * 1.4, h * 1.2, 0, 0, TAU); paint(c, P.lidCol, ink, lw * .9); }
        c.restore();
        ell(c, 0, 0, w, h, null, ink, lw); c.beginPath(); c.ellipse(0, 0, w, h, 0, PI * 1.13, PI * 1.87); paint(c, null, ink, lw * 1.7);
      }
      const by = -r * 1.5 - F.by * r * .42 - F.asym * s * r * .34, t = F.ba * r * .42;
      c.beginPath(); c.moveTo(-s * r * .72, by - t); c.quadraticCurveTo(s * r * .1, by - r * .36, s * r * .82, by + t); paint(c, null, browCol, r * .3);
    });
  }

  // Speech values come from aligned phonemes: vo opening, vw width, vr rounding, vt teeth, vl tongue.
  function mouth(c, P, x, y, r, o = {}) {
    const F = P.F, V = P.val || (() => 0), talk = clamp(V('talk')), rnd = V('vr') * talk;
    const w = r * lerp(F.mw, V('vw') || 1, talk * .85) * (1 - .13 * P.turn * P.turn), h = r * clamp(lerp(F.mo, V('vo') * 1.12, talk), 0, 1.45), sm = clamp(F.sm * (1 - rnd * .7), -1, 1), lift = sm * w * .38, lw = r * .14;
    const te = max(F.te * (1 - talk), V('vt') * talk), tongue = V('vl') * talk;
    at(c, x, y, 0, 1, 1, () => {
      if (h < r * .07) {
        c.beginPath();
        if (F.wv > .1 && talk < .3) for (let i = 0; i <= 24; i++) { const p = i / 12 - 1; c[i ? 'lineTo' : 'moveTo'](p * w, -lift * p * p + sin(p * 9 + P.t * 22) * F.wv * 4); }
        else { c.moveTo(-w, -lift); c.bezierCurveTo(-w * .5, lift * .62, w * .5, lift * .62, w, -lift); }
        paint(c, null, ink, lw * 1.15);
        if (sm > .35) for (const s of sides) quad(c, s * w * 1.08, -lift - r * .12, s * w * 1.16, -lift + r * .02, s * w * .98, -lift + r * .08, ink, lw * .8);
        return;
      }
      const yc = -lift * .8, top = lerp(-h * .2, -h * .5, rnd), bot = h * lerp(1, .62, rnd), k = lerp(.62, .98, clamp(rnd + h / r * .35));
      const lips = () => { c.beginPath(); c.moveTo(-w, yc); c.bezierCurveTo(-w * k, top - (yc - top) * .3 - h * .1, w * k, top - (yc - top) * .3 - h * .1, w, yc); c.bezierCurveTo(w * k, bot + h * .3, -w * k, bot + h * .3, -w, yc); c.closePath(); };
      c.save(); lips(); c.fillStyle = '#6a1c3a'; c.fill(); c.clip();
      ell(c, 0, bot + h * (.12 - .42 * tongue), w * .66, h * .48, '#ff7f8e'); ell(c, -w * .16, bot - h * .14 - h * .42 * tongue, w * .2, h * .07, '#ffb3b0');
      if (te > .06) { const tw = w * .86, th = h * .3 * te + r * .05; c.beginPath(); c.roundRect(-tw, top - r * .3, tw * 2, r * .3 + th + h * .12, r * .16); c.fillStyle = '#fffdf4'; c.fill(); if (F.te >= .9 && talk < .3) { lips(); c.fillStyle = '#fffdf4'; c.fill(); quad(c, -w, yc, 0, bot * .6, w, yc, '#d9c4c8', lw * .7); } }
      if (o.pegs) for (const s of sides) { c.beginPath(); c.roundRect(s * r * .3 - r * .15, top - r * .22, r * .3, r * .42 + h * .16, r * .11); paint(c, '#fffdf0', '#c9b6c9', 2); }
      c.restore(); lips(); paint(c, null, ink, lw);
      if (F.tg > .55 && talk < .3) { c.beginPath(); c.moveTo(-r * .2, bot * .9); c.bezierCurveTo(-r * .26, bot + r * .75, r * .42, bot + r * .75, r * .36, bot * .9); paint(c, '#ff7f8e', ink, lw * .8); }
    });
  }

  // ---------- limbs ----------
  // Arms: 0 down, 90 out, 170 up, negative folds across the chest. ikL/ikR pull a hand to a stage point.
  function limb(P, s, x, y, len) {
    const V = P.val || (() => 0), n = s < 0 ? 'L' : 'R', deg = s < 0 ? P.armL : P.armR, sw = P.gait * clamp(1 - abs(deg - 12) / 40);
    let hand, a = rad(max(deg, 0) * .9 + 14);
    if (deg >= 0) hand = [x + s * sin(a) * len, y + cos(a) * len];
    else { const p = clamp(-deg / 60); hand = [x - s * lerp(0, len * .74, p), y + lerp(len, len * .1 - len * .5 * clamp((-deg - 40) / 40), p)]; }
    if (sw) { const ph = P.walk * TAU + (s > 0 ? PI : 0); hand[0] += (x + sin(ph) * len * .62 - hand[0]) * sw; hand[1] += (y + len * (.82 - .2 * abs(sin(ph))) - hand[1]) * sw; }
    const ik = clamp(V('ik' + n)); if (ik) { hand[0] = lerp(hand[0], V('ix' + n), ik); hand[1] = lerp(hand[1], V('iy' + n), ik); }
    const d = Math.hypot(hand[0] - x, hand[1] - y), over = max(0, len * 1.02 - d), nx = -(hand[1] - y) / (d || 1), ny = (hand[0] - x) / (d || 1), side = s * (ny * s < -.2 ? 1 : 1);
    const out = nx * s >= 0 ? 1 : -1; void side;
    const elbow = [(x + hand[0]) / 2 + nx * out * over * .62, (y + hand[1]) / 2 + ny * out * over * .62 + (deg < 0 ? len * .16 : 0)];
    return { s, x, y, hand, elbow, deg, front: deg < -8 || deg > 118 || ik > .5, open: V('open' + n), pt: V('pt' + n) };
  }
  function hand(c, A, col, shade, r) {
    const [u, v] = A.hand, a = Math.atan2(v - A.elbow[1], u - A.elbow[0]) - PI / 2, open = clamp(A.open + (A.deg > 100 ? .7 : 0) + (A.deg > 60 ? .3 : 0)), pt = clamp(A.pt);
    at(c, u, v, a, r / 24 * (A.s), r / 24, () => {
      const f = [-.5, 0, .5].map((k, i) => { const g = k * (1 + open * 1.1), L = (i === 1 ? 27 : 24) + open * 6, curl = pt && i ? .45 : 1; return [[sin(g) * 9, cos(g) * 9], [sin(g) * L * curl + (pt && !i ? 6 : 0), cos(g) * L * curl + (pt && !i ? 12 : 0)]]; });
      const thumb = [[-10, -1], [-22 - open * 5, 7 - open * 6]];
      for (const [col2, w, e] of [[ink, 23, 5], [col, 13, 0]]) { ell(c, 0, 0, 17 + e, 16 + e, col2); for (const l of f) line(c, l, col2, w); line(c, thumb, col2, w - 1); }
      for (const g of [-.25, .25]) line(c, [[sin(g * (1 + open)) * 15, 15], [sin(g * (1 + open)) * 20, 20 + open * 2]], shade, 2.6);
      ell(c, -4, -5, 7, 5, 'rgba(255,255,255,.35)');
    });
  }
  function arm(c, A, o) {
    const w = o.w, bend = (t0, t1, col, lw, flat) => { c.beginPath(); for (let i = 0; i <= 12; i++) { const t = lerp(t0, t1, i / 12), q = 1 - t; c[i ? 'lineTo' : 'moveTo'](q * q * A.x + 2 * q * t * A.elbow[0] + t * t * A.hand[0], q * q * A.y + 2 * q * t * A.elbow[1] + t * t * A.hand[1]); } c.strokeStyle = col; c.lineWidth = lw; c.lineCap = flat ? 'butt' : 'round'; c.stroke(); };
    bend(0, .94, ink, w + 11); bend(0, .94, o.skin, w); hand(c, A, o.hand, o.handSh, o.r);
    const e = o.sleeve; bend(0, e + .035, ink, w + 21, 1); bend(0, .1, ink, w + 21); bend(0, e, o.cloth, w + 10, 1); bend(0, .1, o.cloth, w + 10);
    if (o.cuff) { bend(e - .13, e, o.cuff, w + 10, 1); }
    if (o.stripe) for (const k of [.12, .3, .48]) if (k < e - .06) bend(k, k + .07, o.stripe, w + 10, 1);
  }
  // Boots or paws on a walk cycle. The planted foot travels back at body speed.
  function legs(c, P, o) {
    for (const s of [1, -1]) {
      const ph = ((P.walk + (s > 0 ? 0 : .5)) % 1) * TAU, g = P.gait, up = max(0, sin(ph)) * g, fx = -cos(ph) * o.stride * g, x = s * o.gap * (1 - g * .55) + fx, y = -16 - up * 32 + (P.val ? P.val('kick' + (s < 0 ? 'L' : 'R')) : 0) * -60;
      quad(c, s * o.gap * .9, o.hip, s * o.gap * .9 + fx * .4 + g * 9, o.hip * .55 - up * 6, x, y - 8, ink, o.w + 11); quad(c, s * o.gap * .9, o.hip, s * o.gap * .9 + fx * .4 + g * 9, o.hip * .55 - up * 6, x, y - 8, o.leg, o.w);
      at(c, x, y, -up * .55 * cos(ph) + up * .3, 1, 1, () => o.foot(c, s));
    }
  }
  const boot = (col, dk, sole) => c => {
    path(c, 'M-24 -34 L20 -34 Q22 -18 38 -12 Q52 -4 47 12 L-26 12 Q-30 -10 -24 -34Z', col, ink, 6); path(c, 'M-24 -4 Q8 10 48 4 L47 12 L-26 12Z', dk);
    path(c, 'M-29 9 Q-31 17 -24 17 L46 17 Q53 16 49 8Z', sole, ink, 5); path(c, 'M-27 -38 L22 -38 Q25 -28 20 -27 L-24 -27 Q-29 -30 -27 -38Z', mixc(col, '#ffffff', .3), ink, 5); quad(c, 14, -12, 24, -8, 30, -2, 'rgba(255,255,255,.6)', 5);
  };
  const paperStar = (c, x, y, r, col, a) => { K.star(c, x + 2, y + 4, r, 'rgba(45,24,70,.28)', null, 0, 5, .52, a); K.star(c, x, y, r, col, '#fffdf2', r * .2, 5, .52, a); };
  T.paperStar = paperStar;
  T.STARCOL = ['#ffd04a', '#ff7d6b', '#58cfc4', '#ff9fc6', '#8fd36b', '#ffb14a'];

  function pose(P, o) {
    const V = P.val || (() => 0), g = P.gait, ph = P.walk * TAU, br = sin(P.t * 2.7 + P.seed * 5), bob = -abs(cos(ph)) * 11 * g + br * 1.6, talk = clamp(V('talk'));
    const nod = V('nod') || 0, tilt = rad(V('tilt') + nod * 3.2) + .03 * g * sin(ph) + .013 * sin(P.t * 1.7 + P.seed * 9) + talk * .012 * sin(P.t * 5.1), hy = o.neck + bob + br * 1.3 - talk * V('vo') * 5 + Math.abs(nod) * 6, hx = sin(P.t * 1.3 + P.seed) * 1.5 + P.turn * 6;
    const ca = cos(tilt), sa = sin(tilt), head = (x, y) => [hx + x * ca - y * sa, hy + x * sa + y * ca];
    return { V, bob, tilt, hx, hy, head, tx: P.turn * o.shift, back: V('back') > .5 };
  }
  function anchors(q, arms, o) {
    return { head: q.head(0, o.top), top: q.head(0, o.top - 16), face: q.head(q.tx, o.face), mouth: q.head(q.tx, o.mouth), crown: q.head(0, o.top), chin: q.head(q.tx, o.chin), cheekL: q.head(-o.half, 0), cheekR: q.head(o.half, 0), center: [0, -o.h * .5 + q.bob], chest: [0, o.chest + q.bob], back: [-o.half * .62, o.chest + 40 + q.bob], feet: [0, 0], handL: arms[0].hand, handR: arms[1].hand };
  }
  const freckles = (c, x, y, col) => { for (const [a, b] of [[-9, 0], [3, -6], [6, 7]]) ell(c, x + a, y + b, 3.4, 3.4, col); };
  const warm = (c, x, y, r, a) => { if (a > .02) K.glow(c, x, y, r, '#ff7f8a', .62 * a); };

  // ---------- Hipi: an explorer hippo ----------
  RIG.hipi = P => {
    const q = pose(P, { neck: -318, shift: 25 }), { V, bob, hx, hy, tilt, tx } = q, arms = sides.map(s => limb(P, s, s * 57, -192 + bob, 104));
    const skin = '#8d86ea', hi = '#aba6fa', sh = '#6a60c8', pale = '#d3ccff', paleSh = '#b3a8f0', tee = '#27a9a5', dun = '#f6b53a', dunSh = '#d98d27', coral = '#ff6f5e';
    P.lidCol = '#7d75dd';
    const A = { w: 27, skin, hand: '#e2dcff', handSh: paleSh, r: 23, sleeve: .46, cloth: tee, stripe: '#d8fff4' };
    return { h: 455, w: 250, anchors: anchors(q, arms, { top: -128, face: -14, mouth: 56, chin: 104, half: 132, h: 455, chest: -165 }), draw(c0) {
      lit(c0, P, [-230, -560, 460, 600], c => {
        quad(c, -60, -92 + bob, -96, -96 + bob, -104, -122 + bob + sin(P.t * 5) * 5, ink, 21); quad(c, -60, -92 + bob, -96, -96 + bob, -104, -122 + bob + sin(P.t * 5) * 5, skin, 11);
        legs(c, P, { gap: 38, hip: -74, stride: 46, w: 40, leg: dunSh, foot: boot(coral, '#d44a4c', '#fff0d0') });
        for (const a of arms) if (!a.front) arm(c, a, A);
        at(c, 0, bob, 0, .85, 1, () => {
          const body = 'M-56 -222 C-86 -190 -100 -132 -98 -86 C-96 -46 96 -46 98 -86 C100 -132 86 -190 56 -222Z';
          path(c, body, tee, ink, 7); clip(c, body, () => {
            for (const y of [-206, -182, -158, -134]) quad(c, -120, y, 0, y + 20, 120, y, '#d8fff4', 9);
            path(c, 'M-120 -132 Q0 -108 120 -132 L130 0 L-130 0Z', vgrad(c, -130, -50, ['#ffc54e', dun, dunSh]));
            if (!q.back) path(c, 'M-46 -186 Q0 -176 46 -186 L54 -112 L-54 -112Z', '#ffc44d', dunSh, 4);
            path(c, 'M40 -230 Q104 -120 44 -30 L140 -30 L140 -230Z', 'rgba(94,36,90,.15)');
          });
          for (const s of sides) { quad(c, s * 58, -216, s * 52, -200, s * (q.back ? 20 : 40), q.back ? -128 : -180, ink, 21); quad(c, s * 58, -216, s * 52, -200, s * (q.back ? 20 : 40), q.back ? -128 : -180, dun, 12); if (!q.back) ell(c, s * 38 + tx * .15, -176, 8, 8, '#fff6cf', ink, 4); }
          if (!q.back) { at(c, tx * .3, -138, 0, 1, 1, () => { path(c, 'M-28 -16 Q0 -11 28 -16 L25 12 Q0 26 -25 12Z', dun, dunSh, 4); K.text(c, '?', 0, 3, 31, '#fffaf0', '#d0543f', 7, .08); }); }
          path(c, body, null, ink, 7);
        });
        at(c, hx, hy, tilt, 1, 1, () => {
          for (const s of sides) at(c, s * 82 + tx * .2, -90, s * (.35 + .1 * sin(P.t * 2.3 + s) ** 9 + V('perk') * -.2), s, 1, () => { path(c, 'M-22 12 Q-28 -30 4 -36 Q36 -32 30 4 Q20 22 -6 24Z', skin, ink, 6.5); path(c, 'M-8 6 Q-12 -20 6 -23 Q22 -20 19 0 Q10 12 -2 12Z', '#ff9d96'); });
          const head = 'M0 -120 C64 -120 98 -84 102 -34 C106 -6 126 8 130 44 C134 92 70 108 0 108 C-70 108 -134 92 -130 44 C-126 8 -106 -6 -102 -34 C-98 -84 -64 -120 0 -120Z';
          path(c, head, vgrad(c, -118, 100, [hi, skin, '#7a72dc']));
          clip(c, head, () => {
            path(c, 'M34 -130 Q150 -40 112 120 L160 120 L160 -130Z', 'rgba(76,54,170,.24)'); ell(c, -44, -84, 46, 22, 'rgba(255,255,255,.2)', null, 0, -.4);
            if (!q.back) { const mz = 'M0 -6 C44 -10 116 -2 126 42 C132 96 66 112 0 112 C-66 112 -132 96 -126 42 C-116 -2 -44 -10 0 -6Z'; c.save(); c.translate(tx * .75, 0); path(c, mz, vgrad(c, -6, 106, ['#e4dfff', pale, paleSh]), 'rgba(92,78,190,.5)', 4); ell(c, -48, 12, 30, 9, 'rgba(255,255,255,.45)', null, 0, -.25); c.restore(); }
          });
          path(c, head, null, ink, 7);
          // tuft, band and goggles
          path(c, 'M-20 -112 Q-34 -146 -10 -158 Q-10 -142 2 -140 Q0 -158 18 -164 Q14 -144 28 -138 Q30 -122 18 -112Z', '#4b3a94', ink, 6);
          c.beginPath(); c.moveTo(-93, -70); c.bezierCurveTo(-60, -110, 60, -110, 93, -70); paint(c, null, ink, 25); paint(c, null, coral, 15);
          if (!q.back) for (const s of sides) at(c, tx * .7 + s * 32 * (1 - .1 * P.turn * s), -98, s * .1, 1, 1, () => { ell(c, 0, 0, 29, 25, '#ffd257', ink, 6); ell(c, 0, 0, 19, 16, '#7fe3ee', '#b9772a', 3.5); quad(c, -10, 2, -5, -10, 5, -9, '#fff', 5); });
          if (q.back) return;
          for (const s of sides) { eye(c, P, s, tx + s * 45, -34, 28, '#3f9f8f', '#4b3a94'); warm(c, tx * .8 + s * 92, 20, 34, P.F.bl); freckles(c, tx * .8 + s * 86, 6, '#8f80d8'); }
          for (const s of sides) ell(c, tx * 1.2 + s * 29, 14 - max(0, P.F.sm) * 2, 9.5 * (1 - .12 * s * P.turn), 7, '#6552b4', null, 0, s * .35);
          mouth(c, P, tx * 1.15, 47, 42, { pegs: true });
        });
        for (const a of arms) if (a.front) arm(c, a, A);
      });
    } };
  };

  // ---------- Buddy: a caramel puppy in a woolly jumper ----------
  RIG.buddy = P => {
    const q = pose(P, { neck: -316, shift: 25 }), { V, bob, hx, hy, tilt, tx } = q, arms = sides.map(s => limb(P, s, s * 58, -192 + bob, 104));
    const fur = '#eba255', furSh = '#c97733', choc = '#7d432b', chocHi = '#a05d39', wool = '#37a56f', woolSh = '#22805a', knit = '#d9ffd7';
    P.lidCol = '#dc9145'; const bare = V('bare') > .5, wag = V('wag'), ear = V('ear'), n = Math.floor(V('stars') + .001);
    const A = { w: 27, skin: fur, hand: '#fff0d8', handSh: '#e0b98c', r: 23, sleeve: bare ? .02 : .8, cloth: bare ? fur : wool, cuff: bare ? 0 : knit };
    const spots = [[-56, -108, 1], [40, -94, 1], [100, 44, 1], [-98, 48, 1], [-46, -178, 0], [38, -196, 0], [66, -132, 0], [-74, -118, 0], [2, -146, 0], [30, -98, 0], [-24, -92, 0], [6, -124, 1]];
    const stars = (c, onHead) => spots.forEach(([x, y, hd], i) => { if (i < n && !!hd === onHead) paperStar(c, x + (hd ? tx * .3 : 0), y, 21 + i % 3 * 3, T.STARCOL[i % 6], i * 1.3 + sin(P.t * 3 + i) * .08); });
    return { h: 455, w: 250, anchors: anchors(q, arms, { top: -112, face: -8, mouth: 58, chin: 92, half: 126, h: 455, chest: -165 }), draw(c0) {
      lit(c0, P, [-240, -580, 480, 620], c => {
        at(c, -58, -94 + bob, -.5 + sin(P.t * (5 + wag * 12)) * (.12 + .4 * wag), 1, 1, () => { path(c, 'M10 14 C-30 10 -70 -18 -66 -66 Q-62 -86 -48 -72 C-44 -40 -18 -22 16 -12Z', fur, ink, 6.5); path(c, 'M-66 -58 Q-66 -86 -48 -72 Q-46 -56 -40 -46 Q-56 -40 -66 -58Z', cream); });
        if (V('sock') > .5) at(c, -88, -126 + bob, .5 + .1 * sin(P.t * 4), 1, 1, () => T.sock(c));
        legs(c, P, { gap: 38, hip: -74, stride: 46, w: 36, leg: fur, foot: (k, s) => { const bare = s > 0; path(k, 'M-24 -20 Q-8 -36 14 -28 Q46 -24 47 0 Q48 15 30 15 L-20 15 Q-36 10 -24 -20Z', bare ? '#fff0d8' : '#ff7a68', ink, 6.5); if (bare) { quad(k, 24, 8, 25, 2, 22, -3, '#c99a6b', 4); quad(k, 37, 7, 38, 1, 35, -3, '#c99a6b', 4); } else { path(k, 'M-23 -30 L14 -34 L16 -24 L-24 -18Z', cream, ink, 5); quad(k, 6, -25, 12, -6, 6, 13, cream, 8); } } });
        for (const a of arms) if (!a.front) arm(c, a, A);
        at(c, 0, bob, 0, .85, 1, () => {
          const body = 'M-58 -226 C-90 -192 -102 -130 -98 -78 C-92 -52 92 -52 98 -78 C102 -130 90 -192 58 -226Z';
          path(c, body, vgrad(c, -220, -60, bare ? ['#f9bd72', fur, '#d98a42'] : ['#4cc487', wool, woolSh])); clip(c, body, () => {
            if (bare) { ell(c, tx * .4, -118, 66, 84, cream); if (!q.back) { ell(c, 24, -122, 15, 11, '#dc9a58'); ell(c, 38, -128, 13, 12, '#dc9a58'); ell(c, 48, -120, 13, 9, '#dc9a58'); } return; }
            for (const [y, col] of [[-170, knit], [-124, '#ffd86b']]) { c.beginPath(); for (let i = -8; i <= 8; i++) c[i > -8 ? 'lineTo' : 'moveTo'](i * 15 + tx * .3, y + (i % 2 ? 9 : -9) + (64 - i * i) * .12); paint(c, null, col, 7); }
            for (let i = -6; i <= 6; i++) quad(c, i * 16, -92, i * 16 + 1, -78, i * 16, -56, woolSh, 5);
            path(c, 'M44 -230 Q104 -120 48 -30 L140 -30 L140 -230Z', 'rgba(20,50,70,.17)');
          });
          path(c, body, null, ink, 7); if (!bare) path(c, 'M-52 -232 Q0 -214 52 -232 L58 -204 Q0 -184 -58 -204Z', '#54cf91', ink, 6.5); stars(c, false);
        });
        at(c, hx, hy, tilt, 1, 1, () => {
          const flap = clamp(-P.vx / 1500, -.5, .5) + clamp(P.vy / 2400, -.4, .5), earD = 'M-8 -8 C22 -28 58 -6 62 44 C66 94 48 128 26 122 C-2 112 -14 50 -8 -8Z';
          const ears = back => { for (const s of sides) { const up = s > 0 ? ear : ear * .35; at(c, s * 76 + tx * .25, -82, s * (.12 - up * 2.05) - flap + .05 * sin(P.t * 2.4 + s), s, 1, () => { path(c, earD, choc, ink, 6.5); path(c, 'M2 4 C24 -10 42 10 45 44 C36 26 18 16 2 4Z', chocHi); }); } void back; };
          const head = 'M0 -108 C58 -110 104 -84 112 -30 C120 26 96 94 0 96 C-96 94 -120 26 -112 -30 C-104 -84 -58 -110 0 -108Z';
          path(c, head, vgrad(c, -106, 92, ['#f9bd72', fur, '#d98a42']));
          clip(c, head, () => {
            if (!q.back) { c.save(); c.translate(tx * .8, 0); path(c, 'M-15 -124 Q-20 -40 -58 4 C-78 34 -66 110 0 112 C66 110 78 34 58 4 Q20 -40 15 -124Z', cream); ell(c, 48, -20, 42, 46, choc, null, 0, .2); c.restore(); }
            path(c, 'M42 -130 Q138 -30 84 120 L160 120 L160 -130Z', 'rgba(110,48,60,.16)'); ell(c, -50, -78, 40, 17, 'rgba(255,255,255,.25)', null, 0, -.45);
          });
          path(c, head, null, ink, 7); ears();
          path(c, 'M-24 -102 Q-26 -130 -6 -132 Q-4 -122 4 -120 Q8 -136 24 -130 Q34 -112 18 -100Z', fur, ink, 6);
          if (!q.back) {
            for (const s of sides) { eye(c, P, s, tx + s * 47, -18, 28, '#b5682c', choc); warm(c, tx * .8 + s * 84, 34, 32, P.F.bl); }
            at(c, tx * 1.35, 24 - max(0, P.F.sm) * 3, 0, 1, 1, () => { path(c, 'M-21 -9 Q0 -20 21 -9 Q23 6 0 15 Q-23 6 -21 -9Z', '#40253a', ink, 3); ell(c, -7, -6, 7, 3.4, 'rgba(255,255,255,.65)'); });
            mouth(c, P, tx * 1.2, 52, 36);
          }
        });
        for (const a of arms) if (a.front) arm(c, a, A);
      });
      at(c0, hx, hy, tilt, 1, 1, () => stars(c0, true)); // paper, so it sits on top of the light
    } };
  };

  // ---------- Mimi: a dormouse in a plum raincoat ----------
  RIG.nana = P => RIG.mimi(P, 1);
  RIG.mimi = (P, nana) => {
    const q = pose(P, { neck: -262, shift: 22 }), { V, bob, hx, hy, tilt, tx } = q, arms = sides.map(s => limb(P, s, s * 44, -150 + bob, 84)), puff = clamp(V('puff'), 0, 1.3);
    const fur = nana ? '#cdbfc4' : '#f6ab72', furSh = nana ? '#a08f9b' : '#d47f4e', coat = nana ? '#5d86b8' : '#8a53a6', coatHi = nana ? '#86aedb' : '#a970c4', yel = nana ? '#ffe9f0' : '#ffd357';
    P.lidCol = nana ? '#b9a9b2' : '#e99a60';
    const A = { w: 21, skin: fur, hand: '#ffe9d2', handSh: '#e2ab85', r: 19, sleeve: .82, cloth: coat, cuff: yel };
    const spikes = (cx, cy, rx, ry, n, k) => { c1.beginPath(); for (let i = 0; i < n * 2; i++) { const a = i / n * PI, r = i % 2 ? 1 : 1 + k * (.75 + .25 * sin(i * 7 + P.t * 20)); c1[i ? 'lineTo' : 'moveTo'](cx + cos(a) * rx * r, cy + sin(a) * ry * r); } c1.closePath(); }; let c1;
    return { h: 385, w: 215, anchors: anchors(q, arms, { top: -116, face: -4, mouth: 44, chin: 80, half: 104, h: 385, chest: -130 }), draw(c0) {
      lit(c0, P, [-250, -520, 460, 560], c => { c1 = c;
        at(c, -36, -60 + bob, .06 * sin(P.t * 2.6) + clamp(-P.vx / 4000, -.2, .2), 1 + puff * .16, 1 + puff * .16, () => { const d = 'M10 18 C-50 30 -128 4 -132 -72 C-134 -130 -96 -158 -70 -138 C-46 -118 -78 -92 -60 -64 C-46 -40 -14 -30 14 -22Z'; if (puff > .05) { spikes(-84, -70, 48, 72, 20, puff * .42); paint(c, fur, ink, 6); } path(c, d, vgrad(c, -150, 20, [nana ? '#eee4e6' : '#ffd2a0', fur, furSh]), ink, 6.5); path(c, 'M-120 -86 C-118 -128 -92 -142 -76 -130 C-100 -124 -104 -100 -120 -86Z', '#fff0d8'); });
        legs(c, P, { gap: 29, hip: -56, stride: 37, w: 26, leg: fur, foot: k => at(k, 0, 1, 0, .82, .82, () => boot(yel, '#e59f35', '#fff6df')(k)) });
        for (const a of arms) if (!a.front) arm(c, a, A);
        at(c, 0, bob, 0, .85, 1, () => {
          const body = 'M-42 -186 C-66 -150 -86 -96 -92 -56 Q0 -30 92 -56 C86 -96 66 -150 42 -186Z';
          path(c, body, vgrad(c, -180, -50, [coatHi, coat, nana ? '#456896' : '#693c86']), ink, 6.5); clip(c, body, () => { quad(c, -100, -62, 0, -36, 100, -62, yel, 9); path(c, 'M34 -190 Q88 -100 54 -20 L130 -20 L130 -190Z', 'rgba(50,16,80,.2)'); });
          if (!q.back) { line(c, [[tx * .5, -170], [tx * .5, -50]], '#5b3278', 4); for (const y of [-142, -108, -76]) ell(c, tx * .5 + 13, y, 8, 8, yel, ink, 4); }
          path(c, 'M-50 -196 Q0 -172 50 -196 Q64 -168 38 -160 Q0 -146 -38 -160 Q-64 -168 -50 -196Z', yel, ink, 6);
        });
        at(c, hx, hy, tilt, 1, 1, () => {
          for (const s of sides) at(c, s * 58 + tx * .25, -62, s * (.42 + .08 * sin(P.t * 2.2 + s) ** 7 - V('perk') * .2), s * (1 + puff * .06), 1, () => { path(c, 'M-26 22 C-52 -16 -40 -70 4 -76 C50 -80 66 -34 46 4 C38 20 20 28 4 28Z', fur, ink, 6.5); path(c, 'M-14 8 C-32 -18 -22 -52 6 -56 C36 -58 44 -28 31 -4 C24 8 12 14 2 14Z', '#ff9f98'); path(c, 'M-20 22 Q-26 0 -10 -14 Q-6 4 6 12 Q10 24 -4 28Z', '#ffd9b0'); });
          const head = 'M0 -88 C54 -88 92 -58 96 -8 C98 44 62 82 0 82 C-62 82 -98 44 -96 -8 C-92 -58 -54 -88 0 -88Z';
          if (puff > .05) { spikes(0, -4, 94, 84, 26, puff * .3); paint(c, fur, ink, 6); }
          path(c, head, vgrad(c, -86, 80, [nana ? '#ebe0e3' : '#ffc58e', fur, nana ? '#b5a5ae' : '#e2935a']));
          clip(c, head, () => { if (!q.back) { c.save(); c.translate(tx * .8, 0); path(c, 'M0 6 C34 -14 96 -4 92 44 C86 98 -86 98 -92 44 C-96 -4 -34 -14 0 6Z', '#fff0dc'); c.restore(); } path(c, 'M36 -100 Q118 -20 66 100 L130 100 L130 -100Z', 'rgba(130,48,60,.15)'); ell(c, -40, -62, 32, 13, 'rgba(255,255,255,.3)', null, 0, -.45); });
          path(c, head, null, ink, 6.5);
          path(c, 'M-22 -82 Q-28 -112 -6 -116 Q-6 -104 2 -100 Q8 -118 24 -108 Q28 -92 16 -80Z', nana ? '#f4eef0' : '#a5562f', ink, 5.5);
          if (nana) { path(c, 'M-74 -58 C-66 -132 40 -160 74 -62 C30 -84 -30 -84 -74 -58Z', '#8fb7e6', ink, 6); path(c, 'M30 -122 Q92 -140 116 -84 Q84 -96 62 -92Z', '#8fb7e6', ink, 6); ell(c, 116, -78, 14, 14, '#fff6e4', ink, 5); c.beginPath(); c.moveTo(-80, -56); c.quadraticCurveTo(0, -92, 80, -58); paint(c, null, ink, 24); paint(c, null, '#fff6e4', 14); }
          if (q.back) return;
          for (const s of sides) { warm(c, tx * .8 + s * 68, 26, 28, P.F.bl); eye(c, P, s, tx + s * 39, -12, 24, '#7a4fb0', '#a5562f'); }
          for (const s of sides) { ell(c, tx + s * 39, -10, 34 * (1 - max(0, s * P.turn) * .2), 34, 'rgba(210,246,255,.14)', '#1f8f98', 6.5); quad(c, tx + s * 39 - 20, -22, tx + s * 39 - 15, -34, tx + s * 39 - 3, -36, 'rgba(255,255,255,.75)', 4); }
          quad(c, tx - 7, -12, tx, -17, tx + 7, -12, '#1f8f98', 6.5);
          for (const s of sides) for (const k of [0, 1]) quad(c, tx * 1.1 + s * 40, 32 + k * 9, tx * 1.1 + s * 64, 27 + k * 13, tx * 1.1 + s * 82, 29 + k * 19, 'rgba(125,67,43,.55)', 2.6);
          ell(c, tx * 1.35, 21, 9.5, 7, '#e2566f', ink, 4); mouth(c, P, tx * 1.2, 42, 28);
        });
        for (const a of arms) if (a.front) arm(c, a, A);
      });
    } };
  };

  T.sock = c => { path(c, 'M-17 -44 L17 -44 L19 -4 Q22 10 40 14 Q54 22 46 36 Q36 44 6 40 Q-16 36 -18 10Z', '#ff7a68', ink, 6); path(c, 'M-20 -50 L20 -50 L19 -34 L-19 -34Z', cream, ink, 5); for (const y of [-20, -4]) line(c, [[-15, y], [16, y]], cream, 7); path(c, 'M30 13 Q54 20 46 36 Q40 42 28 41Z', cream); };
  T.path = path; T.ink = ink; T.quad = quad;
};
