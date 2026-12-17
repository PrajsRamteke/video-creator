// Twig & Boulder, episode 3: The Coconut
module.exports = {
  title: 'The Coconut',
  description: 'It is a hot day and Twig the chameleon is SO thirsty. One perfect coconut hangs at the very top of the tallest palm tree. He tries his tongue, he climbs, he throws things, he builds a wobbly tower, he even bends the whole tree... and Boulder the capybara just leans on the trunk and does nothing at all.',
  tags: 'twig and boulder, funny cartoon, cartoon for kids, no dialogue cartoon, chameleon cartoon, capybara, coconut, palm tree, slapstick, funny animation, kids cartoon, silent cartoon, tiny wiggle tv',
  thumb: { t: 142.0, text: 'COCONUT|TROUBLE!', pos: 'left', size: 92 },
  build(E, T) {
    const GY = T.GY, K = T.K, INK = K.INK, TAU = Math.PI * 2, { skin, tongue, stack } = T;
    const PX = 1165, BX = 1400, PH = 930, TH0 = 0.06, TX = 1020; // palm foot, Boulder, trunk length, its natural lean, where the tower goes

    // ---------------- things only this episode has ----------------
    // the palm: the trunk is an arc that can bend over to the left (`bend`), the crown turns with it
    const thOf = (b) => { const th = TH0 + b; return Math.abs(th) < 1e-3 ? 1e-3 : th; };
    const arc = (b, s) => { const th = thOf(b), k = th / PH; return [-(1 - Math.cos(th * s)) / k, -Math.sin(th * s) / k]; };
    const loc = (b, x, y) => { const th = thOf(b), p = arc(b, 1); return [p[0] + x * Math.cos(th) + y * Math.sin(th), p[1] - x * Math.sin(th) + y * Math.cos(th)]; }; // a point given in the crown's own frame
    const FR = [[1.2, 215], [0.72, 245], [0.26, 262], [-0.42, 300]], GREEN = ['#2f9a4f', '#3fb24f', '#58c95a'];
    const frondTip = (P) => { const b = FR[3][0] - P.tug * 0.4, L = FR[3][1] * (1 + P.tug * 0.2), k = 1 - P.reel; return [-(L * Math.cos(b) + 70 * Math.sin(b)) * k, (-L * Math.sin(b) + 70 * Math.cos(b)) * k + 8 * P.reel]; };
    E.defProp('palm', { w: 90, h: PH, shadow: false, stretch: false, params: { bend: 0, tug: 0, reel: 0, shake: 0, babies: 2 },
      anchors: (P) => { const s = loc(P.bend, -52, 16), f = frondTip(P); return { top: arc(P.bend, 1), crown: arc(P.bend, 1), nut: [s[0], s[1] + 74], frond: loc(P.bend, f[0], f[1]) }; },
      draw(c, P) {
        const th = thOf(P.bend), N = 24, Ls = [], Rs = [], Hs = [], t = P.t;
        for (let i = 0; i <= N; i++) { const s = i / N, p = arc(P.bend, s), a = th * s, w = 42 - 14 * s + (i === 0 ? 14 : 0), nx = Math.cos(a), ny = -Math.sin(a); Ls.push([p[0] - nx * w, p[1] - ny * w]); Rs.push([p[0] + nx * w, p[1] + ny * w]); Hs.push([p[0] - nx * w * 0.5, p[1] - ny * w * 0.5]); }
        K.poly(c, [...Ls, ...Rs.slice().reverse()], '#dcc08f', INK, 6); K.line(c, Hs.slice(1, N), 'rgba(255,255,255,.3)', 9);
        for (let i = 1; i < N; i++) K.line(c, [Ls[i], arc(P.bend, (i - 0.3) / N), Rs[i]], '#b3915c', 4);
        for (const k of [-1, 0, 1]) K.line(c, [[k * 30 - 8, 2], [k * 36 - 2, -22 - Math.abs(k) * -8], [k * 30 + 8, 2]], '#58ad3a', 7);
        const tip = arc(P.bend, 1); c.save(); c.translate(tip[0], tip[1]); c.rotate(-th);
        const fr = (s, b, L, col) => { c.save(); c.scale(s, 1); c.rotate(-b); K.blob(c, (q) => { q.beginPath(); q.moveTo(0, -14); q.quadraticCurveTo(L * 0.5, -60, L, 70); q.quadraticCurveTo(L * 0.55, 30, 0, 16); q.closePath(); }, col, { sh: [0, 9], lw: 6 }); c.beginPath(); c.moveTo(12, 0); c.quadraticCurveTo(L * 0.52, -20, L * 0.93, 56); K.paint(c, null, K.shade(col, 0.72), 4); c.restore(); };
        FR.forEach(([b, L], i) => { for (const s of [1, -1]) { const j = i * 2 + (s > 0 ? 0 : 1), wob = Math.sin(t * 1.2 + j * 1.7) * 0.025 + Math.sin(t * 34 + j * 2.1) * 0.07 * P.shake, tug = s < 0 && i === 3 ? P.tug : 0; fr(s, b + wob - tug * 0.4, L * (1 + tug * 0.2), GREEN[j % 3]); } });
        K.ell(c, 0, 6, 46, 30, '#8a5f38', INK, 6); K.line(c, [[-24, 2], [-8, 12]], '#6b4526', 4); K.line(c, [[6, -4], [22, 10]], '#6b4526', 4);
        if (P.babies > 0.5) K.ell(c, 30, 42, 21, 21, '#9fd05a', INK, 5); if (P.babies > 1.5) K.ell(c, 62, 32, 19, 19, '#8cc24c', INK, 5);
        c.restore();
      } });
    // the coconut: `stem` = still hanging (it swings from the top of the stem with `sw`), `crack` 0..1
    E.defProp('coco', { w: 104, h: 100, params: { crack: 0, stem: 0, sw: 0 }, anchors: () => ({ top: [0, -94] }), draw(c, P) {
      const col = P.opts.color || '#7a4b2a', dk = K.shade(col, 0.7), p = (q) => { q.beginPath(); q.ellipse(0, -50, 52, 50, 0, 0, TAU); };
      if (P.stem > 0.5) { c.translate(0, -130); c.rotate((P.sw * Math.PI) / 180); c.translate(0, 130); K.line(c, [[0, -94], [0, -130]], INK, 14); K.line(c, [[0, -94], [0, -130]], '#7fae3f', 6); }
      K.blob(c, p, col, { sh: [-9, -9], dark: dk, lw: 0 });
      c.save(); p(c); c.clip(); for (let i = 0; i < 12; i++) { const x = -40 + T.hash(i + 2) * 80, y = -88 + T.hash(i + 9) * 76; K.line(c, [[x, y], [x + 5, y + 13]], dk, 3); } K.ell(c, -20, -78, 17, 8, 'rgba(255,255,255,.4)', null, 0, -0.5); c.restore();
      p(c); K.paint(c, null, INK, 6);
      if (!P.opts.color) for (const [x, y] of [[-9, -86], [9, -86], [0, -74]]) K.ell(c, x, y, 4.5, 4.5, '#3a2416');
      if (P.crack > 0.02) { const pts = [[-52, -50], [-34, -62], [-18, -42], [0, -60], [18, -42], [34, -60], [52, -50]], n = Math.max(2, Math.ceil(T.clamp(P.crack) * pts.length)); K.line(c, pts.slice(0, n), INK, 8); K.line(c, pts.slice(0, n), '#fffdf2', 3); }
    } });
    E.defProp('cocohalf', { w: 112, h: 70, params: { straw: 0 }, anchors: () => ({ top: [0, -62] }), draw(c, P) {
      K.blob(c, (q) => { q.beginPath(); q.moveTo(-54, -50); q.bezierCurveTo(-54, 18, 54, 18, 54, -50); q.closePath(); }, '#7a4b2a', { sh: [-8, -8], dark: '#573520', lw: 6 });
      K.ell(c, 0, -50, 54, 18, '#fffdf2', INK, 6); K.ell(c, 0, -48, 41, 11, '#c9efff'); K.ell(c, -12, -51, 18, 4, 'rgba(255,255,255,.9)');
      if (P.straw > 0.02) { const h = 96 * P.straw; c.save(); c.translate(16, -46); c.rotate(0.28); K.line(c, [[0, 0], [0, -h], [20 * P.straw, -h - 14 * P.straw]], INK, 16); K.line(c, [[0, 0], [0, -h], [20 * P.straw, -h - 14 * P.straw]], '#a6e05a', 8); c.restore(); K.ell(c, 16, -46, 9, 4, '#9ad8f2'); }
    } });
    E.defProp('leaf', { w: 170, h: 30, shadow: false, anchors: () => ({ top: [0, -14] }), draw(c, P) { const col = P.opts.color || '#3fb24f'; K.blob(c, (q) => { q.beginPath(); q.moveTo(-86, -10); q.quadraticCurveTo(0, -46, 86, -10); q.quadraticCurveTo(0, 10, -86, -10); q.closePath(); }, col, { sh: [0, 6], lw: 5 }); K.line(c, [[-70, -12], [-20, -17], [30, -16], [72, -11]], K.shade(col, 0.72), 3); } });
    E.defProp('nest', { w: 176, h: 70, anchors: () => ({ top: [0, -34] }), draw(c, P) {
      for (const [x, y, a] of [[-84, -44, -0.7], [86, -42, 0.6], [-70, -20, -1.2], [74, -16, 1.1]]) { K.line(c, [[x, y], [x + Math.sin(a) * 30, y - Math.cos(a) * 30]], INK, 11); K.line(c, [[x, y], [x + Math.sin(a) * 30, y - Math.cos(a) * 30]], '#b0803f', 5); }
      K.blob(c, (q) => { q.beginPath(); q.moveTo(-88, -50); q.bezierCurveTo(-84, 16, 84, 16, 88, -50); q.quadraticCurveTo(0, -28, -88, -50); q.closePath(); }, '#b0803f', { sh: [0, -9], dark: '#8a5f2c', lw: 6 });
      for (let i = 0; i < 9; i++) { const x = -66 + i * 16, y = -30 + T.hash(i + 4) * 22; K.line(c, [[x, y], [x + 26, y + (i % 2 ? 9 : -9)]], i % 3 ? '#8a5f2c' : '#d9aa63', 4); }
    } });
    E.defProp('log', { w: 104, h: 200, anchors: () => ({ top: [0, -196] }), draw(c, P) {
      K.blob(c, (q) => { q.beginPath(); q.roundRect(-50, -186, 100, 186, 14); }, '#a56a36', { sh: [12, 0], dark: '#84512a', lw: 6 });
      for (const [x, y, h] of [[-26, -150, 50], [10, -110, 64], [-12, -60, 40], [30, -44, 30]]) K.line(c, [[x, y], [x, y + h]], '#84512a', 4);
      K.ell(c, 0, -186, 50, 15, '#e8c890', INK, 6); K.ell(c, 0, -186, 30, 8, null, '#c9a063', 3); K.ell(c, 0, -186, 12, 3, '#c9a063');
    } });
    E.defProp('logend', { w: 108, h: 108, draw(c, P) { const p = (q) => { q.beginPath(); q.arc(0, -54, 54, 0, TAU); }; K.blob(c, p, '#a56a36', { sh: null, lw: 6 }); K.ell(c, 0, -54, 42, 42, '#e8c890', '#84512a', 4); K.ell(c, 0, -54, 28, 28, null, '#c9a063', 3); K.ell(c, 4, -54, 14, 14, null, '#c9a063', 3); K.line(c, [[0, -54], [30, -78]], '#c9a063', 3); K.ell(c, 2, -54, 4, 4, '#c9a063'); } });
    E.defProp('reed', { w: 14, h: 92, shadow: false, draw(c) { K.line(c, [[0, 0], [0, -84], [16, -94]], INK, 15); K.line(c, [[0, 0], [0, -84], [16, -94]], '#a6e05a', 7); } });

    // ---------------- little helpers ----------------
    const toCam = (who, s) => { who.tw({ turn: 0, lx: 0, ly: 0 }, 0.1); E.wait(s); who.tw({ turn: 0.55 }, 0.1); }; // a look straight at the audience
    const TALL = { x: 1010, y: 396, zoom: 0.75 }, UPC = { x: 1080, y: 150, zoom: 1.3 }; // the whole palm; the coconut up close
    const tall = (d = 0.7) => (d ? E.cam.to(TALL, d) : E.cam.cut(TALL));
    const rustle = (amp = 1, d = 0.9) => { palm.set({ shake: amp }); palm.tw({ shake: 0 }, d, 'in'); E.sfx('swish', { at: PX, gain: 0.7 }); };
    const swing = (a = 8, d = 1.4) => coco.osc('sw', a, 1.9, d, { decay: 1 });
    const peek = (s = 0.9) => { boulder.face('chill', 0.25, 'io'); boulder.look(twig); boulder.sfx('blink'); E.at(s, () => boulder.face('zen', 0.4, 'io')); }; // one eye on Twig, then back to nothing
    let home = true; // is Tot sitting on Boulder's pile?
    const perch = (d = 0.45, h = 90) => { const u = st.top(), a = u.anchor('top', E.t + d); tot.detach(); tot.set({ gait: 1, sx: 1, sy: 1 }); tot.turn('left'); tot.layer(1300); tot.arcTo(a[0], a[1], h, d, { land: false }); E.at(d, () => { tot.set({ gait: 0 }); tot.attach(u, 'top', { dy: u === nest ? 16 : 0, scale: false }); tot.layer(u === nest ? -1 : 3); tot.squash(0.2, 0.3); home = true; }); };
    const pile = (p, o = {}) => { const d = o.dur || 0.5; st.add(p, o); if (!home) return; E.at(Math.max(0, d - 0.3), () => { tot.detach(); tot.set({ gait: 1 }); tot.face('oh', 0.1); tot.layer(1300); tot.tw({ y: tot.pos()[1] - 170 }, 0.28, 'out'); }); E.at(d + 0.06, () => { perch(0.34, 30); tot.face('happy'); }); }; // something new for Boulder's head: Tot hops and lands on top of it

    // =============== COLD OPEN: so thirsty ===============
    E.scene('bank'); E.sc.bounds = [-640, -720, 2560, 1440];
    const bush = E.prop('bush', 120, 905), nest = E.prop('nest', 0, -900, { hide: true });
    const palm = E.prop('palm', PX, GY, { layer: -700 });
    const coco = E.prop('coco', 0, 0, { stem: 1 }); coco.attach(palm, 'nut', { dy: 50, scale: false }); coco.layer(3);
    const NUT = palm.anchor('nut'), NX = NUT[0], NY = NUT[1]; // middle of the hanging coconut
    const boulder = E.add('boulder', BX, undefined, { dir: -1, face: 'zen' }); boulder.set({ rot: -3 });
    const st = stack(boulder);
    const tot = E.add('tot', 0, 0, { dir: -1, face: 'asleep' }); tot.attach(boulder, 'top', { scale: false }); tot.layer(3);
    const puddle = E.prop('puddle', 800, GY + 26, { color: '#59c8ec', size: 0.8 });
    const twig = E.add('twig', 190, GY, { face: 'sleepy' }); const tg = tongue(twig);

    E.music('sad'); E.cam.cut({ x: 470, y: 650, zoom: 1.55 });
    twig.set({ lean: 0.26, armL: 4, armR: 4 }); twig.face('sleepy', 0, 'lin', { tg: 1, mo: 0.5, sm: -0.5 });
    tg.shoot([270, GY - 17], 0, { slack: 24, sfx: false }); tg.stick(twig, { anchor: 'feet', dx: 84, dy: -17 }); // his tongue drags along the ground
    twig.walkTo(540, 3.2); E.cam.to({ x: 560 }, 3.2, 'lin'); E.at(0.5, () => twig.fx('sweat', { anchor: 'head' })); E.at(1.9, () => { twig.fx('sweat', { anchor: 'head' }); twig.voice('phew', { gain: 0.6 }); });
    E.wait(3.3); twig.tw({ lean: 0.06 }, 0.3); twig.face('dizzy', 0.2, 'lin', { tg: 1, mo: 0.5 }); twig.look(-0.6, -0.9); twig.voice('whimper'); twig.fx('sweat', { anchor: 'head', n: 3 }); E.wait(1.0); // that sun!
    E.mark('puddle'); twig.look(1, 0.6); twig.face('oh', 0.1, 'big'); twig.emote('!', 0.7); E.cam.to({ x: 680, y: 660, zoom: 1.45 }, 0.5); E.wait(0.8);
    E.music(null); twig.face('star', 0.1, 'big'); E.sfx('rewind', { dur: 0.3 }); tg.retract(0.3); twig.tw({ lean: 0 }, 0.2); E.wait(0.45);
    twig.runTo(680, 0.4); E.wait(0.75); twig.face('happy', 0.1, 'lin', { mo: 1.2, tg: 1 }); twig.tw({ lean: 0.42 }, 0.25, 'out'); E.wait(0.35);
    puddle.tw({ grow: 0 }, 0.4, 'in'); E.sfx('steam', { gain: 0.7 }); E.fx('steam', [800, GY], { s: 1.3 }); E.sfx('slideUp', { gain: 0.4, pitch: 1.6 }); // the sun gets there first
    E.wait(0.45); tg.shoot([800, GY + 4], 0.1, { sfx: false }); E.sfx('zip', { gain: 0.5 }); E.wait(0.1); E.sfx('thud', { gain: 0.6 }); E.fx('dust', [800, GY], { s: 0.7 });
    twig.face('deadpan', 0.1, 'lin', { mo: 0.4 }); E.wait(0.8); toCam(twig, 0.9); tg.retract(0.2); twig.tw({ lean: 0 }, 0.3); E.sfx('fail', { gain: 0.5 }); twig.face('sad', 0.3); E.wait(1.1);
    // ...and then something twinkles, very high up
    E.mark('lookup'); E.sfx('ting'); E.fx('twinkle', [1010, 420], { s: 0.8 }); E.wait(0.3); twig.face('oh'); twig.look(0.7, -1); E.wait(0.5);
    E.cam.to({ x: 1040, y: 600, zoom: 1.25 }, 0.6); E.wait(0.6); E.cam.to(UPC, 2.0, 'io'); E.sfx('slideUp', { gain: 0.5 }); E.sfx('harp', { dt: 1.3 }); E.wait(2.0); // up, up, up the tallest palm on the river
    swing(5, 1.6); E.fx('sparkle', coco, { n: 10, r: 150, dur: 1.5 }); E.sfx('magic', { gain: 0.7 }); E.wait(1.5);
    E.cutaway('rays', { color: '#3fb2ec' }, () => { // what is inside
      const g = E.prop('cocohalf', 960, 790, { size: 4, straw: 1 }); g.set({ rot: -5 }); g.osc('rot', 3, 0.4, 2); g.osc('y', 12, 0.5, 2);
      E.music('heroic'); E.fx('sparkle', g, { n: 12, r: 420, dur: 1.9, s: 1.6 }); E.cam.cut({ zoom: 1 }); E.cam.to({ zoom: 1.15 }, 1.9, 'out'); E.wait(0.8); E.sfx('gulp'); E.sfx('bubble', { dt: 0.3 }); E.wait(1.1);
    });
    E.music(null); E.cam.cut({ x: 690, y: 650, zoom: 1.7 }); twig.face('yum', 0.1); twig.look(0.7, -1); twig.fx('sweat', { anchor: 'mouth', n: 2 }); E.wait(0.9);
    // and who is that leaning on it?
    E.mark('boulder'); E.music('zen'); E.cam.cut({ x: 1200, y: 160, zoom: 1.3 }); E.cam.to({ x: BX - 80, y: 520, zoom: 1.35 }, 1.5, 'io'); tot.fx('zzz', { anchor: 'head', dur: 3.2 }); E.wait(1.9);
    boulder.voice('sigh', { gain: 0.6 }); boulder.squash(0.05, 0.9, 1); E.wait(1.1); boulder.tw({ armL: 60 }, 0.4, 'io'); E.wait(0.4); boulder.osc('armL', 9, 4, 0.7); E.sfx('scratch', { gain: 0.4 }); E.wait(0.8); boulder.arms('down', 0.4, 'io'); E.wait(0.5); // a little scratch. Busy day
    E.music(null); E.cam.cut({ x: 700, y: 650, zoom: 1.7 }); twig.face('smug'); twig.look(1, -0.8); twig.arms('hips'); E.wait(0.6);
    tg.shoot([900, GY - 330], 0.08, { sfx: false }); E.sfx('zip', { gain: 0.6 }); E.wait(0.12); tg.retract(0.08); E.wait(0.1); E.sfx('snap', { gain: 0.5 }); twig.squash(-0.14, 0.3); E.wait(0.3); // easy. He has a tongue
    twig.snicker(0.9); E.sfx('sting', { gain: 0.5 }); E.wait(1.1);
    E.title();

    // =============== ACT 1: the tongue ===============
    E.mark('act1'); E.cam.wide(); E.music('scheme'); twig.face('determined', 0); twig.arms('down');
    twig.walkTo(900, 1.4).w(0.2); twig.look(0.6, -1); tall(0.8); E.wait(0.9);
    twig.face('aim'); twig.set({ split: 1 }); E.wait(0.55); twig.tw({ split: 0 }, 0.1, 'big'); twig.sfx('blink'); E.wait(0.35); // take aim, one eye at a time
    twig.tw({ lean: -0.3 }, 0.7, 'out'); E.sfx('drumroll', { dur: 0.7, gain: 0.6 }); E.wait(0.75);
    E.music(null); twig.tw({ lean: 0.1 }, 0.08, 'snap'); twig.face('happy', 0.05, 'lin', { mo: 0.8 }); tg.shoot([1050, 400], 0.3, { ease: 'out' }); E.sfx('zip'); E.sfx('slideUp', { gain: 0.4 });
    E.wait(0.45); E.sfx('pfft', { gain: 0.7 }); tg.tip.tw({ x: 1040, y: 450 }, 0.3, 'io'); twig.face('oh', 0.1, 'lin', { mo: 0.6 }); E.wait(0.4); // not even half way
    tg.limp(50); tg.tip.tw({ x: 1030, y: GY - 4 }, 0.5, 'in'); E.sfx('slideDown', { gain: 0.5 }); E.wait(0.5); E.sfx('splat', { gain: 0.5, pitch: 1.4 }); twig.tw({ lean: 0 }, 0.2); E.wait(0.5);
    twig.face('deadpan', 0.1, 'lin', { mo: 0.4 }); twig.look(1, 1); E.wait(0.7); E.sfx('rewind', { dur: 0.4 }); tg.retract(0.4); E.wait(0.6);
    // again, with a jump
    E.music('scheme'); twig.face('angry'); twig.hop(1, 34, 0.2); E.wait(0.45); twig.face('determined'); twig.look(0.6, -1);
    twig.tw({ sy: 0.66, sx: 1.22 }, 0.6, 'out'); E.sfx('windup'); E.sfx('creak', { gain: 0.5 }); twig.jitter(3, 0.6); E.wait(0.7);
    E.music(null); twig.layer(1500); twig.tw({ sy: 1.2, sx: 0.86 }, 0.1, 'out'); twig.tw({ y: GY - 340 }, 0.42, 'out'); E.sfx('jump'); E.fx('dust', [900, GY], { s: 1.2 }); E.wait(0.3);
    tg.shoot([NX - 4, NY + 100], 0.14, { ease: 'out' }); E.sfx('zip'); twig.face('strain'); E.wait(0.16); E.mark('short');
    E.cam.cut({ x: NX - 10, y: NY + 60, zoom: 2.3 }); tg.tip.jitter(4, 1.4); E.sfx('stretch'); E.sfx('squeak', { pitch: 1.7, dt: 0.7 }); tg.tip.tw({ y: NY + 104 }, 1.1, 'out'); swing(2, 1.4); E.wait(1.4); // a whisker short. He hangs in the air, reaching
    tall(0); twig.tw({ sy: 1, sx: 1 }, 0.1); twig.face('gulp', 0.08); twig.look(0, 1); E.sfx('tick'); E.wait(0.7);
    tg.limp(40); twig.fallTo(GY, 0.3, { shake: 12 }); tg.tip.tw({ x: 900, y: GY - 252 }, 0.55, 'in'); E.wait(0.55); E.sfx('splat', { pitch: 1.3 }); twig.squash(0.2, 0.3); twig.face('dizzy'); twig.layer(0); E.wait(0.7); // and his tongue lands on his head
    E.sfx('rewind', { dur: 0.3 }); tg.retract(0.3); E.wait(0.4);
    E.cam.cut({ x: BX - 70, y: 500, zoom: 1.5 }); E.music('zen'); peek(0.9); E.wait(1.2); boulder.voice('sigh', { gain: 0.5 }); E.wait(0.7); // meanwhile, Boulder
    // third time: grab a leaf and pull
    E.mark('leaf'); E.music('tense'); tall(0); twig.face('angry'); twig.look(0.5, -1); twig.walkTo(770, 0.8, { keepDir: true }).w(0.1); twig.face('aim');
    twig.tw({ lean: -0.36 }, 0.6, 'out'); E.sfx('drumroll', { dur: 0.6, gain: 0.6 }); E.wait(0.65);
    { const fa = palm.anchor('frond'); tg.shoot([fa[0] + 14, fa[1] - 26], 0.2, { ease: 'out' }); } E.sfx('zip'); twig.tw({ lean: 0.15 }, 0.08, 'snap'); E.wait(0.2);
    tg.stick(palm, { anchor: 'frond', dx: 14, dy: -26 }); E.sfx('splat', { pitch: 1.5 }); rustle(0.5, 0.5); twig.face('grin'); E.wait(0.5);
    E.cam.cut({ x: NX - 70, y: NY + 70, zoom: 1.7 }); E.wait(0.4); E.sfx('ting', { gain: 0.6 }); E.fx('twinkle', [NX + 24, NY - 20], { s: 0.6 }); E.wait(0.8); // a leaf. Close enough!
    tall(0); twig.face('strain'); twig.tw({ lean: -0.42 }, 0.2); twig.walkTo(560, 1.9, { keepDir: true }); palm.tw({ tug: 1 }, 1.9, 'out'); E.sfx('stretch'); E.sfx('creak', { dt: 0.6 }); E.sfx('stretch', { dt: 1.2, pitch: 1.2 }); twig.fx('sweat', { anchor: 'head' });
    E.at(0.8, () => peek(1.2)); E.wait(1.9); twig.jitter(5, 0.9); E.sfx('heartbeat'); E.at(0.45, () => E.sfx('heartbeat')); E.wait(0.9);
    E.music(null); E.sfx('pop'); tg.retract(0.12); palm.tw({ tug: 0 }, 0.6, 'elastic'); rustle(1.2, 1.4); swing(9, 1.8); E.wait(0.12); // the leaf lets go
    twig.face('ouch', 0.04); E.sfx('snap'); E.sfx('bonk', { pitch: 1.3 }); twig.fx('impact', { anchor: 'face', s: 0.7 }); E.cam.shake(18, 0.3); twig.tw({ lean: 0 }, 0.1); twig.arcTo(420, GY, 150, 0.5, { spin: -360 }); E.mark('snap');
    E.wait(0.5); twig.set({ spin: 0 }); twig.face('dizzy'); twig.fx('stars', { anchor: 'head', dur: 1.4 }); twig.osc('rot', 6, 1.4, 1.2); E.cam.wide(0.6);
    // and down come the leaves
    const leaves = [0, 1, 2, 3, 4].map((i) => E.prop('leaf', 0, 0, { hide: true, color: GREEN[i % 3], size: 0.9 }));
    const flutter = (p, x0, x1, y1, dur) => { p.show(); p.layer(1400); p.set({ x: x0, y: -40, rot: 0 }); p.tw({ y: y1 }, dur, 'lin'); p.tw({ x: x1 }, dur, 'io'); p.osc('rot', 24, 1.1, dur - 0.1, { ph: 1.5 }); E.at(dur, () => { p.set({ rot: 0 }); E.sfx('pat', { gain: 0.5, at: x1 }); }); };
    flutter(leaves[0], 900, 420, GY - 268, 1.5); flutter(leaves[1], 980, 640, GY, 1.9); flutter(leaves[2], 1040, 860, GY + 14, 2.2);
    pile(leaves[4], { drop: 520, dur: 1.9, sfx: 'pat' }); leaves[4].osc('rot', 22, 1.1, 1.7);
    E.wait(1.5); leaves[0].attach(twig, 'top', { dy: 14, scale: false }); leaves[0].layer(3); twig.squash(0.1, 0.3); twig.face('oh'); twig.look(0, -1); E.wait(0.6);
    flutter(leaves[3], 760, 430, GY - 176, 1.2); E.wait(1.2); leaves[3].attach(twig, 'face', { dx: 6, dy: 12, scale: false }); leaves[3].layer(4); E.wait(0.8); // one on the head, one right across the eyes
    E.sfx('pfft'); leaves[3].detach(); leaves[3].arcTo(700, GY + 8, 90, 0.5, { spin: 200, land: false }); twig.face('deadpan', 0.1); E.wait(0.5); leaves[3].set({ spin: 0 }); toCam(twig, 1.0);
    tot.laugh(0.9); E.wait(1.0); tot.face('happy'); twig.face('angry'); twig.shakeHead(2); leaves[0].detach(); leaves[0].arcTo(260, GY + 10, 80, 0.5, { spin: -200, land: false }); E.wait(0.5); leaves[0].set({ spin: 0 }); E.wait(0.3);
    twig.look(0.8, -0.9); twig.face('think'); E.wait(0.7); twig.emote('idea'); twig.face('scheme'); E.wait(1.1);

    // =============== ACT 2: climb it ===============
    E.mark('act2'); E.music('stroll'); twig.turn('right'); twig.face('determined'); twig.look(0.8, -0.8);
    twig.arms([-30, -30]); twig.osc('armL', 14, 6, 0.7); twig.osc('armR', 14, 6, 0.7, { ph: 3 }); E.sfx('scratch', { gain: 0.5 }); E.wait(0.8); twig.arms('down'); // rub the hands
    const SIDE = PX - 86;
    const grip = () => { twig.arms([-70, 112]); twig.tw({ x: SIDE, lean: 0.12 }, 0.15); twig.layer(1500); };
    const climb = (n, step, each, o = {}) => { for (let i = 0; i < n; i++) E.at(i * each, () => { twig.tw({ y: twig.v('y') - step }, each * 0.6, 'out'); twig.imp_({ k: 'sq', amp: -0.12, dur: each * 0.8, f: 1 }); if (o.sfx) E.sfx(o.sfx, { at: twig, gain: 0.6, pitch: 1.2 + i * 0.06 }); else E.sfx('pizz', { midi: 60 + [0, 2, 4, 5, 7, 9, 11, 12][i % 8], at: twig }); twig.tw({ armR: i % 2 ? 112 : 140, armL: i % 2 ? -100 : -70 }, each * 0.5); }); E.wait(n * each); };
    twig.runTo(SIDE - 50, 0.7); E.cam.to({ x: 1080, y: 500, zoom: 1.15 }, 0.9); E.wait(1.1);
    grip(); E.wait(0.35); climb(4, 70, 0.3); twig.face('grin'); twig.look(0.3, -1); E.wait(0.6); // easy!
    E.music(null); E.sfx('squeak', { pitch: 0.8 }); twig.face('oh', 0.1); twig.tw({ y: twig.v('y') + 26 }, 0.25, 'out'); E.wait(0.5); twig.look(0, 1); E.sfx('squeak', { pitch: 0.7 }); twig.tw({ y: twig.v('y') + 26 }, 0.25, 'out'); E.wait(0.5);
    twig.face('deadpan'); E.sfx('slideDown', { gain: 0.6 }); twig.tw({ y: GY }, 0.8, 'lin'); E.wait(0.8); twig.squash(0.25, 0.4); E.sfx('thud', { gain: 0.6 }); E.fx('dust', [SIDE, GY], { s: 0.9 }); E.wait(0.4); peek(0.9); E.wait(0.9); // ...and slowly back down
    E.music('chase'); twig.face('angry'); twig.tw({ sy: 0.8, sx: 1.12 }, 0.3); E.sfx('windup'); E.wait(0.35); twig.tw({ sy: 1, sx: 1 }, 0.1); tall(0.5); climb(7, 60, 0.1, { sfx: 'scramble' }); // faster!
    twig.face('grin'); E.wait(0.35); twig.face('strain'); twig.jitter(5, 0.7); E.sfx('creak'); E.wait(0.7); E.music(null); E.sfx('squeak'); twig.face('gulp', 0.08); E.wait(0.45);
    E.sfx('slideDown', { pitch: 1.5 }); twig.tw({ y: GY }, 0.4, 'in'); for (let i = 0; i < 4; i++) E.at(i * 0.1, () => E.fx('smoke', [SIDE + 40, twig.v('y') - 120], { s: 0.6 })); E.wait(0.4);
    twig.squash(0.4, 0.5); E.sfx('thud'); E.cam.shake(14, 0.3); rustle(0.5, 0.6); E.cam.to({ x: 1010, y: 610, zoom: 1.4 }, 0.4); twig.layer(0); twig.tw({ x: SIDE - 70, lean: 0 }, 0.2);
    twig.face('scared', 0.06); twig.tw({ red: 0.8 }, 0.2); twig.arms([120, 120]); twig.osc('armL', 30, 8, 1.0); twig.osc('armR', 30, 8, 1.0, { ph: 3 }); E.sfx('kettle', { dur: 1.0, gain: 0.6 }); twig.fx('steam', { anchor: 'handR' }); twig.fx('steam', { anchor: 'handL' }); twig.voice('ow', { pitch: 1.2 }); E.wait(1.0); // hot hands!
    twig.arms([-30, -30]); twig.face('whistle'); E.sfx('pfft', { gain: 0.6 }); E.wait(0.4); E.sfx('pfft', { gain: 0.6, pitch: 1.2 }); twig.tw({ red: 0 }, 0.6); E.wait(0.7); twig.arms('down'); twig.face('dizzy'); twig.voice('phew'); tot.laugh(0.8); E.wait(1.0); tot.face('happy');
    // third time: sticky hands
    E.mark('sticky'); twig.face('think'); twig.look(0.5, 0.6); E.wait(0.6); twig.emote('idea'); E.wait(0.9); E.music('sneak');
    twig.arms([12, -50]); twig.face('yum', 0.1, 'lin', { tg: 1 }); E.sfx('splat', { pitch: 1.6, gain: 0.6 }); E.wait(0.45); twig.arms([-50, 12]); E.sfx('splat', { pitch: 1.8, gain: 0.6 }); E.wait(0.45); twig.arms('down'); twig.face('grin'); E.wait(0.4); // one lick for each hand
    grip(); E.wait(0.3); E.cam.to({ x: 1090, y: 270, zoom: 1.12 }, 3.0, 'io'); climb(7, 68, 0.42, { sfx: 'splat' });
    E.music(null); twig.face('star', 0.1, 'big'); twig.look(0.1, -1); E.sfx('sparkle'); swing(3, 1); E.wait(0.8); // there it is. Right there
    twig.tw({ armR: 172 }, 0.3, 'out'); twig.face('strain'); E.sfx('stretch', { gain: 0.6 }); twig.jitter(3, 0.8); E.wait(0.9);
    tot.detach(); home = false; tot.set({ gait: 1 }); tot.face('happy'); tot.layer(1600); { const a = twig.anchor('top', E.t + 0.8); tot.arcTo(a[0], a[1] + 8, 120, 0.8, { land: false }); } E.sfx('tweet', { gain: 0.6 }); E.wait(0.8); // Tot comes up to say hello
    tot.set({ gait: 0 }); tot.attach(twig, 'top', { dy: 8, scale: false }); tot.layer(3); tot.squash(0.25, 0.3); twig.squash(0.12, 0.3); E.sfx('pop'); twig.face('deadpan', 0.1); twig.set({ split: 1 }); twig.look(0.5, -1); E.mark('visitor');
    E.wait(0.5); tot.hop(2, 20, 0.2); E.sfx('tweet', { pitch: 1.2, gain: 0.6 }); E.wait(0.7); E.sfx('creak'); twig.tw({ split: 0 }, 0.1); twig.face('gulp', 0.1); E.wait(0.6);
    E.sfx('pop', { pitch: 1.3 }); twig.tw({ armR: 150 }, 0.1, 'back'); twig.tw({ y: twig.v('y') + 14 }, 0.1); E.wait(0.45); E.sfx('pop', { pitch: 1.5 }); twig.tw({ armL: 150, lean: 0 }, 0.1, 'back'); twig.face('scared', 0.06); E.wait(0.15); toCam(twig, 0.6); // one sticky hand lets go. Then the other
    tot.detach(); tot.set({ gait: 1 }); tot.layer(1600); tot.face('oh'); tot.tw({ y: tot.pos()[1] - 30 }, 0.3, 'out');
    twig.voice('scream', { dur: 0.6 }); E.sfx('slideDown', { pitch: 1.3 }); twig.tw({ y: GY }, 0.42, 'in'); E.cam.to({ x: 1060, y: 540, zoom: 1.05 }, 0.42, 'in'); E.wait(0.42);
    twig.arms('down'); twig.flatten(); E.sfx('crash'); E.cam.shake(34, 0.5); E.fx('ring', [SIDE, GY], { flat: true, s: 1.8 }); boulder.squash(0.1, 0.5); st.wobble(6, 1); rustle(1.3, 1.5); palm.osc('bend', 0.012, 7, 0.9, { decay: 1 }); swing(10, 2); E.mark('slide');
    E.wait(0.8); perch(0.8, 60); tot.face('happy'); E.wait(0.5); twig.layer(0); twig.unflatten(); twig.tw({ x: SIDE - 30 }, 0.3); E.wait(0.7); twig.face('dizzy'); twig.voice('phew'); E.wait(0.6);
    const baby = E.prop('coco', 0, 0, { color: '#9fd05a', size: 0.55, hide: true }); { const b = loc(0, 62, 32); baby.set({ x: PX + b[0], y: GY + b[1] + 26 }); } // the shaking has loosened something. A small green something
    E.sfx('pop', { pitch: 1.6 }); palm.set({ babies: 1 }); baby.show(); baby.layer(1500); E.sfx('fall', { gain: 0.5 }); twig.look(0.2, -1); twig.face('oh');
    { const h = twig.anchor('top', E.t + 0.7); baby.tw({ x: h[0] }, 0.7, 'lin'); baby.tw({ y: h[1] + 10 }, 0.7, 'in'); } E.wait(0.7); twig.bonk({ dur: 1.2 }); E.mark('baby');
    pile(baby, { dur: 0.9, h: 300, spin: 360 }); E.wait(1.2); boulder.face('chill', 0.2); boulder.tw({ ly: -1, lx: 0 }, 0.2); boulder.sfx('blink'); E.wait(0.9); boulder.face('zen', 0.4, 'io'); boulder.voice('hmm', { gain: 0.5 }); E.wait(0.6);
    twig.face('angry'); twig.look(1, -0.6); twig.voice('grumble', { dur: 0.7 }); twig.arms([12, 150]); twig.osc('armR', 18, 6, 0.7); E.wait(0.9); twig.arms('down');

    // =============== ACT 3: knock it down ===============
    E.mark('act3'); E.music('scheme'); E.cam.wide(0.6); twig.walkTo(800, 1.1).w(0.1); twig.turn('right'); twig.look(0.7, -1); E.wait(0.4);
    const peb = E.prop('rock', 0, 0, { size: 0.28, hide: true }); twig.tw({ lean: 0.4 }, 0.2); E.wait(0.25); peb.show(); twig.hold(peb, 'R', { arm: 60 }); E.sfx('click'); twig.tw({ lean: 0 }, 0.2); twig.face('smug'); E.wait(0.6); // a pebble
    tall(0.6); twig.face('aim'); twig.tw({ lean: -0.3 }, 0.5, 'out'); E.sfx('windup'); E.wait(0.6); E.music(null);
    twig.tw({ lean: 0.2 }, 0.08, 'snap'); twig.toss(peb, 1000, GY - 262, { h: 330, dur: 1.5, spin: 720, sfx: false, dust: false }); E.sfx('whistleUp', { gain: 0.4 }); E.wait(0.3);
    twig.tw({ lean: 0 }, 0.2); twig.face('oh'); twig.look(0.4, -1); twig.walkTo(1000, 0.9); E.wait(1.0); twig.emote('?', 0.5); E.sfx('fall', { gain: 0.4 }); E.wait(0.32); // where did it go?
    twig.bonk({ dur: 1.0 }); peb.arcTo(-200, GY, 280, 0.8, { spin: -500, land: false }); tot.laugh(0.7); E.wait(1.3); tot.face('happy'); twig.shakeHead(2); twig.face('angry'); E.cam.wide(0.5); E.wait(0.8);
    E.music('scheme'); twig.zipTo(170).w(0.2); bush.shake(8, 0.5); E.fx('debris', [150, GY - 120], { col: '#2f9a4f', n: 8 }); E.sfx('swish'); E.sfx('scratch', { gain: 0.5, dt: 0.2 }); E.wait(0.7); // something bigger. The bush has things
    const orange = E.prop('orange', 0, 0); twig.hold(orange, 'R', { arm: 60 }); twig.zipTo(800).w(0.3); twig.turn('right'); twig.face('determined'); twig.look(0.7, -1); E.wait(0.3);
    tall(0.5); twig.tw({ lean: -0.25 }, 0.3); twig.tw({ armR: 60 + 720 }, 0.8, 'in'); E.sfx('windup'); E.sfx('whoosh', { dt: 0.5, gain: 0.5 }); E.wait(0.8); twig.set({ armR: 150 }); E.music(null);
    orange.detach(); orange.layer(1500); orange.arcTo(NX - 34, NY + 46, 30, 0.45, { spin: 540, land: false }); twig.tw({ armR: 30, lean: 0.2 }, 0.1, 'snap'); E.sfx('whoosh'); E.wait(0.45);
    E.sfx('bonk', { pitch: 1.4 }); E.fx('impact', [NX - 20, NY + 30], { s: 0.7 }); swing(16, 2.2); rustle(0.6, 0.8); E.cam.shake(8, 0.2); twig.face('joy', 0.08); twig.arms('cheer'); twig.tw({ lean: 0 }, 0.2); E.mark('hit'); // a hit! And it stays exactly where it is
    pile(orange, { dur: 1.0, h: 60, spin: 360 }); E.wait(0.5); twig.look(1, -0.5); twig.face('oh', 0.1, 'lin', { mo: 0.5 }); E.wait(0.6); twig.arms('down');
    E.cam.cut({ x: BX - 60, y: 400, zoom: 1.4 }); boulder.tw({ ly: -1, lx: 0 }, 0.2); boulder.face('chill', 0.2); E.wait(0.9); boulder.voice('hmm', { gain: 0.6 }); boulder.face('zen', 0.4, 'io'); E.wait(0.9);
    // right. The BIG one
    E.mark('bigrock'); tall(0); E.music('tense'); twig.rage(0.9); E.wait(1.0); twig.calm(0.2); twig.zipTo(-300).w(0.3);
    const rock = E.prop('rock', 0, 0, { size: 1.2 }); rock.attach(twig, 'top', { dy: 14, scale: false }); rock.layer(3); twig.arms('carry'); twig.face('strain'); twig.turn('right'); twig.set({ x: -220 });
    E.cam.wide(0.5); twig.walkTo(760, 2.2); rock.osc('rot', 4, 1.2, 2.2); E.sfx('creak', { dt: 0.8 }); twig.fx('sweat', { anchor: 'face' }); E.at(1.0, () => peek(1.0)); E.wait(2.3);
    tall(0.5); twig.tw({ sy: 0.7, sx: 1.2 }, 0.5, 'out'); E.sfx('windup'); twig.jitter(4, 0.5); E.wait(0.55); E.music(null);
    twig.tw({ sy: 1, sx: 1 }, 0.25, 'elastic'); rock.detach(); rock.layer(1500); rock.arcTo(PX - 20, -520, 160, 0.75, { spin: 200, land: false }); E.sfx('whoosh'); E.sfx('whistleUp', { gain: 0.6 }); twig.face('dizzy'); twig.arms('down'); twig.osc('rot', 8, 1.5, 0.8); E.wait(0.75);
    rock.hide(); E.sfx('crash', { gain: 0.5 }); rustle(1.5, 1.6); E.cam.shake(12, 0.4); E.fx('debris', [PX - 20, -40], { col: '#3fb24f', n: 14, s: 1.3 }); swing(6, 1.5); E.sfx('tweet', { dt: 0.3, pitch: 1.3 }); E.wait(0.9); // it went in. Something is coming out
    twig.face('grin'); twig.look(0.3, -1); twig.arms('carry'); twig.tw({ x: 800 }, 0.3); E.sfx('fall'); E.wait(0.9); // arms out, here it comes
    nest.show(); nest.layer(1500); { const h = twig.anchor('top', E.t + 0.45); nest.set({ x: h[0], y: -420 }); nest.tw({ y: h[1] + 34 }, 0.45, 'in'); }
    E.wait(0.45); nest.attach(twig, 'top', { dy: 34, scale: false }); nest.layer(3); nest.squash(0.3, 0.4); twig.squash(0.25, 0.4); E.sfx('boing'); twig.face('oh', 0.08); twig.arms('down'); E.cam.to({ x: 830, y: 590, zoom: 1.45 }, 0.5); E.mark('nest');
    E.wait(0.7); twig.look(0, -1); twig.set({ split: 1 }); E.wait(0.7); twig.tw({ split: 0 }, 0.1); E.music('lullaby');
    tot.detach(); home = false; tot.set({ gait: 1 }); tot.face('joy'); tot.layer(1600); { const a = nest.anchor('top', E.t + 1.0); tot.arcTo(a[0], a[1] + 16, 200, 1.0, { land: false }); } E.sfx('tweet', { gain: 0.6 }); E.wait(1.0); // Tot knows a good bed when he sees one
    tot.set({ gait: 0 }); tot.attach(nest, 'top', { dy: 16, scale: false }); tot.layer(-1); tot.squash(0.25, 0.3); E.sfx('pop'); E.wait(0.4); tot.hop(2, 16, 0.2); E.wait(0.6); tot.face('asleep', 0.5); tot.fx('zzz', { anchor: 'head', dur: 1.6 }); twig.face('deadpan'); toCam(twig, 1.3);
    E.music(null); E.sfx('fall'); E.wait(0.5); tot.face('oh', 0.1); tot.look(0, -1); E.sfx('tweet', { pitch: 1.4 }); E.wait(0.4); perch(0.8, 160); E.cam.to({ x: 900, y: 540, zoom: 1.1 }, 0.5); twig.face('sus'); twig.look(1, -0.3); E.wait(0.6); twig.look(0, -1); twig.face('gulp', 0.1); E.wait(0.3); // and the rock? Tot is not waiting to find out
    rock.show(); rock.set({ x: 800, y: -420, spin: 0 }); rock.layer(1500); rock.tw({ y: GY - 44 }, 0.3, 'in'); E.wait(0.3);
    twig.flatten(); E.sfx('crash'); E.cam.shake(40, 0.55); E.fx('ring', [800, GY], { flat: true, s: 2.2 }); rock.squash(0.15, 0.4); boulder.squash(0.08, 0.5); st.wobble(5, 1); tot.face('happy'); E.mark('flat'); E.wait(1.1);
    E.sfx('boing', { pitch: 1.3 }); nest.detach(); pile(nest, { dur: 1.0, h: 360, spin: 360 }); rock.tw({ y: GY - 26 }, 0.1); E.wait(1.5); tot.face('asleep', 0.5); // the nest pops out and finds a better home
    E.sfx('roll', { dur: 0.9, gain: 0.5 }); rock.set({ y: GY }); rock.layer(-60); rock.rollTo(TX, 0.9, 'out', ((TX - 800) * 57.3) / 360); E.wait(0.5); twig.unflatten(); E.wait(0.6); twig.face('dizzy'); twig.osc('rot', 6, 1.5, 0.8); E.wait(0.9);

    // =============== ACT 4: the tower ===============
    E.mark('act4'); twig.face('think'); twig.look(1, 0); E.wait(0.6); twig.look(0.8, -1); E.cam.wide(0.5); E.wait(0.6); twig.emote('idea'); twig.face('scheme'); E.wait(1.0); // a rock. A tall tree. Hmm
    E.music('polka'); const tow = stack(rock);
    twig.zipTo(-300).w(0.25); const log = E.prop('log', 0, 0); log.attach(twig, 'top', { dy: 12, scale: false }); log.layer(3); twig.arms('carry'); twig.face('strain'); twig.set({ x: -220 }); twig.turn('right');
    twig.walkTo(760, 1.7); log.osc('rot', 5, 1.3, 1.7); E.wait(1.8); twig.tw({ sy: 0.8 }, 0.15); E.wait(0.15); twig.tw({ sy: 1 }, 0.2, 'back'); tow.add(log, { dur: 0.65, h: 240, sfx: 'thud' }); E.sfx('whoosh'); E.wait(0.75); rock.squash(0.08, 0.3); twig.arms('down'); twig.face('grin'); E.wait(0.4);
    twig.zipTo(-300).w(0.2); const cap = E.prop('shroom', 0, 0, { size: 0.9 }); cap.attach(twig, 'top', { dy: 8, scale: false }); cap.layer(3); twig.arms('carry'); twig.zipTo(760).w(0.25); twig.turn('right');
    tow.add(cap, { dur: 0.6, h: 200, sfx: 'boing' }); twig.tw({ armL: 165, armR: 165 }, 0.1); E.sfx('whoosh'); E.wait(0.8); twig.arms('hips'); twig.face('smug'); tall(0.6); E.wait(0.9);
    twig.look(0.7, -1); twig.face('aim'); twig.tw({ armR: 150 }, 0.2); twig.set({ split: 1 }); E.wait(0.8); twig.tw({ split: 0 }, 0.1); twig.arms('down'); twig.face('think'); E.wait(0.6); // not quite tall enough
    twig.look(1, -0.5); E.wait(0.5); E.music(null); twig.face('whistle'); E.sfx('tweet', { pitch: 0.8 }); E.at(0.25, () => E.sfx('tweet', { pitch: 1.0 })); twig.wave(0.8); E.wait(0.9); // psst. Tot!
    tot.face('oh', 0.2); tot.emote('?', 0.7); E.wait(0.8); twig.arms([12, 150]); twig.face('grin'); E.wait(0.5);
    home = false; tot.set({ gait: 1 }); tot.face('happy'); tow.add(tot, { dur: 1.0, h: 140, sfx: 'pop' }); E.sfx('tweet', { gain: 0.6 }); E.wait(1.0); tot.set({ gait: 0 }); twig.arms('down'); E.wait(0.4); E.music('polka');
    twig.face('determined'); twig.layer(1500); { const a = tot.anchor('top'); twig.jumpTo(a[0], a[1] + 6, 170, 0.75).w(); }
    twig.attach(tot, 'top', { dy: 6, scale: false, flip: false }); twig.layer(3); tot.tw({ sy: 0.72, sx: 1.25 }, 0.08, 'out'); tot.face('ouch', 0.06); E.sfx('squeak'); rock.osc('rot', 2, 1.1, 1.2, { decay: 1 }); E.wait(0.6); tot.face('deadpan'); E.wait(0.5); E.mark('tower');
    twig.look(0.5, -1); twig.arms('up'); twig.face('strain'); twig.tw({ sy: 1.1, sx: 0.94 }, 0.3); E.sfx('stretch', { gain: 0.6 }); E.cam.to({ x: 1060, y: 250, zoom: 1.25 }, 0.6); E.wait(0.9); E.sfx('squeak', { pitch: 1.6 }); E.wait(0.5); // a whisker short. Again
    twig.tw({ sy: 1, sx: 1 }, 0.2); twig.face('angry'); twig.look(0, 1); twig.arms('hips'); twig.hop(2, 14, 0.2); E.wait(0.6);
    tot.face('strain', 0.1); tot.tw({ sy: 1.28, sx: 0.84 }, 0.6, 'out'); tot.jitter(2, 1.6); E.sfx('stretch', { pitch: 1.5, gain: 0.6 }); twig.look(0.5, -1); twig.face('aim'); twig.arms('down'); E.wait(0.8); // Tot stands on tiptoe
    E.music(null); tg.shoot(coco, 0.1, { dy: 44 }); E.sfx('zip'); E.wait(0.1); tg.stick(coco, { dy: 44 }); E.sfx('splat', { pitch: 1.5 }); swing(4, 1); twig.face('grin', 0.1, 'lin', { mo: 0.7 }); E.fx('sparkle', coco, { n: 5, r: 90 }); E.mark('gotit'); E.wait(0.8);
    twig.detach(); twig.layer(1500); E.sfx('rewind', { dur: 0.4 }); twig.tw({ y: twig.v('y') - 34, x: NX - 8 }, 0.4, 'io'); tot.tw({ sy: 1, sx: 1 }, 0.4, 'elastic'); tot.face('dizzy'); tot.voice('phew', { pitch: 1.4 }); E.wait(0.7); // he reels in. The coconut stays. Twig goes up
    twig.face('strain'); twig.bounce(16, 3, 1.0); rustle(0.6, 1.0); E.sfx('boing', { pitch: 1.2 }); E.sfx('boing', { dt: 0.33, pitch: 1.3 }); E.sfx('boing', { dt: 0.66, pitch: 1.4 }); E.wait(0.5); tot.face('happy'); perch(0.9, 120); E.wait(0.7); // pull, pull, pull. Tot has done his bit
    twig.face('angry'); twig.tw({ gait: 1 }, 0.1); twig.tw({ walk: twig.v('walk') + 9 }, 1.1, 'lin'); swing(9, 1.4); twig.osc('x', 14, 1.9, 1.2); for (let i = 0; i < 3; i++) E.sfx('scramble', { dt: i * 0.36, gain: 0.5 }); E.wait(1.1); twig.tw({ gait: 0 }, 0.1); tot.face('asleep', 0.5);
    tall(0); twig.face('oh', 0.1, 'lin', { mo: 0.6 }); twig.look(0, 1); E.wait(0.7); E.sfx('squeak', { pitch: 0.8 }); twig.tw({ y: twig.v('y') + 12 }, 0.2); twig.face('gulp', 0.1); E.wait(0.5); twig.tw({ turn: 0, lx: 0, ly: 0 }, 0.1); E.sfx('tick'); E.wait(0.8); twig.tw({ turn: 0.55 }, 0.1); // his tongue is getting tired. That is a long way down
    E.sfx('pop'); tg.off(); twig.face('scared', 0.05); twig.voice('scream', { dur: 0.4 }); { const a = cap.anchor('top'); twig.tw({ y: a[1], x: TX }, 0.24, 'in'); } E.wait(0.24);
    E.sfx('crash'); E.cam.shake(40, 0.6); E.fx('poof', [TX, GY - 280], { s: 2.4 }); E.fx('dust', [TX, GY], { s: 2.2 }); E.fx('debris', [TX, GY - 220], { col: '#a56a36', n: 10 }); rock.osc('rot', 4, 3, 0.6, { decay: 1 }); E.mark('collapse'); // right on top of it
    cap.detach(); cap.layer(1500); { const a = tot.anchor('top', E.t + 1.0); cap.arcTo(a[0], a[1] + 8, 330, 1.0, { spin: 360, land: false }); cap.tw({ size: 0.62 }, 1.0); } E.at(1.0, () => { cap.set({ spin: 0 }); cap.attach(tot, 'top', { dy: 8, scale: false }); cap.layer(3); E.sfx('pop', { pitch: 1.4 }); tot.squash(0.2, 0.3); tot.face('oh', 0.1); E.at(0.7, () => tot.face('happy')); }); // the toadstool makes a nice hat
    log.detach(); log.hide(); const disc = E.prop('logend', TX - 60, GY - 220); disc.layer(200); disc.arcTo(TX - 200, GY, 40, 0.35, { land: false }); E.at(0.35, () => { E.sfx('thud', { gain: 0.6 }); E.sfx('roll', { dur: 0.9, gain: 0.6 }); disc.rollTo(150, 0.9, 'lin'); });
    twig.arcTo(640, GY, 260, 0.55, { spin: -360, land: false }); E.wait(0.55); twig.set({ spin: 0 }); twig.layer(0); twig.arms('down'); twig.flatten(); E.cam.wide(0.5);
    E.wait(0.06); twig.tw({ sx: 2.1, sy: 0.06 }, 0.06); E.sfx('squeak', { pitch: 0.7 }); E.wait(0.64); // and the log rolls him out like pastry
    disc.layer(-950); bush.shake(10, 0.5); E.sfx('crash', { gain: 0.5 }); E.fx('debris', [150, GY - 120], { col: '#2f9a4f', n: 10 }); twig.tw({ sx: 1.3, sy: 0.45 }, 0.4, 'back'); twig.face('dizzy'); E.wait(0.7);
    E.sfx('boing', { pitch: 0.8 }); disc.layer(200); E.sfx('roll', { dur: 1.6, gain: 0.6 }); disc.rollTo(2300, 2.4, 'lin'); twig.look(-1, 0); twig.face('shock', 0.08, 'big'); E.wait(0.5); // the bush sends it back
    twig.tw({ sx: 2.2, sy: 0.05 }, 0.06); twig.face('ko', 0.05); E.sfx('squeak', { pitch: 0.6 }); E.sfx('splat', { gain: 0.6 }); E.wait(0.5); disc.layer(-650); E.cam.cut({ x: BX - 60, y: 480, zoom: 1.4 }); peek(1.0); E.wait(1.4); boulder.voice('sigh', { gain: 0.5 }); E.wait(0.5);
    E.cam.cut({ x: 700, y: 700, zoom: 1.5 }); E.wait(0.5); twig.tw({ sx: 1, sy: 1 }, 0.6, 'elastic'); E.sfx('pop'); twig.osc('sx', 0.12, 4, 0.8, { decay: 1 }); E.wait(0.8); twig.face('dizzy'); twig.osc('rot', 6, 1.5, 0.8); E.wait(0.9);

    // =============== ACT 5: bend the whole tree ===============
    E.mark('act5'); E.cam.wide(0.6); twig.turn('right'); twig.rage(1.2); E.wait(1.3); twig.calm(0.3); twig.face('think'); twig.look(0.8, -1); E.wait(0.7); E.music('scheme');
    const plan = (c, t) => { const p = (t * 0.6) % 1, b = 0.05 + Math.min(1, p * 1.5) * 2.0, k = b / 120, pt = (s) => [46 - (1 - Math.cos(b * s)) / k, 58 - Math.sin(b * s) / k], e = pt(1); c.beginPath(); for (let i = 0; i <= 14; i++) { const q = pt(i / 14); c[i ? 'lineTo' : 'moveTo'](q[0], q[1]); } K.paint(c, null, INK, 15); K.paint(c, null, '#dcc08f', 8); K.ell(c, e[0], e[1], 26, 13, '#3fb24f', INK, 4, -b); K.ell(c, e[0] + 6, e[1] + 20, 11, 11, '#7a4b2a', INK, 4); };
    twig.think(plan, 2.2); twig.face('scheme'); E.wait(2.4); // bend it down, pick the coconut. Simple!
    twig.walkTo(780, 0.6).w(0.1); twig.turn('right'); tall(0.6); twig.face('aim'); twig.look(0.5, -1); twig.tw({ lean: -0.36 }, 0.6, 'out'); E.sfx('drumroll', { dur: 0.6, gain: 0.6 }); E.wait(0.65);
    { const fa = palm.anchor('frond'); tg.shoot([fa[0] + 14, fa[1] - 26], 0.2, { ease: 'out' }); } E.sfx('zip'); twig.tw({ lean: 0.15 }, 0.08, 'snap'); E.wait(0.2); tg.stick(palm, { anchor: 'frond', dx: 14, dy: -26 }); E.sfx('splat', { pitch: 1.5 }); rustle(0.5, 0.5); E.wait(0.4);
    E.music('tense'); twig.face('strain'); twig.tw({ lean: -0.4 }, 0.2); twig.walkTo(660, 1.2, { keepDir: true }); palm.tw({ tug: 1, bend: 0.5 }, 1.2, 'out'); E.sfx('stretch'); E.sfx('creak', { dt: 0.5 }); E.wait(1.3); // gently this time
    twig.arms([40, 110]); twig.osc('armR', 30, 6, 0.9); E.sfx('rewind', { dur: 0.9 }); palm.tw({ reel: 1, tug: 0, bend: 1.0 }, 0.9, 'io'); boulder.tw({ rot: -6 }, 0.9, 'io'); E.wait(1.0); twig.arms('down'); // reel it in...
    twig.tw({ lean: -0.4 }, 0.2); twig.walkTo(430, 2.4, { keepDir: true }); palm.tw({ bend: 2.3 }, 2.4, 'io'); E.sfx('creak'); E.sfx('stretch', { dt: 0.7, pitch: 0.8 }); E.sfx('creak', { dt: 1.5, pitch: 0.8 }); E.cam.to({ x: 900, y: 500, zoom: 0.92 }, 2.4);
    boulder.tw({ rot: -12 }, 2.4, 'io'); E.at(1.0, () => { boulder.face('chill', 0.3, 'io'); boulder.look(-1, -0.4); boulder.sfx('blink'); }); E.wait(2.5); // ...and walk it down. Boulder's back rest is leaving
    E.music(null); twig.tw({ lean: 0 }, 0.2); twig.face('star', 0.1, 'big'); twig.look(1, 0.1); E.sfx('sparkle'); E.wait(0.8); // there. Right in front of his nose
    twig.arms([-140, 150]); E.wait(0.2); tg.off(); E.sfx('pop'); twig.face('joy'); E.wait(0.4); E.music('heroic'); twig.voice('yay'); twig.bounce(10, 5, 0.8); E.wait(1.1);
    twig.face('strain'); twig.jitter(3, 0.8); E.sfx('stretch'); E.wait(0.9); E.music(null); boulder.face('zen', 0.4, 'io'); // pull! It will not come off
    E.sfx('creak', { pitch: 1.3 }); twig.face('oh'); twig.layer(1500); twig.tw({ y: GY - 30 }, 0.5, 'io'); palm.tw({ bend: 2.2 }, 0.5, 'io'); E.wait(0.8); E.mark('thumb'); twig.face('gulp', 0.1); E.sfx('tick'); toCam(twig, 1.0); // his feet have left the ground
    tall(0); E.sfx('spring'); E.sfx('whoosh'); palm.tw({ bend: -0.3 }, 0.16, 'in'); twig.face('scared', 0.04); twig.voice('wah'); twig.arcTo(2500, -200, 560, 0.75, { spin: 720, land: false }); E.wait(0.16);
    palm.tw({ bend: 0 }, 1.1, 'elastic'); rustle(1.6, 1.8); swing(14, 2.6); boulder.tw({ rot: 3 }, 0.08, 'out'); E.at(0.08, () => boulder.tw({ rot: -3 }, 0.8, 'elastic')); boulder.squash(0.14, 0.6); boulder.face('oh', 0.08, 'big'); E.sfx('boing', { pitch: 0.7 }); E.sfx('thud'); E.cam.shake(26, 0.5); st.wobble(9, 1.6); E.mark('fling');
    E.wait(0.6); twig.hide(); twig.set({ spin: 0 }); E.wait(0.3); E.fx('twinkle', [1900, -150], { s: 1.3 }); E.sfx('ting'); E.wait(1.0);

    // =============== and then Boulder scratches his back ===============
    E.mark('payoff'); boulder.face('chill', 0.3, 'io'); boulder.look(1, -0.6); E.wait(0.9); boulder.sfx('blink'); E.wait(0.6); E.music('zen'); E.cam.to({ x: BX - 120, y: 470, zoom: 1.25 }, 1.0);
    boulder.face('oh', 0.5, 'io', { eo: 0, mo: 1.2, mw: 0.7 }); boulder.voice('yawn', { gain: 0.8 }); boulder.arms([150, 150], 0.8, 'io'); boulder.tw({ sy: 1.06, sx: 0.97 }, 0.8, 'io'); E.wait(1.6); // a big yawn
    boulder.face('zen', 0.4, 'io'); boulder.tw({ sy: 1, sx: 1 }, 0.4, 'io'); boulder.arms([12, 78], 0.6, 'io'); E.wait(0.7);
    boulder.osc('x', 9, 4, 1.5); palm.osc('bend', 0.008, 4, 1.5); palm.set({ shake: 0.5 }); palm.tw({ shake: 0 }, 1.6); for (let i = 0; i < 3; i++) E.sfx('scratch', { gain: 0.6, dt: i * 0.5 }); boulder.face('happy', 0.3, 'io', { eo: 0 }); boulder.voice('ooh', { gain: 0.6, dt: 0.6 }); E.cam.to({ x: 1140, y: 330, zoom: 1.0 }, 1.5); E.wait(1.6); // and a scratch on the trunk. Aaah
    E.music(null); boulder.face('zen', 0.3, 'io'); E.cam.cut(UPC); swing(4, 0.8); E.wait(0.6); E.sfx('click'); E.wait(0.4); E.sfx('pop', { pitch: 0.8 }); E.mark('drop');
    coco.detach(); coco.set({ stem: 0, sw: 0 }); coco.layer(1500); { const h = boulder.anchor('handR', E.t + 0.6); coco.tw({ y: h[1] + 16 }, 0.6, 'in'); coco.tw({ x: h[0] }, 0.6, 'lin'); } E.cam.to({ x: 1150, y: 540, zoom: 1.2 }, 0.6, 'in'); E.sfx('fall', { gain: 0.4 }); E.wait(0.6);
    coco.attach(boulder, 'handR', { dy: 16, scale: false, rot: false }); coco.layer(3); coco.squash(0.2, 0.3); boulder.tw({ armR: 60 }, 0.07, 'out'); E.at(0.07, () => boulder.arms([12, 78], 0.4, 'elastic')); E.sfx('pat'); E.sfx('pop', { pitch: 0.7 }); E.mark('caught'); E.wait(1.4); // plop
    boulder.face('chill', 0.3, 'io'); boulder.tw({ lx: 0.9, ly: 0.5 }, 0.2); boulder.sfx('blink'); E.wait(1.0); boulder.voice('hmm', { gain: 0.6 }); E.wait(0.6); boulder.face('deadpan', 0.2); toCam(boulder, 1.2); boulder.face('chill', 0.2);
    // Twig comes back down
    E.mark('back'); E.cam.wide(0.6); E.wait(0.5); twig.turn('right'); twig.dropIn(650); E.wait(1.0); twig.layer(0); twig.face('dizzy'); twig.arms('down'); twig.osc('rot', 6, 1.5, 0.9); twig.fx('stars', { anchor: 'head', dur: 1.2 }); E.wait(1.2);
    twig.shakeHead(2); E.wait(0.7); twig.face('sad'); twig.look(1, -0.9); E.wait(0.6); twig.look(boulder); E.wait(0.3); twig.doubleTake(); E.cam.to({ x: 960, y: 560, zoom: 1.15 }, 0.5); E.wait(1.4); // gone?! ...oh
    skin(twig, 'stone', 0.3); E.sfx('freeze', { gain: 0.6 }); twig.face('shock', 0.1); E.wait(0.8); twig.faint({ face: false }); E.wait(1.1); tot.laugh(0.8); E.wait(0.9); tot.face('happy'); // he turns to stone and falls over
    skin(twig, 'green', 0.4); twig.getUp(); E.wait(0.5); E.music('sad'); twig.face('plead', 0.3); twig.walkTo(860, 1.2).w(0.1); twig.arms('beg'); twig.look(boulder); twig.face('plead', 0.2, 'lin', { tg: 1, mo: 0.4 }); twig.jitter(2, 0.8); E.wait(1.6);
    boulder.look(twig); boulder.sfx('blink'); E.wait(1.0); boulder.tw({ lx: 0.9, ly: 0.5 }, 0.2); E.wait(0.7); boulder.look(twig); E.wait(0.5); boulder.face('smile', 0.4); E.music(null); E.wait(0.5); // well. He does look thirsty
    boulder.tw({ armR: 104 }, 0.14, 'back'); E.wait(0.12); coco.detach(); coco.layer(100); coco.arcTo(1010, GY, 150, 0.5, { spin: -360 }); E.sfx('whoosh', { gain: 0.5 }); E.wait(0.5); coco.set({ spin: 0 }); coco.rollTo(960, 0.4, 'out', (50 * 57.3) / 360); boulder.arms('down', 0.4, 'io'); boulder.face('zen', 0.4, 'io'); twig.arms('down'); twig.face('oh'); twig.look(1, 0.8); E.wait(0.7);

    // =============== it will not open ===============
    E.mark('open'); E.music('love'); twig.face('love', 0.2); twig.voice('aww'); twig.tw({ x: 900 }, 0.2); E.wait(0.2); coco.attach(twig, 'top', { dy: 4, scale: false }); coco.layer(3); twig.arms('carry'); E.sfx('pop'); twig.cheer(0.9); E.wait(1.1); twig.arms('carry'); // his!
    coco.osc('rot', 12, 5, 0.9); for (let i = 0; i < 3; i++) E.sfx('bubble', { dt: i * 0.28, pitch: 1.2 }); twig.face('yum'); twig.look(0, -1); twig.fx('sweat', { anchor: 'mouth', n: 2 }); E.wait(1.1); E.music(null); // listen to that. Slosh, slosh
    coco.attach(twig, 'mouth', { dx: 74, dy: 54, scale: false }); twig.arms([60, 100]); twig.face('happy', 0.15, 'back', { mo: 1.5, eo: 0 }); E.sfx('windup', { gain: 0.5 }); E.wait(0.45); // one: bite it
    twig.face('ouch', 0.05, 'lin', { te: 1, mo: 0.5 }); E.sfx('clang', { gain: 0.6, pitch: 1.4 }); E.sfx('ting'); twig.fx('impact', { anchor: 'mouth', s: 0.5, dx: 40 }); twig.osc('rot', 5, 12, 0.8, { decay: 1 }); skin(twig, 'blue', 0.08); E.cam.shake(8, 0.2); E.wait(0.9); skin(twig, 'green', 0.3); twig.face('dizzy'); E.wait(0.6);
    E.mark('smash'); E.music('tense'); twig.face('angry'); coco.attach(twig, 'top', { dy: 4, scale: false }); twig.arms('carry'); twig.look(1, 0.3); twig.walkTo(870, 0.5).w(0.2); // two: the rock
    twig.tw({ lean: -0.3 }, 0.4, 'out'); E.sfx('windup'); E.wait(0.5); E.music(null); twig.tw({ lean: 0.3 }, 0.08, 'snap'); coco.detach(); coco.layer(100); { const a = rock.anchor('top'); coco.arcTo(TX - 10, a[1] + 12, 60, 0.16, { land: false }); } twig.tw({ armL: 60, armR: 60 }, 0.08); E.wait(0.16);
    E.sfx('crack'); E.sfx('bonk', { pitch: 0.7 }); E.fx('impact', [TX, GY - 150], { s: 0.9 }); E.cam.shake(22, 0.4); coco.squash(0.1, 0.3); twig.tw({ lean: 0 }, 0.2); twig.face('grin'); twig.arms('cheer'); E.wait(0.9); // CRACK. That sounded good!
    E.sfx('shatter', { gain: 0.6 }); E.sfx('crash', { gain: 0.4 }); rock.hide(); E.fx('debris', [TX, GY - 70], { col: '#8d9dbb', n: 18, s: 1.5 }); E.fx('poof', [TX, GY - 60], { s: 1.6, col: '#aeb9cc' }); coco.fallTo(GY, 0.25, { sfx: 'boing', shake: 6 });
    const bits = [0, 1, 2].map((i) => E.prop('rock', TX - 90 + i * 90, GY + 8 + (i % 2) * 14, { size: 0.26 + 0.08 * i })); bits.forEach((b, i) => { b.layer(-40); b.squash(0.3, 0.4); });
    twig.face('shock', 0.08, 'big'); twig.arms('down'); E.wait(0.6); E.sfx('ting', { gain: 0.6 }); E.fx('twinkle', [TX + 26, GY - 78], { s: 0.6 }); E.wait(0.5); twig.face('deadpan'); toCam(twig, 1.1); E.mark('rockbroke'); // it was the rock
    E.music('scheme'); twig.face('rage', 0.2); twig.walkTo(760, 0.5, { keepDir: true }).w(0.1); twig.tw({ sy: 0.7, sx: 1.2 }, 0.35, 'out'); E.sfx('windup'); E.wait(0.4); twig.tw({ sy: 1, sx: 1 }, 0.1); E.music(null); // three: jump on it
    twig.layer(300); twig.jumpTo(TX, GY - 92, 330, 0.7).w(); twig.face('grin'); twig.arms('out'); twig.osc('rot', 7, 2.5, 0.7); E.sfx('wobble'); coco.squash(0.2, 0.4); E.wait(0.75);
    E.sfx('pop', { pitch: 0.6 }); E.sfx('zip'); coco.tw({ x: 1146 }, 0.14, 'out'); coco.tw({ spin: 360 }, 0.14, 'lin'); twig.face('oh', 0.05); E.wait(0.14); coco.set({ spin: 0 }); E.sfx('pat', { at: 1160 }); coco.squash(0.2, 0.3); boulder.squash(0.04, 0.3); // it squirts out like a pip
    E.wait(0.3); twig.tw({ turn: 0, ly: 0, lx: 0 }, 0.08); twig.face('deadpan', 0.06); E.wait(0.5); twig.tw({ turn: 0.55 }, 0); twig.tw({ y: GY }, 0.14, 'in'); E.wait(0.14); twig.arms('down'); twig.flatten(); twig.layer(0); E.cam.shake(14, 0.3); E.wait(1.0);
    // Boulder has a look
    E.mark('finger'); E.cam.to({ x: 1210, y: 620, zoom: 1.45 }, 0.7); boulder.face('chill', 0.3, 'io'); boulder.tw({ lx: 0.8, ly: 1 }, 0.2); boulder.sfx('blink'); E.wait(1.2); boulder.voice('hmm', { gain: 0.6 }); E.wait(0.8);
    boulder.arms([12, 62], 0.5, 'io'); E.wait(0.7); boulder.arms([12, 30], 0.12, 'in'); E.wait(0.12); E.sfx('tick'); coco.squash(0.06, 0.2); boulder.arms([12, 50], 0.3, 'back'); E.wait(1.1); // one finger. Tap
    E.sfx('crack'); coco.tw({ crack: 1 }, 0.5, 'lin'); coco.jitter(2, 0.5); E.wait(0.8); E.sfx('pop'); E.sfx('harp'); coco.hide(); E.fx('splash', [1146, GY - 60], { s: 0.9 }); E.fx('sparkle', [1146, GY - 60], { n: 8, r: 160 });
    const hA = E.prop('cocohalf', 1146, GY - 20), hB = E.prop('cocohalf', 1146, GY - 20); hA.layer(110); hB.layer(100); hA.arcTo(1070, GY + 4, 90, 0.4, { sfx: 'pat' }); hB.arcTo(1190, GY + 4, 70, 0.4, { sfx: false }); E.mark('halves');
    E.wait(0.4); hA.osc('rot', 7, 2, 0.8, { decay: 1 }); hB.osc('rot', 7, 2, 0.8, { decay: 1, ph: 2 }); boulder.arms('down', 0.4, 'io'); boulder.face('zen', 0.4, 'io'); E.wait(1.0); // two perfect halves
    E.cam.to({ x: 1060, y: 640, zoom: 1.35 }, 0.5); twig.unflatten(); E.wait(0.6); twig.turn('right'); twig.look(1, 0.6); twig.take('shock', { mark: false }); E.wait(1.0); twig.face('deadpan'); toCam(twig, 1.1);
    // share
    E.mark('share'); E.music('love'); twig.face('plead', 0.3); twig.look(boulder); E.wait(0.8); boulder.face('chill', 0.3); boulder.look(twig); E.wait(0.6); boulder.nod(); boulder.face('smile', 0.3); E.wait(0.8);
    twig.face('joy'); twig.walkTo(970, 0.4).w(0.1); twig.hold(hA, 'R', { arm: 52 }); hA.layer(3); hA.turn(-1); E.sfx('pop'); twig.hop(1, 30, 0.25);
    boulder.arms([12, 46], 0.3, 'io'); E.wait(0.35); hB.attach(boulder, 'handR', { dy: 24, scale: false, rot: false }); hB.layer(3); boulder.arms([12, 80], 0.4, 'back'); E.sfx('pop', { pitch: 0.8 }); boulder.face('zen', 0.4, 'io'); E.wait(0.7); E.cam.wide(0.7);
    tot.detach(); home = false; tot.face('happy'); tot.set({ gait: 1 }); tot.layer(1600); tot.turn('right'); tot.moveTo(2150, 260, 0.7, 'in'); E.sfx('tweet'); twig.look(1, -0.6); E.wait(1.1); // Tot knows what is missing
    const r1 = E.prop('reed', 0, 0), r2 = E.prop('reed', 0, 0); r1.attach(tot, 'mouth', { dx: -8, dy: 62, scale: false }); r2.attach(tot, 'mouth', { dx: 8, dy: 62, scale: false }); r1.layer(3); r2.layer(3); tot.turn('left');
    { const a = hB.anchor('top'); tot.moveTo(a[0], a[1] - 200, 0.9, 'out'); E.sfx('tweet', { pitch: 1.2 }); E.wait(0.95); r1.detach(); r1.tw({ y: a[1] + 70, x: a[0] + 14 }, 0.25, 'in'); E.wait(0.25); r1.hide(); E.sfx('pop'); }
    const straw = E.rope([hB, 'top', -14, 14], [boulder, 'mouth', 0, 4], { color: '#a6e05a', w: 9, slack: 46 }); boulder.face('chill', 0.2); boulder.tw({ lx: 0.8, ly: 0.6 }, 0.2); // Boulder gets a very long one. Less moving
    { const a = hA.anchor('top'); tot.moveTo(a[0], a[1] - 200, 0.6, 'io'); E.wait(0.65); r2.detach(); r2.tw({ y: a[1] + 70, x: a[0] - 14 }, 0.25, 'in'); E.wait(0.25); r2.hide(); hA.tw({ straw: 1 }, 0.2, 'back'); E.sfx('pop', { pitch: 1.3 }); }
    perch(0.9, 80); E.wait(0.6); E.cam.to({ x: 1160, y: 600, zoom: 1.3 }, 0.8); twig.look(1, 0); twig.face('whistle'); boulder.face('zen', 0.3, 'io'); E.sfx('gulp'); E.sfx('bubble', { dt: 0.3 }); E.sfx('gulp', { dt: 0.7, pitch: 0.7 }); E.sfx('bubble', { dt: 1.0, pitch: 0.8 }); twig.bounce(4, 3, 1.3); E.wait(1.5); // sluuurp
    twig.face('happy', 0.2, 'lin', { bl: 1 }); twig.voice('phew'); twig.fx('sparkle', { n: 6, r: 130 }); boulder.voice('sigh', { gain: 0.6 }); E.wait(1.0); twig.look(boulder); twig.face('joy'); boulder.face('happy', 0.3, 'io'); boulder.look(twig); tot.tw({ lx: 0, ly: 0 }, 0.1); E.sfx('tweet', { gain: 0.6 }); E.wait(1.4);

    // =============== SUNSET: one more thing ===============
    E.mark('sunset'); E.scene('bank', { time: 'sunset', tr: 'fade' }); E.sc.bounds = [-640, -720, 2560, 1440]; E.music('chill');
    E.prop('bush', 120, 905); const palm2 = E.prop('palm', PX, GY, { layer: -700, babies: 0 });
    const b2 = E.add('boulder', BX, undefined, { dir: -1, face: 'zen' }); b2.set({ rot: -3 }); const st2 = stack(b2);
    const h2 = E.prop('cocohalf', 0, 0); h2.attach(b2, 'handR', { dy: 24, scale: false, rot: false }); h2.layer(3); b2.arms([12, 80], 0); E.rope([h2, 'top', -14, 14], [b2, 'mouth', 0, 4], { color: '#a6e05a', w: 9, slack: 46 });
    const t2 = E.add('twig', 940, GY, { face: 'happy' }), h1 = E.prop('cocohalf', 0, 0, { straw: 1 }); t2.hold(h1, 'R', { arm: 52 }); h1.layer(3); h1.turn(-1);
    const tot2 = E.add('tot', 740, GY, { face: 'happy' }), cap2 = E.prop('shroom', 0, 0, { size: 0.62 }); cap2.attach(tot2, 'top', { dy: 8, scale: false }); cap2.layer(3);
    E.cam.cut({ x: 1140, y: 610, zoom: 1.4 }); E.cam.to({ zoom: 1.25 }, 5); E.wait(1.2);
    t2.face('whistle'); E.sfx('gulp'); t2.bounce(4, 3, 0.8); E.wait(0.9); E.sfx('bubble', { pitch: 1.5 }); E.sfx('pfft', { gain: 0.4, dt: 0.15 }); t2.face('oh'); t2.look(0.6, 0.5); E.wait(0.8); h1.osc('rot', 10, 5, 0.6); E.sfx('tick'); E.wait(0.8); // empty
    t2.face('happy'); t2.voice('phew'); E.wait(0.5); h1.tw({ straw: 0 }, 0.1); t2.toss(h1, PX - 40, GY - 330, { h: 80, dur: 0.4, spin: 360, sfx: false, dust: false }); E.wait(0.52); // over the shoulder it goes
    E.music(null); E.sfx('bonk', { pitch: 1.6, gain: 0.7 }); E.fx('impact', [PX - 40, GY - 360], { s: 0.5 }); h1.arcTo(PX - 150, GY + 6, 60, 0.4, { spin: 200 }); palm2.set({ shake: 1 }); palm2.tw({ shake: 0 }, 0.8, 'in'); palm2.osc('bend', 0.008, 7, 0.6, { decay: 1 }); E.sfx('swish'); E.wait(0.4); h1.set({ spin: 0 });
    t2.face('oh'); t2.look(0.6, -1); E.wait(0.5); E.sfx('rumble', { dur: 1.3, gain: 0.6 }); palm2.set({ shake: 1.6 }); palm2.tw({ shake: 0.6 }, 1.4); E.cam.shake(6, 1.3); tall(0.9); tot2.look(1, -1); tot2.face('oh'); E.wait(1.3); // ...uh oh
    E.mark('rain'); const N = 6;
    for (let i = 0; i < N; i++) { const c2 = E.prop('coco', 0, 0, { hide: true }); E.at(i * 0.36, () => { E.sfx('fall', { gain: 0.25, pitch: 1 + i * 0.05 }); st2.add(c2, { drop: 950, dur: 0.32, sfx: 'bonk' }); E.at(0.32, () => { b2.squash(0.07, 0.3); E.sfx('pizz', { midi: 60 + [0, 2, 4, 5, 7, 9][i] }); E.cam.shake(6, 0.15); }); }); }
    t2.face('shock', 0.1, 'big'); t2.arms('up'); E.wait(N * 0.36 + 0.3); palm2.tw({ shake: 0 }, 0.5); st2.wobble(3, 1.4); E.sfx('wobble'); E.wait(1.2); // a whole rain of them. Stacked, neatly, on Boulder
    b2.face('chill', 0.3, 'io'); b2.tw({ ly: -1, lx: 0 }, 0.2); b2.sfx('blink'); E.wait(0.9); b2.face('zen', 0.4, 'io'); E.sfx('gulp', { pitch: 0.7 }); E.sfx('bubble', { dt: 0.3, pitch: 0.8 }); E.wait(1.0); // he has a sip
    tot2.set({ gait: 1 }); st2.add(tot2, { dur: 1.1, h: 120, sfx: 'pop' }); E.sfx('tweet'); E.wait(1.1); tot2.set({ gait: 0 }); tot2.face('joy'); tot2.hop(2, 18, 0.2); E.sfx('tweet', { pitch: 1.2 }); E.wait(0.7); E.mark('king');
    t2.arms([12, 150]); t2.laugh(1.3); E.wait(1.4); t2.arms('down'); t2.face('happy'); E.cam.to({ x: 1060, y: 520, zoom: 1.0 }, 0.8); E.wait(0.5); // Twig thinks this is very funny
    E.sfx('fall', { gain: 0.6 }); t2.face('oh'); t2.look(0, -1); E.wait(0.6); t2.face('deadpan', 0.1); t2.tw({ turn: 0, lx: 0, ly: 0 }, 0.1); E.wait(0.5);
    const last = E.prop('coco', 940, -300, { size: 0.5, color: '#9fd05a' }); last.layer(1500); { const a = t2.anchor('top', E.t + 0.3); last.set({ x: a[0] }); last.tw({ y: a[1] + 8 }, 0.3, 'in'); } E.wait(0.3); t2.tw({ turn: 0.55 }, 0); t2.bonk({ dur: 1.6 }); last.arcTo(800, GY, 200, 0.6, { spin: -360 }); E.mark('lastbonk'); // one more. A small one
    E.wait(0.6); last.set({ spin: 0 }); E.cam.to({ x: 1040, y: 620, zoom: 1.3 }, 0.8); b2.face('happy', 0.3, 'io'); b2.voice('laugh', { dur: 0.7, gain: 0.6 }); E.wait(1.0); E.music('chill'); b2.face('zen', 0.4, 'io');
    t2.face('dizzy', 0.2, 'lin', { sm: 0.6 }); E.wait(0.8); t2.face('smile', 0.4); t2.look(1, -0.2); E.wait(1.0);
    E.end(t2);
  },
};
