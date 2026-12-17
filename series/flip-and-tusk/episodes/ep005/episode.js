// Flip & Tusk, episode 5: Magnet Mayhem
function defs(E, T) {
  const K = T.K, INK = K.INK, TAU = T.TAU, STEEL = '#b9c4d6', RED = '#f0483e';
  // tin can of fish: shiny tin, blue label with a fish picture. param open 0..1 peels the lid and shows the fish
  E.defProp('can', { w: 84, h: 92, params: { open: 0 }, anchors: () => ({ center: [0, -46], top: [0, -92] }), draw(c, P) {
    const tin = (q) => { q.beginPath(); q.moveTo(-40, -82); q.lineTo(40, -82); q.lineTo(40, -8); q.quadraticCurveTo(0, 6, -40, -8); q.closePath(); };
    K.blob(c, tin, '#dfe6f1', { sh: [9, 0], dark: '#9eabc2', lw: 5 });
    c.save(); tin(c); c.clip(); K.rr(c, -44, -66, 88, 46, 0, '#2f9bff'); K.line(c, [[-44, -66], [44, -66]], INK, 4); K.line(c, [[-44, -20], [44, -20]], INK, 4);
    T.fishShape(c, 2, -43, 0.32, '#ffb23a'); K.line(c, [[-30, -74], [-30, -30]], 'rgba(255,255,255,.55)', 6); c.restore();
    tin(c); K.paint(c, null, INK, 5);
    K.ell(c, 0, -82, 40, 11, '#eef3fa', INK, 5); K.ell(c, 0, -82, 28, 6, '#cdd6e4');
    if (P.open > 0.05) { c.save(); c.translate(-34, -84); c.rotate(-1.9 * P.open); K.ell(c, 34, 0, 36, 10, '#eef3fa', INK, 4); c.restore(); K.ell(c, 0, -82, 34, 8, '#e9a35a', INK, 3); T.fishShape(c, 2, -92, 0.28, '#ffb23a', -0.25); }
  } });
  // metal fork, tines up. origin = end of the handle
  E.defProp('fork', { w: 40, h: 170, shadow: false, params: { fish: 0 }, anchors: () => ({ tip: [0, -168], center: [0, -90] }), draw(c, P) {
    K.line(c, [[0, 0], [0, -110]], INK, 14); K.line(c, [[0, 0], [0, -110]], STEEL, 7);
    c.beginPath(); c.moveTo(-18, -168); c.lineTo(-18, -122); c.quadraticCurveTo(-18, -104, 0, -104); c.quadraticCurveTo(18, -104, 18, -122); c.lineTo(18, -168); K.paint(c, null, INK, 12); K.paint(c, null, STEEL, 5);
    K.line(c, [[0, -168], [0, -112]], INK, 12); K.line(c, [[0, -168], [0, -112]], STEEL, 5);
    if (P.fish > 0.5) T.fishShape(c, 0, -150, 0.42, '#ffb23a', -0.15);
  } });
  // metal pail, upside down (Tusk sits on it). anchors seat
  E.defProp('pail', { w: 170, h: 120, anchors: () => ({ seat: [0, -118], center: [0, -60] }), draw(c, P) {
    const p = (q) => { q.beginPath(); q.moveTo(-58, -116); q.lineTo(58, -116); q.lineTo(80, -6); q.quadraticCurveTo(0, 8, -80, -6); q.closePath(); };
    K.blob(c, p, '#aab6c9', { sh: [12, 0], dark: '#7d8aa3' });
    for (const y of [-84, -34]) { c.beginPath(); c.moveTo(-64 - (y + 116) * 0.12, y); c.quadraticCurveTo(0, y + 10, 64 + (y + 116) * 0.12, y); K.paint(c, null, INK, 5); }
    K.ell(c, 0, -116, 58, 10, '#c8d2e2', INK, 5); K.line(c, [[-40, -100], [-30, -20]], 'rgba(255,255,255,.5)', 8);
    for (const s of [-1, 1]) K.ell(c, s * 74, -58, 8, 8, '#7d8aa3', INK, 4);
  } });
  // the giant horseshoe magnet pointing right. on 0..3 = pull waves, heat 0..1 = glowing red, dial 0..1 = needle
  E.defProp('mag', { w: 230, h: 200, shadow: false, params: { on: 0, heat: 0, dial: 0 }, anchors: () => ({ tip: [116, -100], center: [0, -100], top: [0, -200] }), draw(c, P) {
    const t = P.t, on = P.on, hot = T.clamp(P.heat);
    if (hot > 0.02) K.glow(c, 20, -100, 200 + 60 * hot + 20 * Math.sin(t * 20), '#ff5a2a', 0.65 * hot);
    if (on > 0.03) { const n = 3 + Math.round(Math.min(on, 3)), R = 160 + 220 * on; for (let i = 0; i < n; i++) { const q = (t * (1.6 + on * 0.6) + i / n) % 1; c.globalAlpha = (1 - q) * Math.min(1, on); c.beginPath(); c.arc(126, -100, 40 + q * R, -0.7 - on * 0.08, 0.7 + on * 0.08); K.paint(c, null, INK, 13 + on * 3); K.paint(c, null, hot > 0.5 ? '#ffd23f' : '#7fd3ff', 7 + on * 3); } c.globalAlpha = 1; }
    const p = (q) => { q.beginPath(); q.moveTo(108, -190); q.lineTo(-10, -190); q.bezierCurveTo(-130, -190, -130, -10, -10, -10); q.lineTo(108, -10); q.lineTo(108, -64); q.lineTo(-6, -64); q.bezierCurveTo(-56, -64, -56, -136, -6, -136); q.lineTo(108, -136); q.closePath(); };
    const body = K.mixc(RED, '#ffb02e', hot * 0.8);
    K.blob(c, p, body, { sh: [0, -12] }); c.save(); p(c); c.clip(); c.fillStyle = K.mixc('#e9eef7', '#fff7c0', hot); c.fillRect(56, -200, 64, 200); c.restore(); p(c); K.paint(c, null, INK, 6);
    K.line(c, [[56, -190], [56, -136]], INK, 5); K.line(c, [[56, -64], [56, -10]], INK, 5);
    K.line(c, [[-60, -150], [-30, -176]], 'rgba(255,255,255,.55)', 8);
    // power dial on the bend
    K.ell(c, -76, -100, 30, 30, '#fffdf6', INK, 5); c.save(); c.beginPath(); c.arc(-76, -100, 26, Math.PI * 1.15, Math.PI * 1.85); c.lineTo(-76, -100); c.closePath(); c.restore();
    for (let i = 0; i < 5; i++) { const a = Math.PI * (0.8 + 1.4 * i / 4); K.line(c, [[-76 + Math.cos(a) * 18, -100 + Math.sin(a) * 18], [-76 + Math.cos(a) * 25, -100 + Math.sin(a) * 25]], i > 3 ? RED : INK, 4); }
    const na = Math.PI * (0.8 + 1.4 * T.clamp(P.dial, 0, 1.3)) + (P.dial > 1 ? Math.sin(t * 40) * 0.25 : 0); K.line(c, [[-76, -100], [-76 + Math.cos(na) * 22, -100 + Math.sin(na) * 22]], RED, 5); K.ell(c, -76, -100, 5, 5, INK);
  } });
  // the dial knob
  E.defProp('knob', { w: 50, h: 50, shadow: false, draw(c, P) { K.ell(c, 0, -25, 22, 22, '#fffdf6', INK, 5); K.line(c, [[0, -25], [12, -40]], RED, 5); } });
  // nail
  E.defProp('nail', { w: 30, h: 110, shadow: false, draw(c, P) { K.poly(c, [[-6, -94], [6, -94], [5, -16], [0, 0], [-5, -16]], '#b9c4d6', INK, 4); K.rr(c, -17, -110, 34, 14, 5, '#9aa6bb', INK, 4); } });
  // ship's anchor; opts.chain draws a chain trailing to the right
  E.defProp('anchor', { w: 260, h: 320, anchors: () => ({ ring: [0, -300], center: [0, -150] }), draw(c, P) {
    const col = '#5b6385';
    if (P.opts.chain) { for (let i = 0; i < 16; i++) { const y = -346 - i * 40, x = Math.sin(P.t * 7 + i * 0.6) * 8 * Math.min(1, i / 4); if (i % 2) K.ell(c, x, y, 9, 24, null, INK, 13), K.ell(c, x, y, 9, 24, null, '#8a93ad', 6); else K.ell(c, x, y, 22, 24, null, INK, 13), K.ell(c, x, y, 22, 24, null, '#8a93ad', 6); } }
    K.ell(c, 0, -300, 28, 28, null, INK, 16); K.ell(c, 0, -300, 28, 28, null, col, 8);
    K.blob(c, (q) => { q.beginPath(); q.roundRect(-18, -276, 36, 250, 10); }, col, { sh: [8, 0] });
    K.blob(c, (q) => { q.beginPath(); q.roundRect(-80, -246, 160, 32, 12); }, col, { sh: [0, -6] });
    K.blob(c, (q) => { q.beginPath(); q.moveTo(-130, -110); q.quadraticCurveTo(-110, 10, 0, 8); q.quadraticCurveTo(110, 10, 130, -110); q.lineTo(108, -96); q.quadraticCurveTo(92, -22, 0, -26); q.quadraticCurveTo(-92, -22, -108, -96); q.closePath(); }, col, { sh: [0, -8] });
    for (const s of [-1, 1]) K.poly(c, [[s * 140, -124], [s * 100, -112], [s * 128, -84]], col, INK, 5);
    K.ell(c, -30, -200, 6, 10, '#b07a4a'); K.ell(c, 50, -40, 12, 6, '#b07a4a');
  } });
  // old rusty submarine pointing left (nose at -380)
  E.defProp('sub', { w: 780, h: 330, anchors: () => ({ center: [0, -150], nose: [-380, -130] }), draw(c, P) {
    const rust = '#c9652c', rd = '#8e4220';
    K.blob(c, (q) => { q.beginPath(); q.roundRect(-30, -330, 150, 110, 24); }, rust, { sh: [12, 0] });
    K.line(c, [[60, -330], [60, -370], [20, -370]], INK, 16); K.line(c, [[60, -330], [60, -370], [20, -370]], '#8a93ad', 8);
    const hull = (q) => { q.beginPath(); q.moveTo(-380, -130); q.bezierCurveTo(-380, -250, -250, -250, -100, -250); q.lineTo(260, -240); q.quadraticCurveTo(360, -200, 380, -140); q.quadraticCurveTo(360, -70, 260, -40); q.lineTo(-100, -20); q.bezierCurveTo(-250, -20, -380, -20, -380, -130); q.closePath(); };
    K.blob(c, hull, rust, { sh: [0, -18], dark: rd });
    c.save(); hull(c); c.clip(); for (let i = 0; i < 9; i++) K.ell(c, -300 + T.hash(i + 3) * 620, -230 + T.hash(i + 8) * 190, 18 + T.hash(i) * 30, 10 + T.hash(i + 1) * 16, i % 2 ? '#7a3a1c' : '#e08a4a'); c.restore(); hull(c); K.paint(c, null, INK, 6);
    for (const x of [-220, -100, 20, 140]) { K.ell(c, x, -150, 30, 30, '#ffe08a', INK, 6); K.ell(c, x, -150, 18, 18, '#9fdcff', INK, 3); }
    for (let i = 0; i < 12; i++) K.ell(c, -320 + i * 56, -60, 4, 4, rd);
    c.save(); c.translate(395, -140); c.rotate(P.t * 3); for (let i = 0; i < 3; i++) { c.rotate(TAU / 3); K.ell(c, 0, -34, 16, 34, '#ffd23f', INK, 5); } c.restore(); K.ell(c, 395, -140, 12, 12, '#8a93ad', INK, 4);
  } });
}

