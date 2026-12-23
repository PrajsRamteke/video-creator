// The Rainbow in the Hosepipe. Light, water and where you stand; a mouse with something lovely, and a hippo who always just missed it.
exports.title = 'The Rainbow in the Hosepipe';
exports.description = "The sunflowers are thirsty, the hose is lumpy, and Mimi is very, very wet. Then she sees a rainbow in the water, all seven colours of it! But Hipi and Buddy can't see a thing. Is Mimi making it up? And can you catch a rainbow in a jar?\n\nA gentle, funny story about light, water and sharing, for curious children aged 3 to 7.\n\nTry it with a grown-up: on a sunny day, stand with the sun behind you and spray a fine mist of water in front of you. Never look straight at the sun.";
exports.tags = 'rainbow for kids, how rainbows are made, why do we see rainbows, colours of the rainbow, science cartoon, preschool cartoon, why stories, Hipi and the Little Whys, sharing story for kids, curious kids';
exports.suffix = 'Science Story for Kids';
exports.chapters = ['The lumpy hose', "It's a whole one!", 'Rainbow in a jar', 'You just missed it', 'The good spot', 'Seven colours', 'Off duty'];
exports.poster = { bg: ['#6fd0ee', '#2f8fc4'], text: 'WHOSE|RAINBOW?', at: [318, 92], size: 116, draw(c, { who, T, K }) {
  T.arc(c, 800, 700, 600, 1.45, 34); who('hipi', 300, 1010, 1.4, 'star', { L: 20, R: 128, perk: 1 }); who('mimi', 1050, 960, 1.75, 'shock', { L: 120, R: 100, dir: -1 });
  for (let i = 0; i < 26; i++) { const x = 520 + (i * 83) % 700, y = 60 + (i * 137) % 620; K.poly(c, [[x, y - 20], [x + 9, y + 4], [x, y + 12], [x - 9, y + 4]], '#dff7ff', '#2d6f9c', 3); } } };

