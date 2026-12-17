// Drawing kit: colours, shapes with ink outline and cel shading, and the shared face parts (eyes, brows, mouths, beaks).
const path = require('path');
const { createCanvas, GlobalFonts } = require('@napi-rs/canvas');
const { TAU, clamp, lerp, hash, rng } = require('./core');
GlobalFonts.registerFromPath(path.join(__dirname, '../../assets/fonts/LilitaOne-Regular.ttf'), 'Lilita');
// a squash or an overshooting ease can push a radius just below zero for a frame: never let that crash a render
{ const P = Object.getPrototypeOf(createCanvas(2, 2).getContext('2d')), e0 = P.ellipse, a0 = P.arc; P.ellipse = function (x, y, rx, ry, ...r) { return e0.call(this, x, y, Math.abs(rx) || 0.01, Math.abs(ry) || 0.01, ...r); }; P.arc = function (x, y, r, ...q) { return a0.call(this, x, y, Math.abs(r) || 0.01, ...q); }; }
const FONT = '"Lilita", "Arial Rounded MT Bold", sans-serif', INK = '#161b33';

// ---------- colour ----------
const hex2 = (h) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const rgb = (r, g, b, a = 1) => (a >= 1 ? `rgb(${r | 0},${g | 0},${b | 0})` : `rgba(${r | 0},${g | 0},${b | 0},${a.toFixed(3)})`);
const mixc = (a, b, p) => { const A = hex2(a), B = hex2(b); return '#' + [0, 1, 2].map((i) => Math.round(lerp(A[i], B[i], clamp(p))).toString(16).padStart(2, '0')).join(''); };
const shade = (h, k) => (k <= 1 ? mixc('#000000', h, k) : mixc(h, '#ffffff', k - 1)); // k<1 darker, k>1 lighter
const alpha = (h, a) => { const [r, g, b] = hex2(h); return rgb(r, g, b, a); };

