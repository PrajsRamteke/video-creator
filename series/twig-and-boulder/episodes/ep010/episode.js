// Twig & Boulder, episode 10: The Other Side
module.exports = {
  title: 'The Other Side',
  description: 'Golden mangoes are hanging on the other side of the river, and Twig the chameleon cannot swim. He tries stepping stones, his super-long tongue, a coconut boat, a sneaky walk along the bottom and a springy palm tree... while Boulder the capybara floats happily past, again and again.',
  tags: 'twig and boulder, funny cartoon, cartoon for kids, no dialogue cartoon, chameleon cartoon, capybara, river, mango, slapstick, funny animation, kids cartoon, silent cartoon, tiny wiggle tv',
  thumb: { t: 84.6, text: 'SO|CLOSE!', pos: 'left', size: 112 },
  build(E, T) {
    const GY = T.GY, K = T.K, TAU = Math.PI * 2, { skin, tongue, stack, hash, clamp } = T;
    const { INK, shade, paint, ell, rr, poly, line, smooth, blob } = K;

    // =============== the river crossing: near bank on the left, water in the middle, the mango tree on the far bank ===============
    const WY = GY + 16, D = 196; // the water line where everything happens; how deep Boulder sits
    const RIV = { day: ['#59c8ec', '#2a8fcf'], sunset: ['#f7a47e', '#8a4f8f'] }, DIRT = { day: '#ecd08f', sunset: '#f3c68e' };
    const XL = (y) => 530 - (y - 786) * 0.16 + 9 * Math.sin(y * 0.021), XR = (y) => 1410 + (y - 786) * 0.16 + 9 * Math.sin(y * 0.024 + 2);
    const edge = (c, X) => { c.beginPath(); for (let y = 790; y <= 1500; y += 20) c[y === 790 ? 'moveTo' : 'lineTo'](X(y), y); };
    const chan = (c) => { c.beginPath(); c.moveTo(XL(768), 768); for (let y = 768; y <= 1500; y += 20) c.lineTo(XL(y), y); for (let y = 1500; y >= 768; y -= 20) c.lineTo(XR(y), y); c.closePath(); };
    const wfill = (c, time) => { const r = RIV[time] || RIV.day, g = c.createLinearGradient(0, 662, 0, 1440); g.addColorStop(0, r[0]); g.addColorStop(0.306, r[1]); g.addColorStop(1, shade(r[1], 0.8)); c.fillStyle = g; c.fillRect(-700, 660, 3400, 900); };
    const glints = (c, t) => { for (let i = 0; i < 44; i++) { const f = (hash(i + 11) + t * 0.035 * (0.6 + hash(i + 12))) % 1, y = 792 + f * 640, k = 0.6 + f * 0.9, w = (34 + 60 * hash(i + 13)) * k, x = XL(y) + 26 + hash(i + 14) * (XR(y) - XL(y) - 52 - w) + Math.sin(t * 0.9 + i) * 8; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + w / 2, y - 7 * k, x + w, y); paint(c, null, `rgba(255,255,255,${(0.36 * Math.sin(f * Math.PI)).toFixed(3)})`, 4 * k); } };
    const bank = E.places.bank;
    E.defPlace('river', { sky: bank.sky, layers: [bank.layers[0], bank.layers[1], { d: 1, draw(c, o) {
      bank.layers[2].draw(c, o); const dirt = DIRT[o.time] || DIRT.day;
      for (const X of [XL, XR]) { edge(c, X); paint(c, null, shade(dirt, 0.78), 56); paint(c, null, dirt, 42); } // sandy shores
      c.save(); chan(c); c.clip(); wfill(c, o.time); for (const X of [XL, XR]) { edge(c, X); paint(c, null, 'rgba(20,60,120,.22)', 34); paint(c, null, 'rgba(255,255,255,.6)', 9); } c.restore();
    } }], live(c, t, o) { c.save(); chan(c); c.clip(); glints(c, t); c.restore(); bank.live(c, t, o); }, front: bank.front });
    // anything registered here is hidden below the water line while its feet are under water (the water is painted again in front of it)
    const swim = (ent, o = {}) => E.custom((c, t, S) => {
      const s = S.state(ent); if (!s.vis) return; const wl = o.wl ? o.wl(s, t) : s.y > WY + 4 ? WY : 0; if (!wl) return;
      const w = (o.w || 150) * (o.wl ? s.size : 1), x = s.x + (o.dx || 0), lo = (k = 1) => { c.beginPath(); c.ellipse(x, wl, w * k, w * 0.13 * k, 0, Math.PI, 0, true); };
      c.save(); chan(c); c.clip(); lo(); c.lineTo(x + w, wl + 640); c.lineTo(x - w, wl + 640); c.closePath(); c.clip(); wfill(c, o.time); glints(c, t); c.restore();
      lo(); paint(c, null, 'rgba(255,255,255,.8)', 5); for (const k of [0, 0.5]) { const p = (t * 0.5 + k + ent.seed) % 1; lo(1.06 + p * 0.5); paint(c, null, `rgba(255,255,255,${(0.5 * (1 - p)).toFixed(3)})`, 4); }
    }, { z: o.z || 1250, front: o.front });
    const splash = (x, s = 1, o = {}) => { E.fx('splash', [x, WY], { s }); E.fx('ring', [x, WY + 6], { flat: true, s: s * 1.1, col: '#e6f8ff', dur: 0.7 }); E.sfx('splash', { gain: o.gain || 0.9, pitch: o.pitch || 1, at: x }); };


    // =============== props made for this episode ===============
    const VL = 500;
    E.defProp('mango', { w: 80, h: 96, shadow: false, anchors: () => ({ top: [0, -84] }), draw(c) {
      line(c, [[4, -86], [8, -108]], INK, 9); line(c, [[4, -86], [8, -108]], '#7a5236', 4);
      blob(c, (q) => smooth(q, [[2, -92], [30, -80], [40, -46], [26, -12], [-2, -2], [-28, -14], [-38, -46], [-26, -78]]), '#ffc934', { sh: [-8, -6], dark: '#ff9a2e', lw: 5 }); ell(c, 15, -62, 8, 13, 'rgba(255,255,255,.6)', null, 0, 0.4);
    } });
    E.defProp('ftree', { w: 620, h: 900, draw(c) {
      blob(c, (q) => { q.beginPath(); q.moveTo(-54, 0); q.quadraticCurveTo(-30, -300, -38, -640); q.lineTo(32, -640); q.quadraticCurveTo(26, -300, 58, 0); q.closePath(); }, '#8a5a3c', { sh: [10, -4], dark: '#6b4530' });
      const br = () => { c.beginPath(); c.moveTo(-20, -560); c.quadraticCurveTo(-150, -640, -290, -600); }; br(); paint(c, null, INK, 34); br(); paint(c, null, '#8a5a3c', 23);
      const cs = [[-250, -670, 110], [-120, -760, 150], [60, -800, 160], [200, -710, 130], [40, -660, 150], [-70, -660, 130]], col = '#2f9a4f';
      for (const [x, y, r] of cs) ell(c, x, y, r, r, null, INK, 12); for (const [x, y, r] of cs) ell(c, x, y, r, r, col);
      for (let i = 0; i < 20; i++) ell(c, -300 + hash(i + 7) * 560, -600 - hash(i + 8) * 300, 26, 11, i % 3 ? shade(col, 1.2) : shade(col, 0.8), null, 0, (hash(i) - 0.5) * 2);
    } });
    E.defProp('stone', { w: 180, h: 90, shadow: false, anchors: () => ({ top: [0, -84] }), draw(c) { blob(c, (q) => smooth(q, [[-86, -4], [-80, -52], [-40, -84], [36, -86], [80, -56], [88, -4], [0, 4]]), '#8d9dbb', { sh: [10, -8] }); line(c, [[-40, -64], [-8, -72]], 'rgba(255,255,255,.5)', 6); ell(c, 40, -40, 9, 6, '#7a88a8'); } });
    E.defProp('pad', { w: 210, h: 30, shadow: false, anchors: () => ({ top: [0, -18] }), draw(c) { blob(c, (q) => { q.beginPath(); q.ellipse(0, -12, 104, 20, 0, 0.25, TAU - 0.1); q.lineTo(24, -12); q.closePath(); }, '#45b955', { sh: [0, -5], dark: '#2c8c41', lw: 5 }); for (const a of [2, 3, 4]) line(c, [[14, -12], [14 + Math.cos(a) * 84, -12 + Math.sin(a) * 15]], '#2c8c41', 3); } });
    E.defProp('log', { w: 330, h: 96, shadow: false, params: { roll: 0 }, anchors: () => ({ top: [0, -92] }), draw(c, P) {
      const body = (q) => { q.beginPath(); q.roundRect(-160, -92, 320, 92, 40); }; blob(c, body, '#a56a36', { sh: [0, -12], dark: '#7d4c26' });
      c.save(); body(c); c.clip(); for (let i = 0; i < 6; i++) { const y = -92 + ((((i / 6 + P.roll) % 1) + 1) % 1) * 92; line(c, [[-130 + i * 34, y], [-60 + i * 34, y]], '#7d4c26', 5); } c.restore();
      ell(c, 146, -46, 15, 38, '#e8c48a', INK, 5); ell(c, 146, -46, 7, 20, null, '#c99a5a', 3);
    } });
    E.defProp('vine', { w: 60, h: VL, shadow: false, stretch: false, anchors: () => ({ tip: [0, VL], center: [0, VL / 2], top: [0, 0] }), draw(c) {
      const pts = []; for (let i = 0; i <= 12; i++) pts.push([Math.sin(i * 1.1) * 7, (i / 12) * VL]); line(c, pts, INK, 17); line(c, pts, '#3f9a3a', 9);
      for (let i = 1; i < 12; i += 2) ell(c, i % 4 === 1 ? 22 : -22, (i / 12) * VL, 20, 9, '#58ad3a', INK, 4, i % 4 === 1 ? 0.5 : -0.5);
      ell(c, 0, VL, 14, 14, '#3f9a3a', INK, 5);
    } });
    E.defProp('boat', { w: 360, h: 130, shadow: false, params: { leak: 0, puff: 0 }, anchors: () => ({ top: [0, -112], bow: [140, -112], mast: [-118, -400], deck: [40, -60] }), draw(c, P) {
      line(c, [[-118, -60], [-118, -400]], INK, 15); line(c, [[-118, -60], [-118, -400]], '#a56a36', 7);
      const pf = 26 + (56 + 5 * Math.sin(P.t * 7)) * P.puff;
      blob(c, (q) => { q.beginPath(); q.moveTo(-118, -392); q.bezierCurveTo(-58 + pf, -350, -48 + pf, -220, -118, -150); q.bezierCurveTo(-158 + pf * 0.5, -220, -158 + pf * 0.5, -330, -118, -392); q.closePath(); }, '#58ad3a', { sh: [-6, -4], dark: '#3f8f2f', lw: 5 }); line(c, [[-118, -380], [-118, -160]], '#3f8f2f', 4);
      blob(c, (q) => { q.beginPath(); q.moveTo(-172, -112); q.bezierCurveTo(-160, 30, 160, 30, 172, -112); q.closePath(); }, '#8a5a3c', { sh: [0, -14], dark: '#6b4530' });
      for (const [x, y, w] of [[-90, -70, 50], [-10, -40, 60], [80, -64, 44], [-40, -90, 36], [60, -24, 30]]) line(c, [[x, y], [x + w, y + 4]], '#6b4530', 4);
      line(c, [[-168, -112], [168, -112]], INK, 16); line(c, [[-166, -112], [166, -112]], '#f5ead2', 8);
      for (let i = 0; i < Math.round(P.leak); i++) { const x0 = [112, -44, 34][i], H = [120, 100, 170][i] + 14 * Math.sin(P.t * 11 + i * 2), col = (w, cc) => { line(c, [[x0, -106], [x0, -106 - H]], cc, w); c.beginPath(); c.moveTo(x0 - 30, -106 - H + 34); c.quadraticCurveTo(x0 - 26, -106 - H - 12, x0, -106 - H); c.quadraticCurveTo(x0 + 26, -106 - H - 12, x0 + 30, -106 - H + 34); paint(c, null, cc, w * 0.7); }; col(20, INK); col(12, '#bfeaff'); line(c, [[x0 - 3, -110], [x0 - 3, -106 - H + 8]], '#ffffff', 3); }
    } });
    E.defProp('reed', { w: 40, h: 390, shadow: false, stretch: false, anchors: () => ({ top: [0, -390] }), draw(c, P) {
      line(c, [[0, 0], [0, -384]], INK, 17); line(c, [[0, 0], [0, -384]], '#c9d86a', 9); for (const y of [-90, -190, -290]) line(c, [[-7, y], [7, y]], '#8fa83f', 4);
      if (P.opts.cat) { rr(c, -15, -400, 30, 86, 14, '#7a4a2a', INK, 5); c.beginPath(); c.moveTo(-3, -10); c.quadraticCurveTo(-50, -120, -34, -230); paint(c, null, INK, 15); paint(c, null, '#58ad3a', 8); } else ell(c, 0, -386, 9, 5, '#5a6a2a', INK, 4);
    } });
    E.defProp('palm', { w: 160, h: 440, params: { bend: 0, nut: 1 }, anchors: (P) => ({ tip: [Math.sin(P.bend * 1.25) * 430, -Math.cos(P.bend * 1.25) * 430] }), draw(c, P) {
      const a = P.bend * 1.25, tx = Math.sin(a) * 430, ty = -Math.cos(a) * 430, tr = () => { c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(0, -250, tx, ty); };
      tr(); paint(c, null, INK, 36); tr(); paint(c, null, '#a56a36', 25); c.save(); c.translate(tx, ty); c.rotate(a);
      for (let i = 0; i < 5; i++) { const f = -Math.PI * (0.08 + i * 0.21), fr = () => { c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(Math.cos(f) * 90, Math.sin(f) * 135 - 20, Math.cos(f) * 150, Math.sin(f) * 75 + 50); }; fr(); paint(c, null, INK, 30); fr(); paint(c, null, i % 2 ? '#3fb873' : '#2f9a63', 20); }
      if (P.nut > 0.5) ell(c, 16, 16, 21, 21, '#7a4a2a', INK, 5); c.restore();
    } });
    E.defProp('coco', { w: 64, h: 60, shadow: false, anchors: () => ({ top: [0, -56] }), draw(c) { blob(c, (q) => { q.beginPath(); q.arc(0, -29, 29, 0, TAU); }, '#7a4a2a', { sh: [-6, -6], dark: '#5a3420', lw: 5 }); for (const [x, y] of [[-8, -40], [8, -40], [0, -28]]) ell(c, x, y, 3.5, 3.5, '#3a2014'); } });
    E.defProp('ringp', { w: 250, h: 70, shadow: false, draw(c) { blob(c, (q) => { q.beginPath(); q.ellipse(0, -30, 124, 34, 0, 0, TAU); }, '#ffb52e', { sh: [0, -8], dark: '#e27412', lw: 6 }); ell(c, -44, -42, 30, 7, 'rgba(255,255,255,.55)'); for (const x of [-76, 0, 76]) ell(c, x, -20, 3, 3, '#e27412'); } });
    E.defTune('voyage', { bpm: 88, swing: 0.1, ch: 'C F G C C F G C', parts: [{ inst: 'accordion', vol: 0.36, pan: 0.1, mel: 'E5:3 G5:1 C6:4 | A5:3 C6:1 F5:4 | D5:2 G5:2 B5:2 D6:2 | C6:6 R:2 | E5:3 G5:1 C6:4 | F5:2 A5:2 C6:2 A5:2 | G5:2 B5:2 D6:3 B5:1 | C6:6 R:2' }], bass: ['oompah', 'tuba', 0.5], comp: ['offbeat', 'uke', 0.22, 0.3], drums: 'brush' });

    // =============== helpers ===============
    const EDGE = 430, HOME = 320, TX = 1800, PV = [980, -60], AP = 0.6;
    const toCam = (who, s) => { who.tw({ turn: 0, lx: 0, ly: 0 }, 0.1); E.wait(s); who.tw({ turn: 0.55 }, 0.1); }; // a look straight at the audience
    const wide = (d = 0) => (d ? E.cam.to({ x: 980, y: 520, zoom: 0.92 }, d) : E.cam.cut({ x: 980, y: 520, zoom: 0.92 }));
    const drip = (who, n = 3, each = 0.45) => { for (let i = 0; i < n; i++) E.at(i * each, () => { who.fx('sweat', { anchor: 'head', n: 2 }); E.sfx('drip', { gain: 0.5, pitch: 1 + i * 0.1 }); }); };
    const plunge = (who, x, dep = 130, h = 160, dur = 0.5, s = 1.3) => { who.arcTo(x, WY + dep, h, dur, { land: false }); E.at(dur * 0.8, () => splash(x, s)); };
    const thrash = (who, dur) => { who.bounce(16, 3.2, dur); who.tw({ armL: 150, armR: 150 }, 0.1); who.osc('armL', 30, 5, dur); who.osc('armR', 30, 5, dur, { ph: 2 }); for (let i = 0; i < dur / 0.33; i++) E.at(i * 0.33, () => { E.fx('splash', [who.T('x').at(E.t) + (i % 2 ? 70 : -70), WY], { s: 0.5 }); E.sfx('splash', { gain: 0.3, pitch: 1.5 }); }); };
    const out = (who, x, dur = 0.5) => { E.fx('splash', [who.v('x'), WY], { s: 0.8 }); E.sfx('splash', { gain: 0.5, pitch: 1.3 }); who.arcTo(x, GY, 150, dur); who.arms('down'); };
    const bubbles = (x, o = {}) => { E.fx('bubbles', [x, WY], { h: 80, ...o }); E.sfx('bubble', { pitch: o.pitch || 1 }); };
    const thSink = (c, t) => { c.fillStyle = '#59c8ec'; c.fillRect(-150, -30, 300, 150); const p = (t * 0.55) % 1; ell(c, 0, -44 + p * 110, 20, 24, '#7bd63f', INK, 4); for (let i = 0; i < 3; i++) ell(c, -22 + i * 22, -54 + p * 110 - ((t * 60 + i * 30) % 60), 5, 5, null, '#fff', 3); line(c, [[-150, -30], [150, -30]], '#fff', 5); };
    const thStones = (c, t) => { c.fillStyle = '#59c8ec'; c.fillRect(-150, 24, 300, 90); for (const x of [-50, 0, 50]) ell(c, x, 26, 18, 9, '#8d9dbb', INK, 4); const k = ((t * 0.8) % 1) * 4; ell(c, -100 + k * 50, 4 - Math.abs(Math.sin((k % 1) * Math.PI)) * 36, 11, 13, '#7bd63f', INK, 4); ell(c, 100, -22, 12, 15, '#ffc934', INK, 4); };
    const thPalm = (c, t) => { const p = (t * 0.7) % 1; c.beginPath(); c.moveTo(-70, 50); c.quadraticCurveTo(-70, -10, -70 + (p < 0.3 ? 46 : 0), p < 0.3 ? 10 : -40); paint(c, null, INK, 12); paint(c, null, '#a56a36', 6); const q = Math.max(0, (p - 0.3) / 0.7); ell(c, -40 + q * 130, p < 0.3 ? 2 : -30 - Math.sin(q * Math.PI) * 30, 11, 13, '#7bd63f', INK, 4); ell(c, 100, -30, 12, 15, '#ffc934', INK, 4); c.fillStyle = '#59c8ec'; c.fillRect(-30, 40, 110, 14); };
    const thFerry = (c, t, env) => { c.fillStyle = '#59c8ec'; c.fillRect(-150, 30, 300, 90); c.save(); c.translate(-20 + Math.sin(t * 2) * 6, 16); env.icon(c, 'boulder', 96, t); c.restore(); c.save(); c.translate(-20 + Math.sin(t * 2) * 6, -52); env.icon(c, 'twig', 54, t); c.restore(); ell(c, 96, -26, 12, 15, '#ffc934', INK, 4); c.fillStyle = '#59c8ec'; c.fillRect(-150, 44, 300, 80); };

    // =============== COLD OPEN: something smells wonderful ===============
    E.scene('river');
    const tree = E.prop('ftree', TX, GY + 10); tree.layer(-300);
    const mg = [[1520, 420], [1590, 446], [1655, 424]].map(([x, y]) => { const m = E.prop('mango', x, y); m.layer(700); return m; });
    const palm = E.prop('palm', 170, GY + 6); palm.layer(-200);
    const reeds = [26, 82].map((x, i) => E.prop('reed', x, GY + 34 + i * 16, { cat: true, size: 0.8 + i * 0.14 }));
    const vine = E.prop('vine', PV[0], PV[1]); vine.layer(3000); vine.osc('rot', 2.5, 0.25, 70);
    const vflo = E.prop('flower', 0, 0, { color: '#ff7fb5' }); vflo.attach(vine, 'tip', { dy: 24, scale: false }); vflo.layer(3);
    const pad = E.prop('pad', 990, WY + 6), padSw = swim(pad, { w: 115 }); pad.osc('y', 3, 0.5, 60);
    const boulder = E.add('boulder', 1000, 2400, { dir: -1, face: 'zen' }); swim(boulder, { wl: (s) => s.val('wl'), w: 250, z: 5000 }); boulder.hide();
    const st = stack(boulder), tot = E.add('tot', 0, 0, { dir: -1, face: 'happy' });
    const totHome = () => { tot.show(); tot.set({ gait: 0, rot: 0, spin: 0, size: 1, red: 0 }); tot.face('happy', 0); tot.attach(st.top(), 'top', { scale: false }); tot.layer(4); tot.turn('left'); };
    const bAt = (x, wl, size = 1) => boulder.set({ x, wl, size, y: wl + D * size });
    const bTo = (x, wl, size, dur, ease = 'io') => boulder.tw({ x, wl, size, y: wl + D * size }, dur, ease);
    const drift = (dur = 5.5, x0 = 1000, x1 = 1030) => { boulder.show(); boulder.face('zen', 0); boulder.arms([80, 80], 0); bAt(x0, 815, 0.88); bTo(x1, 1640 + 60 * st.items.length, 1.3, dur, 'lin'); boulder.osc('y', 6, 0.6, dur); boulder.osc('rot', 2, 0.3, dur); boulder.voice('hum', { gain: 0.45 }); E.at(dur, () => boulder.hide()); };
    const watch = (n = 9) => { for (let k = 0; k < n; k++) E.at(k * 0.5, () => twig.look(boulder)); };
    // throw something onto Boulder's pile: Tot hops up, the thing lands, Tot sits on top again
    const pile = (p, o = {}) => { const dur = o.dur || 0.6; tot.detach(); tot.set({ gait: 1 }); tot.layer(6000); tot.tw({ y: tot.v('y') - 140 }, 0.25, 'out'); st.add(p, { ...o, dur }); E.at(dur + 0.05, () => { const a = p.anchor('top', E.t + 0.35); tot.tw({ x: a[0], y: a[1] }, 0.35, 'io'); E.at(0.35, () => { tot.set({ gait: 0 }); tot.attach(p, 'top', { scale: false }); tot.layer(4); tot.squash(0.2, 0.3); }); }); };
    const twig = E.add('twig', HOME, GY, { face: 'asleep' }); swim(twig); const tg = tongue(twig);
    totHome();

    E.music('zen'); E.cam.cut({ x: 1590, y: 400, zoom: 2.1 }); mg.forEach((m) => m.fx('sparkle', { n: 4, r: 80, dur: 1.4 })); E.sfx('sparkle'); E.wait(0.9);
    { const t0 = E.t; E.custom((c, t) => { const p = clamp((t - t0) / 2.4), hx = 1500 - 1130 * p, a = clamp((t0 + 6.4 - t) / 0.6); if (a <= 0) return; c.beginPath(); for (let x = 1500; x >= hx; x -= 16) c[x === 1500 ? 'moveTo' : 'lineTo'](x, 430 + (1500 - x) * 0.245 + 30 * Math.sin(x * 0.013 + t * 3.5)); paint(c, null, `rgba(255,206,74,${(0.55 * a).toFixed(3)})`, 20); paint(c, null, `rgba(255,244,190,${(0.7 * a).toFixed(3)})`, 7); }, { z: 4000, dur: 6.4 }); } // the smell of ripe mango drifts across the river
    E.sfx('wind', { dur: 2.4, gain: 0.4 }); E.cam.to({ x: 470, y: 640, zoom: 1.55 }, 2.4, 'io'); twig.fx('zzz', { anchor: 'head', dur: 2.6 }); E.wait(2.5);
    for (const k of [0, 1]) { twig.squash(-0.12, 0.3); E.sfx('inflate', { gain: 0.35, pitch: 1.6 + k * 0.2 }); E.wait(0.42); } // sniff, sniff
    twig.face('yum', 0.2, 'io', { eo: 0 }); twig.tw({ y: GY - 64, lean: 0.3 }, 0.6, 'io'); twig.osc('y', 8, 1.2, 1.8); twig.tw({ x: EDGE - 10 }, 1.8, 'io'); E.sfx('slideUp', { gain: 0.3 }); E.wait(1.9); // his nose carries him off, still asleep
    twig.face('oh', 0.08, 'big'); twig.sfx('pop', { pitch: 1.4 }); twig.look(0, 1); E.wait(0.5); twig.tw({ y: GY, lean: 0 }, 0.14, 'in'); E.wait(0.14); twig.squash(0.3, 0.4); E.sfx('thud', { gain: 0.6 }); E.wait(0.4);
    wide(0.5); twig.look(mg[0]); E.wait(0.4); twig.face('star', 0.1, 'big'); twig.sfx('sparkle'); E.wait(0.6);
    E.cutaway('rays', { color: '#ff9a3d' }, () => { // glory shot
      const g = [[-270, 30], [0, 80], [270, 20]].map(([dx, dy], i) => { const m = E.prop('mango', 960 + dx, 740 + dy, { size: 3 }); m.osc('rot', 4, 0.5, 2, { ph: i * 2 }); return m; });
      E.sfx('magic'); E.music('heroic'); E.fx('sparkle', g[1], { n: 12, r: 440, dur: 1.9, s: 1.6 }); E.cam.cut({ zoom: 1 }); E.cam.to({ zoom: 1.12 }, 1.9, 'out'); E.wait(1.9);
    });
    E.music('chase'); twig.face('yum', 0.1); twig.runTo(EDGE + 56, 0.3); E.wait(0.62); // off he goes... whoa!
    E.music(null); twig.face('scared', 0.06); twig.tw({ lean: 0.45 }, 0.25, 'out'); twig.tw({ armL: 100, armR: 100 }, 0.1); twig.osc('armL', 60, 5, 1.0); twig.osc('armR', 60, 5, 1.0, { ph: 2 }); E.sfx('wobble'); E.cam.to({ x: 560, y: 660, zoom: 1.5 }, 0.3); E.wait(1.0);
    twig.tw({ lean: 0, x: EDGE }, 0.3, 'elastic'); twig.arms('down'); twig.face('dizzy'); twig.voice('phew'); E.wait(0.8);
    twig.face('sus'); twig.look(1, 1); E.wait(0.5); twig.arcTo(552, WY + 22, 50, 0.3, { land: false }); E.wait(0.3); E.fx('ring', [560, WY + 4], { flat: true, s: 0.7, col: '#e6f8ff', dur: 0.7 }); E.sfx('drip'); twig.face('oh', 0.06); E.wait(0.55); // one toe in...
    twig.shiver(0.9); twig.face('scared', 0.1); E.wait(0.9); twig.voice('eek'); twig.arcTo(EDGE - 70, GY, 190, 0.4); twig.tw({ frost: 0 }, 0.6); E.wait(0.6); twig.shakeHead(2); E.wait(0.8); // ...NO
    twig.face('gulp'); twig.think(thSink, 1.6); E.wait(1.8);
    // and here comes somebody who loves the water
    E.mark('float'); E.music('zen'); wide(0.6); drift(5.5); twig.face('oh'); watch(10); E.wait(1.6); tot.hop(2, 18, 0.2); E.sfx('tweet', { gain: 0.6 }); E.wait(2.2); twig.face('deadpan'); E.wait(1.7);
    twig.look(mg[0]); twig.face('determined', 0.2); E.wait(0.5);
    E.backdrop('speed', { color: '#ffb52e', only: [twig] }); E.cam.punch(twig, 2.4); twig.snicker(1.0); E.sfx('sting', { gain: 0.5 }); E.wait(1.15); E.backdrop(null);
    E.title();

    // =============== ACT 1: stepping stones ===============
    E.mark('act1'); wide(); E.music('scheme'); twig.face('scheme', 0); twig.arms('down'); E.wait(0.3); twig.think(thStones, 1.8); E.wait(2.0);
    const s1 = E.prop('stone', 0, 0, { hide: true }), s2 = E.prop('stone', 0, 0, { hide: true, size: 0.9 }); swim(s1, { w: 105 }); swim(s2, { w: 96 });
    const fetch = (s, x, dur) => { twig.zipTo(-300).w(0.2); s.show(); s.attach(twig, 'top', { dy: 14, scale: false }); s.layer(3); twig.arms('carry', 0); twig.face('strain'); twig.walkTo(EDGE - 80, dur).w(0.12); twig.toss(s, x, WY + 44 * s.v('size'), { h: 250, dur: 0.6, spin: 360, sfx: false, dust: false }); E.at(0.66, () => splash(x, 1.2)); E.wait(0.82); s.set({ spin: 0 }); s.osc('y', 5, 1.6, 0.8, { decay: 1 }); twig.arms('down'); };
    const onto = (thing, o = {}) => { const a = thing.anchor('top', E.t + 0.64); twig.detach(); twig.layer(0); twig.arms('down'); twig.jumpTo(a[0] + (o.dx || 0), a[1], o.h || 190, 0.5); E.wait(0.64); twig.attach(thing, 'top', { dx: o.dx || 0, scale: false }); twig.layer(3); thing.osc('y', 7, 1.8, 0.7, { decay: 1 }); E.fx('ring', [a[0], WY + 4], { flat: true, s: 0.8, col: '#e6f8ff' }); E.sfx('drip', { gain: 0.6 }); };
    fetch(s1, 640, 1.2); twig.face('grin'); fetch(s2, 800, 0.9); E.music(null); twig.face('smug'); twig.arms('hips'); E.sfx('tada', { gain: 0.4 }); E.wait(0.8);
    E.music('stroll'); twig.face('determined'); onto(s1); twig.osc('rot', 7, 3, 0.7, { decay: 1 }); twig.arms('out'); E.wait(0.7); onto(s2); twig.face('smug'); twig.arms('hips'); E.wait(0.6); twig.look(mg[0]); twig.arms([12, 150]); // one... two... nearly there
    E.music(null); E.sfx('bubble'); s2.tw({ y: s2.v('y') + 290 }, 3.2, 'in'); E.sfx('slideDown', { gain: 0.25 }); E.wait(1.5); twig.arms('down'); twig.look(0, 1); twig.face('oh'); E.sfx('drip'); E.wait(0.55); twig.face('deadpan'); toCam(twig, 0.8); twig.face('gulp', 0.1); E.wait(0.35); E.mark('sinking'); // the stone is going down. So is he
    bubbles(800); s2.tw({ y: s2.v('y') + 90 }, 0.5, 'in'); E.wait(0.9); bubbles(800, { pitch: 0.8, n: 8 }); E.wait(0.7);
    twig.detach(); twig.layer(0); s2.hide(); twig.face('scared', 0.05); twig.voice('gasp'); splash(800, 1.4); twig.arcTo(730, WY + 120, 300, 0.6, { land: false }); E.at(0.52, () => splash(730, 1.1)); E.wait(0.6);
    thrash(twig, 0.8); twig.voice('scream', { dur: 0.6, pitch: 1.2 }); twig.tw({ x: 700 }, 0.8, 'lin'); E.wait(0.8); onto(s1, { h: 110 }); twig.face('angry'); twig.shake(9, 0.5); twig.fx('sweat', { anchor: 'head', n: 3 }); E.wait(0.7);
    twig.look(1, 0.2); twig.face('think'); E.wait(0.5); twig.face('determined'); E.music('stroll'); onto(pad, { h: 250 }); twig.face('smug'); E.wait(0.5); // a lily pad!
    E.music(null); twig.face('oh', 0.06); pad.tw({ rot: 36 }, 0.3, 'in'); twig.tw({ armL: 120, armR: 120 }, 0.1); twig.osc('armL', 50, 6, 0.4); E.sfx('creak', { pitch: 1.5 }); E.wait(0.32); twig.detach(); twig.layer(0); plunge(twig, 1075, 330, 10, 0.3); pad.tw({ rot: 0 }, 0.6, 'elastic'); E.wait(0.5); // it tips like a plate
    bubbles(1075); E.wait(0.9); twig.set({ x: 990 }); twig.arms('down', 0); twig.face('deadpan', 0); pad.attach(twig, 'top', { dy: 16, scale: false }); pad.layer(3); padSw.t1 = E.t; twig.tw({ y: WY + 150 }, 0.3, 'back'); E.fx('splash', [990, WY], { s: 0.9 }); E.sfx('pop'); E.wait(0.6); // up again, with a new hat
    twig.fx('sweat', { anchor: 'mouth', n: 3 }); E.sfx('pfft', { gain: 0.6 }); E.wait(0.4); toCam(twig, 0.8);
    const log = E.prop('log', 1250, WY - 30, { size: 0.7 }); swim(log, { w: 180 }); log.set({ alpha: 0 }); log.tw({ alpha: 1 }, 0.4); log.tw({ x: 1180, y: WY + 50, size: 1 }, 1.3, 'out'); E.sfx('creak', { gain: 0.6 }); E.wait(0.7); twig.look(1, -0.2); twig.emote('!', 0.7); E.wait(0.7); // a log comes floating by
    thrash(twig, 0.7); twig.tw({ x: 1060 }, 0.7, 'lin'); E.wait(0.7); onto(log, { dx: -30, h: 150 }); twig.face('dizzy'); twig.voice('phew'); E.wait(0.7);
    E.music('heroic'); log.tw({ x: 1225 }, 1.6, 'io'); twig.face('star'); twig.look(mg[0]); twig.arms([40, 128]); E.cam.to({ x: 1250, y: 520, zoom: 1.2 }, 1.4); E.wait(1.7); // and it is going the right way!
    E.music('chase'); twig.face('scared', 0.08); twig.arms('out'); twig.tw({ gait: 1 }, 0.1); twig.tw({ walk: twig.v('walk') + 15 }, 2.5, 'in'); log.tw({ roll: -6 }, 2.5, 'in'); log.tw({ x: 770 }, 2.5, 'in'); E.sfx('roll', { dur: 2.5, gain: 0.6 }); twig.voice('scream', { dur: 1.0, dt: 1.0 }); E.cam.to({ x: 900, y: 530, zoom: 1 }, 2.3); E.mark('logroll'); E.wait(2.5); // until it starts to roll
    E.music(null); E.sfx('crash'); E.cam.shake(24, 0.4); E.fx('impact', [700, WY - 50]); twig.detach(); twig.layer(0); twig.tw({ gait: 0 }, 0.05); twig.face('shock', 0.05); twig.arcTo(HOME - 40, GY, 260, 0.6, { spin: -360 }); s1.tw({ y: s1.v('y') + 280 }, 1.2, 'in'); log.tw({ y: WY + 340 }, 1.5, 'in'); wide(0.6);
    E.wait(0.6); twig.set({ spin: 0 }); twig.flatten(); E.cam.shake(14, 0.3); bubbles(700, { n: 8 }); E.wait(1.0);
    E.mark('pass1'); E.music('zen'); drift(5.8); E.wait(0.8); twig.unflatten(); E.wait(0.55); twig.face('angry'); twig.arms('up', 0.12); E.wait(0.25);
    pad.detach(); pile(pad, { dur: 0.9, h: 330, spin: 720 }); twig.arms('down'); twig.voice('grumble', { dur: 0.6 }); E.wait(1.0); twig.face('oh'); watch(7); drip(twig, 3); E.wait(1.2); twig.face('deadpan'); E.wait(1.0); toCam(twig, 0.9); E.wait(0.4); // away goes the hat... onto somebody's head

    // =============== ACT 2: the tongue, and a vine ===============
    E.mark('act2'); s1.hide(); log.hide(); twig.face('think'); twig.look(mg[0]); E.wait(0.5); twig.emote('idea'); twig.face('scheme'); E.wait(1.0); E.music('scheme');
    twig.walkTo(EDGE, 0.5).w(0.15); E.cam.to({ x: 600, y: 620, zoom: 1.4 }, 0.4); twig.face('aim'); twig.set({ split: 1 }); twig.look(0.9, -0.4); E.wait(0.5); twig.tw({ split: 0 }, 0.1, 'big'); twig.sfx('blink'); E.wait(0.3);
    twig.tw({ lean: -0.32 }, 0.7, 'out'); twig.tw({ armL: 60, armR: 60 }, 0.3); E.sfx('drumroll', { dur: 0.7, gain: 0.6 }); E.music(null); E.wait(0.75);
    twig.tw({ lean: 0.25 }, 0.08, 'snap'); twig.face('happy', 0.05, 'lin', { mo: 0.8 }); tg.shoot([1452, 396], 0.22, { ease: 'out' }); E.sfx('zip'); E.cam.cut({ x: 1440, y: 400, zoom: 1.9 }); E.wait(0.22);
    tg.tip.jitter(4, 1.1); E.sfx('stretch'); E.wait(0.6); tg.tip.tw({ x: 1468, y: 391 }, 0.5, 'out'); E.sfx('stretch', { pitch: 1.3 }); mg[0].fx('sparkle', { n: 3, r: 60 }); E.wait(0.7); // too short. By a nose
    E.cam.cut({ x: 560, y: 650, zoom: 1.5 }); twig.face('strain'); twig.arms('down'); twig.tw({ lean: 0.5, x: EDGE + 50 }, 0.5); twig.jitter(4, 0.9); twig.fx('sweat', { anchor: 'head' }); E.sfx('squeak'); E.wait(0.9);
    twig.face('gulp', 0.06); E.wait(0.3); tg.limp(140); tg.tip.tw({ y: WY }, 0.45, 'in'); E.at(0.45, () => E.fx('splash', [1468, WY], { s: 0.5 })); twig.tw({ lean: 0 }, 0.2); plunge(twig, 620, 150, 30, 0.35); wide(0.4); E.wait(0.45); // and in he goes
    thrash(twig, 0.7); twig.face('dizzy'); tg.retract(0.6); E.sfx('rewind', { dur: 0.6 }); E.wait(0.7); out(twig, EDGE - 40); E.wait(0.6); twig.fx('sweat', { anchor: 'mouth', n: 3 }); E.sfx('pfft', { gain: 0.6 }); twig.shake(8, 0.5); E.wait(0.7);
    twig.look(0.6, -1); twig.face('oh'); E.wait(0.3); twig.emote('!', 0.8); vine.osc('rot', 5, 0.8, 1.4, { decay: 1 }); E.sfx('creak', { gain: 0.5 }); E.wait(0.9); twig.snicker(0.8); E.wait(0.9); // hello, vine
    E.music('tense'); twig.face('aim'); twig.tw({ lean: -0.25 }, 0.3); E.wait(0.4); tg.shoot(vine, 0.14, { anchor: 'tip' }); E.sfx('zip'); twig.tw({ lean: 0.15 }, 0.08); E.wait(0.14); tg.stick(vine, { anchor: 'tip' }); E.sfx('splat', { pitch: 1.5 }); vflo.squash(0.3, 0.3); E.wait(0.4);
    vine.tw({ rot: 15 }, 0.3, 'out'); twig.tw({ lean: -0.3 }, 0.3); E.sfx('stretch'); twig.face('grin'); E.wait(0.5); twig.walkTo(HOME, 0.6, { keepDir: true }); vine.tw({ rot: 21 }, 0.6); E.wait(0.7); twig.face('determined'); twig.tw({ lean: 0 }, 0.1);
    const pend = (a) => { const R = VL + 164 + 260 * Math.exp(-((a / 0.4) ** 2)); return [PV[0] + R * Math.sin(a), PV[1] + R * Math.cos(a) + 122]; }; // where Twig's feet are for a swing angle (the tongue stretches at the bottom)
    const swingTo = (a0, a1, dur, sp = 1.5) => { const n = 14, kx = [], ky = [], kr = [], kt = []; for (let i = 1; i <= n; i++) { const p = i / n, a = a0 + (a1 - a0) * (0.5 - 0.5 * Math.cos(Math.PI * p)), q = pend(a); kx.push([p * dur, q[0], 'lin']); ky.push([p * dur, q[1], 'lin']); kr.push([p * dur, -a * 57.3, 'lin']); kt.push([p * dur, -a * 24, 'lin']); } twig.keys('x', kx); twig.keys('y', ky); vine.keys('rot', kr); twig.keys('rot', kt); E.at(dur / 2 - 0.06, () => { splash(PV[0], sp); E.cam.shake(10, 0.25); twig.face('ouch', 0.05); E.sfx('whoosh', { gain: 0.5 }); }); E.wait(dur); };
    twig.runTo(EDGE + 20, 0.3, { scramble: false, skid: false }); E.wait(0.32); { const p0 = pend(-AP); twig.tw({ x: p0[0], y: p0[1], rot: AP * 24, lean: 0 }, 0.28, 'out'); vine.tw({ rot: AP * 57.3 }, 0.28, 'out'); } twig.arms('up'); E.sfx('jump'); E.music('polka'); twig.face('joy'); twig.voice('yay'); E.wait(0.28);
    E.mark('swing'); swingTo(-AP, AP, 1.2); twig.arms([40, 128]); twig.face('star'); twig.look(mg[0]); E.sfx('ting', { gain: 0.5 }); E.wait(0.2); // dunk... and SO close
    swingTo(AP, -AP, 1.2); twig.face('dizzy'); twig.fx('sweat', { anchor: 'head', n: 3 }); E.wait(0.15); twig.face('determined'); swingTo(-AP, AP + 0.07, 1.15);
    E.music(null); twig.arms([40, 128]); twig.face('strain'); mg[0].osc('rot', 9, 3, 0.9, { decay: 1 }); E.sfx('ting'); E.cam.to({ x: 1400, y: 470, zoom: 1.6 }, 0.15); E.mark('thumb'); E.wait(0.5); // a fingertip on it!
    twig.face('gulp', 0.06); twig.look(-1, -0.4); E.sfx('stretch', { pitch: 0.8 }); E.wait(0.35); wide(0.3); twig.voice('wah'); swingTo(AP + 0.07, -AP - 0.1, 1.1, 1.9); // but his tongue will not let go
    E.sfx('snap'); E.sfx('crack', { gain: 0.6 }); tg.off(); twig.face('shock', 0.05); twig.keys('rot', [[0.3, 0, 'out']]); twig.arcTo(HOME - 60, GY, 200, 0.55, { spin: -360 }); // until the vine does
    vflo.detach(); vflo.layer(0); vflo.tw({ x: 930, y: WY + 2 }, 1.2, 'io'); vflo.osc('rot', 20, 1.2, 1.2, { decay: 1 }); vine.tw({ y: WY - 10, sy: 0.04, rot: 0 }, 0.5, 'in'); E.at(0.5, () => { vine.hide(); splash(PV[0], 1.2); });
    E.wait(0.55); twig.set({ spin: 0 }); twig.arms('down'); twig.faint(); twig.fx('stars', { anchor: 'head', dur: 1.6 }); E.at(0.5, () => E.sfx('tweet', { gain: 0.5 })); E.wait(1.3);
    E.mark('pass2'); E.music('zen'); drift(5.8, 935, 960); E.wait(0.5); pile(vflo, { dur: 0.6, h: 170 }); E.wait(0.7); twig.getUp(); twig.face('dizzy'); E.wait(0.6); twig.face('oh'); watch(7); drip(twig, 3); E.wait(1.4); twig.face('deadpan'); E.wait(1.2); twig.voice('sigh'); E.wait(1.0); // a flower for the pile

    // =============== ACT 3: the good ship Coconut ===============
    E.mark('act3'); twig.face('think'); E.wait(0.4); twig.emote('idea'); twig.face('scheme'); E.wait(1.0); E.music('polka');
    const boat = E.prop('boat', 668, WY + 46, { hide: true }); swim(boat, { w: 186 });
    twig.runTo(EDGE - 10, 0.3, { skid: false }); E.wait(0.6); twig.hide();
    for (let i = 0; i < 7; i++) E.at(i * 0.22, () => { E.fx('poof', [540 + hash(i) * 280, WY - 60 - hash(i + 3) * 170], { s: 1.4 }); E.sfx(['bonk', 'click', 'scratch', 'clang', 'pop', 'bonk', 'ding'][i], { gain: 0.6, pitch: 0.9 + 0.08 * i }); if (i % 2) E.fx('debris', [660, WY - 80], { col: '#8a5a3c', n: 5 }); });
    E.wait(0.8); boat.show(); boat.osc('rot', 2.2, 0.45, 14); E.wait(0.85);
    twig.show(); twig.set({ x: EDGE - 50 }); twig.turn('right'); twig.face('smug'); twig.arms('hips'); E.music(null); E.sfx('tada', { gain: 0.5 }); E.wait(1.0);
    { const d = boat.anchor('deck', E.t + 0.5); twig.arms('down'); twig.arcTo(d[0], d[1], 170, 0.5, { land: false }); E.sfx('jump'); E.wait(0.5); } twig.attach(boat, 'deck', { scale: false }); twig.layer(-3); boat.squash(0.12, 0.5); boat.osc('y', 10, 1.6, 0.9, { decay: 1 }); E.sfx('thud', { gain: 0.5 }); E.fx('ring', [668, WY + 6], { flat: true, s: 1.3, col: '#e6f8ff' }); twig.face('happy'); E.wait(0.8); // all aboard
    twig.arms([12, 160]); twig.look(0, -0.6); E.sfx('tick'); E.wait(0.7); twig.face('deadpan'); twig.arms('down'); E.wait(0.5); // not a breath of wind
    twig.face('whistle'); twig.arms([12, 150]); E.sfx('whistleUp', { pitch: 1.5, gain: 0.4 }); tot.detach(); tot.show(); tot.set({ x: 2150, y: 230, gait: 1 }); tot.layer(6000); tot.turn('left'); tot.moveTo(425, WY - 290, 1.3, 'io'); E.sfx('tweet', { gain: 0.6 }); E.wait(1.4); tot.turn('right'); tot.osc('y', 10, 1.5, 6); // a whistle for the crew
    twig.turn('left'); twig.arms([12, 110]); twig.face('whistle', 0.1); E.fx('lines', [560, WY - 250], { dir: -1, len: 90 }); E.wait(0.7); tot.emote('?', 0.7); E.wait(0.8); tot.emote('idea', 0.7); twig.turn('right'); twig.arms('down'); twig.face('grin'); E.wait(0.8);
    tot.grow(1.5, 0.5); E.sfx('inflate', { gain: 0.5, pitch: 1.4 }); E.wait(0.55); tot.face('whistle'); E.sfx('wind', { dur: 2.6, gain: 0.7 }); for (let i = 0; i < 8; i++) E.at(i * 0.3, () => E.fx('lines', [tot.T('x').at(E.t) + 110, WY - 300 + (i % 3) * 30], { dir: 1, len: 110 })); // Tot blows
    boat.tw({ puff: 1 }, 0.2); boat.tw({ x: 930 }, 2.6, 'io'); tot.tw({ x: 687, size: 1 }, 2.6, 'io'); E.music('heroic'); twig.face('joy'); twig.arms([12, 92]); E.cam.to({ x: 900, y: 540, zoom: 1.2 }, 2.6); E.mark('sail'); E.wait(2.7);
    E.music(null); boat.tw({ puff: 0 }, 0.4); tot.face('dizzy'); { const a = boat.anchor('mast', E.t + 0.5); tot.moveTo(a[0], a[1], 0.5, 'io'); } E.wait(0.5); tot.set({ gait: 0 }); tot.attach(boat, 'mast', { scale: false }); tot.layer(4); tot.squash(0.25, 0.3); tot.bounce(6, 4, 1.2); twig.face('oh'); twig.arms('down'); E.wait(0.8); // out of puff, in the middle of the river
    twig.turn('left'); twig.face('angry'); twig.arms([12, 110]); twig.voice('mumble', { dur: 0.6 }); E.wait(0.8); tot.face('angry'); E.wait(0.4); tot.grow(2.1, 0.8); tot.tw({ red: 0.4 }, 0.8); E.sfx('inflate', { gain: 0.7, pitch: 0.8 }); E.sfx('drumroll', { dur: 0.8, gain: 0.5 }); twig.face('gulp'); twig.arms('down'); E.wait(0.9); // all right then: a BIG one
    E.sfx('boom', { gain: 0.5 }); E.sfx('wind', { dur: 2.2 }); E.cam.shake(18, 0.4); tot.detach(); tot.launch(-1000, { poof: false, twinkle: false, sfx: 'whoosh' }); twig.face('scared', 0.05); twig.voice('scream', { dur: 1.6 }); twig.arms('out'); boat.tw({ puff: 1 }, 0.1); E.mark('spin');
    { let bd = 1; for (const each of [0.5, 0.42, 0.34, 0.28, 0.26, 0.3]) { const k = [[each / 2, 0.06, 'in'], [each, 1, 'out']]; boat.keys('sx', k); twig.keys('sx', k); E.at(each / 2, () => { bd = -bd; boat.turn(bd > 0 ? 'right' : 'left'); E.sfx('whoosh', { gain: 0.5, pitch: 1.2 }); E.fx('ring', [930, WY + 6], { flat: true, s: 1.5, col: '#e6f8ff' }); }); E.wait(each); } } // round and round and round
    boat.tw({ puff: 0 }, 0.4); boat.osc('rot', 7, 1.3, 1.6, { decay: 1 }); twig.face('dizzy'); twig.arms('down'); twig.osc('rot', 8, 1.5, 1.4); skin(twig, 'leaf', 0.4); E.wait(1.5); skin(twig, 'green', 0.4); E.wait(0.4);
    E.sfx('pop', { pitch: 1.3 }); boat.set({ leak: 1 }); E.sfx('drip'); twig.look(0.5, 1); twig.face('oh'); E.wait(0.7); E.sfx('pop', { pitch: 1.5 }); boat.set({ leak: 2 }); twig.turn('left'); E.wait(0.5); E.sfx('pop', { pitch: 1.7 }); boat.set({ leak: 3 }); twig.turn('right'); twig.face('scared'); twig.voice('eek'); boat.tw({ y: WY + 76 }, 1.2, 'lin'); E.wait(0.7); // one leak, two leaks, three
    const cup = E.prop('flower', 0, 0, { color: '#ffd23f', size: 0.8 }); twig.hold(cup, 'R', { arm: 110 }); cup.pop(0.8, 0.2); E.sfx('ding'); twig.face('determined'); E.wait(0.5); // bail! With a buttercup
    E.music('chase'); E.cam.to({ x: 960, y: 640, zoom: 1.5 }, 0.4); twig.face('strain'); twig.osc('armR', 40, 5, 3.0); for (let i = 0; i < 12; i++) E.at(i * 0.25, () => { E.fx('sweat', [1100, WY - 230], { n: 1 }); E.sfx('drip', { pitch: 1 + (i % 4) * 0.15, gain: 0.5 }); }); boat.tw({ y: WY + 112 }, 3.0, 'lin'); E.mark('bail'); E.wait(3.0);
    E.music(null); twig.face('dizzy'); twig.voice('phew'); E.wait(0.6); twig.look(0.7, 0.2); E.wait(0.5); twig.face('deadpan'); toCam(twig, 1.0);
    twig.arms([150, 120]); twig.face('determined'); E.sfx('horn', { gain: 0.4, pitch: 0.8 }); boat.tw({ y: WY + 476 }, 2.3, 'in'); boat.set({ leak: 0 }); E.sfx('slideDown', { gain: 0.4 }); E.mark('salute'); // the captain goes down with his ship
    E.at(1.0, () => { cup.detach(); cup.layer(0); cup.set({ x: 1060, y: WY + 2, rot: 0 }); cup.osc('rot', 8, 0.6, 5); cup.osc('y', 3, 0.7, 5); }); E.wait(1.5); bubbles(970); E.wait(0.9); bubbles(970, { pitch: 0.7, n: 8 }); E.wait(0.8);
    twig.detach(); twig.layer(0); boat.hide(); twig.set({ x: 970, sx: 1 }); twig.turn('left'); twig.face('scared', 0); twig.arms('up', 0); splash(970, 1.5); twig.arcTo(900, WY + 130, 290, 0.6, { land: false }); twig.voice('gasp'); E.wait(0.6); wide(0.5);
    thrash(twig, 1.3); twig.tw({ x: 620 }, 1.3, 'lin'); E.wait(1.3); out(twig, EDGE - 80); E.wait(0.6); twig.turn('right'); twig.face('dizzy'); drip(twig, 3); E.wait(0.7);
    E.mark('pass3'); E.music('zen'); totHome(); drift(5.8, 960, 990); E.wait(0.5); pile(cup, { dur: 0.6, h: 170 }); twig.face('oh'); watch(8); E.wait(2.2); twig.face('deadpan'); E.wait(1.3); toCam(twig, 0.9); E.wait(0.4);

    // =============== ACT 4: the water-coloured chameleon ===============
    E.mark('act4'); twig.turn('left'); twig.look(1, 0); twig.face('think'); E.wait(0.5); twig.emote('idea'); twig.face('scheme'); E.wait(1.0); E.music('scheme');
    twig.walkTo(190, 0.6).w(0.1); twig.arms('reach'); twig.face('strain'); twig.tw({ lean: -0.3 }, 0.3); reeds[1].osc('rot', 6, 4, 0.6); E.sfx('stretch'); E.wait(0.6); // one reed, please
    const reed = E.prop('reed', 0, 0); reeds[1].hide(); twig.hold(reed, 'R', { arm: 60 }); E.sfx('pop'); E.fx('debris', [90, GY - 380], { col: '#7a4a2a', n: 7 }); twig.tw({ lean: 0 }, 0.3, 'elastic'); twig.face('grin'); E.wait(0.6);
    twig.turn('right'); twig.arms('down'); reed.attach(twig, 'mouth', { dy: 8, scale: false }); reed.layer(3); twig.face('whistle'); E.wait(0.3); E.sfx('horn', { pitch: 2.2, gain: 0.35 }); { const a = reed.anchor('top'); E.fx('poof', [a[0], a[1] - 10], { s: 0.4 }); } twig.squash(-0.1, 0.3); E.wait(0.7); // toot: it works
    twig.walkTo(EDGE, 0.8).w(0.15); twig.shake(5, 0.7, 22); E.sfx('kettle', { dur: 0.7, gain: 0.5 }); E.wait(0.7); skin(twig, 'blue', 0.1); E.sfx('ding'); twig.squash(-0.2, 0.3); twig.fx('sparkle', { n: 6, r: 150 }); E.wait(0.5); twig.look(0, 1); E.wait(0.5); twig.look(1, 0.6); E.wait(0.5); toCam(twig, 0.6); // blue, like the river. Nobody will see a thing
    E.music(null); plunge(twig, 650, 330, 110, 0.5, 1.0); E.wait(1.2); bubbles(650, { n: 3 }); E.wait(0.5); E.mark('reed');
    const march = (x1, dur, up) => { const x0 = twig.v('x'), n = Math.round(dur / 0.4); twig.tw({ x: x1 }, dur, 'lin'); twig.osc('y', 8, 2.5, dur); for (let i = 0; i < n; i++) E.at(i * 0.4, () => { E.sfx('pizz', { midi: 50 + [0, 3, 5, 7][up ? i % 4 : 3 - (i % 4)], gain: 0.7 }); E.fx('ring', [x0 + ((x1 - x0) * i) / n, WY + 4], { flat: true, s: 0.45, col: '#e6f8ff', dur: 0.6 }); if (i % 2) E.sfx('bubble', { gain: 0.3, pitch: 1.4 }); }); E.wait(dur); };
    E.cam.to({ x: 900, y: 600, zoom: 1.25 }, 1.0); march(1000, 3.2, true); // only a reed, walking across the river
    reed.osc('rot', 16, 0.9, 1.6); E.wait(1.7); bubbles(1000); E.wait(0.5);
    tot.detach(); tot.show(); tot.set({ x: 1950, y: 260, gait: 1 }); tot.turn('left'); tot.layer(6000); { const a = reed.anchor('top', E.t + 1.1); tot.moveTo(a[0], a[1], 1.1, 'io'); } E.sfx('tweet', { gain: 0.6 }); E.wait(1.1); tot.set({ gait: 0 }); tot.attach(reed, 'top', { scale: false }); tot.layer(4); tot.squash(0.2, 0.3); E.sfx('pop'); E.mark('perch'); E.wait(0.9); // what a nice perch
    twig.jitter(5, 1.1); E.sfx('squeak'); E.at(0.35, () => E.sfx('squeak', { pitch: 1.2 })); E.at(0.7, () => E.sfx('squeak', { pitch: 1.4 })); bubbles(1000, { n: 9 }); tot.face('oh'); tot.look(0, 1); E.wait(1.1);
    twig.keys('x', [[0.3, 1100, 'io'], [0.6, 900, 'io'], [0.9, 1090, 'io'], [1.2, 950, 'io']]); E.sfx('scramble'); E.at(0.5, () => E.sfx('scramble', { pitch: 1.2 })); tot.face('joy'); for (let i = 0; i < 4; i++) E.at(i * 0.3, () => bubbles(twig.T('x').at(E.t), { n: 4 })); E.wait(1.2);
    twig.face('shock', 0); twig.arms('up', 0); twig.set({ red: 0.9 }); twig.tw({ y: WY - 170 }, 0.22, 'out'); splash(950, 1.7); E.cam.shake(14, 0.3); tot.detach(); tot.set({ gait: 1 }); tot.layer(6000); tot.tw({ x: 1150, y: WY - 560 }, 0.4, 'out'); tot.voice('squawk'); twig.voice('gasp', { gain: 1 }); E.mark('gasp'); E.wait(0.3); // AIR!
    twig.osc('y', 8, 3, 0.5); twig.tw({ red: 0 }, 0.5); E.wait(0.55); twig.tw({ y: WY + 330 }, 0.3, 'in'); E.at(0.24, () => splash(950, 1.2)); E.wait(0.7); tot.emote('?', 0.8); tot.face('oh');
    reed.osc('rot', 22, 1.5, 1.0); E.wait(0.5); reed.fx('emote', { anchor: 'top', sym: '?', dur: 0.9 }); E.wait(0.9); E.at(1.2, () => { tot.turn('right'); tot.moveTo(2200, 180, 1.3, 'in'); }); // now... which way was it?
    E.music('sneak'); march(650, 2.8, false); E.music(null);
    twig.turn('left'); twig.face('joy', 0); twig.arms('down', 0); out(twig, EDGE - 60, 0.5); E.cam.to({ x: 400, y: 620, zoom: 1.45 }, 0.5); E.wait(0.6); twig.hold(reed, 'R', { arm: 150 }); E.sfx('tada', { gain: 0.6 }); twig.cheer(1.0); E.mark('wrongbank'); E.wait(1.2); // made it!
    twig.hold(reed, 'R', { arm: 40 }); twig.look(1, -0.6); twig.face('yum'); E.wait(0.7); twig.face('oh'); twig.emote('?', 0.8); E.wait(0.9); twig.turn('right'); twig.look(mg[0]); wide(0.5); E.wait(0.5); E.sfx('fail'); twig.face('shock', 0.1, 'big'); E.wait(1.1); // ...where are the mangoes?
    twig.face('deadpan'); toCam(twig, 1.0); skin(twig, 'green', 0.4); E.sfx('pfft', { gain: 0.6 }); E.wait(0.5);
    E.mark('pass4'); E.music('zen'); totHome(); drift(5.8); E.wait(0.9); twig.face('angry'); twig.tw({ armR: 165 }, 0.12); E.wait(0.15); reed.detach(); reed.tw({ size: 0.32 }, 0.8); pile(reed, { dur: 0.8, h: 380, spin: 360 }); twig.arms('down'); E.sfx('whoosh'); twig.voice('grumble', { dur: 0.6 }); E.wait(0.9); twig.face('oh'); watch(7); E.wait(1.2); twig.face('deadpan'); E.wait(1.6); twig.voice('sigh'); E.wait(0.8); // and there goes the reed

    // =============== ACT 5: the springy palm ===============
    E.mark('act5'); twig.turn('left'); twig.look(0.6, -0.8); palm.osc('bend', 0.07, 0.6, 1.6); E.sfx('creak', { gain: 0.4 }); E.wait(0.8); twig.emote('idea'); twig.face('scheme'); E.wait(0.9); twig.think(thPalm, 1.8, { side: 1 }); E.wait(2.0);
    E.music('scheme'); { const a = palm.anchor('tip', E.t + 0.84); twig.jumpTo(a[0], a[1], 130, 0.7); E.sfx('scramble'); E.wait(0.84); } twig.attach(palm, 'tip', { scale: false, rot: false }); twig.layer(3); twig.turn('right'); twig.face('oh'); twig.arms('out');
    palm.tw({ bend: 0.5 }, 0.9, 'bounce'); E.sfx('creak'); E.cam.to({ x: 900, y: 430, zoom: 0.92 }, 0.8); E.wait(1.1); twig.face('grin'); twig.look(mg[0]); E.wait(0.6); // a springboard!
    E.music('tense'); palm.keys('bend', [[0.3, 0.78, 'in'], [0.7, 0.3, 'out'], [1.0, 0.88, 'in'], [1.45, 0.14, 'out'], [1.85, 1.06, 'in']]); E.at(0.3, () => E.sfx('boing')); E.at(1.0, () => E.sfx('boing', { pitch: 1.15 })); twig.face('happy'); E.at(1.0, () => twig.face('joy')); E.wait(1.85);
    E.music(null); twig.face('determined'); twig.arms('down'); E.sfx('stretch'); E.sfx('drumroll', { dur: 0.6, gain: 0.6 }); palm.jitter(3, 0.6); E.mark('spring'); E.wait(0.65);
    const coco = E.prop('coco', 0, 0, { hide: true }); swim(coco, { w: 46 }); { const a = palm.anchor('tip'); coco.set({ x: a[0], y: a[1] + 30 }); coco.show(); palm.set({ nut: 0 }); coco.tw({ x: 1090, y: -420 }, 0.7, 'out'); }
    palm.keys('bend', [[0.1, -0.4, 'snap'], [0.9, 0, 'elastic']]); twig.detach(); twig.layer(0); twig.face('joy', 0.05); twig.arms('up'); twig.tw({ x: 985, y: 190 }, 0.85, 'out'); twig.spinBy(2, 0.85, 'out'); E.sfx('spring'); E.sfx('whistleUp', { gain: 0.6 }); twig.voice('yay'); E.cam.to({ x: 1040, y: 380, zoom: 0.96 }, 0.7); E.wait(0.9); // BOING
    twig.set({ spin: 0 }); twig.face('star'); twig.look(mg[0]); twig.osc('y', 8, 1.2, 4.6); E.sfx('ting', { gain: 0.5 }); E.mark('hang'); E.wait(0.8); // up... and stop. Right in the middle
    twig.face('strain'); twig.tw({ lean: 0.3 }, 0.2); twig.tw({ armL: 90, armR: 90 }, 0.1); twig.osc('armL', 70, 3.5, 1.4); twig.osc('armR', 70, 3.5, 1.4, { ph: 3.1 }); twig.tw({ x: 1040 }, 1.4, 'lin'); for (let i = 0; i < 5; i++) E.at(i * 0.28, () => E.sfx('swish', { gain: 0.5, pitch: 1 + i * 0.05 })); E.wait(1.5); // he swims for it
    twig.arms('down'); twig.tw({ lean: 0 }, 0.2); twig.face('oh'); twig.look(0, 1); E.sfx('tick'); E.wait(0.7); twig.face('deadpan'); toCam(twig, 0.9); twig.face('gulp', 0.1); twig.wave(0.6); E.wait(0.7);
    E.sfx('fall', { gain: 0.6 }); twig.tw({ y: WY + 340 }, 0.42, 'in'); wide(0.3); E.wait(0.4); splash(1040, 2.8); E.sfx('boom', { gain: 0.5 }); E.cam.shake(34, 0.5); for (const dx of [-190, 170, -70]) E.fx('splash', [1040 + dx, WY], { s: 1.5 }); E.mark('kersplash'); E.wait(1.1);
    twig.arms('down'); twig.face('dizzy', 0); twig.tw({ y: WY + 130 }, 0.4, 'back'); E.fx('splash', [1040, WY], { s: 0.9 }); E.sfx('pop'); E.wait(0.5); twig.fx('sweat', { anchor: 'mouth', n: 3 }); E.sfx('pfft', { gain: 0.6 }); E.wait(0.6);
    coco.set({ x: 1040, y: -300 }); E.sfx('fall', { gain: 0.5 }); twig.look(0, -1); coco.tw({ y: WY - 150 }, 0.4, 'in'); E.wait(0.4); E.sfx('bonk'); E.fx('impact', [1040, WY - 150], { s: 0.6 }); twig.face('ko', 0.04); twig.tw({ y: WY + 300 }, 0.15, 'out'); coco.arcTo(930, WY + 22, 170, 0.5, { land: false }); E.at(0.5, () => { E.fx('splash', [930, WY], { s: 0.6 }); coco.osc('y', 4, 0.8, 5); }); E.wait(0.6); twig.tw({ y: WY + 130 }, 0.5, 'back'); twig.face('dizzy'); twig.fx('stars', { anchor: 'head', dur: 1.2, n: 3 }); E.wait(0.9); // and the coconut
    E.mark('pass5'); E.music('zen'); totHome(); drift(6.2, 730, 750); twig.osc('y', 6, 0.6, 9); twig.face('deadpan'); E.wait(0.6); pile(coco, { dur: 0.6, h: 190 }); watch(11); drip(twig, 4, 0.8); E.wait(5.2); twig.face('sad'); twig.voice('sigh'); E.wait(1.0); // soaked, in the middle of the river, watching him float away
    E.music(null); twig.turn('left'); twig.doubleTake({ mark: false }); E.wait(1.3); twig.arms('down'); twig.emote('idea'); E.wait(0.8); twig.think(thFerry, 2.0); E.wait(2.2); twig.snicker(0.9); E.wait(1.0); // ...wait a minute

    // =============== THE FERRY ===============
    E.mark('ferry'); E.music('stroll'); thrash(twig, 1.5); twig.tw({ x: 620 }, 1.5, 'lin'); E.wait(1.5); out(twig, EDGE, 0.5); E.wait(0.6); twig.turn('right'); twig.shake(8, 0.5); twig.fx('sweat', { anchor: 'head', n: 3 }); E.wait(0.6);
    E.music(null); twig.face('whistle'); twig.arms('hips'); twig.look(0.3, -0.7); for (let i = 0; i < 3; i++) E.at(i * 0.5, () => { E.sfx('tick'); twig.hop(1, 14, 0.2); }); E.wait(1.6); // waiting for the boat
    boulder.show(); boulder.face('zen', 0); boulder.arms([80, 80], 0); bAt(770, 815, 0.88); boulder.voice('hum', { gain: 0.45 }); E.music('zen'); bTo(770, WY, 1, 2.8, 'out'); boulder.osc('y', 6, 0.6, 2.8); twig.face('happy'); twig.look(boulder); twig.arms([12, 110]); E.cam.to({ x: 800, y: 440, zoom: 1 }, 2.6); E.wait(2.9); // taxi!
    { const seat = st.top(), a = seat.anchor('top', E.t + 0.69); tot.detach(); tot.set({ gait: 1 }); tot.layer(6000); tot.tw({ y: tot.v('y') - 340, x: tot.v('x') + 120 }, 0.4, 'out'); tot.face('oh'); twig.arms('down'); twig.face('joy'); twig.jumpTo(a[0], a[1], 240, 0.55); E.wait(0.69); twig.attach(seat, 'top', { scale: false }); twig.layer(4); twig.turn('left'); seat.squash(0.25, 0.4); }
    E.music(null); E.sfx('boing', { pitch: 0.8 }); boulder.squash(0.12, 0.5); boulder.osc('y', 14, 1.2, 1.0, { decay: 1 }); st.wobble(7, 1.3); E.fx('ring', [770, WY + 6], { flat: true, s: 2, col: '#e6f8ff' }); twig.arms('out'); twig.face('scared'); E.mark('aboard'); E.wait(1.0);
    { const a = twig.anchor('top', E.t + 0.5); tot.tw({ x: a[0], y: a[1] }, 0.5, 'io'); E.wait(0.5); tot.set({ gait: 0 }); tot.attach(twig, 'top', { scale: false }); tot.layer(5); tot.squash(0.2, 0.3); tot.face('happy'); twig.squash(0.12, 0.3); E.sfx('pop'); }
    boulder.face('chill', 0.3); boulder.tw({ ly: -1, lx: 0 }, 0.2); boulder.emote('?', 0.9); twig.arms('down'); twig.face('grin'); E.wait(1.1); boulder.voice('hmm', { gain: 0.7 }); boulder.face('zen', 0.4, 'io'); E.wait(0.7); // something new on the pile. Oh well
    twig.arms([92, 12]); twig.face('determined'); E.wait(0.5); tot.face('joy'); tot.hop(2, 16, 0.2); E.sfx('tweet'); E.sfx('horn', { gain: 0.5, pitch: 1.2 }); E.wait(0.7); // that way, captain!
    E.mark('voyage'); E.music('voyage'); boulder.turn('right'); twig.turn('right'); tot.turn('right'); twig.arms([12, 92]); bTo(1185, WY, 1, 8, 'io'); boulder.osc('y', 6, 0.6, 8); st.wobble(3, 8); E.cam.to({ x: 1080, y: 420, zoom: 1 }, 8, 'io');
    E.wait(1.4); twig.arms('hips'); twig.face('smug'); E.wait(1.0); twig.wave(1.2); twig.face('happy'); E.wait(1.5); toCam(twig, 1.0); boulder.fx('sweat', { anchor: 'mouth', n: 3 }); E.sfx('pfft', { gain: 0.4 }); tot.hop(1, 16, 0.2); E.sfx('horn', { gain: 0.4, pitch: 1.2 }); E.wait(1.3); twig.face('zen', 0.4); twig.arms([150, 150], 0.4); twig.voice('aww'); E.wait(1.8); // a slow, proud voyage
    E.music(null); E.sfx('thud', { gain: 0.6 }); boulder.squash(0.08, 0.4); st.wobble(7, 1.0); twig.face('oh', 0.08); twig.arms('down'); E.wait(0.6);
    tot.detach(); tot.set({ gait: 1 }); tot.layer(6000); tot.tw({ y: tot.v('y') - 120 }, 0.3, 'out'); twig.detach(); twig.layer(0); twig.turn('right'); twig.set({ rot: 0 }); twig.jumpTo(1570, GY, 190, 0.6); E.cam.to({ x: 1480, y: 470, zoom: 1 }, 0.8); E.wait(0.5);
    { const top = st.top(), a = top.anchor('top', E.t + 0.5); tot.tw({ x: a[0], y: a[1] }, 0.5, 'io'); E.at(0.5, () => { tot.set({ gait: 0 }); tot.attach(top, 'top', { scale: false }); tot.layer(4); tot.squash(0.2, 0.3); tot.turn('right'); }); }
    E.wait(0.4); E.sfx('tada', { gain: 0.6 }); twig.cheer(1.0); E.mark('landed'); E.wait(1.3);

    // =============== THE TWIST: still out of reach ===============
    E.mark('twist'); twig.look(mg[1]); twig.face('yum'); twig.walkTo(1622, 0.3).w(0.2); E.music('scheme');
    for (const [k, h] of [[0, 62], [1, 92], [2, 38]]) { twig.arms('up'); twig.face('strain'); twig.jumpTo(1622, GY, h, 0.46); E.at(0.37, () => { E.sfx('swish', { pitch: 1 + k * 0.12 }); if (k === 1) { mg[1].osc('rot', 7, 4, 0.6, { decay: 1 }); E.sfx('ting', { gain: 0.5 }); } }); E.wait(0.8 + k * 0.1); } // hop. Hop. ...hop
    E.music(null); twig.arms('down'); twig.face('dizzy'); twig.voice('phew'); E.wait(0.7); twig.face('aim'); twig.look(0.2, -1); tg.shoot([1650, GY - 190], 0.3, { ease: 'out', slack: 70, sfx: false }); E.sfx('pfft', { gain: 0.6 }); E.wait(0.6); tg.limp(150); tg.tip.tw({ y: GY - 20 }, 0.4, 'in'); E.wait(0.7); tg.retract(0.3); E.wait(0.4); // even his tongue has had enough
    E.music('sad'); twig.face('cry', 0.2); twig.voice('whimper'); twig.faint({ face: false }); E.wait(1.6);
    boulder.face('chill', 0.3); boulder.look(twig); boulder.sfx('blink'); E.wait(0.9); boulder.voice('hmm', { gain: 0.7 }); E.wait(0.5); E.music(null);
    E.cam.to({ x: 1440, y: 470, zoom: 0.95 }, 0.8); boulder.arms('down'); boulder.tw({ y: WY + 20 }, 1.0, 'io'); E.sfx('splash', { gain: 0.6 }); E.fx('splash', [1185, WY], { s: 1.7 }); st.wobble(5, 3.6); E.wait(1.0); // out he comes
    boulder.layer(-100); boulder.walkTo(1545, 2.4); boulder.keys('y', [[1.2, WY + 20, 'lin'], [1.8, GY, 'io']]); E.at(1.9, () => boulder.set({ wl: 0 })); for (let i = 0; i < 4; i++) E.at(0.3 + i * 0.6, () => E.cam.shake(8, 0.2)); drip(boulder, 4, 0.6); E.wait(2.6);
    boulder.face('zen', 0.3); E.wait(0.4); boulder.tw({ x: 1495 }, 0.45, 'out'); E.sfx('windup', { gain: 0.5, pitch: 0.7 }); E.wait(0.5); boulder.tw({ x: 1566 }, 0.09, 'snap'); E.wait(0.09); // and gives the tree one little bump
    E.sfx('thud'); E.sfx('bonk', { pitch: 0.6, gain: 0.6 }); E.cam.shake(24, 0.4); tree.osc('rot', 2.2, 6, 0.9, { decay: 1 }); E.fx('debris', [TX - 100, 250], { col: '#2f9a4f', n: 14, s: 1.2 }); E.fx('impact', [1760, GY - 260]); boulder.tw({ x: 1545 }, 0.3, 'elastic'); st.wobble(6, 1.2); E.mark('bump');
    twig.getUp(); twig.face('scared', 0.08); twig.voice('eek'); E.wait(0.35); twig.runTo(1965, 0.4, { scramble: false }); E.cam.to({ x: 1493, y: 360, zoom: 0.9 }, 0.7); E.wait(0.7); twig.turn('left'); twig.face('oh'); twig.look(mg[1]); // Twig is shaken awake, and gets out of the way
    mg.forEach((m, i) => { m.osc('rot', 10, 6, 0.3); E.wait(0.3); pile(m, { dur: 0.42, h: 20, sfx: 'pop' }); E.at(0.42, () => twig.look(m)); E.wait(0.72); }); E.mark('mangopile'); // plop, plop, plop
    E.wait(0.3); twig.take('shock', { mark: false }); E.wait(1.0); twig.face('deadpan'); toCam(twig, 1.0);
    boulder.face('chill', 0.3); boulder.look(twig); E.wait(0.5); twig.face('plead', 0.3); twig.look(boulder); E.music('sad'); E.wait(1.1); boulder.face('smile', 0.4); boulder.nod(); E.music(null); E.wait(0.8);
    { const m = st.items.pop(); tot.detach(); tot.set({ gait: 1 }); tot.layer(6000); tot.tw({ y: tot.v('y') - 90 }, 0.25, 'out'); E.sfx('tweet'); m.detach(); m.layer(2000); twig.tw({ armR: 70 }, 0.3); const h = twig.anchor('handR', E.t + 0.8); m.arcTo(h[0], h[1] + 50, 130, 0.8, { land: false, spin: 360 }); twig.face('oh'); twig.look(m);
      E.wait(0.8); m.set({ spin: 0 }); twig.hold(m, 'R', { dy: 48 }); twig.squash(0.15, 0.3); E.sfx('pop'); const top = st.top(), a = top.anchor('top', E.t + 0.4); tot.tw({ x: a[0], y: a[1] }, 0.4, 'io'); E.at(0.4, () => { tot.set({ gait: 0 }); tot.attach(top, 'top', { scale: false }); tot.layer(4); tot.squash(0.2, 0.3); }); } // Tot kicks one down: this one is yours
    twig.face('love', 0.2); E.music('love'); E.cam.to({ x: 1760, y: 520, zoom: 1.2 }, 1.0); E.wait(1.3); twig.face('happy', 0.1, 'big', { mo: 1.3 }); E.wait(0.25); E.sfx('chomp'); twig.face('yum', 0.1); E.sfx('munch'); twig.bounce(8, 5, 0.6); E.wait(0.9); boulder.laugh(1.1, { face: 'laugh' }); twig.cheer(1.0); E.mark('share'); E.wait(1.4);

    // =============== SUNSET: the ferry home ===============
    E.mark('sunset'); E.scene('river', { time: 'sunset', tr: 'fade' }); E.music('chill');
    E.prop('ftree', TX, GY + 10).layer(-300); E.prop('palm', 170, GY + 6, { nut: 0 }).layer(-200); E.prop('reed', 26, GY + 34, { cat: true, size: 0.8 });
    const b2 = E.add('boulder', 1190, WY + D, { face: 'zen' }); b2.set({ wl: WY }); b2.arms([80, 80], 0); swim(b2, { wl: (s) => s.val('wl'), w: 250, z: 5000, time: 'sunset', front: true });
    const p2 = E.prop('pad', 0, 0); p2.attach(b2, 'top', { scale: false }); p2.layer(3);
    const t2 = E.add('twig', 0, 0, { face: 'zen' }); t2.attach(p2, 'top', { dx: 125, dy: -92, scale: false }); t2.set({ rot: -90 }); t2.layer(4); t2.arms([40, 40], 0); swim(t2, { time: 'sunset', front: true });
    const m2 = E.prop('mango', 0, 0); m2.attach(t2, 'center', { dx: 92, rot: false, scale: false }); m2.layer(5);
    const tot2 = E.add('tot', 0, 0, { face: 'happy' }); tot2.attach(m2, 'top', { scale: false }); tot2.layer(6);
    b2.tw({ x: 800 }, 13.5, 'lin'); b2.osc('y', 6, 0.5, 13.5); E.cam.cut({ x: 1100, y: 520, zoom: 1.3 }); E.cam.to({ x: 900, y: 500, zoom: 1.08 }, 13.5, 'io'); E.wait(1.8); t2.voice('aww'); E.wait(1.0); // home, the easy way
    tot2.look(0, 1); E.wait(0.4); tot2.squash(0.3, 0.3); E.sfx('chomp', { pitch: 1.6, gain: 0.5 }); m2.squash(0.15, 0.3); E.wait(0.5); t2.face('sus', 0.15); E.wait(0.6); tot2.face('whistle'); tot2.look(1, -0.5); E.sfx('whistleUp', { pitch: 1.8, gain: 0.25 }); E.wait(0.9); t2.face('smile', 0.3); tot2.face('happy'); E.wait(0.5); // who nibbled that?
    b2.face('happy', 0.3, 'io', { mo: 1.4, mw: 1.2 }); b2.voice('ooh', { gain: 0.7 }); b2.tw({ ly: -1, lx: 0 }, 0.2); E.wait(0.7); t2.face('grin'); t2.tw({ armR: 120 }, 0.15, 'back'); // one for the ferryman
    { const pc = E.prop('mango', 0, 0, { size: 0.5 }), a = m2.anchor('center'), mo = b2.anchor('mouth', E.t + 0.7); pc.layer(6000); pc.set({ x: a[0], y: a[1] }); pc.arcTo(mo[0], mo[1] + 30, 260, 0.7, { land: false, spin: 540 }); E.sfx('pop'); m2.tw({ size: 0.78 }, 0.2); E.wait(0.7); pc.hide(); }
    b2.face('yum', 0.1); E.sfx('gulp'); b2.squash(0.1, 0.4); t2.arms([40, 40]); E.wait(0.6); E.sfx('munch'); b2.bounce(5, 5, 0.6); E.wait(0.9); b2.face('zen', 0.4, 'io'); t2.face('zen', 0.4, 'io'); E.fx('hearts', b2, { anchor: 'top', dy: -200, dur: 1.6 }); E.sfx('harp', { gain: 0.5 }); E.mark('float2'); E.wait(2.6);
    // closing tag: one toe, again
    E.mark('tag'); E.music(null); E.cam.to({ x: 800, y: 500, zoom: 1 }, 0.8); tot2.detach(); tot2.attach(p2, 'top', { dx: -70, scale: false }); tot2.layer(6); m2.detach(); m2.hide(); t2.detach(); t2.layer(0); t2.set({ rot: 0 }); t2.face('happy'); t2.jumpTo(EDGE - 20, GY, 260, 0.6); E.wait(0.9); t2.turn('right'); t2.wave(0.8); b2.tw({ x: 1150 }, 5, 'io'); E.wait(1.0);
    t2.face('sus'); t2.look(1, 1); E.wait(0.7); E.cam.to({ x: 600, y: 660, zoom: 1.45 }, 0.5); t2.arcTo(552, WY + 22, 50, 0.3, { land: false }); E.wait(0.3); E.fx('ring', [560, WY + 4], { flat: true, s: 0.7, col: '#fff1e0', dur: 0.7 }); E.sfx('drip'); t2.face('oh', 0.06); E.sfx('tick'); E.wait(0.9); // one toe in...
    t2.face('smile', 0.3); E.wait(0.5); t2.face('joy', 0.2); t2.hop(2, 26, 0.24); E.at(0.24, () => { E.fx('splash', [560, WY], { s: 0.5 }); E.sfx('splash', { gain: 0.4, pitch: 1.5 }); }); E.at(0.48, () => { E.fx('splash', [560, WY], { s: 0.6 }); E.sfx('splash', { gain: 0.4, pitch: 1.7 }); }); t2.voice('ooh'); E.wait(0.9); t2.emote('idea', 0.8); E.wait(0.8); // ...ooh. Nice!
    E.music('polka'); t2.arcTo(EDGE - 60, GY, 90, 0.3); E.wait(0.35); t2.exit('left', 'run', 0.5); E.cam.to({ x: 900, y: 500, zoom: 0.95 }, 0.8); E.wait(1.2);
    const ring = E.prop('ringp', 0, 0); ring.attach(t2, 'center', { dy: 62, scale: false }); ring.layer(3); t2.face('joy', 0); t2.arms('out', 0); t2.runTo(EDGE - 10, 0.55, { scramble: false, skid: false }); E.mark('ring'); E.wait(0.55); // with a mango-peel swimming ring
    E.music(null); t2.arms('up'); t2.voice('yay'); t2.arcTo(770, WY + 250, 420, 0.95, { land: false, spin: 360 }); E.sfx('whistleUp', { gain: 0.5 }); E.wait(0.85); splash(770, 2.6); E.sfx('boom', { gain: 0.4 }); E.cam.shake(26, 0.5); for (const dx of [-170, 160]) E.fx('splash', [770 + dx, WY], { s: 1.4 }); b2.osc('y', 20, 1.1, 1.6, { decay: 1 }); p2.osc('rot', 5, 2, 1.2, { decay: 1 }); tot2.hop(1, 60, 0.4); b2.face('chill', 0.15); b2.look(t2); E.mark('cannonball');
    E.wait(0.1); t2.set({ spin: 0 }); t2.arms('out'); t2.tw({ y: WY + 88 }, 0.5, 'back'); t2.osc('y', 6, 0.7, 6); E.wait(0.9); t2.fx('sweat', { anchor: 'mouth', n: 3 }); E.sfx('pfft', { gain: 0.5 }); E.music('love'); t2.laugh(1.0); E.wait(1.2);
    tot2.detach(); tot2.set({ gait: 1 }); tot2.layer(6000); tot2.turn('left'); { const a = t2.anchor('top', E.t + 0.8); tot2.arcTo(a[0], a[1], 120, 0.8, { land: false }); } E.wait(0.8); tot2.set({ gait: 0 }); tot2.attach(t2, 'top', { scale: false }); tot2.layer(5); tot2.squash(0.25, 0.3); E.sfx('pop'); t2.face('happy'); b2.face('zen', 0.4, 'io'); b2.voice('laugh', { dur: 0.6, gain: 0.5 }); E.wait(1.3);
    toCam(t2, 0.9); t2.face('joy', 0.2); E.wait(0.5);
    E.end(t2);
  },
};
