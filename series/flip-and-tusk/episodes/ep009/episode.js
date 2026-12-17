// Flip & Tusk, episode 9: The Egg
module.exports = {
  title: 'The Egg',
  description: 'A giant spotted egg bounces into Flip\'s life and he can only think of one thing: breakfast! But the egg is unbreakable, Tusk thinks it is a baby, and what hatches out thinks Flip is its mama... until the real mama shows up. And she is BIG.',
  tags: 'flip and tusk, funny cartoon, cartoon for kids, no dialogue cartoon, penguin cartoon, walrus, egg, baby penguin, slapstick, funny animation, kids cartoon, silent cartoon, tiny wiggle tv',
  thumb: { t: 90.6, text: 'MAMA?!', pos: 'top' },
  build(E, T) {
    const GY = T.GY, K = T.K, INK = K.INK;

    // ---------------- props drawn for this episode ----------------
    const eggP = (q) => { q.beginPath(); q.moveTo(0, -190); q.bezierCurveTo(60, -190, 82, -90, 76, -56); q.bezierCurveTo(70, -10, 30, 0, 0, 0); q.bezierCurveTo(-30, 0, -70, -10, -76, -56); q.bezierCurveTo(-82, -90, -60, -190, 0, -190); q.closePath(); };
    const ZZ = [...Array(9)].map((_, i) => [-84 + i * 21, -96 + (i % 2 ? -18 : 10)]);
    const SPOTS = [[-38, -150, 17, 13], [26, -160, 12, 10], [44, -104, 19, 15], [-50, -82, 14, 12], [-8, -118, 11, 9], [10, -52, 20, 14], [-40, -34, 12, 9], [56, -48, 9, 8]];
    const eggBody = (c) => { K.blob(c, eggP, '#fff4d6', { sh: [-10, -8], dark: '#f0dcae' }); c.save(); eggP(c); c.clip(); for (const [x, y, rx, ry] of SPOTS) K.ell(c, x, y, rx, ry, '#5fb8e6'); K.ell(c, -30, -150, 10, 24, 'rgba(255,255,255,.7)', null, 0, 0.5); c.restore(); eggP(c); K.paint(c, null, INK, 6); };
    const zig = (c, n = 8) => { c.beginPath(); c.moveTo(ZZ[0][0], ZZ[0][1]); for (let i = 1; i <= n; i++) c.lineTo(ZZ[i][0], ZZ[i][1]); };
    const half = (c, top) => { c.beginPath(); c.moveTo(ZZ[0][0], ZZ[0][1]); for (let i = 1; i < 9; i++) c.lineTo(ZZ[i][0], ZZ[i][1]); c.lineTo(100, top ? -220 : 30); c.lineTo(-100, top ? -220 : 30); c.closePath(); };
    const shellPart = (c, top) => { c.save(); half(c, top); c.clip(); eggBody(c); c.restore(); c.save(); eggP(c); c.clip(); zig(c); K.paint(c, null, INK, 6); c.restore(); };
    E.defProp('bigegg', { w: 150, h: 190, params: { crack: 0, glow: 0 }, draw(c, P) {
      if (P.glow > 0.02) K.glow(c, 0, -96, 230 * P.glow, '#fff3a0', 0.75 * Math.min(1, P.glow));
      eggBody(c);
      if (P.crack > 0.02) { const n = Math.max(1, Math.ceil(P.crack * 8)); c.save(); eggP(c); c.clip(); zig(c, n); if (P.glow > 0.02) { K.paint(c, null, INK, 13); K.paint(c, null, '#fff6a0', 6); } else K.paint(c, null, INK, 5); c.restore();
        if (P.glow > 0.3) for (let i = 1; i < n; i += 2) { const [x, y] = ZZ[i], L = (40 + 30 * Math.sin(P.t * 9 + i)) * P.glow; c.globalAlpha = 0.6 * Math.min(1, P.glow); K.line(c, [[x, y - 8], [x + (x / 80) * L * 0.5, y - 8 - L]], '#fff6a0', 7); c.globalAlpha = 1; } }
    } });
    E.defProp('shellbot', { w: 150, h: 100, draw(c) { shellPart(c, false); } });
    E.defProp('shelltop', { w: 150, h: 100, shadow: false, draw(c) { c.translate(0, 92); shellPart(c, true); } });
    E.defProp('halfanvil', { w: 120, h: 140, draw(c, P) { const s = P.opts.side; c.save(); c.beginPath(); c.moveTo(0, -150); for (let i = 0; i < 6; i++) c.lineTo((i % 2 ? 10 : -10), -150 + i * 30); c.lineTo(s * 160, 10); c.lineTo(s * 160, -150); c.closePath(); c.clip(); E.props.anvil.draw(c, P); c.restore(); c.beginPath(); c.moveTo(0, -138); for (let i = 1; i < 6; i++) c.lineTo((i % 2 ? 10 : -10), -138 + i * 27); K.paint(c, null, INK, 5); } });
    // frying pan: origin = end of the handle, the pan is to the right
    E.defProp('pan', { w: 300, h: 50, anchors: () => ({ center: [180, -20], top: [180, -34] }), draw(c) {
      K.line(c, [[0, -6], [92, -18]], INK, 22); K.line(c, [[0, -6], [92, -18]], '#8a5228', 12);
      K.blob(c, (q) => { q.beginPath(); q.moveTo(82, -28); q.lineTo(278, -28); q.quadraticCurveTo(272, 6, 244, 8); q.lineTo(116, 8); q.quadraticCurveTo(88, 6, 82, -28); q.closePath(); }, '#3b3f58', { sh: [0, -6] });
      K.ell(c, 180, -28, 98, 15, '#6a7088', INK, 5); K.ell(c, 172, -30, 60, 7, 'rgba(255,255,255,.18)');
    } });
    E.defProp('fork', { w: 40, h: 150, shadow: false, draw(c) { K.line(c, [[0, 0], [0, -100]], INK, 14); K.line(c, [[0, 0], [0, -100]], '#cfd8e8', 7); K.rr(c, -22, -118, 44, 20, 6, '#cfd8e8', INK, 4); for (const x of [-16, 0, 16]) { K.line(c, [[x, -116], [x, -150]], INK, 9); K.line(c, [[x, -116], [x, -150]], '#cfd8e8', 4); } } });
    E.defProp('bib', { w: 120, h: 110, shadow: false, stretch: false, draw(c) { K.blob(c, (q) => { q.beginPath(); q.moveTo(-50, -100); q.lineTo(50, -100); q.lineTo(66, 0); q.quadraticCurveTo(0, 16, -66, 0); q.closePath(); }, '#ffffff', { sh: [8, 0], dark: '#dfe6f2' }); for (const x of [-34, 0, 34]) K.line(c, [[x, -96], [x * 1.3, -4]], '#ff6b6b', 6); K.ell(c, -56, -104, 16, 10, '#ffffff', INK, 4); K.ell(c, 56, -104, 16, 10, '#ffffff', INK, 4); } });
    E.defProp('match', { w: 30, h: 90, shadow: false, params: { fire: 0 }, draw(c, P) { K.line(c, [[0, 0], [0, -70]], INK, 11); K.line(c, [[0, 0], [0, -70]], '#f2cf8e', 5); K.ell(c, 0, -76, 9, 12, '#e0483e', INK, 4); if (P.fire > 0.05) { const f = P.fire, h = (46 + 6 * Math.sin(P.t * 30)) * f; K.glow(c, 0, -90, 90 * f, '#ffb347', 0.5); c.beginPath(); c.moveTo(-12 * f, -80); c.quadraticCurveTo(-14 * f, -80 - h * 0.6, Math.sin(P.t * 20) * 4, -80 - h); c.quadraticCurveTo(14 * f, -80 - h * 0.6, 12 * f, -80); c.closePath(); K.paint(c, '#ffb21f', INK, 4); } } });
    // knitted baby bonnet, same wool as Tusk's hat
    E.defProp('bonnet', { w: 120, h: 70, shadow: false, stretch: false, draw(c) { K.blob(c, (q) => { q.beginPath(); q.moveTo(-58, 0); q.bezierCurveTo(-62, -74, 62, -74, 58, 0); q.closePath(); }, '#1fb5a3', { sh: [8, -6] }); for (let i = -1; i <= 1; i++) K.line(c, [[i * 22, -8], [i * 14, -46]], '#16857a', 4); K.rr(c, -64, -14, 128, 22, 11, '#fff6e0', INK, 5); K.ell(c, 0, -62, 17, 17, '#fff6e0', INK, 5); } });

    // ---------------- little pictures for thought bubbles ----------------
    const rigPic = (c, name, x, y, s, face, o = {}) => { const r = T.RIG[name]({ t: 0, seed: 1, F: { ...K.faceOf(face), ...(o.F || {}) }, blink: 0, armL: o.armL === undefined ? 12 : o.armL, armR: o.armR === undefined ? 12 : o.armR, walk: 0, gait: 0, turn: o.turn === undefined ? 0.4 : o.turn, vx: 0, vy: 0, red: 0, frost: 0, soot: 0, look: o.look }); c.save(); c.translate(x, y); c.scale(s * (o.flip || 1), s); r.draw(c); c.restore(); };
    const panPic = (c, t) => { // a frying pan with a giant fried egg
      for (let i = 0; i < 3; i++) { const x = -50 + i * 50, w = Math.sin(t * 5 + i) * 8; c.beginPath(); c.moveTo(x, -20); c.bezierCurveTo(x + 14 + w, -40, x - 14 - w, -56, x + w, -78); K.paint(c, null, 'rgba(255,255,255,.95)', 7); }
      K.line(c, [[-150, 40], [-88, 28]], INK, 20); K.line(c, [[-150, 40], [-88, 28]], '#8a5228', 11);
      K.ell(c, 10, 30, 104, 34, '#3b3f58', INK, 6); K.ell(c, 10, 24, 90, 26, '#6a7088');
      K.blob(c, (q) => K.smooth(q, [[-60, 22], [-40, 2], [0, 6], [40, -4], [74, 14], [56, 40], [10, 44], [-40, 42]]), '#ffffff', { sh: [0, -5], dark: '#e6ecf5', lw: 5 });
      K.blob(c, (q) => { q.beginPath(); q.ellipse(8, 18, 26, 20, 0, 0, T.TAU); }, '#ffb21f', { sh: [-5, -5], lw: 5 }); K.ell(c, 0, 12, 7, 5, 'rgba(255,255,255,.8)');
      K.twinkle(c, 70, -40, 14 + 5 * Math.sin(t * 7), '#fff8c9', t);
    };
    const babyPic = (c, t) => { // Tusk cradling the egg like a baby
      K.heart(c, -92, -50, 13 + 3 * Math.sin(t * 8), '#ff4f8b', INK, 4); K.heart(c, 96, -40, 10 + 3 * Math.sin(t * 8 + 2), '#ff4f8b', INK, 4);
      rigPic(c, 'tusk', 0, 150, 0.44, 'love', { armL: 100, armR: 100, turn: 0 });
      c.save(); c.translate(0, 128); c.scale(1.3, 1.3); c.rotate(Math.sin(t * 3) * 0.18);
      K.blob(c, (q) => { q.beginPath(); q.ellipse(0, -6, 54, 34, 0, 0, T.TAU); }, '#ffb3c8', { sh: [0, -6], lw: 5 });
      c.scale(0.36, 0.36); c.translate(0, 40); eggBody(c); K.ell(c, -22, -120, 9, 11, INK); K.ell(c, 22, -120, 9, 11, INK); c.beginPath(); c.arc(0, -100, 18, 0.2, Math.PI - 0.2); K.paint(c, null, INK, 7); c.translate(0, -170); E.props.bonnet.draw(c, {}); c.restore();
    };
    const satPic = (c, t) => { // "he sat on me": Tusk sitting on the egg, the egg squashed
      c.save(); c.translate(0, 95); c.scale(0.62, 0.62 * (0.8 + 0.08 * Math.sin(t * 8))); eggBody(c); K.ell(c, -24, -60, 8, 8, INK); K.ell(c, 24, -60, 8, 8, INK); c.beginPath(); c.arc(0, -32, 16, Math.PI + 0.3, -0.3); K.paint(c, null, INK, 6); c.restore();
      rigPic(c, 'tusk', 0, 12 + Math.sin(t * 8) * 4, 0.34, 'asleep', { turn: 0 });
      K.text(c, 'Z', 60, -80 - (t * 20 % 20), 30, '#fff', INK, 7);
    };

    // ---------------- helpers ----------------
    const chickLook = { body: '#8d9fc4', belly: '#f4f7fd', brow: '#d3dcee', beak: '#ffb84d' };
    const momLook = { body: '#463a6e', belly: '#fff8ee', brow: '#ff86b8', beak: '#ff8a1f' };
    const peep = (e, name, o = {}) => e.voice(name, { pitch: 1.95, gain: 0.75, ...o });
    const toddle = (e, x, dur) => { // tiny quick steps for the chick
      const x0 = e.v('x'), d = x - x0; dur = dur || Math.abs(d) / 230; e.turn(Math.sign(d) || 1); const ph = e.v('walk'), cyc = Math.abs(d) / 46;
      e.T('x').add(E.t, E.t + dur, x0, x, 'io'); e.T('walk').add(E.t, E.t + dur, ph, ph + cyc, 'io'); e.T('gait').add(E.t, E.t + 0.1, e.v('gait'), 1, 'out'); e.T('gait').add(E.t + dur - 0.08, E.t + dur + 0.05, 1, 0, 'out');
      const n = Math.max(1, Math.round(cyc * 2)); for (let i = 0; i < n; i++) E.sfx('pat', { dt: (dur * (i + 0.5)) / n, gain: 0.28, pitch: 1.8, at: e }); e.last = dur; return e;
    };
    const drool = (e, dur = 1) => E.custom((c, t, S) => { const m = S.anchor(e, 'mouth'), k = ((t * 1.2) % 1); K.line(c, [[m[0] + 10, m[1] + 6], [m[0] + 10, m[1] + 18 + k * 40]], '#bfeaff', 9); K.ell(c, m[0] + 10, m[1] + 22 + k * 40, 9, 11, '#bfeaff', INK, 3); }, { z: 5000, front: true, dur });
    const knock = (x, n, o = {}) => { for (let i = 0; i < n; i++) E.sfx('thud', { dt: (o.gap || 0.2) * i, pitch: o.pitch || 2.2, gain: o.gain || 0.5, at: x }); };
    const stomp = (who, dx, o = {}) => { who.tw({ x: who.v('x') + dx, walk: who.v('walk') + 0.5 }, 0.5, 'io'); who.tw({ gait: 1 }, 0.1); E.at(0.45, () => { E.sfx('thud', { pitch: 0.45, gain: 1 }); E.sfx('boom', { gain: 0.35, pitch: 0.6 }); E.cam.shake(o.shake || 20, 0.4); }); };

    // =============== COLD OPEN: incoming! ===============
    E.scene('slope');
    const rock = E.prop('rock', 1560);
    const flip = E.add('flip', 1380, undefined, { dir: -1 });
    const egg = E.prop('bigegg', -250, GY - 420, { size: 1.2 });
    E.music('stroll'); E.cam.cut({ x: 1250, y: 800, zoom: 1.6 });
    flip.face('whistle'); flip.walkTo(1180, 1.0, { keepDir: true }); flip.voice('hum', { dur: 0.9 }); flip.fx('notes', { anchor: 'head', dur: 1 });
    E.sfx('boing', { dt: 0.3, gain: 0.35, at: 0 }); E.sfx('boing', { dt: 0.75, gain: 0.55, at: 200 });
    E.wait(1.0);
    E.music(null); flip.face('oh', 0.1); flip.look(-1, -0.4); flip.tw({ armL: 40, armR: 40 }, 0.15); E.cam.to({ x: 900, y: 600, zoom: 1.0 }, 0.35, 'out');
    egg.arcTo(380, GY, 140, 0.42, { sfx: 'boing', dust: true, squash: 0.35 }); egg.tw({ spin: 300 }, 0.42, 'lin');
    E.wait(0.42);
    egg.arcTo(820, GY, 260, 0.48, { sfx: 'boing', squash: 0.35 }); egg.tw({ spin: 640 }, 0.48, 'lin');
    E.at(0.1, () => flip.take('shock', { sweat: true }));
    E.wait(0.48);
    egg.arcTo(1180, GY - 27, 230, 0.42, { land: false }); egg.tw({ spin: 720 }, 0.42, 'lin'); E.sfx('whistleUp', { gain: 0.4 });
    E.at(0.2, () => { flip.face('scared', 0.06); flip.arms('cover', 0.08); });
    E.wait(0.42); E.mark('splat');
    flip.flatten(); flip.arms('down', 0); egg.squash(0.3, 0.4); E.sfx('crash'); E.sfx('boing', { gain: 0.6 }); E.cam.shake(30, 0.5); E.fx('impact', [1180, GY - 60], { s: 1.3 }); E.cam.punch(flip, 1.7, { anchor: 'feet', dy: -110 });
    E.wait(0.9);
    egg.rollTo(1395, 0.8, 'out'); E.sfx('roll', { gain: 0.6 }); E.cam.to({ x: 1260, y: 640, zoom: 1.45 }, 0.8);
    E.wait(0.8); egg.tw({ spin: 720 }, 0.2); E.sfx('thud', { gain: 0.4 }); egg.osc('rot', 7, 3, 1.2);
    E.wait(0.5);
    flip.unflatten(); E.wait(0.45); flip.face('dizzy'); flip.osc('rot', 7, 1.5, 0.9); E.sfx('tweet', { gain: 0.5 }); flip.fx('stars', { anchor: 'head', dur: 1 }); E.wait(1.0);
    flip.shakeHead(3); E.wait(0.7);
    flip.turn('right'); flip.face('oh'); flip.look(egg); E.sfx('blink'); E.cam.to({ x: 1290, y: 600, zoom: 1.7 }, 0.3); E.wait(0.5);
    flip.face('think'); flip.think(panPic, 1.9, { w: 340, h: 240 }); E.sfx('sparkle', { gain: 0.5 }); E.wait(1.0);
    flip.face('yum', 0.2); drool(flip, 1.4); E.sfx('drip', { dt: 0.2 }); E.sfx('drip', { dt: 0.8 }); E.wait(1.1);
    E.backdrop('speed', { color: '#ffb52e', only: [flip] }); E.cam.punch(flip, 2.7); flip.snicker(1.1); E.sfx('sting', { gain: 0.5 });
    E.wait(1.2); E.backdrop(null);
    E.title();

    // =============== ACT 1: breakfast, attempt 1: the mallet ===============
    E.mark('mallet'); E.scene('floe');
    const f1 = E.add('flip', 700), egg1 = E.prop('bigegg', 1060, GY, { size: 1.2 });
    E.music('scheme'); E.cam.cut({ x: 860, y: 620, zoom: 1.35 });
    const mallet = E.prop('mallet', 0, 0); mallet.hide();
    f1.face('scheme'); f1.snicker(0.8); E.wait(0.9);
    f1.hold(mallet, 'R', { arm: 30 }); mallet.pop(1, 0.25); f1.face('determined'); E.sfx('tada', { gain: 0.35 }); E.wait(0.7);
    f1.walkTo(600, 0.5, { keepDir: true }).w(0.1);
    f1.tw({ armR: 170 }, 0.35, 'antic'); mallet.tw({ rot: -50 }, 0.35, 'antic'); E.sfx('windup'); f1.tw({ lean: -0.15 }, 0.35); E.music(null); E.cam.to({ x: 820, y: 600, zoom: 1.2 }, 0.4);
    E.wait(0.7);
    f1.tw({ armR: 80, lean: 0.15 }, 0.1, 'snap'); mallet.tw({ rot: 88 }, 0.1, 'snap'); E.sfx('whoosh');
    E.wait(0.1);
    egg1.squash(0.35, 0.5); E.sfx('boing'); E.sfx('clang', { gain: 0.5 }); E.fx('impact', [975, GY - 150], { s: 1.1 }); E.cam.shake(16, 0.3);
    mallet.detach(); mallet.set({ rot: 0 }); mallet.tw({ x: 610 }, 0.55, 'out'); mallet.keys('y', [[0.55, -250, 'out']]); mallet.tw({ spin: 540 }, 0.55, 'lin'); E.sfx('whistleUp', { gain: 0.5 });
    f1.tw({ lean: 0, armR: 12 }, 0.3, 'back'); f1.face('oh');
    E.wait(0.3); f1.look(0, -1); E.cam.to({ x: 620, y: 560, zoom: 1.5 }, 0.4); E.wait(0.8);
    f1.face('deadpan', 0.1, 'io', { ly: -0.6 }); E.wait(0.5); f1.tw({ turn: 0 }, 0.1); f1.face('gulp', 0.1, 'io', { lx: 0, ly: 0 }); f1.voice('gulp'); E.wait(0.6);
    mallet.keys('y', [[0.3, GY - 290, 'in']]); mallet.tw({ spin: 900 }, 0.3, 'lin'); E.sfx('fall', { gain: 0.5 });
    E.wait(0.3);
    f1.tw({ turn: 0.55 }, 0); f1.bonk({ dur: 1.4 }); E.sfx('clang', { gain: 0.4 }); mallet.keys('y', [[0.25, GY - 140, 'out'], [0.5, GY, 'in']]); mallet.tw({ x: 380, rot: -90 }, 0.5); E.cam.to({ x: 760, y: 600, zoom: 1.3 }, 0.3);
    E.wait(0.5); E.sfx('thud', { gain: 0.6 });
    E.wait(1.0);
    f1.face('angry'); f1.shakeHead(2); E.wait(0.7);

    // ---- attempt 2: from a height ----
    E.mark('drop'); E.music('scheme');
    const blkA = E.prop('iceblock', 470, GY), blkB = E.prop('iceblock', 470, GY - 300); blkA.hide(); blkB.hide();
    E.cam.cut({ x: 860, y: 420, zoom: 0.82 });
    blkA.pop(1, 0.3); E.wait(0.25); blkB.pop(1, 0.3); E.wait(0.4);
    f1.walkTo(980, 0.6).w();
    f1.turn('right'); f1.arms('carry'); egg1.attach(f1, 'top', { dy: 10 }); egg1.layer(3); f1.squash(0.2, 0.4); E.sfx('stretch'); f1.face('determined', 0.1, 'io', { sm: -0.4 }); f1.voice('oof', { pitch: 1.1 });
    E.wait(0.5); f1.layer(400);
    f1.jumpTo(560, GY - 300, 200, 0.55).w(0.1); f1.jumpTo(560, GY - 600, 200, 0.55).w(0.15);
    f1.walkTo(600, 0.3).w(0.1); f1.turn('right'); f1.face('scheme'); f1.look(0.6, 1); E.cam.to({ x: 760, y: 280, zoom: 0.95 }, 0.5); E.wait(0.7);
    f1.arms([60, 60], 0.2); egg1.detach(); egg1.tw({ x: 730, y: GY - 700 }, 0.15); E.wait(0.15); f1.face('grin'); f1.snicker(0.6); E.wait(0.6);
    f1.arms('up', 0.08); f1.face('scheme'); egg1.fallTo(GY, 0.55, { squash: 0.6, sfx: 'boing', shake: 10 }); E.sfx('fall', { gain: 0.5 }); E.cam.to({ x: 800, y: 500, zoom: 0.82 }, 0.4);
    E.wait(0.55);
    E.sfx('crash', { gain: 0.4 }); f1.look(0.5, 1); E.wait(0.12);
    egg1.keys('y', [[0.6, -400, 'out']]); egg1.tw({ x: 600, spin: 360 }, 0.6, 'lin'); E.sfx('boing', { pitch: 0.8 }); E.sfx('whistleUp');
    f1.face('oh'); E.at(0.2, () => f1.look(0, -1));
    E.wait(0.7);
    E.cam.to({ x: 600, y: 120, zoom: 1.6 }, 0.4); f1.face('oh', 0.1, 'io', { ly: -1 }); E.wait(0.9);
    f1.face('smile', 0.2, 'io', { lx: 0, ly: 0 }); f1.voice('phew'); f1.tw({ turn: 0 }, 0.12); f1.arms('hips'); E.wait(0.8);
    E.sfx('fall', { gain: 0.8 }); f1.face('gulp', 0.1, 'io', { ly: -1 }); E.wait(0.35);
    egg1.set({ spin: 0, x: 600 }); egg1.keys('y', [[0.3, GY - 600 - 22, 'in']]); E.wait(0.3);
    f1.tw({ turn: 0.55 }, 0); f1.flatten(); egg1.squash(0.25, 0.4); E.cam.shake(26, 0.4); E.fx('impact', [600, GY - 610], { s: 1.2 }); E.sfx('boing', { pitch: 0.7 });
    E.wait(0.6);
    egg1.arcTo(1060, GY, 120, 0.7, { sfx: 'boing' }); egg1.tw({ spin: 360 }, 0.7); E.cam.to({ x: 820, y: 420, zoom: 1.0 }, 0.6);
    E.wait(0.9); egg1.osc('rot', 6, 3, 1); E.sfx('ting', { gain: 0.5 });
    // the pancake flutters down like a leaf
    f1.tw({ x: 760 }, 0.4, 'in'); E.sfx('slideDown', { gain: 0.5 }); E.wait(0.4);
    f1.keys('y', [[1.6, GY, 'lin']]); f1.osc('x', 70, 0.9, 1.6); f1.osc('rot', 22, 0.9, 1.6, { ph: 1.5 }); E.sfx('swish', { gain: 0.4, dt: 0.2 }); E.sfx('swish', { gain: 0.4, dt: 0.75 }); E.sfx('swish', { gain: 0.4, dt: 1.3 }); E.sfx('harp', { gain: 0.3 });
    E.wait(1.6); E.sfx('splat', { gain: 0.5 }); f1.fx('dust', { anchor: 'feet' }); E.wait(0.5);
    f1.layer(0); f1.unflatten(); E.cam.to({ x: 900, y: 600, zoom: 1.3 }, 0.4); E.wait(0.5); f1.face('rage'); f1.rage(1.0); E.wait(1.0); f1.calm(0.3);

    // ---- attempt 3: the anvil ----
    E.mark('anvil'); E.music('sneak');
    const anvil = E.prop('anvil', 1060, 330); anvil.hide();
    E.cam.cut({ x: 900, y: 470, zoom: 0.9 }); blkA.hide(); blkB.hide(); mallet.hide();
    const r1 = E.rope([anvil, 'top'], [1060, -500], { color: '#e8d6a8', w: 4 });
    f1.face('scheme'); f1.walkTo(560, 0.8);
    E.wait(0.1); anvil.show(); anvil.set({ y: -300 }); anvil.tw({ y: 330 }, 0.7, 'out'); E.sfx('creak', { gain: 0.6, dt: 0.3 });
    E.wait(0.8);
    const r2 = E.rope([f1, 'handR'], [1060, -500], { color: '#e8d6a8', w: 4, slack: 20 }); f1.turn('right'); f1.arms([12, 110], 0.15); E.sfx('pop');
    anvil.osc('rot', 3, 1, 2); E.wait(0.6);
    f1.face('scheme'); f1.look(1, -0.4); E.wait(0.5); f1.face('grin'); f1.voice('snicker', { dur: 0.6 }); f1.bounce(6, 6, 0.6); E.wait(0.7);
    E.music(null); f1.tw({ armR: 160 }, 0.15, 'back'); r2.t1 = E.t; E.sfx('snap'); f1.face('joy', 0.1);
    anvil.fallTo(GY - 228, 0.4, { squash: 0, sfx: 'clang', shake: 0, dust: false }); E.sfx('fall', { gain: 0.7 }); E.cam.to({ x: 1020, y: 560, zoom: 1.05 }, 0.35);
    E.wait(0.4);
    r1.t1 = E.t; anvil.hide(); egg1.squash(0.3, 0.5); E.sfx('crash'); E.sfx('clang', { gain: 0.6, pitch: 0.8 }); E.cam.shake(34, 0.5); E.fx('impact', [1060, GY - 230], { s: 1.6 });
    const hL = E.prop('halfanvil', 1060, GY - 228, { side: -1 }), hR = E.prop('halfanvil', 1060, GY - 228, { side: 1 });
    hL.tw({ x: 330, rot: -380 }, 0.6, 'lin'); hL.keys('y', [[0.25, GY - 520, 'out'], [0.6, GY, 'in']]); hR.tw({ x: 1760, rot: 380 }, 0.6, 'lin'); hR.keys('y', [[0.25, GY - 480, 'out'], [0.6, GY, 'in']]); E.at(0.15, () => { f1.squash(0.35, 0.5); f1.face('scared', 0.05); });
    E.at(0.6, () => { E.sfx('thud'); E.sfx('thud', { dt: 0.06 }); E.fx('dust', [330, GY], { s: 1.2 }); E.fx('dust', [1760, GY], { s: 1.2 }); E.cam.shake(14, 0.3); });
    E.wait(1.0);
    egg1.fx('sparkle', { n: 7, r: 140, s: 1.3 }); E.sfx('ting'); E.sfx('sparkle', { gain: 0.5 }); E.wait(0.8);
    E.cam.punch(f1, 2.0); f1.face('shock', 0.08, 'big', { mo: 1.4 }); E.sfx('take'); f1.squash(-0.2, 0.4); E.wait(0.8);
    f1.face('deadpan'); f1.tw({ turn: 0 }, 0.1); E.wait(1.0);
    f1.tw({ turn: 0.55 }, 0.1);
    // knock knock...
    E.mark('knock'); E.cam.to({ x: 960, y: 640, zoom: 1.6 }, 0.6); f1.walkTo(880, 0.8).w(0.2);
    f1.face('sus'); f1.look(1, 0); f1.tw({ lean: 0.2 }, 0.3); E.wait(0.5);
    const rap = (pattern) => { let tt = 0; for (const g of pattern) { const at = tt; E.at(at, () => { f1.tw({ armR: 110 }, 0.05, 'snap'); E.at(0.06, () => { f1.tw({ armR: 80 }, 0.06); E.sfx('thud', { pitch: 2.0, gain: 0.6 }); egg1.squash(0.04, 0.12); }); }); tt += g; } return tt; };
    E.wait(rap([0.32, 0.16, 0.16, 0.32, 0.6]));
    f1.arms('down', 0.2); E.wait(0.7);
    E.sfx('thud', { pitch: 3.0, gain: 0.35 }); egg1.jitter(2, 0.15); E.wait(0.4); E.sfx('thud', { pitch: 3.0, gain: 0.35 }); egg1.jitter(2, 0.15); // ...two knocks from inside
    E.wait(0.5);
    f1.face('gulp', 0.08, 'big'); f1.tw({ lean: 0 }, 0.3); E.cam.punch(f1, 2.3); E.sfx('heartbeat'); E.wait(0.5);
    f1.tw({ turn: 0 }, 0.6); f1.face('scared', 0.6, 'io', { lx: 0 }); E.wait(1.0); // slowly looks at us
    E.sfx('thump', { gain: 0.9 }); E.cam.shake(8, 0.2); E.wait(0.5); E.sfx('thump', { gain: 1 }); E.cam.shake(10, 0.2); f1.tw({ turn: 0.55 }, 0.1); f1.jitter(5, 0.6);

    // =============== ACT 2: Tusk sees a baby ===============
    E.mark('tusk'); E.cam.wide(0.4); E.music('stroll');
    const tusk = E.add('tusk', 2150, undefined, { dir: -1 });
    tusk.walkTo(1500, 1.6); f1.turn('right'); f1.face('oh');
    E.wait(1.6);
    tusk.face('oh'); tusk.look(egg1); tusk.sfx('blink'); E.cam.to({ x: 1250, y: 400, zoom: 1.1 }, 0.4); E.music(null); E.wait(0.6);
    tusk.face('love', 0.14, 'big'); tusk.voice('aww'); tusk.fx('hearts', { anchor: 'head' }); E.music('love');
    tusk.think(babyPic, 2.2, { w: 360, h: 270 }); E.wait(2.3);
    tusk.walkTo(1270, 0.7).w(); f1.face('angry', 0.2);
    tusk.tw({ lean: 0.2 }, 0.3); tusk.arms('hug', 0.3); E.wait(0.3);
    egg1.attach(tusk, 'feet', { dx: 40, dy: -25 }); egg1.layer(3); E.sfx('pop'); tusk.tw({ lean: 0 }, 0.3); tusk.arms([25, 25], 0.3);
    E.cam.to({ x: 1200, y: 480, zoom: 1.45 }, 0.4);
    egg1.osc('rot', 10, 0.8, 2.4); tusk.osc('rot', 3, 0.8, 2.4); tusk.voice('hum', { dur: 2 }); tusk.fx('notes', { anchor: 'head', dur: 2 }); tusk.face('joy');
    E.wait(1.0);
    const bon = E.prop('bonnet', 0, 0); bon.hide(); E.wait(0.4); bon.attach(egg1, 'top', { dy: 18 }); bon.layer(4); bon.pop(1, 0.3); E.sfx('sparkle', { gain: 0.5 }); E.wait(1.0);
    // Flip objects
    E.cam.to({ x: 1050, y: 560, zoom: 1.2 }, 0.3); E.music(null); f1.runTo(960, 0.3).w(0.1);
    f1.face('angry'); f1.arms('point'); f1.hop(2, 40, 0.22); f1.voice('hey'); E.wait(0.5);
    f1.think(panPic, 1.4); f1.face('yum'); E.wait(1.4);
    tusk.face('angry', 0.1); tusk.look(f1); tusk.shakeHead(2); tusk.voice('grumble', { dur: 0.6 }); E.wait(0.8);
    tusk.face('smile'); tusk.tw({ armR: 128 }, 0.2); E.wait(0.2);
    for (let i = 0; i < 3; i++) E.at(i * 0.3, () => { tusk.tw({ armR: 92 }, 0.08, 'snap'); E.at(0.1, () => tusk.tw({ armR: 128 }, 0.12)); E.at(0.08, () => { f1.squash(0.25 + i * 0.12, 0.25); E.sfx('pat', { pitch: 0.8 }); }); });
    E.wait(0.9); f1.set({ sy: 0.6 }); f1.face('deadpan'); E.wait(0.6);
    tusk.arms([25, 25], 0.2); tusk.turn('right'); tusk.face('joy'); E.music('lullaby'); tusk.walkTo(2350, 2.8); tusk.voice('hum', { dur: 1.5 });
    E.wait(0.8); f1.tw({ sy: 1 }, 0.3, 'back'); E.sfx('pop'); f1.face('angry'); E.cam.on(f1, 1.8, 0.3);
    E.wait(0.6); f1.emote('idea'); f1.face('scheme'); E.wait(1.1);

    // =============== ACT 3: the hen and the swap ===============
    E.mark('hen'); E.scene('igloo', { iglooX: 1700, tr: 'fade' });
    const tk = E.add('tusk', 1160, undefined, { dir: -1 });
    const egg2 = E.prop('bigegg', 1160, GY); egg2.layer(-200);
    const bon2 = E.prop('bonnet', 0, 0); bon2.attach(egg2, 'top', { dy: 18 }); bon2.layer(-199);
    const bucket = E.prop('bucket', 1380, GY, { fish: 3 });
    const fire = E.prop('campfire', 300, GY, { lit: 0 });
    E.music('lullaby'); E.cam.cut({ x: 1160, y: 560, zoom: 1.4 });
    tk.face('joy'); tk.jumpTo(1160, GY - 110, 120, 0.5).w();
    tk.osc('rot', 6, 3, 1.0); tk.squash(0.12, 0.6); E.sfx('wobble', { gain: 0.5 }); tk.voice('hum', { dur: 1 }); E.wait(1.0); // fluffs like a hen
    tk.face('happy'); tk.fx('notes', { anchor: 'head', dur: 2.2 }); tk.voice('hum', { dur: 2 }); tk.osc('rot', 3, 0.7, 2.2); E.cam.to({ x: 1160, y: 520, zoom: 1.2 }, 2.2);
    E.wait(0.9); tk.voice('yawn'); tk.face('sleepy', 0.5); E.wait(0.8);
    tk.face('asleep', 0.4); tk.fx('zzz', { anchor: 'head', dur: 14 }); tk.voice('snore', { gain: 0.6 });
    E.wait(0.8);
    // Flip sneaks in with a snowball
    const f2 = E.add('flip', -200), sb = E.prop('snowball', 0, 0);
    f2.hold(sb, 'R', { arm: 40 }); sb.set({ size: 0.85 });
    E.music('sneak'); E.cam.to({ x: 760, y: 560, zoom: 1.1 }, 0.6);
    f2.face('scheme'); f2.sneakTo(820, 2.0).w();
    E.cam.to({ x: 1020, y: 620, zoom: 1.6 }, 0.5); f2.face('determined'); f2.look(1, 0.6); tk.voice('snore', { gain: 0.6 }); E.wait(0.7);
    sb.detach(); sb.tw({ x: 900, y: GY }, 0.2); sb.set({ rot: 0 }); f2.arms('reach'); f2.tw({ lean: 0.25 }, 0.3); E.wait(0.4);
    // the swap
    E.music(null); E.sfx('drumroll', { dur: 1.4, gain: 0.5 });
    egg2.tw({ x: 1000 }, 1.2, 'io'); sb.tw({ x: 1160 }, 1.2, 'io'); sb.rollTo(1160, 1.2); f2.tw({ x: 800 }, 1.2); tk.tw({ y: GY - 85 }, 1.2, 'in');
    sb.layer(-200); f2.face('gulp', 0.1, 'io', { ly: -0.6 }); f2.fx('sweat', { anchor: 'head' });
    E.at(1.2, () => { tk.squash(0.08, 0.4); bon2.detach(); bon2.layer(-150); bon2.arcTo(1160, GY - 112, 40, 0.3, { land: false }); E.at(0.3, () => bon2.attach(sb, 'top', { dy: 18 })); });
    E.wait(1.4); E.sfx('cymbal', { gain: 0.35 });
    tk.voice('mumble', { dur: 0.6 }); tk.face('sleepy', 0.2); E.wait(0.2);
    tk.face('sleepy', 0.15, 'io', { lid: 0.3, lx: 0, ly: 0.4 }); E.cam.to({ x: 1060, y: 520, zoom: 1.35 }, 0.3);
    // nearly caught: Flip hides the egg behind his back and offers a smile
    egg2.attach(f2, 'center', { dx: -70, dy: 60 }); egg2.layer(-3); f2.arms([30, 12], 0.08); f2.tw({ lean: 0 }, 0.1); f2.face('grin', 0.08); f2.fx('sweat', { anchor: 'head' }); E.sfx('heartbeat'); E.sfx('heartbeat', { dt: 0.55 });
    E.wait(1.2);
    tk.look(0, 1); tk.face('sleepy', 0.3, 'io', { lid: 0.4, ly: 1 }); E.wait(0.8);
    tk.face('love', 0.3); tk.tw({ lean: 0.15 }, 0.4); E.sfx('kiss', { dt: 0.3 }); E.wait(0.6); tk.fx('hearts', { anchor: 'head', n: 3 }); tk.tw({ lean: 0 }, 0.3);
    tk.face('asleep', 0.4); tk.voice('snore', { gain: 0.6, dt: 0.4 }); E.wait(0.9);
    f2.voice('phew'); f2.face('smile'); E.wait(0.5);
    tk.shiver(0.8); tk.voice('brr', { gain: 0.6 }); E.wait(0.9); tk.tw({ frost: 0 }, 0.6); // cold bottom, still asleep
    f2.face('scheme'); f2.snicker(0.7); E.wait(0.8);

    // =============== ACT 4: breakfast at last... ===============
    E.mark('campfire'); E.music('scheme');
    egg2.detach(); f2.arms('carry'); egg2.attach(f2, 'top', { dy: 10 }); egg2.layer(3); egg2.set({ rot: 0 });
    f2.walkTo(620, 1.4); E.cam.to({ x: 470, y: 600, zoom: 1.4 }, 1.4);
    const pan = E.prop('pan', 510, GY - 62, { dir: -1 }); pan.layer(4);
    E.wait(1.5);
    f2.turn('left'); egg2.detach(); egg2.tw({ x: 330, y: GY - 88 }, 0.35, 'out'); egg2.layer(5); f2.arms('down'); E.wait(0.35); egg2.squash(0.1, 0.3); E.sfx('clang', { gain: 0.3, pitch: 1.4 });
    f2.face('happy'); E.wait(0.4);
    const bib = E.prop('bib', 0, 0); bib.attach(f2, 'mouth', { dy: 112 }); bib.layer(2); bib.pop(1, 0.2); E.sfx('swish');
    const fork = E.prop('fork', 0, 0); f2.hold(fork, 'R', { arm: 60 }); fork.layer(4); fork.pop(1, 0.2);
    E.wait(0.4); f2.face('yum'); drool(f2, 1.0); f2.osc('armR', 10, 4, 1); E.sfx('tick', { dt: 0.1 }); E.sfx('tick', { dt: 0.35 }); E.sfx('tick', { dt: 0.6 }); E.wait(1.1);
    const match = E.prop('match', 0, 0); fork.hide(); f2.hold(match, 'R', { arm: 70 }); match.layer(4); E.sfx('scratch'); match.tw({ fire: 1 }, 0.15, 'out'); E.sfx('fuse', { gain: 0.3, dur: 0.5 });
    f2.face('scheme'); E.cam.to({ x: 470, y: 640, zoom: 1.75 }, 0.4); E.wait(0.7);
    // CRACK
    E.music(null); E.sfx('crack'); egg2.tw({ crack: 0.35 }, 0.05); egg2.jitter(4, 0.2); E.mark('crack');
    f2.face('oh', 0.08); f2.tw({ armR: 30 }, 0.1); E.wait(0.8);
    E.sfx('crack', { pitch: 1.2 }); egg2.tw({ crack: 0.7, glow: 0.6 }, 0.08); egg2.jitter(6, 0.3); E.cam.punch(egg2, 2.0, { anchor: 'center' }); E.sfx('magic', { gain: 0.5 });
    E.wait(0.8);
    E.cam.on(f2, 2.0, 0); f2.face('shock', 0.08, 'big'); match.tw({ fire: 0.6 }, 0.6); E.wait(0.9);
    f2.face('ouch', 0.05); f2.voice('ow'); f2.shake(10, 0.3); match.detach(); match.arcTo(760, GY, 140, 0.5, { spin: 300, sfx: 'pfft' }); match.tw({ fire: 0 }, 0.4); E.wait(0.5); // the match got short
    E.cam.to({ x: 440, y: 600, zoom: 1.5 }, 0.3); f2.face('scared', 0.1); f2.tw({ lean: -0.15 }, 0.2); f2.jitter(4, 0.6);
    E.sfx('crack', { pitch: 0.9 }); E.sfx('crack', { pitch: 1.3, dt: 0.15 }); egg2.tw({ crack: 1, glow: 1.2 }, 0.2); egg2.jitter(8, 0.5); E.sfx('drumroll', { dur: 0.6, gain: 0.5 });
    E.wait(0.7);
    // hatch!
    const top = E.prop('shelltop', 330, GY - 88 - 96 * 1.0); top.layer(7);
    const bot = E.prop('shellbot', 330, GY - 88); bot.layer(6);
    const chick = E.add('flip', 330, GY - 150, { size: 0.42, look: chickLook, face: 'asleep' }); chick.layer(5); chick.set({ sy: 0.6 });
    egg2.hide(); E.fx('flash', null, { a: 0.6 }); E.fx('sparkle', [330, GY - 200], { n: 10, r: 200, s: 1.4 }); E.sfx('pop'); E.sfx('tada', { gain: 0.4 });
    top.keys('y', [[0.35, GY - 560, 'out'], [0.7, GY - 244, 'in']]); top.tw({ spin: 360, size: 0.7 }, 0.7, 'lin'); f2.face('shock', 0.08, 'big'); f2.tw({ lean: 0 }, 0.3); chick.tw({ sy: 1 }, 0.3, 'big');
    E.wait(0.7);
    top.set({ spin: 0 }); top.attach(chick, 'top', { dy: 60, scale: false }); top.layer(8); f2.face('oh', 0.2); chick.squash(0.25, 0.4); E.sfx('clang', { gain: 0.25, pitch: 1.8 });
    E.music('love', { vol: 0.8 }); E.cam.to({ x: 400, y: 620, zoom: 2.0 }, 0.5);
    E.wait(0.6); chick.face('neutral', 0.3, 'io', { eo: 0.4 }); E.wait(0.4); chick.face('oh'); E.sfx('blink'); E.wait(0.3); chick.look(-1, 0); E.wait(0.4); chick.look(1, 0); E.wait(0.4);
    chick.turn('right'); chick.look(f2); E.wait(0.3);
    chick.face('love', 0.14, 'big'); chick.fx('hearts', { anchor: 'head', n: 3 }); peep(chick, 'ooh'); chick.hop(1, 30, 0.3); E.mark('mama'); f2.face('gulp', 0.2);
    E.wait(0.7); peep(chick, 'aww', { pitch: 2.1 }); E.wait(0.5);
    E.cam.cut({ x: 520, y: 560, zoom: 1.5 }); f2.face('deadpan'); E.wait(0.7);
    chick.jumpTo(545, GY, 120, 0.45).w(); chick.turn('right');
    chick.arms('hug', 0.1); chick.face('joy'); chick.osc('sx', 0.08, 3, 1.4); peep(chick, 'yay'); chick.fx('hearts', { anchor: 'head', n: 3 }); f2.face('gulp'); f2.look(0, 1); E.sfx('squeak', { gain: 0.5 });
    E.wait(0.9); f2.tw({ turn: 0 }, 0.1); f2.face('deadpan', 0.1, 'io', { lx: 0, ly: 0 }); E.wait(1.0); f2.tw({ turn: 0.55 }, 0.1);

    // =============== ACT 5: the shadow ===============
    E.mark('follow'); bib.hide();
    f2.face('angry'); f2.shakeHead(2); f2.voice('no'); E.wait(0.7);
    E.music('stroll'); E.cam.to({ x: 700, y: 560, zoom: 1.2 }, 0.6);
    f2.walkTo(760, 1.1); chick.face('happy'); E.at(0.35, () => toddle(chick, 640, 0.8));
    E.wait(1.3);
    f2.turn('left'); f2.face('sus'); chick.face('happy'); E.music(null); E.wait(0.5); chick.wave(0.7); peep(chick, 'hey'); E.wait(0.8);
    f2.turn('right'); f2.face('determined'); E.music('stroll'); f2.walkTo(880, 0.5); E.at(0.15, () => toddle(chick, 770, 0.5)); E.wait(0.75);
    f2.turn('left'); E.music(null); f2.face('angry'); chick.face('smile'); chick.look(f2); E.wait(0.6);
    // zip away... and it is already there
    f2.turn('right'); f2.face('scheme'); f2.zipTo(1720).w(); E.at(0.3, () => chick.hide());
    E.cam.cut({ x: 1650, y: 600, zoom: 1.5 }); f2.face('smug'); f2.tw({ armL: -38, armR: -38 }, 0.15); f2.voice('phew'); E.wait(0.8);
    chick.show(); chick.at(1900, GY); chick.turn('left'); chick.face('joy'); chick.arms('down', 0);
    f2.turn('right'); f2.arms('down'); E.wait(0.3); f2.take('shock', { sweat: true }); chick.wave(0.8); peep(chick, 'yay'); E.wait(1.0);
    // the mirror routine
    E.mark('mirror'); E.music('polka', { vol: 0.8 }); E.cam.cut({ x: 1810, y: 680, zoom: 2.0 });
    f2.face('angry'); f2.arms('hips'); E.at(0.4, () => { chick.face('angry'); chick.arms('hips'); }); E.wait(1.0);
    f2.face('sus'); f2.look(1, 0); f2.tw({ lean: 0.15 }, 0.2); E.at(0.4, () => { chick.face('sus'); chick.tw({ lean: 0.15 }, 0.2); }); E.wait(1.0);
    f2.face('scheme'); f2.tw({ lean: 0 }, 0.2); f2.snicker(0.7); E.at(0.4, () => { chick.tw({ lean: 0 }, 0.2); chick.snicker(0.7); chick.voice('snicker', { pitch: 1.9, dur: 0.6 }); }); E.wait(1.2);
    f2.arms('up', 0.1); f2.face('rage'); f2.hop(1, 50, 0.3); E.at(0.4, () => { chick.arms('up', 0.1); chick.face('rage'); chick.hop(1, 50, 0.3); }); E.wait(1.0);
    E.cam.to({ x: 1810, y: 650, zoom: 1.6 }, 0.3);
    f2.arms('down'); f2.face('sad'); f2.tw({ armR: -140 }, 0.15, 'back'); E.sfx('pat'); E.at(0.4, () => { chick.arms('down'); chick.face('sad'); chick.tw({ armR: -140 }, 0.15, 'back'); E.sfx('pat', { pitch: 1.6 }); }); E.wait(1.0); // facepalm
    f2.tw({ armR: 12 }, 0.2); f2.face('deadpan'); f2.tw({ turn: 0 }, 0.1); E.at(0.4, () => { chick.tw({ armR: 12 }, 0.2); chick.face('deadpan'); chick.tw({ turn: 0 }, 0.1); }); E.wait(1.3);
    f2.tw({ turn: 0.55 }, 0.1); chick.tw({ turn: 0.55 }, 0.1); chick.face('joy');
    // =============== ACT 6: the loud little helper ===============
    E.mark('fish'); E.music(null);
    f2.face('think'); E.wait(0.4); f2.turn('left'); f2.look(-1, 0); f2.emote('fish', 1.2); E.wait(0.6);
    f2.tw({ armR: -110 }, 0.2); f2.face('determined'); chick.tw({ armR: -110 }, 0.2); E.sfx('pfft', { gain: 0.4 }); E.wait(0.7); f2.arms('down'); chick.arms('down'); // shhh
    E.music('sneak'); E.cam.to({ x: 1450, y: 600, zoom: 1.25 }, 0.6); f2.layer(10); chick.layer(9);
    f2.sneakTo(1460, 1.6); E.at(0.3, () => { chick.sneakTo(1630, 1.6, { sfx: false }); for (let i = 0; i < 4; i++) E.sfx('pizz', { midi: 79 + i * 2, dt: i * 0.4, gain: 0.6 }); });
    E.wait(1.95);
    f2.face('yum'); f2.arms('reach'); f2.tw({ lean: 0.2 }, 0.3); E.wait(0.4);
    const fsh = E.add('fish', 0, 0, { face: 'sus' }); f2.hold(fsh, 'R', { arm: 75 }); fsh.layer(12); fsh.turn(-1); E.sfx('pop'); bucket.squash(0.12, 0.3); bucket.set({ fish: 2 }); f2.tw({ lean: 0 }, 0.2);
    f2.face('grin'); E.wait(0.6);
    chick.face('star', 0.1, 'big'); chick.fx('sparkle', { anchor: 'face', n: 5, r: 70 }); E.sfx('sparkle'); E.wait(0.4);
    E.cam.cut({ x: 1560, y: 660, zoom: 1.7 }); chick.cheer(1.2); peep(chick, 'yay', { gain: 1.1 }); E.sfx('honk', { gain: 0.4, pitch: 1.6 }); E.fx('lines', [1560, 700], { dir: 1, len: 300 });
    f2.face('scared', 0.08); f2.tw({ armL: 150 }, 0.1); E.wait(0.6);
    tk.take('shock'); E.cam.to({ x: 1350, y: 560, zoom: 1.15 }, 0.25); E.wait(0.9);
    tk.face('angry'); tk.look(f2); tk.tw({ frost: 0 }, 0.1); E.wait(0.4);
    f2.face('grin'); f2.fx('sweat', { anchor: 'head' }); f2.tw({ turn: 0 }, 0.1); E.wait(0.6); f2.tw({ turn: 0.55 }, 0.1);
    E.music('tense'); tk.rage(1.1); E.cam.shake(10, 1.1); E.wait(1.1);
    E.music('chase'); f2.face('scared'); f2.arms('down', 0.05); chick.attach(f2, 'handL', { dx: 0, dy: -10 }); chick.set({ x: 0 }); chick.layer(-3); chick.face('joy');
    f2.runTo(-600, 1.0, { skid: false }); tk.voice('yell'); tk.calm(0.8);
    E.wait(1.2);

    // =============== ACT 7: sunset, and a warm flipper ===============
    E.mark('sunset'); E.scene('igloo', { iglooX: 1780, time: 'sunset', tr: 'fade' });
    const fire3 = E.prop('campfire', 900, GY, { lit: 0 }), pan3 = E.prop('pan', 960, GY - 4, { dir: 1 }); pan3.set({ rot: 6 });
    const tk3 = E.add('tusk', 1500, GY - 70, { dir: -1, face: 'asleep' }), sb3 = E.prop('snowball', 1500, GY); sb3.layer(-200); sb3.set({ size: 0.85 });
    const bon3 = E.prop('bonnet', 0, 0); bon3.attach(sb3, 'top', { dy: 18 }); bon3.layer(-199);
    const f3 = E.add('flip', 600, undefined, { face: 'sad' }), ch3 = E.add('flip', 770, undefined, { size: 0.42, look: chickLook, dir: -1, face: 'happy' });
    const hat3 = E.prop('shelltop', 0, 0, { size: 0.7 }); hat3.attach(ch3, 'top', { dy: 60, scale: false }); hat3.layer(8);
    const fs3 = E.add('fish', 0, 0, { face: 'deadpan' }); f3.hold(fs3, 'R', { arm: 95 }); fs3.layer(4);
    E.music('sad', { vol: 0.8 }); E.cam.cut({ x: 680, y: 640, zoom: 1.6 }); tk3.fx('zzz', { anchor: 'head', dur: 30 });
    f3.face('sad'); f3.voice('sigh'); E.wait(1.2);
    f3.face('yum'); f3.look(1, -0.3); E.wait(0.6);
    E.sfx('wind', { dur: 3, gain: 0.6 }); E.fx('snowfall', null, { dur: 18, n: 50, wind: -120 }); E.wait(0.4);
    ch3.shiver(1.4); peep(ch3, 'brr'); ch3.face('plead', 0.3); E.wait(1.4);
    f3.face('oh'); f3.look(ch3); E.cam.to({ x: 660, y: 660, zoom: 1.8 }, 0.4); E.wait(0.6);
    E.cam.on(ch3, 2.6, 0.3); ch3.face('plead', 0.2, 'io', { ly: -0.6 }); E.sfx('sparkle', { gain: 0.4 }); E.wait(1.2);
    E.cam.on(f3, 2.2, 0); f3.face('sus'); f3.turn('left'); E.wait(0.8); // tries to ignore it
    ch3.voice('gasp', { pitch: 2, dt: 0.1 }); E.sfx('pfft', { dt: 0.55, pitch: 1.6 }); E.at(0.55, () => { ch3.squash(-0.2, 0.3); }); E.wait(1.0); // tiny sneeze
    f3.face('sad'); f3.voice('sigh'); E.wait(0.9);
    // he melts
    E.music('love'); E.cam.to({ x: 700, y: 640, zoom: 1.5 }, 0.5);
    f3.turn('right'); f3.face('smile'); const mt = E.prop('match', 0, 0); fs3.attach(f3, 'handL'); fs3.layer(-3); f3.arms([70, 70], 0.2); f3.hold(mt, 'R', { arm: 80 }); mt.layer(5); E.sfx('scratch'); mt.tw({ fire: 1 }, 0.1); E.wait(0.5);
    mt.detach(); mt.arcTo(890, GY - 30, 80, 0.35, { land: false }); E.wait(0.35); mt.hide(); fire3.tw({ lit: 1 }, 0.5, 'out'); E.sfx('whoosh', { gain: 0.5 }); E.sfx('fuse', { dur: 0.8, gain: 0.3 }); E.wait(0.6);
    ch3.tw({ frost: 0 }, 1.2); ch3.face('joy'); toddle(ch3, 735, 0.3); E.wait(0.4); ch3.turn('left');
    f3.arms([12, 12], 0.2); f3.tw({ armR: 110 }, 0.3); ch3.layer(-2); E.wait(0.3); f3.tw({ armR: 68 }, 0.3); ch3.face('love'); peep(ch3, 'aww'); ch3.fx('hearts', { anchor: 'head', n: 3 }); // a warm flipper
    E.wait(1.0);
    fs3.detach(); fs3.layer(6); fs3.tw({ x: 700, y: 790 }, 0.3); fs3.set({ spin: -90 }); E.sfx('pop'); E.wait(0.3);
    ch3.face('happy', 0.1, 'big', { mo: 1.1 }); E.wait(0.2); ch3.eat(fs3); E.sfx('munch', { dt: 0.3, pitch: 1.6 }); E.wait(0.8);
    ch3.face('joy'); ch3.hop(2, 30, 0.25); peep(ch3, 'yay'); E.wait(0.5);
    f3.face('happy', 0.3, 'io', { bl: 0.9 }); f3.fx('hearts', { anchor: 'head', n: 2 }); E.cam.to({ x: 680, y: 620, zoom: 1.9 }, 1.5); E.wait(1.6);

    // =============== ACT 8: mama ===============
    E.mark('mother'); E.music(null);
    const mom = E.add('flip', -1500, undefined, { size: 3.3, look: momLook, face: 'angry' });
    E.custom((c, t) => { const k = T.clamp((t - shadowT0) / 2.6); if (k <= 0) return; c.fillStyle = `rgba(20,20,50,${(0.35 * k).toFixed(3)})`; c.beginPath(); c.ellipse(lerpS(k), GY + 20, 120 + 520 * k, 40 + 70 * k, 0, 0, T.TAU); c.fill(); }, { z: -100, dur: 7 });
    const shadowT0 = E.t; const lerpS = (k) => -500 + 900 * k;
    E.sfx('thud', { pitch: 0.4, gain: 1 }); E.cam.shake(14, 0.4); fire3.osc('lit', 0.2, 4, 0.4); E.wait(0.6);
    f3.face('oh'); ch3.face('oh'); f3.look(-1, 0); E.wait(0.4);
    E.sfx('thud', { pitch: 0.4, gain: 1 }); E.cam.shake(18, 0.4); f3.hop(1, 20, 0.2); ch3.hop(1, 20, 0.2); E.wait(0.7);
    E.sfx('thud', { pitch: 0.4, gain: 1 }); E.sfx('boom', { gain: 0.3 }); E.cam.shake(22, 0.4); f3.hop(1, 30, 0.2); ch3.hop(1, 30, 0.2); E.wait(0.6);
    E.cam.to({ x: 600, y: 760, zoom: 1.6 }, 0.8); E.sfx('heartbeat'); E.sfx('heartbeat', { dt: 0.5 }); f3.face('gulp'); f3.look(-1, -1); E.wait(1.0);
    mom.at(-160, GY); mom.st.flip.set(E.t, 1); mom.tw({ walk: 0.25, gait: 1 }, 0.01); stomp(mom, 300, { shake: 26 }); E.wait(0.6); // a giant foot steps in
    f3.take('scared', { sweat: true }); E.wait(0.6);
    f3.face('scared', 0.6, 'io', { ly: -1 }); f3.tw({ lean: -0.2 }, 0.6); E.cam.to({ x: 500, y: 300, zoom: 1.0 }, 1.2, 'io'); E.wait(1.3); // looks up... and up...
    E.cam.cut({ x: 700, y: 470, zoom: 0.62 }); E.bars(true); E.sfx('sting'); mom.tw({ gait: 0 }, 0.1); mom.face('angry'); mom.voice('growl', { as: 'tusk', pitch: 0.8, dur: 1 }); E.mark('reveal');
    E.wait(1.6);
    E.cam.on(mom, 1.5, 0); mom.face('sus', 0.1); mom.look(1, 1); E.wait(1.0);
    E.cam.cut({ x: 820, y: 760, zoom: 1.6 }); E.sfx('tick'); E.wait(0.5); E.cam.cut({ x: 950, y: 800, zoom: 1.9 }); E.sfx('tick'); E.wait(0.5); // chick... pan... fire...
    E.cam.on(mom, 1.6, 0); mom.face('rage', 0.1, 'big'); mom.tw({ red: 0.4 }, 0.4); E.sfx('kettle', { dur: 0.6 }); mom.fx('steam', { anchor: 'head', n: 6, s: 2 }); E.wait(0.9);
    // the pan goes behind the back
    E.bars(false); E.cam.cut({ x: 700, y: 640, zoom: 1.6 }); f3.zipTo(930, undefined, { antic: 0.1 }); E.wait(0.3);
    f3.hold(pan3, 'L', { arm: 20 }); pan3.set({ rot: 0 }); pan3.layer(-3); f3.zipTo(640, undefined, { antic: 0.05 }); E.wait(0.35);
    f3.turn('left'); f3.face('whistle'); f3.voice('hum', { dur: 1.2 }); f3.fx('notes', { anchor: 'head' }); f3.osc('rot', 4, 1.5, 1.2); E.music('scheme', { vol: 0.6 }); E.wait(1.3);
    E.music(null); E.cam.cut({ x: 500, y: 430, zoom: 0.85 }); mom.tw({ armR: 170 }, 0.5, 'antic'); E.sfx('windup'); mom.face('angry'); f3.face('gulp', 0.1, 'io', { ly: -1 }); E.wait(0.8);
    for (let i = 0; i < 3; i++) { // bonk, bonk, BONK: in like a nail
      mom.tw({ armR: 34 }, 0.1, 'snap'); E.at(0.1, () => { E.sfx('bonk', { pitch: 1.2 - i * 0.2 }); E.sfx('clang', { gain: 0.3 }); E.cam.shake(18 + i * 10, 0.3); E.fx('impact', [640, f3.anchor('top')[1]], { s: 0.9 + i * 0.3 }); f3.tw({ sy: [0.7, 0.42, 0.12][i], sx: [1.1, 1.3, 1.7][i] }, 0.06, 'out'); f3.face(i < 2 ? 'ouch' : 'ko', 0.05); E.fx('crack', [640, GY + 10], { len: 160 + i * 90 }); });
      E.wait(0.38); if (i < 2) { mom.tw({ armR: 150 }, 0.25, 'out'); E.wait(0.3); }
    }
    pan3.detach(); pan3.layer(0); pan3.tw({ y: GY, rot: 0 }, 0.2); E.sfx('clang', { gain: 0.3, dt: 0.2 });
    E.wait(0.5); mom.tw({ armR: 12 }, 0.3); mom.face('smug'); mom.tw({ red: 0 }, 0.6); E.wait(0.6);
    // "he sat on me"
    E.cam.cut({ x: 760, y: 680, zoom: 1.9 }); ch3.turn('right'); ch3.face('angry'); ch3.arms('point', 0.12); peep(ch3, 'hey'); E.wait(0.4);
    ch3.think(satPic, 1.8, { w: 360, h: 260 }); E.wait(1.9);
    E.cam.cut({ x: 1500, y: 560, zoom: 1.4 }); tk3.face('sleepy'); tk3.voice('mumble', { dur: 0.4 }); E.wait(0.5); tk3.face('oh'); tk3.look(-1, -0.6); E.wait(0.4);
    tk3.take('scared', { sweat: true }); E.wait(0.7); tk3.face('gulp'); tk3.voice('gulp'); E.wait(0.7);
    E.cam.cut({ x: 1100, y: 470, zoom: 0.62 }); mom.turn('right'); mom.face('angry'); E.wait(0.3);
    mom.jumpTo(1500, GY, 380, 0.9); E.sfx('whistleUp', { dt: 0.1 }); tk3.face('scared'); tk3.jitter(6, 0.9); E.wait(1.0);
    tk3.flatten(); sb3.squash(0.5, 0.4); E.sfx('crash'); E.sfx('boom', { gain: 0.5 }); E.cam.shake(40, 0.6); E.fx('ring', [1500, GY], { flat: true, s: 3 });
    E.wait(0.7); mom.osc('rot', 6, 3, 1.0); mom.face('smug'); E.sfx('wobble', { gain: 0.6 }); E.wait(1.1); // sits like a hen. Fair is fair.
    // mama and baby go home
    E.mark('home'); E.music('lullaby');
    mom.turn('left'); mom.jumpTo(900, GY, 200, 0.7); E.wait(0.85);
    ch3.face('joy'); ch3.jumpTo(ch3.v('x'), GY - 300, 200, 0.4); E.wait(0.3); ch3.attach(mom, 'top', { dy: 30, scale: false }); ch3.set({ x: 0, y: 0 }); ch3.layer(5); E.sfx('pop'); E.wait(0.5);
    mom.face('happy'); mom.tw({ gait: 1 }, 0.1);
    stomp(mom, -320, { shake: 12 }); E.cam.to({ x: 650, y: 380, zoom: 0.78 }, 0.8); E.wait(0.55); stomp(mom, -320, { shake: 12 }); E.wait(0.55);
    ch3.turn('right'); ch3.face('love'); ch3.wave(1.6); peep(ch3, 'aww'); E.cam.to({ x: 420, y: 380, zoom: 0.8 }, 0.5); stomp(mom, -300, { shake: 10 }); E.wait(0.55);
    stomp(mom, -300, { shake: 8 }); E.wait(0.6);
    E.cam.cut({ x: 640, y: 760, zoom: 2.0 }); f3.tw({ sy: 0.42, sx: 1.35 }, 0.3, 'back'); f3.face('sad', 0.2, 'io', { lx: -1 }); f3.turn('left'); E.wait(0.6);
    f3.face('smile', 0.4); f3.wave(1.3); E.wait(0.6); f3.emote('heart', 1.2, { s: 0.6 }); E.wait(1.0);
    f3.tw({ sy: 0.12, sx: 1.7 }, 0.2); f3.face('ko', 0.3, 'io', { sm: 0.5 }); E.wait(0.5);
    // button: an even bigger egg
    E.mark('button'); E.music(null); E.cam.cut({ x: 1000, y: 540, zoom: 0.9 });
    const egg9 = E.prop('bigegg', -500, GY, { size: 2.4 }); tk3.at(1590, GY); tk3.layer(0);
    E.sfx('roll', { gain: 0.7 }); E.sfx('rumble', { dur: 1.5 }); egg9.rollTo(1180, 1.7, 'out'); E.cam.shake(8, 1.5);
    E.at(0.7, () => { E.sfx('splat'); f3.squash(0.3, 0.3); });
    E.wait(1.8); egg9.osc('rot', 5, 2, 1); E.wait(0.6);
    f3.unflatten(); tk3.unflatten(); E.wait(0.6);
    f3.face('oh'); f3.turn('right'); f3.look(egg9); tk3.face('oh'); tk3.look(egg9); E.cam.to({ x: 1120, y: 520, zoom: 1.1 }, 0.4); E.wait(0.9);
    knock(1180, 2, { pitch: 1.2, gain: 0.8, gap: 0.4 }); egg9.jitter(4, 0.2); E.at(0.4, () => egg9.jitter(4, 0.2)); E.wait(0.9);
    f3.look(tk3); tk3.look(f3); f3.face('gulp'); tk3.face('gulp'); E.cam.to({ x: 1120, y: 560, zoom: 0.95 }, 0.3); E.wait(0.8);
    f3.take('scared'); tk3.take('scared'); E.wait(0.6);
    f3.exit('left', 'run'); tk3.runTo(-500, 1.0, { skid: false }); f3.voice('scream'); tk3.voice('yell'); E.music('chase'); E.wait(0.9);
    E.music(null); egg9.osc('rot', 8, 3, 2); E.sfx('wobble'); E.wait(0.6);
    E.end(egg9, { r: 300 });
  },
};
