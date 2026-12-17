// Twig & Boulder, episode 5: Tot's Egg
module.exports = {
  title: "Tot's Egg",
  description: 'Tot the little bird has to pop out for a minute, so Twig the chameleon gets a very important job: watch the egg. One yawn and one giant sneeze from Boulder later, the egg is bouncing through the jungle, floating down the river and landing on the head of a very big, very sleepy bird... with Twig always one step behind.',
  tags: 'twig and boulder, funny cartoon, cartoon for kids, no dialogue cartoon, chameleon cartoon, capybara, egg, baby chick, babysitter, slapstick, funny animation, kids cartoon, silent cartoon, tiny wiggle tv',
  thumb: { t: 198.0, text: 'EGG|SITTER!', pos: 'top' },
  build(E, T) {
    const GY = T.GY, K = T.K, INK = K.INK, TAU = Math.PI * 2, { skin, tongue, stack, clamp, hash } = T;
    const BX = 520, PX = 1200, WCOL = '#4fbde8'; // Boulder, Twig's sentry post, river water
    const toCam = (who, s) => { who.tw({ turn: 0, lx: 0, ly: 0 }, 0.1); E.wait(s); who.tw({ turn: 0.55 }, 0.1); }; // a look straight at the audience
    const salute = (who, p = 1) => { who.face('determined', 0.08); who.arms([12, 160], 0.1, 'big'); who.tw({ lean: 0 }, 0.1); who.squash(-0.22, 0.4); E.sfx('click', { pitch: p }); };

    // =============== things only this episode needs ===============
    T.SK.plum = { body: '#b06fd8', belly: '#ffe9b8', dark: '#7f3fae', pat: null };
    T.SK.chick = { body: '#ffd84a', belly: '#fff6c9', dark: '#e2a81c', pat: null };
    const eggPath = (q) => { q.beginPath(); q.moveTo(0, -88); q.bezierCurveTo(27, -88, 37, -42, 35, -27); q.bezierCurveTo(32, -5, 14, 0, 0, 0); q.bezierCurveTo(-14, 0, -32, -5, -35, -27); q.bezierCurveTo(-37, -42, -27, -88, 0, -88); q.closePath(); };
    const speckles = (c) => { for (const [x, y, r] of [[-14, -62, 6], [12, -70, 4], [17, -40, 7], [-19, -30, 5], [-2, -16, 4], [2, -48, 3]]) K.ell(c, x, y, r, r * 0.85, '#59b8e8'); K.ell(c, -13, -72, 7, 4, 'rgba(255,255,255,.8)', null, 0, -0.5); };
    const ZIG = [[-36, -44], [-24, -55], [-12, -40], [0, -55], [12, -40], [24, -55], [36, -44]];
    E.defProp('tegg', { w: 70, h: 88, params: { crack: 0 }, anchors: () => ({ top: [0, -84], center: [0, -44] }), draw(c, P) {
      K.blob(c, eggPath, '#fff3d0', { sh: [-5, -5], lw: 5 }); c.save(); eggPath(c); c.clip(); speckles(c); c.restore();
      if (P.crack > 0.02) K.line(c, ZIG.slice(0, Math.max(2, Math.ceil(clamp(P.crack) * ZIG.length))), INK, 4);
    } });
    const half = (top) => (c) => { c.save(); c.beginPath(); if (top) { c.moveTo(-60, -140); c.lineTo(60, -140); c.lineTo(60, -44); ZIG.slice().reverse().forEach((p) => c.lineTo(p[0], p[1])); c.lineTo(-60, -44); } else { c.moveTo(-60, 20); c.lineTo(-60, -44); ZIG.forEach((p) => c.lineTo(p[0], p[1])); c.lineTo(60, -44); c.lineTo(60, 20); } c.closePath(); c.clip(); K.blob(c, eggPath, '#fff3d0', { sh: [-5, -5], lw: 5 }); eggPath(c); c.clip(); speckles(c); c.restore(); K.line(c, ZIG, INK, 4); };
    E.defProp('shellbot', { w: 70, h: 50, shadow: false, draw: half(false) });
    E.defProp('shelltop', { w: 70, h: 50, shadow: false, anchors: () => ({ top: [0, -50] }), draw(c) { c.translate(0, 40); half(true)(c); } });
    E.defProp('nest', { w: 170, h: 60, shadow: false, anchors: () => ({ top: [0, -16] }), draw(c) {
      for (const [x, r] of [[-80, -0.6], [80, 0.7], [-56, -0.2], [50, 0.3]]) K.line(c, [[x, -44], [x + r * 34, -66]], '#7a4f27', 6);
      K.blob(c, (q) => { q.beginPath(); q.moveTo(-86, -54); q.bezierCurveTo(-84, 10, 84, 10, 86, -54); q.quadraticCurveTo(0, -30, -86, -54); q.closePath(); }, '#b07a40', { sh: [0, -8], dark: '#8a5a2c', lw: 5 });
      for (let i = 0; i < 9; i++) { const x = -66 + i * 16.5, y = -34 + hash(i + 3) * 20; K.line(c, [[x - 15, y + (i % 2 ? 6 : -4)], [x + 17, y + (i % 2 ? -5 : 7)]], i % 3 ? '#d6a565' : '#7a4f27', 4); }
    } });
    E.defProp('leaf', { w: 64, h: 30, shadow: false, stretch: false, draw(c) { K.blob(c, (q) => { q.beginPath(); q.moveTo(-32, -14); q.quadraticCurveTo(0, -40, 32, -14); q.quadraticCurveTo(0, 8, -32, -14); q.closePath(); }, '#5fc94f', { sh: [0, -4], dark: '#3f9a3a', lw: 4 }); K.line(c, [[-24, -14], [24, -14]], '#3f9a3a', 3); } });
    E.defProp('feather', { w: 30, h: 80, shadow: false, stretch: false, draw(c) { K.blob(c, (q) => { q.beginPath(); q.moveTo(0, 0); q.bezierCurveTo(26, -24, 24, -66, 0, -80); q.bezierCurveTo(-24, -66, -26, -24, 0, 0); q.closePath(); }, '#b06fd8', { sh: [-4, -4], dark: '#7f3fae', lw: 4 }); K.line(c, [[0, 6], [0, -70]], '#ffe9b8', 3); } });
    E.defProp('lilypad', { w: 200, h: 30, shadow: false, anchors: () => ({ top: [0, -10] }), draw(c, P) {
      K.ell(c, 0, 2, 116, 26, null, 'rgba(255,255,255,.5)', 4);
      K.blob(c, (q) => { q.beginPath(); q.ellipse(0, -8, 96, 22, 0, 0.3, TAU - 0.12); q.lineTo(24, -8); q.closePath(); }, '#4fc46a', { sh: [0, -5], dark: '#2f9a4f', lw: 5 });
      for (const a of [2.2, 2.8, 3.5, 4.1]) K.line(c, [[10, -8], [10 + Math.cos(a) * 70, -8 + Math.sin(a) * 15]], '#2f9a4f', 3);
      if (P.opts.bloom) { for (let k = 0; k < 5; k++) { const a = (k / 5) * TAU; K.ell(c, -62 + Math.cos(a) * 12, -18 + Math.sin(a) * 6, 10, 6, '#ff9cc8', INK, 3); } K.ell(c, -62, -18, 6, 4, '#ffd23f', INK, 3); }
    } });
    E.defProp('water', { w: 240, h: 60, shadow: false, stretch: false, draw(c, P) { const w = P.opts.w || 240, h = P.opts.h || 60; c.fillStyle = WCOL; c.fillRect(-w / 2, 0, w, h); c.beginPath(); c.ellipse(0, 0, w / 2, 9, 0, 0, Math.PI); c.fill(); c.beginPath(); c.ellipse(0, 0, w / 2 - 6, 8, 0, 0.15, Math.PI - 0.15); K.paint(c, null, 'rgba(255,255,255,.6)', 4); } });
    E.defProp('log', { w: 320, h: 96, params: { roll: 0 }, anchors: () => ({ top: [0, -90] }), draw(c, P) {
      K.blob(c, (q) => { q.beginPath(); q.roundRect(-160, -92, 320, 92, 44); }, '#b07a40', { sh: [0, -10], dark: '#8a5a2c' });
      c.save(); c.beginPath(); c.roundRect(-152, -88, 270, 84, 40); c.clip(); for (let i = 0; i < 5; i++) { const y = -96 + ((((i / 5 + P.roll) % 1) + 1) % 1) * 100; K.line(c, [[-130 + i * 34, y], [-40 + i * 34, y]], '#7a4f27', 5); } c.restore();
      K.ell(c, 128, -46, 26, 42, '#e8c088', INK, 5); K.ell(c, 128, -46, 13, 22, null, '#b07a40', 3); K.ell(c, 128, -46, 3, 5, '#b07a40');
    } });
    E.defProp('vine', { w: 200, h: 300, shadow: false, stretch: false, draw(c) {
      const p = (q) => { q.beginPath(); q.moveTo(-84, -1500); q.lineTo(-84, -330); q.bezierCurveTo(-84, -170, 84, -170, 84, -330); q.lineTo(84, -1500); };
      p(c); K.paint(c, null, INK, 40); p(c); K.paint(c, null, '#3f9a3a', 28); p(c); K.paint(c, null, '#5fc94f', 10);
      for (const [x, y, r] of [[-104, -420, -0.7], [104, -520, 0.7], [-104, -640, -0.5], [104, -300, 0.9], [-30, -196, 1.4], [40, -198, 1.9]]) K.ell(c, x, y, 30, 14, '#2f9a4f', INK, 4, r);
    } });
    E.defProp('ramp', { w: 420, h: 170, shadow: false, stretch: false, draw(c) { K.blob(c, (q) => { q.beginPath(); q.moveTo(-230, 6); q.quadraticCurveTo(40, -20, 170, -170); q.quadraticCurveTo(214, -150, 220, 6); q.closePath(); }, '#8fd65a', { sh: [-10, -10], dark: '#58ad3a' }); for (const [x, y] of [[-60, -18], [60, -66], [140, -110]]) K.line(c, [[x, y], [x + 8, y - 20]], '#58ad3a', 5); } });
    E.defProp('turtle', { w: 250, h: 120, shadow: false, params: { out: 0 }, anchors: () => ({ top: [0, -110] }), draw(c, P) {
      const o = clamp(P.out);
      if (o > 0.02) {
        for (const x of [-78, 66]) K.ell(c, x, -8, 40 * o, 15, '#8fd66a', INK, 5);
        c.save(); c.translate(84 + o * 78, -50 - o * 22); K.line(c, [[-76, 22], [0, 2]], INK, 44); K.line(c, [[-76, 22], [0, 2]], '#8fd66a', 33);
        K.blob(c, (q) => { q.beginPath(); q.ellipse(10, -8, 44, 36, 0, 0, TAU); }, '#8fd66a', { sh: [5, -5], dark: '#62b84a', lw: 5 });
        const bl = Math.sin(P.t * 1.3) > 0.96 ? 0.1 : 1; K.ell(c, 22, -20, 11, 13 * bl, '#fff', INK, 4); K.ell(c, 26, -18, 5, 6 * bl, INK); K.line(c, [[9, -30], [35, -31]], INK, 5);
        c.beginPath(); c.arc(26, -2, 15, 0.3, 2.1); K.paint(c, null, INK, 4); K.ell(c, 2, 2, 8, 5, 'rgba(255,120,120,.5)'); c.restore();
      }
      K.blob(c, (q) => K.smooth(q, [[-120, -4], [-106, -64], [-40, -112], [44, -108], [108, -60], [120, -4], [0, 2]]), '#9aa3b5', { sh: [10, -8], dark: '#6b7388' });
      for (const [x, y, r] of [[-30, -70, 24], [34, -62, 20], [-74, -36, 16], [82, -30, 14], [2, -28, 15]]) K.ell(c, x, y, r, r * 0.7, null, '#6b7388', 4);
      K.ell(c, -52, -92, 26, 9, '#5fc94f', null, 0, -0.5);
    } });
    E.defProp('bloom', { w: 130, h: 300, shadow: false, draw(c) {
      K.line(c, [[0, 0], [6, -200]], INK, 20); K.line(c, [[0, 0], [6, -200]], '#3f9a3a', 11);
      for (const s of [-1, 1]) K.ell(c, s * 34, -70 - s * 14, 34, 13, '#5fc94f', INK, 4, s * -0.5);
      K.blob(c, (q) => { q.beginPath(); q.arc(6, -238, 62, 0, TAU); }, '#ff7fb5', { sh: [8, -8], dark: '#d94f8c' });
      for (const [x, y, r] of [[-22, -262, 11], [34, -256, 9], [44, -214, 10], [-26, -214, 11], [8, -236, 8]]) K.ell(c, x, y, r, r, '#fff');
    } });
    E.defPlace('river', { noShadow: true,
      sky(c) { c.fillStyle = K.vgrad(c, 0, 760, ['#3fb2ec', '#9fe3f2', '#fff6cf']); c.fillRect(0, 0, 1920, 1080); },
      layers: [
        { d: 0.5, draw(c) { for (let i = 0; i < 15; i++) { const x = -620 + i * 215 + hash(i + 3) * 80, s = 0.8 + hash(i + 5) * 0.6; K.line(c, [[x, 700], [x + 6 * s, 700 - 170 * s]], '#7a5236', 26 * s); for (const [dx, dy, r] of [[-64, -170, 74], [56, -182, 84], [-4, -250, 92], [80, -122, 58], [-86, -110, 56]]) K.ell(c, x + dx * s, 700 + dy * s, r * s, r * s * 0.92, ['#2f9a63', '#237a52', '#3fb873'][i % 3]); } c.fillStyle = '#58ad3a'; c.fillRect(-700, 676, 3400, 40); } },
        { d: 1, draw(c) {
          c.fillStyle = WCOL; c.fillRect(-700, 704, 3400, 900); c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(-700, 704, 3400, 5);
          for (let i = 0; i < 46; i++) { const x = -640 + hash(i + 200) * 3200, y = 722 + hash(i + 201) * 110, w = 30 + hash(i + 202) * 80; K.line(c, [[x, y], [x + w, y]], 'rgba(255,255,255,.4)', 4); }
          for (const s of [-1, 1]) { const X = (v) => 960 + s * v, bank = (y0, e) => { c.beginPath(); c.moveTo(X(1700), y0); c.lineTo(X(760 + e), y0); c.quadraticCurveTo(X(636 + e), y0 + 6, X(628 + e), y0 + 84); c.quadraticCurveTo(X(640 + e), 1100, X(700 + e), 1600); c.lineTo(X(1700), 1600); c.closePath(); };
            bank(796, -14); K.paint(c, '#a9743c', INK, 6); bank(790, 14); c.fillStyle = K.vgrad(c, 790, 1440, ['#a4df52', '#58ad3a']); c.fill();
            for (let i = 0; i < 9; i++) { const x = X(820 + i * 96 + hash(i + 7) * 40), y = 800 + hash(i + 9) * 240; K.line(c, [[x - 8, y], [x - 3, y - 18], [x + 2, y], [x + 8, y - 14], [x + 13, y]], '#58ad3a', 4); } }
        } }],
      front: E.places.bank.front });
    E.defTune('march', { bpm: 116, ch: 'C C F G', parts: [{ inst: 'whistle', mel: 'C5:2 C5:1 C5:1 E5:2 G5:2 | E5:2 C5:2 G4:4 | F5:2 F5:1 F5:1 A5:2 F5:2 | G5:2 D5:2 G5:2 R:2', vol: 0.3, gate: 0.7 }], bass: ['oompah', 'tuba', 0.5], comp: ['offbeat', 'uke', 0.2], drums: 'polka' });

    // =============== home: the bank, Boulder and the nest on his head ===============
    let boulder, st, nest, egg, tot, twig, tg;
    const home = (o = {}) => { E.scene('bank', o); boulder = E.add('boulder', o.bx || BX, undefined, { face: 'zen' }); st = stack(boulder); nest = E.prop('nest', 0, 0); nest.attach(boulder, 'top', { dy: 10, scale: false }); nest.layer(4); st.items.push(nest); };
    const inNest = () => { egg.detach(); egg.set({ spin: 0, rot: 0 }); egg.attach(nest, 'top', { scale: false }); egg.layer(3); };
    const onRim = (dx) => { tot.detach(); tot.set({ gait: 0, rot: 0 }); tot.attach(nest, 'top', { dx, dy: -30, scale: false }); tot.layer(5); tot.turn(dx > 0 ? 'left' : 'right'); };
    const flyTo = (x, y, dur, e = 'io') => { tot.detach(); tot.set({ gait: 1 }); tot.layer(2000); tot.moveTo(x, y, dur, e); };
    const hug = (who, e) => { e.detach(); e.set({ spin: 0, rot: 0 }); e.attach(who, 'feet', { dx: 40, dy: -36, scale: false }); e.layer(3); who.arms('beg', 0.15); };
    const nose = () => { const n = boulder.anchor('mouth'); return [n[0] + 6, n[1] - 84]; };
    const eggIcon = (crack) => (c) => { c.save(); c.translate(0, 62); c.scale(1.5, 1.5); E.props.tegg.draw(c, { crack, opts: {} }); c.restore(); };

    // =============== COLD OPEN: a very important job ===============
    home(); egg = E.prop('tegg', 0, 0); inNest(); tot = E.add('tot', 0, 0); onRim(74);
    twig = E.add('twig', 1230, GY); tg = tongue(twig);
    const bf = E.prop('butterfly', 1540, 560, { color: '#ffb52e' }); bf.layer(4000);
    E.music('zen'); E.cam.cut({ x: BX + 60, y: 330, zoom: 1.7 });
    tot.face('determined'); tot.osc('rot', 12, 5, 1.0); egg.osc('rot', 4, 5, 1.0); for (let i = 0; i < 3; i++) E.sfx('squeak', { dt: 0.1 + i * 0.3, pitch: 1.5 + i * 0.1, gain: 0.5 }); // polish, polish
    E.wait(1.1); E.fx('sparkle', egg, { n: 6, r: 80 }); E.sfx('sparkle', { gain: 0.6 }); tot.face('love'); E.wait(0.9);
    tot.tw({ rot: -22 }, 0.14, 'out'); tot.voice('kiss'); E.at(0.3, () => tot.tw({ rot: 0 }, 0.2, 'back')); E.fx('hearts', egg, { anchor: 'top' }); boulder.sfx('blink'); E.wait(1.1);
    E.music(null); E.sfx('rumble', { dur: 0.8, gain: 0.5, pitch: 1.8 }); tot.jitter(4, 0.8); tot.face('oh'); tot.look(0, 1); E.wait(1.0); // a tummy rumbles
    const worm = (c, t) => { const pts = []; for (let i = 0; i <= 12; i++) pts.push([-66 + i * 11, 10 + Math.sin(i * 0.9 + t * 7) * 12]); K.line(c, pts, INK, 30); K.line(c, pts, '#ff8fa8', 20); K.ell(c, 60, 2 + Math.sin(10.8 + t * 7) * 12, 4, 5, INK); };
    tot.think(worm, 1.6, { side: -1, s: 0.8 }); tot.face('yum'); E.wait(1.8); tot.face('sad'); tot.look(1, 0.4); E.wait(0.7); // lunch! ...but the egg
    tot.look(0, 1); boulder.voice('snore', { gain: 0.6 }); boulder.fx('zzz', { anchor: 'head', dur: 1.4, dx: -150 }); E.wait(1.0); tot.face('deadpan'); E.wait(0.6); // Boulder? Fast asleep
    E.sfx('swish', { at: 1500 }); tot.turn('right'); tot.look(1, 0.4); tot.emote('?', 0.8, { s: 0.8 }); E.wait(0.8);
    // the only one around: Twig, hunting a butterfly
    E.mark('twig'); E.cam.cut({ x: 1380, y: 610, zoom: 1.45 }); E.music('sneak');
    twig.face('aim'); twig.set({ split: 1 }); twig.look(0.9, -0.3); bf.osc('y', 18, 1.3, 2.2);
    E.wait(0.8); twig.tw({ split: 0 }, 0.1, 'big'); twig.sfx('blink'); E.wait(0.35);
    twig.tw({ lean: -0.28 }, 0.45, 'out'); E.sfx('windup', { gain: 0.5 }); E.wait(0.5);
    twig.tw({ lean: 0.16 }, 0.08, 'snap'); twig.face('happy', 0.05, 'lin', { mo: 0.8 }); tg.shoot([1590, 548], 0.1); E.sfx('zip'); bf.moveTo(1490, 400, 0.14, 'out'); // thwip... missed
    E.wait(0.45); E.music(null); twig.face('oh', 0.1, 'lin', { mo: 0.6 }); twig.tw({ lean: 0 }, 0.3, 'elastic'); tg.limp(70); tg.tip.tw({ y: GY - 22 }, 0.45, 'bounce'); E.sfx('pfft', { gain: 0.5 });
    { const a = twig.anchor('top', E.t + 0.9); bf.moveTo(a[0] + 10, a[1] + 8, 0.9, 'io'); } E.wait(0.9); bf.attach(twig, 'top', { dx: 10, dy: 8, scale: false }); bf.layer(3); E.sfx('ting', { gain: 0.5 }); twig.tw({ lx: 0.2, ly: -1 }, 0.15); // it sits on his head instead
    E.wait(0.7); twig.face('deadpan', 0.1, 'lin', { mo: 0.4 }); toCam(twig, 1.0);
    E.cam.cut({ x: BX + 60, y: 330, zoom: 1.7 }); tot.face('deadpan'); tot.tw({ turn: 0, lx: 0, ly: 0 }, 0.1); E.sfx('tick'); E.wait(1.0); tot.tw({ turn: 0.55 }, 0.1); // ...him?
    tot.face('sad'); tot.voice('sigh'); E.wait(0.7); tot.face('angry'); tot.hop(2, 26, 0.2); E.sfx('tweet', { gain: 0.9, pitch: 0.9, at: BX }); E.sfx('tweet', { gain: 0.9, pitch: 0.9, dt: 0.25, at: BX }); E.wait(0.6);
    E.mark('job'); E.cam.wide(); twig.turn('left'); twig.face('oh'); twig.emote('?', 0.8); tg.retract(0.2); bf.detach(); bf.layer(4000); bf.moveTo(2200, 180, 1.4, 'in');
    flyTo(1010, 590, 0.9); tot.turn('right'); E.sfx('tweet', { gain: 0.5 }); E.wait(0.9); tot.osc('y', 12, 2, 6.5); tot.face('determined'); tot.look(1, 0.2);
    const watch = (c, t) => { K.ell(c, -70, 6, 36, 24, '#fff', INK, 5); K.ell(c, -62 + Math.sin(t * 5) * 5, 6, 13, 15, INK); K.poly(c, [[-22, -6], [0, 6], [-22, 18]], INK); c.save(); c.translate(56, 0); eggIcon(0)(c); c.restore(); };
    tot.think(watch, 2.0, { side: -1 }); E.music('scheme'); twig.look(0.6, -0.8); E.wait(2.1); // you. Watch. The egg.
    tot.turn('left'); tot.look(1, -0.6); E.cam.to({ x: 860, y: 470, zoom: 1.12 }, 0.5); E.fx('sparkle', egg, { n: 6, r: 90 }); E.sfx('sparkle', { gain: 0.5 }); twig.look(egg); twig.face('oh'); E.wait(1.0);
    tot.turn('right'); tot.moveTo(1104, 664, 0.14, 'snap'); tot.face('sus'); E.sfx('zip', { gain: 0.5 }); twig.tw({ lean: -0.25 }, 0.12, 'out'); twig.face('gulp', 0.06); E.music(null); E.sfx('sting', { gain: 0.4 }); E.cam.wide(0.4); E.wait(1.0); // got it?
    salute(twig); E.wait(0.8); tot.face('happy'); tot.nod(); E.sfx('tweet', { gain: 0.6 }); E.wait(0.7);
    tot.moveTo(2260, 330, 0.9, 'in'); E.at(0.35, () => twig.turn('right')); E.wait(1.0); twig.arms('down'); twig.face('smile'); twig.voice('phew'); twig.squash(0.12, 0.4); E.wait(0.7);
    tot.turn('left'); tot.moveTo(1346, 664, 0.16, 'snap'); E.sfx('zip'); E.wait(0.16); tot.face('sus'); salute(twig, 1.2); twig.face('gulp', 0.06); E.sfx('tick'); E.wait(1.0); // and no napping!
    tot.moveTo(2260, 420, 1.3, 'in'); twig.look(1, -0.3); E.wait(1.5); // Tot backs away, still watching him
    twig.face('determined'); twig.tw({ armR: 178 }, 0.07, 'snap'); E.wait(0.07); E.sfx('bonk', { pitch: 1.5 }); twig.fx('impact', { anchor: 'face', s: 0.5 }); twig.face('ouch', 0.05); twig.squash(0.25, 0.4); E.wait(0.7); twig.face('dizzy'); twig.arms('down'); E.wait(0.5); // one salute too many
    E.title();

    // =============== ACT 1: guard duty ===============
    E.mark('act1'); E.cam.wide(); E.music('march'); twig.face('determined', 0); twig.arms('down'); twig.look(1, 0);
    const about = (d) => { twig.hop(1, 44, 0.22); E.wait(0.11); twig.turn(d); E.sfx('click'); E.wait(0.3); };
    E.at(0.9, () => { boulder.face('chill', 0.3, 'io'); boulder.look(1, 0.4); boulder.sfx('blink'); }); E.at(2.6, () => boulder.face('zen', 0.4, 'io'));
    twig.walkTo(860, 1.4).w(); about('right'); twig.walkTo(PX, 1.3).w(); about('left');
    E.music(null); salute(twig); E.wait(0.6); twig.arms('down'); twig.face('sus', 0.1, 'lin', { lx: 0.9 }); twig.set({ split: 1 }); // one eye each way
    E.sfx('creak', { gain: 0.4 }); twig.tw({ lx: -0.9 }, 0.9, 'io'); E.wait(1.0); E.sfx('creak', { gain: 0.4, pitch: 1.2 }); twig.tw({ lx: 0.9 }, 0.9, 'io'); E.wait(1.0);
    // danger one: a leaf
    E.mark('leaf'); E.cam.to({ x: 860, y: 460, zoom: 1.08 }, 0.6); E.music('tense');
    const leaf = E.prop('leaf', BX + 250, -40); leaf.layer(4500); leaf.keys('x', [[0.7, BX + 60, 'io'], [1.4, BX + 190, 'io'], [2.1, BX + 70, 'io']]); leaf.tw({ y: 250 }, 2.1, 'lin'); leaf.osc('rot', 25, 0.7, 2.1);
    E.wait(0.7); twig.set({ split: 0 }); twig.look(leaf); twig.face('shock', 0.08, 'big'); twig.fx('alert', { anchor: 'head' }); E.sfx('take', { gain: 0.6 }); E.wait(0.6);
    twig.face('aim'); twig.tw({ lean: -0.25 }, 0.4, 'out'); E.sfx('drumroll', { dur: 0.5, gain: 0.4 }); E.wait(0.55);
    twig.tw({ lean: 0.15 }, 0.08, 'snap'); tg.shoot(leaf, 0.1); E.sfx('zip'); E.wait(0.1); leaf.attach(tg.tip, 'center', { dy: 14, scale: false }); E.sfx('splat', { pitch: 1.6, gain: 0.5 }); E.music(null); E.wait(0.25); // THWIP
    tg.retract(0.2); E.sfx('snap', { gain: 0.6 }); E.wait(0.2); leaf.hide(); twig.tw({ lean: 0 }, 0.2); twig.face('gulp'); twig.sfx('gulp'); E.wait(0.5); twig.face('ouch', 0.1, 'lin', { tg: 0.9 }); E.wait(0.6); // yuck
    { const m = twig.anchor('mouth'); leaf.detach(); leaf.show(); leaf.set({ x: m[0], y: m[1], rot: 0 }); leaf.arcTo(PX + 330, GY + 20, 130, 0.5, { spin: 540, land: false }); } twig.turn('right'); twig.squash(-0.16, 0.3); E.sfx('pfft'); E.wait(0.5); twig.turn('left'); twig.face('smug'); E.wait(0.7);
    // danger two: a butterfly
    E.mark('butterfly'); E.music('stroll'); bf.set({ x: 2050, y: 300 }); bf.moveTo(1320, 440, 1.2, 'io'); bf.osc('y', 22, 1.5, 3.2); twig.face('sus');
    E.wait(1.2); twig.look(-0.2, -1); { const a = egg.anchor('top', E.t + 2.0); bf.moveTo(a[0], a[1] + 8, 2.0, 'io'); } E.at(0.7, () => twig.look(0.6, -0.9)); E.at(1.4, () => twig.look(egg));
    E.wait(2.0); bf.attach(egg, 'top', { dy: 8, scale: false }); bf.layer(6); E.sfx('ting', { gain: 0.5 }); E.music(null); twig.face('shock', 0.08, 'big'); E.wait(0.7); // it sits ON THE EGG
    twig.face('aim'); twig.tw({ lean: -0.2 }, 0.3); E.wait(0.5); twig.think(eggIcon(1), 1.2); twig.face('scared'); twig.tw({ lean: 0 }, 0.2); E.wait(1.3); twig.shakeHead(2); E.wait(0.8); // the tongue? Too risky
    twig.face('angry'); twig.arms('up'); twig.hop(3, 60, 0.24); twig.osc('armL', 30, 5, 0.8); twig.osc('armR', 30, 5, 0.8, { ph: 2 }); twig.voice('hey'); twig.voice('hey', { dt: 0.4, pitch: 1.1 }); E.wait(1.0); twig.arms('down'); twig.face('sus'); E.wait(0.6); // shoo! ...nothing
    twig.face('strain'); twig.shake(5, 0.7, 22); E.sfx('kettle', { dur: 0.7, gain: 0.5 }); E.wait(0.7); // then he will be SCARY
    skin(twig, 'red', 0.1); twig.grow(1.35, 0.3, 'back'); twig.face('rage', 0.12, 'big'); twig.arms('up'); twig.voice('growl', { dur: 0.9 }); E.cam.shake(10, 0.8); E.sfx('rumble', { dur: 0.9, gain: 0.5 }); E.mark('scary'); E.wait(1.2);
    bf.detach(); bf.layer(4000); { const n = nose(); bf.moveTo(n[0], n[1], 1.3, 'io'); } twig.look(boulder); twig.face('oh'); E.wait(0.5); twig.grow(1, 0.3, 'out'); skin(twig, 'green', 0.3); twig.arms('down'); E.sfx('pfft', { gain: 0.5 });
    E.wait(0.8); bf.attach(boulder, 'mouth', { dx: 6, dy: -84, scale: false }); bf.layer(6); E.sfx('ting', { gain: 0.5 }); twig.face('smug'); twig.arms('hips'); E.wait(0.8); // off it goes... onto Boulder's nose
    E.mark('sneeze1'); boulder.face('chill', 0.2); boulder.tw({ lx: 0.3, ly: 0.9 }, 0.2); E.wait(0.6);
    const ah = (k) => { boulder.voice('gasp', { pitch: 0.9 + k * 0.12, gain: 0.8 }); boulder.tw({ sy: 1.05 + k * 0.045, sx: 0.98 - k * 0.02 }, 0.4, 'out'); boulder.face('oh', 0.15, 'lin', { mw: 0.45, mo: 0.4 + k * 0.25, eo: 0.8 - k * 0.3 }); nest.osc('rot', 4 + k * 3, 3, 0.6); };
    const finger = () => { const n = nose(); tg.shoot([n[0] + 34, n[1] + 40], 0.1, { sfx: false }); E.sfx('zip'); E.wait(0.1); E.sfx('squeak', { pitch: 1.2 }); twig.face('strain'); twig.jitter(3, 1.2); E.sfx('tick'); E.sfx('tick', { dt: 0.5 }); boulder.tw({ ly: 1, lx: 0.5 }, 0.1); };
    const calm = () => { boulder.tw({ sy: 1, sx: 1 }, 0.9, 'io'); boulder.face('chill', 0.6, 'io'); boulder.voice('sigh', { gain: 0.6 }); E.wait(1.0); boulder.face('zen', 0.5, 'io'); };
    ah(0); twig.face('oh'); twig.arms('down'); E.wait(0.7); ah(1); twig.take('shock', { sweat: true }); E.wait(0.8); // ah... AH...
    twig.runTo(910, 0.3, { scramble: false }); E.wait(0.45); ah(2); E.music(null); finger(); bf.detach(); bf.layer(4000); bf.moveTo(-200, 120, 1.2, 'in'); E.wait(1.3); // a tongue under the nose: hold it... hold it...
    calm(); tg.retract(0.2); twig.face('dizzy'); twig.voice('phew'); twig.arms([12, 150]); E.wait(0.7); twig.arms('down');
    E.music('march'); twig.face('smug'); twig.walkTo(PX, 1.1).w(); E.music(null); twig.tw({ turn: 0, lx: 0, ly: 0 }, 0.1); salute(twig); E.sfx('ding', { gain: 0.6 }); E.wait(0.9); // nothing gets past Twig
    // ...and behind him, Boulder yawns
    E.mark('yawn'); boulder.face('zen', 0.6, 'io', { mo: 1.7, mw: 1.0, sm: 0 }); boulder.voice('yawn', { gain: 0.9 }); boulder.arms([150, 150], 0.7, 'io'); boulder.tw({ rot: -8 }, 0.9, 'io'); E.cam.to({ x: 860, y: 480, zoom: 1.08 }, 0.6); twig.face('zen', 0.3);
    E.wait(1.1); boulder.tw({ rot: 7 }, 0.22, 'in'); boulder.arms('down', 0.3); boulder.face('zen', 0.3); E.wait(0.2); boulder.tw({ rot: 0 }, 0.6, 'elastic');
    const boing = (x, y, h, dur, sfx, p) => { egg.arcTo(x, y, h, dur, { spin: 300, land: false }); E.at(dur, () => { E.sfx(sfx, { pitch: p, at: x }); boulder.squash(0.06, 0.4); }); };
    egg.detach(); egg.layer(1500); E.sfx('pop', { pitch: 1.4 }); boing(BX + 70, GY - 356, 90, 0.4, 'squeak', 1.4); E.wait(0.4); twig.tw({ split: 1, lx: -1, ly: -0.3 }, 0.1); // out of the nest, off his nose (one eye swivels round)
    boing(BX + 215, GY - 160, 60, 0.38, 'boing', 1.5); E.wait(0.38); twig.set({ split: 0, turn: 0.55 }); twig.turn('left'); twig.face('shock', 0.05, 'big'); twig.arms('up', 0.08); twig.voice('gasp'); // off his belly
    egg.arcTo(800, GY - 14, 150, 0.5, { spin: 300, land: false }); E.wait(0.12); twig.face('scared'); twig.tw({ rot: -90, x: 1130 }, 0.28, 'out'); E.sfx('whoosh'); E.wait(0.28); // dive!
    tg.shoot(egg, 0.1, { sfx: false }); E.sfx('zip'); E.sfx('thud', { gain: 0.6 }); twig.fx('dust', { anchor: 'feet', s: 1.2 }); E.cam.shake(10, 0.25); E.wait(0.1);
    tg.stick(egg); egg.set({ spin: 0 }); egg.osc('rot', 7, 2.5, 1.0, { decay: 1 }); E.sfx('splat', { pitch: 1.7, gain: 0.6 }); E.cam.to({ x: 930, y: 730, zoom: 1.8 }, 0.18, 'snap'); E.mark('catch'); // caught: a whisker above the ground
    E.wait(0.7); E.sfx('tick'); twig.face('dizzy'); E.wait(0.7);

    // =============== ACT 2: hot potato ===============
    E.mark('act2'); twig.voice('phew'); tg.tip.detach(); egg.attach(tg.tip, 'center', { dy: 44, scale: false }); tg.retract(0.8); E.sfx('rewind', { dur: 0.8, gain: 0.5 }); E.cam.to({ x: 1020, y: 660, zoom: 1.5 }, 0.8); E.wait(0.8);
    twig.tw({ rot: 0 }, 0.3, 'back'); twig.sfx('hop', { gain: 0.5 }); hug(twig, egg); E.wait(0.5); twig.face('love'); E.music('love'); E.wait(0.6); twig.voice('kiss'); E.fx('hearts', egg, { anchor: 'top' }); twig.squash(0.12, 0.3); E.wait(1.0);
    E.music(null); E.sfx('squeak', { pitch: 1.7 }); egg.jitter(3, 0.3); twig.face('oh'); E.wait(0.45); // ...it is very slippery
    E.mark('potato'); E.music('polka'); E.cam.to({ x: 1100, y: 500, zoom: 1.12 }, 0.4);
    const pop = (x, y, h, dur, p) => { egg.detach(); egg.layer(1500); egg.arcTo(x, y, h, dur, { spin: 360, land: false }); E.sfx('pop', { pitch: p }); E.sfx('slideUp', { gain: 0.3, pitch: p }); };
    const grab = (hand, a) => { egg.set({ spin: 0 }); egg.attach(twig, 'hand' + hand, { dy: 30, scale: false }); egg.layer(3); twig.squash(0.14, 0.3); E.sfx('pat'); twig.arms(a, 0.1); };
    pop(1096, GY - 300, 240, 0.7, 1.2); twig.face('shock', 0.06); twig.arms('up', 0.1); E.wait(0.7); grab('R', [160, 160]); twig.face('grin'); E.wait(0.5); // up... got it
    E.sfx('squeak', { pitch: 1.8, gain: 0.6 }); pop(1400, GY - 150, 300, 0.6, 1.35); twig.face('scared'); twig.turn('right'); twig.tw({ lean: 0.4 }, 0.2); twig.walkTo(1340, 0.5, { sfx: false }); E.wait(0.6); grab('R', [12, 84]); twig.face('strain'); E.wait(0.45); // behind him... got it
    E.sfx('squeak', { pitch: 1.9, gain: 0.6 }); pop(1000, GY - 262, 430, 0.85, 1.5); twig.tw({ lean: 0 }, 0.1); twig.face('shock', 0.06); twig.arms('carry'); twig.runTo(1004, 0.45, { scramble: false, skid: false }); E.wait(0.85); // the other way!
    for (let i = 0; i < 3; i++) { E.sfx('bonk', { pitch: 1.5 + i * 0.2, gain: 0.6 }); twig.squash(0.24, 0.35); twig.face(i ? (i > 1 ? 'smug' : 'grin') : 'ouch', 0.06); egg.arcTo(1000, GY - 262, 150 + i * 70, 0.5 + i * 0.06, { spin: 360, land: false }); if (i === 1) twig.arms('hips'); E.wait(0.5 + i * 0.06); } // off his head. And again. He meant to do that
    E.sfx('bonk', { pitch: 2.1, gain: 0.6 }); twig.squash(0.3, 0.4); egg.keys('y', [[0.55, -560, 'out2']]); E.sfx('whistleUp', { gain: 0.5 }); twig.face('smug'); E.music(null); toCam(twig, 1.0); // one more, extra big
    twig.face('oh'); twig.look(0, -1); twig.arms('down'); E.wait(0.5); twig.emote('?', 0.7); E.wait(0.4); E.sfx('fall', { gain: 0.6 }); twig.face('gulp'); twig.arms('carry'); twig.walkTo(930, 0.3, { keepDir: true }); E.wait(0.35); twig.walkTo(1070, 0.3, { keepDir: true }); E.wait(0.35); twig.walkTo(1000, 0.2, { keepDir: true }); E.wait(0.2);
    { const a = twig.anchor('top', E.t + 0.3); egg.set({ x: a[0], spin: 0 }); egg.keys('y', [[0.3, a[1] + 8, 'in']]); } E.wait(0.3); egg.attach(twig, 'top', { dy: 8, scale: false }); egg.layer(3); twig.squash(0.3, 0.5); twig.arms('out'); E.sfx('ting'); twig.face('scared'); twig.tw({ split: 1, lx: -0.7, ly: -1 }, 0.1); egg.osc('rot', 10, 1.6, 1.4, { decay: 1 }); E.mark('balance'); E.wait(1.3); // ...on his head. Nobody move
    E.music('sneak'); E.cam.to({ x: 860, y: 480, zoom: 1.12 }, 2.0); egg.osc('rot', 8, 1.1, 2.4); twig.set({ split: 0 }); twig.look(0.2, -1); twig.sneakTo(820, 2.4); E.at(1.2, () => { boulder.voice('snore', { gain: 0.5 }); boulder.fx('zzz', { anchor: 'head', dur: 1.4, dx: -150 }); }); E.wait(2.5);
    E.music(null); twig.look(0.5, -1); twig.arms('down'); twig.tw({ sy: 0.7, sx: 1.16 }, 0.45, 'out'); E.sfx('stretch', { gain: 0.6 }); E.wait(0.55); // one little flick...
    twig.tw({ sy: 1.16, sx: 0.9 }, 0.07, 'snap'); E.at(0.07, () => twig.tw({ sy: 1, sx: 1 }, 0.4, 'elastic')); egg.detach(); egg.layer(1500); { const a = nest.anchor('top', E.t + 0.75); egg.arcTo(a[0], a[1], 190, 0.75, { spin: -360, land: false }); } E.sfx('whistleUp', { gain: 0.4, pitch: 1.3 }); E.wait(0.75);
    inNest(); nest.squash(0.3, 0.45); boulder.squash(0.04, 0.4); E.sfx('ting'); E.fx('sparkle', egg, { n: 6, r: 90 }); twig.cheer(1.0); E.wait(1.3); twig.face('dizzy'); twig.voice('phew'); twig.arms([12, 150]); E.wait(0.7); twig.arms('down'); // back where it belongs
    E.music('march'); twig.face('smug'); twig.walkTo(PX - 80, 1.1).w(); E.music(null); twig.tw({ turn: 0, lx: 0, ly: 0 }, 0.1); salute(twig); E.sfx('ding', { gain: 0.6 }); E.wait(0.8);
    // the butterfly again
    E.mark('sneeze2'); bf.set({ x: -150, y: 200, spin: 0 }); bf.show(); { const n = nose(); bf.moveTo(n[0], n[1], 1.3, 'io'); } bf.osc('y', 16, 1.6, 1.1); E.at(0.6, () => { twig.tw({ split: 1, lx: -1, ly: -0.3 }, 0.12); twig.sfx('creak', { gain: 0.4 }); });
    E.wait(1.3); bf.attach(boulder, 'mouth', { dx: 6, dy: -84, scale: false }); bf.layer(6); E.sfx('ting', { gain: 0.5 }); twig.set({ split: 0, turn: 0.55 }); twig.turn('left'); twig.arms('down'); twig.face('gulp', 0.08); E.wait(0.6);
    boulder.face('chill', 0.2); ah(0); twig.shakeHead(3); twig.arms('out'); E.wait(0.7); ah(1); twig.face('scared'); E.wait(0.7); // no no no no
    twig.arms('down'); twig.runTo(910, 0.3, { scramble: false }); E.wait(0.42); ah(2); finger(); E.wait(1.3); calm(); tg.retract(0.2); twig.turn('right'); twig.face('smug'); twig.tw({ turn: 0, lx: 0, ly: 0 }, 0.1); twig.arms('hips'); E.wait(1.0); // he is getting good at this
    E.mark('choo'); boulder.tw({ sy: 1.17, sx: 0.94 }, 0.1, 'out'); boulder.face('oh', 0.06, 'lin', { mo: 1 }); E.wait(0.12);
    boulder.tw({ sy: 0.8, sx: 1.16, rot: 10 }, 0.07, 'snap'); E.at(0.07, () => boulder.tw({ sy: 1, sx: 1, rot: 0 }, 0.6, 'elastic')); boulder.voice('yell', { dur: 0.3, pitch: 0.8 }); E.sfx('boom', { gain: 0.7 }); E.cam.shake(40, 0.5); E.fx('poof', [BX + 240, GY - 300], { s: 1.9 }); E.fx('lines', [BX + 640, GY - 300], { dir: 1, len: 700, h: 80 }); // CHOO!
    bf.detach(); bf.launch(900, { twinkle: false, sfx: 'whoosh' }); egg.detach(); egg.layer(1500); egg.arcTo(1540, GY, 520, 1.0, { spin: 900, land: false }); E.sfx('whistleUp', { gain: 0.5 });
    twig.set({ turn: 0.55 }); twig.face('shock', 0.05); twig.arms('up', 0.08); twig.arcTo(1300, GY, 170, 0.5, { spin: 720, sfx: 'thud' }); E.cam.wide(0.4); E.wait(0.5); twig.set({ spin: 0 }); twig.face('dizzy'); twig.arms('down'); twig.osc('rot', 6, 1.5, 0.5);
    E.wait(0.5); E.sfx('boing', { pitch: 1.6, at: 1540 }); egg.arcTo(1800, GY, 210, 0.5, { spin: 360, land: false }); twig.face('shock', 0.06, 'big'); twig.look(1, 0); E.wait(0.5); E.sfx('boing', { pitch: 1.8, gain: 0.6, at: 1800 }); egg.arcTo(2100, GY, 110, 0.4, { spin: 360, land: false }); E.sfx('roll', { dur: 0.8, gain: 0.4 }); // boing, boing, gone
    E.music('chase'); twig.voice('scream', { dur: 0.6 }); twig.exit('right', 'run'); E.wait(1.1); E.music(null);
    boulder.face('chill', 0.2); boulder.look(1, 0.2); boulder.sfx('blink'); E.wait(0.7); boulder.tw({ armR: 150 }, 0.3, 'io'); E.wait(0.3); boulder.osc('armR', 8, 5, 0.5); E.sfx('scratch', { gain: 0.5 }); E.wait(0.6); boulder.arms('down', 0.3, 'io'); boulder.face('zen', 0.4, 'io'); boulder.voice('sigh', { gain: 0.5 }); E.wait(0.5);
    const orange = E.prop('orange', BX, -400); E.sfx('fall', { gain: 0.4 }); E.wait(0.4); st.add(orange, { drop: 700, dur: 0.3, sfx: 'boing' }); E.wait(0.3); boulder.squash(0.12, 0.5); E.cam.to({ x: BX + 200, y: 420, zoom: 1.5 }, 0.5); E.wait(1.2); // meanwhile the nest gets a new egg. Sort of

    // =============== ACT 3: downhill through the jungle ===============
    E.mark('act3'); E.scene('jungle', { tr: 'whip' });
    {
      const SP = 1150, TX = 600, EX = 1280, D = (EX - TX) / SP, DUR = 30;
      const t3 = E.add('twig', TX, GY, { face: 'scared' }), e3 = E.prop('tegg', EX, GY); e3.layer(60);
      const mk = (name, y, o) => E.prop(name, 0, y, { hide: true, ...o });
      const pass = (p, at, xHit = EX) => { E.at(at - (2500 - xHit) / SP, () => { p.show(); p.set({ x: 2500 }); p.tw({ x: 2500 - SP * 3 }, 3, 'lin'); }); return p; }; // p slides past with the ground and is at xHit at time `at`
      const run = (on) => { t3.tw({ gait: on ? 1 : 0 }, 0.08); t3.tw({ lean: on ? 0.26 : 0 }, 0.15); };
      const ehop = (at, amp, p, dur = 0.42) => E.at(at - dur / 2, () => { e3.imp_({ k: 'hop', amp, dur }); E.sfx('boing', { pitch: p, gain: 0.6, at: EX }); });
      E.cam.cut({ x: 960, y: 600, zoom: 1.15, rot: 0.03 }); E.scroll(SP, 0.01); E.music('chase'); E.sfx('roll', { dur: 12, gain: 0.25 });
      t3.set({ gait: 1, lean: 0.26 }); t3.tw({ walk: 4.6 * DUR }, DUR, 'lin'); t3.arms('reach'); t3.voice('scream', { dur: 0.8 });
      e3.tw({ spin: 360 * 1.7 * DUR }, DUR, 'lin'); for (let k = 0; k < 24; k++) E.at(0.2 + k * 0.5, () => { e3.imp_({ k: 'hop', amp: 20, dur: 0.3 }); E.sfx('tick', { gain: 0.25, pitch: 1.6, at: EX }); });
      for (let k = 0; k < 3; k++) E.at(0.7 + k * 0.6, () => t3.tw({ x: TX + 120 - k * 30 }, 0.25, 'out')), E.at(1.0 + k * 0.6, () => t3.tw({ x: TX }, 0.3, 'io')); // grab, grab, grab
      // a log: the egg hops it, Twig does not
      const A = 3.0; pass(mk('log', GY + 10, { layer: -40 }), A); ehop(A, 180, 1.3);
      E.at(A + D - 0.14, () => { t3.face('ouch', 0.05); t3.arms('up', 0.08); t3.imp_({ k: 'hop', amp: 230, dur: 0.6 }); t3.tw({ spin: 360 }, 0.6, 'lin'); E.sfx('bonk', { pitch: 0.9 }); E.sfx('thud', { gain: 0.6 }); E.cam.shake(12, 0.25); E.fx('impact', [TX + 70, GY - 50], { s: 0.6 }); });
      E.at(A + D + 0.46, () => { t3.set({ spin: 0 }); t3.face('dizzy'); t3.squash(0.24, 0.35); t3.arms('reach'); E.sfx('land'); }); E.at(A + D + 1.1, () => t3.face('determined'));
      // a vine at head height: he is busy looking pleased with himself
      const vine = (at) => pass(mk('vine', GY, { layer: 30 }), at);
      const B = 5.9, v1 = vine(B); E.at(B + D - 0.55, () => { t3.face('grin'); t3.tw({ turn: 0, lx: 0, ly: 0 }, 0.1); });
      E.at(B + D - 0.07, () => { t3.tw({ turn: 0.55 }, 0); t3.face('ko', 0.04); E.sfx('clang', { gain: 0.7 }); E.sfx('bonk'); E.cam.shake(18, 0.3); E.fx('impact', [TX + 50, GY - 215], { s: 0.7 }); t3.tw({ x: TX - 240, lean: -0.3 }, 0.18, 'out'); v1.shake(12, 0.5); t3.fx('stars', { anchor: 'head', dur: 1.1, n: 3 }); });
      E.at(B + D + 0.5, () => { t3.face('dizzy'); t3.tw({ x: TX, lean: 0.26 }, 1.0, 'io'); });
      // the next one he sees coming... and the one right behind it he does not
      const C = 8.9; vine(C); E.at(C + D - 0.8, () => { t3.face('shock', 0.06, 'big'); t3.fx('alert', { anchor: 'head' }); E.sfx('take', { gain: 0.5 }); });
      E.at(C + D - 0.24, () => { t3.tw({ sy: 0.48, sx: 1.25 }, 0.1, 'out'); t3.face('determined'); E.sfx('swish'); }); E.at(C + D + 0.2, () => { t3.tw({ sy: 1, sx: 1 }, 0.35, 'elastic'); E.sfx('pop'); });
      E.at(C + D + 0.45, () => { t3.face('smug'); t3.tw({ turn: 0, lx: 0, ly: 0 }, 0.1); t3.arms('hips'); E.sfx('ding', { gain: 0.4 }); });
      const C2 = C + 1.5, v3 = vine(C2);
      E.at(C2 + D - 0.07, () => { t3.tw({ turn: 0.55 }, 0); t3.arms('down', 0.05); t3.face('ko', 0.04); t3.tw({ sx: 0.2, sy: 1.22 }, 0.05, 'out'); t3.tw({ x: TX - 280, lean: 0 }, 0.2, 'out'); t3.tw({ gait: 0 }, 0.05); E.sfx('clang'); E.sfx('splat'); E.cam.shake(22, 0.35); E.fx('impact', [TX + 50, GY - 215], { s: 0.9 }); v3.shake(14, 0.5); E.mark('flatTwig'); });
      E.at(C2 + D + 1.0, () => { t3.tw({ sx: 1, sy: 1 }, 0.4, 'elastic'); E.sfx('pop'); t3.face('angry'); run(true); t3.tw({ x: TX }, 0.9, 'io'); t3.arms('reach'); t3.voice('grumble', { dur: 0.6 }); });
      // toadstools: boing, boing, BOING
      const M = 13.6, gap = 420 / SP;
      for (let i = 0; i < 3; i++) { const s = pass(mk('shroom', GY + 6, { size: 1.15 + i * 0.2, layer: -30 }), M + i * gap); E.at(M + i * gap, () => { s.squash(0.4, 0.4); E.sfx('boing', { pitch: 1.5 + i * 0.2, gain: 0.6, at: EX }); }); E.at(M + i * gap + D, () => { s.squash(0.55, 0.5); E.sfx(i < 2 ? 'boing' : 'spring', { pitch: 0.9 + i * 0.15, at: TX }); t3.squash(0.2, 0.25); t3.face(['oh', 'happy', 'shock'][i], 0.06); }); }
      E.at(M - 0.18, () => e3.keys('y', [[0.18, GY - 120, 'out'], [0.18 + gap / 2, GY - 300, 'out'], [0.18 + gap, GY - 142, 'in'], [0.18 + gap * 1.5, GY - 400, 'out'], [0.18 + gap * 2, GY - 164, 'in'], [0.18 + gap * 2 + 0.3, GY - 520, 'out'], [0.18 + gap * 2 + 0.72, GY, 'in']]));
      E.at(M + gap * 2 + 0.72, () => { e3.squash(0.2, 0.3); E.sfx('tick', { pitch: 1.4 }); });
      E.at(M + D - 0.18, () => { t3.arms('out'); t3.keys('y', [[0.18, GY - 120, 'out'], [0.18 + gap / 2, GY - 330, 'out'], [0.18 + gap, GY - 142, 'in'], [0.18 + gap * 1.5, GY - 440, 'out'], [0.18 + gap * 2, GY - 164, 'in'], [0.18 + gap * 2 + 0.38, -620, 'out']]); });
      E.at(M + D + gap * 2, () => { t3.voice('wah'); E.sfx('whistleUp', { gain: 0.6 }); E.mark('boing'); });
      // he comes down in FRONT of the egg. Perfect! ...
      const L = M + D + gap * 2 + 1.9;
      E.at(L - 0.6, () => E.sfx('fall', { gain: 0.6 }));
      E.at(L, () => { t3.set({ x: 1740, gait: 0, lean: 0 }); t3.turn('left'); t3.face('grin'); t3.arms('hug', 0); t3.keys('y', [[0.3, GY, 'in']]); });
      E.at(L + 0.3, () => { t3.squash(0.35, 0.4); E.sfx('thud'); E.cam.shake(14, 0.3); t3.fx('dust', { anchor: 'feet', s: 1.2 }); t3.tw({ x: TX }, (1740 - TX) / SP, 'lin'); });
      const hitT = L + 0.3 + (1740 - EX - 30) / SP;
      E.at(hitT - 0.2, () => e3.keys('y', [[0.2, GY - 250, 'out'], [0.42, GY - 430, 'out'], [0.8, GY, 'in']])); E.at(hitT, () => { E.sfx('bonk', { pitch: 1.7 }); t3.squash(0.4, 0.4); t3.face('ouch', 0.05); t3.arms('down'); t3.fx('impact', { anchor: 'head', s: 0.5 }); }); // ...it uses him as a step
      E.at(L + 0.3 + (1740 - TX) / SP, () => { t3.turn('right'); run(true); t3.face('angry'); t3.arms('reach'); });
      // sprint, dive, miss
      const F = L + 2.6;
      E.at(F, () => { t3.face('determined'); t3.tw({ x: 1120, lean: 0.42 }, 1.3, 'io'); E.sfx('scramble'); E.sfx('slideUp', { gain: 0.4, dur: 1.2 }); E.cam.to({ x: 1100, y: 640, zoom: 1.42 }, 1.3); });
      E.at(F + 1.3, () => { t3.face('grin'); t3.arms([100, 124]); }); // fingertips...
      E.at(F + 1.8, () => { t3.tw({ rot: 90, x: 1130 }, 0.18, 'out'); t3.tw({ gait: 0, lean: 0 }, 0.05); t3.arms('up', 0.08); t3.face('happy', 0.05, 'lin', { mo: 0.8 }); e3.keys('y', [[0.25, GY - 270, 'out'], [0.6, GY, 'in']]); e3.tw({ x: 1560 }, 0.6, 'out'); E.sfx('boing', { pitch: 1.7 }); E.sfx('whoosh'); });
      E.at(F + 1.98, () => { t3.face('deadpan'); E.sfx('thud'); E.sfx('skid', { gain: 0.6 }); E.cam.shake(12, 0.25); t3.tw({ x: 700 }, 1.6, 'out'); E.cam.to({ x: 960, y: 600, zoom: 1.15 }, 0.8); e3.tw({ x: EX }, 1.4, 'io'); for (let k = 0; k < 12; k++) E.at(k * 0.12, () => E.fx('dust', [t3.T('x').at(E.t) + 240, GY], { s: 0.8, dir: -1, back: true })); E.mark('slide'); });
      // the hill gets steeper: now Twig is rolling too
      const R = F + 4.0;
      E.at(R, () => { E.cam.to({ rot: 0.085 }, 0.6); E.sfx('slideDown', { gain: 0.4 }); t3.face('scared'); });
      E.at(R + 0.5, () => { t3.tw({ rot: 0 }, 0.12); t3.arms('cover'); t3.face('dizzy'); t3.tw({ sy: 0.82, sx: 1.06 }, 0.15); t3.tw({ spin: 360 * 1.4 * 6 }, 6, 'lin'); t3.bounce(18, 2.6, 3.2); t3.tw({ x: 1010 }, 1.7, 'io'); E.sfx('roll', { dur: 3.2, gain: 0.6 }); t3.voice('wah'); E.mark('rolling'); });
      E.at(R + 2.3, () => t3.face('joy'));
      const G = R + 3.5; pass(mk('ramp', GY + 6, { layer: -40 }), G);
      E.at(G - 0.08, () => { e3.arcTo(1700, -500, 200, 0.7, { land: false }); E.sfx('spring', { pitch: 1.4 }); E.sfx('whistleUp', { gain: 0.5, pitch: 1.3 }); });
      E.at(G + (EX - 1010) / SP - 0.08, () => { t3.face('shock', 0.05); t3.arcTo(1500, -600, 200, 0.75, { land: false }); E.sfx('spring'); E.sfx('whistleUp'); t3.voice('wah'); E.cam.shake(14, 0.3); });
      E.wait(G + 1.2); E.scroll(0, 0.4); E.music(null); E.fx('twinkle', [1500, 150]); E.fx('twinkle', [1690, 110], { s: 0.6 }); E.sfx('ting'); E.sfx('ting', { dt: 0.15, pitch: 1.5 }); E.wait(0.9);
    }

    // =============== ACT 4: down the river ===============
    E.mark('act4'); E.scene('river', { tr: 'cut' });
    {
      const WL = 884, EL = 996, r = E.add('twig', 430, -500, { face: 'scared' }), e4 = E.prop('tegg', 640, -300), epad = E.prop('lilypad', 640, EL, { bloom: true });
      const water = (x, w, h, y = WL) => { const m = E.prop('water', x, y, { w, h }); m.layer(900); return m; };
      E.prop('rock', 520, WL + 20, { size: 0.9 }); water(520, 220, 44);
      const padB = E.prop('lilypad', 740, WL), log = E.prop('log', 950, WL + 30), logW = water(950, 350, 50), turtle = E.prop('turtle', 1330, WL + 24), turW = water(0, 280, 44, 0); turW.attach(turtle, 'feet', { dy: -24, scale: false });
      const STONE = WL + 20 - 106, LOGT = WL + 30 - 90;
      e4.layer(1500); E.cam.wide(); E.sfx('fall', { gain: 0.6 }); epad.osc('y', 4, 0.5, 44);
      E.wait(0.7); e4.tw({ y: EL - 10 }, 0.4, 'in'); E.wait(0.4); e4.attach(epad, 'top', { scale: false }); e4.layer(3); epad.squash(0.35, 0.5); E.sfx('pop', { pitch: 0.8 }); E.sfx('drip'); E.fx('ring', [640, EL], { flat: true, s: 0.9 }); E.mark('pad'); // a soft landing
      E.wait(0.9); E.sfx('fall', { gain: 0.8 }); E.wait(0.5); // and here comes the babysitter
      r.tw({ y: WL + 80 }, 0.3, 'in'); E.wait(0.3); r.hide(); E.sfx('splash'); E.cam.shake(22, 0.4); E.fx('splash', [430, WL], { s: 2.6 }); E.fx('ring', [430, WL], { flat: true, s: 1.6 }); epad.osc('rot', 6, 1.4, 1.6, { decay: 1 }); padB.osc('y', 8, 1.2, 1.5, { decay: 1 });
      epad.tw({ x: 1430 }, 28, 'lin'); // the river takes the egg, slowly
      E.wait(1.0); E.fx('bubbles', [430, WL - 6]); E.sfx('bubble'); E.sfx('bubble', { dt: 0.4, pitch: 1.2 }); E.wait(1.1);
      const m1 = water(430, 320, 330, WL - 2), hat = E.prop('lilypad', 0, 0, { size: 0.62 }); skin(r, 'blue', 0); r.show(); r.set({ y: WL + 330 }); r.face('deadpan'); r.arms('down'); hat.attach(r, 'top', { dy: 16, scale: false }); hat.layer(3);
      r.tw({ y: WL + 150 }, 0.35, 'back'); E.sfx('drip'); E.fx('ring', [430, WL], { flat: true, s: 1 }); E.music('stroll', { vol: 0.7 }); E.mark('eyes'); // two eyes and a new hat
      E.wait(0.8); r.sfx('blink'); r.look(-1, 0); E.wait(0.5); r.look(1, 0); E.wait(0.4); r.look(1, 0.5); r.face('shock', 0.08, 'big'); E.sfx('take', { gain: 0.5 }); E.wait(0.6);
      r.layer(300); E.fx('splash', [440, WL], { s: 1.4 }); E.sfx('splash', { gain: 0.6 }); r.jumpTo(520, STONE, 240, 0.5); E.at(0.4, () => m1.hide()); E.wait(0.7); skin(r, 'green', 0.3); r.shake(10, 0.5); E.fx('splash', r, { s: 0.7 }); E.sfx('drip'); E.wait(0.7);
      r.look(e4); r.face('strain'); r.arms('reach'); r.tw({ lean: 0.42 }, 0.3, 'out'); E.sfx('stretch', { gain: 0.6 }); E.wait(1.0); r.tw({ lean: 0 }, 0.2); r.arms('down'); r.face('determined'); r.look(1, 0.2); E.wait(0.5); // too far. Stepping stones it is
      // one: a lily pad
      const m2 = water(740, 320, 340, WL + 14); r.jumpTo(740, WL - 10, 220, 0.5); E.wait(0.64); r.attach(padB, 'top', { scale: false, flip: false }); r.face('smug'); r.arms('hips'); E.wait(0.6);
      padB.tw({ y: WL + 340 }, 2.9, 'in'); E.music(null); E.sfx('slideDown', { gain: 0.4, pitch: 0.6 }); E.wait(0.5); r.look(0, 1); r.face('oh'); r.arms('down'); E.wait(0.6); r.face('deadpan'); E.sfx('bubble', { dt: 0.4 }); toCam(r, 1.25); E.mark('sinking'); // going down
      hat.detach(); hat.layer(950); hat.osc('y', 4, 0.6, 2); E.wait(0.5); E.fx('bubbles', [740, WL - 6]); E.sfx('bubble', { pitch: 0.8 }); E.wait(0.9);
      // two: a log
      r.detach(); r.layer(300); r.set({ x: 740, y: WL + 330 }); skin(r, 'blue', 0); hat.attach(r, 'top', { dy: 16, scale: false }); hat.layer(3); r.face('scared'); r.arms('up', 0);
      r.arcTo(950, LOGT, 430, 0.75, { sfx: 'thud', dust: false }); E.fx('splash', [740, WL], { s: 2 }); E.sfx('splash'); r.voice('gasp'); padB.tw({ y: WL }, 0.4, 'back'); E.at(0.4, () => m2.hide()); E.wait(0.75);
      r.attach(log, 'top', { scale: false, rot: false, flip: false }); r.arms('down'); r.face('smile'); skin(r, 'green', 0.3); r.shake(8, 0.4); E.fx('splash', r, { s: 0.6 }); E.wait(0.8);
      log.tw({ roll: 0.5 }, 0.6, 'io'); E.sfx('creak'); r.face('oh'); r.look(0, 1); r.osc('lean', 0.12, 1.6, 0.6); E.wait(0.8); // it turns
      E.music('polka'); log.tw({ roll: 9 }, 2.6, 'in'); log.tw({ x: 1046 }, 2.6, 'in'); logW.tw({ x: 1046 }, 2.6, 'in'); r.face('scared'); r.tw({ gait: 1 }, 0.1); r.tw({ walk: r.v('walk') + 15 }, 2.6, 'in'); r.arms('out'); r.osc('armL', 40, 3, 2.6); r.osc('armR', 40, 3, 2.6, { ph: 2 }); r.osc('lean', 0.16, 1.5, 2.6); E.sfx('roll', { dur: 2.6, gain: 0.5 }); for (let k = 0; k < 5; k++) E.sfx('scramble', { dt: 0.3 + k * 0.46, gain: 0.5, pitch: 1 + k * 0.1 }); E.mark('logroll');
      E.wait(2.6); E.music(null); E.sfx('thud'); E.cam.shake(14, 0.3); r.detach(); r.layer(300); r.tw({ gait: 0, lean: 0 }, 0.05); r.face('shock', 0.05); r.arms('up', 0.08); r.arcTo(1330, WL + 24 - 110, 180, 0.45, { spin: 360, land: false }); // bump!
      E.wait(0.45); r.set({ spin: 0 }); r.attach(turtle, 'top', { scale: false, rot: false, flip: false }); r.squash(0.4, 0.5); r.face('dizzy'); r.arms('down'); E.sfx('bonk', { pitch: 0.8 }); turtle.squash(0.08, 0.3); E.wait(0.9);
      // three: a stone with a head
      turtle.tw({ out: 1 }, 0.5, 'back'); turtle.tw({ y: WL + 12 }, 0.5, 'io'); E.sfx('creak'); E.sfx('pop', { dt: 0.3, pitch: 0.8 }); r.face('oh'); r.look(1, 1); E.mark('turtle'); E.wait(1.0); r.emote('?', 0.8); E.wait(0.9); E.sfx('blink'); E.wait(0.4);
      r.look(e4); r.face('shock', 0.08, 'big'); E.wait(0.5); r.face('determined'); r.arms('point'); r.tw({ lean: 0.2 }, 0.2); r.think(eggIcon(0), 1.1); E.music('heroic'); E.wait(1.3); // follow that egg!
      for (let i = 0; i < 3; i++) { turtle.tw({ x: 1330 + (i + 1) * 16 }, 0.35, 'io'); E.sfx('tick', { pitch: 0.8 }); if (i === 0) E.at(0.5, () => { E.music(null); E.sfx('rewind', { dur: 0.3, gain: 0.4 }); }); E.wait(1.0); } // ...at full turtle speed
      r.face('deadpan'); r.arms('down'); r.tw({ lean: 0 }, 0.2); toCam(r, 1.3);
      epad.tw({ x: 1602 }, 1.6, 'io'); r.look(e4); E.wait(1.6); E.sfx('thud', { gain: 0.4 }); epad.squash(0.2, 0.3); e4.detach(); e4.layer(1500); e4.arcTo(1790, GY, 190, 0.5, { spin: 360, land: false }); E.sfx('boing', { pitch: 1.6 }); r.take('shock'); // the egg gets there first, and hops ashore
      E.wait(0.5); E.sfx('boing', { pitch: 1.8, gain: 0.6 }); e4.arcTo(1960, GY, 90, 0.35, { spin: 300, land: false }); E.wait(0.35); e4.rollTo(2300, 0.5, 'lin'); E.wait(0.5);
      r.face('plead'); r.arms('beg'); r.jitter(4, 0.8); r.voice('whimper'); E.wait(0.9); r.arms('point'); r.osc('armR', 25, 6, 0.8); r.face('angry'); r.voice('hey'); E.wait(0.9); // faster! please!
      E.sfx('blink'); E.wait(0.5); turtle.tw({ out: 0 }, 0.5, 'io'); turtle.tw({ y: WL + 24 }, 0.5, 'io'); E.sfx('slideDown', { gain: 0.4 }); r.face('oh'); r.look(1, 1); E.wait(0.8); r.face('deadpan'); r.arms('down'); toCam(r, 0.9); // the turtle goes back to bed
      // so he runs. On the water
      r.detach(); r.layer(300); r.face('determined'); E.music('chase'); r.imp_({ k: 'sq', amp: 0.3, dur: 0.2, f: 0.6 }); E.wait(0.14); r.arcTo(1500, WL, 130, 0.3, { land: false }); E.sfx('jump'); E.wait(0.3);
      r.set({ gait: 1, lean: 0.3 }); r.tw({ walk: r.v('walk') + 8 }, 1.3, 'lin'); r.tw({ x: 1700 }, 0.5, 'lin'); r.tw({ y: GY }, 0.5, 'out'); for (let k = 0; k < 5; k++) E.at(k * 0.1, () => { E.fx('splash', [1500 + k * 44, WL], { s: 0.6 }); E.sfx('splash', { gain: 0.4, pitch: 1.4 + k * 0.1 }); }); E.mark('waterRun');
      E.wait(0.5); r.tw({ x: 2400 }, 0.6, 'lin'); E.sfx('run', { dur: 0.6, gain: 0.5 }); E.wait(0.9);
      E.music(null); turtle.tw({ out: 1 }, 0.4, 'back'); E.sfx('pop', { pitch: 0.8 }); E.wait(0.9); E.sfx('blink'); E.wait(0.7); // the turtle has a look
    }

    // =============== ACT 5: the big sleepy bird ===============
    E.mark('act5'); E.scene('jungle', { tr: 'whip' });
    {
      const MX = 1400, f = E.add('twig', -300, GY), e5 = E.prop('tegg', 380, GY), momo = E.add('tot', MX, GY - 30, { size: 2.6, dir: -1, face: 'asleep', look: { body: '#b06fd8', belly: '#ffe9b8' } }), bn = E.prop('nest', MX, GY + 30, { size: 2.3 });
      E.prop('rock', 400, GY + 4, { size: 0.9 }); E.prop('rock', 730, GY + 8, { size: 1.05 }); E.prop('bloom', 850, GY + 6); E.prop('bloom', 1100, GY + 6, { size: 1.08 });
      const hat = E.prop('lilypad', 0, 0, { size: 0.62 }); hat.attach(f, 'top', { dy: 16, scale: false }); hat.layer(3); e5.layer(60);
      const snore = () => { momo.voice('snore', { pitch: 0.6, gain: 0.5 }); momo.squash(-0.04, 1.2, 0.8); momo.fx('zzz', { anchor: 'head', dur: 1.6, dx: 150 }); };
      const wake = (ly = 0.5) => { E.music(null); momo.face('sus', 0.12); momo.tw({ lx: 0.9, ly }, 0.12); E.sfx('blink'); momo.squash(-0.06, 0.3); };
      const sleep = () => { momo.face('asleep', 0.5, 'io'); snore(); };
      const ball = (on) => { f.tw(on ? { sy: 0.62, sx: 1.22 } : { sy: 1, sx: 1 }, 0.14, 'back'); f.arms(on ? 'cover' : 'down', 0.1); };
      E.cam.cut({ x: 1240, y: 560, zoom: 1.3 }); E.music('lullaby', { vol: 0.6 }); snore(); E.wait(1.5);
      E.sfx('roll', { dur: 1.0, gain: 0.5 }); e5.rollTo(1170, 1.1, 'lin'); E.wait(1.1);
      { const a = momo.anchor('top', E.t + 0.7); e5.arcTo(a[0] - 10, a[1] + 13, 190, 0.7, { spin: 360, land: false }); } E.sfx('boing', { pitch: 1.5 }); bn.squash(0.1, 0.3); E.wait(0.7); // off the nest... and onto the pile. Everybody has one
      e5.set({ spin: 0 }); e5.attach(momo, 'top', { dx: 4, dy: 5, scale: false }); e5.layer(3); E.sfx('pop'); momo.squash(0.12, 0.5); E.music(null); E.wait(0.5); wake(-0.8); E.wait(0.9); sleep(); E.music('lullaby', { vol: 0.6 }); E.wait(1.1);
      E.mark('bird'); E.cam.wide(0.6); f.enter(300, 'run', 'left'); E.wait(f.last + 0.2); f.face('dizzy'); f.voice('phew', { gain: 0.6 }); E.wait(0.6); f.look(-1, 0); E.wait(0.4); f.look(1, 0); E.wait(0.4);
      f.look(e5); f.take('shock', { sfx: false, voice: false }); E.wait(0.9); E.cam.to({ x: 1320, y: 520, zoom: 1.4 }, 0.5); snore(); E.wait(1.2); E.cam.wide(0.5); f.face('gulp'); f.arms('cover'); E.wait(0.8); f.arms('down'); // it is on her HEAD. Shhh
      // one: a stone among the stones
      E.music('sneak'); f.face('determined'); f.sneakTo(565, 1.3).w(); E.sfx('snap'); E.sfx('crack', { gain: 0.5 }); f.face('gulp', 0.05); E.wait(0.15); wake(); E.wait(0.1);
      skin(f, 'stone', 0.08); ball(true); f.face('asleep', 0.08, 'lin', { sm: 0 }); E.sfx('pop', { pitch: 0.7 }); E.mark('stone'); E.wait(1.0); momo.emote('?', 0.9, { s: 1.4 }); E.wait(1.1); sleep(); E.wait(1.0); f.face('sus', 0.15); E.wait(0.6);
      // two: a flower among the flowers
      ball(false); E.music('sneak'); f.face('determined'); f.sneakTo(975, 1.4).w(); f.voice('hic'); f.hop(1, 40, 0.2); f.face('gulp', 0.05); E.wait(0.25); wake(); E.wait(0.1);
      skin(f, 'pink', 0.08); f.arms('up', 0.1); f.tw({ sx: 0.82, sy: 1.08 }, 0.12, 'back'); f.face('asleep', 0.08, 'lin', { sm: 0.4 }); E.sfx('pop', { pitch: 1.3 }); E.mark('flower'); E.wait(1.2);
      const bf5 = E.prop('butterfly', 600, 280, { color: '#7fd4ff' }); bf5.layer(4000); { const a = f.anchor('face', E.t + 1.0); bf5.moveTo(a[0] + 34, a[1] + 30, 1.0, 'io'); } E.wait(1.0); bf5.attach(f, 'face', { dx: 34, dy: 34, scale: false }); bf5.layer(3); E.sfx('ting', { gain: 0.4 }); f.face('oh', 0.1, 'lin', { mo: 0 }); f.tw({ split: 1, lx: -0.8, ly: 0.5 }, 0.15); f.jitter(2, 0.8); E.wait(1.0); // a butterfly believes it
      momo.voice('hmm', { pitch: 0.6, gain: 0.6 }); E.wait(0.6); sleep(); E.wait(0.9); bf5.detach(); bf5.layer(4000); bf5.moveTo(300, -100, 1.2, 'in'); f.set({ split: 0 }); f.tw({ sx: 1, sy: 1 }, 0.2); f.arms('down'); f.face('dizzy'); f.voice('phew', { gain: 0.5 }); E.wait(0.7);
      // three: part of the bird
      E.music('sneak'); f.face('determined'); f.sneakTo(1130, 0.9).w(); E.music(null); f.look(0.6, -1); E.wait(0.5); f.face('strain'); f.layer(1200);
      { const a = momo.anchor('top'); f.jumpTo(a[0] + 36, a[1] + 8, 330, 0.7); } E.wait(0.84); f.attach(momo, 'top', { dx: -14, dy: 3, scale: false, flip: false }); f.layer(2); momo.squash(0.16, 0.5); wake(-1); f.face('scared', 0.05);
      ['plaid', 'red', 'blue'].forEach((s, i) => E.at(i * 0.13, () => { skin(f, s, 0.05); E.sfx('blink', { pitch: 1 + i * 0.15 }); })); f.jitter(4, 0.4); E.wait(0.42); // er... er... er...
      skin(f, 'plum', 0.08); ball(true); f.face('asleep', 0.06, 'lin', { sm: 0 }); E.sfx('pop', { pitch: 0.9 }); E.cam.to({ x: 1300, y: 470, zoom: 1.35 }, 0.5); E.mark('plum'); E.wait(1.2); momo.voice('hmm', { pitch: 0.6, gain: 0.6 }); E.wait(0.7); sleep(); E.wait(1.1); // just a few more feathers
      ball(false); f.face('sus'); f.look(0, 1); E.wait(0.5); f.arms('carry'); e5.attach(f, 'top', { dy: 4, scale: false }); e5.layer(3); E.sfx('pop', { pitch: 1.3 }); f.face('joy'); f.bounce(10, 3, 0.9); E.fx('sparkle', e5, { n: 6, r: 90 }); E.mark('gotIt'); E.wait(1.2); // GOT IT
      // she stretches
      momo.face('asleep', 0.3, 'io', { mo: 1.2 }); momo.voice('yawn', { pitch: 0.7, gain: 0.7 }); momo.tw({ sy: 1.24, sx: 0.9 }, 0.8, 'io'); f.face('scared'); f.osc('rot', 8, 3, 0.8); E.wait(0.9);
      momo.tw({ sy: 1, sx: 1 }, 0.3, 'elastic'); momo.face('asleep', 0.2); E.sfx('spring'); f.detach(); f.layer(1200); f.turn('right'); f.arms('up', 0.08); f.arcTo(1010, GY, 330, 0.75, { spin: -360, sfx: 'thud' }); e5.detach(); e5.layer(1500); e5.arcTo(1050, GY - 124, 560, 1.15, { spin: 540, land: false }); f.voice('wah'); E.cam.wide(0.5);
      E.wait(0.75); f.set({ spin: 0 }); f.face('dizzy'); f.look(0.2, -1); f.arms('carry'); E.wait(0.4); hug(f, e5); f.squash(0.2, 0.35); E.sfx('pat'); f.face('grin'); E.wait(0.5); skin(f, 'green', 0.3); f.voice('phew', { gain: 0.6 }); E.wait(0.5);
      // ...and now she is awake
      momo.face('neutral', 0.15); momo.tw({ lx: 0.9, ly: 0.6 }, 0.1); E.sfx('blink'); E.sfx('sting', { gain: 0.4 }); f.look(momo); f.face('gulp', 0.08); E.mark('awake'); E.wait(1.2);
      skin(f, 'stone', 0.6); E.sfx('slideDown', { gain: 0.3 }); E.wait(0.7); ball(true); e5.layer(-3); f.face('asleep', 0.08, 'lin', { sm: 0 }); E.sfx('pop', { pitch: 0.7 }); E.wait(0.8); // nobody here. Just a stone. A round one
      momo.tw({ rot: -8 }, 0.3, 'io'); momo.emote('?', 0.8, { s: 1.4 }); E.wait(1.0); momo.tw({ rot: 0 }, 0.2); momo.face('love', 0.2); momo.fx('hearts', { anchor: 'head' }); momo.voice('aww', { pitch: 0.6 }); E.music('love'); E.wait(1.1); // what a lovely big egg!
      momo.layer(-200); momo.jumpTo(1010, GY - 96, 260, 0.7, { landSfx: 'thud' }); E.wait(0.84);
      f.tw({ sy: 0.4, sx: 1.5 }, 0.07, 'out'); f.face('ouch', 0.05, 'lin', { eo: 1.4, es: 1.2 }); E.sfx('squeak', { pitch: 0.7 }); E.cam.shake(24, 0.4); E.music(null); momo.face('zen', 0.2); // she sits on it
      e5.detach(); e5.layer(1500); e5.arcTo(520, -400, 100, 0.7, { spin: -720, land: false }); E.sfx('pop', { pitch: 1.5 }); E.sfx('whistleUp', { gain: 0.6 }); E.at(0.95, () => { E.fx('twinkle', [520, 120]); E.sfx('ting'); }); E.mark('thumb'); // and the real one pops out like a bar of soap
      E.wait(0.5); momo.osc('rot', 5, 2, 0.9); momo.fx('hearts', { anchor: 'head' }); E.wait(0.9); f.face('deadpan', 0.1, 'lin', { ly: -0.8, lx: -0.6 }); E.wait(0.8); toCam(f, 1.2); sleep(); E.wait(0.5);
      f.jitter(4, 0.6); E.sfx('stretch'); E.wait(0.6); f.layer(0); f.tw({ x: 760, sy: 0.3, sx: 1.7 }, 0.3, 'in'); E.wait(0.3); momo.tw({ y: GY - 30 }, 0.14, 'in'); f.tw({ sy: 1, sx: 1 }, 0.4, 'elastic'); f.arms('down'); E.sfx('pop'); E.at(0.14, () => { E.sfx('thud', { gain: 0.6 }); momo.squash(0.2, 0.5); }); // out he squeezes
      E.wait(0.6); skin(f, 'green', 0.2); f.turn('left'); f.look(0.6, -1); f.face('shock', 0.06, 'big'); E.wait(0.5); E.music('chase'); f.exit('left', 'run'); E.wait(1.1); E.music(null); snore(); E.wait(1.0);
    }

    // =============== THE DROP ===============
    E.mark('finale'); home({ tr: 'whip' }); const org = E.prop('orange', 0, 0); org.attach(nest, 'top', { dy: 6, scale: false }); org.layer(3);
    egg = E.prop('tegg', 706, -400); egg.layer(1500); twig = E.add('twig', 2300, GY, { dir: -1 }); tg = tongue(twig); tot = E.add('tot', 2500, 200, { dir: -1 });
    const hat = E.prop('lilypad', 0, 0, { size: 0.62 }); hat.attach(twig, 'top', { dy: 16, scale: false }); hat.layer(3); const feather = E.prop('feather', 0, 0); feather.attach(twig, 'top', { dx: -34, dy: 30, scale: false }); feather.set({ rot: -30 }); feather.layer(4);
    E.cam.cut({ x: 900, y: 480, zoom: 1.06 }); E.music('zen', { vol: 0.7 }); boulder.fx('zzz', { anchor: 'head', dur: 2.4, dx: -150 }); boulder.voice('snore', { gain: 0.5 }); E.wait(1.5);
    E.music(null); E.sfx('fall', { gain: 0.5, pitch: 0.8 }); twig.face('scared'); twig.arms('carry'); twig.enter(1240, 'run', 'right'); E.wait(twig.last + 0.1); twig.look(0.3, -1);
    E.music('tense'); twig.walkTo(1020, 0.4, { keepDir: true }); E.wait(0.5); twig.walkTo(1160, 0.35, { keepDir: true }); E.wait(0.45); twig.walkTo(1040, 0.3, { keepDir: true }); E.wait(0.4); twig.face('determined'); twig.voice('hey'); E.sfx('fall', { gain: 0.8 }); E.wait(0.5); // I got it, I got it...
    egg.tw({ y: GY - 176 }, 0.5, 'in'); E.wait(0.2); twig.face('happy', 0.05, 'lin', { mo: 0.8, eo: 0 }); twig.arms('up', 0.08); twig.tw({ rot: -90, x: 1000 }, 0.3, 'out'); E.sfx('whoosh'); E.music(null); E.wait(0.3); // ...he has not got it
    E.sfx('thud', { gain: 0.6 }); twig.fx('dust', { anchor: 'feet', s: 1.2 }); E.sfx('boing', { pitch: 1.3 }); boulder.squash(0.12, 0.6); boulder.osc('sx', 0.03, 5, 0.6); E.cam.shake(10, 0.25); E.mark('belly');
    egg.arcTo(BX + 66, GY - 358, 150, 0.5, { spin: -360, land: false }); E.wait(0.5); E.sfx('squeak', { pitch: 1.4 }); boulder.squash(0.06, 0.4); boulder.face('chill', 0.1); boulder.tw({ lx: 0.4, ly: 0.9 }, 0.1); // off the belly, off the nose...
    { const a = nest.anchor('top', E.t + 0.6); egg.arcTo(a[0], a[1], 200, 0.6, { spin: -360, land: false }); } E.wait(0.6); inNest(); nest.squash(0.3, 0.45); E.sfx('ting'); E.fx('sparkle', egg, { n: 6, r: 90 }); boulder.tw({ lx: 0, ly: -1 }, 0.15); // ...and home
    org.detach(); org.layer(1500); org.arcTo(808, GY - 96, 330, 0.9, { spin: 540, land: false }); E.sfx('pop'); E.wait(0.5); boulder.face('zen', 0.5, 'io'); boulder.voice('sigh', { gain: 0.5 });
    twig.face('oh', 0.1); twig.tw({ rot: -72 }, 0.2, 'out'); twig.look(0.3, -1); E.wait(0.4); twig.face('ko', 0.04); twig.tw({ rot: -90 }, 0.05); E.sfx('bonk', { pitch: 1.2 }); twig.fx('impact', { anchor: 'head', s: 0.5 }); E.cam.shake(10, 0.25); org.arcTo(1160, GY, 150, 0.5, { spin: 300 }); E.at(0.5, () => { org.rollTo(1500, 1.0, 'out'); }); // the orange has to go somewhere
    twig.fx('stars', { anchor: 'head', dur: 1.2, n: 3 }); E.wait(1.3); twig.tw({ rot: 0 }, 0.35, 'back'); twig.sfx('hop', { gain: 0.5 }); twig.arms('down'); twig.face('dizzy'); E.wait(0.5); twig.look(egg); twig.face('oh'); E.wait(0.5); E.cam.to({ x: BX + 60, y: 330, zoom: 1.8 }, 0.5); E.wait(0.5); E.sfx('sparkle', { gain: 0.5 }); E.wait(0.9); // as if nothing had happened
    E.cam.to({ x: 900, y: 480, zoom: 1.06 }, 0.5); twig.face('cry'); twig.voice('phew'); E.wait(0.5); twig.faint(); E.wait(1.1);
    // Tot comes home
    E.mark('totBack'); E.sfx('tweet', { gain: 0.7, at: 1900 }); E.sfx('tweet', { gain: 0.7, dt: 0.25, at: 1900 }); twig.face('shock', 0.05, 'big'); E.wait(0.4);
    twig.getUp(); E.wait(0.3); twig.runTo(PX, 0.3, { scramble: false }); tot.set({ gait: 1 }); tot.layer(2000); { const a = nest.anchor('top', E.t + 1.5); tot.moveTo(a[0] - 74, a[1] - 30, 1.5, 'io'); }
    E.wait(0.55); twig.turn('left'); twig.shake(10, 0.3); twig.fx('poof', { s: 0.8 }); hat.detach(); hat.layer(0); hat.arcTo(1420, GY + 20, 160, 0.5, { spin: 360, land: false }); E.sfx('pop', { pitch: 0.8 }); E.wait(0.4); salute(twig); twig.face('grin', 0.1, 'lin', { te: 1 }); E.wait(0.55);
    onRim(-74); tot.squash(0.2, 0.3); E.sfx('tweet', { gain: 0.5 }); E.wait(0.4); E.cam.to({ x: BX + 90, y: 330, zoom: 1.8 }, 0.5); tot.face('sus'); E.wait(0.9);
    for (let i = 0; i < 2; i++) { tot.tw({ rot: 24 }, 0.08, 'snap'); E.at(0.1, () => tot.tw({ rot: 0 }, 0.14, 'back')); E.sfx('ting', { pitch: 1.5 + i * 0.2, dt: 0.08 }); E.wait(0.32); } E.wait(0.5); tot.face('happy'); E.fx('sparkle', egg, { n: 5, r: 80 }); E.wait(0.7); tot.look(1, 0.7); tot.face('sus'); E.wait(0.6); // tap, tap. All good. And the babysitter?
    E.cam.cut({ x: PX - 30, y: 630, zoom: 1.55 }); twig.fx('sweat', { anchor: 'head' }); twig.jitter(2, 2.4); twig.osc('split', 0.5, 2.2, 2.4); E.mark('wreck'); E.wait(1.0);
    feather.detach(); feather.layer(2000); feather.keys('x', [[0.6, PX - 80, 'io'], [1.2, PX - 10, 'io'], [1.8, PX - 70, 'io']]); feather.tw({ y: GY + 10, rot: 60 }, 1.8, 'lin'); twig.look(0.6, 0.4); E.wait(1.0); twig.face('whistle', 0.15); E.sfx('whistleUp', { gain: 0.25, pitch: 1.6 }); E.wait(1.2); // feather? What feather?
    E.cam.cut({ x: 900, y: 480, zoom: 1.06 }); tot.emote('?', 0.8); E.wait(1.0); tot.face('happy'); tot.nod(); E.sfx('tweet', { gain: 0.6 }); E.music('stroll'); E.wait(0.8); twig.arms('down'); twig.face('dizzy'); twig.squash(0.25, 0.5); twig.voice('phew'); E.wait(1.0);
    // crack
    E.mark('hatch'); E.music(null); E.sfx('crack', { gain: 0.7 }); egg.jitter(4, 0.4); egg.tw({ crack: 0.45 }, 0.1); tot.face('shock', 0.08, 'big'); tot.hop(1, 30, 0.2); twig.face('shock', 0.08, 'big'); twig.look(egg); boulder.face('chill', 0.2); boulder.tw({ ly: -1, lx: 0 }, 0.2); E.cam.to({ x: BX + 70, y: 330, zoom: 1.9 }, 0.5); E.wait(1.1);
    E.sfx('crack'); egg.tw({ crack: 1 }, 0.1); egg.jitter(5, 1.0); E.sfx('drumroll', { dur: 1.0, gain: 0.5 }); E.wait(1.1);
    egg.hide(); const sb = E.prop('shellbot', 0, 0); sb.attach(nest, 'top', { scale: false }); sb.layer(3.5);
    const chick = E.add('tot', 0, 0, { size: 0.6, face: 'asleep', look: { body: '#ffd84a', belly: '#fff6c9' } }); chick.attach(nest, 'top', { dy: -10, scale: false }); chick.layer(3);
    const cap = E.prop('shelltop', 0, 0, { size: 0.8 }); cap.attach(chick, 'top', { dy: 20, scale: false }); cap.layer(6); chick.set({ sy: 0.2 }); chick.tw({ sy: 1 }, 0.3, 'big');
    E.sfx('pop'); E.sfx('shatter', { gain: 0.3 }); E.fx('debris', sb, { col: '#fff3d0', n: 8 }); E.fx('sparkle', chick, { n: 8, r: 110 }); E.mark('chick'); E.wait(0.9); chick.face('neutral', 0.3); E.sfx('blink'); E.wait(0.7); E.sfx('tweet', { pitch: 1.9, gain: 0.6 }); chick.hop(1, 14, 0.2); E.music('love'); tot.face('love'); E.wait(0.9);
    // and the very first thing it sees...
    E.cam.to({ x: 880, y: 480, zoom: 1.1 }, 0.7); chick.look(1, 0.6); E.wait(0.8); twig.face('oh'); twig.wave(0.7); E.wait(0.9); chick.face('love', 0.2); chick.fx('hearts', { anchor: 'head' }); E.sfx('tweet', { pitch: 2.0, gain: 0.6 }); E.sfx('tweet', { pitch: 2.2, gain: 0.6, dt: 0.2 }); chick.hop(2, 16, 0.2); E.mark('love'); E.wait(1.0);
    tot.face('joy'); tot.hop(2, 20, 0.2); E.sfx('tweet', { gain: 0.6 }); E.wait(0.6); chick.detach(); chick.set({ gait: 1 }); chick.layer(2500); { const a = twig.anchor('top', E.t + 1.0); chick.arcTo(a[0], a[1] + 14, 150, 1.0, { land: false }); } twig.look(0, -1); twig.arms('carry'); tot.face('oh'); E.wait(1.0);
    chick.set({ gait: 0 }); chick.attach(twig, 'top', { dy: 14, scale: false, flip: false }); chick.layer(5); chick.turn('left'); chick.squash(0.3, 0.4); twig.squash(0.2, 0.4); E.sfx('pop', { pitch: 1.4 }); twig.arms('down'); twig.face('oh', 0.1); twig.tw({ lx: 0, ly: -1 }, 0.1); E.wait(0.8); // ...is Twig
    chick.osc('rot', 10, 2, 1.0); E.sfx('tweet', { pitch: 2.0, gain: 0.5 }); chick.face('zen', 0.3); E.wait(0.9); twig.face('love', 0.3); E.fx('hearts', twig, { anchor: 'head', dy: -60 }); E.wait(1.2);
    flyTo(PX - 210, 520, 0.8); E.wait(0.8); tot.turn('right'); tot.osc('y', 10, 2, 3.2); tot.face('happy'); E.sfx('tweet', { gain: 0.7 }); E.sfx('tweet', { gain: 0.7, dt: 0.25 }); E.wait(0.8); chick.face('sus', 0.1); chick.turn('right'); E.wait(0.3); chick.tw({ sy: 0.7 }, 0.2, 'back'); chick.face('zen', 0.2); E.sfx('squeak', { pitch: 1.8, gain: 0.5 }); E.wait(0.8); // come to mama? No thank you
    E.music(null); tot.face('deadpan'); tot.tw({ turn: 0, lx: 0, ly: 0 }, 0.1); E.sfx('tick'); E.wait(1.1); tot.tw({ turn: 0.55 }, 0.1);
    boulder.face('happy', 0.3); boulder.voice('laugh', { dur: 0.8, gain: 0.6 }); boulder.bounce(8, 5, 0.8); nest.osc('rot', 4, 3, 0.8); E.wait(1.0); tot.face('happy'); E.sfx('tweet', { gain: 0.5 }); E.music('stroll'); // oh well: a day off
    tot.turn('left'); { const a = nest.anchor('top', E.t + 1.0); tot.moveTo(a[0], a[1] - 8, 1.0, 'io'); } E.wait(1.0); sb.hide(); tot.set({ gait: 0 }); tot.attach(nest, 'top', { dy: -8, scale: false }); tot.layer(3); tot.turn('right'); tot.squash(0.25, 0.4); tot.face('asleep', 0.5); tot.fx('zzz', { anchor: 'head', dur: 2.5 }); boulder.face('zen', 0.5, 'io'); E.wait(0.9);
    twig.face('deadpan'); toCam(twig, 1.1); E.sfx('tweet', { pitch: 2.0, gain: 0.5 }); chick.hop(1, 10, 0.2); twig.face('smile', 0.3); E.wait(1.0);

    // =============== SUNSET: two piles ===============
    E.mark('sunset'); home({ time: 'sunset', tr: 'fade', bx: 700 }); E.music('chill');
    tot = E.add('tot', 0, 0, { face: 'asleep' }); tot.attach(nest, 'top', { dy: -8, scale: false }); tot.layer(3); tot.fx('zzz', { anchor: 'head', dur: 14 });
    twig = E.add('twig', 1190, GY, { dir: -1, face: 'zen' }); const ts = stack(twig), flower = E.prop('flower', 0, 0, { color: '#ff7fb5' }); flower.attach(twig, 'top', { dy: 12, scale: false }); flower.layer(3); ts.items.push(flower);
    const ch2 = E.add('tot', 0, 0, { size: 0.6, face: 'asleep', look: { body: '#ffd84a', belly: '#fff6c9' } }); ch2.attach(flower, 'top', { dy: 6, scale: false, flip: false }); ch2.layer(4); ts.items.push(ch2);
    const cap2 = E.prop('shelltop', 0, 0, { size: 0.8 }); cap2.attach(ch2, 'top', { dy: 20, scale: false }); cap2.layer(6);
    E.cam.cut({ x: 950, y: 520, zoom: 1.25 }); E.cam.to({ zoom: 1.12 }, 9); twig.set({ turn: 0.2 }); boulder.set({ turn: 0.2 }); E.wait(1.6);
    boulder.voice('sigh', { gain: 0.6 }); boulder.squash(0.04, 0.8, 1); E.wait(0.8); twig.voice('sigh', { gain: 0.6 }); twig.squash(0.06, 0.8, 1); E.wait(1.1); // just like Boulder
    twig.face('sus', 0.2, 'lin', { lx: 0.9 }); twig.sfx('creak', { gain: 0.3 }); E.wait(0.8); twig.face('zen', 0.2); E.wait(0.7); // (one eye checks he is doing it right)
    const o2 = E.prop('orange', 700, -400); E.sfx('fall', { gain: 0.4 }); E.wait(0.45); st.items.push(tot); st.add(o2, { drop: 700, dur: 0.3, sfx: 'boing' }); E.wait(0.3); boulder.squash(0.1, 0.5); tot.squash(0.3, 0.4); E.wait(1.0); // plop. Boulder does not mind
    twig.face('gulp', 0.15); twig.tw({ lx: 0, ly: -1 }, 0.15); E.sfx('fall', { gain: 0.4, pitch: 1.3 }); E.wait(0.7);
    const berry = E.prop('orange', 1190, -400, { size: 0.55 }); ts.add(berry, { drop: 700, dur: 0.3, sfx: 'boing' }); E.wait(0.3); twig.squash(0.3, 0.6); ch2.squash(0.3, 0.4); ts.wobble(7, 1.4); twig.face('strain', 0.08); twig.jitter(3, 1.2); E.mark('berry'); E.wait(1.4); // plop. Twig minds a bit
    twig.face('zen', 0.5, 'io'); twig.voice('phew', { gain: 0.5 }); E.wait(0.9); ch2.face('happy', 0.3); E.sfx('tweet', { pitch: 2.0, gain: 0.5 }); ch2.hop(1, 10, 0.2); E.wait(0.7);
    skin(twig, 'chick', 0.6); E.sfx('magic', { gain: 0.5 }); twig.fx('sparkle', { n: 8, r: 150 }); ch2.face('love', 0.3); twig.face('smile', 0.4); E.wait(1.0); boulder.face('chill', 0.3); boulder.look(twig); E.wait(0.7); boulder.face('happy', 0.4); boulder.voice('laugh', { dur: 0.6, gain: 0.5 }); boulder.bounce(6, 5, 0.6); E.wait(1.0); twig.face('zen', 0.4); boulder.face('zen', 0.4); E.wait(0.8);
    E.end(twig);
  },
};
