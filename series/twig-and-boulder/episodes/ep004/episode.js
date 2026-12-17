// Twig & Boulder, episode 4: The Rainy Day
module.exports = {
  title: 'The Rainy Day',
  description: 'It starts to rain on the riverbank. Boulder the capybara loves it: he sits under one giant leaf and does not move. Twig the chameleon hates getting wet, and one little rain cloud follows only him. He hides, he turns invisible, he even builds a house... but the driest place there is was right there all along.',
  tags: 'twig and boulder, funny cartoon, cartoon for kids, no dialogue cartoon, chameleon cartoon, capybara, rain cartoon, rainy day, rain cloud, rainbow, umbrella, slapstick, funny animation, kids cartoon, silent cartoon, tiny wiggle tv',
  thumb: { t: 81.1, text: 'RAINY|DAY!', pos: 'left' },
  build(E, T) {
    const GY = T.GY, K = T.K, { skin, tongue, stack, lerp, clamp, hash, TAU } = T;
    const BX = 1480, EX = 1176, LEAF = '#46b058', LEAFD = '#2c8544', BOW = ['#ff4b4b', '#ff9a2e', '#ffe14a', '#4fd65a', '#3fa8ff', '#9a6bff']; // Boulder, the spot at the edge of his leaf
    const toCam = (who, s) => { who.tw({ turn: 0, lx: 0, ly: 0 }, 0.1); E.wait(s); who.tw({ turn: 0.55 }, 0.1); }; // a look straight at the audience

    // =============== things this episode adds ===============
    T.SK.rainbow = { body: '#ff8fc7', belly: '#fff3c9', dark: '#d94f8c', pat: null };
    E.defProp('bigleaf', { w: 560, h: 120, shadow: false, stretch: false, params: { sag: 0 }, anchors: (P) => ({ top: [360, -628], mid: [360, -546], edge: [628, -508] }), // held by the stalk (0,0); the blade hangs over the holder's head
      draw(c, P) {
        c.beginPath(); c.moveTo(0, 40); c.quadraticCurveTo(-30, -500, 360, -560); K.paint(c, null, K.INK, 22); K.paint(c, null, '#6fbf4a', 11);
        c.translate(360, -540);
        K.blob(c, (q) => K.smooth(q, [[-282, 42], [-214, -24], [-118, -70], [0, -90], [118, -70], [214, -24], [282, 42], [196, 12], [96, -2], [0, -6], [-96, -2], [-196, 12]]), LEAF, { sh: [0, -18], dark: LEAFD });
        c.beginPath(); c.moveTo(-258, 28); c.quadraticCurveTo(0, -98, 258, 28); K.paint(c, null, K.shade(LEAF, 1.3), 5);
        for (const x of [-170, -85, 0, 85, 170]) { const y = 28 - 63 * (1 - (x / 258) * (x / 258)); K.line(c, [[x, y], [x * 1.08, y - 26]], K.shade(LEAF, 1.3), 4); }
      } });
    E.defProp('leaflet', { w: 200, h: 190, shadow: false, stretch: false, params: { inv: 0 }, anchors: () => ({ top: [0, -196] }), // a small leaf umbrella; inv 1 = blown inside out
      draw(c, P) { const v = 1 - 2 * clamp(P.inv), Y = -150;
        K.line(c, [[0, 0], [0, Y]], K.INK, 15); K.line(c, [[0, 0], [0, Y]], '#6fbf4a', 7);
        K.blob(c, (q) => K.smooth(q, [[-100, Y + 34 * v], [-60, Y - 14 * v], [0, Y - 42 * v], [60, Y - 14 * v], [100, Y + 34 * v], [52, Y + 10 * v], [0, Y - 2 * v], [-52, Y + 10 * v]]), LEAF, { sh: [0, -10 * v], dark: LEAFD });
        c.beginPath(); c.moveTo(-84, Y + 24 * v); c.quadraticCurveTo(0, Y - 40 * v, 84, Y + 24 * v); K.paint(c, null, K.shade(LEAF, 1.3), 4);
      } });
    E.defProp('bloom', { w: 150, h: 230, shadow: false, stretch: false, params: { fill: 0 }, anchors: () => ({ top: [0, -236] }), // a cup-shaped flower. It holds water rather well
      draw(c, P) { const f = clamp(P.fill);
        K.line(c, [[0, 0], [0, -116]], K.INK, 14); K.line(c, [[0, 0], [0, -116]], '#6fbf4a', 6);
        if (f > 0.03) K.ell(c, 0, -214 - 8 * f, 58, 8 + 18 * f, '#8fdcff', K.INK, 4);
        K.blob(c, (q) => { q.beginPath(); q.moveTo(-74, -226); q.bezierCurveTo(-86, -150, -40, -108, 0, -108); q.bezierCurveTo(40, -108, 86, -150, 74, -226); q.quadraticCurveTo(52, -192, 37, -230); q.quadraticCurveTo(18, -192, 0, -234); q.quadraticCurveTo(-18, -192, -37, -230); q.quadraticCurveTo(-52, -192, -74, -226); q.closePath(); }, '#ff8fc0', { sh: [-8, -6], dark: '#e0609a' });
        K.ell(c, -34, -160, 9, 18, 'rgba(255,255,255,.45)', null, 0, 0.3);
      } });
    E.defProp('drop', { w: 22, h: 34, shadow: false, draw(c) { c.beginPath(); c.moveTo(0, -34); c.bezierCurveTo(14, -16, 12, 0, 0, 0); c.bezierCurveTo(-12, 0, -14, -16, 0, -34); c.closePath(); K.paint(c, '#9fe1ff', K.INK, 4); K.ell(c, -3, -10, 2.5, 5, '#ffffff'); } });
    E.defProp('hut', { w: 330, h: 420, stretch: false, anchors: () => ({ top: [0, -424] }), // four walls around a window (whoever stands inside shows through it) and a leaf roof
      draw(c) { const W1 = '#c98a4f', W2 = '#a56a36';
        c.fillStyle = W1; for (const [x, y, w, h] of [[-140, -296, 56, 296], [84, -296, 56, 296], [-140, -100, 280, 100], [-140, -296, 280, 52]]) c.fillRect(x, y, w, h);
        for (let x = -112; x <= 112; x += 56) K.line(c, [[x, Math.abs(x) > 60 ? -290 : -92], [x, -6]], W2, 4);
        K.rr(c, -140, -296, 280, 296, 10, null, K.INK, 6); K.rr(c, -84, -244, 168, 144, 14, null, K.INK, 6); K.rr(c, -98, -108, 196, 18, 6, '#e0a868', K.INK, 5);
        K.blob(c, (q) => { q.beginPath(); q.moveTo(-200, -272); q.quadraticCurveTo(-90, -402, 0, -426); q.quadraticCurveTo(90, -402, 200, -272); q.quadraticCurveTo(100, -302, 0, -290); q.quadraticCurveTo(-100, -302, -200, -272); q.closePath(); }, LEAF, { sh: [0, -14], dark: LEAFD });
        c.beginPath(); c.moveTo(0, -420); c.lineTo(0, -294); K.paint(c, null, K.shade(LEAF, 1.3), 4);
      } });
    const NIL = { w: 10, h: 10, shadow: false, stretch: false, draw() {} };
    // the weather of the current scene: grey sky and clouds, rain with splashes (not under a roof), the rising water, the rainbow. Values live on `sky`: rain, water, bow
    const weather = () => {
      const sky = E.prop({ ...NIL, params: { rain: 0, bow: 0, water: 0 } }, 0, -3000), roofs = [];
      E.custom((c, t, S) => { const r = S.state(sky).val('rain'), b = S.state(sky).val('bow');
        if (r > 0.01) { c.fillStyle = `rgba(54,66,104,${(0.5 * Math.min(1, r)).toFixed(3)})`; c.fillRect(-1600, -1400, 5200, 3600); c.globalAlpha = Math.min(1, r * 1.3) * 0.92; for (let i = 0; i < 11; i++) T.cloud(c, -420 + i * 280 + Math.sin(t * 0.25 + i * 2) * 36, -60 + hash(i + 11) * 110, 2 + hash(i + 4) * 0.9, i % 2 ? '#5d6884' : '#6f7a96'); c.globalAlpha = 1; }
        if (b > 0.01) { c.globalAlpha = b * 0.9; c.lineWidth = 31; BOW.forEach((col, i) => { c.beginPath(); c.arc(900, 930, 840 - i * 30, Math.PI, TAU); c.strokeStyle = col; c.stroke(); }); c.globalAlpha = 1; }
      }, { z: -9000 });
      E.custom((c, t, S) => { const w = S.state(sky).val('water'); if (w < 0.01) return; const y = lerp(GY + 84, GY - 60, w);
        c.beginPath(); c.moveTo(-1600, 1900); for (let x = -1600; x <= 3600; x += 60) c.lineTo(x, y + Math.sin(x * 0.012 + t * 2.2) * 5); c.lineTo(3600, 1900); c.closePath(); c.fillStyle = `rgba(74,164,236,${(0.62 * Math.min(1, w * 5)).toFixed(3)})`; c.fill(); c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 5; c.stroke();
        for (let i = 0; i < 16; i++) { const x = -500 + hash(i + 60) * 2900 + Math.sin(t * 0.7 + i) * 30, yy = y + 24 + hash(i + 61) * 190; c.beginPath(); c.moveTo(x, yy); c.quadraticCurveTo(x + 36, yy - 7, x + 72, yy); c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 4; c.stroke(); }
      }, { z: 2600 });
      E.custom((c, t, S) => { const r = S.state(sky).val('rain'); if (r < 0.01) return; const R = roofs.filter((q) => S.state(q[0]).vis).map((q) => [S.anchor(q[0], q[1]), q[2], q[3]]), dry = (x, y) => R.some(([p, hw, dy]) => Math.abs(x - p[0]) < hw && y > p[1] + dy);
        c.fillStyle = `rgba(40,60,120,${(0.07 * Math.min(1, r)).toFixed(3)})`; c.fillRect(-1600, -1400, 5200, 3600);
        c.lineCap = 'round'; c.lineWidth = 4; c.strokeStyle = 'rgba(214,238,255,.6)'; c.beginPath();
        for (let i = 0, n = Math.round(Math.min(1.7, r) * 120); i < n; i++) { const fl = 800 + hash(i + 2) * 280, x = -500 + hash(i) * 2900, y = ((t * (1300 + 500 * hash(i + 5)) + hash(i + 1) * 1500) % 1500) - 420; if (y > fl || dry(x, y)) continue; c.moveTo(x, y); c.lineTo(x - 8, y + 56); }
        c.stroke(); c.lineWidth = 3; c.strokeStyle = '#e6f6ff';
        for (let i = 0, n = Math.round(26 * Math.min(1.5, r)); i < n; i++) { const u = t * 2.2 + hash(i + 40), k = Math.floor(u), q = u - k, x = -400 + hash(i * 7 + k * 13) * 2700, y = 806 + hash(i * 3 + k * 5 + 1) * 250; if (dry(x, y)) continue; c.globalAlpha = (1 - q) * 0.7; c.beginPath(); c.ellipse(x, y, 6 + 26 * q, 2 + 8 * q, 0, 0, TAU); c.stroke(); }
      }, { front: true });
      return { sky, roofs };
    };
    // a small puffy cloud with no face. `auto` 1 = it floats after `who` by itself; 0 = it is moved like any prop. rain, dark, fl (where its rain lands), h (how high above who)
    const PUFFS = [[-74, -36, 40], [-30, -70, 50], [34, -62, 46], [80, -34, 36], [4, -34, 44]];
    const drawCloud = (c, dark, t) => { const col = K.mixc('#f7f9ff', '#666f8c', dark), sh = K.shade(col, 0.8), all = (f) => { for (const [x, y, r] of PUFFS) f(x, y, r + Math.sin(t * 2 + x) * 1.5); };
      all((x, y, r) => K.ell(c, x, y, r, r, null, K.INK, 12)); K.rr(c, -112, -44, 224, 44, 22, null, K.INK, 12);
      all((x, y, r) => K.ell(c, x, y, r, r, sh)); K.rr(c, -112, -44, 224, 44, 22, sh);
      all((x, y, r) => K.ell(c, x - 5, y - 9, r - 7, r - 7, col)); K.rr(c, -104, -50, 200, 34, 17, col); K.ell(c, -34, -88, 20, 8, 'rgba(255,255,255,.6)', null, 0, -0.4);
    };
    const mkCloud = (who, x, y) => {
      const cl = E.prop({ w: 230, h: 120, shadow: false, stretch: false, params: { auto: 0, rain: 0, dark: 0.5, fl: GY + 14, h: 440 }, draw() {} }, x, y);
      const follow = (t) => { const a = who.pos(t - 0.2), b = who.pos(t - 0.42), d = who.pos(t - 0.64); return [(a[0] + b[0] + d[0]) / 3, Math.min(GY, (a[1] + b[1]) / 2) - cl.v('h', t) + Math.sin(t * 2.3) * 8]; };
      const where = (t = E.t) => { const p = cl.pos(t), a = cl.v('auto', t); if (a < 0.001) return p; const f = follow(t); return [lerp(p[0], f[0] + p[0] - cl.v('x', t), a), lerp(p[1], f[1] + p[1] - cl.v('y', t), a)]; };
      E.custom((c, t, S) => { const s = S.state(cl); if (!s.vis) return; const [X, Y] = where(t), k = s.size, rain = s.val('rain'), fl = s.val('fl'), hw = 92 * k * s.sx, D = fl - Y;
        if (rain > 0.02 && D > 12) { c.lineCap = 'round';
          for (let i = 0, n = Math.round(20 * Math.min(2.4, rain) * Math.max(0.4, k)); i < n; i++) { const xx = X + (hash(i * 3 + 1) - 0.5) * 2 * hw, p = (t * (2.2 + hash(i + 7)) * 420 / Math.max(140, D) + hash(i + 9)) % 1, yy = Y - 8 + p * D, L = Math.min(38, fl - yy); K.line(c, [[xx, yy], [xx, yy + L]], '#8fd4ff', 7); K.line(c, [[xx, yy], [xx, yy + L]], '#eaf8ff', 2.5); }
          for (let i = 0; i < 5; i++) { const u = t * 3 + hash(i + 20), kk = Math.floor(u), q = u - kk; c.globalAlpha = (1 - q) * 0.9; K.ell(c, X + (hash(kk * 7 + i) - 0.5) * 2 * hw, fl, 5 + 20 * q, 2 + 6 * q, null, '#eaf8ff', 3); } c.globalAlpha = 1; }
        c.translate(X, Y); c.rotate(s.rot); c.scale(k * s.sx, k * s.sy); drawCloud(c, clamp(s.val('dark')), t);
      }, { z: 4500 });
      cl.where = where; cl.free = () => { const p = where(); cl.set({ x: p[0], y: p[1], auto: 0 }); return cl; }; cl.chase = (d = 0.5) => cl.tw({ auto: 1 }, d, 'io');
      cl.sign = (sym, dur = 1) => { const p = where(); E.fx('emote', [p[0], p[1] - 120 * cl.v('size')], { sym, dur }); if (sym === '!') E.sfx('take', { gain: 0.5 }); else E.sfx('squeak', { pitch: 1.5, gain: 0.5 }); };
      return cl;
    };
    // rainbow stripes painted over Twig's own colours (value `bow` 0..1)
    const bowOn = (who) => E.custom((c, t, S) => { const s = S.state(who), a = clamp(s.val('bow')); if (a < 0.02 || !s.vis) return; s.M.apply(c);
      K.smooth(c, [[0, -250], [52, -238], [88, -196], [90, -150], [70, -112], [80, -62], [60, -22], [0, -8], [-60, -22], [-80, -62], [-70, -112], [-90, -150], [-88, -196], [-52, -238]]); c.clip();
      c.globalCompositeOperation = 'color'; c.globalAlpha = a; c.rotate(-0.3); BOW.forEach((col, i) => { c.fillStyle = col; c.fillRect(-260, -292 + i * 50, 520, 51); });
    }, { z: 5200 });
    const plip = (x, y0, y1, o = {}) => { const d = E.prop('drop', x, y0, { size: o.s || 1 }), dur = o.dur || 0.28; d.layer(5000); d.tw({ y: y1 }, dur, 'in'); E.at(dur, () => { d.hide(); E.sfx('drip', { pitch: o.pitch || 1, at: x }); E.fx('splash', [x, y1], { s: o.fx || 0.3 }); }); }; // one fat drop
    const pour = (x, y0, y1, dur = 0.7, w = 80) => { const t0 = E.t; // a whole column of water
      E.custom((c, t) => { const p = (t - t0) / dur, a = y0 + (y1 - y0) * clamp((p - 0.5) / 0.5), b = y0 + (y1 - y0) * clamp(p / 0.22), ww = w * (0.85 + 0.15 * Math.sin(t * 34)); if (b - a < 6) return; c.beginPath(); c.roundRect(x - ww / 2, a, ww, b - a, Math.min(ww / 2, (b - a) / 2)); K.paint(c, '#8fdcff', K.INK, 6); c.beginPath(); c.roundRect(x - ww * 0.3, a + 8, ww * 0.16, Math.max(2, b - a - 20), 6); c.fillStyle = 'rgba(255,255,255,.7)'; c.fill(); }, { z: 4400, dur });
      E.at(dur * 0.22, () => { E.fx('splash', [x, y1], { s: w / 50 }); E.sfx('splash', { at: x }); }); };
    const bed = (t0, t1) => { // the sound of rain: a soft hiss and little plips
      for (let t = t0; t < t1; t += 19.6) E.sfx('wind', { dt: t - E.t, dur: Math.min(50, (t1 - t) * 2.5 + 2), pitch: 2.5, gain: 0.13 });
      for (let k = 0, t = t0 + 0.4; t < t1 - 0.5; t += 0.27, k++) E.sfx('drip', { dt: t - E.t + hash(k) * 0.2, gain: 0.03 + 0.05 * hash(k + 50), pitch: [0.6, 0.8, 1, 1.25, 1.5][k * 7 % 5], at: 200 + hash(k + 130) * 1500 }); };

    // =============== COLD OPEN: a lovely sunny day. For three seconds ===============
    E.scene('bank');
    const bush = E.prop('bush', 120, 905), shr = E.prop('shroom', 452, GY + 12);
    const { sky, roofs } = weather();
    const boulder = E.add('boulder', BX, undefined, { dir: -1, face: 'zen' }), st = stack(boulder);
    const tot = E.add('tot', 0, 0, { dir: -1, face: 'asleep' }); tot.attach(boulder, 'top', { scale: false }); tot.layer(3); st.items.push(tot);
    const leaf = E.prop('bigleaf', 0, 0, { hide: true }); leaf.attach(boulder, 'handL', { scale: false, rot: false }); leaf.layer(-3); roofs.push([leaf, 'mid', 268, -34]);
    const pud = E.prop('puddle', 900, GY + 26, { color: '#8fd0f2', hide: true });
    const twig = E.add('twig', 700, GY, { face: 'joy' }), tg = tongue(twig), cl = mkCloud(twig, 700, -500); bowOn(twig);
    const edge = () => leaf.anchor('edge'), bpat = () => { boulder.osc('armR', 9, 3.4, 0.6); E.sfx('pat', { at: BX }); E.at(0.3, () => E.sfx('pat', { at: BX })); };

    E.music('stroll'); E.cam.cut({ x: 700, y: 610, zoom: 1.5 });
    twig.dance(2.3, 104); twig.fx('notes', { anchor: 'head', dur: 2.2 }); E.wait(2.0); // what a lovely sunny day
    plip(706, 330, GY - 262); E.wait(0.3); E.music(null); twig.face('oh', 0.06); twig.squash(0.2, 0.3); twig.arms('down'); E.wait(0.6); // plip?
    twig.tw({ split: 1 }, 0.15); twig.look(0.7, -0.6); E.wait(0.9); // one eye goes up to have a look
    plip(742, 330, GY - 200, { pitch: 1.3 }); E.wait(0.28); twig.face('ouch', 0.05); twig.tw({ split: 0 }, 0.1); twig.squash(0.18, 0.3); E.wait(0.7); // right in it
    E.cam.wide(0.9); sky.tw({ rain: 0.3 }, 1.5, 'lin'); E.sfx('rumble', { dur: 2.2, gain: 0.9 }); twig.face('gulp', 0.2); twig.look(0, -1); E.wait(1.6);
    const rain0 = E.t; sky.tw({ rain: 1 }, 0.6); pud.show(); pud.set({ grow: 0.1 }); pud.tw({ grow: 0.6 }, 20, 'lin'); twig.take('shock'); twig.voice('eek'); E.wait(0.85); // and down it comes
    E.music('chase'); twig.face('scared'); twig.arms('cover', 0.1); twig.runTo(440, 0.45, { skid: false }); E.wait(0.85); twig.runTo(940, 0.5, { skid: false }); E.wait(0.9); twig.runTo(640, 0.35, { skid: false }); E.wait(0.75); E.music(null);
    twig.arms('down'); skin(twig, 'blue', 0.6); twig.face('sad'); twig.jitter(5, 1.2, 24); E.sfx('chatter', { dur: 1.1, gain: 0.5 }); twig.voice('brr'); E.wait(1.4); // wet. Cold. Blue
    // Boulder, on the other hand
    E.mark('boulder'); E.cam.cut({ x: BX - 30, y: 440, zoom: 1.6 }); E.music('zen'); E.wait(0.5);
    plip(BX - 14, 180, GY - 352, { dur: 0.3 }); E.wait(0.3); boulder.face('chill', 0.3, 'io'); boulder.squash(0.05, 0.3); boulder.sfx('blink'); E.wait(0.8); boulder.tw({ ly: -1, lx: 0 }, 0.25); E.wait(0.8);
    boulder.face('happy', 0.3, 'io', { mo: 1.2, tg: 1, eo: 0.2 }); E.wait(0.6); plip(BX - 24, 210, GY - 268, { pitch: 0.8 }); E.wait(0.3); boulder.face('yum', 0.2); E.sfx('gulp', { gain: 0.5 }); boulder.squash(0.05, 0.3); E.wait(0.8); // he LIKES it
    boulder.voice('aww', { gain: 0.6 }); boulder.face('zen', 0.4, 'io'); E.wait(0.9);
    tot.face('sad', 0.1); tot.jitter(3, 0.7); E.sfx('tweet', { gain: 0.5, pitch: 0.8 }); E.wait(0.6); boulder.face('chill', 0.2); boulder.tw({ ly: -1, lx: 0 }, 0.2); E.wait(0.7); // the bird does not
    boulder.tw({ armL: 130 }, 0.3, 'antic'); E.wait(0.35); E.sfx('snap'); E.sfx('swish'); leaf.pop(1, 0.4); boulder.arms([60, 12], 0.4, 'back'); E.cam.to({ x: BX - 60, y: 420, zoom: 1.12 }, 0.5); E.wait(0.7); // one very big leaf
    tot.face('joy'); tot.hop(2, 18, 0.2); E.sfx('tweet', { gain: 0.6 }); boulder.face('zen', 0.4, 'io'); boulder.voice('sigh', { gain: 0.5 }); E.wait(1.3);
    // ...and one very small cloud
    E.mark('cloud'); E.music(null); E.cam.wide(0.6); twig.turn('right'); twig.face('plead'); twig.look(1, -0.3); E.wait(1.0);
    cl.set({ x: 640, y: -260 }); cl.tw({ y: GY - 440 }, 1.0, 'back'); E.sfx('slideDown', { gain: 0.5 }); E.wait(0.8); twig.look(0, -1); twig.face('oh'); E.wait(0.6);
    cl.squash(0.3, 0.4); E.sfx('pfft', { gain: 0.5 }); cl.tw({ rain: 1 }, 0.2); twig.squash(0.2, 0.4); twig.face('deadpan', 0.1); E.wait(1.0); // a little extra, just for him
    cl.chase(0.3); E.music('sneak'); twig.walkTo(860, 0.8).w(0.7); twig.look(0, -1); twig.face('sus'); E.wait(0.5); twig.walkTo(560, 0.9).w(0.7); twig.look(0, -1); E.wait(0.5); // one step this way... one step that way
    twig.zipTo(900).w(0.3); twig.face('smug'); E.wait(0.45); twig.face('deadpan', 0.1); E.music(null); toCam(twig, 1.0);
    E.backdrop('speed', { color: '#6f86c9', only: [twig] }); E.cam.punch(twig, 2.2); twig.face('cry', 0.1); twig.voice('wah'); twig.jitter(4, 0.9); E.wait(1.1); E.backdrop(null); E.cam.wide();
    E.title();

    // =============== ACT 1: there is room under the big leaf. For one ===============
    E.mark('act1'); E.music('scheme'); E.cam.cut({ x: 1000, y: 560, zoom: 1.2 }); twig.face('sad', 0); E.wait(0.5);
    const wish = (c, t) => { K.blob(c, (q) => K.smooth(q, [[-84, -6], [-46, -40], [0, -52], [46, -40], [84, -6], [30, -18], [-30, -18]]), LEAF, { lw: 4, sh: null }); K.line(c, [[0, -16], [0, 52]], K.INK, 5); K.ell(c, -26, 42, 18, 18, '#7bd63f', K.INK, 4); for (let i = 0; i < 5; i++) { const x = -96 + i * 48, y = -72 + ((t * 80 + i * 37) % 44); K.line(c, [[x, y], [x - 3, y + 14]], '#5ab8f0', 4); } };
    twig.look(1, -0.2); twig.face('oh'); E.wait(0.5); twig.think(wish, 1.6); E.wait(1.8); twig.face('scheme'); E.wait(0.5); // a dry spot!
    cl.free(); twig.zipTo(EX).w(0.3); cl.sign('?'); cl.tw({ x: 640 }, 1.8, 'io'); cl.osc('rot', 6, 0.8, 1.8); // the cloud looks the wrong way
    E.cam.to({ x: 1330, y: 500, zoom: 1.3 }, 0.6); E.wait(0.5); twig.turn('left'); twig.face('smug'); twig.arms('hips'); E.wait(0.6); skin(twig, 'green', 0.6); twig.voice('phew'); E.wait(0.9); // dry at last
    boulder.face('chill', 0.3); boulder.look(-1, 0.5); boulder.sfx('blink'); tot.look(-1, 0.6); E.wait(0.9); boulder.face('zen', 0.4, 'io'); E.wait(0.4);
    { const e = edge(); plip(e[0] - 26, e[1] + 6, GY - 262); } E.wait(0.3); twig.face('oh', 0.06); twig.squash(0.16, 0.3); twig.arms('down'); E.wait(0.6); twig.look(0.5, -1); E.wait(0.5); // the edge of a leaf drips
    { const e = edge(); plip(e[0] - 6, e[1] + 6, GY - 200, { pitch: 1.3 }); } E.wait(0.3); twig.face('ouch', 0.05); twig.squash(0.16, 0.3); E.wait(0.7);
    twig.turn('right'); twig.face('determined'); twig.arms('reach'); twig.tw({ lean: 0.32, x: EX + 14 }, 0.2, 'out'); E.wait(0.25); // budge up!
    twig.face('strain'); twig.tw({ gait: 1 }, 0.1); twig.tw({ walk: twig.v('walk') + 7 }, 1.5, 'lin'); E.sfx('stretch'); twig.fx('sweat', { anchor: 'head' }); boulder.shake(1.5, 1.5);
    for (let i = 0; i < 4; i++) E.at(i * 0.36, () => { E.sfx('scramble', { gain: 0.6 }); E.fx('dust', [EX - 60, GY], { s: 0.8, dir: -1, back: true }); });
    E.at(0.6, () => { tot.look(-1, 0.9); tot.face('laugh'); tot.voice('snicker', { dur: 0.7 }); }); E.wait(1.5); twig.tw({ gait: 0 }, 0.1); twig.tw({ lean: 0, x: EX }, 0.2); twig.face('dizzy'); twig.voice('phew'); twig.arms('down'); tot.face('happy'); E.wait(0.7);
    boulder.voice('hmm', { gain: 0.6 }); boulder.squash(0.03, 0.4); E.wait(0.5); { const e = edge(); plip(e[0] - 26, e[1] + 6, GY - 262, { pitch: 0.8, s: 1.3 }); } E.wait(0.3); twig.squash(0.2, 0.3); twig.turn('left'); twig.face('deadpan', 0.06); toCam(twig, 0.9);
    // and then it finds him. It fits under the leaf perfectly well
    E.music(null); E.cam.to({ x: 1180, y: 500, zoom: 1.15 }, 0.7); cl.chase(1.5); E.sfx('whoosh', { gain: 0.4 }); twig.look(-1, -0.5); twig.face('gulp', 0.1); twig.jitter(3, 0.8); E.wait(1.6);
    twig.look(0, -1); twig.face('deadpan', 0.1); E.wait(0.5); E.mark('thumb'); toCam(twig, 1.2);
    boulder.face('chill', 0.2); boulder.look(-1, -0.2); boulder.emote('?', 0.9); tot.look(-1, 0.3); tot.face('oh'); E.wait(1.1); boulder.voice('hmm', { gain: 0.6 }); boulder.face('zen', 0.4, 'io'); tot.face('happy'); E.wait(0.7);
    E.music('scheme'); twig.face('angry'); twig.arms('up'); twig.hop(3, 100, 0.28); for (let i = 0; i < 3; i++) E.sfx('swish', { dt: 0.1 + i * 0.28, pitch: 1 + i * 0.1 }); E.wait(1.0); twig.arms('down'); twig.face('think'); E.wait(0.6); // shoo! It bobs out of reach
    twig.look(0, -1); twig.face('oh', 0.2, 'io', { mw: 0.4, mo: 0.7 }); twig.tw({ sy: 1.14, sx: 0.93 }, 0.6, 'io'); E.sfx('inflate', { gain: 0.5 }); E.wait(0.7); // a deep breath...
    cl.free(); twig.tw({ sy: 1, sx: 1 }, 0.1, 'snap'); twig.face('whistle', 0.05); E.sfx('whoosh'); E.sfx('pfft', { gain: 0.6 }); E.fx('lines', [EX - 140, GY - 400], { dir: -1, len: 300, h: 120 }); cl.tw({ x: 840, y: GY - 560 }, 0.6, 'out'); cl.osc('rot', 10, 2, 0.9, { decay: 1 }); E.wait(0.8);
    twig.cheer(0.9); E.wait(1.1); cl.chase(1.3); twig.face('happy'); E.wait(1.4); twig.look(0, -1); twig.face('deadpan', 0.1); E.wait(0.8); // ...and it floats straight back, like a balloon
    twig.face('rage', 0.15); twig.voice('growl', { dur: 0.5 }); twig.tw({ sy: 0.68, sx: 1.22 }, 0.4, 'out'); E.sfx('windup'); E.wait(0.5); E.music(null); // right. A good hard headbutt
    cl.free(); twig.tw({ sy: 1.14, sx: 0.9 }, 0.08); twig.arms('up', 0.08); twig.keys('y', [[0.18, GY - 180, 'out'], [0.56, GY, 'in']]); E.sfx('jump'); E.at(0.1, () => cl.tw({ y: 268, sy: 0.42, sx: 1.4 }, 0.1, 'out'));
    E.wait(0.2); E.sfx('bonk', { pitch: 1.3 }); E.sfx('squeak', { pitch: 0.7 }); leaf.osc('rot', 2.5, 5, 0.7, { decay: 1 }); boulder.squash(0.05, 0.4); E.cam.shake(10, 0.2); E.mark('squeeze'); // the cloud is squeezed against the leaf like a sponge
    E.wait(0.16); pour(EX - 6, 270, GY, 1.1, 170); cl.tw({ sy: 1, sx: 1, y: GY - 440 }, 0.7, 'elastic');
    E.wait(0.2); twig.tw({ sy: 1, sx: 1 }, 0); twig.arms('down', 0); twig.flatten(); E.cam.shake(24, 0.4); E.fx('splash', [EX, GY], { s: 2.2 }); E.fx('splash', boulder, { anchor: 'face', s: 0.8 }); boulder.face('chill', 0.1); tot.face('oh'); E.wait(1.3);
    cl.chase(0.5); boulder.sfx('blink'); tot.laugh(0.9); E.wait(1.0); twig.unflatten(); E.wait(0.6); twig.face('deadpan'); toCam(twig, 1.0); tot.face('happy');
    twig.face('whistle', 0.1); twig.fx('sweat', { anchor: 'mouth', n: 3 }); E.sfx('bubble', { gain: 0.5 }); E.wait(0.8); // pthhh
    twig.face('strain'); twig.jitter(10, 0.9, 26); twig.osc('rot', 7, 9, 0.9); E.sfx('chatter', { dur: 0.8, gain: 0.5 }); for (let i = 0; i < 3; i++) E.at(i * 0.28, () => twig.fx('splash', { anchor: 'center', s: 1.1 })); E.at(0.3, () => { E.fx('splash', boulder, { anchor: 'face', s: 0.9 }); boulder.squash(0.04, 0.3); }); // he shakes himself dry. All over Boulder
    E.wait(1.0); twig.face('smile'); twig.voice('phew'); boulder.sfx('blink'); E.wait(0.6); boulder.face('yum', 0.3); E.wait(0.7); boulder.face('zen', 0.4, 'io'); twig.look(0, -1); twig.face('deadpan'); E.wait(0.8);
    twig.face('angry'); twig.look(-1, 0); E.wait(0.5); twig.emote('idea'); twig.face('scheme'); E.wait(1.1);

    // =============== ACT 2: his own umbrella. Four of them ===============
    E.mark('act2'); E.music('scheme'); E.cam.wide(0.6); twig.walkTo(700, 1.4).w(0.2); E.cam.to({ x: 600, y: 540, zoom: 1.2 }, 0.6);
    const grab = (name, o) => { tg.shoot([214, GY - 140], 0.12); E.sfx('zip'); E.wait(0.12); E.sfx('snap', { gain: 0.6 }); bush.shake(5, 0.3); E.fx('debris', [214, GY - 140], { col: '#2f9a4f', n: 5 }); const p = E.prop(name, 214, GY - 150, o); p.layer(5900); p.attach(tg.tip, 'center', { scale: false }); E.wait(0.3); tg.retract(0.16); E.wait(0.17); return p; }; // the tongue fetches something from the bush
    const umb = (p, dy) => { p.detach(); const a = twig.anchor('top'); p.tw({ x: a[0], y: a[1] + dy }, 0.2, 'back'); E.at(0.2, () => { p.attach(twig, 'top', { dy, scale: false }); p.layer(-3); }); twig.arms('up', 0.2); E.sfx('pop'); E.wait(0.25); }; // hold it over his head
    twig.face('aim'); twig.look(-1, 0); E.wait(0.5); const l1 = grab('leaflet', { size: 0.4 }); umb(l1, 40); twig.face('smug'); E.sfx('tada', { gain: 0.4 }); E.wait(1.0); // one: a leaf
    twig.look(0, -1); twig.face('oh'); E.wait(0.6); twig.face('deadpan', 0.1); E.sfx('tick'); toCam(twig, 1.1); // a bit small
    l1.detach(); l1.launch(-500, { twinkle: false, sfx: 'whoosh', poof: false }); twig.arms('down'); twig.face('determined'); E.wait(0.5);
    const l2 = grab('leaflet', { size: 1.12 }); cl.tw({ h: 545 }, 0.4); umb(l2, 70); cl.set({ fl: GY - 408 }); E.wait(0.3); twig.look(0, -1); twig.face('oh'); E.wait(0.7); // two: a bigger leaf. It works!
    twig.face('joy'); twig.voice('yay'); twig.bounce(14, 4, 0.6); E.music('stroll'); E.wait(0.7); twig.walkTo(960, 1.3).w(0.1); twig.walkTo(700, 1.3).w(0.2); // a dry little walk
    twig.look(0.4, -1); twig.face('happy', 0.1, 'lin', { tg: 1, mo: 0.5 }); E.sfx('pfft', { gain: 0.6 }); twig.jitter(3, 0.5); E.wait(0.8); E.music(null); // nyah
    cl.free(); cl.tw({ x: 1010, y: GY - 300 }, 0.6, 'io'); cl.tw({ rain: 0 }, 0.2); E.wait(0.6); twig.turn('right'); twig.face('oh'); twig.look(1, -0.3); // the cloud comes round the side, takes a big breath...
    cl.tw({ sx: 1.4, sy: 1.4, dark: 0.85 }, 0.8, 'io'); E.sfx('inflate', { pitch: 0.8 }); E.wait(0.9); twig.face('gulp', 0.1); E.wait(0.4);
    cl.tw({ sx: 0.8, sy: 0.86 }, 0.1, 'snap'); E.sfx('whoosh'); E.sfx('wind', { dur: 2.2, gain: 0.7 }); for (let i = 0; i < 9; i++) E.at(i * 0.16, () => E.fx('lines', [640 - i * 30, GY - 420 + (i % 3) * 130], { dir: -1, len: 520, h: 90 })); // ...and BLOWS
    l2.tw({ inv: 1 }, 0.1, 'snap'); E.sfx('pop'); twig.face('shock', 0.06, 'big'); twig.tw({ lean: -0.3 }, 0.15); E.wait(0.45); E.mark('wind');
    twig.voice('wah'); twig.tw({ x: 420 }, 0.8, 'in'); E.sfx('skid', { gain: 0.6 }); for (let k = 0; k < 6; k++) E.at(k * 0.12, () => E.fx('dust', [twig.T('x').at(E.t) - 30, GY], { s: 0.8, dir: 1, back: true })); E.wait(0.8);
    twig.tw({ lean: 0, rot: -40 }, 0.3); twig.tw({ x: -420, y: 180 }, 0.75, 'in'); E.sfx('whistleUp', { gain: 0.6 }); E.wait(0.8); twig.hide(); l2.hide(); cl.tw({ sx: 1, sy: 1, dark: 0.5 }, 0.5, 'elastic'); E.at(0.9, () => { E.fx('twinkle', [150, 120]); E.sfx('ting'); }); // up, up and away
    boulder.face('chill', 0.2); boulder.look(-1, -0.6); tot.look(-1, -0.6); tot.face('oh'); E.wait(1.1); cl.sign('?'); E.wait(0.9); cl.tw({ x: -400, y: 200 }, 0.6, 'in'); E.sfx('zip', { gain: 0.6 }); boulder.sfx('blink'); E.wait(0.9); boulder.face('zen', 0.4, 'io'); tot.face('happy'); E.wait(0.5); // the cloud goes to fetch him
    twig.set({ rot: 0, lean: 0 }); cl.set({ fl: GY + 14, h: 440, auto: 1, rain: 1 }); twig.dropIn(660); E.wait(0.95); twig.faint(); twig.fx('stars', { anchor: 'head', dur: 1.4 }); E.wait(1.5); twig.getUp(); twig.face('dizzy'); twig.osc('rot', 6, 1.5, 0.8); E.wait(1.0);
    E.music('scheme'); twig.turn('left'); twig.face('angry'); twig.look(-1, 0); E.wait(0.5); const fl = grab('bloom', { size: 0.9 }); cl.tw({ h: 560 }, 0.4); umb(fl, 56); cl.set({ fl: GY - 424 }); twig.face('smug'); E.wait(0.8); // three: a flower
    fl.tw({ fill: 1 }, 2.6, 'lin'); for (let i = 0; i < 7; i++) E.sfx('drip', { dt: i * 0.36, pitch: 0.7 + i * 0.13, gain: 0.8 }); E.wait(1.0); twig.look(0, -1); twig.face('sus'); E.wait(0.8); // a flower is a cup. A cup fills up
    twig.face('strain'); twig.tw({ sy: 0.86, sx: 1.06 }, 0.8, 'io'); twig.jitter(4, 1.0); E.sfx('creak'); E.wait(0.9); E.music(null); twig.face('gulp', 0.1); toCam(twig, 0.9);
    fl.tw({ spin: 180 }, 0.22, 'in'); E.sfx('swish'); E.wait(0.2); fl.set({ fill: 0 }); pour(twig.v('x'), GY - 400, GY - 60, 0.6, 130); twig.tw({ sy: 1, sx: 1 }, 0.3, 'elastic'); twig.squash(0.35, 0.5); twig.arms('down'); twig.face('ko', 0.05); E.cam.shake(14, 0.3); E.mark('cup'); E.wait(1.0); // and tips over
    twig.face('deadpan'); toCam(twig, 1.0); cl.set({ fl: GY + 14 }); cl.tw({ h: 440 }, 0.4);
    twig.tw({ armR: 160 }, 0.12, 'back'); E.wait(0.15); fl.detach(); fl.layer(1300); fl.tw({ size: 0.6 }, 0.8); { const a = tot.anchor('top', E.t + 0.8); fl.arcTo(a[0], a[1] + 24, 300, 0.8, { land: false }); } E.sfx('whoosh'); twig.arms('down'); E.cam.wide(0.7); // it makes a better hat. For somebody else
    E.wait(0.8); fl.attach(tot, 'top', { dy: 24, scale: false }); fl.layer(3); st.items.push(fl); tot.squash(0.3, 0.4); E.sfx('pop', { at: BX }); tot.face('oh'); tot.tw({ ly: -1 }, 0.1); E.wait(0.7); tot.face('joy'); tot.hop(2, 16, 0.2); E.sfx('tweet', { gain: 0.6 }); boulder.face('chill', 0.2); boulder.tw({ ly: -1, lx: 0 }, 0.2); E.wait(0.9); boulder.face('zen', 0.4, 'io');
    E.music('sneak'); twig.face('think'); twig.look(-1, 0.4); E.wait(0.6); twig.face('scheme'); twig.walkTo(560, 0.7).w(0.2); E.cam.to({ x: 600, y: 500, zoom: 1.15 }, 0.6); // four: a mushroom
    shr.layer(5900); shr.tw({ y: GY - 226, x: 556 }, 0.25, 'back'); shr.tw({ size: 1.6 }, 0.25); E.sfx('pop'); twig.arms('up', 0.2); E.wait(0.3); shr.attach(twig, 'top', { dy: 50, scale: false }); shr.layer(-3); cl.tw({ h: 560 }, 0.3); cl.set({ fl: GY - 376 }); twig.face('smug'); E.music(null); E.wait(1.2);
    for (const [k, s, f] of [[0, 2.3, 'oh'], [1, 3.0, 'sus'], [2, 3.8, 'gulp']]) { shr.grow(s, 0.5); cl.tw({ h: 300 + 100 * s }, 0.4); cl.set({ fl: GY - 216 - 100 * s }); E.sfx('inflate', { pitch: 1.2 - k * 0.15, gain: 0.6 }); E.sfx('boing', { pitch: 0.9 - k * 0.1 }); twig.face(f, 0.1); twig.look(0, -1); twig.tw({ sy: 1 - 0.07 * (k + 1), sx: 1 + 0.04 * (k + 1) }, 0.4); E.wait(k < 2 ? 0.95 : 0.7); } // mushrooms do love the rain
    E.mark('shroom'); twig.face('strain'); twig.jitter(5, 1.0); E.sfx('creak'); twig.fx('sweat', { anchor: 'head' }); E.wait(0.6); toCam(twig, 0.8);
    twig.arms('down', 0); twig.tw({ sy: 1, sx: 1 }, 0); twig.flatten(); shr.detach(); shr.layer(40); shr.tw({ y: GY + 12 }, 0.1, 'in'); E.sfx('crash'); E.cam.shake(30, 0.5); E.fx('ring', [556, GY], { flat: true, s: 2 }); cl.set({ fl: GY - 366 }); E.wait(1.0); // squash
    E.cam.cut({ x: BX - 60, y: 440, zoom: 1.4 }); boulder.face('chill', 0.2); boulder.look(-1, 0.2); tot.laugh(1.0); E.wait(0.9); boulder.sfx('blink'); E.wait(0.5); boulder.face('zen', 0.4, 'io'); boulder.voice('sigh', { gain: 0.5 }); tot.face('happy'); E.wait(0.9);
    E.cam.cut({ x: 700, y: 560, zoom: 1.2 }); twig.tw({ x: 800 }, 0.5, 'out'); E.sfx('slideUp', { gain: 0.4 }); E.wait(0.7); twig.unflatten(); twig.turn('left'); E.wait(0.5); twig.face('dizzy'); twig.osc('rot', 6, 1.5, 0.8); // he posts himself out from underneath
    shr.grow(1, 0.9, 'io'); E.sfx('pfft'); E.fx('splash', [556, GY], { s: 1.6 }); cl.set({ fl: GY + 14 }); cl.tw({ h: 440 }, 0.6); E.wait(1.1); twig.face('deadpan'); twig.look(0, -1); E.wait(0.7);

    // =============== ACT 3: run, hide, vanish ===============
    E.mark('act3'); twig.face('angry'); twig.look(0, -1); E.wait(0.5); twig.emote('idea'); twig.face('scheme'); E.wait(1.0);
    E.music('chase'); E.cam.wide(0.5); twig.arms('down'); twig.runTo(430, 0.5, { skid: false }); E.wait(1.2); twig.look(0, -1); twig.face('oh'); E.wait(0.4); twig.runTo(1010, 0.55, { skid: false }); E.wait(1.2); twig.look(0, -1); E.wait(0.3); // just run!
    twig.face('scared'); twig.runTo(430, 0.42, { scramble: false, skid: false }); E.wait(0.75); twig.runTo(1010, 0.42, { scramble: false, skid: false }); E.wait(0.75); twig.runTo(700, 0.3, { scramble: false }); E.wait(0.9); E.music(null);
    twig.face('dizzy'); twig.voice('phew'); twig.osc('sy', 0.06, 2.6, 1.6); twig.fx('sweat', { anchor: 'head' }); E.wait(0.8); cl.osc('sy', 0.14, 2.6, 1.3); cl.osc('sx', 0.08, 2.6, 1.3, { ph: 1.5 }); E.sfx('pfft', { gain: 0.3, pitch: 1.6 }); E.wait(1.2); // both of them are out of breath
    twig.face('think'); E.wait(0.6); cl.free(); twig.turn('right'); twig.face('shock', 0.08, 'big'); twig.arms('point', 0.1); twig.look(1, -0.4); twig.voice('gasp'); E.wait(0.5); // look! Over there!
    cl.tw({ x: 980, rot: 10 }, 0.5, 'out'); cl.tw({ rain: 0.3 }, 0.3); E.wait(0.3); cl.sign('?'); E.wait(0.3);
    E.music('sneak'); twig.face('scheme'); twig.sneakTo(178, 1.7).w(); twig.arms('down', 0.1); twig.tw({ sy: 0.56 }, 0.2, 'out'); E.sfx('swish'); bush.shake(4, 0.3); E.music(null); E.wait(0.5); // into the bush
    cl.tw({ rot: 0 }, 0.3); E.wait(0.4); cl.tw({ x: 700 }, 0.6, 'io'); E.wait(0.7); cl.sign('?'); cl.shake(5, 0.4); E.wait(0.9); boulder.face('chill', 0.2); boulder.look(-1, -0.4); cl.tw({ x: 1000 }, 0.9, 'io'); E.wait(1.0); cl.tw({ x: 520 }, 1.1, 'io');
    const bf = E.prop('butterfly', 2080, 320, { color: '#ffb52e' }); bf.layer(4000); { const a = fl.anchor('feet', E.t + 1.6); bf.moveTo(a[0], a[1], 1.6, 'io'); bf.osc('y', 18, 1.6, 1.4, { decay: 1 }); } // somebody else wants a dry spot
    E.wait(1.2); E.cam.to({ x: 420, y: 620, zoom: 1.45 }, 0.5); E.wait(0.4); bf.attach(fl, 'feet', { scale: false, rot: false }); bf.layer(3); st.items.push(bf); E.sfx('ting', { gain: 0.4, at: BX }); boulder.tw({ ly: -1, lx: 0 }, 0.2);
    twig.face('sus', 0); twig.look(1, -0.4); twig.tw({ sy: 1.04 }, 0.2, 'back'); E.sfx('pop', { pitch: 1.4, gain: 0.5 }); E.wait(1.0); twig.voice('snicker', { dur: 0.7 }); twig.jitter(3, 0.7); bush.jitter(4, 0.7); E.wait(0.8); boulder.face('zen', 0.4, 'io'); // a peek, and a giggle
    cl.jitter(6, 0.3); cl.sign('!'); twig.face('gulp', 0.08); E.wait(0.5); twig.tw({ sy: 0.56 }, 0.1); E.sfx('swish', { gain: 0.5 }); E.wait(0.25);
    E.cam.to({ x: 420, y: 520, zoom: 1.25 }, 0.4); cl.tw({ x: 178, y: GY - 520 }, 0.35, 'in'); E.sfx('zip'); E.wait(0.55); cl.tw({ dark: 0.9, sx: 1.25, sy: 1.25 }, 0.5, 'io'); E.sfx('rumble', { dur: 1.3 }); E.wait(0.7);
    cl.set({ fl: GY - 190 }); cl.tw({ rain: 2.4 }, 0.15); E.sfx('splash'); bush.shake(7, 1.5, 12); for (let i = 0; i < 4; i++) E.at(0.2 + i * 0.3, () => E.fx('splash', [120 + i * 40, GY - 200], { s: 1 })); E.wait(1.5); E.mark('bush'); // the bush gets a good watering
    cl.tw({ rain: 1, dark: 0.5, sx: 1, sy: 1 }, 0.5); cl.set({ fl: GY + 14 }); skin(twig, 'leaf', 0); twig.face('deadpan', 0); twig.tw({ sy: 1.05 }, 0.5, 'io'); E.sfx('slideUp', { gain: 0.3 }); E.wait(0.7); toCam(twig, 1.0); // and something rises out of it
    twig.face('whistle', 0.1); twig.fx('sweat', { anchor: 'mouth', n: 3 }); E.sfx('bubble', { gain: 0.5 }); E.wait(0.6); twig.tw({ sy: 1 }, 0.1); twig.face('angry'); twig.jumpTo(640, GY, 300, 0.6); cl.chase(0.6); E.cam.to({ x: 640, y: 560, zoom: 1.3 }, 0.8); E.wait(1.1);
    // gone! (almost)
    E.mark('ghost'); twig.turn('right'); twig.face('strain', 0.1); twig.shake(7, 1.0, 22); twig.tw({ red: 0.7 }, 1.0, 'in'); twig.tw({ armL: 40, armR: 40 }, 0.1); E.sfx('kettle', { dur: 1.0, gain: 0.5 }); E.wait(1.0);
    twig.set({ red: 0 }); skin(twig, 'green', 0); twig.tw({ ghost: 1 }, 0.12); E.sfx('magic'); twig.fx('sparkle', { n: 8, r: 150 }); twig.fx('poof', { s: 0.8 }); twig.arms('down'); twig.face('oh', 0.1); E.wait(0.7);
    cl.free(); cl.jitter(5, 0.4); cl.sign('?'); cl.tw({ rain: 0.25 }, 0.3); E.wait(1.0); twig.face('smug'); twig.look(0, -1); E.cam.wide(0.6); E.wait(0.7); // the cloud has lost him
    cl.tw({ x: 380 }, 0.8, 'io'); E.wait(0.9); twig.sfx('blink'); cl.tw({ x: 760 }, 1.0, 'io'); E.wait(0.45); twig.face('asleep', 0.05, 'lin', { sm: 0 }); E.wait(0.75); cl.sign('?'); E.wait(0.7); // eyes shut: nothing there at all
    cl.tw({ x: 250 }, 1.1, 'io'); E.wait(0.7); twig.face('sus', 0.15); twig.look(-1, -0.3); E.wait(0.6); twig.face('smug'); twig.voice('snicker', { dur: 0.5, gain: 0.5 }); E.wait(0.6);
    E.music('sneak'); for (let i = 0; i < 4; i++) E.at((i + 0.7) * 0.42, () => E.fx('ring', [640 + (i + 1) * 62, GY + 6], { flat: true, s: 0.35, col: '#dff4ff' })); twig.sneakTo(890, 1.7).w(); E.music(null); // tiptoe, tiptoe... splash
    E.fx('splash', [900, GY], { s: 1.4 }); E.sfx('splash'); pud.squash(0.2, 0.4); twig.face('gulp', 0.06); twig.look(0, 1); twig.squash(0.2, 0.3); E.cam.to({ x: 760, y: 540, zoom: 1.2 }, 0.4); E.wait(0.8);
    cl.jitter(6, 0.3); cl.sign('!'); E.wait(0.5); twig.look(-1, -0.3); twig.jitter(3, 0.9); E.sfx('heartbeat'); E.at(0.45, () => E.sfx('heartbeat')); E.wait(0.5); cl.tw({ x: 890, y: GY - 440 }, 0.4, 'in'); E.sfx('zip'); E.wait(0.7); twig.look(0, -1); E.wait(0.5);
    twig.face('asleep', 0.05, 'lin', { sm: 0 }); E.wait(0.8); cl.sign('?'); E.wait(0.9); twig.face('sus', 0.15); twig.look(0, -1); E.sfx('squeak', { pitch: 1.4, gain: 0.5 }); E.wait(0.6); // one peek too many
    cl.squash(0.3, 0.4); cl.set({ fl: GY - 236 }); cl.tw({ rain: 1.8 }, 0.12); E.sfx('splash', { gain: 0.7 }); twig.tw({ ghost: 0.78 }, 0.4); twig.face('deadpan', 0.1); E.mark('eyes'); E.wait(1.2); toCam(twig, 1.2); // it rains exactly on two floating eyes
    twig.sfx('blink'); cl.set({ fl: GY + 14 }); cl.tw({ rain: 1 }, 0.3); twig.tw({ ghost: 0 }, 0.4); E.wait(0.6); twig.face('sad'); twig.voice('sigh'); E.wait(0.8);

    // =============== ACT 4: fight the cloud ===============
    E.mark('act4'); twig.rage(1.3); E.wait(1.4); twig.calm(0.3); twig.face('angry'); twig.arms([12, 150]); twig.osc('armR', 18, 6, 0.8); twig.voice('grumble', { dur: 0.8 }); twig.look(0, -1); E.wait(1.0); twig.arms('down');
    E.music('tense'); twig.face('aim'); twig.set({ split: 1 }); twig.look(0.4, -0.9); E.wait(0.6); twig.tw({ split: 0 }, 0.1, 'big'); twig.sfx('blink'); E.wait(0.3);
    cl.free(); twig.tw({ sy: 0.8, sx: 1.12 }, 0.5, 'out'); E.sfx('drumroll', { dur: 0.55, gain: 0.5 }); E.wait(0.6);
    twig.tw({ sy: 1, sx: 1 }, 0.1); twig.face('happy', 0.05, 'lin', { mo: 0.8 }); tg.shoot(cl, 0.1); E.sfx('zip'); E.wait(0.1); tg.stick(cl); E.sfx('splat', { pitch: 1.5 }); cl.squash(0.25, 0.4); cl.tw({ rain: 0 }, 0.1); E.mark('caught'); E.wait(0.9); // got it! It even stops raining
    twig.face('grin'); E.wait(0.6); twig.face('strain'); cl.tw({ y: GY - 370, sy: 1.25, sx: 0.86 }, 0.5, 'out'); twig.tw({ sy: 0.86, sx: 1.06 }, 0.5); E.sfx('stretch'); E.wait(0.8); E.music(null); // heave it down...
    cl.tw({ y: GY - 570, sy: 1, sx: 1 }, 0.24, 'back'); twig.tw({ sy: 1, sx: 1 }, 0.1); twig.keys('y', [[0.26, GY - 230, 'out']]); E.sfx('boing'); twig.face('shock', 0.05); twig.voice('eek'); twig.arms('out', 0.1); E.cam.to({ x: 800, y: 480, zoom: 1.05 }, 0.4); E.wait(0.7); // ...and it goes up instead
    const ride = (x, d) => { cl.tw({ x }, d, 'io'); E.at(0.12, () => twig.tw({ x }, d, 'io')); };
    E.music('polka'); twig.set({ gait: 1 }); twig.tw({ walk: twig.v('walk') + 9 }, 2.6, 'lin'); twig.osc('rot', 10, 1.2, 2.6); ride(480, 1.0); E.wait(1.2); ride(890, 0.9); E.wait(1.3); twig.set({ gait: 0 }); // a little tour
    E.mark('dunk'); for (const k of [0, 1, 2]) { cl.squash(-0.2, 0.3); twig.keys('y', [[0.16, GY, 'in'], [0.56, GY - 230, 'out']]); E.wait(0.16); E.fx('splash', [890, GY], { s: 1.3 + k * 0.3 }); E.sfx('splash', { pitch: 1 + k * 0.12 }); twig.squash(0.3, 0.3); twig.face(['ouch', 'dizzy', 'deadpan'][k], 0.05); E.wait(0.6); } // dunk, dunk, dunk: like a teabag
    E.music(null); tot.laugh(0.9); boulder.face('chill', 0.2); boulder.look(-1, 0); E.wait(0.9); tot.face('happy'); boulder.sfx('blink');
    twig.face('angry'); twig.arms('up', 0.15); E.sfx('rewind', { dur: 0.7 }); cl.tw({ y: GY - 430 }, 0.7, 'io'); twig.tw({ y: GY - 526 }, 0.7, 'in'); E.cam.to({ x: 890, y: 400, zoom: 1 }, 0.7); E.wait(0.7); // he climbs his own tongue, right through the middle
    tg.off(); twig.attach(cl, 'top', { dy: 24, scale: false, rot: false }); twig.fx('poof', { anchor: 'feet', s: 0.8 }); E.sfx('pop'); cl.squash(0.25, 0.4); twig.arms('down'); twig.face('oh'); twig.look(0, 1); E.wait(0.8);
    twig.look(-1, 0); E.wait(0.35); twig.look(1, 0); E.wait(0.35); cl.tw({ rain: 1 }, 0.3); twig.look(0, 1); E.wait(0.6); E.music('heroic'); twig.cheer(1.0); E.mark('ontop'); E.wait(1.2); twig.arms('hips'); twig.face('smug'); E.wait(0.8); // it never rains ON TOP of a cloud
    cl.shake(14, 0.9); cl.osc('rot', 10, 3, 0.9); E.sfx('wobble'); twig.face('scared', 0.08); twig.arms('out', 0.1); E.wait(1.0); twig.arms('hips'); twig.face('smug'); boulder.face('zen', 0.4, 'io'); E.wait(0.6);
    twig.face('determined'); twig.arms('down'); for (const k of [0, 1, 2]) { twig.hop(1, 120, 0.3); E.wait(0.3); cl.squash(0.4, 0.35); cl.tw({ size: [0.78, 0.56, 0.34][k] }, 0.25, 'back'); E.sfx('squeak', { pitch: 1 + k * 0.2 }); pour(890, GY - 430, GY, 0.5, 90 - k * 22); E.wait(0.5); } // stomp it dry!
    E.music(null); twig.arms('hips'); twig.face('grin'); E.wait(0.7); cl.osc('rot', 7, 5, 0.9); E.sfx('wobble', { pitch: 1.4 }); twig.look(0, 1); twig.face('oh'); E.wait(0.7); twig.face('gulp', 0.1); toCam(twig, 0.9); // that is a very small cloud for a chameleon to stand on
    twig.detach(); twig.layer(0); twig.arms('up', 0.1); twig.face('scared', 0.05); twig.tw({ y: GY }, 0.3, 'in'); E.sfx('fall', { gain: 0.5 }); E.cam.to({ x: 890, y: 520, zoom: 1.1 }, 0.4); E.wait(0.3);
    twig.arms('down', 0); twig.flatten(); E.sfx('splash'); E.fx('splash', [890, GY], { s: 2.2 }); E.cam.shake(26, 0.4); E.wait(1.2);
    cl.tw({ rain: 0 }, 0.1); cl.tw({ y: GY - 170 }, 0.8, 'io'); E.sfx('slideDown', { gain: 0.4 }); E.wait(1.0); // the tiny cloud comes down for a drink
    E.custom((c, t) => { for (const dx of [-14, 12]) { c.beginPath(); c.moveTo(890 + dx, GY + 10); c.quadraticCurveTo(890 + dx + Math.sin(t * 16 + dx) * 12, GY - 80, 890 + dx * 0.6, GY - 176); K.paint(c, null, K.INK, 15); K.paint(c, null, '#8fdcff', 8); } }, { z: 4400, dur: 1.3 });
    E.sfx('slideUp', { gain: 0.5 }); for (let i = 0; i < 3; i++) E.sfx('gulp', { dt: 0.2 + i * 0.38, pitch: 1.3 - i * 0.12, gain: 0.7 }); pud.tw({ grow: 0.35 }, 1.3, 'lin'); cl.tw({ size: 1.5, dark: 1 }, 1.3, 'lin'); cl.tw({ y: GY - 480 }, 1.3, 'io'); E.wait(1.4); E.mark('storm');
    E.music('tense'); E.sfx('rumble', { dur: 1.8, gain: 1 }); E.cam.shake(6, 1.2); twig.unflatten(); E.wait(0.6); twig.look(0, -1); twig.face('scared'); twig.jitter(5, 1.0); E.wait(0.9); twig.face('grin', 0.1, 'lin', { ba: 0.8 }); twig.wave(0.7); E.wait(0.9); E.music(null); // nice cloud. Good cloud
    { const p = cl.where(), x = twig.v('x'); E.fx('flash', null, { a: 0.8 }); E.fx('zap', [p[0], p[1]], { dx: x - p[0], dy: GY - 250 - p[1], dur: 0.4 }); } E.sfx('zap'); E.sfx('boom', { gain: 0.45 }); E.cam.shake(22, 0.4); E.mark('zap'); // a very small bolt of lightning
    twig.face('shock', 0.04); twig.arms('out', 0.05); twig.jitter(12, 1.3, 30); twig.squash(-0.3, 0.5); twig.fx('sparkle', { n: 8, r: 170 }); ['red', 'blue', 'plaid', 'pink', 'stripes', 'shroom', 'stone', 'melon', 'red', 'plaid'].forEach((s, i) => E.at(i * 0.13, () => { skin(twig, s, 0.05); E.sfx('blink', { pitch: 1 + i * 0.1 }); })); E.wait(1.4);
    twig.arms('down'); twig.face('dizzy'); twig.fx('smoke', { anchor: 'head', dur: 1.5, col: '#b8c0d0' }); twig.osc('rot', 6, 1.5, 1.0); cl.tw({ size: 1, dark: 0.5, y: GY - 440 }, 0.8, 'io'); E.wait(1.1); E.cam.to({ x: 890, y: 580, zoom: 1.4 }, 0.5);
    twig.face('oh', 0.1, 'lin', { mo: 0.8 }); twig.squash(0.15, 0.3); E.fx('poof', twig, { anchor: 'mouth', s: 0.4, dx: 60 }); twig.voice('hic'); E.wait(0.7); twig.face('deadpan'); toCam(twig, 1.1); // he hiccups a puff of smoke. In tartan
    E.cam.wide(0.7); tot.laugh(1.0); boulder.face('happy', 0.3); boulder.tw({ armR: 60 }, 0.2); E.wait(0.25); bpat(); E.wait(0.8); boulder.arms([60, 12], 0.3); boulder.face('zen', 0.4, 'io'); tot.face('happy'); // a small round of applause
    cl.chase(0.5); cl.tw({ rain: 1 }, 0.3); skin(twig, 'green', 1.2); E.sfx('bubble', { gain: 0.4 }); E.wait(1.3); twig.look(0, 1); twig.face('oh'); E.wait(0.5); twig.voice('phew'); twig.face('sad'); E.wait(0.6); // at least the rain washes it off

    // =============== ACT 5: a house ===============
    E.mark('act5'); twig.face('angry'); twig.hop(2, 50, 0.24); twig.voice('grumble', { dur: 0.6 }); E.wait(0.8); twig.face('think'); E.wait(0.6); twig.emote('idea'); twig.face('scheme'); E.wait(1.1);
    const hut = E.prop('hut', 700, GY, { hide: true }); hut.layer(60);
    E.music('polka'); twig.runTo(700, 0.4, { skid: false }); E.wait(0.75); twig.hide();
    for (let i = 0; i < 7; i++) E.at(i * 0.22, () => { E.fx('poof', [700 - 200 + hash(i) * 400, GY - 60 - hash(i + 3) * 260], { s: 1.4 }); E.sfx(['bonk', 'click', 'scratch', 'clang', 'pop', 'bonk', 'ding'][i], { gain: 0.6, pitch: 0.9 + 0.08 * i }); if (i % 2) E.fx('debris', [700, GY - 120], { col: '#c98a4f', n: 5 }); });
    E.wait(0.8); hut.show(); E.wait(0.85); twig.show(); twig.at(1000, GY); twig.turn('left'); twig.face('smug'); twig.arms('hips'); E.music(null); E.sfx('tada', { gain: 0.5 }); E.wait(1.3); // ta-daa
    boulder.face('chill', 0.2); boulder.look(-1, 0.2); E.wait(0.6); twig.look(0, -1); twig.face('happy', 0.1, 'lin', { tg: 1, mo: 0.5 }); E.sfx('pfft', { gain: 0.6 }); E.wait(0.7); boulder.face('zen', 0.4, 'io');
    twig.arms('down'); twig.face('grin'); twig.jumpTo(700, GY, 420, 0.7); cl.tw({ h: 572 }, 0.6); E.wait(0.95); twig.attach(hut, 'feet', { scale: false, rot: false }); twig.layer(-3); twig.turn('right'); cl.set({ fl: GY - 392 }); hut.squash(0.1, 0.3); E.cam.to({ x: 760, y: 500, zoom: 1.3 }, 0.6); // in he goes
    twig.face('oh'); twig.look(0, -1); for (let i = 0; i < 5; i++) E.sfx('pizz', { dt: i * 0.2, midi: 72 + [0, 4, 7, 4, 12][i], gain: 0.5 }); E.wait(1.0); twig.look(-1, 0); E.wait(0.4); twig.look(1, 0); E.wait(0.4); twig.face('joy'); twig.voice('yay'); E.music('stroll'); E.mark('dry'); E.wait(1.2); // pit pat on the roof. Not a drop inside
    twig.face('smug'); twig.look(-0.4, 0.3); E.wait(0.7); twig.face('whistle'); twig.voice('hum', { dur: 1.4 }); E.wait(1.6);
    E.mark('flood'); E.music('tense'); cl.tw({ size: 1.45, dark: 1, rain: 2.4 }, 0.8); sky.tw({ rain: 1.6 }, 1); E.sfx('rumble', { dur: 2.6 }); E.cam.wide(0.8); sky.tw({ water: 1 }, 4.4, 'io'); pud.hide(); for (let i = 0; i < 5; i++) E.sfx('bubble', { dt: 0.6 + i * 0.8, gain: 0.5, pitch: 0.8 + i * 0.08 }); // the cloud thinks about it. Then it rains properly
    twig.face('smug'); E.wait(1.8); boulder.face('chill', 0.3); boulder.look(-0.3, 1); boulder.sfx('blink'); E.wait(0.9); boulder.face('happy', 0.4); boulder.voice('aww', { gain: 0.7 }); E.wait(0.9); boulder.face('zen', 0.5, 'io'); // Boulder: oh good, a bath
    hut.tw({ y: GY - 46 }, 1.0, 'io'); hut.osc('rot', 3, 0.6, 14); hut.osc('y', 6, 0.8, 14); E.sfx('creak'); E.wait(0.6); twig.face('oh'); twig.look(0, 1); E.wait(0.7); E.music(null); twig.face('shock', 0.06, 'big'); twig.voice('gasp'); E.sfx('take', { gain: 0.6 }); E.wait(0.8); // houses are not supposed to do that
    hut.tw({ x: 1086 }, 2.2, 'io'); twig.face('scared'); twig.look(1, 0); E.sfx('wobble'); E.wait(2.2); E.sfx('boing', { pitch: 0.7 }); boulder.squash(0.07, 0.4); hut.tw({ x: 1060 }, 0.4, 'out'); boulder.face('chill', 0.15); boulder.look(-1, 0.2); E.mark('bump'); E.wait(0.9);
    twig.face('grin', 0.1, 'lin', { ba: 0.8 }); twig.fx('sweat', { anchor: 'head' }); E.wait(0.8); boulder.sfx('blink'); E.wait(0.4);
    boulder.tw({ armR: 100 }, 0.35, 'antic'); E.wait(0.4); E.sfx('pat', { at: BX - 280 }); hut.tw({ x: -560 }, 2.2, 'in'); twig.face('scared', 0.08); twig.voice('wah'); twig.look(-1, 0); boulder.arms([60, 12], 0.5, 'io'); E.sfx('slideDown', { gain: 0.4, dt: 0.4 }); E.wait(2.3); // one gentle push
    boulder.face('zen', 0.4, 'io'); E.wait(0.7); E.sfx('crash', { at: 0, gain: 0.5 }); E.sfx('splash', { at: 0 }); E.cam.shake(9, 0.3); tot.face('oh'); tot.look(-1, 0); boulder.face('chill', 0.15); boulder.look(-1, 0); E.wait(1.0); boulder.sfx('blink'); E.wait(0.6); boulder.face('zen', 0.4, 'io'); tot.face('happy');
    hut.hide(); twig.detach(); twig.layer(0); twig.set({ x: -300, y: GY }); twig.arms('down'); twig.face('sad', 0); skin(twig, 'blue', 0); cl.set({ size: 1, dark: 0.5, rain: 1, fl: GY + 14, h: 440 }); sky.tw({ rain: 1 }, 2); sky.tw({ water: 0.3 }, 4.5, 'io');
    E.music('sad'); twig.walkTo(1000, 4.4); twig.osc('y', 5, 1.2, 4.4); E.wait(4.6); twig.look(1, -0.4); E.wait(0.9); twig.look(0, -1); E.wait(0.7); // the long wade home
    twig.voice('sigh'); twig.tw({ sy: 0.86, sx: 1.07 }, 0.5, 'io'); twig.face('plead', 0.3); E.cam.to({ x: 1180, y: 540, zoom: 1.2 }, 1.2); E.wait(1.0); twig.cry(1.7); E.wait(1.9); twig.face('sad'); twig.look(0, 1);

    // =============== THE DRIEST PLACE THERE IS ===============
    E.mark('payoff'); E.music(null); boulder.face('chill', 0.4, 'io'); boulder.look(twig); boulder.sfx('blink'); E.wait(1.1); boulder.tw({ ly: -1, lx: 0 }, 0.3); E.wait(0.8); boulder.look(twig); boulder.voice('hmm', { gain: 0.7 }); E.wait(0.9); boulder.face('smile', 0.4); E.wait(0.6);
    boulder.walkTo(1340, 1.5); E.cam.shake(8, 0.2); E.at(0.75, () => E.cam.shake(8, 0.2)); twig.look(1, -0.2); twig.face('oh'); E.wait(1.7); // he MOVES
    E.cam.to({ x: 1180, y: 392, zoom: 1 }, 0.9); boulder.tw({ armL: 150 }, 0.7, 'io'); E.sfx('creak'); tot.face('oh'); E.wait(0.9); // up goes the leaf
    bf.detach(); bf.layer(4000); bf.moveTo(1640, 120, 0.8, 'io'); bf.osc('y', 16, 1.6, 12); tot.detach(); tot.set({ gait: 1 }); tot.layer(1300); tot.tw({ y: tot.pos()[1] - 190 }, 0.45, 'out'); E.sfx('tweet', { gain: 0.6 }); cl.free();
    boulder.tw({ armR: 50 }, 0.25, 'antic'); E.wait(0.3); boulder.tw({ armR: 160 }, 0.3, 'out'); twig.tw({ sy: 1, sx: 1 }, 0.1); twig.face('shock', 0.06); twig.layer(1250); { const a = boulder.anchor('top', E.t + 0.6); twig.arcTo(a[0], a[1], 170, 0.6, { land: false }); } E.sfx('whoosh'); // and up goes Twig
    E.wait(0.6); twig.attach(boulder, 'top', { scale: false }); twig.layer(3); twig.set({ sy: 0.84 }); twig.squash(0.3, 0.4); boulder.squash(0.08, 0.4); E.sfx('pop'); boulder.arms([150, 12], 0.4, 'back'); skin(twig, 'green', 0.8); E.mark('ontop2');
    { const a = twig.anchor('top', E.t + 0.5); tot.arcTo(a[0], a[1], 30, 0.5, { land: false }); } E.wait(0.5); tot.set({ gait: 0 }); tot.attach(twig, 'top', { scale: false }); tot.layer(3); tot.squash(0.25, 0.3); twig.squash(0.15, 0.3); E.sfx('pop', { pitch: 1.3 }); tot.face('happy');
    twig.face('oh'); twig.look(0, -1); E.wait(0.7); twig.look(-1, 0); E.wait(0.4); twig.look(1, 0); E.wait(0.4); twig.face('joy', 0.2); twig.voice('phew'); E.wait(0.9); // not one drop
    // the cloud wants to come too. There is no room
    cl.tw({ x: 1030, y: 330 }, 0.7, 'io'); E.wait(0.8); twig.face('scared'); twig.look(-1, 0); for (const k of [0, 1]) { cl.tw({ x: 1130, sx: 0.62 }, 0.16, 'in'); E.wait(0.16); E.sfx('squeak', { pitch: 0.8 + k * 0.2 }); twig.squash(0.08, 0.3); cl.tw({ x: 1010, sx: 1 }, 0.4, 'elastic'); E.wait(0.6); } E.mark('noroom');
    boulder.face('chill', 0.2); boulder.look(-1, -0.3); cl.tw({ x: 900, y: 380 }, 0.6, 'io'); cl.tw({ dark: 0.9 }, 0.5); E.sfx('rumble', { dur: 1.2, gain: 0.7 }); E.wait(0.8);
    cl.tw({ rain: 2.4 }, 0.2); cl.tw({ size: 0.3, dark: 0 }, 3.2, 'lin'); E.sfx('splash', { gain: 0.6 }); E.sfx('slideDown', { dur: 3, gain: 0.25 }); twig.face('oh'); tot.look(-1, 0.2); E.wait(1.6); sky.tw({ rain: 0.5 }, 2.5); E.wait(1.6); // so it rains, and rains, and rains itself out
    cl.tw({ rain: 0 }, 0.3); { const p = cl.where(); plip(p[0], p[1], GY, { dur: 0.5 }); } E.wait(0.9); { const p = cl.where(); plip(p[0] + 8, p[1], GY, { dur: 0.5, pitch: 1.3, s: 0.7 }); } E.wait(1.0); cl.jitter(4, 0.8); E.sfx('squeak', { pitch: 1.8, gain: 0.4 }); E.wait(1.0); // one drop. One more. Empty
    twig.face('sad', 0.3); twig.look(-1, 0.2); E.wait(0.8); twig.voice('aww'); twig.face('smile', 0.3); twig.tw({ armR: 100 }, 0.3, 'back'); twig.osc('armR', 14, 3, 0.8); E.wait(1.0); twig.arms('down'); // oh, come on then
    E.music('love'); cl.tw({ x: 1150, y: 300 }, 1.2, 'io'); E.wait(1.3); cl.osc('x', 8, 2, 1.2); cl.squash(0.2, 0.4); twig.face('happy'); twig.voice('snicker', { dur: 0.6, gain: 0.5 }); cl.osc('y', 7, 0.6, 60); E.mark('friends'); E.wait(1.3); // there is room for a small one
    // the sun comes out
    E.mark('rainbow'); sky.tw({ rain: 0 }, 2.2, 'io'); bed(rain0, E.t + 1.6); E.cam.to({ x: 960, y: 420, zoom: 1 }, 1.6); E.wait(1.4); sky.tw({ bow: 1 }, 1.6, 'io'); E.sfx('harp'); E.sfx('sparkle', { dt: 0.6 }); sky.tw({ water: 0 }, 3); E.wait(1.2);
    boulder.face('chill', 0.3); boulder.look(-0.6, -1); tot.look(-0.6, -0.8); tot.face('joy'); twig.look(-0.6, -0.8); twig.face('star', 0.15, 'big'); E.wait(1.0);
    skin(twig, 'rainbow', 0.6); twig.tw({ bow: 1 }, 0.6); E.sfx('magic'); twig.fx('sparkle', { n: 10, r: 170 }); twig.squash(-0.2, 0.4); E.wait(0.9); twig.cheer(1.1); tot.hop(3, 16, 0.2); E.sfx('tweet'); boulder.laugh(1.2, { face: 'laugh' }); E.wait(1.6); // and so does Twig
    boulder.face('zen', 0.5, 'io'); twig.face('happy'); E.wait(0.8);

    // sunset: somebody likes puddles now
    E.mark('sunset'); E.scene('bank', { time: 'sunset', tr: 'fade' }); E.music('stroll');
    E.prop('bush', 120, 905); for (const [x, s] of [[560, 0.9], [850, 1], [1130, 1.25]]) E.prop('puddle', x, GY + 26, { color: '#9fd4f5', size: s });
    const b2 = E.add('boulder', 1470, undefined, { dir: -1, face: 'zen' }), tot2 = E.add('tot', 0, 0, { dir: -1, face: 'asleep' }); tot2.attach(b2, 'top', { scale: false }); tot2.layer(3); tot2.fx('zzz', { anchor: 'head', dur: 5 });
    const t2 = E.add('twig', 250, GY, { face: 'joy' }); skin(t2, 'rainbow', 0); t2.set({ bow: 1 }); bowOn(t2); const c2 = mkCloud(t2, 250, GY - 400); c2.set({ size: 0.3, dark: 0, auto: 1, h: 400 });
    E.cam.cut({ x: 860, y: 560, zoom: 1.15 }); E.wait(0.6);
    const hopIn = (x, s, h = 250) => { t2.jumpTo(x, GY, h, 0.55).w(); E.fx('splash', [x, GY], { s }); E.sfx('splash', { pitch: 1.15, gain: 0.8 }); t2.face('joy'); };
    hopIn(560, 1.3); t2.voice('yay'); E.wait(0.5); hopIn(850, 1.5); E.wait(0.4); t2.face('grin'); t2.look(1, 0.3); E.wait(0.4);
    hopIn(1130, 2.4, 380); E.fx('splash', b2, { anchor: 'face', s: 1.5 }); pour(1290, GY - 420, GY - 300, 0.45, 150); b2.squash(0.07, 0.4); b2.face('chill', 0.1); tot2.face('oh', 0.1); E.cam.shake(12, 0.3); E.music(null); E.mark('splashed'); // all over Boulder
    E.wait(0.5); t2.face('gulp', 0.1); t2.look(1, -0.5); E.wait(0.9); b2.sfx('blink'); E.wait(0.5); plip(1470 - 30, GY - 320, GY - 40, { dur: 0.4 }); E.wait(0.8); toCam(b2, 1.2);
    b2.face('happy', 0.3, 'io', { mo: 0.3 }); b2.face('yum', 0.3); E.wait(0.7); b2.face('zen', 0.5, 'io'); b2.voice('sigh', { gain: 0.5 }); tot2.face('asleep', 0.5); E.wait(1.0); // not bothered. He likes it, remember?
    t2.face('joy'); t2.voice('snicker', { dur: 0.6 }); E.music('stroll'); for (const k of [0, 1, 2]) { t2.hop(1, 110 + k * 30, 0.34); E.wait(0.34); E.fx('splash', [1130, GY], { s: 1.4 + k * 0.3 }); E.sfx('splash', { pitch: 1.1 + k * 0.1, gain: 0.7 }); E.fx('splash', b2, { anchor: 'face', s: 0.8 }); b2.squash(0.03, 0.3); E.wait(0.25); }
    // and the little cloud has found somebody who really wants it
    E.mark('pet'); c2.free(); c2.tw({ x: 1460, y: GY - 660 }, 1.3, 'io'); t2.turn('right'); t2.face('oh'); t2.look(1, -0.6); E.wait(1.4); c2.squash(0.3, 0.4); c2.set({ fl: GY - 548 }); c2.tw({ rain: 1.2, dark: 0.2 }, 0.3); E.sfx('drip'); E.sfx('drip', { dt: 0.2, pitch: 1.3 }); E.wait(0.6);
    b2.face('chill', 0.2); b2.tw({ ly: -1, lx: 0 }, 0.2); E.wait(0.7); b2.face('happy', 0.4, 'io', { mo: 0.9, tg: 1, eo: 0.2 }); b2.voice('aww', { gain: 0.7 }); E.music('love'); E.wait(1.3);
    t2.face('deadpan'); toCam(t2, 1.0); t2.face('smile', 0.3); t2.arms('shrug'); E.wait(0.7); t2.arms('down'); t2.laugh(1.1); E.wait(1.3); t2.face('happy');
    E.end(t2);
  },
};
