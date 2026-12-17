// Twig & Boulder, episode 8: Hide and Seek
module.exports = {
  title: 'Hide and Seek',
  description: 'Twig the chameleon, Boulder the capybara and Tot the little bird play hide and seek. Boulder hides behind one thin flower. Twig can turn into a bush, a rock, a toadstool and a tree, and nobody can ever find him... until winning starts to feel a little bit lonely.',
  tags: 'twig and boulder, hide and seek, funny cartoon, cartoon for kids, no dialogue cartoon, chameleon cartoon, capybara, camouflage, slapstick, funny animation, kids cartoon, silent cartoon, tiny wiggle tv',
  thumb: { t: 123.8, text: 'HIDE &|SEEK!', pos: 'top' },
  build(E, T) {
    const GY = T.GY, K = T.K, { skin, tongue, stack, SK } = T, TAU = Math.PI * 2;

    // ---------------- only in this episode: two skins, the hiding places, one tune ----------------
    SK.bark = { body: '#8a5a3a', belly: '#a8774f', dark: '#5f3d27', pat: 'stripes' };
    SK.neon = { body: '#ffe14a', belly: '#fffbd0', dark: '#ff9a2e', pat: null };
    E.defProp('stalk', { w: 90, h: 250, shadow: false, anchors: () => ({ top: [0, -244] }), draw(c, P) { // the one thin flower
      const sw = Math.sin(P.t * 1.6) * 5, col = P.opts.color || '#ff7fb5';
      c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(10, -100, sw, -200); K.paint(c, null, K.INK, 15); K.paint(c, null, '#3f9a3a', 7);
      for (const [s, y] of [[-1, -62], [1, -108]]) K.blob(c, (q) => { q.beginPath(); q.moveTo(5, y); q.quadraticCurveTo(s * 40, y - 44, s * 66, y - 22); q.quadraticCurveTo(s * 34, y + 8, 5, y); q.closePath(); }, '#58ad3a', { sh: null, lw: 4 });
      for (let k = 0; k < 6; k++) { const a = (k / 6) * TAU; K.ell(c, sw + Math.cos(a) * 27, -212 + Math.sin(a) * 27, 19, 19, col, K.INK, 4); }
      K.ell(c, sw, -212, 17, 17, '#ffd23f', K.INK, 4);
    } });
    E.defProp('tuft', { w: 150, h: 80, shadow: false, anchors: () => ({ top: [0, -70] }), draw(c) { // a very small bush
      const col = '#2f9a4f', cs = [[-44, -28, 30], [2, -42, 36], [46, -28, 30]];
      for (const [x, y, r] of cs) K.ell(c, x, y, r, r, null, K.INK, 11); K.rr(c, -72, -30, 144, 30, 12, col, K.INK, 5);
      for (const [x, y, r] of cs) K.ell(c, x, y, r, r, col); c.fillStyle = col; c.fillRect(-66, -40, 132, 34);
      K.ell(c, -22, -46, 13, 6, K.shade(col, 1.22), null, 0, 0.5); K.ell(c, 28, -30, 13, 6, K.shade(col, 0.8), null, 0, -0.5); K.ell(c, 36, -54, 7, 7, '#ff5a7a', K.INK, 3);
    } });
    E.defProp('leaf', { w: 230, h: 100, shadow: false, draw(c) {
      K.blob(c, (q) => { q.beginPath(); q.moveTo(-115, -50); q.bezierCurveTo(-60, -112, 60, -112, 118, -50); q.bezierCurveTo(60, 8, -60, 8, -115, -50); q.closePath(); }, '#58ad3a', { sh: [0, -8], dark: '#3f8f2f', lw: 5 });
      K.line(c, [[-130, -50], [96, -50]], '#2f7f2f', 5); for (const x of [-56, -6, 44]) { K.line(c, [[x, -50], [x + 26, -78]], '#2f7f2f', 3); K.line(c, [[x, -50], [x + 26, -22]], '#2f7f2f', 3); }
    } });
    E.defProp('grock', { w: 250, h: 180, anchors: () => ({ top: [0, -172] }), draw(c) { // grey rocks, the colour of Twig's stone skin
      K.blob(c, (q) => K.smooth(q, [[-120, -8], [-114, -90], [-62, -164], [30, -178], [100, -122], [124, -40], [80, -2], [0, 3]]), '#9aa3b5', { sh: [12, -10], dark: '#757e94' });
      K.ell(c, -10, -58, 54, 40, '#d5dbe6'); K.line(c, [[-58, -134], [-20, -150]], 'rgba(255,255,255,.5)', 7); K.ell(c, 66, -98, 9, 7, '#6b7388'); K.ell(c, 82, -72, 6, 5, '#6b7388');
    } });
    E.defProp('trunk', { w: 300, h: 900, shadow: false, draw(c) {
      K.blob(c, (q) => { q.beginPath(); q.moveTo(-190, 8); q.quadraticCurveTo(-128, -70, -130, -1200); q.lineTo(130, -1200); q.quadraticCurveTo(128, -70, 190, 8); q.closePath(); }, '#8a5a3a', { sh: [18, 0], dark: '#6f4630' });
      for (let i = -2; i <= 2; i++) { c.beginPath(); for (let k = 0; k <= 44; k++) c[k ? 'lineTo' : 'moveTo'](i * 46 + (k % 2 ? 8 : -8), -1160 + k * 26); K.paint(c, null, '#5f3d27', 13); }
      K.ell(c, 62, -560, 24, 32, '#5f3d27', K.INK, 5);
    } });
    E.defProp('bloom', { w: 190, h: 330, shadow: false, draw(c, P) { // big pink pom-pom flowers with white dots
      const sw = Math.sin(P.t * 1.3 + P.seed * 3) * 4, hh = P.opts.h || 190, cy = -hh - 62;
      c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(10, -hh / 2, sw, -hh); K.paint(c, null, K.INK, 17); K.paint(c, null, '#3f9a3a', 9);
      K.blob(c, (q) => { q.beginPath(); q.arc(sw, cy, 90, 0, TAU); }, '#ff7fb5', { sh: [11, -9], dark: '#e2609a' });
      for (const [x, y, r] of [[-46, -34, 13], [34, -50, 10], [56, 18, 11], [-54, 28, 12], [-6, 52, 10], [6, -4, 12], [-20, -66, 8]]) K.ell(c, sw + x, cy + y, r, r, '#ffffff');
    } });
    E.defProp('hedge', { w: 900, h: 150, shadow: false, draw(c) {
      for (let i = 0; i < 14; i++) { const x = -455 + i * 70, h = 118 + T.hash(i + 2) * 46, d = (T.hash(i) - 0.5) * 56; K.blob(c, (q) => { q.beginPath(); q.moveTo(x - 40, 10); q.quadraticCurveTo(x - 34 + d, -h * 0.7, x + d, -h); q.quadraticCurveTo(x + 34 + d, -h * 0.7, x + 40, 10); q.closePath(); }, i % 2 ? '#58ad3a' : '#3f9a3a', { sh: null, lw: 5 }); }
    } });
    E.defProp('cup', { w: 130, h: 80, shadow: false, draw(c) { // a leaf folded into a cup of water
      K.blob(c, (q) => { q.beginPath(); q.moveTo(-62, -64); q.quadraticCurveTo(-50, 4, 0, 2); q.quadraticCurveTo(50, 4, 62, -64); q.closePath(); }, '#58ad3a', { sh: [-8, -4], dark: '#3f8f2f', lw: 5 });
      K.ell(c, 0, -64, 62, 14, '#59c8ec', K.INK, 5); K.ell(c, -16, -66, 24, 4, 'rgba(255,255,255,.7)');
    } });
    E.defProp('bhead', { w: 280, h: 120, shadow: false, params: { shut: 0, lx: 0 }, anchors: () => ({ top: [0, -112] }), draw(c, P) { // all you can see of a capybara in a river
      const fur = '#b8824e', eo = 1 - T.clamp(P.shut);
      for (const s of [-1, 1]) { K.blob(c, (q) => { q.beginPath(); q.ellipse(s * 104, -98, 28, 26, 0, 0, TAU); }, K.shade(fur, 0.9), { sh: [0, -5] }); K.ell(c, s * 104, -98, 14, 14, '#8a5636'); }
      K.blob(c, (q) => { q.beginPath(); q.moveTo(-140, 4); q.bezierCurveTo(-138, -72, -92, -114, 0, -114); q.bezierCurveTo(92, -114, 138, -72, 140, 4); q.closePath(); }, fur, { sh: [14, -10], dark: K.shade(fur, 0.78) });
      for (const s of [-1, 1]) { K.ell(c, s * 78, -46, 21, Math.max(2, 21 * eo), '#fffdf2', K.INK, 5); if (eo > 0.4) K.ell(c, s * 78 + P.lx * 9, -44, 9, 9, K.INK); }
      K.ell(c, 0, 6, 196, 15, '#4db6e4'); for (const [x, w] of [[-150, 90], [120, 110], [-20, 150]]) { c.beginPath(); c.moveTo(x - w / 2, 4 + Math.sin(P.t * 2 + x) * 2); c.quadraticCurveTo(x, -6, x + w / 2, 4); K.paint(c, null, 'rgba(255,255,255,.7)', 5); }
    } });
    E.defProp('lilypad', { w: 170, h: 30, shadow: false, anchors: () => ({ top: [0, -20] }), draw(c) { K.ell(c, 0, -12, 82, 15, '#45b955', K.INK, 5); K.poly(c, [[4, -12], [84, -22], [84, -6]], '#b8824e'); K.ell(c, -24, -16, 30, 5, 'rgba(255,255,255,.35)'); for (let k = 0; k < 5; k++) { const a = (k / 5) * TAU; K.ell(c, -40 + Math.cos(a) * 11, -22 + Math.sin(a) * 6, 8, 5, '#ffd0e4', K.INK, 3); } } });
    E.defProp('wings', { w: 90, h: 40, shadow: false, params: { open: 0 }, draw(c, P) { // Tot's wings over her eyes
      for (const s of [-1, 1]) { c.save(); c.translate(s * 48 + 8, 10); c.rotate(s * P.open * 1.3); K.blob(c, (q) => { q.beginPath(); q.moveTo(0, 10); q.bezierCurveTo(-s * 14, -36, -s * 58, -38, -s * 56, -8); q.bezierCurveTo(-s * 44, 12, -s * 16, 16, 0, 10); q.closePath(); }, '#2f85b3', { sh: null, lw: 4 }); c.restore(); }
    } });
    E.defTune('seek', { bpm: 96, swing: 0.12, ch: 'C C F G C Am Dm.G C', parts: [{ inst: 'bassoon', vol: 0.36, pan: 0.15, gate: 0.7, mel: 'C4:2 R:1 E4:1 G4:2 E4:2 | C4:2 R:1 E4:1 G4:4 | F4:2 R:1 A4:1 C5:2 A4:2 | G4:2 R:1 B4:1 D5:4 | E5:2 D5:1 C5:1 G4:2 E4:2 | A4:2 R:1 C5:1 E5:4 | F4:2 A4:2 G4:2 B4:2 | C5:4 R:4' }], bass: ['oompah', 'tuba', 0.45], comp: ['offbeat', 'uke', 0.18, -0.2], drums: 'brush' });

    // ---------------- helpers ----------------
    let boulder, twig, tot, st, tg, wings;
    const toCam = (who, s) => { who.tw({ turn: 0, lx: 0, ly: 0 }, 0.1); E.wait(s); who.tw({ turn: 0.55 }, 0.1); }; // a look straight at the audience
    const pileOn = (p) => { p.attach(st.top(), 'top', { scale: false }); p.layer(3); st.items.push(p); return p; };
    const unpile = (p) => { const i = st.items.indexOf(p); if (i >= 0) st.items.splice(i, 1); p.detach(); return p; };
    const cast = (bx, tx, o = {}) => { // the three of them, for a new scene. Boulder wears his pile, Tot on top
      boulder = E.add('boulder', bx, undefined, { dir: o.bdir || -1, face: 'chill' }); st = stack(boulder);
      (o.pile || ['tuft', 'flower']).forEach((k) => pileOn(E.prop(k, 0, 0, { color: '#ffd23f' })));
      tot = E.add('tot', 0, 0, { dir: o.bdir || -1, face: 'happy' }); pileOn(tot);
      wings = E.prop('wings', 0, 0, { hide: true }); wings.attach(tot, 'face', { scale: false }); wings.layer(5);
      twig = E.add('twig', tx, GY); tg = tongue(twig);
    };
    const ball = (on, d = 0.2) => { twig.tw(on ? { sy: 0.74, sx: 1.22 } : { sy: 1, sx: 1 }, d, 'back'); twig.arms(on ? [-40, -40] : 'down', d || 0.01); };
    const shut = () => twig.face('asleep', 0.05, 'lin', { sm: 0, mo: 0 });
    const peek = (lx = 1, ly = 0) => { twig.face('sus', 0.15); twig.look(lx, ly); };
    const cover = (who, on = true) => who.arms(on ? [-165, -165] : 'down', 0.2);
    const clap = (who, d = 1) => { who.arms([-34, -34], 0.1); who.osc('armL', 14, 6, d); who.osc('armR', 14, 6, d, { ph: Math.PI }); for (let i = 0; i < d / 0.17 - 1; i++) E.at(i * 0.17, () => E.sfx('pat', { at: who, pitch: 1.3, gain: 0.6 })); E.at(d, () => who.arms('down')); };
    const puffs = (x0, x1, n, dur) => { for (let i = 0; i < n; i++) E.at(((i + 0.6) / n) * dur, () => E.fx('dust', [x0 + ((x1 - x0) * (i + 1)) / n, GY], { s: 0.5 })); };
    const strain = (d, g = 0.5) => { twig.face('strain', 0.1); twig.shake(5, d, 22); twig.tw({ armL: 40, armR: 40 }, 0.1); E.sfx('kettle', { dur: d, gain: g }); E.wait(d); twig.arms('down'); };
    const count = (n = 3, each = 0.58, o = {}) => { // Tot hides her eyes and counts: a peep and a pip for every number. Returns how long it takes (does not wait)
      const t0 = E.t, dur = n * each + 0.35, w = n * 54 + 34, who = tot; // (who: the drawing below runs later, when `tot` may be another scene's bird)
      wings.show(); wings.set({ open: 0 }); tot.face('asleep', 0.08); E.sfx('pop', { pitch: 1.7, gain: 0.5 });
      E.custom((c, t, S) => { const p = S.anchor(who, 'top'), k = Math.min(1, (t - t0) / 0.15); c.save(); c.translate(p[0] + (o.dx === undefined ? -150 : o.dx), p[1] + (o.dy || 0)); c.scale(k, k); K.rr(c, -w / 2, -36, w, 72, 36, '#fffdf2', K.INK, 6); for (let i = 0; i < n; i++) { const on = t - t0 > i * each + 0.12; K.ell(c, (i - (n - 1) / 2) * 54, 0, on ? 20 : 9, on ? 20 : 9, on ? '#ffd23f' : '#d8dcec', K.INK, 4); } c.restore(); }, { z: 7000, dur });
      for (let i = 0; i < n; i++) E.at(i * each + 0.12, () => { tot.hop(1, 26, 0.25); E.sfx('tweet', { pitch: 1 + i * 0.12, gain: 0.55 }); });
      return dur;
    };
    const uncount = () => { wings.tw({ open: 1 }, 0.15, 'back'); E.at(0.2, () => wings.hide()); tot.face('happy', 0.1); E.sfx('tweet', { pitch: 1.5 }); };
    const twigCount = (n, each = 0.5) => { twig.arms([-165, -165], 0.2); twig.face('asleep', 0.1, 'lin', { sm: 0.5 }); for (let i = 0; i < n; i++) E.at(0.2 + i * each, () => { twig.imp_({ k: 'hop', amp: 20, dur: 0.25 }); E.sfx('pizz', { midi: 67 + i * 2, at: twig, gain: 0.7 }); }); };
    const rules = (c, t) => { // the game, in one picture: somebody hides their eyes, somebody hides
      K.ell(c, -70, 6, 32, 32, '#3fb4f2', K.INK, 4); K.poly(c, [[-42, 10], [-24, 17], [-42, 24]], '#ffa52e', K.INK, 3); K.rr(c, -98, -12, 50, 18, 9, '#2f85b3', K.INK, 3);
      for (const [x, y, r] of [[36, 20, 30], [72, 6, 36], [106, 22, 28]]) K.ell(c, x, y, r, r, '#2f9a4f', K.INK, 4); for (const [x, y, r] of [[36, 20, 28], [72, 6, 34], [106, 22, 26]]) K.ell(c, x, y, r, r, '#2f9a4f');
      const o = Math.sin(t * 6) > -0.7; for (const s of [-1, 1]) { K.ell(c, 72 + s * 15, 8, 11, o ? 11 : 2, '#fff', K.INK, 3); if (o) K.ell(c, 72 + s * 15 + 3, 9, 4, 4, K.INK); }
    };

    // =============== COLD OPEN: boo! ...and then a better game ===============
    E.scene('bank'); E.prop('bush', 120, 905); E.prop('stalk', 1000, GY + 8);
    cast(1480, 700, { pile: [] }); twig.set({ ghost: 1 }); twig.face('scheme', 0); boulder.face('zen', 0); tot.face('asleep', 0);
    E.music('zen'); E.cam.cut({ x: 1330, y: 520, zoom: 1.45 }); E.wait(0.3);
    puffs(700, 1120, 5, 1.7); twig.sneakTo(1120, 1.7).w(); twig.look(1, -0.6); E.music(null); E.wait(0.45); // two eyes tiptoe up to Boulder...
    twig.set({ ghost: 0 }); twig.face('laugh', 0.05, 'big', { mo: 1.3 }); twig.arms('up', 0.08, 'big'); twig.squash(-0.35, 0.45); twig.imp_({ k: 'hop', amp: 90, dur: 0.4 }); twig.voice('yell', { dur: 0.5, pitch: 1.2 }); E.sfx('honk'); E.cam.shake(18, 0.35); twig.fx('poof', { anchor: 'feet' }); E.mark('boo'); // BOO!
    tot.face('shock', 0.05, 'big'); tot.set({ gait: 1 }); tot.imp_({ k: 'hop', amp: 200, dur: 0.75 }); tot.voice('eek'); E.fx('debris', tot, { col: '#3fb4f2', n: 6 }); E.at(0.75, () => { tot.set({ gait: 0 }); tot.squash(0.25, 0.3); tot.face('oh'); });
    E.wait(1.0); twig.face('grin', 0.1); twig.look(1, -0.6); E.wait(0.6);
    boulder.face('chill', 0.5, 'io'); E.wait(0.7); boulder.look(twig); boulder.sfx('blink'); E.wait(0.9); boulder.face('zen', 0.5, 'io'); boulder.voice('sigh', { gain: 0.5 }); E.wait(0.7); // ...who opens his eyes, and shuts them again
    twig.arms('down', 0.5, 'io'); twig.face('deadpan', 0.3); E.wait(0.5); toCam(twig, 0.9); tot.laugh(0.8); E.wait(0.9);
    twig.face('think'); twig.arms('think'); E.wait(0.8); twig.emote('idea', 0.9); twig.face('star', 0.1, 'big'); twig.arms('down'); E.wait(0.9);
    E.music('scheme'); twig.face('happy'); twig.think(rules, 2.4, { side: -1 }); tot.face('oh'); tot.look(-1, 0.4); boulder.face('chill', 0.3, 'io'); boulder.look(twig); E.wait(2.5);
    tot.face('joy'); tot.hop(2, 30, 0.2); E.sfx('tweet'); boulder.emote('?', 0.9); E.wait(1.0);
    // like this: Tot counts, Twig hides. And Boulder?
    E.mark('rules'); E.cam.wide(0.6); twig.arms('point'); twig.look(1, -0.5); E.wait(0.5);
    { const d = count(4, 0.62); twig.arms('down'); twig.face('grin'); E.wait(0.5); twig.zipTo(210, 884); E.wait(0.4); twig.turn('right'); twig.layer(100); skin(twig, 'leaf', 0.12); ball(true); twig.face('grin'); E.fx('debris', [210, 780], { col: '#2f9a4f', n: 8 }); E.sfx('swish');
      boulder.face('oh', 0.2); boulder.look(-1, 0); E.wait(0.5); boulder.look(1, 0); E.wait(0.5); boulder.face('think'); E.wait(0.5);
      cover(boulder); boulder.face('zen', 0.15); E.sfx('pat', { at: boulder }); E.cam.to({ x: 1400, y: 470, zoom: 1.4 }, 0.5); E.wait(d - 1.9 + 0.5); } // if I cannot see you, you cannot see me
    uncount(); E.wait(0.4); tot.look(0, 1); tot.face('oh'); E.wait(0.6); tot.emote('!', 0.7); tot.hop(3, 30, 0.18); E.sfx('tweet', { pitch: 1.2 }); E.at(0.25, () => E.sfx('tweet', { pitch: 1.5 })); E.sfx('ding'); E.wait(0.8); // found you!
    boulder.arms([12, -165], 0.2); boulder.face('chill', 0.15); boulder.tw({ ly: -1, lx: 0 }, 0.15); E.wait(0.7); boulder.arms('down'); boulder.cheer(1.1); E.cam.shake(9, 0.9); E.wait(1.2); // and he could not be happier
    E.cam.cut({ x: 330, y: 740, zoom: 1.8 }); E.music(null); twig.face('deadpan', 0); E.wait(0.4); toCam(twig, 1.0); twig.arms([-40, -165], 0.2); twig.face('asleep', 0.1, 'lin', { sm: -0.4 }); E.sfx('pat', { at: twig }); E.wait(0.7);
    E.title();

    // =============== ACT 1: Boulder hides ===============
    E.mark('act1'); E.cam.wide(); E.music('stroll');
    skin(twig, 'green', 0.2); ball(false); twig.layer(0); twig.face('happy'); twig.jumpTo(470, GY, 200, 0.5);
    unpile(tot); tot.set({ gait: 1 }); tot.layer(200); tot.arcTo(165, 668, 220, 1.1, { land: false }); E.sfx('tweet', { gain: 0.6 }); // the referee sits on the bush
    boulder.face('happy'); boulder.look(twig); E.wait(1.1); tot.set({ gait: 0 }); tot.turn('right'); tot.squash(0.2, 0.3); tot.face('happy');
    twig.turn('right'); twig.arms('point'); E.wait(0.5); boulder.arms([-150, 12], 0.25); boulder.emote('?', 0.8); E.wait(0.9); twig.nod(); boulder.arms('down'); boulder.face('joy', 0.2); boulder.hop(2, 26, 0.3); E.cam.shake(7, 0.6); E.wait(0.8); // you hide. Me? You!
    // 1. behind the one thin flower
    twig.turn('left'); twigCount(6, 0.55); E.music('sneak');
    boulder.face('oh', 0.2); boulder.look(-1, 0); E.wait(0.45); boulder.look(1, 0); E.wait(0.45); boulder.emote('idea', 0.7); boulder.face('determined'); E.wait(0.6);
    E.at(0.9, () => { twig.arms([-165, 40], 0.15); twig.face('sus', 0.1); twig.tw({ turn: -0.5 }, 0.15); }); E.at(1.5, () => { tot.face('angry', 0.1); tot.voice('squawk'); tot.hop(1, 34, 0.2); }); E.at(1.7, () => { twig.arms([-165, -165], 0.1); twig.face('asleep', 0.05, 'lin', { sm: 0.5 }); twig.tw({ turn: 0.55 }, 0.1); twig.squash(0.15, 0.3); tot.face('happy', 0.4); }); // no peeking!
    boulder.layer(-400); boulder.sneakTo(1010, 2.2).w(0.1);
    boulder.tw({ sx: 0.88, sy: 1.07 }, 0.3, 'back'); boulder.arms([2, 2]); boulder.face('gulp', 0.15); E.sfx('inflate', { gain: 0.5 }); E.wait(0.7); // tummy in, breath held
    E.music(null); twig.arms('down'); twig.face('happy', 0.1); twig.turn('right'); twig.squash(-0.15, 0.3); E.sfx('ding', { gain: 0.5 }); E.wait(0.4); // ready or not...
    twig.face('deadpan', 0.12); E.sfx('blink'); E.wait(0.7); E.cam.cut({ x: 520, y: 650, zoom: 1.7 }); toCam(twig, 1.0);
    E.cam.cut({ x: 1010, y: 520, zoom: 1.5 }); boulder.tw({ red: 0.28 }, 1.3); boulder.fx('sweat', { anchor: 'head' }); boulder.look(-1, 0); E.wait(0.6); boulder.look(1, 0); boulder.jitter(3, 0.7); E.sfx('squeak', { pitch: 0.6, gain: 0.5 }); E.wait(0.8);
    E.cam.wide(); twig.arms('point'); E.sfx('ding'); tot.hop(2, 26, 0.18); E.sfx('tweet', { pitch: 1.3 }); E.wait(0.5); E.mark('thumb'); E.wait(0.5); // found you
    boulder.tw({ sx: 1, sy: 1, red: 0 }, 0.4, 'elastic'); E.sfx('pfft'); boulder.fx('poof', { anchor: 'mouth', s: 0.7 }); boulder.arms('down'); boulder.face('joy', 0.15); E.wait(0.4); boulder.cheer(1.2); E.cam.shake(10, 1.0); E.music('stroll'); twig.arms('down'); twig.face('smile'); E.wait(1.4);
    // 2. behind a leaf
    E.mark('leaf'); boulder.layer(0); twig.turn('left'); twigCount(5, 0.5); E.music('sneak');
    boulder.face('oh'); boulder.look(1, 0); E.wait(0.4); boulder.walkTo(1440, 1.0);
    const leaf = E.prop('leaf', 1390, -120, { size: 0.9 }); leaf.layer(1500); leaf.keys('y', [[1.7, 500, 'lin']]); leaf.osc('x', 60, 0.9, 1.7); leaf.osc('rot', 22, 0.9, 1.7); E.sfx('wind', { dur: 1.5, gain: 0.3 });
    E.wait(1.35); boulder.turn('left'); boulder.tw({ lx: 0, ly: -1 }, 0.15); boulder.face('oh'); E.wait(0.35);
    leaf.set({ rot: 0 }); leaf.attach(boulder, 'face', { dy: 28, scale: false }); leaf.layer(3); E.sfx('pat'); boulder.squash(0.06, 0.3); E.wait(0.5); // it lands on his face. Everything has gone dark!
    boulder.emote('idea', 0.7); boulder.arms([12, 150], 0.3, 'io'); E.wait(0.9);
    E.music(null); twig.arms('down'); twig.turn('right'); twig.face('happy', 0.1); E.wait(0.35); twig.face('deadpan', 0.15); E.sfx('blink'); E.wait(0.5); E.sfx('blink', { pitch: 0.9 }); E.wait(0.5);
    E.cam.to({ x: 1150, y: 560, zoom: 1.25 }, 0.7); twig.walkTo(900, 1.2).w(0.2); twig.wave(0.8); twig.voice('hey', { gain: 0.6 }); E.wait(0.5); boulder.jitter(2, 0.6); boulder.voice('snicker', { gain: 0.5, dur: 0.5 }); E.wait(0.7); // hello? The leaf giggles
    twig.face('aim'); E.wait(0.3); tg.shoot(leaf, 0.1); E.sfx('zip'); E.wait(0.1); E.sfx('splat', { pitch: 1.6, gain: 0.6 }); E.wait(0.3);
    tg.retract(0.14); leaf.detach(); leaf.attach(tg.tip, 'center', { dy: 50, scale: false }); E.wait(0.14); leaf.detach(); twig.hold(leaf, 'R', { arm: 118 }); E.sfx('pop'); twig.squash(0.12, 0.3); twig.face('smug'); // thwip
    boulder.face('oh', 0.1); boulder.arms('down'); E.wait(0.6); boulder.laugh(1.1, { face: 'joy' }); E.cam.shake(8, 0.9); E.music('stroll'); E.wait(1.2);
    twig.turn('left'); twig.toss(leaf, -400, GY + 30, { h: 320, spin: 540 }); E.at(0.5, () => twig.turn('right')); boulder.face('happy'); E.wait(0.7);
    // 3. a very small bush
    E.mark('tuft'); E.cam.wide(0.6); twig.face('smile'); twig.walkTo(470, 1.3); E.wait(1.3); twig.turn('left'); twigCount(4, 0.5); E.music('sneak');
    const tuft = E.prop('tuft', 1250, GY + 14, { hide: true });
    boulder.face('think'); boulder.look(1, 0.6); E.wait(0.5); boulder.tw({ lean: 0.1 }, 0.2); boulder.arms([12, 40]); E.wait(0.25); tuft.pop(1, 0.2); E.sfx('swish'); E.fx('debris', [1250, GY], { col: '#58ad3a', n: 6 }); E.wait(0.4); // one handful of grass
    boulder.tw({ lean: 0 }, 0.2); boulder.tw({ armR: 165 }, 0.3); st.add(tuft, { dur: 0.5, h: 240, sfx: 'pop' }); E.wait(0.6); boulder.arms('down'); boulder.tw({ sy: 0.84, sx: 1.1 }, 0.25, 'back'); boulder.face('zen', 0.15); E.sfx('ting', { gain: 0.4 }); E.wait(0.8); // I am a bush
    E.music(null); twig.arms([92, -165], 0.15, 'back'); E.sfx('ding'); tot.laugh(0.8); E.cam.to({ x: 560, y: 640, zoom: 1.45 }, 0.4); E.wait(0.8); // Twig does not even turn round
    twig.turn('right'); twig.arms('down'); twig.face('deadpan'); toCam(twig, 0.9);
    E.cam.wide(0.4); boulder.face('shock', 0.1, 'big'); boulder.tw({ sy: 1, sx: 1 }, 0.3, 'elastic'); st.wobble(6, 0.8); E.wait(0.7); boulder.face('joy'); clap(boulder, 1.0); E.music('stroll'); E.wait(1.2);
    // 4. Tot the coach: be a rock
    E.mark('rock'); tot.face('think'); E.wait(0.4); tot.emote('idea', 0.8); E.wait(0.6);
    const fl = E.prop('flower', 0, 0, { color: '#ffd23f', hide: true });
    twig.turn('left'); twigCount(9, 0.62); E.music('scheme');
    tot.set({ gait: 1 }); tot.layer(1300); tot.arcTo(1190, 440, 200, 1.2, { land: false }); E.wait(1.2); tot.osc('y', 10, 2, 3.4); tot.think('grock', 1.5, { side: -1, s: 0.8 }); boulder.look(tot); boulder.face('chill'); E.wait(1.6);
    boulder.nod(); boulder.face('happy'); E.wait(0.6); boulder.tw({ sy: 0.66, sx: 1.22 }, 0.3, 'back'); boulder.arms([-30, -30]); boulder.face('zen', 0.15); E.sfx('creak'); E.wait(0.5); // down he goes
    fl.show(); fl.set({ x: 1190, y: 440 }); st.add(fl, { dur: 0.45, h: 60, sfx: 'pop' }); E.wait(0.5); st.add(tot, { dur: 0.5, h: 70 }); E.wait(0.5); tot.set({ gait: 0 }); tot.turn('left'); tot.face('asleep', 0.1); E.sfx('ting', { gain: 0.5 }); E.wait(0.5); // a flower on top. Perfect
    E.music(null); twig.arms('down'); twig.turn('right'); twig.face('happy', 0.1); E.wait(0.4); twig.face('deadpan', 0.15); E.sfx('blink'); E.wait(0.4); E.cam.cut({ x: 520, y: 650, zoom: 1.7 }); toCam(twig, 0.9);
    E.cam.cut({ x: 1430, y: 600, zoom: 1.5 }); boulder.face('chill', 0.15, 'io'); boulder.tw({ lx: -0.9, ly: 0 }, 0.1); E.wait(0.55); boulder.face('zen', 0.08); st.wobble(3, 0.6); E.sfx('blink'); E.wait(0.55); // one hopeful peek
    E.cam.cut({ x: 520, y: 650, zoom: 1.7 }); twig.face('smile', 0.3); twig.look(1, 0); E.wait(0.7); twig.face('smug'); toCam(twig, 0.7); // oh, all right. Let's play
    E.cam.wide(0.5); E.music('seek'); twig.face('think'); twig.arms('think'); twig.voice('hmm'); twig.emote('?', 0.8); E.wait(0.9);
    twig.walkTo(840, 1.3).w(); twig.tw({ lean: 0.2 }, 0.2); twig.look(1, 0.2); E.wait(0.6); twig.tw({ lean: 0 }, 0.2); twig.arms('shrug'); twig.face('oh'); E.wait(0.6); // not behind the flower this time
    twig.arms('think'); twig.face('think'); twig.walkTo(1085, 1.0).w(); twig.arms([12, 84]); twig.tw({ lean: 0.14 }, 0.2); twig.look(-1, -0.5); for (let i = 0; i < 3; i++) E.sfx('tick', { dt: 0.2 + i * 0.4 }); E.wait(0.7); // where, oh where... (leaning on a handy rock)
    boulder.jitter(3, 1.5); boulder.face('zen', 0.2, 'io', { sm: 1, bl: 0.9, mw: 1.2 }); boulder.voice('snicker', { gain: 0.6, dur: 1.0 }); st.wobble(6, 1.5); E.wait(1.0); // the rock is giggling
    E.music(null); twig.face('smug'); toCam(twig, 0.7); twig.tw({ lean: 0 }, 0.15); twig.arms([12, 110]);
    for (const k of [0, 1]) E.at(k * 0.22, () => { twig.tw({ armR: 92 }, 0.06, 'snap'); E.at(0.08, () => twig.tw({ armR: 110 }, 0.1)); E.sfx('bonk', { pitch: 1.5, gain: 0.5 }); boulder.squash(0.04, 0.2); }); E.wait(0.7); // knock knock
    boulder.tw({ sy: 1, sx: 1 }, 0.35, 'elastic'); boulder.arms('up', 0.1, 'big'); boulder.face('joy', 0.1, 'big'); boulder.voice('yay'); E.sfx('tada'); E.cam.shake(20, 0.4); st.wobble(9, 1.2); tot.face('joy'); E.mark('tada');
    twig.take('shock'); twig.tw({ x: 960 }, 0.3, 'out'); E.wait(0.9); twig.face('joy'); clap(twig, 0.9); boulder.arms('down'); boulder.laugh(1.2, { face: 'joy' }); E.music('stroll'); E.wait(1.4);
    boulder.face('happy'); boulder.arms([12, 92], 0.2); boulder.emote('twig', 1.1); E.wait(1.2); boulder.arms('down'); twig.face('smug'); twig.arms('hips'); E.wait(0.5); twig.snicker(1.0); E.wait(1.1); // your turn, Twig

    // =============== ACT 2: Twig hides ===============
    E.mark('act2'); E.music('scheme'); cover(boulder); boulder.face('zen', 0.15);
    { const d = count(4, 0.6); twig.face('oh'); twig.arms('down'); twig.turn('left'); E.wait(0.45); twig.turn('right'); E.wait(0.45); twig.face('smug'); toCam(twig, 0.6);
      twig.zipTo(210, 884); E.wait(0.45); twig.turn('right'); twig.layer(100); skin(twig, 'leaf', 0.12); ball(true); shut(); E.fx('debris', [210, 780], { col: '#2f9a4f', n: 8 }); E.sfx('swish'); E.wait(d - 1.95 + 0.3); }
    uncount(); boulder.arms('down'); boulder.face('happy', 0.2); E.wait(0.5); E.music('seek'); boulder.look(-1, 0); E.wait(0.5);
    boulder.walkTo(1260, 1.2).w(); boulder.tw({ lean: 0.1 }, 0.2); boulder.look(-1, 0.4); E.wait(0.7); boulder.tw({ lean: 0 }, 0.2); boulder.face('oh'); boulder.emote('?', 0.8); E.wait(0.9); // he looks in the best hiding place he knows
    E.cam.to({ x: 560, y: 590, zoom: 1.22 }, 2.6); boulder.layer(-400); boulder.face('chill'); boulder.walkTo(690, 2.8); E.at(0.9, () => peek(1, -0.2)); E.at(2.4, () => shut()); E.wait(2.9);
    E.music(null); boulder.look(-1, 0.4); E.wait(0.8); boulder.voice('hmm'); E.wait(0.5);
    boulder.turn('right'); boulder.look(1, 0); E.wait(0.3); peek(1, -0.3); twig.face('smug', 0.12); E.sfx('blink'); E.wait(0.7); boulder.turn('left'); shut(); twig.sfx('squeak', { pitch: 1.4 }); E.wait(0.7); // look away: eyes open. Look back: just a bush
    boulder.turn('right'); E.wait(0.3); twig.face('laugh', 0.1, 'lin', { mo: 0.3 }); twig.jitter(2, 0.5); twig.voice('snicker', { gain: 0.4, dur: 0.4 }); E.wait(0.55); boulder.turn('left'); shut(); twig.sfx('squeak', { pitch: 1.6 }); E.wait(0.7);
    unpile(tot); tot.set({ gait: 1 }); tot.layer(300); { const a = twig.anchor('top', E.t + 0.8); tot.arcTo(a[0], a[1], 170, 0.8, { land: false }); } E.wait(0.8); tot.set({ gait: 0 }); tot.attach(twig, 'top', { scale: false }); tot.layer(3); tot.squash(0.25, 0.3); twig.squash(0.18, 0.4); E.sfx('squeak', { pitch: 1.2 }); E.mark('perch'); // Tot looks from the top of the bush
    twig.face('oh', 0.1); twig.look(0, -1); tot.look(-1, 0); E.wait(0.55); tot.look(1, 0); E.wait(0.5); shut(); tot.hop(2, 30, 0.22); E.at(0.22, () => twig.squash(0.14, 0.3)); E.at(0.44, () => twig.squash(0.14, 0.3)); E.sfx('tweet', { pitch: 1.2 }); twig.fx('sweat', { anchor: 'head' }); E.wait(0.9);
    boulder.arms('shrug'); boulder.face('oh'); boulder.voice('hmm'); toCam(boulder, 1.0); boulder.arms('down'); E.wait(0.3);
    ball(false, 0.12); skin(twig, 'green', 0.1); twig.arms('up', 0.1, 'big'); twig.face('joy', 0.08, 'big'); twig.imp_({ k: 'hop', amp: 60, dur: 0.35 }); E.sfx('tada'); twig.fx('sparkle', { n: 8, r: 160 }); E.mark('tadaTwig'); // TA-DA
    tot.detach(); tot.set({ gait: 1 }); tot.face('shock', 0.05); tot.voice('eek'); st.add(tot, { dur: 0.9, h: 300 }); E.at(0.9, () => { tot.set({ gait: 0 }); tot.face('joy'); });
    boulder.take('shock'); E.cam.shake(12, 0.3); E.wait(1.0); boulder.face('joy'); clap(boulder, 1.0); E.wait(0.5); twig.arms('hips'); twig.face('smug'); E.wait(0.9); // again? Again!

    // ---- again: a rock ----
    E.mark('rocks'); E.scene('bank', { tr: 'whip' }); E.sfx('whoosh', { gain: 0.5 });
    E.prop('grock', 600, GY + 10, { size: 0.85 }); E.prop('grock', 1225, GY + 16, { size: 1.05, dir: -1 }); E.prop('grock', 1440, GY + 34, { size: 0.45 });
    cast(2300, 910); skin(twig, 'stone', 0); ball(true, 0); shut(); twig.layer(50);
    E.cam.cut({ x: 980, y: 600, zoom: 1.2 }); E.music('seek');
    boulder.walkTo(1570, 2.2); E.at(0.7, () => peek(1, -0.2)); E.at(1.8, () => shut()); E.wait(2.3);
    boulder.look(-1, 0.3); E.wait(0.5); boulder.look(1, 0); E.wait(0.4); boulder.face('sleepy', 0.3); boulder.voice('yawn'); boulder.arms([150, 150], 0.5, 'io'); E.wait(1.0); boulder.arms('down', 0.4, 'io'); // seeking is hard work
    boulder.look(twig); boulder.face('happy'); boulder.emote('!', 0.6); E.wait(0.6); boulder.layer(-50); boulder.walkTo(1180, 1.4).w(); // and that looks like a comfy rock
    boulder.squash(0.2, 0.3); E.wait(0.2); peek(1, -0.5); twig.face('scared', 0.1); boulder.arcTo(910, GY - 104, 150, 0.5, { land: false }); boulder.sfx('jump', { pitch: 0.6 });
    E.wait(0.5); twig.tw({ sy: 0.4, sx: 1.5 }, 0.07, 'out'); twig.face('shock', 0.05, 'big'); E.sfx('thud'); E.sfx('squeak', { pitch: 0.8 }); E.cam.shake(22, 0.4); boulder.squash(0.2, 0.5); st.wobble(6, 1); E.fx('dust', [910, GY], { s: 1.6 }); E.mark('sat');
    boulder.face('zen', 0.4, 'io'); boulder.voice('sigh'); E.wait(1.0);
    twig.face('strain', 0.1); twig.tw({ red: 0.5 }, 1); twig.jitter(3, 1.0); E.sfx('creak'); twig.fx('sweat', { anchor: 'head' }); E.wait(1.0);
    tot.look(0.4, 1); tot.face('oh'); tot.emote('?', 0.8); E.wait(0.5); shut(); twig.tw({ red: 0 }, 0.2); E.wait(0.7); tot.look(-1, 0); E.wait(0.4); twig.face('strain', 0.1); E.sfx('creak', { pitch: 1.2 }); E.wait(0.4); tot.look(0.4, 1); E.wait(0.12); shut(); E.wait(0.6); tot.face('whistle'); // did that rock just look at me?
    for (const k of [0, 1]) E.at(k * 0.3, () => { boulder.squash(0.08, 0.25); twig.tw({ sy: 0.34 }, 0.06, 'out'); E.at(0.08, () => twig.tw({ sy: 0.4 }, 0.15, 'back')); E.sfx('squeak', { pitch: 0.9 + k * 0.2 }); twig.face('ouch', 0.04); }); E.wait(0.9); // bounce, bounce: a very comfy rock

    // ---- again: a toadstool ----
    E.mark('shrooms'); E.scene('bank', { tr: 'whip' }); E.sfx('whoosh', { gain: 0.5 });
    [[540, 2.1], [775, 2.5], [1245, 2.2]].forEach(([x, s], i) => E.prop('shroom', x, GY + 8 + i * 6, { size: s }));
    cast(1580, 1010); skin(twig, 'shroom', 0); shut(); twig.arms([2, 2], 0.01); twig.layer(50);
    E.cam.cut({ x: 1060, y: 520, zoom: 1.12 }); E.music('seek');
    { const hat = st.items[0];
      boulder.face('think'); E.wait(0.5); boulder.tw({ armL: 150 }, 0.3); E.wait(0.3); boulder.osc('armL', 8, 5, 0.6); E.sfx('scratch', { gain: 0.5 }); st.wobble(7, 0.9); E.at(0.3, () => peek(1, -0.4)); E.wait(0.9); boulder.tw({ lx: 0, ly: -1 }, 0.15); boulder.arms('down'); E.wait(0.6); // he cannot scratch his head: his hat is in the way
      boulder.look(twig); shut(); boulder.face('happy'); E.wait(0.5); boulder.walkTo(1350, 0.9).w(); boulder.arms([12, 165], 0.2); E.wait(0.25);
      const st2 = stack(twig); st2.add(hat, { dur: 0.55, h: 130, sfx: 'pop' }); boulder.arms([12, 60], 0.3); E.wait(0.55); twig.squash(0.25, 0.4); twig.face('shock', 0.06, 'big'); twig.look(0, -1); E.sfx('squeak'); boulder.arms('down'); E.mark('hatstand'); // so he hangs it on the nearest toadstool
      E.wait(0.4); boulder.tw({ armL: 150, lx: 0, ly: -1 }, 0.3); boulder.face('zen', 0.2); E.wait(0.3); boulder.osc('armL', 8, 5, 1.6); E.sfx('scratch', { gain: 0.5 }); E.at(0.8, () => E.sfx('scratch', { gain: 0.5 })); boulder.voice('ooh', { gain: 0.6 }); // aaah
      twig.face('scared', 0.1); twig.jitter(2, 1.6); twig.fx('sweat', { anchor: 'head' }); E.wait(0.5); tot.hop(2, 30, 0.22); E.at(0.22, () => { twig.squash(0.14, 0.3); E.sfx('squeak', { pitch: 1.2 }); }); E.at(0.44, () => { twig.squash(0.14, 0.3); E.sfx('squeak', { pitch: 1.4 }); }); twig.face('strain', 0.1); E.wait(0.7);
      tot.look(0.3, 1); tot.emote('?', 0.7); E.wait(0.3); shut(); E.wait(0.6); boulder.arms('down'); boulder.face('happy'); boulder.look(twig); E.wait(0.4);
      boulder.arms([12, 165], 0.2); { const a = boulder.anchor('top', E.t + 0.55); hat.detach(); hat.layer(1200); hat.arcTo(a[0], a[1], 140, 0.55, { land: false }); } E.wait(0.55); hat.attach(boulder, 'top', { scale: false }); hat.layer(3); hat.squash(0.3, 0.45); E.sfx('pop'); boulder.arms('down'); boulder.squash(0.08, 0.3); // hat back on
      twig.squash(-0.2, 0.4); E.wait(0.4); boulder.arms([12, 84], 0.2); E.wait(0.2); for (const k of [0, 1]) E.at(k * 0.28, () => { twig.squash(0.16, 0.25); E.sfx('pat', { pitch: 1.2 }); boulder.tw({ armR: 70 }, 0.06, 'snap'); E.at(0.08, () => boulder.tw({ armR: 84 }, 0.12)); }); E.wait(0.8); boulder.arms('down'); // thank you, toadstool
      boulder.layer(-400); boulder.walkTo(300, 3.2); E.wait(1.5); twig.face('dizzy', 0.2); twig.voice('phew'); twig.osc('rot', 5, 1.5, 0.8); E.wait(0.9); }

    // ---- again: a melon ----
    E.mark('melons'); E.scene('bank', { tr: 'whip' }); E.sfx('whoosh', { gain: 0.5 });
    [540, 770, 1250].forEach((x, i) => E.prop('melon', x, GY + 6 + i * 5, { size: 0.72 }));
    cast(250, 1010, { bdir: 1 }); skin(twig, 'stripes', 0); ball(true, 0); shut(); twig.layer(50);
    E.cam.cut({ x: 900, y: 590, zoom: 1.2 }); E.music('seek');
    const knock = (x, snd, p, hit) => { boulder.arms([12, 82], 0.12); E.wait(0.18); for (const k of [0, 1]) E.at(k * 0.24, () => { boulder.tw({ armR: 64 }, 0.06, 'snap'); E.at(0.08, () => boulder.tw({ armR: 82 }, 0.1)); E.sfx(snd, { pitch: p + k * 0.06, gain: 0.7, at: x }); E.fx('impact', [x - 10, GY - 196], { s: 0.3 }); if (hit) hit(); }); E.wait(0.6); };
    boulder.face('chill'); boulder.look(1, 0.4); E.wait(0.4); knock(540, 'thud', 1.5); boulder.nod(); boulder.face('happy'); boulder.voice('ooh', { gain: 0.5 }); E.wait(0.7); boulder.arms('down'); // knock knock: a good ripe one
    boulder.walkTo(480, 1.0).w(); knock(770, 'thud', 1.8); boulder.nod(); E.wait(0.6); boulder.arms('down'); E.at(0.2, () => peek(-1, -0.3)); E.at(0.85, () => shut()); boulder.walkTo(720, 1.0).w();
    E.music(null); const bop = () => { twig.squash(0.16, 0.25); twig.face('ouch', 0.04, 'big'); E.at(0.14, () => shut()); };
    knock(1010, 'honk', 1.3, bop); boulder.face('oh'); boulder.emote('?', 0.9); tot.look(0.5, 1); tot.face('oh'); E.wait(1.0); boulder.tw({ lean: 0.08 }, 0.3); boulder.look(1, 0.5); E.wait(0.5); E.mark('honk'); // this one goes HONK
    knock(1010, 'honk', 1.6, bop); knock(1010, 'honk', 1.9, bop); twig.face('strain', 0.1); twig.jitter(3, 0.9); twig.fx('stars', { anchor: 'head', dur: 0.9, n: 3 }); E.wait(0.3);
    boulder.tw({ lean: 0 }, 0.2); boulder.arms('down'); boulder.face('sad', 0.3); boulder.shakeHead(2); boulder.voice('hmm'); E.wait(1.0); // not ripe
    E.music('seek'); boulder.layer(-400); boulder.face('chill'); boulder.walkTo(2400, 3.6); E.wait(1.6); twig.face('dizzy', 0.2); twig.osc('rot', 5, 1.5, 0.9); twig.voice('ow', { gain: 0.6 }); E.wait(1.0);

    // ---- again: a tree ----
    E.mark('tree'); E.scene('bank', { tr: 'whip' }); E.sfx('whoosh', { gain: 0.5 });
    E.prop('trunk', 700, GY + 30, { layer: -600 });
    cast(2300, 700); skin(twig, 'bark', 0); twig.set({ y: GY - 14 }); twig.arms([168, 168], 0.01); shut(); twig.layer(50);
    E.cam.cut({ x: 940, y: 560, zoom: 1.25 }); E.music('seek');
    boulder.walkTo(1040, 2.4); E.at(1.0, () => peek(1, 0)); E.at(2.0, () => shut()); E.wait(2.5);
    boulder.look(-1, 0); E.wait(0.4); boulder.look(1, 0); boulder.voice('phew'); boulder.fx('sweat', { anchor: 'head' }); E.wait(0.7);
    const press = (p) => { boulder.tw({ armR: 68 }, 0.06, 'snap'); E.at(0.09, () => boulder.tw({ armR: 76 }, 0.1)); twig.tw({ sx: 0.78, sy: 1.08 }, 0.06, 'out'); E.at(0.09, () => twig.tw({ sx: 1, sy: 1 }, 0.2, 'elastic')); E.sfx('squeak', { pitch: p, at: twig }); twig.face('ouch', 0.04, 'big'); E.at(0.2, () => shut()); };
    boulder.tw({ armR: 76, lean: 0.06 }, 0.3, 'out'); boulder.face('zen', 0.3); E.wait(0.3); press(1.0); E.mark('lean'); E.wait(0.9); // a little rest against the tree... squeak?
    boulder.face('oh', 0.15); boulder.tw({ armR: 110 }, 0.2); boulder.tw({ lx: -0.8, ly: 0.2 }, 0.1); boulder.emote('?', 0.8); E.wait(0.9); boulder.look(twig); boulder.tw({ armR: 76 }, 0.2); E.wait(0.3); press(1.0); E.wait(0.6); press(1.19); E.wait(0.6); boulder.face('joy', 0.2); E.wait(0.5); // a squeaky tree!
    [[0, 1.0], [0.3, 0.75], [0.45, 0.75], [0.6, 0.84], [0.9, 0.75]].forEach(([dt, p]) => E.at(dt, () => press(p))); E.wait(1.5); E.sfx('tweet', { pitch: 1.42 }); tot.hop(2, 30, 0.3); E.at(0.3, () => E.sfx('tweet', { pitch: 1.5 })); E.wait(0.9); // he plays a tune on it, and Tot finishes it
    boulder.laugh(1.0, { face: 'joy' }); st.wobble(5, 1); E.wait(1.1); boulder.arms('down'); boulder.tw({ lean: 0 }, 0.2); twig.face('dizzy', 0.2); E.sfx('slideDown', { gain: 0.4 }); twig.tw({ y: GY + 16 }, 0.7, 'in'); E.wait(0.9);

    // ---- again: a flower ----
    E.mark('flowers'); E.scene('bank', { tr: 'whip' }); E.sfx('whoosh', { gain: 0.5 });
    const bl = [[570, 170], [780, 205], [1175, 180]].map(([x, h], i) => E.prop('bloom', x, GY + 4, { h, layer: i === 2 ? 30 : -30 }));
    E.prop('hedge', 900, GY + 72, { layer: 60 });
    cast(1560, 990); skin(twig, 'pink', 0); shut(); twig.arms([2, 2], 0.01); twig.set({ y: GY + 4 }); twig.layer(10);
    const cup = E.prop('cup', 0, 0); boulder.hold(cup, 'R', { arm: 60 });
    E.cam.cut({ x: 1020, y: 560, zoom: 1.2 }); E.music('stroll');
    const pour = (x, y, hit) => { boulder.tw({ armR: 112 }, 0.3, 'io'); cup.tw({ spin: 70 }, 0.3, 'io'); E.wait(0.35); E.sfx('splash', { gain: 0.6, pitch: 1.3 }); E.fx('splash', [x, y], { s: 0.9 }); for (let i = 0; i < 4; i++) E.at(i * 0.1, () => E.fx('tears', [x - 20 + i * 14, y - 20], { dur: 0.5 })); if (hit) hit(); E.wait(0.6); cup.tw({ spin: 0 }, 0.25); boulder.tw({ armR: 60 }, 0.3, 'io'); E.wait(0.3); };
    boulder.face('happy'); boulder.voice('hum', { gain: 0.5 }); E.wait(0.5);
    pour(1175, 560, () => { bl[2].tw({ sy: 1.2 }, 0.7, 'elastic'); E.sfx('slideUp', { gain: 0.4 }); E.fx('sparkle', [1175, 520], { n: 5, r: 120 }); }); boulder.nod(); E.wait(0.5); // Boulder waters the flowers. Water: it grows
    boulder.walkTo(1335, 1.0); E.at(0.15, () => peek(1, -0.3)); E.at(0.8, () => shut()); E.wait(1.1);
    pour(990, 620, () => { twig.squash(0.2, 0.4); twig.face('shock', 0.05, 'big'); E.at(0.3, () => twig.face('asleep', 0.1, 'lin', { sm: 0, mo: 0, mw: 0.4, bl: 1 })); }); E.mark('watered'); // the next flower gets a drink too
    boulder.look(twig); boulder.face('chill'); E.wait(0.8); boulder.emote('?', 0.8); E.wait(0.9); // ...why does this one not grow?
    pour(990, 620, () => { twig.squash(0.2, 0.4); twig.face('strain', 0.1); }); peek(1, -0.4); twig.face('gulp', 0.1); E.wait(0.5); twig.face('asleep', 0.1, 'lin', { sm: -0.5, mo: 0, mw: 0.5, bl: 1 });
    twig.tw({ sy: 1.3, sx: 0.86 }, 1.0, 'io'); twig.jitter(2, 1.0); E.sfx('slideUp', { gain: 0.5 }); E.sfx('stretch', { gain: 0.4 }); E.wait(1.1); E.fx('sparkle', [990, 520], { n: 5, r: 120 }); boulder.face('joy', 0.2); boulder.nod(); E.wait(0.8); // so Twig grows. On tiptoe
    boulder.face('happy'); boulder.walkTo(280, 3.4); boulder.voice('hum', { gain: 0.5 }); E.wait(2.0);
    twig.tw({ sy: 1, sx: 1 }, 0.3, 'elastic'); twig.face('deadpan', 0.1, 'lin', { mw: 0.4 }); E.wait(0.4); twig.face('whistle', 0.05, 'lin', { lx: 0, ly: 0 }); twig.squash(-0.12, 0.3); E.sfx('pfft'); { const m = twig.anchor('mouth'); E.fx('splash', [m[0] + 70, m[1]], { s: 0.6 }); for (let i = 0; i < 4; i++) E.fx('tears', [m[0] + 30 + i * 26, m[1] - 10], { dur: 0.5 }); } E.wait(0.6); twig.face('deadpan'); toCam(twig, 0.9); // pffft

    // =============== ACT 3: the perfect hiding place ===============
    E.mark('act3'); E.scene('bank', { tr: 'whip' }); E.sfx('whoosh', { gain: 0.5 }); E.prop('bush', 120, 905); E.prop('stalk', 1000, GY + 8); const leaf3 = E.prop('leaf', 520, GY + 30, { size: 0.8 });
    cast(1500, 720); E.cam.wide(); E.music('scheme'); cover(boulder); boulder.face('zen', 0);
    { const d = count(4, 0.62); twig.face('think'); twig.arms('think'); twig.turn('left'); E.wait(0.5); twig.shakeHead(2); E.wait(0.7); twig.turn('right'); twig.emote('idea', 0.8); twig.face('scheme'); twig.arms('down'); E.wait(0.8); // a bush? Done that. Something better...
      E.cam.to({ x: 760, y: 640, zoom: 1.5 }, 0.4); strain(0.8); twig.tw({ ghost: 1 }, 0.15); E.sfx('magic'); twig.fx('sparkle', { n: 8, r: 150 }); twig.fx('poof', { s: 0.8 }); twig.face('smug', 0.1); E.mark('ghost'); E.wait(d - 2.8 > 0 ? d - 2.8 : 0); }
    E.wait(0.5); twig.sfx('blink'); E.wait(0.5); shut(); E.sfx('pop', { pitch: 1.8, gain: 0.4 }); E.wait(0.5); // eyes shut: nothing there at all
    E.cam.wide(0.5); uncount(); boulder.arms('down'); boulder.face('happy'); E.music('seek'); E.wait(0.5);
    boulder.walkTo(1260, 1.2).w(); boulder.tw({ lean: 0.1 }, 0.2); boulder.look(-1, 0.4); E.wait(0.7); boulder.tw({ lean: 0 }, 0.2); boulder.face('sad', 0.3); boulder.voice('hmm'); E.wait(0.6); // behind the flower? Still no
    // Tot looks from the air, gets tired, and sits down on... nothing
    unpile(tot); tot.set({ gait: 1 }); tot.layer(300); tot.arcTo(1000, 330, 100, 0.9, { land: false }); E.sfx('tweet', { gain: 0.6 }); E.wait(0.9); tot.look(-1, 0.5); tot.arcTo(460, 400, 60, 1.1, { land: false }); E.wait(1.1); tot.turn('right'); tot.look(1, 0.6); E.wait(0.4);
    { const a = twig.anchor('top', E.t + 0.8); tot.arcTo(a[0], a[1], 90, 0.8, { land: false }); } E.wait(0.8); tot.set({ gait: 0 }); tot.attach(twig, 'top', { scale: false }); tot.layer(3); tot.squash(0.25, 0.3); twig.squash(0.12, 0.3); E.sfx('squeak'); tot.voice('phew', { gain: 0.6 }); E.mark('floating');
    E.cam.to({ x: 830, y: 560, zoom: 1.4 }, 0.5); twig.face('oh', 0.1); twig.look(0, -1); E.wait(0.8); tot.face('happy'); E.wait(0.4); tot.look(0.2, 1); tot.face('oh'); E.wait(0.25); shut(); E.wait(0.5); tot.emote('?', 0.8); // two eyes look up at her. She looks down: nothing
    E.wait(0.5); tot.hop(2, 30, 0.22); E.sfx('pat', { pitch: 1.5, dt: 0.22 }); E.sfx('pat', { pitch: 1.5, dt: 0.44 }); twig.squash(0.1, 0.5); E.wait(0.7); tot.face('deadpan'); toCam(tot, 0.8); tot.face('whistle'); // tap, tap. Solid air. Fine
    E.cam.wide(0.5); boulder.look(tot); boulder.face('oh'); boulder.emote('?', 0.9); E.wait(1.0); boulder.arms('shrug'); boulder.voice('hmm'); E.wait(0.6); boulder.arms('down'); // birds do that
    tot.detach(); tot.set({ gait: 1 }); tot.turn('right'); st.add(tot, { dur: 0.9, h: 160 }); E.wait(0.9); tot.set({ gait: 0 }); tot.turn('left'); tot.face('happy');
    boulder.face('oh'); boulder.voice('hey', { gain: 0.8 }); boulder.arms([-150, -150], 0.2); E.sfx('voice:boulder:hey', { dt: 0.7, gain: 0.25 }); E.wait(1.2); boulder.arms('shrug'); boulder.face('sad'); toCam(boulder, 0.9); boulder.arms('down'); // Twiiig? ...we give up
    // so they have a snack without him
    E.mark('snack'); E.music('stroll'); boulder.layer(0); boulder.walkTo(1500, 1.5).w(); boulder.turn('left'); boulder.squash(0.2, 0.4); E.sfx('thud', { gain: 0.5 }); boulder.face('happy');
    const plate = E.prop('melonhalf', 1210, GY + 30, { hide: true }); plate.pop(0.8, 0.25);
    const sl = [0, 1, 2].map((i) => { const s = E.prop('slice', 0, 0, { hide: true }); s.attach(plate, 'top', { dx: -62 + i * 62, dy: 16, scale: false }); s.layer(3); E.at(0.15 + i * 0.1, () => s.pop(0.72, 0.2)); return s; });
    const eatSlice = (i) => { const s = sl[i], m = boulder.anchor('mouth'); s.detach(); s.layer(1300); s.arcTo(m[0] - 50, m[1] + 40, 120, 0.4, { land: false, spin: -360 }); boulder.tw({ armR: 104 }, 0.25); E.at(0.4, () => { boulder.eat(s); boulder.arms('down', 0.4, 'io'); }); E.at(0.9, () => { E.sfx('munch'); boulder.bounce(5, 5, 0.7); }); };
    E.wait(0.8); eatSlice(2); E.wait(1.2); tot.face('yum'); tot.hop(1, 20, 0.2); E.sfx('chomp', { pitch: 2, gain: 0.4 }); E.wait(0.7); boulder.face('zen', 0.4, 'io'); boulder.voice('hum', { gain: 0.5 }); E.wait(0.6);
    E.mark('lonely'); E.cam.to({ x: 930, y: 600, zoom: 1.25 }, 0.8); twig.turn('right'); twig.face('smug', 0.2); twig.look(1, 0); E.sfx('pop', { pitch: 1.6, gain: 0.4 }); E.wait(0.8); twig.voice('snicker', { dur: 0.6, gain: 0.6 }); twig.bounce(4, 7, 0.6); E.wait(1.0); // two eyes open. I win!
    twig.face('oh', 0.2); twig.look(1, 0.1); E.wait(0.5); eatSlice(1); E.wait(0.5); twig.face('plead', 0.3, 'io', { ly: 0.1 }); E.sfx('rumble', { dur: 0.6, gain: 0.3 }); twig.jitter(2, 0.6); E.wait(1.0); // ...they are having melon. Without me
    E.music('sad'); twig.face('sad', 0.4); E.wait(1.5); twig.sfx('blink'); E.wait(0.6);
    // hint 1: ahem
    E.mark('hints'); E.music(null); const ahem = (p) => { twig.voice('hmm', { pitch: p, dur: 0.2, gain: 0.9 }); E.fx('dust', [twig.v('x') + 70, GY - 130], { s: 0.4 }); twig.squash(0.1, 0.2); };
    twig.face('determined'); ahem(1.5); E.wait(0.35); ahem(1.3); E.wait(0.5); boulder.face('chill', 0.2); boulder.look(-1, 0); tot.look(-1, 0); tot.face('oh'); E.wait(0.7); boulder.look(1, 0); E.wait(0.5); boulder.tw({ lx: 0, ly: -1 }, 0.12); tot.look(0, 1); E.wait(0.5); tot.face('happy'); boulder.face('zen', 0.4, 'io'); E.wait(0.5); twig.face('deadpan'); E.wait(0.6); // ahem. AHEM. ...nothing
    // hint 2: a leaf waves, all by itself
    E.cam.to({ x: 1000, y: 580, zoom: 1.15 }, 0.6); twig.turn('left'); puffs(720, 620, 2, 0.6); twig.walkTo(620, 0.6, { sfx: false }).w(0.1); twig.hold(leaf3, 'R', { arm: 160, dy: -50 }); E.sfx('pop', { pitch: 1.3 }); twig.turn('right'); twig.face('happy'); E.wait(0.3);
    twig.osc('armR', 26, 2.6, 2.4); for (let i = 0; i < 5; i++) E.sfx('swish', { dt: i * 0.4, gain: 0.5 }); twig.hop(4, 40, 0.3); E.mark('leafwave'); E.wait(0.9);
    boulder.face('chill', 0.2); boulder.look(-1, 0.1); tot.look(-1, 0.2); tot.face('joy'); tot.emote('!', 0.6); E.wait(0.7); // ooh, a leaf!
    unpile(tot); tot.set({ gait: 1 }); tot.layer(300); { const a = leaf3.anchor('center', E.t + 0.9); tot.arcTo(a[0], a[1] + 10, 120, 0.9, { land: false }); } E.wait(0.9); leaf3.detach(); leaf3.attach(tot, 'top', { dy: 34, scale: false }); leaf3.layer(4); E.sfx('pop'); twig.face('oh'); twig.look(0.4, -1); twig.arms('down');
    tot.turn('right'); st.add(tot, { dur: 1.0, h: 140 }); E.wait(1.0); tot.set({ gait: 0 }); tot.turn('left'); tot.face('sleepy', 0.3); E.wait(0.5); tot.face('asleep', 0.4); tot.fx('zzz', { anchor: 'head', dur: 14 }); boulder.face('zen', 0.4, 'io'); // a sunshade. Just the thing for a nap
    twig.face('deadpan'); E.wait(0.4); toCam(twig, 0.9);
    // hint 3: a tap on the shoulder
    twig.face('aim'); twig.look(1, -0.2); E.wait(0.3); for (const k of [0, 1]) { const p = [1640, GY - 300]; tg.shoot(p, 0.12, { sfx: false }); E.sfx('zip', { gain: 0.5 }); E.wait(0.12); E.sfx('pat', { pitch: 1.4 + k * 0.2 }); boulder.squash(0.05, 0.2); tg.retract(0.12); E.wait(0.22); } E.mark('tap');
    boulder.face('chill', 0.1); boulder.turn('right'); boulder.look(1, 0); boulder.emote('?', 0.8); E.wait(1.0); boulder.turn('left'); // (he looks the wrong way)
    boulder.face('zen', 0.4, 'io'); E.wait(0.6); twig.face('deadpan'); E.wait(0.5);
    // hint 4: colours. Brighter. BRIGHTER
    E.mark('colours'); E.music('polka'); twig.walkTo(790, 0.7, { sfx: false }); E.wait(0.6); twig.tw({ ghost: 0 }, 0.25); E.sfx('magic', { gain: 0.5 }); twig.face('happy'); E.wait(0.5);
    const hey = (n = 3) => { twig.arms('up', 0.1); twig.face('happy', 0.1, 'lin', { mo: 0.9 }); twig.hop(n, 70, 0.26); twig.osc('armL', 20, 5, n * 0.26); twig.osc('armR', 20, 5, n * 0.26, { ph: 2 }); twig.voice('hey'); E.wait(n * 0.26 + 0.15); twig.arms('down'); };
    hey(3); twig.face('oh'); twig.look(1, 0); E.wait(0.5); boulder.voice('hum', { gain: 0.4 }); E.wait(0.4); // here I am! (Boulder is chewing with his eyes shut)
    strain(0.5); skin(twig, 'pink', 0.08); E.sfx('pop'); twig.squash(-0.2, 0.3); hey(2); E.wait(0.2);
    strain(0.5); skin(twig, 'neon', 0.08); E.sfx('ding'); twig.squash(-0.25, 0.3); twig.fx('glow', { col: '#fff27a', r: 280, dur: 0.9 }); hey(2); E.wait(0.2);
    E.cam.wide(0.4); twig.arms([-70, -70], 0.1); twig.face('strain', 0.1); E.mark('sign');
    { const cols = ['pink', 'neon', 'blue', 'neon', 'red', 'neon'], N = 16; for (let i = 0; i < N; i++) E.at(i * 0.16, () => { skin(twig, cols[i % 6], 0.04); E.sfx('beep', { pitch: i % 2 ? 1.5 : 1, gain: 0.45 }); twig.imp_({ k: 'hop', amp: 26, dur: 0.15 }); if (i % 2) twig.fx('glow', { col: '#fff27a', r: 300, dur: 0.16 }); if (i % 4 === 1) twig.fx('rays', { dur: 0.3 }); });
      E.at(0.5, () => { boulder.face('asleep', 0.6, 'io'); boulder.fx('zzz', { anchor: 'head', dur: 8 }); boulder.voice('snore', { gain: 0.6 }); }); E.wait(N * 0.16 + 0.1); } // he flashes like a sign. Boulder has dozed off
    E.music(null); skin(twig, 'green', 0.3); twig.arms('down'); twig.face('dizzy'); twig.voice('phew'); twig.osc('rot', 5, 1.5, 0.8); E.wait(1.1);
    twig.face('sad', 0.4); twig.look(1, 0); boulder.voice('snore', { gain: 0.5 }); E.wait(1.0);
    E.music('sad'); E.cam.to({ x: 860, y: 640, zoom: 1.35 }, 2.4); ball(true, 0.5); twig.voice('sigh'); E.wait(1.0); skin(twig, 'stone', 1.6); twig.tw({ ly: 0.6 }, 0.6); E.wait(1.8); twig.face('asleep', 0.6, 'io', { sm: -0.6, mo: 0 }); E.mark('greyrock'); E.wait(1.3); // nobody is looking. He sits down, and all his colour runs out
    // found, by accident
    E.mark('found'); E.cam.wide(0.8); E.music(null); boulder.face('sleepy', 0.5, 'io'); boulder.voice('yawn', { gain: 0.7 }); boulder.arms([150, 150], 0.5, 'io'); E.wait(1.0); boulder.arms('down', 0.4, 'io'); boulder.face('chill', 0.3); E.wait(0.5);
    const last = sl[0]; boulder.look(-1, 0.6); E.wait(0.4); last.detach(); boulder.hold(last, 'R', { arm: 80 }); E.sfx('pop'); boulder.face('happy', 0.2, 'big', { mo: 1.0 }); boulder.tw({ armR: 116 }, 0.4, 'io'); E.wait(0.6); // the last slice
    twig.voice('whimper', { gain: 0.7 }); twig.squash(0.07, 0.6); E.wait(0.35); boulder.face('chill', 0.15); boulder.look(twig); boulder.tw({ armR: 80 }, 0.3); E.wait(0.8); boulder.emote('?', 0.8); E.wait(0.9); // was that rock always there?
    twig.voice('sigh', { gain: 0.7 }); twig.squash(0.07, 0.6); E.wait(0.5); boulder.face('sad', 0.4, 'io'); boulder.voice('aww'); E.wait(0.9); E.music('love', { vol: 0.6 }); // it sounds like a sad rock
    boulder.walkTo(1105, 1.9).w(0.2); boulder.tw({ armR: 92 }, 0.3, 'io'); boulder.face('smile'); E.wait(0.8); boulder.nod(); E.wait(0.7); // here, rock. You have it
    last.detach(); last.attach(twig, 'top', { dy: 10, scale: false }); last.layer(3); E.sfx('pat'); twig.squash(0.08, 0.3); boulder.arms([12, 70], 0.2); E.wait(0.4); for (const k of [0, 1]) E.at(k * 0.3, () => { twig.squash(0.1, 0.25); E.sfx('pat', { pitch: 1.2 }); }); E.wait(0.9); boulder.arms('down'); E.mark('gift'); // pat, pat
    boulder.turn('right'); boulder.walkTo(1400, 1.6); E.cam.to({ x: 800, y: 620, zoom: 1.6 }, 0.6); E.wait(0.5);
    twig.set({ split: 1 }); twig.face('sus', 0.3, 'io', { ly: -1, lx: 0.2 }); E.sfx('blink'); E.wait(0.8); twig.tw({ split: 0 }, 0.1); twig.face('oh', 0.15); twig.look(0.1, -1); E.wait(0.5); E.sfx('inflate', { gain: 0.3, pitch: 1.7 }); twig.squash(-0.08, 0.4); E.wait(0.5); twig.face('yum', 0.2); E.wait(0.5); // one eye opens. Sniff
    tg.shoot(last, 0.09, { sfx: false }); E.sfx('zip'); E.wait(0.09); tg.retract(0.09); twig.eat(last); E.wait(0.6); E.sfx('munch'); twig.bounce(6, 5, 0.6); E.music(null);
    skin(twig, 'green', 0.6); E.sfx('magic', { gain: 0.6 }); twig.fx('sparkle', { n: 10, r: 170 }); E.wait(0.7); ball(false, 0.25); twig.face('joy', 0.15, 'big'); twig.squash(-0.25, 0.4); E.sfx('pop'); E.wait(0.4); // and the colour comes flooding back
    E.cam.wide(0.4); boulder.turn('left'); boulder.face('chill'); boulder.look(twig); E.wait(0.5); boulder.sfx('blink'); E.wait(0.45); boulder.sfx('blink'); E.wait(0.45); boulder.face('deadpan'); toCam(boulder, 0.9); // the rock ate it. The rock is green. The rock is...
    boulder.take('shock'); E.cam.shake(16, 0.3); E.wait(0.8); boulder.face('joy'); boulder.arms([12, 92], 0.15, 'big'); E.sfx('tada'); boulder.voice('yay'); boulder.bounce(14, 4, 0.9); E.cam.shake(8, 0.8); E.music('heroic'); E.mark('foundyou'); E.wait(1.0); // FOUND YOU!
    twig.cheer(1.0); tot.face('joy', 0.1); tot.hop(3, 30, 0.2); E.sfx('tweet', { pitch: 1.3 }); E.wait(1.1); boulder.arms('down');
    twig.layer(500); { const p = boulder.anchor('center', E.t + 0.65); twig.jumpTo(p[0], p[1] + 140, 240, 0.5); } E.wait(0.66); twig.attach(boulder, 'center', { dy: 140, scale: false, rot: false }); twig.layer(3); twig.arms('hug'); twig.face('love'); boulder.squash(0.1, 0.4); boulder.arms([-24, -24], 0.2); boulder.face('zen', 0.2, 'io', { sm: 1, bl: 0.8 }); E.fx('hearts', boulder, { anchor: 'head' }); E.sfx('sparkle'); E.music('love'); E.wait(2.0); // being found is the best bit

    // =============== ACT 4: one more game. Everybody hides ===============
    E.mark('act4'); twig.detach(); twig.layer(0); twig.jumpTo(880, GY, 200, 0.5); boulder.arms('down'); boulder.face('happy'); E.wait(0.8); twig.turn('right'); twig.face('happy'); twig.arms('down');
    E.music('scheme'); twig.emote('idea', 0.9); twig.face('scheme'); E.wait(0.2); boulder.emote('idea', 0.9); boulder.face('grin'); E.wait(0.2); tot.emote('idea', 0.9); tot.face('grin'); E.wait(1.0); // my turn to hide! No, mine! No, mine!
    E.music('sneak'); twig.zipTo(210, 884); E.wait(0.45); twig.turn('right'); twig.layer(100); skin(twig, 'leaf', 0.12); ball(true); shut(); E.fx('debris', [210, 780], { col: '#2f9a4f', n: 8 }); E.sfx('swish');
    leaf3.detach(); leaf3.layer(0); leaf3.arcTo(1700, GY + 30, 60, 0.6, { spin: 180, sfx: false, dust: false }); unpile(tot); tot.set({ gait: 1 }); tot.layer(-20); tot.arcTo(1010, GY + 2, 240, 1.0, { land: false }); E.wait(1.0); tot.set({ gait: 0 }); tot.turn('left'); tot.squash(0.2, 0.3); tot.face('asleep', 0.1); // Tot: behind the flower, of course
    boulder.look(-1, 0); boulder.face('oh'); E.wait(0.4); boulder.look(1, 0); E.wait(0.4); boulder.face('grin'); boulder.exit('right', 'run'); E.wait(1.3); E.music(null); E.sfx('splash', { at: 1900, gain: 0.9 }); E.cam.shake(10, 0.3); E.fx('splash', [1900, 770], { s: 2.4 }); E.wait(0.9); // and Boulder... splash?
    E.mark('quiet'); E.sfx('wind', { dur: 6, gain: 0.25 });
    const hidden = (x0, x1, dur) => { const h = E.prop('bhead', x0, 762, { size: 0.72, layer: -700 }), t1 = E.prop('tuft', 0, 0), f1 = E.prop('flower', 0, 0, { color: '#ffd23f' }); t1.attach(h, 'top', {}); t1.layer(3); f1.attach(t1, 'top', {}); f1.layer(3); h.tw({ x: x1 }, dur, 'out'); h.osc('y', 3, 0.5, 30); return h; };
    const hblink = (h) => { h.tw({ shut: 1 }, 0.06); E.at(0.14, () => h.tw({ shut: 0 }, 0.08)); E.sfx('blink', { pitch: 0.6 }); };
    let head = hidden(2150, 1480, 3.6); E.sfx('bubble', { gain: 0.4, dt: 0.6 }); E.sfx('bubble', { gain: 0.4, dt: 1.8 }); E.wait(1.6); // a little island comes floating down the river. With eyes
    peek(1, -0.2); twig.sfx('blink'); E.wait(0.9); shut(); tot.face('oh', 0.1); tot.tw({ x: 1040 }, 0.2); tot.look(1, -0.3); E.sfx('blink', { pitch: 1.6 }); E.wait(0.8); tot.tw({ x: 1010 }, 0.2); tot.face('asleep', 0.1); E.wait(0.5); hblink(head); head.tw({ lx: -1 }, 0.3); E.wait(0.9); head.tw({ lx: 1 }, 0.3); E.wait(0.5); hblink(head); head.tw({ lx: 0 }, 0.3);
    const bf = E.prop('butterfly', -80, 430, { color: '#ffb52e' }); bf.layer(4000); bf.moveTo(2050, 380, 5.0, 'lin'); bf.osc('y', 34, 0.8, 5.0); E.wait(0.8); peek(-1, -0.6); E.wait(0.7); twig.tw({ lx: 0, ly: -0.8 }, 0.5); E.wait(0.6); twig.tw({ lx: 1, ly: -0.6 }, 0.6); tot.face('oh', 0.1); tot.look(-0.3, -1); E.wait(0.7); tot.look(1, -1); head.tw({ lx: -0.6 }, 0.3); E.wait(0.7); head.tw({ lx: 1 }, 0.8); E.wait(0.8); shut(); tot.face('asleep', 0.1); hblink(head); head.tw({ lx: 0 }, 0.2); // six eyes watch a butterfly go by. Nobody comes
    E.sfx('tick', { pitch: 1.6, gain: 0.4 }); E.sfx('tick', { pitch: 1.6, gain: 0.4, dt: 0.5 }); E.wait(1.2);

    // =============== SUNSET: still hiding ===============
    E.mark('sunset'); E.scene('bank', { time: 'sunset', tr: 'fade' }); E.prop('bush', 120, 905); const stalk = E.prop('stalk', 1000, GY + 8);
    cast(2500, 210, { pile: ['lilypad'] }); unpile(tot); tot.at(1010, GY + 2); tot.layer(-20); tot.face('asleep', 0); twig.set({ y: 884 }); twig.layer(100); skin(twig, 'leaf', 0); ball(true, 0); shut(); head = hidden(1480, 1380, 20);
    E.music('chill', { vol: 0.5 }); E.cam.cut({ x: 960, y: 540, zoom: 1.06 }); E.cam.to({ zoom: 1 }, 4); for (let i = 0; i < 6; i++) E.sfx('tick', { pitch: 1.7, gain: 0.3, dt: 0.3 + i * 0.55 });
    E.wait(1.4); tot.face('sleepy', 0.2); tot.voice('yawn', { gain: 0.5 }); E.wait(0.9); peek(1, 0); twig.sfx('blink'); E.wait(0.7); hblink(head); E.wait(0.7); // it is getting late. Is anybody actually looking?
    E.music(null); twig.emote('?', 0.9); twig.face('oh'); E.at(0.15, () => { tot.emote('?', 0.9); tot.face('oh'); }); E.at(0.3, () => { head.fx('emote', { anchor: 'top', sym: '?', dur: 0.9 }); head.tw({ y: 748 }, 0.3, 'back'); E.sfx('bubble'); }); E.wait(1.2);
    ball(false); skin(twig, 'green', 0.2); twig.layer(0); twig.jumpTo(450, GY, 200, 0.5); tot.layer(20); tot.jumpTo(1090, GY + 20, 80, 0.35); tot.turn('left'); E.wait(0.9); twig.look(1, 0); tot.look(-1, 0); E.mark('who'); E.wait(0.5); // hang on. Who is seeking?
    twig.arms('point'); twig.face('sus'); E.sfx('pizz', { midi: 64 }); E.wait(0.45); tot.turn('right'); tot.look(1, -0.4); tot.hop(1, 30, 0.2); E.sfx('pizz', { midi: 67 }); E.wait(0.45); head.tw({ lx: -1 }, 0.15); hblink(head); E.sfx('pizz', { midi: 60 }); E.wait(0.7); // you? You? ...you?
    twig.arms('down'); twig.face('deadpan'); toCam(twig, 0.8); twig.laugh(1.3); tot.turn('left'); tot.laugh(1.3); head.bounce(8, 6, 1.3); E.sfx('voice:boulder:laugh', { dur: 1.2, gain: 0.8, at: 1400 }); E.sfx('bubble', { dt: 0.3 }); E.music('stroll'); E.wait(1.5);
    head.tw({ x: 2300 }, 1.3, 'in'); E.sfx('splash', { dt: 1.0, at: 1900, gain: 0.7 }); E.wait(1.5); boulder.set({ x: 2320 }); boulder.face('happy'); boulder.walkTo(1500, 2.4); for (let i = 0; i < 5; i++) E.at(0.3 + i * 0.45, () => { E.fx('tears', boulder, { anchor: 'center', dur: 0.5 }); E.sfx('drip', { gain: 0.5, pitch: 1 + i * 0.1 }); }); twig.turn('right'); twig.face('happy'); twig.look(1, -0.2); E.wait(2.5); boulder.shake(10, 0.5); E.fx('splash', boulder, { anchor: 'center', s: 1.5 }); E.sfx('chatter', { dur: 0.4, gain: 0.4 }); E.wait(0.7); // out he comes, with a lily pad for a hat
    // the best hiding place of all
    E.mark('pileup'); tot.emote('idea', 0.8); tot.face('joy'); E.wait(0.5); tot.set({ gait: 1 }); tot.layer(300); { const a = stalk.anchor('top'); tot.arcTo(a[0], a[1] - 20, 200, 0.8, { land: false }); } E.wait(0.8); tot.osc('y', 8, 2, 1.2); stalk.osc('rot', 4, 3, 0.6); tot.hop(2, 20, 0.2); E.sfx('tweet', { pitch: 1.3 }); twig.look(1, -0.5); boulder.look(tot); E.wait(0.9); twig.nod(); boulder.nod(); E.wait(0.5); // here! All of us!
    E.music('sneak'); tot.arcTo(760, 300, 60, 1.0, { land: false }); tot.turn('right'); boulder.layer(-400); boulder.sneakTo(1010, 2.0); twig.sneakTo(690, 1.6); E.wait(2.1); boulder.turn('left'); boulder.tw({ sx: 0.92, sy: 1.04 }, 0.3, 'back'); E.sfx('inflate', { gain: 0.4 }); boulder.face('zen', 0.2, 'io', { sm: 1 }); E.wait(0.3);
    twig.turn('right'); st.add(twig, { dur: 0.6, h: 260, sfx: 'pop' }); twig.voice('hey', { gain: 0.4, pitch: 1.2 }); E.wait(0.7); twig.arms('down'); twig.face('grin'); boulder.squash(0.1, 0.3); st.add(tot, { dur: 0.6, h: 120 }); E.wait(0.7); tot.set({ gait: 0 }); tot.turn('left'); tot.face('joy');
    E.cam.to({ x: 1010, y: 392, zoom: 1 }, 0.9); E.music(null); E.wait(0.5); shut(); twig.arms([-165, -165], 0.2); tot.face('asleep', 0.1); wings.show(); wings.set({ open: 0 }); E.sfx('ting', { gain: 0.5 }); E.mark('hidden'); E.wait(1.2); // all three of them, behind one thin flower
    boulder.jitter(2, 2.6); boulder.voice('snicker', { gain: 0.6, dur: 0.8 }); st.wobble(4, 2.6); E.wait(0.6); twig.jitter(2, 2); twig.voice('snicker', { gain: 0.6, dur: 0.7 }); E.wait(0.5); tot.voice('snicker', { gain: 0.6, dur: 0.6 }); tot.jitter(2, 1.4); E.wait(1.0); // shh... (giggle)
    twig.arms([-165, 12], 0.15); twig.face('smug', 0.15); toCam(twig, 1.0); twig.arms([-165, -165], 0.15); shut(); E.wait(0.4);
    bf.hide(); const bf2 = E.prop('butterfly', -80, 300, { color: '#ffb52e' }); bf2.layer(4000); { const a = stalk.anchor('top'); bf2.moveTo(a[0], a[1] + 10, 1.6, 'io'); bf2.osc('y', 20, 1.2, 1.6); } E.wait(1.6); E.sfx('ting'); stalk.osc('rot', 3, 3, 0.8); E.wait(0.7); // found: by a butterfly
    wings.hide(); twig.arms('down'); E.music('stroll'); boulder.laugh(1.8, { face: 'joy' }); twig.laugh(1.8); tot.laugh(1.8); st.wobble(7, 1.8); E.cam.shake(6, 1.2); E.wait(1.9);
    E.end(twig);
  },
};
