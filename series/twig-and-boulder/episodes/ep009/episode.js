// Twig & Boulder, episode 9: The Windy Day
module.exports = {
  title: 'The Windy Day',
  description: 'It is a very, very windy day on the riverbank, and tiny Twig the chameleon only wants to get home with his snack. The wind has other ideas! He tries his sticky tongue, a heavy rock, a tummy full of water, a coconut hat and a giant leaf kite... while big Boulder the capybara just enjoys the breeze.',
  tags: 'twig and boulder, funny cartoon, cartoon for kids, no dialogue cartoon, chameleon cartoon, capybara, windy day, wind, kite, slapstick, funny animation, kids cartoon, silent cartoon, tiny wiggle tv',
  thumb: { t: 61.9, text: 'WINDY|DAY!', pos: 'left' },
  build(E, T) {
    const GY = T.GY, K = T.K, { skin, tongue, stack, clamp, hash } = T, TAU = Math.PI * 2;
    const BX = 1250, HX = 360, START = 940; // Boulder, Twig's house, the spot the wind keeps bringing Twig back to
    const toCam = (who, s) => { who.tw({ turn: 0, lx: 0, ly: 0 }, 0.1); E.wait(s); who.tw({ turn: 0.55 }, 0.1); }; // a look straight at the audience

    // ---------- the wind: one number over time (0 calm .. 1 gale), blowing from left to right ----------
    const WK = []; let main = null, tag = null, bould = null, tagT = 1e9;
    const Wt = (t) => { let v = 0; for (const k of WK) { if (t < k[0]) break; v = t >= k[1] ? k[3] : k[2] + (k[3] - k[2]) * ((t - k[0]) / (k[1] - k[0])); } return v; };
    const WI = (t) => { let s = 0, pt = 0, pv = 0; for (const k of WK) { if (k[0] >= t) break; s += pv * (k[0] - pt); const e = Math.min(t, k[1]), d = e - k[0], ve = k[1] > k[0] ? k[2] + (k[3] - k[2]) * (d / (k[1] - k[0])) : k[3]; s += ((k[2] + ve) / 2) * d; pt = e; pv = t >= k[1] ? k[3] : ve; } return s + pv * Math.max(0, t - pt); }; // how far the air has travelled
    const wind = (v, dur = 0.4) => { const l = WK[WK.length - 1], v0 = Wt(E.t); if (l && l[1] > E.t) { l[3] = v0; l[1] = E.t; } WK.push([E.t, E.t + dur, v0, v]); };
    const gust = (v, len, rise = 0.3) => { E.sfx('whoosh', { gain: 0.4 + v * 0.5, pitch: 1.1 - v * 0.3 }); E.sfx('wind', { dur: len, gain: 0.5 + v * 0.9 }); wind(v, rise); };
    const calm = (d = 0.5, v = 0.04) => wind(v, d);
    // behind Boulder there is a pocket of perfectly still air
    const shel = (x, y, t) => { if (t >= tagT || !bould) return 1; const bx = bould.v('x', t); return 1 - clamp((x - bx - 90) / 90) * clamp((bx + 560 - x) / 90) * clamp((y - (GY - 450)) / 70); };
    const Wat = (x, y, t) => Wt(t) * shel(x, y, t);
    // crests, tails, ear fur and cheeks stream in the wind (the rigs already trail them when a character moves)
    for (const [name, k, fl] of [['twig', 760, 420], ['boulder', 520, 300], ['tot', 520, 300]]) {
      const r0 = T.RIG[name];
      T.RIG[name] = (P) => { const e = P.e; if (!e || (e.sc !== main && e.sc !== tag)) return r0(P); const w = e.st.att.at(P.t) ? Wt(P.t) : Wat(e.v('x', P.t), e.v('y', P.t) - 120, P.t); return w < 0.01 ? r0(P) : r0({ ...P, vx: P.vx - e.st.flip.at(P.t) * w * (k + fl * Math.sin(P.t * 21 + P.seed * 9)) }); };
    }
    const leafShape = (c, r, col) => { K.blob(c, (q) => { q.beginPath(); q.moveTo(-r, 0); q.quadraticCurveTo(0, -r * 1.1, r, 0); q.quadraticCurveTo(0, r * 1.1, -r, 0); q.closePath(); }, col, { sh: null, lw: 4 }); K.line(c, [[-r * 0.7, 0], [r * 0.7, 0]], K.shade(col, 0.7), 3); };
    const bigLeaf = (c, L, w, col) => { K.blob(c, (q) => { q.beginPath(); q.moveTo(0, 0); q.bezierCurveTo(w, -L * 0.25, w, -L * 0.8, 0, -L); q.bezierCurveTo(-w, -L * 0.8, -w, -L * 0.25, 0, 0); q.closePath(); }, col, { sh: null, lw: 5 }); K.line(c, [[0, -8], [0, -L + 14]], K.shade(col, 0.72), 4); };
    const LCOL = ['#58ad3a', '#ffb52e', '#a4df52', '#f28a3f', '#3f9a3a', '#ffd23f'];
    const windFx = () => { // streak lines with little curls, and leaves that ride the gusts and settle in the lulls
      const draw = (front) => (c, t) => {
        const w = Wt(t), d = WI(t); c.lineCap = 'round';
        if (w > 0.02) for (let i = front ? 0 : 1; i < 30; i += 2) {
          const sp = 1500 + 1300 * hash(i + 3), y = 70 + hash(i + 11) * 830, L = (140 + 300 * hash(i + 5)) * Math.min(1.15, 0.35 + w), x = ((hash(i + 7) * 3600 + d * sp) % 3600) - 760, a = Math.min(1, w * 1.6) * (0.5 + 0.4 * hash(i + 9)) * shel(x + L * 0.6, y, t);
          if (a < 0.02) continue; c.globalAlpha = a; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + L * 0.5, y - 12 + 24 * hash(i), x + L, y);
          if (i % 6 < 2) { const r = 15 + 14 * hash(i + 2); c.bezierCurveTo(x + L + r * 2, y, x + L + r * 2, y - r * 2, x + L + r * 0.6, y - r * 1.9); c.bezierCurveTo(x + L - r * 0.5, y - r * 1.8, x + L - r * 0.3, y - r * 0.5, x + L + r * 0.6, y - r * 0.7); }
          c.strokeStyle = '#ffffff'; c.lineWidth = 7 + 6 * hash(i + 1); c.stroke();
        }
        c.globalAlpha = 1;
        for (let i = front ? 0 : 1; i < 16; i += 2) {
          const lift = clamp(w * 3), sp = 900 + 800 * hash(i + 23), x = ((hash(i + 27) * 3600 + d * sp) % 3600) - 760, gy = front ? GY + 44 + hash(i + 31) * 90 : GY - 34 + hash(i + 31) * 22, ay = 150 + hash(i + 35) * 560 + Math.sin(d * (5 + 4 * hash(i)) + i) * 70, y = gy + (ay - gy) * lift;
          if (lift > 0.3 && shel(x, y, t) < 0.5) continue;
          c.save(); c.translate(x, y); c.rotate(i * 1.3 + d * (7 + 5 * hash(i + 2))); leafShape(c, 17 + 9 * hash(i + 4), LCOL[i % LCOL.length]); c.restore();
        }
      };
      E.custom(draw(false), { z: 300 }); E.custom(draw(true), { z: 5600 });
    };

    // ---------- things made for this episode ----------
    const house = (c, w, t) => { // Twig's home: a hollow stump with a door, a window and a roof of leaves
      K.blob(c, (q) => K.smooth(q, [[-150, 0], [-118, -50], [-108, -214], [0, -232], [108, -214], [118, -50], [150, 0], [70, 8], [0, 2], [-70, 8]]), '#b0764a', { sh: [14, -8], dark: '#8f5a36' });
      for (const [x, y, l] of [[-78, -66, 40], [84, -150, 44], [-52, -196, 22], [92, -36, 24]]) K.line(c, [[x, y], [x + 4, y - l]], '#8f5a36', 5);
      K.blob(c, (q) => { q.beginPath(); q.moveTo(-24, 0); q.lineTo(-24, -84); q.bezierCurveTo(-24, -138, 64, -138, 64, -84); q.lineTo(64, 0); q.closePath(); }, '#6b3f2a', { sh: [6, -6], dark: '#55301f', lw: 5 }); K.ell(c, 46, -58, 7, 7, '#ffd23f', K.INK, 3);
      K.ell(c, -62, -150, 26, 26, '#fff3b0', K.INK, 5); K.line(c, [[-62, -176], [-62, -124]], K.INK, 4); K.line(c, [[-88, -150], [-36, -150]], K.INK, 4);
      K.poly(c, [[110, -132], [170, -152], [114, -106]], '#8f5a36', K.INK, 5); // the stub of a branch (mind your tummy)
      [[-1.25, 172, '#2f9a4f'], [1.25, 172, '#3fb24f'], [-0.45, 150, '#45b955'], [0.5, 150, '#2f9a4f']].forEach(([a, L, col], i) => { c.save(); c.translate(a * 30, -220); c.rotate(a + w * (0.3 + 0.12 * Math.sin(t * 17 + i * 2))); bigLeaf(c, L, 46, col); c.restore(); });
    };
    E.defProp('stump', { w: 300, h: 330, draw(c, P) { house(c, Wt(P.t), P.t); } });
    const homeIcon = (c) => { c.save(); c.translate(0, 64); c.scale(0.36, 0.36); house(c, 0, 0); c.restore(); };
    const reedBend = (P) => clamp(Wat(P.val('x'), GY - 110, P.t) * (0.92 + 0.1 * Math.sin(P.t * 16 + P.seed * 8)) + P.pull, -0.3, 1.45);
    const reedTip = (P) => { const b = reedBend(P); return [Math.sin(b) * 198, -Math.cos(b) * 215]; };
    E.defProp('reed', { w: 70, h: 215, shadow: false, params: { petals: 1, pull: 0 }, anchors: (P) => { const p = reedTip(P); return { top: p, center: p }; }, draw(c, P) { // a flower on a tall stalk: it bends with the wind
      const b = reedBend(P), [tx, ty] = reedTip(P), col = P.opts.color || '#ff7fb5', on = P.petals > 0.5;
      c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(Math.sin(b * 0.25) * 110, -120, tx, ty); K.paint(c, null, K.INK, 14); K.paint(c, null, '#3f9a3a', 7);
      for (const s of [-1, 1]) { c.save(); c.translate(Math.sin(b * 0.25) * 40, -64 - s * 14); c.rotate(s * 1.0 + b * 0.6); bigLeaf(c, 56, 15, '#58ad3a'); c.restore(); }
      c.save(); c.translate(tx, ty); c.rotate(b); if (on) for (let k = 0; k < 6; k++) { const a = (k / 6) * TAU + 0.3; K.ell(c, Math.cos(a) * 26, Math.sin(a) * 26, 19, 13, col, K.INK, 4, a); } K.ell(c, 0, 0, on ? 15 : 11, on ? 15 : 11, '#ffd23f', K.INK, 4); c.restore();
    } });
    E.defProp('tuft', { w: 90, h: 60, shadow: false, draw(c, P) { const w = Wat(P.val('x'), GY - 30, P.t); for (let i = 0; i < 5; i++) { const b = (i - 2) * 0.22 + w * (1 + 0.25 * Math.sin(P.t * 19 + i * 2 + P.seed * 7)), L = 46 + 22 * hash(i + P.seed * 10), bx = (i - 2) * 11; c.beginPath(); c.moveTo(bx, 0); c.quadraticCurveTo(bx + Math.sin(b * 0.4) * L * 0.6, -L * 0.6, bx + Math.sin(b) * L, -Math.cos(b) * L); K.paint(c, null, K.INK, 12); K.paint(c, null, i % 2 ? '#58ad3a' : '#7cc94a', 7); } } });
    E.defProp('leaf', { w: 84, h: 44, shadow: false, stretch: false, anchors: () => ({ top: [0, -30] }), draw(c, P) { c.translate(0, -20); leafShape(c, 40, P.opts.color || '#58ad3a'); } });
    E.defProp('plum', { w: 100, h: 104, anchors: () => ({ top: [0, -96] }), draw(c) {
      K.blob(c, (q) => { q.beginPath(); q.ellipse(0, -48, 48, 46, 0, 0, TAU); }, '#8a4fd0', { sh: [-8, -8], dark: '#6a35a8', lw: 5 }); K.ell(c, -16, -66, 12, 7, 'rgba(255,255,255,.5)', null, 0, -0.6);
      c.beginPath(); c.moveTo(2, -90); c.quadraticCurveTo(4, -106, 14, -110); K.paint(c, null, K.INK, 10); K.paint(c, null, '#7a5236', 5);
      K.blob(c, (q) => { q.beginPath(); q.moveTo(8, -104); q.quadraticCurveTo(34, -128, 54, -104); q.quadraticCurveTo(30, -92, 8, -104); q.closePath(); }, '#58ad3a', { sh: null, lw: 4 });
    } });
    E.defProp('plumhalf', { w: 96, h: 62, shadow: false, draw(c) { K.blob(c, (q) => { q.beginPath(); q.moveTo(-46, -46); q.bezierCurveTo(-46, 16, 46, 16, 46, -46); q.closePath(); }, '#8a4fd0', { sh: [-6, -6], dark: '#6a35a8', lw: 5 }); K.ell(c, 0, -46, 46, 15, '#ffd98a', K.INK, 5); K.ell(c, 0, -46, 15, 6, '#b5653a', K.INK, 3); } });
    E.defProp('sail', { w: 340, h: 324, shadow: false, stretch: false, anchors: () => ({ top: [0, -322] }), draw(c) { // a giant leaf, as good as an umbrella
      c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(-10, -100, 0, -210); K.paint(c, null, K.INK, 15); K.paint(c, null, '#3f8f2f', 8);
      K.blob(c, (q) => { q.beginPath(); q.moveTo(-178, -196); q.bezierCurveTo(-150, -300, -60, -330, 0, -324); q.bezierCurveTo(60, -330, 150, -300, 178, -196); q.quadraticCurveTo(120, -226, 90, -204); q.quadraticCurveTo(40, -232, 0, -204); q.quadraticCurveTo(-40, -232, -90, -204); q.quadraticCurveTo(-120, -226, -178, -196); q.closePath(); }, '#45b955', { sh: [0, 12], dark: '#2f9a4f', lw: 6 });
      for (const k of [-2, -1, 0, 1, 2]) { c.beginPath(); c.moveTo(0, -318); c.quadraticCurveTo(k * 36, -280, k * 68, -216); K.paint(c, null, '#2c8c41', 4); }
    } });
    E.defProp('coco', { w: 250, h: 150, anchors: () => ({ top: [0, -144] }), draw(c) { // half a coconut shell
      K.blob(c, (q) => { q.beginPath(); q.moveTo(-124, -8); q.bezierCurveTo(-124, -198, 124, -198, 124, -8); q.closePath(); }, '#8a5a36', { sh: [12, 10], dark: '#6b4226', lw: 6 });
      for (let i = 0; i < 9; i++) { const x = -96 + i * 24, y = -34 - 86 * hash(i + 2); K.line(c, [[x, y], [x + 6, y - 22]], '#6b4226', 4); }
      K.ell(c, -40, -112, 26, 12, 'rgba(255,255,255,.18)', null, 0, -0.5); K.rr(c, -130, -20, 260, 20, 10, '#fff3dc', K.INK, 5);
    } });

    // =============== COLD OPEN: a calm day, a plum for supper, home in sight ===============
    E.scene('bank'); main = E.sc; windFx();
    E.prop('stump', HX, GY - 10);
    const reeds = [[548, '#ff7fb5'], [800, '#c9a4ff'], [1690, '#ffffff'], [1990, '#ff9a2e'], [2290, '#ff7fb5']].map(([x, color], i) => E.prop('reed', x, GY - 24 - (i % 2) * 10, { color }));
    [[150, 66], [470, 58], [700, -36], [905, 74], [1120, 52], [1395, 84], [1560, -38], [1800, 56], [1905, -36], [2130, 72], [2360, 44]].forEach(([x, dy]) => E.prop('tuft', x, GY + dy));
    const rock = E.prop('rock', 628, GY + 8, { size: 0.72 }), puddle = E.prop('puddle', 1010, GY + 56, { color: '#59c8ec', size: 0.8 });
    const boulder = E.add('boulder', BX, undefined, { dir: -1, face: 'zen' }), st = stack(boulder); bould = boulder;
    const tot = E.add('tot', 0, 0, { dir: -1, face: 'asleep' }); tot.attach(boulder, 'top', { scale: false, flip: false }); tot.layer(3);
    const twig = E.add('twig', 2300, GY, { dir: -1, face: 'happy' }), tg = tongue(twig), plum = E.prop('plum', 0, 0), flo = E.prop('flower', 0, 0, { color: '#c9a4ff', hide: true });
    twig.layer(60); plum.attach(twig, 'top', { dy: 16, scale: false }); plum.layer(3); twig.arms('carry', 0);
    const fix = (x, y = GY) => { twig.detach(); twig.show(); twig.layer(60); twig.set({ x, y, spin: 0, rot: 0, lean: 0, sx: 1, sy: 1, gait: 0 }); return twig; };
    const whisk = (dur = 0.6, o = {}) => { twig.detach(); twig.layer(1500); twig.face('scared', 0.05); twig.arms('up', 0.08); twig.voice(o.voice || 'wah'); E.sfx('whoosh'); twig.tw({ x: o.x || 2600, y: o.y === undefined ? GY - 430 : o.y, gait: 0 }, dur, 'in'); twig.tw({ spin: twig.v('spin') + 720 }, dur, 'lin'); }; // the wind takes him
    const trudge = (x, dur, cyc) => { twig.tw({ gait: 1 }, 0.1); twig.tw({ walk: twig.v('walk') + cyc, x }, dur, 'lin'); for (let i = 0; i < dur / 0.32; i++) E.sfx('pat', { dt: i * 0.32, at: twig, gain: 0.35 }); };
    const totOff = (dur = 2.2) => { tot.detach(); tot.layer(1400); tot.turn('left'); tot.set({ gait: 1 }); tot.face('determined'); tot.tw({ x: 2260, y: 240 }, dur, 'in'); tot.osc('y', 20, 2.4, dur); E.sfx('tweet', { gain: 0.5, pitch: 1.2 }); }; // flapping forwards, flying backwards
    const perch = (on, dur = 1.1) => { tot.set({ gait: 1 }); tot.face('happy'); const a = on.anchor('top', E.t + dur); tot.arcTo(a[0], a[1], 50, dur, { land: false }); E.at(dur, () => { tot.set({ gait: 0 }); tot.attach(on, 'top', { scale: false, flip: false }); tot.layer(3); tot.squash(0.2, 0.3); E.sfx('pop', { pitch: 1.5, gain: 0.5 }); }); };
    const pat = () => { boulder.osc('armR', 7, 3.4, 0.6); E.sfx('pat', { at: boulder }); E.at(0.3, () => E.sfx('pat', { at: boulder })); };

    E.music('stroll'); E.cam.cut({ x: 1620, y: 610, zoom: 1.4 }); E.cam.to({ x: 1040, y: 580, zoom: 1.15 }, 3.6);
    twig.walkTo(900, 4.4, { ease: 'lin' }); twig.voice('hum', { dt: 0.4 }); plum.osc('rot', 4, 1.4, 4.4);
    E.wait(2.0); boulder.face('chill', 0.3, 'io'); boulder.look(twig); boulder.sfx('blink'); E.wait(1.2); boulder.face('zen', 0.5, 'io'); E.wait(1.2);
    E.cam.to({ x: 640, y: 620, zoom: 1.4 }, 0.6); twig.face('love', 0.2); twig.emote('heart', 1.0); twig.hop(2, 36, 0.24); E.wait(1.2); // home, and a plum for supper
    E.mark('gust'); E.music(null); wind(0.16, 0.3); E.sfx('wind', { dur: 1.3, gain: 0.5 }); twig.face('oh'); twig.look(0.4, -0.8); E.wait(0.9); wind(0, 0.3); E.wait(0.5); twig.face('happy'); twig.look(1, 0); E.wait(0.4); // a breath of air...
    E.cam.wide(0.3); gust(1, 5.5, 0.15); E.cam.shake(12, 0.5);
    plum.detach(); plum.layer(1500); plum.tw({ x: 2600, y: 120 }, 0.9, 'in'); plum.tw({ spin: 900 }, 0.9, 'lin'); E.sfx('pop'); E.sfx('whistleUp', { gain: 0.4 }); // the snack goes first
    twig.tw({ lean: -0.4, x: 950 }, 0.3, 'out'); twig.face('shock', 0.06, 'big'); E.sfx('skid', { gain: 0.5 });
    { const p = reeds[1].anchor('top'); reeds[1].set({ petals: 0 }); flo.show(); flo.layer(1500); flo.set({ x: p[0], y: p[1] + 16 }); flo.tw({ x: 2600, y: 260 }, 1.0, 'in'); flo.tw({ spin: 700 }, 1.0, 'lin'); }
    tot.face('shock', 0.1); totOff(3.6);
    E.wait(0.7); twig.look(0, -1); twig.face('oh'); E.wait(0.5); // his hands are empty
    twig.turn('right'); twig.set({ lean: 0.4 }); twig.arms('reach'); twig.face('scared', 0.1); twig.voice('no'); twig.tw({ gait: 1 }, 0.1); twig.tw({ walk: twig.v('walk') + 4, x: 1010 }, 0.8, 'in'); E.sfx('scramble'); E.wait(0.8);
    whisk(0.55); E.wait(0.5);
    E.cam.cut({ x: BX + 60, y: 430, zoom: 1.6 }); boulder.face('happy', 0.4, 'io'); boulder.voice('ooh', { gain: 0.6 }); E.wait(1.1); boulder.face('zen', 0.5, 'io'); boulder.voice('sigh', { gain: 0.5 }); E.wait(1.2); // what a lovely breeze
    E.title();

    // =============== ACT 1: just walk home ===============
    E.mark('act1'); E.cam.wide(); calm(0.5); E.music('sad', { vol: 0.7 }); E.wait(0.6);
    fix(2150); twig.turn('left'); twig.arms('down'); twig.face('dizzy'); twig.walkTo(START, 2.6); perch(boulder, 1.4);
    E.wait(2.7); twig.shakeHead(2); E.wait(0.8); twig.face('sad'); twig.look(1, 0); twig.think(homeIcon, 1.6, { side: -1 }); boulder.face('chill', 0.3, 'io'); boulder.look(twig); boulder.sfx('blink'); E.wait(1.8);
    twig.face('determined'); E.music('heroic'); twig.hop(1, 44, 0.26); boulder.face('zen', 0.5, 'io'); E.wait(0.5);
    gust(0.4, 2.4); twig.tw({ lean: 0.22 }, 0.4); trudge(880, 2.0, 2.4); E.wait(2.0);
    gust(0.7, 2.8); twig.tw({ lean: 0.5 }, 0.4); twig.face('strain'); twig.arms([30, 115]); trudge(850, 2.4, 5); twig.fx('sweat', { anchor: 'head' }); E.cam.to({ x: 900, y: 600, zoom: 1.2 }, 1.0); E.wait(2.4);
    gust(1, 7.5, 0.5); E.music(null); twig.tw({ lean: 0, rot: -64, y: GY - 170 }, 0.6, 'io'); twig.arms('up', 0.3); trudge(900, 2.4, 11); E.sfx('scramble', { dt: 0.2 }); E.sfx('scramble', { dt: 1.3 }); tot.set({ gait: 1 }); tot.face('strain'); E.mark('swim'); // flat out, feet in the air
    E.wait(1.2); boulder.face('chill', 0.3, 'io'); boulder.look(twig); boulder.sfx('blink'); E.wait(1.2);
    trudge(985, 2.6, 12); E.sfx('scramble', { dt: 0.5 }); E.sfx('scramble', { dt: 1.6 }); E.wait(0.9); twig.face('oh'); twig.look(0, 1); E.wait(0.6); // ...the ground is going the wrong way
    twig.face('deadpan'); twig.tw({ turn: 0, lx: 0, ly: 0 }, 0.1); E.wait(1.1); twig.tw({ turn: 0.55 }, 0.1);
    trudge(1040, 1.1, 5); twig.look(-1, 0); twig.tw({ armR: 100 }, 0.15); twig.osc('armR', 22, 5, 0.9); boulder.wave(0.9); E.wait(1.1); // a little wave on the way past
    tot.face('shock'); totOff(1.0); whisk(0.5); E.wait(1.2);
    calm(0.7); E.music('zen'); E.cam.to({ x: BX - 40, y: 450, zoom: 1.55 }, 0.8);
    const leafA = E.prop('leaf', 620, 170, { color: '#ffb52e' }); leafA.layer(1400); { const n = boulder.anchor('mouth'); leafA.tw({ x: n[0] - 20, y: n[1] - 92 }, 1.4, 'out'); leafA.osc('rot', 30, 1.2, 1.4, { decay: 1 }); }
    E.wait(1.4); E.sfx('pat', { gain: 0.5 }); boulder.face('chill', 0.2); boulder.tw({ lx: 0.5, ly: 0.6 }, 0.15); boulder.sfx('blink'); E.wait(0.9); // a leaf lands on his nose
    boulder.voice('hmm', { gain: 0.6 }); boulder.tw({ armR: 118 }, 0.4, 'io'); E.wait(0.5); st.add(leafA, { dur: 0.6, h: 120, spin: 360 }); boulder.arms('down', 0.4, 'io'); E.wait(0.8); boulder.face('zen', 0.5, 'io'); perch(leafA, 1.0); E.wait(1.3);

    // =============== ACT 2: the tongue is an anchor ===============
    E.mark('act2'); E.cam.wide(0.6); E.music(null); fix(START); twig.turn('left'); twig.arms('down'); twig.dropIn(START); E.wait(0.9); twig.face('dizzy'); twig.fx('stars', { anchor: 'head', dur: 1.0 }); boulder.face('chill', 0.2); boulder.look(twig); E.wait(1.1);
    twig.face('angry'); twig.look(0.5, -1); twig.arms([12, 150]); twig.osc('armR', 18, 6, 0.8); twig.voice('grumble', { dur: 0.8 }); E.wait(1.0); twig.arms('down'); boulder.face('zen', 0.5, 'io'); // you, wind!
    twig.face('think'); twig.look(1, 0.4); E.wait(0.6); twig.emote('idea'); twig.face('scheme'); E.wait(1.1);
    E.music('scheme'); E.cam.to({ x: 800, y: 640, zoom: 1.35 }, 0.5); twig.face('aim'); twig.set({ split: 1 }); twig.look(0.9, 0.3); E.wait(0.55); twig.tw({ split: 0 }, 0.1, 'big'); twig.sfx('blink'); E.wait(0.3);
    twig.tw({ lean: -0.3 }, 0.5, 'out'); E.sfx('windup', { gain: 0.6 }); E.wait(0.55);
    twig.tw({ lean: 0.2 }, 0.08, 'snap'); twig.face('happy', 0.05, 'lin', { mo: 0.8 }); tg.shoot(rock, 0.12, { dy: -8 }); E.sfx('zip'); E.wait(0.12); tg.stick(rock, { dy: -8 }); E.sfx('splat', { pitch: 1.5 }); rock.squash(0.08, 0.3); twig.tw({ lean: 0 }, 0.3, 'elastic'); E.wait(0.7); // stuck fast to the rock
    twig.face('smug', 0.1, 'lin', { mo: 0.5 }); E.wait(0.6);
    E.music(null); gust(1, 3.6, 0.25); E.cam.to({ x: 900, y: 540, zoom: 1.2 }, 0.4); totOff(2.6);
    twig.face('scared', 0.05, 'lin', { mo: 0.7 }); twig.arms('out', 0.1); twig.layer(1500); twig.tw({ x: 950, y: GY - 205, spin: -40 }, 0.35, 'out'); E.wait(0.35);
    twig.osc('spin', 11, 4.5, 3.0); twig.osc('y', 16, 2.2, 3.0); E.sfx('stretch'); E.wait(0.9); twig.face('oh', 0.1, 'lin', { mo: 0.6 }); twig.look(1, 0.4); E.wait(0.6); twig.face('grin', 0.15, 'lin', { mo: 0.7 }); E.mark('flag'); // he flaps like a flag... but it holds!
    boulder.face('chill', 0.2); boulder.look(twig); boulder.sfx('blink'); E.wait(1.5);
    wind(0, 0.12); twig.face('oh', 0.08, 'lin', { mo: 0.6 }); twig.tw({ spin: -8 }, 0.3, 'out'); E.wait(0.5); twig.face('gulp', 0.08, 'lin', { mo: 0.5 }); twig.tw({ turn: 0, lx: 0, ly: 0 }, 0.1); E.wait(0.7); twig.tw({ turn: 0.55 }, 0.05); // the wind stops. The tongue is a rubber band
    twig.tw({ x: 880, y: GY, spin: 0, rot: -90 }, 0.14, 'in'); E.sfx('snap'); E.wait(0.14); tg.off(); twig.layer(60); twig.bonk(); rock.shake(6, 0.3); boulder.face('zen', 0.5, 'io'); E.wait(1.5);
    twig.getUp(); twig.face('dizzy'); twig.arms('down'); E.wait(0.6); twig.shakeHead(2); E.wait(0.7); twig.look(1, 0); twig.face('star', 0.1, 'big'); twig.sfx('sparkle'); E.wait(0.7); // home is RIGHT THERE
    E.music('chase'); twig.tw({ gait: 1, lean: 0.3 }, 0.1); twig.tw({ walk: twig.v('walk') + 3 }, 0.4, 'lin'); E.sfx('scramble'); E.wait(0.4);
    gust(1, 4.0, 0.12); E.music(null); twig.face('shock', 0.05); twig.tw({ gait: 0, lean: 0 }, 0.1); twig.rollTo(START + 20, 1.2, 'in'); E.sfx('roll', { dur: 1.2, gain: 0.5 }); twig.voice('wah'); E.cam.wide(0.8); // ...and he rolls all the way back
    E.wait(1.2); twig.set({ spin: 0 }); E.sfx('boing', { gain: 0.6 }); boulder.squash(0.06, 0.4); twig.squash(0.3, 0.5); twig.face('dizzy');
    E.wait(0.6); boulder.face('chill', 0.2); boulder.look(twig); boulder.sfx('blink'); E.wait(0.6); boulder.arms([12, 72], 0.35, 'io'); E.wait(0.4); pat(); twig.face('deadpan'); E.wait(1.0); boulder.arms('down', 0.3, 'io'); boulder.face('zen', 0.5, 'io'); calm(0.8); E.wait(0.5); // there, there
    // the flower by his door looks strong
    twig.face('think'); twig.look(1, -0.1); E.wait(0.6); twig.emote('!', 0.7); twig.face('aim'); E.wait(0.8); E.cam.to({ x: 800, y: 600, zoom: 1.3 }, 0.5);
    tg.shoot(reeds[0], 0.12, { anchor: 'top' }); E.sfx('zip'); E.wait(0.12); tg.stick(reeds[0], { anchor: 'top', dy: -17 }); E.sfx('splat', { pitch: 1.6 }); twig.face('grin', 0.1, 'lin', { mo: 0.6 }); E.wait(0.7);
    gust(1, 9, 0.2); twig.layer(1500); twig.tw({ x: 965, y: GY - 215, spin: -48 }, 0.35, 'out'); twig.arms('out', 0.1); twig.osc('spin', 10, 4.5, 2.1); twig.osc('y', 14, 2.2, 2.1); reeds[0].tw({ pull: 0.3 }, 1.8, 'in'); E.sfx('creak'); E.sfx('stretch', { dt: 0.8 });
    twig.face('scared', 0.1, 'lin', { mo: 0.6 }); E.wait(1.2); twig.face('gulp', 0.1, 'lin', { mo: 0.5 }); twig.look(1, 0.3); E.wait(0.7);
    { const p = reeds[0].anchor('top'); reeds[0].set({ petals: 0 }); reeds[0].tw({ pull: 0 }, 0.5, 'elastic'); E.fx('debris', p, { col: ['#ff7fb5', '#ffd0e4'], n: 10 }); E.sfx('pop'); E.sfx('twang'); } // every petal comes off
    tg.retract(0.1); twig.voice('wah'); E.sfx('whoosh'); twig.tw({ x: 1160, y: -360 }, 0.45, 'in'); twig.tw({ spin: 680 }, 0.45, 'lin'); skin(twig, 'leaf', 0.4); E.wait(0.8);
    // Boulder is collecting pretty leaves today
    E.mark('catch'); E.cam.cut({ x: BX - 110, y: 430, zoom: 1.4 }); E.music('zen');
    const grab = (p, dy = 0) => { boulder.tw({ armR: 132 }, 0.3, 'io'); const h = boulder.anchor('handR', E.t + 0.5); p.show(); p.layer(1500); p.set({ x: h[0] - 560, y: h[1] - 130 + dy }); p.tw({ x: h[0], y: h[1] + dy }, 0.5, 'lin'); p.tw({ spin: p.v('spin') + 540 }, 0.5, 'lin'); E.wait(0.5); p.set({ spin: 0 }); p.attach(boulder, 'handR', { dy, scale: false, rot: false }); p.layer(3); E.sfx('pop'); boulder.squash(0.04, 0.3); };
    const sniff = () => { boulder.tw({ armR: 112 }, 0.3, 'io'); boulder.tw({ lx: 0.6, ly: 0.2 }, 0.2); E.wait(0.4); E.sfx('inflate', { gain: 0.3 }); boulder.squash(-0.04, 0.5); E.wait(0.6); };
    const leafB = E.prop('leaf', 0, 0, { color: '#58ad3a', hide: true }); boulder.face('chill', 0.2);
    grab(leafB); E.wait(0.2); sniff(); boulder.face('happy', 0.3, 'io'); boulder.voice('ooh', { gain: 0.6 }); E.wait(0.7); st.add(leafB, { dur: 0.5, h: 90 }); E.wait(0.7); // a keeper
    twig.set({ spin: 0, rot: 0 }); twig.face('dizzy', 0); twig.arms('down', 0); twig.turn('left'); grab(twig, 150); boulder.face('chill', 0.2); E.wait(0.2); sniff(); // and a big one!
    twig.face('oh', 0.1, 'big'); twig.sfx('pop'); skin(twig, 'green', 0.2); E.wait(0.4); boulder.face('deadpan', 0.2); E.sfx('tick'); E.wait(0.7); toCam(boulder, 1.0); calm(0.6, 0.12);
    twig.detach(); twig.layer(1300); { const a = st.top().anchor('top', E.t + 0.5); twig.arcTo(a[0], a[1], 110, 0.5, { land: false }); } E.cam.to({ x: BX + 60, y: 350, zoom: 1.25 }, 0.6); // oh well. On the pile he goes
    E.wait(0.5); twig.attach(st.top(), 'top', { scale: false, flip: false }); twig.layer(3); twig.turn('left'); twig.squash(0.25, 0.4); E.sfx('pop'); boulder.arms('down', 0.4, 'io'); boulder.face('zen', 0.5, 'io'); twig.face('deadpan'); E.wait(0.9); toCam(twig, 0.9);
    // up here there is nothing to hide behind
    twig.face('angry'); twig.arms([12, 150]); twig.osc('armR', 18, 6, 0.6); twig.voice('grumble', { dur: 0.6 }); E.wait(0.7);
    gust(1, 7, 0.15); E.cam.to({ x: BX + 150, y: 330, zoom: 1.12 }, 0.4); twig.detach(); twig.layer(1500); twig.face('scared', 0.05, 'lin', { mo: 0.7 }); twig.arms('out', 0.08); twig.voice('wah'); twig.tw({ x: BX + 420, y: GY - 520, spin: -40 }, 0.45, 'out');
    E.wait(0.12); tg.shoot(boulder, 0.1, { anchor: 'mouth', dy: -84, dx: -6 }); E.sfx('zip'); E.wait(0.1); tg.stick(boulder, { anchor: 'mouth', dy: -84, dx: -6 }); E.sfx('squeak', { pitch: 1.3 }); boulder.squash(0.05, 0.3); boulder.face('chill', 0.1); boulder.tw({ lx: 0.4, ly: 0.7 }, 0.1); E.wait(0.3); // the nearest thing: Boulder's nose
    twig.osc('spin', 12, 4.5, 2.6); twig.osc('y', 18, 2.2, 2.6); E.mark('nose'); E.wait(1.0); boulder.sfx('blink'); boulder.face('deadpan', 0.2); E.wait(0.6); toCam(boulder, 1.0);
    boulder.voice('hmm', { gain: 0.6 }); boulder.tw({ armR: 128 }, 0.3, 'io'); E.wait(0.4); boulder.osc('armR', 16, 4, 1.3); E.sfx('rewind', { dur: 1.3, gain: 0.6 }); twig.arcTo(BX - 215, GY - 180, 190, 1.3, { land: false }); twig.tw({ spin: 0 }, 1.3, 'io'); E.cam.to({ x: BX - 60, y: 440, zoom: 1.3 }, 1.3); // he reels him in like a kite
    E.wait(1.3); tg.off(); twig.attach(boulder, 'handR', { dy: 150, scale: false, rot: false }); twig.layer(3); twig.face('dizzy'); twig.arms('down'); E.sfx('pop'); calm(0.8); E.wait(0.7);
    boulder.face('chill', 0.2); boulder.tw({ armR: 64 }, 0.5, 'io'); E.wait(0.5); twig.detach(); twig.turn('left'); twig.layer(60); twig.tw({ x: START, y: GY }, 0.2, 'in'); E.wait(0.2); twig.squash(0.2, 0.4); E.sfx('pat'); boulder.arms([12, 72], 0.3, 'io'); E.wait(0.4); pat(); E.cam.wide(0.8); E.wait(0.8); boulder.arms('down', 0.3, 'io'); boulder.face('zen', 0.5, 'io'); // and puts him back where he started
    twig.face('deadpan'); toCam(twig, 1.0); perch(leafB, 1.0); E.wait(0.6);

    // =============== ACT 3: be heavier ===============
    E.mark('act3'); E.music('scheme'); twig.face('think'); twig.look(1, 0.5); twig.think('rock', 1.3, { side: -1 }); E.wait(1.5); twig.face('scheme'); twig.exit('right', 'run'); E.wait(2.0); // rocks never blow away
    const rock2 = E.prop('rock', 0, 0, { size: 1.15 }); rock2.attach(twig, 'top', { dy: 14, scale: false }); rock2.layer(3);
    fix(2150); twig.turn('left'); twig.arms('carry', 0); twig.face('strain'); twig.walkTo(START, 3.4); twig.voice('grumble', { dur: 0.9, dt: 0.8 }); twig.fx('sweat', { anchor: 'head' }); rock2.osc('rot', 3, 1.2, 3.4);
    E.wait(1.6); boulder.face('chill', 0.3, 'io'); boulder.look(twig); boulder.sfx('blink'); E.wait(2.0); twig.face('determined'); boulder.face('zen', 0.5, 'io');
    E.music(null); gust(1, 7.5, 0.25); totOff(2.4); twig.tw({ lean: -0.1 }, 0.15); E.at(0.2, () => twig.tw({ lean: 0 }, 0.4, 'elastic')); E.wait(1.1); // the gust comes... and he does not budge
    twig.face('smug'); twig.look(1, -0.4); E.wait(0.5); twig.voice('snicker', { dur: 0.7 }); twig.bounce(5, 7, 0.7); E.wait(0.9);
    twig.face('strain'); twig.tw({ gait: 1 }, 0.1); twig.tw({ walk: twig.v('walk') + 4 }, 1.6, 'lin'); twig.tw({ sy: 0.84, sx: 1.1 }, 1.6, 'in'); E.sfx('creak'); E.sfx('stretch', { dt: 0.6 }); twig.fx('sweat', { anchor: 'head' }); rock2.osc('rot', 5, 3, 1.6); E.wait(1.6); // now walk. Walk!
    twig.tw({ gait: 0 }, 0.1); twig.face('gulp'); E.wait(0.5);
    rock2.detach(); rock2.layer(100); twig.tw({ sy: 1, sx: 1 }, 0.3, 'elastic'); twig.arms('down'); rock2.set({ rot: 0 }); rock2.arcTo(START - 96, GY, 30, 0.26, { sfx: 'thud', dust: false }); E.wait(0.26); E.cam.shake(14, 0.3); twig.face('shock', 0.05); E.wait(0.5); twig.tw({ red: 0.8 }, 0.4); E.wait(0.5); // on his own foot
    twig.face('cry', 0.06); twig.voice('scream', { dur: 0.5, pitch: 1.2 }); twig.tw({ x: START + 40 }, 0.5, 'lin'); twig.hop(3, 70, 0.26); E.wait(0.6); whisk(0.5); twig.tw({ red: 0 }, 0.4); E.wait(1.2); // one hop too many
    E.sfx('roll', { dur: 2.0, gain: 0.5 }); rock2.rollTo(2600, 2.2, 'in'); boulder.face('chill', 0.3, 'io'); boulder.tw({ lx: 0.6, ly: 0.8 }, 0.2); boulder.keys('lx', [[2.0, -1, 'in']]); E.wait(2.3); boulder.sfx('blink'); calm(0.6); E.wait(0.7); boulder.face('zen', 0.5, 'io'); // ...and even the rock goes
    // a tummy full of water
    E.music('scheme'); fix(2150); twig.turn('left'); twig.face('angry'); twig.arms('down'); twig.walkTo(1120, 2.4); perch(leafB, 1.2); E.wait(2.6); twig.look(0.8, 1); twig.face('think'); E.wait(0.6); twig.emote('idea'); E.wait(1.0);
    E.cam.to({ x: 1040, y: 640, zoom: 1.4 }, 0.5); twig.tw({ lean: 0.5 }, 0.3); twig.face('happy', 0.2, 'lin', { mo: 1 }); skin(twig, 'blue', 2.0);
    for (let i = 0; i < 4; i++) { E.sfx('gulp', { pitch: 1 - i * 0.06 }); E.sfx('bubble', { gain: 0.5 }); twig.tw({ sx: 1 + 0.16 * (i + 1), sy: 1 + 0.04 * (i + 1) }, 0.3, 'back'); puddle.tw({ grow: 1 - 0.25 * (i + 1) }, 0.4); E.wait(0.48); } // gulp, gulp, gulp, gulp
    puddle.hide(); twig.tw({ lean: 0 }, 0.3, 'back'); twig.face('gulp'); E.sfx('wobble'); twig.osc('rot', 4, 2, 0.8); E.wait(0.9); boulder.face('chill', 0.3, 'io'); boulder.look(twig);
    E.music(null); gust(1, 9.5, 0.3); totOff(2.4); E.wait(0.8); twig.face('smug'); E.wait(0.6); boulder.face('zen', 0.5, 'io');
    E.mark('slosh'); E.music('heroic'); E.cam.to({ x: 800, y: 600, zoom: 1.2 }, 1.4); twig.walkTo(676, 4.6, { ease: 'lin' }); twig.osc('rot', 5, 1.1, 4.6); for (let i = 0; i < 6; i++) E.sfx(i % 2 ? 'drip' : 'wobble', { dt: 0.3 + i * 0.75, gain: 0.5 }); E.wait(4.7); // slosh, slosh: the wind cannot move him
    twig.arms('reach'); twig.face('joy'); twig.tw({ lean: 0.16 }, 0.3); E.sfx('squeak', { pitch: 0.7 }); E.wait(0.5); E.sfx('squeak', { pitch: 0.9 }); twig.face('oh'); twig.look(0.6, 0.5); E.music(null); E.wait(0.7); // his tummy meets the branch by his door
    E.mark('pfft'); E.sfx('pop'); E.sfx('pfft'); E.sfx('whistleUp', { gain: 0.4, dt: 0.3 }); twig.face('shock', 0.05, 'lin', { mo: 0.8, mw: 0.5 }); twig.arms('out', 0.1); twig.set({ lean: 0 }); twig.layer(1500); E.cam.wide(0.4);
    { const path = [[0.4, 1000, 380], [0.8, 760, 620], [1.2, 1400, 200], [1.6, 1060, 520], [2.1, 2600, 120]]; twig.keys('x', path.map(([t, x]) => [t, x, 'io'])); twig.keys('y', path.map(([t, , y]) => [t, y, 'io'])); twig.tw({ spin: 1440 }, 2.1, 'lin'); twig.tw({ sx: 1, sy: 1 }, 1.9, 'in'); skin(twig, 'green', 1.8); for (let i = 0; i < 13; i++) E.at(i * 0.14, () => E.fx('splash', twig, { anchor: 'mouth', s: 0.6 })); } // he goes down like a balloon
    boulder.face('chill', 0.2); boulder.tw({ lx: 1, ly: -0.5 }, 0.2); boulder.keys('lx', [[0.8, 0.6, 'io'], [1.2, -0.6, 'io'], [1.6, 0, 'io'], [2.1, -1, 'io']]); E.wait(1.4); E.fx('splash', boulder, { anchor: 'face', s: 1 }); E.sfx('splash', { gain: 0.5 }); boulder.squash(0.05, 0.3); E.wait(0.9); boulder.sfx('blink'); boulder.face('yum', 0.3); E.wait(0.8); boulder.face('zen', 0.5, 'io'); calm(0.6);
    // a coconut falls off a palm, and gives him an idea
    E.wait(0.4); fix(START); twig.turn('left'); twig.arms('down'); twig.dropIn(START); E.wait(0.9); twig.face('dizzy'); E.wait(0.5); E.sfx('fall', { gain: 0.5 }); twig.look(0, -1); twig.face('oh'); E.wait(0.5);
    const coco = E.prop('coco', START, -300); coco.layer(1300); coco.tw({ y: GY - 122 }, 0.25, 'in'); E.wait(0.25); twig.tw({ sy: 0.56, sx: 1.12 }, 0.06, 'out'); E.sfx('bonk', { pitch: 0.7 }); E.sfx('thud', { gain: 0.6 }); E.cam.shake(14, 0.3); coco.attach(twig, 'feet', { dy: -122, scale: false }); coco.layer(3); coco.squash(0.15, 0.3); twig.face('ko'); perch(leafB, 1.2);
    E.wait(1.0); twig.face('oh'); twig.look(0, -1); twig.sfx('blink'); E.wait(0.6); twig.look(1, 0); E.sfx('click'); E.sfx('click', { dt: 0.2 }); E.wait(0.5); twig.emote('idea'); twig.face('scheme'); E.wait(1.1);
    gust(1, 8.5, 0.3); totOff(2.4); E.wait(0.9); twig.face('smug'); twig.sfx('blink'); E.wait(0.6); // snug as a turtle
    const scoot = (x1, n, each) => { const x0 = twig.v('x'); for (let i = 0; i < n; i++) E.at(i * each, () => { twig.tw({ x: x0 + ((x1 - x0) * (i + 1)) / n }, each * 0.7, 'out'); twig.imp_({ k: 'hop', amp: 20, dur: each * 0.7 }); E.sfx('pizz', { midi: 60 + [0, 2, 4, 5, 7, 9, 11, 12][i % 8], at: twig }); }); E.wait(n * each); };
    E.mark('turtle'); E.music('sneak'); E.cam.to({ x: 760, y: 640, zoom: 1.3 }, 1.6); scoot(566, 7, 0.4);
    E.music(null); twig.face('joy'); twig.look(1, 0); E.wait(0.6); // the door!
    twig.tw({ sy: 1, sx: 1 }, 0.25, 'back'); coco.attach(twig, 'top', { dy: 64, scale: false }); twig.arms('reach'); twig.tw({ lean: 0.2 }, 0.3); E.sfx('pop'); E.wait(0.6); E.sfx('wobble'); coco.osc('rot', 8, 5, 0.8); twig.face('oh'); twig.look(0, -1); E.wait(0.8); twig.face('gulp'); toCam(twig, 0.7); // he stands up to open it. The wind gets under his hat
    E.mark('hat'); twig.arms('up', 0.08); twig.set({ lean: 0 }); E.sfx('whoosh'); twig.voice('wah'); twig.layer(1500); E.cam.wide(0.5); twig.tw({ x: BX - 150, y: GY - 190 }, 0.55, 'in'); E.wait(0.55);
    coco.detach(); st.add(coco, { dur: 0.6, h: 200, spin: 360 }); twig.tw({ sx: 0.3, sy: 1.2 }, 0.05, 'out'); twig.face('ko', 0.03); twig.arms('out', 0.05); E.sfx('boing', { pitch: 0.7 }); boulder.squash(0.1, 0.5); E.cam.shake(12, 0.3); // splat on Boulder's tummy. The hat carries on up
    E.wait(0.9); boulder.face('chill', 0.2); boulder.tw({ lx: 0, ly: -1 }, 0.2); E.sfx('slideDown', { gain: 0.5 }); twig.tw({ y: GY, x: START }, 0.6, 'in'); E.wait(0.6); twig.layer(60); twig.tw({ sx: 1, sy: 1 }, 0.35, 'elastic'); E.sfx('pop'); twig.face('dizzy'); twig.arms('down'); twig.fx('stars', { anchor: 'head', dur: 1.2 });
    boulder.tw({ armL: 150 }, 0.3, 'io'); E.wait(0.4); boulder.osc('armL', 7, 3.4, 0.6); E.sfx('pat', { at: boulder }); E.sfx('pat', { at: boulder, dt: 0.3 }); boulder.face('happy', 0.3, 'io'); boulder.voice('ooh', { gain: 0.6 }); calm(0.8); E.wait(0.9); boulder.arms('down', 0.3, 'io'); boulder.face('zen', 0.5, 'io'); perch(coco, 1.0); E.wait(1.2); // a hat! Lovely

    // =============== ACT 4: if you cannot beat the wind, ride it ===============
    E.mark('act4'); E.cam.to({ x: 900, y: 640, zoom: 1.4 }, 0.6); twig.rage(1.2); E.wait(1.3); twig.calm(0.3); E.wait(0.2);
    gust(0.5, 1.6, 0.15); const slap = E.prop('leaf', 300, GY - 300, { color: '#a4df52', size: 1.5 }); slap.layer(2000); { const f = twig.anchor('face', E.t + 0.3); slap.tw({ x: f[0], y: f[1] + 36 }, 0.3, 'in'); slap.tw({ spin: 360 }, 0.3, 'lin'); } // the wind answers back
    E.wait(0.3); slap.set({ spin: 0 }); slap.attach(twig, 'face', { dy: 36, scale: false }); slap.layer(5); E.sfx('splat', { pitch: 1.4 }); twig.squash(0.2, 0.3); twig.tw({ lean: -0.25 }, 0.1); E.at(0.1, () => twig.tw({ lean: 0 }, 0.4, 'elastic')); twig.face('deadpan', 0.05); E.wait(1.0); calm(0.4);
    twig.hold(slap, 'R', { arm: 100, scale: false }); slap.osc('rot', 22, 6, 2.2); E.sfx('pop'); E.wait(0.6); twig.look(1, -0.3); twig.face('oh'); E.wait(0.6); twig.face('think'); E.wait(0.5); twig.emote('idea'); twig.face('scheme'); E.wait(1.1); // it tugs at his hand...
    slap.detach(); slap.tw({ x: 2500, y: 300 }, 0.6, 'in'); twig.arms('down'); E.music('polka'); E.cam.wide(0.5); twig.exit('right', 'run'); E.wait(2.0);
    const sail = E.prop('sail', 0, 0); sail.attach(twig, 'top', { dy: 150, scale: false }); sail.layer(-3);
    fix(2150); twig.turn('left'); twig.arms('up', 0); twig.face('grin'); twig.walkTo(START, 2.2); E.wait(1.0); boulder.face('chill', 0.3, 'io'); boulder.look(twig); boulder.sfx('blink'); E.wait(1.4);
    const plan = (c, t) => { K.ell(c, 0, 4, 52, 52, '#59c8ec', K.INK, 5); K.ell(c, -14, -8, 22, 14, '#7cc94a'); K.ell(c, 18, 24, 16, 10, '#7cc94a'); c.save(); c.translate(-30, -40); c.rotate(-0.6); c.scale(0.1, 0.1); house(c, 0, 0); c.restore(); const p = (t * 0.5) % 1, a0 = -1.0, a = a0 + p * 4.9; c.beginPath(); c.arc(0, 4, 74, a0, a); K.paint(c, null, '#ff5d6c', 6); K.ell(c, Math.cos(a) * 74, 4 + Math.sin(a) * 74, 11, 11, '#7bd63f', K.INK, 4); }; // all the way round the world, and home from the other side
    twig.face('scheme'); twig.think(plan, 2.4, { side: -1 }); E.wait(2.6); boulder.face('zen', 0.5, 'io');
    twig.turn('right'); twig.face('determined'); E.music(null); E.sfx('drumroll', { dur: 1.0, gain: 0.5 }); E.wait(1.1);
    E.sfx('tick'); E.wait(0.6); twig.face('oh'); twig.look(-1, -0.4); E.sfx('tick'); E.wait(0.6); twig.face('deadpan'); toCam(twig, 1.0); twig.arms('shrug'); E.wait(0.5); // not a breath. Of course
    E.mark('takeoff'); gust(1.25, 4.5, 0.08); E.cam.shake(16, 0.6); twig.face('shock', 0.05); twig.arms('up', 0.06); twig.layer(1500); twig.tw({ x: 2800, y: GY - 520 }, 0.5, 'in'); twig.voice('wah'); E.sfx('zip'); E.fx('lines', [1400, GY - 300], { dir: 1, len: 900 });
    E.wait(0.4); totOff(1.2); [coco, leafB, leafA].forEach((p, i) => E.at(0.25 + i * 0.28, () => { p.detach(); p.layer(1400); p.tw({ x: 2700, y: 80 + i * 60 }, 0.6, 'in'); p.tw({ spin: 500 }, 0.6, 'lin'); E.sfx('pop', { pitch: 1.3 - i * 0.15 }); })); st.items.length = 0; // the biggest gust of the day: there goes the whole pile
    boulder.face('chill', 0.15); boulder.tw({ lx: 0, ly: -1 }, 0.2); E.wait(1.5); boulder.sfx('blink'); boulder.arms('shrug', 0.4, 'io'); E.wait(0.8); boulder.arms('down', 0.4, 'io'); boulder.face('zen', 0.5, 'io'); E.wait(0.5);
    E.cutaway('sky', { tr: 'whip', back: 'whip' }, () => {
      const tw = E.add('twig', 800, 700, { dir: 1, face: 'joy' }), sl = E.prop('sail', 0, 0), tt = E.add('tot', 0, 0, { dir: 1, face: 'happy' });
      sl.attach(tw, 'top', { dy: 150, scale: false }); sl.layer(-3); tw.arms('up', 0); tt.attach(sl, 'top', { scale: false, flip: false }); tt.layer(3);
      E.cam.cut({ x: 960, y: 540, zoom: 1 }); E.scroll(1500, 0.01); E.music('heroic'); E.sfx('wind', { dur: 5.5, gain: 1 }); tw.osc('y', 28, 0.7, 2.2); tw.osc('rot', 6, 0.5, 2.2); tw.voice('yay'); E.wait(1.4); // it WORKS
      tw.face('smug'); toCam(tw, 0.8); tt.sfx('tweet');
      tw.face('joy'); tw.voice('ooh'); E.sfx('whoosh'); tw.tw({ spin: -360 }, 1.1, 'io'); tw.keys('y', [[0.55, 380, 'out'], [1.1, 700, 'in']]); tw.keys('x', [[0.3, 1040, 'out'], [0.8, 720, 'io'], [1.1, 800, 'in']]); E.wait(1.3); // a loop, just because
      E.scroll(3200, 0.6); E.sfx('whoosh', { pitch: 0.8 }); tw.set({ spin: 0 }); tw.face('scared'); tw.jitter(6, 1.2); tw.tw({ lean: -0.3 }, 0.4); E.fx('lines', [960, 500], { dir: -1, len: 1200, h: 600, dur: 1.2 }); tw.voice('wah'); E.wait(1.2); // ...is it meant to go this fast?
    });
    E.mark('flyby'); E.cam.wide(); E.music(null); wind(1, 0.1); boulder.face('chill', 0.2); boulder.tw({ lx: 1, ly: -0.7 }, 0.2); E.wait(0.5);
    fix(-420, 330); twig.layer(1500); twig.turn('right'); twig.arms('up', 0); twig.face('shock', 0); twig.look(-0.6, 1); tot.detach(); tot.set({ gait: 0 }); tot.face('joy', 0); tot.attach(sail, 'top', { scale: false, flip: false }); tot.layer(3); tot.turn('right');
    twig.tw({ x: 2700 }, 1.5, 'lin'); twig.osc('y', 26, 1.2, 1.5); E.sfx('whoosh', { pitch: 0.8 }); twig.voice('no', { dt: 0.25 }); boulder.keys('lx', [[1.5, -1, 'lin']]); E.wait(1.9); boulder.sfx('blink'); // home! ...and gone again
    E.cutaway('space', { moon: true, tr: 'whip', back: 'whip' }, () => {
      const tw = E.add('twig', 520, 760, { dir: 1, face: 'deadpan' }), sl = E.prop('sail', 0, 0), tt = E.add('tot', 0, 0, { dir: 1, face: 'asleep' });
      sl.attach(tw, 'top', { dy: 150, scale: false }); sl.layer(-3); tw.arms('up', 0); tt.attach(sl, 'top', { scale: false, flip: false }); tt.layer(3); skin(tw, 'blue', 0); tw.set({ frost: 0.6, rot: -14 });
      E.cam.cut({ x: 960, y: 540, zoom: 1 }); E.sfx('ting', { gain: 0.6 }); tw.tw({ x: 1400, y: 560, rot: 12 }, 4.0, 'lin'); E.wait(1.4); toCam(tw, 1.2); tw.sfx('blink'); E.wait(0.6); // a bit too far round
    });
    E.mark('comet'); E.sfx('fall'); boulder.tw({ lx: 1, ly: -1 }, 0.2); E.wait(0.5);
    fix(60, -330); twig.layer(1500); skin(twig, 'blue', 0); twig.set({ frost: 0.7 }); twig.turn('right'); twig.arms('up', 0); twig.face('scared', 0); twig.tw({ x: 1130, y: 150 }, 0.7, 'lin'); boulder.keys('lx', [[0.7, 0, 'lin']]); E.wait(0.7);
    sail.detach(); sail.tw({ x: 2900, y: -160 }, 0.8, 'lin'); E.at(0.8, () => { tot.detach(); tot.hide(); sail.hide(); }); twig.arms('out', 0.1); twig.tw({ x: 1530, y: GY }, 0.42, 'in'); twig.voice('wah'); // he lets go
    E.wait(0.42); E.sfx('crash'); E.cam.shake(24, 0.4); twig.squash(0.5, 0.5); twig.fx('dust', { anchor: 'feet', s: 1.4 }); twig.layer(60); twig.face('ko'); twig.arms('down'); boulder.squash(0.04, 0.3); boulder.face('zen', 0.6, 'io');

    // =============== ACT 5: the pocket of still air behind Boulder ===============
    E.mark('act5'); wind(0.9, 0.3); E.sfx('wind', { dur: 9, gain: 1 }); E.cam.to({ x: 1650, y: 600, zoom: 1.2 }, 0.9); E.wait(0.9);
    twig.shiver(1.0); E.wait(1.1); skin(twig, 'green', 0.5); twig.tw({ frost: 0 }, 0.5); twig.face('dizzy'); E.wait(0.7);
    twig.turn('left'); twig.face('strain'); twig.arms('cover'); twig.tw({ lean: 0.3 }, 0.2); E.wait(1.1); twig.face('sus'); twig.sfx('blink'); E.wait(0.7); // he braces for the next gust... which does not come
    twig.arms('down'); twig.tw({ lean: 0 }, 0.3); twig.turn('right'); twig.face('oh'); twig.look(1, -0.2); E.wait(0.7); twig.look(0.2, -1); E.wait(0.6); twig.emote('?', 0.8); E.wait(0.9); // this flower stands up straight. Up there, the wind howls
    twig.sfx('jump'); twig.arcTo(1640, GY, 330, 0.7); E.at(0.28, () => { twig.face('shock', 0.05); E.sfx('whoosh', { gain: 0.6 }); }); E.wait(1.0); twig.face('think'); E.wait(0.6); // a little jump: whoosh
    E.music('sneak'); twig.face('sus'); twig.sneakTo(1790, 0.9).w(0.2); E.music(null); twig.arms('point'); twig.tw({ lean: 0.2 }, 0.2); E.wait(0.5); E.mark('toe'); // one toe out...
    twig.set({ lean: 0 }); twig.face('shock', 0.04); twig.voice('wah'); E.sfx('zip'); twig.tw({ x: 3000, y: GY - 220 }, 0.28, 'in'); twig.tw({ spin: 300 }, 0.28, 'lin'); E.fx('lines', [2200, GY - 200], { dir: 1, len: 600 }); E.sfx('wind', { dur: 9, gain: 1 }); E.wait(1.1);
    fix(2560); twig.turn('left'); twig.arms([30, 115]); twig.face('strain'); twig.set({ lean: 0.6 }); trudge(1810, 2.4, 9); E.wait(2.4); // back he comes, bent double against the wind...
    twig.tw({ gait: 0 }, 0.05); twig.tw({ x: 1720, lean: 0, rot: -90 }, 0.16, 'in'); twig.face('oh', 0.05); E.wait(0.16); E.sfx('thud'); twig.fx('dust', { anchor: 'feet', s: 1.2 }); E.cam.shake(10, 0.3); twig.face('ko'); twig.arms('up', 0.05); E.mark('flop'); E.wait(1.1); // ...into no wind at all
    twig.getUp(); twig.arms('down'); twig.face('dizzy'); E.wait(0.7); twig.tw({ x: 1560 }, 0.4); twig.face('aim'); twig.look(0.2, -1); E.wait(0.7); // carefully now: just the tongue
    tg.shoot([1500, GY - 560], 0.16, { sfx: false }); E.sfx('zip', { gain: 0.5 }); E.wait(0.18); tg.tip.tw({ x: 1900, y: GY - 600 }, 0.3, 'out'); tg.tip.osc('y', 18, 5, 1.3); E.sfx('whoosh', { gain: 0.6 }); twig.face('gulp', 0.08, 'lin', { mo: 0.5 }); E.wait(0.5);
    E.sfx('stretch'); twig.jitter(4, 0.7); twig.tw({ x: 1640, y: GY - 50 }, 0.7, 'in'); E.wait(0.7); twig.tw({ turn: 0, lx: 0, ly: 0 }, 0.08); E.wait(0.5); twig.tw({ turn: 0.55 }, 0.05);
    twig.layer(1500); twig.voice('wah'); E.sfx('zip'); twig.tw({ x: 3100, y: GY - 760 }, 0.3, 'in'); tg.tip.tw({ x: 3400, y: GY - 820 }, 0.3, 'in'); E.wait(0.4); tg.off(); boulder.face('chill', 0.3, 'io'); boulder.sfx('blink'); E.wait(0.9); boulder.face('zen', 0.5, 'io');
    fix(1560); twig.turn('left'); twig.arms('down'); twig.dropIn(1560); E.wait(0.9); twig.face('angry'); E.wait(0.6); twig.face('think'); twig.look(1, 0); E.wait(0.5); twig.emote('idea'); E.wait(1.0); // then he will go round the front
    E.music('sneak'); twig.face('determined'); twig.sneakTo(1300, 1.5).w(); E.music(null);
    twig.set({ lean: 0 }); twig.tw({ x: 1318, y: GY - 150, sx: 1.25, sy: 0.92 }, 0.08, 'out'); twig.tw({ turn: 0 }, 0.05); twig.face('ko', 0.04); twig.arms('out', 0.05); E.sfx('splat'); E.sfx('boing', { gain: 0.5, pitch: 0.8 }); boulder.squash(0.06, 0.4); E.cam.shake(10, 0.3); E.mark('sticker'); // pinned to Boulder like a sticker
    E.wait(0.7); boulder.face('chill', 0.2); boulder.tw({ turn: 0.1, lx: -0.6, ly: 0.8 }, 0.3); boulder.sfx('blink'); E.wait(1.0); E.sfx('slideDown', { gain: 0.5 }); twig.tw({ x: 1540, y: GY, sx: 1, sy: 1, turn: 0.55 }, 0.8, 'io'); E.wait(0.9); boulder.tw({ turn: 0.55, lx: 0, ly: 0 }, 0.3);
    E.cam.to({ x: 1560, y: 620, zoom: 1.35 }, 0.8); E.music('sad'); twig.turn('right'); twig.face('sad'); twig.arms('down'); twig.voice('sigh'); twig.tw({ sy: 0.9 }, 0.5); E.wait(1.2); twig.think(homeIcon, 1.8); E.wait(2.0); // safe. And stuck. And so far from home
    twig.turn('left'); twig.face('plead'); twig.look(1, -0.5); twig.voice('whimper'); E.wait(0.8);
    boulder.face('chill', 0.3, 'io'); boulder.tw({ turn: -0.35 }, 0.4, 'io'); boulder.tw({ lx: -0.8, ly: 0.7 }, 0.3); E.wait(0.9); boulder.sfx('blink'); boulder.voice('hmm', { gain: 0.7 }); E.wait(1.0); boulder.tw({ turn: 0.55, lx: 1, ly: 0 }, 0.4, 'io'); E.wait(0.9); E.music(null); // Boulder looks at him. Then at the little house, far away

    // =============== HOME: Boulder gets up and simply walks there ===============
    E.mark('walk'); boulder.voice('sigh', { gain: 0.6 }); boulder.squash(-0.1, 0.6); E.sfx('creak'); E.wait(0.6); twig.tw({ sy: 1 }, 0.2); twig.face('oh'); E.cam.to({ x: 1060, y: 560, zoom: 1 }, 1.6); E.music('stroll');
    boulder.walkTo(900, 4.4, { ease: 'lin' }); for (let i = 0; i < 5; i++) E.at(0.4 + i * 0.86, () => E.cam.shake(8, 0.2)); E.sfx('wind', { dur: 7, gain: 0.9 });
    E.wait(0.5); twig.take('shock', { mark: false }); E.wait(0.8); twig.face('joy'); twig.walkTo(1340, 1.5); E.wait(1.5); // the still air goes with him!
    twig.turn('right'); twig.face('smug', 0.1, 'lin', { tg: 1 }); twig.arms('hips'); E.wait(0.9); twig.tw({ lean: 0.3 }, 0.15); twig.face('shock', 0.05); E.sfx('whoosh', { gain: 0.6 }); twig.tw({ x: 1400 }, 0.3, 'out'); E.sfx('skid', { gain: 0.5 }); E.wait(0.4); // he stops to be rude to the wind. The pocket walks on without him
    twig.set({ lean: 0 }); twig.arms('down'); twig.face('scared'); twig.runTo(1190, 0.5, { scramble: false }); E.wait(1.2); twig.face('happy');
    boulder.squash(0.15, 0.5); E.sfx('thud'); boulder.face('zen', 0.5, 'io'); E.cam.wide(0.8); E.music(null); E.wait(0.8); // Boulder sits down again. Nearly there!
    twig.walkTo(1090, 0.5); E.wait(0.6); twig.tw({ lean: -0.3 }, 0.12); E.sfx('whoosh', { gain: 0.5 }); twig.face('scared', 0.05); twig.tw({ x: 1170 }, 0.25, 'out'); E.wait(0.4); twig.tw({ lean: 0 }, 0.2); twig.face('plead'); twig.look(1, 0); E.wait(1.0); // ...but not quite
    E.mark('still'); wind(0, 0.1); E.sfx('spring', { gain: 0.5 }); E.sfx('ting', { gain: 0.5 }); boulder.face('chill', 0.3, 'io'); boulder.sfx('blink'); E.wait(1.0); twig.face('oh'); twig.emote('?', 0.8); E.wait(1.0); // and then the wind just stops
    twig.arms('cover'); twig.face('strain'); twig.sneakTo(1010, 0.9, { sfx: false }).w(0.5); twig.face('sus'); twig.sfx('blink'); E.wait(0.6); twig.arms('down'); twig.face('joy'); E.music('stroll'); twig.cheer(1.0); E.wait(1.1);
    twig.runTo(566, 0.7); E.wait(1.3); twig.face('love'); twig.arms('hug'); twig.fx('hearts', { anchor: 'head' }); boulder.face('zen', 0.5, 'io'); E.wait(1.2); twig.arms('down');
    // everything the wind took comes back down, neatly
    E.mark('pile'); E.music(null); E.sfx('fall', { gain: 0.6 }); twig.turn('right'); twig.look(0.5, -1); twig.face('oh'); boulder.face('chill', 0.2); boulder.tw({ lx: 0, ly: -1 }, 0.2); E.cam.to({ x: 900, y: 372, zoom: 0.92 }, 0.7); E.wait(0.8);
    const land = (p, o = {}) => { p.detach(); p.set({ spin: 0, rot: 0, size: o.size || 1 }); st.add(p, { drop: 1000, dur: 0.32, sfx: o.sfx || 'pop' }); E.at(0.32, () => { boulder.squash(o.sq || 0.06, 0.4); st.wobble(3, 0.6); }); E.wait(o.w || 0.55); };
    land(leafA); land(flo); land(leafB, { w: 0.5 }); land(coco, { sfx: 'bonk', sq: 0.14, w: 0.75 }); sail.show(); land(sail, { size: 0.5, sfx: 'swish', w: 0.75 });
    tot.show(); tot.set({ gait: 0 }); tot.turn('right'); tot.face('dizzy', 0); land(tot, { sfx: 'squeak', w: 0.9 }); tot.face('happy'); tot.sfx('tweet'); boulder.sfx('blink'); E.wait(0.9);
    twig.look(0.5, -0.6); twig.face('sad'); E.wait(0.8); E.sfx('fall'); twig.look(0.5, -1); twig.face('oh'); E.wait(1.0); plum.show(); land(plum, { sfx: 'boing', sq: 0.1, w: 0.4 }); st.wobble(7, 1.4); E.sfx('wobble'); tot.face('oh'); tot.look(0, -1); E.mark('plum'); E.wait(1.2); // ...and last of all, one plum
    twig.face('star', 0.1, 'big'); twig.sfx('sparkle'); E.wait(0.8); twig.face('aim'); twig.set({ split: 1 }); E.wait(0.5); twig.tw({ split: 0 }, 0.1, 'big'); twig.tw({ lean: -0.3 }, 0.4, 'out'); E.sfx('drumroll', { dur: 0.5, gain: 0.5 }); E.wait(0.5);
    twig.tw({ lean: 0.15 }, 0.08, 'snap'); twig.face('happy', 0.05, 'lin', { mo: 0.8 }); tg.shoot(plum, 0.14); E.sfx('zip'); E.wait(0.14); E.sfx('splat', { pitch: 1.5 }); plum.detach(); plum.layer(6100); plum.attach(tg.tip, 'center', { dy: 50, scale: false, flip: false }); st.items.pop(); tot.face('shock'); E.wait(0.4); // for once the tongue does exactly what it is told
    tg.retract(0.22); E.sfx('rewind', { dur: 0.22 }); E.cam.wide(0.8); E.wait(0.22); plum.detach(); plum.set({ spin: 0, rot: 0 }); twig.hold(plum, 'R', { dy: 44, scale: false, arm: 80 }); twig.squash(0.2, 0.4); E.sfx('pop'); twig.tw({ lean: 0 }, 0.3, 'elastic'); twig.face('joy'); tot.face('happy'); boulder.tw({ lx: 1, ly: 0.3 }, 0.2); E.wait(0.9);
    twig.face('happy', 0.15, 'back', { mo: 1.4 }); twig.look(0.6, 0.3); E.wait(0.6); boulder.face('chill', 0.3); boulder.sfx('blink'); twig.look(boulder); twig.face('oh', 0.15); E.wait(1.0); // ...Boulder did walk him all the way home
    twig.face('smile', 0.3); E.wait(0.6); plum.hide(); const hA = E.prop('plumhalf', 0, 0), hB = E.prop('plumhalf', 0, 0); twig.hold(hA, 'R', { dy: 30, scale: false, arm: 80 }); E.sfx('crack', { gain: 0.6 }); E.sfx('pop'); twig.squash(0.12, 0.3); // half each
    { const p = twig.anchor('handR'); hB.set({ x: p[0], y: p[1] + 30 }); hB.layer(2000); boulder.tw({ armR: 82 }, 0.3, 'out'); const h = boulder.anchor('handR', E.t + 0.6); hB.arcTo(h[0], h[1] + 34, 260, 0.6, { spin: 360, land: false }); }
    E.wait(0.6); hB.set({ spin: 0 }); hB.attach(boulder, 'handR', { dy: 34, scale: false, rot: false }); hB.layer(3); E.sfx('pop'); boulder.face('oh', 0.2); boulder.tw({ lx: 0.8, ly: 0.6 }, 0.2); E.wait(0.7); boulder.face('happy', 0.4, 'io'); boulder.voice('ooh', { gain: 0.6 }); E.music('love'); E.wait(0.8);
    twig.eat(hA); boulder.tw({ armR: 122 }, 0.3, 'back'); E.wait(0.35); hB.hide(); E.sfx('chomp'); boulder.squash(0.08, 0.3); boulder.face('yum', 0.2); E.sfx('munch'); boulder.arms('down', 0.4, 'io'); E.wait(0.8); twig.arms('down'); twig.bounce(8, 5, 0.6); twig.fx('hearts', { anchor: 'head' }); tot.sfx('tweet'); E.wait(1.5);

    // =============== SUNSET: one tiny breath of wind ===============
    E.mark('sunset'); tagT = E.t; wind(0, 0); E.scene('bank', { time: 'sunset', tr: 'fade' }); tag = E.sc; windFx(); E.music('chill');
    E.prop('stump', HX, GY - 10); [[548, '#ff7fb5'], [800, '#c9a4ff']].forEach(([x, color], i) => E.prop('reed', x, GY - 24 - i * 10, { color, petals: 0 })); [[150, 66], [470, 58], [700, -36], [1120, 52], [1395, 84], [1560, -38], [1800, 56]].forEach(([x, dy]) => E.prop('tuft', x, GY + dy)); E.prop('rock', 628, GY + 8, { size: 0.72 });
    const b2 = E.add('boulder', 900, undefined, { dir: -1, face: 'zen' }), c2 = E.prop('coco', 0, 0), tot2 = E.add('tot', 0, 0, { dir: -1, face: 'asleep' }); c2.attach(b2, 'top', { scale: false }); c2.layer(3); tot2.attach(c2, 'top', { scale: false, flip: false }); tot2.layer(3); tot2.fx('zzz', { anchor: 'head', dur: 14 });
    const t2 = E.add('twig', 566, GY, { dir: 1, face: 'sleepy' }); t2.layer(60);
    E.cam.cut({ x: 700, y: 600, zoom: 1.32 }); E.cam.to({ zoom: 1.16 }, 9); E.wait(0.8);
    t2.voice('yawn'); t2.tw({ armL: 160, armR: 160 }, 0.4, 'io'); t2.squash(-0.12, 1.0, 0.6); E.wait(1.3); t2.arms('down'); t2.face('happy'); t2.wave(1.0); E.wait(1.2); // goodnight, Boulder
    b2.face('chill', 0.4, 'io'); b2.look(t2); E.wait(0.5); b2.tw({ armR: 60 }, 0.4, 'io'); E.wait(0.7); b2.arms('down', 0.4, 'io'); b2.face('zen', 0.5, 'io'); E.wait(0.5);
    t2.turn('left'); t2.walkTo(520, 0.5); E.wait(0.7); E.music(null);
    wind(0.1, 0.4); E.sfx('wind', { dur: 1.8, gain: 0.35 }); const lf = E.prop('leaf', -80, GY - 290, { color: '#ffb52e' }); lf.layer(2000); lf.tw({ x: 452, y: GY - 176 }, 1.6, 'lin'); lf.osc('y', 22, 1.2, 1.6); lf.osc('rot', 30, 1.5, 1.6); t2.face('oh'); t2.look(1, -0.3); E.wait(1.6); // one leaf, drifting by on one tiny breath of wind
    E.mark('breath'); E.sfx('pat', { gain: 0.5 }); E.wait(0.12); t2.faint({ face: false }); t2.face('shock', 0.08); lf.tw({ x: 640, y: GY - 150 }, 0.9, 'out'); wind(0, 0.6); E.wait(1.3); // and Twig, alone, is blown right over
    t2.face('deadpan'); t2.tw({ turn: 0, lx: 0, ly: 0 }, 0.1); E.wait(1.3);
    b2.face('happy', 0.4); b2.voice('laugh', { dur: 0.7, gain: 0.6 }); b2.bounce(8, 5, 0.7); E.wait(1.0); b2.face('zen', 0.5, 'io'); t2.face('smile', 0.4); E.wait(1.0);
    E.end(t2);
  },
};
