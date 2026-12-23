// The hill, the clubhouse and the story props. Backgrounds are paler and softer than the cast,
// with little or no ink, so the characters always read first.
const { Path2D, createCanvas } = require('@napi-rs/canvas');
module.exports = function world(E, T) {
  const { K, hash, TAU, TILE, clamp, lerp } = T, { ell, rr, line, poly, vgrad, glow, mixc, star, twinkle } = K, { sin, cos, PI } = Math;
  const ink = T.ink, path = T.path, quad = T.quad;
  const P = (c, d, f, s, w) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w || 4; c.lineJoin = c.lineCap = 'round'; c.stroke(p); } };
  const at = (c, x, y, s, a, fn) => { c.save(); c.translate(x, y); if (a) c.rotate(a); c.scale(s, s); fn(); c.restore(); };
  const box = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
  // Paint a group out of focus. Works on the engine's cached layers, so it costs nothing per frame.
  const soft = (px, fn) => (c, o) => { const s = c.getTransform().a, k = createCanvas(c.canvas.width, c.canvas.height), x = k.getContext('2d'); x.setTransform(c.getTransform()); fn(x, o); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.filter = `blur(${px * s}px)`; c.drawImage(k, 0, 0); c.filter = 'none'; c.restore(); };
  const bounds = [-420, -260, 2340, 1240];

  function cloud(c, x, y, s) { at(c, x, y, s, 0, () => { P(c, 'M-150 20 C-190 -10 -150 -52 -108 -40 C-90 -96 -8 -104 14 -58 C52 -86 104 -58 100 -22 C152 -34 176 14 136 24Z', '#fff8ea'); P(c, 'M-140 22 C-80 4 60 8 136 24Z', '#f6dfd0'); }); }
  const sky = (c, t, o, cam) => {
    box(c, 0, 0, 1920, 1080, vgrad(c, 0, 760, ['#6cc6e6', '#b6e6e6', '#fff0cf'])); const dx = -(cam.cx - 960) * .05, dy = -(cam.cy - 540) * .05;
    glow(c, 430 + dx, 190 + dy, 460, '#fff3c0', .85); ell(c, 430 + dx, 190 + dy, 74, 74, '#fffbe4');
    for (let i = 0; i < 5; i++) cloud(c, (i * 560 + t * (9 + i * 2)) % 2700 - 350 + dx, 110 + hash(i + 4) * 230 + dy, .7 + hash(i) * .7);
  };
  const hills = c => { for (const [y, h, col, k] of [[600, 190, '#b7dcc6', 1], [680, 150, '#9dd0ae', 5], [760, 120, '#86c394', 9]]) { c.beginPath(); c.moveTo(-660, 1500); for (let x = -660; x <= 2580; x += 20) c.lineTo(x, y - h * (.5 + .5 * sin(x * TAU / TILE * (k === 1 ? 3 : k === 5 ? 4 : 6) + k))); c.lineTo(2580, 1500); c.closePath(); c.fillStyle = col; c.fill(); } for (let i = 0; i < 26; i++) { const x = -640 + i * 123, y = 700 + 30 * sin(i * 2.3), s = .6 + hash(i) * .8; ell(c, x, y - 60 * s, 46 * s, 62 * s, i % 2 ? '#7dbb95' : '#93c98f'); box(c, x - 4, y - 20 * s, 8, 50 * s, '#8a7a63'); } };
  function tuft(c, x, y, s, col) { at(c, x, y, s, 0, () => { for (const a of [-.5, -.15, .2, .55]) P(c, `M-5 0 Q${a * 40} -20 ${a * 60} -36 Q${a * 30 + 8} -14 6 0Z`, col); }); }
  function flower(c, x, y, s, col) { at(c, x, y, s, 0, () => { line(c, [[0, 0], [0, -34]], '#4f9a5f', 5); for (let i = 0; i < 5; i++) ell(c, cos(i * TAU / 5) * 10, -40 + sin(i * TAU / 5) * 10, 8, 8, col); ell(c, 0, -40, 6, 6, '#ffdf75'); }); }
  const ground = c => {
    box(c, -660, 730, 3240, 900, vgrad(c, 730, 1150, ['#a5d978', '#7fc46a', '#58a35c']));
    P(c, 'M620 1450 C760 1080 1080 900 1370 800 L1500 800 C1330 930 1180 1120 1120 1450Z', '#f4dfae'); P(c, 'M700 1450 C830 1100 1110 920 1390 808', null, '#fff0ca', 12);
    for (let i = 0; i < 80; i++) tuft(c, -640 + hash(i) * 3180, 770 + hash(i + 9) * 420, .6 + hash(i + 3) * .8, i % 2 ? '#8fd070' : '#4d9a58'); for (let i = 0; i < 24; i++) flower(c, -600 + hash(i + 50) * 3100, 940 + hash(i + 57) * 220, .8 + hash(i) * .5, ['#fff6e0', '#ffb1a3', '#c9b0f2'][i % 3]);
  };
  // clubhouse: an upturned wooden boat on a stone ring, with a round door
  const house = (c, X = 1460, Y = 812, S = 1.12) => {
    at(c, X, Y, S, 0, () => {
      ell(c, 0, 6, 330, 24, 'rgba(40,80,60,.25)'); rr(c, -262, -190, 524, 196, 22, vgrad(c, -190, 0, ['#f1c98f', '#dba76f']), '#9a6650', 5);
      for (let y = -150; y < 0; y += 38) line(c, [[-258, y], [258, y]], 'rgba(130,80,60,.28)', 3); P(c, 'M-330 -176 C-290 -330 -150 -430 0 -436 C150 -430 290 -330 330 -176 C200 -206 -200 -206 -330 -176Z', vgrad(c, -430, -180, ['#4fb8ad', '#2c8f8f']), '#256b73', 6);
      for (const k of [.35, .68]) P(c, `M${-330 + 60 * k} ${-190 - 120 * k} Q0 ${-250 - 170 * k} ${330 - 60 * k} ${-190 - 120 * k}`, null, 'rgba(255,255,255,.35)', 6); P(c, 'M-20 -434 L-14 -500 L14 -500 L20 -434Z', '#f3efe0', '#256b73', 5); P(c, 'M14 -498 Q60 -520 96 -492 Q60 -486 14 -466Z', '#ff7a68', '#a84452', 4);
      ell(c, 74, -92, 84, 92, '#8c5a48'); ell(c, 74, -92, 70, 78, '#ffb74a', '#b06a35', 5); line(c, [[74, -168], [74, -16]], 'rgba(150,80,40,.45)', 4); ell(c, 50, -88, 8, 8, '#8c5a48'); ell(c, -130, -104, 54, 54, '#8c5a48'); ell(c, -130, -104, 42, 42, '#ffeeb0'); line(c, [[-172, -104], [-88, -104]], '#8c5a48', 6); line(c, [[-130, -146], [-130, -62]], '#8c5a48', 6);
      at(c, 74, -214, 1, -.03, () => { rr(c, -66, -24, 132, 48, 12, '#fff3d4', '#9a6650', 5); K.text(c, 'WHY?', 0, 2, 36, '#e2603f'); });
    });
  };
  // the counting tree
  const tree = (c, leaves = ['#5fae6c', '#74bf73', '#4c9a66']) => {
    P(c, 'M118 850 C178 700 168 420 120 120 L390 110 C352 380 372 690 452 850 Q280 812 118 850Z', vgrad(c, 100, 850, ['#a77a62', '#c59a78', '#a87a5e']), '#7c5548', 5); for (const [a, b] of [[200, 300], [300, 420], [226, 560], [330, 640]]) P(c, `M${a} ${b} q12 50 -4 96`, null, 'rgba(100,60,50,.4)', 7); ell(c, 282, 330, 30, 40, '#8a6050');
    for (let i = 0; i < 22; i++) ell(c, 250 + (hash(i) - .5) * 760, 40 + hash(i + 8) * 170 - 90, 120 + hash(i + 2) * 70, 88 + hash(i + 4) * 40, leaves[i % 3]);
  };
  const meadow = c => { ground(c); house(c); tree(c); };
  T.art = { P, at, box, soft, bounds, cloud, sky, hills, tuft, flower, ground, house, tree };
  E.defPlace('yard', { bounds, sky, layers: [{ d: .3, draw: soft(3, hills) }, { d: 1, draw: meadow }], live(c, t) { for (let i = 0; i < 6; i++) { const q = (t * .09 + hash(i)) % 1; at(c, 60 + hash(i + 2) * 620 + sin(q * 9 + i) * 60, 90 + q * 760, 1, t + i, () => ell(c, 0, 0, 10, 5, '#d7e98a')); } } });

  // ---------- inside ----------
  function room(c) {
    box(c, -660, -400, 3240, 1240, vgrad(c, -300, 800, ['#a9cfc4', '#c9e0cd', '#e2e6cb']));
    for (let i = 0; i < 28; i++) { const x = -640 + i * 118; line(c, [[x, -400], [x, 800]], 'rgba(90,140,130,.22)', 4); if (i % 3 === 0) ell(c, x + 58, 80 + hash(i) * 560, 7, 11, 'rgba(90,140,130,.18)'); }
    for (const [y, h] of [[-260, 60], [8, 34]]) { box(c, -660, y, 3240, h, '#d9b48b'); box(c, -660, y + h - 8, 3240, 8, 'rgba(120,70,60,.25)'); }
    for (const x of [-60, 640, 1290, 1960]) P(c, `M${x} -400 L${x + 44} -400 L${x + 36} 800 L${x + 8} 800Z`, '#e0bf98', 'rgba(140,90,70,.35)', 3);
    // window seat
    ell(c, 290, 350, 196, 196, '#b98463'); ell(c, 290, 350, 168, 168, vgrad(c, 180, 520, ['#8fd3ea', '#d8f1e4', '#a8d98a'])); c.save(); c.beginPath(); c.arc(290, 350, 168, 0, TAU); c.clip(); glow(c, 230, 280, 190, '#fff6cc', .9); for (const [x, y, r, f] of [[180, 520, 130, '#8bc98b'], [390, 540, 150, '#73b981']]) ell(c, x, y, r, r * .7, f); cloud(c, 340, 290, .5); c.restore(); line(c, [[290, 180], [290, 520]], '#cfa07a', 15); line(c, [[122, 350], [458, 350]], '#cfa07a', 15); ell(c, 290, 350, 168, 168, null, '#cfa07a', 14);
    rr(c, 60, 610, 470, 190, 20, '#cfa27b'); rr(c, 48, 588, 494, 46, 22, '#e98d7a'); for (let i = 0; i < 3; i++) at(c, 140 + i * 150, 560, 1, (i - 1) * .12, () => rr(c, -58, -44, 116, 84, 30, ['#f3c66a', '#8d86ea', '#6cc1b4'][i]));
    // shelf of finds
    rr(c, 1370, 300, 330, 22, 8, '#b98463'); rr(c, 1370, 470, 330, 22, 8, '#b98463'); const books = ['#e58673', '#6fb9b0', '#f0c56c', '#9a8fdc', '#86b97a']; for (let i = 0; i < 7; i++) rr(c, 1384 + i * 27, 300 - 92 - hash(i) * 34, 24, 92 + hash(i) * 34, 4, books[i % 5]); ell(c, 1634, 256, 42, 42, '#79bfd6'); P(c, 'M1606 240 q20 -22 40 -4 q-6 24 -26 22Z', '#9ed08a'); rr(c, 1620, 292, 28, 10, 4, '#b98463'); for (let i = 0; i < 4; i++) { rr(c, 1388 + i * 74, 400, 54, 70, 12, 'rgba(255,255,255,.5)'); rr(c, 1388 + i * 74, 428, 54, 42, 10, books[(i + 2) % 5]); rr(c, 1386 + i * 74, 392, 58, 13, 5, '#b98463'); }
    // floor
    box(c, -660, 780, 3240, 26, '#b98463'); box(c, -660, 800, 3240, 800, vgrad(c, 800, 1240, ['#dcae80', '#cf9a6c', '#b67f58'])); for (let i = 0; i < 9; i++) line(c, [[-660, 822 + i * i * 9 + i * 14], [2580, 822 + i * i * 9 + i * 14]], 'rgba(120,64,50,.2)', 4);
    P(c, 'M300 520 L1000 1240 L1500 1240 L420 480Z', 'rgba(255,246,196,.13)');
    // the slippy rug
    ell(c, 960, 906, 560, 98, 'rgba(100,50,50,.2)'); ell(c, 960, 898, 556, 94, '#e98d7a'); ell(c, 960, 896, 500, 80, '#fbe3ba'); ell(c, 960, 895, 440, 67, '#6cc1b4'); ell(c, 960, 894, 300, 44, '#fbe3ba'); ell(c, 960, 894, 236, 32, '#e98d7a');
  }
  E.defPlace('club', { bounds, layers: [{ d: 1, draw: soft(1.6, room) }], live(c, t) { for (let i = 0; i < 16; i++) { const x = 380 + hash(i) * 760, y = 760 - (t * 14 + hash(i + 3) * 520) % 520; ell(c, x + sin(t * .5 + i) * 26, y, 2.6, 2.6, 'rgba(255,250,214,.55)'); } } });
  // Looking straight up into the hull. The ribs meet at the ridge.
  E.defPlace('up', { bounds, noShadow: true, layers: [{ d: 1, draw: soft(1.4, c => { box(c, -660, -400, 3240, 1900, vgrad(c, -200, 1200, ['#86b8b0', '#b8d8c9', '#d8e4cc'])); for (let i = 0; i < 26; i++) { const a = i / 26 * TAU; line(c, [[960 + cos(a) * 150, 330 + sin(a) * 70], [960 + cos(a) * 2300, 330 + sin(a) * 1500]], i % 2 ? 'rgba(90,140,130,.25)' : '#d9b48b', i % 2 ? 5 : 30); } for (const r of [1, 2.1, 3.6]) ell(c, 960, 330, 330 * r, 170 * r, null, '#d9b48b', 17 * r); ell(c, 960, 330, 160, 78, '#e8c79d', '#b98463', 12); }) }] });
  // Nose against the floorboards, for the star and the balloon.
  E.defPlace('floor', { bounds, noShadow: true, layers: [{ d: .5, draw: soft(12, c => { box(c, -660, -400, 3240, 1100, vgrad(c, -200, 700, ['#a9cfc4', '#e2e6cb'])); ell(c, 420, 300, 260, 260, '#d6f0ea'); rr(c, 1250, 360, 500, 300, 60, '#e98d7a'); ell(c, 760, 640, 520, 70, '#6cc1b4'); }) }, { d: 1, draw: c => { box(c, -660, 690, 3240, 900, vgrad(c, 690, 1150, ['#d9a878', '#e3b98a', '#c08a60'])); for (let i = -9; i < 10; i++) line(c, [[960 + i * 150, 690], [960 + i * 420, 1300]], 'rgba(120,64,50,.25)', 5); for (let i = 0; i < 8; i++) quad(c, 200 + i * 220, 800 + i % 3 * 60, 260 + i * 224, 790 + i % 3 * 60, 330 + i * 230, 806 + i % 3 * 60, 'rgba(120,64,50,.22)', 4); } }] });
  // Imagination view: wool, balloon skin and the little bits that swap sides.
  E.defPlace('tiny', { abstract: true, draw(c, t, o) {
    box(c, 0, 0, 1920, 1080, vgrad(c, 0, 1080, ['#31407c', '#4c5aa8', '#2f8a7f'])); for (let i = 0; i < 46; i++) ell(c, hash(i) * 1920, (hash(i + 5) * 1080 + t * 12) % 1080, 3 + hash(i + 7) * 5, 3 + hash(i + 7) * 5, 'rgba(255,255,255,.14)');
    const rub = clamp(t / .4) * clamp((o.stop || 3) - t, 0, 1), dx = sin(t * 9) * 95 * rub, up = clamp((t - (o.stop || 3)) / .9);
    c.save(); c.translate(dx, -up * 46); ell(c, 960, -470, 1250, 860, '#ff7d6b', '#8c2f4c', 14); ell(c, 560, 210, 230, 38, 'rgba(255,255,255,.35)', null, 0, .22); c.restore();
    for (let i = 0; i < 42; i++) { const x = i * 48 - 20, h = 90 + hash(i) * 70, b = dx * .5; P(c, `M${x} 1090 C${x - 30} ${900} ${x + 60 + b} ${860 - h * .3} ${x + 10 + b} ${800 - h * .5} C${x - 30 + b} ${770 - h * .5} ${x - 44} ${850} ${x + 30} 1090`, null, i % 2 ? '#37a56f' : '#54cf91', 24); }
    for (let i = 0; i < 16; i++) { const q = T.EASE.io(clamp((t - .45 - i * .15) / .6)), x = 210 + i * 100, x1 = x + (hash(i + 3) - .5) * 60, yb = 340 + ((x1 - 960) / 1250) ** 2 * -430 - up * 46, y = lerp(770 - hash(i) * 40, yb, q) - sin(q * PI) * 60, r = 36 + 3 * sin(t * 6 + i); glow(c, x1 + dx * q, y, 64, '#fff3a0', .7); ell(c, x1 + dx * q, y, r, r, '#ffe066', '#a0632b', 5); ell(c, x1 + dx * q - 11, y - 4, 4.6, 7, ink); ell(c, x1 + dx * q + 11, y - 4, 4.6, 7, ink); quad(c, x1 + dx * q - 10, y + 8, x1 + dx * q, y + 18, x1 + dx * q + 10, y + 8, ink, 4.4); }
    if (up > 0) for (let i = 0; i < 5; i++) { const q = T.EASE.back(clamp((t - (o.stop || 3) - .35 - i * .12) / .45)), x = 460 + i * 250; if (q > 0) T.paperStar(c, x, lerp(820, 468 - ((x - 960) / 1250) ** 2 * 420, q), 66, T.STARCOL[i], i + sin(t * 3 + i) * .1); }
  } });

  // ---------- props ----------
  E.defProp('pstar', { w: 60, h: 60, params: { col: 0, tw: 0, face: 1 }, shadow: false, draw(c, p) { c.save(); c.translate(0, -30); c.scale(Math.max(.16, Math.abs(cos(p.tw))), 1); T.paperStar(c, 0, 0, 34, T.STARCOL[Math.round(p.col) % 6], .1); c.restore(); } });
  E.defProp('balloon', { w: 150, h: 180, params: { col: 0, pull: 0, press: 0, stars: 0, str: 1 }, shadow: false, anchors: () => ({ knot: [0, 0], center: [0, -96] }), draw(c, p) {
    const cols = [['#ff7d6b', '#d94c58'], ['#ffd04a', '#e59b2c'], ['#58cfc4', '#27989a'], ['#a58cf2', '#7458c9'], ['#ff9fc6', '#dd6496']][Math.round(p.col) % 5]; if (p.pull > .02) glow(c, 0, -96, 150, '#fff2a0', .55 * p.pull);
    if (p.str) { c.beginPath(); c.moveTo(0, 2); c.bezierCurveTo(16 * sin(p.t * 3), 34, -16, 60, 10 * sin(p.t * 2 + 1), 92); c.strokeStyle = '#fff6df'; c.lineWidth = 4; c.stroke(); }
    c.save(); c.translate(0, -8); c.scale(1 + p.press * .12, 1 - p.press * .12); P(c, 'M0 6 C-66 -30 -80 -86 -68 -122 C-54 -170 54 -170 68 -122 C80 -86 66 -30 0 6Z', cols[0], ink, 6); c.save(); c.clip(new Path2D('M0 6 C-66 -30 -80 -86 -68 -122 C-54 -170 54 -170 68 -122 C80 -86 66 -30 0 6Z')); P(c, 'M30 -175 Q70 -60 -10 20 L110 20 L110 -175Z', cols[1]); ell(c, -34, -118, 13, 24, 'rgba(255,255,255,.75)', null, 0, .4); c.restore(); P(c, 'M-11 14 L0 2 L11 14Z', cols[1], ink, 5); c.restore();
    const spots = [[-30, -52], [34, -78], [-8, -100], [22, -134], [-44, -96]]; for (let i = 0; i < Math.floor(p.stars + .001); i++) T.paperStar(c, spots[i][0], spots[i][1], 24, T.STARCOL[(i + Math.round(p.col) + 1) % 6], i);
    if (p.pull > .3) for (let i = 0; i < 4; i++) { const a = p.t * 2 + i * TAU / 4; twinkle(c, cos(a) * 98, -90 + sin(a) * 104, 13 * p.pull, '#fffbe0', a); } } });
  E.defProp('tape', { w: 110, h: 110, shadow: false, draw(c) { c.beginPath(); c.arc(0, -55, 52, 0, TAU); c.arc(0, -55, 33, 0, TAU, true); c.fillStyle = '#e8b877'; c.fill('evenodd'); ell(c, 0, -55, 52, 52, null, ink, 6); ell(c, 0, -55, 33, 33, null, ink, 5); ell(c, 0, -55, 43, 43, null, '#f7d8a5', 6); } });
  E.defProp('starbox', { w: 260, h: 150, params: { full: 1 }, draw(c, p) { if (p.full) for (let i = 0; i < 12; i++) T.paperStar(c, -96 + i * 17.5, -140 - hash(i) * 24, 30, T.STARCOL[i % 6], i); P(c, 'M-126 -132 L126 -132 L108 0 L-108 0Z', vgrad(c, -130, 0, ['#e6ad74', '#c4804f']), ink, 6); for (const y of [-98, -62, -28]) for (let i = -5; i < 6; i++) quad(c, i * 21 - 9, y, i * 21, y + 14, i * 21 + 9, y, 'rgba(110,52,46,.45)', 5); rr(c, -136, -146, 272, 28, 13, '#f3c48b', ink, 6); } });
  E.defProp('cushions', { w: 420, h: 110, draw(c) { for (const [x, y, w, col, a] of [[-120, -40, 190, '#f3c66a', -.08], [110, -40, 200, '#6cc1b4', .06], [0, -84, 220, '#e98d7a', 0]]) at(c, x, y, 1, a, () => { rr(c, -w / 2, -38, w, 76, 34, col, ink, 6); quad(c, -w * .3, -18, 0, -28, w * .3, -18, 'rgba(255,255,255,.45)', 7); }); } });
  E.defProp('door', { w: 330, h: 520, params: { open: 0, light: 0 }, shadow: false, layer: -500, draw(c, p) {
    ell(c, 0, -262, 176, 258, '#b98463', ink, 6); c.save(); c.beginPath(); c.ellipse(0, -262, 148, 230, 0, 0, TAU); c.clip(); box(c, -160, -500, 320, 500, vgrad(c, -490, 0, ['#8fd3ea', '#e7f4d8', '#86c878'])); glow(c, 0, -300, 210, '#fff8d0', .9); c.restore();
    const k = cos(p.open * PI * .47); c.save(); c.translate(148, -262); c.scale(k, 1); c.translate(-148, 0); ell(c, 0, 0, 148, 230, '#ffb74a', ink, 6); for (const x of [-74, 0, 74]) line(c, [[x, -198], [x, 198]], 'rgba(150,80,40,.4)', 5); ell(c, 0, -70, 44, 44, '#fff2c0', ink, 5); ell(c, -106, 24, 13, 13, '#fff2c0', ink, 5); c.restore(); if (p.light > .02) { c.globalAlpha *= p.light; P(c, 'M-140 -200 L140 -200 L-250 330 L-1150 330Z', 'rgba(255,246,196,.3)'); } } });
  E.defProp('window', { w: 340, h: 340, params: { on: 0 }, shadow: false, layer: -520, draw() {} });
  const bulbs = [...Array(23)].map((_, i) => { const q = i / 22; return [-1180 + q * 2360, 150 * (1 - (2 * ((q * 3) % 1) - 1) ** 2)]; });
  E.defProp('fairy', { w: 2400, h: 10, params: { on: 0 }, shadow: false, layer: -450, draw(c, p) { c.beginPath(); bulbs.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.strokeStyle = '#5f6d64'; c.lineWidth = 5; c.stroke(); bulbs.forEach(([x, y], i) => { const on = clamp(p.on * 24 - i) * (.86 + .14 * sin(p.t * 4 + i)); if (on > .02) glow(c, x, y + 16, 96, ['#ffe28a', '#ffb0a0', '#a5f0e4'][i % 3], .75 * on); ell(c, x, y + 16, 12, 16, on > .1 ? mixc('#cfc7a8', '#fff8d2', on) : '#cfc7a8', '#6a5a5e', 3.5); }); } });
  // Room lights down. Glowing props sit in front of it.
  E.defProp('dusk', { w: 10, h: 10, params: { a: 0 }, shadow: false, layer: 4000, draw(c, p) { if (p.a > .01) { c.fillStyle = `rgba(28,26,74,${(p.a * .62).toFixed(3)})`; c.fillRect(-3000, -3000, 6000, 6000); } } });
  E.defProp('grip', { w: 100, h: 100, shadow: false, draw(c) { rr(c, -46, -520, 92, 480, 30, '#fff7e6', ink, 7); for (let y = -500; y < -60; y += 74) box(c, -42, y, 84, 36, '#36a9a4'); rr(c, -54, -78, 108, 40, 18, '#36a9a4', ink, 7); for (const x of [-38, -13, 13, 38]) rr(c, x - 17, -44, 34, 66, 17, '#9b95ee', ink, 6); rr(c, -62, -34, 44, 34, 17, '#aaa5f5', ink, 6); } });
  E.defProp('sockprop', { w: 80, h: 90, shadow: false, draw(c) { c.translate(-8, -42); T.sock(c); } });
};
