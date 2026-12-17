// Backgrounds. A place has: sky(c, t, o, cam) drawn live in screen space; layers [{ d: depth 0..1, draw(c, o) }] painted once
// in world space (x -640..2560, y -360..1440, repeating every 3200 px so they can scroll); optional live(c, t, o) and
// front(c, t, o) drawn every frame in world space. Abstract places only have draw(c, t, o) in screen space.
const { W, H, GY, TAU, clamp, lerp, hash, EASE } = require('./core');
const K = require('./kit');
const { INK, shade, mixc, alpha, paint, ell, rr, poly, line, smooth, vgrad, glow, twinkle, text, star } = K;

const PAL = {
  day: { sky: ['#2f9ee3', '#86d0f5', '#dcf5ff'], sun: '#fff7cf', cloud: '#ffffff', berg: ['#f4fbff', '#bfe3f7', '#86c0e8'], sea: ['#3a93d6', '#1c5ea8'], ice: '#f6fcff', iceSh: '#cde7f7', line: '#a5d0ec', mount: ['#8fbde6', '#c6e1f6'], pine: '#2f7f7a', tint: null },
  sunset: { sky: ['#4f4496', '#f0718a', '#ffcb8c'], sun: '#fff1b5', cloud: '#ffd3bd', berg: ['#ffe7dc', '#ef9fae', '#b06fa6'], sea: ['#c4527f', '#643c8e'], ice: '#ffefe7', iceSh: '#f2bcc6', line: '#dd9db0', mount: ['#8e62a6', '#e79bb0'], pine: '#5a4a86', tint: 'rgba(255,110,60,0.15)' },
  night: { sky: ['#090d33', '#16266a', '#2c4c98'], sun: '#f5f7ff', cloud: '#34488f', berg: ['#a3bcec', '#6883c9', '#465ba6'], sea: ['#172a70', '#0c1746'], ice: '#a9c2ec', iceSh: '#7d97d3', line: '#6d88cc', mount: ['#24337a', '#44579d'], pine: '#16245c', tint: 'rgba(35,55,150,0.30)' },
};
const pal = (o) => PAL[o.time] || PAL.day;
const TILE = 3200;

