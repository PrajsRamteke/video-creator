// Twig & Boulder, episode 7: The Big Hiccups
module.exports = {
  title: 'The Big Hiccups',
  description: 'Boulder the capybara has the hiccups, and he is so big that every HIC shakes the whole riverbank! Twig the chameleon tries a drink of water, a big scare, holding his breath and turning him upside down... but nothing ever bothers Boulder.',
  tags: 'twig and boulder, funny cartoon, cartoon for kids, no dialogue cartoon, chameleon cartoon, capybara, hiccups, hiccup cure, slapstick, funny animation, kids cartoon, silent cartoon, tiny wiggle tv',
  thumb: { t: 124.0, text: 'BIG|HICCUPS!', pos: 'left', zoom: 1.2, x: 975, y: 500 },
  build(E, T) {
    const GY = T.GY, K = T.K, { skin, tongue, stack } = T, TAU = Math.PI * 2;
    const BX = 1480, TX = 900, FX = 1170, NX = 1095; // Boulder, the pebble tower, the middle of the lever

    // ---------------- props that only this episode needs ----------------
    E.defProp('pebble', { w: 64, h: 36, anchors: () => ({ top: [0, -32] }), draw(c, P) {
      K.blob(c, (q) => { q.beginPath(); q.ellipse(0, -17, 32, 17, 0, 0, TAU); }, P.opts.color || '#aeb9cc', { sh: [-6, -5], lw: 5 }); K.ell(c, -10, -24, 10, 4, 'rgba(255,255,255,.6)');
    } });
    E.defProp('leafcup', { w: 150, h: 62, params: { fill: 1 }, anchors: () => ({ top: [0, -50] }), draw(c, P) { // a big leaf folded into a bowl
      K.line(c, [[70, -46], [98, -60]], K.INK, 12); K.line(c, [[70, -46], [98, -60]], '#2c8c41', 6);
      K.ell(c, 0, -48, 73, 13, '#2c8c41', K.INK, 5); if (P.fill > 0.05) { K.ell(c, 0, -47, 62 * P.fill, 9 * P.fill, '#59c8ec'); K.ell(c, -16, -49, 22 * P.fill, 3, 'rgba(255,255,255,.75)'); }
      K.blob(c, (q) => { q.beginPath(); q.moveTo(-74, -48); q.bezierCurveTo(-62, 16, 62, 16, 74, -48); q.quadraticCurveTo(0, -26, -74, -48); q.closePath(); }, '#45b955', { sh: [-8, -6], dark: '#2c8c41' });
      K.line(c, [[0, -4], [0, -30]], '#2c8c41', 4); K.line(c, [[-30, -10], [-22, -30]], '#2c8c41', 3); K.line(c, [[30, -10], [22, -30]], '#2c8c41', 3);
    } });
    E.defProp('blob', { w: 110, h: 92, shadow: false, draw(c, P) { // a wobbly lump of water in the air
      K.blob(c, (q) => K.smooth(q, [[0, -92], [34, -72], [50, -40], [36, -8], [0, 0], [-36, -8], [-50, -40], [-34, -72]].map(([x, y], i) => [x + Math.sin(P.t * 9 + i) * 5, y + Math.cos(P.t * 8 + i * 2) * 4])), '#59c8ec', { sh: [-7, -6], dark: '#2a8fcf', lw: 5 }); K.ell(c, -16, -62, 11, 6, 'rgba(255,255,255,.8)');
    } });
    E.defProp('lever', { w: 620, h: 110, params: { tilt: 1 }, // a log on a stone. tilt 1 = right end on the ground
      anchors: (P) => { const a = P.tilt * 0.26, e = (x) => [x * Math.cos(a) + 30 * Math.sin(a), -70 + x * Math.sin(a) - 30 * Math.cos(a)]; return { endL: e(-262), endR: e(262), top: [0, -100], center: [0, -60] }; },
      draw(c, P) {
        K.blob(c, (q) => K.smooth(q, [[-66, 0], [-58, -40], [-18, -66], [34, -60], [64, -30], [66, 0], [0, 5]]), '#9aa3b5', { sh: [8, -6], dark: '#6b7388' }); K.ell(c, -18, -44, 16, 7, 'rgba(255,255,255,.35)');
        c.save(); c.translate(0, -70); c.rotate(P.tilt * 0.26);
        K.blob(c, (q) => { q.beginPath(); q.roundRect(-300, -32, 600, 36, 18); }, '#a8703f', { sh: [0, -10], dark: '#7a5236' });
        K.ell(c, -288, -14, 9, 14, '#e6c092', K.INK, 4); for (const x of [-200, -40, 130]) K.line(c, [[x, -22], [x + 52, -20]], '#7a5236', 3);
        K.line(c, [[70, -30], [80, -48]], K.INK, 8); K.ell(c, 92, -54, 17, 8, '#45b955', K.INK, 4, -0.5);
        c.restore();
      } });
    E.defProp('bloom', { w: 70, h: 120, shadow: false, params: { nod: 0 }, anchors: () => ({ top: [0, -112] }), draw(c, P) { // a flower on its stem; `nod` bows the head
      const col = P.opts.color || '#ff7fb5', st0 = [[0, 0], [-5, -40], [0, -76]];
      K.line(c, st0, K.INK, 12); K.line(c, st0, '#3f9a3a', 6); K.ell(c, 18, -30, 18, 8, '#58ad3a', K.INK, 4, -0.5); K.ell(c, -21, -46, 16, 7, '#58ad3a', K.INK, 4, 0.5);
      c.save(); c.translate(0, -76); c.rotate(P.nod * 1.0);
      for (let k = 0; k < 6; k++) { const r = (k / 6) * TAU; K.ell(c, Math.cos(r) * 21, -16 + Math.sin(r) * 19, 14, 12, col, K.INK, 4); } K.ell(c, 0, -16, 13, 12, '#ffd23f', K.INK, 4);
      c.restore();
    } });
    E.defProp('feather', { w: 56, h: 112, shadow: false, stretch: false, anchors: () => ({ top: [0, -104] }), draw(c) {
      K.line(c, [[0, 0], [2, -106]], K.INK, 8); K.line(c, [[0, 0], [2, -106]], '#fffdf2', 3);
      K.blob(c, (q) => { q.beginPath(); q.moveTo(2, -110); q.bezierCurveTo(36, -92, 32, -44, 4, -24); q.bezierCurveTo(-28, -44, -32, -92, 2, -110); q.closePath(); }, '#3fb4f2', { sh: [-5, -4], dark: '#2a86c0', lw: 4 });
      K.line(c, [[2, -30], [2, -100]], '#eaf8ff', 3); for (const y of [-46, -64, -82]) { K.line(c, [[2, y], [20, y - 10]], '#2a86c0', 3); K.line(c, [[2, y], [-16, y - 10]], '#2a86c0', 3); }
    } });
    E.defProp('cloudlet', { w: 120, h: 56, shadow: false, anchors: () => ({ top: [0, -46] }), draw(c) {
      const cs = [[-36, -20, 22], [0, -30, 28], [36, -20, 22], [0, -14, 30]];
      for (const [x, y, r] of cs) K.ell(c, x, y, r, r * 0.86, null, K.INK, 10); for (const [x, y, r] of cs) K.ell(c, x, y, r, r * 0.86, '#ffffff'); K.ell(c, -10, -34, 14, 6, '#eaf6ff');
    } });

    // ---------------- thought-bubble drawings ----------------
    const bHead = (c, y = 0) => { for (const s of [-1, 1]) K.ell(c, s * 44, -34 + y, 14, 13, '#a06f42', K.INK, 4); K.ell(c, 0, 10 + y, 62, 50, '#b8824e', K.INK, 5); K.rr(c, -30, 6 + y, 60, 40, 18, '#d9aa78', K.INK, 4); K.ell(c, 0, 16 + y, 13, 7, '#4a2f25'); for (const s of [-1, 1]) K.line(c, [[s * 20, -10 + y], [s * 36, -10 + y]], K.INK, 5); };
    const sick = (c, t) => { const p = (t * 1.3) % 1, up = p < 0.3 ? -Math.sin((p / 0.3) * Math.PI) * 22 : 0; bHead(c, up); if (p < 0.4) for (const s of [-1, 1]) K.line(c, [[s * 74, -30], [s * 92, -14], [s * 76, 0], [s * 94, 16]], '#ffb52e', 7); };
    const boo = (c, t) => { const w = Math.sin(t * 7) * 3; K.poly(c, [[-26, -52], [0, -86], [26, -52]], '#3f9a3a', K.INK, 5); K.ell(c, 0, 0, 66, 58, '#7bd63f', K.INK, 5); for (const s of [-1, 1]) { K.ell(c, s * 26, -18 + w, 17, 17, '#fff', K.INK, 4); K.ell(c, s * 24, -16 + w, 6, 7, K.INK); K.line(c, [[s * 46, -46 + w], [s * 10, -32 + w]], K.INK, 7); } K.ell(c, 0, 26, 30, 20 + w, '#7a1f33', K.INK, 4); K.poly(c, [[-22, 12], [-14, 24], [-6, 12], [2, 24], [10, 12], [18, 24], [24, 12]], '#fff', K.INK, 3); };
    const pinch = (c, t) => { bHead(c, 0); const s = 1 + Math.sin(t * 8) * 0.1; K.line(c, [[-96, 60], [-14, 20]], K.INK, 15); K.line(c, [[-96, 60], [-14, 20]], '#ff6f8a', 8); K.ell(c, 0, 16, 18 * s, 14 * s, '#ff6f8a', K.INK, 4); };
    const flipD = (c, t) => { c.save(); c.translate(0, 8); c.rotate(Math.min(1, (t * 0.9) % 1.7) * Math.PI); bHead(c, -8); c.restore(); };

    // =============== COLD OPEN: a very careful tower ===============
    E.scene('bank');
    E.prop('bush', 120, 905);
    const fl1 = E.prop('bloom', 585, GY + 56), fl2 = E.prop('bloom', 1296, GY + 64, { color: '#ffd23f' }), fl3 = E.prop('bloom', 372, GY + 74, { color: '#c9a4ff' }), hops = [fl1, fl2, fl3];
    const boulder = E.add('boulder', BX, undefined, { dir: -1, face: 'zen' }), st = stack(boulder);
    const orange = E.prop('orange', 0, 0), tot = E.add('tot', 0, 0, { dir: -1, face: 'asleep' });
    orange.attach(boulder, 'top', { scale: false }); orange.layer(3); tot.attach(orange, 'top', { scale: false }); tot.layer(3); st.items.push(orange, tot);
    const PS = [1.5, 1.25, 1.05, 0.9, 0.75], PC = ['#9aa3b5', '#c9b79a', '#aeb9cc', '#d5c3a4', '#8d9dbb'], peb = []; let py = GY;
    PS.forEach((s, i) => { peb.push(E.prop('pebble', TX, py, { size: s, color: PC[i] })); py -= 31 * s; });
    const pearl = E.prop('pebble', 1010, GY + 14, { size: 0.55, color: '#fffdf2' });
    const twig = E.add('twig', 755, GY, { face: 'aim' }), tg = tongue(twig);

    // ---------------- helpers ----------------
    const wide = (d = 0) => (d ? E.cam.to({ x: 960, y: 476, zoom: 0.94 }, d) : E.cam.cut({ x: 960, y: 476, zoom: 0.94 })); // the wide shot, tilted up a little so the pile stays in frame
    const toCam = (who, s) => { who.tw({ turn: 0, lx: 0, ly: 0 }, 0.1); E.wait(s); who.tw({ turn: 0.55 }, 0.1); }; // a look straight at the audience
    const strain = (d, g = 0.5) => { twig.face('strain', 0.1); twig.shake(5, d, 22); twig.tw({ armL: 40, armR: 40 }, 0.1); E.sfx('kettle', { dur: d, gain: g }); E.wait(d); twig.arms('down'); };
    const puffs = (x0, x1, n, dur) => { for (let i = 0; i < n; i++) E.at(((i + 0.6) / n) * dur, () => E.fx('dust', [x0 + ((x1 - x0) * (i + 1)) / n, GY], { s: 0.5 })); };
    const restack = (order, h = 90) => { st.items.length = 0; order.forEach((p, i) => st.add(p, { dur: 0.42 + i * 0.09, h: h + i * 30 })); }; // the pile lands in this order
    const leave = (p) => { const it = st.items.filter((q) => q !== p); p.detach(); p.layer(1300); restack(it, 30); }; // p steps off the pile, the rest settle
    const fruit = (x, out = -1) => { const f = E.prop('orange', x, -120, { size: 0.9 }); f.layer(900); f.keys('y', [[0.5, GY + 24, 'in']]); E.at(0.5, () => { E.sfx('bonk', { gain: 0.4, pitch: 1.4, at: x }); f.arcTo(x + out * 170, GY + 24, 130, 0.45, { land: false, spin: out * 200 }); }); E.at(0.95, () => f.rollTo(out < 0 ? -260 : 2200, 1.7, 'in')); };
    let rest = 'zen', hn = 0; // Boulder's resting face, hiccups so far
    // the warning: a small breath in...
    const inhale = (d = 0.5, g = 0.6) => { boulder.face(rest, 0.14, 'out', { mo: 0.6, mw: 0.42 }); boulder.tw({ sy: 1.08, sx: 0.96 }, d, 'out'); boulder.voice('gasp', { gain: g, pitch: 0.8 }); E.wait(d); };
    // ...HIC! The ground jumps: the camera shakes, Boulder hops, his pile lands in a new order, flowers hop, the river ripples, Twig goes up
    const hic = (o = {}) => {
      const k = o.k || 1, bx = boulder.v('x');
      if (o.pre !== false) inhale(o.pre || 0.5);
      boulder.tw({ sy: 1, sx: 1 }, 0.1, 'big'); boulder.voice('hic', { pitch: 0.7, gain: 1 }); E.sfx('timp', { gain: 0.6 * k }); E.sfx('boing', { pitch: 0.55, gain: 0.45 * k, at: bx });
      E.cam.shake(20 * k, 0.4); boulder.imp_({ k: 'hop', amp: 50 * k, dur: 0.36 }); boulder.squash(-0.16 * k, 0.45);
      boulder.face(rest, 0.05, 'big', { mo: 0.9, mw: 0.5 }); E.at(0.32, () => boulder.face(rest, 0.25, 'io'));
      E.at(0.36, () => { E.sfx('thump', { at: bx, gain: 0.7 }); E.fx('dust', [bx - 160, GY], { s: 1.2, dir: -1 }); E.fx('dust', [bx + 160, GY], { s: 1.2 }); });
      hops.forEach((e, i) => e.imp_({ k: 'hop', amp: (60 + 60 * T.hash(i + hn * 3)) * k, dur: 0.4 }));
      for (let i = 0; i < 3; i++) E.fx('ring', [240 + i * 540 + 220 * T.hash(hn + i * 7), 724], { flat: true, s: 0.8 });
      if (o.twig !== false) { twig.imp_({ k: 'hop', amp: (o.th || 150) * k, dur: 0.5 }); E.at(0.5, () => { twig.squash(0.22, 0.3); twig.sfx('land', { gain: 0.5 }); }); }
      if (o.pile !== false) { const it = st.items.slice(); if (it.length > 1) { it.unshift(it.pop()); restack(o.order || it); } }
      hn++;
    };

    twig.hold(peb[4], 'R', { arm: 140 }); twig.look(0.7, -0.5);
    E.music('zen', { vol: 0.6 }); E.cam.cut({ x: 780, y: 690, zoom: 1.8 }); E.wait(0.4);
    twig.tw({ armR: 109 }, 1.2, 'io'); twig.jitter(2, 1.2); E.sfx('drumroll', { dur: 1.2, gain: 0.25 }); E.wait(1.25); // the fifth pebble... gently...
    peb[4].detach(); peb[4].set({ x: TX, y: GY - 146, rot: 0 }); peb[4].layer(0); E.sfx('tick'); twig.tw({ armR: 60 }, 0.3); twig.face('gulp', 0.1);
    peb.forEach((p, i) => p.shake(1 + i * 2.2, 1.0, 2.5)); E.sfx('wobble', { gain: 0.5 }); E.wait(1.1);
    twig.face('smile'); twig.voice('phew', { gain: 0.6 }); twig.arms('down'); E.wait(0.6);
    twig.face('aim'); twig.set({ split: 1 }); twig.look(0.9, 0.6); E.wait(0.5); twig.tw({ split: 0 }, 0.1, 'big'); twig.sfx('blink'); E.wait(0.3); // and the pearl on top, by tongue
    tg.shoot(pearl, 0.12); E.sfx('zip', { gain: 0.5 }); E.wait(0.12); E.sfx('splat', { pitch: 1.7, gain: 0.5 }); pearl.attach(tg.tip, 'center', { scale: false, dy: 8 }); pearl.layer(3); E.wait(0.4);
    tg.tip.tw({ x: TX + 8, y: GY - 260 }, 0.9, 'io'); twig.look(0.6, -0.9); E.sfx('slideUp', { gain: 0.25 }); E.wait(1.0);
    tg.tip.tw({ x: TX, y: GY - 160 }, 0.9, 'io'); twig.jitter(1.5, 0.9); E.sfx('heartbeat', { gain: 0.6 }); E.at(0.45, () => E.sfx('heartbeat', { gain: 0.6 })); E.wait(0.95);
    pearl.detach(); pearl.set({ x: TX, y: GY - 169 }); pearl.layer(0); E.sfx('ting', { gain: 0.6 }); tg.retract(0.2); E.wait(0.35);
    E.fx('sparkle', pearl, { n: 6, r: 90 }); twig.face('star', 0.1, 'big'); E.sfx('sparkle', { gain: 0.5 }); twig.arms('cheer'); E.wait(0.9);
    // a far-off breath in...
    E.music(null); boulder.voice('gasp', { gain: 0.6, pitch: 0.8 }); twig.arms('down'); twig.face('oh'); twig.look(1, 0); twig.emote('?', 0.6); E.wait(0.6);
    E.mark('hic1'); hic({ pre: false, k: 0.8 }); peb.forEach((p, i) => p.imp_({ k: 'hop', amp: 50 + i * 38, dur: 0.55 })); pearl.imp_({ k: 'hop', amp: 270, dur: 0.55 }); twig.face('scared', 0.05);
    E.wait(0.55); E.sfx('chatter', { dur: 0.3, gain: 0.5 }); peb.forEach((p, i) => p.shake(2 + i * 3, 1.2, 3)); pearl.shake(17, 1.2, 3); twig.arms('hug'); twig.tw({ lean: 0.22 }, 0.15); twig.fx('sweat', { anchor: 'head' }); E.sfx('wobble'); // it all lands again. Just.
    E.wait(1.3); twig.tw({ lean: 0 }, 0.3); twig.face('smile'); twig.voice('phew'); twig.arms('down'); E.wait(0.7);
    wide(0.7); twig.face('sus'); twig.look(boulder); E.wait(0.9); tot.face('deadpan', 0.1); boulder.voice('sigh', { gain: 0.5 }); E.wait(0.9); // who did that?
    twig.face('scared', 0.08); twig.arms('hug'); twig.tw({ lean: 0.22 }, 0.15); twig.jitter(4, 0.6);
    E.mark('hic2'); hic({ pre: 0.6, k: 1.3 }); twig.face('shock', 0.05, 'big'); twig.arms('up'); twig.tw({ lean: 0 }, 0.1); fruit(1090, 1); // the tower goes everywhere
    peb[0].arcTo(640, GY + 30, 200, 0.7, { spin: -360 }); E.at(0.7, () => peb[0].rollTo(-260, 1.4, 'out'));
    peb[1].arcTo(755, GY - 276, 430, 0.85, { land: false, spin: 360 }); st.add(peb[2], { dur: 0.95, h: 320, spin: 360 }); peb[3].arcTo(2150, GY - 100, 520, 0.9, { land: false, spin: 540 });
    peb[4].arcTo(150, GY - 60, 400, 0.8, { land: false, spin: -540 }); E.at(0.8, () => { peb[4].hide(); E.fx('debris', [150, GY - 150], { col: '#2f9a4f', n: 8 }); E.sfx('swish'); });
    pearl.tw({ y: -340, x: 752 }, 0.5, 'out'); E.sfx('whistleUp', { gain: 0.4 });
    E.wait(0.85); twig.arms('down'); twig.bonk(); peb[1].arcTo(1010, GY + 26, 130, 0.45, { spin: 200 }); E.wait(1.1);
    E.sfx('fall', { gain: 0.4 }); E.wait(0.5); { const a = twig.anchor('top', E.t + 0.25); pearl.set({ x: a[0], y: -200 }); pearl.tw({ y: a[1] + 6 }, 0.25, 'in'); }
    E.wait(0.25); pearl.attach(twig, 'top', { dy: 6, scale: false }); pearl.layer(3); E.sfx('ting'); twig.squash(0.18, 0.3); twig.face('deadpan', 0.06); E.wait(0.5); toCam(twig, 1.0); // ting
    twig.face('angry'); pearl.detach(); pearl.arcTo(470, GY + 40, 220, 0.5, { spin: -360 }); E.sfx('pop'); E.music('scheme'); twig.walkTo(NX, 1.2).w();
    twig.arms([12, 150]); twig.osc('armR', 18, 6, 1.2); twig.voice('mumble', { dur: 1.0 }); twig.hop(2, 40, 0.25); rest = 'chill'; boulder.face('chill', 0.3, 'io'); boulder.look(twig); boulder.sfx('blink'); E.wait(1.0); // excuse me!
    E.music(null); E.mark('hic3'); hic({ pre: 0.35, k: 0.7 }); twig.face('deadpan', 0.06); twig.arms('down'); E.wait(0.9);
    rest = 'zen'; boulder.face('zen', 0.5, 'io'); boulder.voice('sigh', { gain: 0.5 }); toCam(twig, 0.9);
    twig.think(sick, 1.6); twig.face('think'); E.wait(1.8);
    E.backdrop('speed', { color: '#ffb52e', only: [twig] }); E.cam.punch(twig, 2.4); twig.face('determined', 0.1, 'big'); twig.arms('hips'); E.sfx('sting', { gain: 0.5 }); E.wait(1.2); E.backdrop(null); // I will cure him
    E.title();

    // =============== ACT 1: a drink of water ===============
    E.mark('act1'); E.cam.cut({ x: 1060, y: 620, zoom: 1.3 }); E.music('scheme'); twig.face('scheme', 0); twig.arms('down');
    E.wait(0.3); twig.think('leafcup', 1.4); E.wait(1.6);
    twig.turn('left'); twig.zipTo(-300).w(0.2); wide(0.5); E.sfx('splash', { gain: 0.6, at: 0 }); E.sfx('bubble', { dt: 0.35 }); boulder.voice('yawn', { gain: 0.5 }); boulder.face('zen', 0.4, 'io', { mo: 1.1 }); E.wait(0.9); boulder.face('zen', 0.4, 'io');
    const cup = E.prop('leafcup', 0, 0), blob = E.prop('blob', 0, 0, { hide: true }); cup.attach(twig, 'top', { dy: 14, scale: false }); cup.layer(3);
    twig.turn('right'); twig.arms('carry'); twig.face('determined'); E.music('sneak'); twig.sneakTo(640, 3.0); cup.osc('rot', 3, 1.2, 3.0); // do not spill, do not spill
    for (const k of [0, 1, 2]) E.at(0.9 + k * 0.8, () => { E.fx('sweat', cup, { n: 1 }); E.sfx('drip', { gain: 0.5 }); });
    E.wait(3.0); E.music(null); twig.face('gulp'); twig.look(1, -0.2); E.sfx('squeak', { gain: 0.5 }); E.wait(0.3); // he can feel one coming
    E.mark('hic4'); hic({ pre: 0.55, k: 0.9, th: 120 }); twig.face('scared', 0.05); twig.look(0, -1);
    { const a = cup.anchor('top'); cup.set({ fill: 0 }); blob.show(); blob.layer(2000); blob.set({ x: a[0], y: a[1] + 40 }); blob.keys('y', [[0.45, a[1] - 330, 'out2'], [0.9, a[1] + 40, 'in']]); E.sfx('bubble'); } // the water goes up...
    E.wait(0.9); blob.hide(); cup.set({ fill: 1 }); cup.squash(0.3, 0.4); E.sfx('drip'); E.sfx('splash', { gain: 0.4, pitch: 1.5 }); twig.squash(0.15, 0.3); twig.look(1, 0); // ...and comes back. Plop
    E.wait(0.5); twig.face('smile'); twig.voice('phew'); E.wait(0.8);
    E.music('stroll'); twig.face('determined'); twig.walkTo(NX, 1.8); cup.osc('rot', 3, 1.4, 1.8); E.wait(1.9); E.music(null);
    rest = 'chill'; boulder.face('chill', 0.3, 'io'); boulder.look(twig); boulder.sfx('blink'); E.cam.to({ x: 1270, y: 560, zoom: 1.3 }, 0.6); E.wait(0.8);
    twig.face('happy', 0.15, 'back', { mo: 1.1 }); twig.sfx('gulp'); twig.squash(-0.12, 0.3); E.wait(0.7); twig.face('happy'); boulder.emote('?', 0.8); E.wait(1.0); // you drink it. Like this
    boulder.voice('ooh', { gain: 0.7 }); boulder.face('happy', 0.5, 'io', { mo: 1.5, mw: 1.1 }); E.wait(0.8); // aaah
    twig.face('determined'); twig.tw({ lean: -0.26 }, 0.45, 'out'); E.sfx('windup', { gain: 0.5 }); E.wait(0.5);
    E.mark('fakeout'); inhale(0.6); twig.face('scared', 0.06); twig.tw({ lean: 0, sy: 0.78 }, 0.1); twig.jitter(4, 1.3); twig.fx('sweat', { anchor: 'head' }); cup.osc('rot', 5, 4, 1.2); // here it comes!
    E.wait(0.7); E.sfx('tick'); E.wait(0.6); E.sfx('tick'); E.wait(0.5); // ...nothing
    boulder.tw({ sy: 1, sx: 1 }, 0.9, 'io'); boulder.voice('yawn', { gain: 0.7 }); boulder.face('zen', 0.25, 'io', { mo: 1.4, mw: 0.9 }); E.wait(1.1); boulder.face('chill', 0.3, 'io'); boulder.sfx('blink'); // only a yawn
    twig.face('sus'); twig.tw({ sy: 1 }, 0.3, 'back'); twig.look(1, -0.5); E.wait(0.7); twig.face('smile'); twig.voice('phew'); E.wait(0.7);
    boulder.face('happy', 0.4, 'io', { mo: 1.5, mw: 1.1 }); twig.face('determined'); twig.tw({ lean: -0.3 }, 0.5, 'out'); E.sfx('drumroll', { dur: 0.6, gain: 0.5 }); E.wait(0.65);
    E.mark('hic5'); wide(0.3); hic({ pre: false, k: 1.2, th: 170 }); twig.tw({ lean: 0 }, 0.1); twig.face('shock', 0.05, 'big'); // the worst possible moment
    { const a = cup.anchor('top'), tp = twig.anchor('top', E.t + 0.9); cup.detach(); cup.layer(2500); cup.set({ fill: 0 }); cup.tw({ spin: 180 }, 0.5, 'out'); cup.keys('y', [[0.35, tp[1] - 250, 'out2'], [0.8, tp[1] + 26, 'in']]); cup.tw({ x: tp[0] }, 0.5);
      blob.show(); blob.set({ x: a[0], y: a[1], size: 1.25 }); blob.keys('y', [[0.5, tp[1] - 520, 'out2']]); blob.tw({ x: tp[0] }, 0.5); }
    E.wait(0.8); cup.attach(twig, 'top', { dy: 26, scale: false }); cup.layer(3); E.sfx('pop', { pitch: 0.8 }); twig.squash(0.2, 0.3); twig.arms('down'); twig.face('oh'); twig.look(0, -1); E.wait(0.6); // a hat. And up there...
    twig.face('deadpan', 0.08); toCam(twig, 0.7);
    blob.keys('y', [[0.22, GY - 200, 'in']]); E.wait(0.22); blob.hide(); E.sfx('splash'); E.fx('splash', [twig.v('x'), GY - 150], { s: 2 }); E.fx('splash', [twig.v('x'), GY], { s: 1.3 }); twig.squash(0.35, 0.5); E.cam.shake(10, 0.3); E.mark('soaked');
    const puddle = E.prop('puddle', NX, GY + 16, { color: '#59c8ec', grow: 0 }); puddle.tw({ grow: 1 }, 0.5, 'out'); twig.fx('sweat', { anchor: 'head', n: 3 }); E.wait(0.9);
    boulder.face('yum', 0.2); boulder.sfx('gulp'); E.wait(0.6); rest = 'zen'; boulder.face('zen', 0.4, 'io'); boulder.voice('aww', { gain: 0.6 }); E.wait(0.7); // one drop reached him. Lovely
    hic({ pre: 0.4, k: 0.8, th: 110 }); E.at(0.5, () => { E.fx('splash', [NX, GY], { s: 1.2 }); E.sfx('splash', { gain: 0.5, pitch: 1.3 }); }); // and again
    cup.detach(); cup.set({ spin: 0 }); st.add(cup, { dur: 0.9, h: 300, spin: 360 }); E.wait(1.2); // the hat joins the pile
    twig.face('whistle', 0.08); twig.squash(-0.15, 0.3); E.sfx('pfft', { gain: 0.5 }); { const m = twig.anchor('mouth'), d = E.prop('blob', m[0], m[1], { size: 0.3 }); d.layer(2000); d.arcTo(m[0] + 210, GY + 30, 90, 0.5, { land: false }); E.at(0.5, () => d.hide()); } E.wait(0.7);
    twig.face('deadpan'); toCam(twig, 0.9);
    leave(tot); tot.face('happy', 0.1); tot.set({ gait: 1 }); tot.turn('right'); tot.arcTo(960, GY + 14, 220, 0.9, { land: false }); E.sfx('tweet', { gain: 0.6 }); E.wait(0.9); tot.set({ gait: 0 }); tot.layer(40); // bath time!
    for (const k of [0, 1, 2]) E.at(k * 0.3, () => { tot.imp_({ k: 'hop', amp: 30, dur: 0.26 }); E.fx('splash', [960, GY + 10], { s: 0.8 }); E.sfx('splash', { gain: 0.35, pitch: 1.6 + k * 0.1 }); }); tot.face('joy'); twig.look(-1, 0.6); E.wait(1.0);
    tot.jitter(8, 0.5, 30); E.fx('splash', [990, GY - 60], { s: 1 }); twig.squash(0.1, 0.3); E.sfx('tweet', { gain: 0.6, pitch: 1.2 }); E.wait(0.7);
    tot.set({ gait: 1 }); tot.turn('left'); st.add(tot, { dur: 0.9, h: 120 }); E.wait(0.9); tot.set({ gait: 0 }); tot.face('happy');
    twig.face('angry'); twig.shake(12, 0.5, 14); E.fx('splash', [NX, GY - 140], { s: 1.2 }); E.sfx('chatter', { dur: 0.4, gain: 0.5 }); E.wait(0.7); twig.face('think'); E.wait(0.6); twig.emote('idea'); twig.face('scheme'); E.wait(1.1);

    // =============== ACT 2: a big scare ===============
    E.mark('act2'); E.music('scheme'); wide(0.4); twig.think(boo, 1.6); E.wait(1.8);
    twig.turn('left'); twig.zipTo(150).w(0.1); twig.set({ sy: 0.3 }); twig.turn('right'); E.music('sneak'); E.wait(0.7);
    twig.tw({ sy: 0.78 }, 0.25, 'back'); twig.face('sus'); twig.look(1, 0); twig.sfx('squeak', { gain: 0.5 }); E.wait(0.8); twig.sfx('blink'); twig.tw({ sy: 0.3 }, 0.15); E.music(null); E.sfx('drumroll', { dur: 0.6, gain: 0.5 }); E.wait(0.65);
    twig.set({ sy: 1 }); twig.arcTo(560, GY, 360, 0.55, { spin: 0 }); twig.face('rage', 0.05, 'big', { mo: 1.3 }); twig.arms('up'); twig.voice('yell', { dur: 0.5 }); E.fx('debris', [150, GY - 150], { col: '#2f9a4f', n: 10 }); E.sfx('swish'); E.mark('boo'); // BOO!
    E.wait(0.55); E.cam.shake(8, 0.3); twig.tw({ lean: 0.2 }, 0.1); E.wait(1.0);
    E.sfx('tick'); twig.look(1, -0.2); E.wait(0.5); E.sfx('tick'); tot.face('sleepy', 0.3); tot.voice('yawn', { gain: 0.5 }); E.wait(0.8); // not a twitch
    twig.tw({ lean: 0 }, 0.1); twig.arms('down'); twig.face('angry'); twig.runTo(1080, 0.55); E.wait(0.9);
    twig.face('rage', 0.05, 'big', { mo: 1.5 }); twig.arms('up'); twig.hop(1, 130, 0.4); twig.voice('yell', { dur: 0.6, pitch: 0.9 }); E.cam.shake(10, 0.3); E.fx('lines', [1240, GY - 240], { dir: 1, len: 300 }); E.wait(0.7); // BOO, closer
    rest = 'chill'; boulder.face('chill', 0.4, 'io'); boulder.look(twig); boulder.sfx('blink'); E.wait(1.0); boulder.sfx('blink'); E.wait(0.5); rest = 'zen'; boulder.face('zen', 0.5, 'io'); E.wait(0.6); // one look. Back to sleep
    twig.arms('down'); twig.face('deadpan'); E.wait(0.5); E.mark('hic6'); hic({ pre: 0.4, k: 0.9 }); twig.face('oh', 0.05); E.wait(1.0);
    // bigger. And redder
    E.music('tense'); twig.face('angry'); twig.walkTo(1010, 0.6, { keepDir: true }).w(0.2);
    twig.face('strain', 0.1); twig.shake(6, 1.1, 22); twig.tw({ armL: 40, armR: 40 }, 0.1); E.sfx('kettle', { dur: 1.1, gain: 0.5 }); E.sfx('inflate', { gain: 0.5 }); skin(twig, 'red', 1.0); twig.grow(1.7, 1.1, 'io'); E.cam.to({ x: 1200, y: 500, zoom: 1.12 }, 1.0); E.wait(1.15);
    E.music(null); twig.face('rage', 0.08, 'big', { mo: 1.4 }); twig.arms('up'); twig.voice('growl', { dur: 1.0, pitch: 0.7 }); twig.fx('steam', { anchor: 'head' }); E.cam.shake(12, 0.7); twig.shake(6, 0.9, 18); tot.face('oh', 0.1); E.mark('bigred'); E.wait(1.2); // ROAR
    rest = 'chill'; boulder.face('chill', 0.4, 'io'); boulder.look(twig); boulder.sfx('blink'); E.wait(1.0); boulder.face('smile', 0.4, 'io'); E.wait(0.5);
    boulder.tw({ armR: 100 }, 0.5, 'io'); E.wait(0.5); E.sfx('squeak', { pitch: 0.8 }); twig.squash(0.14, 0.3); twig.face('oh', 0.06); E.fx('impact', boulder, { anchor: 'handR', s: 0.4 }); E.wait(0.5); // boop
    E.sfx('pfft'); twig.grow(1, 0.8, 'out'); skin(twig, 'green', 0.7); twig.jitter(7, 0.8); twig.arms('down'); twig.face('dizzy'); E.fx('poof', [1100, GY - 300], { s: 1 }); boulder.arms('down', 0.5, 'io'); wide(0.6); E.wait(1.0);
    rest = 'zen'; boulder.face('zen', 0.5, 'io'); tot.laugh(0.8); E.wait(1.0); tot.face('happy'); twig.face('angry'); E.wait(0.4); twig.emote('idea'); twig.face('scheme'); E.wait(1.1);
    // a ghost
    E.music('sneak'); strain(0.7); twig.tw({ ghost: 1 }, 0.14); E.sfx('magic'); twig.fx('sparkle', { n: 8, r: 150 }); twig.fx('poof', { s: 0.8 }); twig.face('oh', 0.1); E.mark('ghost');
    E.wait(0.7); twig.look(-1, 0); twig.sfx('blink'); E.wait(0.4); twig.look(1, 0); E.wait(0.4); twig.face('smug'); E.wait(0.5);
    puffs(1010, 1120, 3, 1.2); twig.sneakTo(1120, 1.2).w(); E.music(null); E.cam.to({ x: 1270, y: 500, zoom: 1.3 }, 0.6);
    twig.face('oh', 0.2, 'io', { es: 1.25 }); twig.look(1, 0); twig.tw({ y: GY - 190 }, 1.0, 'io'); twig.shake(12, 3.4, 0.9); E.sfx('wind', { dur: 2.8, gain: 0.7 }); twig.voice('ooh', { dur: 1.5, pitch: 1.25, gain: 0.6 }); E.wait(1.2); // whooo... two eyes float up
    rest = 'chill'; boulder.face('chill', 0.4, 'io'); boulder.look(-1, 0); boulder.sfx('blink'); twig.voice('ooh', { dur: 1.0, pitch: 1.4, gain: 0.6 }); E.wait(1.3);
    boulder.sfx('blink'); E.wait(0.6); boulder.face('happy', 0.4, 'io'); boulder.wave(1.0); boulder.voice('hey', { gain: 0.7 }); E.wait(1.2); // oh, hello
    twig.face('deadpan', 0.1); E.wait(0.7); E.sfx('slideDown', { gain: 0.5 }); twig.tw({ y: GY }, 0.5, 'in'); E.wait(0.5); twig.tw({ ghost: 0 }, 0.15); E.sfx('pop'); twig.squash(0.2, 0.3); boulder.face('chill', 0.3); wide(0.5); E.wait(0.6);
    E.mark('hic7'); hic({ pre: 0.4, k: 0.8 }); E.wait(0.9); rest = 'zen'; boulder.face('zen', 0.5, 'io'); // he does not even react any more
    twig.turn('left'); twig.walkTo(1000, 0.9); twig.face('sad'); E.wait(1.0); twig.voice('sigh'); twig.tw({ sy: 0.9 }, 0.4); E.wait(0.5);
    // Tot shows how it is done
    E.mark('peep'); leave(tot); tot.set({ gait: 1 }); tot.turn('left'); tot.arcTo(1250, GY, 260, 0.9, { land: false }); E.wait(0.9); tot.set({ gait: 0 }); tot.layer(40); tot.face('scheme');
    E.cam.to({ x: 1090, y: 660, zoom: 1.45 }, 0.5); for (const k of [0, 1]) E.at(0.2 + k * 0.4, () => { tot.tw({ x: 1210 - k * 40 }, 0.25, 'out'); tot.imp_({ k: 'hop', amp: 20, dur: 0.25 }); E.sfx('pizz', { midi: 72 + k * 2 }); }); E.wait(1.1);
    tot.tw({ sx: 1.4, sy: 1.4 }, 0.5, 'out'); E.sfx('inflate', { gain: 0.4, pitch: 1.6 }); E.wait(0.6);
    tot.tw({ sx: 1, sy: 1 }, 0.1, 'big'); tot.face('rage', 0.05, 'big'); E.sfx('tweet', { gain: 1, pitch: 1.5 }); E.sfx('honk', { gain: 0.5, pitch: 1.8 }); E.fx('lines', [1090, GY - 100], { dir: -1, len: 220, h: 120 }); E.cam.shake(8, 0.3); // PEEP!
    twig.tw({ sy: 1 }, 0.05); twig.face('shock', 0.05, 'big'); twig.arms('up', 0.06); twig.voice('scream', { dur: 0.5, pitch: 1.3 }); twig.keys('y', [[0.22, GY - 400, 'out'], [0.95, GY - 400, 'lin'], [1.15, GY, 'in']]); E.cam.to({ x: 1060, y: 520, zoom: 1.2 }, 0.3);
    E.wait(0.3); skin(twig, 'stone', 0.1); E.sfx('freeze', { gain: 0.6 }); twig.jitter(4, 0.5); tot.face('oh'); tot.look(-0.6, -1); E.mark('stone'); E.wait(0.85); // scared stiff
    E.sfx('clang', { gain: 0.6 }); E.sfx('thud'); E.cam.shake(14, 0.3); E.fx('dust', [1000, GY], { s: 1.3 }); E.wait(0.5); twig.turn('right'); twig.faint({ face: false }); E.sfx('creak'); E.wait(0.5); E.sfx('clang', { gain: 0.5, pitch: 0.8 }); E.wait(0.5);
    tot.laugh(1.0); E.wait(1.1); boulder.voice('laugh', { dur: 0.6, gain: 0.5 }); boulder.bounce(6, 5, 0.6); tot.face('smug'); wide(0.5); E.wait(0.9);
    E.mark('hic8'); hic({ pre: 0.45, k: 1, twig: false }); twig.imp_({ k: 'hop', amp: 110, dur: 0.45 }); tot.set({ gait: 1 }); tot.turn('left'); st.add(tot, { dur: 0.95, h: 260 });
    E.wait(0.45); skin(twig, 'green', 0.1); E.sfx('shatter', { gain: 0.5 }); E.fx('debris', [880, GY - 80], { col: '#9aa3b5', n: 12 }); twig.getUp(); twig.face('dizzy'); twig.arms('down'); E.wait(0.5); tot.set({ gait: 0 }); tot.face('happy');
    twig.osc('rot', 6, 1.5, 0.8); E.wait(0.9); twig.shakeHead(2); E.wait(0.8); twig.face('angry'); twig.look(1, -0.6); E.wait(0.6); twig.face('think'); E.wait(0.5); twig.emote('idea'); twig.face('scheme'); E.wait(1.1);

    // =============== ACT 3: hold your breath ===============
    E.mark('act3'); E.music('scheme'); twig.think(pinch, 1.7); E.wait(1.9);
    E.cam.to({ x: 1220, y: 560, zoom: 1.25 }, 0.5); twig.face('aim'); twig.set({ split: 1 }); twig.look(0.9, -0.6); E.wait(0.55); twig.tw({ split: 0 }, 0.1, 'big'); twig.sfx('blink'); E.wait(0.3);
    twig.tw({ lean: -0.3 }, 0.5, 'out'); E.sfx('windup', { gain: 0.6 }); E.wait(0.55); E.music(null);
    { const n = boulder.anchor('mouth'); twig.tw({ lean: 0.2 }, 0.08, 'snap'); tg.shoot([n[0], n[1] - 74], 0.1); E.sfx('zip'); } E.wait(0.1);
    tg.stick(boulder, { anchor: 'mouth', dy: -74 }); E.sfx('splat', { pitch: 1.5 }); E.sfx('honk', { gain: 0.5, pitch: 1.4 }); boulder.squash(0.06, 0.3); rest = 'chill'; boulder.face('chill', 0.1); boulder.tw({ lx: -0.5, ly: 0.9 }, 0.15); twig.tw({ lean: 0 }, 0.3, 'elastic'); E.mark('pinch'); E.wait(0.9); // got his nose
    twig.face('strain'); twig.tw({ lean: -0.3 }, 0.3, 'out'); E.sfx('stretch'); boulder.face('chill', 0.2, 'io', { mo: 0, mw: 0.3, bl: 0.8 }); E.wait(0.5);
    E.sfx('inflate'); boulder.tw({ sx: 1.2, sy: 1.12 }, 1.2, 'io'); E.wait(1.4); // no air out... so it stays in
    twig.face('grin'); E.sfx('tick'); E.wait(0.55); E.sfx('tick'); E.wait(0.55); E.sfx('tick'); twig.voice('aha', { gain: 0.7 }); E.wait(0.6); // one... two... three... no hiccup!
    E.sfx('inflate', { pitch: 0.85 }); E.sfx('creak'); boulder.tw({ sx: 1.42, sy: 1.3 }, 1.2, 'io'); twig.face('oh'); E.cam.to({ x: 1200, y: 400, zoom: 0.85 }, 1.4); E.wait(1.3);
    E.sfx('squeak', { pitch: 0.7 }); boulder.tw({ y: GY - 36 }, 0.5, 'out'); boulder.tw({ lx: 0, ly: 1 }, 0.2); twig.emote('?', 0.7); E.wait(0.9); // his feet have left the ground
    E.music('zen'); boulder.tw({ y: 560 }, 2.6, 'io'); boulder.osc('rot', 3, 0.5, 2.6); E.sfx('slideUp', { gain: 0.3, dur: 2.2 });
    E.wait(0.4); twig.face('scared', 0.08); twig.tw({ lean: 0.4 }, 0.15); twig.tw({ x: 1320 }, 0.9, 'in'); E.sfx('skid', { gain: 0.5 }); for (let k = 0; k < 5; k++) E.at(0.1 + k * 0.16, () => E.fx('dust', [twig.T('x').at(E.t) - 30, GY], { s: 0.8, dir: -1, back: true }));
    E.wait(0.9); twig.layer(1500); twig.arms('up'); twig.tw({ y: 624, lean: 0 }, 1.3, 'io'); twig.voice('whimper', { gain: 0.7 }); E.wait(1.3); twig.osc('rot', 7, 0.6, 2.4); // and up goes Twig
    E.mark('thumb'); boulder.face('chill', 0.2, 'io', { mo: 0, mw: 0.3, bl: 0.8 }); boulder.tw({ lx: -0.3, ly: 0.4 }, 0.2); tot.face('oh'); E.wait(0.9); twig.look(0, 1); twig.face('gulp'); E.wait(0.7); toCam(twig, 0.8);
    E.music(null); boulder.jitter(5, 0.9, 26); E.sfx('kettle', { dur: 0.9, gain: 0.5 }); E.sfx('drumroll', { dur: 0.9, gain: 0.5 }); twig.face('scared'); twig.shakeHead(3); E.wait(0.95); // oh no. Not now
    // HIC: and all the air comes out at once
    E.mark('jet'); E.music('chase'); boulder.voice('hic', { pitch: 0.7 }); E.sfx('boom', { gain: 0.5 }); E.sfx('pfft'); E.sfx('whoosh'); E.cam.shake(24, 0.4); tot.face('shock', 0.05); E.cam.to({ x: 960, y: 420, zoom: 0.8 }, 0.3);
    twig.attach(boulder, 'feet', { dx: (BX - 1320) / 1.42, dy: 64 / 1.3, scale: false, flip: false }); twig.layer(6); twig.voice('scream', { dur: 2.2 }); twig.face('scared');
    const JET = [[0.32, 900, 380], [0.66, 420, 640], [1.0, 760, 830], [1.34, 1380, 660], [1.68, 1660, 400], [2.02, 1020, 300], [2.36, 520, 520], [2.7, BX, 440]];
    boulder.keys('x', JET.map(([t, x]) => [t, x, 'lin'])); boulder.keys('y', JET.map(([t, , y]) => [t, y, 'lin'])); boulder.tw({ spin: 1440 }, 2.7, 'lin'); boulder.tw({ sx: 1, sy: 1 }, 2.7, 'in');
    for (let k = 0; k < 13; k++) E.at(k * 0.2, () => { const p = boulder.pos(); E.fx('poof', [p[0], p[1] - 200], { s: 1.1 }); if (k % 3 === 0) E.sfx('pfft', { gain: 0.6, pitch: 1 + k * 0.05 }); });
    E.wait(2.4); twig.detach(); twig.layer(0); tg.off(); twig.set({ rot: 0 }); twig.arcTo(170, GY - 30, 300, 0.6, { land: false, spin: -720 }); E.sfx('whistleUp', { gain: 0.5 }); // the tongue lets go
    E.wait(0.3); boulder.set({ spin: 0 }); E.music(null); rest = 'chill'; boulder.face('chill', 0.1); boulder.tw({ lx: 0, ly: 1 }, 0.1); E.sfx('squeak', { pitch: 1.4 }); wide(0.4);
    E.wait(0.3); twig.set({ spin: 0, sy: 0.3 }); twig.face('dizzy'); twig.arms('down'); E.fx('debris', [150, GY - 150], { col: '#2f9a4f', n: 12 }); E.sfx('crash', { gain: 0.4 }); E.sfx('swish'); toCam(boulder, 0.7); // Boulder, in mid-air, not bothered
    boulder.fallTo(GY, 0.3, { shake: 40, sfx: 'crash' }); E.wait(0.3); E.fx('ring', [BX, GY], { flat: true, s: 2.4 }); hops.forEach((e) => e.imp_({ k: 'hop', amp: 120, dur: 0.5 })); restack([tot, cup, peb[2], orange], 220); tot.face('dizzy'); E.mark('landed');
    twig.set({ sy: 1 }); twig.arcTo(660, GY, 380, 0.7, { spin: 360 }); twig.voice('wah', { gain: 0.7 }); E.wait(0.9); twig.faint(); twig.fx('stars', { anchor: 'head', dur: 1.6 }); // the landing pops Twig out of the bush
    rest = 'zen'; boulder.face('zen', 0.5, 'io'); boulder.voice('sigh', { gain: 0.6 }); E.wait(1.0);
    const cloud = E.prop('cloudlet', BX + 260, -80); st.add(cloud, { dur: 1.6, h: 20, sfx: 'pop' }); tot.look(0, -1); E.wait(1.8); tot.face('deadpan'); E.wait(0.5); // he brought a bit of sky back with him
    twig.getUp(); twig.face('dizzy'); twig.osc('rot', 6, 1.5, 0.8); E.wait(1.0); twig.turn('right'); twig.face('oh'); twig.look(1, -0.2); E.wait(0.6);
    E.music('sneak'); twig.face('sus'); twig.sneakTo(NX, 2.0).w(); E.music(null); E.cam.to({ x: 1270, y: 560, zoom: 1.3 }, 0.5); // ...did it work?
    twig.tw({ lean: 0.2 }, 0.3); twig.face('think'); E.sfx('tick'); E.wait(0.7); E.sfx('tick'); E.wait(0.7); twig.face('grin'); E.sfx('tick'); E.wait(0.6);
    E.mark('hic9'); inhale(0.45); twig.face('gulp', 0.06); twig.tw({ lean: 0 }, 0.1); E.wait(0.15); hic({ pre: false, k: 1 }); E.wait(1.0); // no
    wide(0.5); twig.rage(1.2); E.wait(1.3); twig.calm(0.3); twig.face('angry'); E.wait(0.4); twig.emote('idea'); twig.face('scheme'); E.wait(1.1);

    // =============== ACT 4: upside down ===============
    E.mark('act4'); E.music('polka'); twig.think(flipD, 1.8); E.wait(2.0);
    twig.face('determined'); twig.walkTo(1225, 0.4).w(); twig.arms('reach'); twig.tw({ lean: 0.35 }, 0.2, 'out'); E.wait(0.2);
    twig.face('strain'); twig.tw({ gait: 1 }, 0.1); twig.tw({ walk: twig.v('walk') + 6 }, 1.3, 'lin'); E.sfx('stretch'); twig.fx('sweat', { anchor: 'head' }); for (let i = 0; i < 4; i++) E.at(i * 0.32, () => { E.sfx('scramble', { gain: 0.6 }); E.fx('dust', [1195, GY], { s: 0.8, dir: -1, back: true }); }); // push!
    E.wait(1.3); twig.tw({ gait: 0 }, 0.1); twig.tw({ lean: 0 }, 0.2); twig.face('dizzy'); twig.voice('phew'); twig.arms('down'); E.wait(0.5);
    boulder.tw({ armR: 118 }, 0.4, 'io'); E.wait(0.4); for (const k of [0, 1]) E.at(k * 0.3, () => { boulder.osc('armR', 8, 3.4, 0.3); E.sfx('pat', { at: 1225 }); twig.squash(0.16, 0.25); }); twig.face('deadpan'); E.wait(0.8); boulder.arms('down', 0.4, 'io'); toCam(twig, 0.8); // there, there
    twig.face('angry'); twig.turn('left'); twig.zipTo(-300).w(0.3); wide(0.3);
    const lever = E.prop('lever', FX, GY, { tilt: 1, hide: true }); lever.layer(-60);
    for (let i = 0; i < 5; i++) E.at(i * 0.2, () => { E.fx('poof', [FX - 240 + T.hash(i + 2) * 480, GY - 40 - T.hash(i + 5) * 120], { s: 1.4 }); E.sfx(['roll', 'bonk', 'creak', 'thud', 'click'][i], { gain: 0.6, dur: 0.3 }); if (i % 2) E.fx('debris', [FX, GY - 80], { col: '#a8703f', n: 5 }); });
    E.wait(0.6); lever.show(); E.wait(0.6); twig.set({ x: 700 }); twig.turn('right'); twig.face('smug'); twig.arms('hips'); E.music(null); E.sfx('tada', { gain: 0.5 }); E.wait(1.1); // a log, a stone: a lever
    const eL = () => lever.anchor('endL');
    E.music('stroll'); twig.face('determined'); twig.arms('down'); { const a = eL(); twig.jumpTo(a[0], a[1], 300, 0.6); } E.wait(0.95); twig.layer(300); twig.attach(lever, 'endL', { scale: false, rot: false, flip: false });
    E.music(null); twig.face('strain'); twig.jitter(4, 1.0); lever.tw({ tilt: 0.9 }, 0.5, 'out'); E.sfx('creak'); E.sfx('stretch'); twig.fx('sweat', { anchor: 'head' }); E.wait(0.6); lever.tw({ tilt: 1 }, 0.3, 'bounce'); E.wait(0.6); // far too heavy
    twig.face('deadpan'); E.wait(0.5); inhale(0.7); twig.face('oh'); twig.look(1, 0); twig.emote('idea', 0.6); twig.tw({ sy: 0.8 }, 0.3); // unless... he jumps all by himself
    E.mark('flip'); hic({ pre: false, k: 1.4, twig: false, pile: false }); E.wait(0.14);
    twig.tw({ sy: 1 }, 0.1, 'big'); twig.face('determined'); lever.tw({ tilt: -1 }, 0.12, 'in'); E.sfx('spring'); E.sfx('whoosh');
    { const it = st.items.slice(); st.items.length = 0; it.forEach((p) => { p.detach(); p.layer(1300); }); } // off goes the pile
    boulder.tw({ spin: 90 }, 0.55, 'out'); rest = 'chill'; boulder.face('oh', 0.1);
    orange.arcTo(1790, GY + 34, 300, 0.75, { spin: 360 }); cup.arcTo(1700, GY + 60, 380, 0.85, { spin: 540 }); peb[2].arcTo(2200, GY, 420, 0.8, { land: false, spin: 500 }); cloud.tw({ x: 1900, y: -160 }, 1.6, 'in');
    tot.set({ gait: 1 }); tot.face('shock', 0.05); tot.voice('squawk', { gain: 0.7 }); tot.tw({ x: 1180, y: 250 }, 0.6, 'out');
    E.wait(0.5); E.sfx('crash', { gain: 0.8 }); E.cam.shake(30, 0.45); E.fx('dust', [BX + 120, GY], { s: 2 }); boulder.squash(0.14, 0.5); E.mark('onback'); E.wait(0.5);
    boulder.face('chill', 0.3); boulder.tw({ lx: 0, ly: -0.8 }, 0.2); boulder.voice('hmm', { gain: 0.7 }); tot.face('angry'); E.wait(0.9); // oh. Sky
    twig.take('joy'); E.wait(0.8); E.music('heroic'); twig.detach(); twig.layer(1500); twig.face('determined'); twig.runTo(1330, 0.5, { skid: false }); E.wait(0.7); // half way! The rest by hand
    twig.arms('carry'); twig.face('strain'); E.sfx('stretch'); E.sfx('creak'); twig.fx('sweat', { anchor: 'head' }); twig.jitter(3, 1.6); twig.tw({ x: BX }, 1.5, 'io'); boulder.tw({ spin: 180, y: GY - 262 }, 1.5, 'io'); lever.hide(); E.fx('poof', [FX, GY - 60], { s: 1.2 });
    E.wait(1.6); E.music(null); E.sfx('tada', { gain: 0.5 }); twig.jitter(3, 4.0, 24); E.mark('upside'); E.wait(0.9); // upside down! And somebody has to hold him there
    boulder.tw({ lx: -0.8, ly: 0 }, 0.2); boulder.sfx('blink'); E.wait(0.6); boulder.tw({ lx: 0.8 }, 0.2); E.wait(0.6); rest = 'zen'; boulder.face('zen', 0.5, 'io'); boulder.voice('sigh', { gain: 0.5 }); E.wait(0.7); // comfy
    { const fy = GY - 262 - 440; tot.turn('left'); tot.arcTo(BX + 96, fy + 8, 120, 0.8, { land: false }); E.sfx('tweet', { gain: 0.6 }); E.wait(0.8); tot.set({ gait: 0 }); tot.layer(1600); tot.squash(0.2, 0.3); tot.face('happy'); twig.tw({ sy: 0.9 }, 0.1, 'out'); E.sfx('creak'); } // Tot too
    twig.face('grin'); E.sfx('tick'); E.wait(0.7); E.sfx('tick'); E.wait(0.7); toCam(twig, 0.7);
    E.mark('hic10'); boulder.face('zen', 0.14, 'out', { mo: 0.6, mw: 0.42 }); boulder.tw({ sy: 1.08, sx: 0.96 }, 0.6, 'out'); boulder.voice('gasp', { gain: 0.6, pitch: 0.8 }); twig.face('gulp', 0.08); twig.tw({ turn: 0, lx: 0, ly: 0 }, 0.1); E.wait(0.8); // ...
    twig.tw({ turn: 0.55 }, 0); boulder.tw({ sy: 1, sx: 1 }, 0.1, 'big'); boulder.voice('hic', { pitch: 0.7 }); E.sfx('timp', { gain: 0.7 }); E.sfx('boing', { pitch: 0.55, gain: 0.5 }); E.cam.shake(22, 0.4);
    boulder.keys('y', [[0.3, GY - 520, 'out2'], [0.55, GY, 'in']]); boulder.tw({ spin: 360 }, 0.5, 'io'); tot.set({ gait: 1 }); tot.tw({ y: 60, x: BX }, 0.4, 'out'); twig.face('scared', 0.05); twig.look(0, -1); twig.tw({ sy: 1 }, 0.1);
    E.wait(0.55); boulder.set({ spin: 0 }); twig.layer(-20); twig.tw({ x: BX - 262 }, 0); twig.arms('down'); twig.flatten(); E.at(0.1, () => twig.tw({ sy: 0.18, sx: 1.6 }, 0.2, 'back')); E.sfx('crash'); E.cam.shake(40, 0.5); boulder.squash(0.26, 0.5); E.fx('ring', [BX, GY], { flat: true, s: 2.4 }); E.mark('sat'); // right way up again. On Twig
    hops.forEach((e) => e.imp_({ k: 'hop', amp: 130, dur: 0.5 })); orange.set({ rot: 0 }); cup.set({ rot: 0 }); st.add(orange, { dur: 0.8, h: 380, spin: -360 }); st.add(cup, { dur: 0.95, h: 420, spin: 360 }); st.add(tot, { dur: 1.1, h: 40 }); fruit(820, -1); // and everything hops home
    E.wait(1.1); tot.set({ gait: 0 }); tot.face('happy'); E.cam.to({ x: 1290, y: 660, zoom: 1.4 }, 0.5); E.wait(0.5); twig.jitter(3, 0.5); E.sfx('squeak', { pitch: 1.6, gain: 0.5 }); boulder.face('chill', 0.3); boulder.tw({ lx: -0.5, ly: 1 }, 0.2); boulder.emote('?', 0.8); E.wait(1.1);
    boulder.hop(1, 30, 0.3); E.sfx('slideDown', { gain: 0.4 }); twig.layer(0); twig.tw({ x: 1080 }, 0.45, 'out'); E.wait(0.6); boulder.face('zen', 0.5, 'io'); E.cam.to({ x: 1150, y: 650, zoom: 1.4 }, 0.5); // flat as a leaf
    twig.unflatten(); E.wait(0.6); twig.face('dizzy'); twig.osc('rot', 6, 1.5, 0.9); twig.fx('stars', { anchor: 'head', dur: 1.2, n: 3 }); E.wait(1.1);
    wide(0.4); E.mark('hic11'); hic({ pre: 0.4, k: 0.7 }); E.wait(0.5); twig.turn('right'); twig.faint(); E.wait(0.8); tot.laugh(0.9); E.wait(1.2); tot.face('happy');

    // =============== ACT 5: the tickle ===============
    E.mark('act5'); E.music('zen'); E.cam.to({ x: 1100, y: 600, zoom: 1.2 }, 0.8);
    const feather = E.prop('feather', 0, 0, { hide: true }); tot.jitter(6, 0.5, 26); E.sfx('tweet', { gain: 0.5 }); { const a = tot.anchor('center'); feather.show(); feather.layer(2000); feather.set({ x: a[0] - 30, y: a[1], rot: 30 }); } // Tot has a scratch. One feather comes loose
    twig.getUp(); twig.face('sad'); twig.tw({ sy: 0.88 }, 0.3); twig.turn('right'); E.wait(0.4);
    { const n = twig.anchor('face', E.t + 2.6); feather.keys('y', [[2.6, n[1] + 60, 'lin']]); feather.keys('x', [[0.65, 1330, 'io'], [1.3, 1230, 'io'], [1.95, 1290, 'io'], [2.6, n[0] + 44, 'io']]); feather.osc('rot', 24, 0.77, 2.6); } twig.voice('sigh', { dt: 0.6 });
    E.wait(1.7); twig.face('oh'); twig.look(0.5, -0.8); E.wait(0.9); feather.attach(twig, 'face', { dx: 44, dy: 60, scale: false, flip: false }); feather.set({ rot: 20 }); feather.layer(3); E.sfx('ting', { gain: 0.4 }); twig.set({ split: 1 }); twig.tw({ lx: -0.8, ly: 0.4 }, 0.15); E.wait(0.6); // on his nose
    twig.jitter(3, 0.5); E.sfx('squeak', { pitch: 1.5 }); E.wait(0.5); twig.set({ split: 0 }); twig.tw({ sy: 1 }, 0.2, 'back'); twig.laugh(0.9); feather.osc('rot', 14, 5, 0.9); E.wait(1.0); // it tickles!
    feather.detach(); feather.set({ rot: 0 }); twig.hold(feather, 'R', { arm: 110 }); feather.layer(3); twig.face('oh'); twig.look(0.4, -0.4); E.wait(0.5); twig.look(boulder); E.wait(0.5); twig.emote('idea'); twig.face('scheme'); E.wait(1.1);
    E.music('sneak'); E.cam.to({ x: 1280, y: 600, zoom: 1.3 }, 0.8); twig.sneakTo(1190, 1.0).w(0.2); E.music(null);
    const tickle = (arm, d, f = 5) => { twig.tw({ armR: arm }, 0.15, 'back'); twig.osc('armR', 16, f, d); feather.osc('rot', 22, f, d); for (let k = 0; k < d / 0.25; k++) E.at(k * 0.25, () => E.sfx('swish', { gain: 0.25, pitch: 1.5 + (k % 2) * 0.2 })); };
    twig.face('smug'); tickle(84, 1.3); E.wait(0.5); boulder.face('zen', 0.3, 'io', { sm: 1 }); boulder.jitter(2, 0.8); E.wait(0.9); // tickle, tickle... a twitch?
    twig.face('grin'); twig.tw({ sy: 0.84 }, 0.2); tickle(50, 1.4, 6); E.wait(0.4); rest = 'chill'; boulder.face('smile', 0.3, 'io'); boulder.voice('hmm', { gain: 0.7, pitch: 1.3 }); boulder.bounce(5, 5, 0.9); E.wait(1.1); // the foot
    twig.tw({ sy: 1 }, 0.15, 'back'); twig.face('joy'); tickle(96, 3.3, 7); twig.bounce(14, 6.5, 3.3); E.music('polka'); E.wait(0.3);
    E.mark('laugh'); boulder.laugh(3.0); boulder.arms([40, 40], 0.2); wide(0.5); E.cam.shake(7, 3.0); E.sfx('rumble', { dur: 3.0, gain: 0.5 }); hops.forEach((e, i) => e.bounce(14, 6.5, 3.0)); st.wobble(5, 3.0); tot.laugh(2.8); E.wait(1.7); // Boulder LAUGHS. The whole bank laughs
    // ...and laughing with the hiccups is not a good idea
    rest = 'laugh'; hic({ pre: false, k: 0.8, th: 150 }); twig.face('oh', 0.05); fruit(700, -1); E.wait(0.62);
    hic({ pre: false, k: 1.1, th: 240, pile: false }); twig.face('scared', 0.05); fruit(1010, 1); feather.detach(); feather.layer(2000); feather.keys('y', [[0.5, 120, 'out']]); feather.tw({ x: 1300, rot: 40 }, 0.5); twig.arms('up'); E.wait(0.66);
    E.music(null); E.mark('hic14'); hic({ pre: false, k: 1.5, twig: false, order: [orange, tot, cup] }); fruit(560, -1); E.cam.to({ x: 1140, y: 380, zoom: 0.92 }, 0.5);
    twig.voice('wah', { gain: 0.8 }); twig.face('shock', 0.05, 'big'); st.add(twig, { dur: 1.1, h: 420, spin: 360, sfx: 'boing' }); E.wait(1.1); twig.arms('down'); twig.face('dizzy'); tot.face('deadpan'); E.mark('ontop'); // three in a row: all the way up
    rest = 'zen'; boulder.arms('down', 0.4, 'io'); boulder.face('happy', 0.3); boulder.voice('aww', { gain: 0.6 }); E.wait(0.9); boulder.face('zen', 0.5, 'io');
    st.add(feather, { dur: 1.3, h: 30, sfx: 'ting' }); feather.osc('rot', 20, 1.5, 1.3); twig.look(0, -1); twig.face('oh'); E.wait(1.5); twig.face('deadpan'); E.sfx('fail', { gain: 0.5 }); toCam(twig, 1.3); // and a feather in his cap
    E.mark('hic15'); hic({ pre: 0.5, k: 0.8, twig: false, order: [twig, feather, orange, cup, tot] }); twig.face('ko', 0.05); E.wait(1.2); twig.face('deadpan'); tot.face('happy'); E.wait(0.5); toCam(twig, 1.0); // new order: Twig at the bottom
    leave(twig); twig.layer(1500); twig.arcTo(NX, GY, 120, 0.7, { spin: 0 }); E.sfx('slideDown', { gain: 0.5 }); wide(0.7); E.wait(0.9); twig.layer(0); twig.turn('left');

    // =============== THE CURE ===============
    E.mark('giveup'); E.music('sad'); twig.face('sad'); twig.tw({ lean: 0.12 }, 0.3); twig.walkTo(770, 2.4); E.wait(2.5); twig.tw({ lean: 0, sy: 0.86 }, 0.4); twig.voice('sigh'); E.wait(1.0); // he gives up
    E.at(0.2, () => { rest = 'chill'; boulder.face('chill', 0.4, 'io'); boulder.look(twig); boulder.sfx('blink'); }); E.cam.to({ x: 700, y: 680, zoom: 1.5 }, 0.9); E.wait(1.0);
    fl1.osc('nod', 0.3, 0.8, 1.6); E.sfx('ting', { gain: 0.3, pitch: 1.4 }); twig.look(-0.7, 0.8); twig.face('oh'); E.wait(1.1); twig.turn('right'); twig.look(1, -0.3); E.wait(0.7); twig.turn('left'); twig.face('smile', 0.4); twig.tw({ sy: 1 }, 0.3, 'back'); E.music(null); E.wait(0.6);
    twig.walkTo(668, 0.5).w(0.1); twig.tw({ sy: 0.8 }, 0.15); E.wait(0.2); E.sfx('pop', { pitch: 1.3 }); fl1.set({ nod: 0 }); twig.hold(fl1, 'R', { arm: 80 }); fl1.layer(3); twig.tw({ sy: 1 }, 0.2, 'back'); E.wait(0.5); // one flower
    hops.splice(hops.indexOf(fl1), 1); E.music('chill', { vol: 0.6 }); wide(1.0); twig.turn('right'); twig.walkTo(NX, 2.6).w(0.2); E.music(null);
    E.cam.to({ x: 1280, y: 560, zoom: 1.3 }, 0.6); twig.tw({ armR: 150 }, 0.4, 'back'); twig.face('plead', 0.3, 'io', { sm: 0.6 }); twig.look(boulder); E.sfx('sparkle', { gain: 0.4 }); E.mark('gift'); E.wait(1.2); // for you. Sorry about all that
    boulder.face('oh', 0.3, 'io', { mw: 0.4, mo: 0.4 }); boulder.look(twig); E.wait(0.8); boulder.face('happy', 0.4, 'io'); boulder.tw({ armR: 96 }, 0.5, 'io'); E.wait(0.5);
    { fl1.detach(); fl1.layer(2000); const h = boulder.anchor('handR', E.t + 0.3); fl1.tw({ x: h[0], y: h[1] + 40 }, 0.3, 'io'); E.wait(0.3); fl1.attach(boulder, 'handR', { dy: 40, scale: false, flip: false }); fl1.layer(3); E.sfx('pop'); twig.arms('down'); twig.face('smile'); }
    boulder.tw({ armR: 142 }, 0.6, 'io'); E.wait(0.7);
    E.mark('sniff'); inhale(0.7); twig.face('scared', 0.06); twig.arms('cover'); twig.tw({ sy: 0.72 }, 0.1); twig.jitter(4, 1.2); twig.fx('sweat', { anchor: 'head' }); tot.face('scared', 0.1); E.cam.to({ x: 1280, y: 560, zoom: 1.45 }, 2.4, 'lin'); // a big sniff. Everybody down!
    E.wait(0.8); E.sfx('heartbeat', { gain: 0.6 }); E.wait(0.8); E.sfx('heartbeat', { gain: 0.6 }); E.wait(0.8);
    boulder.tw({ sy: 1, sx: 1 }, 1.0, 'io'); boulder.voice('aww', { gain: 0.7 }); boulder.face('happy', 0.4, 'io', { eo: 0 }); fl1.fx('hearts', { n: 3 }); E.wait(1.4); // aaah. That is all
    twig.set({ split: 1 }); twig.face('sus'); twig.look(1, -0.5); twig.tw({ sy: 0.9 }, 0.3); E.wait(0.8); twig.set({ split: 0 }); twig.arms('down'); twig.tw({ sy: 1 }, 0.2); E.sfx('tick'); E.wait(0.7); E.sfx('tick'); tot.face('oh'); E.wait(0.7); E.sfx('tick'); E.wait(0.5); toCam(twig, 0.9); // ...no hiccup?
    fl1.detach(); st.add(fl1, { dur: 0.8, h: 160 }); boulder.arms('down', 0.5, 'io'); rest = 'chill'; boulder.face('smile', 0.3); boulder.look(twig); E.wait(1.0); boulder.nod(); E.wait(0.7); // all gone
    wide(0.5); E.music('heroic'); twig.take('joy'); E.wait(0.7); twig.cheer(1.3); E.fx('confetti', [NX, GY - 300]); tot.face('joy'); tot.hop(3, 20, 0.2); E.sfx('tweet', { gain: 0.6 }); E.wait(1.5);
    E.music('love'); twig.face('love'); twig.jumpTo(BX - 226, GY, 110, 0.4); E.wait(0.7); twig.layer(50); twig.arms('hug'); twig.tw({ lean: 0.22 }, 0.2); boulder.tw({ armR: 46 }, 0.5, 'io'); boulder.face('zen', 0.5, 'io'); twig.fx('hearts', { anchor: 'head' }); E.mark('hug'); E.wait(2.0); // a hug
    E.music(null); E.cam.to({ x: 1290, y: 660, zoom: 1.6 }, 0.8); E.wait(1.2);
    // ...hic?
    const peep = (who, fl, p = 1.9) => { who.voice('hic', { pitch: p, gain: 0.8 }); who.imp_({ k: 'hop', amp: 26, dur: 0.22 }); who.squash(-0.1, 0.25); E.at(0.08, () => { fl.tw({ nod: 0.55 }, 0.14, 'out'); E.sfx('ting', { gain: 0.25, pitch: 1.8 }); }); E.at(0.3, () => fl.tw({ nod: 0 }, 0.5, 'elastic')); };
    E.mark('tinyhic'); peep(twig, fl2); twig.face('oh', 0.05, 'big'); E.wait(1.1); twig.tw({ lean: 0 }, 0.2); twig.arms('down'); twig.look(0, 0); E.wait(0.5); boulder.face('chill', 0.3); boulder.look(twig); boulder.sfx('blink'); E.wait(0.6);
    twig.arms('cover'); twig.face('gulp'); E.wait(0.7); peep(twig, fl2, 2.1); twig.face('shock', 0.05); E.wait(1.0); twig.arms('down'); twig.face('deadpan'); toCam(twig, 1.0); // so small it only makes a flower nod
    wide(0.6); tot.laugh(0.9); E.wait(0.4); boulder.tw({ armR: 118 }, 0.4, 'io'); E.wait(0.4); for (const k of [0, 1]) E.at(k * 0.3, () => { boulder.osc('armR', 8, 3.4, 0.3); E.sfx('pat', { at: twig }); twig.squash(0.14, 0.25); }); twig.face('smile', 0.3); E.music('zen'); E.wait(1.0); boulder.arms('down', 0.5, 'io'); boulder.face('zen', 0.5); E.wait(0.6); // there, there

    // =============== SUNSET: Boulder's turn to cure ===============
    E.mark('sunset'); E.scene('bank', { time: 'sunset', tr: 'fade' }); E.music('chill');
    const b2 = E.add('boulder', 1230, undefined, { dir: -1, face: 'zen' }), s2 = stack(b2), o2 = E.prop('orange', 0, 0), c2 = E.prop('leafcup', 0, 0), f2 = E.prop('bloom', 0, 0), tot2 = E.add('tot', 0, 0, { dir: -1, face: 'asleep' });
    [o2, c2, f2].forEach((p, i, a) => { p.attach(i ? a[i - 1] : b2, 'top', { scale: false }); p.layer(3); s2.items.push(p); }); tot2.attach(c2, 'top', { dx: -44, dy: 6, scale: false }); tot2.layer(4); tot2.fx('zzz', { anchor: 'head', dur: 9 });
    const t2 = E.add('twig', 880, undefined, { face: 'smile' }), n2 = E.prop('bloom', 720, GY + 50, { color: '#ffd23f' }), p2 = E.prop('blob', 0, 0, { hide: true });
    E.cam.cut({ x: 1000, y: 540, zoom: 1.25 }); E.cam.to({ zoom: 1.12 }, 10); E.wait(1.5);
    peep(t2, n2); t2.face('oh', 0.05); E.wait(1.0); t2.face('deadpan'); t2.voice('sigh', { gain: 0.6 }); E.wait(0.9);
    b2.face('chill', 0.4, 'io'); b2.look(t2); b2.sfx('blink'); E.wait(0.8); b2.emote('idea', 0.9); E.wait(1.0); // Boulder knows a cure. He has seen a few today
    b2.tw({ armR: 150, armL: 150 }, 1.0, 'io'); b2.face('oh', 0.8, 'io', { mo: 0.5, mw: 0.5 }); t2.face('sus'); t2.look(b2); E.sfx('drumroll', { dur: 1.4, gain: 0.35 }); E.wait(1.5);
    E.mark('bigboo'); b2.face('zen', 0.6, 'io'); b2.voice('ooh', { gain: 0.5, pitch: 0.75 }); E.wait(0.9); b2.face('chill', 0.6, 'io'); E.wait(0.8); b2.arms('down', 0.8, 'io'); b2.face('happy', 0.4); E.wait(0.8); // BOO. (It is a slow blink)
    t2.face('deadpan'); toCam(t2, 1.0); peep(t2, n2); t2.face('oh', 0.05); E.wait(1.0); t2.face('smile'); b2.voice('hmm', { gain: 0.6 }); b2.face('think', 0.3); E.wait(0.8);
    // hold your breath, then: two fingers on a very small nose
    b2.tw({ armR: 76 }, 0.6, 'io'); t2.face('oh'); t2.look(b2); E.wait(0.6); E.sfx('squeak', { pitch: 1.3 }); t2.squash(0.1, 0.3); t2.face('gulp', 0.1, 'back', { bl: 0.8 }); E.wait(0.5);
    E.sfx('inflate', { pitch: 1.4, gain: 0.6 }); t2.tw({ sx: 1.38, sy: 1.24 }, 0.9, 'io'); t2.arms('out', 0.6); E.wait(1.0); b2.face('oh', 0.3, 'io', { mw: 0.4, mo: 0.4 });
    b2.tw({ armR: 20 }, 0.5, 'io'); t2.layer(1500); t2.tw({ y: GY - 190 }, 1.4, 'io'); t2.osc('rot', 6, 0.6, 2.3); b2.tw({ lx: -0.6, ly: -0.5 }, 0.3); E.sfx('slideUp', { gain: 0.25 }); E.mark('balloon2'); E.wait(1.6); // a very small balloon
    t2.face('scared', 0.08); t2.look(0, 1); E.wait(0.6);
    t2.voice('hic', { pitch: 1.9, gain: 0.8 }); E.sfx('pfft', { pitch: 1.6, gain: 0.7 }); t2.tw({ sx: 1, sy: 1 }, 1.0, 'out'); t2.keys('x', [[0.3, 620, 'lin'], [0.6, 500, 'lin'], [0.9, 760, 'lin'], [1.2, 880, 'lin']]); t2.keys('y', [[0.3, 430, 'lin'], [0.6, 660, 'lin'], [0.9, 520, 'lin'], [1.2, GY, 'lin']]); t2.tw({ spin: 1080 }, 1.2, 'lin');
    for (let k = 0; k < 6; k++) E.at(k * 0.2, () => { const q = t2.pos(); E.fx('poof', [q[0], q[1] - 100], { s: 0.6 }); });
    E.wait(1.2); t2.set({ spin: 0 }); t2.layer(0); t2.arms('down'); t2.squash(0.3, 0.4); t2.sfx('land'); t2.face('dizzy'); n2.tw({ nod: 0.5 }, 0.12, 'out'); E.at(0.3, () => n2.tw({ nod: 0 }, 0.5, 'elastic')); b2.look(t2); b2.face('chill', 0.3); E.wait(1.0);
    b2.sfx('blink'); t2.shakeHead(2); E.wait(0.8); peep(t2, n2); t2.face('deadpan', 0.06); E.wait(0.9);
    // a drink of water, then
    { tot2.detach(); tot2.face('oh', 0.1); tot2.layer(1300); tot2.set({ gait: 1 }); tot2.tw({ y: 120 }, 0.4, 'out'); E.sfx('tweet', { gain: 0.5 }); f2.detach(); f2.layer(1300); f2.tw({ y: f2.v('y') - 0 }, 0); c2.detach(); c2.layer(1300); const h = b2.anchor('handR', E.t + 0.6); b2.tw({ armR: 150 }, 0.4, 'io'); f2.attach(o2, 'top', { scale: false }); f2.layer(3); c2.arcTo(h[0], h[1] + 30, 160, 0.6, { land: false }); E.wait(0.6); c2.attach(b2, 'handR', { dy: 30, scale: false, flip: false }); c2.layer(5); s2.items.length = 0; s2.items.push(o2, f2); }
    { const a = f2.anchor('top', E.t + 0.6); tot2.arcTo(a[0], a[1], 60, 0.6, { land: false }); E.at(0.6, () => { tot2.set({ gait: 0 }); tot2.attach(f2, 'top', { scale: false }); tot2.layer(3); tot2.squash(0.2, 0.3); tot2.face('happy'); }); }
    t2.face('gulp'); t2.look(b2); b2.face('happy', 0.3); b2.tw({ armR: 112 }, 0.7, 'io'); E.wait(0.8); c2.tw({ rot: -80 }, 0.5, 'io'); E.wait(0.35);
    { const tp = t2.anchor('top'), m = c2.pos(); c2.set({ fill: 0 }); p2.show(); p2.layer(2000); p2.set({ x: m[0] - 40, y: m[1], size: 0.9 }); p2.tw({ x: tp[0], y: tp[1] + 60 }, 0.3, 'in'); E.wait(0.3); p2.hide(); E.sfx('splash'); E.fx('splash', [tp[0], tp[1] + 60], { s: 1.8 }); t2.squash(0.3, 0.5); t2.face('deadpan', 0.05); E.mark('watered'); } // gently. All of it
    E.wait(0.9); c2.detach(); c2.layer(0); c2.tw({ rot: 0 }, 0.3); c2.arcTo(540, GY + 44, 220, 0.6, { spin: -360 }); b2.arms('down', 0.5, 'io'); b2.look(t2); t2.fx('sweat', { anchor: 'head', n: 3 }); E.wait(0.7); E.sfx('tick'); E.wait(0.7); E.sfx('tick'); t2.face('oh'); t2.look(0, 0); E.wait(0.7); // ...is it gone?
    t2.face('happy', 0.3); t2.look(b2); E.wait(0.5); b2.face('happy'); b2.nod(); E.wait(0.8);
    E.music(null); E.mark('totHic'); tot2.voice('hic', { pitch: 1.5, gain: 0.8 }); E.sfx('tweet', { gain: 0.5, pitch: 1.9 }); tot2.imp_({ k: 'hop', amp: 18, dur: 0.2 }); tot2.face('oh', 0.05, 'big'); f2.tw({ nod: 0.3 }, 0.1); E.at(0.25, () => f2.tw({ nod: 0 }, 0.4, 'elastic')); E.wait(0.5); // peep-hic
    t2.look(tot2); b2.tw({ lx: 0, ly: -1 }, 0.2); b2.face('chill', 0.2); t2.face('oh'); E.cam.to({ x: 1100, y: 460, zoom: 1.3 }, 0.6); E.wait(1.0);
    tot2.voice('hic', { pitch: 1.6, gain: 0.8 }); E.sfx('tweet', { gain: 0.5, pitch: 2 }); tot2.imp_({ k: 'hop', amp: 18, dur: 0.2 }); f2.tw({ nod: 0.3 }, 0.1); E.at(0.25, () => f2.tw({ nod: 0 }, 0.4, 'elastic')); E.wait(0.7); tot2.face('deadpan'); toCam(tot2, 0.9);
    E.music('love'); t2.laugh(1.3); b2.laugh(1.4, { face: 'laugh' }); E.wait(0.9); peep(t2, n2); E.wait(0.7); tot2.voice('hic', { pitch: 1.6, gain: 0.8 }); tot2.imp_({ k: 'hop', amp: 18, dur: 0.2 }); tot2.face('happy'); E.wait(0.9);
    E.end(tot2);
  },
};