module.exports = {
  title: 'Magnet Mayhem',
  description: 'A giant magnet falls from the sky right onto Flip! Now every tin of fish Tusk owns is in danger... but the more Flip turns the magnet up, the bigger the things that come flying at him.',
  tags: 'flip and tusk, funny cartoon, cartoon for kids, no dialogue cartoon, penguin cartoon, walrus, magnet, slapstick, funny animation, kids cartoon, silent cartoon, tiny wiggle tv',
  thumb: { t: 89.5, text: 'MAGNET MAYHEM!', pos: 'top', zoom: 1.12, x: 1080, y: 640 },
  build(E, T) {
    const GY = T.GY, K = T.K;
    defs(E, T);
    const MS = 0.8; // magnet size
    const drawCan = (c, x, y, s, open = 0) => { c.save(); c.translate(x, y); c.scale(s, s); E.props.can.draw(c, { t: 0, open, opts: {} }); c.restore(); };
    // something flies (fast, accelerating) to world point x,y with speed lines
    const zoomTo = (o, x, y, dur, o2 = {}) => { const p = o.pos(); o.moveTo(x, y, dur, o2.ease || 'in'); if (o2.spin) o.tw({ spin: o.v('spin') + o2.spin }, dur, 'lin'); if (o2.sfx !== false) E.sfx(o2.sfx || 'zip', { at: p[0], gain: o2.gain || 0.8 }); if (o2.lines !== false) E.fx('lines', [(p[0] + x) / 2, (p[1] + y) / 2 - (o2.h || 50)], { dir: Math.sign(x - p[0]) || 1, len: Math.min(900, Math.abs(x - p[0])), h: o2.lh || 120 }); };
    const tremble = (o, dur = 0.5, amp = 4) => { o.jitter(amp, dur, 34); E.sfx('chatter', { at: o, dur, gain: 0.35 }); };
    // stick a thing onto the magnet: wx, wy = world offset (Flip facing right) from the tip to the thing's bottom centre
    const stick = (mag, o, wx, wy, size) => { o.set({ size: size / MS, spin: 0 }); o.attach(mag, 'tip', { dx: wx / MS, dy: wy / MS }); };
    const wish = (c, t) => { for (const [x, y] of [[-60, 40], [0, 40], [60, 40], [-30, -12], [30, -12], [0, -64]]) drawCan(c, x, y + 26, 0.62); K.heart(c, 74 + Math.sin(t * 6) * 4, -40, 20, '#ff4f8b', K.INK, 4); };

    // =============== COLD OPEN: special delivery ===============
    E.scene('floe');
    const flip = E.add('flip', 430, undefined, { face: 'happy' });
    const crate = E.prop('crate', 780, GY - 1700); flip.T('x').d = 430; crate.T('y').d = GY - 1700; crate.T('x').d = 780;
    E.music('stroll'); E.cam.cut({ x: 720, y: 600, zoom: 1.5 });
    flip.walkTo(780, 1.5); flip.voice('hum', { dur: 1.0 }); flip.fx('notes', { anchor: 'head', dur: 1.1 });
    E.sfx('fall', { dt: 0.55, gain: 0.8 });
    E.wait(0.9); flip.face('oh', 0.1); flip.look(0, -1); E.music(null);
    E.wait(0.6);
    flip.face('shock', 0.06, 'big'); flip.arms('up', 0.08); crate.tw({ y: GY - 250 }, 0.22, 'in'); E.wait(0.22);
    flip.bonk({ shake: 26, dur: 1.2 }); flip.arms('down', 0.2); E.sfx('crash', { gain: 0.6 }); E.fx('text', [780, 420], { text: 'BONK!', s: 0.8 });
    crate.arcTo(1020, GY, 190, 0.55, { spin: 270, sfx: 'thud' }); E.cam.to({ x: 880, y: 600, zoom: 1.35 }, 0.5, 'out');
    E.wait(1.15);
    flip.shakeHead(3); E.wait(0.5); flip.face('angry', 0.15); flip.look(1, 0.4); flip.turn('right'); E.wait(0.3);
    E.cam.to({ x: 900, y: 620, zoom: 1.6 }, 0.4); flip.face('determined'); flip.tw({ armR: 172 }, 0.3, 'antic'); E.sfx('windup'); E.wait(0.45); // karate chop
    flip.tw({ armR: 40 }, 0.07, 'snap'); E.sfx('whoosh'); E.wait(0.07);
    crate.hide(); E.fx('debris', [1020, 780], { col: '#b9773f', n: 12, s: 1.3 }); E.fx('poof', [1020, 780], { s: 1.4 }); E.sfx('crash'); E.cam.shake(18, 0.3);
    const mag = E.prop('mag', 1020, GY, { size: 0.9, dial: 0 }); mag.squash(0.25, 0.4); E.fx('sparkle', [1020, 760], { n: 8, r: 140 }); E.sfx('ting', { dt: 0.2 });
    flip.face('oh', 0.1, 'big'); E.wait(0.4);
    E.cutaway('rays', { color: '#ff5a5a' }, () => { // glory shot
      const g = E.prop('mag', 960, 900, { size: 2.9 }); g.set({ rot: -6 }); g.osc('rot', 4, 0.5, 2.2); g.osc('y', 14, 0.6, 2.2);
      E.sfx('magic'); E.music('heroic'); E.fx('sparkle', [960, 610], { n: 14, r: 420, dur: 2.1, s: 1.6 }); E.cam.cut({ zoom: 1 }); E.cam.to({ zoom: 1.15 }, 1.8, 'out'); E.wait(1.8);
    });
    E.music(null); E.mark('pickup');
    flip.face('star'); flip.tw({ x: 830 }, 0.25); E.wait(0.25);
    mag.set({ size: MS }); mag.attach(flip, 'handR', { dy: 70 }); mag.layer(3); flip.arms([12, 90]); E.sfx('pop'); flip.squash(0.15, 0.3);
    E.cam.to({ x: 900, y: 600, zoom: 1.5 }, 0.4); E.wait(0.4);
    flip.face('grin'); flip.tw({ armL: -60 }, 0.15); E.wait(0.2); E.sfx('click'); mag.tw({ dial: 0.3 }, 0.15); E.wait(0.15); flip.arms([12, 90], 0.15);
    mag.tw({ on: 0.8 }, 0.3); E.sfx('ray', { gain: 0.5 }); E.sfx('zap', { gain: 0.3 }); E.music('scheme', { vol: 0.5 });
    E.wait(0.5); flip.look(1, 0); E.wait(0.3); flip.look(-1, 0); E.wait(0.3); flip.look(1, -0.4); E.wait(0.3); // ...nothing
    E.music(null); flip.face('deadpan', 0.1, 'io', { lx: 0 }); flip.tw({ turn: 0 }, 0.1); E.cam.to({ x: 830, y: 560, zoom: 1.9 }, 0.3); E.wait(0.8);
    const hook = E.prop('hook', 2300, 690, { size: 2 }); const tp = mag.anchor('tip'); // a tiny hook from nowhere
    zoomTo(hook, tp[0] + 16, tp[1] + 40, 0.3, { sfx: 'whistleUp', lh: 40, h: 20 }); E.wait(0.3);
    hook.attach(mag, 'tip', { dx: 22, dy: 56 }); hook.layer(4); E.sfx('ting'); E.sfx('clang', { gain: 0.25, pitch: 2 }); mag.squash(0.12, 0.3);
    flip.tw({ turn: 0.55 }, 0.08); flip.take('shock', { h: 40, voice: 'huh' }); E.wait(0.8); flip.arms([12, 90], 0.15);
    flip.look(1, 0.3); flip.face('think'); E.cam.to({ x: 900, y: 580, zoom: 1.7 }, 0.4); E.wait(0.5);
    flip.face('scheme', 0.3); flip.emote('idea', 1.0); E.wait(1.0);
    E.backdrop('speed', { color: '#ff5a5a', only: [flip, mag, hook] }); E.cam.punch(flip, 2.5); flip.snicker(1.1); E.sfx('sting', { gain: 0.45 });
    E.wait(1.2); E.backdrop(null);
    E.title();
    E.mark('act1');

    // =============== ACT 1: Tusk's tins ===============
    E.scene('floe');
    const mound = E.prop('mound', 330, 890);
    const pail = E.prop('pail', 1530, GY, { size: 1.3 });
    const tusk = E.add('tusk', 1530, GY, { dir: -1, face: 'yum' }); tusk.attach(pail, 'seat', { scale: false });
    const fork = E.prop('fork', 0, 0, { fish: 1 }); tusk.hold(fork, 'R', { arm: 50 });
    const hcan = E.prop('can', 0, 0, { open: 1, size: 1.1 }); hcan.attach(tusk, 'handL', { dy: 40, scale: false }); hcan.layer(4); tusk.arms([-22, 50], 0);
    const CS = 1.15, cans = [[1040, GY], [1136, GY], [1232, GY], [1088, GY - 92], [1184, GY - 92], [1136, GY - 184]].map(([x, y]) => E.prop('can', x, y, { size: CS }));
    const f1 = E.add('flip', 330); f1.set({ sy: 0.02 });
    const mag1 = E.prop('mag', 0, 0, { size: MS, dial: 0.3 }); mag1.attach(f1, 'handR', { dy: 70 }); mag1.layer(3); mag1.hide();
    const loot = [];
    const bite = (empty) => { tusk.tw({ armR: -40 }, 0.28, 'back'); E.at(0.18, () => tusk.face('happy', 0.08, 'big', { mo: 1.2 })); E.at(0.34, () => { E.sfx('chomp'); if (!empty) fork.set({ fish: 0 }); tusk.face('yum', 0.08); tusk.squash(0.07, 0.3); tusk.tw({ armR: 50 }, 0.3, 'out'); }); E.at(0.9, () => { E.sfx('munch', { gain: 0.6 }); }); };
    const count = (list, gap) => { tusk.tw({ armR: 92 }, 0.15, 'back'); list.forEach((cn, i) => E.at(0.15 + i * 0.32, () => { const p = cn.anchor('center'); tusk.look(-1, (p[1] - 600) / 400); E.fx('ring', p, { s: 0.35 }); E.sfx('pizz', { midi: 60 + [0, 2, 4, 5, 7, 9][i], gain: 0.9 }); cn.squash(0.1, 0.2); })); E.wait(0.15 + list.length * 0.32); };

    E.music('chill'); E.cam.cut({ x: 1450, y: 450, zoom: 2.0 });
    E.wait(0.3); bite(); tusk.fx('hearts', { anchor: 'head', dur: 1.2 }); E.wait(1.2);
    fork.set({ fish: 1 }); E.sfx('pop', { gain: 0.4 }); tusk.tw({ armL: -10 }, 0.2); E.wait(0.3);
    E.cam.to({ x: 1260, y: 560, zoom: 1.3 }, 1.4, 'io'); tusk.voice('hum', { dur: 1.2 }); tusk.fx('notes', { anchor: 'head', dur: 1.3 }); E.wait(1.6); // reveal the pyramid
    E.cam.cut({ x: 420, y: 620, zoom: 1.9 }); E.music(null); E.wait(0.3);
    f1.tw({ sy: 1 }, 0.22, 'big'); E.sfx('pop'); f1.face('oh'); f1.look(1, 0); E.wait(0.6);
    f1.face('star', 0.1, 'big'); E.sfx('sparkle'); f1.fx('sparkle', { anchor: 'face', n: 6, r: 120 }); E.wait(0.7);
    f1.face('love'); f1.think(wish, 1.9); E.music('scheme'); E.wait(2.0);
    f1.snicker(0.9); E.wait(1.0);
    mag1.show(); mag1.pop(MS, 0.25); f1.arms([12, 90]); f1.face('determined'); E.wait(0.5);
    E.mark('pull1');
    // pull 1: the top tin, while Tusk savours a bite with his eyes shut
    E.cam.wide(0.5); E.music('sneak'); E.wait(0.3);
    bite(); tusk.face('yum'); E.wait(0.5);
    E.sfx('click'); mag1.tw({ on: 1 }, 0.25); E.sfx('ray', { gain: 0.4 }); E.wait(0.3);
    let tp1 = mag1.anchor('tip'); const top = cans[5];
    tremble(top, 0.55); E.wait(0.6);
    zoomTo(top, tp1[0] + 46, tp1[1] + 52, 0.32); E.wait(0.32);
    stick(mag1, top, 46, 52, CS); E.sfx('clang', { gain: 0.45, pitch: 1.6 }); f1.squash(0.12, 0.3); mag1.tw({ on: 0 }, 0.2); E.wait(0.3);
    E.cam.cut({ x: 420, y: 640, zoom: 1.8 }); f1.face('joy'); f1.hop(1, 30, 0.25); E.wait(0.4);
    top.detach(); top.set({ size: CS }); top.arcTo(70, GY, 160, 0.45, { spin: -360, sfx: 'ting' }); E.sfx('whoosh', { gain: 0.5 }); loot.push(top); f1.face('smug'); E.wait(0.6);
    // Tusk counts
    E.cam.cut({ x: 1300, y: 560, zoom: 1.45 }); E.music(null); tusk.face('neutral'); tusk.look(-1, 0.5); E.wait(0.4);
    count(cans.slice(0, 5)); E.wait(0.2);
    tusk.face('sus', 0.12); tusk.look(-1, -0.6); tusk.emote('?', 1.0); tusk.arms([-22, 50]); E.wait(1.1);
    tusk.tw({ armR: 160 }, 0.2); tusk.osc('armR', 10, 4, 0.8); E.sfx('scratch', { gain: 0.5 }); E.wait(0.9); tusk.arms([-22, 50]); tusk.shrug && 0;
    tusk.face('neutral'); E.music('sneak'); E.wait(0.2);
    // pull 2: a middle tin, while Tusk yawns
    tusk.voice('yawn'); tusk.face('sleepy', 0.3, 'io', { mo: 1, eo: 0 }); tusk.tw({ armR: 150 }, 0.4); E.cam.cut({ x: 760, y: 560, zoom: 1.0 });
    E.sfx('click'); mag1.tw({ on: 1 }, 0.2); E.wait(0.25);
    tp1 = mag1.anchor('tip'); const mid = cans[3];
    tremble(mid, 0.45); E.wait(0.5);
    zoomTo(mid, tp1[0] + 46, tp1[1] + 52, 0.3); E.wait(0.3);
    stick(mag1, mid, 46, 52, CS); E.sfx('clang', { gain: 0.45, pitch: 1.5 }); mag1.tw({ on: 0 }, 0.2); E.wait(0.15);
    mid.detach(); mid.set({ size: CS }); mid.arcTo(140, GY, 170, 0.45, { spin: -360, sfx: 'ting' }); E.sfx('whoosh', { gain: 0.5 }); loot.push(mid); f1.face('smug'); f1.snicker(0.6);
    tusk.tw({ armR: 50 }, 0.3); tusk.face('neutral', 0.3); E.wait(0.7);
    E.cam.cut({ x: 1300, y: 560, zoom: 1.45 }); E.music(null); tusk.look(-1, 0.5); E.wait(0.2);
    count([cans[0], cans[1], cans[2], cans[4]]); E.wait(0.2);
    tusk.face('oh', 0.1, 'big'); E.sfx('blink'); E.wait(0.5); count([cans[0], cans[1], cans[2], cans[4]]); E.wait(0.1);
    tusk.face('deadpan', 0.1); tusk.tw({ turn: 0 }, 0.1); tusk.arms([-22, 50]); E.cam.on(tusk, 2.1); E.wait(1.0); // what?
    tusk.tw({ turn: 0.55 }, 0.1); tusk.face('sus', 0.15); tusk.look(-1, 0.1); E.cam.to({ x: 1050, y: 560, zoom: 1.05 }, 0.3); E.wait(0.4);
    f1.tw({ sy: 0.02 }, 0.08, 'in'); mag1.hide(); E.sfx('swish'); E.wait(0.9); // duck!
    tusk.face('neutral', 0.3); tusk.look(0, 0); E.wait(0.5);
    E.mark('fork');
    // the fork
    E.cam.cut({ x: 1400, y: 450, zoom: 1.9 }); tusk.face('happy'); tusk.voice('ooh'); fork.set({ fish: 1 }); E.wait(0.5);
    tusk.tw({ armR: -40 }, 0.35, 'back'); E.at(0.2, () => tusk.face('happy', 0.1, 'big', { mo: 1.3, eo: 0.2 })); E.music(null); E.wait(0.32);
    E.cam.cut({ x: 420, y: 640, zoom: 1.8 }); f1.tw({ sy: 1 }, 0.15, 'big'); mag1.show(); f1.face('determined'); E.sfx('click'); mag1.tw({ on: 1 }, 0.15); E.wait(0.4);
    E.cam.cut({ x: 1400, y: 450, zoom: 1.9 }); fork.jitter(3, 0.3, 40); E.sfx('chatter', { gain: 0.3, dur: 0.3 }); E.wait(0.35);
    const fp = fork.pos(); fork.detach(); fork.set({ rot: -90 }); fork.moveTo(fp[0] - 250, fp[1], 0.15, 'in'); E.sfx('zip'); E.wait(0.12);
    E.sfx('chomp'); tusk.face('ouch', 0.05); tusk.squash(0.1, 0.3); E.wait(0.5); // chomps on nothing
    tusk.face('oh', 0.1, 'io', { eo: 1.2 }); tusk.look(1, 0.6); E.wait(0.4);
    // the fork arrives at Flip
    E.cam.cut({ x: 420, y: 640, zoom: 1.8 }); fork.set({ x: 1250, y: 700, rot: -90 }); fork.layer(200);
    tp1 = mag1.anchor('tip');
    f1.face('shock', 0.08, 'big'); E.wait(0.1);
    zoomTo(fork, 480, 700, 0.22, { lh: 60 }); f1.tw({ sy: 0.6 }, 0.1, 'in'); E.wait(0.22);
    fork.set({ rot: -100 }); fork.osc('rot', 6, 9, 1.0); E.sfx('twang'); E.sfx('thud', { gain: 0.5 }); E.fx('snow', [330, 730], { n: 8 }); mound.squash(0.06, 0.3);
    f1.face('ouch', 0.06); E.wait(0.7);
    f1.face('determined'); f1.keys('sy', [[0.12, 0.82, 'out'], [0.3, 0.6, 'elastic']]); E.sfx('stretch', { gain: 0.6 }); E.sfx('boing', { dt: 0.14, gain: 0.6 }); E.wait(0.45);
    f1.face('angry'); f1.keys('sy', [[0.12, 0.86, 'out'], [0.3, 0.6, 'elastic']]); E.sfx('boing', { dt: 0.14, gain: 0.6 }); E.wait(0.45);
    E.cam.on(f1, 2.6, 0.2, { anchor: 'top', dy: 40 }); f1.voice('whimper'); f1.fx('sweat', { anchor: 'top' }); E.wait(1.0); // stuck by the tuft
    E.cam.cut({ x: 1450, y: 480, zoom: 1.7 }); tusk.face('angry', 0.15); tusk.voice('grumble', { dur: 0.8 }); tusk.look(-1, 0.4); E.wait(1.0);
    tusk.face('sus'); tusk.look(-1, 0); E.wait(0.6); tusk.face('neutral'); tusk.voice('sigh'); tusk.tw({ armR: 20 }, 0.3); E.wait(0.6);
    tusk.tw({ armR: -40 }, 0.3, 'back'); E.at(0.3, () => { E.sfx('munch'); tusk.face('yum'); }); E.music('chill', { vol: 0.7 }); E.wait(0.9); // fine, with the flipper then
    E.mark('pull2');
    // =============== PULL 2: turn it up ===============
    const FX = 680, TX = 1600;
    E.cam.cut({ x: 420, y: 620, zoom: 1.6 });
    f1.keys('sy', [[0.2, 1.1, 'out'], [0.4, 1, 'out']]); E.sfx('pop'); E.sfx('snap'); fork.arcTo(200, 790, 160, 0.45, { land: false, spin: 300 }); E.at(0.45, () => { fork.set({ spin: 0, rot: -50 }); fork.layer(0); E.sfx('thud', { gain: 0.4 }); E.fx('snow', [200, 780], { n: 5 }); }); f1.fx('stars', { anchor: 'head', dur: 0.8, n: 3 }); f1.face('ouch'); E.wait(0.6); // pops free
    f1.face('angry', 0.15); f1.shakeHead(2); E.wait(0.7);
    f1.layer(30); f1.jumpTo(FX, GY, 220, 0.5); E.music(null); E.cam.to({ x: 700, y: 600, zoom: 1.3 }, 0.6); E.wait(0.75); f1.layer(0);
    f1.turn('right'); f1.face('determined'); f1.arms([-50, 90]); E.cam.on(mag1, 2.4, 0.3, { anchor: 'center' }); E.wait(0.4);
    for (let i = 0; i < 4; i++) E.at(i * 0.14, () => { E.sfx('click', { pitch: 1 + i * 0.12 }); }); mag1.tw({ dial: 0.75 }, 0.56, 'lin'); mag1.tw({ on: 1.8, heat: 0.3 }, 0.6); E.sfx('ray', { dt: 0.4, gain: 0.5 }); E.wait(0.8);
    f1.arms([12, 90]); f1.face('grin'); E.cam.to({ x: 1150, y: 560, zoom: 1.05 }, 0.4); E.music('tense'); E.wait(0.4);
    const rest = [cans[0], cans[1], cans[2], cans[4]], all5 = [...rest, hcan];
    rest.forEach((cn) => tremble(cn, 0.7, 5)); tremble(hcan, 0.7, 4); tusk.face('oh'); tusk.look(-1, 0.5); E.wait(0.75);
    let tq = mag1.anchor('tip'); const slots = [[46, 52], [46, -40], [46, 144], [138, 52], [138, -40]];
    hcan.detach(); hcan.layer(0);
    all5.forEach((cn, i) => E.at(i * 0.07, () => { zoomTo(cn, tq[0] + slots[i][0], tq[1] + slots[i][1], 0.3, { sfx: i ? false : 'whoosh', lines: i < 2, spin: 360 }); }));
    tusk.face('shock', 0.08, 'big'); tusk.arms([60, 50], 0.1); E.wait(0.3 + 0.28);
    all5.forEach((cn, i) => { cn.set({ spin: 0 }); stick(mag1, cn, slots[i][0], slots[i][1], i === 4 ? 1.1 : CS); });
    E.sfx('clang', { gain: 0.5, pitch: 1.5 }); E.sfx('clang', { gain: 0.4, pitch: 1.3, dt: 0.06 }); f1.tw({ x: FX - 30 }, 0.2, 'out'); f1.squash(0.15, 0.3);
    E.cam.to({ x: 900, y: 600, zoom: 1.45 }, 0.3); E.wait(0.4);
    f1.face('joy'); f1.dance(1.4, 132); E.music('disco'); E.wait(1.5); // victory dance
    // ...the pail too
    E.music(null); E.cam.cut({ x: 1480, y: 560, zoom: 1.5 }); f1.arms([12, 90], 0.1); tremble(pail, 0.8, 5); tusk.face('oh'); tusk.look(-0.3, 1); E.wait(0.9);
    tusk.face('scared', 0.08, 'big'); pail.keys('y', [[0.2, GY - 40, 'out']]); tusk.arms('up', 0.15); tusk.voice('gulp'); E.wait(0.4);
    E.cam.cut({ x: 820, y: 560, zoom: 1.7 }); f1.face('oh'); f1.look(1, 0); E.wait(0.4); f1.face('gulp'); E.sfx('gulp'); E.wait(0.3);
    f1.face('deadpan', 0.1); f1.tw({ turn: 0 }, 0.1); E.wait(0.6);
    E.cam.to({ x: 1100, y: 540, zoom: 1.0 }, 0.15); tusk.voice('yell', { dur: 0.5 }); tusk.face('shock');
    zoomTo(pail, FX + 230, GY - 30, 0.34, { sfx: 'whoosh', lh: 300, h: 200 }); E.sfx('whistleUp', { gain: 0.5 }); E.wait(0.34);
    E.sfx('clang'); E.sfx('crash'); E.cam.shake(40, 0.6); E.fx('impact', [FX + 100, 650], { s: 2 }); E.fx('text', [FX + 120, 380], { text: 'CLANG!', col: '#ffd633', s: 1.2 }); E.fx('flash', null, { a: 0.5 });
    pail.moveTo(FX - 20, GY + 12, 0.12, 'out'); f1.tw({ turn: 0.55 }, 0); f1.flatten(); mag1.detach(); mag1.tw({ spin: -90, x: FX + 230, y: GY + 30 }, 0.3, 'out'); E.at(0.1, () => f1.tw({ sy: 0.2, sx: 1.9 }, 0.1)); mag1.tw({ on: 0, heat: 0 }, 0.3);
    all5.forEach((cn, i) => { cn.detach(); cn.set({ spin: 0 }); cn.layer(40); cn.arcTo(FX - 300 + i * 160, -300, 300, 0.7, { land: false, spin: 540 }); });
    E.wait(0.4);
    tusk.face('dizzy'); tusk.fx('stars', { anchor: 'head', dur: 1.6 }); E.sfx('tweet', { gain: 0.5 }); tusk.arms('down', 0.3); E.cam.to({ x: FX, y: 560, zoom: 1.3 }, 0.5); E.wait(1.6);
    tusk.shakeHead(2); tusk.face('neutral', 0.2); E.wait(0.7); tusk.look(-0.3, 1); E.wait(0.4); tusk.face('sus'); E.wait(0.6); // what am I sitting on?
    tusk.detach(); tusk.jumpTo(FX + 420, GY, 130, 0.4); E.wait(0.6);
    tusk.turn('left'); tusk.face('smug'); tusk.tw({ armR: 40 }, 0.2); E.wait(0.25);
    pail.attach(tusk, 'handR', { dy: 70, scale: false }); pail.layer(4); E.sfx('pop'); E.cam.to({ x: FX, y: 760, zoom: 2.2 }, 0.3); E.wait(0.3);
    f1.face('ko'); E.sfx('squeak', { gain: 0.5 }); f1.osc('sx', 0.08, 3, 0.8); E.wait(0.9); // flat as a pancake
    E.cam.wide(0.6); tusk.walkTo(TX, 1.7); E.music('stroll'); E.wait(1.75);
    tusk.turn('left'); pail.detach(); pail.turn('right'); pail.set({ x: TX, y: GY, rot: 0 }); pail.layer(0); tusk.jumpTo(TX, GY, 80, 0.3); E.wait(0.44);
    tusk.attach(pail, 'seat', { scale: false }); tusk.arms([-22, 50]); E.sfx('thump'); pail.squash(0.15, 0.3); E.wait(0.3);
    // the tins come home: down from the sky, stacking themselves
    E.cam.to({ x: 1380, y: 560, zoom: 1.3 }, 0.4); tusk.face('neutral'); tusk.tw({ armL: -22 }, 0.1);
    const home = [[1110, GY], [1206, GY], [1302, GY], [1158, GY - 92]];
    rest.forEach((cn, i) => E.at(i * 0.35, () => { cn.set({ x: home[i][0], y: -200, spin: 0 }); cn.layer(0); cn.fallTo(home[i][1], 0.3, { shake: 4, sfx: 'ting', squash: 0.2 }); E.sfx('fall', { gain: 0.3, pitch: 1.6 }); }));
    E.wait(1.5);
    hcan.set({ size: 1.1, spin: 0 }); const hp = tusk.anchor('handL'); hcan.set({ x: hp[0], y: -200 }); hcan.layer(4); hcan.tw({ y: hp[1] + 40 }, 0.35, 'in'); E.wait(0.35);
    hcan.attach(tusk, 'handL', { dy: 40, scale: false }); E.sfx('ting'); E.sfx('pop'); tusk.squash(0.06, 0.2); E.wait(0.3);
    tusk.face('smug', 0.2); tusk.look(-1, 0.3); E.cam.on(tusk, 1.9, 0.3); E.wait(0.4); tusk.tw({ armL: -40 }, 0.25); E.sfx('munch', { dt: 0.2 }); tusk.face('yum', 0.2); E.wait(1.0);
    E.mark('pull3');

    // =============== PULL 3: MAXIMUM ===============
    E.cam.cut({ x: FX + 60, y: 700, zoom: 2.0 }); E.music(null);
    f1.unflatten(); E.wait(0.6); f1.face('angry', 0.2); f1.shakeHead(2); E.wait(0.7);
    f1.tw({ x: FX + 20 }, 0.2); f1.tw({ armR: 60 }, 0.15); E.wait(0.2); mag1.set({ spin: 0 }); mag1.attach(f1, 'handR', { dy: 70 }); mag1.layer(3); f1.arms([12, 90]); E.sfx('pop'); E.wait(0.3);
    f1.face('rage', 0.15); f1.tw({ red: 0.6 }, 0.3); E.cam.on(mag1, 2.6, 0.25, { anchor: 'center' }); E.wait(0.3);
    f1.arms([-50, 90]); for (let i = 0; i < 6; i++) E.at(i * 0.09, () => E.sfx('click', { pitch: 1 + i * 0.1 })); mag1.tw({ dial: 1 }, 0.5, 'in'); E.wait(0.55);
    E.cutaway('flat', { color: '#3b2350' }, () => { // the dial goes into the red
      const big = E.prop('mag', 960 + 76 * 4.2, 560 + 100 * 4.2, { size: 4.2, dial: 1, heat: 0.2 }); E.cam.cut({ zoom: 1 });
      big.tw({ dial: 1.25, heat: 1 }, 0.8, 'in'); E.sfx('drumroll', { dur: 0.8, gain: 0.6 }); E.wait(0.8);
      big.jitter(8, 0.9, 30); E.sfx('alarm', { dur: 0.9 }); E.overlay((c, t, tau) => { c.globalAlpha = 0.25 * (Math.sin(tau * 18) > 0 ? 1 : 0); c.fillStyle = '#ff2a2a'; c.fillRect(0, 0, 1920, 1080); c.globalAlpha = 1; }, { dur: 0.9 }); E.wait(0.9);
    });
    mag1.set({ dial: 1.25 }); mag1.tw({ heat: 1, on: 3 }, 0.5, 'out'); E.sfx('alarm', { dur: 1.2, gain: 0.5 }); mag1.jitter(5, 2.2, 30); E.fx('zap', mag1, { anchor: 'center', dx: 160, dy: -120 }); E.sfx('zap');
    E.cam.on(f1, 2.0, 0); E.wait(0.3);
    E.fx('zap', mag1, { anchor: 'center', dx: -140, dy: 100 }); E.sfx('zap', { gain: 0.6 }); f1.tw({ red: 0 }, 0.3); f1.face('grin'); E.wait(0.5);
    f1.face('oh'); f1.arms([12, 90]); E.cam.to({ x: 1150, y: 560, zoom: 1.0 }, 0.4); E.wait(0.4);
    // the tins again (Tusk sits tight this time)
    all5.forEach((cn) => tremble(cn, 0.5, 5)); tremble(pail, 1.4, 6); tusk.face('determined', 0.1); tusk.arms('down', 0.15); E.wait(0.55);
    tq = mag1.anchor('tip'); hcan.detach(); hcan.layer(0);
    all5.forEach((cn, i) => E.at(i * 0.06, () => zoomTo(cn, tq[0] + slots[i][0], tq[1] + slots[i][1], 0.34, { sfx: i ? false : 'whoosh', lines: i < 2, spin: 360 })));
    E.wait(0.34 + 0.24);
    all5.forEach((cn, i) => { cn.set({ spin: 0 }); stick(mag1, cn, slots[i][0], slots[i][1], i === 4 ? 1.1 : CS); }); E.sfx('clang', { gain: 0.5, pitch: 1.5 }); f1.tw({ x: FX }, 0.2, 'out'); f1.face('joy');
    E.wait(0.5); E.cam.cut({ x: TX - 80, y: 520, zoom: 1.7 }); tusk.face('smug'); tusk.osc('rot', 3, 6, 0.8); tusk.voice('hmm'); E.wait(0.9);
    // behind him: his own loot comes too
    E.cam.cut({ x: FX - 100, y: 600, zoom: 1.6 }); f1.face('happy');
    loot.forEach((cn, i) => { E.at(i * 0.45, () => { tremble(cn, 0.3, 4); }); E.at(0.35 + i * 0.45, () => { const hp2 = f1.anchor('head'); zoomTo(cn, hp2[0] - 10, hp2[1] + 40, 0.18, { sfx: 'zip', lines: false }); }); E.at(0.53 + i * 0.45, () => { E.sfx('bonk'); f1.fx('impact', { anchor: 'head', s: 0.6 }); f1.squash(0.25, 0.3); f1.face('ouch', 0.05); cn.attach(f1, 'head', { dx: -30 + i * 60, dy: -6 - i * 26 }); cn.set({ rot: -30 + i * 50 }); }); });
    E.wait(1.5);
    f1.face('dizzy'); E.wait(0.5); f1.face('neutral'); E.wait(0.2);
    E.mark('horizon');
    // turn it off! ...the knob comes off
    E.cam.to({ x: FX + 60, y: 620, zoom: 1.8 }, 0.3); f1.tw({ armL: -50 }, 0.15); E.wait(0.15); for (let i = 0; i < 3; i++) E.at(i * 0.18, () => E.sfx('squeak', { pitch: 1.2 })); f1.osc('armL', 12, 6, 0.6); f1.face('determined'); E.wait(0.6);
    E.sfx('snap'); const knob = E.prop('knob', 0, 0); const kp = mag1.anchor('center'); knob.set({ x: kp[0] - 50, y: kp[1] }); knob.layer(50); knob.arcTo(FX - 250, GY, 260, 0.6, { spin: 720, sfx: 'ting' }); E.sfx('boing', { dt: 0.1, gain: 0.5 });
    f1.face('shock', 0.08); f1.arms([12, 90]); E.wait(0.7); f1.face('gulp'); f1.tw({ turn: 0 }, 0.1); E.sfx('gulp'); E.wait(0.6); f1.tw({ turn: 0.55 }, 0.1);
    E.sfx('rumble', { dur: 1.6, gain: 0.7 }); E.cam.shake(6, 1.4); f1.face('oh'); f1.look(1, -0.3); tusk.face('oh'); tusk.turn('right'); E.wait(0.2);
    E.cam.to({ x: 1250, y: 540, zoom: 1.0 }, 0.6); E.fx('twinkle', [1880, 640], { s: 1.4 }); E.sfx('ting', { dt: 0.1 }); E.music('tense'); E.wait(1.1);
    // NAILS
    const nailSpots = [[60, -235, 75], [88, -190, 95], [96, -140, 85], [96, -92, 100], [78, -40, 110], [96, -64, 92], [66, -275, 45], [-70, -150, -100]];
    const nails = nailSpots.map(() => { const n = E.prop('nail', 1900, 660, { size: 0.3 }); n.set({ rot: 90 }); n.hide(); return n; });
    nails.forEach((n, i) => E.at(i * 0.13, () => { n.show(); const s = nailSpots[i]; n.tw({ size: 1.1, rot: s[2] }, 0.5, 'in'); zoomTo(n, FX + s[0], GY + s[1], 0.5, { sfx: i % 2 ? false : 'zip', lines: i % 3 === 0, gain: 0.5 }); }));
    tusk.tw({ lean: -0.25 }, 0.2); tusk.face('scared');
    nails.forEach((n, i) => E.at(0.5 + i * 0.13, () => { const s = nailSpots[i]; n.set({ size: 1.1, rot: s[2] }); n.attach(f1, 'feet', { dx: s[0], dy: s[1] }); n.layer(5); E.sfx('ting', { pitch: 0.8 + i * 0.07, gain: 0.7 }); f1.imp_({ k: 'sq', amp: 0.08, dur: 0.15, f: 2 }); f1.face(i % 2 ? 'ouch' : 'shock', 0.04); if (i === 3) f1.voice('ow'); }));
    E.wait(0.45); E.cam.cut({ x: FX + 40, y: 620, zoom: 1.6 }); E.wait(1.3);
    tusk.tw({ lean: 0 }, 0.3); tusk.turn('left');
    f1.face('ouch'); f1.voice('whimper'); f1.fx('sweat', { anchor: 'head' }); E.wait(0.9);
    // ANVIL
    f1.look(1, -0.2); f1.face('oh'); E.cam.to({ x: 1250, y: 520, zoom: 1.0 }, 0.4); E.fx('twinkle', [1860, 620], { s: 1.2 }); E.sfx('ting'); E.wait(0.6);
    const anv = E.prop('anvil', 1880, 680, { size: 0.15 }); anv.tw({ size: 0.85 }, 0.8, 'in'); anv.arcTo(FX, 640, 260, 0.8, { land: false, spin: -360 }); E.sfx('whistleUp', { gain: 0.7 }); E.sfx('fall', { dt: 0.2, gain: 0.6 });
    tusk.tw({ lean: -0.3 }, 0.2); E.wait(0.45); f1.face('gulp', 0.1); f1.tw({ turn: 0 }, 0.1); E.cam.to({ x: FX + 40, y: 560, zoom: 1.6 }, 0.3); E.wait(0.35);
    anv.set({ spin: 0 }); anv.attach(f1, 'top', { dy: 20 }); anv.layer(6); f1.bonk({ sfx: 'clang', shake: 30 }); f1.tw({ turn: 0.55 }, 0); E.fx('impact', [FX, 560], { s: 1.4 }); E.sfx('bonk'); tusk.tw({ lean: 0 }, 0.3); tusk.face('deadpan');
    E.wait(1.6);
    E.mark('anchor');
    // ANCHOR: cutaway to the cliff
    E.cutaway('cliff', { edge: 900 }, () => {
      E.cam.cut({ x: 1050, y: 760, zoom: 1.4 }); E.music(null);
      const an = E.prop('anchor', 1350, 1500, { chain: true, size: 0.9 }); an.set({ rot: 180 });
      E.sfx('rumble', { dur: 0.8, gain: 0.5 }); E.fx('bubbles', [1350, 1140], { n: 8, h: 150 }); E.wait(0.7);
      E.sfx('splash'); E.fx('splash', [1350, 1130], { s: 2 }); an.keys('y', [[0.35, 640, 'out']]); E.sfx('chatter', { dur: 0.5 }); E.cam.to({ y: 640 }, 0.35, 'out'); E.wait(0.55);
      an.tw({ rot: 90 }, 0.2, 'back'); E.wait(0.2); zoomTo(an, -700, 640, 0.35, { sfx: 'whoosh' }); E.sfx('chatter', { dur: 0.6, gain: 0.6 }); E.wait(0.5);
    });
    const anc = E.prop('anchor', 2200, GY - 100, { chain: true, size: 0.75 }); anc.set({ rot: 90 });
    E.cam.cut({ x: 1150, y: 560, zoom: 1.0 }); E.music('tense'); tusk.face('shock'); tusk.tw({ lean: -0.35 }, 0.15);
    zoomTo(anc, FX + 70, GY - 100, 0.4, { sfx: 'whoosh', lh: 160 }); E.sfx('chatter', { dur: 0.5, gain: 0.6 }); E.wait(0.4);
    anc.attach(f1, 'feet', { dx: 70, dy: -100 }); anc.layer(7); E.sfx('clang'); E.sfx('crash', { gain: 0.6 }); E.cam.shake(30, 0.5); E.fx('impact', [FX + 70, GY - 100], { s: 1.6 });
    f1.face('ouch', 0.05); f1.tw({ x: FX - 80, lean: -0.3 }, 0.25, 'out'); E.sfx('skid'); E.at(0.25, () => f1.tw({ lean: 0 }, 0.3, 'elastic')); tusk.tw({ lean: 0 }, 0.3); tusk.face('deadpan');
    E.cam.to({ x: FX + 120, y: 600, zoom: 1.4 }, 0.4); E.wait(1.2);
    f1.face('cry', 0.2); f1.voice('whimper'); f1.tw({ turn: 0 }, 0.1); E.wait(1.0); f1.tw({ turn: 0.55 }, 0.1);
    E.cam.cut({ x: TX - 60, y: 500, zoom: 1.7 }); tusk.face('smug'); tusk.arms([60, 60], 0.1); for (let i = 0; i < 3; i++) E.at(0.2 + i * 0.45, () => { tusk.arms([-10, -10], 0.12); E.sfx('snap', { gain: 0.8, pitch: 0.7 }); E.sfx('pat', { gain: 0.8 }); E.at(0.2, () => tusk.arms([60, 60], 0.15)); }); E.wait(1.5); // slow clap
    tusk.arms([-22, 50], 0.2);
    E.mark('sub');
    // SUBMARINE: cutaway under the sea
    E.cutaway('sea', {}, () => {
      E.music(null); E.cam.cut({ x: 960, y: 640, zoom: 1.2 });
      const sb = E.prop('sub', 1000, 960, { size: 1 }); sb.set({ rot: 4 }); const fi = E.add('fish', 520, 600, { face: 'happy' }); fi.osc('y', 10, 0.8, 5);
      E.sfx('bubble'); E.wait(0.5); E.sfx('creak'); sb.jitter(4, 1.0, 20); fi.face('oh'); fi.look(1, 0.6); E.sfx('rumble', { dur: 1, gain: 0.5 }); E.wait(1.0);
      fi.face('shock', 0.08, 'big'); fi.fx('alert', { anchor: 'head' }); sb.tw({ rot: -25 }, 0.25, 'antic'); E.sfx('windup'); E.wait(0.3);
      sb.moveTo(1500, -500, 0.45, 'in'); E.sfx('whoosh'); E.fx('bubbles', [1000, 800], { n: 14, h: 400 }); E.sfx('bubble', { dt: 0.1 }); E.wait(0.6);
      fi.face('deadpan', 0.1); fi.tw({ turn: 0 }, 0.1); E.wait(0.8);
    });
    const SUBX = FX - 80 + 344, sub = E.prop('sub', 2200, 720, { size: 0.3 }); sub.layer(-20); sub.hide();
    E.cam.cut({ x: 1250, y: 540, zoom: 1.0 }); E.music('chase'); f1.face('scared'); tusk.face('oh'); tusk.turn('right');
    E.wait(0.3); E.fx('splash', [1820, 690], { s: 3 }); E.sfx('splash'); sub.show(); sub.arcTo(1880, GY + 40, 200, 0.6, { land: false, spin: -10 }); sub.tw({ size: 0.8 }, 0.6, 'out'); E.wait(0.6);
    sub.set({ spin: 0 }); E.sfx('thud'); E.cam.shake(22, 0.4); E.fx('dust', [1880, GY + 40], { s: 2 }); E.wait(0.2);
    tusk.turn('left'); tusk.face('shock', 0.06);
    sub.moveTo(SUBX, GY + 40, 0.9, 'in'); E.sfx('skid', { gain: 0.8 }); E.sfx('scratch', { gain: 0.5 }); for (let i = 0; i < 6; i++) E.at(i * 0.15, () => E.fx('snow', [sub.T('x').at(E.t) + 260, GY + 20], { n: 6 }));
    E.at(0.3, () => { pail.keys('y', [[0.22, GY - 330, 'out'], [0.5, GY, 'in']]); E.sfx('jump'); tusk.arms('up', 0.1); }); // Tusk hops his pail over it
    E.at(0.8, () => { E.sfx('thump'); pail.squash(0.2, 0.3); tusk.arms('down', 0.2); });
    E.cam.to({ x: 1100, y: 540, zoom: 0.9 }, 0.6); E.wait(0.9);
    E.sfx('crash'); E.sfx('clang'); E.sfx('boom', { gain: 0.5 }); E.cam.shake(44, 0.7); E.fx('impact', [FX, 680], { s: 2.2 }); E.fx('flash', null, { a: 0.6 });
    sub.attach(f1, 'feet', { dx: 344, dy: 40 }); f1.face('ko', 0.05); f1.squash(0.3, 0.5);
    E.wait(0.6);
    E.mark('junkball');
    // the junk ball
    E.music(null); E.cam.to({ x: 1100, y: 520, zoom: 0.6 }, 0.6, 'out'); E.wait(1.0);
    f1.face('dizzy'); E.sfx('tweet', { gain: 0.4 }); E.wait(0.8); f1.face('grin', 0.2); f1.fx('sweat', { anchor: 'head' }); E.wait(0.4);
    E.cam.to({ x: FX + 60, y: 620, zoom: 1.5 }, 0.5); E.wait(0.6); tusk.face('deadpan'); E.wait(0.2);
    const HX = FX + 40;
    E.sfx('creak', { gain: 0.9 }); E.sfx('rumble', { dur: 1.4 }); E.fx('crack', [HX - 40, GY + 30], { len: 380, n: 7, dur: 3.2 }); E.cam.shake(10, 1.2); E.wait(0.7);
    f1.face('oh'); f1.look(0, 1); E.wait(0.6); f1.face('gulp'); E.sfx('gulp'); E.wait(0.4);
    E.sfx('crack'); E.fx('crack', [HX + 140, GY + 40], { len: 300, n: 6, dur: 2.5 }); E.wait(0.4);
    f1.face('deadpan', 0.1); f1.tw({ turn: 0 }, 0.1); f1.tw({ armL: 150 }, 0.15); f1.osc('armL', 20, 5, 0.7); E.wait(1.0); // bye
    const bigHole = E.prop('hole', HX, GY + 40, { size: 2.2 }); E.sfx('shatter'); E.fx('shards', [HX, GY], { s: 2 });
    f1.tw({ y: GY + 700 }, 0.3, 'in'); E.sfx('fall', { gain: 0.5 }); E.wait(0.25);
    E.fx('splash', [HX, GY + 20], { s: 3.5 }); E.fx('splash', [HX - 140, GY], { s: 2.2 }); E.fx('splash', [HX + 140, GY], { s: 2.2 }); E.sfx('splash'); E.sfx('boom', { gain: 0.6 }); E.cam.shake(30, 0.6);
    f1.hide(); [mag1, ...all5, ...loot, ...nails, anv, anc, sub].forEach((o) => o.hide());
    E.wait(1.2);
    E.cam.to({ x: 1150, y: 560, zoom: 1.15 }, 0.6); E.fx('bubbles', [HX, GY + 20], { n: 10, h: 200 }); E.sfx('bubble'); E.wait(1.0);
    E.mark('ending');

    // =============== ENDING: gone fishing ===============
    tusk.detach(); tusk.face('neutral'); tusk.walkTo(HX + 420, 1.3); E.wait(1.3); tusk.turn('left'); tusk.tw({ lean: 0.2 }, 0.3); tusk.look(-0.6, 1); E.wait(0.4);
    E.fx('bubbles', [HX, GY + 20], { n: 5, h: 120 }); E.sfx('bubble'); E.sfx('voice:flip:wah', { gain: 0.35, pitch: 0.8, dt: 0.3 }); E.wait(1.0); // a tiny wail from below
    tusk.tw({ lean: 0 }, 0.3); tusk.voice('hmm'); tusk.face('think'); E.wait(0.8);
    tusk.face('smile'); tusk.emote('idea', 0.9); E.music('chill'); E.wait(0.9);
    tusk.walkTo(TX, 1.0); E.wait(1.0); tusk.turn('left'); tusk.jumpTo(TX, GY, 80, 0.3); E.wait(0.44); tusk.attach(pail, 'seat', { scale: false }); E.sfx('thump'); pail.squash(0.12, 0.3);
    const rod = E.prop('rod'); tusk.hold(rod, 'R', { arm: 62 }); rod.pop(1, 0.25); E.cam.to({ x: 1250, y: 560, zoom: 1.0 }, 0.5); E.wait(0.5);
    tusk.tw({ armR: 160 }, 0.3, 'antic'); E.sfx('windup'); E.wait(0.35); tusk.tw({ armR: 62 }, 0.12, 'snap'); E.sfx('swish');
    const bob = E.prop('hook', HX, GY + 30, { size: 1.2 }); const line = E.rope([rod, 'tip'], [bob, 'top'], { color: '#ffffff', w: 3, slack: 40 }); E.sfx('splash', { gain: 0.4, dt: 0.2 }); E.fx('splash', [HX, GY + 20], { s: 0.7 });
    E.wait(0.6); tusk.face('sleepy'); tusk.voice('hum', { dur: 1.5 }); tusk.fx('notes', { anchor: 'head', dur: 1.5 }); E.wait(1.6);
    rod.tw({ bend: 1 }, 0.08, 'snap'); rod.osc('bend', 0.2, 9, 1.2); E.sfx('twang'); E.music(null); tusk.face('oh', 0.1, 'big'); E.fx('bubbles', [HX, GY + 20], { n: 6 }); E.wait(0.8);
    tusk.face('determined'); tusk.osc('rot', 4, 5, 1.0); tusk.voice('grumble', { dur: 1 }); E.sfx('stretch'); E.cam.to({ x: 1150, y: 540, zoom: 1.0 }, 0.8); E.wait(1.0);
    // up it comes: the magnet, every tin... and Flip, frozen stiff
    line.t1 = E.t; bob.hide(); rod.tw({ bend: 0 }, 0.3, 'elastic');
    const FL = HX + 400, f2 = E.add('flip', HX, GY + 40); f2.face('scared', 0); f2.arms([12, 90], 0);
    const mag2 = E.prop('mag', 0, 0, { size: MS, dial: 1.25, on: 0.6, heat: 0 }); mag2.attach(f2, 'handR', { dy: 70 }); mag2.layer(3);
    const tins = slots.map((s, i) => { const cn = E.prop('can', 0, 0, { open: i === 4 ? 1 : 0 }); stick(mag2, cn, s[0], s[1], i === 4 ? 1.1 : CS); return cn; });
    tins.push(...[0, 1].map((i) => { const cn = E.prop('can', 0, 0); stick(mag2, cn, 230, 52 - i * 92, CS); return cn; }));
    E.fx('splash', [HX, GY + 20], { s: 2.4 }); E.sfx('splash'); E.sfx('whistleUp');
    f2.arcTo(FL - 120, GY, 380, 0.8, { spin: 360, sfx: 'thud' }); E.at(0.4, () => { f2.freeze(); }); E.wait(0.85);
    E.cam.to({ x: FL, y: 600, zoom: 1.5 }, 0.4); E.music('stroll'); E.wait(1.0);
    f2.osc('lx', 0.6, 2, 0.8); E.wait(0.6);
    // knock knock
    rod.detach(); rod.layer(-5); rod.tw({ rot: 95, y: GY + 20 }, 0.35, 'in'); E.sfx('thud', { gain: 0.3, dt: 0.35 }); tusk.arms('down', 0.2);
    tusk.detach(); tusk.walkTo(FL + 320, 0.8); E.wait(0.85); tusk.turn('left'); tusk.face('neutral');
    for (let i = 0; i < 2; i++) E.at(i * 0.35, () => { tusk.tw({ armR: 75 }, 0.08, 'snap'); E.at(0.12, () => tusk.tw({ armR: 30 }, 0.12)); E.sfx('ting', { pitch: 0.7, dt: 0.08 }); });
    E.wait(0.8); f2.thaw(); E.wait(0.4); f2.shiver(0.9); f2.voice('brr'); E.wait(1.0); f2.face('grin', 0.2); E.wait(0.4);
    // pop pop pop
    tins.forEach((cn, i) => E.at(i * 0.3, () => { cn.detach(); cn.set({ spin: 0 }); cn.layer(0); if (i === 4) { cn.set({ size: 1.1 }); cn.arcTo(FL + 120, GY - 180, 120, 0.3, { land: false }); E.at(0.3, () => { cn.attach(tusk, 'handL', { dy: 40, scale: false }); cn.layer(4); tusk.arms([-22, 30], 0.1); }); } else { const k = i > 4 ? i - 1 : i; cn.arcTo(1720 + (k % 3) * 92, GY - Math.floor(k / 3) * 92, 220, 0.45, { sfx: 'ting', spin: 360 }); } E.sfx('pop', { pitch: 1 + i * 0.07 }); f2.look(1, -0.5 + (i % 2)); tusk.tw({ armR: i % 2 ? 80 : 50 }, 0.1); }));
    E.wait(tins.length * 0.3 + 0.5);
    tusk.face('smug'); f2.face('grin'); f2.fx('sweat', { anchor: 'head' }); f2.wave(0.7); E.cam.to({ x: FL + 80, y: 560, zoom: 1.6 }, 0.3); E.wait(0.9);
    tusk.tw({ armR: 100 }, 0.25, 'antic'); E.wait(0.3); tusk.tw({ armR: 40 }, 0.06, 'snap'); E.sfx('snap'); E.sfx('bonk', { gain: 0.5 }); // flick!
    f2.face('shock', 0.05); f2.voice('wah'); f2.launch(-2000, { y: 200, dur: 0.6, poof: false }); E.cam.wide(0.4); E.wait(1.1);
    E.mark('button');
    // the button
    tusk.face('happy'); tusk.walkTo(TX, 0.6); E.wait(0.65); tusk.turn('left'); tusk.jumpTo(TX, GY, 70, 0.3); E.wait(0.44); tusk.attach(pail, 'seat', { scale: false }); E.sfx('thump');
    const last = tins[4]; E.cam.to({ x: 1450, y: 520, zoom: 1.5 }, 0.4); E.wait(0.5);
    tusk.tw({ armL: -60 }, 0.3); tusk.face('happy', 0.1, 'big', { mo: 1.2 }); E.wait(0.4);
    const waves = E.custom((c, t) => { for (let i = 0; i < 4; i++) { const q = (t * 1.6 + i / 4) % 1; c.globalAlpha = (1 - q) * 0.9; c.beginPath(); c.arc(-400, 640, 300 + q * 1700, -0.45, 0.45); K.paint(c, null, K.INK, 14); K.paint(c, null, '#ffd23f', 8); } c.globalAlpha = 1; }, { z: 3000 });
    E.sfx('ray', { gain: 0.5 }); last.jitter(4, 0.7, 30); E.sfx('chatter', { dur: 0.7, gain: 0.4 }); tusk.face('oh', 0.1, 'io', { mo: 0.4 }); E.wait(0.8);
    last.detach(); zoomTo(last, -500, 600, 0.3); tusk.tw({ lean: 0.4 }, 0.1, 'snap'); tusk.face('shock'); tusk.arms('down', 0.2); E.wait(0.3); tusk.tw({ lean: 0 }, 0.3, 'back');
    tusk.face('deadpan', 0.2); E.wait(0.4); tremble(pail, 0.7, 6); tusk.look(0, 1); tusk.face('oh'); E.wait(0.8);
    tusk.detach(); zoomTo(pail, -500, GY, 0.3, { sfx: 'whoosh' }); tusk.fallTo(GY, 0.18, { shake: 20 }); tusk.face('ouch', 0.05); E.wait(0.5);
    E.cam.to({ x: 1300, y: 560, zoom: 1.1 }, 0.4);
    const pile = tins.filter((cn, i) => i !== 4);
    pile.forEach((cn, i) => E.at(i * 0.14, () => { cn.jitter(3, 0.2, 30); E.at(0.18, () => zoomTo(cn, -500, cn.pos()[1] - 300, 0.4, { sfx: 'zip', lines: false, gain: 0.5 })); }));
    tusk.face('shock'); E.at(0.3, () => tusk.look(-1, -0.3)); E.wait(1.3);
    waves.t1 = E.t; E.music(null); E.wait(0.4);
    for (let i = 0; i < 6; i++) E.sfx(i === 1 ? 'clang' : 'bonk', { dt: i * 0.16, gain: 0.35, pitch: 1.2 + i * 0.08, at: -600 }); E.sfx('voice:flip:ow', { dt: 0.4, gain: 0.6, at: -600 }); E.sfx('tweet', { dt: 1.1, gain: 0.3, at: -600 });
    E.wait(1.5);
    tusk.face('deadpan', 0.1); tusk.tw({ turn: 0 }, 0.1); E.cam.on(tusk, 1.9, 0.3); E.wait(1.2);
    tusk.voice('sigh'); tusk.face('smile', 0.3); E.wait(0.7);
    E.end(tusk);
  },
};