function cloud(c, x, y, s, col) { c.fillStyle = col; c.beginPath(); for (const [dx, dy, r] of [[-70, 8, 46], [-20, -18, 62], [42, -6, 52], [92, 12, 36], [10, 18, 58]]) { c.moveTo(x + dx * s + r * s, y + dy * s); c.arc(x + dx * s, y + dy * s, r * s, 0, TAU); } c.roundRect(x - 118 * s, y + 6 * s, 250 * s, 44 * s, 22 * s); c.fill('nonzero'); }
function arcticSky(c, t, o, cam) {
  const P = pal(o), px = -(cam.cx - 960) * 0.04, py = -(cam.cy - 540) * 0.04;
  c.fillStyle = vgrad(c, 0, H * 0.72, P.sky); c.fillRect(0, 0, W, H);
  if (o.time === 'night') {
    for (let i = 0; i < 90; i++) { const tw = 0.5 + 0.5 * Math.sin(t * (1 + hash(i) * 3) + i); c.globalAlpha = 0.35 + 0.65 * tw; c.fillStyle = '#fff'; c.beginPath(); c.arc(hash(i + 1) * W + px, hash(i + 2) * 560 + py, 1.2 + 2.6 * hash(i + 3), 0, TAU); c.fill(); } c.globalAlpha = 1;
    for (let k = 0; k < 3; k++) { // aurora ribbons
      const col = ['#4dffb4', '#3fd6ff', '#c86bff'][k]; c.beginPath();
      for (let x = -40; x <= W + 40; x += 40) { const y = 150 + k * 60 + Math.sin(x * 0.004 + t * 0.35 + k * 2) * 60 + Math.sin(x * 0.011 - t * 0.5 + k) * 22; c[x === -40 ? 'moveTo' : 'lineTo'](x + px, y + py); }
      for (let x = W + 40; x >= -40; x -= 40) { const y = 330 + k * 60 + Math.sin(x * 0.004 + t * 0.35 + k * 2) * 70 + Math.sin(x * 0.02 + t) * 18; c.lineTo(x + px, y + py); }
      c.closePath(); const g = c.createLinearGradient(0, 100, 0, 470); g.addColorStop(0, alpha(col, 0.55)); g.addColorStop(1, alpha(col, 0)); c.fillStyle = g; c.fill();
    }
    glow(c, 1520 + px, 190 + py, 260, '#cfd9ff', 0.45); ell(c, 1520 + px, 190 + py, 78, 78, P.sun); ell(c, 1496 + px, 172 + py, 16, 16, '#d5dcf5'); ell(c, 1548 + px, 214 + py, 11, 11, '#d5dcf5'); ell(c, 1532 + px, 160 + py, 7, 7, '#d5dcf5');
  } else if (o.time === 'sunset') { glow(c, 1320 + px, 520 + py, 520, '#ffe9a0', 0.75); ell(c, 1320 + px, 520 + py, 150, 150, P.sun); }
  else { glow(c, 1560 + px, 170 + py, 380, '#fffbd0', 0.9); ell(c, 1560 + px, 170 + py, 92, 92, '#fff3a6'); ell(c, 1560 + px, 170 + py, 76, 76, '#fffbe2'); }
  for (let i = 0; i < 6; i++) { const x = ((hash(i + 20) * 2600 + t * (6 + 5 * hash(i + 30))) % 2700) - 350, s = 0.7 + hash(i + 40) * 0.9; c.globalAlpha = o.time === 'night' ? 0.55 : 0.9; cloud(c, x + px * 2, 90 + hash(i + 50) * 300 + py, s, P.cloud); } c.globalAlpha = 1;
}
function berg(c, x, y, w, h, P, sd, reflect = true) {
  const j = (i) => hash(sd * 9.1 + i) - 0.5;
  const pts = [[x - w * 0.5, y], [x - w * (0.36 + j(1) * 0.1), y - h * (0.5 + j(2) * 0.2)], [x - w * 0.14, y - h * (0.78 + j(3) * 0.15)], [x + w * (0.04 + j(4) * 0.1), y - h], [x + w * 0.24, y - h * (0.64 + j(5) * 0.2)], [x + w * (0.4 + j(6) * 0.08), y - h * 0.3], [x + w * 0.5, y]];
  if (reflect) poly(c, pts.map(([a, b]) => [a, y + (y - b) * 0.42]), alpha(P.berg[0], 0.2));
  poly(c, pts, P.berg[0]); poly(c, [pts[3], pts[4], pts[5], pts[6], [x + w * 0.08, y]], P.berg[1]); poly(c, [pts[4], pts[5], pts[6], [x + w * 0.3, y]], P.berg[2]);
  poly(c, [pts[1], pts[2], [x - w * 0.2, y - h * 0.3], [x - w * 0.3, y]], alpha(P.berg[1], 0.45));
}
function drift(c, x, y, w, h, P) { c.beginPath(); c.moveTo(x - w / 2, y); c.bezierCurveTo(x - w * 0.3, y - h * 1.3, x + w * 0.2, y - h * 1.3, x + w / 2, y); c.closePath(); c.fillStyle = P.ice; c.fill(); c.beginPath(); c.moveTo(x + w * 0.05, y - h * 0.9); c.bezierCurveTo(x + w * 0.3, y - h * 0.8, x + w * 0.42, y - h * 0.3, x + w / 2, y); c.lineTo(x + w * 0.1, y); c.closePath(); c.fillStyle = P.iceSh; c.fill(); }
const edgeY = (x) => 772 + 12 * Math.sin((x * TAU * 3) / TILE) + 7 * Math.sin((x * TAU * 7) / TILE + 1);
function floeGround(c, o) {
  const P = pal(o);
  c.beginPath(); c.moveTo(-700, 1500); for (let x = -700; x <= 2620; x += 40) c.lineTo(x, edgeY(x)); c.lineTo(2620, 1500); c.closePath(); c.fillStyle = vgrad(c, 760, 1440, [[0, P.ice], [0.5, mixc(P.ice, P.iceSh, 0.35)], [1, P.iceSh]]); c.fill();
  c.beginPath(); for (let x = -700; x <= 2620; x += 40) c[x === -700 ? 'moveTo' : 'lineTo'](x, edgeY(x) + 7); paint(c, null, P.line, 5);
  for (let i = 0; i < 9; i++) { const x = -600 + hash(i + 3) * 3100, w = 180 + hash(i + 5) * 260; drift(c, x, edgeY(x) + 16, w, 26 + hash(i + 7) * 36, P); }
  for (let i = 0; i < 16; i++) { const x = -620 + hash(i + 60) * 3160, y = 900 + hash(i + 61) * 420, n = 3 + Math.floor(hash(i + 62) * 3); c.beginPath(); let cx = x, cy = y; c.moveTo(cx, cy); for (let k = 0; k < n; k++) { cx += 40 + hash(i * 5 + k) * 60; cy += (hash(i * 7 + k) - 0.5) * 26; c.lineTo(cx, cy); } paint(c, null, P.line, 3.5); }
  for (let i = 0; i < 40; i++) { const x = -640 + hash(i + 90) * 3200, y = 800 + hash(i + 91) * 560; ell(c, x, y, 26 + hash(i + 92) * 60, 5 + hash(i + 93) * 6, alpha(P.iceSh, 0.45)); }
}
const farBergs = (c, o) => { const P = pal(o); for (let i = 0; i < 7; i++) berg(c, -560 + i * 457 + hash(i) * 120, 606, 220 + hash(i + 1) * 260, 110 + hash(i + 2) * 200, P, i + 1, false); };
const seaAndBergs = (c, o) => {
  const P = pal(o); c.fillStyle = vgrad(c, 596, 1100, P.sea); c.fillRect(-700, 596, 3400, 1000); c.fillStyle = alpha('#ffffff', 0.35); c.fillRect(-700, 596, 3400, 4);
  for (let i = 0; i < 70; i++) { const x = -640 + hash(i + 200) * 3200, y = 612 + hash(i + 201) * 180, w = 30 + hash(i + 202) * 70; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + w / 2, y - 7, x + w, y); paint(c, null, alpha('#ffffff', 0.28), 3.5); }
  for (let i = 0; i < 4; i++) berg(c, -420 + i * 800 + hash(i + 11) * 200, 690 + hash(i + 12) * 40, 330 + hash(i + 13) * 260, 200 + hash(i + 14) * 230, P, i + 20);
};
function igloo(c, x, o) {
  const P = pal(o), y = 806, R = 270;
  c.beginPath(); c.moveTo(x - R, y); c.bezierCurveTo(x - R, y - R * 1.25, x + R, y - R * 1.25, x + R, y); c.closePath(); c.fillStyle = P.ice; c.fill(); c.save(); c.clip();
  c.fillStyle = alpha(P.iceSh, 0.9); c.beginPath(); c.ellipse(x + R * 0.75, y - R * 0.2, R * 0.7, R * 1.2, 0.3, 0, TAU); c.fill();
  for (let r = 1; r < 6; r++) { const yy = y - r * 48; c.beginPath(); c.moveTo(x - R, yy); c.quadraticCurveTo(x, yy - 16, x + R, yy); paint(c, null, P.line, 4); for (let k = -6; k <= 6; k++) { const xx = x + k * 78 + (r % 2 ? 39 : 0); c.beginPath(); c.moveTo(xx, yy); c.lineTo(xx, yy + 46); paint(c, null, P.line, 4); } }
  c.restore(); c.beginPath(); c.moveTo(x - R, y); c.bezierCurveTo(x - R, y - R * 1.25, x + R, y - R * 1.25, x + R, y); paint(c, null, shade(P.line, 0.8), 6);
  const dx = x - 150; c.beginPath(); c.moveTo(dx - 96, y + 14); c.lineTo(dx - 96, y - 80); c.bezierCurveTo(dx - 96, y - 170, dx + 96, y - 170, dx + 96, y - 80); c.lineTo(dx + 96, y + 14); c.closePath(); paint(c, P.ice, shade(P.line, 0.8), 6);
  c.beginPath(); c.moveTo(dx - 62, y + 14); c.lineTo(dx - 62, y - 74); c.bezierCurveTo(dx - 62, y - 134, dx + 62, y - 134, dx + 62, y - 74); c.lineTo(dx + 62, y + 14); c.closePath(); c.fillStyle = '#172552'; c.fill();
  drift(c, x + 200, y + 14, 300, 36, P); drift(c, x - 300, y + 16, 200, 26, P);
  line(c, [[x + 330, y + 10], [x + 330, y - 190]], '#7a5236', 10); poly(c, [[x + 335, y - 190], [x + 425, y - 165], [x + 335, y - 140]], '#ff5a5a', shade('#ff5a5a', 0.6), 5);
}
const ARCTIC = [{ d: 0.3, draw: farBergs }, { d: 0.6, draw: seaAndBergs }];