// ---------- shapes ----------
function paint(c, fill, stroke, lw = 6) {
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(); }
}
const ell = (c, x, y, rx, ry, fill, stroke, lw, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0.01, rx), Math.max(0.01, ry), rot, 0, TAU); paint(c, fill, stroke, lw); };
const rr = (c, x, y, w, h, r, fill, stroke, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, fill, stroke, lw); };
const poly = (c, pts, fill, stroke, lw) => { c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); paint(c, fill, stroke, lw); };
const line = (c, pts, stroke, lw) => { c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); paint(c, null, stroke, lw); };
// smooth curve through points (Catmull-Rom). closed = loop. Only builds the path.
function smooth(c, pts, closed = true, tension = 0.5) {
  const n = pts.length, g = (i) => (closed ? pts[(i + n) % n] : pts[clamp(i, 0, n - 1)]);
  c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2), k = tension / 3 * 2;
    c.bezierCurveTo(p1[0] + (p2[0] - p0[0]) * k / 2, p1[1] + (p2[1] - p0[1]) * k / 2, p2[0] - (p3[0] - p1[0]) * k / 2, p2[1] - (p3[1] - p1[1]) * k / 2, p2[0], p2[1]);
  }
  if (closed) c.closePath();
}
// A solid cartoon shape: flat colour, a crescent of shadow on one side, ink outline.
// pathFn(c) must build the path (beginPath ... closePath). o: { sh:[dx,dy] shadow offset, dark, lw, ink, hi }
function blob(c, pathFn, col, o = {}) {
  const sh = o.sh === undefined ? [-10, -12] : o.sh, lw = o.lw === undefined ? 6 : o.lw;
  if (sh) {
    c.save(); pathFn(c); c.fillStyle = o.dark || shade(col, 0.78); c.fill(); c.clip();
    c.translate(sh[0], sh[1]); pathFn(c); c.fillStyle = col; c.fill(); c.restore();
  } else { pathFn(c); c.fillStyle = col; c.fill(); }
  if (lw) { pathFn(c); paint(c, null, o.ink || INK, lw); }
}
function heart(c, x, y, s, fill, stroke, lw) {
  c.beginPath(); c.moveTo(x, y + s * 0.9);
  c.bezierCurveTo(x - s * 1.7, y - s * 0.2, x - s * 0.6, y - s * 1.35, x, y - s * 0.4);
  c.bezierCurveTo(x + s * 0.6, y - s * 1.35, x + s * 1.7, y - s * 0.2, x, y + s * 0.9); c.closePath(); paint(c, fill, stroke, lw);
}
function star(c, x, y, r, fill, stroke, lw = 4, n = 5, inner = 0.45, rot = 0) {
  c.beginPath();
  for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * TAU - TAU / 4 + rot, q = i % 2 ? r * inner : r; c[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * q, y + Math.sin(a) * q); }
  c.closePath(); paint(c, fill, stroke, lw);
}
function spiral(c, x, y, r, stroke, lw, rot = 0, turns = 2.4) {
  c.beginPath(); for (let i = 0; i <= 40; i++) { const p = i / 40, a = p * turns * TAU + rot, q = p * r; c[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * q, y + Math.sin(a) * q); } paint(c, null, stroke, lw);
}
// four-point sparkle
function twinkle(c, x, y, r, fill, rot = 0) {
  c.beginPath(); for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU + rot, q = i % 2 ? r * 0.22 : r; c[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fillStyle = fill; c.fill();
}
function glow(c, x, y, r, col, a = 0.6) {
  const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, alpha(col, a)); g.addColorStop(1, alpha(col, 0));
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
}
function vgrad(c, y0, y1, stops) { const g = c.createLinearGradient(0, y0, 0, y1); stops.forEach((s, i) => g.addColorStop(Array.isArray(s) ? s[0] : i / (stops.length - 1), Array.isArray(s) ? s[1] : s)); return g; }
// paper grain over whatever is already painted (keeps transparency). Makes flat backgrounds feel painted.
let grainTile = null;
function grain(c, x, y, w, h, a = 0.07) {
  if (!grainTile) {
    grainTile = createCanvas(256, 256); const g = grainTile.getContext('2d'), im = g.createImageData(256, 256), r = rng(99);
    for (let i = 0; i < 256 * 256; i++) { const v = r() < 0.5 ? 0 : 255, k = r(); im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = v; im.data[i * 4 + 3] = k * k * 255; }
    g.putImageData(im, 0, 0);
  }
  c.save(); c.globalCompositeOperation = 'source-atop'; c.globalAlpha = a; c.fillStyle = c.createPattern(grainTile, 'repeat'); c.fillRect(x, y, w, h); c.restore();
}
function text(c, s, x, y, size, fill, stroke, lw, rot = 0) {
  c.save(); c.translate(x, y); c.rotate(rot); c.font = `${size}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  if (stroke) { c.lineWidth = lw || size * 0.2; c.strokeStyle = stroke; c.strokeText(s, 0, 0); }
  c.fillStyle = fill; c.fillText(s, 0, 0); c.restore();
}

// ---------- faces ----------
// Every expression is a set of numbers, so faces can morph smoothly from one to another.
const FACE0 = { eo: 1, es: 1, ps: 1, lx: 0, ly: 0, lid: 0, la: 0, lo: 0, ba: 0, by: 0, asym: 0, mw: 1, mo: 0, sm: 0.25, te: 0, tg: 0, wv: 0, bl: 0, ec: 1, veins: 0, shine: 0 };
const FACES = {
  neutral: {},
  smile: { sm: 0.65, by: 0.1 },
  happy: { sm: 0.9, mo: 0.3, lo: 0.25, by: 0.25 },
  grin: { sm: 1, mo: 0.42, te: 1, mw: 1.2, by: 0.3, lo: 0.3 },
  joy: { eo: 0, ec: 1, sm: 1, mo: 0.75, by: 0.45, bl: 0.7, tg: 0.3 },
  laugh: { eo: 0, ec: 1, sm: 1, mo: 1.15, by: 0.55, tg: 0.4, mw: 1.1, bl: 0.4 },
  smug: { lid: 0.45, la: -0.15, sm: 0.75, mw: 0.9, asym: 0.7, lx: 0.5, by: 0.1 },
  scheme: { lid: 0.3, la: -0.6, ba: -0.85, sm: 1, mo: 0.4, te: 1, mw: 1.25, by: -0.15 },
  angry: { la: -0.8, lid: 0.25, ba: -1, by: -0.4, sm: -0.75, mw: 0.9 },
  rage: { la: -1, lid: 0.3, ba: -1, by: -0.5, sm: -0.55, mo: 0.65, te: 1, mw: 1.3, ps: 0.5, veins: 1, es: 1.1 },
  shock: { eo: 1.25, es: 1.4, ps: 0.34, by: 1, ba: 0.2, mo: 1.35, sm: -0.2, mw: 0.85, tg: 0.3 },
  scared: { eo: 1.2, es: 1.22, ps: 0.45, by: 0.9, ba: 0.9, mo: 0.5, sm: -0.85, wv: 1, te: 0.9, mw: 1.1 },
  sad: { la: 0.8, lid: 0.25, ba: 1, by: 0.2, sm: -0.9, ly: 0.4, mw: 0.8 },
  cry: { eo: 0, ec: -1, ba: 1, by: 0.3, mo: 1, sm: -1, tg: 0.25 },
  love: { sm: 0.9, mo: 0.3, bl: 1, by: 0.5, es: 1.15, style: 'heart' },
  dizzy: { sm: -0.1, mo: 0.4, tg: 1, wv: 1, by: 0.3, asym: 0.5, style: 'spiral' },
  sleepy: { lid: 0.65, la: 0.2, sm: 0, by: -0.1, ly: 0.3 },
  asleep: { eo: 0, ec: -1, sm: 0.2, mo: 0.3, mw: 0.7 },
  think: { lx: 0.6, ly: -0.7, sm: -0.1, mw: 0.6, asym: 0.8, by: 0.2 },
  ouch: { sm: -0.6, mo: 0.5, te: 1, by: 0.1, ba: -0.3, style: 'x' },
  ko: { sm: -0.2, mo: 0.45, tg: 1, style: 'x' },
  deadpan: { lid: 0.5, sm: 0, mw: 0.7, by: -0.3, ps: 0.8 },
  plead: { es: 1.3, ps: 1.5, shine: 1, ba: 1, by: 0.6, sm: -0.3, mw: 0.5, bl: 0.4, ly: -0.2 },
  determined: { la: -0.5, lid: 0.2, ba: -0.7, by: -0.3, sm: 0.1, mw: 0.8 },
  whistle: { mw: 0.42, mo: 0.4, sm: 0, lx: -0.8, ly: -0.6, by: 0.4 },
  gulp: { eo: 1.15, ps: 0.6, by: 0.7, ba: 0.7, sm: -0.4, mw: 0.6, wv: 0.6 },
  yum: { sm: 1, mo: 0.2, tg: 1, lid: 0.2, lo: 0.3, bl: 0.5, by: 0.3 },
  oh: { mo: 0.55, mw: 0.45, eo: 1.1, by: 0.5, sm: 0 },
  sus: { lid: 0.45, lo: 0.45, la: -0.2, lx: 0.8, sm: -0.3, mw: 0.7, asym: -0.6, by: -0.2 },
  star: { sm: 1, mo: 0.6, by: 0.6, es: 1.2, style: 'star' },
};
const faceOf = (name) => { if (!FACES[name]) throw new Error(`unknown face "${name}". Faces: ${Object.keys(FACES).join(', ')}`); return { ...FACE0, style: 'n', ...FACES[name] }; };

// one eye. side: -1 = screen-left eye, 1 = screen-right eye. o: { skin, blink (0..1), ink }
function eye(c, x, y, r, F, side, o = {}) {
  const ink = o.ink || INK, R = r * F.es, open = F.eo * (1 - (o.blink || 0)), lw = o.lw || 5;
  if (F.style === 'x') { const s = R * 0.62; c.beginPath(); c.moveTo(x - side * s, y - s); c.lineTo(x + side * s * 0.5, y); c.lineTo(x - side * s, y + s); paint(c, null, ink, lw + 3); return; }
  if (open < 0.14) { c.beginPath(); if (F.ec >= 0) c.arc(x, y + R * 0.45, R * 0.8, Math.PI * 1.13, Math.PI * 1.87); else c.arc(x, y - R * 0.5, R * 0.8, Math.PI * 0.13, Math.PI * 0.87); paint(c, null, ink, lw + 2); return; }
  const ry = R * clamp(open, 0, 1.4), rx = R;
  c.save(); c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, TAU); c.fillStyle = '#fff'; c.fill(); c.clip();
  ell(c, x, y - ry * 1.25, rx * 1.3, ry * 0.7, 'rgba(120,150,210,.28)'); // soft shadow under the upper lid
  if (F.veins > 0.05) { c.globalAlpha = F.veins; for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU + 0.4, x0 = x + Math.cos(a) * rx, y0 = y + Math.sin(a) * ry; c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(x + Math.cos(a + 0.3) * rx * 0.75, y + Math.sin(a + 0.3) * ry * 0.75, x + Math.cos(a - 0.1) * rx * 0.5, y + Math.sin(a - 0.1) * ry * 0.5); paint(c, null, '#e8394a', 2.5); } c.globalAlpha = 1; }
  const pr = R * 0.44 * F.ps, px = x + F.lx * Math.max(0, rx - pr) * 0.8, py = y + F.ly * Math.max(0, ry - pr) * 0.75;
  if (F.style === 'heart') heart(c, x, y + R * 0.05, R * 0.62, '#ff3d7f', '#b8134d', 3);
  else if (F.style === 'star') star(c, x, y, R * 0.8, '#ffd23a', '#c98a00', 3, 5, 0.45, (o.t || 0) * 2);
  else if (F.style === 'spiral') spiral(c, x, y, R * 0.85, ink, 4, -(o.t || 0) * 9 * side);
  else {
    ell(c, px, py, pr, pr, '#10131f');
    ell(c, px - pr * 0.34, py - pr * 0.36, pr * 0.36, pr * 0.36, '#fff'); ell(c, px + pr * 0.32, py + pr * 0.36, pr * 0.15, pr * 0.15, '#fff');
    if (F.shine > 0.05) { c.globalAlpha = F.shine; ell(c, px + pr * 0.25, py - pr * 0.45, pr * 0.2, pr * 0.2, '#fff'); ell(c, px - pr * 0.1, py + pr * 0.55 + Math.sin((o.t || 0) * 9) * 1.5, pr * 0.5, pr * 0.2, 'rgba(255,255,255,.75)'); c.globalAlpha = 1; }
  }
  const skin = o.skin || '#ccc';
  if (F.lid > 0.02 || Math.abs(F.la) > 0.05) { // upper lid, angled: la<0 angry (inner end low), la>0 sad (outer end low)
    const base = y - ry + 2 * ry * F.lid, yi = base - F.la * ry * 0.6, yo = base + F.la * ry * 0.6, xi = x - side * rx * 1.2, xo = x + side * rx * 1.2;
    c.beginPath(); c.moveTo(xi, y - ry * 2); c.lineTo(xo, y - ry * 2); c.lineTo(xo, yo); c.lineTo(xi, yi); c.closePath(); c.fillStyle = skin; c.fill();
    c.beginPath(); c.moveTo(xi, yi); c.lineTo(xo, yo); paint(c, null, ink, lw);
  }
  if (F.lo > 0.02) { const cy = y + ry * 2.2 - F.lo * ry * 1.25; c.beginPath(); c.ellipse(x, cy, rx * 1.35, ry * 1.2, 0, 0, TAU); c.fillStyle = skin; c.fill(); paint(c, null, ink, lw); }
  c.restore();
  c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, TAU); paint(c, null, ink, lw);
}
// eyebrow as a thick tapered stroke. ba: -1 angry .. 1 sad, by: height, asym: one brow up
function brow(c, x, y, w, F, side, col, thick = 9, ink = INK) {
  const y0 = y - F.by * w * 0.5 - F.asym * side * w * 0.28, t = F.ba * w * 0.34, xi = x - side * w * 0.5, xo = x + side * w * 0.55;
  c.beginPath(); c.moveTo(xi, y0 - t); c.quadraticCurveTo(x, y0 - w * 0.16 - Math.abs(t) * 0.15, xo, y0 + t);
  if (ink) paint(c, null, ink, thick + 6); paint(c, null, col, thick);
}
// mouth geometry shared by plain mouths and beaks
function mouthGeo(x, y, w, F) {
  const hw = w * F.mw, lift = F.sm * hw * 0.42, yc = y - lift, mu = y + lift * 0.12 - F.mo * hw * 0.2, ml = mu + F.mo * hw * 1.2;
  const k = lerp(0.5, 0.95, clamp(F.mo * 1.3)), Yu = (mu - 0.25 * yc) / 0.75, Yl = (ml - 0.25 * yc) / 0.75;
  return { x, y, hw, yc, mu, ml, k, Yu, Yl };
}
const upperCurve = (c, g) => { c.moveTo(g.x - g.hw, g.yc); c.bezierCurveTo(g.x - g.hw * g.k, g.Yu, g.x + g.hw * g.k, g.Yu, g.x + g.hw, g.yc); };
const lowerCurve = (c, g) => c.bezierCurveTo(g.x + g.hw * g.k, g.Yl, g.x - g.hw * g.k, g.Yl, g.x - g.hw, g.yc);
function mouthInside(c, g, F, o = {}) { // dark inside, tongue, teeth, outline
  const ink = o.ink || INK, lw = o.lw || 5, p = () => { c.beginPath(); upperCurve(c, g); lowerCurve(c, g); c.closePath(); };
  c.save(); p(); c.fillStyle = '#5a1326'; c.fill(); c.clip();
  if (F.te < 0.95) ell(c, g.x, g.ml - g.hw * 0.02, g.hw * 0.62, Math.max(2, (g.ml - g.mu) * 0.42), '#ff6f8a');
  if (F.te > 0.05) {
    if (F.te >= 0.95 && F.mo < 0.9) { // clenched: a wall of teeth
      p(); c.fillStyle = '#fff'; c.fill(); const my = (g.mu + g.ml) / 2, cy = lerp(g.yc, my, 1.25);
      c.beginPath(); c.moveTo(g.x - g.hw, g.yc);
      if (o.zig) { const n = 7; for (let i = 1; i < n; i++) { const p2 = i / n, bx = g.x - g.hw + 2 * g.hw * p2, by = lerp(g.yc, cy, 1 - Math.pow(2 * p2 - 1, 2)); c.lineTo(bx, by + (i % 2 ? 1 : -1) * (g.ml - g.mu) * 0.28); } c.lineTo(g.x + g.hw, g.yc); }
      else c.quadraticCurveTo(g.x, cy, g.x + g.hw, g.yc);
      paint(c, null, shade('#8892b0', 0.9), 3.5);
      if (!o.zig) for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(g.x + i * g.hw * 0.36, g.mu - 20); c.lineTo(g.x + i * g.hw * 0.36, g.ml + 20); paint(c, null, '#a9b2cc', 3); }
    } else { c.beginPath(); upperCurve(c, g); paint(c, null, '#fff', g.hw * 0.5 * F.te); if (F.te > 0.6) { c.beginPath(); c.moveTo(g.x + g.hw, g.yc); lowerCurve(c, g); paint(c, null, '#fff', g.hw * 0.3 * F.te); } }
  }
  c.restore(); p(); paint(c, null, ink, lw);
  if (F.tg > 0.55 && F.te < 0.95) { // tongue hanging out
    const ty = g.ml - 4, th = g.hw * 0.62 * F.tg, tx = g.x + g.hw * 0.18; c.beginPath(); c.moveTo(tx - g.hw * 0.3, ty); c.bezierCurveTo(tx - g.hw * 0.34, ty + th * 1.3, tx + g.hw * 0.34, ty + th * 1.3, tx + g.hw * 0.3, ty); c.closePath(); paint(c, '#ff6f8a', ink, lw - 1);
    c.beginPath(); c.moveTo(tx, ty + 2); c.lineTo(tx, ty + th * 0.6); paint(c, null, '#d9486a', 3);
  }
}
function closedLine(c, g, F, o = {}) {
  const ink = o.ink || INK, lw = o.lw || 5; c.beginPath();
  if (F.wv > 0.1) { const n = 24; for (let i = 0; i <= n; i++) { const p = i / n, bx = g.x - g.hw + 2 * g.hw * p, by = lerp(g.yc, g.mu, 1 - Math.pow(2 * p - 1, 2)) + Math.sin(p * TAU * 3 + (o.t || 0) * 22) * g.hw * 0.09 * F.wv; c[i ? 'lineTo' : 'moveTo'](bx, by); } }
  else upperCurve(c, g);
  paint(c, null, ink, lw);
}
// plain mouth (drawn straight on a face)
function mouth(c, x, y, w, F, o = {}) {
  const g = mouthGeo(x, y, w, F);
  if (F.mo < 0.07) { closedLine(c, g, F, o); if (F.tg > 0.55) mouthInside(c, { ...g, ml: g.mu + 2 }, { ...F, te: 0 }, o); } else mouthInside(c, g, F, o);
  return g;
}
// wide bill (penguin, duck): the same mouth, wrapped in an upper and a lower bill
function beak(c, x, y, w, F, col, o = {}) {
  const g = mouthGeo(x, y, w, F), ink = o.ink || INK, lw = o.lw || 5, dk = shade(col, 0.8), hw = g.hw, top = Math.min(g.mu, g.yc) - hw * 0.62, bot = Math.max(g.ml, g.yc) + hw * (0.2 + 0.1 * clamp(F.mo));
  // lower bill
  const low = () => { c.beginPath(); c.moveTo(x - hw * 1.04, g.yc); c.bezierCurveTo(x - hw * 0.9, bot + hw * 0.22, x + hw * 0.9, bot + hw * 0.22, x + hw * 1.04, g.yc); c.bezierCurveTo(x + hw * g.k, g.Yu, x - hw * g.k, g.Yu, x - hw * 1.04, g.yc); c.closePath(); };
  low(); paint(c, dk, ink, lw);
  if (F.mo >= 0.07) mouthInside(c, g, F, o);
  // upper bill
  const up = () => { c.beginPath(); c.moveTo(x - hw * 1.1, g.yc); c.bezierCurveTo(x - hw * 1.0, top - hw * 0.12, x + hw * 1.0, top - hw * 0.12, x + hw * 1.1, g.yc); c.bezierCurveTo(x + hw * g.k, g.Yu, x - hw * g.k, g.Yu, x - hw * 1.1, g.yc); c.closePath(); };
  blob(c, up, col, { sh: [0, -hw * 0.16], dark: dk, lw, ink });
  ell(c, x - hw * 0.2, top + hw * 0.34, hw * 0.05, hw * 0.08, ink); ell(c, x + hw * 0.2, top + hw * 0.34, hw * 0.05, hw * 0.08, ink);
  if (F.mo < 0.07 && F.wv > 0.1) closedLine(c, g, F, o);
  if (F.mo < 0.07 && F.tg > 0.55) mouthInside(c, { ...g, ml: g.mu + 2 }, { ...F, te: 0 }, o);
  return g;
}
const blush = (c, x, y, r, a) => { if (a > 0.02) ell(c, x, y, r, r * 0.62, `rgba(255,95,135,${(0.55 * a).toFixed(3)})`); };

module.exports = { FONT, INK, hex2, rgb, mixc, shade, alpha, paint, ell, rr, poly, line, smooth, blob, heart, star, spiral, twinkle, glow, vgrad, grain, text, FACE0, FACES, faceOf, eye, brow, mouth, beak, mouthGeo, blush, createCanvas };
