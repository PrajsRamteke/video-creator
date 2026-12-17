// Flip & Tusk, episode 7: Dance Fever
// The rule: when the gramophone plays, everyone who hears it MUST dance. Music off = scratch + freeze.
module.exports = {
  title: 'Dance Fever',
  description: 'Flip finds a golden gramophone with a funny secret: whoever hears it HAS to dance! With his ear muffs on, he makes grumpy Tusk disco, polka and waltz while he helps himself to the fish... until the muffs fly off and the whole ice floe joins the party.',
  tags: 'flip and tusk, funny cartoon, cartoon for kids, no dialogue cartoon, penguin cartoon, walrus, dance cartoon, dancing animals, gramophone, slapstick, funny animation, kids cartoon, silent cartoon, disco, tiny wiggle tv',
  thumb: { t: 68.9, text: 'DANCE FEVER!', pos: 'top' },
  build(E, T) {
    const GY = T.GY, K = T.K;

    // ---------------- episode props and music ----------------
    E.defProp('muffs', { w: 240, h: 110, shadow: false, stretch: false, draw(c, P) { // pink ear muffs, origin = top of the head
      c.beginPath(); c.moveTo(-94, 64); c.bezierCurveTo(-100, -44, 100, -44, 94, 64); K.paint(c, null, K.INK, 18); K.paint(c, null, '#9b6cff', 9);
      for (const s of [-1, 1]) {
        const pts = []; for (let i = 0; i < 14; i++) { const a = (i / 14) * T.TAU, r = i % 2 ? 31 : 38; pts.push([s * 98 + Math.cos(a) * r, 76 + Math.sin(a) * r]); }
        K.blob(c, (q) => K.smooth(q, pts), '#ff7ab8', { sh: [s * -7, -6] }); K.ell(c, s * 98 - 10, 64, 10, 8, 'rgba(255,255,255,.65)');
      }
    } });
    E.defProp('record', { w: 120, h: 44, shadow: false, stretch: false, draw(c, P) { const col = P.opts.color || '#ffd633';
      K.ell(c, 0, -22, 58, 21, '#2a2233', K.INK, 5); K.ell(c, 0, -22, 42, 15, null, 'rgba(255,255,255,.28)', 3); K.ell(c, 0, -22, 18, 7, col, K.INK, 3); K.ell(c, 0, -22, 3, 1.5, K.INK);
    } });
    E.defProp('lever', { w: 70, h: 90, shadow: false, stretch: false, params: { on: 0 }, draw(c, P) { // on/off switch on the gramophone
      const a = -0.75 + 1.5 * P.on, tx = Math.sin(a) * 60, ty = -10 - Math.cos(a) * 60;
      K.line(c, [[0, -10], [tx, ty]], K.INK, 14); K.line(c, [[0, -10], [tx, ty]], '#5d6170', 7);
      K.rr(c, -24, -18, 48, 22, 7, '#aeb9cc', K.INK, 5);
      K.ell(c, tx, ty, 15, 15, P.on > 0.5 ? '#8be36a' : '#f0483e', K.INK, 5); K.ell(c, tx - 5, ty - 5, 4, 4, 'rgba(255,255,255,.8)');
    } });
    E.defTune('tango', { bpm: 116, ch: 'Dm Dm A7 A7 Gm Dm A7 Dm',
      parts: [{ inst: 'accordion', vol: 0.3, gate: 0.8, pan: 0.15, mel: 'D5:3 E5:1 F5:2 D5:2 | A5:4 R:1 A5:1 G5:1 F5:1 | E5:3 F5:1 G5:2 E5:2 | C#5:6 R:2 | D5:2 G5:2 A#5:2 G5:2 | F5:3 E5:1 D5:2 A4:2 | E5:2 G5:2 C#5:2 E5:2 | D5:6 R:2' },
        { inst: 'violin', vol: 0.16, oct: -12, gate: 0.95, pan: -0.2, mel: 'D5:3 E5:1 F5:2 D5:2 | A5:4 R:1 A5:1 G5:1 F5:1 | E5:3 F5:1 G5:2 E5:2 | C#5:6 R:2 | D5:2 G5:2 A#5:2 G5:2 | F5:3 E5:1 D5:2 A4:2 | E5:2 G5:2 C#5:2 E5:2 | D5:6 R:2' }],
      bass: ['habanera', 'bassp', 0.6], comp: ['offbeat', 'pizz', 0.14, -0.3], drums: 'tick' });

    // ---------------- rhythm helpers ----------------
    const BPM = { disco: 124, polka: 132, love: 100, lullaby: 76, tango: 116 };
    const beatOf = (tune) => 60 / BPM[tune];
    const groove = (tune, n, fn) => { const b = beatOf(tune); for (let i = 0; i < n; i++) E.at(i * b, () => fn(i, b)); return n * b; };   // fn(i, b) on every beat, clock not moved
    const until = (t) => E.wait(Math.max(0, t - E.t));
    const flipDir = (w) => w.turn(w.dir > 0 ? 'left' : 'right');
    const pir = (w, dur, n = 1) => { const h = dur / (2 * n); for (let k = 0; k < 2 * n; k++) E.at(k * h, () => { w.tw({ sx: 0.12 }, h * 0.5, 'in'); E.at(h * 0.5, () => { flipDir(w); w.tw({ sx: 1 }, h * 0.5, 'out'); }); }); E.sfx('swish', { dt: dur * 0.3, gain: 0.5 }); };
    const hopB = (w, amp, b) => w.imp_({ k: 'hop', amp, dur: b * 0.88 });
    // dance vocabularies (one beat each)
    const discoT = (w, i, b) => { const u = i % 2 === 0; w.tw({ armR: u ? 170 : -25, armL: u ? -30 : 70, rot: u ? -6 : 6 }, b * 0.3, 'back'); w.squash(0.07, b * 0.9, 1.1); if (i % 4 === 3) E.at(b * 0.6, () => flipDir(w)); };
    const discoF = (w, i, b) => { const u = i % 2 === 0; w.tw({ armL: u ? 165 : 25, armR: u ? 25 : 165, turn: u ? 0.15 : 0.95, rot: u ? -8 : 8 }, b * 0.28, 'back'); hopB(w, 28, b); };
    const polkaT = (w, i, b) => { const s = i % 2 ? 1 : -1; w.tw({ lean: s * 0.17, rot: s * 4, armL: 38, armR: 38 }, b * 0.3, 'back'); hopB(w, 50, b); E.at(b * 0.85, () => w.squash(0.12, 0.22)); if (i % 2 === 1) E.at(b * 0.45, () => flipDir(w)); };
    const polkaF = (w, i, b) => { const s = i % 2 ? 1 : -1; w.tw({ lean: s * 0.2, rot: s * 6, armL: s > 0 ? 150 : 38, armR: s > 0 ? 38 : 150 }, b * 0.3, 'back'); hopB(w, 46, b); if (i % 2 === 1) E.at(b * 0.45, () => flipDir(w)); };
    const balletB = (w, i, b, o = {}) => { const k = i % 3, bar = Math.floor(i / 3); // 3/4: rise, turn, float
      if (k === 0) { w.tw({ sy: 1.1, sx: 0.94, armL: 165, armR: 165, lean: 0, rot: 0 }, b * 0.5, 'out'); hopB(w, o.h || 14, b); }
      else if (k === 1) { if (bar % 2 === 0) pir(w, b * 1.5, 1); else w.tw({ lean: 0.22, rot: -7, armL: 70, armR: 150, sy: 1.04 }, b * 0.6, 'io'); }
      else w.tw({ armL: 110, armR: 120, sy: 1, sx: 1 }, b * 0.7, 'io'); };
    const kickB = (w, i, b) => { const s = i % 2 ? 1 : -1; w.tw({ rot: s * 15, armL: 95 + s * 35, armR: 95 - s * 35, turn: 0 }, b * 0.25, 'back'); hopB(w, 30, b); };
    const fishB = (w, i, b) => { w.tw({ rot: i % 2 ? 16 : -16 }, b * 0.3, 'back'); hopB(w, 38, b); };
    const gullB = (w, i, b) => { w.tw({ rot: i % 2 ? 20 : -20 }, b * 0.3, 'back'); hopB(w, 34, b); };
    // freeze in the current pose, then drop back to normal
    const dropAll = (list) => { for (const w of list) { w.tw({ armL: 12, armR: 12, rot: 0, lean: 0, sy: 1, sx: 1, turn: 0.55 }, 0.3, 'bounce'); w.squash(0.22, 0.4); } E.sfx('thud', { gain: 0.6 }); };

    let gram, lever;
    const notesOn = (dur) => { for (let k = 0; k < dur - 0.3; k += 1.25) E.at(k, () => gram.fx('notes', { anchor: 'horn', dur: Math.min(1.6, dur - k), n: 4 })); };
    const playG = (tune, dur, o = {}) => { E.music(tune, o); gram.tw({ play: 1 }, 0.12); notesOn(dur); groove(tune, Math.floor(dur / beatOf(tune)), (i, b) => gram.squash(0.05, b * 0.8)); };
    const stopG = () => { E.music(null); E.sfx('scratch', { gain: 0.9 }); gram.tw({ play: 0 }, 0.3); };
    // a record frisbee: call 1.3 s before the switch; returns at the switch
    const recordSwap = (who, col, tune, dur) => {
      const r = E.prop('record', 0, 0, { color: col }); r.attach(who, 'handR'); r.layer(4); r.pop(1, 0.18); who.face('scheme'); who.tw({ armR: 175 }, 0.3, 'antic'); E.sfx('windup', { gain: 0.5 });
      E.wait(0.3); const tp = gram.anchor('base'); r.detach(); r.layer(20); r.arcTo(tp[0] - 17, tp[1] - 82, 330, 1.0, { land: false, spin: 1080 }); who.tw({ armR: 40 }, 0.1, 'snap'); E.sfx('swish'); E.sfx('whistleUp', { gain: 0.3 });
      E.at(0.5, () => who.tw({ armR: 12 }, 0.3)); E.wait(1.0);
      r.hide(); gram.squash(0.15, 0.3); E.sfx('clang', { gain: 0.35 }); E.sfx('scratch', { gain: 0.7 }); E.fx('impact', gram, { anchor: 'top', s: 0.5 });
      playG(tune, dur);
    };

    // =============== COLD OPEN: the crate ===============
    E.scene('floe');
    const f0 = E.add('flip', 1290, undefined, { dir: -1 }); f0.layer(5);
    const crate = E.prop('crate', -260);
    gram = E.prop('gramophone', 860, undefined, { size: 0.85 }); gram.hide();
    lever = E.prop('lever'); lever.attach(gram, 'base', { dx: 128, dy: -108 }); lever.hide();
    const g0 = E.add('gull', 2400, 300, { dir: -1 }); g0.set({ gait: 1 });
    E.cam.cut({ x: 980, y: 640, zoom: 1.3 });
    crate.tw({ x: 860 }, 0.7, 'out'); crate.tw({ rot: 9 }, 0.15, 'out'); E.at(0.5, () => crate.tw({ rot: 0 }, 0.25, 'back'));
    E.sfx('whoosh'); E.sfx('skid', { dt: 0.25 }); for (let i = 0; i < 4; i++) E.at(0.08 + i * 0.13, () => E.fx('dust', [crate.v('x') - 70, GY], { s: 1, dir: -1 }));
    f0.look(-1, 0.3); E.wait(0.45); f0.take('shock', { h: 50 });
    E.wait(0.25); crate.squash(0.18, 0.45); E.sfx('thud'); E.cam.shake(10, 0.3); E.fx('dust', [940, GY], { s: 1.3, dir: 1 });
    E.wait(0.7); f0.face('sus'); f0.look(-1, 0.2); f0.walkTo(1130, 0.5).w(); // 1.9
    E.cam.to({ x: 980, y: 660, zoom: 1.55 }, 0.5); f0.face('determined'); f0.tw({ lean: -0.18 }, 0.2); f0.arms([12, 65]); E.sfx('creak'); crate.jitter(4, 0.5); E.wait(0.5); // 2.4
    crate.hide(); E.fx('debris', [860, 760], { col: ['#b9773f', '#8a5228', '#e0a85a'], n: 12, s: 1.2 }); E.fx('poof', [860, 760], { s: 1.3 }); E.sfx('crash', { gain: 0.6 }); E.cam.shake(14, 0.3);
    gram.show(); lever.show(); gram.squash(-0.25, 0.5); f0.tw({ lean: 0 }, 0.2); f0.arms('down'); f0.take('oh', { h: 40, mark: false });
    E.wait(0.7); // 3.1
    E.cutaway('rays', { color: '#ff9d3a' }, () => { // glory shot
      const g = E.prop('gramophone', 960, 930, { size: 2.1 }); g.osc('y', 10, 0.7, 1.3); E.fx('sparkle', [960, 520], { n: 12, r: 420, dur: 1.3, s: 1.6 }); E.sfx('magic'); E.cam.cut({ zoom: 1 }); E.cam.to({ zoom: 1.12 }, 1.3, 'out'); E.wait(1.3);
    });
    E.cam.cut({ x: 990, y: 660, zoom: 1.55 }); f0.face('star', 0.1, 'big'); f0.sfx('sparkle'); f0.fx('sparkle', { anchor: 'face', n: 5, r: 110 }); E.wait(0.5); // 4.9
    f0.face('grin'); f0.tw({ armR: 28 }, 0.15); E.wait(0.15); f0.osc('armR', 30, 3.6, 0.75); gram.jitter(2, 0.75); for (const k of [0, 0.27, 0.54]) E.sfx('windup', { dt: k, gain: 0.6 }); // wind it up
    E.wait(0.8); f0.tw({ armR: 88 }, 0.12, 'back'); E.wait(0.12); lever.tw({ on: 1 }, 0.08, 'back'); E.sfx('click'); E.wait(0.1); E.sfx('scratch', { gain: 0.6 }); E.wait(0.2); // needle drop
    // --- the music starts ---
    E.mark('coldDisco'); const tD0 = E.t, bD = beatOf('disco');
    playG('disco', 8 * bD); f0.arms('down', 0.1); f0.face('oh', 0.1);
    groove('disco', 8, (i, b) => { if (i < 2) { hopB(f0, 30, b); f0.squash(-0.08, b * 0.8); } else if (i < 6) discoF(f0, i, b); else { hopB(f0, 24, b); f0.tw({ rot: i % 2 ? 8 : -8, turn: 0.55, armL: 150 }, b * 0.3, 'back'); } });
    E.cam.cut({ x: 1130, y: 790, zoom: 2.6 }); // the feet!
    E.at(bD * 0.9, () => { f0.face('shock', 0.1, 'big'); f0.look(0, 1); f0.voice('gasp'); });
    E.at(bD * 2, () => { E.cam.cut({ x: 1050, y: 640, zoom: 1.4 }); f0.face('scared', 0.12); f0.look(0, 0); });
    g0.moveTo(1380, 300, bD * 3, 'out');
    E.at(bD * 3, () => { g0.face('shock', 0.1, 'big'); g0.fx('alert', { anchor: 'head' }); g0.voice('squawk', { gain: 0.6 }); });
    E.at(bD * 4, () => groove('disco', 4, (i, b) => { gullB(g0, i, b); if (i === 1) g0.face('joy'); }));
    E.at(bD * 4, () => { E.cam.cut({ x: 1200, y: 560, zoom: 1.3 }); f0.fx('sweat', { anchor: 'head' }); });
    E.at(bD * 6, () => { E.cam.to({ x: 1060, y: 650, zoom: 1.6 }, 0.25); f0.face('determined', 0.1); f0.tw({ armR: 70, lean: -0.1 }, bD, 'io'); });
    until(tD0 + 8 * bD);
    // SLAM: off!
    f0.tw({ armR: 96, lean: -0.15 }, 0.06, 'snap'); lever.tw({ on: 0 }, 0.06); E.sfx('click'); stopG(); E.cam.cut({ x: 1150, y: 560, zoom: 1.15 }); E.mark('coldStop');
    f0.face('shock', 0.05, 'lin'); g0.face('shock', 0.05); E.sfx('tick', { dt: 0.1 });
    E.wait(0.7); dropAll([f0]); g0.tw({ rot: 0 }, 0.1); g0.fallTo(GY, 0.32, { shake: 8 }); g0.set({ gait: 0 }); E.at(0.35, () => { g0.face('dizzy'); g0.fx('stars', { anchor: 'head', dur: 1.2 }); });
    E.wait(0.6); f0.face('oh'); f0.look(-1, 0.4); E.cam.to({ x: 990, y: 650, zoom: 1.5 }, 0.4); E.wait(0.6);
    f0.face('deadpan', 0.1); f0.tw({ turn: 0 }, 0.1); f0.look(0, 0); E.wait(0.6); // ... to the camera
    f0.tw({ turn: 0.4 }, 0.1); f0.face('scheme', 0.12, 'big'); E.backdrop('speed', { color: '#c45cff', only: [f0] }); E.cam.punch(f0, 2.6); f0.snicker(1.0); E.sfx('sting', { gain: 0.4 });
    E.wait(1.1); E.backdrop(null);
    E.title();

    // =============== ACT 1: ear muffs on ===============
    E.mark('act1'); E.scene('igloo', { iglooX: 1720 });
    const pile = E.prop('fishpile', 1600, 905);
    const snowman = E.prop('snowman', 1860, 875);
    const mound = E.prop('mound', 120, 890);
    const bucket = E.prop('bucket', 280, 872, { fish: 0, size: 0.75 });
    gram = E.prop('gramophone', 400, undefined, { size: 0.85 });
    lever = E.prop('lever'); lever.attach(gram, 'base', { dx: 128, dy: -108 });
    const tusk = E.add('tusk', 1040, undefined, { dir: -1, face: 'determined' }); tusk.arms('cover', 0);
    const flip = E.add('flip', 120); flip.set({ sy: 0.02 }); flip.layer(5);
    const muffs = E.prop('muffs', 0, 0); muffs.hide();
    const gull = E.add('gull', 2300, 200, { dir: -1 }); gull.hide();
    E.music('scheme');
    E.cam.on(tusk, 1.9); tusk.look(1, 0); E.wait(0.6); tusk.look(-1, 0); tusk.voice('grumble', { dur: 0.7 }); E.wait(0.6); tusk.face('sus'); tusk.look(-0.6, 0.3);
    E.cam.wide(0.9); E.wait(1.3);
    E.cam.to({ x: 330, y: 640, zoom: 1.6 }, 0.5); E.wait(0.4);
    flip.tw({ sy: 1 }, 0.22, 'big'); flip.sfx('pop'); flip.face('scheme'); flip.look(1, 0); E.wait(0.4);
    flip.think((c, t, env) => { c.save(); c.translate(-30, 18); c.rotate(Math.sin(t * 9) * 0.2); env.icon(c, 'tusk', 120, t); c.restore();
      for (let i = 0; i < 2; i++) { const x = -110 + i * 150, y = -40 + Math.sin(t * 7 + i * 2) * 8; K.ell(c, x, y + 14, 12, 9, ['#ff5a7a', '#44c8f5'][i], K.INK, 4, -0.4); K.line(c, [[x + 10, y + 12], [x + 10, y - 26]], K.INK, 5); }
      c.save(); c.translate(70 + ((t * 70) % 50), 30 - ((t * 70) % 50) * 0.6); T.fishShape(c, 0, 0, 0.42, '#48b4e6', -0.4); c.restore(); }, 2.1);
    E.wait(2.2); flip.snicker(0.7); E.wait(0.75);
    flip.tw({ sy: 0.02 }, 0.12, 'in'); E.wait(0.15); // busy behind the mound
    for (let i = 0; i < 5; i++) E.at(i * 0.17, () => { E.fx('snow', [120 + (i % 2 ? 70 : -70), 740], { n: 6 }); E.sfx('pat', { pitch: 0.8 + i * 0.1 }); });
    E.wait(1.0);
    muffs.show(); muffs.attach(flip, 'head'); muffs.layer(3);
    flip.tw({ sy: 1 }, 0.25, 'big'); flip.face('smug'); E.sfx('pop'); E.sfx('tada', { gain: 0.45 }); muffs.fx('sparkle', { n: 5, r: 90 }); E.mark('muffs');
    E.wait(0.5); flip.tw({ armR: 150 }, 0.15, 'back'); E.at(0.15, () => { E.sfx('pat', { pitch: 1.3 }); muffs.squash(0.2, 0.3); }); E.at(0.35, () => { E.sfx('pat', { pitch: 1.3 }); muffs.squash(0.2, 0.3); }); E.wait(0.6); flip.arms('down');
    E.music('sneak'); E.cam.to({ x: 560, y: 600, zoom: 1.25 }, 0.6);
    flip.jumpTo(330, GY, 200, 0.5).w(); flip.hold(bucket, 'L', { arm: 20 }); bucket.set({ size: 0.6 }); E.sfx('pop'); E.wait(0.15);
    flip.sneakTo(640, 1.3).w();
    // Tusk sees him
    E.music(null); tusk.face('angry', 0.1, 'big'); tusk.arms('point'); tusk.voice('growl', { dur: 0.6 }); E.cam.to({ x: 800, y: 560, zoom: 1.25 }, 0.3); flip.turn('right'); flip.face('oh');
    E.wait(0.7); tusk.shakeHead(2); E.wait(0.8); tusk.arms('cover');
    flip.face('smug'); flip.tw({ armR: 150 }, 0.15, 'back'); E.sfx('pat', { pitch: 1.3, dt: 0.15 }); E.wait(0.5); // taps his muffs
    tusk.face('sus'); tusk.emote('?', 0.8); flip.turn('left'); flip.tw({ armR: 85 }, 0.12, 'back'); E.wait(0.4);
    lever.tw({ on: 1 }, 0.08, 'back'); E.sfx('click'); E.wait(0.15); E.sfx('scratch', { gain: 0.6 }); E.wait(0.15);

    // --- DISCO: Tusk resists, then grooves ---
    E.mark('tuskDisco'); const t1 = E.t, b1 = beatOf('disco'), N1 = 28; playG('disco', N1 * b1); flip.arms('down'); flip.turn('right'); flip.face('smug');
    groove('disco', N1, (i, b) => {
      if (i < 4) { tusk.tw({ rot: i % 2 ? 2 : -2 }, b * 0.2, 'back'); tusk.squash(0.04, 0.25); E.sfx('pat', { at: tusk, gain: 0.7 }); E.fx('dust', [tusk.v('x') - 130, GY], { s: 0.5 }); }
      else if (i < 8) { tusk.tw({ armR: 45 }, b * 0.2, 'snap'); E.at(b * 0.5, () => tusk.tw({ armR: -55 }, b * 0.2, 'snap')); E.sfx('pat', { at: tusk, gain: 0.6 }); }
      else if (i < 12) { tusk.squash(0.09, b * 0.9); tusk.tw({ rot: i % 2 ? 4 : -4 }, b * 0.2, 'back'); }
      else if (i === 12) { tusk.imp_({ k: 'hop', amp: 130, dur: b * 1.6 }); tusk.tw({ armL: 170, armR: 170, rot: 0, red: 0 }, b * 0.3, 'big'); }
      else if (i > 13) discoT(tusk, i, b);
    });
    E.cam.cut({ x: 1000, y: 730, zoom: 2.0 }); tusk.face('determined'); // the foot taps
    E.at(b1 * 4, () => { E.cam.cut({ x: 860, y: 640, zoom: 1.8 }); tusk.face('angry', 0.1); }); // the flipper escapes
    E.at(b1 * 8, () => { E.cam.punch(tusk, 2.2); tusk.face('plead', 0.15); tusk.tw({ red: 0.5 }, b1 * 4); tusk.shakeHead(4); tusk.fx('sweat', { anchor: 'head' }); });
    E.at(b1 * 12, () => { E.cam.cut({ x: 960, y: 540, zoom: 1.05 }); tusk.face('shock', 0.08, 'big'); tusk.voice('yell', { dur: 0.3 }); E.sfx('boing'); E.cam.shake(14, 0.3); tusk.fx('alert', { anchor: 'head' }); });
    E.at(b1 * 14, () => tusk.face('happy', 0.2));
    E.at(b1 * 18, () => { tusk.face('plead', 0.15); });
    E.at(b1 * 22, () => { E.cam.on(tusk, 1.8, 0.3); tusk.face('deadpan', 0.12); });
    E.at(b1 * 24, () => { tusk.face('happy', 0.2); E.cam.wide(0.5); });
    until(t1 + 12 * b1 + 0.3);
    // Flip strolls past, whistling
    flip.layer(5); flip.face('whistle'); flip.voice('hum', { dur: 2.2 }); flip.walkTo(1400, 2.6);
    E.at(1.3, () => { flip.wave(0.7); flip.face('smug'); });
    E.wait(2.7); flip.layer(0); bucket.detach(); bucket.set({ x: 1300, y: GY + 8 }); E.sfx('pat'); flip.arms('down'); flip.turn('right');
    const scoop = (n, pileSize) => { // fish from the pile into the bucket
      const f = E.add('fish', 1560, 780, { size: 0.55, face: 'gulp' }); f.set({ spin: -60 }); flip.tw({ armR: 120, lean: 0.12 }, 0.12, 'back'); E.sfx('pop'); pile.tw({ size: pileSize }, 0.2, 'back');
      E.wait(0.2); flip.turn('left'); flip.tw({ armR: 30, lean: 0 }, 0.15); f.arcTo(1300, GY - 60, 150, 0.45, { land: false, spin: -300 }); E.sfx('whoosh', { gain: 0.5 });
      E.wait(0.45); f.hide(); bucket.set({ fish: n }); bucket.squash(0.18, 0.3); E.sfx('pop'); flip.turn('right');
    };
    scoop(1, 0.88); E.wait(0.4);
    flip.turn('left'); flip.face('laugh'); flip.laugh(0.8, { voice: false }); flip.voice('snicker', { dur: 0.8 }); E.wait(0.4);
    until(t1 + N1 * b1 - 1.3);
    mound.layer(-100); recordSwap(flip, '#44c8f5', 'polka', 12 * beatOf('polka'));

    // --- POLKA ---
    E.mark('polka'); const t2 = E.t, b2 = beatOf('polka');
    groove('polka', 12, (i, b) => polkaT(tusk, i, b));
    tusk.take('shock', { h: 30, mark: false, voice: false }); E.cam.cut({ x: 1000, y: 560, zoom: 1.15 });
    E.at(b2 * 2, () => tusk.face('plead', 0.15));
    E.at(b2 * 4, () => { E.cam.on(tusk, 1.9); tusk.face('cry', 0.15); });
    E.at(b2 * 8, () => { E.cam.cut({ x: 1200, y: 600, zoom: 1.35 }); tusk.face('angry', 0.15); });
    flip.face('grin'); E.wait(0.9); flip.turn('right'); scoop(2, 0.72); E.wait(0.3); flip.turn('left'); flip.face('laugh'); flip.bounce(10, 6, 0.8); flip.voice('laugh', { dur: 0.7 });
    until(t2 + 12 * b2 - 1.3);
    recordSwap(flip, '#ff6fa8', 'love', 12 * beatOf('love'));

    // --- LOVE WALTZ: Tusk finds a partner ---
    E.mark('waltz'); const t3 = E.t, b3 = beatOf('love'), bar3 = 3 * b3;
    tusk.arms('hug'); tusk.face('love', 0.15, 'big'); tusk.fx('hearts', { anchor: 'head' }); tusk.voice('aww', { gain: 0.6 }); tusk.look(1, 0); tusk.turn('right'); E.cam.cut({ x: 1400, y: 560, zoom: 1.2 });
    groove('love', 12, (i, b) => { const k = i % 3; if (k === 0) { tusk.tw({ rot: Math.floor(i / 3) % 2 ? 7 : -7 }, b * 0.9, 'io'); tusk.squash(0.06, b); } else tusk.tw({ sy: k === 1 ? 1.06 : 1 }, b * 0.5, 'io'); });
    flip.face('oh'); flip.look(-1, 0);
    E.wait(bar3 * 0.6); tusk.tw({ x: 1660 }, bar3 * 1.6, 'io'); tusk.layer(30);
    E.wait(bar3 * 0.4); flip.take('shock', { h: 40 }); E.wait(bar3 * 0.35);
    flip.flatten(); muffs.set({ alpha: 0 }); E.cam.shake(16, 0.3); E.sfx('thump'); flip.fx('stars', { anchor: 'feet', dur: 1.2 });
    E.wait(bar3 * 0.85); // Tusk reaches the snowman
    tusk.layer(0); snowman.attach(tusk, 'feet', { dx: 175, dy: 0 }); snowman.layer(5); E.sfx('pop'); tusk.fx('hearts', { anchor: 'head', n: 6 }); E.cam.to({ x: 1560, y: 520, zoom: 1.15 }, 0.4);
    E.at(bar3 * 0.3, () => { pir(tusk, bar3 * 0.9, 1); });
    E.wait(bar3 * 0.3); flip.unflatten(); muffs.set({ alpha: 1 }); E.wait(0.5); flip.face('dizzy'); flip.osc('rot', 6, 1.5, 0.6); E.wait(0.6);
    flip.face('determined'); flip.turn('right'); flip.tw({ armR: 120 }, 0.12); E.sfx('pop'); pile.tw({ size: 0.05 }, 0.25, 'in'); E.at(0.25, () => { pile.vanish(); }); bucket.set({ fish: 3 }); bucket.squash(0.2, 0.3); E.fx('poof', [1300, 800], { s: 0.6 });
    until(t3 + 12 * b3 - 1.3);
    flip.turn('left');
    recordSwap(flip, '#b58cff', 'lullaby', 12 * beatOf('lullaby') + 0.74);

    // --- LULLABY BALLET: the muffs fly ---
    E.mark('ballet'); const t4 = E.t, b4 = beatOf('lullaby');
    snowman.detach(); snowman.layer(0); snowman.set({ rot: 0 }); tusk.face('sleepy', 0.2); tusk.turn('left');
    groove('lullaby', 3, (i, b) => balletB(tusk, i, b));
    tusk.tw({ x: 1250 }, b4 * 3, 'io');
    E.cam.cut({ x: 1300, y: 560, zoom: 1.2 });
    flip.hold(bucket, 'L', { arm: 20 }); bucket.set({ size: 0.6 }); flip.face('happy'); flip.turn('left');
    E.wait(0.3); flip.walkTo(900, 1.5); flip.voice('hum', { dur: 1.3 });
    E.wait(1.65); flip.turn('right'); flip.face('oh'); flip.look(1, -0.4);
    until(t4 + 3 * b4);
    // the big arm swing
    tusk.tw({ armR: 178, armL: 60, lean: 0.1, sy: 1.08, sx: 0.95 }, b4 * 0.3, 'antic'); E.sfx('swish', { gain: 0.5 });
    E.wait(b4 * 0.3); tusk.tw({ armR: 30, lean: 0.25, rot: -6 }, 0.1, 'snap'); E.sfx('swish');
    E.wait(0.07); muffs.detach(); muffs.layer(40); E.sfx('bonk'); flip.fx('impact', { anchor: 'head', s: 0.7 }); flip.face('ouch', 0.05); flip.squash(0.25, 0.4); E.cam.shake(12, 0.3); E.mark('muffsOff');
    muffs.arcTo(760, 380, 140, 0.55, { land: false, spin: 540 });
    gull.show(); gull.set({ x: 1750, y: -100, gait: 1 }); gull.moveTo(760, 380, 0.55, 'in'); gull.face('grin');
    E.cam.to({ x: 900, y: 500, zoom: 1.05 }, 0.4);
    E.at(t4 + 4 * b4 - E.t, () => groove('lullaby', 8, (i, b) => balletB(tusk, i + 4, b))); // Tusk carries on dancing from beat 4
    E.wait(0.55); muffs.attach(gull, 'head', { dy: 6 }); muffs.set({ spin: 0, size: 0.38 }); E.sfx('pop'); gull.voice('squawk'); gull.face('laugh');
    gull.layer(200); gull.moveTo(gram.v('x') - 40, 772, 0.7, 'io'); // lands on the spinning record
    flip.face('shock', 0.08, 'big'); flip.look(-1, -1); flip.arms('up', 0.1);
    // ...and Flip can hear it now
    E.wait(0.4); flip.face('scared'); bucket.detach(); bucket.layer(0); bucket.arcTo(830, GY + 10, 60, 0.35); bucket.tw({ rot: -85, size: 0.75 }, 0.35);
    E.wait(0.35); bucket.set({ fish: 0 }); E.sfx('clang', { gain: 0.3 }); const fishes = [];
    for (let k = 0; k < 3; k++) { const f = E.add('fish', 830, GY - 30, { size: 0.6, face: 'joy' }); f.set({ spin: -90 }); f.arcTo(1420 + k * 170, GY - 50, 200 + k * 40, 0.55, { land: false }); fishes.push(f); }
    E.sfx('pop'); E.sfx('pop', { dt: 0.1 }); E.sfx('pop', { dt: 0.2 }); E.at(0.7, () => { gull.set({ gait: 0 }); gull.face('smug'); gull.turn('right'); gull.squash(0.2, 0.3); });
    until(t4 + 6 * b4);
    // duet ballet, deadpan
    groove('lullaby', 6, (i, b) => { balletB(flip, i + 6, b, { h: 24 }); if (i >= 1) fishB(fishes[i % 3], i, b); if (i >= 1) flipDir(gull); });
    flip.face('deadpan', 0.15); tusk.face('deadpan', 0.15); E.cam.cut({ x: 1060, y: 560, zoom: 1.25 });
    E.at(b4 * 2, () => { E.cam.on(flip, 1.9); }); E.at(b4 * 3, () => { E.cam.on(tusk, 1.7); });
    E.at(b4 * 4.5, () => { E.cam.cut({ x: 1000, y: 520, zoom: 1.0 }); flip.tw({ turn: 0 }, 0.1); tusk.tw({ turn: 0 }, 0.1); });
    until(t4 + 12 * b4);
    // grand leap over Flip... THUD next to the gramophone
    tusk.face('determined'); tusk.tw({ turn: 0.55 }, 0.1); tusk.jumpTo(760, GY, 260, 0.6); flip.face('gulp'); flip.look(0, -1); E.wait(0.74);
    E.mark('skip'); E.cam.shake(30, 0.5); E.sfx('crash', { gain: 0.6 }); E.fx('ring', [760, GY], { flat: true, s: 2 }); gram.imp_({ k: 'hop', amp: 50, dur: 0.3 }); gull.imp_({ k: 'hop', amp: 60, dur: 0.35 }); flip.imp_({ k: 'hop', amp: 60, dur: 0.35 }); for (const f of fishes) f.imp_({ k: 'hop', amp: 60, dur: 0.35 });
    E.music(null); E.sfx('scratch');
    tusk.turn('right'); tusk.tw({ sx: 1, sy: 1, rot: 0, lean: 0 }, 0.1); flip.turn('left'); flip.tw({ sx: 1, sy: 1, rot: 0, lean: 0, turn: 0.55 }, 0.1); flip.face('oh'); tusk.face('oh');
    E.wait(0.3);

    // =============== ACT 2: the involuntary tango ===============
    const t6 = E.t, b6 = beatOf('tango'); playG('tango', 16 * b6); E.mark('tango');
    flip.layer(10); flip.tw({ x: 935 }, 0.12, 'out'); flip.tw({ armR: 120, armL: 100, rot: -6 }, 0.12); tusk.tw({ armL: 70, armR: 115, rot: 8 }, 0.2); flip.face('deadpan'); tusk.face('deadpan');
    const rose = E.add('fish', 0, 0, { size: 0.32, face: 'love' }); rose.attach(flip, 'mouth', { dx: 34, dy: 12 }); rose.layer(20); rose.set({ rot: -20 }); E.sfx('pop'); rose.pop(0.32, 0.2);
    E.cam.cut({ x: 850, y: 560, zoom: 1.6 });
    groove('tango', 14, (i, b) => {
      const k = i % 8;
      if (k === 0 || k === 2) { const dx = (i < 8 ? 1 : -1) * 110; flip.tw({ x: flip.v('x') + dx }, b * 1.6, 'io'); tusk.tw({ x: tusk.v('x') + dx }, b * 1.6, 'io'); E.sfx('pat', { gain: 0.5 }); }
      if (k === 3) { flipDir(flip); flipDir(tusk); E.sfx('snap', { gain: 0.6 }); tusk.squash(0.06, 0.3); flip.squash(0.1, 0.3); }
      if (k === 4 || k === 5) { flip.tw({ rot: k === 4 ? -14 : -6 }, b * 0.3, 'back'); tusk.tw({ rot: k === 4 ? 14 : 8 }, b * 0.3, 'back'); }
      if (k === 6) { flipDir(flip); flipDir(tusk); E.sfx('snap', { gain: 0.6 }); }
      if (k % 2 === 0) flipDir(gull);
    });
    E.at(b6 * 4, () => { E.cam.cut({ x: 930, y: 610, zoom: 1.8 }); flip.tw({ turn: 0 }, 0.1); tusk.tw({ turn: 0 }, 0.1); });
    E.at(b6 * 5.5, () => { flip.tw({ turn: 0.55 }, 0.1); tusk.tw({ turn: 0.55 }, 0.1); });
    E.at(b6 * 8, () => E.cam.cut({ x: 920, y: 560, zoom: 1.3 }));
    until(t6 + 14 * b6);
    // the dip: Tusk dips Flip... and topples on him
    E.cam.cut({ x: 860, y: 620, zoom: 1.45 }); flip.tw({ rot: 30, lean: -0.2 }, b6 * 0.5, 'out'); tusk.tw({ rot: 16 }, b6 * 0.5, 'out'); E.sfx('timp', { midi: 38 });
    E.wait(b6 * 0.6); tusk.face('oh', 0.1); flip.face('scared', 0.1); tusk.tw({ rot: 34 }, b6 * 0.6, 'in'); E.sfx('stretch', { gain: 0.6 });
    E.wait(b6 * 0.6); flip.tw({ rot: 0, lean: 0 }, 0.05); flip.flatten(); rose.set({ alpha: 0 }); E.sfx('crash', { gain: 0.6 }); E.cam.shake(26, 0.4); tusk.face('ouch'); E.music(null); E.sfx('scratch');
    E.wait(b6 * 0.8);

    // --- DISCO KICKS: nobody can reach the lever ---
    E.mark('kicks'); const t7 = E.t, b7 = beatOf('disco'), N7 = 34; playG('disco', N7 * b7);
    tusk.tw({ rot: 0 }, 0.25, 'back'); flip.unflatten(); rose.hide(); E.at(0.3, () => { flip.layer(0); flip.jumpTo(1090, GY, 120, 0.4); });
    groove('disco', N7, (i, b) => {
      if (i >= 2 && i < 8) { kickB(flip, i, b); kickB(tusk, i, b); }
      if (i >= 1) fishB(fishes[i % 3], i, b);
      if (i < 18 && i % 2 === 0) flipDir(gull);
    });
    tusk.face('deadpan'); flip.face('dizzy'); E.cam.cut({ x: 940, y: 560, zoom: 1.1 });
    E.at(b7 * 2, () => flip.face('deadpan'));
    E.at(b7 * 4, () => { E.cam.cut({ x: 940, y: 600, zoom: 1.45 }); });
    E.at(b7 * 6, () => { tusk.face('determined', 0.1); tusk.look(-1, 0.3); });
    until(t7 + 8 * b7);
    // Tusk reaches for the lever... and pirouettes right past it
    E.cam.cut({ x: 520, y: 560, zoom: 1.2 }); tusk.turn('left'); tusk.tw({ armR: 100, turn: 0.55, rot: 0, lean: 0.15 }, b7 * 0.6, 'out'); flip.tw({ rot: 0, turn: 0.55, armL: 12, armR: 12 }, 0.2);
    E.wait(b7); tusk.face('shock', 0.08); tusk.tw({ x: 170, lean: 0 }, b7 * 3, 'io'); pir(tusk, b7 * 3, 3); E.sfx('whoosh', { dt: b7 });
    E.wait(b7 * 3); tusk.face('deadpan', 0.1); tusk.turn('right'); tusk.tw({ turn: 0, armR: 12 }, 0.1); E.wait(b7);
    // Flip tries: he moonwalks away
    E.cam.cut({ x: 980, y: 620, zoom: 1.4 }); flip.turn('left'); flip.face('determined'); flip.tw({ armR: 110, lean: 0.15 }, b7 * 0.5, 'out'); flip.squash(-0.1, b7);
    E.wait(b7); flip.face('shock', 0.08); flip.tw({ lean: -0.18 }, 0.1); flip.walkTo(1450, b7 * 3, { keepDir: true }); groove('disco', 3, (i, b) => { flip.tw({ armL: i % 2 ? 150 : 40 }, b * 0.3, 'back'); hopB(flip, 12, b); });
    E.cam.to({ x: 1150, y: 600, zoom: 1.3 }, b7 * 3);
    E.wait(b7 * 3); flip.face('deadpan', 0.1); flip.tw({ turn: 0, lean: 0, armR: 12, armL: 12 }, 0.1); E.wait(b7);
    // the gull laughs... and teases the lever
    E.cam.on(gull, 2.2); gull.face('laugh'); gull.voice('laugh', { dur: 0.9 }); gull.bounce(8, 6, 0.9); E.wait(b7 * 2);
    gull.face('scheme'); gull.turn('right'); gull.jumpTo(gram.v('x') + 60, 780, 60, 0.3); E.wait(0.45); gull.tw({ rot: 28 }, 0.25, 'out'); E.sfx('squeak');
    E.wait(0.3); E.cam.cut({ x: 700, y: 560, zoom: 1.0 }); tusk.face('plead', 0.12); flip.face('plead', 0.12); tusk.tw({ turn: 0.55 }, 0.1); flip.tw({ turn: 0.55 }, 0.1); tusk.look(gull); flip.look(gull); E.sfx('heartbeat');
    E.wait(b7 * 2); E.cam.on(gull, 2.2); gull.tw({ rot: 0 }, 0.12, 'back'); gull.face('laugh'); E.sfx('pfft'); gull.squash(0.2, 0.3); E.wait(0.5);
    gull.jumpTo(gram.v('x') - 40, 772, 60, 0.3); E.wait(0.45); tusk.face('angry', 0.1); flip.face('angry', 0.1);
    until(t7 + N7 * b7);
    // Tusk stomps: everything jumps, the muffs fall off the gull
    E.cam.cut({ x: 500, y: 560, zoom: 1.05 }); tusk.face('angry'); tusk.tw({ armL: 160, armR: 160 }, 0.15); tusk.imp_({ k: 'hop', amp: 90, dur: 0.4 }); E.wait(0.4);
    E.cam.shake(28, 0.5); E.sfx('crash', { gain: 0.6 }); E.fx('ring', [170, GY], { flat: true, s: 1.8 }); gram.imp_({ k: 'hop', amp: 60, dur: 0.35 }); gull.imp_({ k: 'hop', amp: 80, dur: 0.4 }); for (const f of fishes) f.imp_({ k: 'hop', amp: 50, dur: 0.35 }); E.music(null); E.sfx('scratch');
    E.at(0.15, () => { muffs.detach(); muffs.arcTo(620, GY, 120, 0.5, { spin: 360 }); gull.face('shock', 0.08, 'big'); });
    E.wait(0.6); E.mark('conga');

    // --- POLKA CONGA: the gramophone hops away ---
    const t8 = E.t, b8 = beatOf('polka'), N8 = 16; playG('polka', N8 * b8);
    tusk.arms('down'); tusk.face('deadpan'); gull.layer(0); E.cam.cut({ x: 320, y: 560, zoom: 1.0 });
    flip.zipTo(-210, GY, { antic: 0.06, dur: 0.12 }); gull.set({ gait: 1 }); gull.moveTo(-460, GY, 0.45, 'in'); E.at(0.45, () => gull.set({ gait: 0 }));
    E.wait(0.4); flip.turn('right'); tusk.turn('right'); gull.turn('right');
    until(t8 + 2 * b8);
    tusk.arms([12, 70]); flip.arms([12, 92]); flip.face('deadpan'); gull.face('joy');
    const conga = (w, i, b, dx) => { const k = i % 4; if (k < 3) { w.tw({ x: w.v('x') + dx, rot: 0 }, b * 0.55, 'out'); hopB(w, 14, b); } else { w.tw({ rot: -16 }, b * 0.25, 'back'); hopB(w, 40, b); E.at(b * 0.6, () => w.tw({ rot: 0 }, b * 0.3, 'out')); } };
    groove('polka', N8 - 2, (i, b) => { conga(tusk, i, b, 140); conga(flip, i, b, 140); conga(gull, i, b, 140); if (i % 2 === 0) { gram.imp_({ k: 'hop', amp: 60, dur: b * 0.9 }); gram.tw({ x: gram.v('x') + (i === 0 ? 260 : 200) }, b * 0.9, 'out'); E.sfx('boing', { gain: 0.35 }); } for (const f of fishes) fishB(f, i, b); });
    E.cam.to({ x: 1400, y: 560, zoom: 1.0 }, b8 * 13);
    E.at(b8 * 6, () => { E.cam.on(flip, 1.8); E.cam.follow(flip, { zoom: 1.8, y: false }); }); E.at(b8 * 9, () => { E.cam.unfollow(); E.cam.cut({ x: 1400, y: 560, zoom: 1.0 }); });
    until(t8 + N8 * b8);
    // =============== ACT 3: the cliff (hours later: sunset) ===============
    E.mark('cliff'); E.scene('cliff', { time: 'sunset', edge: 1350, tr: 'whip' });
    gram = E.prop('gramophone', 900, undefined, { size: 0.85 }); lever = E.prop('lever'); lever.attach(gram, 'base', { dx: 128, dy: -108 }); lever.set({ on: 1 });
    const tk = E.add('tusk', 60), fl = E.add('flip', -320), gl = E.add('gull', -570);
    tk.arms([12, 70]); fl.arms([12, 92]);
    const t9 = E.t, b9 = beatOf('polka'), N9 = 28; playG('polka', N9 * b9);
    E.cam.cut({ x: 400, y: 560, zoom: 1.0 }); E.cam.to({ x: 700, y: 560, zoom: 1.0 }, b9 * 8);
    tk.face('cry'); fl.face('cry'); gl.face('sad');
    const crackX = [];
    groove('polka', N9, (i, b) => {
      const k = i % 4, dx = i < 8 ? 75 : 25;
      for (const w of [tk, fl, gl]) { if (k < 3) { w.tw({ x: w.v('x') + dx, rot: 0 }, b * 0.55, 'out'); hopB(w, 12, b); } else { w.tw({ rot: -14 }, b * 0.25, 'back'); hopB(w, 34, b); E.at(b * 0.6, () => w.tw({ rot: 0 }, b * 0.3, 'out')); } }
      if (i >= 8) { E.cam.shake(9, 0.18); gram.imp_({ k: 'hop', amp: 26, dur: b * 0.7 }); gram.tw({ x: Math.min(1290, gram.v('x') + 42) }, b * 0.7, 'out'); E.sfx('thump', { gain: 0.5 }); if (i % 2 === 0) { const cx = 200 + (i - 8) * 60; E.fx('crack', [cx, GY + 40 + (i % 3) * 30], { len: 200, dur: 6 }); E.sfx('crack', { gain: 0.4 }); } }
    });
    E.at(b9 * 8, () => { E.cam.cut({ x: 640, y: 600, zoom: 1.25 }); tk.face('scared'); fl.face('scared'); });
    E.at(b9 * 12, () => { E.cam.cut({ x: 1100, y: 700, zoom: 1.6 }); });
    E.at(b9 * 16, () => { E.cam.cut({ x: 820, y: 560, zoom: 1.05 }); });
    until(t9 + N9 * b9);
    // teetering on the edge
    E.cam.to({ x: 1080, y: 600, zoom: 1.25 }, 0.3); gram.osc('rot', 10, 2.5, 1.6); E.sfx('creak'); tk.face('shock', 0.1, 'big'); fl.face('shock', 0.1, 'big');
    tk.tw({ armR: 110, lean: 0.25 }, 0.3, 'back'); fl.tw({ armR: 120, lean: 0.3 }, 0.3, 'back');
    E.wait(1.0); gram.tw({ rot: 50, x: 1420 }, 0.35, 'in'); E.wait(0.35);
    gram.tw({ y: 1300, rot: 140 }, 0.5, 'in'); gram.layer(-900); E.sfx('fall', { gain: 0.6 }); E.cam.to({ x: 1150, y: 760, zoom: 1.1 }, 0.4);
    E.wait(0.5); stopG(); E.fx('splash', [1440, 1150], { s: 2.2 }); E.sfx('splash'); gram.hide(); E.mark('splash');
    // silence... frozen mid-lunge
    E.wait(1.1); E.cam.to({ x: 760, y: 600, zoom: 1.15 }, 0.5); dropAll([tk, fl, gl]);
    E.wait(0.6); fl.face('happy'); tk.face('happy'); fl.voice('phew'); tk.voice('sigh', { dt: 0.2 }); fl.turn('right'); tk.turn('left');
    E.wait(0.7); E.cam.to({ x: 700, y: 600, zoom: 1.4 }, 0.4); fl.laugh(1.0); tk.laugh(1.0); gl.turn('left'); gl.jumpTo(140, GY, 80, 0.35); E.wait(1.1);
    fl.faint({ face: 'joy' }); tk.faint({ face: 'joy' }); gl.faint({ face: 'joy' });
    E.wait(1.2);

    // =============== UNDER THE SEA: the fish have it now ===============
    E.cutaway('sea', { tr: 'cut' }, () => {
      const g = E.prop('gramophone', 960, -200, { size: 0.9, play: 1 }); g.tw({ rot: 20 }, 0); g.moveTo(960, 900, 1.0, 'in'); g.tw({ rot: 0 }, 1.0); E.fx('bubbles', [960, 500], { n: 10, h: 400 }); E.sfx('bubble');
      E.cam.cut({ x: 960, y: 560, zoom: 1.1 });
      E.wait(1.0); g.squash(0.2, 0.4); E.sfx('thud'); E.fx('dust', [960, 900], { col: '#8fc6e8', s: 1.5 });
      const tS = E.t, bS = beatOf('disco'); E.music('disco', { vol: 0.45 }); g.fx('notes', { anchor: 'horn', dur: 6.3, n: 5 });
      const school = []; for (const [x, y, gold] of [[420, 380], [800, 380], [1180, 380], [1560, 380], [610, 600], [990, 640, true], [1370, 600]]) { const f = E.add('fish', x, -200, { size: 0.95, face: 'joy', look: gold ? { gold: true } : undefined }); f.moveTo(x, y, 0.5, 'out'); school.push(f); }
      groove('disco', 13, (i, b) => { for (const f of school) { f.tw({ rot: i % 2 ? 20 : -20 }, b * 0.3, 'back'); hopB(f, 30, b); if (i === 5) f.spinBy(1, b * 1.6); if (i % 4 === 3) flipDir(f); } g.squash(0.05, b * 0.8); });
      E.at(bS * 4, () => E.cam.to({ x: 960, y: 540, zoom: 1.0 }, 0.6));
      E.wait(13 * bS - 0.1);
    });

    // =============== ENDING: it never stops ===============
    E.mark('ending'); E.music('disco', { vol: 0.28 }); E.cam.cut({ x: 700, y: 720, zoom: 1.4 });
    const tE = E.t, bE = beatOf('disco');
    groove('disco', 4, (i, b) => { E.cam.shake(4, 0.12); E.sfx('thump', { gain: 0.35 }); fl.squash(0.05, b * 0.6); tk.squash(0.03, b * 0.6); });
    E.wait(bE * 2); fl.face('oh', 0.1); fl.look(0, 1); E.wait(bE); tk.face('oh', 0.1); E.wait(bE);
    fl.face('shock', 0.08, 'big'); tk.face('shock', 0.08, 'big'); E.sfx('take'); E.cam.cut({ x: 620, y: 560, zoom: 1.05 });
    fl.getUp(); tk.getUp(); gl.getUp();
    const tF = E.t; groove('disco', 8, (i, b) => { E.cam.shake(5, 0.12); discoF(fl, i, b); discoT(tk, i, b); gullB(gl, i, b); });
    E.at(bE * 2, () => { fl.face('cry'); tk.face('cry'); });
    E.at(bE * 4, () => E.cam.cut({ x: 660, y: 600, zoom: 1.35 }));
    until(tF + 8 * bE);
    // final pose, deadpan
    fl.tw({ armL: -20, armR: 170, rot: -8, turn: 0 }, 0.12, 'back'); tk.tw({ armL: -25, armR: 170, rot: -6, turn: 0 }, 0.12, 'back'); gl.tw({ rot: -20 }, 0.12);
    fl.face('deadpan', 0.1); tk.face('deadpan', 0.1); E.cam.cut({ x: 620, y: 560, zoom: 1.2 }); E.sfx('cymbal', { gain: 0.4 });
    E.wait(1.4); E.music(null, { fade: 0.4 });
    E.end(fl, { r: 220 });
  },
};
