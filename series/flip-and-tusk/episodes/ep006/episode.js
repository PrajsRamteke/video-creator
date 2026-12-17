// Flip & Tusk, episode 6: Stuck Together
module.exports = {
  title: 'Stuck Together',
  description: 'Flip the penguin sets a super-glue trap for Tusk the walrus... and ends up glued flipper to flipper with him! They pull, they saw, they even try fire. Nothing works, until two old enemies find out they make a pretty great team.',
  tags: 'flip and tusk, funny cartoon, cartoon for kids, no dialogue cartoon, penguin cartoon, walrus, stuck together, super glue, friendship, teamwork, slapstick, funny animation, kids cartoon, silent cartoon, tiny wiggle tv',
  thumb: { t: 40.4, text: 'STUCK|TOGETHER!', pos: 'right' },
  build(E, T) {
    const GY = T.GY, K = T.K, TAU = T.TAU, clamp = T.clamp;
    const GLUE = '#fff1b3', GLUE2 = '#efcd73';
    const rad = (d) => (d * Math.PI) / 180, deg = (r) => (r * 180) / Math.PI;

    // ---------------- drawing helpers ----------------
    const glob = (c, x, y, r, t, k = 0) => { // a wobbly blob of glue
      const pts = []; for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU, rr = r * (1 + 0.14 * Math.sin(a * 3 + t * 3 + k)); pts.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr * 0.86]); }
      K.blob(c, (q) => K.smooth(q, pts), GLUE, { sh: [r * 0.22, r * 0.22], dark: GLUE2, lw: 5 }); K.ell(c, x - r * 0.3, y - r * 0.32, r * 0.28, r * 0.16, 'rgba(255,255,255,.95)', null, 0, -0.4);
    };
    const strand = (c, A, B, t, o = {}) => { // a stretchy glue band between two points
      const d = Math.hypot(B[0] - A[0], B[1] - A[1]), w = clamp(30 - d / 30, 7, 24) * (o.w || 1), sag = Math.min(70, d * 0.1) * (o.sag === undefined ? 1 : o.sag);
      const mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2 + sag + Math.sin(t * 6) * Math.min(9, d * 0.015);
      c.lineCap = 'round'; c.beginPath(); c.moveTo(A[0], A[1]); c.quadraticCurveTo(mx, my, B[0], B[1]);
      c.strokeStyle = K.INK; c.lineWidth = w + 10; c.stroke(); c.strokeStyle = GLUE; c.lineWidth = w; c.stroke();
      c.beginPath(); c.moveTo(A[0], A[1] - w * 0.18); c.quadraticCurveTo(mx, my - w * 0.22, B[0], B[1] - w * 0.18); c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = Math.max(2, w * 0.22); c.stroke();
    };
    const drip = (c, x, y, t, s = 1) => { const l = (14 + 10 * Math.sin(t * 2.2)) * s; c.beginPath(); c.moveTo(x - 8 * s, y); c.quadraticCurveTo(x - 7 * s, y + l, x, y + l + 8 * s); c.quadraticCurveTo(x + 7 * s, y + l, x + 8 * s, y); c.closePath(); K.paint(c, GLUE, K.INK, 4); };
    const mini = (c, rig, x, y, s, face, o = {}, tau = 0) => { // a tiny character inside a thought bubble
      const r = T.RIG[rig]({ t: tau, seed: 1, F: K.faceOf(face), blink: 0, armL: o.armL === undefined ? 12 : o.armL, armR: o.armR === undefined ? 12 : o.armR, walk: o.walk || 0, gait: o.gait || 0, turn: 0.5, vx: 0, vy: 0, red: o.red || 0, frost: 0, soot: o.soot || 0, look: o.look });
      c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(s * (o.dir || 1), s); r.draw(c); c.restore();
    };
    // where the front hand of a character sits (relative to the feet, facing right) for an arm angle
    const handOff = (rig, a) => { const A = rad(a + 10); return rig === 'tusk' ? [150 + Math.sin(A) * 138, -236 + Math.cos(A) * 138] : [80 + Math.sin(A) * 103, -158 + Math.cos(A) * 103]; };
    const gap = (fa, ta) => handOff('flip', fa)[0] + handOff('tusk', ta)[0]; // distance between their feet so the hands meet

    // ---------------- props ----------------
    E.defProp('gluebot', { w: 96, h: 172, shadow: false, stretch: false, params: { sq: 0 }, anchors: () => ({ nozzle: [0, -172], center: [0, -86] }), draw(c, P) {
      const k = 1 - P.sq * 0.3; c.save(); c.translate(0, -64); c.scale(k, 1 + P.sq * 0.1); c.translate(0, 64);
      K.blob(c, (q) => { q.beginPath(); q.roundRect(-44, -128, 88, 128, 18); }, '#ffffff', { sh: [10, 0], dark: '#d5deee' });
      K.rr(c, -44, -96, 88, 58, 0, '#ff5a7a', K.INK, 5);
      c.beginPath(); c.moveTo(0, -90); c.bezierCurveTo(18, -66, 17, -48, 0, -48); c.bezierCurveTo(-17, -48, -18, -66, 0, -90); K.paint(c, GLUE, K.INK, 4);
      K.poly(c, [[-24, -128], [24, -128], [8, -172], [-8, -172]], '#ff9d1e', K.INK, 5);
      c.restore();
    } });
    E.defProp('saw', { w: 280, h: 90, shadow: false, stretch: false, anchors: () => ({ center: [120, -30], tip: [250, -30] }), draw(c, P) { // held at the grip (0,0), blade points forward
      K.blob(c, (q) => { q.beginPath(); q.moveTo(30, -62); q.lineTo(250, -48); q.lineTo(250, -12); q.lineTo(30, 2); q.closePath(); }, '#cfd8e8', { sh: [0, -8], dark: '#9eabc2' });
      c.beginPath(); for (let i = 0; i <= 18; i++) { const x = 34 + i * 12; c.lineTo(x, 2 - i * 0.8 + (i % 2 ? 10 : 0)); } K.paint(c, null, K.INK, 4);
      K.ell(c, 226, -32, 6, 6, K.INK);
      K.blob(c, (q) => { q.beginPath(); q.moveTo(-20, -50); q.quadraticCurveTo(34, -58, 34, -22); q.quadraticCurveTo(34, 14, -14, 8); q.quadraticCurveTo(-32, -20, -20, -50); q.closePath(); }, '#d8463f', { sh: [5, -5] });
      K.ell(c, 4, -22, 9, 13, '#7a2320', K.INK, 4);
    } });
    E.defProp('seesaw', { w: 540, h: 120, params: { tilt: 0 }, anchors: (P) => { const a = rad(P.tilt); return { endL: [-242 * Math.cos(a), -110 - 242 * Math.sin(a)], endR: [242 * Math.cos(a), -110 + 242 * Math.sin(a)] }; }, draw(c, P) {
      K.blob(c, (q) => K.smooth(q, [[-70, 0], [-52, -60], [-10, -98], [30, -84], [64, -40], [72, 0]]), '#8d9dbb', { sh: [10, -8] });
      c.save(); c.translate(0, -96); c.rotate(rad(P.tilt));
      K.blob(c, (q) => { q.beginPath(); q.roundRect(-262, -14, 524, 28, 8); }, '#b9773f', { sh: [0, -5] });
      for (const x of [-180, -60, 60, 180]) K.ell(c, x, 0, 4, 4, '#8a5228');
      c.restore();
    } });
    E.defProp('fishheap', { w: 360, h: 220, params: { n: 1 }, draw(c, P) { // a pile that grows fish by fish (param n)
      const n = Math.round(P.n), cols = ['#48b4e6', '#5fc9d8', '#3f9ad8', '#62b0f0', '#ff9d6b'];
      const spots = [[-110, -24, 0.1], [0, -22, -0.08], [110, -26, 0.15], [-55, -62, -0.12], [55, -64, 0.1], [0, -102, 0.04], [-150, -60, 0.5], [150, -60, -0.4], [-100, -104, 0.2], [100, -104, -0.2], [-40, -140, -0.1], [40, -142, 0.12], [0, -178, 0.05]];
      for (let i = 0; i < Math.min(n, spots.length); i++) { const [x, y, r] = spots[i]; T.fishShape(c, x, y, 0.85, cols[i % 5], r + Math.sin(P.t * 2 + i) * 0.03); }
    } });

    // ---------------- the glue bond between them ----------------
    const HANDS = ['handL', 'handR'];
    const mkBond = (f, k) => { // returns { set('auto' | [flipHand, tuskHand] | null) }
      const st = new T.Step(null);
      E.custom((c, t, S) => {
        const m = st.at(t); if (!m) return; let A, B;
        if (m === 'auto') { let best = 1e9; for (const a of HANDS) for (const b of HANDS) { const p = S.anchor(f, a), q = S.anchor(k, b), d = Math.hypot(p[0] - q[0], p[1] - q[1]); if (d < best) { best = d; A = p; B = q; } } }
        else { A = S.anchor(f, m[0]); B = S.anchor(k, m[1]); }
        const d = Math.hypot(B[0] - A[0], B[1] - A[1]);
        if (d > 44) { strand(c, A, B, t); glob(c, A[0], A[1], 21, t); glob(c, B[0], B[1], 24, t, 2); }
        else { const mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2; drip(c, mx + 6, my + 16, t); glob(c, mx, my, 30 + d * 0.15, t); }
      }, { z: 5000 });
      return { set(m) { st.set(E.t, m); return this; } };
    };

    // ---------------- Flip hanging from Tusk's flipper: a little pendulum simulation ----------------
    // Samples Tusk's hand over the next `dur` seconds (so schedule Tusk's moves FIRST) and keys Flip's x, y, rot.
    let swing = { phi: 0, w: 0 }, strandLen = 70;
    const dangle = (flip, tusk, dur, o = {}) => {
      const hand = o.hand || 'handL', fd = flip.dir, t0 = E.t, dt = 1 / 60, N = Math.ceil(dur / dt), FA = o.arm || 150, HO = handOff('flip', FA), HX = HO[0] * fd, HY = HO[1], rest = Math.atan2(-fd * HO[0], -130 - HY), SL = o.S === undefined ? strandLen : o.S, L = 160 + SL, g = o.g || 2600, damp = o.damp === undefined ? 2.2 : o.damp;
      const ground = o.ground || (() => GY), body = [[0, 0], [0, -280], [95, -100], [-95, -100], [70, -230], [-70, -230]];
      flip.set({ armR: FA, gait: 0 });
      const P = []; for (let i = -1; i <= N + 1; i++) P.push(tusk.anchor(hand, t0 + i * dt));
      let phi = o.phi === undefined ? swing.phi : o.phi, w = o.w === undefined ? swing.w : o.w; const ks = [], x0 = flip.v('x'), y0 = flip.v('y'), r0 = flip.v('rot');
      const lowest = (p, rot) => { let worst = -1e9; for (const [qx, qy] of body) { const lx = fd * qx - HX, ly = qy - HY, wx = p[0] + Math.cos(rot) * lx - Math.sin(rot) * ly, wy = p[1] + Math.sin(rot) * lx + Math.cos(rot) * ly; worst = Math.max(worst, wy - ground(wx)); } return worst; };
      for (let i = 0; i <= N; i++) {
        const p = P[i + 1], ax = (P[i + 2][0] - 2 * p[0] + P[i][0]) / (dt * dt), ay = (P[i + 2][1] - 2 * p[1] + P[i][1]) / (dt * dt), vx = (P[i + 2][0] - P[i][0]) / (2 * dt);
        if (i) { w += ((clamp(ax, -9000, 9000) * Math.cos(phi) - (g - clamp(ay, -9000, 9000)) * Math.sin(phi)) / L - damp * w) * dt; phi += w * dt; if (o.kick && i === 1) w += o.kick; }
        const hp = (f) => [p[0] - SL * Math.sin(f), p[1] + SL * Math.cos(f)];
        if (lowest(hp(phi), rest + phi) > 4) { const s = o.side || (Math.abs(vx) > 60 ? (vx >= 0 ? 1 : -1) : Math.abs(phi) > 0.05 ? Math.sign(phi) : 1); for (let k = 0; k < 120 && lowest(hp(phi), rest + phi) > 4; k++) phi += s * 0.02; w = 0; }
        const rot = rest + phi, h = hp(phi); ks.push([h[0] - (Math.cos(rot) * HX - Math.sin(rot) * HY), h[1] - (Math.sin(rot) * HX + Math.cos(rot) * HY), deg(rot)]);
      }
      if (o.blend) for (let i = 0; i <= N && i * dt < o.blend; i++) { const k = i * dt / o.blend, e = k * k * (3 - 2 * k), a = ks[i]; ks[i] = [x0 + (a[0] - x0) * e, y0 + (a[1] - y0) * e - Math.sin(Math.PI * k) * (o.lift || 0), r0 + (a[2] - r0) * e]; }
      for (let i = 0; i + 2 <= N; i += 2) { const a = ks[i], b = ks[i + 2], ta = t0 + i * dt, tb = t0 + (i + 2) * dt; flip.T('x').add(ta, tb, a[0], b[0], 'lin'); flip.T('y').add(ta, tb, a[1], b[1], 'lin'); flip.T('rot').add(ta, tb, a[2], b[2], 'lin'); }
      swing = { phi, w }; flip.last = dur; return flip;
    };

    // =============== COLD OPEN: the trap ===============
    E.scene('igloo', { iglooX: 1760 });
    const bucket = E.prop('bucket', 690, GY, { fish: 3 });
    const puddle = E.prop('puddle', 1290, GY + 8, { color: GLUE, grow: 0.25 });
    const flip = E.add('flip', 1120, GY, { face: 'scheme' });
    const tusk = E.add('tusk', 2400, GY, { dir: -1, face: 'joy' });
    const bot = E.prop('gluebot', 0, 0); bot.attach(flip, 'handR', { dy: 88 }); bot.set({ spin: 180 }); bot.layer(3);
    flip.set({ armR: 76 }); flip.look(0.6, 0.9);
    const pour = new T.Step(0), flipGlob = new T.Step(0);
    E.custom((c, t, S) => { if (!pour.at(t)) return; const n = S.anchor(bot, 'nozzle'), w = 8 + Math.sin(t * 23) * 2, x1 = n[0] + Math.sin(t * 9) * 4; K.line(c, [[n[0], n[1]], [x1, GY + 4]], K.INK, w + 8); K.line(c, [[n[0], n[1]], [x1, GY + 4]], GLUE, w); }, { z: 861 });
    E.custom((c, t, S) => { const r = flipGlob.at(t); if (!r) return; const h = S.anchor(flip, 'handR'); drip(c, h[0] + 4, h[1] + 14, t, 1.1); glob(c, h[0], h[1], r, t); }, { z: 5000 });
    const bond = mkBond(flip, tusk);
    const planTrap = (c, tau) => {
      K.ell(c, -52, 50, 64, 14, GLUE, K.INK, 4);
      mini(c, 'tusk', -52, 54, 0.2, 'angry', { armL: 150 + Math.sin(tau * 10) * 22, armR: 150 - Math.sin(tau * 10) * 22, red: 0.45, dir: -1 }, tau);
      const fx = 36 + ((tau * 38) % 46);
      mini(c, 'flip', fx, 54, 0.27, 'laugh', { walk: tau * 2.2, gait: 1, armR: 80 }, tau);
      c.save(); c.translate(fx + 30, 16); c.scale(0.32, 0.32); K.blob(c, (q) => { q.beginPath(); q.moveTo(-70, -118); q.lineTo(70, -118); q.lineTo(54, -4); q.quadraticCurveTo(0, 8, -54, -4); q.closePath(); }, '#b9773f'); T.fishShape(c, 0, -130, 0.7, '#48b4e6', -1.2); c.restore();
    };

    E.music('scheme'); E.cam.cut({ x: 1170, y: 650, zoom: 1.75 });
    pour.set(E.t, 1); puddle.tw({ grow: 1 }, 2.6, 'out'); bot.osc('sq', 0.35, 2.4, 2.6);
    flip.voice('snicker', { dur: 0.9 }); flip.bounce(6, 6, 2.4);
    for (let i = 0; i < 6; i++) { E.sfx('squeak', { dt: i * 0.42, gain: 0.3, pitch: 0.7 + (i % 3) * 0.08 }); E.sfx('drip', { dt: i * 0.42 + 0.2, gain: 0.5 }); }
    E.wait(0.8);
    flip.think(planTrap, 1.9); E.cam.to({ x: 1150, y: 560, zoom: 1.3 }, 0.6);
    E.wait(2.0);
    // the bottle splutters
    pour.set(E.t, 0); E.music(null); bot.tw({ sq: 0 }, 0.1); E.sfx('pfft', { gain: 0.6 }); bot.shake(5, 0.4); flip.face('sus'); flip.look(0.8, 0.6);
    E.cam.to({ x: 1210, y: 640, zoom: 1.9 }, 0.3);
    E.wait(0.6); E.sfx('pfft', { gain: 0.5, pitch: 1.4 }); E.fx('poof', [1290, 810], { col: GLUE, s: 0.3 });
    E.wait(0.4);
    flip.face('angry'); flip.osc('armR', 24, 6, 0.6); E.sfx('chatter', { dur: 0.5, gain: 0.4 });
    E.wait(0.7);
    flip.face('determined', 0.12, 'back', { mo: 0.25, te: 1, sm: -0.4 }); flip.tw({ red: 0.55 }, 0.6, 'in'); bot.tw({ sq: 1 }, 0.6, 'in'); flip.jitter(4, 0.6); E.sfx('stretch', { gain: 0.7 }); E.sfx('inflate', { gain: 0.4 });
    E.wait(0.62);
    // BURST: all over his own flipper
    bot.hide(); E.fx('poof', flip, { anchor: 'handR', col: GLUE, s: 1.1 }); E.fx('debris', flip, { anchor: 'handR', col: ['#ffffff', '#ff5a7a', '#ff9d1e'], n: 8 }); E.sfx('splat'); E.sfx('pop', { pitch: 0.8 });
    flipGlob.set(E.t, 32); flip.tw({ red: 0 }, 0.2); flip.face('shock', 0.05); flip.squash(0.25, 0.4); E.cam.shake(14, 0.3);
    E.wait(0.55);
    flip.face('deadpan', 0.12); flip.tw({ turn: 0 }, 0.1); E.cam.on(flip, 2.3, 0.15, { dy: 10 }); E.sfx('drip', { dt: 0.4 });
    E.wait(0.95);
    flip.tw({ turn: 0.55 }, 0.1); flip.face('angry'); flip.osc('armR', 40, 5, 0.9); flip.tw({ x: 1000 }, 0.9, 'out'); E.sfx('squeak', { pitch: 1.3, gain: 0.4 }); E.sfx('squeak', { pitch: 1.1, gain: 0.4, dt: 0.3 }); E.cam.to({ x: 1200, y: 600, zoom: 1.35 }, 0.5);
    E.wait(0.7);
    // here comes Tusk, eyes closed, humming
    E.sfx('thump', { gain: 0.9 }); E.cam.shake(5, 0.2); flip.face('gulp'); flip.look(1, 0); flip.arms('down');
    E.music('sneak', { vol: 0.7 });
    tusk.enter(1560, 'walk', 'right', 1.5); tusk.voice('hum', { dur: 1.4 }); tusk.fx('notes', { anchor: 'head', dur: 1.5 });
    E.cam.to({ x: 1220, y: 560, zoom: 1.1 }, 0.6);
    E.wait(0.8); flip.face('scheme'); flip.voice('snicker', { dur: 0.6 }); E.wait(0.7);
    // he slips and grabs the nearest thing
    E.music(null); const G0 = gap(90, 60); E.mark('slip');
    tusk.face('shock', 0.06); E.sfx('skid'); E.sfx('squeak', { pitch: 1.5 }); E.fx('splash', [1300, GY], { col: GLUE, s: 0.7 }); tusk.voice('yell', { dur: 0.4 });
    tusk.tw({ x: 1000 + G0 }, 0.42, 'out'); tusk.keys('y', [[0.18, 800, 'out'], [0.42, GY, 'in']]); tusk.keys('rot', [[0.16, 26, 'out'], [0.42, 12, 'io']]);
    tusk.osc('armL', 55, 4, 0.42); tusk.tw({ armR: 60 }, 0.3, 'out'); flip.face('shock', 0.06); flip.tw({ armR: 90 }, 0.25, 'out');
    E.wait(0.42);
    bond.set('auto'); flipGlob.set(E.t, 0); E.sfx('splat'); E.sfx('clang', { gain: 0.35 }); E.fx('impact', flip, { anchor: 'handR', s: 0.8 }); E.cam.shake(18, 0.35); E.cam.to({ x: 1230, y: 600, zoom: 1.35 }, 0.2);
    tusk.tw({ rot: 0 }, 0.35, 'back'); tusk.squash(0.12, 0.4); flip.squash(0.25, 0.4); flip.tw({ lean: 0.15 }, 0.1); E.at(0.15, () => flip.tw({ lean: 0 }, 0.3, 'back'));
    E.wait(0.6);
    tusk.face('happy'); tusk.voice('phew'); tusk.nod(); flip.face('grin', 0.15); flip.fx('sweat', { anchor: 'head' });
    E.wait(0.8);
    // let go... can't
    tusk.face('neutral'); tusk.tw({ armR: 32 }, 0.25, 'antic'); flip.tw({ x: 1000 + G0 - gap(70, 32) - 0 }, 0.25, 'antic'); flip.tw({ armR: 70 }, 0.25, 'antic'); flip.tw({ lean: 0.25 }, 0.15); E.sfx('stretch', { gain: 0.5 });
    E.wait(0.3); flip.tw({ lean: 0 }, 0.2, 'back'); flip.face('oh');
    E.wait(0.4);
    tusk.face('sus'); tusk.look(1, 0.5); flip.look(1, 0.2); E.cam.to({ x: 1250, y: 660, zoom: 1.8 }, 0.3); E.sfx('blink');
    E.wait(0.6);
    tusk.face('shock', 0.1); flip.face('shock', 0.1); tusk.look(flip); flip.look(tusk); E.cam.to({ x: 1230, y: 560, zoom: 1.25 }, 0.15); E.sfx('take', { gain: 0.6 });
    E.wait(0.7);
    flip.face('deadpan'); tusk.face('deadpan'); flip.tw({ turn: 0 }, 0.1); tusk.tw({ turn: 0 }, 0.1); flip.look(0, 0); tusk.look(0, 0);
    E.wait(1.0);
    E.title();

    // =============== TRY 1: pull apart ===============
    E.mark('pull'); const G = gap(90, 60);
    E.cam.cut({ x: 1230, y: 590, zoom: 1.3 });
    flip.set({ x: 1461 - G, armR: 90, turn: 0.55 }); tusk.set({ x: 1461, armR: 60, turn: 0.55 }); flip.face('angry', 0); tusk.face('angry', 0); flip.look(tusk); tusk.look(flip);
    E.wait(0.3); tusk.voice('growl', { dur: 0.6 }); tusk.tw({ lean: -0.08 }, 0.3); tusk.fx('anger', { anchor: 'head', dur: 0.8 });
    E.wait(0.7); flip.voice('hey'); flip.face('determined'); flip.squash(0.1, 0.3); E.wait(0.6);
    E.music('tense'); flip.tw({ lean: -0.3 }, 0.25, 'back'); tusk.tw({ lean: -0.25 }, 0.25, 'back'); flip.squash(0.18, 0.3); tusk.squash(0.12, 0.3); E.sfx('windup');
    E.wait(0.4);
    const PULL = 2.4;
    flip.tw({ gait: 1 }, 0.1); tusk.tw({ gait: 1 }, 0.1); flip.tw({ walk: flip.v('walk') - 7 }, PULL, 'lin'); tusk.tw({ walk: tusk.v('walk') - 4 }, PULL, 'lin');
    flip.tw({ x: 560 }, PULL, 'out'); tusk.tw({ x: 1880 }, PULL, 'out'); flip.tw({ armR: 98 }, PULL); tusk.tw({ armR: 76 }, PULL);
    flip.face('determined', 0.2, 'back', { te: 1, mo: 0.3, sm: -0.6 }); tusk.face('angry', 0.2, 'back', { te: 1, mo: 0.45 }); flip.tw({ red: 0.5 }, PULL, 'in'); tusk.tw({ red: 0.5 }, PULL, 'in');
    E.sfx('scramble'); E.sfx('stretch', { dt: 0.3 }); E.sfx('stretch', { dt: 1.1, pitch: 0.8 }); E.sfx('creak', { dt: 1.7 }); flip.voice('grumble', { dur: 1.2, dt: 0.5 }); tusk.voice('growl', { dur: 1.4, dt: 0.6 });
    for (let i = 0; i < 8; i++) E.at(i * 0.3, () => { E.fx('dust', [flip.T('x').at(E.t), GY], { s: 0.7, dir: 1 }); E.fx('dust', [tusk.T('x').at(E.t), GY], { s: 1, dir: -1 }); });
    E.cam.to({ x: 1220, y: 560, zoom: 0.86 }, PULL, 'io');
    E.wait(PULL);
    E.music(null); flip.tw({ gait: 0 }, 0.1); tusk.tw({ gait: 0 }, 0.1); flip.jitter(4, 1.9); tusk.jitter(5, 1.9); E.sfx('creak', { gain: 0.6 }); E.sfx('creak', { gain: 0.5, dt: 0.6, pitch: 0.8 });
    E.cam.to({ x: 1220, y: 640, zoom: 1.45 }, 0.35);
    E.wait(0.8);
    flip.look(1, 0.1); tusk.look(1, 0.2); flip.face('oh', 0.15, 'back', { mo: 0.3 }); tusk.face('oh', 0.15, 'back', { mo: 0.3 }); E.sfx('blink');
    E.wait(0.55);
    flip.look(tusk); tusk.look(flip); flip.face('gulp'); tusk.face('gulp'); E.sfx('gulp'); E.cam.to({ x: 1220, y: 560, zoom: 0.86 }, 0.25);
    E.wait(0.65);
    // TWANG
    const MEET = 1050; E.mark('twang');
    E.sfx('twang'); E.sfx('boing', { gain: 0.6 }); E.sfx('whoosh');
    flip.tw({ x: MEET, lean: 0.35, red: 0, armR: 60 }, 0.2, 'in'); tusk.tw({ x: MEET + 290, lean: 0.25, red: 0, armR: 40 }, 0.2, 'in'); flip.face('scared', 0.05); tusk.face('scared', 0.05); flip.voice('wah', { dur: 0.3 });
    E.wait(0.2);
    E.sfx('crash'); E.sfx('bonk', { pitch: 0.8 }); E.cam.shake(34, 0.5); E.fx('impact', [MEET + 115, 690], { s: 1.6 }); E.fx('stars', [MEET + 115, 690], { dur: 0.6, r: 120 });
    flip.tw({ sx: 0.4, sy: 1.12, lean: 0, x: MEET + 40 }, 0.06, 'out'); flip.face('ko', 0.05); tusk.face('ouch', 0.05); tusk.tw({ lean: 0 }, 0.1); tusk.squash(0.2, 0.5);
    E.cam.to({ x: MEET + 170, y: 600, zoom: 1.5 }, 0.12, 'out');
    E.wait(0.75);
    flip.tw({ sx: 1, sy: 1 }, 0.35, 'elastic'); flip.tw({ x: MEET - 40 }, 0.4, 'out'); flip.faint({ face: 'dizzy' }); tusk.osc('rot', 6, 2, 0.6); tusk.face('dizzy'); E.at(0.45, () => tusk.faint({ face: 'dizzy' }));
    E.cam.to({ x: MEET + 170, y: 600, zoom: 1.05 }, 0.6);
    E.wait(1.0); flip.fx('stars', { anchor: 'head', dur: 1.5 }); tusk.fx('stars', { anchor: 'head', dur: 1.5 }); E.sfx('tweet', { gain: 0.6 });
    E.wait(1.5);

    // =============== TRY 2: Tusk just gets on with his day ===============
    E.mark('day');
    tusk.getUp(); tusk.face('angry', 0.3); E.wait(0.5);
    tusk.look(flip); tusk.voice('grumble', { dur: 0.8 }); tusk.fx('steam', { anchor: 'head' }); E.wait(0.9);
    tusk.face('determined'); tusk.look(1, 0); tusk.turn('right'); tusk.tw({ armL: 40 }, 0.15); E.sfx('swish');
    E.music('stroll');
    flip.layer(-200); tusk.walkTo(2400, 4.6); dangle(flip, tusk, 4.6, { blend: 0.35, lift: 60, phi: 1.2, w: 0 });
    flip.face('shock', 0.08); flip.voice('eek'); E.at(0.6, () => flip.face('deadpan', 0.2));
    for (let i = 0; i < 12; i++) E.at(0.5 + i * 0.32, () => { E.fx('dust', [flip.T('x').at(E.t) - 60, GY], { s: 0.8, dir: -1 }); E.sfx('scratch', { gain: 0.35, pitch: 0.8 + (i % 3) * 0.1 }); });
    E.cam.to({ x: 1700, y: 560, zoom: 1.15 }, 3.4, 'io');
    E.wait(2.4); E.cam.to({ x: 1900, y: 640, zoom: 1.6 }, 0.3); flip.tw({ turn: 0 }, 0.1); E.wait(1.0); flip.tw({ turn: 0.55 }, 0.1); E.wait(1.2);

    // ---- at the cliff: morning exercises ----
    E.scene('cliff', { edge: 1235 }); E.mark('cliff');
    const EDGE = 1235, overCliff = (x) => (x < EDGE - 50 ? GY : 5000);
    const f2 = E.add('flip', -700, GY, { face: 'deadpan' }), k2 = E.add('tusk', -300, GY, { face: 'happy' }), b2 = mkBond(f2, k2); b2.set('auto');
    f2.set({ rot: 50 }); k2.set({ armL: 40 });
    k2.walkTo(1090, 3.3); dangle(f2, k2, 3.3, { phi: 1.2, w: 0, ground: overCliff });
    for (let i = 0; i < 9; i++) E.at(0.3 + i * 0.32, () => { E.fx('dust', [f2.T('x').at(E.t) - 60, GY], { s: 0.8, dir: -1 }); E.sfx('scratch', { gain: 0.3, pitch: 0.8 + (i % 3) * 0.1 }); });
    E.cam.cut({ x: 500, y: 560, zoom: 1.1 }); E.cam.to({ x: 900, y: 560, zoom: 1.1 }, 3.3, 'io');
    E.wait(3.3);
    E.music('chill'); k2.face('joy', 0.3); k2.voice('aww'); k2.arms('hips'); k2.fx('hearts', { anchor: 'head', n: 2 }); dangle(f2, k2, 1.3, { ground: overCliff });
    E.cam.to({ x: 1000, y: 560, zoom: 1.0 }, 1.0);
    E.wait(1.3);
    // he turns round: Flip gets whipped over to the sea side
    strandLen = 110; k2.turn('left'); f2.turn('left'); f2.shadow(false); k2.arms('down', 0.1); E.sfx('swish'); E.sfx('whoosh'); f2.face('scared', 0.08);
    dangle(f2, k2, 0.9, { blend: 0.5, lift: 520, phi: 0, w: 0, ground: overCliff }); f2.voice('wah', { dur: 0.5 });
    E.wait(0.9);
    // big yawn, arms up, arms OUT
    k2.face('oh', 0.4, 'io', { mo: 1.3, eo: 0, ec: -1 }); k2.voice('yawn'); k2.arms('up', 0.7, 'io');
    E.at(1.3, () => { k2.face('happy', 0.2); k2.arms('out', 0.35, 'back'); E.sfx('swish'); });
    dangle(f2, k2, 2.0, { ground: overCliff }); f2.face('scared', 0.2); E.cam.to({ x: 1150, y: 560, zoom: 1.05 }, 0.8);
    E.wait(2.0);
    // Flip looks down
    E.music(null); E.cam.to({ x: 1300, y: 830, zoom: 1.15 }, 0.8); E.sfx('wind', { dur: 1.6, gain: 0.5 });
    dangle(f2, k2, 3.0, { ground: overCliff }); f2.face('oh'); f2.look(0, 1);
    E.wait(1.0); f2.face('gulp', 0.15); E.sfx('gulp'); E.wait(0.7);
    f2.face('deadpan'); f2.tw({ turn: 0 }, 0.1); f2.look(0, 0); E.cam.on(f2, 2.1, 0.2); E.wait(1.3);
    f2.tw({ turn: 0.55 }, 0.1);
    // side bends + a wave to a passing gull: Flip is the flag
    E.music('polka'); E.cam.to({ x: 1150, y: 560, zoom: 0.95 }, 0.4);
    const gull = E.add('gull', 2300, 260, { dir: -1 }); gull.set({ gait: 1 }); gull.osc('y', 14, 1.4, 9);
    const sb = E.prop('snowball', 0, 0, { size: 0.55 }); sb.attach(gull, 'feet', { dy: 66 }); sb.layer(-2);
    gull.moveTo(1400, 220, 2.6, 'out');
    k2.osc('rot', 12, 0.9, 2.4); k2.tw({ lean: 0.1 }, 0.3);
    E.at(2.4, () => { k2.face('joy'); k2.look(1, -1); k2.tw({ lean: 0 }, 0.2); k2.arms([150, 12], 0.2); k2.osc('armL', 42, 2.4, 2.2); k2.voice('hey'); });
    dangle(f2, k2, 4.7, { ground: overCliff, damp: 0.8 });
    E.at(0.3, () => f2.face('scared')); E.at(2.6, () => { f2.face('dizzy'); f2.voice('wah', { dur: 1.2 }); });
    E.wait(2.4); E.cam.to({ x: 1250, y: 470, zoom: 1.0 }, 0.4); E.wait(2.3);
    // the gull drops a snowball on him
    gull.face('grin'); gull.voice('laugh', { as: 'gull', dur: 0.6 }); sb.detach(); sb.layer(0); sb.fallTo(k2.anchor('top')[1] + 40, 0.35, { sfx: false, shake: false, dust: false });
    gull.moveTo(-200, 120, 2.2, 'in');
    E.wait(0.35);
    sb.hide(); const cap = E.prop('snowball', 0, 0, { size: 1.15 }); cap.attach(k2, 'top', { dy: 28 }); cap.set({ sy: 0.55 }); cap.layer(3); E.fx('snow', k2, { anchor: 'top', n: 12 }); E.sfx('splat'); E.sfx('thud', { gain: 0.6 });
    k2.face('deadpan', 0.1); k2.arms([90, 12], 0.15); k2.tw({ armL: 90 }, 0.2); E.cam.to({ x: 1150, y: 520, zoom: 1.3 }, 0.2);
    dangle(f2, k2, 1.0, { ground: overCliff }); E.wait(1.0);
    // shake it off like a wet dog
    k2.face('angry', 0.1, 'back', { eo: 0, ec: -1 }); k2.osc('rot', 10, 7, 1.3); k2.jitter(8, 1.3); k2.osc('armL', 60, 6.5, 1.3); E.sfx('wobble'); E.sfx('chatter', { dur: 1.2 }); k2.voice('grumble', { dur: 1.2 });
    E.at(0.25, () => { cap.hide(); E.fx('snow', k2, { anchor: 'top', n: 18, s: 1.4 }); E.fx('poof', k2, { anchor: 'top', s: 1.2 }); });
    dangle(f2, k2, 1.3, { ground: overCliff, damp: 0.6 }); f2.face('dizzy'); E.cam.to({ x: 1180, y: 540, zoom: 1.0 }, 0.3);
    E.wait(1.3);
    k2.face('smug', 0.2); k2.arms('down', 0.3); k2.voice('hmm'); E.music('stroll');
    f2.layer(5); dangle(f2, k2, 1.2, { ground: overCliff, side: -1 }); E.at(0.5, () => { f2.fx('stars', { anchor: 'head', dur: 1 }); E.sfx('thud'); E.cam.shake(10, 0.2); });
    E.wait(1.2);
    k2.arms([40, 12], 0.3); k2.walkTo(-500, 3.2); dangle(f2, k2, 3.2, { ground: overCliff }); E.cam.to({ x: 700, y: 560, zoom: 1.0 }, 2.0);
    E.wait(2.2);

    // =============== TRY 3: tools ===============
    E.scene('floe'); E.mark('tools');
    const X0 = 700, HOLE = 1720, HEAPX = 330;
    const hole = E.prop('hole', HOLE, 930), heap = E.prop('fishheap', HEAPX, GY, { n: 0 });
    const f3 = E.add('flip', X0, GY, { face: 'determined' }), k3 = E.add('tusk', X0 + G, GY, { dir: -1, face: 'sus' }), b3 = mkBond(f3, k3); b3.set('auto');
    f3.set({ armR: 90 }); k3.set({ armR: 60, armL: 30 });
    E.music('scheme'); E.cam.cut({ x: 930, y: 610, zoom: 1.45 });
    // (a) the ice saw
    const saw = E.prop('saw', 0, 0); f3.hold(saw, 'L', { arm: -62, dy: 30 }); saw.layer(6); saw.set({ rot: -14 }); saw.pop(1, 0.25); E.sfx('tada', { gain: 0.35 }); f3.face('scheme'); f3.look(1, 0.3);
    E.wait(0.7); k3.face('sus'); k3.look(f3); k3.sfx('blink'); E.wait(0.4);
    f3.face('determined', 0.12, 'back', { te: 1, mo: 0.2 }); saw.shake(28, 1.8, 3.5); f3.osc('armL', 8, 3.5, 1.8); f3.bounce(5, 7, 1.8);
    for (let i = 0; i < 7; i++) E.sfx('scratch', { dt: i * 0.27, gain: 0.55, pitch: i % 2 ? 1.25 : 0.9 });
    E.cam.to({ x: 890, y: 670, zoom: 2.1 }, 0.4);
    E.wait(1.8);
    E.sfx('squeak', { pitch: 0.7 }); f3.face('oh'); E.wait(0.5); // stuck in the glue too
    f3.face('angry', 0.1, 'back', { te: 1 }); f3.tw({ lean: -0.25 }, 0.2); f3.jitter(4, 0.8); E.sfx('stretch'); f3.voice('grumble', { dur: 0.7 });
    E.wait(0.8);
    const top3 = f3.anchor('top');
    saw.detach(); saw.layer(6); saw.arcTo(top3[0] - 30, top3[1] + 20, 480, 0.95, { spin: 1080, land: false }); E.sfx('boing'); E.sfx('whistleUp', { gain: 0.4 });
    f3.tw({ lean: 0 }, 0.2, 'back'); f3.arms([12, 90], 0.2); f3.face('oh'); E.at(0.3, () => f3.look(0, -1)); E.cam.to({ x: 860, y: 520, zoom: 1.25 }, 0.3);
    E.wait(0.95);
    f3.bonk({ dur: 1.4 }); saw.arcTo(X0 - 190, GY, 70, 0.35, { spin: 200, sfx: 'clang' }); E.music(null); E.at(0.3, () => { k3.laugh(1.2); E.cam.to({ x: 930, y: 560, zoom: 1.25 }, 0.3); });
    E.wait(1.7);
    // (b) a campfire to melt it
    f3.shakeHead(3); f3.face('angry', 0.3); k3.face('smug'); E.wait(0.8);
    f3.emote('idea'); f3.face('scheme'); E.music('scheme'); E.wait(0.9);
    const jx = X0 + handOff('flip', 90)[0] + 6, fire = E.prop('campfire', jx, GY, { lit: 0 }); fire.pop(1, 0.3); E.sfx('thud', { gain: 0.5, dt: 0.1 });
    E.wait(0.4);
    const GF = gap(60, 40);
    f3.tw({ x: X0 + G - GF, armR: 60 }, 0.45, 'io'); k3.tw({ armR: 40 }, 0.45, 'io'); k3.face('angry'); E.wait(0.5);
    fire.tw({ lit: 0.6 }, 0.3, 'out'); E.sfx('fuse'); E.fx('poof', [jx, GY - 40], { s: 0.6, col: '#ffcf7a' }); E.cam.to({ x: jx + 40, y: 650, zoom: 1.7 }, 0.5);
    E.wait(0.7);
    E.fx('bubbles', [jx, 720], { n: 5, h: 90 }); E.sfx('bubble'); k3.face('ouch', 0.15); k3.fx('sweat', { anchor: 'head' }); k3.voice('ow', { gain: 0.6 }); f3.face('happy');
    E.wait(1.0);
    f3.face('sus'); f3.look(1, 0.6); E.sfx('tick'); E.sfx('tick', { dt: 0.3 }); E.wait(0.7);
    E.music(null); f3.tw({ size: 1.1 }, 0.5, 'out'); f3.face('neutral', 0.3, 'io', { mo: 0.05, mw: 0.3, bl: 0.9, by: 0.4 }); E.sfx('inflate'); k3.face('gulp'); k3.look(f3);
    E.wait(0.6);
    f3.tw({ size: 1 }, 0.12, 'out'); f3.face('oh', 0.05, 'lin', { mo: 0.9, mw: 0.4 }); E.sfx('wind', { dur: 0.6 }); E.fx('lines', [jx - 70, 700], { dir: 1, len: 200, h: 80 });
    fire.tw({ lit: 1 }, 0.2); fire.grow(2.4, 0.3, 'out'); E.sfx('fuse', { gain: 0.6 });
    E.wait(0.35);
    E.sfx('boom'); E.fx('flash', null, { a: 0.6 }); E.cam.shake(30, 0.5); E.fx('poof', [jx - 90, 650], { s: 2.2, col: '#3a3a44' }); f3.scorch(); f3.tw({ x: f3.v('x') - 40 }, 0.2, 'out'); E.mark('boom');
    fire.grow(1, 0.4, 'out'); fire.tw({ lit: 0.25 }, 0.4); E.cam.to({ x: 900, y: 600, zoom: 1.45 }, 0.2);
    E.wait(1.0);
    f3.sfx('blink'); E.wait(0.4); f3.voice('oof'); f3.fx('smoke', { anchor: 'mouth', dur: 0.9 }); E.wait(0.5);
    k3.laugh(1.4); E.music('polka', { vol: 0.7 }); E.cam.to({ x: 980, y: 560, zoom: 1.2 }, 0.4);
    E.wait(1.5);
    // (c) a lever
    E.mark('lever'); E.music('scheme');
    f3.clean(); f3.face('angry', 0.3); fire.vanish(); k3.calm(0.1); E.wait(0.6);
    const planSeesaw = (c, tau) => {
      K.poly(c, [[-16, 68], [16, 68], [0, 46]], '#8d9dbb', K.INK, 3);
      c.save(); c.translate(0, 48); c.rotate(0.3); K.rr(c, -86, -6, 172, 12, 4, '#b9773f', K.INK, 3); c.restore();
      mini(c, 'tusk', 64, 76, 0.13, 'angry', { dir: -1 }, tau);
      const fy = 10 - 14 * Math.sin(tau * 4);
      mini(c, 'flip', -66, fy, 0.2, 'joy', { armL: 160, armR: 160 }, tau);
      for (let i = 0; i < 3; i++) K.twinkle(c, -100 + i * 34, -50 + (i % 2) * 20, 9 + 4 * Math.sin(tau * 6 + i), '#ffd633', tau + i);
      glob(c, -50, fy - 66, 8, tau); glob(c, 30, 20, 8, tau);
    };
    f3.face('scheme'); f3.think(planSeesaw, 2.0); E.cam.to({ x: 900, y: 500, zoom: 1.2 }, 0.5);
    E.wait(2.1);
    const SX = k3.v('x') - 235, ss = E.prop('seesaw', SX, GY, { tilt: -14 }); ss.pop(1, 0.3); E.sfx('thud', { gain: 0.5 }); E.cam.to({ x: 930, y: 560, zoom: 1.15 }, 0.4);
    E.wait(0.4);
    f3.jumpTo(SX - 235, GY - 52, 110, 0.4); E.wait(0.6);
    f3.face('grin'); f3.hop(2, 36, 0.28); E.wait(0.6); f3.face('plead'); f3.look(k3); E.wait(0.8);
    k3.face('deadpan'); k3.voice('sigh'); k3.tw({ turn: 0 }, 0.1); E.wait(0.7); k3.tw({ turn: 0.55 }, 0.1);
    k3.face('determined'); k3.jumpTo(null, GY - 168, 330, 0.6); f3.face('scheme');
    E.wait(0.74);
    ss.tw({ tilt: 14 }, 0.08, 'out'); k3.tw({ y: GY - 52 }, 0.08, 'out'); E.sfx('crash'); E.sfx('boing'); E.cam.shake(20, 0.3);
    f3.face('shock', 0.05); f3.keys('y', [[0.55, -20, 'out']]); f3.tw({ armL: 150, x: SX - 200 }, 0.3); f3.voice('scream', { dur: 0.6 }); E.sfx('whistleUp'); E.sfx('stretch', { dt: 0.2 });
    E.cam.to({ x: 900, y: 240, zoom: 0.9 }, 0.55, 'out'); E.mark('launch');
    E.wait(0.55);
    E.music(null); f3.osc('y', 6, 1.2, 2.0); f3.face('happy'); f3.look(0, 1); E.sfx('creak', { gain: 0.5 }); f3.tw({ armL: 12 }, 0.3);
    E.wait(0.7); f3.face('oh'); E.sfx('stretch', { pitch: 0.6, gain: 0.6 }); E.wait(0.5); f3.face('gulp'); E.sfx('gulp'); E.wait(0.4);
    f3.face('deadpan'); f3.tw({ turn: 0 }, 0.1); f3.look(0, 0); E.wait(0.8);
    f3.tw({ turn: 0.55 }, 0.05); E.sfx('twang'); E.sfx('fall', { gain: 0.6 });
    f3.keys('y', [[0.35, GY + 50, 'in']]); f3.tw({ x: SX - 60, spin: 180 }, 0.35, 'in'); f3.face('scared', 0.05); E.cam.to({ x: 960, y: 560, zoom: 1.0 }, 0.3);
    E.wait(0.35);
    const drift3 = E.prop('mound', SX - 60, GY + 40); drift3.layer(600); drift3.pop(0.75, 0.2); E.fx('snow', [SX - 60, GY - 60], { n: 16, s: 1.3 }); E.sfx('crash'); E.cam.shake(26, 0.4);
    f3.tw({ gait: 1 }, 0.1); f3.tw({ walk: f3.v('walk') + 5 }, 1.8, 'lin'); f3.face('ko');
    E.wait(0.8);
    k3.face('deadpan', 0.1); k3.tw({ turn: 0 }, 0.1); E.cam.on(k3, 1.8, 0.2); E.wait(1.2);

    // =============== THE TURN: gone fishing ===============
    E.mark('fishing'); k3.tw({ turn: 0.55 }, 0.1); E.cam.to({ x: 1100, y: 560, zoom: 1.0 }, 0.4);
    const TX = 1240;
    k3.jumpTo(TX, GY, 120, 0.45); E.wait(0.6);
    k3.turn('right'); k3.face('angry'); k3.voice('grumble', { dur: 0.6 }); k3.tw({ armL: 130 }, 0.15, 'snap'); E.sfx('pop'); E.sfx('whoosh');
    f3.tw({ gait: 0 }, 0.05); f3.arcTo(TX - G, GY, 280, 0.55, { spin: 180 }); f3.face('dizzy'); E.fx('snow', [SX - 60, GY - 60], { n: 10 }); drift3.vanish(); ss.vanish(); saw.vanish();
    E.at(0.25, () => k3.tw({ armL: 60 }, 0.3));
    E.wait(0.6); f3.set({ spin: 0 }); f3.arms([12, 90], 0.1); f3.shake(10, 0.4); E.fx('snow', f3, { anchor: 'head', n: 8 }); E.wait(0.5);
    k3.face('sad'); k3.voice('sigh'); E.music('chill', { vol: 0.8 }); E.wait(0.9);
    const rod = E.prop('rod'); k3.hold(rod, 'R', { arm: 50 }); rod.pop(1, 0.25); k3.face('determined'); f3.face('sus'); f3.look(k3);
    E.cam.to({ x: 1250, y: 560, zoom: 1.0 }, 0.5); E.wait(0.8);
    // a two-flipper cast... with Flip on one of them
    const windUp = (sp) => { k3.tw({ armR: 175, armL: 175 }, 0.45 * sp, 'antic'); f3.tw({ x: TX - 220, rot: -25, armR: 150 }, 0.45 * sp, 'antic'); f3.keys('y', [[0.45 * sp, 560, 'antic']]); E.sfx('windup', { gain: 0.6 }); };
    const cast = (sp) => { k3.tw({ armR: 60, armL: 230 }, 0.12, 'snap'); E.sfx('swish'); E.sfx('whistleUp', { gain: 0.4 }); f3.arcTo(HOLE, 930, 400, 0.85 * sp, { spin: 540, land: false }); f3.tw({ rot: 0 }, 0.3); };
    const plunge = () => { f3.tw({ size: 0.05 }, 0.1, 'in'); E.fx('splash', [HOLE, 925], { s: 1.5 }); E.sfx('splash'); E.wait(0.1); f3.hide(); f3.set({ spin: 0, rot: 0 }); };
    const reel = (fishy, sp) => { k3.tw({ armL: 60 }, 0.15, 'snap'); E.sfx('zip'); f3.show(); f3.set({ size: 1, spin: 0 }); fishy.show(); fishy.attach(f3, 'mouth', { dx: 40, dy: 30 }); fishy.layer(4); f3.arcTo(TX - G, GY, 420, 0.75 * sp, { spin: -360 }); E.fx('splash', [HOLE, 925], { s: 1.6 }); E.sfx('splash', { gain: 0.6 }); };
    windUp(1); f3.face('oh'); E.wait(0.5);
    cast(1); f3.voice('wah', { dur: 0.6 }); f3.face('scared'); E.cam.to({ x: 1400, y: 500, zoom: 0.95 }, 0.5); E.mark('cast');
    E.wait(0.85); E.music(null); plunge();
    E.wait(0.4);
    k3.tw({ armL: 120 }, 0.3); k3.face('oh'); k3.look(1, 0.6); E.cam.to({ x: 1500, y: 660, zoom: 1.5 }, 0.5);
    E.wait(1.0); E.fx('bubbles', [HOLE, 925], { n: 6, h: 140 }); E.sfx('bubble'); E.wait(0.7); k3.face('gulp'); k3.fx('sweat', { anchor: 'head' }); E.wait(0.6);
    k3.face('determined'); const fish1 = E.add('fish', 0, 0, { size: 0.55, face: 'shock' }); fish1.hide(); reel(fish1, 1); f3.face('shock'); E.cam.to({ x: 1100, y: 560, zoom: 1.0 }, 0.5);
    E.wait(0.8);
    f3.set({ spin: 0 }); f3.arms([12, 90], 0.1); k3.arms([60, 50], 0.2);
    E.cam.to({ x: 1010, y: 640, zoom: 1.65 }, 0.3); f3.face('deadpan'); fish1.osc('rot', 15, 5, 1.0); E.sfx('squeak', { gain: 0.4 });
    E.wait(1.0);
    f3.look(1, -0.2); k3.look(f3); k3.face('oh'); f3.face('oh'); E.wait(0.6);
    f3.look(k3); E.cam.to({ x: 1010, y: 600, zoom: 1.4 }, 0.2); E.wait(0.4);
    f3.emote('idea'); k3.emote('idea'); f3.face('grin'); k3.face('grin'); E.wait(1.1);

    // =============== MONTAGE: the perfect team ===============
    E.mark('montage'); E.music('heroic');
    let nFish = 0;
    const toHeap = (fishy, add) => { fishy.detach(); fishy.layer(0); fishy.arcTo(HEAPX + 40, GY - 60, 230, 0.45, { spin: 360, land: false }); E.sfx('whoosh', { gain: 0.5 }); nFish += add; const n = nFish; E.at(0.45, () => { fishy.hide(); heap.set({ n }); heap.squash(0.18, 0.3); E.sfx('pop'); E.fx('sparkle', [HEAPX, GY - 80], { n: 4 }); }); };
    toHeap(fish1, 1); f3.face('joy'); E.cam.to({ x: 800, y: 560, zoom: 1.05 }, 0.4); E.wait(0.6);
    const shots = [{ x: 1250, y: 520, zoom: 0.9 }, { x: 1580, y: 740, zoom: 1.45 }, { x: 1100, y: 560, zoom: 1.0 }];
    for (let r = 0; r < 3; r++) {
      const sp = [0.8, 0.65, 0.55][r], fishy = E.add('fish', 0, 0, { size: 0.55, face: ['scared', 'shock', 'gulp'][r], look: r === 2 ? { body: '#ff9d6b' } : undefined }); fishy.hide();
      E.cam.cut(shots[r]);
      windUp(sp); f3.face('determined'); E.wait(0.45 * sp);
      cast(sp); f3.face('joy'); E.wait(0.85 * sp); plunge(); E.wait(0.3 * sp);
      E.fx('bubbles', [HOLE, 925], { n: 4, h: 100 }); E.sfx('bubble', { gain: 0.5 }); E.wait(0.15);
      reel(fishy, sp); f3.face('grin'); E.wait(0.75 * sp);
      f3.set({ spin: 0 }); f3.arms([12, 90], 0.1); toHeap(fishy, r + 3); E.wait(0.5);
    }
    // celebrate: both jump with the glued flippers held high
    E.cam.cut({ x: 800, y: 540, zoom: 1.15 });
    f3.tw({ x: TX - 330 }, 0.3); f3.arms([150, 170], 0.15); k3.arms([170, 150], 0.15); rod.hide(); f3.hop(1, 90, 0.5); k3.hop(1, 60, 0.5); f3.face('joy'); k3.face('joy'); E.sfx('tada'); E.fx('confetti', [900, 300]); E.mark('highfive');
    E.wait(1.1);

    // ---- strolling home together, in step ----
    E.scene('floe', { tr: 'whip' }); E.mark('stroll'); E.music('stroll');
    const W0 = 760, f4 = E.add('flip', W0, GY, { face: 'happy' }), k4 = E.add('tusk', W0 + G, GY, { face: 'happy' }), b4 = mkBond(f4, k4); b4.set('auto');
    f4.set({ armR: 90 }); k4.set({ armL: 60 });
    const bk = E.prop('bucket', 0, 0, { fish: 3 }); k4.hold(bk, 'R', { arm: 55 });
    E.cam.cut({ x: 1000, y: 560, zoom: 1.1 }); E.scroll(300, 0.4);
    const STEP = 3.6; f4.tw({ gait: 1 }, 0.1); k4.tw({ gait: 1 }, 0.1); f4.tw({ walk: 6 }, STEP, 'lin'); k4.tw({ walk: 6 }, STEP, 'lin');
    for (let i = 0; i < 12; i++) { E.sfx('pat', { dt: i * 0.3, gain: 0.4 }); E.sfx('thump', { dt: i * 0.3, gain: 0.35 }); }
    f4.voice('hum', { dur: 1.6, dt: 0.4 }); k4.voice('hum', { dur: 1.6, dt: 0.4 }); f4.fx('notes', { anchor: 'head', dur: 1.8 });
    E.wait(1.6); E.cam.cut({ x: 1100, y: 600, zoom: 1.6 }); f4.look(k4); k4.look(f4); f4.face('grin'); k4.face('smile'); E.wait(2.0);
    E.scroll(0, 0.3); f4.tw({ gait: 0 }, 0.2); k4.tw({ gait: 0 }, 0.2);
    // ---- and a little dance ----
    E.music('disco'); E.cam.cut({ x: 1000, y: 520, zoom: 1.05 }); E.mark('dance');
    bk.detach(); bk.tw({ y: GY }, 0.2, 'in'); k4.arms([60, 12]);
    f4.tw({ turn: 0.15 }, 0.2); k4.tw({ turn: 0.15 }, 0.2); f4.dance(2.4, 124); k4.dance(2.4, 124); f4.face('joy'); k4.face('joy');
    E.wait(2.4);
    k4.tw({ armL: 170 }, 0.2, 'back'); f4.tw({ armR: 170 }, 0.2, 'back'); f4.tw({ x: W0 + G - 300 }, 0.3);
    for (let i = 0; i < 8; i++) E.at(0.3 + i * 0.1, () => f4.turn(i % 2 ? 'right' : 'left')); f4.hop(1, 60, 1.0); E.sfx('swish', { dt: 0.3 }); E.sfx('swish', { dt: 0.6 }); f4.fx('sparkle', { n: 8, dur: 1.2 });
    E.wait(1.2);
    f4.turn('right'); f4.arms([150, 150], 0.15); k4.arms([150, 150], 0.15); E.sfx('tada'); E.fx('confetti', [1000, 280]); f4.squash(0.2, 0.4); k4.squash(0.15, 0.4);
    E.wait(1.3);

    // =============== SUNSET: a real friendship ===============
    E.scene('igloo', { time: 'sunset', iglooX: 2060, tr: 'fade', trDur: 1.0 }); E.mark('sunset');
    const PUD = 1620, pud5 = E.prop('puddle', PUD, GY + 8, { color: GLUE, grow: 1.75 });
    const k5 = E.add('tusk', 560, GY, { face: 'smile' }), f5 = E.add('flip', 560 + G, GY, { dir: -1, face: 'smile' }), b5 = mkBond(f5, k5); b5.set('auto');
    k5.set({ armR: 60 }); f5.set({ armR: 90 });
    const JX = 560 + handOff('tusk', 60)[0], fire5 = E.prop('campfire', JX, GY - 12, { lit: 0.7, size: 0.8 });
    const heap5 = E.prop('fishheap', 1240, GY, { n: 13, size: 0.85 });
    E.music('love'); E.cam.cut({ x: 1050, y: 540, zoom: 1.0 }); E.cam.to({ x: 820, y: 600, zoom: 1.3 }, 3.2, 'io');
    E.wait(1.6);
    const gift = E.add('fish', 0, 0, { size: 0.5, face: 'happy' }); f5.hold(gift, 'L', { arm: 80 }); gift.pop(0.5, 0.2); f5.face('happy'); f5.look(-1, 0);
    E.wait(0.6); f5.tw({ armL: -100 }, 0.4, 'io'); gift.layer(6); f5.look(k5); E.wait(0.6);
    const km = k5.anchor('mouth'); gift.detach(); gift.arcTo(km[0] - 20, km[1] + 40, 120, 0.5, { spin: 360, land: false }); f5.arms([12, 90], 0.2); E.sfx('whoosh', { gain: 0.4 });
    E.wait(0.4); k5.eat(gift); E.wait(0.7);
    k5.face('love'); k5.fx('hearts', { anchor: 'head' }); k5.voice('aww'); E.cam.on(k5, 1.8, 0.4); E.wait(1.4);
    f5.face('smile', 0.2, 'back', { bl: 1 }); E.cam.on(f5, 1.8, 0.4); E.wait(1.2);
    // looking at the sunset together
    E.cam.to({ x: 800, y: 560, zoom: 1.2 }, 0.8); f5.tw({ turn: 0.15 }, 0.5); k5.tw({ turn: 0.15 }, 0.5); f5.face('joy', 0.4); k5.face('joy', 0.4); f5.tw({ rot: 4 }, 0.8); k5.tw({ rot: -3 }, 0.8);
    E.fx('hearts', [JX, 560], { n: 5, dur: 2.2 }); E.sfx('sparkle', { gain: 0.5 });
    E.wait(2.4);
    // ...pop
    E.music(null); b5.set(null); E.sfx('pop', { pitch: 1.7, gain: 0.7 }); E.fx('debris', [JX, 672], { col: GLUE, n: 6, s: 0.5 }); E.fx('poof', [JX, 672], { col: GLUE, s: 0.3 });
    f5.tw({ armR: 80 }, 0.2, 'back'); k5.tw({ armR: 48 }, 0.2, 'back'); f5.squash(0.08, 0.3); k5.squash(0.06, 0.3); E.mark('pop');
    E.wait(1.1);
    f5.face('oh', 0.2); f5.tw({ turn: 0.55, rot: 0 }, 0.2); f5.tw({ armR: 120 }, 0.3); f5.look(1, -0.3); E.cam.on(f5, 1.9, 0.3); E.wait(1.0);
    k5.face('oh', 0.2); k5.tw({ turn: 0.55, rot: 0 }, 0.2); k5.tw({ armR: 110 }, 0.3); k5.look(1, -0.4); E.cam.on(k5, 1.6, 0.3); E.wait(1.0);
    f5.arms('down', 0.3); k5.arms('down', 0.3); f5.look(k5); k5.look(f5); f5.face('neutral'); k5.face('neutral'); E.cam.to({ x: 800, y: 560, zoom: 1.25 }, 0.3);
    E.wait(0.6); E.cam.to({ x: 800, y: 580, zoom: 1.45 }, 2.2, 'io'); E.sfx('heartbeat', { gain: 0.6 }); E.sfx('heartbeat', { gain: 0.6, dt: 0.8 }); E.sfx('heartbeat', { gain: 0.6, dt: 1.6 });
    E.wait(2.2);
    f5.face('sus', 0.2); f5.look(-1, 0.4); E.sfx('blink'); E.wait(0.6);
    k5.face('sus', 0.2); k5.look(1, 0.5); E.sfx('blink', { pitch: 0.8 }); E.wait(0.6);
    // GRAB AND RUN
    E.cam.wide(0); E.cam.cut({ x: 1150, y: 540, zoom: 1.0 }); f5.zipTo(1240); E.mark('grab');
    E.wait(0.36);
    heap5.attach(f5, 'top', { dy: 12 }); heap5.set({ size: 0.55 }); heap5.layer(4); f5.arms('carry', 0.1); f5.face('laugh'); f5.voice('laugh', { dur: 0.6 });
    k5.take('shock'); E.music('chase');
    E.wait(0.4);
    f5.runTo(PUD + 10, 0.35, { skid: false, scramble: true }); k5.face('rage', 0.15, 'big', { mo: 1.1 }); k5.tw({ red: 0.6 }, 0.3); k5.voice('yell', { dur: 0.6 }); k5.fx('steam', { anchor: 'head' }); E.cam.to({ x: 1300, y: 540, zoom: 1.0 }, 0.5);
    E.wait(0.65);
    // stuck!
    E.sfx('splat'); E.sfx('squeak', { pitch: 0.6 }); f5.tw({ lean: 0.55 }, 0.06, 'out'); E.at(0.08, () => f5.tw({ lean: 0 }, 0.5, 'elastic')); f5.set({ gait: 0 }); f5.squash(0.2, 0.4); f5.face('shock', 0.05); heap5.squash(0.3, 0.4);
    k5.runTo(PUD - 335, 0.5, { skid: false }); E.wait(0.3); E.mark('stuck');
    f5.turn('left'); f5.look(-1, 0); f5.face('scared');
    E.wait(0.5);
    E.sfx('splat'); E.sfx('crash', { gain: 0.6 }); k5.set({ gait: 0 }); k5.tw({ lean: 0.45 }, 0.06, 'out'); E.at(0.08, () => k5.tw({ lean: 0 }, 0.5, 'elastic')); k5.squash(0.15, 0.4); E.cam.shake(16, 0.3); k5.calm(0.3); k5.face('shock', 0.05);
    E.cam.to({ x: PUD - 140, y: 600, zoom: 1.45 }, 0.3);
    E.wait(0.7);
    f5.jitter(4, 0.9); k5.jitter(5, 0.9); f5.tw({ gait: 0.6 }, 0.1); k5.tw({ gait: 0.6 }, 0.1); f5.osc('walk', 0.2, 6, 0.9); k5.osc('walk', 0.2, 5, 0.9); E.sfx('stretch', { gain: 0.6 }); E.sfx('squeak', { dt: 0.4, gain: 0.5 });
    f5.face('determined', { te: 1 }); k5.face('angry', { te: 1 });
    E.wait(1.0); f5.tw({ gait: 0 }, 0.1); k5.tw({ gait: 0 }, 0.1);
    f5.look(0, 1); k5.look(0, 1); f5.face('oh'); k5.face('oh'); E.cam.to({ x: PUD - 140, y: 760, zoom: 1.5 }, 0.3); E.wait(0.9);
    f5.look(k5); k5.look(f5); f5.face('gulp'); k5.face('sus'); E.cam.to({ x: PUD - 140, y: 600, zoom: 1.45 }, 0.3); E.wait(0.9);
    // the gull takes the lot
    const gull5 = E.add('gull', -200, 200); gull5.set({ gait: 1 }); gull5.moveTo(PUD + 20, f5.anchor('top')[1] - 120, 0.7, 'in'); E.sfx('whoosh');
    E.wait(0.7);
    heap5.attach(gull5, 'feet', { dy: 60 }); gull5.face('grin'); gull5.voice('laugh', { as: 'gull', dur: 0.7 }); gull5.moveTo(2400, -100, 1.2, 'in'); gull5.voice('squawk'); f5.face('shock'); k5.face('shock'); f5.look(1, -1); k5.look(1, -1); E.cam.to({ x: PUD, y: 520, zoom: 1.2 }, 0.3);
    E.wait(1.3);
    E.music(null); f5.face('deadpan'); k5.face('deadpan'); f5.tw({ turn: 0 }, 0.1); k5.tw({ turn: 0 }, 0.1); f5.look(0, 0); k5.look(0, 0); E.cam.to({ x: PUD - 140, y: 600, zoom: 1.4 }, 0.2);
    E.wait(1.4);
    E.sfx('drip');
    E.end([PUD - 150, 620], { r: 300 });
  },
};
