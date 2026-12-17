// Twig & Boulder, episode 2: The Sleepy Rock
module.exports = {
  title: 'The Sleepy Rock',
  description: 'Twig the chameleon has a favourite rock for sunbathing. This morning Boulder the capybara is fast asleep on top of it! Twig taps, tickles, builds a lever, pretends to be a rock and even starts a band... but nothing wakes Boulder up.',
  tags: 'twig and boulder, funny cartoon, cartoon for kids, no dialogue cartoon, chameleon cartoon, capybara, sleepy cartoon, snoring, slapstick, funny animation, kids cartoon, silent cartoon, tiny wiggle tv',
  thumb: { t: 95.24, text: 'WAKE|UP!', pos: 'top' },
  build(E, T) {
    const GY = T.GY, K = T.K, { skin, tongue, stack } = T, TAU = Math.PI * 2;
    const RX = 1370, TY = GY - 80, B0 = 1470, BX = 1400, LX = 1125, FX = 960, PER = 2.8, FUR = '#b8824e'; // rock middle, its top, Boulder at first and later, Twig's ledge, lever stone, one snore
    let SN0 = 0, zOn = null;

    // ---------------- things only this episode needs ----------------
    E.defProp('sunrock', { w: 660, h: 84, shadow: false, params: { flat: 0 }, anchors: (P) => ({ top: [0, P.flat > 0.5 ? -24 : -80] }), draw(c, P) { // Twig's flat sunbathing rock (flat: 1 = sat on all day)
      const f = T.clamp(P.flat);
      if (f > 0.5) { // a stone pancake with a Boulder-shaped dent
        K.blob(c, (q) => K.smooth(q, [[-392, 0], [-380, -20], [-300, -30], [0, -26], [300, -30], [380, -20], [392, 0], [0, 5]]), '#a9b3c9', { sh: [0, -8], dark: '#8892ab' });
        K.ell(c, 0, -22, 196, 9, '#8892ab', K.INK, 4); K.ell(c, -8, -23, 150, 5, '#99a3ba');
        for (const s of [-1, 1]) { K.line(c, [[s * 200, -22], [s * 252, -14], [s * 236, -6], [s * 300, 0]], K.INK, 5); K.line(c, [[s * 300, -28], [s * 322, -16], [s * 350, -14]], K.INK, 4); K.ell(c, s * 372, 6, 16, 7, '#a9b3c9', K.INK, 4); }
        return;
      }
      c.save();
      K.blob(c, (q) => K.smooth(q, [[-330, 0], [-326, -44], [-296, -78], [-120, -84], [140, -82], [298, -76], [328, -40], [330, 0], [0, 4]]), '#a9b3c9', { sh: [0, -16], dark: '#8892ab' });
      K.ell(c, -30, -70, 240, 8, 'rgba(255,255,255,.4)'); for (const [x, y, r] of [[-236, -34, 13], [-190, -18, 7], [96, -30, 10], [214, -38, 14], [250, -16, 6]]) K.ell(c, x, y, r, r * 0.6, '#8892ab');
      K.ell(c, 262, -6, 44, 11, '#6fc24f', K.INK, 4); K.ell(c, -286, -4, 26, 8, '#6fc24f', K.INK, 4); c.restore();
    } });
    E.defProp('snot', { w: 90, h: 90, shadow: false, stretch: false, params: { on: 1, ph: 0 }, draw(c, P) { // snore bubble: hangs from a nose, swells and shrinks with the snore
      const R = 50 * Math.max(0, P.on) * (0.74 - 0.26 * Math.sin(TAU * ((P.t - SN0) / PER + P.ph))); if (R < 4) return;
      K.ell(c, R * 0.72, R * 0.72, R, R, 'rgba(200,240,255,.5)', '#f2fbff', 5); K.ell(c, R * 0.38, R * 0.3, R * 0.2, R * 0.32, 'rgba(255,255,255,.85)', null, 0, 0.6);
    } });
    E.defProp('paw', { w: 96, h: 70, shadow: false, draw(c) { K.blob(c, (q) => { q.beginPath(); q.ellipse(0, -32, 50, 34, 0, 0, TAU); }, K.shade(FUR, 0.94), { sh: [0, -7] }); for (const k of [-1, 0, 1]) K.line(c, [[k * 15 + 18, -50], [k * 16 + 26, -26]], K.INK, 4); } });
    const LA = (P) => P.tilt * 0.19, LY = (P) => -22 - 88 * P.fulc;
    E.defProp('lever', { w: 760, h: 50, shadow: false, params: { tilt: 0, fulc: 0 }, // a log; fulc 1 = resting on its stone. tilt -1 = long (left) end on the ground
      anchors: (P) => { const a = LA(P), y0 = LY(P), e = (x) => [x * Math.cos(a) + 22 * Math.sin(a), y0 + x * Math.sin(a) - 22 * Math.cos(a)]; return { endL: e(-436), endR: e(280), top: [0, y0 - 22], center: [0, y0] }; },
      draw(c, P) {
        if (P.fulc > 0.5) K.blob(c, (q) => K.smooth(q, [[-72, 0], [-58, -50], [-16, -92], [30, -88], [62, -44], [72, 0], [0, 3]]), '#8d9dbb', { sh: [8, -6] });
        c.save(); c.translate(0, LY(P)); c.rotate(LA(P));
        K.blob(c, (q) => { q.beginPath(); q.roundRect(-460, -22, 760, 44, 20); }, '#b9814b', { sh: [0, -9], dark: '#98632f' });
        K.ell(c, -446, 0, 9, 16, '#e8c591', K.INK, 4); K.ell(c, -446, 0, 4, 8, '#b9814b'); for (const x of [-340, -170, 40, 180]) K.line(c, [[x, -7], [x + 54, -7]], '#98632f', 3);
        K.line(c, [[-250, -22], [-262, -44]], K.INK, 12); K.line(c, [[-250, -22], [-262, -44]], '#b9814b', 6); K.ell(c, -266, -50, 12, 7, '#6fc24f', K.INK, 3, -0.6); c.restore();
      } });
    const sunny = (c, t) => { K.ell(c, 44, -32, 22, 22, '#ffd633', K.INK, 4); for (let i = 0; i < 8; i++) { const a = i * 0.785 + t; K.line(c, [[44 + Math.cos(a) * 30, -32 + Math.sin(a) * 30], [44 + Math.cos(a) * 42, -32 + Math.sin(a) * 42]], '#ffb52e', 5); } K.rr(c, -84, 22, 168, 32, 13, '#a9b3c9', K.INK, 4); K.ell(c, -24, 12, 30, 13, '#7bd63f', K.INK, 4); K.ell(c, -56, 10, 13, 12, '#7bd63f', K.INK, 4); };
    const plan3 = (c, t) => { const p = (t * 0.7) % 1, hit = p > 0.45, u = hit ? (p - 0.45) / 0.55 : 0, L = hit ? [[-84, 54], [58, 14]] : [[-84, 14], [58, 46]]; K.poly(c, [[-22, 62], [-8, 34], [6, 62]], '#8d9dbb', K.INK, 4); K.line(c, L, K.INK, 13); K.line(c, L, '#b9814b', 7); K.ell(c, 56 + u * 46, (hit ? -8 : 22) - Math.sin(u * 2.4) * 66, 26, 22, FUR, K.INK, 4); K.ell(c, -80, hit ? 38 : -6 - (1 - p / 0.45) * 46, 12, 13, '#7bd63f', K.INK, 4); };
    const plan4 = (c, t) => { const p = Math.min(1, ((t * 0.6) % 1) * 1.7); K.rr(c, 14, 30, 88, 26, 10, '#a9b3c9', K.INK, 4); K.rr(c, -102, 30, 88, 26, 10, '#9aa3b5', K.INK, 4); K.rr(c, -80, 16, 44, 15, 7, '#ffffff', K.INK, 3); K.ell(c, 56 - 114 * p, 8 - Math.sin(p * Math.PI) * 30 - (p >= 1 ? 6 : 0), 30, 24, FUR, K.INK, 4); };

    // ---------------- little helpers ----------------
    const toCam = (who, s) => { who.tw({ turn: 0, lx: 0, ly: 0 }, 0.1); E.wait(s); who.tw({ turn: 0.55 }, 0.1); }; // a look straight at the audience
    const up = (d = 0, y = 440) => (d ? E.cam.to({ x: 960, y, zoom: 1, rot: 0 }, d) : E.cam.cut({ x: 960, y, zoom: 1, rot: 0 })); // wide shot tilted up for the pile
    const zz = (on) => { if (on && zOn === null) zOn = E.t; else if (!on && zOn !== null) { for (let k = Math.ceil((zOn - SN0) / PER); SN0 + k * PER < E.t - 1.4; k++) E.at(SN0 + k * PER - E.t, () => boulder.voice('snore', { gain: 0.42 })); zOn = null; } }; // snoring on / off (in time with the bubble)
    const zf = (o = {}, d = 0.3) => boulder.face('asleep', d, 'io', o); // a sleeping face with a twist
    const popB = (p = 1.5) => { const q = bub.pos(); bub.set({ on: 0 }); E.sfx('pop', { pitch: p }); E.fx('poof', [q[0] - 36, q[1] + 16], { s: 0.4 }); };
    const blow = (d = 1.4) => { bub.set({ on: 0.06 }); bub.tw({ on: 1 }, d, 'out'); };
    const tap = (n, g = 0.5) => { for (let i = 0; i < n; i++) E.at(i * 0.22, () => { twig.tw({ armR: 70 }, 0.07, 'out'); E.at(0.08, () => twig.tw({ armR: 100 }, 0.1, 'back')); E.sfx('pat', { at: twig, gain: g, pitch: 1.2 }); boulder.squash(0.02 + g * 0.03, 0.25); }); E.wait(n * 0.22 + 0.1); };
    const strain = (d, g = 0.5) => { twig.face('strain', 0.1); twig.shake(5, d, 22); twig.tw({ armL: 40, armR: 40 }, 0.1); E.sfx('kettle', { dur: d, gain: g }); E.wait(d); twig.arms('down'); };
    const nose = () => { const m = boulder.anchor('mouth'); return [m[0] - 26, m[1] - 76]; };
    const gust = (dir, k) => { E.sfx('wind', { dur: 1.0, gain: 0.45 + 0.2 * k }); for (let i = 0; i < 3; i++) E.at(i * 0.16, () => E.fx('lines', [1010 - i * 70, GY - 210 + (i - 1) * 70], { dir, len: 460, h: 90 })); };
    // a new thing for the pile: Tot flutters up, lets it land, and settles on top of it
    const pile = (p, o = {}) => { const d = o.dur || 0.6, it = st.items; if (it[it.length - 1] === tot) it.pop(); st.add(p, { ...o, dur: d });
      E.at(Math.max(0, d - 0.3), () => { tot.detach(); tot.layer(1300); tot.set({ gait: 1 }); tot.face('oh', 0.1); tot.tw({ y: tot.v('y') - 170 }, 0.3, 'out'); E.sfx('tweet', { gain: 0.5, pitch: 1.2 }); });
      E.at(d + 0.3, () => { st.add(tot, { dur: 0.5, h: 30, sfx: 'pop' }); E.at(0.5, () => { tot.set({ gait: 0 }); tot.face('asleep', 0.7, 'io'); }); }); };

    // =============== COLD OPEN: somebody is on my rock ===============
    E.scene('bank'); E.prop('bush', 120, 905);
    const rock = E.prop('sunrock', RX, GY); rock.layer(-600);
    const peb = E.prop('rock', 905, GY + 34, { size: 0.3 });
    const boulder = E.add('boulder', B0, TY, { dir: -1, face: 'asleep' }), st = stack(boulder);
    const tot = E.add('tot', 0, 0, { face: 'asleep' }); tot.attach(boulder, 'top', { scale: false }); tot.layer(3); st.items.push(tot);
    const bub = E.prop('snot', 0, 0); bub.attach(boulder, 'mouth', { dx: 40, dy: -50, scale: false }); bub.layer(4);
    const pawL = E.prop('paw', 0, 0, { hide: true }), pawR = E.prop('paw', 0, 0, { hide: true });
    const hug = (on) => { for (const [p, s] of [[pawL, -1], [pawR, 1]]) { if (on) { p.attach(boulder, 'feet', { dx: 30 + s * 64, dy: -92, scale: false }); p.layer(6); p.turn(s); p.pop(1, 0.2); } else p.hide(); } };
    SN0 = E.t; boulder.imp_({ k: 'osc', p: 'sy', amp: 0.022, f: 1 / PER, dur: 2400, t0: SN0 - 100 * PER });
    const twig = E.add('twig', 330, GY, { face: 'zen' }), tg = tongue(twig);

    E.music('stroll'); E.cam.cut({ x: 560, y: 590, zoom: 1.7 }); E.cam.to({ x: 680 }, 2.4);
    twig.walkTo(740, 2.4); twig.voice('hum', { dur: 1.5 }); twig.osc('rot', 4, 1.2, 2.4); E.wait(0.4); twig.think(sunny, 1.8); E.wait(2.1); // off to his favourite spot, eyes shut: he knows the way
    twig.arms('up', 0.3); twig.squash(-0.18, 0.7); twig.voice('yawn'); twig.face('sleepy', 0.2, 'io', { mo: 1.0, eo: 0.2 }); E.wait(1.0); twig.arms('down'); twig.face('zen', 0.2); E.wait(0.3);
    E.cutaway('rays', { color: '#ffc94a' }, () => { // glory shot: the best rock in the jungle
      const r = E.prop('sunrock', 960, 840, { size: 1.5 }), d = E.add('twig', 1090, 626, { face: 'zen' }); d.set({ rot: -90 }); d.arms('out', 0); d.layer(50);
      E.sfx('magic'); E.music('heroic'); E.fx('sparkle', r, { n: 12, r: 460, dur: 1.9, s: 1.6 }); E.cam.cut({ zoom: 1 }); E.cam.to({ zoom: 1.15 }, 1.9, 'out'); E.wait(1.9);
    });
    E.music('stroll'); twig.walkTo(930, 0.7); E.cam.to({ x: 690 }, 0.7); E.wait(0.75);
    twig.squash(0.3, 0.2); E.wait(0.16); twig.sfx('jump'); twig.arcTo(1228, TY - 60, 190, 0.45, { land: false }); E.wait(0.45); // hop onto the rock...
    E.mark('boing'); E.music(null); E.sfx('boing', { pitch: 0.7 }); boulder.squash(0.09, 0.7); twig.face('shock', 0.05); twig.arcTo(800, GY, 280, 0.7, { spin: -360, sfx: 'thud' }); E.cam.wide(0.45, 'out'); E.wait(0.7); // ...boing
    twig.set({ spin: 0 }); twig.face('dizzy'); twig.fx('stars', { anchor: 'head', dur: 0.9, n: 3 }); E.wait(0.5); boulder.voice('snore', { gain: 0.6 }); E.wait(0.6);
    twig.face('oh'); twig.look(boulder); E.wait(0.5); twig.take('shock'); E.sfx('sting', { gain: 0.5 }); E.wait(1.0);
    E.cam.to({ x: B0 - 50, y: 400, zoom: 1.55 }, 0.6); boulder.fx('zzz', { anchor: 'head', dur: 3.2, dx: -60 }); E.wait(0.9); boulder.voice('snore', { gain: 0.6 }); E.wait(1.5); E.sfx('tweet', { gain: 0.3, pitch: 1.5 }); E.wait(0.9); // fast asleep. Both of them
    E.cam.wide(0.5); twig.face('angry'); twig.hop(2, 46, 0.22); twig.voice('grumble', { dur: 0.6 }); E.wait(0.7);
    twig.arms('point'); twig.emote('sunrock', 1.3); twig.voice('mumble', { dur: 0.9 }); E.wait(1.5); // that is MY rock
    boulder.voice('snore', { gain: 0.75 }); gust(1, 0); twig.face('oh'); twig.arms('down'); twig.tw({ lean: 0.4, x: 880 }, 1.0, 'in'); E.sfx('skid', { gain: 0.4, dt: 0.5 }); E.wait(1.25); // the snore answers: in...
    gust(-1, 1); twig.face('ouch', 0.06, 'lin', { eo: 0 }); twig.tw({ lean: -0.45, x: 700 }, 0.5, 'out'); E.wait(1.2); // ...and out
    boulder.voice('snore', { gain: 0.8 }); gust(1, 1); twig.face('scared'); twig.tw({ lean: 0.5, x: 930 }, 1.0, 'in'); E.sfx('skid', { gain: 0.4, dt: 0.5 }); E.wait(1.25);
    gust(-1, 2); twig.face('ouch', 0.06, 'lin', { eo: 0 }); twig.arms('up', 0.1); twig.tw({ lean: -0.55, x: 640 }, 0.5, 'out'); E.wait(1.1);
    twig.tw({ lean: 0 }, 0.3, 'elastic'); twig.arms('down'); twig.face('deadpan'); E.wait(0.3); toCam(twig, 1.0);
    E.title();

    // =============== ACT 1: asking nicely. Then pushing ===============
    E.mark('act1'); zz(true); E.cam.wide(); E.music('sneak'); twig.set({ lean: 0 }); twig.turn('right'); twig.face('determined'); twig.arms('down');
    twig.sneakTo(940, 1.4).w(0.1); twig.jumpTo(LX, TY, 150, 0.45); E.wait(0.8); E.music(null); E.cam.to({ x: 1270, y: 520, zoom: 1.45 }, 0.5);
    twig.face('smile'); twig.look(0.7, -0.8); twig.voice('hmm'); E.wait(0.7); twig.arms([12, 100]); tap(2); E.wait(0.9); // ahem. Tap tap
    twig.face('oh'); E.wait(0.4); tap(3, 0.9); E.wait(0.3); zf({ mo: 0.05, sm: 0.5 }); boulder.voice('mumble', { dur: 0.5, gain: 0.5 }); E.wait(0.8); zf(); E.wait(0.5);
    twig.face('angry'); twig.arms('up'); twig.osc('armL', 22, 5, 1.1); twig.osc('armR', 22, 5, 1.1, { ph: 2 }); twig.hop(4, 44, 0.26); twig.voice('hey'); E.wait(0.5); twig.voice('yell', { dur: 0.5 }); E.wait(0.7); twig.arms('down');
    bub.tw({ on: 2.8 }, 1.3, 'in'); E.sfx('inflate', { gain: 0.5 }); twig.face('oh'); twig.look(0.9, -0.5); twig.tw({ lean: -0.22 }, 1.1); E.wait(1.4); // the bubble has an answer
    twig.face('sus'); E.wait(0.5); twig.arms([12, 124]); E.wait(0.25); { const q = bub.pos(); popB(1.2); E.fx('splash', [q[0] - 100, q[1] + 40], { s: 1.0 }); } E.sfx('splat', { pitch: 1.6, gain: 0.6 }); twig.face('ouch', 0.05, 'lin', { eo: 0 }); twig.squash(0.25, 0.5); twig.tw({ lean: 0 }, 0.3, 'elastic'); twig.arms('down'); E.wait(0.8);
    twig.face('deadpan'); toCam(twig, 0.9); blow(1.5);
    E.music('tense'); twig.face('strain'); twig.arms('reach'); twig.tw({ lean: 0.38, x: LX + 24 }, 0.2, 'out'); E.wait(0.2); // push!
    twig.tw({ gait: 1 }, 0.1); twig.tw({ walk: twig.v('walk') + 6 }, 1.3, 'lin'); E.sfx('stretch'); twig.fx('sweat', { anchor: 'head' });
    for (let i = 0; i < 4; i++) E.at(i * 0.32, () => { E.sfx('scramble', { gain: 0.5 }); E.fx('dust', [LX - 50, TY], { s: 0.7, dir: -1, back: true }); });
    E.wait(1.3); twig.tw({ gait: 0 }, 0.1); twig.tw({ lean: 0 }, 0.2); twig.face('dizzy'); twig.voice('phew'); twig.arms('down'); E.wait(0.7);
    twig.turn('left'); twig.face('strain'); twig.tw({ lean: -0.34 }, 0.2, 'out'); twig.tw({ gait: 1 }, 0.1); twig.tw({ walk: twig.v('walk') - 5 }, 1.1, 'lin'); E.sfx('stretch', { pitch: 1.15 }); // with his back!
    for (let i = 0; i < 3; i++) E.at(i * 0.34, () => { E.sfx('scramble', { gain: 0.5 }); E.fx('dust', [LX - 60, TY], { s: 0.7, dir: -1, back: true }); });
    E.wait(1.1); twig.tw({ gait: 0 }, 0.1); E.music(null); twig.tw({ lean: -0.2, sy: 0.8 }, 0.4, 'io'); twig.face('sleepy', 0.3); twig.voice('phew'); E.wait(1.0);
    zf({ sm: 0.6, mo: 0.1 }); boulder.voice('mumble', { dur: 0.6, gain: 0.6 }); boulder.tw({ rot: -7 }, 0.9, 'io'); E.sfx('creak'); E.wait(0.5); twig.face('oh'); twig.look(-0.3, -1); E.wait(0.7); // Boulder leans back...
    boulder.tw({ rot: -13 }, 0.6, 'io'); E.sfx('creak', { pitch: 0.8 }); twig.face('scared'); twig.tw({ sx: 0.72, sy: 0.9, lean: 0, x: LX - 22 }, 0.6, 'io'); twig.jitter(3, 0.6); E.sfx('squeak'); E.wait(1.0);
    boulder.tw({ rot: 0, x: BX }, 0.32, 'in'); E.wait(0.3); E.sfx('thud'); E.cam.shake(18, 0.3); boulder.squash(0.12, 0.5); st.wobble(6, 1); E.mark('shove'); // ...and makes himself comfy. All of the rock is his now
    twig.set({ sx: 1, sy: 1 }); twig.face('shock', 0.05); twig.voice('wah'); twig.arcTo(900, GY, 150, 0.5, { spin: -360, sfx: 'thud' }); E.cam.wide(0.5); E.wait(0.5); twig.set({ spin: 0 }); twig.face('dizzy'); twig.turn('right');
    E.wait(0.5); zf(); boulder.voice('sigh', { gain: 0.6 }); E.wait(1.0);
    twig.shakeHead(2); E.wait(0.8); twig.face('oh'); twig.look(boulder); E.wait(0.5); twig.take('shock', { mark: false }); E.wait(0.9);
    twig.face('angry'); twig.hop(2, 50, 0.22); twig.voice('grumble', { dur: 0.7 }); E.wait(0.7);
    twig.walkTo(835, 0.3).w(); twig.turn('right'); twig.tw({ lean: -0.22 }, 0.25, 'out'); E.sfx('windup', { gain: 0.6 }); E.wait(0.3); twig.tw({ lean: 0.3 }, 0.07, 'snap'); E.sfx('bonk', { pitch: 1.6, gain: 0.7 }); // he kicks a pebble
    { const f = boulder.anchor('face', E.t + 0.4); peb.layer(2000); peb.arcTo(f[0] - 50, f[1] - 30, 160, 0.4, { land: false, spin: 540 }); E.wait(0.4); E.fx('impact', [f[0] - 60, f[1] - 30], { s: 0.4 }); }
    twig.tw({ lean: 0 }, 0.2); E.sfx('bonk', { pitch: 1.9, gain: 0.6 }); boulder.squash(0.05, 0.3); twig.face('gulp', 0.06); twig.arms('cover'); pile(peb, { dur: 0.6, h: 200, spin: 360, sfx: 'ting' }); E.wait(1.6); // oh no. Right on the head
    boulder.tw({ armR: 150 }, 0.3, 'io'); E.wait(0.3); boulder.osc('armR', 8, 5, 0.6); E.sfx('scratch', { gain: 0.5 }); E.wait(0.8); boulder.arms('down', 0.3, 'io'); boulder.voice('hmm', { gain: 0.6 }); E.wait(0.9);
    twig.arms('down'); twig.face('deadpan'); toCam(twig, 0.9); twig.face('think'); E.wait(0.6); twig.emote('idea'); twig.face('scheme'); E.wait(1.1);

    // =============== ACT 2: a tickle on the nose ===============
    E.mark('act2'); E.music('scheme'); twig.walkTo(720, 0.5).w(0.1); twig.turn('right');
    E.cam.to({ x: 1040, y: 560, zoom: 1.25 }, 0.5); twig.face('aim'); twig.set({ split: 1 }); twig.look(0.9, -0.5); E.wait(0.6); twig.tw({ split: 0 }, 0.1, 'big'); twig.sfx('blink'); E.wait(0.35);
    twig.tw({ lean: -0.3 }, 0.5, 'out'); E.sfx('windup', { gain: 0.5 }); E.wait(0.55); E.music(null);
    const lick = (d) => { twig.tw({ lean: 0.15 }, 0.08, 'snap'); twig.face('happy', 0.05, 'lin', { mo: 0.8 }); tg.shoot(nose(), 0.11); E.sfx('zip'); E.wait(0.11); if (bub.v('on') > 0.3) popB();
      tg.tip.jitter(12, d, 9); for (let i = 0; i < d / 0.3; i++) E.sfx('squeak', { dt: i * 0.3, pitch: 1.5 + 0.2 * (i % 3), gain: 0.4 }); boulder.jitter(2.5, d); };
    lick(1.4); zf({ sm: 1, mo: 0.4, bl: 0.7 }); boulder.voice('laugh', { dur: 1.0, gain: 0.5 }); boulder.bounce(5, 5, 1.1); E.wait(1.4); // tickle tickle: he giggles in his sleep
    boulder.tw({ armR: 160 }, 0.25, 'out'); E.wait(0.4); boulder.tw({ armR: 128 }, 0.06, 'snap'); E.wait(0.06); E.sfx('bonk', { pitch: 1.3 }); E.sfx('pat'); E.fx('impact', nose(), { s: 0.5 }); boulder.squash(0.06, 0.3); twig.face('ouch', 0.05); twig.jitter(8, 0.5); twig.voice('ow'); // swat!
    E.wait(0.5); boulder.arms('down', 0.4, 'io'); tg.retract(0.15); E.sfx('snap'); E.wait(0.15); twig.squash(-0.2, 0.4); twig.face('ouch', 0.05, 'lin', { tg: 1, mo: 0.6 }); twig.tw({ lean: 0 }, 0.2); E.wait(0.6);
    twig.arms([40, 40]); twig.osc('armR', 20, 6, 0.7); twig.osc('armL', 20, 6, 0.7, { ph: 2 }); E.sfx('pfft', { gain: 0.4, pitch: 1.5 }); zf(); blow(1.2); E.wait(1.0); twig.arms('down');
    twig.face('determined'); E.wait(0.4); zz(false); E.music('tense'); lick(2.2); E.cam.to({ x: 1140, y: 520, zoom: 1.35 }, 0.6); E.wait(0.5); // again, and longer
    const ah = (k) => { zf({ mo: 0.5 + k * 0.35, mw: 0.5, by: 0.3 + 0.2 * k, sm: 0 }, 0.15); boulder.tw({ sy: 1.05 + k * 0.05, sx: 0.98 - 0.015 * k, rot: 3 + 4 * k }, 0.45, 'out'); boulder.voice('gasp', { pitch: 0.85 + 0.12 * k, gain: 0.8 }); E.sfx('inflate', { gain: 0.35, pitch: 1 + k * 0.15 }); };
    ah(0); E.wait(0.8); twig.face('grin', 0.1, 'lin', { mo: 0.7 }); ah(1); E.wait(0.5); tg.retract(0.12); twig.face('scared'); twig.tw({ lean: 0 }, 0.1); E.wait(0.3); // ah... AH...
    E.cam.wide(0.4); twig.runTo(470, 0.4, { scramble: false }); ah(2); E.sfx('drumroll', { dur: 1.4, gain: 0.5 }); E.wait(0.75); twig.turn('right'); twig.arms('cover'); twig.tw({ sy: 0.72, sx: 1.2 }, 0.15, 'back'); twig.face('asleep', 0.1, 'lin', { sm: -0.5 });
    E.music(null); st.wobble(5, 1.2); E.wait(1.4);
    E.sfx('pfft', { gain: 0.7 }); boulder.tw({ sy: 1, sx: 1, rot: 0 }, 0.7, 'io'); zf({ sm: 0.4 }, 0.5); boulder.voice('sigh', { gain: 0.7 }); E.wait(1.1); blow(1.2); zz(true); // ...nothing
    twig.face('sus', 0.15); twig.tw({ sy: 1, sx: 1 }, 0.2, 'back'); twig.arms('down'); E.wait(0.7); twig.emote('?', 0.8); E.wait(0.9); twig.face('deadpan'); toCam(twig, 0.9);
    twig.face('angry'); E.music('sneak'); twig.walkTo(960, 1.3).w(0.05); twig.jumpTo(1105, TY, 150, 0.45); E.wait(0.75); E.music(null); // he goes for a closer look
    E.cam.to({ x: 1260, y: 500, zoom: 1.5 }, 0.5); twig.face('sus'); twig.look(0.7, -1); twig.tw({ lean: 0.25 }, 0.4); E.wait(0.9);
    twig.arms([12, 150]); E.wait(0.2); E.sfx('squeak', { pitch: 1.4 }); boulder.squash(0.03, 0.2); E.wait(0.5); E.sfx('squeak', { pitch: 1.6 }); boulder.squash(0.03, 0.2); E.wait(0.7); zz(false);
    E.mark('sneeze'); boulder.tw({ sy: 1.16, sx: 0.94, rot: 7 }, 0.14, 'out'); zf({ mo: 1.1, mw: 0.6 }, 0.1); twig.face('oh', 0.08); E.wait(0.16); // CHOO!
    boulder.tw({ sy: 0.82, sx: 1.14, rot: -9 }, 0.07, 'snap'); E.at(0.07, () => boulder.tw({ sy: 1, sx: 1, rot: 0 }, 0.6, 'elastic')); E.sfx('boom', { gain: 0.7 }); boulder.voice('yell', { dur: 0.35, pitch: 1.2 }); E.cam.wide(); E.cam.shake(40, 0.55);
    popB(); { const n = nose(); E.fx('poof', [n[0] - 140, n[1] + 40], { s: 1.9 }); for (let i = 0; i < 4; i++) E.at(i * 0.07, () => E.fx('lines', [760 - i * 150, GY - 330 + i * 50], { dir: -1, len: 700, h: 160 })); }
    twig.arms('up', 0.05); twig.face('shock', 0.04); twig.set({ lean: 0 }); twig.voice('scream', { dur: 0.6 }); twig.layer(900); twig.tw({ x: -420, y: GY - 260 }, 0.42, 'lin'); twig.tw({ spin: -900 }, 0.42, 'lin'); st.wobble(9, 1.4); tot.face('oh', 0.1);
    E.at(0.3, () => { E.fx('debris', [130, 740], { col: '#2f9a4f', n: 16, s: 1.3 }); E.sfx('swish'); }); E.at(0.75, () => { E.sfx('crash', { gain: 0.7 }); E.cam.shake(14, 0.3); E.sfx('tweet', { gain: 0.5, dt: 0.4 }); });
    E.wait(1.3); tot.face('asleep', 0.5); boulder.tw({ armR: 140 }, 0.3, 'io'); E.wait(0.3); boulder.osc('armR', 9, 4, 0.7); E.sfx('scratch', { gain: 0.4 }); zf({ sm: 0.7 }); E.wait(0.8); boulder.arms('down', 0.4, 'io'); boulder.voice('sigh', { gain: 0.6 }); blow(1.3); zz(true); E.wait(0.9);
    E.sfx('fall', { gain: 0.5 }); const orange = E.prop('orange', -120, 180); pile(orange, { dur: 1.0, h: 240, spin: 720, sfx: 'boing' }); E.wait(2.0); // the sneeze knocked an orange out of a tree. Guess where it lands
    E.music('sad'); twig.set({ x: -300, y: GY, spin: 0 }); twig.layer(0); skin(twig, 'leaf', 0); twig.turn('right'); twig.arms('down'); twig.face('dizzy'); // Twig comes back, by way of the bush
    const flower = E.prop('flower', 0, 0, { color: '#ff7fb5' }); flower.attach(twig, 'top', { dy: 8, scale: false }); flower.layer(3);
    twig.walkTo(600, 2.2); twig.osc('rot', 5, 1.1, 2.2); E.wait(2.4); E.music(null);
    twig.shake(9, 0.5, 14); twig.fx('debris', { col: '#2f9a4f', n: 14 }); E.sfx('swish'); skin(twig, 'green', 0.15); E.wait(0.7); twig.face('oh'); twig.look(0, -1); E.wait(0.6);
    twig.tw({ armR: 168 }, 0.15, 'back'); E.wait(0.2); flower.attach(twig, 'handR', { scale: false }); twig.tw({ armR: 80 }, 0.2); twig.look(0.6, 0.2); twig.face('deadpan'); E.wait(0.8);
    twig.face('angry'); twig.look(-1, 0); twig.tw({ armR: 165 }, 0.1, 'out'); E.wait(0.1); twig.tw({ armR: 30 }, 0.1, 'snap'); E.sfx('whoosh'); pile(flower, { dur: 1.0, h: 330, spin: 540 }); E.wait(0.5); twig.arms('down'); E.wait(1.4); // over his shoulder it goes
    E.mark('teddy'); E.music('tense'); twig.runTo(940, 0.5); E.wait(0.85); twig.jumpTo(1105, TY, 150, 0.4); E.wait(0.7); E.cam.to({ x: 1270, y: 470, zoom: 1.4 }, 0.4);
    twig.face('rage'); twig.arms('up'); twig.osc('armL', 24, 6, 1.1); twig.osc('armR', 24, 6, 1.1, { ph: 2 }); twig.hop(4, 50, 0.24); twig.voice('yell', { dur: 1.0 }); E.wait(1.1); E.music(null); zz(false); // WAKE UP!
    zf({ sm: 1, mo: 0.2, bl: 0.6 }); boulder.voice('ooh', { gain: 0.7 }); boulder.arms('hug', 0.25, 'out'); twig.face('oh', 0.08); twig.arms('down'); E.wait(0.45);
    boulder.arms('cover', 0.14, 'in'); twig.layer(900); twig.tw({ x: BX - 30, y: TY + 12 }, 0.14, 'in'); E.sfx('whoosh'); E.wait(0.14); // Boulder has found his teddy
    twig.attach(boulder, 'feet', { dx: 30, dy: 12, scale: false }); twig.layer(3); hug(true); popB(); E.sfx('squeak', { pitch: 0.8 }); twig.tw({ sx: 0.82, size: 0.84 }, 0.12, 'back'); twig.face('shock', 0.06, 'big'); boulder.squash(0.06, 0.4); E.cam.shake(6, 0.2); E.wait(0.9);
    E.music('lullaby'); boulder.osc('rot', 4, 0.55, 3.8); zf({ sm: 1, mo: 0.05, bl: 0.8 }); boulder.voice('aww', { gain: 0.7 }); twig.look(-0.4, -1); E.wait(1.2);
    for (const k of [0, 1]) { E.sfx('squeak', { pitch: 0.8 + k * 0.2 }); twig.tw({ sx: 0.7 }, 0.1, 'out'); E.at(0.12, () => twig.tw({ sx: 0.82 }, 0.3, 'elastic')); twig.face('ouch', 0.06, 'lin', { es: 1.3 }); E.wait(0.6); }
    twig.face('deadpan'); E.wait(0.5);
    boulder.tw({ sy: 0.94 }, 0.3, 'io'); zf({ mw: 0.3, mo: 0.15, sm: 0, bl: 0.9 }, 0.2); E.wait(0.35); E.sfx('kiss'); twig.fx('hearts', { anchor: 'head', dur: 1.8 }); twig.squash(0.12, 0.3); boulder.tw({ sy: 1 }, 0.3, 'io'); zf({ sm: 1, bl: 0.8 }); E.wait(0.4); // night night, teddy
    E.music(null); twig.tw({ turn: 0, lx: 0, ly: 0 }, 0.1); E.wait(0.5); E.mark('thumb'); E.wait(0.9); twig.tw({ turn: 0.55 }, 0.1);
    twig.face('strain'); twig.jitter(5, 0.9); E.sfx('stretch'); twig.tw({ sx: 0.6, sy: 1.3, red: 0.7 }, 0.9, 'in'); E.wait(0.9); // out he pops, like soap
    twig.detach(); hug(false); twig.layer(900); twig.set({ sx: 1, sy: 1, size: 1 }); twig.tw({ red: 0 }, 0.5); twig.face('shock', 0.05); E.sfx('pop'); E.sfx('slideUp', { gain: 0.5 }); twig.arcTo(700, GY, 520, 1.0, { spin: 720, sfx: 'thud' }); E.cam.wide(0.5);
    boulder.arms('hug', 0.2, 'back'); E.wait(1.0); twig.set({ spin: 0 }); twig.layer(0); twig.turn('right'); twig.face('dizzy'); twig.osc('rot', 6, 1.4, 0.9);
    zf({ sm: -0.6, ba: 1, by: 0.4 }); boulder.arms('cover', 0.3); E.wait(0.4); boulder.arms('hug', 0.3); boulder.voice('whimper', { gain: 0.6 }); E.wait(0.7); boulder.arms('cover', 0.3); zf({ sm: 0.6 }); boulder.voice('sigh', { gain: 0.6 }); E.wait(0.9); boulder.arms('down', 0.5, 'io'); blow(1.2); zz(true);
    twig.shake(6, 0.5); twig.face('ouch'); twig.tw({ armR: 130 }, 0.15); twig.osc('armR', 16, 6, 0.6); E.sfx('scratch', { gain: 0.4, pitch: 1.5 }); E.wait(0.8); twig.arms('down'); // he wipes the kiss off
    twig.face('angry'); E.wait(0.5); twig.face('think'); E.wait(0.6); twig.emote('idea'); twig.face('scheme'); E.wait(1.1);

    // =============== ACT 3: the lever ===============
    E.mark('act3'); E.music('scheme'); up(0.5); twig.think(plan3, 2.0); E.wait(2.2);
    twig.zipTo(-320).w(0.5); E.music('polka');
    const lever = E.prop('lever', 0, 0); lever.attach(twig, 'top', { dy: 34, scale: false }); lever.layer(3);
    twig.turn('right'); twig.arms('carry'); twig.face('strain'); twig.walkTo(600, 2.4); lever.osc('rot', 3, 1.3, 2.4); twig.voice('grumble', { dur: 0.8, dt: 0.8 }); E.wait(2.5); // a very long log
    twig.face('determined'); twig.tw({ armL: 165, armR: 165 }, 0.12); lever.detach(); lever.set({ rot: 0 }); lever.layer(-200); lever.arcTo(FX, GY, 160, 0.5, { land: false }); E.sfx('whoosh'); E.wait(0.5);
    lever.set({ fulc: 1, tilt: 0.56 }); E.fx('poof', [FX, GY - 50], { s: 1.3 }); E.sfx('thud'); E.sfx('creak'); E.cam.shake(8, 0.2); twig.arms('hips'); twig.face('smug'); E.music(null); E.sfx('tada', { gain: 0.5 }); E.wait(1.2); // one end under Boulder, a stone in the middle
    E.music('stroll'); twig.arms('down'); twig.face('determined'); { const p = lever.anchor('endL'); twig.jumpTo(p[0] + 16, p[1], 240, 0.55); } E.wait(0.7);
    twig.attach(lever, 'endL', { dx: 16, scale: false, rot: false }); twig.layer(3); lever.osc('tilt', 0.06, 5, 0.5, { decay: 1 }); E.sfx('creak'); twig.turn('right'); // one: jump on
    E.music(null); twig.look(1, 0.2); E.wait(0.9); twig.hop(3, 60, 0.26); for (let i = 1; i <= 3; i++) E.at(i * 0.26, () => { E.sfx('pat', { at: 520 }); lever.osc('tilt', 0.04, 6, 0.25, { decay: 1 }); }); E.wait(1.2);
    twig.face('deadpan'); E.sfx('tick'); E.at(0.45, () => E.sfx('tick')); toCam(twig, 1.1);
    twig.face('think'); E.wait(0.6); twig.look(0, 1); E.wait(0.4); twig.emote('idea', 0.9); twig.face('scheme'); E.wait(1.0); // too light? Then be a stone
    strain(0.9); skin(twig, 'stone', 0.1); E.sfx('clang', { gain: 0.4, pitch: 0.7 }); E.sfx('ding'); twig.squash(0.2, 0.4); twig.face('grin'); E.music('tense');
    lever.tw({ tilt: -1 }, 1.0, 'in'); boulder.tw({ y: TY - 62, rot: 10 }, 1.0, 'in'); E.sfx('creak', { pitch: 0.7 }); E.sfx('stretch', { dt: 0.4 }); E.wait(1.0); // heavy as a rock: down he goes, and up goes Boulder
    E.sfx('thud'); E.cam.shake(16, 0.3); st.wobble(8, 1.6); twig.squash(0.2, 0.4); E.mark('lift'); E.music(null); E.wait(0.6);
    E.fx('sparkle', [1190, TY - 20], { n: 8, r: 150, dur: 1.4 }); E.sfx('sparkle'); twig.face('star', 0.1, 'big'); twig.look(1, -0.1); E.wait(1.1); // there it is!
    E.music('heroic'); twig.cheer(1.2); E.wait(1.3);
    E.music(null); skin(twig, 'green', 0.12); E.sfx('pop', { pitch: 1.3 }); twig.face('happy'); E.wait(0.5); twig.look(0, 1); twig.face('oh'); twig.arms([60, 60]); E.wait(0.7); // cheering is hard while being a stone. Oh
    lever.osc('tilt', 0.03, 7, 0.6); E.sfx('creak', { pitch: 1.3 }); twig.face('gulp', 0.08); twig.arms('down'); E.wait(0.6); twig.face('deadpan'); twig.tw({ turn: 0, lx: 0, ly: 0 }, 0.08); E.wait(0.8);
    boulder.tw({ y: TY, rot: 0 }, 0.16, 'in'); lever.tw({ tilt: 0.56 }, 0.16, 'in'); E.wait(0.16); E.mark('catapult');
    E.sfx('crash'); E.sfx('spring'); E.cam.shake(40, 0.55); boulder.squash(0.2, 0.5); st.wobble(10, 1.6); E.fx('dust', [BX, TY], { s: 1.8 }); twig.tw({ turn: 0.55 }, 0); twig.face('shock', 0.04); twig.voice('wah'); twig.arms('up', 0.05); twig.launch(-260, { dur: 0.6 });
    const stone = E.prop('rock', FX, GY, { size: 0.72 }); stone.rollTo(-300, 1.4, 'in'); E.sfx('roll', { dur: 1.2, gain: 0.4 }); lever.set({ fulc: 0, tilt: 0, y: GY - 88 }); pile(lever, { dur: 1.0, h: 380, spin: -540, sfx: 'thud' }); // the log goes up too
    E.wait(2.0); boulder.voice('hmm', { gain: 0.6 }); zf({ sm: 0.5 }); E.wait(0.6);
    twig.layer(0); twig.dropIn(640); E.wait(0.9); twig.turn('right'); twig.arms('down'); twig.faint(); twig.fx('stars', { anchor: 'head', dur: 2 }); E.at(0.5, () => E.sfx('tweet', { gain: 0.5 })); E.wait(1.7);
    twig.getUp(); twig.face('dizzy'); twig.osc('rot', 6, 1.5, 0.8); E.wait(1.0);

    // =============== ACT 4: a second, better rock ===============
    E.mark('act4'); E.music('scheme'); twig.face('angry'); twig.look(1, -0.2); E.wait(0.6);
    twig.face('think'); E.wait(0.6); twig.think(plan4, 2.2); E.wait(2.4); twig.snicker(1.0); E.wait(1.1); // if he likes rocks so much...
    strain(0.8); skin(twig, 'stone', 0.1); E.sfx('ding'); twig.squash(-0.2, 0.3); twig.face('grin'); E.wait(0.7);
    twig.zipTo(-320).w(0.4); const pillow = E.prop('pillow', 0, 0); pillow.attach(twig, 'top', { dy: 10, scale: false }); pillow.layer(3); twig.zipTo(800).w(0.3); twig.turn('right'); E.sfx('pop'); pillow.squash(0.3, 0.4); E.wait(0.6); // ...here is one with a pillow
    twig.tw({ sy: 0.62, sx: 1.34 }, 0.2, 'back'); twig.arms('cover'); twig.face('asleep', 0.1, 'lin', { sm: 0 }); E.sfx('pop', { pitch: 0.8 }); E.music(null); E.wait(1.1);
    twig.face('sus', 0.15); twig.look(1, -0.6); E.wait(0.7); twig.tw({ armR: 160 }, 0.15); for (const k of [0, 1]) E.at(0.2 + k * 0.28, () => { pillow.squash(0.3, 0.3); E.sfx('pat', { gain: 0.5, pitch: 0.8 }); }); twig.voice('hum', { dur: 0.8 }); E.wait(1.0); twig.arms('cover'); twig.face('asleep', 0.1, 'lin', { sm: 0 }); E.wait(0.5); // pat pat: so soft
    zz(false); boulder.tw({ armL: 50 }, 0.4, 'io'); E.wait(0.4); boulder.osc('armL', 10, 4, 0.5); E.sfx('click', { pitch: 0.8 }); E.sfx('click', { pitch: 0.8, dt: 0.25 }); E.wait(0.6); zf({ sm: -0.5, ba: 0.6 }); boulder.voice('hmm', { gain: 0.7 }); E.wait(0.8); // Boulder pats his own bed: hard
    boulder.arms('down', 0.3); boulder.tw({ rot: -6 }, 0.5, 'io'); zf({ sm: 1, bl: 0.5 }); boulder.voice('ooh', { gain: 0.7 }); E.wait(0.7);
    twig.face('sus', 0.1); twig.look(1, -0.5); E.wait(0.4); twig.face('grin', 0.1); E.wait(0.5); twig.face('asleep', 0.08, 'lin', { sm: 0.6 }); // it is working!
    boulder.tw({ rot: 0 }, 0.2); boulder.squash(0.2, 0.3); E.wait(0.2); boulder.arcTo(1190, TY, 60, 0.4, { sfx: 'thud' }); E.at(0.4, () => { E.cam.shake(14, 0.25); st.wobble(6, 0.8); }); E.wait(1.0); // scoot...
    twig.face('scared', 0.08); twig.look(1, -0.8); E.sfx('heartbeat'); E.sfx('heartbeat', { dt: 0.4 }); E.wait(0.7); twig.face('asleep', 0.05, 'lin', { sm: -0.4 }); // ...that is a LOT of capybara
    boulder.squash(0.2, 0.3); E.wait(0.2); boulder.arcTo(800, GY - 104, 150, 0.55, { land: false }); E.wait(0.55); E.mark('sat');
    E.sfx('crash'); E.sfx('squeak', { pitch: 0.6 }); E.cam.shake(36, 0.5); boulder.squash(0.25, 0.6); st.wobble(9, 1.4); twig.tw({ sy: 0.44, sx: 1.56 }, 0.06, 'out'); twig.arms('down', 0.05); twig.face('shock', 0.05, 'big'); E.fx('dust', [800, GY], { s: 2 }); E.fx('ring', [800, GY], { flat: true, s: 2 });
    pillow.detach(); pile(pillow, { dur: 0.9, h: 260, spin: 360, sfx: 'pop' });
    E.wait(1.5); zf({ sm: 0.9 }); boulder.voice('sigh', { gain: 0.7 }); blow(1.2); zz(true); boulder.squash(0.06, 0.4); E.sfx('squeak', { pitch: 0.7 }); twig.tw({ sy: 0.4 }, 0.1); E.wait(1.0);
    E.fx('sparkle', [RX, TY - 30], { n: 10, r: 260, dur: 1.6 }); E.sfx('magic', { gain: 0.6 }); twig.look(1, -0.2); twig.face('plead', 0.2); E.cam.to({ x: 1040, y: 500, zoom: 1.15 }, 0.6); E.wait(1.1); // and over there: the rock. Empty
    twig.arms([12, 110]); twig.osc('armR', 8, 5, 0.8); twig.voice('whimper'); E.wait(1.0); twig.arms('down'); twig.face('deadpan'); toCam(twig, 1.0);
    twig.face('strain'); twig.jitter(5, 0.9); E.sfx('stretch'); E.sfx('scramble', { gain: 0.5 }); E.wait(0.9);
    twig.tw({ x: 500 }, 0.25, 'out'); E.sfx('pop'); E.sfx('zip', { gain: 0.5 }); E.wait(0.1); boulder.fallTo(GY, 0.16, { squash: 0.2, shake: 16 }); E.wait(0.4); twig.tw({ sy: 1, sx: 1 }, 0.4, 'elastic'); twig.face('dizzy'); st.wobble(6, 1); E.wait(0.8); // out!
    twig.turn('right'); twig.face('oh'); twig.look(1, -0.2); E.wait(0.5); twig.face('star', 0.1, 'big'); twig.sfx('sparkle'); E.wait(0.6); skin(twig, 'green', 0.2); E.music('heroic'); up(0.6);
    twig.layer(-500); twig.runTo(1040, 0.55, { skid: false }); E.wait(0.9); twig.layer(0); twig.jumpTo(1440, TY, 220, 0.5); E.wait(0.75); twig.cheer(0.9); E.wait(1.0); E.music('love'); // MINE!
    twig.tw({ rot: -90, y: TY - 92, x: 1530 }, 0.35, 'back'); twig.arms('out'); twig.face('zen', 0.3); E.sfx('pop', { pitch: 0.8 }); E.wait(0.6); twig.voice('phew'); E.fx('sparkle', [1400, TY - 170], { n: 6, r: 200, dur: 1.5 }); E.wait(1.8); // aaah
    zz(false); zf({ sm: -0.5, ba: 0.6 }); boulder.arms([60, 60], 0.3); boulder.osc('armL', 14, 3, 0.9); boulder.osc('armR', 14, 3, 0.9, { ph: 2 }); E.sfx('pat', { at: 800 }); E.sfx('pat', { at: 800, dt: 0.4 }); boulder.voice('hmm', { gain: 0.7 }); E.wait(1.1); // this bed has gone flat
    boulder.arms('down'); E.music(null); boulder.turn('right'); boulder.hop(1, 30, 0.3); E.wait(0.4); boulder.walkTo(1130, 1.8); for (let i = 0; i < 4; i++) E.at(0.22 + i * 0.45, () => E.cam.shake(9, 0.2)); st.wobble(5, 1.8); // sleep-walking home
    E.at(0.5, () => { twig.set({ split: 1 }); twig.face('sus', 0.1); twig.look(-1, 0); }); E.at(1.2, () => { twig.tw({ split: 0 }, 0.1); twig.face('gulp', 0.08); });
    E.wait(1.9); boulder.squash(0.2, 0.3); E.wait(0.2); boulder.arcTo(BX, TY, 190, 0.6, { land: false }); twig.face('deadpan', 0.08); twig.tw({ turn: 0, lx: 0, ly: 0 }, 0.08); E.sfx('fall', { gain: 0.4 }); E.wait(0.6); E.mark('wham');
    twig.set({ rot: 0, y: TY, x: BX + 20, turn: 0.55 }); twig.tw({ sy: 0.1, sx: 1.9 }, 0.05, 'out'); twig.face('ko', 0.05); twig.arms('down', 0.05); E.sfx('crash'); E.sfx('splat'); E.cam.shake(40, 0.55); boulder.squash(0.28, 0.6); boulder.turn('left'); st.wobble(10, 1.6); E.fx('ring', [BX, TY], { flat: true, s: 2 });
    E.wait(1.3); zf({ sm: 0.9 }); boulder.voice('sigh', { gain: 0.7 }); blow(1.2); zz(true); E.wait(1.2);
    twig.jitter(3, 0.6); E.sfx('squeak'); E.wait(0.6); twig.tw({ x: 1090 }, 0.5, 'out'); E.sfx('slideDown', { gain: 0.4 }); E.wait(0.6); // a very flat chameleon slides out...
    twig.tw({ sy: 0.14, sx: 1.5 }, 0.2); twig.tw({ x: 860, y: GY }, 1.4, 'io'); twig.osc('rot', 16, 1.1, 1.4); E.sfx('wobble'); E.wait(1.5); twig.unflatten(); E.wait(0.6); twig.face('dizzy'); twig.osc('rot', 6, 1.5, 0.8); E.wait(0.9); // ...and floats down like a leaf

    // =============== ACT 5: the wake-up band ===============
    E.mark('act5'); twig.turn('right'); twig.rage(1.3); E.wait(1.4); twig.calm(0.3); twig.face('angry'); E.wait(0.4); twig.emote('idea'); twig.face('scheme'); E.wait(1.0);
    E.music('sneak'); twig.zipTo(-320).w(0.4); const clock = E.prop('clock', 0, 0, { size: 0.8 }); twig.hold(clock, 'R', { arm: 80, scale: false }); twig.turn('right');
    twig.sneakTo(940, 2.0); for (let i = 0; i < 4; i++) E.sfx('tick', { dt: 0.25 + i * 0.5 }); E.wait(2.1); twig.jumpTo(1105, TY, 150, 0.45); E.wait(0.8); E.music(null); E.cam.to({ x: 1270, y: 480, zoom: 1.35 }, 0.5);
    twig.face('scheme'); twig.tw({ armR: 150 }, 0.3, 'back'); E.wait(0.5); twig.tw({ armL: -50 }, 0.15); twig.face('grin'); E.wait(0.6); // right by his ear. Fingers in ours
    zz(false); clock.tw({ ring: 1 }, 0.05); E.sfx('alarm', { dur: 1.55 }); twig.jitter(4, 1.5); st.wobble(4, 1.5); tot.face('oh', 0.1); E.wait(0.5);
    zf({ sm: -0.6, ba: -0.4 }); boulder.voice('grumble', { dur: 0.6, gain: 0.7 }); boulder.tw({ armR: 168 }, 0.4, 'io'); E.wait(0.7); twig.look(0.4, -1); twig.face('oh', 0.08); E.wait(0.3);
    boulder.tw({ armR: 96 }, 0.07, 'snap'); E.wait(0.07); clock.set({ ring: 0 }); clock.tw({ sy: 0.35, sx: 1.3 }, 0.05); E.sfx('clang'); E.sfx('ding', { pitch: 0.7 }); twig.bonk(); twig.arms('down', 0.05); E.mark('snooze'); // snooze
    E.wait(0.5); boulder.arms('down', 0.4, 'io'); zf({ sm: 0.7 }); tot.face('asleep', 0.5); E.wait(0.5); E.sfx('spring'); clock.detach(); pile(clock, { dur: 0.8, h: 240, spin: 360, sfx: 'ding' }); boulder.voice('sigh', { gain: 0.6 }); zz(true);
    E.wait(1.0); E.cam.to({ x: 960, y: 420, zoom: 1 }, 0.6); twig.arcTo(930, GY, 90, 0.45, { sfx: 'thud' }); E.wait(1.2);
    E.mark('band'); twig.face('angry'); twig.shakeHead(2); E.wait(0.8); twig.face('determined'); twig.zipTo(-320).w(0.3); // louder!
    const gram = E.prop('gramophone', -130, GY, { size: 0.8, layer: -20 }); E.music('stroll'); twig.turn('right'); twig.arms('reach'); twig.face('strain'); twig.walkTo(400, 2.3); gram.tw({ x: 590 }, 2.3, 'io'); E.sfx('roll', { dur: 2.2, gain: 0.4 }); E.wait(2.4);
    twig.face('scheme'); E.music(null); twig.arms([12, 95]); twig.osc('armR', 26, 4, 1.2); for (let i = 0; i < 5; i++) E.sfx('click', { dt: i * 0.24, pitch: 0.9 + i * 0.12 }); E.wait(1.3); // wind it up
    twig.arms('cover'); twig.face('grin'); E.wait(0.5); E.sfx('scratch'); E.wait(0.3); gram.tw({ play: 1 }, 0.2); E.music('polka'); E.fx('notes', gram, { anchor: 'horn', dur: 4 }); zz(false);
    const BT = 60 / 132, beat = (n, who) => { for (let i = 0; i < n; i++) E.at(i * BT, () => { E.cam.shake(8, 0.15); E.sfx('thump', { gain: 0.5, at: who }); twig.imp_({ k: 'hop', amp: 26, dur: BT * 0.8 }); }); };
    E.wait(BT * 2); zf({ sm: 0.8 }); boulder.bounce(8, 1 / BT, BT * 4); E.wait(BT * 4); twig.arms('down'); twig.face('oh'); twig.look(boulder); // a foot starts tapping...
    boulder.osc('rot', 4, 0.5 / BT, BT * 4); boulder.osc('armL', 25, 1 / BT, BT * 4); boulder.osc('armR', 25, 1 / BT, BT * 4, { ph: 3 }); boulder.bounce(10, 1 / BT, BT * 4); E.fx('notes', gram, { anchor: 'horn', dur: 9 }); E.wait(BT * 4);
    E.mark('dance'); zf({ sm: 1, mo: 0.5 }); boulder.dance(BT * 8, 132); st.wobble(8, BT * 8); beat(8, boulder); E.wait(BT * 2); twig.emote('?', 0.8); E.wait(BT * 3); twig.face('deadpan'); toCam(twig, BT * 3 - 0.2); // ...and he dances. In his sleep
    boulder.arcTo(1170, GY, 150, 0.5, { sfx: 'thud' }); E.at(0.5, () => E.cam.shake(20, 0.3)); E.wait(0.5); boulder.dance(BT * 6, 132); boulder.tw({ x: 1130 }, BT * 6, 'lin'); st.wobble(8, BT * 6); beat(6, boulder);
    E.wait(BT * 2); twig.face('star', 0.1, 'big'); twig.look(1, -0.3); twig.sfx('sparkle'); E.wait(BT * 2); twig.face('determined'); E.wait(BT * 2); // the rock is free again! Run!
    twig.runTo(840, 0.35, { scramble: false, skid: false }); E.wait(0.3); twig.attach(boulder, 'handR', { dy: 150, scale: false, rot: false }); twig.layer(3); twig.set({ lean: 0, gait: 0 }); twig.face('shock', 0.05, 'big'); E.sfx('pop'); E.music('disco'); E.mark('partner'); // every dancer needs a partner
    const B2 = 60 / 124; boulder.dance(B2 * 8, 124); boulder.tw({ x: 1180 }, B2 * 8, 'io'); st.wobble(9, B2 * 8); twig.tw({ spin: 1440 }, B2 * 8, 'lin'); twig.voice('scream', { dur: 1.0 }); for (let i = 0; i < 8; i++) E.at(i * B2, () => { E.cam.shake(8, 0.15); E.sfx('thump', { gain: 0.5, at: boulder }); });
    E.wait(B2 * 4); twig.face('dizzy'); E.wait(B2 * 4);
    boulder.arms('up', 0.15, 'back'); twig.detach(); twig.layer(1500); twig.set({ spin: 0 }); { const h = boulder.anchor('handR', E.t + 1.0); twig.arcTo(h[0], h[1] + 30, 380, 1.0, { spin: 720, land: false }); } E.sfx('whistleUp', { gain: 0.5 }); // the big finish
    for (let i = 0; i < 4; i++) E.at(i * 0.2, () => { boulder.turn(i % 2 ? 'left' : 'right'); E.sfx('whoosh', { gain: 0.4 }); }); boulder.bounce(20, 5, 0.8); E.wait(1.0);
    twig.set({ spin: 0 }); twig.attach(boulder, 'handR', { dy: 30, scale: false, rot: false }); twig.layer(8); E.music(null); gram.tw({ play: 0 }, 0.3); E.sfx('rimshot'); E.sfx('tada', { gain: 0.6 }); E.fx('confetti', [960, 260]); zf({ sm: 1, mo: 0.8 }); boulder.squash(0.12, 0.4); E.mark('tada'); E.wait(1.5);
    zf({ mo: 1.2 }, 0.3); boulder.voice('yawn', { gain: 0.8 }); E.wait(0.9); zf(); boulder.arms('down', 0.4, 'io'); twig.detach(); twig.layer(0); twig.fallTo(GY, 0.3); twig.face('dizzy'); E.wait(0.6); zz(true); // and back to bed
    boulder.turn('right'); boulder.walkTo(1210, 0.7); st.wobble(5, 1.0); E.wait(0.9); boulder.squash(0.2, 0.3); E.wait(0.2); boulder.arcTo(BX, TY, 190, 0.6, { sfx: 'thud' }); E.at(0.6, () => { E.cam.shake(22, 0.35); boulder.turn('left'); st.wobble(8, 1.2); }); E.wait(1.2); blow(1.2);
    twig.osc('rot', 8, 1.3, 1.4); twig.walkTo(760, 1.4); E.wait(1.5); twig.turn('right'); twig.faint(); E.wait(1.0); // Twig has had enough

    // =============== THE BEST BED IN THE JUNGLE ===============
    E.mark('ending'); E.music('sad'); E.cam.to({ x: twig.v('x') + 60, y: 640, zoom: 1.4 }, 0.8); E.wait(1.8); twig.getUp(); twig.face('sleepy'); twig.arms('down'); E.wait(0.7); twig.look(1, -0.4); E.wait(0.8); twig.voice('sigh'); twig.squash(0.1, 0.6); E.wait(1.0);
    twig.voice('yawn'); twig.arms('up', 0.3); twig.face('sleepy', 0.2, 'io', { mo: 1, eo: 0.15 }); twig.squash(-0.15, 0.7); E.wait(1.1); twig.arms('down'); twig.face('sleepy'); E.wait(0.4);
    E.cam.to({ x: 960, y: 420, zoom: 1 }, 1.0); E.music(null); twig.tw({ lean: 0.14 }, 0.3); twig.walkTo(960, 1.4).w(0.1); twig.tw({ lean: 0 }, 0.2); twig.jumpTo(1105, TY, 140, 0.45); E.wait(0.9); // too tired to fight
    E.cam.to({ x: 1270, y: 520, zoom: 1.45 }, 0.8); twig.tw({ lean: 0.3 }, 0.5, 'io'); E.wait(0.5); boulder.squash(0.04, 0.5); E.sfx('pfft', { gain: 0.3, pitch: 1.4 }); twig.face('oh', 0.15); E.wait(0.9); // he flops against Boulder... soft. And warm
    twig.arms([12, 95]); tap(2, 0.3); twig.face('smile', 0.3); twig.tw({ bl: 0.8 }, 0.5); E.wait(0.8); twig.look(0.5, -1); E.wait(0.8);
    E.music('lullaby'); twig.arms('down'); twig.tw({ lean: 0 }, 0.2); twig.squash(0.25, 0.25); E.wait(0.2); twig.layer(900); twig.arcTo(BX - 30, TY + 12, 120, 0.5, { land: false }); E.wait(0.5); E.mark('snuggle');
    twig.attach(boulder, 'feet', { dx: 30, dy: 12, scale: false }); twig.layer(3); twig.tw({ size: 0.84 }, 0.2); bub.tw({ on: 0.7 }, 0.5); twig.squash(0.2, 0.4); boulder.squash(0.05, 0.5); E.sfx('pop', { pitch: 0.8, gain: 0.6 }); twig.face('happy', 0.3); E.wait(0.8);
    twig.squash(0.12, 0.4); twig.tw({ sy: 0.92, sx: 1.06 }, 0.5, 'io'); twig.face('sleepy', 0.4); E.wait(0.9); // much better than a rock
    zf({ sm: 1, bl: 0.6 }); boulder.voice('hmm', { gain: 0.5 }); boulder.arms('cover', 0.6, 'io'); E.wait(0.6); hug(true); twig.face('sus', 0.15); twig.look(0, 1); E.wait(0.7); twig.face('smile', 0.3); twig.voice('aww', { gain: 0.6 }); E.wait(0.9);
    twig.tw({ bl: 0.9 }, 0.8); twig.face('asleep', 0.8, 'io', { sm: 0.8 }); twig.fx('hearts', { anchor: 'head', dur: 1.4 }); E.sfx('harp', { gain: 0.4 }); E.wait(1.6); // goodnight, Twig
    const tb = E.prop('snot', 0, 0, { size: 0.5, ph: 0.5, on: 0 }); tb.attach(twig, 'mouth', { dx: 10, dy: -22, scale: false }); tb.layer(5); tb.tw({ on: 1 }, 1.2, 'out');
    const tb2 = E.prop('snot', 0, 0, { size: 0.32, ph: 0.25, on: 0 }); tb2.attach(tot, 'mouth', { dx: 4, dy: 0, scale: false }); tb2.layer(5); tb2.tw({ on: 1 }, 1.6, 'out');
    { const d0 = Math.ceil((E.t - SN0) / PER) * PER + SN0 - E.t; for (let k = 0; k < 3; k++) { E.at(d0 + k * PER + PER / 2, () => twig.voice('snore', { gain: 0.4 })); E.sfx('tweet', { dt: d0 + k * PER + PER * 0.85, gain: 0.22, pitch: 1.6 }); } } // three snores, taking turns
    E.cam.to({ x: 1300, y: 400, zoom: 1.08 }, 6, 'io'); boulder.fx('zzz', { anchor: 'head', dur: 7, dx: -60 }); E.wait(8.2); zz(false);

    // =============== SUNSET: what became of the rock ===============
    E.mark('sunset'); E.scene('bank', { time: 'sunset', tr: 'fade' }); E.music('chill'); E.prop('bush', 120, 905);
    const rock2 = E.prop('sunrock', RX, GY, { flat: 1 }); rock2.layer(-600);
    const b2 = E.add('boulder', BX, GY - 22, { dir: -1, face: 'asleep' }), on = (p, u) => { p.attach(u, 'top', { scale: false }); p.layer(3); return p; };
    const o2 = on(E.prop('orange', 0, 0), b2), l2 = on(E.prop('lever', 0, 0), o2), p2 = on(E.prop('pillow', 0, 0), l2), t2 = on(E.add('twig', 0, 0, { face: 'asleep' }), p2), tot2 = on(E.add('tot', 0, 0, { face: 'asleep' }), t2);
    t2.set({ sy: 0.86, sx: 1.08 }); t2.arms('cover', 0); t2.face('asleep', 0, 'lin', { sm: 0.8 });
    const bub2 = E.prop('snot', 0, 0); bub2.attach(b2, 'mouth', { dx: 40, dy: -50, scale: false }); bub2.layer(4); const tb3 = E.prop('snot', 0, 0, { size: 0.5, ph: 0.5 }); tb3.attach(t2, 'mouth', { dx: 10, dy: -22, scale: false }); tb3.layer(5);
    const wob = (a, d) => [o2, l2, p2].forEach((p, i) => p.osc('rot', a * (1 - i * 0.25), 1.1, d, { ph: i * 0.9 }));
    E.cam.cut({ x: BX - 20, y: 330, zoom: 1.25 }); E.wait(0.8); b2.voice('snore', { gain: 0.5 }); E.wait(1.4); t2.voice('snore', { gain: 0.4 }); E.wait(1.6);
    bub2.set({ on: 0 }); E.sfx('pop', { pitch: 1.5 }); b2.squash(-0.06, 0.4); b2.face('sleepy', 0.5, 'io'); E.wait(0.9); b2.sfx('blink'); E.wait(0.6); // pop. Good morning. Well, good evening
    b2.voice('yawn'); b2.arms('up', 0.5, 'io'); b2.face('sleepy', 0.3, 'io', { mo: 1.2, eo: 0.1 }); b2.tw({ sy: 1.07 }, 0.6, 'io'); wob(5, 1.6); E.wait(1.3); b2.arms('down', 0.4, 'io'); b2.tw({ sy: 1 }, 0.4, 'io'); b2.face('chill', 0.4, 'io'); E.wait(0.8);
    b2.look(-1, 0); E.wait(0.6); b2.look(1, 0); E.wait(0.6); b2.tw({ ly: -1, lx: 0 }, 0.2); b2.emote('?', 0.9); E.wait(1.0); b2.arms('shrug', 0.2); E.wait(0.7); b2.arms('down'); b2.face('happy', 0.3); E.wait(0.6); // something on my head? Never mind
    E.music('stroll'); b2.hop(1, 26, 0.3); E.wait(0.35); b2.walkTo(820, 3.2); E.cam.to({ x: 820 }, 3.2, 'io'); wob(4, 3.3); for (let i = 0; i < 6; i++) E.at(0.27 + i * 0.53, () => E.cam.shake(7, 0.2)); E.wait(3.3);
    E.music(null); E.sfx('crack', { at: RX }); E.wait(0.4); b2.face('oh', 0.1); b2.emote('?', 0.7); E.wait(0.8); b2.turn('right'); wob(3, 1); E.wait(0.5);
    E.cam.to({ x: 960, y: 400, zoom: 1 }, 0.7); E.wait(0.9); E.cam.cut({ x: RX, y: 740, zoom: 1.7 }); E.mark('flat'); E.sfx('fail', { gain: 0.5 }); E.fx('dust', [RX - 250, GY], { s: 1.2 }); E.fx('dust', [RX + 250, GY], { s: 1.2 }); E.wait(1.0); E.sfx('crack', { gain: 0.6 }); rock2.squash(0.3, 0.4); E.fx('debris', [RX + 372, GY - 10], { col: '#a9b3c9', n: 5, s: 0.6 }); E.wait(1.1); E.cam.cut({ x: 960, y: 400, zoom: 1 }); // flat as a pancake
    b2.face('gulp', 0.1); E.wait(0.6); b2.face('deadpan'); toCam(b2, 1.1); b2.face('whistle', 0.2); b2.voice('hum', { dur: 1.4, gain: 0.6 }); b2.turn('left'); b2.sneakTo(600, 2.4); wob(4, 2.4); E.wait(2.6); // nothing to see here
    E.cam.to({ x: 640, y: 250, zoom: 1.45 }, 0.9); E.wait(1.0); t2.face('sus', 0.2); t2.set({ split: 1 }); t2.look(-1, 0.6); t2.sfx('blink'); E.wait(1.0); // one eye opens, up on top
    t2.tw({ split: 0 }, 0.1); t2.face('oh', 0.1); E.wait(0.6); t2.face('deadpan'); toCam(t2, 1.0); t2.arms('shrug', 0.2); E.wait(0.5); t2.arms('cover', 0.3); t2.face('asleep', 0.5, 'io', { sm: 0.9 }); t2.squash(0.12, 0.5); E.music('lullaby'); t2.voice('aww', { gain: 0.5 }); E.wait(1.6); // who needs a rock?
    E.end(t2);
  },
};
