// The whole art department: backgrounds, characters, props, effects, captions. All flat-colour vector
// shapes drawn with Canvas 2D. frame(ctx, t) is a pure function of time.
const path = require('path');
const fs = require('fs');
const { createCanvas, GlobalFonts, Image } = require('@napi-rs/canvas');
const { W, H, GY, TAU, clamp, lerp, rnd, EASE, tv, sv, moving, meta, pos } = require('./util');
GlobalFonts.registerFromPath(path.join(__dirname, '../assets/fonts/LilitaOne-Regular.ttf'), 'Lilita');
const FONT = '"Lilita", "Arial Rounded MT Bold", sans-serif', INK = '#2b2140';

// ---------- tiny shape kit ----------
const shade = (hex, k) => {
  const n = parseInt(hex.slice(1), 16);
  const f = (v) => Math.round(clamp(k <= 1 ? v * k : v + (255 - v) * (k - 1), 0, 255));
  return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`;
};
function paint(c, fill, stroke, lw = 5) {
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); }
}
function ell(c, x, y, rx, ry, fill, stroke, lw, rot = 0) { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); paint(c, fill, stroke, lw); }
function rr(c, x, y, w, h, r, fill, stroke, lw) { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, fill, stroke, lw); }
function poly(c, pts, fill, stroke, lw) { c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); paint(c, fill, stroke, lw); }
function heart(c, x, y, s, fill) {
  c.beginPath(); c.moveTo(x, y + s * 0.9);
  c.bezierCurveTo(x - s * 1.6, y - s * 0.2, x - s * 0.6, y - s * 1.3, x, y - s * 0.4);
  c.bezierCurveTo(x + s * 0.6, y - s * 1.3, x + s * 1.6, y - s * 0.2, x, y + s * 0.9); paint(c, fill);
}
function star(c, x, y, r, fill, stroke) {
  const p = []; for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU - TAU / 4, q = i % 2 ? r * 0.45 : r; p.push([x + Math.cos(a) * q, y + Math.sin(a) * q]); }
  poly(c, p, fill, stroke, 4);
}
function glow(c, x, y, r, col) {
  const g = c.createRadialGradient(x, y, r * 0.5, x, y, r * 2.8);
  g.addColorStop(0, col); g.addColorStop(1, 'rgba(255,255,255,0)');
  c.globalAlpha = 0.55; ell(c, x, y, r * 2.8, r * 2.8, g); c.globalAlpha = 1;
}

// ---------- faces (shared by every character) ----------
function eye(c, x, y, r, o) {
  const m = o.mood;
  if (o.blink || m === 'joy') {
    c.beginPath(); c.lineWidth = 5; c.strokeStyle = o.ink || INK;
    if (m === 'joy') c.arc(x, y + r * 0.35, r * 0.75, Math.PI * 1.12, Math.PI * 1.88); else c.arc(x, y - r * 0.3, r * 0.7, Math.PI * 0.15, Math.PI * 0.85);
    c.stroke(); return;
  }
  const wide = m === 'surprised' || m === 'scared', R = r * (wide ? 1.12 : 1);
  ell(c, x, y, R, R, '#fff', INK, 4);
  const pr = r * (wide ? 0.4 : 0.62), px = x + (o.look || 0) * r * 0.25, py = y + (m === 'sad' ? r * 0.18 : m === 'think' ? -r * 0.28 : 0);
  if (m === 'love') heart(c, px, py, r * 0.55, '#ff4f8b');
  else { ell(c, px, py, pr, pr, '#241a2e'); ell(c, px - pr * 0.35, py - pr * 0.38, pr * 0.32, pr * 0.32, '#fff'); ell(c, px + pr * 0.3, py + pr * 0.35, pr * 0.14, pr * 0.14, '#fff'); }
  if (m === 'sleepy' || m === 'angry' || m === 'sad') { // eyelids give the expression
    const s = (m === 'angry' ? 1 : -1) * -o.side, yl = y - r * (0.55 + 0.45 * s), yr = y - r * (0.55 - 0.45 * s), ys = y - r * 0.05;
    c.save(); c.beginPath(); c.arc(x, y, R + 3, 0, TAU); c.clip();
    c.beginPath();
    if (m === 'sleepy') c.rect(x - r * 1.4, y - r * 1.4, r * 2.8, r * 1.35);
    else { c.moveTo(x - r * 1.4, y - r * 1.5); c.lineTo(x + r * 1.4, y - r * 1.5); c.lineTo(x + r * 1.4, yr); c.lineTo(x - r * 1.4, yl); c.closePath(); }
    paint(c, o.skin);
    c.beginPath(); if (m === 'sleepy') { c.moveTo(x - r * 1.4, ys); c.lineTo(x + r * 1.4, ys); } else { c.moveTo(x - r * 1.4, yl); c.lineTo(x + r * 1.4, yr); }
    paint(c, null, INK, 5); c.restore();
    ell(c, x, y, R, R, null, INK, 4);
  }
}
function mouth(c, x, y, w, mood, open) {
  c.lineWidth = 5; c.strokeStyle = INK;
  if (open > 0.08 || mood === 'joy') {
    const o = Math.max(open, mood === 'joy' ? 0.5 : 0), rx = w * (0.3 + 0.2 * o), ry = w * (0.08 + 0.42 * o);
    c.save(); c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, TAU); c.fillStyle = '#7a1f2b'; c.fill(); c.clip();
    ell(c, x, y + ry * 0.8, rx * 0.75, ry * 0.6, '#ff7d8f'); c.restore();
    ell(c, x, y, rx, ry, null, INK, 5); return;
  }
  c.beginPath();
  if (mood === 'sad' || mood === 'angry') { c.moveTo(x - w * 0.3, y + w * 0.1); c.quadraticCurveTo(x, y - w * 0.14, x + w * 0.3, y + w * 0.1); }
  else if (mood === 'surprised' || mood === 'scared') { c.ellipse(x, y, w * 0.12, w * 0.16, 0, 0, TAU); c.fillStyle = '#7a1f2b'; c.fill(); }
  else if (mood === 'sleepy' || mood === 'think') { c.moveTo(x - w * 0.15, y); c.lineTo(x + w * 0.15, y); }
  else { c.moveTo(x - w * 0.35, y - w * 0.08); c.quadraticCurveTo(x, y + w * 0.3, x + w * 0.35, y - w * 0.08); }
  c.stroke();
}
const blush = (c, x, y, r) => ell(c, x, y, r, r * 0.65, 'rgba(255,110,150,.5)');

// ---------- character rigs: drawn facing right with feet at (0,0) ----------
const drawer = require('./drawer')({ rr, ell, poly, paint, eye, mouth, rnd });
const RIG = {
  ...drawer.rigs,
  elephant(c, a) { // one rig for the whole elephant family; show.json "look" picks clothes and accessories
    const { t, col } = a, L = a.look || {}, dk = shade(col, 0.55), o = { ...a, skin: col }, cl = L.cloth || '#ff5a5f', cd = shade(cl, 0.6);
    const ear = Math.sin(t * 2.2 + a.seed) * 0.06, sw = Math.sin(t * 1.8 + a.seed) * 5, lift = a.open * 16 + (a.mood === 'joy' ? 16 : 0), wv = a.open > 0.1 ? Math.sin(t * 13) * 0.3 : 0, wk = a.moving ? Math.sin(t * 11) * 9 : 0;
    c.beginPath(); c.moveTo(-58, -72); c.quadraticCurveTo(-94, -76, -96, -48); paint(c, null, dk, 6);
    for (const s of [-1, 1]) { const up = Math.max(0, s * wk), x = s < 0 ? -50 : 8; rr(c, x, -66 - up, 42, 66, 16, col, dk, 5); for (let i = 0; i < 3; i++) ell(c, x + 9 + i * 12, -6 - up, 5, 4, '#fff'); }
    for (const s of [-1, 1]) ell(c, s * 72, -106, 16, 36, col, dk, 5, s * -0.35 + (s > 0 ? -wv : 0));
    if (L.dress) poly(c, [[-50, -142], [50, -142], [88, -48], [-88, -48]], cl, cd, 5); else ell(c, 0, -96, 66, 58, cl, cd, 5);
    if (L.tie) poly(c, [[-9, -138], [9, -138], [13, -98], [0, -84], [-13, -98]], L.tie, shade(L.tie, 0.6), 3);
    for (const s of [-1, 1]) { c.save(); c.translate(s * 64, -206); c.rotate(s * ear); ell(c, s * 40, 0, 52, 64, col, dk, 5); ell(c, s * 42, 2, 31, 43, '#ffc2d4'); c.restore(); }
    ell(c, 0, -202, 80, 72, col, dk, 5);
    eye(c, -30, -220, 20, { ...o, side: -1, look: 0.3 }); eye(c, 30, -220, 20, { ...o, side: 1, look: 0.3 });
    if (L.lashes) { c.beginPath(); for (const s of [-1, 1]) { c.moveTo(s * 47, -230); c.lineTo(s * 60, -239); c.moveTo(s * 50, -221); c.lineTo(s * 64, -223); } paint(c, null, INK, 3); }
    blush(c, -58, -188, 11); blush(c, 58, -188, 11);
    mouth(c, -32, -152, 34, a.mood, a.open);
    c.beginPath(); c.moveTo(0, -198); c.bezierCurveTo(-4 + sw * 0.3, -162, 6 + sw, -136 - lift * 0.3, 46 + sw, -134 - lift); paint(c, null, dk, 38); paint(c, null, col, 28);
    c.beginPath(); c.moveTo(-9, -178); c.lineTo(10, -178); c.moveTo(-8, -164); c.lineTo(11, -164); paint(c, null, dk, 3);
    if (L.tusks) for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * 22, -174); c.quadraticCurveTo(s * 30, -152, s * 42, -160); paint(c, null, dk, 12); paint(c, null, '#fff', 7); }
    if (L.pearls) for (let i = -3; i <= 3; i++) ell(c, i * 13, -128 - Math.abs(i) * 3, 6, 6, '#fff', '#b0a8c8', 2);
    if (L.glasses) { ell(c, -30, -220, 25, 25, null, '#7a4a2b', 4); ell(c, 30, -220, 25, 25, null, '#7a4a2b', 4); c.beginPath(); c.moveTo(-5, -220); c.lineTo(5, -220); paint(c, null, '#7a4a2b', 4); }
    if (L.bow) { for (const s of [-1, 1]) poly(c, [[-44, -270], [-44 + s * 36, -292], [-44 + s * 36, -250]], L.bow, shade(L.bow, 0.6), 4); ell(c, -44, -270, 10, 10, L.bow, shade(L.bow, 0.6), 4); }
    if (L.cap) { c.beginPath(); c.arc(0, -254, 56, Math.PI, 0); c.closePath(); paint(c, L.cap, shade(L.cap, 0.6), 5); rr(c, 8, -262, 74, 15, 7, L.cap, shade(L.cap, 0.6), 5); }
    if (L.hat) { rr(c, -44, -312, 88, 46, 12, L.hat, shade(L.hat, 0.6), 5); rr(c, -74, -274, 148, 17, 8, L.hat, shade(L.hat, 0.6), 5); }
    if (L.bun) ell(c, 0, -284, 30, 26, L.bun, shade(L.bun, 0.6), 5);
  },
  alien(c, a) { // Zuzu: a round little alien with a bobbing antenna
    const { t, col } = a, dk = shade(col, 0.5), b = Math.sin(t * 3 + a.seed) * 3, an = Math.sin(t * 4 + a.seed) * 10, o = { ...a, skin: col };
    ell(c, -34, -8, 27, 12, shade(col, 0.8), dk, 5); ell(c, 34, -8, 27, 12, shade(col, 0.8), dk, 5);
    c.beginPath(); c.moveTo(0, -175); c.quadraticCurveTo(12 + an * 0.6, -205, 22 + an, -226); paint(c, null, dk, 7); ell(c, 22 + an, -232, 14, 14, '#ffe45c', '#d99a00', 4);
    const wv = a.open > 0.1 ? Math.sin(t * 14) * 0.35 : 0;
    ell(c, -80, -84, 14, 28, col, dk, 5, 0.45 + wv); ell(c, 80, -84, 14, 28, col, dk, 5, -0.45 - wv);
    c.beginPath(); c.moveTo(-72, -40); c.bezierCurveTo(-98, -150, -52, -188 + b, 0, -188 + b); c.bezierCurveTo(52, -188 + b, 98, -150, 72, -40); c.bezierCurveTo(62, -2, -62, -2, -72, -40); paint(c, col, dk, 5);
    ell(c, 0, -50, 40, 28, shade(col, 1.4));
    eye(c, -27, -126 + b, 27, { ...o, side: -1, look: 0.4 }); eye(c, 31, -126 + b, 27, { ...o, side: 1, look: 0.4 });
    blush(c, -60, -96, 11); blush(c, 64, -96, 11); mouth(c, 2, -84, 60, a.mood, a.open);
  },
  robot(c, a) { // Bolt: boxy robot, face on a screen, blinking antenna
    const { t, col } = a, dk = shade(col, 0.5), hv = Math.sin(t * 3 + a.seed) * 3, o = { ...a, skin: '#1d2b4a', ink: '#6ff0ff' }, sw = a.open > 0.1 ? Math.sin(t * 12) * 12 : 0, G = '#5d6170';
    rr(c, -60, -24, 46, 24, 9, G, INK, 4); rr(c, 14, -24, 46, 24, 9, G, INK, 4);
    for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * 74, -116); c.lineTo(s * 104, -72 + s * sw); paint(c, null, INK, 20); paint(c, null, G, 12); ell(c, s * 104, -68 + s * sw, 13, 13, '#ffd23f', INK, 4); }
    rr(c, -72, -132, 144, 110, 24, col, dk, 5); rr(c, -44, -108, 88, 54, 12, shade(col, 1.35), dk, 3);
    ['#ff5a5f', '#ffd23f', '#6fd44a'].forEach((k, i) => ell(c, -24 + i * 24, -81, 9, 9, Math.floor(t * 3 + i) % 3 ? shade(k, 0.6) : k, INK, 2));
    rr(c, -15, -148, 30, 20, 4, G, INK, 3);
    c.beginPath(); c.moveTo(0, -250 + hv); c.lineTo(0, -276 + hv); paint(c, null, INK, 6); ell(c, 0, -284 + hv, 11, 11, Math.sin(t * 6) > 0 ? '#ff5a5f' : '#ffb3b5', INK, 3);
    rr(c, -84, -250 + hv, 168, 108, 30, col, dk, 5); rr(c, -66, -236 + hv, 132, 80, 20, '#1d2b4a', INK, 4);
    eye(c, -30, -202 + hv, 18, { ...o, side: -1, look: 0.3 }); eye(c, 30, -202 + hv, 18, { ...o, side: 1, look: 0.3 });
    c.beginPath(); const y = -170 + hv, down = a.mood === 'sad' || a.mood === 'angry' || a.mood === 'scared' ? -1 : 1;
    if (a.open > 0.08) { c.ellipse(0, y, 14 + a.open * 6, 3 + a.open * 9, 0, 0, TAU); paint(c, '#6ff0ff'); } else { c.moveTo(-17, y - down * 4); c.quadraticCurveTo(0, y + down * 9, 17, y - down * 4); paint(c, null, '#6ff0ff', 5); }
  },
  cat(c, a) { // Captain Whiskers: a cat in a space suit and bubble helmet
    const { t, col } = a, dk = shade(col, 0.55), o = { ...a, skin: col }, tw = Math.sin(t * 2.5 + a.seed) * 10, S = '#5b8cff', SD = '#2f4fa8';
    c.beginPath(); c.moveTo(-46, -24); c.quadraticCurveTo(-112, -30, -102 - tw, -96); paint(c, null, dk, 24); paint(c, null, col, 14);
    ell(c, -30, -8, 25, 12, '#fff', INK, 4); ell(c, 30, -8, 25, 12, '#fff', INK, 4);
    ell(c, 0, -62, 62, 62, S, SD, 5); rr(c, -22, -78, 44, 34, 8, '#dfe9ff', SD, 3); ell(c, -8, -61, 6, 6, '#ff5a5f'); ell(c, 9, -61, 6, 6, '#ffd23f');
    for (const s of [-1, 1]) { ell(c, s * 62, -66, 15, 26, S, SD, 5, s * -0.4); poly(c, [[s * 54, -196], [s * 44, -246], [s * 14, -212]], col, dk, 5); poly(c, [[s * 46, -204], [s * 41, -232], [s * 24, -212]], '#ffb3c8'); }
    ell(c, 0, -166, 68, 60, col, dk, 5);
    eye(c, -25, -172, 19, { ...o, side: -1, look: 0.3 }); eye(c, 27, -172, 19, { ...o, side: 1, look: 0.3 });
    poly(c, [[-7, -152], [9, -152], [1, -143]], '#ff8fb0', dk, 2);
    c.beginPath(); for (const s of [-1, 1]) for (const d of [-8, 6]) { c.moveTo(s * 34, -142); c.lineTo(s * 72, -142 + d); } paint(c, null, dk, 3);
    blush(c, -44, -146, 9); blush(c, 46, -146, 9); mouth(c, 1, -131, 34, a.mood, a.open);
    rr(c, -52, -106, 104, 20, 10, '#dfe3ee', INK, 4);
    ell(c, 0, -170, 96, 92, 'rgba(190,230,255,.2)', '#eef4ff', 6); c.beginPath(); c.arc(0, -170, 78, Math.PI * 1.15, Math.PI * 1.45); paint(c, null, 'rgba(255,255,255,.7)', 8);
  },
  twinkle(c, a) { // Mimi: a tiny floating star
    const { t, col } = a, o = { ...a, skin: col };
    c.translate(0, Math.sin(t * 4 + a.seed) * 10 - 70); c.rotate(Math.sin(t * 2 + a.seed) * 0.1);
    glow(c, 0, 0, 44, '#fff6b0'); star(c, 0, 4, 78, col, '#d99a00');
    eye(c, -17, -4, 12, { ...o, side: -1, look: 0.3 }); eye(c, 17, -4, 12, { ...o, side: 1, look: 0.3 });
    blush(c, -32, 12, 6); blush(c, 32, 12, 6); mouth(c, 0, 16, 26, a.mood, a.open);
  },
  snake(c, a) {
    const { t, col } = a, dk = shade(col, 0.5), N = 90, pts = [];
    const ph = a.moving ? t * 14 : t * 2.5, amp = a.moving ? 26 : 9, sway = Math.sin(t * 1.7 + a.seed) * 8;
    for (let i = 0; i <= N; i++) {
      const u = i / N, r = 7 + 23 * EASE.out(clamp(u / 0.4)) - (u > 0.75 ? (u - 0.75) * 16 : 0);
      let x, y;
      if (u < 0.6) { const g = u / 0.6; x = -370 + g * 370; y = -r - (0.5 + 0.5 * Math.sin(g * 9 - ph)) * amp * (1 - g * g); }
      else { const v = (u - 0.6) / 0.4, w = 1 - v; x = 3 * w * w * v * 80 + 3 * w * v * v * 15 + v * v * v * 60 + sway * v * v; y = w * w * w * -30 + 3 * w * w * v * -30 + 3 * w * v * v * -150 + v * v * v * -215; }
      pts.push([x, y, r]);
    }
    pts.forEach((p, i) => { const q = pts[Math.min(i + 1, N)], o = pts[Math.max(i - 1, 0)], tx = q[0] - o[0], ty = q[1] - o[1], l = Math.hypot(tx, ty) || 1; p[3] = -ty / l; p[4] = tx / l; });
    for (const [x, y, r] of pts) ell(c, x, y, r + 5, r + 5, dk);
    for (const [x, y, r] of pts) ell(c, x, y, r, r, col);
    for (const [x, y, r, nx, ny] of pts) ell(c, x + nx * r * 0.36, y + ny * r * 0.36, r * 0.6, r * 0.6, '#ffe680');
    pts.forEach(([x, y, r, nx, ny], i) => { if (i % 7 === 3 && i < N - 10) ell(c, x - nx * r * 0.5, y - ny * r * 0.5, r * 0.34, r * 0.28, shade(col, 0.75)); });
    const s = pts[N - 14], f = Math.sin(t * 5 + a.seed) * 8; // little red scarf
    poly(c, [[s[0] - 20, s[1] - 4], [s[0] - 78, s[1] + 6 + f], [s[0] - 62, s[1] + 34 + f]], '#ff5a5f', '#a82a30', 4);
    rr(c, s[0] - 36, s[1] - 14, 74, 28, 13, '#ff5a5f', '#a82a30', 4);
    const hx = pts[N][0], hy = pts[N][1] - 18 - a.open * 5, o = { ...a, skin: col };
    ell(c, hx + 8, hy, 78, 66, col, dk, 5);
    blush(c, hx - 40, hy + 22, 15); blush(c, hx + 66, hy + 20, 13);
    eye(c, hx - 12, hy - 12, 25, { ...o, side: -1, look: 0.6 }); eye(c, hx + 44, hy - 12, 23, { ...o, side: 1, look: 0.6 });
    if (a.open < 0.05 && (t + a.seed) % 5 < 0.3 && a.mood !== 'sleepy') { // tongue flick
      c.beginPath(); c.moveTo(hx + 60, hy + 34); c.lineTo(hx + 104, hy + 38); c.lineTo(hx + 120, hy + 28); c.moveTo(hx + 104, hy + 38); c.lineTo(hx + 120, hy + 48); paint(c, null, '#ff4f6d', 5);
    }
    mouth(c, hx + 24, hy + 30, 56, a.mood, a.open);
  },
  frog(c, a) {
    const { t, col } = a, dk = shade(col, 0.5), b = Math.sin(t * 3 + a.seed) * 3, o = { ...a, skin: col };
    ell(c, -74, -20, 42, 24, shade(col, 0.82), dk, 5); ell(c, 74, -20, 42, 24, shade(col, 0.82), dk, 5);
    for (const s of [-1, 1]) ell(c, s * 42, -142 + b, 35, 35, col, dk, 5);
    ell(c, 0, -74 + b * 0.3, 90, 76 + b, col, dk, 5); ell(c, 0, -50, 58, 44, '#fff4c9');
    ell(c, -38, -6, 22, 10, col, dk, 4); ell(c, 38, -6, 22, 10, col, dk, 4);
    for (const s of [-1, 1]) eye(c, s * 42, -142 + b, 24, { ...o, side: s, look: 0.3 });
    blush(c, -62, -98, 13); blush(c, 62, -98, 13);
    mouth(c, 0, -96, 86, a.mood, a.open);
  },
  bird(c, a) {
    const { t, col } = a, dk = shade(col, 0.5), o = { ...a, skin: col };
    if (a.fly) c.translate(0, Math.sin(t * 5 + a.seed) * 12);
    else { c.beginPath(); c.moveTo(-16, -12); c.lineTo(-16, 0); c.lineTo(-4, 0); c.moveTo(16, -12); c.lineTo(16, 0); c.lineTo(28, 0); paint(c, null, '#f08a00', 6); }
    poly(c, [[-56, -74], [-108, -100], [-102, -52]], shade(col, 0.85), dk, 5);
    ell(c, 0, -72, 68, 64, col, dk, 5); ell(c, 14, -52, 42, 36, '#fff7d6');
    for (const i of [-1, 0, 1]) ell(c, i * 11 - 4, -140 - (i ? 0 : 8), 7, 17, col, dk, 4, i * 0.45);
    const wa = a.fly ? Math.sin(t * 22) * 0.9 : Math.sin(t * 2) * 0.08 + (a.open > 0.1 ? Math.sin(t * 20) * 0.2 : 0);
    c.save(); c.translate(-14, -72); c.rotate(wa - 0.3); ell(c, -26, 0, 40, 22, shade(col, 0.86), dk, 5); c.restore();
    eye(c, 14, -94, 19, { ...o, side: -1, look: 0.6 }); eye(c, 52, -94, 18, { ...o, side: 1, look: 0.6 });
    blush(c, -8, -66, 11);
    const op = a.open * 16 + (a.mood === 'surprised' || a.mood === 'scared' || a.mood === 'joy' ? 8 : 0);
    poly(c, [[54, -64], [90, -62 + op], [54, -52 + op]], '#f08a00', '#a85a00', 4);
    poly(c, [[52, -80], [100, -68], [54, -60]], '#ffa726', '#a85a00', 4);
  },
  turtle(c, a) {
    const { t, col } = a, skin = '#b8dd72', dk = shade(col, 0.5), sd = '#5f7d2c', nb = Math.sin(t * 1.5 + a.seed) * 4, lw = a.moving ? Math.sin(t * 9) * 9 : 0;
    rr(c, -90 + lw, -46, 48, 48, 16, skin, sd, 5); rr(c, 44 - lw, -46, 48, 48, 16, skin, sd, 5);
    poly(c, [[-106, -52], [-142, -40], [-106, -32]], skin, sd, 5);
    c.beginPath(); c.moveTo(92, -62); c.lineTo(150 + nb, -98); paint(c, null, sd, 46); paint(c, null, skin, 36);
    const hx = 158 + nb, hy = -110 - a.open * 3, o = { ...a, skin };
    ell(c, hx, hy, 50, 46, skin, sd, 5);
    eye(c, hx - 10, hy - 10, 15, { ...o, side: -1, look: 0.5 }); eye(c, hx + 24, hy - 10, 14, { ...o, side: 1, look: 0.5 });
    ell(c, hx - 10, hy - 10, 21, 21, null, '#7a4a2b', 4); ell(c, hx + 24, hy - 10, 20, 20, null, '#7a4a2b', 4); // wise little glasses
    blush(c, hx - 30, hy + 16, 9);
    mouth(c, hx + 10, hy + 22, 40, a.mood, a.open);
    c.beginPath(); c.moveTo(-120, -48); c.bezierCurveTo(-112, -200, 112, -200, 120, -48); c.closePath(); paint(c, col, dk, 5);
    for (const [x, y, r] of [[-56, -92, 24], [0, -128, 26], [56, -92, 24], [0, -74, 16]]) ell(c, x, y, r, r * 0.8, shade(col, 1.3), shade(col, 0.75), 4);
    rr(c, -126, -58, 252, 28, 14, shade(col, 1.35), dk, 5);
  },
};

// pictures from assets/img/*.svg (Noto emoji art), rasterised large once and cached
const IMG = new Map();
function pic(name) {
  if (!IMG.has(name)) { const im = new Image(); im.src = Buffer.from(fs.readFileSync(path.join(__dirname, '../assets/img', name + '.svg'), 'utf8').replace(/<svg([^>]*)>/, (m, at) => `<svg${at.replace(/\s(width|height)="[^"]*"/g, '')} width="512" height="512">`)); IMG.set(name, im); }
  return IMG.get(name);
}

// ---------- props: bottom-centre at (0,0), about 100px tall at scale 1 ----------
const PROP = {
  ...drawer.props,
  mango(c) {
    const g = c.createLinearGradient(-50, -100, 50, 0); g.addColorStop(0, '#ffe04a'); g.addColorStop(0.6, '#ffb02e'); g.addColorStop(1, '#ff6b3d');
    c.beginPath(); c.moveTo(-8, -108); c.bezierCurveTo(60, -118, 78, -30, 20, -4); c.bezierCurveTo(-30, 14, -70, -30, -52, -70); c.bezierCurveTo(-44, -92, -28, -104, -8, -108); paint(c, g, '#b3530f', 5);
    c.beginPath(); c.moveTo(-8, -108); c.lineTo(-4, -122); paint(c, null, '#7a4a2b', 6);
    ell(c, 14, -124, 20, 9, '#58c13f', '#2c7a23', 3, -0.4); ell(c, -24, -68, 9, 18, 'rgba(255,255,255,.5)', null, 0, 0.4);
  },
  apple(c) {
    ell(c, 0, -46, 48, 46, '#f0433a', '#9c1f1a', 5); c.beginPath(); c.moveTo(0, -88); c.quadraticCurveTo(4, -104, 12, -108); paint(c, null, '#7a4a2b', 6);
    ell(c, 24, -104, 16, 8, '#58c13f', '#2c7a23', 3, -0.5); ell(c, -20, -60, 8, 14, 'rgba(255,255,255,.5)', null, 0, 0.4);
  },
  ball(c) {
    ell(c, 0, -50, 50, 50, '#fff', INK, 5); c.save(); c.beginPath(); c.arc(0, -50, 48, 0, TAU); c.clip();
    ['#ff5a5f', '#ffd23f', '#3ab0ff'].forEach((k, i) => { c.beginPath(); c.moveTo(0, -50); c.arc(0, -50, 60, (i / 3) * TAU, (i / 3) * TAU + TAU / 6); paint(c, k); }); c.restore();
    ell(c, 0, -50, 50, 50, null, INK, 5);
  },
  rock(c) { c.beginPath(); c.moveTo(-60, 0); c.bezierCurveTo(-70, -50, -30, -80, 5, -74); c.bezierCurveTo(50, -70, 70, -30, 60, 0); c.closePath(); paint(c, '#a9adb8', '#5d6170', 5); ell(c, -14, -50, 16, 8, 'rgba(255,255,255,.4)', null, 0, -0.4); },
  cake(c) {
    rr(c, -55, -70, 110, 70, 12, '#ffc2d9', '#b0527a', 5); rr(c, -60, -84, 120, 30, 15, '#fff', '#b0527a', 5);
    for (const x of [-36, 0, 36]) ell(c, x, -56, 12, 14, '#fff'); ell(c, 0, -98, 13, 13, '#f0433a', '#9c1f1a', 4);
  },
  balloon(c, t) {
    const s = Math.sin(t * 2) * 6; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(10, -40, s, -70); paint(c, null, INK, 3);
    ell(c, s, -120, 42, 52, '#ff5a5f', '#a82a30', 5); ell(c, s - 14, -138, 8, 14, 'rgba(255,255,255,.5)', null, 0, 0.4);
  },
  seed(c) { c.beginPath(); c.moveTo(0, -44); c.bezierCurveTo(26, -30, 24, 0, 0, 0); c.bezierCurveTo(-24, 0, -26, -30, 0, -44); paint(c, '#c98a4f', '#6e431c', 5); },
  sprout(c, t) {
    const s = Math.sin(t * 2.5) * 0.12; ell(c, 0, 0, 38, 12, '#8a5a2b', '#5a3817', 4);
    c.beginPath(); c.moveTo(0, -4); c.quadraticCurveTo(-6, -30, 0, -56); paint(c, null, '#3d9a2f', 7);
    ell(c, -20, -62, 22, 11, '#6fd44a', '#2c7a23', 4, 0.5 + s); ell(c, 20, -66, 22, 11, '#6fd44a', '#2c7a23', 4, -0.5 - s);
  },
  star(c) { star(c, 0, -52, 54, '#ffe45c', '#d99a00'); },
  familycar(c) {
    c.beginPath(); c.moveTo(-112, -22); c.lineTo(-112, -56); c.quadraticCurveTo(-108, -66, -84, -68); c.lineTo(-62, -100); c.quadraticCurveTo(-56, -108, -44, -108); c.lineTo(40, -108); c.quadraticCurveTo(54, -108, 62, -98); c.lineTo(84, -68); c.quadraticCurveTo(110, -64, 114, -48); c.lineTo(114, -22); c.closePath(); paint(c, '#ff5a5f', '#a82a30', 5);
    poly(c, [[-56, -70], [-42, -96], [-6, -96], [-6, -70]], '#cfefff', INK, 3); poly(c, [[6, -70], [6, -96], [40, -96], [58, -70]], '#cfefff', INK, 3);
    ell(c, 108, -48, 7, 9, '#ffe45c', INK, 2); ell(c, -108, -48, 5, 8, '#ff9f1c', INK, 2); rr(c, -116, -32, 232, 11, 5, '#dfe3ee', INK, 3); rr(c, 10, -62, 18, 6, 3, '#a82a30');
    for (const x of [-64, 64]) { ell(c, x, -20, 23, 23, '#2b2140'); ell(c, x, -20, 10, 10, '#dfe3ee'); }
  },
  img(c, t, a) { c.translate(0, -50); c.rotate(Math.sin(t * 2.4 + a.seed) * 0.05); c.drawImage(pic(a.img), -50, -50, 100, 100); },
  text(c, t, a) { // big bouncy lettering; words get a coloured first letter
    c.font = `130px ${FONT}`; c.textAlign = 'left'; c.rotate(Math.sin(t * 2.2 + a.seed) * 0.03);
    const s = a.txt, x = -c.measureText(s).width / 2, col = a.col || '#ff5a5f', word = s.length > 2 && !/^[\d\s]+$/.test(s) && /[a-z]/.test(s) && a.word;
    c.lineWidth = 30; c.strokeStyle = INK; c.strokeText(s, x, 0); c.lineWidth = 16; c.strokeStyle = '#fff'; c.strokeText(s, x, 0);
    c.fillStyle = word ? INK : col; c.fillText(s, x, 0); if (word) { c.fillStyle = col; c.fillText(s[0], x, 0); }
  },
  panel(c) { rr(c, -450, -560, 900, 560, 60, 'rgba(255,255,255,.94)', INK, 8); rr(c, -428, -538, 856, 516, 44, null, '#ffd23f', 8); },
  xylophone(c) { ['#ff5a5f', '#ff9f1c', '#ffd23f', '#6fd44a', '#3ab0ff', '#a97bff'].forEach((k, i) => rr(c, -64 + i * 22, -96 + i * 6, 19, 88 - i * 12, 5, k, INK, 3)); c.beginPath(); c.moveTo(-74, -18); c.lineTo(20, -70); c.moveTo(78, -14); c.lineTo(34, -76); paint(c, null, '#7a4a2b', 5); ell(c, 20, -70, 9, 9, '#ff5a5f', INK, 3); ell(c, 34, -76, 9, 9, '#3ab0ff', INK, 3); },
  egg(c) {
    c.beginPath(); c.moveTo(0, -112); c.bezierCurveTo(52, -112, 62, 0, 0, 0); c.bezierCurveTo(-62, 0, -52, -112, 0, -112); paint(c, '#fff8e8', '#b89a6a', 5);
    for (const [x, y, r] of [[-18, -70, 12], [20, -42, 10], [8, -88, 7], [-22, -28, 8]]) ell(c, x, y, r, r, '#7cc8ff'); ell(c, -22, -84, 6, 13, 'rgba(255,255,255,.8)', null, 0, 0.4);
  },
  eggcrack(c) { PROP.egg(c); c.beginPath(); c.moveTo(-46, -60); for (const [x, y] of [[-28, -48], [-12, -68], [4, -48], [20, -66], [34, -50], [47, -58]]) c.lineTo(x, y); paint(c, null, '#5a4630', 6); },
};

// ---------- backgrounds: cached in 3 layers (sky / land / foreground) per place+time ----------
const TIME = { day: { sky: ['#48b6ff', '#c4ecff'], tint: null }, sunset: { sky: ['#ff8a5c', '#ffd98e'], tint: '#ffcfa8' }, night: { sky: ['#101a4a', '#3a4a9a'], tint: '#8a98e6' } };
const tour = require('./tour');
const PLACE = {
  ...Object.fromEntries(tour.names.map(name => [name, { tour: true, room: true }])),
  ...Object.fromEntries(drawer.places.map(name => [name, { drawer: true, room: true }])),
  meadow: { trees: [[230, 1.1], [1720, 0.9]], flowers: 26 },
  pond: { pond: 1, trees: [[190, 1.05]], flowers: 12 },
  forest: { forest: 1, trees: [[130, 1.3], [520, 1], [1420, 1.1], [1800, 1.35]], mushrooms: 8, flowers: 6 },
  orchard: { trees: [[1500, 1.9, 1]], flowers: 18 },
  home: { house: 1, trees: [[1690, 1.1]], flowers: 20 },
  cave: { cave: 1 },
  mountain: { peaks: 1, rocks: 7, trees: [[150, 0.8]], flowers: 8 },
  house: { fam: 1, trees: [[1700, 1.0]], flowers: 14 },
  park: { play: 1, trees: [[150, 1], [1790, 1.1]], flowers: 16 },
  road: { road: 1, trees: [[260, 0.9], [1000, 0.75], [1650, 1]], flowers: 0 },
  beach: { planet: { sky: ['#48b6ff', '#c4ecff'], orbs: [[1640, 170, 88, '#ffe45c']], hills: ['#5fbcf5', '#3fa9f0'], ground: ['#ffe9b0', '#f2cf80'], deco: 'beach', fg: '#e6c070' } },
  livingroom: { room: { wall: '#ffe2b8', floor: '#d9a066', items: [['window', 430], ['picture', 900], ['sofa', 1330, '#5aa9e6'], ['lamp', 1790], ['plant', 110], ['rug', 960, '#ff8fb0']] } },
  kitchen: { room: { wall: '#cdeede', floor: '#f2e3c6', items: [['window', 1560], ['fridge', 190], ['counter', 330, 760], ['oven', 1200], ['shelf', 700], ['clock', 1060], ['door', 1830]] } },
  bedroom: { room: { wall: '#bcd0ff', floor: '#c9a26b', items: [['window', 960], ['bed', 400, '#ff8fb0'], ['bed', 1520, '#6fb7ff'], ['shelf', 430], ['shelf', 1490], ['rug', 960, '#ffd23f']] } },
  school: { room: { wall: '#fff3c4', floor: '#c9a26b', items: [['board', 960], ['clock', 1560], ['shelf', 240], ['desks', 960], ['door', 1830]] } },
  shop: { room: { wall: '#e8f1ff', floor: '#cfd8e6', items: [['shelves', 330], ['shelves', 960], ['shelves', 1590]] } },
  ship: { ship: 1 },
  moon: { planet: { sky: ['#070b24', '#232c66'], stars: 1, orbs: [[1520, 230, 130, '#4aa3ff'], [300, 170, 40, '#ffd9a0']], hills: ['#8d93a8', '#a3a9be'], ground: ['#cdd1dd', '#989eb3'], deco: 'craters', fg: '#7d8398' } },
  candyland: { planet: { sky: ['#ff9ecb', '#ffe1ef'], orbs: [[1560, 200, 95, '#fff3a0'], [330, 230, 60, '#c59bff', '#ffffff']], hills: ['#ffc2dd', '#ffadd0'], ground: ['#ffd9ea', '#ff9fc6'], deco: 'candy', fg: '#f078ad' } },
  iceplanet: { planet: { sky: ['#0d2a5c', '#5aa9e6'], stars: 1, aurora: 1, orbs: [[1500, 210, 70, '#e8f6ff']], hills: ['#a8d8f5', '#c6e8fb'], ground: ['#f2fbff', '#b9dff5'], deco: 'ice', fg: '#8fc6e8' } },
  glowforest: { planet: { sky: ['#1a0f40', '#4a2a8c'], stars: 1, orbs: [[1450, 190, 90, '#ff9ecb', '#ffe1ef'], [420, 260, 46, '#6ff0ff']], hills: ['#3a2a78', '#4b3696'], ground: ['#6a4fc0', '#3f2c86'], deco: 'mushrooms', fg: '#2a1c60' } },
  desert: { planet: { sky: ['#ff9a5c', '#ffe2a8'], orbs: [[1480, 210, 110, '#fff0a0'], [1690, 330, 60, '#ffb36b']], hills: ['#f2b56b', '#e8a35a'], ground: ['#ffd48a', '#e8a355'], deco: 'cactus', fg: '#c98742' } },
  robotcity: { planet: { sky: ['#101a4a', '#4a5fb8'], stars: 1, orbs: [[360, 200, 80, '#b9c6ff', '#6ff0ff']], hills: ['#3b4a8c', '#4a5ba6'], ground: ['#aab6dc', '#7384bd'], deco: 'city', fg: '#55659e' } },
};
function tuft(c, x, y, k, col = '#4aa832') {
  c.fillStyle = col;
  for (const d of [-1, 0, 1]) { c.beginPath(); c.moveTo(x + d * 7 * k - 4 * k, y); c.quadraticCurveTo(x + d * 10 * k, y - 14 * k, x + d * 14 * k, y - (24 - Math.abs(d) * 7) * k); c.quadraticCurveTo(x + d * 9 * k, y - 10 * k, x + d * 7 * k + 4 * k, y); c.fill(); }
}
function flower(c, x, y, k, col) {
  c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - 34 * k); paint(c, null, '#3d9a2f', 4 * k);
  for (let i = 0; i < 5; i++) { const a = (i / 5) * TAU; ell(c, x + Math.cos(a) * 10 * k, y - 34 * k + Math.sin(a) * 10 * k, 8 * k, 8 * k, col); }
  ell(c, x, y - 34 * k, 6 * k, 6 * k, '#ffd93b');
}
function tree(c, x, y, s, fruit, dim = 1) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.beginPath(); c.moveTo(-30, 0); c.quadraticCurveTo(-18, -120, -34, -240); c.lineTo(34, -240); c.quadraticCurveTo(18, -120, 32, 0); c.closePath(); paint(c, shade('#9a6238', dim), shade('#5e3a1e', dim), 5);
  const blobs = [[0, -340, 150], [-115, -275, 100], [115, -275, 105], [-62, -395, 95], [72, -400, 100]];
  for (const [bx, by, r] of blobs) ell(c, bx, by, r + 6, r + 6, shade('#23762f', dim));
  for (const [bx, by, r] of blobs) ell(c, bx, by, r, r, shade('#3fae49', dim));
  for (const [bx, by, r] of blobs) ell(c, bx - r * 0.22, by - r * 0.25, r * 0.55, r * 0.5, shade('#5fc75a', dim));
  if (fruit) for (const [fx, fy] of [[-130, -235], [-40, -215], [60, -225], [140, -250], [-80, -300], [90, -320], [10, -290]]) { c.save(); c.translate(fx, fy); c.scale(0.38, 0.38); PROP.mango(c); c.restore(); }
  c.restore();
}
function house(c, x, y, lit) { // Noodle's mushroom house
  c.save(); c.translate(x, y);
  rr(c, -120, -210, 240, 215, 40, '#fff1d6', '#b08a5a', 6);
  rr(c, -46, -122, 84, 126, [42, 42, 6, 6], '#b5651d', '#6e3b12', 5); ell(c, 20, -56, 6, 6, '#ffd93b');
  ell(c, 78, -112, 26, 26, lit ? '#ffe27a' : '#bfe9ff', '#b08a5a', 5); c.beginPath(); c.moveTo(52, -112); c.lineTo(104, -112); c.moveTo(78, -138); c.lineTo(78, -86); paint(c, null, '#b08a5a', 4);
  c.beginPath(); c.moveTo(-235, -195); c.bezierCurveTo(-215, -450, 215, -450, 235, -195); c.quadraticCurveTo(0, -150, -235, -195); paint(c, '#ff5a5f', '#a82a30', 6);
  for (const [dx, dy, rx, ry] of [[-110, -290, 34, 28], [40, -335, 40, 32], [140, -255, 26, 22], [-30, -232, 22, 16]]) ell(c, dx, dy, rx, ry, '#fff');
  c.restore();
}
function pond(c) {
  ell(c, 1380, 935, 446, 122, '#69c24a');
  const g = c.createLinearGradient(0, 830, 0, 1040); g.addColorStop(0, '#8fdcff'); g.addColorStop(1, '#3fa9f0'); ell(c, 1380, 935, 420, 105, g, '#2d8fd6', 5);
  ell(c, 1250, 900, 90, 7, 'rgba(255,255,255,.5)'); ell(c, 1520, 965, 120, 7, 'rgba(255,255,255,.4)');
  for (let i = 0; i < 9; i++) { const x = 1090 + i * 74 + rnd(i) * 30, h = 70 + rnd(i + 5) * 60; c.beginPath(); c.moveTo(x, 846); c.lineTo(x + 4, 846 - h); paint(c, null, '#3d9a2f', 6); ell(c, x + 4, 846 - h, 8, 22, '#8a5a2b', '#5a3817', 3); }
  for (const [x, y] of [[1140, 955], [1610, 905], [1430, 990]]) { ell(c, x, y, 48, 16, '#4fbf4a', '#2f8f35', 4); ell(c, x + 12, y - 8, 10, 8, '#ff9ecb', '#d9609a', 3); }
}
function cave(c) { // inside a crystal cave; daylight shows through the mouth on the left
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#231a45'); g.addColorStop(1, '#43347a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.save(); c.beginPath(); c.ellipse(250, 520, 210, 260, 0, 0, TAU); c.clip(); c.fillStyle = '#c4ecff'; c.fillRect(0, 0, 600, 800); ell(c, 250, 770, 320, 170, '#9adf7c'); c.restore(); ell(c, 250, 520, 210, 260, null, '#1a1335', 10);
  for (let i = 0; i < 11; i++) ell(c, 660 + i * 130 + rnd(i) * 60, 720, 130 + rnd(i + 3) * 70, 110 + rnd(i + 5) * 70, '#362a66');
  for (let i = 0; i < 16; i++) { const x = i * 125 + rnd(i + 40) * 60, h = 120 + rnd(i + 50) * 230; poly(c, [[x - 42, -10], [x + 42, -10], [x, h]], '#362a66', '#1a1335', 5); }
  for (let i = 0; i < 9; i++) {
    const x = 520 + rnd(i * 5 + 60) * 1360, y = 700 + rnd(i + 70) * 50, k = 0.8 + rnd(i + 80) * 1.1, col = ['#6ff0ff', '#ff8fd8', '#b9ff8a'][i % 3];
    glow(c, x, y - 50 * k, 34 * k, col);
    poly(c, [[x - 24 * k, y], [x - 10 * k, y - 95 * k], [x + 8 * k, y - 115 * k], [x + 26 * k, y]], col, shade(col, 0.55), 4);
    poly(c, [[x + 14 * k, y], [x + 30 * k, y - 60 * k], [x + 46 * k, y]], shade(col, 1.4), shade(col, 0.55), 4);
  }
  const fl = c.createLinearGradient(0, 690, 0, H); fl.addColorStop(0, '#7a68b0'); fl.addColorStop(1, '#4f3f8a');
  c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 20) c.lineTo(x, 708 + Math.sin(x * 0.004 + 2) * 12); c.lineTo(W, H); c.closePath(); paint(c, fl);
  for (let i = 0; i < 40; i++) ell(c, rnd(i * 3) * W, 740 + rnd(i * 5 + 1) * 320, 14 + rnd(i) * 22, 6 + rnd(i) * 8, 'rgba(30,20,70,.25)');
}
// ---------- other worlds: one generic planet painter driven by a small recipe per place ----------
function ridge(c, base, amp, f, ph, col) { c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 20) c.lineTo(x, base + Math.sin(x * f + ph) * amp + Math.sin(x * f * 2.3 + ph * 2) * amp * 0.3); c.lineTo(W, H); c.closePath(); paint(c, col); }
const DECO = {
  craters(c) { for (let i = 0; i < 18; i++) { const x = rnd(i * 3 + 1) * W, y = 745 + rnd(i * 7 + 2) * 300, k = 0.5 + rnd(i) * 1.2; ell(c, x, y, 72 * k, 22 * k, 'rgba(60,66,90,.3)'); ell(c, x, y + 6 * k, 56 * k, 13 * k, 'rgba(255,255,255,.25)'); } },
  candy(c) {
    const cols = ['#ff5a5f', '#3ab0ff', '#ffd23f', '#6fd44a', '#c59bff'];
    for (let i = 0; i < 9; i++) { const x = 70 + i * 220 + rnd(i) * 80, y = 745 + rnd(i + 4) * 45, k = 0.8 + rnd(i + 2) * 0.9, col = cols[i % 5]; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - 150 * k); paint(c, null, INK, 16 * k); paint(c, null, '#fff', 9 * k); ell(c, x, y - 195 * k, 64 * k, 64 * k, col, shade(col, 0.6), 5); ell(c, x, y - 195 * k, 42 * k, 42 * k, null, 'rgba(255,255,255,.75)', 9 * k); ell(c, x, y - 195 * k, 16 * k, 16 * k, null, 'rgba(255,255,255,.75)', 9 * k); }
    for (let i = 0; i < 10; i++) { const x = rnd(i * 9 + 3) * W, y = 775 + rnd(i * 4 + 1) * 70, col = cols[(i + 2) % 5]; c.beginPath(); c.arc(x, y, 36, Math.PI, 0); c.closePath(); paint(c, col, shade(col, 0.6), 4); ell(c, x - 12, y - 18, 8, 5, 'rgba(255,255,255,.6)'); }
  },
  ice(c) {
    for (let i = 0; i < 13; i++) { const x = rnd(i * 3 + 5) * W, y = 748 + rnd(i + 3) * 36, h = 130 + rnd(i + 8) * 280, w = 42 + rnd(i) * 50; poly(c, [[x - w, y], [x, y - h], [x + w, y]], '#bfe6ff', '#6fb4e0', 5); poly(c, [[x - w * 0.15, y], [x, y - h], [x + w, y]], '#e6f8ff'); }
    for (let i = 0; i < 9; i++) ell(c, rnd(i * 6 + 2) * W, 800 + rnd(i * 2 + 9) * 200, 90 + rnd(i) * 80, 20 + rnd(i) * 12, 'rgba(255,255,255,.7)');
  },
  mushrooms(c) {
    for (let i = 0; i < 8; i++) { const x = 90 + i * 245 + rnd(i) * 90, y = 752 + rnd(i + 3) * 36, k = 1 + rnd(i + 6) * 1.7, col = ['#ff6fb0', '#6ff0ff', '#b9ff8a', '#ffd23f'][i % 4]; rr(c, x - 16 * k, y - 122 * k, 32 * k, 122 * k, 12 * k, '#efe6ff', '#8a78c8', 5); glow(c, x, y - 135 * k, 52 * k, col); c.beginPath(); c.arc(x, y - 118 * k, 80 * k, Math.PI, 0); c.closePath(); paint(c, col, shade(col, 0.55), 5); for (const [dx, dy, r] of [[-36, -34, 13], [12, -52, 16], [44, -24, 10]]) ell(c, x + dx * k, y - 118 * k + dy * k, r * k, r * k * 0.8, 'rgba(255,255,255,.8)'); }
  },
  cactus(c) {
    for (let i = 0; i < 7; i++) { const x = 110 + i * 280 + rnd(i) * 110, y = 750 + rnd(i + 3) * 40, k = 0.8 + rnd(i + 6) * 0.9, G = '#4fbf6a', D = '#2c7a3f'; for (const s of [-1, 1]) { rr(c, x + s * 46 * k - 13 * k, y - (150 - s * 20) * k, 26 * k, 66 * k, 13 * k, G, D, 5); rr(c, x + (s < 0 ? -46 : 10) * k, y - (96 - s * 20) * k, 36 * k, 22 * k, 10 * k, G, D, 5); } rr(c, x - 19 * k, y - 190 * k, 38 * k, 190 * k, 19 * k, G, D, 5); ell(c, x, y - 194 * k, 10 * k, 8 * k, '#ff7eb6', '#c4467e', 3); }
    for (let i = 0; i < 8; i++) { const k = 0.5 + rnd(i + 90) * 0.7; c.save(); c.translate(rnd(i * 17 + 3) * W, 770 + rnd(i * 2 + 6) * 80); c.scale(k, k); PROP.rock(c); c.restore(); }
  },
  city(c) {
    for (let i = 0; i < 12; i++) {
      const x = i * 165 + rnd(i) * 40, h = 190 + rnd(i + 5) * 320, w = 112 + rnd(i + 2) * 40, col = ['#6f86c9', '#8a9be0', '#5b74b8'][i % 3];
      rr(c, x, 760 - h, w, h + 10, [18, 18, 0, 0], col, '#2f3f78', 5); c.beginPath(); c.moveTo(x + w / 2, 760 - h); c.lineTo(x + w / 2, 728 - h); paint(c, null, '#2f3f78', 5); ell(c, x + w / 2, 722 - h, 8, 8, i % 2 ? '#ff5a5f' : '#6ff0ff');
      for (let r = 0; r < Math.floor((h - 30) / 46); r++) for (let q = 0; q < 3; q++) rr(c, x + 14 + q * ((w - 46) / 2), 782 - h + r * 46, 18, 24, 5, rnd(i * 31 + r * 7 + q) > 0.4 ? '#ffe27a' : '#3b4a8c');
    }
    c.fillStyle = '#7d8fc4'; c.fillRect(0, 760, W, 12);
  },
};
function planetLayers(p, mk) {
  const [sky, s] = mk(), g = s.createLinearGradient(0, 0, 0, 760); g.addColorStop(0, p.sky[0]); g.addColorStop(1, p.sky[1]); s.fillStyle = g; s.fillRect(0, 0, W, H);
  if (p.stars) for (let i = 0; i < 150; i++) ell(s, rnd(i * 2.3) * W, rnd(i * 5.1 + 3) * 720, 1.5 + rnd(i) * 3, 1.5 + rnd(i) * 3, `rgba(255,255,255,${0.35 + rnd(i + 9) * 0.65})`);
  if (p.aurora) ['#6fffb0', '#6ff0ff', '#c59bff'].forEach((k, i) => { s.beginPath(); s.moveTo(-50, 250 + i * 70); s.bezierCurveTo(500, 60 + i * 80, 1300, 420 + i * 40, 1970, 170 + i * 80); s.globalAlpha = 0.3; paint(s, null, k, 70); s.globalAlpha = 1; });
  for (const [x, y, r, col, ring] of p.orbs || []) { glow(s, x, y, r * 0.8, col); if (ring) { s.beginPath(); s.ellipse(x, y, r * 1.75, r * 0.42, -0.3, Math.PI, 0); paint(s, null, ring, 14); } ell(s, x, y, r, r, col, shade(col, 0.6), 5); ell(s, x - r * 0.32, y - r * 0.34, r * 0.34, r * 0.22, 'rgba(255,255,255,.3)', null, 0, -0.5); if (ring) { s.beginPath(); s.ellipse(x, y, r * 1.75, r * 0.42, -0.3, 0, Math.PI); paint(s, null, ring, 14); } }
  const [land, c] = mk();
  ridge(c, 590, 70, 0.0035, 1, p.hills[0]); ridge(c, 652, 50, 0.005, 3, p.hills[1]);
  const gg = c.createLinearGradient(0, 690, 0, H); gg.addColorStop(0, p.ground[0]); gg.addColorStop(1, p.ground[1]); ridge(c, 706, 14, 0.004, 2, gg);
  DECO[p.deco](c);
  const [fg, f] = mk(); for (let i = 0; i < 16; i++) ell(f, i * 130 + rnd(i) * 60, 1104, 116, 44 + rnd(i + 2) * 30, p.fg);
  return { sky, land, fg };
}
function shipLayer(c) { // inside the rocket: big window, control desk, floor
  const g = c.createLinearGradient(0, 0, 0, 760); g.addColorStop(0, '#3a4788'); g.addColorStop(1, '#5a6cc0'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let x = 160; x < W; x += 320) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 760); paint(c, null, 'rgba(255,255,255,.08)', 10); }
  for (const [x, y, r] of [[960, 350, 255], [270, 300, 110], [1650, 300, 110]]) {
    c.save(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip(); c.fillStyle = '#0b1030'; c.fillRect(x - r, y - r, r * 2, r * 2);
    for (let i = 0; i < 40; i++) ell(c, x - r + rnd(i * 2.3 + x) * r * 2, y - r + rnd(i * 5.1 + x) * r * 2, 2 + rnd(i) * 3, 2 + rnd(i) * 3, 'rgba(255,255,255,.85)');
    if (r > 200) { ell(c, x + 90, y + 60, 110, 110, '#ff9f6b', '#c96a3c', 5); ell(c, x + 90, y + 60, 190, 44, null, '#ffe0a8', 12, -0.3); ell(c, x - 130, y - 110, 34, 34, '#8fd3ff'); }
    c.restore(); ell(c, x, y, r, r, null, INK, 30); ell(c, x, y, r, r, null, '#dfe3ee', 20);
  }
  rr(c, 500, 640, 920, 150, 34, '#dfe3ee', INK, 6); rr(c, 540, 664, 240, 86, 14, '#1d2b4a', INK, 4); rr(c, 1140, 664, 240, 86, 14, '#1d2b4a', INK, 4);
  c.beginPath(); c.moveTo(560, 720); for (let i = 1; i <= 10; i++) c.lineTo(560 + i * 20, 720 - (i % 2 ? 26 : 4) - rnd(i) * 14); paint(c, null, '#6ff0ff', 4);
  for (let i = 0; i < 5; i++) ell(c, 1172 + i * 44, 708, 13, 13, ['#ff5a5f', '#ffd23f', '#6fd44a', '#3ab0ff', '#c59bff'][i], INK, 3);
  for (let i = 0; i < 6; i++) rr(c, 820 + (i % 3) * 96, 668 + Math.floor(i / 3) * 44, 76, 30, 10, ['#ffd23f', '#6fd44a', '#3ab0ff', '#c59bff', '#ff9f1c', '#ff6fb0'][i], INK, 3);
  const fl = c.createLinearGradient(0, 770, 0, H); fl.addColorStop(0, '#9fb0dc'); fl.addColorStop(1, '#6f82c0'); c.fillStyle = fl; c.fillRect(0, 772, W, H - 772);
  c.fillStyle = INK; c.fillRect(0, 768, W, 7); for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(960 + (i - 4) * 150, 775); c.lineTo(960 + (i - 4) * 420, H); paint(c, null, 'rgba(255,255,255,.2)', 5); }
}
// ---------- family-life places: rooms built from furniture, plus house, playground, road, beach ----------
const FURN = {
  window(c, x, night) {
    rr(c, x - 150, 170, 300, 270, 16, night ? '#1a2560' : '#8fd3ff', '#b08a5a', 10);
    if (night) { ell(c, x + 60, 250, 34, 34, '#f6f2cf'); for (let i = 0; i < 10; i++) ell(c, x - 130 + rnd(i * 3 + x) * 260, 190 + rnd(i * 7 + x) * 220, 3, 3, '#fff'); } else { ell(c, x + 70, 240, 36, 36, '#ffe45c'); ell(c, x - 60, 332, 50, 26, '#fff'); ell(c, x - 20, 316, 40, 26, '#fff'); }
    c.beginPath(); c.moveTo(x, 170); c.lineTo(x, 440); c.moveTo(x - 150, 305); c.lineTo(x + 150, 305); paint(c, null, '#b08a5a', 8);
    for (const s of [-1, 1]) rr(c, x + (s < 0 ? -205 : 150), 150, 55, 320, 14, '#ff8fb0', '#c4467e', 4); rr(c, x - 222, 136, 444, 16, 8, '#7a4a2b', INK, 3);
  },
  sofa(c, x, col) { const d = shade(col, 0.6); rr(c, x - 270, 500, 540, 240, 40, col, d, 6); rr(c, x - 312, 590, 92, 186, 30, col, d, 6); rr(c, x + 220, 590, 92, 186, 30, col, d, 6); rr(c, x - 222, 640, 216, 112, 24, shade(col, 1.25), d, 5); rr(c, x + 6, 640, 216, 112, 24, shade(col, 1.25), d, 5); ell(c, x - 150, 604, 44, 36, '#ffd23f', '#d99a00', 4); },
  lamp(c, x) { rr(c, x - 8, 420, 16, 350, 6, '#7a4a2b', INK, 3); ell(c, x, 772, 50, 12, '#7a4a2b', INK, 3); poly(c, [[x - 44, 330], [x + 44, 330], [x + 76, 440], [x - 76, 440]], '#ffe27a', '#d99a00', 5); },
  rug(c, x, col) { ell(c, x, 905, 470, 78, col, shade(col, 0.6), 6); ell(c, x, 905, 380, 56, null, 'rgba(255,255,255,.6)', 8); },
  picture(c, x) { rr(c, x - 90, 200, 180, 140, 8, '#bfe9ff', '#7a4a2b', 10); ell(c, x + 40, 240, 18, 18, '#ffe45c'); poly(c, [[x - 80, 330], [x - 20, 260], [x + 30, 330]], '#6fd44a'); poly(c, [[x, 330], [x + 45, 280], [x + 80, 330]], '#3fae49'); },
  plant(c, x) { for (const [dx, r] of [[-34, -0.5], [0, 0], [34, 0.5]]) ell(c, x + dx, 640, 22, 70, '#3fae49', '#23762f', 4, r); poly(c, [[x - 46, 690], [x + 46, 690], [x + 34, 772], [x - 34, 772]], '#c9834f', '#7a4a2b', 5); },
  fridge(c, x) { rr(c, x - 95, 300, 190, 474, 20, '#eef4ff', '#8fa3c8', 6); c.beginPath(); c.moveTo(x - 95, 470); c.lineTo(x + 95, 470); paint(c, null, '#8fa3c8', 5); rr(c, x + 56, 360, 12, 70, 6, '#8fa3c8'); rr(c, x + 56, 500, 12, 110, 6, '#8fa3c8'); },
  counter(c, x, w) { rr(c, x, 580, w, 194, 10, '#8fd3c8', '#3f8f86', 6); rr(c, x - 14, 560, w + 28, 30, 10, '#fff7e6', '#b08a5a', 5); for (let i = 0; i < Math.floor(w / 190); i++) { rr(c, x + 20 + i * 190, 612, 150, 140, 10, '#a9e3da', '#3f8f86', 4); ell(c, x + 95 + i * 190, 682, 8, 8, '#fff', INK, 2); } },
  oven(c, x) { rr(c, x - 100, 560, 200, 214, 12, '#dfe3ee', '#5d6170', 6); rr(c, x - 72, 632, 144, 110, 12, '#2b2140', '#5d6170', 5); for (let i = 0; i < 4; i++) ell(c, x - 66 + i * 44, 598, 10, 10, '#ff5a5f', INK, 2); },
  shelf(c, x) { rr(c, x - 140, 330, 280, 16, 6, '#c9834f', '#7a4a2b', 4); [['#ff5a5f', -100, 60], ['#3ab0ff', -64, 80], ['#ffd23f', -28, 52], ['#6fd44a', 8, 70]].forEach(([k, dx, h]) => rr(c, x + dx, 330 - h, 30, h, 4, k, INK, 3)); ell(c, x + 90, 300, 30, 30, '#ff8fb0', INK, 3); },
  clock(c, x) { ell(c, x, 250, 56, 56, '#fff', INK, 6); c.beginPath(); c.moveTo(x, 250); c.lineTo(x, 214); c.moveTo(x, 250); c.lineTo(x + 26, 262); paint(c, null, INK, 5); },
  bed(c, x, col) { rr(c, x - 245, 560, 30, 214, 10, '#c9834f', '#7a4a2b', 5); rr(c, x + 215, 620, 30, 154, 10, '#c9834f', '#7a4a2b', 5); rr(c, x - 222, 650, 444, 104, 16, '#fff', '#b0a8c8', 5); ell(c, x - 150, 648, 60, 30, '#fff', '#b0a8c8', 5); rr(c, x - 90, 642, 312, 112, 20, col, shade(col, 0.6), 5); },
  board(c, x) { rr(c, x - 340, 190, 680, 330, 10, '#2f6b4f', '#7a4a2b', 14); c.font = `90px ${FONT}`; c.textAlign = 'center'; c.fillStyle = 'rgba(255,255,255,.9)'; c.fillText('A B C', x - 130, 330); c.fillText('1 2 3', x + 150, 450); },
  desks(c, x) { for (let i = -1; i <= 1; i++) { rr(c, x + i * 420 - 104, 660, 16, 114, 4, '#7a4a2b'); rr(c, x + i * 420 + 88, 660, 16, 114, 4, '#7a4a2b'); rr(c, x + i * 420 - 120, 640, 240, 24, 8, '#e8b56b', '#7a4a2b', 5); } },
  shelves(c, x) { rr(c, x - 230, 250, 460, 524, 12, '#f2e3c6', '#b08a5a', 6); for (let r = 0; r < 4; r++) { rr(c, x - 230, 360 + r * 120, 460, 14, 4, '#b08a5a'); for (let i = 0; i < 6; i++) { const k = ['#ff5a5f', '#3ab0ff', '#ffd23f', '#6fd44a', '#c59bff', '#ff9f1c'][(i + r * 2 + Math.round(x / 100)) % 6]; if ((i + r) % 3) rr(c, x - 206 + i * 70, 290 + r * 120, 50, 70, 8, k, INK, 3); else ell(c, x - 181 + i * 70, 328 + r * 120, 26, 32, k, INK, 3); } } },
  door(c, x) { rr(c, x - 85, 400, 170, 376, [16, 16, 0, 0], '#c9834f', '#7a4a2b', 6); ell(c, x + 50, 600, 10, 10, '#ffd23f', INK, 3); },
};
function roomLayer(c, R, night) {
  c.fillStyle = R.wall; c.fillRect(0, 0, W, 780);
  for (let y = 70; y < 760; y += 130) for (let x = 70; x < W; x += 130) ell(c, x + (((y - 70) / 130) % 2) * 65, y, 8, 8, 'rgba(255,255,255,.28)');
  const fl = c.createLinearGradient(0, 770, 0, H); fl.addColorStop(0, R.floor); fl.addColorStop(1, shade(R.floor, 0.8)); c.fillStyle = fl; c.fillRect(0, 772, W, H - 772);
  for (let i = 0; i < 12; i++) { c.beginPath(); c.moveTo(960 + (i - 5.5) * 190, 790); c.lineTo(960 + (i - 5.5) * 430, H); paint(c, null, 'rgba(0,0,0,.08)', 4); }
  rr(c, -10, 756, W + 20, 26, 0, '#fff7e6', '#b08a5a', 4);
  for (const [k, x, v] of R.items) if (k !== 'rug') FURN[k](c, x, k === 'window' ? night : v);
  for (const [k, x, v] of R.items) if (k === 'rug') FURN.rug(c, x, v);
}
function famHouse(c, x, y, lit) { // the family home, seen from the garden
  c.save(); c.translate(x, y);
  poly(c, [[-60, 0], [60, 0], [150, 290], [-150, 290]], '#f2d6a2');
  for (const s of [-1, 1]) { rr(c, s > 0 ? 330 : -650, -58, 320, 14, 6, '#fff', '#b08a5a', 4); for (let i = 0; i < 6; i++) rr(c, s * (360 + i * 56) - 14, -90, 28, 92, [14, 14, 2, 2], '#fff', '#b08a5a', 4); }
  rr(c, -300, -330, 600, 332, 14, '#fff3d6', '#b08a5a', 6); rr(c, 170, -520, 60, 130, 6, '#c9834f', '#7a4a2b', 5);
  poly(c, [[-350, -320], [0, -540], [350, -320]], '#ff5a5f', '#a82a30', 6);
  rr(c, -55, -190, 110, 190, [55, 55, 4, 4], '#3a7bd5', '#234f8f', 6); ell(c, 30, -92, 8, 8, '#ffd23f', INK, 3);
  for (const [wx, wy] of [[-200, -250], [200, -250], [-200, -110], [200, -110]]) { rr(c, wx - 55, wy - 45, 110, 90, 10, lit ? '#ffe27a' : '#bfe9ff', '#b08a5a', 6); c.beginPath(); c.moveTo(wx, wy - 45); c.lineTo(wx, wy + 45); c.moveTo(wx - 55, wy); c.lineTo(wx + 55, wy); paint(c, null, '#b08a5a', 4); rr(c, wx - 62, wy + 44, 124, 16, 6, '#8a5a2b', '#5a3817', 3); for (let i = -1; i <= 1; i++) ell(c, wx + i * 36, wy + 40, 12, 12, ['#ff7eb6', '#ffd23f', '#c59bff'][i + 1]); }
  ell(c, 0, -405, 34, 34, lit ? '#ffe27a' : '#bfe9ff', '#b08a5a', 6);
  c.restore();
}
function playground(c) {
  c.beginPath(); c.moveTo(330, 800); c.lineTo(400, 470); c.lineTo(640, 470); c.lineTo(710, 800); paint(c, null, INK, 22); paint(c, null, '#ff9f1c', 14);
  for (const x of [470, 570]) { c.beginPath(); c.moveTo(x, 470); c.lineTo(x, 700); paint(c, null, '#7a4a2b', 5); } rr(c, 455, 700, 130, 18, 8, '#3a7bd5', INK, 4);
  c.beginPath(); c.moveTo(1500, 474); c.quadraticCurveTo(1340, 560, 1190, 792); paint(c, null, INK, 58); paint(c, null, '#ffd23f', 46);
  rr(c, 1500, 470, 26, 330, 8, '#3a7bd5', INK, 5); rr(c, 1572, 470, 26, 330, 8, '#3a7bd5', INK, 5); for (let i = 0; i < 6; i++) rr(c, 1500, 522 + i * 50, 98, 12, 6, '#dfe3ee', INK, 3);
  rr(c, 1478, 440, 144, 36, 10, '#ff5a5f', '#a82a30', 5); ell(c, 960, 832, 150, 28, '#f2d6a2', '#c9a26b', 5);
}
function road(c) { c.fillStyle = '#6b7280'; c.fillRect(0, 800, W, 190); c.fillStyle = INK; c.fillRect(0, 796, W, 6); c.fillRect(0, 988, W, 6); for (let x = 40; x < W; x += 170) rr(c, x, 888, 90, 12, 6, '#fff'); }
DECO.beach = (c) => {
  for (let i = 0; i < 7; i++) { c.beginPath(); c.moveTo(0, 620 + i * 14); for (let x = 0; x < W; x += 60) c.quadraticCurveTo(x + 30, 620 + i * 14 + (i % 2 ? 8 : -8), x + 60, 620 + i * 14); paint(c, null, 'rgba(255,255,255,.4)', 4); }
  c.beginPath(); c.moveTo(1520, 810); c.lineTo(1520, 530); paint(c, null, INK, 14); paint(c, null, '#dfe3ee', 7);
  ['#ff5a5f', '#fff', '#ff5a5f', '#fff', '#ff5a5f'].forEach((k, i) => { c.beginPath(); c.moveTo(1520, 548); c.arc(1520, 548, 200, Math.PI + (i * Math.PI) / 5, Math.PI + ((i + 1) * Math.PI) / 5); c.closePath(); paint(c, k, INK, 4); });
  rr(c, 1390, 836, 270, 62, 14, '#3ab0ff', INK, 4); for (let i = 0; i < 4; i++) rr(c, 1420 + i * 60, 838, 22, 58, 0, '#fff');
  rr(c, 300, 724, 200, 80, 8, '#f2cf80', '#c9a04f', 5); for (const x of [300, 380, 460]) rr(c, x, 690, 40, 44, 6, '#f2cf80', '#c9a04f', 5); c.beginPath(); c.moveTo(400, 690); c.lineTo(400, 630); paint(c, null, INK, 5); poly(c, [[400, 630], [444, 644], [400, 658]], '#ff5a5f', '#a82a30', 3);
  for (let i = 0; i < 12; i++) ell(c, rnd(i * 7 + 2) * W, 800 + rnd(i * 3 + 5) * 240, 12, 8, ['#ffc2d4', '#fff', '#ffd9a0'][i % 3], '#c9a04f', 2, rnd(i) * 3);
};
function buildLayers(place, time, K) {
  const mk = () => { const cv = createCanvas(Math.round(W * K), Math.round(H * K)), c = cv.getContext('2d'); c.scale(K, K); c.lineJoin = c.lineCap = 'round'; return [cv, c]; };
  const T = TIME[time], P = PLACE[place];
  if (P.planet) return planetLayers(P.planet, mk);
  const [sky, s] = mk(), g = s.createLinearGradient(0, 0, 0, 760); g.addColorStop(0, T.sky[0]); g.addColorStop(1, T.sky[1]); s.fillStyle = g; s.fillRect(0, 0, W, H);
  if (time === 'day') { glow(s, 1620, 170, 90, '#fff6b0'); ell(s, 1620, 170, 88, 88, '#ffe45c', '#f7b500', 6); }
  else if (time === 'sunset') { glow(s, 960, 640, 200, '#fff0b0'); ell(s, 960, 640, 170, 170, '#fff0a8'); }
  else { glow(s, 1560, 190, 80, '#dfe6ff'); ell(s, 1560, 190, 78, 78, '#f6f2cf'); ell(s, 1594, 168, 66, 66, '#1a2560'); }
  const [land, c] = mk();
  const hill = (base, amp, f, ph, col) => { c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 20) c.lineTo(x, base + Math.sin(x * f + ph) * amp + Math.sin(x * f * 2.3 + ph * 2) * amp * 0.3); c.lineTo(W, H); c.closePath(); paint(c, col); };
  if (P.drawer) { drawer.set(c, place); return { sky, land, fg: mk()[0] }; }
  if (P.room) { roomLayer(c, P.room, time === 'night'); return { sky, land, fg: mk()[0] }; }
  if (P.ship) { shipLayer(c); return { sky, land, fg: mk()[0] }; }
  if (P.cave) { cave(c); const [fg, f] = mk(); for (let i = 0; i < 14; i++) ell(f, i * 150 + rnd(i) * 60, 1098, 120, 50 + rnd(i + 2) * 30, '#1a1335'); return { sky, land, fg }; }
  if (P.peaks) for (const [x, h, w] of [[300, 430, 420], [1380, 470, 480], [820, 540, 520], [1800, 380, 380]]) {
    poly(c, [[x - w, 670], [x, 670 - h], [x + w, 670]], '#8fa3c8', '#5f7399', 5);
    poly(c, [[x - w * 0.2, 670 - h * 0.8], [x, 670 - h], [x + w * 0.2, 670 - h * 0.8], [x + w * 0.08, 670 - h * 0.72], [x, 670 - h * 0.78], [x - w * 0.09, 670 - h * 0.7]], '#fff', '#5f7399', 4);
  }
  hill(600, 60, 0.0032, 1, '#b9e89a'); hill(655, 45, 0.0045, 3, '#9adf7c');
  if (P.forest) for (let i = 0; i < 16; i++) tree(c, 60 + i * 124 + rnd(i) * 40, 722 + rnd(i + 9) * 16, 0.75 + rnd(i + 3) * 0.35, 0, 0.68);
  const gg = c.createLinearGradient(0, 690, 0, H); gg.addColorStop(0, '#8fdd62'); gg.addColorStop(1, '#56b838');
  hill(705, 14, 0.004, 2, gg);
  for (let i = 0; i < 110; i++) { const y = 735 + rnd(i * 5 + 1) * 320; tuft(c, rnd(i * 3) * W, y, 0.6 + ((y - 735) / 320) * 0.8); }
  if (P.road) road(c);
  if (P.fam) famHouse(c, 620, 792, time !== 'day');
  if (P.play) playground(c);
  if (P.pond) pond(c);
  if (P.house) house(c, 330, 800, time !== 'day');
  for (const [x, sc, fr] of P.trees || []) tree(c, x, 745, sc, fr);
  const cols = ['#ff7eb6', '#fff', '#ffd23f', '#c59bff', '#ff8a5c'];
  for (let i = 0; i < (P.flowers || 0); i++) { const x = rnd(i * 7 + 2) * W, y = 742 + rnd(i * 11 + 5) * 110; if (!P.pond || x < 900) flower(c, x, y, 0.7 + rnd(i) * 0.5, cols[i % 5]); }
  for (let i = 0; i < (P.mushrooms || 0); i++) { const x = rnd(i * 13 + 4) * W, y = 770 + rnd(i * 3 + 8) * 80; rr(c, x - 9, y - 26, 18, 26, 6, '#fff1d6', '#b08a5a', 3); c.beginPath(); c.arc(x, y - 24, 26, Math.PI, 0); c.closePath(); paint(c, '#ff5a5f', '#a82a30', 3); ell(c, x - 8, y - 36, 5, 4, '#fff'); ell(c, x + 10, y - 32, 4, 3, '#fff'); }
  for (let i = 0; i < (P.rocks || 0); i++) { const k = 0.6 + rnd(i + 90) * 0.7; c.save(); c.translate(120 + rnd(i * 17 + 3) * 1700, 760 + rnd(i * 2 + 6) * 80); c.scale(k, k); PROP.rock(c); c.restore(); }
  const [fg, f] = mk();
  for (let i = 0; i < 64; i++) tuft(f, i * 31 + rnd(i) * 20, 1092, 2 + rnd(i + 4) * 1.4, i % 2 ? '#3f9a2c' : '#4aa832');
  for (let i = 0; i < 6; i++) flower(f, 90 + i * 340 + rnd(i + 30) * 120, 1088, 1.5, cols[(i + 2) % 5]);
  return { sky, land, fg };
}

