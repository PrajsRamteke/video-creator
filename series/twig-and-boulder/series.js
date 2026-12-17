// Twig & Boulder: everything this series adds to the toon engine (cast, jungle places, props, tunes, helpers).
// engine/toon/load.js runs setup() before every episode's build(). What it returns is merged into T.
exports.setup = (E, T) => {
  const { K, RIG, CH, WHO, TAU, W, H, GY, TILE, clamp, hash, arm, drawArm, tinter, Step, EASE, cloud, sunburst, logo } = T;
  const { INK, shade, mixc, alpha, paint, ell, rr, poly, line, smooth, blob, vgrad, glow, text } = K;

  // ---------------- faces, voices, feel ----------------
  Object.assign(K.FACES, {
    chill: { lid: 0.42, sm: 0.3, mw: 0.8, by: -0.05 },                       // Boulder's resting face
    zen: { eo: 0, ec: 1, sm: 0.5, mw: 0.8, bl: 0.3 },                        // eyes closed, tiny smile
    strain: { la: -0.6, lid: 0.3, ba: -0.8, by: -0.3, sm: -0.6, te: 1, mo: 0.35, mw: 1.1, bl: 0.9 },
    aim: { lid: 0.38, la: -0.5, ba: -0.7, by: -0.2, sm: 0.1, mw: 0.6, tg: 0.7, ps: 0.7 },
  });
  Object.assign(WHO, { twig: { f0: 370, fs: 1.36, lv: 'e', rate: 0.9 }, boulder: { f0: 88, fs: 0.76, lv: 'u', rate: 1.45 }, tot: { f0: 640, fs: 1.62, lv: 'i', rate: 0.8 } });
  Object.assign(CH, {
    twig: { walk: 300, run: 1050, step: 86, h: 250, w: 200, voice: 'twig' },
    boulder: { walk: 180, run: 560, step: 150, h: 440, w: 440, heavy: true, voice: 'boulder' },
    tot: { walk: 220, run: 800, step: 60, h: 110, w: 120, voice: 'tot', noStep: true },
  });

  // ---------------- TWIG: small chameleon. Skin colours and patterns morph (T.skin) ----------------
  const SK = {
    green: { body: '#7bd63f', belly: '#eaf7a8', dark: '#3f9a3a', pat: 'spots' },
    leaf: { body: '#2f9a4f', belly: '#8fd66a', dark: '#1f6f3f', pat: 'leaf' },
    pink: { body: '#ff7fb5', belly: '#ffe1ee', dark: '#d94f8c', pat: 'dots' },
    red: { body: '#f2503f', belly: '#ffc2a8', dark: '#b52e2a', pat: null },
    blue: { body: '#4aa8f0', belly: '#d2ecff', dark: '#2a6fc0', pat: null },
    plaid: { body: '#f2c53d', belly: '#fff0b0', dark: '#c0392b', pat: 'plaid' },
    melon: { body: '#ff5d6c', belly: '#ffd0c8', dark: '#2f8f3f', pat: 'seeds' },
    stripes: { body: '#3fb24f', belly: '#c9efae', dark: '#1f6f3a', pat: 'stripes' },
    shroom: { body: '#f2503f', belly: '#ffe9dc', dark: '#b52e2a', pat: 'dots' },
    mud: { body: '#9a7350', belly: '#cfa97f', dark: '#6b4a30', pat: null },
    stone: { body: '#9aa3b5', belly: '#d5dbe6', dark: '#6b7388', pat: null },
  };
  const skinOf = (P) => {
    const st = P.e && P.e.st.skin ? P.e.st.skin.at(P.t) : null, a = SK[(st && st.a) || 'green'], b = SK[(st && st.b) || 'green'], p = st ? clamp(P.val('skinP')) : 1;
    return { body: mixc(a.body, b.body, p), belly: mixc(a.belly, b.belly, p), dark: mixc(a.dark, b.dark, p), pa: a.pat, pb: b.pat, p };
  };
  const PAT = {
    spots(c, S) { for (const [x, y, r] of [[-58, -92, 13], [-70, -58, 9], [-44, -40, 7], [-66, -208, 10]]) ell(c, x, y, r, r, S.dark); },
    dots(c) { for (const [x, y, r] of [[-56, -200, 13], [30, -232, 10], [66, -150, 11], [-64, -110, 12], [-30, -44, 10], [52, -70, 12], [8, -112, 8], [-76, -160, 8]]) ell(c, x, y, r, r, '#ffffff'); },
    plaid(c, S) { for (let x = -96; x < 100; x += 46) { c.fillStyle = alpha(S.dark, 0.6); c.fillRect(x, -270, 17, 280); } for (let y = -250; y < 0; y += 46) { c.fillStyle = alpha('#2a6fc0', 0.5); c.fillRect(-110, y, 220, 15); } },
    seeds(c) { for (const [x, y, r] of [[-54, -206, 0.4], [34, -226, -0.3], [64, -140, 0.5], [-62, -104, -0.5], [-34, -40, 0.2], [50, -54, -0.2], [-74, -156, 0.3]]) ell(c, x, y, 6, 10, '#3a1c22', null, 0, r); },
    leaf(c, S) { for (const [x, y, r] of [[-50, -200, 0.5], [40, -218, -0.6], [62, -130, 0.8], [-60, -96, -0.4], [-20, -40, 0.6], [44, -48, -0.8]]) { ell(c, x, y, 22, 10, S.dark, null, 0, r); } },
    stripes(c, S) { for (let i = -2; i <= 2; i++) { c.beginPath(); for (let k = 0; k <= 10; k++) c[k ? 'lineTo' : 'moveTo'](i * 40 + (k % 2 ? 8 : -8), -260 + k * 26); paint(c, null, S.dark, 15); } },
  };
  RIG.twig = (P) => {
    const V = P.val || (() => 0), C = tinter(P), t = P.t, F = P.F, S0 = skinOf(P), S = { ...S0, body: C(S0.body), belly: C(S0.belly), dark: C(S0.dark) };
    const ph = P.walk * TAU, g = P.gait, tx = P.turn * 14, br = Math.sin(t * 2.8 + P.seed) * 1.5, wad = Math.sin(ph) * 0.1 * g, bob = -Math.abs(Math.sin(ph)) * 8 * g;
    const aL = arm(P, -64, -118 + bob, -1, P.armL + Math.sin(ph) * 24 * g, 86, 21), aR = arm(P, 64, -118 + bob, 1, P.armR - Math.sin(ph) * 24 * g, 86, 21);
    const lag = clamp(-P.vx * 0.03, -30, 30) + Math.sin(t * 3 + P.seed) * 2, lagY = clamp(P.vy * 0.02, -14, 20), ghost = clamp(V('ghost')), split = V('split');
    const rot = (x, y) => { const cs = Math.cos(wad), sn = Math.sin(wad); return [x * cs - y * sn, x * sn + y * cs + bob]; };
    const anchors = { head: rot(0, -246), top: rot(-4, -276), face: rot(tx, -178), mouth: rot(tx * 1.5 + 4, -122), center: rot(0, -120), feet: [0, 0], handL: aL.hand, handR: aR.hand };
    const bodyP = (q) => smooth(q, [[0, -250], [52, -238], [88, -196 - br], [90, -150], [70, -112], [80, -62], [60, -22], [0, -8], [-60, -22], [-80, -62], [-70, -112], [-90, -150], [-88, -196 - br], [-52, -238]]);
    const limb = shade(S.body, 0.86);
    return {
      anchors, h: 250, w: 200,
      draw(c) {
        const A0 = c.globalAlpha, A1 = A0 * (1 - ghost * 0.94);
        c.globalAlpha = A1;
        for (const s of [-1, 1]) { const p = ph + (s > 0 ? 0 : Math.PI), lift = Math.max(0, Math.sin(p)) * 20 * g, fw = Math.cos(p) * 18 * g; c.save(); c.translate(s * 34 + 8 + fw, -9 - lift); c.rotate(-lift * 0.02); blob(c, (q) => { q.beginPath(); q.ellipse(4, 0, 32, 15, 0, 0, TAU); }, limb, { sh: [0, -5] }); line(c, [[20, -9], [27, 4]], INK, 4); c.restore(); }
        c.save(); c.translate(0, bob); c.rotate(wad);
        // curly tail (wags a little, drags behind when he moves)
        c.save(); c.translate(-60, -40); c.rotate(Math.sin(t * 2.2 + P.seed) * 0.12 - lag * 0.012); c.beginPath(); c.moveTo(6, 4); c.quadraticCurveTo(-28, 12, -52, -8);
        for (let i = 1; i <= 28; i++) { const p = i / 28, a = Math.PI * 0.5 + p * TAU * 1.3, r = 38 * (1 - p * 0.84); c.lineTo(-52 + Math.cos(a) * r, -46 + Math.sin(a) * r); }
        paint(c, null, INK, 31); paint(c, null, limb, 20); c.restore();
        // head crest
        blob(c, (q) => { q.beginPath(); q.moveTo(-50, -222); q.quadraticCurveTo(-44 + lag * 0.3, -284, -6 + lag * 0.6, -302 + lagY); q.quadraticCurveTo(32, -274, 52, -226); q.closePath(); }, limb, { sh: [8, -4] });
        if (!aL.front) drawArm(c, { ...aL, sy: -118 }, limb, { curl: 5 }); if (!aR.front) drawArm(c, { ...aR, sy: -118 }, limb, { curl: 5 });
        blob(c, bodyP, S.body, { sh: [11, -9], dark: shade(S.body, 0.76) });
        c.save(); bodyP(c); c.clip();
        ell(c, tx * 0.5, -66, 50, 62, S.belly); for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(tx * 0.5 - 36 + i * 5, -84 + i * 22); c.quadraticCurveTo(tx * 0.5, -78 + i * 22, tx * 0.5 + 36 - i * 5, -84 + i * 22); paint(c, null, shade(S.belly, 0.86), 3); }
        if (S.pa && S.p < 0.98) { c.globalAlpha = A1 * (1 - S.p); PAT[S.pa](c, S); } if (S.pb && S.p > 0.02) { c.globalAlpha = A1 * S.p; PAT[S.pb](c, S); } c.globalAlpha = A1;
        c.restore();
        // turret eyes: each sits in a cone and can look its own way (the `split` value)
        const ex = tx * 1.2, ey = -184, eo = { skin: shade(S.body, 0.9), blink: P.blink, t };
        for (const s of [-1, 1]) { blob(c, (q) => { q.beginPath(); q.ellipse(ex + s * 47, ey, 45, 45, 0, 0, TAU); }, shade(S.body, 0.9), { sh: [s * -5, -6], dark: shade(S.body, 0.68) }); c.beginPath(); c.ellipse(ex + s * 47, ey, 37, 37, 0, 0, TAU); paint(c, null, shade(S.body, 0.7), 3); }
        c.globalAlpha = A0; // the eyes stay visible when the rest of him fades into the background
        K.eye(c, ex - 47, ey, 27, { ...F, lx: F.lx * (1 - 2 * split), ly: F.ly * (1 - split) - split * 0.5 }, -1, eo); K.eye(c, ex + 47, ey, 28, F, 1, eo);
        c.globalAlpha = A1;
        const by = ey - 28 * F.es * Math.min(1.1, Math.max(0.5, F.eo)) - 22;
        for (const s of [-1, 1]) K.brow(c, ex + s * 48, by, 46, F, s, S.dark, 9);
        K.blush(c, tx * 1.3 - 66, -134, 14, F.bl); K.blush(c, tx * 1.3 + 66, -134, 14, F.bl);
        ell(c, tx * 1.5 - 4, -148, 3, 3.5, INK); ell(c, tx * 1.5 + 12, -148, 3, 3.5, INK);
        K.mouth(c, tx * 1.5 + 4, -126, 44, F, { t });
        if (aL.front) drawArm(c, { ...aL, sy: -118 }, limb, { curl: 5 }); if (aR.front) drawArm(c, { ...aR, sy: -118 }, limb, { curl: 5 });
        c.restore(); c.globalAlpha = A0;
      },
    };
  };

  // ---------------- BOULDER: huge capybara who cannot be bothered ----------------
  RIG.boulder = (P) => {
    const C = tinter(P), L = P.look || {}, t = P.t, F = P.F, fur = C(L.body || '#b8824e'), bel = C('#e6c092'), muz = C('#d9aa78'), nose = C('#4a2f25'), earIn = C('#8a5636'), bw = C('#5a3a22');
    const ph = P.walk * TAU, g = P.gait, tx = P.turn * 18, br = Math.sin(t * 1.5 + P.seed) * 3.5, sq = 1 + Math.sin(ph * 2) * 0.045 * g, bob = -Math.abs(Math.sin(ph)) * 12 * g, jig = clamp(P.vx * 0.012, -10, 10);
    const aL = arm(P, -188, -214 + bob, -1, P.armL + Math.sin(ph) * 12 * g, 120, 40), aR = arm(P, 188, -214 + bob, 1, P.armR - Math.sin(ph) * 12 * g, 120, 40);
    const body = (q) => smooth(q, [[0, -438], [84, -434], [128, -396], [136, -320], [168, -250], [206 + br - jig, -160], [210 + br - jig, -84], [170, -22], [0, -6], [-170, -22], [-210 - br - jig, -84], [-206 - br - jig, -160], [-168, -250], [-136, -320], [-128, -396], [-84, -434]]);
    const lag = clamp(-P.vx * 0.03, -24, 24), tw = Math.pow(Math.max(0, Math.sin(t * 0.83 + P.seed * 5)), 30); // an ear twitches now and then
    const anchors = { head: [0, -440 + bob], top: [0, -438 + bob], face: [tx, -344 + bob], mouth: [tx * 1.3, -262 + bob], center: [0, -200 + bob], feet: [0, 0], handL: aL.hand, handR: aR.hand };
    return {
      anchors, h: 440, w: 440,
      draw(c) {
        for (const s of [-1, 1]) { const p = ph + (s > 0 ? 0 : Math.PI), lift = Math.max(0, Math.sin(p)) * 18 * g; c.save(); c.translate(s * 104, -16 - lift); c.rotate(s * 0.12); blob(c, (q) => { q.beginPath(); q.ellipse(0, 0, 62, 27, 0, 0, TAU); }, shade(fur, 0.86), { sh: [0, -7] }); for (const k of [-1, 0, 1]) line(c, [[s * 30 + k * 13, -12], [s * 34 + k * 14, 8]], INK, 4); c.restore(); }
        c.save(); c.translate(0, bob); c.scale(1 / sq, sq);
        for (const s of [-1, 1]) { c.save(); c.translate(s * 104, -420); c.rotate(s * (0.3 + (s > 0 ? tw : 0) * 0.5)); blob(c, (q) => { q.beginPath(); q.ellipse(0, -8, 30, 28, 0, 0, TAU); }, shade(fur, 0.9), { sh: [0, -5] }); ell(c, 0, -8, 15, 15, earIn); c.restore(); }
        if (!aL.front) drawArm(c, { ...aL, sy: -214 }, shade(fur, 0.9), { curl: 8, fingers: 1 }); if (!aR.front) drawArm(c, { ...aR, sy: -214 }, shade(fur, 0.9), { curl: 8, fingers: 1 });
        blob(c, body, fur, { sh: [16, -12], dark: shade(fur, 0.78) });
        c.save(); body(c); c.clip(); ell(c, tx * 0.4, -104, 150, 118, bel); ell(c, tx * 0.4 - 12, -114, 134, 104, shade(bel, 1.1)); c.restore();
        for (const [dx, hh, k] of [[-14, 20, 1.1], [2, 30, 1], [18, 18, 0.8]]) { c.beginPath(); c.moveTo(dx, -434); c.quadraticCurveTo(dx + lag * 0.4 * k + 4, -446 - hh * 0.6, dx + 8 + lag * k, -440 - hh); paint(c, null, INK, 13); paint(c, null, shade(fur, 0.8), 6); }
        const ex = tx, ey = -366, eo = { skin: fur, blink: P.blink, t };
        K.eye(c, ex - 80, ey, 19, F, -1, eo); K.eye(c, ex + 80, ey, 20, F, 1, eo);
        const by = ey - 20 * F.es * Math.min(1.1, Math.max(0.5, F.eo)) - 12;
        K.brow(c, ex - 80, by, 44, { ...F, by: F.by * 0.7 }, -1, bw, 10); K.brow(c, ex + 80, by, 44, { ...F, by: F.by * 0.7 }, 1, bw, 10);
        const mx = tx * 1.3, lift = F.sm * 4;
        K.blush(c, mx - 120, -296, 18, F.bl); K.blush(c, mx + 120, -296, 18, F.bl);
        blob(c, (q) => { q.beginPath(); q.roundRect(mx - 96, -352 - lift, 192, 132, 58); }, muz, { sh: [8, -8], dark: shade(muz, 0.84) }); // the big blunt snout
        blob(c, (q) => { q.beginPath(); q.moveTo(mx - 38, -338 - lift); q.bezierCurveTo(mx - 36, -356 - lift, mx + 36, -356 - lift, mx + 38, -338 - lift); q.bezierCurveTo(mx + 30, -312 - lift, mx - 30, -312 - lift, mx - 38, -338 - lift); q.closePath(); }, nose, { sh: null, lw: 5 }); ell(c, mx - 12, -342 - lift, 10, 5, 'rgba(255,255,255,.45)');
        line(c, [[mx, -316 - lift], [mx, -286 - lift]], INK, 4);
        for (const s of [-1, 1]) for (const [dx, dy] of [[52, -300], [68, -284], [50, -270]]) ell(c, mx + s * dx, dy - lift, 3.2, 3.2, bw);
        const gm = K.mouth(c, mx, -270, 36, F, { t });
        if (F.mo < 0.07) rr(c, mx - 12, gm.mu - 1, 24, 15, 4, '#fffdf2', INK, 4); // two little front teeth
        if (aL.front) drawArm(c, { ...aL, sy: -214 }, fur, { curl: 8, fingers: 1 }); if (aR.front) drawArm(c, { ...aR, sy: -214 }, fur, { curl: 8, fingers: 1 });
        c.restore();
      },
    };
  };

  // ---------------- TOT: tiny round bird that sits on Boulder ----------------
  RIG.tot = (P) => {
    const C = tinter(P), L = P.look || {}, t = P.t, F = P.F, col = C(L.body || '#3fb4f2'), bel = C(L.belly || '#eaf8ff'), bk = C('#ffa52e'), dk = shade(col, 0.74);
    const fl = Math.sin(t * (5 + 16 * P.gait) + P.seed) * (0.16 + 0.8 * P.gait), tx = P.turn * 9, lag = clamp(-P.vx * 0.02, -14, 14);
    const anchors = { head: [0, -108], top: [0, -110], face: [tx + 6, -68], mouth: [tx + 30, -52], center: [0, -56], feet: [0, 0], handL: [-20, -40], handR: [20, -40] };
    const wing = (c, s) => { c.save(); c.translate(-10, -62); c.rotate(s * (0.5 - fl * 1.1)); blob(c, (q) => { q.beginPath(); q.moveTo(8, -4); q.bezierCurveTo(-20, -24, -62, -22, -74, 6); q.bezierCurveTo(-52, 22, -18, 24, 8, 12); q.closePath(); }, dk, { sh: [0, -4], lw: 5 }); c.restore(); };
    return {
      anchors, h: 110, w: 120,
      draw(c) {
        for (const s of [-1, 1]) { line(c, [[s * 13, -14], [s * 13, -1]], bk, 5); line(c, [[s * 13 - 7, 0], [s * 13 + 11, 0]], bk, 5); }
        poly(c, [[-40, -52], [-82 + lag, -78], [-78 + lag, -40]], dk, INK, 5);
        if (P.gait > 0.3) wing(c, -1);
        blob(c, (q) => { q.beginPath(); q.arc(0, -58, 50, 0, TAU); }, col, { sh: [7, -7], dark: dk });
        c.save(); c.beginPath(); c.arc(0, -58, 50, 0, TAU); c.clip(); ell(c, tx * 0.6 + 12, -34, 36, 30, bel); c.restore();
        for (const [dx, k] of [[-6, 1], [8, 0.7]]) { c.beginPath(); c.moveTo(dx, -104); c.quadraticCurveTo(dx - 6 + lag * 0.4 * k, -122, dx - 14 + lag * k, -128); paint(c, null, INK, 11); paint(c, null, col, 5); }
        wing(c, 1);
        const eo = { skin: col, blink: P.blink, t, lw: 4 };
        K.eye(c, tx - 8, -74, 13, F, -1, eo); K.eye(c, tx + 26, -74, 13, F, 1, eo);
        K.brow(c, tx - 8, -92, 18, F, -1, INK, 4, null); K.brow(c, tx + 26, -92, 18, F, 1, INK, 4, null);
        K.blush(c, tx - 24, -54, 8, Math.max(0.6, F.bl)); K.blush(c, tx + 42, -54, 8, Math.max(0.6, F.bl));
        K.beak(c, tx + 12, -52, 13, F, bk, { t, lw: 4 });
      },
    };
  };

  // ---------------- places: the riverbank (home) and the deep jungle ----------------
  const JP = {
    day: { sky: ['#3fb2ec', '#9fe3f2', '#fff6cf'], hill: ['#9adcc8', '#62bf9c'], tree: ['#2f9a63', '#237a52', '#3fb873'], trunk: '#7a5236', river: ['#59c8ec', '#2a8fcf'], grass: ['#a4df52', '#58ad3a'], edge: '#3f8f2f', dirt: '#ecd08f', cloud: '#ffffff' },
    sunset: { sky: ['#5b3f8f', '#f27a6b', '#ffd08a'], hill: ['#c47f9f', '#8f548d'], tree: ['#3f6f6a', '#2f5560', '#4f8a72'], trunk: '#5a3a3a', river: ['#f7a47e', '#8a4f8f'], grass: ['#d4c659', '#7f9a3f'], edge: '#5f7a2f', dirt: '#f3c68e', cloud: '#ffd3bd' },
    night: { sky: ['#0b1038', '#1a2a6a', '#2f4f8f'], hill: ['#2a3f7a', '#1f2f62'], tree: ['#1f4a5a', '#16384a', '#2a5f66'], trunk: '#2a2a4a', river: ['#2a4f9a', '#162a66'], grass: ['#4f8a6a', '#2f5f55'], edge: '#1f4a45', dirt: '#7f93ad', cloud: '#34488f' },
  };
  const jp = (o) => JP[o.time] || JP.day;
  function jungleSky(c, t, o, cam) {
    const P = jp(o), px = -(cam.cx - 960) * 0.04, py = -(cam.cy - 540) * 0.04;
    c.fillStyle = vgrad(c, 0, H * 0.72, P.sky); c.fillRect(0, 0, W, H);
    if (o.time === 'night') { for (let i = 0; i < 90; i++) { c.globalAlpha = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * (1 + hash(i) * 3) + i)); c.fillStyle = '#fff'; c.beginPath(); c.arc(hash(i + 1) * W + px, hash(i + 2) * 520 + py, 1.2 + 2.6 * hash(i + 3), 0, TAU); c.fill(); } c.globalAlpha = 1; glow(c, 1500 + px, 180 + py, 260, '#cfd9ff', 0.45); ell(c, 1500 + px, 180 + py, 76, 76, '#f5f7ff'); ell(c, 1476 + px, 162 + py, 15, 15, '#d5dcf5'); ell(c, 1526 + px, 204 + py, 10, 10, '#d5dcf5'); }
    else if (o.time === 'sunset') { glow(c, 520 + px, 540 + py, 540, '#ffe9a0', 0.8); ell(c, 520 + px, 540 + py, 140, 140, '#fff1b5'); }
    else { glow(c, 330 + px, 170 + py, 420, '#fffbd0', 0.9); ell(c, 330 + px, 170 + py, 90, 90, '#fff3a6'); ell(c, 330 + px, 170 + py, 74, 74, '#fffbe2'); }
    for (let i = 0; i < 5; i++) { const x = ((hash(i + 20) * 2600 + t * (5 + 4 * hash(i + 30))) % 2700) - 350; c.globalAlpha = o.time === 'night' ? 0.5 : 0.92; cloud(c, x + px * 2, 70 + hash(i + 50) * 250 + py, 0.7 + hash(i + 40) * 0.8, P.cloud); } c.globalAlpha = 1;
  }
  const hills = (c, o) => {
    const P = jp(o);
    for (const [k, base, amp, col] of [[0, 590, 150, P.hill[0]], [1, 650, 100, P.hill[1]]]) { c.beginPath(); c.moveTo(-700, 1500); for (let x = -700; x <= 2620; x += 40) c.lineTo(x, base - amp * (0.5 + 0.5 * Math.sin((x * TAU * (2 + k)) / TILE + k * 2.3)) - 26 * Math.sin((x * TAU * (5 + k * 2)) / TILE + k)); c.lineTo(2620, 1500); c.closePath(); c.fillStyle = col; c.fill(); }
    const g = c.createLinearGradient(0, 520, 0, 700); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(255,255,255,.4)'); c.fillStyle = g; c.fillRect(-700, 520, 3400, 180);
  };
  const tree = (c, x, y, s, P, k) => {
    line(c, [[x, y], [x + 6 * s, y - 150 * s]], P.trunk, 26 * s);
    for (const [dx, dy, r] of [[-64, -160, 70], [56, -172, 80], [-4, -236, 88], [78, -116, 56], [-84, -104, 54]]) ell(c, x + dx * s, y + dy * s, r * s, r * s * 0.92, P.tree[k % 3]);
    ell(c, x - 22 * s, y - 262 * s, 46 * s, 22 * s, 'rgba(255,255,255,.13)'); ell(c, x + 50 * s, y - 196 * s, 38 * s, 18 * s, 'rgba(255,255,255,.1)');
  };
  const palm = (c, x, y, s, P) => {
    c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 44 * s, y - 180 * s, x + 10 * s, y - 330 * s); paint(c, null, P.trunk, 24 * s);
    const hx = x + 10 * s, hy = y - 330 * s;
    for (let i = 0; i < 6; i++) { const a = -Math.PI * (0.06 + i * 0.176), L = 180 * s; c.beginPath(); c.moveTo(hx, hy); c.quadraticCurveTo(hx + Math.cos(a) * L * 0.6, hy + Math.sin(a) * L * 0.9 - 30 * s, hx + Math.cos(a) * L, hy + Math.sin(a) * L * 0.5 + 64 * s); paint(c, null, P.tree[i % 3], 30 * s); }
    ell(c, hx - 10 * s, hy + 12 * s, 13 * s, 13 * s, '#6b4a2f'); ell(c, hx + 12 * s, hy + 16 * s, 12 * s, 12 * s, '#5a3d27');
  };
  const farBank = (c, o) => {
    const P = jp(o);
    for (let i = 0; i < 13; i++) { const x = -600 + i * 246 + hash(i + 3) * 90, s = 0.75 + hash(i + 5) * 0.5; if (i % 4 === 2) palm(c, x, 664, s * 1.05, P); else tree(c, x, 664, s, P, i); }
    c.fillStyle = P.grass[1]; c.fillRect(-700, 640, 3400, 30);
    c.fillStyle = vgrad(c, 662, 900, P.river); c.fillRect(-700, 662, 3400, 900); c.fillStyle = 'rgba(255,255,255,.4)'; c.fillRect(-700, 662, 3400, 4);
    for (let i = 0; i < 60; i++) { const x = -640 + hash(i + 200) * 3200, y = 676 + hash(i + 201) * 110, w = 30 + hash(i + 202) * 80; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + w / 2, y - 6, x + w, y); paint(c, null, 'rgba(255,255,255,.3)', 3.5); }
    for (let i = 0; i < 6; i++) { const x = -560 + i * 540 + hash(i + 70) * 200, y = 700 + hash(i + 71) * 50; ell(c, x, y, 44, 13, mixc(P.tree[2], '#ffffff', 0.1)); if (i % 2) ell(c, x + 8, y - 8, 9, 7, '#ff8fc0'); }
  };
  const gy0 = (x) => 786 + 8 * Math.sin((x * TAU * 3) / TILE) + 5 * Math.sin((x * TAU * 8) / TILE + 1);
  const flower = (c, x, y, r, col) => { for (let k = 0; k < 5; k++) { const a = (k / 5) * TAU; ell(c, x + Math.cos(a) * r, y + Math.sin(a) * r * 0.7, r * 0.72, r * 0.52, col); } ell(c, x, y, r * 0.5, r * 0.36, '#ffd23f'); };
  const ground = (c, o, path) => {
    const P = jp(o);
    c.beginPath(); c.moveTo(-700, 1500); for (let x = -700; x <= 2620; x += 40) c.lineTo(x, gy0(x)); c.lineTo(2620, 1500); c.closePath(); c.fillStyle = vgrad(c, 780, 1440, [[0, P.grass[0]], [1, P.grass[1]]]); c.fill();
    c.fillStyle = P.grass[0]; for (let i = 0; i < 100; i++) { const x = -640 + i * 32 + hash(i + 3) * 14, y = gy0(x) + 5, h1 = 16 + 16 * hash(i), h2 = 10 + 14 * hash(i + 9); c.beginPath(); c.moveTo(x - 11, y); c.lineTo(x - 5, y - h1); c.lineTo(x + 1, y); c.lineTo(x + 8, y - h2); c.lineTo(x + 14, y); c.closePath(); c.fill(); }
    for (let i = 0; i < 34; i++) ell(c, -640 + hash(i + 90) * 3200, 800 + hash(i + 91) * 600, 40 + hash(i + 92) * 90, 6 + hash(i + 93) * 8, alpha(P.grass[1], 0.4));
    if (path) { c.fillStyle = alpha(P.dirt, 0.6); c.beginPath(); c.roundRect(-700, 846, 3400, 86, 40); c.fill(); for (let i = 0; i < 26; i++) ell(c, -640 + hash(i + 300) * 3200, 858 + hash(i + 301) * 64, 10 + hash(i + 302) * 16, 4, alpha(shade(P.dirt, 0.8), 0.6)); }
    else ell(c, 960, 902, 860, 56, alpha(P.dirt, 0.5));
    for (let i = 0; i < 26; i++) { const x = -640 + hash(i + 400) * 3200, y = (i % 3 ? 960 : 808) + hash(i + 401) * (i % 3 ? 420 : 18); flower(c, x, y, 9 + 5 * hash(i + 402), ['#ff7fb5', '#ffffff', '#ffd23f', '#c9a4ff'][i % 4]); }
    for (let i = 0; i < 9; i++) { const x = -640 + hash(i + 500) * 3200, y = 980 + hash(i + 501) * 380; ell(c, x, y, 20 + 16 * hash(i), 9, '#aeb9cc'); ell(c, x - 4, y - 3, 12, 4, '#d5dbe6'); }
  };
  const bigLeaves = (c, t, o) => { // dark leaves in the bottom corners, in front of everything: depth
    const P = jp(o), col = shade(P.tree[1], 0.62);
    for (const [x, y, d] of [[-150, 1230, 1], [2070, 1230, -1]]) for (let i = 0; i < 4; i++) { c.save(); c.translate(x + d * i * 34, y); c.rotate(d * (-0.3 + i * 0.36) + Math.sin(t * 0.8 + i * 1.7) * 0.025); c.scale(1.25, 1.25); c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(52, -80, 66, -220, 0, -320); c.bezierCurveTo(-66, -220, -52, -80, 0, 0); c.closePath(); c.fillStyle = i % 2 ? col : shade(col, 1.18); c.fill(); line(c, [[0, -10], [0, -290]], shade(col, 1.4), 4); c.restore(); }
  };
  const motes = (c, t, o) => { // drifting pollen by day, fireflies at night
    const night = o.time === 'night';
    for (let i = 0; i < 16; i++) { const x = ((hash(i + 600) * 2400 + t * (10 + 14 * hash(i + 601))) % 2500) - 250, y = 360 + hash(i + 602) * 420 + Math.sin(t * (0.6 + hash(i)) + i) * 24, k = 0.5 + 0.5 * Math.sin(t * (1.5 + 2 * hash(i + 5)) + i * 3);
      if (night) { glow(c, x, y, 26, '#eaff7a', 0.7 * k); ell(c, x, y, 4, 4, '#f6ffb0'); } else ell(c, x, y, 3 + 2 * hash(i + 7), 3 + 2 * hash(i + 7), `rgba(255,255,225,${(0.25 + 0.4 * k).toFixed(2)})`); }
  };
  E.defPlace('bank', { sky: jungleSky, layers: [{ d: 0.2, draw: hills }, { d: 0.55, draw: farBank }, { d: 1, draw: (c, o) => ground(c, o, false) }], live: motes, front: bigLeaves });
  E.defPlace('jungle', {
    sky(c, t, o, cam) { const P = jp(o); c.fillStyle = vgrad(c, 0, H, [shade(P.tree[1], 0.7), P.tree[1], P.tree[2]]); c.fillRect(0, 0, W, H); for (let i = 0; i < 5; i++) { const x = 160 + i * 400 + Math.sin(t * 0.3 + i) * 30 - (cam.cx - 960) * 0.08; const g = c.createLinearGradient(0, 0, 0, 800); g.addColorStop(0, 'rgba(255,250,200,.3)'); g.addColorStop(1, 'rgba(255,250,200,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(x, -20); c.lineTo(x + 90, -20); c.lineTo(x + 330, 820); c.lineTo(x + 130, 820); c.closePath(); c.fill(); } },
    layers: [
      { d: 0.3, draw(c, o) { const P = jp(o), col = shade(P.tree[1], 0.66); for (let i = 0; i < 16; i++) { const x = -640 + i * 200 + hash(i) * 70, w = 36 + hash(i + 1) * 40; c.fillStyle = col; c.fillRect(x, -400, w, 1240); } for (let i = 0; i < 22; i++) ell(c, -640 + i * 150 + hash(i + 8) * 60, -120 + hash(i + 9) * 200, 150, 120, shade(P.tree[1], 0.8)); } },
      { d: 0.62, draw(c, o) { const P = jp(o), tr = shade(P.trunk, 0.82);
        for (let i = 0; i < 9; i++) { const x = -600 + i * 356 + hash(i + 20) * 100, w = 80 + hash(i + 21) * 50; c.fillStyle = tr; c.beginPath(); c.moveTo(x - w * 0.7, 830); c.quadraticCurveTo(x - w * 0.45, 640, x - w * 0.5, -400); c.lineTo(x + w * 0.5, -400); c.quadraticCurveTo(x + w * 0.45, 640, x + w * 0.7, 830); c.closePath(); c.fill(); c.fillStyle = 'rgba(255,255,255,.1)'; c.fillRect(x - w * 0.36, -400, w * 0.2, 1200);
          c.beginPath(); c.moveTo(x + w * 0.5, -400); c.bezierCurveTo(x + 120, 40, x + 150 + hash(i) * 60, 200, x + 130, 420 + hash(i + 2) * 160); paint(c, null, P.tree[1], 9); for (let k = 0; k < 4; k++) ell(c, x + 126 + (k % 2 ? 16 : -14), 150 + k * 80 + hash(i + k) * 30, 22, 11, P.tree[2], null, 0, k % 2 ? 0.6 : -0.6); }
        for (let i = 0; i < 14; i++) { const x = -640 + i * 230 + hash(i + 40) * 90; for (let k = -2; k <= 2; k++) { c.beginPath(); c.moveTo(x, 822); c.quadraticCurveTo(x + k * 30, 740, x + k * 62, 730 + Math.abs(k) * 22); paint(c, null, P.tree[(i + k + 6) % 3], 15); } } } },
      { d: 1, draw(c, o) { const P = jp(o); ground(c, o, true);
        for (let i = 0; i < 7; i++) { const x = -560 + i * 460 + hash(i + 60) * 160, y = 806; rr(c, x - 7, y - 30, 14, 32, 5, '#fff3dc', INK, 4); blob(c, (q) => { q.beginPath(); q.moveTo(x - 30, y - 28); q.bezierCurveTo(x - 30, y - 70, x + 30, y - 70, x + 30, y - 28); q.closePath(); }, '#ff5a5a', { sh: [5, -4], lw: 4 }); ell(c, x - 10, y - 46, 6, 5, '#fff'); ell(c, x + 12, y - 40, 5, 4, '#fff'); }
        for (let i = 0; i < 26; i++) { const x = -660 + i * 128 + hash(i + 80) * 50, L = 130 + hash(i + 81) * 190; c.save(); c.translate(x, -380); c.rotate((hash(i + 82) - 0.5) * 0.5); c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(60, L * 0.3, 70, L * 0.8, 0, L); c.bezierCurveTo(-70, L * 0.8, -60, L * 0.3, 0, 0); c.closePath(); c.fillStyle = P.tree[i % 3]; c.fill(); line(c, [[0, 8], [0, L - 12]], shade(P.tree[i % 3], 0.8), 4); c.restore(); } } }],
    live: motes, front: bigLeaves,
  });
  E.defPlace('title', { abstract: true, draw(c, t, o) {
    sunburst(c, t, '#3fbf6f', '#2fa85f'); const s = t < 0.25 ? 0.3 + 0.7 * EASE.big(t / 0.25) : 1; logo(c, o.show || 'TWIG & BOULDER', 960, 300, 180 * s);
    const p = clamp((t - 0.45) / 0.25), e = EASE.big(p); if (p <= 0) return;
    c.font = `110px ${K.FONT}`; const tw = c.measureText(o.title || '').width, size = Math.min(110, (110 * 1300) / Math.max(1, tw)), bw = Math.min(1500, tw * (size / 110) + 150);
    c.save(); c.translate(960, 580); c.scale(e, e); c.rotate(-0.025); rr(c, -bw / 2, -76, bw, 152, 40, '#fffdf2', INK, 12); text(c, o.title || '', 0, 4, size, '#ff5d6c', null); c.restore(); text(c, 'EPISODE ' + (o.num || 1), 960, 770, 54, '#fff7d6', INK, 14);
  } });
  E.defPlace('endcard', { abstract: true, draw(c, t, o) { sunburst(c, t, '#ff7f6b', '#f2607a'); const s = t < 0.25 ? 0.3 + 0.7 * EASE.big(t / 0.25) : 1; text(c, 'THE END', 960, 300, 230 * s, '#fff', INK, 46, -0.04); if (t > 0.5) { logo(c, o.show || 'TWIG & BOULDER', 960, 620, 110); text(c, o.channel || '', 960, 800, 62, '#fff7d6', INK, 14); } } });

  // ---------------- props ----------------
  const seedDot = (c, x, y, r = 0, s = 1) => ell(c, x, y, 5 * s, 9 * s, '#3a1c22', null, 0, r);
  E.defProp('melon', { w: 270, h: 270, params: { crack: 0 }, anchors: () => ({ top: [0, -264] }), draw(c, P) {
    const R = 135, p = (q) => { q.beginPath(); q.arc(0, -R, R, 0, TAU); };
    blob(c, p, '#45b955', { sh: [-14, -14], dark: '#2c8c41', lw: 0 });
    c.save(); p(c); c.clip();
    for (let i = -2; i <= 2; i++) { c.beginPath(); for (let k = 0; k <= 12; k++) { const yy = -2 * R + (k / 12) * 2 * R, bulge = Math.sqrt(Math.max(0, 1 - Math.pow((yy + R) / R, 2))); c[k ? 'lineTo' : 'moveTo'](i * 58 * bulge + (k % 2 ? 9 : -9), yy); } paint(c, null, '#1f6f3a', 17); }
    ell(c, -52, -204, 32, 15, 'rgba(255,255,255,.42)', null, 0, -0.6); c.restore();
    p(c); paint(c, null, INK, 6);
    c.beginPath(); c.moveTo(0, -2 * R + 3); c.quadraticCurveTo(2, -2 * R - 16, 16, -2 * R - 20); paint(c, null, INK, 13); paint(c, null, '#7a5236', 6);
    if (P.crack > 0.02) { const pts = [[8, -266], [-16, -226], [14, -186], [-12, -146], [16, -104], [-8, -62], [10, -24]], n = Math.max(2, Math.ceil(clamp(P.crack) * pts.length)); line(c, pts.slice(0, n), INK, 9); line(c, pts.slice(0, n), '#ff5d6c', 4); }
  } });
  E.defProp('melonhalf', { w: 270, h: 140, anchors: () => ({ top: [0, -128] }), draw(c, P) {
    blob(c, (q) => { q.beginPath(); q.moveTo(-135, -106); q.bezierCurveTo(-135, 36, 135, 36, 135, -106); q.closePath(); }, '#45b955', { sh: [-10, -10], dark: '#2c8c41' });
    ell(c, 0, -106, 135, 34, '#eaf7c8', INK, 6); ell(c, 0, -106, 116, 25, '#ff5d6c'); ell(c, -20, -112, 70, 10, '#ff8a92');
    for (const [x, y, r] of [[-70, -104, 0.5], [-30, -96, -0.3], [14, -110, 0.2], [52, -98, -0.5], [84, -108, 0.4], [-52, -116, 0.1], [36, -118, 0.6]]) seedDot(c, x, y, r + 1.57, 0.8);
  } });
  E.defProp('slice', { w: 150, h: 112, shadow: false, draw(c, P) {
    blob(c, (q) => { q.beginPath(); q.moveTo(-72, -40); q.lineTo(0, -112); q.lineTo(72, -40); q.quadraticCurveTo(0, 22, -72, -40); q.closePath(); }, '#ff5d6c', { sh: [-6, -6], dark: '#e2445a' });
    c.beginPath(); c.moveTo(-72, -40); c.quadraticCurveTo(0, 22, 72, -40); paint(c, null, INK, 17); paint(c, null, '#45b955', 9);
    seedDot(c, -22, -44, 0.3); seedDot(c, 18, -40, -0.3); seedDot(c, 0, -70, 0);
  } });
  E.defProp('seed', { w: 22, h: 28, shadow: false, draw(c) { ell(c, 0, -14, 8, 13, '#3a1c22', INK, 3); ell(c, -2, -18, 2, 4, 'rgba(255,255,255,.5)'); } });
  E.defProp('orange', { w: 78, h: 76, anchors: () => ({ top: [0, -70] }), draw(c) {
    blob(c, (q) => { q.beginPath(); q.arc(0, -36, 36, 0, TAU); }, '#ff9a2e', { sh: [-7, -7], dark: '#e27412', lw: 5 }); for (const [x, y] of [[8, -30], [-10, -20], [16, -46]]) ell(c, x, y, 2, 2, '#e27412');
    line(c, [[0, -70], [2, -80]], INK, 8); blob(c, (q) => { q.beginPath(); q.moveTo(2, -78); q.quadraticCurveTo(22, -100, 40, -82); q.quadraticCurveTo(20, -70, 2, -78); q.closePath(); }, '#45b955', { sh: null, lw: 4 });
  } });
  E.defProp('flower', { w: 80, h: 40, shadow: false, anchors: () => ({ top: [0, -32] }), draw(c, P) { const col = P.opts.color || '#ff7fb5'; for (let k = 0; k < 6; k++) { const a = (k / 6) * TAU; ell(c, Math.cos(a) * 24, -18 + Math.sin(a) * 12, 17, 10, col, INK, 4); } ell(c, 0, -18, 14, 8, '#ffd23f', INK, 4); } });
  E.defProp('bush', { w: 440, h: 230, shadow: false, draw(c, P) {
    const col = P.opts.color || '#2f9a4f', cs = [[-150, -62, 80], [-66, -128, 98], [54, -138, 102], [150, -74, 88], [0, -60, 112]];
    for (const [x, y, r] of cs) ell(c, x, y, r, r, null, INK, 12); rr(c, -214, -70, 428, 76, 30, col, INK, 6);
    for (const [x, y, r] of cs) ell(c, x, y, r, r, col); c.fillStyle = col; c.fillRect(-206, -66, 412, 66);
    for (let i = 0; i < 14; i++) ell(c, -170 + hash(i + 7) * 340, -40 - hash(i + 8) * 170, 22, 10, i % 3 ? shade(col, 1.22) : shade(col, 0.8), null, 0, (hash(i) - 0.5) * 2);
    for (const [x, y] of [[-96, -96], [70, -70], [10, -170], [130, -130]]) ell(c, x, y, 9, 9, '#ff5a7a', INK, 3);
  } });
  E.defProp('seesaw', { w: 640, h: 100, params: { tilt: -1 }, // tilt -1 = left end on the ground, 1 = right end on the ground
    anchors: (P) => { const a = P.tilt * 0.3, e = (x) => [x * Math.cos(a) + 24 * Math.sin(a), -76 + x * Math.sin(a) - 24 * Math.cos(a)]; return { endL: e(-262), endR: e(262), top: [0, -100], center: [0, -60] }; },
    draw(c, P) {
      blob(c, (q) => smooth(q, [[-74, 0], [-52, -46], [0, -80], [52, -46], [74, 0], [0, 4]]), '#8d9dbb', { sh: [8, -6] });
      c.save(); c.translate(0, -76); c.rotate(P.tilt * 0.3); blob(c, (q) => { q.beginPath(); q.roundRect(-310, -24, 620, 24, 8); }, '#c98a4f', { sh: [0, -8], dark: '#a56a36' }); for (const x of [-220, -60, 110]) line(c, [[x, -16], [x + 44, -16]], '#a56a36', 3); c.restore();
    } });
  E.defProp('shroom', { w: 90, h: 100, draw(c, P) { rr(c, -12, -52, 24, 54, 8, '#fff3dc', INK, 5); blob(c, (q) => { q.beginPath(); q.moveTo(-46, -44); q.bezierCurveTo(-46, -112, 46, -112, 46, -44); q.closePath(); }, '#f2503f', { sh: [7, -6], lw: 5 }); ell(c, -16, -72, 9, 7, '#fff'); ell(c, 18, -62, 7, 6, '#fff'); ell(c, 4, -90, 6, 5, '#fff'); } });
  E.defProp('butterfly', { w: 70, h: 60, shadow: false, stretch: false, draw(c, P) { const col = P.opts.color || '#ffb52e', f = Math.abs(Math.sin(P.t * 13 + P.seed * 5)) * 0.8 + 0.2; for (const s of [-1, 1]) { c.save(); c.translate(0, -30); c.scale(s * f, 1); blob(c, (q) => { q.beginPath(); q.moveTo(0, 0); q.bezierCurveTo(10, -40, 46, -44, 44, -12); q.bezierCurveTo(52, 16, 16, 26, 0, 6); q.closePath(); }, col, { sh: null, lw: 4 }); ell(c, 26, -14, 7, 7, '#fff'); c.restore(); } ell(c, 0, -28, 5, 16, INK); } });
  E.defProp('tonguetip', { w: 34, h: 34, shadow: false, stretch: false, draw(c) { ell(c, 0, -17, 18, 18, '#ff6f8a', INK, 5); ell(c, -5, -23, 6, 4, 'rgba(255,255,255,.6)'); } });

  // ---------------- music ----------------
  const TH = `E5:1 G5:1 R:1 E5:1 G5:2 C6:2 | B5:1 A5:1 G5:2 E5:2 R:2 | F5:1 A5:1 R:1 F5:1 A5:2 C6:2 | B5:1 A5:1 G5:2 D5:2 R:2 | E5:1 G5:1 C6:1 G5:1 E5:2 G5:2 | A5:2 E5:1 C5:1 A4:2 C5:2 | F5:1 A5:1 C6:2 B5:1 G5:1 D5:2 | C5:2 E5:1 G5:1 C6:2 R:2`;
  E.defTune('theme', { bpm: 126, swing: 0.1, ch: 'C C F G C Am F.G C', parts: [{ inst: 'marimba', mel: TH, vol: 0.44, pan: 0.2 }, { inst: 'whistle', mel: TH, vol: 0.2, pan: -0.2, gate: 0.8 }], bass: ['habanera', 'bassp', 0.6], comp: ['offbeat', 'uke', 0.24, 0.3], drums: 'brush' });
  E.defTune('stroll', { bpm: 104, swing: 0.14, ch: 'C C F G C Am F.G C', parts: [{ inst: 'clar', mel: TH, vol: 0.34, pan: -0.15, gate: 0.8, oct: -12 }], bass: ['oompah', 'bassp', 0.6], comp: ['offbeat', 'uke', 0.24, 0.3], drums: 'brush' });
  E.defTune('zen', { bpm: 72, ch: 'F Am Bb C F Dm Gm.C F', parts: [{ inst: 'marimba', vol: 0.4, pan: 0.1, mel: `F4:2 A4:2 C5:4 | E5:2 C5:2 A4:4 | D5:2 F5:2 A#4:4 | G4:2 C5:2 E5:4 | F5:2 C5:2 A4:4 | D5:2 A4:2 F4:4 | G4:2 A#4:2 E4:2 G4:2 | F4:6 R:2` }], bass: ['hold', 'tuba', 0.25], comp: ['arp', 'uke', 0.15, -0.2], drums: 'none' });

  // ---------------- helpers (available to episodes as T.skin, T.tongue, T.stack) ----------------
  /** change Twig's colour and pattern: green, leaf, pink, red, blue, plaid, melon, stripes, shroom, mud, stone */
  const skin = (who, name, dur = 0.3) => { if (!SK[name]) throw new Error(`unknown skin "${name}". Skins: ${Object.keys(SK).join(', ')}`); const st = who.st.skin || (who.st.skin = new Step({ a: 'green', b: 'green' })), cur = st.at(E.t); st.set(E.t, { a: cur.b, b: name }); who.set({ skinP: 0 }); who.tw({ skinP: 1 }, dur, 'io'); return who; };
  /** Twig's tongue in the current scene: const tg = T.tongue(twig); tg.shoot(target | [x, y]); tg.stick(entity); tg.retract(); */
  const tongue = (who) => {
    const tip = E.prop('tonguetip', 0, 0, { hide: true }); let rope = null;
    const api = {
      tip,
      shoot(target, dur = 0.12, o = {}) { const m = who.anchor('mouth'), p = Array.isArray(target) ? target : target.anchor(o.anchor || 'center', E.t + dur); api.off(); tip.detach(); tip.show(); tip.layer(6000); tip.set({ x: m[0], y: m[1] + 17, size: 1 }); tip.tw({ x: p[0] + (o.dx || 0), y: p[1] + 17 + (o.dy || 0) }, dur, o.ease || 'snap'); rope = E.rope([who, 'mouth'], [tip, 'center'], { color: '#ff6f8a', w: 15, slack: o.slack || 0, z: 5990 }); if (o.sfx !== false) who.sfx('swish'); return api; },
      limp(slack = 120) { if (rope) rope.t1 = E.t; rope = E.rope([who, 'mouth'], [tip, 'center'], { color: '#ff6f8a', w: 15, slack, z: 5990 }); return api; },
      stick(ent, o = {}) { tip.attach(ent, o.anchor || 'center', { dx: o.dx || 0, dy: (o.dy || 0) + 17, scale: false }); return api; },
      retract(dur = 0.14) { tip.detach(); const m = who.anchor('mouth', E.t + dur); tip.tw({ x: m[0], y: m[1] + 17 }, dur, 'in'); E.at(dur, () => api.off()); return api; },
      off() { tip.hide(); if (rope) { rope.t1 = E.t; rope = null; } return api; },
    };
    return api;
  };
  /** a pile on someone's head: const st = T.stack(boulder); st.add(prop) throws the prop onto the top of the pile */
  const stack = (base) => {
    const items = [];
    return { items, top: () => (items.length ? items[items.length - 1] : base),
      add(p, o = {}) { const dur = o.dur || 0.5, under = items.length ? items[items.length - 1] : base, a = under.anchor('top', E.t + dur); p.detach(); p.show(); p.layer(1200); if (o.drop) { p.set({ x: a[0], y: a[1] - o.drop }); p.tw({ y: a[1] }, dur, 'in'); } else p.arcTo(a[0], a[1], o.h === undefined ? 220 : o.h, dur, { spin: o.spin, land: false }); E.at(dur, () => { p.set({ spin: 0, rot: 0 }); p.attach(under, 'top', { scale: false }); p.layer(3); p.squash(0.3, 0.45); if (under !== base) under.squash(0.16, 0.4); E.sfx(o.sfx || 'pop', { at: base, pitch: 1 + items.length * 0.08 }); }); items.push(p); return p; },
      wobble(amp = 5, dur = 1) { items.forEach((p, i) => p.osc('rot', amp * (1 + i * 0.3), 2.2, dur, { ph: i * 0.9 })); } };
  };
  return { skin, tongue, stack, SK };
};