const PLACE = {
  // ---------- the ice floe (home turf) ----------
  floe: { sky: arcticSky, layers: [...ARCTIC, { d: 1, draw: floeGround }] },
  // ---------- outside the igloo. o.iglooX ----------
  igloo: { sky: arcticSky, layers: [...ARCTIC, { d: 1, draw(c, o) { floeGround(c, o); igloo(c, o.iglooX || 1480, o); } }] },
  // ---------- ice cliff over the sea: ground ends at o.edge (default 1150) ----------
  cliff: { sky: arcticSky, layers: [...ARCTIC, { d: 1, draw(c, o) {
    const P = pal(o), e = o.edge || 1150;
    c.beginPath(); c.moveTo(-700, 1500); for (let x = -700; x <= e; x += 30) c.lineTo(x, edgeY(x)); c.lineTo(e + 26, 800); c.lineTo(e + 40, GY + 6); c.lineTo(e + 10, 1500); c.closePath(); c.fillStyle = vgrad(c, 760, 1440, [P.ice, P.iceSh]); c.fill();
    c.beginPath(); c.moveTo(e + 40, GY + 6); c.lineTo(e + 12, 1010); c.lineTo(e + 30, 1500); c.lineTo(e - 60, 1500); c.lineTo(e - 30, GY + 40); c.closePath(); c.fillStyle = shade(P.berg[2], 0.92); c.fill();
    for (let i = 0; i < 6; i++) { const y = 900 + i * 90; c.beginPath(); c.moveTo(e - 40, y); c.lineTo(e + 26, y - 20); paint(c, null, alpha('#ffffff', 0.35), 4); }
    for (let i = 0; i < 6; i++) { const x = -600 + hash(i + 3) * (e + 400), w = 180 + hash(i + 5) * 240; if (x < e - 200) drift(c, x, edgeY(x) + 16, w, 26 + hash(i + 7) * 36, P); }
  } }] },
  // ---------- snowy mountainside: everything stands on a slope, good for rolling and sliding ----------
  slope: { slope: 0.24, sky: arcticSky, layers: [
    { d: 0.25, draw(c, o) { const P = pal(o); for (let i = 0; i < 8; i++) { const x = -640 + i * 400 + hash(i) * 100, h = 380 + hash(i + 1) * 300, w = 520 + hash(i + 2) * 240, y = 900; poly(c, [[x - w / 2, y], [x - w * 0.08, y - h], [x + w * 0.06, y - h * 0.92], [x + w / 2, y]], P.mount[0]); poly(c, [[x - w * 0.08, y - h], [x + w * 0.06, y - h * 0.92], [x + w * 0.16, y - h * 0.62], [x + w * 0.04, y - h * 0.7], [x - w * 0.05, y - h * 0.58], [x - w * 0.16, y - h * 0.7], [x - w * 0.2, y - h * 0.6]], P.berg[0]); poly(c, [[x + w * 0.06, y - h * 0.92], [x + w / 2, y], [x + w * 0.1, y]], alpha(P.mount[1], 0.25)); } c.fillStyle = P.mount[1]; c.fillRect(-700, 880, 3400, 700); } },
    { d: 0.55, shear: 0.5, draw(c, o) { const P = pal(o); c.beginPath(); c.moveTo(-700, 1500); for (let x = -700; x <= 2620; x += 40) c.lineTo(x, 760 + 30 * Math.sin((x * TAU * 2) / TILE) + 14 * Math.sin((x * TAU * 5) / TILE)); c.lineTo(2620, 1500); c.closePath(); c.fillStyle = mixc(P.ice, P.iceSh, 0.6); c.fill();
      for (let i = 0; i < 12; i++) { const x = -600 + i * 265 + hash(i + 9) * 90, y = 780 + 30 * Math.sin((x * TAU * 2) / TILE), s = 0.7 + hash(i + 4) * 0.7; for (let k = 0; k < 3; k++) poly(c, [[x - (70 - k * 14) * s, y - k * 52 * s], [x, y - (120 + k * 52) * s], [x + (70 - k * 14) * s, y - k * 52 * s]], k === 0 ? P.pine : shade(P.pine, 1.12)); poly(c, [[x - 20 * s, y - 196 * s], [x, y - 226 * s], [x + 20 * s, y - 196 * s]], P.ice); } } },
    { d: 1, shear: 1, draw(c, o) { const P = pal(o); c.beginPath(); c.moveTo(-700, 1900); for (let x = -700; x <= 2620; x += 40) c.lineTo(x, 790 + 8 * Math.sin((x * TAU * 4) / TILE)); c.lineTo(2620, 1900); c.closePath(); c.fillStyle = vgrad(c, 780, 1500, [P.ice, mixc(P.ice, P.iceSh, 0.7)]); c.fill();
      for (let i = 0; i < 8; i++) { const x = -640 + i * 400 + hash(i + 70) * 200, y = 800; if (i % 2) { ell(c, x, y + 6, 64, 30, shade(P.berg[2], 0.75)); ell(c, x - 10, y - 4, 50, 22, P.berg[2]); ell(c, x - 6, y - 16, 44, 14, P.ice); } else drift(c, x, y + 8, 240, 40, P); }
      for (let i = 0; i < 26; i++) { const x = -640 + hash(i + 80) * 3200, y = 880 + hash(i + 81) * 400; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 90 + hash(i) * 120, y); paint(c, null, alpha(P.iceSh, 0.7), 5); } } }] },

  // ---------- inside the igloo ----------
  inside: { bounds: [-200, -100, 2120, 1180], sky(c, t, o) { c.fillStyle = '#9cc9ea'; c.fillRect(0, 0, W, H); }, layers: [{ d: 1, draw(c, o) {
    c.fillStyle = vgrad(c, -360, 800, ['#b9def5', '#e9f7ff']); c.fillRect(-700, -400, 3400, 1300);
    for (let r = 0; r < 14; r++) { const yy = 800 - r * 86; c.beginPath(); c.moveTo(-700, yy + 60); c.quadraticCurveTo(960, yy - 70, 2620, yy + 60); paint(c, null, '#a3cfea', 5); for (let k = -10; k <= 26; k++) { const xx = k * 150 + (r % 2 ? 75 : 0), y0 = yy + 60 - 130 * (1 - Math.pow((xx - 960) / 1660, 2)); c.beginPath(); c.moveTo(xx, y0); c.lineTo(xx, y0 - 86); paint(c, null, '#a3cfea', 5); } }
    glow(c, 960, 60, 700, '#fff3c4', 0.55);
    c.fillStyle = vgrad(c, 790, 1440, ['#cfe6f6', '#9fc4e2']); c.beginPath(); c.moveTo(-700, 1500); c.lineTo(-700, 800); c.quadraticCurveTo(960, 772, 2620, 800); c.lineTo(2620, 1500); c.closePath(); c.fill(); c.beginPath(); c.moveTo(-700, 800); c.quadraticCurveTo(960, 772, 2620, 800); paint(c, null, '#86b5d8', 7);
    ell(c, 960, 930, 620, 120, '#d8463f', '#8a2320', 7); ell(c, 960, 930, 500, 92, '#f6b13c'); ell(c, 960, 930, 380, 66, '#d8463f'); ell(c, 960, 930, 230, 38, '#f6e7c8');
    const wx = 430, wy = 360; ell(c, wx, wy, 132, 132, '#7a5236', INK, 7); ell(c, wx, wy, 108, 108, o.time === 'night' ? '#16266a' : '#86d0f5'); if (o.time === 'night') { ell(c, wx + 40, wy - 34, 26, 26, '#f5f7ff'); for (let i = 0; i < 8; i++) ell(c, wx - 80 + hash(i) * 150, wy - 70 + hash(i + 3) * 120, 3, 3, '#fff'); } else cloud(c, wx - 6, wy - 10, 0.55, '#fff'); line(c, [[wx - 108, wy], [wx + 108, wy]], '#7a5236', 9); line(c, [[wx, wy - 108], [wx, wy + 108]], '#7a5236', 9);
    rr(c, 1330, 240, 250, 190, 12, '#7a5236', INK, 7); rr(c, 1350, 260, 210, 150, 6, '#bfe9ff'); c.save(); c.translate(1455, 372); c.scale(0.95, 0.95); poly(c, [[-66, -40], [-104, -74], [-104, -6]], '#2a86c7', INK, 5); c.beginPath(); c.moveTo(-70, -40); c.bezierCurveTo(-40, -90, 60, -90, 86, -40); c.bezierCurveTo(60, 10, -40, 10, -70, -40); paint(c, '#48b4e6', INK, 5); ell(c, 48, -50, 9, 9, '#fff', INK, 3); ell(c, 50, -50, 4, 4, INK); c.restore();
    rr(c, 1640, 520, 300, 22, 6, '#7a5236', INK, 6); for (let i = 0; i < 3; i++) { rr(c, 1668 + i * 88, 452 - i * 10, 50, 68 + i * 10, 8, ['#ff6b6b', '#ffd23f', '#6fd3a3'][i], INK, 5); }
    line(c, [[960, -400], [960, 96]], INK, 6); poly(c, [[904, 150], [930, 96], [990, 96], [1016, 150]], '#ffcf4a', INK, 6); ell(c, 960, 156, 30, 18, '#fff6c9', INK, 5);
  } }] },
  // ---------- under the ice ----------
  sea: { noShadow: true, sky(c, t, o, cam) {
    c.fillStyle = vgrad(c, 0, H, ['#1f8fd0', '#0d5fa6', '#07305f']); c.fillRect(0, 0, W, H);
    for (let i = 0; i < 6; i++) { const x = 180 + i * 330 + Math.sin(t * 0.4 + i) * 40 - (cam.cx - 960) * 0.1, w = 70 + hash(i) * 90; const g = c.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, 'rgba(190,240,255,.32)'); g.addColorStop(1, 'rgba(190,240,255,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(x, -20); c.lineTo(x + w, -20); c.lineTo(x + w + 260, 920); c.lineTo(x + 120, 920); c.closePath(); c.fill(); }
  }, layers: [
    { d: 0.4, draw(c, o) { for (let i = 0; i < 9; i++) { const x = -600 + i * 380 + hash(i) * 120, h = 200 + hash(i + 1) * 380; c.beginPath(); c.moveTo(x - 150, 1500); c.bezierCurveTo(x - 130, 1000 - h, x + 60, 960 - h, x + 170, 1500); c.closePath(); c.fillStyle = '#0a4a86'; c.fill(); } } },
    { d: 1, draw(c, o) {
      c.beginPath(); c.moveTo(-700, 1500); for (let x = -700; x <= 2620; x += 40) c.lineTo(x, 900 + 22 * Math.sin((x * TAU * 3) / TILE) + 10 * Math.sin((x * TAU * 8) / TILE)); c.lineTo(2620, 1500); c.closePath(); c.fillStyle = vgrad(c, 880, 1300, ['#3f86b8', '#1f5a8e']); c.fill();
      for (let i = 0; i < 12; i++) { const x = -600 + hash(i + 5) * 3100, y = 920 + hash(i + 6) * 30; if (i % 3 === 0) { for (let k = -1; k <= 1; k++) { c.beginPath(); c.moveTo(x + k * 26, y); c.bezierCurveTo(x + k * 60, y - 80, x + k * 10, y - 130, x + k * 50, y - 200); paint(c, null, INK, 22); paint(c, null, ['#ff7d9c', '#ff9d4a', '#c98cff'][i % 3], 13); } } else if (i % 3 === 1) { ell(c, x, y, 90, 50, '#2a5f8f', INK, 6); ell(c, x - 20, y - 16, 44, 20, '#3d7bb0'); } else star(c, x, y + 20, 34, '#ff9d4a', INK, 5, 5, 0.5, hash(i)); }
      c.beginPath(); c.moveTo(-700, -400); c.lineTo(-700, 40); for (let x = -700; x <= 2620; x += 80) c.quadraticCurveTo(x + 40, 110 + 50 * hash(x), x + 80, 40 + 20 * hash(x + 7)); c.lineTo(2620, -400); c.closePath(); c.fillStyle = '#e9f8ff'; c.fill(); paint(c, null, '#9fd6f2', 7);
    } }],
    live(c, t) { for (let i = 0; i < 9; i++) { const x = -400 + hash(i + 31) * 2700, sw = Math.sin(t * 1.3 + i) * 26; c.beginPath(); c.moveTo(x, 930); c.bezierCurveTo(x + sw, 800, x - sw, 700, x + sw * 1.4, 560 + hash(i) * 120); paint(c, null, '#0b6b5c', 26); paint(c, null, '#17a37f', 16); } },
    front(c, t) { for (let i = 0; i < 26; i++) { const x = -500 + hash(i + 71) * 2900 + Math.sin(t + i) * 12, y = 1000 - ((t * (30 + 40 * hash(i + 72)) + hash(i + 73) * 1000) % 1000), r = 4 + 9 * hash(i + 74); ell(c, x, y, r, r, 'rgba(255,255,255,.12)', 'rgba(230,248,255,.6)', 2.5); } } },
  // ---------- crystal ice cave ----------
  cave: { bounds: [-300, -100, 2220, 1180], sky(c) { c.fillStyle = '#141d55'; c.fillRect(0, 0, W, H); }, layers: [{ d: 1, draw(c, o) {
    c.fillStyle = vgrad(c, -360, 900, ['#101a4e', '#2a47a0', '#4f7fd0']); c.fillRect(-700, -400, 3400, 1300);
    for (let i = 0; i < 14; i++) { const x = -600 + i * 240 + hash(i) * 90, h = 260 + hash(i + 1) * 320; poly(c, [[x - 120, 820], [x - 30, 820 - h], [x + 40, 820 - h * 0.8], [x + 130, 820]], alpha('#7fb0f0', 0.25)); }
    glow(c, 1500, 100, 800, '#bfe9ff', 0.4);
    for (let i = 0; i < 8; i++) { const x = -500 + i * 390 + hash(i + 8) * 150, col = ['#59f0e0', '#ff7de0', '#8fa8ff'][i % 3]; glow(c, x, 760, 230, col, 0.4); for (let k = -1; k <= 1; k++) { const hh = 130 + hash(i * 3 + k + 5) * 110; c.save(); c.translate(x + k * 46, 820); c.rotate(k * 0.3); poly(c, [[-24, 0], [-16, -hh * 0.8], [0, -hh], [16, -hh * 0.8], [24, 0]], col, shade(col, 0.55), 5); poly(c, [[-24, 0], [-16, -hh * 0.8], [0, -hh], [-2, 0]], alpha('#ffffff', 0.4)); c.restore(); } }
    c.beginPath(); c.moveTo(-700, 1500); c.lineTo(-700, 806); for (let x = -700; x <= 2620; x += 40) c.lineTo(x, 800 + 9 * Math.sin(x * 0.01)); c.lineTo(2620, 1500); c.closePath(); c.fillStyle = vgrad(c, 800, 1440, ['#8fb8ee', '#4a6fc0']); c.fill();
    for (let i = 0; i < 30; i++) ell(c, -640 + hash(i + 90) * 3200, 830 + hash(i + 91) * 500, 30 + hash(i + 92) * 70, 6 + hash(i + 93) * 6, alpha('#ffffff', 0.18));
    for (let i = 0; i < 26; i++) { const x = -660 + i * 130 + hash(i + 40) * 60, h = 90 + hash(i + 41) * 260; poly(c, [[x - 38, -400], [x - 38, -20], [x, h], [x + 38, -20], [x + 38, -400]], '#cfe9ff', '#7fa6e0', 5); poly(c, [[x - 38, -400], [x - 38, -20], [x, h], [x - 8, -20], [x - 8, -400]], alpha('#ffffff', 0.5)); }
  } }] },
  // ---------- up in the clouds ----------
  sky: { noShadow: true, sky: arcticSky, layers: [
    { d: 0.3, draw(c, o) { const P = pal(o); for (let i = 0; i < 14; i++) cloud(c, -600 + hash(i) * 3100, 100 + hash(i + 1) * 900, 0.6 + hash(i + 2) * 0.6, alpha(P.cloud, 0.6)); } },
    { d: 1, draw(c, o) { const P = pal(o); for (let i = 0; i < 9; i++) cloud(c, -600 + i * 360 + hash(i + 5) * 100, 150 + hash(i + 6) * 900, 1.3 + hash(i + 7) * 1.2, P.cloud); } }] },
  // ---------- outer space ----------
  space: { noShadow: true, sky(c, t, o, cam) {
    c.fillStyle = vgrad(c, 0, H, ['#05061c', '#141a4a']); c.fillRect(0, 0, W, H); glow(c, 400, 300, 600, '#7d4bd6', 0.25); glow(c, 1500, 800, 700, '#2f7fd0', 0.22);
    for (let i = 0; i < 160; i++) { c.globalAlpha = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(t * (1 + 3 * hash(i)) + i)); c.fillStyle = '#fff'; c.beginPath(); c.arc((hash(i + 1) * 2200 - (cam.cx - 960) * 0.1 + 2200) % 2200 - 100, hash(i + 2) * H, 1 + 3 * hash(i + 3), 0, TAU); c.fill(); } c.globalAlpha = 1;
  }, layers: [{ d: 0.5, draw(c, o) { if (o.earth === false) return; const x = 300, y = 1500, R = 760; glow(c, x, y, R * 1.3, '#7fd0ff', 0.5); ell(c, x, y, R, R, '#2f8fe0'); c.save(); c.beginPath(); c.arc(x, y, R, 0, TAU); c.clip(); for (let i = 0; i < 9; i++) ell(c, x - 600 + hash(i) * 1200, y - 700 + hash(i + 1) * 500, 120 + hash(i + 2) * 200, 50 + hash(i + 3) * 70, i % 2 ? '#ffffff' : '#5fd08a'); c.restore(); if (o.moon) { ell(c, 1500, 260, 150, 150, '#e9ecf7'); ell(c, 1450, 220, 30, 30, '#cfd4e6'); ell(c, 1540, 300, 22, 22, '#cfd4e6'); ell(c, 1520, 200, 14, 14, '#cfd4e6'); } } }] },

  // ---------- abstract close-up backgrounds (screen space) ----------
  // speed lines bursting from the middle. o: { color, x, y }
  speed: { abstract: true, draw(c, t, o) {
    const col = o.color || '#ffb52e', cx = o.x || 960, cy = o.y || 540, k = Math.floor(t * 15);
    const g = c.createRadialGradient(cx, cy, 0, cx, cy, 1150); g.addColorStop(0, shade(col, 1.55)); g.addColorStop(0.45, col); g.addColorStop(1, shade(col, 0.82)); c.fillStyle = g; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 90; i++) { const a = (i / 90) * TAU + hash(i + k * 3) * 0.07, r0 = 250 + hash(i * 3 + k) * 420, w = 0.004 + hash(i + k * 7) * 0.012; c.beginPath(); c.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); c.lineTo(cx + Math.cos(a - w) * 1500, cy + Math.sin(a - w) * 1500); c.lineTo(cx + Math.cos(a + w) * 1500, cy + Math.sin(a + w) * 1500); c.closePath(); c.fillStyle = alpha('#ffffff', 0.35 + 0.5 * hash(i + k)); c.fill(); }
  } },
  // glory shot: soft turning rays and sparkles. o: { color }
  rays: { abstract: true, draw(c, t, o) {
    const col = o.color || '#2fb6d2', cx = o.x || 960, cy = o.y || 540;
    const g = c.createRadialGradient(cx, cy, 0, cx, cy, 1200); g.addColorStop(0, '#ffffff'); g.addColorStop(0.22, shade(col, 1.5)); g.addColorStop(0.6, col); g.addColorStop(1, shade(col, 0.7)); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.save(); c.translate(cx, cy); c.rotate(t * 0.12); for (let i = 0; i < 26; i++) { const a = (i / 26) * TAU, w = 0.035 + 0.05 * hash(i); c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a - w) * 1600, Math.sin(a - w) * 1600); c.lineTo(Math.cos(a + w) * 1600, Math.sin(a + w) * 1600); c.closePath(); c.fillStyle = alpha('#ffffff', 0.1 + 0.16 * hash(i + 4)); c.fill(); } c.restore();
    for (let i = 0; i < 46; i++) { const k = 0.5 + 0.5 * Math.sin(t * (2 + 3 * hash(i)) + i * 2); twinkle(c, hash(i + 1) * W, hash(i + 2) * H, (6 + 24 * hash(i + 3)) * k, alpha('#ffffff', 0.9), t * 0.5 + i); }
  } },
  // plain colour with a soft glow. o: { color }
  flat: { abstract: true, draw(c, t, o) { const col = o.color || '#ff6b6b'; const g = c.createRadialGradient(960, 540, 0, 960, 540, 1150); g.addColorStop(0, shade(col, 1.3)); g.addColorStop(1, shade(col, 0.8)); c.fillStyle = g; c.fillRect(0, 0, W, H); } },
  // hypnotic spiral. o: { color, color2 }
  spiral: { abstract: true, draw(c, t, o) { const a = o.color || '#b06bff', b = o.color2 || '#ffd23f'; c.fillStyle = a; c.fillRect(0, 0, W, H); c.save(); c.translate(960, 540); c.rotate(-t * 2.2); for (let k = 0; k < 2; k++) { c.beginPath(); for (let i = 0; i <= 260; i++) { const p = i / 260, r = p * 1300, an = p * 9 * TAU / 2 + k * Math.PI; c[i ? 'lineTo' : 'moveTo'](Math.cos(an) * r, Math.sin(an) * r); } for (let i = 260; i >= 0; i--) { const p = i / 260, r = p * 1300, an = p * 9 * TAU / 2 + k * Math.PI + 0.75; c.lineTo(Math.cos(an) * r, Math.sin(an) * r); } c.closePath(); c.fillStyle = b; c.fill(); } c.restore(); } },
  // sideways speed streaks (chase close-ups). o: { color, dir }
  streak: { abstract: true, draw(c, t, o) { const col = o.color || '#49b8f2', dir = o.dir || 1; c.fillStyle = vgrad(c, 0, H, [shade(col, 1.25), col, shade(col, 0.85)]); c.fillRect(0, 0, W, H); for (let i = 0; i < 46; i++) { const y = hash(i) * H, w = 300 + hash(i + 1) * 900, sp = 2600 + hash(i + 2) * 2600, x = ((hash(i + 3) * 3000 - dir * t * sp) % 3400 + 3400) % 3400 - 1200; c.fillStyle = alpha('#ffffff', 0.25 + 0.5 * hash(i + 4)); c.beginPath(); c.roundRect(x, y, w, 4 + hash(i + 5) * 12, 6); c.fill(); } } },
  // fluffy pink dream. o: { color }
  dream: { abstract: true, draw(c, t, o) { c.fillStyle = vgrad(c, 0, H, [o.color || '#ff9ecf', '#ffd6a8', '#fff3c9']); c.fillRect(0, 0, W, H); for (let i = 0; i < 9; i++) cloud(c, ((hash(i) * 2400 + t * 20 * (0.5 + hash(i + 1))) % 2500) - 250, 120 + hash(i + 2) * 860, 0.9 + hash(i + 3) * 1.3, 'rgba(255,255,255,.75)'); for (let i = 0; i < 26; i++) twinkle(c, hash(i + 9) * W, hash(i + 10) * H, (8 + 18 * hash(i + 11)) * (0.5 + 0.5 * Math.sin(t * 3 + i)), '#fff', i); } },
  // text card. o: { text, sub, color }
  card: { abstract: true, draw(c, t, o) { const col = o.color || '#1d2f6f'; const g = c.createRadialGradient(960, 540, 0, 960, 540, 1150); g.addColorStop(0, shade(col, 1.35)); g.addColorStop(1, shade(col, 0.7)); c.fillStyle = g; c.fillRect(0, 0, W, H); for (let i = 0; i < 40; i++) { c.fillStyle = 'rgba(255,255,255,.5)'; c.beginPath(); c.arc(hash(i) * W, (hash(i + 1) * H + t * (40 + 60 * hash(i + 2))) % H, 3 + 5 * hash(i + 3), 0, TAU); c.fill(); } const s = Math.min(1, t * 6); c.font = `170px ${K.FONT}`; const tw = c.measureText(o.text || '').width, size = Math.min(170, (170 * 1500) / Math.max(1, tw)); text(c, o.text || '', 960, o.sub ? 480 : 540, size * (0.7 + 0.3 * s), '#fff', INK, size * 0.22, -0.03); if (o.sub) text(c, o.sub, 960, 660, 70, '#ffd633', INK, 16); } },
  // series title card. o: { show, title, num }
  title: { abstract: true, draw(c, t, o) { sunburst(c, t, '#27b7c9', '#1c93b5'); const s = t < 0.25 ? 0.3 + 0.7 * EASE.big(t / 0.25) : 1; logo(c, o.show || 'FLIP & TUSK', 960, 300, 210 * s); const p = clamp((t - 0.45) / 0.25), e = EASE.big(p); if (p > 0) { c.font = `110px ${K.FONT}`; const tw = c.measureText(o.title || '').width, size = Math.min(110, (110 * 1300) / Math.max(1, tw)), bw = Math.min(1500, tw * (size / 110) + 150); c.save(); c.translate(960, 560); c.scale(e, e); c.rotate(-0.025); rr(c, -bw / 2, -76, bw, 152, 34, '#ff4f6d', INK, 10); rr(c, -bw / 2 + 14, -62, bw - 28, 50, 24, 'rgba(255,255,255,.18)'); text(c, o.title || '', 0, 6, size, '#fff', INK, size * 0.2); c.restore(); } } },
  endcard: { abstract: true, draw(c, t, o) { sunburst(c, t, '#ff8a3d', '#f0632a'); const s = t < 0.25 ? 0.3 + 0.7 * EASE.big(t / 0.25) : 1; text(c, 'THE END', 960, 300, 230 * s, '#fff', INK, 46, -0.04); if (t > 0.5) { logo(c, o.show || 'FLIP & TUSK', 960, 620, 120); text(c, o.channel || '', 960, 800, 62, '#fff7d6', INK, 14); } } },
};
function sunburst(c, t, a, b) { c.fillStyle = a; c.fillRect(0, 0, W, H); c.save(); c.translate(960, 480); c.rotate(t * 0.15); for (let i = 0; i < 18; i += 2) { const a0 = (i / 18) * TAU, a1 = ((i + 1) / 18) * TAU; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a0) * 1700, Math.sin(a0) * 1700); c.lineTo(Math.cos(a1) * 1700, Math.sin(a1) * 1700); c.closePath(); c.fillStyle = b; c.fill(); } c.restore(); const g = c.createRadialGradient(960, 480, 0, 960, 480, 900); g.addColorStop(0, 'rgba(255,255,255,.5)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
function logo(c, s, x, y, size) { const parts = s.split(' & '); if (parts.length !== 2) return text(c, s, x, y, size, '#fff', INK, size * 0.22, -0.03); c.save(); c.translate(x, y); c.rotate(-0.03); c.font = `${size}px ${K.FONT}`; const w0 = c.measureText(parts[0]).width, wa = c.measureText(' & ').width * 0.8, w1 = c.measureText(parts[1]).width, tot = w0 + wa + w1; let px = -tot / 2; for (const [str, col, w, k] of [[parts[0], '#ffd633', w0, 1], ['&', '#ffffff', wa, 0.7], [parts[1], '#ff8a3d', w1, 1]]) { text(c, str, px + w / 2, 14, size * k, INK, INK, size * 0.3); text(c, str, px + w / 2, 0, size * k, col, INK, size * 0.2 * k); px += w; } c.restore(); }

module.exports = { PLACE, PAL, pal, TILE, cloud, berg, drift, arcticSky, floeGround, sunburst, logo };