// ---------- effects ----------
const FXN = { sparkle: 14, hearts: 8, dust: 9, splash: 18, confetti: 130 };
function drawFx(c, f, t) {
  const age = t - f.t, life = f.k === 'confetti' ? 4 : 1.3; if (age < 0 || age > life) return;
  const p = age / life;
  for (let i = 0; i < FXN[f.k]; i++) {
    const r1 = rnd(f.seed + i * 3.1), r2 = rnd(f.seed + i * 7.7 + 1), r3 = rnd(f.seed + i * 1.3 + 2);
    if (f.k === 'sparkle') { const a = r1 * TAU, d = (60 + r2 * 170) * EASE.out(p); star(c, f.x + Math.cos(a) * d, f.y + Math.sin(a) * d, (12 + r3 * 16) * (1 - p), '#fff27a', '#f7b500'); }
    else if (f.k === 'hearts') { c.globalAlpha = 1 - p; heart(c, f.x + (r1 - 0.5) * 220 + Math.sin(age * 3 + i) * 16, f.y - age * (90 + r2 * 90), 12 + r3 * 12, '#ff4f8b'); c.globalAlpha = 1; }
    else if (f.k === 'dust') { const a = Math.PI + r1 * Math.PI, d = (40 + r2 * 100) * EASE.out(p), r = (18 + r3 * 22) * (1 - p * 0.5); ell(c, f.x + Math.cos(a) * d * 1.5, f.y + Math.sin(a) * d * 0.5, r, r, `rgba(255,255,255,${0.75 * (1 - p)})`); }
    else if (f.k === 'splash') { c.globalAlpha = 1 - p; ell(c, f.x + (r1 - 0.5) * 520 * age, f.y - (260 + r2 * 380) * age + 560 * age * age, 7 + r3 * 7, 9 + r3 * 7, '#b6ecff', '#3fa9f0', 3); c.globalAlpha = 1; }
    else { c.save(); c.translate(r1 * W + Math.sin(age * 3 + i) * 40, -60 + age * (260 + r2 * 260)); c.rotate(age * (2 + r3 * 5)); c.fillStyle = ['#ff5a5f', '#ffd23f', '#3ab0ff', '#6fd44a', '#c59bff'][i % 5]; c.fillRect(-10, -6, 20, 12); c.restore(); }
  }
}
function emote(c, x, y, ch, age) {
  if (age < 0 || age > 1.6) return;
  const s = EASE.back(clamp(age / 0.25)) * (age > 1.35 ? 1 - (age - 1.35) / 0.25 : 1);
  c.save(); c.translate(x, y); c.scale(s, s); ell(c, -36, 48, 10, 10, '#fff', INK, 5); ell(c, 0, 0, 54, 54, '#fff', INK, 6);
  if (ch === 'heart') heart(c, 0, 2, 24, '#ff4f8b');
  else if (ch === 'idea') { ell(c, 0, -6, 22, 24, '#ffe45c', '#f7b500', 4); rr(c, -10, 18, 20, 12, 3, '#9aa0a8'); }
  else { c.font = `${ch.length > 1 ? 44 : 74}px ${FONT}`; c.textAlign = 'center'; c.fillStyle = ch === '!' ? '#e8433f' : ch === '?' ? '#3a7bd5' : INK; c.fillText(ch, 0, ch.length > 1 ? 15 : 26); }
  c.restore();
}
function gest(a, t) {
  let dx = 0, dy = 0, rot = 0, sx = 1, sy = 1;
  for (const g of a.gest) {
    const p = (t - g.t) / g.d; if (p < 0 || p > 1) continue; const s = Math.sin(p * Math.PI);
    if (g.k === 'hop') { dy -= s * 90; sy *= 1 + s * 0.08; } else if (g.k === 'jump') { dy -= s * 210; sy *= 1 + s * 0.12; sx *= 1 - s * 0.06; }
    else if (g.k === 'bounce') dy -= Math.abs(Math.sin(p * Math.PI * 3)) * 60; else if (g.k === 'shake') dx += Math.sin(p * Math.PI * 8) * 16 * (1 - p);
    else if (g.k === 'nod') rot += Math.sin(p * Math.PI * 4) * 0.07; else if (g.k === 'spin') rot += EASE.io(p) * TAU;
    else if (g.k === 'squash') { sy *= 1 - s * 0.45; sx *= 1 + s * 0.3; }
  }
  return { dx, dy, rot, sx, sy };
}

