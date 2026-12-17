// Twig & Boulder, episode 6: The Firefly
module.exports = {
  title: 'The Firefly',
  description: 'It is night on the riverbank and Twig the chameleon cannot sleep: it is much too dark. Then one bright little firefly drifts by, the perfect night light! Twig tries his hands, his super-long tongue, a coconut trap and even a glowing tail, but the cheeky firefly is always one blink ahead. And Boulder the capybara? He sleeps through the whole thing.',
  tags: 'twig and boulder, funny cartoon, cartoon for kids, no dialogue cartoon, chameleon cartoon, capybara, firefly, night light, bedtime cartoon, slapstick, funny animation, kids cartoon, silent cartoon, tiny wiggle tv',
  thumb: { t: 73.92, text: 'NIGHT LIGHT!', pos: 'top' },
  build(E, T) {
    const GY = T.GY, K = T.K, TAU = Math.PI * 2, { skin, tongue, stack, SK, hash } = T;
    const BX = 1480, HX = 600, NX = BX - 52, NY = GY - 352, EARX = BX - 108, EARY = GY - 448; // Boulder, Twig's leaf bed, the tip of Boulder's nose, his ear
    SK.glow = { body: '#f7ff8c', belly: '#fffde0', dark: '#d2de48', pat: null }; // lit up from the inside

    // ---------------- things only this episode has ----------------
    E.defProp('firefly', { w: 70, h: 60, shadow: false, stretch: false, params: { on: 1, mood: 0, halo: 1 }, anchors: () => ({ center: [0, 0], top: [0, -30], face: [0, 0], base: [0, 0] }), draw() {} }); // drawn by lights(), after the night tint
    E.defProp('leafbed', { w: 250, h: 150, shadow: false, draw(c) {
      K.blob(c, (q) => K.smooth(q, [[-125, -138], [-62, -152], [0, -142], [62, -152], [125, -138], [118, -60], [70, -8], [0, 4], [-70, -8], [-118, -60]]), '#4fc06a', { sh: [8, -8], dark: '#2f9a4f' });
      K.line(c, [[0, -136], [0, -8]], '#2f8a48', 5); for (const s of [-1, 1]) for (const y of [-112, -78, -44]) K.line(c, [[0, y + 22], [s * 78, y - 8]], '#2f8a48', 4);
    } });
    E.defProp('coconut', { w: 230, h: 150, params: { tilt: 0, lit: 0 }, anchors: () => ({ top: [0, -146] }), draw(c, P) { // half a shell, open side down. tilt > 0 lifts the right rim, < 0 the left
      const s = P.tilt < 0 ? -1 : 1; c.translate(-112 * s, 0); c.rotate(-P.tilt * 0.5); c.translate(112 * s, 0);
      K.blob(c, (q) => { q.beginPath(); q.moveTo(-115, 0); q.bezierCurveTo(-120, -192, 120, -192, 115, 0); q.closePath(); }, '#9a6a3f', { sh: [-10, -10], dark: '#6f4526' });
      for (let i = 0; i < 9; i++) { const x = -84 + i * 21, y = -34 - 70 * Math.sin(((i + 0.5) / 9) * Math.PI) + (i % 2) * 22; K.line(c, [[x, y], [x + 5, y - 18]], '#6f4526', 4); }
      K.rr(c, -118, -15, 236, 19, 8, '#f6ead2', K.INK, 5); for (const [x, y] of [[-18, -118], [16, -122], [0, -96]]) K.ell(c, x, y, 8, 8, '#5a3620');
    } });
    E.defProp('stick', { w: 20, h: 108, shadow: false, draw(c) { K.line(c, [[0, 0], [3, -104]], K.INK, 17); K.line(c, [[0, 0], [3, -104]], '#b5834f', 8); } });
    E.defProp('moth', { w: 300, h: 190, shadow: false, stretch: false, params: { flap: 1, sleep: 0 }, anchors: () => ({ top: [0, -150], base: [0, 0], face: [0, -122] }), draw(c, P) {
      const f = 1 - P.flap * 0.62 * Math.abs(Math.sin(P.t * 10 + P.seed));
      for (const s of [-1, 1]) { c.save(); c.translate(0, -88); c.scale(s * f, 1);
        K.blob(c, (q) => { q.beginPath(); q.moveTo(8, 2); q.bezierCurveTo(60, 6, 122, 30, 100, 72); q.bezierCurveTo(62, 94, 20, 60, 8, 22); q.closePath(); }, '#d9b987', { sh: null, lw: 5 });
        K.blob(c, (q) => { q.beginPath(); q.moveTo(8, -12); q.bezierCurveTo(36, -116, 154, -112, 150, -30); q.bezierCurveTo(144, 12, 60, 18, 8, 8); q.closePath(); }, '#f0dcb0', { sh: [-6, -6], dark: '#cfae7c', lw: 5 });
        K.ell(c, 96, -44, 23, 23, '#a56fb0', K.INK, 4); K.ell(c, 96, -44, 10, 10, '#fff3c9'); K.ell(c, 62, 40, 10, 10, '#a56fb0'); c.restore(); }
      K.ell(c, 0, -62, 30, 48, '#c08f5c', K.INK, 5); for (const y of [-76, -56, -36]) K.line(c, [[-24, y], [24, y]], '#9a6c40', 5);
      for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * 12, -146); c.quadraticCurveTo(s * 30, -196, s * 62, -190); K.paint(c, null, K.INK, 5); for (let k = 1; k <= 4; k++) K.line(c, [[s * (14 + k * 10), -152 - k * 9], [s * (26 + k * 10), -166 - k * 9]], K.INK, 3); }
      K.ell(c, 0, -122, 36, 32, '#f6ead2', K.INK, 5);
      for (const s of [-1, 1]) { if (P.sleep > 0.5) { c.beginPath(); c.arc(s * 14, -124, 8, 0.15, Math.PI - 0.15); K.paint(c, null, K.INK, 4); } else { K.ell(c, s * 14, -126, 10, 12, '#1d2238'); K.ell(c, s * 14 - 3, -130, 3.5, 4, '#fff'); } K.ell(c, s * 26, -110, 7, 5, 'rgba(255,120,150,.55)'); }
      c.beginPath(); c.arc(0, -112, 6, 0.2, Math.PI - 0.2); K.paint(c, null, K.INK, 3);
    } });
    E.defTune('night', { bpm: 66, ch: 'Am F C G Am F Dm.E Am', parts: [{ inst: 'glock', vol: 0.2, mel: `E5:2 R:2 A5:2 R:2 | C5:2 R:2 F5:4 | E5:2 R:2 G5:2 R:2 | D5:2 R:2 B4:4 | E5:2 R:2 A5:2 C6:2 | A5:4 F5:2 R:2 | D5:2 F5:2 E5:2 G#4:2 | A4:6 R:2` }], bass: ['hold', 'bassp', 0.22], comp: ['arp', 'musicbox', 0.1, -0.2], drums: 'none' });
    E.defTune('fly', { bpm: 136, ch: 'C C F G C Am Dm.G C', parts: [{ inst: 'pizz', vol: 0.36, mel: `C5:1 E5:1 G5:1 E5:1 C6:2 R:2 | G5:1 E5:1 C5:1 E5:1 G5:2 R:2 | F5:1 A5:1 C6:1 A5:1 F6:2 R:2 | D5:1 G5:1 B5:1 G5:1 D6:2 R:2 | C5:1 E5:1 G5:1 C6:1 E6:2 C6:2 | A5:1 C6:1 E6:1 C6:1 A5:2 R:2 | D5:1 F5:1 A5:1 F5:1 G5:1 B5:1 D6:2 | C6:2 G5:2 C5:2 R:2` }], bass: ['tiptoe', 'bassp', 0.45], comp: ['offbeat', 'uke', 0.12, 0.3], drums: 'tick' });

    // one firefly: soft halo (added light, so it really glows on the dark), lamp, tiny face. mood: 0 plain, 1 giggling, 2 startled, 3 asleep
    const drawFly = (c, x, y, s, on, t, seed, dir, mood, rot, halo = 1) => {
      if (on < 0.02) return;
      c.save(); c.translate(x, y + Math.sin(t * 4 + seed * 7) * 5 * s);
      c.globalCompositeOperation = 'lighter'; K.glow(c, -dir * 12 * s, 6 * s, 190 * s, '#d8ff4a', 0.42 * halo * Math.min(1, on)); K.glow(c, -dir * 12 * s, 6 * s, 80 * s, '#fffcb8', 0.8 * Math.sqrt(halo) * Math.min(1, on)); c.globalCompositeOperation = 'source-over';
      c.globalAlpha = Math.min(1, on * 2.5); c.rotate(rot || 0); c.scale(dir * s, s);
      const f = mood === 3 ? -0.6 : Math.sin(t * 50 + seed * 9);
      for (const k of [-1, 1]) { c.save(); c.translate(0, -10); c.rotate(k * (0.5 + 0.4 * f) - 0.25); K.ell(c, 0, -20, 9, 21, 'rgba(225,242,255,.85)', K.INK, 3); c.restore(); }
      K.ell(c, -14, 6, 18, 15, K.mixc('#9aa35a', '#fffb9a', Math.min(1, on)), K.INK, 4); K.ell(c, -19, 1, 7, 5, 'rgba(255,255,255,.75)');
      K.ell(c, 10, -3, 16, 15, '#7a5ab8', K.INK, 4);
      c.beginPath(); c.moveTo(14, -16); c.quadraticCurveTo(18, -30, 28, -31); K.paint(c, null, K.INK, 3); c.beginPath(); c.moveTo(20, -14); c.quadraticCurveTo(28, -24, 37, -22); K.paint(c, null, K.INK, 3);
      if (mood === 1 || mood === 3) for (const ex of [8, 19]) { c.beginPath(); if (mood === 1) c.arc(ex, -4, 5, Math.PI + 0.2, TAU - 0.2); else c.arc(ex, -7, 5, 0.2, Math.PI - 0.2); K.paint(c, null, K.INK, 3); }
      else for (const ex of [8, 19]) { const r = mood === 2 ? 7.5 : 6; K.ell(c, ex, -6, r, r + 1, '#fff', K.INK, 2); K.ell(c, ex + 1.5, -5, 2.6, 3.2, K.INK); }
      if (mood === 2) K.ell(c, 16, 6, 3, 4, K.INK); else if (mood !== 3) { c.beginPath(); c.arc(15, 2, 5, 0.3, Math.PI - 0.3); K.paint(c, null, K.INK, 2.5); }
      c.restore();
    };
    // every light in a scene is painted here, in front of everything and untouched by the night tint
    const lights = (L) => E.custom((c, t, S) => {
      const add = (x, y, r, col, a) => { if (a > 0.004) { c.globalCompositeOperation = 'lighter'; K.glow(c, x, y, r, col, Math.min(1, a)); c.globalCompositeOperation = 'source-over'; } };
      if (L.boulder) { const v = S.state(L.boulder).val('lantern'); if (v > 0.01) { const p = S.anchor(L.boulder, 'center'); add(p[0], p[1] - 60, 860, '#ffc94f', 0.3 * v); add(p[0], p[1] - 260, 480, '#ffe9a0', 0.14 * v); } }
      if (L.coco) { const s = S.state(L.coco), v = s.val('lit'); if (s.vis && v > 0.01) { c.save(); c.translate(s.x, s.y - 2); c.scale(1, 0.2); add(0, 0, 260, '#f4ff7a', 0.85 * v); c.restore(); } }
      if (L.twig) { const s = S.state(L.twig), lamp = s.val('lamp'), tail = s.val('tail'), beam = s.val('beam');
        if (s.vis && lamp > 0.01) { const f = S.anchor(L.twig, 'face'); add(f[0], f[1] + 20, 380, '#ffe45a', 0.36 * lamp); add(f[0], f[1] + 44, 150, '#fff6b0', 0.16 * lamp); }
        if (s.vis && beam > 0.01) { const m = S.anchor(L.twig, 'mouth'), len = 940; c.save(); c.translate(m[0], m[1]); c.scale(s.flip, 1); c.rotate((-s.val('beamA') * Math.PI) / 180); c.globalCompositeOperation = 'lighter'; const g = c.createLinearGradient(0, 0, len, 0); g.addColorStop(0, `rgba(255,244,150,${(0.62 * beam).toFixed(3)})`); g.addColorStop(1, 'rgba(255,244,150,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(0, -16); c.lineTo(len, -280); c.lineTo(len, 280); c.lineTo(0, 16); c.closePath(); c.fill(); c.restore(); }
        if (s.vis && tail > 0.01) { const p = s.M.pt(-112, -88), k = Math.min(1, tail), r = 16 + 8 * Math.min(2, tail); add(p[0], p[1], 200 * Math.min(1.7, tail), '#d8ff4a', 0.45 * k); add(p[0], p[1], 80, '#fffcb8', 0.8 * k); K.ell(c, p[0], p[1], r, r, K.mixc('#8f9a52', '#fffb9a', k), K.INK, 5); K.ell(c, p[0] - r * 0.3, p[1] - r * 0.3, r * 0.3, r * 0.22, 'rgba(255,255,255,.8)'); } }
      for (const f of L.flies) { const s = S.state(f); if (s.vis) drawFly(c, s.x, s.y, s.size, s.val('on'), t, f.seed, s.flip, Math.round(s.val('mood')), s.rotAll, s.val('halo')); }
    }, { front: true });

    const toCam = (who, s) => { who.tw({ turn: 0, lx: 0, ly: 0 }, 0.1); E.wait(s); who.tw({ turn: 0.55 }, 0.1); }; // a look straight at the audience
    const snore = (g = 0.6, p = 1) => boulder.voice('snore', { gain: g, pitch: p });
    const zz = (d = 5) => boulder.fx('zzz', { anchor: 'head', dx: 120, dy: 70, dur: d });
    const doze = (o = {}, d = 0.5) => boulder.face('asleep', d, 'io', o); // Boulder's sleeping face, with a little something extra
    const off = () => { ff.set({ on: 0 }); E.sfx('click', { gain: 0.5 }); };
    const on = (x, y, p = 1) => { ff.detach(); ff.set({ x, y, on: 1, mood: 0, spin: 0 }); E.sfx('ting', { gain: 0.5, pitch: p }); };
    const onAt = (ent, anchor, dx, dy, p = 1) => { ff.attach(ent, anchor, { dx, dy, scale: false }); ff.set({ on: 1, mood: 0 }); E.sfx('ting', { gain: 0.5, pitch: p }); };
    const giggle = (d = 0.7) => { ff.set({ mood: 1 }); ff.bounce(9, 7, d); for (let i = 0; i < 3; i++) E.sfx('squeak', { dt: i * 0.13, pitch: 2.1 + i * 0.15, gain: 0.3 }); E.at(d, () => ff.set({ mood: 0 })); };
    const ffBlink = (n, m) => { for (let i = 0; i < n; i++) E.at(i * 0.3, () => { ff.set({ on: 0.12 }); ff.tw({ on: 1 }, 0.12); E.sfx('pizz', { midi: m }); }); };
    const tailBlink = (n, m) => { for (let i = 0; i < n; i++) E.at(i * 0.3, () => { twig.set({ tail: 0.12 }); twig.tw({ tail: 1 }, 0.12); E.sfx('pizz', { midi: m }); }); };
    const glow = (v, d = 0.07) => { twig.tw({ lamp: v }, d); skin(twig, v > 0.3 ? 'glow' : 'green', d); };
    const strain = (d) => { twig.face('strain', 0.1); twig.shake(5, d, 22); twig.tw({ armL: 40, armR: 40 }, 0.1); E.sfx('kettle', { dur: d, gain: 0.4 }); E.wait(d); twig.arms('down'); };

    // =============== COLD OPEN: it is very, very dark ===============
    E.scene('bank', { time: 'night' });
    const bush = E.prop('bush', 120, 905);
    const boulder = E.add('boulder', BX, undefined, { dir: -1, face: 'asleep' }), st = stack(boulder);
    const tot = E.add('tot', 0, 0, { dir: 1, face: 'asleep' }); tot.attach(boulder, 'top', { scale: false }); tot.layer(3); st.items.push(tot);
    const twig = E.add('twig', HX, GY, { face: 'scared' }), tg = tongue(twig);
    const leaf = E.prop('leafbed', 0, 0); leaf.attach(twig, 'feet', { scale: false }); leaf.layer(3);
    const ff = E.prop('firefly', -300, 300, { size: 1.3 }); ff.set({ on: 0 });
    const L = { twig, boulder, flies: [ff], coco: null }; lights(L);
    boulder.set({ soot: 1 }); tot.set({ soot: 1 }); boulder.osc('sy', 0.016, 0.3, 900);

    E.music(null); E.cam.cut({ x: HX + 10, y: 700, zoom: 2.2 }); E.sfx('wind', { dur: 3, gain: 0.3 });
    twig.set({ sy: 0.88 }); twig.look(-1, 0); twig.jitter(3, 0.5); E.wait(0.5); twig.look(1, -0.2); twig.sfx('blink'); E.wait(0.45);
    E.sfx('creak', { gain: 0.7 }); twig.face('shock', 0.06, 'big'); twig.set({ split: 1 }); twig.look(0.9, 0); E.wait(0.8); // each eye looks its own way
    twig.tw({ split: 0 }, 0.1); twig.face('scared'); twig.sfx('gulp'); E.wait(0.5);
    // shape one: the bush
    E.mark('bush'); E.sfx('swish'); bush.shake(8, 0.5); E.cam.cut({ x: 400, y: 680, zoom: 1.6 }); twig.turn('left'); twig.jitter(5, 1.4); E.sfx('chatter', { dur: 1.2, gain: 0.5 }); E.wait(0.8);
    bush.shake(13, 0.7); E.sfx('swish', { pitch: 0.8 }); E.fx('debris', [150, 760], { col: '#2f9a4f', n: 5 }); twig.tw({ sy: 0.6 }, 0.1, 'back'); E.wait(0.9);
    const bf = E.prop('butterfly', 170, 720, { color: '#c9a4ff' }); bf.layer(4000); E.sfx('pop', { pitch: 1.6, gain: 0.6 }); bf.moveTo(340, 560, 0.9, 'out'); bf.osc('y', 16, 2, 2.6); E.wait(0.4);
    twig.tw({ sy: 0.88 }, 0.3, 'back'); twig.face('sus'); twig.look(0.5, -0.6); E.wait(0.9); // ...a butterfly
    bf.moveTo(-140, 300, 1.5, 'in'); twig.face('deadpan'); E.wait(0.5); twig.voice('phew', { gain: 0.7 }); twig.face('smile'); E.wait(0.7);
    // shape two: something huge. Shape three: it has eyes
    E.mark('shape'); snore(1); E.sfx('rumble', { dur: 1.3, gain: 0.5 }); E.cam.shake(5, 1.1); twig.face('shock', 0.06, 'big'); twig.jitter(4, 0.6); E.wait(0.8);
    twig.turn('right'); twig.look(1, -0.2); E.wait(0.35);
    E.cam.cut({ x: BX - 40, y: 500, zoom: 1.25 }); E.cam.to({ zoom: 1.45 }, 2.4, 'out'); E.sfx('heartbeat'); E.at(0.6, () => E.sfx('heartbeat')); E.at(0.3, () => snore(1, 0.85)); E.wait(1.5);
    tot.face('oh', 0.05, 'big'); tot.look(1, 0.4); E.sfx('pop', { pitch: 0.7 }); E.sfx('sting', { gain: 0.35 }); E.wait(1.0);
    E.cam.cut({ x: HX + 10, y: 700, zoom: 2.0 }); twig.voice('eek'); twig.face('scared', 0.05); twig.tw({ sy: 0.5 }, 0.12, 'back'); leaf.jitter(5, 1.3); E.sfx('chatter', { dur: 1.1, gain: 0.5 }); E.wait(1.3); // under the blanket
    E.sfx('tweet', { gain: 0.5, pitch: 0.9 }); E.wait(0.5); twig.tw({ sy: 0.88 }, 0.35, 'back'); twig.face('sus'); twig.look(1, -0.3); twig.sfx('squeak', { pitch: 1.3, gain: 0.5 }); E.wait(0.8);
    E.cam.cut({ x: 1100, y: 540, zoom: 1.12 }); E.sfx('harp', { gain: 0.5 }); boulder.tw({ soot: 0 }, 0.9); tot.tw({ soot: 0 }, 0.9); E.wait(1.1); // the moon comes out: it is only Boulder. And Tot
    tot.voice('yawn', { gain: 0.6 }); tot.face('sleepy', 0.3); E.wait(0.7); tot.face('asleep', 0.4); snore(0.6); zz(4); E.wait(0.9);
    E.cam.cut({ x: HX + 10, y: 700, zoom: 2.0 }); twig.face('deadpan'); toCam(twig, 0.9);
    E.music('night'); twig.face('asleep', 0.3); E.wait(1.3); twig.face('oh', 0.08, 'big'); twig.sfx('pop', { pitch: 1.5, gain: 0.5 }); twig.look(-1, 0); E.wait(0.45); twig.look(1, 0); E.wait(0.45); twig.face('sad', 0.3); twig.voice('whimper', { gain: 0.6 }); E.wait(1.0); // no good. Far too dark
    // and then: a light
    E.mark('firefly'); E.music(null); ff.set({ x: 230, y: 470, on: 1 }); E.sfx('sparkle', { gain: 0.5 }); ff.moveTo(470, 600, 1.3, 'io'); E.wait(0.5);
    twig.face('oh'); twig.set({ split: 1 }); twig.tw({ lx: 0.9, ly: -0.2 }, 0.2); E.wait(0.9); // one eye spots it first
    twig.tw({ split: 0 }, 0.15); twig.turn('left'); twig.look(0.8, -0.3); E.cam.to({ x: HX - 20, y: 660, zoom: 1.7 }, 0.6); E.sfx('ting', { gain: 0.4 }); E.wait(0.8);
    ff.moveTo(760, 570, 1.1, 'io'); twig.tw({ lx: -0.9, ly: -0.7 }, 0.9); E.wait(0.7); twig.turn('right'); twig.look(0.8, -0.5); E.wait(0.5);
    twig.face('star', 0.1, 'big'); twig.look(0.8, -0.5); twig.sfx('sparkle'); twig.tw({ sy: 1 }, 0.2, 'back'); leaf.detach(); leaf.layer(-5); leaf.tw({ y: GY + 22, sy: 0.22 }, 0.3, 'bounce'); E.wait(0.8); // the blanket is forgotten
    E.cutaway('rays', { color: '#2a3a8f' }, () => { // glory shot
      const g = E.prop('firefly', 960, 560, { size: 4.2 }); g.set({ mood: 1 }); lights({ flies: [g] }); g.osc('y', 14, 0.5, 2);
      E.sfx('magic'); E.fx('sparkle', [960, 540], { n: 12, r: 430, dur: 1.8, s: 1.6 }); E.cam.cut({ zoom: 1 }); E.cam.to({ zoom: 1.15 }, 1.8, 'out'); E.wait(1.8);
    });
    const dream = (c, tau, env) => { c.save(); c.translate(-40, 16); env.icon(c, 'twig', 104, tau); c.restore(); K.glow(c, 58, -36, 62, '#ffd23f', 0.9); drawFly(c, 58, -36, 0.75, 1, tau, 1, -1, 1, 0); K.text(c, 'Z', 4, -52, 30, '#8d9dbb', K.INK, 6, -0.2); };
    twig.think(dream, 1.9); E.wait(2.1); // a night light of his very own
    { const n = twig.anchor('face'); ff.moveTo(n[0] + 56, n[1] + 34, 0.45, 'io'); } E.wait(0.45); E.sfx('ting', { pitch: 1.3, gain: 0.5 }); twig.squash(0.1, 0.3); twig.face('oh'); twig.set({ split: 1 }); twig.tw({ lx: -0.8, ly: 0.5 }, 0.1); E.wait(0.6); // boop
    giggle(); E.wait(0.5); twig.arms('cover', 0.06, 'snap'); E.sfx('pat', { gain: 1 }); ff.moveTo(1000, 530, 0.25, 'out'); E.sfx('zip', { gain: 0.4 }); twig.set({ split: 0 }); twig.face('oh'); twig.look(1, -0.4); E.wait(0.7);
    E.backdrop('speed', { color: '#3a2f9a', only: [twig] }); E.cam.punch(twig, 2.6); twig.arms('down'); twig.snicker(1.1); E.sfx('sting', { gain: 0.5 }); E.wait(1.25); E.backdrop(null);
    E.title();

    // =============== ACT 1: just grab it. (It can switch itself off) ===============
    E.mark('act1'); E.cam.wide(0.6); E.music('sneak'); twig.face('determined'); twig.arms('down'); twig.set({ split: 0 }); zz(5);
    twig.sneakTo(880, 1.9).w(); E.music(null); twig.face('grin'); twig.look(0.6, -0.7); E.wait(0.55);
    twig.tw({ armL: 120, armR: 120 }, 0.15); twig.jumpTo(985, GY, 150, 0.56); E.wait(0.14 + 0.26);
    twig.tw({ armL: 172, armR: 172 }, 0.05, 'snap'); off(); E.sfx('pat', { gain: 1.2 }); E.fx('impact', [990, 520], { s: 0.4 }); E.wait(0.45); // clap! ...and it is dark
    twig.face('grin'); twig.look(0, -1); E.wait(0.6);
    twig.tw({ armL: 100, armR: 100 }, 0.25); twig.face('sus'); twig.look(0.3, -0.3); E.wait(0.6); twig.arms('out', 0.12); twig.face('oh'); E.sfx('pop', { pitch: 1.5, gain: 0.5 }); E.wait(0.6); twig.arms('down'); twig.emote('?', 0.8); E.wait(0.5); // empty
    on(700, 610, 1.2); giggle(); E.wait(0.5); twig.turn('left'); twig.take('shock', { mark: false, voice: false }); E.wait(0.9); // ting: behind you
    twig.face('determined'); twig.tw({ lean: -0.3 }, 0.3, 'out'); E.sfx('windup', { gain: 0.5 }); E.wait(0.4);
    twig.arms('reach', 0.08); twig.tw({ lean: 0.4 }, 0.1); twig.arcTo(730, GY, 150, 0.4, { land: false }); E.sfx('jump'); E.wait(0.3); off(); E.wait(0.1);
    twig.tw({ lean: 0 }, 0.05); twig.flatten(); E.cam.shake(10, 0.25); E.wait(0.9); // a flying pounce onto... nothing
    twig.unflatten(); twig.arms('down'); twig.face('dizzy'); E.wait(0.7);
    onAt(twig, 'face', 8, 46, 1.4); E.cam.to({ x: 760, y: 640, zoom: 1.6 }, 0.4); twig.face('oh'); twig.set({ split: 1 }); twig.tw({ lx: -0.8, ly: 0.5 }, 0.12); E.wait(0.9); giggle(0.6); E.wait(0.8); // on his nose
    twig.face('angry', 0.1, 'back', { lx: -0.8, ly: 0.5 }); twig.arms('out', 0.3, 'out'); E.sfx('windup', { gain: 0.5 }); E.wait(0.45);
    off(); twig.arms('cover', 0.05, 'snap'); E.wait(0.05); E.sfx('bonk', { pitch: 1.3 }); twig.fx('impact', { anchor: 'face', s: 0.6 }); twig.squash(0.25, 0.4); twig.set({ split: 0 }); twig.face('ouch', 0.04); E.cam.shake(10, 0.25); twig.tw({ red: 0.6 }, 0.15); E.wait(0.8); // SLAP. His own face
    twig.arms('down'); twig.face('dizzy'); twig.tw({ red: 0 }, 0.7); E.wait(0.6);
    onAt(twig, 'feet', -120, -94, 1.6); E.wait(0.5); twig.face('sus'); twig.look(-1, 0.3); E.cam.to({ x: 740, y: 620, zoom: 1.35 }, 0.3); E.wait(0.6); // on his tail. So he turns round. So does his tail
    for (let i = 0; i < 8; i++) { twig.turn(i % 2 ? 'left' : 'right'); twig.imp_({ k: 'hop', amp: 24, dur: 0.14 }); E.sfx('pizz', { midi: 62 + i * 2, at: twig }); twig.face(i < 3 ? 'sus' : 'angry', 0.08); twig.look(-1, 0.3); E.wait(Math.max(0.13, 0.44 - i * 0.05)); }
    E.sfx('whoosh'); twig.spinBy(3, 0.9, 'in'); twig.face('dizzy'); E.sfx('drumroll', { dur: 0.9, gain: 0.4 }); E.wait(0.9); twig.set({ spin: 0 }); // round and round: a wheel of light
    ff.detach(); ff.moveTo(740, 440, 0.3, 'out'); twig.faint(); twig.fx('stars', { anchor: 'head', dur: 1.5 }); E.wait(0.8); giggle(0.8); tot.face('laugh', 0.1); tot.voice('snicker', { gain: 0.5 }); tot.bounce(8, 7, 0.7); E.wait(1.0); tot.face('asleep', 0.3);
    // the safest place in the world: Boulder's nose
    E.mark('nose'); E.cam.wide(0.7); ff.moveTo(NX, NY, 1.1, 'io'); E.wait(0.5); twig.getUp(); twig.face('dizzy'); E.wait(0.6); E.sfx('ting', { gain: 0.4 }); doze({ sm: 0.9 }, 0.4); boulder.squash(0.03, 0.4); E.wait(0.5);
    twig.shakeHead(2); E.wait(0.5); twig.turn('right'); twig.face('scheme'); twig.look(1, -0.6); E.wait(0.8);
    E.music('sneak'); twig.sneakTo(1170, 2.0).w(); E.music(null); twig.layer(500);
    E.cam.to({ x: BX - 150, y: 560, zoom: 1.4 }, 0.5); twig.face('grin'); twig.look(1, -0.9); twig.arms('out', 0.4, 'out'); E.sfx('windup', { gain: 0.5 }); E.wait(0.6);
    twig.arcTo(1300, GY - 215, 60, 0.28, { land: false }); E.sfx('jump'); E.wait(0.26); off(); twig.arms([100, 100], 0.04, 'snap'); E.wait(0.03);
    E.sfx('squeak', { pitch: 0.8 }); E.sfx('pat', { gain: 1.2 }); boulder.squash(0.1, 0.4); E.fx('impact', [NX - 10, NY + 10], { s: 0.5 }); E.cam.shake(8, 0.2); E.mark('honk'); // CLAP. On Boulder's nose
    twig.face('gulp', 0.06); E.wait(0.55); twig.arcTo(1180, GY, 30, 0.3); twig.arms('down'); E.wait(0.4);
    boulder.voice('grumble', { gain: 0.7 }); doze({ ba: -0.7, sm: -0.4 }, 0.2); boulder.shake(4, 0.4); twig.jitter(4, 0.8); twig.fx('sweat', { anchor: 'head' }); E.wait(0.7);
    skin(twig, 'stone', 0.08); twig.layer(-500); twig.face('asleep', 0.05, 'lin', { sm: 0, mo: 0 }); twig.arms([40, 40]); E.sfx('freeze', { gain: 0.4 }); E.wait(0.6); // nobody here. Only a small grey rock
    boulder.tw({ armR: 125 }, 0.5, 'io'); E.wait(0.7);
    for (let i = 0; i < 3; i++) { boulder.tw({ armR: 80 }, 0.1, 'in'); E.wait(0.1); E.sfx('pat', { gain: 1, pitch: 0.8 }); E.sfx('bonk', { gain: 0.35, pitch: 1.5 + i * 0.1 }); twig.squash(0.3, 0.3); boulder.tw({ armR: 108 }, 0.2, 'out'); E.wait(0.32); } // pat. pat. pat. Like switching off an alarm clock
    boulder.tw({ armR: 80 }, 0.12, 'in'); E.wait(0.12); twig.tw({ sy: 0.6, sx: 1.25 }, 0.08, 'out'); E.sfx('pat'); doze({ sm: 0.6 }); boulder.voice('sigh', { gain: 0.5 }); E.wait(1.0);
    boulder.arms('down', 0.6, 'io'); snore(); zz(4); E.wait(0.9);
    twig.tw({ sy: 1, sx: 1 }, 0.4, 'elastic'); E.sfx('pop'); skin(twig, 'green', 0.2); twig.face('dizzy'); twig.arms('down'); E.wait(0.8);
    E.cam.wide(0.6); E.music('sneak'); twig.face('scared'); twig.walkTo(900, 1.4, { keepDir: true }).w(); E.music(null); twig.layer(0); // backing away, very quietly
    on(1080, 470, 1.2); giggle(); E.wait(0.9); twig.face('angry'); twig.look(1, -0.5); twig.voice('grumble', { dur: 0.6, gain: 0.6 }); E.wait(0.8);

    // =============== ACT 2: the tongue. He catches it! Now what ===============
    E.mark('act2'); twig.face('think'); E.wait(0.5); tg.shoot([twig.v('x') + 100, GY - 150], 0.1, { sfx: false }); E.sfx('zip', { gain: 0.4 }); E.wait(0.14); tg.retract(0.1); E.wait(0.3); twig.emote('idea'); twig.face('scheme'); E.wait(1.0); // of course!
    E.music('scheme'); twig.walkTo(760, 0.9, { keepDir: true }).w(); E.cam.to({ x: 900, y: 590, zoom: 1.3 }, 0.5); ff.osc('x', 60, 0.45, 2.0); ff.osc('y', 34, 0.9, 2.0);
    twig.face('aim'); twig.set({ split: 1 }); twig.look(0.9, -0.4); E.wait(0.7); twig.tw({ split: 0 }, 0.1, 'big'); twig.sfx('blink'); E.wait(0.4);
    twig.tw({ lean: -0.32 }, 0.8, 'out'); twig.tw({ armL: 60, armR: 60 }, 0.3); E.music(null); E.sfx('drumroll', { dur: 0.8, gain: 0.5 }); E.wait(0.95);
    twig.tw({ lean: 0.2 }, 0.08, 'snap'); twig.face('happy', 0.05, 'lin', { mo: 0.8 }); tg.shoot(ff, 0.1); E.sfx('zip'); E.wait(0.1);
    ff.set({ mood: 2 }); ff.attach(tg.tip, 'center', { scale: false }); E.sfx('splat', { pitch: 1.6 }); E.fx('impact', [1080, 470], { s: 0.4 }); E.mark('caught'); twig.tw({ lean: 0 }, 0.3, 'elastic'); twig.arms('down'); E.wait(0.35); E.mark('thumb'); E.wait(0.45); // THWIP. Got it
    tg.retract(0.14); E.wait(0.14); ff.detach(); ff.hide(); ff.set({ on: 0 }); twig.face('gulp', 0.05); twig.sfx('gulp'); twig.squash(0.2, 0.4); E.wait(0.9); // and it is dark again
    twig.face('smug'); twig.arms('hips'); E.wait(0.5); toCam(twig, 0.8);
    glow(1); E.sfx('pizz', { midi: 84 }); E.sfx('ting', { gain: 0.4 }); twig.face('oh', 0.06, 'lin', { mo: 0 }); twig.arms('down'); E.mark('lantern'); E.wait(0.6); glow(0); E.wait(0.5); // ...until his whole head lights up
    twig.face('sus'); twig.look(-1, 0); E.wait(0.5); twig.look(1, 0); E.wait(0.5);
    glow(1); E.sfx('pizz', { midi: 86 }); twig.face('oh', 0.06, 'lin', { mo: 0 }); twig.look(0, 1); E.wait(0.8); twig.take('shock', { mark: false, voice: false }); E.wait(0.8); glow(0); E.wait(0.4); // it is coming from INSIDE him
    for (let i = 0; i < 3; i++) { glow(1); E.sfx('pizz', { midi: 79 + i * 4 }); twig.tw({ sx: 1.14, sy: 0.94 }, 0.08, 'out'); E.wait(0.3); glow(0); twig.tw({ sx: 1, sy: 1 }, 0.12); E.wait(0.26); } // blink. blink. blink
    glow(1); twig.face('smug'); twig.voice('aha', { gain: 0.6 }); E.wait(0.8);
    // open wide: a torch
    E.mark('torch'); E.cam.wide(0.6); twig.turn('left'); twig.set({ beamA: 0 }); twig.face('happy', 0.12, 'back', { mo: 1.3 }); twig.tw({ beam: 1 }, 0.15); E.sfx('slideUp', { gain: 0.4 }); E.sfx('magic', { gain: 0.5 }); E.wait(1.0);
    twig.tw({ beamA: 24 }, 0.5); E.wait(0.6); twig.tw({ beamA: -6 }, 0.5); bush.shake(3, 0.3); E.wait(0.8); // nothing scary over there at all
    twig.tw({ beam: 0 }, 0.08); twig.face('smug'); E.wait(0.5); twig.turn('right'); E.wait(0.3); twig.set({ beamA: 12 }); twig.face('happy', 0.12, 'back', { mo: 1.3 }); twig.tw({ beam: 1 }, 0.15); E.sfx('slideUp', { gain: 0.4 }); E.wait(0.5);
    doze({ ba: -0.8, sm: -0.5 }, 0.2); boulder.voice('grumble', { gain: 0.7 }); boulder.arms([12, 158], 0.4, 'io'); tot.face('angry', 0.1); tot.voice('squawk', { gain: 0.6 }); tot.hop(2, 16, 0.2); E.wait(1.2); // oops. Right in their faces
    twig.tw({ beam: 0 }, 0.06); twig.face('gulp', 0.06); E.sfx('click'); E.wait(0.5); twig.face('grin', 0.2); twig.fx('sweat', { anchor: 'head', n: 2 }); E.wait(0.6);
    boulder.arms('down', 0.6, 'io'); doze(); tot.face('asleep', 0.4); snore(0.5); E.wait(0.7);
    // the perfect night light
    E.mark('nightlight'); E.music('lullaby', { vol: 0.6 }); twig.sneakTo(HX + 130, 1.4).w(); twig.turn('right'); twig.arms('down'); twig.face('sleepy'); twig.voice('yawn', { gain: 0.6 }); E.wait(0.9);
    twig.tw({ rot: -90 }, 0.4, 'in'); twig.face('asleep', 0.4, 'io', { sm: 0.6 }); E.wait(0.4); E.sfx('pat'); twig.fx('dust', { anchor: 'feet', s: 0.8 }); E.cam.to({ x: HX - 20, y: 740, zoom: 1.7 }, 0.9); twig.tw({ lamp: 0.55 }, 0.8); twig.fx('zzz', { anchor: 'head', dur: 2.4 }); E.wait(2.6);
    E.music(null); twig.jitter(3, 0.7); twig.face('laugh', 0.1, 'lin', { eo: 0 }); twig.voice('snicker', { dur: 0.6, gain: 0.6 }); twig.osc('lamp', 0.35, 9, 0.7); E.wait(1.0); // it tickles
    twig.getUp(); twig.face('oh', 0.1, 'lin', { mo: 0 }); E.cam.to({ x: HX + 130, y: 640, zoom: 1.5 }, 0.4); E.wait(0.7);
    const hic = (k) => { twig.voice('hic', { pitch: 1 + k * 0.12 }); twig.hop(1, 40 + k * 40, 0.26); twig.squash(-0.2, 0.3); twig.tw({ lamp: 1.5 + k * 0.4 }, 0.05); E.at(0.12, () => twig.tw({ lamp: 0.55 }, 0.3)); twig.fx('ring', { anchor: 'mouth', s: 1 + k * 0.5, col: '#fff7a0' }); E.sfx('pizz', { midi: 79 + k * 4 }); twig.face('oh', 0.05, 'lin', { mo: 0.9 }); twig.tw({ beam: 1 }, 0.04); E.at(0.16, () => { twig.tw({ beam: 0 }, 0.1); twig.face('gulp', 0.1); }); E.cam.shake(4 + k * 5, 0.2); };
    hic(0); E.wait(0.9); twig.look(0, 1); E.wait(0.4); hic(1); E.wait(0.5); twig.arms('cover', 0.1); E.wait(0.7); hic(2); E.wait(0.7); // hic! Every hiccup is a flash of light
    twig.tw({ sx: 1.3, sy: 1.08 }, 0.9, 'in'); twig.tw({ lamp: 1.6 }, 0.9, 'in'); twig.jitter(5, 0.9, 24); twig.face('strain', 0.2); E.sfx('inflate', { gain: 0.6 }); E.sfx('drumroll', { dur: 0.9, gain: 0.4 }); E.wait(1.0); // here comes a big one
    { const m = twig.anchor('mouth'); ff.show(); ff.set({ x: m[0], y: m[1], on: 1, mood: 2 }); ff.arcTo(1010, 470, 160, 0.5, { land: false, spin: 720 }); E.fx('ring', m, { s: 2.2, col: '#fff7a0' }); }
    twig.tw({ sx: 1, sy: 1 }, 0.4, 'elastic'); twig.voice('hic', { pitch: 0.8, gain: 1 }); E.sfx('pop'); E.sfx('boom', { gain: 0.35 }); E.cam.shake(18, 0.4); E.cam.wide(0.5); glow(0, 0.15); twig.set({ beam: 0 }); twig.arms('out', 0.06); twig.face('ko', 0.06); twig.tw({ x: twig.v('x') - 90 }, 0.3, 'out'); twig.faint({ face: false }); E.mark('pop'); E.wait(0.9); // HIC. Out it pops
    ff.set({ spin: 0 }); ff.jitter(8, 0.6); E.sfx('chatter', { dur: 0.5, gain: 0.3, pitch: 1.6 }); E.fx('sweat', ff, { n: 4 }); E.wait(0.8); // it shakes itself dry
    ff.set({ mood: 0 }); for (let i = 0; i < 3; i++) E.at(i * 0.2, () => { ff.set({ on: 0.15 }); ff.tw({ on: 1 }, 0.1); E.sfx('honk', { pitch: 2.2, gain: 0.3 }); }); E.wait(0.8); E.sfx('pfft', { gain: 0.5, pitch: 1.5 }); E.wait(0.5); // and says exactly what it thinks of that
    ff.moveTo(1300, 330, 0.5, 'io'); E.sfx('zip', { gain: 0.3 }); E.cam.to({ x: HX + 60, y: 700, zoom: 1.5 }, 0.5); twig.getUp(); twig.face('dizzy'); E.wait(0.9);
    twig.voice('hic', { pitch: 1.4, gain: 0.5 }); twig.hop(1, 20, 0.2); twig.fx('twinkle', { anchor: 'mouth', s: 0.5 }); E.sfx('ting', { gain: 0.3 }); E.wait(0.6); twig.face('deadpan'); toCam(twig, 1.0); // one last little one

    // =============== ACT 3: a trap. Half a coconut, one stick, one flower ===============
    E.mark('act3'); E.cam.wide(0.6); twig.face('angry'); twig.look(1, -0.6); E.wait(0.6); twig.face('think'); E.wait(0.5);
    const trapPlan = (c, tau) => { c.save(); c.translate(-14, 40); c.rotate(-0.42); K.blob(c, (q) => { q.beginPath(); q.moveTo(-60, 0); q.bezierCurveTo(-62, -96, 62, -96, 60, 0); q.closePath(); }, '#9a6a3f', { sh: null, lw: 4 }); c.restore(); K.line(c, [[40, 44], [42, -4]], K.INK, 9); K.line(c, [[40, 44], [42, -4]], '#b5834f', 4); const p = Math.min(1, (tau * 0.7) % 1.3); K.glow(c, 86 - p * 84, -44 + p * 74, 28, '#ffd23f', 0.9); K.ell(c, 86 - p * 84, -44 + p * 74, 7, 7, '#fff7a0', K.INK, 3); };
    twig.think(trapPlan, 2.0); E.wait(2.2); twig.emote('idea'); twig.face('scheme'); E.wait(0.9);
    E.music('scheme'); const TX = 840, CX = TX - 180;
    twig.runTo(TX, 0.45, { skid: false }); E.wait(0.75); twig.hide();
    for (let i = 0; i < 6; i++) E.at(i * 0.22, () => { E.fx('poof', [TX - 150 + hash(i) * 300, GY - 40 - hash(i + 3) * 120], { s: 1.3 }); E.sfx(['bonk', 'click', 'scratch', 'pop', 'creak', 'ding'][i], { gain: 0.5, pitch: 0.9 + 0.08 * i }); });
    const coco = E.prop('coconut', TX, GY, { tilt: 1, hide: true }), stick = E.prop('stick', TX + 86, GY, { hide: true }), bait = E.prop('flower', TX + 16, GY + 8, { color: '#ffffff', hide: true }); L.coco = coco;
    E.wait(0.8); coco.show(); stick.show(); bait.show(); E.wait(0.7);
    twig.show(); twig.at(TX - 300, GY); twig.turn('right'); twig.face('smug'); twig.arms('hips'); E.music(null); E.sfx('tada', { gain: 0.35 }); E.wait(1.0);
    const rope = E.rope([stick, 'center'], [215, 730], { slack: 60, color: '#e3d2a8' });
    E.music('sneak'); twig.arms('down'); twig.zipTo(150).w(0.2); twig.set({ y: 836 }); twig.turn('right'); twig.face('scheme'); twig.look(1, 0); E.wait(0.9); E.music(null); snore(0.5); zz(4); // into the bush. Now we wait
    E.mark('trap'); E.cam.to({ x: 800, y: 580, zoom: 1.2 }, 0.8); ff.moveTo(1040, 520, 0.9, 'io'); E.wait(1.0); E.fx('emote', ff, { anchor: 'top', sym: '?', dur: 0.8 }); E.wait(0.9); ff.moveTo(TX + 170, 640, 0.8, 'io'); twig.face('grin'); twig.look(1, 0); twig.jitter(2, 0.6); E.wait(0.9);
    tot.face('oh', 0.1); tot.look(1, 0.8); E.sfx('tweet', { gain: 0.5 }); E.wait(0.7); // ...but somebody else likes flowers
    tot.detach(); st.items.pop(); tot.layer(40); tot.set({ gait: 1 }); tot.arcTo(TX + 180, GY, 130, 1.0, { land: false }); ff.moveTo(TX + 88, GY - 136, 0.6, 'io'); E.wait(1.0); tot.set({ gait: 0 }); tot.squash(0.2, 0.3); tot.face('happy'); E.sfx('tweet', { gain: 0.6, pitch: 1.1 });
    twig.face('shock', 0.08); twig.look(1, 0); twig.arms('up', 0.1); twig.osc('armL', 20, 5, 1.3); twig.osc('armR', 20, 5, 1.3, { ph: 2 }); twig.voice('mumble', { dur: 0.8, gain: 0.5 }); E.wait(0.3); // shoo! SHOO!
    tot.walkTo(TX + 70, 0.7).w(); tot.face('yum'); tot.look(1, 0.5); E.wait(0.6); tot.look(-1, -0.2); tot.emote('?', 0.7); E.wait(0.8); twig.arms('down'); twig.shakeHead(3); E.wait(0.6); // no no no no
    tot.face('happy'); tot.tw({ x: TX + 36 }, 0.2); tot.squash(0.25, 0.3); E.sfx('click'); E.wait(0.4); giggle(0.5); E.wait(0.5); ff.hop(1, 30, 0.2); E.sfx('ting', { pitch: 1.5, gain: 0.4 }); E.wait(0.22); // one little hop on the stick
    stick.arcTo(TX + 330, GY, 140, 0.5, { spin: 450, sfx: 'click' }); ff.moveTo(TX + 120, 430, 0.3, 'out'); coco.tw({ tilt: 0 }, 0.16, 'in'); rope.t1 = E.t; E.wait(0.16);
    tot.hide(); bait.hide(); E.sfx('thud'); E.sfx('clang', { gain: 0.3, pitch: 0.7 }); E.cam.shake(12, 0.3); E.fx('dust', [TX, GY], { s: 1.5 }); coco.squash(0.15, 0.3); E.mark('gotTot'); E.wait(0.9); // CLONK. One bird, caught
    for (let i = 0; i < 4; i++) E.at(i * 0.36, () => { coco.tw({ x: TX - (i + 1) * 45 }, 0.26, 'out'); coco.imp_({ k: 'hop', amp: 26, dur: 0.26 }); E.sfx('tweet', { gain: 0.35, pitch: 0.7 }); E.sfx('pizz', { midi: 60 + i * 2 }); }); // the coconut goes for a walk
    E.wait(1.6); E.cam.to({ x: 330, y: 700, zoom: 1.9 }, 0.3); twig.face('deadpan'); toCam(twig, 1.1); E.cam.to({ x: CX - 40, y: 660, zoom: 1.6 }, 0.6);
    twig.layer(600); twig.jumpTo(CX - 200, GY, 220, 0.55); E.wait(0.9); twig.layer(0); twig.face('angry'); E.sfx('bonk', { pitch: 2, gain: 0.4 }); E.sfx('bonk', { pitch: 2, gain: 0.4, dt: 0.2 }); twig.tw({ armR: 80 }, 0.1); twig.osc('armR', 14, 5, 0.4); coco.shake(3, 0.4); E.sfx('tweet', { gain: 0.35, pitch: 0.7, dt: 0.7 }); E.wait(1.1); // knock knock
    twig.arms('carry', 0.25); coco.tw({ tilt: -1.8 }, 0.3, 'back'); E.sfx('creak'); tot.show(); tot.set({ x: CX + 30, y: GY }); tot.turn('left'); tot.face('deadpan'); tot.look(1, -0.3); E.wait(0.3);
    onAt(tot, 'top', 0, -8, 1.3); E.mark('both'); E.wait(0.5); twig.face('shock', 0.08, 'big'); twig.sfx('take'); E.wait(0.8); // a bird. AND the firefly, sitting on the bird
    giggle(0.6); tot.face('angry'); tot.voice('squawk', { gain: 0.6 }); tot.hop(2, 20, 0.18); E.wait(0.7);
    E.cam.to({ x: 900, y: 560, zoom: 1.15 }, 0.6); ff.detach(); ff.moveTo(CX + 30, GY - 50, 0.4, 'io'); tot.set({ gait: 1 }); st.add(tot, { dur: 1.1, h: 160, sfx: 'pop' }); E.at(1.12, () => { tot.set({ gait: 0 }); tot.turn('right'); tot.face('asleep', 0.5); });
    E.wait(0.5); twig.face('scheme'); twig.look(1, 0.6); E.wait(0.5);
    E.music(null); coco.tw({ tilt: 0 }, 0.09, 'in'); twig.arms('down', 0.08); E.wait(0.09); ff.hide(); coco.set({ lit: 1 }); E.sfx('thud'); E.cam.shake(10, 0.25); E.fx('dust', [CX, GY], { s: 1.2 }); coco.squash(0.12, 0.3); E.mark('gotcha'); E.cam.to({ x: CX + 40, y: 640, zoom: 1.5 }, 0.5); E.wait(0.5); // SLAM. Got you!
    twig.cheer(0.9); E.wait(1.0); E.cam.to({ x: 900, y: 560, zoom: 1.15 }, 0.4); boulder.voice('grumble', { gain: 0.5 }); doze({ ba: -0.5 }, 0.2); twig.arms('cover', 0.08); twig.face('gulp', 0.08); twig.look(1, 0); E.wait(0.8); doze(); snore(0.5); twig.arms('down'); twig.face('grin'); E.wait(0.6); // shh!
    E.cam.to({ x: CX + 20, y: 680, zoom: 1.7 }, 0.6); coco.osc('lit', 0.4, 2, 2.2); twig.tw({ lean: 0.25 }, 0.3); twig.face('sus'); twig.look(1, 1); E.wait(0.8); // light under the rim: it is in there all right
    coco.tw({ tilt: -0.3 }, 0.3, 'io'); E.sfx('creak', { gain: 0.5 }); twig.arms('reach', 0.2); E.wait(0.5); E.sfx('scratch', { gain: 0.4 }); twig.osc('armR', 12, 6, 0.6); E.wait(0.8); twig.face('angry'); E.wait(0.3);
    coco.layer(60); twig.layer(-5); twig.arms('down'); coco.tw({ tilt: -0.8 }, 0.2); twig.tw({ x: CX + 8, sy: 0.42, sx: 0.9, lean: 0 }, 0.35, 'in'); E.sfx('whoosh', { gain: 0.5 }); E.wait(0.35); coco.tw({ tilt: 0 }, 0.1, 'in'); E.wait(0.1); E.sfx('thud', { gain: 0.7 }); E.fx('dust', [CX, GY], { s: 1 }); E.mark('inside'); // in he goes
    coco.shake(7, 1.3, 14); coco.osc('lit', 0.5, 5, 1.3); E.sfx('scramble', { gain: 0.5 }); E.at(0.3, () => E.sfx('bonk', { pitch: 1.6, gain: 0.5 })); E.at(0.6, () => { E.sfx('squeak', { pitch: 1.4 }); coco.imp_({ k: 'hop', amp: 30, dur: 0.25 }); }); E.at(0.95, () => E.sfx('bonk', { pitch: 1.3, gain: 0.5 })); E.wait(1.4);
    coco.set({ lit: 0 }); E.sfx('click', { gain: 0.5 }); E.wait(0.7); // the light goes out...
    ff.show(); onAt(coco, 'top', 0, -22, 1.4); E.wait(0.7); giggle(0.6); E.wait(0.9); // ...and comes on again. On the roof
    ff.hop(2, 16, 0.16); E.sfx('click', { pitch: 1.4 }); E.sfx('click', { pitch: 1.4, dt: 0.16 }); E.wait(0.6); // knock knock
    coco.imp_({ k: 'hop', amp: 14, dur: 0.15 }); E.sfx('bonk', { pitch: 1.7, gain: 0.5 }); E.at(0.18, () => { coco.imp_({ k: 'hop', amp: 14, dur: 0.15 }); E.sfx('bonk', { pitch: 1.7, gain: 0.5 }); }); E.wait(0.7);
    ff.detach(); ff.moveTo(900, 560, 0.4, 'out'); twig.layer(0); twig.tw({ sy: 1, sx: 1 }, 0.3, 'back'); coco.attach(twig, 'top', { dy: 136, scale: false }); coco.layer(3); E.sfx('pop', { pitch: 0.8 }); twig.face('angry', 0.1, 'lin', { mo: 0.5 }); twig.arms('out', 0.2); twig.turn('right'); E.mark('helmet'); E.wait(0.8); // he stands up. He cannot see a thing
    twig.voice('grumble', { dur: 0.6, gain: 0.6 }); E.cam.wide(0.8); E.music('sneak'); twig.arms('reach'); twig.osc('armL', 16, 3, 2.6); twig.osc('armR', 16, 3, 2.6, { ph: 2 });
    ff.set({ mood: 1 }); E.sfx('ting', { pitch: 1.2, gain: 0.4 }); twig.walkTo(880, 1.2); E.wait(0.5); ff.moveTo(1150, 600, 0.5, 'io'); E.wait(0.7); E.sfx('ting', { pitch: 1.4, gain: 0.4 }); twig.walkTo(1060, 0.9).w(); // this way! ting. No, THIS way! ting
    ff.moveTo(BX - 70, GY - 190, 0.4, 'io'); E.wait(0.5); E.sfx('ting', { pitch: 1.6, gain: 0.5 }); E.music(null); twig.face('grin', 0.1); E.wait(0.4);
    twig.layer(500); twig.runTo(BX - 235, 0.4, { skid: false }); E.wait(0.66); off(); E.wait(0.04);
    E.sfx('boing', { pitch: 0.7 }); E.sfx('thud', { gain: 0.6 }); boulder.squash(0.14, 0.7); boulder.shake(6, 0.4); E.cam.shake(18, 0.35); E.fx('impact', [BX - 190, GY - 150]); E.mark('boing'); // straight into the softest wall in the jungle
    coco.detach(); st.add(coco, { dur: 1.0, h: 330, spin: 360, sfx: 'bonk' });
    twig.set({ lean: 0, gait: 0 }); twig.arms('out', 0.05); twig.face('ko', 0.05); twig.arcTo(1010, GY, 190, 0.6, { spin: -360, land: false }); E.wait(0.6); twig.set({ spin: 0 }); twig.layer(0); twig.faint({ face: false }); twig.fx('stars', { anchor: 'head', dur: 1.6 }); E.wait(0.44);
    coco.attach(tot, 'top', { dy: 44, scale: false }); coco.layer(3); tot.squash(0.3, 0.4); E.wait(0.5); // and the coconut finds a new head
    boulder.voice('oof', { gain: 0.5 }); doze({ sm: 0.9 }, 0.2); E.wait(0.5); boulder.tw({ armL: -40 }, 0.4, 'io'); E.wait(0.4); boulder.osc('armL', 7, 5, 0.7); E.sfx('scratch', { gain: 0.5 }); E.wait(0.9); boulder.arms('down', 0.5, 'io'); snore(); zz(4);
    coco.tw({ tilt: 0.4 }, 0.3, 'back'); E.sfx('creak', { gain: 0.4 }); tot.face('deadpan'); tot.look(1, 0.5); E.wait(0.9); coco.tw({ tilt: 0 }, 0.2, 'in'); tot.face('asleep', 0.3); E.sfx('click'); E.wait(0.4); // Tot has a look. Tot has had enough
    on(1010, 520, 1); giggle(); E.wait(0.9);

    // =============== ACT 4: be a firefly. A glowing tail, and the rest of him invisible ===============
    E.mark('act4'); E.cam.to({ x: 900, y: 560, zoom: 1.25 }, 0.6); twig.getUp(); twig.face('dizzy'); twig.arms('down'); E.wait(0.7); twig.shakeHead(2); E.wait(0.6);
    ff.moveTo(700, 540, 0.6, 'io'); twig.turn('left'); twig.face('angry'); twig.look(1, -0.4); E.wait(0.8);
    ffBlink(2, 81); E.wait(0.9); ffBlink(3, 81); twig.face('think'); E.wait(1.2); // blink blink. Blink blink blink. Hmm
    const lovePlan = (c, tau) => { const b = 0.5 + 0.5 * Math.sin(tau * 9); K.glow(c, -58, 8, 44, '#ffd23f', 0.5 + 0.4 * b); K.ell(c, -58, 8, 12, 12, '#fff7a0', K.INK, 4); K.glow(c, 58, 8, 44, '#ffd23f', 0.9 - 0.4 * b); K.ell(c, 58, 8, 12, 12, '#fff7a0', K.INK, 4); K.heart(c, 0, -34 - 4 * b, 24, '#ff5a7a', K.INK, 4); };
    twig.think(lovePlan, 2.0); E.wait(2.2); twig.emote('idea'); twig.face('scheme'); E.wait(1.0); // what does a firefly like? Another firefly
    E.music('scheme'); strain(0.8); glow(0.7, 0.08); E.sfx('honk'); twig.squash(-0.2, 0.3); twig.face('oh'); twig.look(0, 1); E.wait(0.7); twig.face('deadpan'); toCam(twig, 0.8); glow(0, 0.2); E.wait(0.4); // all of him? Too much
    twig.tw({ red: 0.7 }, 1.0, 'in'); strain(1.0); twig.set({ red: 0 }); twig.tw({ tail: 1 }, 0.08); E.sfx('ding'); E.fx('twinkle', [twig.v('x') + 112, GY - 88], { s: 0.8 }); twig.squash(-0.2, 0.3); twig.face('oh'); twig.look(-1, 0.4); E.wait(0.7); twig.face('grin'); twig.look(-1, 0.4); twig.osc('rot', 4, 3, 0.6); twig.voice('snicker', { dur: 0.6, gain: 0.6 }); E.wait(0.9); // just the tip of the tail: perfect
    twig.turn('right'); E.wait(0.3); strain(0.6); twig.tw({ ghost: 1 }, 0.15); E.sfx('magic', { gain: 0.5 }); twig.fx('poof', { s: 0.7 }); twig.face('smug'); twig.look(-1, 0); E.music(null); E.mark('twolights'); E.wait(1.0); // and the rest of him: gone
    tailBlink(2, 67); twig.bounce(14, 3, 0.7); E.wait(1.0); ff.set({ mood: 2 }); E.fx('emote', ff, { anchor: 'top', sym: '?', dur: 0.7 }); E.wait(0.9); ffBlink(2, 81); E.wait(0.9); // blink blink? ...blink blink!
    tailBlink(3, 67); twig.bounce(14, 3, 1.0); E.wait(1.2); ffBlink(3, 81); ff.set({ mood: 1 }); E.wait(1.0);
    const TLX = twig.v('x') - 112, TLY = GY - 88;
    E.music('love'); ff.moveTo(TLX - 110, TLY - 60, 1.0, 'io'); E.fx('hearts', ff, { dur: 1.4 }); E.wait(1.1);
    for (let k = 0; k < 8; k++) E.at(k * 0.2, () => { const a = Math.PI + ((k + 1) * Math.PI) / 2; ff.moveTo(TLX + Math.cos(a) * 84, TLY + Math.sin(a) * 62, 0.2, 'lin'); }); E.wait(1.7); // a little dance round its new friend
    ff.moveTo(TLX - 54, TLY - 4, 0.3, 'io'); E.wait(0.4); E.sfx('kiss'); E.fx('hearts', ff, { dur: 1.2 }); ff.set({ mood: 1 }); twig.face('grin'); twig.look(-1, 0.3); E.mark('kiss'); E.wait(1.0);
    E.music(null); twig.tw({ ghost: 0 }, 0.12); E.sfx('pop'); twig.turn('left'); twig.arms('cover', 0.06, 'snap'); twig.face('happy', 0.06); E.sfx('pat', { gain: 1 }); ff.attach(twig, 'feet', { dx: -168, dy: -100, scale: false }); E.wait(0.6); // GRAB! ...air. It stays with the tail
    twig.arms('out', 0.1); twig.face('oh'); twig.look(-1, 0.2); E.wait(0.5); twig.turn('right'); E.sfx('squeak', { pitch: 1.2, gain: 0.5 }); E.wait(0.45); twig.turn('left'); E.sfx('squeak', { pitch: 1.4, gain: 0.5 }); E.wait(0.45); twig.arms('down'); twig.face('deadpan'); toCam(twig, 0.9);
    E.music('fly'); E.cam.wide(0.5); twig.face('scared'); twig.runTo(520, 0.7); E.fx('hearts', ff, { dur: 1 }); E.wait(1.2); twig.runTo(1050, 0.7); E.fx('hearts', ff, { dur: 1 }); E.wait(1.2); // he cannot shake it off
    twig.face('angry'); twig.look(-1, 0.2); twig.arms('back'); twig.osc('armL', 20, 6, 0.7); twig.voice('hey', { gain: 0.6 }); E.wait(0.8); E.sfx('kiss'); E.fx('hearts', ff, { dur: 1 }); twig.arms('down'); E.wait(0.6);
    strain(0.7); twig.tw({ tail: 1.9 }, 0.1, 'big'); E.sfx('ding', { pitch: 1.3 }); twig.face('gulp', 0.08); giggle(0.6); E.music(null); E.wait(0.9); // switch it OFF! ...it gets brighter
    // and a light that bright brings bigger visitors
    E.mark('moth'); E.sfx('wind', { dur: 2, gain: 0.5 }); const moth = E.prop('moth', -260, 150, { size: 1.35 }); moth.layer(4000); for (let i = 0; i < 5; i++) E.sfx('whoosh', { dt: 0.2 + i * 0.3, gain: 0.25, pitch: 0.6 });
    moth.moveTo(520, 380, 1.5, 'out'); moth.osc('y', 18, 1.4, 6.5); E.cam.to({ x: 900, y: 480, zoom: 1.05 }, 0.8); twig.face('oh'); twig.look(-1, -0.6); ff.set({ mood: 2 }); E.wait(1.5);
    E.fx('emote', moth, { anchor: 'top', sym: 'heart', dur: 1.0 }); E.sfx('sparkle', { gain: 0.5 }); E.wait(0.6); twig.take('shock', { mark: false }); E.wait(0.9); // moths LOVE a light
    twig.face('gulp'); twig.look(-1, -0.4); twig.jitter(4, 0.5); moth.moveTo(twig.v('x') - 112, GY - 80, 0.45, 'in'); E.wait(0.45); E.sfx('pop'); moth.squash(0.2, 0.3); twig.face('scared', 0.06); ff.detach(); ff.moveTo(700, 560, 0.3, 'out'); E.wait(0.4);
    E.music('chase', { vol: 0.7 }); E.sfx('whistleUp', { gain: 0.5 }); twig.set({ spin: 180 }); twig.attach(moth, 'base', { dx: -83, dy: 121, scale: false }); twig.layer(3); twig.voice('wah'); twig.arms('up'); twig.osc('armL', 30, 5, 5); twig.osc('armR', 30, 5, 5, { ph: 2 });
    moth.moveTo(900, 300, 0.5, 'out'); E.cam.to({ x: 960, y: 392, zoom: 1 }, 0.6); E.wait(0.6); E.mark('carried'); ff.set({ mood: 1 }); ff.moveTo(1020, 420, 0.5, 'io'); // up, up and away, by the tail
    moth.moveTo(420, 240, 1.2, 'io'); E.at(0.3, () => ff.moveTo(600, 380, 1.1, 'io')); tot.look(1, -0.6); E.wait(1.3); moth.moveTo(1390, 150, 1.7, 'io'); E.at(0.3, () => ff.moveTo(1330, 300, 1.6, 'io')); E.wait(1.7);
    E.music(null); E.sfx('harp', { gain: 0.4 }); E.mark('moon'); E.wait(1.1); // across the moon
    twig.face('strain'); twig.jitter(4, 0.7); E.sfx('kettle', { dur: 0.7, gain: 0.4 }); E.wait(0.7); twig.tw({ tail: 0 }, 0.06); E.sfx('click'); twig.face('grin'); E.wait(0.6); // tail: OFF
    E.fx('emote', moth, { anchor: 'top', sym: '?', dur: 0.8 }); E.wait(0.9); twig.detach(); twig.layer(600); twig.arms('down'); E.sfx('pop', { pitch: 0.7 }); moth.moveTo(1560, -20, 0.5, 'out'); twig.face('oh'); E.wait(0.5); // no light? No lift
    twig.face('deadpan'); twig.tw({ turn: 0, lx: 0, ly: 0 }, 0.1); E.wait(0.8); twig.tw({ turn: 0.55 }, 0.1); twig.face('scared', 0.05); twig.voice('scream', { dur: 0.5 }); E.sfx('fall', { gain: 0.6 }); E.cam.wide(0.5);
    twig.tw({ x: BX - 150, y: GY - 190 }, 0.45, 'in'); E.wait(0.45); E.sfx('boing', { pitch: 0.8 }); boulder.squash(0.16, 0.7); E.cam.shake(14, 0.3); E.fx('impact', [BX - 150, GY - 260], { s: 0.8 }); // Boulder's tummy again
    twig.face('dizzy', 0.05); twig.arcTo(1040, GY, 240, 0.7, { spin: 180, land: false }); E.wait(0.7); twig.set({ spin: 0 }); twig.layer(0); twig.squash(0.3, 0.5); E.sfx('land'); twig.fx('dust', { anchor: 'feet' }); twig.fx('stars', { anchor: 'head', dur: 1.4 }); twig.osc('rot', 6, 1.5, 1.2);
    boulder.voice('hmm', { gain: 0.5 }); doze({ sm: 0.9 }, 0.3); E.wait(1.0);
    E.fx('emote', moth, { anchor: 'top', sym: '!', dur: 0.7 }); moth.moveTo(1480, 60, 0.4, 'io'); E.wait(0.6); ff.set({ mood: 2 }); E.music('fly'); ff.moveTo(400, 300, 0.7, 'io'); moth.moveTo(620, 250, 0.9, 'io'); E.wait(0.9); ff.moveTo(1150, 520, 0.7, 'io'); moth.moveTo(950, 430, 0.9, 'io'); E.wait(0.8); // ooh, ANOTHER light
    off(); E.music(null); E.wait(0.4); E.fx('emote', moth, { anchor: 'top', sym: '?', dur: 0.8 }); E.wait(1.0); E.cam.to({ x: 960, y: 392, zoom: 1 }, 0.6);
    moth.tw({ size: 1.05 }, 1.3); st.add(moth, { dur: 1.3, h: 60, sfx: 'pop' }); E.wait(1.32); moth.set({ flap: 0, sleep: 1 }); moth.fx('zzz', { anchor: 'top', dur: 3 }); E.wait(1.0); // oh well. A nap on top of the pile, then
    on(1150, 520, 1.1); giggle(); E.wait(0.9); E.cam.wide(0.6);

    // =============== ACT 5: over the mountain. The mountain is Boulder ===============
    E.mark('act5'); twig.shakeHead(2); E.wait(0.6); ff.moveTo(NX, NY, 0.8, 'io'); E.wait(0.8); E.sfx('ting', { gain: 0.4 }); doze({ sm: 0.9 }, 0.3); giggle(0.6); E.wait(0.7); // back on the nose
    twig.turn('right'); twig.rage(1.1, { voice: false }); E.wait(1.2); twig.calm(0.3); twig.face('determined'); twig.look(1, -0.6); E.wait(0.4);
    E.music('sneak'); twig.sneakTo(BX - 300, 1.1).w(); twig.layer(500); E.music(null); E.cam.to({ x: BX - 140, y: 420, zoom: 1.15 }, 0.6);
    twig.jumpTo(BX - 150, GY - 46, 90, 0.4); E.wait(0.6); E.sfx('squeak', { pitch: 0.7, gain: 0.6 }); boulder.squash(0.03, 0.3); twig.osc('rot', 5, 2.5, 0.8); E.wait(0.6); // step one: his foot
    twig.face('strain'); twig.look(1, -1); twig.arms('up', 0.2); twig.tw({ sy: 1.28, sx: 0.9 }, 0.5, 'out'); E.sfx('stretch'); E.wait(0.7); // streeetch...
    off(); E.wait(0.2); on(EARX, EARY, 1.3); twig.tw({ sy: 1, sx: 1 }, 0.2, 'back'); twig.face('deadpan'); twig.arms('down'); E.wait(0.8); // ...and it hops up to his ear
    twig.face('determined'); twig.arcTo(BX - 180, GY - 215, 60, 0.3, { land: false }); E.sfx('jump'); E.wait(0.3); twig.arms('up', 0.06); E.sfx('pat'); boulder.squash(0.05, 0.4); twig.jitter(3, 0.5); E.wait(0.5); // step two: a handful of fur
    doze({ sm: 1 }, 0.2); boulder.voice('laugh', { dur: 0.8, gain: 0.5 }); boulder.bounce(7, 6, 0.8); twig.face('scared'); twig.jitter(7, 0.9); E.wait(1.1); // that tickles
    twig.face('determined'); twig.arcTo(BX - 215, GY - 300, 50, 0.3, { land: false }); E.sfx('jump', { pitch: 1.2 }); E.wait(0.4); twig.face('grin'); twig.look(1, -0.8); twig.tw({ armL: 150, armR: 150 }, 0.1);
    twig.tw({ armR: 174 }, 0.9, 'io'); E.sfx('drumroll', { dur: 0.9, gain: 0.35 }); E.wait(1.0); // closer... closer...
    E.mark('yawn'); boulder.face('happy', 0.5, 'io', { mo: 1.6, mw: 1.1, eo: 0 }); boulder.voice('yawn', { gain: 0.9 }); boulder.arms([165, 165], 0.6, 'io'); boulder.tw({ sy: 1.06 }, 0.6, 'io'); off(); twig.face('shock', 0.08); E.wait(0.7); // a great big yawn
    twig.arms('out', 0.1); E.sfx('slideDown', { gain: 0.5 }); twig.tw({ x: BX, y: GY - 14 }, 0.5, 'in'); E.wait(0.5); twig.squash(0.3, 0.4); E.sfx('squeak', { pitch: 0.8 }); twig.face('dizzy'); // down the tummy he slides
    twig.turn('right'); twig.attach(boulder, 'feet', { dx: 0, dy: -14, scale: false }); twig.layer(3); boulder.tw({ sy: 1 }, 0.4, 'io'); boulder.arms([-58, -58], 0.5, 'io'); doze({ sm: 1 }); E.wait(0.5);
    const paws = E.custom((c, t, S) => { for (const n of ['handL', 'handR']) { const p = S.anchor(boulder, n), k = p[0] < S.state(boulder).x ? 1 : -1; c.save(); c.translate(p[0] - k * 12, p[1]); c.rotate(k * 0.35); K.blob(c, (q) => { q.beginPath(); q.ellipse(0, 0, 56, 38, 0, 0, TAU); }, '#a8743f', { sh: [0, -6] }); for (const j of [-1, 0, 1]) K.line(c, [[k * 30, j * 15 - 3], [k * 50, j * 16]], K.INK, 4); c.restore(); } }, { z: 870 });
    E.sfx('squeak', { pitch: 0.6 }); twig.tw({ sx: 0.86, sy: 1.06 }, 0.15, 'back'); twig.arms('down'); twig.face('shock', 0.08, 'big'); E.mark('teddy'); boulder.voice('hum', { dur: 1.2, gain: 0.5 }); E.cam.to({ x: BX - 20, y: 560, zoom: 1.5 }, 0.6); E.wait(1.0); // Boulder has found his teddy
    twig.face('deadpan'); toCam(twig, 1.1);
    for (let i = 0; i < 2; i++) { boulder.arms([-66, -66], 0.12, 'out'); twig.tw({ sx: 0.74, sy: 1.14 }, 0.12, 'out'); twig.face('shock', 0.06, 'lin', { es: 1.3 }); E.sfx('squeak', { pitch: 0.9 + i * 0.25 }); E.wait(0.3); boulder.arms([-58, -58], 0.2); twig.tw({ sx: 0.86, sy: 1.06 }, 0.2); twig.face('deadpan', 0.1); E.wait(0.45); } // a squeaky one
    on(EARX, EARY, 1.3); giggle(0.7); twig.face('angry'); twig.look(-1, -0.8); twig.jitter(6, 0.8); twig.voice('grumble', { dur: 0.7, gain: 0.6 }); E.wait(1.0);
    twig.face('strain', 0.1); twig.shake(4, 0.6, 22); E.sfx('kettle', { dur: 0.6, gain: 0.35 }); E.wait(0.6); twig.tw({ ghost: 1 }, 0.12); E.sfx('magic', { gain: 0.4 }); twig.face('smug'); E.wait(0.7); // invisible! ...and still being hugged
    twig.look(-1, 0); E.wait(0.35); twig.look(1, 0); E.wait(0.35); boulder.squash(0.04, 0.3); E.sfx('squeak', { pitch: 1 }); twig.face('deadpan'); E.wait(0.6); twig.tw({ ghost: 0 }, 0.15); E.sfx('pop', { pitch: 0.8 }); E.wait(0.5);
    E.cam.wide(0.6); twig.face('aim'); twig.look(1, 0); E.wait(0.5); tg.shoot([250, 690], 0.14); E.sfx('zip'); E.wait(0.14); E.sfx('splat', { pitch: 1.5 }); bush.shake(5, 0.3); E.wait(0.4); // the only way out: the tongue
    twig.face('strain'); twig.tw({ sx: 1.15, sy: 0.92 }, 0.8, 'in'); twig.jitter(4, 0.8); E.sfx('stretch'); boulder.arms([-66, -66], 0.4); E.wait(0.85);
    paws.t1 = E.t; twig.detach(); twig.layer(600); twig.set({ sx: 1, sy: 1 }); E.sfx('pop'); E.sfx('zip'); twig.voice('wah', { gain: 0.6 }); twig.face('scared', 0.05); twig.tw({ x: 190, y: 800 }, 0.3, 'in'); E.fx('lines', [760, GY - 160], { dir: -1, len: 800 }); boulder.arms([-74, -74], 0.15, 'back'); E.mark('cork'); E.wait(0.3); // POP, like a cork
    tg.off(); twig.layer(0); twig.set({ x: 150, y: 836, sy: 0.3 }); bush.shake(16, 0.7); E.sfx('crash', { gain: 0.5 }); E.sfx('swish'); E.fx('debris', [150, 740], { col: '#2f9a4f', n: 16, s: 1.2 }); E.cam.shake(14, 0.3); E.wait(0.9);
    doze({ ba: 0.6, sm: -0.2 }, 0.3); boulder.voice('hmm', { gain: 0.5 }); E.wait(0.8); boulder.arms('down', 0.6, 'io'); doze({ sm: 0.4 }); boulder.voice('sigh', { gain: 0.5 }); E.wait(0.9); snore(0.5); zz(4); // where did teddy go? Oh well

    // =============== THE DARK, and then the biggest night light in the jungle ===============
    E.mark('giveup'); E.music('sad'); twig.turn('right'); twig.face('sad'); twig.look(1, -0.2); twig.tw({ sy: 1 }, 0.5, 'back'); E.sfx('swish', { gain: 0.4 }); E.cam.to({ x: 420, y: 680, zoom: 1.7 }, 0.8); E.wait(1.3); // two sad eyes over the bush
    twig.voice('sigh', { gain: 0.6 }); twig.look(0.3, 0.8); E.wait(0.9);
    twig.layer(600); twig.jumpTo(400, GY, 150, 0.5); E.wait(0.8); twig.layer(0); E.cam.to({ x: 700, y: 620, zoom: 1.3 }, 1.6); twig.face('sad'); twig.look(0.4, 0.8); twig.walkTo(HX + 130, 1.9).w(0.2); // he gives up
    twig.tw({ rot: -90 }, 0.45, 'in'); E.wait(0.45); E.sfx('pat'); twig.fx('dust', { anchor: 'feet', s: 0.8 }); twig.face('sad', 0.2, 'io', { eo: 0.6 }); E.wait(0.9);
    twig.face('strain', 0.1); twig.jitter(3, 0.6); E.sfx('kettle', { dur: 0.6, gain: 0.3 }); E.wait(0.6); twig.tw({ tail: 0.6 }, 0.1); E.sfx('ding', { pitch: 0.7, gain: 0.5 }); twig.face('oh'); E.wait(0.6); twig.osc('tail', 0.3, 7, 0.6); E.wait(0.6); twig.tw({ tail: 0 }, 0.25); E.sfx('pfft', { gain: 0.5 }); twig.face('sad', 0.2, 'io', { eo: 0.6 }); E.wait(0.8); // one last try: his own little light. Pfft
    ff.tw({ on: 0.4 }, 1.0); ff.moveTo(1180, 470, 1.4, 'io'); E.wait(0.5); twig.voice('whimper', { gain: 0.6 }); twig.jitter(2, 0.5); E.cam.to({ x: 900, y: 560, zoom: 1.1 }, 2); E.wait(1.2); E.fx('emote', ff, { anchor: 'top', sym: '...', dur: 1.0 }); E.wait(1.2); // even the firefly feels a bit sorry
    E.mark('hum'); E.music(null); boulder.face('happy', 0.5, 'io', { mo: 1.4, eo: 0 }); boulder.voice('yawn', { gain: 0.8 }); boulder.tw({ sy: 1.05 }, 0.6, 'io'); E.wait(1.0); boulder.tw({ sy: 1 }, 0.5, 'io'); doze({ sm: 0.9 }); E.wait(0.7);
    E.music('lullaby', { vol: 0.8 }); boulder.voice('hum', { dur: 2.4, gain: 0.7 }); boulder.fx('notes', { anchor: 'head', dur: 3, dx: -150, dy: 60 }); boulder.osc('rot', 1.6, 0.5, 6, { decay: 1 }); E.wait(1.0); // half asleep, Boulder hums
    ff.set({ mood: 2 }); ff.tw({ on: 1 }, 0.4); E.wait(0.5); ff.moveTo(NX, NY, 1.1, 'io'); E.wait(1.1); E.sfx('ting', { gain: 0.5 }); ff.set({ mood: 1 }); // the firefly knows that tune
    const SPOTS = [[-104, -462], [104, -462], [-140, -384], [140, -384], [-176, -262], [176, -262], [-200, -336], [222, -170], [-330, -470], [212, -70], [-40, -28], [120, -24], [-84, -150], [10, -96], [-96, -566], [84, -596], [0, -660], [-128, -806], [132, -790], [0, -862], [-282, -330], [272, -424], [-250, -534], [272, -576], [-170, -680], [184, -700], [340, -330], [300, -230], [-40, -930], [330, -40]];
    const crowd = SPOTS.map((q, i) => { const f = E.prop('firefly', i % 2 ? -160 - hash(i) * 260 : 2080 + hash(i) * 260, 120 + hash(i + 9) * 560, { size: 0.5 + hash(i + 4) * 0.3, dir: i % 2 ? 1 : -1 }); f.set({ on: 0.8, halo: 0.22 }); L.flies.push(f); return f; });
    crowd.forEach((f, i) => E.at(0.2 + i * 0.16, () => { const d = 2.2 + hash(i + 2) * 1.2; f.moveTo(BX + SPOTS[i][0], GY + SPOTS[i][1], d, 'io'); f.osc('y', 34, 0.7 + hash(i) * 0.5, d, { decay: 1 }); if (i % 2 === 0) E.sfx('pizz', { dt: d, midi: 72 + [0, 4, 7, 12, 9, 7, 4, 16][(i / 2) % 8 | 0], gain: 0.35 }); E.at(d + 0.2, () => f.osc('on', 0.2, 0.25 + hash(i + 6) * 0.3, 120, { ph: i })); })); // and they come. Dozens of them
    boulder.tw({ lantern: 1 }, 7.5, 'io'); E.cam.to({ x: 960, y: 400, zoom: 1 }, 2.5); E.wait(2.4);
    twig.getUp(); twig.turn('right'); twig.face('oh'); twig.look(1, -0.5); E.wait(1.5); coco.tw({ tilt: 0.4 }, 0.3, 'back'); tot.face('oh'); tot.look(1, -0.6); E.sfx('tweet', { gain: 0.4 }); E.wait(1.2);
    moth.set({ sleep: 0 }); E.fx('emote', moth, { anchor: 'top', sym: 'heart', dur: 1.2 }); E.wait(1.3); twig.face('star', 0.2, 'big'); twig.look(1, -0.5); twig.voice('ooh', { gain: 0.6 }); E.sfx('magic', { gain: 0.4 }); E.mark('lanternBoulder'); E.wait(2.4); // Boulder: one great big gentle lantern
    twig.face('smile'); twig.look(1, -0.4); twig.walkTo(BX - 370, 2.2).w(0.3); twig.face('plead', 0.3); twig.look(1, -0.5); E.cam.to({ x: BX - 170, y: 470, zoom: 1.22 }, 1.5); E.wait(0.9);
    boulder.arms([12, 112], 0.7, 'io'); E.sfx('slideUp', { gain: 0.2 }); E.wait(0.9); twig.face('happy'); twig.layer(500); twig.walkTo(BX - 248, 0.8).w(); // room for one more (he is still fast asleep, of course)
    twig.turn('left'); twig.tw({ rot: 12 }, 0.4, 'io'); twig.squash(0.15, 0.4); E.sfx('pat', { gain: 0.6 }); boulder.arms([12, 64], 0.7, 'io'); E.wait(0.9); twig.voice('yawn', { gain: 0.5 }); twig.face('sleepy', 0.4); E.wait(1.0);
    ff.set({ mood: 0 }); { const n = twig.anchor('face'); ff.moveTo(n[0] - 120, n[1] - 10, 1.2, 'io'); } E.wait(1.3); // one little light comes down, all by itself
    twig.face('oh', 0.2); twig.look(1, 0); twig.tw({ armR: 84 }, 0.5, 'io'); E.wait(0.7); ff.set({ mood: 2 }); E.wait(0.5); twig.arms('down', 0.6, 'io'); twig.face('smile', 0.3); twig.look(1, 0); E.wait(0.9); // he could grab it. He does not
    ff.set({ mood: 1 }); { const n = twig.anchor('face'); ff.moveTo(n[0] - 8, n[1] + 46, 0.7, 'io'); } E.wait(0.7); ff.attach(twig, 'face', { dx: 8, dy: 46, scale: false }); ff.tw({ halo: 0.3 }, 0.8); E.sfx('ting', { pitch: 1.2, gain: 0.5 }); E.fx('hearts', ff, { dur: 1.3, n: 3 }); twig.face('oh'); twig.set({ split: 1 }); twig.tw({ lx: -0.8, ly: 0.5 }, 0.15); E.mark('nosey'); E.wait(1.0); // so it lands on his nose. Because it wants to
    twig.tw({ split: 0 }, 0.3); twig.face('happy', 0.3); E.wait(0.5); skin(twig, 'glow', 1.6); twig.tw({ lamp: 0.1 }, 1.6); E.sfx('magic', { gain: 0.4 }); E.wait(1.6); // and Twig glows too, just a little
    twig.face('sleepy', 0.6); E.wait(0.9); twig.face('asleep', 0.7, 'io', { sm: 0.7 }); twig.fx('zzz', { anchor: 'head', dx: -190, dur: 3.2 }); ff.set({ mood: 3 }); ff.tw({ on: 0.6 }, 1.5); tot.face('asleep', 0.5); coco.tw({ tilt: 0 }, 0.4); moth.set({ sleep: 1 }); E.cam.to({ x: 1060, y: 420, zoom: 1.05 }, 3.5); E.mark('goodnight'); E.wait(3.3);

    // =============== DAWN: everybody goes home. Nearly everybody ===============
    E.mark('dawn'); E.scene('bank', { time: 'sunset', tr: 'fade' }); E.music('chill');
    const b2 = E.add('boulder', BX, undefined, { dir: -1, face: 'asleep' }), tot2 = E.add('tot', 0, 0, { dir: 1, face: 'asleep' }); tot2.attach(b2, 'top', { scale: false }); tot2.layer(3); b2.arms([12, 64], 0); b2.osc('sy', 0.016, 0.3, 60);
    const t2 = E.add('twig', BX - 248, GY, { dir: -1, face: 'asleep' }); t2.set({ rot: 12 }); t2.layer(500); t2.fx('zzz', { anchor: 'head', dx: -190, dur: 7.5 }); E.prop('leafbed', HX, GY + 22).set({ sy: 0.22 });
    const m2 = E.prop('moth', 960, GY - 70, { size: 0.8 }); m2.set({ flap: 0, sleep: 1 }); m2.layer(-20); E.prop('coconut', 960, GY + 6).set({ spin: 180 }); // the moth has found a bed
    const stay = E.prop('firefly', 0, 0, { size: 0.9 }); stay.attach(tot2, 'top', { dy: 2, scale: false }); stay.set({ on: 0.6, mood: 3, halo: 0.45 });
    const fl2 = SPOTS.slice(0, 18).map((q, i) => { const f = E.prop('firefly', BX + q[0], GY + q[1], { size: 0.5 + hash(i + 4) * 0.3 }); f.set({ on: 0.6, halo: 0.2 }); return f; }); lights({ flies: [...fl2, stay] });
    E.cam.cut({ x: BX - 140, y: 470, zoom: 1.2 }); E.cam.to({ x: 1060, y: 440, zoom: 1.02 }, 6); E.sfx('tweet', { gain: 0.4 }); E.sfx('tweet', { gain: 0.4, pitch: 1.2, dt: 1.1 }); E.wait(1.9);
    fl2.forEach((f, i) => E.at(i * 0.2, () => { const d = 2.4 + hash(i) * 0.8; f.moveTo(f.v('x') + (hash(i + 1) - 0.5) * 1100, -260, d, 'in'); f.osc('x', 30, 0.8, d); f.tw({ on: 0.15 }, d); })); // morning: off they go, one by one
    E.wait(2.3); b2.face('chill', 0.5, 'io'); b2.tw({ ly: -0.9, lx: 0 }, 0.3); b2.sfx('blink'); E.wait(1.3); b2.voice('yawn', { gain: 0.7 }); b2.face('happy', 0.4, 'io', { mo: 1.3, eo: 0 }); E.wait(1.1); b2.face('zen', 0.5, 'io'); E.wait(0.9); // Boulder wakes up. Lovely night. Nothing happened at all
    E.mark('stayed'); E.music(null); E.cam.to({ x: BX - 10, y: 330, zoom: 2.2 }, 1.2); stay.osc('on', 0.2, 0.4, 20); E.wait(1.5); // ...all but one
    tot2.face('sleepy', 0.3); tot2.voice('yawn', { gain: 0.5 }); E.wait(0.9); tot2.face('oh'); tot2.tw({ ly: -1, lx: 0 }, 0.2); E.sfx('blink'); E.wait(1.0); tot2.face('deadpan'); toCam(tot2, 1.2); tot2.voice('sigh', { gain: 0.5 }); E.wait(0.5); tot2.face('asleep', 0.5, 'io'); E.sfx('ting', { gain: 0.3, pitch: 0.8 }); E.wait(1.2);
    E.end(tot2);
  },
};