exports.build = (E, T) => {
  E.louder = { h_rruax: 1.45, h_7zfan: 1.45, h_a5wl2: 1.35 }; // lines the water and music were covering
  { const b = T.beat; T.beat = (name, hooks, o = {}) => b(name, hooks, { gap: o.slow ? 0.86 : 0.6, ...o }); } // a little time to think between lines
  const { hipi, buddy, mimi, beat, stage, only, group, shot, dolly, cut, push, wait, title, finish, why, K, RB, arc, dotface, hash, clamp, lerp, EASE } = T, { ell, line, rr, glow } = K, INK = T.ink, { sin, cos, PI } = Math;
  T.voices(__dirname + '/voice'); const at = (d, f) => E.at(d, f), TAU = PI * 2;

  // ------------------------------------------------ pictures for the whys
  const grad = (c, cols) => { c.fillStyle = K.vgrad(c, 0, 1080, cols); c.fillRect(0, 0, 1920, 1080); };
  // white light is seven colours holding hands, and spinning so fast that they look white
  E.defPlace('hands9', { abstract: true, draw(c, t) {
    grad(c, ['#3d78b8', '#6db4dc', '#ffe6b0']); const q = EASE.io(clamp((t - 1.1) / 1.6)), a0 = 9 * t - 7.5 * Math.max(0, t - 1.1), R = lerp(120, 285, q); glow(c, 960, 500, 640, '#fffbe0', .9);
    const P = RB.map((_, i) => [960 + cos(a0 + i * TAU / 7) * R, 500 + sin(a0 + i * TAU / 7) * R]);
    if (q > .05) P.forEach((p, i) => { const n = P[(i + 1) % 7]; line(c, [p, n], INK, 26 * q); line(c, [p, n], '#fff6e0', 15 * q); });
    P.forEach((p, i) => { ell(c, p[0], p[1], 74, 74, RB[i], INK, 7); dotface(c, p[0], p[1] - 6, 2.1, 1, t + i); });
    if (q < 1) { c.save(); c.globalAlpha = 1 - q; c.translate(960, 500 + 12 * sin(t * 4)); c.rotate(.06 * sin(t * 3)); c.translate(-960, -500); for (let i = 0; i < 12; i++) { const w = i * TAU / 12 + t * .5; line(c, [[960 + cos(w) * 268, 500 + sin(w) * 268], [960 + cos(w) * (312 + 12 * sin(t * 5 + i)), 500 + sin(w) * (312 + 12 * sin(t * 5 + i))]], '#fff0b0', 18); } ell(c, 960, 500, 232, 232, '#fffef4', '#ffe9a0', 12); dotface(c, 960, 480, 4.6, 1, t); c.restore(); }
  } });
  // millions of drops: each friend is sent colours by different ones
  E.defPlace('drops9', { abstract: true, draw(c, t) {
    grad(c, ['#4f8fc8', '#86c6e4', '#cdeee4']); const drop = (x, y, s, col) => { c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.moveTo(0, -34); c.bezierCurveTo(12, -12, 24, 0, 24, 14); c.arc(0, 14, 24, 0, PI); c.bezierCurveTo(-24, 0, -12, -12, 0, -34); K.paint(c, col || 'rgba(224,247,255,.8)', '#3f7fa8', 4); ell(c, -8, 8, 5, 9, '#fff'); c.restore(); };
    for (let i = 0; i < 60; i++) drop(560 + hash(i) * 800, (hash(i + 4) * 700 + t * 26) % 700 - 20, .35 + hash(i + 8) * .3);
    const set = (x0, eye, dir, delay) => RB.forEach((col, i) => { const x = 960 + dir * (90 + 46 * (i % 2) + 8 * i), y = 90 + i * 78, k = clamp((t - delay - i * .16) / .5); drop(x, y, .95, k > 0 ? col : null); if (k > 0) { const p = [lerp(x, eye[0], k), lerp(y + 8, eye[1], k)]; line(c, [[x, y + 8], p], 'rgba(40,40,80,.35)', 18); line(c, [[x, y + 8], p], col, 11); if (k < 1) ell(c, p[0], p[1], 16, 16, '#fff', col, 6); } });
    set(0, [420, 660], -1, .3); set(0, [1500, 660], 1, 1.9);
    T.rigAt(c, 'hipi', 330, 1060, 1.35, t > 1.4 ? 'star' : 'oh', t, { turn: .7 }); c.save(); c.translate(1590, 1060); c.scale(-1, 1); T.rigAt(c, 'buddy', 0, 0, 1.35, t > 3 ? 'star' : 'oh', t, { turn: .7, ear: t > 3 ? .8 : .1 }); c.restore();
  } });
  // the colours, called out one by one. LIT holds when each arrives (seconds after the picture starts)
  const LIT = Array(7).fill(1e9), NAMES = ['RED', 'ORANGE', 'YELLOW', 'GREEN', 'BLUE', 'INDIGO', 'VIOLET'];
  E.defPlace('bow9', { abstract: true, draw(c, t) {
    grad(c, ['#5fb0dc', '#a9dcea', '#fff0cf']); for (let i = 0; i < 46; i++) { const y = (hash(i) * 1200 + t * 240) % 1200 - 60, x = hash(i + 5) * 1920; line(c, [[x, y], [x - 5, y + 26]], 'rgba(255,255,255,.6)', 5); }
    RB.forEach((col, i) => { const k = clamp((t - LIT[i]) / .35), r = 980 - i * 92, w = 88 * (k > 0 ? EASE.back(k) : 1); c.beginPath(); c.arc(960, 1130, r, PI, TAU); c.lineCap = 'butt'; c.strokeStyle = col; c.globalAlpha = .2; c.lineWidth = 90; c.stroke(); if (k > 0) { c.globalAlpha = 1; c.beginPath(); c.arc(960, 1130, r, PI, PI + PI * EASE.out(k)); c.lineWidth = w; c.stroke(); } c.globalAlpha = 1; });
    RB.forEach((col, i) => { const k = clamp((t - LIT[i]) / .35); if (k <= 0) return; const y = 1130 - (980 - i * 92), pop = 1 + .35 * Math.exp(-3 * Math.max(0, t - LIT[i])); K.text(c, NAMES[i], 960, y + 2, 62 * pop * EASE.back(k), '#fff', INK, 12); for (const s of [-1, 1]) dotface(c, 960 + s * 245, y - 2, 1.9, 1, t + i); });
  } });

  // ------------------------------------------------ the garden: hose, spray, rainbow, sunflowers
  let Y; const TAP = [1700, 800];
  E.defProp('tap9', { w: 90, h: 130, params: {}, shadow: false, draw(c) { rr(c, -13, -118, 26, 118, 6, '#c99566', INK, 6); K.poly(c, [[8, -104], [-44, -104], [-56, -92], [-56, -70], [-34, -70], [-34, -80], [8, -80]], '#c4d2de', INK, 6); line(c, [[-20, -104], [-20, -122]], INK, 9); line(c, [[-40, -124], [0, -124]], '#ff7a68', 11); } });
  function yard(o = {}) {
    E.scene('out', { sky: 'day', tree: false, house: 1960, sun: [1500, 160], sunTo: o.sunTo || [1540, 210], sunDur: o.sunDur || 60, t0: E.t, keySide: -1, rim: '#fff3b0', ...o });
    const y = Y = { sc: E.sc, sprays: [], lumps: [], bulges: [] };
    y.tap = E.prop('tap9', 1730, 866, { layer: -30 }); y.f = [90, 300].map((x, i) => E.prop('sunflower', x, 858 + i * 8, { size: 1.02 - i * .1 }).set({ happy: o.happy || 0, grow: o.grow || .88 }));
    y.bow = [0, 1, 2].map(i => E.prop('rainbow', 250 + i * 150, 830, {}).set({ r: 380, a: 0 }).layer(-60 - i));
    y.n = E.prop('hosep', 640, 878, { size: 1.15 }).turn(-1);
    // hose from the tap, along the grass, up to the nozzle
    E.custom((c, t) => {
      if (y.n.v('alpha', t) < .5) return; const e = y.n.anchor('end', t), right = e[0] < 1500, gx = right ? Math.min(1620, e[0] + 150) : 1500, pts = []; for (let i = 0; i <= 12; i++) { const u = i / 12; pts.push([lerp(TAP[0] - 28, 1610, u * u), lerp(798, 886, 1 - (1 - u) ** 2)]); }
      for (let i = 1; i <= 30; i++) { const u = i / 30, x = lerp(1610, gx, u); pts.push([x, 886 + 9 * sin(x * .017)]); } const g = pts[pts.length - 1]; for (let i = 1; i <= 14; i++) { const u = i / 14, m = [e[0] + (e[1] > 830 ? 90 : 60), 892]; pts.push([(1 - u) ** 2 * g[0] + 2 * u * (1 - u) * m[0] + u * u * e[0], (1 - u) ** 2 * g[1] + 2 * u * (1 - u) * m[1] + u * u * e[1]]); }
      const L = y.lumps.find(q => t >= q.t0 && t < q.t1), sw = L ? .35 + .65 * clamp((t - L.t0) / 6) : 0; line(c, pts, INK, 25); line(c, pts, '#4fb45a', 15); line(c, pts.map(p => [p[0], p[1] - 3]), '#8fe08a', 4);
      if (sw) for (let i = 0; i < 3; i++) { const x = L.x + 78 + i * 66, s = sw * (1 - i * .24); ell(c, x, 888 + 9 * sin(x * .017), 36 + 12 * s, 11 + 22 * s + 2 * sin(t * 9 + i), '#4fb45a', INK, 6); ell(c, x - 8, 878 - 10 * s, 13, 5, '#b9f2b0'); }
      const B = y.bulges.find(q => t >= q.t0 && t < q.t0 + q.d); if (B) { const u = (t - B.t0) / B.d, i = Math.min(pts.length - 1, Math.floor(lerp(16, pts.length - 1, u))); ell(c, pts[i][0], pts[i][1], 44, 30, '#6fd077', INK, 6); }
    }, { z: 846 });
    // a jet that breaks into streaks, then mist
    for (const deep of [0, 1]) E.custom((c, t) => { for (const s of y.sprays) {
      if (!!s.behind !== !!deep || t < s.t0 || t > s.t1 + 1.4) continue; const G = 1000, memo = {}, src = tb => { const k = Math.round(tb * 20); return memo[k] || (memo[k] = [s.from ? s.from(k / 20) : y.n.anchor('tip', k / 20), typeof s.el === 'function' ? s.el(k / 20) : s.el]); }, vis = y.n.v('alpha', t) < .5; const v0 = s.v || 900, dir = s.dir || -1;
      const pos = (p, el, v, u) => [p[0] + dir * cos(el) * v * u, p[1] - sin(el) * v * u + G * u * u / 2];
      for (let i = 0; i < 9; i++) { const u = .18 + i * .13, tb = t - u; if (tb < s.t0 || tb > s.t1) continue; const [p, el] = src(tb), q = pos(p, el * PI / 180, v0 * .94, u); if (q[1] > 900) continue; ell(c, q[0], q[1], 60 + i * 17, 46 + i * 15, 'rgba(235,250,255,.13)'); }
      if (t < s.t1 && !vis) { const pts = []; for (let i = 0; i <= 9; i++) { const u = i * .024; if (t - u < s.t0) break; const [p, el] = src(t - u); pts.push(pos(p, el * PI / 180, v0, u)); } if (pts.length > 1) { line(c, pts, '#5fb4dc', 24); line(c, pts, '#c9f0ff', 15); line(c, pts, '#ffffff', 6); } }
      const N = s.n || 210; for (let i = 0; i < N; i++) { const life = 1.35, u = ((t / life + hash(i + .37)) % 1) * life, tb = t - u; if (tb < s.t0 || tb > s.t1) continue; const cyc = Math.floor(t / life + hash(i + .37)), h = k => hash(i * 3.1 + cyc * 7.7 + k), [p, el] = src(tb), a = (el + (h(1) - .5) * (s.spread || 26)) * PI / 180, v = v0 * (.78 + .34 * h(2)), q = pos(p, a, v, u), r = pos(p, a, v, Math.max(0, u - .03)); if (q[1] > 884) { if (q[1] < 960) ell(c, q[0], 884, 13, 4, null, 'rgba(235,250,255,.8)', 3); continue; } line(c, [r, q], h(3) > .4 ? 'rgba(240,252,255,.92)' : 'rgba(120,196,232,.95)', 3 + 4.5 * h(4)); }
    } }, { z: deep ? 700 : 868 });
    return y;
  }
  const on = (o = {}) => { const s = { t0: E.t, t1: 1e9, el: 64, ...o }; Y.sprays.push(s); E.sfx('splash', { gain: .3 }); E.sfx('steam', { gain: .14, dur: 1.2 }); return s; }, off = s => { s.t1 = E.t; };
  const wet = (a, d = 6) => { const t0 = E.t; E.custom((c, t, S) => { const p = S.anchor(a, 'crown'), z = a.v('size', t), env = clamp((t0 + d - t) / 2); if (a.v('alpha', t) < .5) return; for (let i = 0; i < 12; i++) { if (hash(i + 5) > env + .2) continue; const u = ((t - t0) * (.9 + hash(i) * .5) + hash(i + 2)) % 1, x = p[0] + (hash(i + 9) - .5) * 230 * z, y = p[1] + (40 + hash(i + 4) * 150 + u * u * 230) * z; if (y > 880) continue; K.poly(c, [[x, y - 15], [x + 7, y + 3], [x, y + 9], [x - 7, y + 3]], '#bfeaff', '#3f8fbc', 3); } }, { z: 1200, dur: d }); };
  const ring = (c, x, y, r, col, w) => { ell(c, x, y, r, r, null, INK, w + 16); ell(c, x, y, r, r, null, col, w); };
  // seeing through somebody's eyes
  const FRAME = { m: c => { c.save(); c.beginPath(); c.rect(0, 0, 1920, 1080); for (const x of [505, 1415]) { c.moveTo(x + 455, 520); c.arc(x, 520, 455, 0, TAU, true); } c.fillStyle = 'rgba(28,60,80,.42)'; c.fill('evenodd'); line(c, [[935, 470], [985, 470]], INK, 60); line(c, [[930, 470], [990, 470]], '#2aa79b', 44); for (const x of [505, 1415]) ring(c, x, 520, 455, '#2aa79b', 42); c.restore(); },
    h: c => { c.save(); c.beginPath(); c.rect(0, 0, 1920, 1080); for (const x of [505, 1415]) { c.moveTo(x + 440, 520); c.arc(x, 520, 440, 0, TAU, true); } c.fillStyle = '#ef6a55'; c.fill('evenodd'); for (const x of [505, 1415]) ring(c, x, 520, 440, '#ffc94d', 56); c.restore(); },
    b: (c, tau) => { for (const s of [-1, 1]) { c.save(); c.translate(960 + s * 960, -40); c.rotate(s * (.05 * sin(tau * 4) - .06)); ell(c, 0, 250, 250, 560, '#7d432b', INK, 14); ell(c, -s * 60, 250, 120, 420, '#9b5a3a'); c.restore(); } } };
  const cast = () => E.crew.filter(a => a.sc === Y.sc); let hid = [];
  const seeAs = (k, a = 1, fade = 0) => { shot(205, 620, 1.62); hid = [...cast().filter(x => x.v('alpha') > .5), Y.n]; for (const x of hid) x.set({ alpha: 0 }); Y.bow[0].set({ a: fade ? 0 : a }); if (fade) Y.bow[0].tw({ a }, fade, 'io'); const ov = E.overlay((c, t, tau) => FRAME[k](c, tau), {}); dolly(205, 610, 1.74, 5, 0, 'lin'); return () => { ov.t1 = E.t; for (const x of hid) x.set({ alpha: 1 }); hid = []; }; };
  const POV = (k, a, o = {}) => { let end; return { cam: 'hold', facing: false, react: false, ...o, pre: () => { if (o.pre) o.pre(); end = seeAs(k, a, o.fade); }, after: () => { if (o.after) o.after(); end(); shot(980, 590, 1.1); } }; };
  const WIDE = [760, 590, 1.08];

  // ------------------------------------------------ the lumpy hose
  E.mark('The lumpy hose'); yard(); E.music('stroll', { vol: .8 }); let m = mimi(700, 'determined', -1), h = hipi(1010, 'smile', -1), b = buddy(1330, 'happy', -1); stage({ hipi: h, buddy: b, mimi: m }); b.set({ wag: 1 });
  Y.n.turn(1).attach(m, 'handR', { dy: 24, front: true }); m.arms([12, 92]); const stand = x => { const l = { x, t0: E.t, t1: 1e9 }; Y.lumps.push(l); return l; }, gush = d => Y.bulges.push({ t0: E.t, d }); let foot = stand(1330);
  shot(230, 600, 1.55); dolly(300, 600, 1.45, 1.6); for (const f of Y.f) f.osc('rot', 3, .8, 2); E.sfx('creak', { gain: .2, pitch: 1.5 }); wait(1.5);
  const peer = () => { m.turn(-1); const p = m.anchor('face'); T.reach(m, 'R', p[0] - 118, p[1] + 44, .3); Y.n.tw({ rot: 172 }, .25); m.tw({ tilt: -7 }, .3).look(-.9, .3); };
  beat('open', {
    0: { cam: WIDE, facing: false }, 1: { cam: 'single' }, 2: { cam: 'single', facing: false, do: () => at(.5, () => { m.osc('armR', 26, 4, .8); E.sfx('chatter', { gain: .2, dur: .6 }); }) },
    3: { cam: 'group' }, 4: { cam: 'close', facing: false, react: false, keep: true, do: () => { peer(); E.sfx('squeak', { gain: .3 }); } },
    5: { cam: [1400, 640, 1.55], facing: false, look: [0, 1], do: () => { b.osc('y', 9, 3, 1.6); E.sfx('wobble', { gain: .3 }); } },
    6: { cam: 'ots' }, 7: { cam: 'close', facing: false, do: () => b.look(0, 1) }, 8: { cam: 'close', react: false, facing: false, keep: true, do: () => { m.tw({ armL: 120 }, .15); } }, 9: { cam: 'single', gap: .1, do: () => { b.hop(1, 60, .3); b.moveTo(1450, null, .3); }, after: () => { foot.t1 = E.t; } },
  });
  // the lump arrives
  E.music(null, { fade: .05 }); gush(1.15); shot(1330, 720, 1.5); dolly(800, 660, 1.5, 1.1, 0, 'in'); E.sfx('slideUp', { gain: .5 }); m.face('gulp').look(.4, .6); h.face('shock'); b.face('grin'); wait(1.15);
  const sp0 = on({ dir: 1, el: 78, v: 620, spread: 70 }); shot(740, 580, 1.55); E.cam.shake(18, .6); T.release(m, 'R', .1); m.face('shock').arms([140, 140]); E.sfx('boom', { gain: .35 }); E.sfx('splash', { gain: .8 }); E.fx('splash', [690, 640], { n: 16 }); wet(m, 16); m.moveTo(790, null, .4, 'out'); m.jitter(12, 1.1); wait(.55);
  off(sp0); Y.n.detach(); Y.n.turn(1).set({ x: 760, y: 700 }); const fl = E.t; shot(840, 580, 1.12); const wild = on({ dir: -1, el: t => 95 + 80 * sin((t - fl) * 7), v: 800, spread: 34 }); Y.n.keys('x', [[.3, 640], [.6, 860], [.9, 600], [1.2, 780], [1.5, 640]]).keys('y', [[.3, 520], [.6, 640], [.9, 480], [1.2, 700], [1.5, 878]]).keys('rot', [[.4, -160], [.8, 40], [1.2, -190], [1.5, -138]]);
  h.face('laugh').arms([120, 120]); h.bounce(20, 5, 1.4); b.face('joy').arms([130, 130]); b.bounce(16, 5, 1.4); m.face('ouch'); for (const d of [0, .3, .6, .9, 1.2]) at(d, () => E.sfx(d % .6 ? 'swish' : 'splash', { gain: .4 })); at(.5, () => { wet(h, 9); wet(b, 9); }); wait(1.5); off(wild); E.sfx('thud', { gain: .4 });
  Y.n.turn(-1).set({ rot: 42 }); const main = on(); wait(.35); title(); T.back(Y.sc, 'fade');

  // ------------------------------------------------ Mimi's rainbow
  E.mark("It's a whole one!"); E.music('tick', { vol: .75 }); m.at(850).turn(-1).arms('down').set({ tilt: 0 }).face('deadpan'); h.at(1150).turn(-1).arms('down'); b.at(1460).turn(-1).arms('down');
  shot(860, 590, 1.3); E.sfx('drip', { gain: .5 }); wait(.6); E.sfx('drip', { gain: .5, pitch: 1.2 }); wait(.5);
  beat('first', {
    0: { cam: [850, 640, 2], facing: false, gap: .5, after: () => { m.shake(20, .7, 13); m.osc('rot', 7, 6, .7); E.sfx('chatter', { gain: .25, dur: .6 }); E.fx('splash', [850, 640], { n: 14 }); wait(.8); } }, 1: { cam: 'group', do: () => h.bounce(12, 5, 1.4) },
    2: { cam: 'close', facing: false, pre: () => { m.turn(-1); E.music('wonder', { vol: .75 }); }, look: [-1, -.2] }, 3: { cam: 'single', facing: false, look: [-1, 0] },
    4: POV('m', 1.35, { do: () => { E.sfx('magic', { gain: .4 }); E.fx('sparkle', [250, 520], { n: 14, r: 300 }); }, gap: .7 }),
    5: { cam: 'single', facing: false, look: [-1, 0] }, 6: POV('h', 0, { gap: .8, do: () => E.sfx('wobble', { gain: .2 }) }), 7: { cam: 'low', facing: false, pre: () => m.turn(-1), do: () => m.hop(3, 34, .3) },
  });
  E.music('sleuth', { vol: .75 }); const jar = E.prop('jar', 0, 0, { size: .85 }).hide();
  beat('argue', {
    0: { cam: [1000, 590, 1.35], do: () => { h.moveTo(1110, null, .3); h.tw({ lean: .12 }, .2); m.arms([90, 12]); } }, 1: { cam: 'single' }, 2: { cam: 'single' }, 3: { cam: 'low', do: () => { m.squash(.12, .4); E.sfx('thump', { gain: .4 }); E.fx('dust', [850, 866], { s: .8 }); } }, 4: { cam: 'ots' },
    5: { cam: [900, 620, 1.7], do: () => { E.sfx('scratch', { gain: .3 }); for (const d of [.2, .6]) at(d, () => { m.squash(.1, .2); m.sfx('pat', { gain: .4 }); }); } }, 6: { cam: 'two', do: () => { h.tw({ lean: 0 }, .3); h.moveTo(1160, null, .5); } },
    7: { cam: 'single', facing: false, do: (a, d) => { m.turn(-1); at(.8, () => { jar.show().attach(m, 'handR', { dy: 40, front: true }); m.arms([12, 112]); E.sfx('pop', { gain: .5 }); }); at(d * .56, () => { shot(1560, 560, 1.02); dolly(1560, 540, 1.1, 3); E.sfx('tick', { gain: .5 }); }); } }, 8: { cam: 'close', gap: .5 },
  });

  // ------------------------------------------------ you can't catch it
  E.mark('Rainbow in a jar'); E.music('rush', { vol: .8 }); const bow = Y.bow[0].set({ x: 330, a: 1.1 }), go = (dx, d) => { m.runTo(m.v('x') + dx, d, { skid: false }); bow.moveTo(bow.v('x') + dx, null, d); }; h.at(1450); b.at(1740);
  beat('catch', {
    0: { cam: [480, 600, 1.15], facing: false, react: false, keep: true, do: (a, d) => { m.turn(-1).arms([40, 125]); go(-260, Math.max(.7, d * .8)); }, gap: .1 }, 1: { cam: 'hold', facing: false, react: false, keep: true, do: () => { E.sfx('skid', { gain: .4 }); m.arms([100, 100]); } },
    2: { cam: 'hold', facing: false, react: false, keep: true, do: (a, d) => { at(d * .1, () => go(-150, .55)); at(d * .1 + .65, () => go(330, .7)); at(d * .1 + 1.45, () => go(-200, .55)); } }, 3: { cam: 'two' },
    4: { cam: [430, 610, 1.3], facing: false, react: false, keep: true, do: (a, d) => { m.turn(-1); go(-110, d * .85); }, after: () => { // the big jump
      const x = m.v('x'); shot(300, 580, 1.2); m.face('determined').squash(.25, .3); E.sfx('boing', { gain: .3 }); wait(.35); m.jumpTo(x - 230, 860, 260, .6); m.arms([140, 140]); bow.moveTo(bow.v('x') - 330, null, .5); E.sfx('whoosh', { gain: .5 }); wait(.6); E.fx('splash', [x - 230, 860], { n: 18 }); E.sfx('splash', { gain: .8 }); m.squash(.35, .5).face('ouch'); wet(m, 9); jar.set({ water: 1 }); wait(.7); } },
    5: { pre: () => { E.music(null, { fade: .1 }); b.at(1240).turn(-1); b.runTo(900, .5, { skid: false }); Y.frog = E.prop('frog', 0, 0, { size: .8 }).attach(b, 'handR', { dy: 30, front: true }); b.arms([12, 100]); E.sfx('zip', { gain: .4 }); }, cam: [850, 625, 1.85], facing: false, react: false, keep: true, do: (a, d) => { b.look(-.4, 0); at(d * .48, () => { b.face('deadpan'); Y.frog.squash(.2, .4); E.sfx('honk', { gain: .4, pitch: .7 }); }); }, gap: .3, after: () => { Y.frog.detach(); Y.frog.arcTo(930, 612, 160, .4); E.sfx('boing', { gain: .4 }); b.arms('down').look(0, -1); wait(.42); Y.frog.attach(b, 'crown', { dy: 16, front: true }); b.face('sus').squash(.12, .3); E.sfx('honk', { gain: .4, pitch: .8 }); wait(.6); } },
    6: { cam: 'close', facing: false, pre: () => m.at(860).turn(1), keep: true, do: () => { m.arms([12, 104]).look(.5, .3); }, gap: .6 },
  });

  // ------------------------------------------------ the quiet bit
  E.mark('You just missed it'); E.music('blue', { vol: .8 }); m.at(800).turn(1).arms([12, 60]); h.at(1130).turn(1).face('sad').arms('down'); b.at(1410).turn(1).face('sad'); shot(1250, 600, 1.1); bow.tw({ a: 0 }, .5); h.walkTo(1290, 1); b.walkTo(1570, 1.7); b.tw({ ear: 0 }, .3); wait(1.75);
  foot = stand(1570); off(main); E.sfx('pfft', { gain: .4 }); b.squash(.08, .3); wait(.5); // he is standing on the hose again
  beat('quiet', {
    0: { cam: [1330, 600, 1.5] }, 1: { cam: 'close' }, 2: { cam: 'close' }, 3: { cam: [960, 590, 1.08], pre: () => { m.turn(1); }, do: () => m.walkTo(930, 1), look: [h] }, 4: { cam: 'close', facing: false, look: [0, .5] }, 5: { cam: 'close', facing: false, look: [0, .8] },
    6: { cam: [1080, 600, 1.35], facing: false, react: false, after: () => { cut(m, 1.8, { dy: 90 }); m.look(0, 1).arms([12, 80]); wait(.3); jar.tw({ rot: 118 }, .5); E.sfx('drip', { gain: .5 }); E.sfx('splash', { gain: .3, dt: .4 }); E.fx('splash', [1010, 850], { n: 8 }); at(.4, () => jar.set({ water: 0 })); wait(.9); jar.hide(); m.arms('down'); } },
    7: { cam: [1100, 600, 1.4], do: () => { m.arms([12, 95]).set({ openR: 1 }); } }, 8: { cam: 'close' }, 9: { cam: [1100, 610, 1.6], after: () => wait(.4) },
  }, { slow: true });
  // the good spot
  E.mark('The good spot'); m.runTo(780, .6); at(.15, () => h.walkTo(1090, 1)); shot(1040, 590, 1.1); wait(.9); m.turn(-1); wait(.4);
  b.turn(-1).look(0, 1).face('oh'); shot(1520, 690, 1.45); wait(.7); b.hop(1, 50, .3); b.moveTo(1420, null, .3); foot.t1 = E.t + .2; wait(.3); gush(.7); b.face('grin'); wait(.7); let jet = on(); E.music(null, { fade: 1 });
  let fin; beat('see', {
    0: { cam: [900, 590, 1.3], facing: false, react: false, pre: () => { m.turn(1); h.turn(1); }, do: (a, d) => { m.arms([70, 90]); at(d * .3, () => { h.turn(-1).squash(-.1, .3); E.sfx('swish', { gain: .3 }); }); at(d * .62, () => { m.turn(-1); h.look(-1, 0).face('oh'); }); }, keep: true },
    1: { cam: 'close', facing: false, react: false, look: [-1, .2], gap: .15 },
    2: { cam: 'hold', facing: false, react: false, pre: () => { E.music('wonder', { vol: .95 }); bow.set({ x: 250 }); fin = seeAs('h', 1.4, 1.5); E.sfx('magic', { gain: .5, dt: .3 }); at(1, () => E.fx('sparkle', [250, 520], { n: 18, r: 340, dur: 2 })); wait(1.3); }, after: () => { wait(1.5); fin(); } },
    3: { cam: 'close', facing: false, react: false, look: [-1, -.2], do: () => { h.face('star', .2, 'back', { shine: 1 }); }, after: () => wait(.5) }, 4: { cam: [930, 600, 1.5], facing: false, pre: () => { h.moveTo(1070, null, .2); }, do: () => { m.turn(1).look(h); h.face('happy'); E.fx('hearts', m, { n: 4 }); }, keep: true, after: () => wait(.4) }, 5: { ...why, facing: false }, 6: { cam: 'single', facing: false, do: () => b.hop(4, 30, .28) },
  }, { slow: true, cams: ['close'] });

  // ------------------------------------------------ where do you have to stand?
  E.music('sleuth', { vol: .8 }); h.at(1080).turn(-1); m.at(790).turn(-1); b.at(1380).turn(-1); const all = [m, h, b];
  const shuffle = (dx, d) => { all.forEach(a => { a.osc('rot', 5, 3, d); a.moveTo(a.v('x') + dx, null, d); a.bounce(9, 6, d); }); bow.moveTo(bow.v('x') + dx, null, d); E.sfx('scramble', { gain: .22, dur: d }); };
  bow.set({ x: 250, a: 1.2 });
  beat('where', {
    0: { cam: 'group' }, 1: { cam: [1480, 560, 1.04], facing: false, do: () => { b.turn(1).look(.8, -.8); h.turn(1).look(.8, -.8); at(.5, () => E.sfx('ting', { gain: .4 })); } }, 2: { cam: [500, 590, 1.1], facing: false, pre: () => all.forEach(a => a.turn(-1)), look: [-1, -.2] },
    3: { cam: [930, 570, 1], facing: false, react: false, look: [-1, 0], do: (a, d) => { E.overlay((c, t, tau) => { for (let i = 0; i < 3; i++) { const y = 250 + i * 62, k = clamp((tau - .3 - i * .2) / 1.2), x0 = 1440, x1 = 380, x = lerp(x0, x1, k), yy = u => y + 130 * u; for (let s = 0; s < 1; s += .05) { const a1 = (s + tau * .1) % 1, X = lerp(x0, x1, a1); if (X < x) continue; line(c, [[X, yy(a1)], [X - 32, yy(a1 + .03)]], 'rgba(120,70,60,.55)', 15); line(c, [[X, yy(a1)], [X - 32, yy(a1 + .03)]], '#fff2a0', 9); } } }, { dur: d + .5 }); E.sfx('ray', { gain: .25 }); E.sfx('sparkle', { gain: .3, dt: 1 }); }, gap: .5 },
    4: { cam: [720, 590, 1.05], facing: false, react: false, keep: true, do: (a, d) => { at(d * .2, () => shuffle(-110, .8)); at(d * .2 + .9, () => shuffle(200, 1)); at(d * .2 + 2, () => shuffle(-90, .7)); }, after: () => wait(.5) },
    5: POV('b', 1.4, { do: () => { E.sfx('magic', { gain: .4 }); E.fx('sparkle', [250, 520], { n: 14, r: 300 }); }, gap: .6 }), 6: { cam: 'two' }, 7: { cam: 'low', gap: .6 },
  });
  // ------------------------------------------------ what is it?
  E.music('wonder', { vol: .8 }); const V1 = { place: 'hands9' }, V2 = { place: 'drop' }, V3 = { place: 'drops9' };
  beat('why', { 0: { view: V1, do: () => { E.sfx('ray', { gain: .2 }); E.sfx('magic', { gain: .3, dt: 1.2 }); }, gap: .7 }, 1: { cam: 'single', do: () => { m.arms([12, 90]).osc('armR', 24, 1.4, 1.6); E.sfx('slideDown', { gain: .2, dt: .8 }); } }, 2: { view: V2, do: () => RB.forEach((_, i) => E.sfx('ting', { gain: .2, pitch: 1 + i * .09, dt: .3 + i * .14 })), gap: .8 }, 3: { cam: 'single', facing: false, look: [-1, -.4] }, 4: { cam: 'low', do: () => m.hop(2, 24, .3) }, 5: { view: V3, gap: 1.1, do: () => RB.forEach((_, i) => { E.sfx('ting', { gain: .2, pitch: 1 + i * .09, dt: .3 + i * .16 }); E.sfx('ting', { gain: .2, pitch: 1.2 + i * .09, dt: 1.9 + i * .16 }); }) },
    6: { cam: [720, 590, 1.08], facing: false, pre: () => { all.forEach(a => a.turn(-1)); Y.bow.forEach((q, i) => { q.set({ x: 160 + i * 190, a: 0 }); q.tw({ a: .95 }, .4 + i * .3); }); }, do: () => { E.sfx('sparkle', { gain: .4 }); at(.7, () => b.hop(3, 30, .3)); } }, 7: { cam: 'group' }, 8: { cam: 'close', facing: false, look: [-1, -.2], gap: .6 } });

  // ------------------------------------------------ against the sun
  E.mark('Seven colours'); yard({ sun: [1300, 130], sunTo: [1470, 470], sunDur: 6, big: 100, tr: 'cut' }); E.music('rush', { vol: .8 }); m = mimi(790, 'shock', 1); h = hipi(1080, 'shock', 1); b = buddy(1380, 'shock', 1); Y.frog = E.prop('frog', 0, 0, { size: .8 }).attach(b, 'crown', { dy: 16, front: true }); only({ hipi: h, buddy: b, mimi: m }); Y.n.set({ rot: 42 }); jet = on(); jet.t0 -= 2; Y.bow[0].set({ x: 250, a: 1.2 });
  const V4 = { place: 'bow9' }, call = (i, f) => (a, d) => { f.forEach((k, j) => at(d * k, () => { LIT[i + j] = E.t - E.cuts.find(q => q.sc === V4.sc).t; E.sfx('ting', { gain: .4, pitch: 1 + (i + j) * .1 }); })); };
  beat('paint', {
    0: { cam: [1330, 560, 1.04], facing: false, pre: () => m.turn(1), keep: true, do: () => m.arms([110, 110]) }, 1: { cam: 'low', facing: false, do: () => { h.turn(-1); m.turn(-1); b.turn(-1); } }, 2: { view: V4, do: call(0, [.02, .3, .62]), gap: .1 }, 3: { view: V4, do: (a, d) => { call(3, [.05, .55])(a, d); }, gap: .1 },
    4: { cam: 'single', facing: false, pre: () => { b.turn(-1); }, look: [-1, -.2] }, 5: { cam: 'single', keep: true }, 6: { cam: 'two' }, 7: { cam: 'close', keep: true }, 8: { view: V4, do: call(5, [-.1, .3]), gap: .6 },
    9: { cam: [960, 590, 1.1], facing: false, react: false, keep: true, pre: () => { Y.bow[0].set({ a: 1.1 }); }, do: (a, d) => { m.turn(-1); Y.n.turn(1).attach(m, 'handR', { dy: 24, front: true }).set({ rot: 60 }); m.arms([12, 150]); Y.n.tw({ rot: 95 }, .3); jet.t1 = E.t; on({ dir: 1, el: 81, v: 960, spread: 40, n: 300, behind: 1 }); E.sfx('swish', { gain: .4 }); Y.bow[0].tw({ x: 1000, r: 580 }, 1.2); at(d * .5, () => { h.runTo(1040, .4); b.runTo(1300, .4); h.arms([120, 120]); b.arms([120, 120]); }); }, gap: .1 },
    10: { cam: [1000, 570, 1.02], facing: false, do: () => { E.music('theme', { vol: .9 }); for (const a of [m, h, b]) wet(a, 7); }, keep: true, after: () => { E.sfx('tada', { gain: .3 }); for (const a of [h, b]) { a.face('joy').dance(3.4, 118); } m.face('joy').bounce(26, 2, 3.4); dolly(1000, 580, 1.12, 1.6); at(1.7, () => { shot(1040, 610, 1.5, 2); dolly(1040, 600, 1.35, 1.8, -1); }); at(1.2, () => { h.osc('turn', .8, 1, 1.4); }); E.fx('sparkle', [1000, 460], { n: 20, r: 460, dur: 3 }); wait(3.5); } },
  });

  // ------------------------------------------------ bye bye, rainbow
  E.mark('Off duty'); yard({ sky: 'sunset', sun: [1400, 1200], sunTo: [1400, 1250], tr: 'fade', happy: 0, rim: '#ffd0a0' }); E.music('cosy', { vol: .85 }); m = mimi(700, 'smile', -1); h = hipi(1000, 'smile', -1); b = buddy(1310, 'smile', -1); only({ hipi: h, buddy: b, mimi: m }); Y.n.turn(-1).set({ rot: 42, x: 600 }); jet = on({ v: 760 }); jet.t0 -= 2; Y.bow[0].set({ x: 270, a: 1 }).tw({ a: .35 }, 4.5, 'lin');
  const frog = E.prop('frog', 296, 866 - 300 * .88 * .92 - 62, { size: .8 }); shot(700, 590, 1.05); dolly(620, 590, 1.15, 5); wait(1);
  beat('fade', { 0: { cam: 'hold', facing: false, look: [-1, -.2], do: () => { b.tw({ ear: 0 }, .4); } }, 1: { cam: [560, 590, 1.2], facing: false, look: [-1, -.2], do: () => { m.arms([12, 130]).osc('armR', 16, 2, 1.6); Y.bow[0].tw({ a: 0 }, 2.2); }, after: () => { jet.t1 = E.t; E.sfx('sparkle', { gain: .25 }); wait(.8); } }, 2: { cam: 'close', facing: false, look: [-1, -.3] }, 3: { cam: [860, 600, 1.45], do: () => m.moveTo(740, null, .4) }, 4: { cam: 'hold' }, 5: { cam: 'single', gap: .7 } }, { slow: true });
  // the sunflowers, and the hose again
  for (const f of Y.f) f.set({ happy: 1, grow: 1.12 }); frog.set({ y: 866 - 300 * 1.12 * .92 - 62 });
  E.music('stroll', { vol: .8 });
  beat('end', {
    0: { cam: 'single', facing: false, pre: () => m.turn(-1), do: (a, d) => at(d * .4, () => { shot(230, 560, 1.4); dolly(230, 560, 1.55, 2.5); E.sfx('sparkle', { gain: .4 }); for (const f of Y.f) f.osc('rot', 5, 1.4, 2.4); }), gap: .4 }, 1: { cam: [420, 580, 1.14], facing: false, look: [-1, 0] }, 2: { cam: [150, 560, 1.75], facing: false, react: false, pre: () => { (E.inserts = E.inserts || []).push([E.t, E.t + 6]); }, do: (a, d) => at(d * .6, () => { frog.squash(.2, .4); E.sfx('honk', { gain: .4, pitch: .8 }); }), gap: .5 },
    3: { cam: 'group', facing: false, pre: () => { Y.n.turn(1).attach(m, 'handR', { dy: 24, front: true }).set({ rot: 20 }); m.turn(1).arms([12, 95]); h.at(1500).turn(-1); b.at(1120).turn(-1); b.look(-1, 0); foot = stand(1120); group([m, b, h]); }, keep: true }, 4: { cam: 'single' }, 5: { cam: 'single', keep: true, facing: false, do: () => { m.arms([12, 95]); at(.5, () => { m.osc('armR', 20, 4, .7); E.sfx('chatter', { gain: .2, dur: .6 }); }); } },
    6: { cam: [1130, 640, 1.5], facing: false, look: [0, 1], do: () => { b.osc('y', 9, 3, 1.4); E.sfx('wobble', { gain: .3 }); }, gap: .4 }, 7: { cam: [1120, 590, 1.1], do: () => { E.music(null, { fade: .1 }); m.face('shock'); } }, 8: { cam: 'close', facing: false, look: [0, 0], do: () => { b.hop(1, 50, .3); }, gap: .1 },
  });
  foot.t1 = E.t; gush(.7); b.moveTo(1060, null, .2); shot(930, 610, 1.4); E.sfx('slideUp', { gain: .5 }); b.look(0, 1); wait(.7);
  jet = on({ dir: 1, el: 14, v: 1150, spread: 22, n: 260 }); E.cam.shake(16, .6); E.sfx('splash', { gain: .8 }); E.sfx('boing', { gain: .4 }); m.face('laugh').bounce(12, 5, 2.4); b.turn(-1).face('ouch').arms([110, 110]); b.jitter(10, 1.3); b.tw({ x: 1130, lean: -.18 }, .5, 'out'); wet(b, 12); E.fx('splash', [1040, 660], { n: 18 }); at(.3, () => { h.face('laugh').bounce(14, 5, 1.8); }); wait(1.5); jet.t1 = E.t; b.tw({ lean: 0 }, .2).arms('down').face('deadpan'); cut(b, 1.8); E.sfx('drip', { gain: .5 }); wait(.9); b.face('grin'); E.sfx('drip', { gain: .5, pitch: 1.2 }); wait(.6);
  finish(b, 'HOW MANY COLOURS CAN YOU SEE?');
};
