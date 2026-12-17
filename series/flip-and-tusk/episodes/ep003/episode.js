// Flip & Tusk, episode 3: The Hiccups
module.exports = {
  title: 'The Hiccups',
  description: 'In the middle of the night, giant HICCUPS shake the whole igloo. Tusk the walrus cannot stop hiccuping, so Flip the penguin tries to cure him: a scary monster, a bucket of water, a peg on the nose... and that last one sends them both floating into the night sky! But the hiccups always find somebody.',
  tags: 'flip and tusk, funny cartoon, cartoon for kids, no dialogue cartoon, penguin cartoon, walrus, hiccups, slapstick, funny animation, kids cartoon, silent cartoon, bedtime, tiny wiggle tv',
  thumb: { t: 92.5, text: 'HIC!', pos: 'left', size: 150, tilt: -0.08 },
  build(E, T) {
    const GY = T.GY, K = T.K, TAU = Math.PI * 2, INK = K.INK, clamp = T.clamp;

    // ---------- drawing helpers ----------
    const icon = (c, rig, face, size, x = 0, y = 0, over = {}) => { const F = { ...K.faceOf(face), ...over }, r = T.RIG[rig]({ t: 0, seed: 1, F, blink: 0, armL: over.armL === undefined ? 12 : over.armL, armR: over.armR === undefined ? 12 : over.armR, walk: 0, gait: 0, turn: 0.4, vx: 0, vy: 0, red: 0, frost: 0, soot: 0 }), s = size / Math.max(r.h, r.w); c.save(); c.translate(x, y + r.h * s * 0.5); c.scale(s, s); r.draw(c); c.restore(); return s; };
    const drawMask = (c) => { // monster mask, centred on 0,0
      for (const sd of [-1, 1]) K.blob(c, (q) => { q.beginPath(); q.moveTo(sd * 46, -74); q.quadraticCurveTo(sd * 120, -120, sd * 112, -186); q.quadraticCurveTo(sd * 96, -124, sd * 74, -60); q.closePath(); }, '#fff1c9', { sh: [sd * -6, 0], dark: '#e0c98f', lw: 5 });
      const pts = []; for (let i = 0; i < 22; i++) { const a = (i / 22) * TAU, r = i % 2 ? 98 : 120; pts.push([Math.cos(a) * r * 1.05, -6 + Math.sin(a) * r * 0.95]); }
      K.blob(c, (q) => K.smooth(q, pts, true, 0.2), '#8a4fc8', { sh: [12, -10], dark: '#5f3394' });
      for (const sd of [-1, 1]) { K.ell(c, sd * 42, -30, 30, 26, '#ffe14a', INK, 5); K.poly(c, [[sd * 42 - 5, -50], [sd * 42 + 5, -50], [sd * 42 + 3, -10], [sd * 42 - 3, -10]], '#d81e3c'); K.line(c, [[sd * 12, -72], [sd * 74, -54]], INK, 12); }
      K.ell(c, 0, 4, 14, 9, '#3b1a50');
      c.beginPath(); c.moveTo(-74, 32); c.quadraticCurveTo(0, 18, 74, 32); c.quadraticCurveTo(60, 96, 0, 98); c.quadraticCurveTo(-60, 96, -74, 32); c.closePath(); K.paint(c, '#3a1030', INK, 5);
      K.ell(c, 0, 82, 30, 12, '#ff5a7a');
      for (let i = -3; i <= 3; i++) { const x = i * 20; K.poly(c, [[x - 9, 30], [x + 9, 30], [x, 52 - Math.abs(i) * 2]], '#ffffff', INK, 3); }
      for (const x of [-40, 40]) K.poly(c, [[x - 9, 92], [x + 9, 92], [x, 70]], '#ffffff', INK, 3);
    };
    const drawPeg = (c) => { // wooden clothes peg, jaws at 0,0, handles up
      for (const sd of [-1, 1]) K.blob(c, (q) => { q.beginPath(); q.moveTo(sd * 3, 4); q.lineTo(sd * 16, 0); q.lineTo(sd * 24, -116); q.quadraticCurveTo(sd * 12, -124, sd * 4, -116); q.closePath(); }, '#f2c27a', { sh: [sd * 4, 0], dark: '#cf9a4e', lw: 5 });
      K.rr(c, -26, -66, 52, 16, 6, '#aeb9cc', INK, 5); for (const x of [-14, 0, 14]) K.line(c, [[x, -64], [x + 4, -52]], '#6d7891', 3);
    };
    const drawPail = (c, water, t) => {
      K.blob(c, (q) => { q.beginPath(); q.moveTo(-66, -112); q.lineTo(66, -112); q.lineTo(52, -4); q.quadraticCurveTo(0, 8, -52, -4); q.closePath(); }, '#d8463f', { sh: [10, 0] });
      for (const y of [-86, -30]) { c.beginPath(); c.moveTo(-63 + (y + 112) * 0.13, y); c.quadraticCurveTo(0, y + 11, 63 - (y + 112) * 0.13, y); K.paint(c, null, INK, 12); K.paint(c, null, '#aeb9cc', 6); }
      K.ell(c, 0, -112, 66, 13, '#8a2320', INK, 5);
      if (water > 0.02) { K.ell(c, 0, -112 + (1 - water) * 6, 58 * Math.min(1, water + 0.3), 9, '#4fb6f0'); K.line(c, [[-30 + Math.sin(t * 6) * 6, -113], [-6 + Math.sin(t * 6) * 6, -113]], 'rgba(255,255,255,.8)', 3); }
      c.beginPath(); c.arc(0, -112, 72, Math.PI * 1.08, Math.PI * 1.92); K.paint(c, null, INK, 6);
    };

    // entities made mid-timeline have no position just before they exist, so the motion smear sees a huge jump on their first frame: give them one
    const pin = (...es) => E.at(-0.05, () => es.forEach((e) => e.set({ x: e.v('x', E.t + 0.05), y: e.v('y', E.t + 0.05) })));
    // ---------- props ----------
    E.defProp('monster', { w: 240, h: 200, shadow: false, stretch: false, anchors: () => ({ center: [0, 0], top: [0, -120] }), draw(c) { drawMask(c); } });
    E.defProp('peg', { w: 50, h: 120, shadow: false, stretch: false, draw(c) { drawPeg(c); } });
    E.defProp('pail', { w: 140, h: 120, params: { water: 0 }, anchors: () => ({ top: [0, -112], center: [0, -60] }), draw(c, P) { drawPail(c, P.water, P.t); } });
    E.defProp('frame', { w: 170, h: 150, shadow: false, draw(c, P) { K.line(c, [[-50, -150], [0, -190], [50, -150]], INK, 4); K.blob(c, (q) => { q.beginPath(); q.roundRect(-85, -150, 170, 150, 10); }, '#e8b04a', { sh: [8, -6] }); K.rr(c, -66, -132, 132, 114, 6, '#ffe9c2', INK, 4); icon(c, 'tusk', 'smile', 90, -28, -72); icon(c, 'flip', 'happy', 64, 34, -60); } });
    E.defProp('mug', { w: 80, h: 80, draw(c) { c.beginPath(); c.arc(34, -40, 18, -1.4, 1.4); K.paint(c, null, INK, 12); K.paint(c, null, '#44c8f5', 6); K.blob(c, (q) => { q.beginPath(); q.roundRect(-34, -76, 68, 76, 12); }, '#44c8f5', { sh: [8, 0] }); K.ell(c, 0, -76, 32, 8, '#7a4a28', INK, 4); } });
    E.defProp('nightstand', { w: 180, h: 150, anchors: () => ({ top: [0, -150] }), draw(c) { K.blob(c, (q) => { q.beginPath(); q.roundRect(-90, -150, 180, 150, 10); }, '#b9773f', { sh: [10, -8] }); K.rr(c, -70, -110, 140, 44, 8, '#a3652f', INK, 4); K.ell(c, 0, -88, 9, 9, '#ffd633', INK, 3); K.rr(c, -96, -158, 192, 20, 8, '#c98a4f', INK, 5); } });
    E.defProp('snowcap', { w: 120, h: 50, shadow: false, stretch: false, draw(c) { K.blob(c, (q) => K.smooth(q, [[-58, 4], [-40, -26], [-10, -44], [22, -38], [50, -18], [60, 4]], true, 0.4), '#ffffff', { sh: [-6, -6], dark: '#cfe4f6', lw: 5 }); } });
    E.defProp('crater', { w: 640, h: 20, shadow: false, layer: -800, draw(c) { K.ell(c, 0, 0, 330, 70, '#e8f4ff', '#9fc4e2', 6); K.ell(c, 0, 8, 270, 52, '#4d6fb8'); K.ell(c, 0, 18, 230, 36, '#38589e'); } });
    E.defProp('rim', { w: 640, h: 60, shadow: false, draw(c) { K.blob(c, (q) => { q.beginPath(); q.moveTo(-330, -40); q.quadraticCurveTo(0, 40, 330, -40); q.quadraticCurveTo(320, 10, 250, 20); q.quadraticCurveTo(0, 50, -250, 20); q.quadraticCurveTo(-320, 10, -330, -40); q.closePath(); }, '#f4faff', { sh: [0, -8], dark: '#cfe4f6', ink: '#8fb9dc', lw: 5 }); for (const [x, y, r] of [[-280, -30, 40], [-180, -2, 34], [210, -6, 38], [300, -34, 34]]) K.ell(c, x, y, r, r * 0.8, '#ffffff', '#8fb9dc', 4); } });

    // ---------- the hiccup: a tell the audience learns to dread, then the blast ----------
    const puffs = [];
    const puffAt = (t) => { let a = 0; for (const p of puffs) { if (t < p.t0 || t > p.t3) continue; const k = t < p.t1 ? (t - p.t0) / (p.t1 - p.t0) : t < p.t2 ? 1 : 1 - (t - p.t2) / (p.t3 - p.t2); a = Math.max(a, p.amp * k * k * (3 - 2 * k)); } return a; };
    const cheeks = (tk, z = 860.4) => E.custom((c, t, S) => { // puffed cheeks bulge out of the sides of Tusk's face
      const a = puffAt(t); if (a < 0.02) return; const s = S.state(tk); if (!s.vis) return;
      const col = K.mixc(K.mixc('#b8704a', '#ff2d2d', s.P.red * 0.72), '#c4ecff', s.P.frost * 0.78), mx = s.P.turn * 26, w = Math.sin(t * 38) * 2 * a;
      c.save(); s.M.apply(c); for (const sd of [-1, 1]) { const r = 26 + 34 * a + w; K.blob(c, (q) => { q.beginPath(); q.ellipse(mx + sd * (112 + 26 * a), -266, r, r * 0.9, 0, 0, TAU); }, col, { sh: [sd * -7, -6], lw: 5 }); K.ell(c, mx + sd * (104 + 26 * a), -282, 7 * a, 4 * a, 'rgba(255,255,255,.55)'); } c.restore();
    }, { z });
    const tell = (tk, dur = 0.6, amp = 1) => {
      tk.face('oh', 0.1, 'out', { eo: 1.3, es: 1.32, ps: 0.42, mo: 0, mw: 0.28, by: 0.95, sm: -0.1 });
      puffs.push({ t0: E.t, t1: E.t + dur * 0.75, t2: E.t + dur, t3: E.t + dur + 0.07, amp });
      tk.jitter(2 + 2 * amp, dur, 26); E.sfx('slideUp', { gain: 0.2, pitch: 0.45, at: tk });
    };
    const blast = (tk, o = {}) => {
      const k = o.k || 1;
      tk.face('shock', 0.04, 'big', { mo: 1.05, mw: 0.62, es: 1.25, ps: 0.38 });
      tk.imp_({ k: 'hop', amp: (o.h || 120) * k, dur: 0.42 }); tk.imp_({ k: 'sq', amp: -0.26 * k, dur: 0.42, f: 2.2 });
      tk.voice('hic', { pitch: o.pitch || 0.8, gain: 1.25 }); E.sfx('boom', { gain: 0.38 * k, at: tk }); E.cam.shake(16 * k, 0.35);
      if (o.text) E.fx('text', o.text === true ? tk : o.text, { anchor: 'top', dy: -40, text: 'HIC!', col: '#ffd633', s: 0.9 * k });
      if (o.ground !== false) E.at(0.42, () => { const x = tk.v('x'); E.fx('crack', [x, GY + 6], { len: 180 + 110 * k }); E.sfx('crack', { at: tk, gain: 0.8 }); E.fx('snow', [x, GY], { n: 7 }); E.cam.shake(9 * k, 0.22); tk.imp_({ k: 'sq', amp: 0.2, dur: 0.35, f: 2 }); });
      if (o.after !== false) E.at(0.6, () => tk.face(o.after || 'sad', 0.2));
    };
    const hic = (tk, o = {}) => { const d = o.tell === undefined ? 0.6 : o.tell; if (d > 0) { tell(tk, d, o.amp || 1); E.wait(d); } blast(tk, o); };
    const offHic = (k = 1) => { E.sfx('voice:tusk:hic', { pitch: 0.75, gain: 1.4, at: 2300 }); E.sfx('boom', { gain: 0.55 * k, at: 2000 }); E.cam.shake(26 * k, 0.5); };

    // =============== COLD OPEN: bedtime ===============
    E.scene('inside', { time: 'night' });
    const bed = E.prop('bed', 1150, 880);
    const stand = E.prop('nightstand', 1530, 880), clock = E.prop('clock', 1500, 722, { size: 0.55 }), mug = E.prop('mug', 1580, 722, { size: 0.7 });
    const frame = E.prop('frame', 700, 600);
    const flip = E.add('flip', 1290, 700, { face: 'asleep' }); flip.set({ rot: -90 }); flip.layer(150);
    const blanket = E.prop('blanket', 1262, 812, { color: '#7a6bd8' }); blanket.set({ sx: 0.78 }); blanket.layer(260);
    const pillow = E.prop('pillow', 1030, 786); pillow.layer(60); pin(bed, stand, clock, mug, frame, flip, blanket, pillow);
    const allJump = (h) => { for (const [p, k] of [[bed, 1], [stand, 0.5], [clock, 1.3], [mug, 1.1], [frame, 0.4], [pillow, 1], [blanket, 1]]) p.imp_({ k: 'hop', amp: h * k, dur: 0.35 }); flip.imp_({ k: 'hop', amp: h * 1.4, dur: 0.4 }); frame.osc('rot', 10, 6, 0.8); E.fx('snow', [700 + Math.random() * 0, 80], { n: 8 }); E.fx('snow', [1300, 60], { n: 8 }); E.sfx('clang', { gain: 0.25, pitch: 1.6 }); };

    E.overlay((c) => { c.globalCompositeOperation = 'multiply'; c.fillStyle = '#8a93d2'; c.fillRect(0, 0, 1920, 1080); c.globalCompositeOperation = 'source-over'; }); // lights out: night inside
    E.music('lullaby', { vol: 0.7 }); E.cam.cut({ x: 1170, y: 690, zoom: 1.75 });
    flip.fx('zzz', { anchor: 'head', dur: 1.2, dx: 30 }); E.sfx('voice:flip:snore', { gain: 0.35 });
    E.wait(1.0);
    E.music(null); offHic(1); allJump(60); E.cam.cut({ x: 1150, y: 640, zoom: 1.3 }); E.fx('text', [1500, 330], { text: 'HIC!', col: '#ffd633', s: 0.8 });
    E.at(0.06, () => { flip.face('shock', 0.06, 'big'); flip.voice('gasp'); });
    E.wait(1.0);
    flip.look(1, 0.6); flip.face('sus', 0.2); flip.sfx('blink'); E.wait(0.7);
    flip.look(0, 0); flip.face('angry', 0.2); flip.voice('grumble', { dur: 0.5 }); E.wait(0.6);
    flip.face('asleep', 0.4); flip.voice('sigh'); E.cam.to({ x: 1170, y: 690, zoom: 1.6 }, 0.8); E.wait(1.0);
    // hic 2
    offHic(1.3); allJump(110); E.cam.cut({ x: 1250, y: 640, zoom: 1.25 });
    clock.tw({ ring: 1 }, 0.05); E.sfx('alarm', { dur: 1.0, gain: 0.5 }); clock.arcTo(1700, GY, 200, 0.55, { spin: 300 }); E.at(0.55, () => clock.set({ spin: 0 }));
    mug.arcTo(1640, 722, 90, 0.4); frame.tw({ rot: 18 }, 0.3, 'elastic');
    E.at(0.05, () => { flip.face('shock', 0.06, 'big'); flip.voice('eek'); });
    E.wait(1.0); clock.tw({ ring: 0 }, 0.1);
    flip.face('angry', 0.15); flip.tw({ rot: -60 }, 0.2, 'back'); E.wait(0.3); flip.face('rage', 0.1); flip.shake(5, 0.4); E.wait(0.5);
    flip.tw({ rot: -90 }, 0.2, 'out'); flip.face('asleep', 0.2); pillow.detach(); E.wait(0.2);
    pillow.attach(flip, 'face', { dx: 0, dy: 10 }); pillow.layer(300); pillow.set({ rot: 90 }); E.sfx('pat'); E.cam.to({ x: 1150, y: 690, zoom: 1.5 }, 0.6); E.wait(0.9);
    // hic 3: everybody up
    E.music(null); E.wait(0.4); E.mark('hic3');
    offHic(1.7); E.cam.wide(0.2); E.cam.cut({ x: 1150, y: 520, zoom: 1.0 }); E.fx('flash', null, { a: 0.4 });
    bed.imp_({ k: 'hop', amp: 160, dur: 0.45 }); stand.imp_({ k: 'hop', amp: 90, dur: 0.4 }); frame.tw({ rot: 70 }, 0.25); frame.keys('y', [[0.5, 860, 'in']]); E.at(0.5, () => { E.sfx('clang', { gain: 0.5 }); frame.tw({ rot: 92 }, 0.1); });
    pillow.detach(); pillow.layer(300); pillow.keys('y', [[0.5, 200, 'out'], [1.0, 520, 'in']]); pillow.tw({ x: 1270, rot: 0 }, 1.0);
    blanket.keys('y', [[0.3, 600, 'out'], [0.6, 812, 'in']]);
    flip.face('shock', 0.05, 'big'); flip.voice('scream', { dur: 0.6 }); flip.keys('y', [[0.5, 120, 'out'], [0.95, 780, 'in']]); flip.tw({ rot: 0, x: 1270 }, 0.5); flip.spinBy(1, 0.9, 'lin'); flip.arms('up', 0.1);
    clock.set({ ring: 1 }); clock.keys('y', [[0.55, 300, 'out'], [1.15, 444, 'in']]); clock.tw({ x: 1270 }, 1.15); clock.layer(320);
    E.wait(0.95);
    flip.squash(0.4, 0.5); E.sfx('boing'); E.fx('dust', [1270, 780], { s: 1 }); flip.face('ko', 0.05); flip.arms('down', 0.2);
    E.wait(0.05); pillow.attach(flip, 'top', { dy: 6 }); E.sfx('pat');
    E.wait(0.15); clock.attach(flip, 'top', { dy: -64 }); E.sfx('clang', { gain: 0.4, pitch: 1.4 }); E.sfx('alarm', { dur: 0.9, gain: 0.45 }); E.cam.to({ x: 1270, y: 560, zoom: 1.6 }, 0.25);
    E.wait(1.0); clock.tw({ ring: 0 }, 0.05); E.sfx('click');
    flip.face('deadpan', 0.12); flip.tw({ turn: 0 }, 0.12); E.wait(1.0); // ...seriously?
    flip.tw({ turn: 0.55 }, 0.1); pillow.detach(); clock.detach(); pillow.arcTo(1450, GY, 160, 0.4, { spin: 200, sfx: 'pat' }); clock.arcTo(900, GY, 260, 0.6, { spin: -400, sfx: 'clang' });
    flip.rage(1.1); E.cam.punch(flip, 2.3); E.wait(1.15);
    E.cam.to({ x: 1300, y: 560, zoom: 1.2 }, 0.4); flip.calm(0.3); flip.face('angry'); flip.jumpTo(1560, GY, 160, 0.45); flip.layer(0); E.wait(0.6);
    flip.walkTo(2150, 0.8); flip.voice('grumble', { dur: 0.6 }); E.wait(0.85);
    E.title();

    // =============== ACT 1: outside, the hiccup monster ===============
    E.mark('outside'); E.scene('igloo', { time: 'night', iglooX: 330 });
    const tusk = E.add('tusk', 1320, undefined, { dir: -1, face: 'sad' }); cheeks(tusk);
    const hole = E.prop('hole', 790, 940), mound = E.prop('mound', 1760, 890), pail = E.prop('pail', 520, 880), f = E.add('flip', 180); f.hide(); pin(tusk, hole, mound, pail, f);
    E.music('tense', { vol: 0.7 }); E.cam.cut({ x: 960, y: 560, zoom: 1.0 });
    E.wait(0.3); hic(tusk, { tell: 0.55, text: true }); E.wait(0.7);
    f.show(); f.face('angry', 0); f.set({ x: 180 }); f.walkTo(640, 1.5); E.wait(0.7);
    E.cam.to({ x: 820, y: 600, zoom: 1.3 }, 0.6);
    hic(tusk, { tell: 0.5 });
    E.at(0.1, () => { E.fx('snow', [520, 560], { n: 10 }); E.sfx('whoosh', { gain: 0.4 }); });
    E.at(0.35, () => { const cap = E.prop('snowcap', 0, 0); cap.attach(f, 'top', { dy: 26 }); cap.layer(3); cap.pop(1, 0.15); f.squash(0.35, 0.4); E.sfx('splat', { pitch: 0.8 }); f.face('ko', 0.05); E.fx('snow', f, { anchor: 'top', n: 8 }); E.at(1.4, () => { cap.detach(); cap.arcTo(560, GY, 120, 0.4, { spin: 200, sfx: 'pat' }); E.at(0.4, () => cap.hide()); f.shake(14, 0.4, 14); f.fx('snow', { anchor: 'top', n: 6 }); }); });
    E.wait(1.3); f.face('deadpan', 0.1); f.tw({ turn: 0 }, 0.1); E.wait(0.7); f.tw({ turn: 0.55 }, 0.1); E.wait(0.5);
    f.face('angry'); f.walkTo(900, 1.0); E.cam.to({ x: 1130, y: 560, zoom: 1.35 }, 1.0); E.wait(1.05);
    f.arms('point'); f.voice('hey'); f.face('rage', 0.12); f.shake(4, 0.5); for (let i = 0; i < 3; i++) E.at(0.5 + i * 0.25, () => { f.imp_({ k: 'hop', amp: 10, dur: 0.18 }); E.sfx('tick', { at: f }); });
    tusk.look(f); tusk.face('plead', 0.3); E.wait(1.3);
    tell(tusk, 0.7, 1); f.face('oh', 0.15); f.arms('down', 0.2); E.cam.to({ x: 1130, y: 520, zoom: 1.6 }, 0.6); E.wait(0.7);
    blast(tusk, { after: 'plead' }); E.fx('lines', [1060, 620], { dir: -1, len: 500, h: 220 }); E.sfx('whoosh');
    f.face('shock', 0.04); f.tw({ lean: -0.35 }, 0.1, 'out'); E.at(0.5, () => f.tw({ lean: 0 }, 0.4, 'elastic'));
    E.wait(0.9); f.face('deadpan', 0.12); f.tw({ turn: 0 }, 0.12); E.cam.punch(f, 2.1); E.wait(1.0);
    f.tw({ turn: 0.55 }, 0.1); E.cam.to({ x: 1140, y: 560, zoom: 1.3 }, 0.4); E.music('sad');
    tusk.cry(2.4); E.at(0.7, () => blast(tusk, { k: 0.45, h: 80, after: 'cry' })); E.at(1.6, () => blast(tusk, { k: 0.45, h: 80, after: 'cry' }));
    E.wait(0.5); f.face('sad', 0.4); E.wait(0.7); f.voice('aww'); E.wait(1.3);
    tusk.face('sad', 0.3); f.walkTo(1010, 0.5); E.wait(0.5); f.layer(5); f.tw({ armR: 130 }, 0.15); for (let i = 0; i < 3; i++) E.at(0.2 + i * 0.25, () => { f.osc('armR', 12, 4, 0.25); E.sfx('pat', { at: f }); });
    E.wait(1.0); f.arms('down'); f.face('sleepy', 0.3); f.voice('yawn'); E.wait(0.9);
    E.cutaway('dream', { color: '#9e8cff' }, () => { // all he wants is to sleep
      pin(E.prop('bed', 960, 900, { size: 1.6 })); const d = E.add('flip', 1150, 615, { face: 'asleep', size: 1.6 }); d.set({ rot: -90 }); d.layer(150); const b = E.prop('blanket', 1170, 790, { color: '#7a6bd8', size: 1.6 }); b.set({ sx: 0.8 }); b.layer(300); pin(d, b);
      d.fx('zzz', { anchor: 'head', dur: 2.2, dx: 40 }); d.fx('hearts', { anchor: 'head', n: 3, dur: 2 }); E.sfx('harp', { gain: 0.5 }); E.sfx('voice:flip:snore', { gain: 0.4, dt: 0.6 }); E.cam.cut({ x: 960, y: 600, zoom: 1.0 }); E.cam.to({ zoom: 1.1 }, 2.2); E.wait(2.2);
    });
    blast(tusk, { k: 0.8, after: 'sad' }); f.take('shock', { mark: false }); E.wait(1.0);
    f.arms('down'); f.face('think', 0.2); f.tw({ turn: 0.2 }, 0.2); E.sfx('tick'); E.wait(0.4); E.sfx('tick'); E.wait(0.5);
    f.tw({ turn: 0.55 }, 0.1); f.emote('idea'); f.face('happy'); f.hop(1, 40); E.music('scheme'); E.cam.to({ x: 1100, y: 440, zoom: 1.45 }, 0.3); E.wait(0.9);
    f.think((c, t) => { c.save(); c.translate(-55, 2); c.scale(0.4, 0.4); drawMask(c); c.restore(); K.line(c, [[0, 0], [22, 0]], INK, 6); const j = Math.abs(Math.sin(t * 7)) * 18; icon(c, 'tusk', 'shock', 110, 60, -j); K.text(c, '!', 98, -50, 46, '#ff4a4a', INK, 10); }, 1.9, { s: 1.25 });
    E.wait(0.6); f.snicker(1.1); E.wait(1.3);

    // =============== CURE 1: the monster ===============
    E.mark('cure1'); f.layer(0);
    f.face('determined'); f.zipTo(170).w(0.05); f.hide(); E.cam.wide(0.4);
    tusk.face('sad'); tusk.turn('right'); E.wait(0.5);
    E.cam.cut({ x: 330, y: 620, zoom: 1.5 }); E.music(null);
    for (let i = 0; i < 6; i++) E.at(i * 0.22, () => { E.sfx(['pat', 'clang', 'boing', 'pop', 'squeak', 'pat'][i], { gain: 0.5, at: 180 }); E.fx('snow', [180, 760], { n: 4 }); });
    E.wait(1.5);
    const mask = E.prop('monster', 0, 0); mask.attach(f, 'face', { dx: 6, dy: 6 }); mask.layer(3);
    f.show(); f.set({ x: 180 }); f.turn('right'); f.squash(-0.2, 0.3); E.sfx('tada', { gain: 0.4 }); f.arms('up', 0.15); E.wait(0.9);
    f.arms('down'); E.music('sneak'); E.cam.to({ x: 760, y: 600, zoom: 1.05 }, 1.2); f.layer(-200);
    f.sneakTo(700, 1.6).w();
    // red light
    E.music(null); tell(tusk, 0.6); f.arms([80, 140], 0.1); f.set({ armL: 80 }); f.tw({ lean: 0.15 }, 0.1); E.sfx('blink'); E.wait(0.6);
    blast(tusk, { k: 0.7 }); f.jitter(5, 0.5); E.wait(0.9);
    f.tw({ lean: 0 }, 0.1); E.music('sneak'); f.sneakTo(860, 1.2).w();
    E.music(null); E.cam.to({ x: 1140, y: 560, zoom: 1.35 }, 0.4); f.layer(0);
    f.squash(0.25, 0.4); f.arms([150, 150], 0.25, 'antic'); E.sfx('windup'); E.wait(0.45);
    f.jumpTo(910, GY, 110, 0.3); E.at(0.15, () => { f.voice('yell', { pitch: 1.25, dur: 0.7 }); E.sfx('horn', { gain: 0.6 }); f.osc('armL', 20, 8, 0.8); f.osc('armR', 20, 8, 0.8, { ph: 2 }); f.jitter(6, 0.8); }); E.mark('boo');
    E.wait(0.5); E.cam.punch(f, 2.0); E.wait(0.7);
    E.cam.to({ x: 1160, y: 560, zoom: 1.4 }, 0.2);
    tusk.tw({ turn: 0.3 }, 0.6, 'io'); E.wait(0.8); tusk.turn('left'); tusk.set({ turn: 0.55 }); tusk.look(f); tusk.face('deadpan', 0.1); E.wait(0.7); tusk.sfx('blink'); E.wait(0.8);
    f.voice('yell', { pitch: 1.35, dur: 0.4 }); f.arms('out'); f.squash(-0.2, 0.3); E.wait(0.6); f.arms([170, 60], 0.12); f.imp_({ k: 'hop', amp: 30, dur: 0.25 }); E.sfx('squeak'); E.wait(0.6);
    tusk.face('deadpan', 0.1, 'back', { lx: 0 }); tusk.tw({ turn: 0 }, 0.1); E.cam.punch(tusk, 2.0); E.music('sad', { vol: 0.5 }); E.wait(1.1); E.music(null);
    tusk.tw({ turn: 0.55 }, 0.1); E.cam.to({ x: 1160, y: 560, zoom: 1.4 }, 0.15); f.arms('down', 0.4); f.face('gulp'); E.wait(0.5);
    tell(tusk, 0.8, 1.2); E.wait(0.4); f.fx('sweat', { anchor: 'head' }); E.wait(0.4);
    blast(tusk, { k: 1.3, after: 'oh', text: [1180, 360] }); E.cam.wide(0.15); E.fx('lines', [900, 650], { dir: -1, len: 900, h: 300 }); E.sfx('whoosh');
    mask.detach(); mask.arcTo(1720, GY - 175, 460, 0.9, { spin: 540, land: false }); E.at(0.9, () => { mask.set({ spin: 0 }); E.sfx('pop'); E.fx('snow', [1720, GY - 100], { n: 6 }); });
    f.face('scared', 0.04); f.voice('wah'); f.launch(-1500, { y: 200, dur: 0.55, poof: false, sfx: 'zip' });
    E.wait(1.2); tusk.face('oh'); tusk.look(-1, -0.5); E.wait(0.8); tusk.face('sad', 0.3); E.wait(0.4);
    E.cam.to({ x: 900, y: 580, zoom: 1.3 }, 0.4); f.dropIn(860, GY, { sfx: 'thud' }); E.wait(0.95);
    f.face('dizzy'); f.fx('stars', { anchor: 'head', dur: 1.3 }); E.sfx('fail', { gain: 0.6 }); E.wait(1.5);
    f.shakeHead(3); f.face('angry', 0.3); E.wait(0.8);

    // =============== CURE 2: water ===============
    E.mark('cure2'); E.music('scheme'); E.cam.to({ x: 960, y: 450, zoom: 1.3 }, 0.3);
    f.think((c, t) => { c.save(); c.translate(-46, 40); c.rotate(-0.7 + Math.sin(t * 3) * 0.1); c.scale(0.5, 0.5); drawPail(c, 1, t); c.restore(); for (let i = 0; i < 3; i++) K.ell(c, -10 + i * 8, -10 + ((t * 80 + i * 20) % 50), 6, 9, '#4fb6f0', INK, 3); icon(c, 'tusk', 'happy', 110, 54, 0, { mo: 0.9 }); }, 1.9, { s: 1.25 });
    E.wait(1.9); f.face('determined'); f.nod(); E.wait(0.5);
    E.music('stroll'); E.cam.wide(0.5); f.runTo(560, 0.5).w(); f.hold(pail, 'R', { arm: 40 }); E.sfx('pop'); E.wait(0.2);
    f.runTo(700, 0.3).w(); f.tw({ lean: 0.4 }, 0.15); f.tw({ armR: 20 }, 0.1); E.wait(0.15);
    E.fx('splash', [790, 935], { s: 1.0 }); E.sfx('splash'); pail.tw({ water: 1 }, 0.2); E.wait(0.4); f.tw({ lean: 0 }, 0.2, 'back'); f.tw({ armR: 60 }, 0.2); E.wait(0.3);
    f.face('happy'); f.runTo(960, 0.6); pail.osc('rot', 14, 4, 1.0); for (let i = 0; i < 3; i++) E.sfx('drip', { dt: 0.2 + i * 0.25 }); E.cam.to({ x: 1160, y: 580, zoom: 1.4 }, 0.6); E.wait(1.1);
    f.tw({ armR: 150 }, 0.2, 'back'); f.face('grin'); E.wait(0.6); tusk.face('oh'); tusk.look(f); E.wait(0.4);
    pail.detach(); tusk.hold(pail, 'R', { arm: 70 }); pail.layer(4); f.arms('down'); E.sfx('pop'); tusk.face('smile'); E.wait(0.6);
    // glug glug glug
    E.cam.on(tusk, 1.6, 0.4, { dy: 40 }); tusk.tw({ armR: 150 }, 0.4, 'io'); pail.tw({ rot: 110 }, 0.4); tusk.face('happy', 0.2, 'out', { mo: 0.9, eo: 0.1 }); E.wait(0.4);
    for (let i = 0; i < 6; i++) E.at(i * 0.28, () => { E.sfx('gulp', { pitch: 0.7 + (i % 2) * 0.1 }); tusk.imp_({ k: 'sq', amp: -0.06, dur: 0.25, f: 2 }); }); tusk.tw({ sx: 1.14, sy: 1.04 }, 1.7, 'io'); pail.tw({ water: 0 }, 1.7);
    f.arms('beg'); f.face('plead'); E.wait(1.8);
    tusk.tw({ armR: 12 }, 0.3); pail.tw({ rot: 0 }, 0.3); tusk.face('happy', 0.2); tusk.voice('phew'); E.wait(0.5); pail.detach(); pail.arcTo(560, GY, 330, 0.7, { spin: 400, sfx: 'clang' }); pail.layer(0);
    E.cam.to({ x: 1150, y: 560, zoom: 1.35 }, 0.4); E.music(null); E.wait(0.9);
    E.sfx('tick'); E.wait(0.45); E.sfx('tick'); E.wait(0.45); E.sfx('tick'); E.wait(0.45);
    f.face('star', 0.12, 'big'); f.cheer(1.6); E.music('heroic'); tusk.face('smile'); E.wait(0.5);
    E.music(null); tell(tusk, 0.6, 1.3); E.wait(0.15); f.face('oh', 0.08); E.wait(0.45); // mid-cheer freeze
    E.mark('spout');
    blast(tusk, { k: 1, after: 'oh', ground: true }); E.cam.to({ x: 1080, y: 420, zoom: 1.0 }, 0.3); tusk.tw({ sx: 1, sy: 1 }, 0.8);
    const sp0 = E.t; E.sfx('splash'); E.sfx('whistleUp', { gain: 0.5 }); E.sfx('wind', { dur: 1.3 });
    E.custom((c, t, S) => { // whale spout: from the top of Tusk's head, up and over onto Flip
      const p = (t - sp0) / 1.6, A = S.anchor(tusk, 'top'), B = S.anchor(f, 'top'); if (p < 0 || p > 1) return;
      const grow = clamp(p / 0.35), fade = clamp((1 - p) / 0.3), cx = (A[0] + B[0]) / 2 + 60, cy = Math.min(A[1], B[1]) - 520, n = 40, pts = [];
      for (let i = 0; i <= n * grow; i++) { const u = i / n, x = (1 - u) * (1 - u) * A[0] + 2 * u * (1 - u) * cx + u * u * B[0], y = (1 - u) * (1 - u) * (A[1] + 10) + 2 * u * (1 - u) * cy + u * u * (B[1] - 20); pts.push([x + Math.sin(t * 30 + i) * 3, y]); }
      if (pts.length < 2) return; const wd = 60 * fade + 4;
      c.lineCap = 'round'; c.lineJoin = 'round'; for (const [col, w] of [[INK, wd + 10], ['#4fb6f0', wd], ['#bfeaff', wd * 0.35]]) { c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.strokeStyle = col; c.lineWidth = w; c.stroke(); }
      for (let i = 0; i < 10; i++) { const u = ((t * 1.7 + i / 10) % 1) * grow, x = (1 - u) * (1 - u) * A[0] + 2 * u * (1 - u) * cx + u * u * B[0], y = (1 - u) * (1 - u) * A[1] + 2 * u * (1 - u) * cy + u * u * B[1]; K.ell(c, x + Math.sin(i * 3) * 40, y + Math.cos(i * 5) * 30, 9, 12, '#bfeaff', INK, 3); }
    }, { z: 5000, dur: 1.7 });
    E.at(0.55, () => { for (let i = 0; i < 4; i++) E.at(i * 0.25, () => { E.fx('splash', f, { anchor: 'top', s: 1.3 }); E.sfx('splash', { gain: 0.6 }); }); f.squash(0.3, 1.0); f.face('ouch', 0.05); f.arms('cover', 0.1); });
    E.wait(1.7); E.cam.to({ x: 1100, y: 580, zoom: 1.45 }, 0.3);
    f.arms('down', 0.2); f.face('deadpan', 0.1); f.fx('tears', { anchor: 'face', dur: 0.1 }); E.sfx('drip'); E.sfx('drip', { dt: 0.4 }); E.wait(0.8);
    f.shiver(0.7); f.voice('brr'); E.wait(0.7); f.freeze(); f.face('shock', 0.05); E.mark('frozen'); E.wait(0.8);
    tusk.face('grin'); tusk.fx('sweat', { anchor: 'head' }); E.cam.to({ x: 1120, y: 560, zoom: 1.3 }, 0.3); E.wait(0.8);
    tusk.tw({ armR: 80 }, 0.15); for (let i = 0; i < 2; i++) E.at(0.2 + i * 0.25, () => { E.sfx('clang', { gain: 0.3, pitch: 2 }); f.imp_({ k: 'sq', amp: 0.05, dur: 0.2, f: 2 }); }); E.wait(0.8); tusk.arms('down');
    hic(tusk, { tell: 0.45, k: 0.7, after: 'oh' }); E.at(0.1, () => { f.moveTo(840, null, 0.9, 'out'); E.sfx('skid'); E.cam.to({ x: 900, y: 600, zoom: 1.3 }, 0.6); });
    E.wait(1.0); f.osc('rot', 7, 2.5, 1.2); E.sfx('creak'); tusk.face('scared', 0.1); E.wait(1.0);
    hic(tusk, { tell: 0.4, k: 1, after: 'oh' }); E.at(0.42, () => { f.thaw(); f.face('shock', 0.05); f.imp_({ k: 'hop', amp: 90, dur: 0.4 }); f.tw({ x: 1000 }, 0.4); f.set({ rot: 0 }); });
    E.wait(1.0); f.face('angry', 0.15); f.fx('anger', { anchor: 'head', dur: 1 }); E.sfx('steam'); E.wait(0.9);

    // =============== CURE 3: hold your breath ===============
    E.mark('cure3'); E.music('scheme'); E.cam.to({ x: 1080, y: 440, zoom: 1.45 }, 0.3);
    const pegIcon = (c, t) => { icon(c, 'tusk', 'oh', 135, 0, 10, { mo: 0, mw: 0.3, es: 1.3 }); c.save(); c.translate(2, -16); c.rotate(1.75); c.scale(0.6, 0.6); drawPeg(c); c.restore(); };
    f.think(pegIcon, 1.8, { s: 1.25 }); E.wait(1.9);
    const peg = E.prop('peg', 0, 0); f.hold(peg, 'R', { arm: 150 }); peg.pop(1, 0.2); f.face('scheme'); f.snicker(0.8); E.wait(0.9);
    E.cam.to({ x: 1170, y: 560, zoom: 1.45 }, 0.4); f.face('determined'); f.walkTo(1110, 0.5); E.wait(0.6); f.turn('right'); f.layer(4); E.music(null);
    tusk.look(f); tusk.face('sus'); E.wait(0.4);
    f.squash(0.3, 0.3); E.wait(0.18); f.imp_({ k: 'hop', amp: 150, dur: 0.5 }); E.sfx('jump'); f.arms([12, 160], 0.15);
    E.wait(0.22); peg.detach(); peg.attach(tusk, 'face', { dx: 3, dy: 14 }); peg.set({ rot: 100 }); peg.layer(6); E.sfx('snap'); E.sfx('honk', { gain: 0.5, dt: 0.05 }); tusk.squash(-0.1, 0.3); E.mark('peg');
    tusk.face('shock', 0.06, 'big', { mo: 0, mw: 0.3, ly: -0.7, lx: 0 }); E.wait(0.4); f.arms('down', 0.2); f.jumpTo(970, GY, 90, 0.35); E.wait(0.6); f.turn('right');
    f.face('smug'); f.tw({ turn: 0 }, 0.1); f.tw({ armR: 140 }, 0.15); E.sfx('ting'); E.cam.to({ x: 1200, y: 540, zoom: 1.5 }, 0.3); E.wait(0.8); f.tw({ turn: 0.55 }, 0.1); f.arms('down');
    // the hiccups are trapped inside... and he swells
    let sx = 1, sy = 1;
    for (let i = 0; i < 3; i++) {
      tell(tusk, 0.5, 1 + i * 0.3); E.wait(0.5);
      sx += 0.2; sy += 0.09; tusk.tw({ sx, sy, red: 0.12 + i * 0.1 }, 0.4, 'elastic'); tusk.imp_({ k: 'hop', amp: 30, dur: 0.25 }); E.sfx('voice:tusk:hic', { pitch: 0.6, gain: 0.45 }); E.sfx('inflate', { gain: 0.6 }); E.sfx('stretch', { gain: 0.4 });
      tusk.face('oh', 0.1, 'out', { mo: 0, mw: 0.25, es: 1.2 + i * 0.1, eo: 1.2, by: 0.8 }); puffs.push({ t0: E.t, t1: E.t + 0.1, t2: E.t + 0.5, t3: E.t + 0.8, amp: 0.6 + i * 0.2 });
      if (i === 0) { f.face('happy'); f.nod(); } if (i === 1) { f.face('oh'); f.look(tusk); } if (i === 2) { f.face('gulp'); f.tw({ x: 930 }, 0.3); }
      E.wait(0.9);
    }
    // poke the balloon
    f.face('scheme'); f.walkTo(1030, 0.4); E.wait(0.45); f.tw({ armR: 95 }, 0.1, 'snap'); E.wait(0.1);
    E.sfx('boing'); E.sfx('wobble', { gain: 0.6 }); tusk.osc('sx', 0.12, 4, 1.0); tusk.osc('sy', -0.06, 4, 1.0); tusk.tw({ x: 1350 }, 0.3, 'out'); f.arms('down', 0.2); E.wait(0.5); f.snicker(0.7); E.wait(0.8); tusk.tw({ x: 1320 }, 0.5, 'io'); f.walkTo(960, 0.4); E.wait(0.5); f.turn('right');
    E.cam.to({ x: 1250, y: 460, zoom: 1.1 }, 0.6); E.music('love', { vol: 0.7 }); tusk.face('neutral', 0.3, 'io', { mo: 0, mw: 0.3, eo: 0.5, sm: 0.3 });
    tusk.keys('y', [[1.6, 600, 'io']]); tusk.osc('rot', 3, 0.6, 3); E.sfx('harp', { gain: 0.5 }); E.mark('liftoff');
    E.wait(0.6); f.take('shock', { mark: false }); E.wait(0.8);
    f.face('determined'); f.arms('up', 0.15); f.jumpTo(1320, 864, 90, 0.3); E.wait(0.45); f.attach(tusk, 'feet', { dx: 0, dy: 208, scale: false }); f.layer(-5); E.sfx('pat');
    f.face('scared', 0.1); E.cam.follow(tusk, { zoom: 0.9, dy: -40 }); tusk.keys('y', [[2.0, 200, 'in']]); E.wait(1.0); E.cam.unfollow(); E.wait(1.0);

    // =============== UP UP AND AWAY ===============
    E.mark('sky');
    E.defPlace('highsky', { noShadow: true, sky: E.places.sky.sky, layers: [
      { d: 0.15, draw(c, o) { const P = T.PAL.night; c.fillStyle = K.vgrad(c, 1040, 1440, P.sea); c.fillRect(-700, 1040, 3400, 500); for (let i = 0; i < 50; i++) { const x = -640 + T.hash(i + 300) * 3200, y = 1060 + T.hash(i + 301) * 300; K.line(c, [[x, y], [x + 30 + T.hash(i) * 40, y]], 'rgba(255,255,255,.22)', 3); } for (let i = 0; i < 4; i++) T.berg(c, -300 + i * 850, 1080, 200, 90, P, i + 5, false); const fx = 1150; K.ell(c, fx, 1100, 160, 26, P.ice, P.line, 4); c.beginPath(); c.moveTo(fx - 120, 1094); c.bezierCurveTo(fx - 120, 1040, fx - 50, 1040, fx - 50, 1094); c.closePath(); K.paint(c, P.ice, P.line, 3); } },
      ...E.places.sky.layers] });
    E.scene('highsky', { time: 'night', tr: 'fade' }); E.scroll(70, 0.1);
    const tk2 = E.add('tusk', 960, 800, { dir: 1, face: 'neutral' }); cheeks(tk2, 600.4);
    tk2.set({ sx: 1.6, sy: 1.27, red: 0.32 }); tk2.face('neutral', 0, 'lin', { mo: 0, mw: 0.3, eo: 0.6, sm: 0.3 });
    const f2 = E.add('flip', 960, 900, { face: 'scared' }); f2.attach(tk2, 'feet', { dx: 0, dy: 208, scale: false }); f2.layer(-5); f2.arms('up', 0); pin(tk2);
    const peg2 = E.prop('peg', 0, 0); peg2.attach(tk2, 'face', { dx: 3, dy: 14 }); peg2.set({ rot: 100 }); peg2.layer(6);
    tk2.osc('y', 14, 0.35, 30); tk2.osc('rot', 3, 0.25, 30);
    E.music('lullaby', { vol: 0.8 }); E.cam.cut({ x: 960, y: 690, zoom: 0.85 });
    E.wait(1.2); f2.look(0, 1); f2.face('gulp'); E.cam.on(f2, 1.7); E.wait(0.4); f2.jitter(5, 1.0); f2.voice('whimper'); E.wait(1.2);
    E.cam.to({ x: 960, y: 660, zoom: 0.85 }, 1.5); f2.look(0.4, -1); f2.face('oh', 0.3); E.wait(1.0); f2.face('star', 0.2); f2.sfx('sparkle'); E.wait(1.2);
    E.overlay((c, t, tau) => { const p = clamp(tau / 0.9); if (p >= 1) return; const x = 1700 - p * 900, y = 120 + p * 220; c.globalAlpha = 1 - p; K.line(c, [[x, y], [x + 220, y - 54]], 'rgba(255,255,255,.6)', 6); K.twinkle(c, x, y, 26, '#fff', tau * 4); c.globalAlpha = 1; }, { dur: 1 }); E.sfx('magic', { gain: 0.5 });
    E.wait(0.8); E.cam.on(tk2, 1.4, 0.8); tk2.face('smile', 0.4, 'io', { mo: 0, mw: 0.3, eo: 0.8 }); tk2.look(0, 1); E.wait(1.0);
    E.cam.to({ x: 960, y: 740, zoom: 1.05 }, 0.6); f2.face('happy'); f2.look(0, -1); f2.voice('sigh'); E.wait(1.4);
    // a night gull drifts by and cannot believe its eyes
    const gl = E.add('gull', 2300, 700, { dir: -1, face: 'sleepy', size: 1.6 }); gl.set({ gait: 0.5 }); pin(gl); E.cam.to({ x: 1180, y: 640, zoom: 1.05 }, 0.8);
    gl.moveTo(1440, 660, 1.6, 'out'); gl.osc('y', 10, 1.5, 6); E.wait(1.7);
    gl.look(tk2); gl.doubleTake(); E.wait(1.2); f2.tw({ armR: 12 }, 0.15); f2.wave(0.8); f2.face('grin'); E.wait(0.9);
    gl.face('scared'); gl.voice('squawk'); gl.turn('right'); gl.set({ gait: 1 }); gl.moveTo(2500, 380, 0.7, 'in'); E.sfx('whoosh'); f2.arms('up', 0.2); f2.face('happy'); E.wait(0.9);
    E.cam.to({ x: 960, y: 700, zoom: 1.0 }, 0.5); E.wait(0.5);
    // ...and here it comes
    E.music(null); E.mark('bigtell');
    tell(tk2, 2.6, 1.6); tk2.tw({ sx: 1.75, sy: 1.36, red: 0.5 }, 2.6, 'in'); E.sfx('inflate', { gain: 0.5 }); E.sfx('inflate', { gain: 0.6, dt: 0.8, pitch: 1.2 }); E.sfx('heartbeat', { dt: 1.4 }); E.sfx('heartbeat', { dt: 2.0 });
    E.wait(0.5); f2.face('oh', 0.1); f2.look(0, -1); E.cam.on(tk2, 1.6, 0.3); E.wait(0.7);
    E.cam.on(f2, 1.8); f2.face('scared', 0.1); f2.shakeHead(4); f2.voice('no'); E.wait(0.8);
    f2.face('deadpan', 0.1); f2.tw({ turn: 0 }, 0.1); E.wait(0.6);
    // BIG HIC
    f2.tw({ turn: 0.55 }, 0.05); E.cam.wide(0); E.cam.cut({ x: 960, y: 640, zoom: 0.8 }); E.mark('bighic');
    blast(tk2, { k: 1.8, ground: false, after: 'shock', text: true }); E.fx('flash', null, { a: 0.6 }); E.sfx('crash', { gain: 0.5 });
    peg2.detach(); peg2.layer(50); peg2.moveTo(1500, -400, 0.5, 'out'); peg2.spinBy(3, 0.5, 'lin'); E.sfx('zip'); E.sfx('ting', { dt: 0.5 });
    f2.face('shock', 0.05); f2.voice('scream', { dur: 2.4 });
    const pts = [[960, 800], [1450, 330], [1700, 620], [1300, 880], [700, 760], [420, 420], [800, 200], [1300, 300], [1550, 680], [1100, 900], [900, 1700]];
    const N = 70, dur = 3.0, cr = (a, b, c2, d, u) => 0.5 * (2 * b + (-a + c2) * u + (2 * a - 5 * b + 4 * c2 - d) * u * u + (-a + 3 * b - 3 * c2 + d) * u * u * u);
    const pathAt = (q) => { const s = q * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(s)), u = s - i, g = (j) => pts[Math.max(0, Math.min(pts.length - 1, j))]; return [cr(g(i - 1)[0], g(i)[0], g(i + 1)[0], g(i + 2)[0], u), cr(g(i - 1)[1], g(i)[1], g(i + 1)[1], g(i + 2)[1], u)]; };
    E.at(0.25, () => {
      E.music('chase'); E.sfx('pfft'); E.sfx('pfft', { dt: 0.8, pitch: 1.1 }); E.sfx('pfft', { dt: 1.6, pitch: 0.9 }); E.sfx('pfft', { dt: 2.3, pitch: 1.2 });
      tk2.face('scared', 0.1); tk2.tw({ sx: 1, sy: 1, red: 0 }, dur, 'in'); tk2.spinBy(-5, dur, 'in');
      for (let i = 1; i <= N; i++) { const [x, y] = pathAt(i / N); E.at(((i - 1) / N) * dur, () => tk2.tw({ x, y }, dur / N, 'lin')); if (i % 3 === 0 && i < N - 6) { const [px, py] = pathAt((i - 2) / N); E.at(((i - 1) / N) * dur, () => E.fx('poof', [px, py - 200], { s: 0.55 })); } }
      E.cam.to({ x: 960, y: 600, zoom: 0.7 }, 0.6);
    });
    E.wait(0.25 + dur - 0.4); E.sfx('fall'); E.wait(0.6);

    // =============== CRASH LANDING ===============
    E.mark('crash'); E.scene('igloo', { time: 'night', iglooX: 330 }); E.music(null);
    const tk3 = E.add('tusk', 1150, GY + 30, { dir: -1, face: 'dizzy' }); cheeks(tk3);
    const f3 = E.add('flip', 1150, 400, { face: 'dizzy' }); f3.hide();
    pin(E.prop('hole', 790, 940)); const pail3 = E.prop('pail', 560, 880); pail3.set({ rot: 80 }); const mask3 = E.prop('monster', 1760, 760); pin(tk3, f3, pail3, mask3);
    E.cam.cut({ x: 1100, y: 540, zoom: 1.0 }); tk3.hide();
    E.wait(0.35);
    tk3.dropIn(1150, GY + 30, { lead: 0.1, sfx: 'crash' }); E.wait(0.48);
    const crater = E.prop('crater', 1150, GY + 20), rim = E.prop('rim', 1150, GY + 80); crater.pop(1, 0.15); rim.pop(1, 0.15); pin(crater, rim);
    E.sfx('boom', { gain: 0.7 }); E.cam.shake(40, 0.7); E.fx('poof', [1150, 760], { s: 3.2 }); E.fx('snow', [1150, 820], { n: 20, s: 1.6 }); E.fx('ring', [1150, GY + 20], { flat: true, s: 2.4 });
    tk3.fx('stars', { anchor: 'head', dur: 2.6 }); E.sfx('tweet', { gain: 0.5, dt: 0.3 }); tk3.osc('rot', 4, 1.2, 2.6);
    E.wait(0.9);
    f3.dropIn(1150, 372, { lead: 0.2, sfx: 'bonk', dur: 0.32 }); E.at(0.52, () => { tk3.squash(0.3, 0.4); f3.face('dizzy'); }); E.wait(0.6);
    f3.fx('stars', { anchor: 'head', dur: 1.8 }); E.cam.to({ x: 1150, y: 470, zoom: 1.25 }, 0.5); E.wait(1.6);
    f3.arcTo(760, GY, 140, 0.6, { spin: -360, sfx: 'pat' }); E.at(0.55, () => f3.set({ spin: 0 })); E.wait(0.9);
    tk3.shakeHead(3); tk3.face('neutral', 0.3); f3.shakeHead(3); f3.face('neutral', 0.3); E.cam.to({ x: 1040, y: 600, zoom: 1.35 }, 0.6); E.wait(1.0);

    // =============== ENDING: cured? ===============
    E.mark('silence'); E.sfx('wind', { dur: 4 }); E.fx('snowfall', null, { dur: 7, n: 30 });
    f3.look(tk3); f3.face('oh'); tk3.look(f3); tk3.face('oh'); E.wait(0.8);
    E.cam.on(tk3, 2.0, 0.6); E.sfx('tick'); E.wait(0.5); E.sfx('tick'); E.wait(0.5); tk3.look(0, -0.5); E.sfx('tick'); E.wait(0.5);
    tell(tk3, 0.7, 1); E.cam.cut({ x: 1020, y: 600, zoom: 1.5 }); f3.arms('cover', 0.1); f3.face('scared', 0.1); f3.jitter(5, 1.2); E.wait(0.7);
    tk3.face('neutral', 0.2); E.wait(0.4); tk3.sfx('blink'); E.wait(0.5); tk3.look(0, 0); E.wait(0.4);
    f3.arms('down', 0.2); f3.face('oh', 0.2); f3.look(tk3); E.wait(0.7);
    tk3.face('happy', 0.2); E.wait(0.4); E.mark('cured');
    E.music('theme'); tk3.laugh(1.2); f3.cheer(1.4); E.fx('confetti', [1040, 700], { n: 50 }); E.sfx('tada', { gain: 0.6 }); E.cam.to({ x: 1040, y: 560, zoom: 1.2 }, 0.5); E.wait(1.5);
    tk3.arms('out', 0.2); f3.layer(40); f3.jumpTo(1000, 830, 200, 0.4); E.wait(0.55);
    f3.attach(tk3, 'center', { dx: 150, dy: 150, scale: false }); f3.layer(40); f3.turn('right'); f3.arms('hug', 0.15); tk3.arms([12, 50], 0.2); tk3.face('love', 0.15); f3.face('joy', 0.15); E.sfx('kiss'); tk3.fx('hearts', { anchor: 'head', n: 5 }); tk3.voice('aww');
    tk3.osc('rot', 5, 0.8, 2); E.cam.to({ x: 1090, y: 560, zoom: 1.4 }, 0.6); E.wait(2.0);
    // ...hic
    E.music(null); E.sfx('voice:flip:hic', { pitch: 1.35, gain: 1.0 }); f3.imp_({ k: 'hop', amp: 40, dur: 0.22 }); E.sfx('scratch', { gain: 0.5 }); E.mark('flipHic');
    f3.face('oh', 0.06); tk3.face('oh', 0.06); E.wait(1.1);
    tk3.look(f3); tk3.face('sus', 0.2); E.wait(0.7);
    E.sfx('voice:flip:hic', { pitch: 1.45, gain: 1.0 }); f3.imp_({ k: 'hop', amp: 40, dur: 0.22 }); f3.face('shock', 0.05, 'big', { mo: 0.3 }); E.fx('text', f3, { anchor: 'top', dy: -30, text: 'hic!', s: 0.45, col: '#bfeaff' }); E.wait(0.7);
    f3.face('deadpan', 0.1); f3.tw({ turn: 0 }, 0.1); E.cam.punch(f3, 2.2); E.wait(1.3);
    // Tusk has an idea
    E.cam.to({ x: 1100, y: 470, zoom: 1.3 }, 0.4); f3.detach(); f3.layer(0); f3.keys('y', [[0.3, GY, 'in']]); f3.tw({ x: 780 }, 0.3); E.at(0.3, () => { f3.squash(0.3, 0.4); E.sfx('pat'); }); tk3.arms('down', 0.3); E.wait(0.7);
    tk3.tw({ turn: 0 }, 0.6); tk3.face('scheme', 0.6); E.wait(0.7);
    const peg3 = E.prop('peg', 1300, -300, { size: 1.5 }); pin(peg3); peg3.set({ spin: 400 }); E.sfx('fall', { gain: 0.6 }); tk3.tw({ armR: 150 }, 0.3);
    peg3.moveTo(null, 420, 0.6, 'in'); peg3.tw({ spin: 0 }, 0.6); E.wait(0.6); peg3.attach(tk3, 'handR', { dy: 10 }); peg3.layer(5); E.sfx('ting'); E.sfx('pop'); peg3.fx('sparkle', { n: 5, r: 90 }); E.cam.punch(tk3, 1.9);
    tk3.snicker(1.2); E.wait(0.5); E.cam.to({ x: 1000, y: 540, zoom: 1.3 }, 0.3); f3.look(tk3); f3.face('gulp', 0.15); E.wait(0.8);
    E.sfx('voice:flip:hic', { pitch: 1.4, gain: 1.0 }); f3.imp_({ k: 'hop', amp: 50, dur: 0.24 }); f3.face('shock', 0.05, 'big', { mo: 0.3 }); E.at(0.24, () => { E.fx('crack', [780, GY + 6], { len: 110 }); E.sfx('crack', { gain: 0.5, pitch: 1.5 }); E.cam.shake(5, 0.2); });
    E.wait(0.6); f3.look(0, 1); f3.face('oh', 0.15); tk3.look(0, 1); E.wait(0.8); f3.face('deadpan', 0.1); f3.look(0, 0); f3.tw({ turn: 0 }, 0.1); E.wait(1.0);
    E.end(f3, { r: 220 });
  },
};
