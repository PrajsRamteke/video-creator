// Flip & Tusk, episode 8: Big and Small
module.exports = {
  title: 'Big and Small',
  description: 'A ray gun falls out of the sky and bonks Flip on the head. Green makes things BIG, pink makes them small... so Flip shrinks Tusk to pocket size and grabs his fish bucket! But a tiny walrus is still a very angry walrus, and a ray gun with a rodeo rider is a very wild ray gun.',
  tags: 'flip and tusk, funny cartoon, cartoon for kids, no dialogue cartoon, penguin cartoon, walrus, ray gun, giant, tiny, shrink ray, slapstick, funny animation, kids cartoon, silent cartoon, tiny wiggle tv',
  thumb: { t: 120.9, text: 'BIG|VS SMALL!', pos: 'left', colors: ['#7dff5a', '#ff2f9a'] },
  build(E, T) {
    const GY = T.GY, K = T.K, GRN = '#5fe04a', PNK = '#ff58c0', SKIN = '#b8704a';
    const deg = (r) => (r * 180) / Math.PI;

    // ---------------- episode props ----------------
    // the ray gun: dial on top (green = grow, pink = shrink). params: mode 0 green / 1 pink, charge 0..1 (wind-up glow), heat 0..1 (overheating)
    E.defProp('zapper', { w: 240, h: 150, shadow: false, params: { mode: 0, charge: 0, heat: 0 }, anchors: () => ({ muzzle: [134, -96], center: [10, -92], seat: [-22, -140], top: [-10, -150] }), draw(c, P) {
      const t = P.t, m = T.clamp(P.mode), col = K.mixc(GRN, PNK, m), hot = T.clamp(P.heat), ch = T.clamp(P.charge);
      if (hot > 0.02) c.translate(Math.sin(t * 63) * 5 * hot, Math.cos(t * 49) * 3 * hot);
      const red = K.mixc('#f0483e', '#ff8a2a', hot * 0.9);
      K.blob(c, (q) => { q.beginPath(); q.moveTo(-60, -70); q.lineTo(-26, -70); q.lineTo(-8, 0); q.lineTo(-52, 0); q.closePath(); }, '#5d6170', { sh: [6, 0] });
      K.blob(c, (q) => { q.beginPath(); q.moveTo(-70, -118); q.lineTo(-104, -158); q.lineTo(-40, -126); q.closePath(); }, '#ffd633', { sh: [0, -4], lw: 5 }); // tail fin
      K.blob(c, (q) => { q.beginPath(); q.moveTo(-96, -96); q.bezierCurveTo(-96, -150, 30, -146, 60, -122); q.lineTo(60, -70); q.bezierCurveTo(30, -50, -96, -48, -96, -96); q.closePath(); }, red, { sh: [0, -12] });
      for (let i = 0; i < 3; i++) K.ell(c, 72 + i * 20, -96, 8, 30 - i * 7, K.mixc('#ffd633', col, ch), K.INK, 5);
      if (ch > 0.02) K.glow(c, 134, -96, 40 + 110 * ch, col, 0.9);
      K.glow(c, 134, -96, 26 + 6 * Math.sin(t * 10), col, 0.7); K.ell(c, 132, -96, 11, 11, col, K.INK, 4);
      K.ell(c, -44, -98, 24, 24, col, K.INK, 5); K.ell(c, -51, -106, 8, 8, 'rgba(255,255,255,.8)');
      // dial
      c.save(); c.translate(6, -134);
      c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 24, Math.PI, Math.PI * 1.5); c.lineTo(0, 0); c.closePath(); K.paint(c, GRN);
      c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 24, Math.PI * 1.5, Math.PI * 2); c.lineTo(0, 0); c.closePath(); K.paint(c, PNK);
      c.beginPath(); c.arc(0, 0, 24, Math.PI, 0); c.closePath(); K.paint(c, null, K.INK, 5);
      K.poly(c, [[-15, -6], [-9, -15], [-3, -6]], '#fff', null); K.poly(c, [[4, -14], [16, -14], [10, -5]], '#fff', null); // grow / shrink arrows
      const a = -Math.PI / 2 + T.lerp(-0.85, 0.85, m); K.line(c, [[0, 0], [Math.cos(a) * 21, Math.sin(a) * 21]], K.INK, 6); K.ell(c, 0, 0, 6, 6, '#fff', K.INK, 3);
      c.restore();
      if (hot > 0.3) { c.globalAlpha = (hot - 0.3) * 0.9; K.glow(c, -10, -100, 150, '#ffdd55', 0.8); c.globalAlpha = 1; }
    } });
    // a little flying saucer for the space insert
    E.defProp('saucer', { w: 300, h: 150, shadow: false, anchors: () => ({ center: [0, -62], hatch: [0, -30] }), draw(c, P) {
      const t = P.t;
      K.blob(c, (q) => { q.beginPath(); q.ellipse(0, -84, 70, 66, 0, Math.PI, 0); q.closePath(); }, '#aee9ff', { sh: [-10, -8], dark: '#7cc7ea' });
      K.ell(c, 0, -104, 28, 26, '#8be36a', K.INK, 5); K.ell(c, 0, -108, 13, 14, '#fff', K.INK, 3.5); K.ell(c, 3 + Math.sin(t * 3) * 3, -104, 6, 7, K.INK); // pilot peeking
      K.ell(c, -28, -120, 9, 16, 'rgba(255,255,255,.6)', null, 0, 0.4);
      K.blob(c, (q) => { q.beginPath(); q.ellipse(0, -62, 150, 36, 0, 0, T.TAU); }, '#c9d3e6', { sh: [0, -10], dark: '#8e9ab3' });
      for (let i = 0; i < 6; i++) { const on = Math.floor(t * 8 + i) % 3 === 0; K.ell(c, -110 + i * 44, -58, 11, 9, on ? ['#ffd633', '#ff5a7a', '#44c8f5'][i % 3] : '#5d6170', K.INK, 4); }
      K.blob(c, (q) => { q.beginPath(); q.ellipse(0, -32, 66, 16, 0, 0, T.TAU); }, '#8a96b0', { sh: [0, -5] });
    } });
    // Tusk's fish bucket. params: fish (how many), fs (fish size)
    E.defProp('pail', { w: 150, h: 130, params: { fish: 3, fs: 1 }, draw(c, P) {
      const n = Math.round(P.fish), s = T.clamp(P.fs, 0.05, 1);
      for (let i = 0; i < n; i++) T.fishShape(c, (-30 + i * 32) * (0.4 + 0.6 * s), -118 - ((i % 2) * 14 + 30) * s, 0.62 * s, ['#48b4e6', '#5fc9d8', '#3f9ad8'][i % 3], -1.35 + i * 0.25);
      K.blob(c, (q) => { q.beginPath(); q.moveTo(-70, -118); q.lineTo(70, -118); q.lineTo(54, -4); q.quadraticCurveTo(0, 8, -54, -4); q.closePath(); }, '#b9773f', { sh: [10, 0] });
      for (const y of [-92, -34]) { c.beginPath(); c.moveTo(-68 + (y + 118) * 0.14, y); c.quadraticCurveTo(0, y + 12, 68 - (y + 118) * 0.14, y); K.paint(c, null, K.INK, 13); K.paint(c, null, '#aeb9cc', 7); }
      K.ell(c, 0, -118, 70, 14, K.shade('#b9773f', 0.6), K.INK, 5); c.beginPath(); c.arc(0, -118, 78, Math.PI * 1.08, Math.PI * 1.92); K.paint(c, null, K.INK, 6);
    } });
    E.defProp('fork', { w: 40, h: 170, shadow: false, draw(c, P) {
      K.line(c, [[0, 0], [0, -110]], K.INK, 15); K.line(c, [[0, 0], [0, -110]], '#dfe6f2', 8);
      K.blob(c, (q) => { q.beginPath(); q.moveTo(-20, -104); q.quadraticCurveTo(0, -96, 20, -104); q.lineTo(20, -124); q.lineTo(-20, -124); q.closePath(); }, '#dfe6f2', { sh: [4, 0], lw: 5 });
      for (const x of [-15, 0, 15]) { K.line(c, [[x, -122], [x, -168]], K.INK, 11); K.line(c, [[x, -122], [x, -168]], '#dfe6f2', 5); }
    } });
    E.defTune('rodeo', { bpm: 168, ch: 'G G C G D D G.D G', parts: [{ inst: 'whistle', vol: 0.24, gate: 0.8, mel: 'D5:1 B4:1 D5:1 G5:1 B5:2 G5:2 | A5:1 G5:1 E5:1 G5:1 B5:4 | C6:1 B5:1 A5:1 G5:1 E5:2 C5:2 | D5:1 E5:1 G5:1 A5:1 B5:4 | A5:1 B5:1 A5:1 G5:1 F#5:2 D5:2 | E5:1 F#5:1 A5:1 F#5:1 D5:4 | G5:1 A5:1 B5:1 D6:1 B5:2 G5:2 | A5:2 F#5:2 G5:2 R:2' }], bass: ['gallop', 'tuba', 0.45], comp: ['offbeat', 'uke', 0.2], drums: 'gallop' });

    // ---------------- helpers ----------------
    // a zigzag beam from the gun's muzzle to a target (entity or [x, y]), redrawn every frame so it follows both
    const beam = (gun, target, col, dur = 0.38, o = {}) => E.custom((c, t, S) => {
      const A = Array.isArray(gun) ? gun : S.anchor(gun, 'muzzle'), B = Array.isArray(target) ? target : S.anchor(target, o.anchor || 'center'), w = o.w || 1;
      const k = Math.floor(t * 24), dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, n = Math.max(4, Math.round(L / 70)), pts = [A];
      for (let i = 1; i < n; i++) { const j = (T.hash(k * 13 + i) - 0.5) * 56 * w; pts.push([A[0] + (dx * i) / n + nx * j, A[1] + (dy * i) / n + ny * j]); }
      pts.push(B);
      K.glow(c, B[0], B[1], 170 * w, col, 0.85); K.glow(c, A[0], A[1], 90 * w, col, 0.85);
      K.line(c, pts, K.INK, 26 * w); K.line(c, pts, col, 15 * w); K.line(c, pts, '#ffffff', 5 * w);
    }, { front: true, dur });
    const click = (gun, mode) => { gun.tw({ mode }, 0.12, 'snap'); E.sfx('click'); E.sfx('click', { dt: 0.07, pitch: 1.3 }); gun.fx('sparkle', { anchor: 'top', n: 3, r: 40, s: 0.6, col: mode ? PNK : GRN }); };
    // wind-up glow, then the beam. returns nothing; moves the clock by the wind-up
    const fire = (gun, target, o = {}) => {
      const col = o.col || (gun.v('mode') > 0.5 ? PNK : GRN);
      gun.tw({ charge: 1 }, o.wind || 0.42, 'in'); E.sfx('windup', { gain: 0.6 }); E.sfx('slideUp', { gain: 0.25, pitch: 1.6 }); gun.jitter(3, o.wind || 0.42, 30);
      E.wait(o.wind || 0.42);
      gun.tw({ charge: 0 }, 0.3); beam(gun, target, col, o.dur || 0.38, o); E.sfx('ray'); E.sfx('zap', { gain: 0.45 }); E.fx('flash', null, { a: 0.22, col }); E.cam.shake(o.shake || 9, 0.25);
      return col;
    };
    // the target wobbles, then grows / shrinks with an elastic ease. returns the time it takes
    const morph = (ent, to, col, o = {}) => {
      const big = to > ent.v('size'), d = o.dur || 0.7;
      ent.fx('glow', { col, r: o.r || 170, dur: 0.6 + d }); ent.osc('sx', 0.16, 8, 0.45); ent.osc('sy', 0.16, 8, 0.45, { ph: Math.PI }); E.sfx('wobble', { gain: 0.45 });
      E.at(0.45, () => { ent.grow(to, d, o.ease || 'elastic'); if (big) { E.sfx('inflate'); E.sfx('slideUp', { gain: 0.6 }); } else { E.sfx('slideDown', { gain: 0.7 }); E.sfx('squeak', { dt: d * 0.6 }); } E.fx('sparkle', ent, { anchor: o.anchor || 'center', col: '#ffffff', n: 9, r: o.sr || 150 }); });
      return 0.45 + d;
    };
    // turn a lying gun (via spin) so its muzzle points at P
    const aimGun = (gun, P, dur = 0.15, ease = 'back') => { const c = gun.anchor('center'), a = deg(Math.atan2(P[1] - c[1], P[0] - c[0])), d = Math.abs(a) > 90 ? -1 : 1; gun.turn(d); let s = d === 1 ? a : a - 180; s = ((s + 540) % 360) - 180; gun.tw({ spin: s }, dur, ease); return s; };
    const lookCam = (x, face = 'deadpan') => { x.face(face, 0.1, 'back', { lx: 0, ly: 0 }); x.tw({ turn: 0 }, 0.1); };
    const unCam = (x) => x.tw({ turn: 0.55 }, 0.1);

    // =============== COLD OPEN: something falls from space ===============
    E.scene('space');
    const ufo = E.prop('saucer', 1180, 520, { size: 1.15 });
    E.cam.cut({ x: 1130, y: 470, zoom: 1.35 });
    ufo.osc('rot', 11, 2.4, 2.2); ufo.osc('y', 16, 1.7, 2.2); ufo.fx('smoke', { anchor: 'center', dur: 2.1 });
    E.sfx('wobble', { gain: 0.6 }); E.sfx('beep', { dt: 0.2 }); E.sfx('beep', { dt: 0.45, pitch: 0.8 }); E.sfx('pfft', { dt: 0.6, gain: 0.6 });
    const sgun = E.prop('zapper', 1180, 480, { size: 0.5 }); sgun.layer(-5); sgun.hide();
    E.wait(0.6);
    ufo.squash(0.2, 0.4); E.sfx('pop'); sgun.show(); E.fx('poof', [1180, 500], { s: 0.6 });
    sgun.moveTo(560, 1150, 1.0, 'in'); sgun.tw({ size: 0.12 }, 1.0, 'in'); sgun.spinBy(-3, 1.0, 'lin'); E.sfx('fall', { gain: 0.6, dt: 0.2 });
    E.cam.to({ x: 980, y: 560, zoom: 1.1 }, 1.0, 'io');
    E.wait(1.0);

    // the floe: Flip building a snowman base
    E.scene('floe');
    const ball = E.prop('snowball', 1150, GY, { size: 0.75 }); ball.layer(20);
    const flip = E.add('flip', 900, GY, { face: 'happy' });
    const gun = E.prop('zapper', 0, 0, { size: 0.55 }); gun.hide();
    E.music('chill'); E.cam.cut({ x: 1000, y: 650, zoom: 1.5 });
    flip.tw({ armR: 80, armL: 60 }, 0.15); flip.osc('armR', 14, 4, 0.9); flip.voice('hum', { dur: 0.9 }); flip.fx('notes', { anchor: 'head', dur: 1.2 });
    for (const k of [0.1, 0.35, 0.6]) E.at(k, () => { E.sfx('pat', { at: 1100 }); ball.squash(0.08, 0.2); });
    E.wait(0.4); E.fx('twinkle', [1240, 150], { s: 1.2 }); E.sfx('ting');
    E.wait(0.3); E.music(null); flip.arms('down'); flip.face('oh'); flip.look(0.3, -1); E.sfx('fall', { gain: 0.8 });
    E.cam.to({ x: 930, y: 560, zoom: 1.3 }, 0.6);
    E.wait(0.55);
    flip.face('gulp', 0.08); E.wait(0.2);
    gun.show(); gun.set({ x: 905, y: -200, spin: 200 }); gun.keys('y', [[0.25, 600, 'in']]); gun.tw({ spin: 0 }, 0.25);
    E.wait(0.25);
    flip.bonk({ dur: 1.3 }); E.sfx('clang', { gain: 0.7 }); E.mark('bonk');
    gun.keys('y', [[0.3, 330, 'out'], [0.6, 700, 'in']]); gun.tw({ x: 990 }, 0.6); gun.spinBy(1, 0.6, 'lin');
    E.wait(0.6);
    flip.face('shock', 0.06); flip.arms([60, 110], 0.08); gun.attach(flip, 'handR', { dx: 18, dy: 22 }); gun.layer(3); E.sfx('pop'); // catch!
    gun.osc('rot', 25, 5, 0.6); flip.osc('rot', 8, 5, 0.6); E.sfx('scramble', { gain: 0.5 }); // fumble
    E.wait(0.55);
    flip.face('oh'); flip.look(1, 0.6); flip.tw({ armR: 75 }, 0.2); E.cam.to({ x: 1000, y: 600, zoom: 1.9 }, 0.3);
    E.wait(0.35);
    E.cutaway('rays', { color: '#7a3cff' }, () => { // glory shot
      const g = E.prop('zapper', 960, 760, { size: 3.3 }); g.osc('rot', 4, 0.5, 2); g.osc('y', 14, 0.6, 2);
      E.sfx('magic'); E.music('heroic'); E.fx('sparkle', [960, 450], { n: 12, r: 480, dur: 1.9, s: 1.6 }); E.cam.cut({ zoom: 1 }); E.cam.to({ zoom: 1.15 }, 1.6, 'out'); E.wait(1.6);
    });
    E.music(null);
    // he backs off, turning it over... and pulls the trigger by accident
    E.cam.cut({ x: 820, y: 620, zoom: 1.45 }); flip.face('think'); flip.walkTo(720, 0.45, { keepDir: true }); gun.osc('spin', 20, 2, 0.5);
    E.wait(0.45);
    flip.tw({ armR: 85 }, 0.15); gun.shake(4, 0.3); E.sfx('click'); E.wait(0.3);
    flip.face('oh', 0.1);
    fire(gun, ball, { wind: 0.3 }); flip.tw({ lean: -0.25 }, 0.1, 'out'); flip.face('shock', 0.06); E.at(0.15, () => flip.tw({ lean: 0 }, 0.3, 'back'));
    E.wait(0.3);
    E.cam.to({ x: 960, y: 520, zoom: 0.95 }, 0.9, 'out');
    E.wait(morph(ball, 5, GRN, { dur: 0.85, r: 380, sr: 300 }));
    E.wait(0.15); flip.look(1, -0.6); flip.face('gulp'); E.sfx('creak'); ball.osc('rot', 3, 1.5, 0.6); E.wait(0.6);
    flip.face('scared', 0.06); flip.arms('up', 0.08); E.sfx('rumble', { dur: 1.2 }); E.sfx('roll');
    ball.rollTo(-900, 1.5, 'in'); E.cam.shake(12, 1.2);
    E.wait(0.3);
    flip.flatten(); E.sfx('crash'); E.cam.shake(30, 0.4); gun.detach(); gun.layer(0); gun.arcTo(520, GY, 180, 0.55, { spin: -360, sfx: 'clang' });
    E.wait(0.75); E.sfx('fail', { gain: 0.5 });
    E.cam.to({ x: 680, y: 700, zoom: 1.7 }, 0.3); E.wait(0.3);
    E.sfx('stretch'); flip.unflatten(); E.wait(0.5); flip.face('dizzy'); flip.osc('rot', 6, 1.6, 0.4); E.wait(0.4);
    flip.face('oh'); flip.look(-1, 0.8); flip.turn('left'); E.wait(0.3);
    flip.face('scheme', 0.3, 'io'); E.music('scheme'); E.wait(0.4);
    flip.hold(gun, 'R', { arm: 75, dx: 18, dy: 22 }); gun.set({ spin: 0 }); E.sfx('pop'); flip.turn('right');
    E.backdrop('speed', { color: '#ff6fbf', only: [flip] }); E.cam.punch(flip, 2.6); flip.snicker(1.0); E.sfx('sting', { gain: 0.45 });
    E.wait(1.05); E.backdrop(null);
    E.title();

    // =============== ACT 1: two settings ===============
    E.mark('act1');
    const rock = E.prop('rock', 1250, GY), hole = E.prop('hole', 1600, 930);
    flip.at(640); flip.face('scheme'); flip.arms('down', 0); flip.tw({ armR: 60 }, 0); gun.set({ mode: 0 });
    E.cam.cut({ x: 760, y: 620, zoom: 1.6 }); E.music('scheme');
    flip.look(0.6, 0.7); flip.face('think'); E.wait(0.6);
    E.cutaway('flat', { color: '#24306e' }, () => { // the dial, up close
      const g = E.prop('zapper', 900, 900, { size: 3.6 }); E.cam.cut({ x: 930, y: 450, zoom: 1.8 });
      E.wait(0.35); click(g, 1); g.fx('glow', { col: PNK, r: 220, dur: 0.5, anchor: 'muzzle' }); E.wait(0.55); click(g, 0); g.fx('glow', { col: GRN, r: 220, dur: 0.5, anchor: 'muzzle' }); E.wait(0.55); click(g, 1); E.wait(0.3); click(g, 0); E.wait(0.4);
    });
    flip.face('grin'); flip.look(1, 0); E.wait(0.3);
    // test 1: rock -> boulder
    E.cam.to({ x: 960, y: 600, zoom: 1.15 }, 0.4); flip.face('determined'); flip.tw({ armR: 88 }, 0.2, 'back');
    E.wait(0.3);
    fire(gun, rock); flip.tw({ lean: -0.15 }, 0.08); E.at(0.1, () => flip.tw({ lean: 0 }, 0.3, 'back'));
    E.wait(0.3);
    E.cam.to({ x: 980, y: 520, zoom: 0.95 }, 0.6, 'out');
    E.wait(morph(rock, 3.4, GRN, { dur: 0.8, r: 300, sr: 260 })); E.sfx('rumble', { dur: 0.6 }); E.cam.shake(14, 0.5);
    flip.face('joy'); flip.hop(2, 40, 0.25); flip.voice('yay'); E.music('stroll');
    E.wait(0.9);
    click(gun, 1); flip.look(0.4, 0.6); flip.face('scheme'); E.cam.to({ x: 900, y: 600, zoom: 1.3 }, 0.3); E.wait(0.6);
    fire(gun, rock); flip.tw({ lean: -0.15 }, 0.08); E.at(0.1, () => flip.tw({ lean: 0 }, 0.3, 'back'));
    E.wait(0.3);
    E.wait(morph(rock, 0.14, PNK, { dur: 0.8, r: 300, sr: 200 }));
    E.cam.to({ x: 1250, y: 820, zoom: 2.6 }, 0.35, 'snap'); E.wait(0.7); // a pebble
    E.cam.to({ x: 1060, y: 700, zoom: 1.6 }, 0.4); flip.walkTo(1110, 0.7).w();
    flip.face('smug'); flip.tw({ lean: -0.2 }, 0.2, 'antic'); E.wait(0.25);
    flip.tw({ lean: 0.25 }, 0.08, 'snap'); E.sfx('swish'); rock.arcTo(2300, 200, 300, 0.7, { land: false, spin: 720 }); E.sfx('ting', { dt: 0.05 }); E.sfx('whistleUp', { dt: 0.05, gain: 0.5 });
    E.at(0.2, () => flip.tw({ lean: 0 }, 0.3, 'back'));
    E.wait(0.55); flip.face('happy'); E.wait(0.5);
    // test 2: a fish (still on pink...)
    E.music(null); E.sfx('splash'); E.fx('splash', [1600, 925], { s: 1.2 });
    const fish = E.add('fish', 1600, 930, { face: 'happy', dir: -1 }); fish.set({ spin: -90 }); fish.keys('y', [[0.35, 520, 'out'], [0.7, GY, 'in']]); fish.tw({ x: 1450 }, 0.7); fish.tw({ spin: 0 }, 0.7);
    E.at(0.7, () => { fish.squash(0.3, 0.4); E.sfx('splat', { pitch: 1.4, gain: 0.6 }); });
    flip.look(1, 0); flip.face('oh'); E.cam.to({ x: 1280, y: 650, zoom: 1.5 }, 0.5);
    E.wait(1.0);
    flip.face('yum'); flip.fx('hearts', { anchor: 'head' }); E.sfx('sparkle'); E.wait(0.7);
    flip.face('determined'); flip.tw({ armR: 88 }, 0.15, 'back'); E.wait(0.2);
    fire(gun, fish); flip.tw({ lean: -0.15 }, 0.08); E.at(0.1, () => flip.tw({ lean: 0 }, 0.3, 'back'));
    E.wait(0.3);
    fish.face('shock', 0.1); E.wait(morph(fish, 0.18, PNK, { dur: 0.7, r: 140, sr: 100 }));
    E.cam.to({ x: 1440, y: 815, zoom: 3.2 }, 0.35, 'snap'); flip.face('oh', 0.1, 'back', { mo: 0.8 });
    E.wait(0.5); fish.face('happy'); fish.hop(1, 30, 0.3); E.sfx('squeak', { pitch: 1.6 }); E.wait(0.4);
    fish.face('yum', 0.1, 'back', { tg: 1, lid: 0.3 }); E.sfx('pfft', { pitch: 1.6 }); E.wait(0.6); // raspberry
    E.cam.on(flip, 1.9, 0.3); lookCam(flip, 'deadpan'); E.wait(1.0); unCam(flip);
    flip.look(0.4, 0.6); flip.face('think'); E.wait(0.3);
    flip.emote('idea', 0.9); flip.face('grin'); E.wait(0.5); click(gun, 0); E.wait(0.5);
    E.cam.to({ x: 1270, y: 640, zoom: 1.35 }, 0.4); flip.face('determined');
    fire(gun, fish); flip.tw({ lean: -0.15 }, 0.08); E.at(0.1, () => flip.tw({ lean: 0 }, 0.3, 'back'));
    E.wait(0.3);
    E.cam.to({ x: 1260, y: 560, zoom: 1.05 }, 0.6, 'out');
    fish.face('oh'); E.wait(morph(fish, 2.2, GRN, { dur: 0.8, r: 300, sr: 260 }));
    fish.face('neutral'); E.cam.shake(8, 0.3);
    flip.face('star', 0.1, 'big'); flip.sfx('sparkle'); flip.fx('sparkle', { anchor: 'face', n: 8, r: 140 }); E.music('love');
    E.wait(1.0);
    flip.face('yum'); flip.arms('reach'); flip.tw({ x: 1140 }, 0.4); E.wait(0.5);
    flip.face('happy', 0.1, 'big', { mo: 1.3 }); flip.tw({ lean: 0.2 }, 0.3); E.wait(0.5);
    E.music(null); fish.face('angry', 0.1, 'big'); E.sfx('squeak', { pitch: 0.6 }); E.wait(0.5);
    fish.tw({ rot: 12 }, 0.2, 'antic'); E.sfx('windup', { gain: 0.5 }); E.wait(0.25);
    fish.turn('right'); fish.tw({ rot: 0 }, 0.15, 'back'); E.sfx('splat'); E.sfx('whoosh'); E.cam.shake(22, 0.4); // tail slap!
    flip.face('ouch', 0.05); flip.fx('impact', { anchor: 'face' }); flip.tw({ lean: 0 }, 0.1); flip.spinBy(3, 0.9, 'out'); flip.tw({ x: 820 }, 0.9, 'out'); E.sfx('spring', { gain: 0.5 });
    E.wait(0.4); fish.face('smug'); fish.turn('left');
    fish.arcTo(1700, GY, 260, 0.5, { sfx: 'boing' }); E.wait(0.55); fish.arcTo(2500, 950, 320, 0.6, { land: false }); E.sfx('boing'); E.sfx('splash', { dt: 0.7 });
    E.wait(0.5); flip.face('dizzy'); flip.set({ spin: 0 }); E.sfx('tweet', { gain: 0.5 }); flip.fx('stars', { anchor: 'head', dur: 1 }); E.wait(1.0);
    E.cam.to({ x: 820, y: 620, zoom: 1.7 }, 0.4); flip.shakeHead(3); flip.face('angry', 0.3); E.wait(0.8);
    flip.face('think'); flip.think((c, t, env) => { // the real prize: Tusk's bucket
      c.save(); c.translate(0, 10); c.rotate(Math.sin(t * 5) * 0.05); env.icon(c, 'pail', 120, t); c.restore();
      for (let i = 0; i < 3; i++) K.twinkle(c, -80 + i * 80, -50 + (i % 2) * 20, 12 + 5 * Math.sin(t * 6 + i), '#ffd633', t + i);
    }, 1.6); E.wait(1.7);
    flip.snicker(0.9); E.wait(1.0);

    // =============== ACT 2: pocket-size Tusk ===============
    E.mark('act2');
    const sc2 = E.scene('igloo', { iglooX: 1820, tr: 'whip' }); sc2.bounds = [-640, -1000, 2560, 1440];
    const snowman = E.prop('snowman', 330, GY);
    const table = E.prop('table', 1620, GY); table.layer(10);
    const plate = E.prop('plate', 1620, GY - 178); plate.layer(300);
    const fork = E.prop('fork', 1700, GY - 172); fork.set({ rot: 90 }); fork.layer(301);
    const pail = E.prop('pail', 1380, GY);
    const gull = E.add('gull', 1820, 552, { dir: -1, face: 'sus' });
    const tusk = E.add('tusk', 1100, GY, { face: 'happy' });
    const f2 = E.add('flip', 330, GY, { face: 'scheme' }); f2.layer(-20); f2.set({ sy: 0.02 });
    const zg = E.prop('zapper', 0, 0, { size: 0.55 }); zg.attach(f2, 'handR', { dx: 18, dy: 22 }); zg.layer(3);
    const lunch = E.add('fish', 0, 0, { face: 'sus' }); lunch.attach(tusk, 'handR', { dy: 10 }); lunch.layer(3); lunch.set({ spin: -80 });
    E.music('stroll'); E.cam.cut({ x: 1250, y: 600, zoom: 1.25 });
    tusk.tw({ armR: 100 }, 0.2); tusk.voice('hum', { dur: 1.4 }); tusk.fx('notes', { anchor: 'head', dur: 1.6 }); tusk.bounce(8, 2, 1.4);
    E.wait(1.0); tusk.face('yum'); tusk.look(1, -0.3); E.wait(0.6);
    E.cam.cut({ x: 1780, y: 470, zoom: 2.2 }); gull.look(-1, 0.6); gull.face('sus'); E.sfx('blink'); E.wait(0.9); // the gull is watching too
    // Flip peeks out from behind the snowman
    E.music('sneak'); E.cam.cut({ x: 480, y: 620, zoom: 1.6 });
    f2.tw({ sy: 1 }, 0.2, 'big'); f2.sfx('pop'); f2.tw({ x: 420 }, 0.2); f2.look(1, 0); E.wait(0.5);
    f2.think((c, t, env) => { // plan: zap him small, take the bucket
      c.save(); c.translate(-70, 30); env.icon(c, 'tusk', 34, t); c.restore();
      c.beginPath(); c.moveTo(-20, -30); c.lineTo(-40, -10); c.lineTo(-25, -10); c.lineTo(-48, 14); K.paint(c, null, K.INK, 9); K.paint(c, null, PNK, 5);
      c.save(); c.translate(50, 10); c.rotate(Math.sin(t * 5) * 0.05); env.icon(c, 'pail', 110, t); c.restore();
    }, 1.8); E.wait(1.9);
    f2.snicker(0.8); E.wait(0.9);
    f2.face('determined'); f2.sneakTo(560, 1.2).w();
    E.cam.to({ x: 600, y: 640, zoom: 2.4 }, 0.3); click(zg, 1); E.wait(0.5);
    E.cam.to({ x: 830, y: 560, zoom: 1.05 }, 0.4); f2.tw({ armR: 88 }, 0.2, 'back'); E.music(null);
    E.wait(0.35);
    fire(zg, tusk); f2.tw({ lean: -0.15 }, 0.08); E.at(0.1, () => f2.tw({ lean: 0 }, 0.3, 'back')); E.mark('shrinkTusk');
    E.wait(0.3);
    tusk.face('shock', 0.08); lunch.detach(); lunch.layer(0); lunch.tw({ spin: 0 }, 0.4); lunch.fallTo(GY, 0.5, { shake: 6, sfx: 'splat' });
    E.wait(morph(tusk, 0.22, PNK, { dur: 0.8, r: 300, sr: 220 }));
    E.cam.to({ x: 1100, y: 790, zoom: 2.7 }, 0.3, 'snap');
    tusk.face('oh'); tusk.look(-1, 0.3); E.wait(0.6); tusk.look(0.4, 0.6); tusk.tw({ armL: 60, armR: 60 }, 0.2); E.wait(0.6); // his flippers...
    tusk.look(1, -0.2); tusk.face('gulp'); E.wait(0.5);
    tusk.look(-1, -1); E.sfx('heartbeat'); f2.walkTo(880, 0.6); E.wait(0.6);
    E.cam.to({ x: 980, y: 640, zoom: 1.6 }, 0.25); f2.face('smug'); f2.tw({ lean: 0.15 }, 0.3); E.wait(0.6);
    tusk.rage(1.0, { voice: false }); tusk.voice('yell', { pitch: 1.8, dur: 0.9 }); tusk.hop(3, 22, 0.25); E.wait(1.0);
    f2.laugh(1.3); E.music('polka'); E.wait(1.3);
    // tiny but fearless
    tusk.face('determined'); tusk.calm(0.1); f2.face('happy'); f2.tw({ lean: 0 }, 0.2);
    tusk.runTo(925, 0.3).w(); tusk.jumpTo(950, GY - 12, 60, 0.3).w(); tusk.hop(2, 26, 0.18); tusk.voice('growl', { pitch: 1.8, dur: 0.4 }); E.sfx('thud', { pitch: 1.6 });
    E.at(0.05, () => { f2.face('ouch', 0.05); f2.fx('impact', { anchor: 'feet', s: 0.5 }); f2.voice('ow'); f2.keys('y', [[0.2, GY - 90, 'out'], [0.4, GY, 'in']]); f2.osc('rot', 10, 4, 0.8); });
    E.cam.to({ x: 930, y: 700, zoom: 2.2 }, 0.2); E.wait(0.45);
    tusk.set({ y: GY }); tusk.jumpTo(800, GY, 120, 0.4).w(); tusk.turn('right'); E.wait(0.2); f2.face('think'); f2.look(-1, 0.7); E.wait(0.2);
    tusk.layer(-5); tusk.tw({ x: 768 }, 0.1); E.sfx('chomp'); tusk.face('angry', 0.05, 'back', { mo: 0.4, te: 1 }); tusk.shake(5, 0.4); // bites the tail
    f2.face('shock', 0.05); f2.voice('scream', { dur: 0.6 }); f2.keys('y', [[0.3, GY - 260, 'out'], [0.6, GY, 'in']]); f2.set({ red: 0.4 }); f2.tw({ red: 0 }, 1); E.cam.shake(10, 0.3);
    E.wait(0.65); f2.squash(0.3, 0.4); E.sfx('land');
    tusk.layer(0); tusk.face('determined'); tusk.jumpTo(860, GY - 80, 60, 0.3).w(); tusk.jumpTo(880, GY - 170, 60, 0.3).w(); tusk.jumpTo(880, GY - 278, 60, 0.3).w(); // runs up him
    E.cam.to({ x: 880, y: 560, zoom: 2.2 }, 0.3); f2.face('oh'); f2.look(0, -1);
    tusk.turn('left'); tusk.face('rage', 0.1); tusk.hop(4, 18, 0.2); E.at(0, () => { for (let i = 0; i < 4; i++) E.sfx('pat', { dt: i * 0.2, pitch: 1.5 }); }); f2.squash(0.06, 0.8, 5);
    E.wait(0.9);
    f2.face('happy'); f2.laugh(0.9); E.wait(0.9);
    f2.tw({ armL: 170 }, 0.2); E.wait(0.2); tusk.attach(f2, 'handL', { scale: false, dx: 0, dy: -10 }); E.sfx('pop'); tusk.face('shock'); f2.tw({ armL: 80 }, 0.25); f2.face('smug'); E.wait(0.5);
    f2.tw({ armL: 120 }, 0.12, 'antic'); E.wait(0.15); tusk.detach(); tusk.arcTo(480, GY, 240, 0.8, { spin: -720, sfx: 'thud' }); E.sfx('whoosh'); E.sfx('boing', { pitch: 1.5 }); tusk.voice('wah', { pitch: 1.8 }); f2.tw({ armL: 12 }, 0.2); // flick
    E.cam.to({ x: 760, y: 620, zoom: 1.3 }, 0.6);
    E.wait(0.9); tusk.set({ spin: 0 }); tusk.face('dizzy'); tusk.fx('stars', { anchor: 'head', dur: 1.2, r: 30 }); E.wait(0.5);
    // the feast: one fish, made GIANT
    E.music('scheme'); f2.face('yum'); f2.turn('right'); f2.walkTo(1240, 0.8).w();
    E.cam.to({ x: 1230, y: 620, zoom: 1.6 }, 0.4); f2.tw({ armL: 120 }, 0.2); E.sfx('pop');
    const meal = lunch; meal.set({ spin: 0 }); meal.face('oh'); meal.attach(f2, 'handL', { dy: 10 }); meal.layer(-3);
    E.wait(0.4); f2.turn('left'); f2.face('grin'); E.wait(0.3);
    f2.tw({ armL: 160 }, 0.12); E.wait(0.12); meal.detach(); meal.layer(0); meal.arcTo(780, GY, 180, 0.55, { spin: 360, sfx: 'splat' }); E.sfx('whoosh'); f2.tw({ armL: 12 }, 0.2);
    E.wait(0.6); meal.set({ spin: 0 }); meal.face('dizzy');
    E.cam.to({ x: 1000, y: 620, zoom: 1.2 }, 0.4); click(zg, 0); E.wait(0.4); f2.face('determined'); f2.tw({ armR: 88 }, 0.2);
    fire(zg, meal); f2.tw({ lean: -0.15 }, 0.08); E.at(0.1, () => f2.tw({ lean: 0 }, 0.3, 'back'));
    E.wait(0.3);
    E.cam.to({ x: 960, y: 500, zoom: 0.92 }, 0.7, 'out');
    meal.face('oh'); E.wait(morph(meal, 2.5, GRN, { dur: 0.85, r: 360, sr: 300 })); E.cam.shake(12, 0.4); E.sfx('thud');
    f2.face('star', 0.1, 'big'); f2.fx('sparkle', { anchor: 'face', n: 8, r: 150 }); E.music('heroic'); f2.cheer(1.0);
    E.wait(1.1);
    f2.face('yum'); f2.arms('hug'); E.wait(0.5);
    E.music(null); meal.face('smug'); meal.sfx('blink'); E.wait(0.5); f2.face('oh'); E.wait(0.3);
    meal.squash(0.25, 0.3, 1); E.sfx('windup'); E.wait(0.3); // flop!
    meal.keys('y', [[0.35, 420, 'out'], [0.7, GY, 'in']]); meal.tw({ x: 1150 }, 0.7); meal.layer(30); E.sfx('whistleUp', { gain: 0.5 });
    E.at(0.3, () => { f2.face('scared', 0.06); f2.arms('up', 0.08); f2.voice('eek'); });
    E.wait(0.7);
    f2.flatten(); E.sfx('crash'); E.cam.shake(34, 0.5); E.fx('ring', [1150, GY], { flat: true, s: 2.4 }); meal.squash(0.3, 0.5); E.mark('fishflop');
    zg.detach(); zg.layer(0); zg.arcTo(690, GY, 260, 0.7, { spin: -540, sfx: 'clang' }); E.at(0.7, () => { zg.turn(1); zg.set({ spin: 0 }); });
    E.wait(1.0); meal.face('laugh'); meal.voice('laugh', { pitch: 1.3, dur: 0.8 }); E.wait(0.8);
    meal.turn('right'); meal.arcTo(1900, GY, 300, 0.6, { sfx: 'boing' }); E.wait(0.62); meal.arcTo(2800, 900, 500, 0.7, { land: false }); E.sfx('boing'); E.sfx('splash', { dt: 0.8 }); E.at(0.7, () => meal.hide());
    E.wait(0.4);

    // =============== ACT 3: rodeo! ===============
    E.mark('act3');
    E.cam.to({ x: 620, y: 700, zoom: 2.0 }, 0.4);
    tusk.face('angry'); tusk.shakeHead(2); E.wait(0.7); tusk.look(1, 0.4); tusk.face('oh'); E.wait(0.5);
    tusk.face('scheme', 0.3); E.sfx('sting', { gain: 0.4 }); E.wait(0.8);
    const seat = zg.anchor('seat'); tusk.turn('right'); tusk.jumpTo(seat[0], seat[1], 70, 0.4).w(); tusk.attach(zg, 'seat', { scale: false, dy: 6 }); tusk.set({ rot: 0 }); zg.squash(0.2, 0.3); E.sfx('boing', { pitch: 1.3 });
    tusk.face('grin'); tusk.arms([60, 150]); tusk.voice('yay', { pitch: 1.8 }); E.wait(0.5);
    // the gun bucks like a bronco
    E.music('rodeo'); E.cam.to({ x: 800, y: 620, zoom: 1.4 }, 0.3);
    const buck = (d = 0.6, h = 70) => { zg.hop(1, h, d); zg.osc('rot', 18, 1.6 / d, d); E.sfx('boing', { gain: 0.5 }); tusk.osc('armR', 30, 6, d); };
    buck(0.5); E.wait(0.5); buck(0.5, 50); E.wait(0.5);
    // shot 1: Flip, pink
    E.cam.to({ x: 900, y: 640, zoom: 1.2 }, 0.3); f2.unflatten(); f2.face('dizzy'); E.wait(0.35);
    zg.set({ mode: 1 }); aimGun(zg, f2.anchor('center')); E.wait(0.2);
    fire(zg, f2, { wind: 0.35 }); tusk.face('joy');
    E.wait(0.3); f2.face('shock', 0.08);
    E.wait(morph(f2, 0.25, PNK, { dur: 0.75, r: 260, sr: 200 }));
    E.cam.to({ x: 1150, y: 810, zoom: 2.8 }, 0.3, 'snap'); f2.look(0, 1); f2.face('oh'); f2.tw({ armL: 60, armR: 60 }, 0.2); E.wait(0.7);
    lookCam(f2, 'deadpan'); E.wait(0.9); unCam(f2); f2.voice('whimper', { pitch: 1.7 }); f2.face('sad'); E.wait(0.4);
    E.cam.cut({ x: 700, y: 760, zoom: 2.4 }); tusk.laugh(0.9, { voice: false }); tusk.voice('laugh', { pitch: 1.8, dur: 0.9 }); E.wait(0.9);
    // shot 2: the bucket (pink, by accident)
    E.cam.to({ x: 980, y: 640, zoom: 1.1 }, 0.3); buck(0.55, 80); tusk.face('scared'); E.wait(0.3); click(zg, 1);
    aimGun(zg, pail.anchor('center'), 0.12, 'snap'); fire(zg, pail, { wind: 0.25 }); E.wait(0.3);
    E.cam.to({ x: 1380, y: 760, zoom: 2.5 }, 0.2, 'snap'); pail.fx('glow', { col: PNK, r: 160, dur: 0.8 }); pail.osc('sx', 0.12, 8, 0.4); pail.tw({ fs: 0.12 }, 0.6, 'elastic'); E.sfx('slideDown', { gain: 0.5 }); E.sfx('squeak', { dt: 0.4, pitch: 1.4 }); pail.fx('sparkle', { n: 6, r: 90 });
    E.wait(0.9);
    // shot 3: the gull, green
    E.cam.to({ x: 1150, y: 520, zoom: 1.0 }, 0.3); zg.tw({ spin: 0 }, 0.1); buck(0.5, 60); tusk.face('shock'); E.wait(0.5); click(zg, 0);
    aimGun(zg, gull.anchor('center'), 0.12, 'snap'); gull.face('oh'); fire(zg, gull, { wind: 0.25 }); E.wait(0.3);
    E.cam.to({ x: 1350, y: 300, zoom: 0.75 }, 0.8, 'out');
    E.wait(morph(gull, 4, GRN, { dur: 0.9, r: 400, sr: 300 })); E.cam.shake(10, 0.4);
    gull.face('sus'); gull.look(-1, 1); E.wait(0.5); E.sfx('blink');
    E.cam.cut({ x: 1150, y: 810, zoom: 2.7 }); f2.look(1, -1); f2.face('gulp'); E.wait(0.6);
    E.cam.cut({ x: 1600, y: 170, zoom: 1.3 }); gull.face('yum'); gull.voice('squawk', { pitch: 0.6 }); E.sfx('chomp', { dt: 0.4 }); E.wait(1.0);
    // chase between giant feet
    E.music('chase'); E.cam.to({ x: 1200, y: 540, zoom: 1.0 }, 0.3); f2.face('scared'); f2.take('scared', { sweat: true, mark: false, h: 30 });
    gull.arcTo(1650, GY, 200, 0.6, { sfx: 'thud', squash: 0.2 }); E.at(0.6, () => { E.cam.shake(28, 0.5); E.sfx('boom', { gain: 0.5 }); });
    E.wait(0.7);
    const peck = (rot) => { gull.tw({ rot }, 0.12, 'in'); E.at(0.12, () => { E.sfx('thud'); E.sfx('crack', { gain: 0.5 }); E.cam.shake(14, 0.25); const b = gull.anchor('mouth'); E.fx('crack', [b[0], GY + 10], { len: 160, dur: 1.2 }); E.fx('snow', [b[0], GY], { n: 8 }); }); E.at(0.3, () => gull.tw({ rot: 0 }, 0.25, 'back')); };
    f2.runTo(930, 0.45); E.wait(0.15); peck(-36); E.wait(0.5); f2.face('shock'); f2.fx('sweat', { anchor: 'head' });
    gull.arcTo(1440, GY, 120, 0.4, { sfx: 'thud', squash: 0.2 }); f2.runTo(720, 0.4); E.wait(0.4); E.cam.shake(16, 0.3);
    peck(-36); E.wait(0.5);
    E.cam.to({ x: 1200, y: 650, zoom: 1.2 }, 0.4); f2.runTo(1440, 0.5); f2.layer(40); E.wait(0.15); gull.face('oh'); E.wait(0.4); // ...right between its feet
    gull.look(1, 1); gull.emote('?', 0.8); f2.look(-1, -1); f2.face('gulp'); E.wait(0.9);
    f2.face('scared'); f2.runTo(420, 0.95); E.wait(0.3); gull.look(-1, 0.6); gull.face('angry'); E.sfx('sting', { gain: 0.4 }); E.wait(0.65);
    f2.layer(0); f2.face('scared'); f2.tw({ sy: 0.6 }, 0.15); f2.jitter(4, 1.4); E.cam.to({ x: 620, y: 560, zoom: 0.9 }, 0.5);
    // the gull pounces right over him... and lands on the far side of the snowman
    gull.tw({ rot: -20 }, 0.2, 'antic'); E.sfx('windup', { gain: 0.5 }); E.wait(0.2);
    gull.tw({ rot: 0 }, 0.3); gull.arcTo(-178, GY, 420, 0.9, { sfx: 'thud', squash: 0.25 }); E.sfx('whoosh'); E.at(0.9, () => { E.cam.shake(24, 0.4); E.sfx('boom', { gain: 0.4 }); });
    E.wait(1.0); gull.turn('right'); gull.face('angry'); f2.tw({ sy: 1 }, 0.2, 'back'); E.wait(0.4);
    gull.tw({ rot: 15 }, 0.12, 'in'); E.wait(0.12); E.sfx('splat'); E.sfx('thud'); E.fx('snow', [275, 690], { n: 10 }); snowman.shake(6, 0.3); gull.face('shock'); gull.tw({ gait: 1 }, 0.1); gull.osc('rot', 4, 6, 1.0); gull.voice('squawk', { pitch: 0.7 }); E.music(null); // beak stuck!
    E.cam.to({ x: 300, y: 600, zoom: 1.3 }, 0.3); E.wait(1.0)
    // shot 4: the snowman, green -> a tower (and the gull goes up with it)
    E.cam.cut({ x: 700, y: 760, zoom: 2.0 }); buck(0.5, 70); tusk.face('scared'); E.wait(0.5);
    aimGun(zg, snowman.anchor('center'), 0.12, 'snap'); E.music('rodeo'); fire(zg, snowman, { wind: 0.25 }); E.wait(0.3);
    E.cam.to({ x: 960, y: 540, zoom: 0.6 }, 0.9, 'out');
    const bk = gull.anchor('mouth'), gx = 330 + (bk[0] - 330) * 3.6 + (gull.v('x') - bk[0]), gy = GY + (bk[1] - GY) * 3.6 + (GY - bk[1]);
    E.at(0.45, () => gull.tw({ x: gx, y: gy }, 1.0, 'elastic')); // pulled up by its beak
    E.wait(morph(snowman, 3.6, GRN, { dur: 1.0, r: 420, sr: 400 }));
    E.cam.shake(14, 0.5); E.sfx('rumble', { dur: 0.8 }); gull.voice('squawk'); gull.osc('rot', 6, 4, 6);
    E.wait(0.8);
    E.cam.cut({ x: 480, y: 760, zoom: 2.2 }); f2.layer(40); f2.runTo(640, 0.35); f2.look(-1, -1); f2.face('oh'); E.wait(0.8);
    // the gun throws its rider... and spins like a top
    E.cam.cut({ x: 900, y: 680, zoom: 1.3 }); buck(0.5, 110); E.wait(0.25);
    tusk.detach(); tusk.set({ rot: 0 }); tusk.arcTo(1250, GY, 320, 0.8, { spin: 720, sfx: 'thud' }); tusk.voice('wah', { pitch: 1.8 }); E.sfx('spring');
    zg.tw({ rot: 0 }, 0.2); E.wait(0.85); tusk.set({ spin: 0 }); tusk.face('dizzy');
    E.music(null); zg.turn(1); zg.spinBy(-4, 1.8, 'out'); E.sfx('wobble', { dur: 1.6 }); E.sfx('drumroll', { dur: 1.7 });
    E.wait(1.85); E.sfx('click');
    E.cam.cut({ x: 1000, y: 760, zoom: 1.9 }); tusk.face('oh'); tusk.look(-1, 0.3); E.wait(0.6);
    lookCam(tusk, 'gulp'); E.sfx('gulp'); E.wait(0.7); unCam(tusk);
    // shot 5: Tusk, green... GIANT
    aimGun(zg, tusk.anchor('center'), 0.1); fire(zg, tusk, { wind: 0.35 }); E.wait(0.3);
    tusk.face('shock'); tusk.turn('left'); E.cam.to({ x: 960, y: 540, zoom: 0.6 }, 0.4, 'out');
    tusk.fx('glow', { col: GRN, r: 300, dur: 1.4 }); tusk.osc('sx', 0.16, 8, 0.45); tusk.osc('sy', 0.16, 8, 0.45, { ph: Math.PI }); E.sfx('wobble', { gain: 0.45 });
    E.wait(0.45); tusk.grow(4, 1.1, 'back'); E.sfx('inflate'); E.sfx('slideUp'); E.sfx('rumble', { dur: 1.5 }); E.cam.shake(20, 1.2); E.mark('giant');
    E.wait(1.2);
    E.sfx('boom'); E.cam.shake(40, 0.6); E.fx('snowfall', null, { dur: 2.5, n: 40 }); E.sfx('sting');
    tusk.face('neutral'); E.wait(1.3);
    // his huge face, looking down
    E.cam.cut({ x: 1150, y: -360, zoom: 1.15 }); tusk.look(-0.6, 1); tusk.face('sus'); E.sfx('blink'); E.wait(0.9);
    tusk.face('smug', 0.3); E.music('tense'); E.wait(0.8);
    E.cam.cut({ x: 640, y: 790, zoom: 2.6 }); f2.face('scared'); f2.look(1, -1); f2.jitter(5, 1); f2.voice('whimper', { pitch: 1.7 }); E.wait(0.9);
    // the giant flipper comes down
    const reach = (() => { let best = null; for (let th = 5; th <= 60; th += 0.5) for (let a = 0; a <= 80; a += 2) { const A = T.rad(a + 10), hx = 150 + 138 * Math.sin(A), hy = -236 + 138 * Math.cos(A), lx = -hx * 4, ly = hy * 4, r = T.rad(-th), wx = 1250 + lx * Math.cos(r) - ly * Math.sin(r), wy = GY + lx * Math.sin(r) + ly * Math.cos(r), err = Math.abs(wx - 650) + Math.abs(wy - (GY - 30)) * 1.5; if (!best || err < best.err) best = { th, a, err }; } return best; })();
    E.cam.cut({ x: 960, y: 540, zoom: 0.6 }); tusk.tw({ rot: -reach.th, armR: reach.a }, 0.8, 'io'); E.sfx('creak'); E.sfx('stretch', { dt: 0.2 });
    E.wait(0.8);
    f2.attach(tusk, 'handR', { scale: false, dy: 8 }); f2.layer(1500); E.sfx('pop'); f2.face('shock'); f2.arms('up'); f2.voice('eek', { pitch: 1.6 });
    E.wait(0.3);
    tusk.tw({ rot: 0, armR: 128 }, 1.0, 'io'); E.cam.to({ x: 900, y: -150, zoom: 0.75 }, 1.0, 'io'); E.sfx('whistleUp', { gain: 0.4 });
    E.wait(1.2);
    // extreme close-up: tiny pleading Flip and one enormous eye
    const tf = tusk.anchor('face'), ex = tf[0] - 152, ey = tf[1] - 48;
    f2.detach(); f2.set({ x: ex - 30, y: ey + 85, rot: 0, spin: 0 }); f2.arms('beg', 0); f2.face('plead', 0); f2.turn('right'); f2.layer(1500);
    const pinch = { t0: E.t, flick: E.t + 3.25 };
    E.custom((c, t, S) => { // two giant flipper tips holding him
      const p = S.anchor(f2, 'center'), fl = t > pinch.flick ? Math.min(1, (t - pinch.flick) / 0.12) : 0, back = t > pinch.flick - 0.35 && t < pinch.flick ? (t - pinch.flick + 0.35) / 0.35 : 0;
      for (const s of [-1, 1]) {
        c.save(); c.translate(p[0] + s * 34, p[1] + 10); c.rotate(-s * 0.5 + (s > 0 ? -0.45 * back + 1.3 * fl : 0));
        K.blob(c, (q) => { q.beginPath(); q.moveTo(-90, 600); q.bezierCurveTo(-110, 300, -60, 40, 0, 0); q.bezierCurveTo(60, 40, 110, 300, 90, 600); q.closePath(); }, SKIN, { sh: [s * -10, -8], lw: 7 });
        for (const k of [-0.3, 0.3]) K.line(c, [[k * 70, 20], [k * 90, 80]], K.INK, 6);
        c.restore();
      }
    }, { front: true, dur: 3.45 });
    E.cam.cut({ x: ex + 10, y: ey + 30, zoom: 3.0 }); tusk.face('sus', 0); tusk.look(-0.3, 0.4); E.music(null);
    E.sfx('heartbeat'); E.wait(0.5); f2.voice('whimper', { pitch: 1.6 }); f2.bounce(6, 4, 0.8); E.wait(0.6);
    tusk.face('think'); E.sfx('tick', { dt: 0 }); E.sfx('tick', { dt: 0.35 }); E.sfx('tick', { dt: 0.7 }); E.wait(1.0);
    tusk.face('smile', 0.3); E.sfx('harp', { gain: 0.5 }); E.wait(0.3); f2.face('smile', 0.2); f2.arms('down'); E.wait(0.5);
    tusk.face('smug', 0.1); E.wait(0.4); f2.face('gulp'); E.wait(0.15); // ...flick!
    E.cam.cut({ x: 960, y: 200, zoom: 0.6 });
    f2.launch(-2200, { y: -900, dur: 0.6, poof: false }); f2.voice('scream', { pitch: 1.6, dur: 0.6 }); E.sfx('snap'); E.sfx('whoosh');
    E.wait(1.1); tusk.face('happy'); tusk.tw({ armR: 12 }, 0.4, 'back'); E.wait(0.4);

    // =============== ACT 4: overheated ===============
    E.mark('act4');
    E.cam.cut({ x: 700, y: 790, zoom: 2.3 }); E.music('tense');
    zg.tw({ heat: 1 }, 2.2, 'in'); zg.fx('smoke', { anchor: 'top', dur: 2.6 }); E.sfx('kettle', { dur: 2.2 }); E.sfx('alarm', { dt: 0.8, gain: 0.4 });
    for (let i = 0; i < 6; i++) E.at(0.3 + i * 0.32, () => { const m = zg.anchor('center'); E.fx('impact', [m[0] + (T.hash(i) - 0.5) * 90, m[1] + (T.hash(i + 3) - 0.5) * 60], { s: 0.25, col: '#fff27a' }); E.sfx('zap', { gain: 0.25, pitch: 1.5 }); });
    E.wait(1.2);
    E.cam.cut({ x: 1150, y: -360, zoom: 1.15 }); tusk.face('oh'); tusk.look(-0.7, 1); E.wait(0.7);
    E.cam.cut({ x: 960, y: 540, zoom: 0.6 }); gull.face('scared'); E.wait(0.5); E.music(null); E.wait(0.4);
    E.fx('flash', null, { a: 0.8 }); E.sfx('boom'); zg.fx('poof', { s: 1.4, col: '#ffd0f0' }); zg.hop(1, 120, 0.5); zg.set({ heat: 0 }); E.cam.shake(30, 0.5); E.mark('pop');
    E.wait(0.55);
    tusk.grow(1, 0.35, 'back'); E.sfx('pop'); E.sfx('slideDown', { gain: 0.6 }); tusk.fx('poof', { s: 2 }); tusk.face('shock'); tusk.tw({ armR: 12 }, 0.2);
    E.cam.to({ x: 960, y: 540, zoom: 0.8 }, 0.5);
    E.wait(0.5);
    snowman.grow(1, 0.35, 'back'); E.sfx('pop', { pitch: 1.2 }); snowman.fx('poof', { s: 2 });
    gull.grow(1, 0.35, 'back'); gull.tw({ rot: 0, gait: 0 }, 0.2); gull.face('shock'); gull.keys('y', [[0.5, GY, 'in']]); gull.tw({ x: 120 }, 0.5, 'out'); E.at(0.5, () => { gull.squash(0.4, 0.5); E.sfx('thud'); gull.fx('stars', { anchor: 'head', dur: 1.4, r: 40 }); gull.face('dizzy'); });
    E.cam.to({ x: 1100, y: 600, zoom: 1.0 }, 0.5); E.wait(1.0);
    f2.set({ size: 1, red: 0 }); f2.layer(0); // (Flip is still flying somewhere...)
    tusk.look(0, 0.6); tusk.tw({ armL: 60, armR: 60 }, 0.2); tusk.face('oh'); E.wait(0.6); tusk.face('joy'); tusk.voice('phew'); tusk.hop(2, 40, 0.3); E.music('chill'); E.wait(0.8);
    // lunch at last
    tusk.face('happy'); tusk.turn('right'); tusk.walkTo(1300, 0.4).w(); tusk.hold(pail, 'R', { arm: 40 }); pail.layer(3); E.sfx('pop'); E.wait(0.2);
    E.cam.to({ x: 1550, y: 600, zoom: 1.4 }, 0.6); tusk.layer(-20); tusk.walkTo(1620, 0.9).w(); tusk.voice('hum', { dur: 0.8 });
    tusk.tw({ armR: 130 }, 0.3); E.wait(0.3); pail.tw({ rot: 100 }, 0.3); E.sfx('ting', { dt: 0.3, pitch: 2 }); E.sfx('ting', { dt: 0.45, pitch: 2.4 }); E.wait(0.7);
    const tiny = E.add('fish', 1610, GY - 186, { size: 0.07, face: 'happy' }); tiny.layer(320);
    pail.tw({ rot: 0 }, 0.2); tusk.tw({ armR: 12 }, 0.3); pail.detach(); pail.set({ x: 1450, y: GY, rot: 0 }); pail.layer(0);
    fork.set({ rot: 0 }); tusk.hold(fork, 'R', { arm: 50 }); fork.layer(3);
    tusk.face('happy', 0.1, 'big', { mo: 0.6 }); tusk.look(0, 1); E.wait(0.7);
    E.cam.cut({ x: 1620, y: 650, zoom: 2.0 }); tusk.face('oh', 0.1); E.wait(0.8);
    E.cam.cut({ x: 1612, y: 672, zoom: 6 }); E.sfx('squeak', { pitch: 2 }); tiny.hop(1, 6, 0.3); tiny.wave(0.8); E.wait(1.1); // microscopic
    E.cam.cut({ x: 1620, y: 560, zoom: 1.8 }); E.music('sad'); tusk.face('sad', 0.4); tusk.look(0, 1); E.wait(1.0);
    tusk.fx('tears', { anchor: 'face', dur: 1.4 }); tusk.voice('sigh'); E.wait(1.4);
    // Flip comes back
    E.cam.cut({ x: 1300, y: 560, zoom: 1.15 }); f2.turn('right'); f2.dropIn(1150, GY, { sfx: 'crash' }); E.wait(0.95);
    f2.face('dizzy'); f2.fx('stars', { anchor: 'head', dur: 1 }); E.wait(0.9); f2.face('oh'); f2.look(1, 0.2); E.wait(0.5);
    E.cam.cut({ x: 1612, y: 672, zoom: 6 }); tiny.wave(0.6); E.wait(0.7);
    E.cam.cut({ x: 1250, y: 600, zoom: 1.5 }); f2.face('scheme'); E.music(null); f2.snicker(0.8); E.wait(0.8);
    f2.laugh(1.2); E.music('polka'); E.wait(1.2);
    f2.faint({ face: 'laugh' }); f2.voice('laugh', { dur: 1.6 }); E.wait(0.5); f2.osc('rot', 14, 2.5, 1.6); f2.bounce(16, 5, 1.6); f2.fx('tears', { anchor: 'face', dur: 1.4 }); E.wait(1.0);
    E.cam.cut({ x: 1620, y: 520, zoom: 1.7 }); lookCam(tusk, 'deadpan'); E.music(null); E.wait(0.9); unCam(tusk);
    tusk.face('angry', 0.15); tusk.rage(0.8); E.wait(0.8);
    // the button: the gull has the gun now
    E.cam.cut({ x: 820, y: 640, zoom: 1.6 });
    gull.set({ x: 800, y: GY }); gull.face('smug'); gull.turn('right');
    zg.set({ x: 700, y: GY, spin: 0, rot: 0 }); zg.turn(1);
    gull.tw({ rot: 25 }, 0.2); E.wait(0.25); zg.attach(gull, 'mouth', { dx: 12, dy: 16 }); zg.layer(3); E.sfx('pop'); gull.tw({ rot: 0 }, 0.2, 'back'); E.wait(0.4);
    click(zg, 1); gull.face('scheme'); E.sfx('sting', { gain: 0.5 }); E.wait(0.7);
    // Tusk stomps over to bonk Flip
    tusk.calm(0.2); tusk.layer(0); tusk.turn('left'); tusk.walkTo(1490, 0.7); f2.tw({ rot: 0 }, 0.2); f2.face('laugh');
    E.cam.cut({ x: 1150, y: 600, zoom: 1.0 }); E.wait(0.8);
    tusk.tw({ armR: 165 }, 0.2, 'antic'); f2.face('gulp'); f2.arms('cover'); E.wait(0.3);
    fire(zg, f2, { wind: 0.2 }); E.wait(0.05); beam(zg, tusk, PNK, 0.33); E.wait(0.25);
    f2.face('shock'); tusk.face('shock'); tusk.tw({ armR: 12 }, 0.2);
    morph(tusk, 0.2, PNK, { dur: 0.7, r: 260 }); E.wait(morph(f2, 0.2, PNK, { dur: 0.7, r: 200 }));
    E.cam.to({ x: 1280, y: 800, zoom: 2.7 }, 0.35, 'snap'); f2.look(1, 0); tusk.look(-1, 0); E.wait(0.6);
    f2.runTo(1255, 0.25); tusk.runTo(1300, 0.3); E.wait(0.45);
    gull.set({ x: 1560, y: GY }); gull.turn('left'); gull.face('scheme'); gull.tw({ rot: -28 }, 0.6, 'out'); gull.layer(60); E.sfx('creak'); E.sfx('sting', { dt: 0.4, gain: 0.5 });
    f2.look(1, -1); tusk.look(1, -1); tusk.turn('right'); E.wait(0.7);
    f2.face('scared'); tusk.face('scared'); f2.arms('hug'); tusk.arms('hug'); f2.jitter(4, 1.2); tusk.jitter(4, 1.2);
    E.wait(0.5); f2.face('gulp'); tusk.face('gulp'); E.sfx('gulp'); E.sfx('gulp', { dt: 0.25, pitch: 1.3 }); E.wait(0.9);
    E.end([1280, 820], { r: 200 });
  },
};