// ---------- renderer ----------
function makeRenderer(tl, show, K) {
  const cache = new Map(), fps = tl.fps;
  const layers = (sc) => { const k = sc.place + sc.time; if (!cache.has(k)) cache.set(k, buildLayers(sc.place, sc.time, K * 1.15)); return cache.get(k); };
  const open = (s, t) => { const i = Math.floor((t - s.t0) * fps); return ((+s.env[i] || 0) + (+s.env[i + 1] || 0)) / 18; };

  function actor(c, sc, a, t, say) {
    if (!a.al.length || t < a.al[0].t0) return;
    const al = tv(a.al, t, 1); if (al < 0.01) return;
    const p = pos(sc, a, t), S = tv(a.s, t, 1), flip = sv(a.flip, t, 1), m = meta(a), g = gest(a, t), mv = moving(a.x, t), o = say && say.who === a.id ? open(say, t) : 0;
    let dy = 0, rot = tv(a.rot, t, 0) + g.rot;
    if (a.rig && drawer.rigs[a.rig]) {
      const breath = Math.sin(t * 2.4 + a.seed);
      rot += breath * 0.015 + o * 0.045;
      dy -= mv ? Math.abs(Math.sin(t * 12)) * 13 : 2 * (1 + breath);
    }
    if (a.rig === 'frog' && mv) dy -= Math.abs(Math.sin(t * 9)) * 55;
    if (a.rig === 'turtle' && mv) rot += Math.sin(t * 9) * 0.03;
    if (!sv(a.follow, t, null) && !a.zb && a.prop !== 'text' && (a.fly || p.y > GY - 40)) ell(c, p.x + m.sx * S * flip, (a.fly ? GY : p.y) + 4, m.sw * S * (a.fly ? 0.7 : 1), 16 * Math.min(S, 1.5), 'rgba(20,60,20,.2)');
    const pc = -m.top * S * 0.45;
    c.save(); c.globalAlpha = al; c.translate(p.x + g.dx, p.y + g.dy + dy + pc); c.rotate(rot * (a.rig ? flip : 1)); c.translate(0, -pc); c.scale(S * flip * g.sx, S * g.sy * (1 + o * 0.03));
    if (a.rig) RIG[a.rig](c, { t, col: a.col, seed: a.seed, mood: sv(a.mood, t, 'happy'), open: o, moving: !!mv, fly: a.fly, look: a.look, blink: (t + a.seed * 3) % (3 + (a.seed % 2)) < 0.13 });
    else PROP[a.prop](c, t, a);
    c.restore();
    for (const e of a.emo) emote(c, p.x + (m.hx + 60) * S * flip, p.y + (m.hy - 120) * S, e.ch, t - e.t);
  }
  function titleCard(c, sc, t) {
    const out = sc.place === 'outro', [l1, l2, l3] = out ? show.outro : [...show.logo, tl.head.title], age = t - sc.t0;
    const th = show.theme || {}, bg = (out ? th.outro : th.title) || (out ? ['#ff9ecb', '#ff86bd'] : ['#ffd447', '#ffc31f']), md = th.mound || ['#7fd95a', '#3f9a2f'];
    c.fillStyle = bg[0]; c.fillRect(0, 0, W, H);
    c.save(); c.translate(960, 640); c.rotate(t * 0.12); c.fillStyle = bg[1];
    for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 1500, a, a + TAU / 24); c.closePath(); c.fill(); }
    c.restore(); ell(c, 960, 1330, 1500, 480, md[0], md[1], 8);
    c.textAlign = 'center'; c.font = `${out ? 190 : 230}px ${FONT}`;
    const ws = [...l1].map((ch) => c.measureText(ch).width); let x = 960 - ws.reduce((a, b) => a + b, 0) / 2;
    [...l1].forEach((ch, i) => {
      const s = EASE.back(clamp((age - 0.5 - i * 0.09) / 0.45)), cx = x + ws[i] / 2; x += ws[i]; if (s <= 0) return;
      c.save(); c.translate(cx, 255 + Math.sin(t * 3 + i) * 6); c.scale(s, s); c.rotate(Math.sin(t * 2 + i * 1.3) * 0.04);
      c.lineWidth = 20; c.strokeStyle = '#b3262b'; c.strokeText(ch, 8, 13); c.strokeStyle = INK; c.strokeText(ch, 0, 0); c.fillStyle = i % 2 ? '#fff7b8' : '#fff'; c.fillText(ch, 0, 0); c.restore();
    });
    const pop = (d, y, fn) => { const s = EASE.back(clamp((age - d) / 0.4)); if (s > 0) { c.save(); c.translate(960, y); c.scale(s, s); fn(); c.restore(); } };
    pop(1.2, 362, () => { c.font = `96px ${FONT}`; c.lineWidth = 14; c.strokeStyle = INK; c.strokeText(l2, 0, 0); c.fillStyle = '#fff'; c.fillText(l2, 0, 0); });
    pop(1.8, 468, () => { c.font = `62px ${FONT}`; const w = c.measureText(l3).width + 110; rr(c, -w / 2, -58, w, 96, 48, '#fff', INK, 7); c.fillStyle = '#e8433f'; c.fillText(l3, 0, 12); });
  }
  function caption(c, s) {
    const cast = show.cast[s.who]; c.font = `50px ${FONT}`; c.textAlign = 'center';
    const lines = []; let cur = '';
    for (const w of s.text.split(' ')) { const nx = cur ? cur + ' ' + w : w; if (c.measureText(nx).width > 1380 && cur) { lines.push(cur); cur = w; } else cur = nx; }
    lines.push(cur);
    const w = Math.max(...lines.map((l) => c.measureText(l).width), 260) + 100, h = lines.length * 62 + 40, x = 960 - w / 2, y = 1048 - h;
    rr(c, x, y, w, h, 30, cast.rig ? 'rgba(255,255,255,.95)' : 'rgba(255,247,210,.95)', INK, 6);
    c.fillStyle = INK; lines.forEach((l, i) => c.fillText(l, 960, y + 58 + i * 62));
    if (cast.name) { c.font = `36px ${FONT}`; c.textAlign = 'left'; const nw = c.measureText(cast.name).width + 52; rr(c, x + 30, y - 46, nw, 54, 27, cast.tag || cast.color, INK, 5); c.lineWidth = 7; c.strokeStyle = INK; c.strokeText(cast.name, x + 56, y - 6); c.fillStyle = '#fff'; c.fillText(cast.name, x + 56, y - 6); }
  }
  function frame(c, t, clean) { // clean = no caption, cards or iris (used for thumbnails)
    const sc = tl.scenes.find((s) => t < s.t1) || tl.scenes[tl.scenes.length - 1], say = tl.says.find((s) => t >= s.t0 && t < s.t1);
    const special = sc.place === 'title' || sc.place === 'outro', night = sc.time === 'night';
    c.save(); c.scale(K, K); c.lineJoin = c.lineCap = 'round';
    let z = tv(sc.cam.z, t, 1), cx = tv(sc.cam.x, t, 960), cy = tv(sc.cam.y, t, 540), shx = 0, shy = 0;
    for (const s of sc.shakes) { const a = t - s.t; if (a >= 0 && a < 0.45) { const k = 1 - a / 0.45; shx += Math.sin(a * 70) * 16 * k; shy += Math.cos(a * 53) * 11 * k; z = Math.max(z, 1.04); } }
    cx = clamp(cx, W / 2 / z, W - W / 2 / z); cy = clamp(cy, H / 2 / z, H - H / 2 / z);
    c.save(); c.translate(W / 2 + shx, H / 2 + shy); c.scale(z, z); c.translate(-cx, -cy);
    let L;
    if (special) titleCard(c, sc, t);
    else if (PLACE[sc.place].tour) {
      tour.scenery(c, sc.place, t-sc.t0, cx, sc.t0);
      tour.atmosphere(c, sc.place, t-sc.t0, sc.t0);
    }
    else {
      L = layers(sc); c.drawImage(L.sky, 0, 0, W, H); const PL = PLACE[sc.place];
      if (night) for (let i = 0; i < 80; i++) ell(c, rnd(i * 2.3) * W, rnd(i * 5.1 + 3) * 600, 2 + rnd(i) * 2.5, 2 + rnd(i) * 2.5, `rgba(255,255,255,${0.45 + 0.45 * Math.sin(t * 2 + i)})`);
      for (let i = 0; i < (PL.planet || PL.ship || PL.room ? 0 : night ? 2 : 5); i++) { // drifting clouds
        const x = ((rnd(i + 1) * 2600 + t * (10 + rnd(i + 20) * 14)) % 2600) - 340, y = 70 + rnd(i + 7) * 250, k = 0.8 + rnd(i + 11) * 0.8;
        c.fillStyle = night ? 'rgba(200,210,255,.3)' : 'rgba(255,255,255,.95)';
        for (const [dx, dy, r] of [[0, 0, 60], [60, -22, 70], [125, 0, 58], [62, 18, 64], [-10, 20, 40], [140, 22, 40]]) { c.beginPath(); c.arc(x + dx * k, y + dy * k, r * k, 0, TAU); c.fill(); }
      }
      c.drawImage(L.land, 0, 0, W, H);
      if (!night && !PL.cave && !PL.planet && !PL.ship && !PL.room) for (let i = 0; i < 2; i++) { // butterflies
        const bx = 300 + i * 900 + Math.sin(t * 0.5 + i * 2) * 260, by = 560 + Math.sin(t * 0.9 + i) * 90 + i * 50, fl = Math.abs(Math.sin(t * 14 + i)), col = ['#ff7eb6', '#ffd23f'][i];
        ell(c, bx - 9 * fl - 2, by, 10 * fl + 2, 13, col, INK, 2); ell(c, bx + 9 * fl + 2, by, 10 * fl + 2, 13, col, INK, 2); ell(c, bx, by, 2.5, 9, INK);
      }
    }
    const zy = (a) => { const f = sv(a.follow, t, null); return f && sc.actors[f.id] ? pos(sc, sc.actors[f.id], t).y + 0.5 : pos(sc, a, t).y; }; // a carried prop is drawn just in front of its carrier
    const list = Object.values(sc.actors).map((a, i) => ({ a, z: zy(a) + (a.zb || 0) + i * 0.001 })).sort((p, q) => p.z - q.z);
    for (const { a } of list) actor(c, sc, a, t, say);
    for (const f of sc.fx) drawFx(c, f, t);
    if (L) {
      c.drawImage(L.fg, 0, 0, W, H);
      const tint = TIME[sc.time].tint;
      if (tint) { c.globalCompositeOperation = 'multiply'; c.fillStyle = tint; c.fillRect(0, 0, W, H); c.globalCompositeOperation = 'source-over'; }
      if (night && !PLACE[sc.place].room) for (let i = 0; i < 14; i++) { const fx = rnd(i * 4.2) * W + Math.sin(t * 0.7 + i) * 60, fy = 560 + rnd(i * 9.1) * 380 + Math.cos(t * 0.9 + i * 2) * 40, al = 0.5 + 0.5 * Math.sin(t * 3 + i * 1.7); ell(c, fx, fy, 16, 16, `rgba(255,240,120,${0.25 * al})`); ell(c, fx, fy, 5, 5, `rgba(255,250,180,${al})`); }
    }
    c.restore();
    if (!clean) for (const k of sc.cards) { const a = t - k.t; if (a >= 0 && a < k.d) { c.globalAlpha = clamp(Math.min(a, k.d - a) / 0.35); c.fillStyle = '#1b1030'; c.fillRect(0, 0, W, H); c.font = `96px ${FONT}`; c.textAlign = 'center'; c.fillStyle = '#fff'; c.fillText(k.text, 960, 570); c.globalAlpha = 1; } }
    if (say && !clean) caption(c, say);
    const ir = Math.min((t - sc.t0) / 0.55, (sc.t1 - t) / 0.55); // iris wipe between scenes
    if (ir < 1 && !clean && !(PLACE[sc.place] && PLACE[sc.place].tour)) { c.beginPath(); c.rect(0, 0, W, H); c.arc(W / 2, H / 2, EASE.io(clamp(ir)) * 1150, 0, TAU, true); c.fillStyle = '#1b1030'; c.fill('evenodd'); }
    c.restore();
  }
  return { frame };
}

const mctx = createCanvas(8, 8).getContext('2d');
const textWidth = (s) => { mctx.font = `130px ${FONT}`; return mctx.measureText(s).width + 30; }; // width of a text prop at scale 1

module.exports = { makeRenderer, textWidth, RIG, FONT, INK, PROPS: Object.keys(PROP), PLACES: [...Object.keys(PLACE), 'title', 'outro'], TIMES: Object.keys(TIME), FXS: Object.keys(FXN) };
