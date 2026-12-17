// Character rigs. Each rig is a function of a pose P and returns { anchors, back(c), draw(c) }.
// Drawn facing right, feet at (0,0). P: { t, seed, F (face numbers), blink, armL, armR, walk, gait, turn, vx, vy, red, frost, soot, look }
const { TAU, clamp, lerp, rad } = require('./core');
const K = require('./kit');
const { INK, shade, mixc, paint, ell, rr, poly, smooth, blob, eye, brow, mouth, beak, blush } = K;

const tinter = (P) => (h) => { if (P.red) h = mixc(h, '#ff2d2d', P.red * 0.72); if (P.frost) h = mixc(h, '#c4ecff', P.frost * 0.78); if (P.soot) h = mixc(h, '#26262c', P.soot * 0.93); return h; };
// a flipper/arm: leaf shape hanging from a shoulder. a = degrees raised from hanging (0 down, 90 sideways, 180 up); negative crosses the body.
function arm(P, sx, sy, s, a, len, wid) {
  const A = rad(a + 10), dir = [s * Math.sin(A), Math.cos(A)];
  return { hand: [sx + dir[0] * len * 0.92, sy + dir[1] * len * 0.92], front: a < 4, sx, sy, th: -s * A, len, wid, s };
}
function drawArm(c, A, col, o = {}) {
  c.save(); c.translate(A.sx, A.sy); c.rotate(A.th);
  const L = A.len, w = A.wid, cv = A.s * (o.curl || 0);
  const p = (q) => { q.beginPath(); q.moveTo(-w * 0.55, 0); q.bezierCurveTo(-w * 1.0, L * 0.35, -w * 0.75 + cv, L * 0.85, cv, L); q.bezierCurveTo(w * 0.75 + cv, L * 0.85, w * 1.0, L * 0.35, w * 0.55, 0); q.closePath(); };
  blob(c, p, col, { sh: [A.s * -5, -4], dark: o.dark });
  if (o.fingers) { for (const k of [-0.32, 0.32]) { c.beginPath(); c.moveTo(k * w + cv, L * 0.97); c.lineTo(k * w * 0.8 + cv * 0.8, L * 0.82); paint(c, null, INK, 4); } }
  c.restore();
}

const RIG = {
  // ---------- FLIP: little rockhopper penguin, the schemer ----------
  flip(P) {
    const C = tinter(P), L = P.look || {}, t = P.t, F = P.F, navy = C(L.body || '#2f3f78'), white = C(L.belly || '#fffdf6'), orange = C(L.beak || '#ff9d1e'), yel = C(L.brow || '#ffd633');
    const ph = P.walk * TAU, g = P.gait, tx = P.turn * 15, br = Math.sin(t * 2.6 + P.seed) * 1.6;
    const wad = Math.sin(ph) * 0.11 * g, bob = -Math.abs(Math.sin(ph)) * 9 * g;
    const aL = arm(P, -80, -158 + bob, -1, P.armL + Math.sin(ph) * 22 * g, 112, 30), aR = arm(P, 80, -158 + bob, 1, P.armR - Math.sin(ph) * 22 * g, 112, 30);
    const lag = clamp(-P.vx * 0.03, -34, 34) + Math.sin(t * 3 + P.seed) * 2.5, lagY = clamp(P.vy * 0.02, -16, 22);
    const body = (q) => smooth(q, [[0, -264], [64, -242], [94, -172 - br], [100, -95], [80, -30], [0, -8], [-80, -30], [-100, -95], [-94, -172 - br], [-64, -242]]);
    const rot = (x, y) => { const cs = Math.cos(wad), sn = Math.sin(wad); return [x * cs - (y) * sn, x * sn + y * cs + bob]; }; // body sway, pivot at feet
    const anchors = { head: rot(0, -264), top: rot(0, -285), face: rot(tx, -172), mouth: rot(tx * 1.5, -120), center: rot(0, -130), feet: [0, 0], handL: aL.hand, handR: aR.hand };
    const feet = (c) => { for (const s of [-1, 1]) { const p = ph + (s > 0 ? 0 : Math.PI), lift = Math.max(0, Math.sin(p)) * 22 * g, fw = Math.cos(p) * 20 * g; c.save(); c.translate(s * 38 + 8 + fw, -7 - lift); c.rotate(-lift * 0.018);
      blob(c, (q) => { q.beginPath(); q.moveTo(-26, 2); q.bezierCurveTo(-28, -16, 10, -18, 34, -8); q.lineTo(26, -2); q.lineTo(38, 4); q.lineTo(26, 6); q.lineTo(34, 13); q.bezierCurveTo(10, 16, -24, 14, -26, 2); q.closePath(); }, orange, { sh: [0, -5] }); c.restore(); } };
    return {
      anchors, h: 270, w: 200,
      draw(c) {
        feet(c);
        c.save(); c.translate(0, bob); c.rotate(wad);
        poly(c, [[-86, -66], [-122, -34], [-78, -30]], navy, INK, 6); // tail
        if (!aL.front) drawArm(c, { ...aL, sy: -158 }, navy, { curl: 6 }); if (!aR.front) drawArm(c, { ...aR, sy: -158 }, navy, { curl: 6 });
        blob(c, body, navy, { sh: [12, -10], dark: shade(navy, 0.72) });
        c.save(); body(c); c.clip(); // white face + belly
        blob(c, (q) => smooth(q, [[tx, -208], [tx + 36, -226], [tx + 70, -196], [tx + 64, -150], [tx + 74, -90], [tx + 54, -34], [tx, -22], [tx - 54, -34], [tx - 74, -90], [tx - 64, -150], [tx - 70, -196], [tx - 36, -226]]), white, { sh: [-9, -8], dark: C('#d9e6f6'), lw: 0 });
        c.restore();
        // head tuft (follows through)
        for (const [dx, hh, k] of [[-16, 30, 1.2], [0, 46, 1], [16, 30, 0.8]]) { c.beginPath(); c.moveTo(dx * 0.6, -256); c.quadraticCurveTo(dx + lag * 0.4 * k, -268 - hh * 0.6, dx * 1.4 + lag * k, -262 - hh + lagY); paint(c, null, INK, 15); paint(c, null, yel, 7); }
        const ex = tx * 1.25, ey = -176, eo = { skin: navy, blink: P.blink, t };
        eye(c, ex - 31, ey, 28, F, -1, eo); eye(c, ex + 31, ey, 30, F, 1, eo);
        const by = ey - 30 * F.es * Math.min(1.15, Math.max(0.5, F.eo)) - 13;
        for (const s of [-1, 1]) { brow(c, ex + s * 34, by, 50, F, s, yel, 10);
          const y0 = by - F.by * 25 - F.asym * s * 14 + F.ba * 17, x0 = ex + s * 60; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x0 + s * 20, y0 - 15); c.moveTo(x0 - s * 4, y0 + 2); c.lineTo(x0 + s * 24, y0 + 3); paint(c, null, INK, 12); paint(c, null, yel, 6); }
        blush(c, ex - 60, -140, 15, F.bl); blush(c, ex + 60, -140, 15, F.bl);
        beak(c, tx * 1.5, -128, 37, F, orange, { t });
        if (aL.front) drawArm(c, { ...aL, sy: -158 }, navy, { curl: 6 }); if (aR.front) drawArm(c, { ...aR, sy: -158 }, navy, { curl: 6 });
        c.restore();
      },
    };
  },

  // ---------- TUSK: huge grumpy walrus in a woolly hat ----------
  tusk(P) {
    const C = tinter(P), L = P.look || {}, t = P.t, F = P.F, skin = C(L.body || '#b8704a'), belly = C(L.belly || '#e3ab82'), pad = C('#f6d9b4'), ivory = C('#fff8e3'), hat = C(L.hat || '#1fb5a3'), bw = C('#4a281a');
    const ph = P.walk * TAU, g = P.gait, tx = P.turn * 20, br = Math.sin(t * 1.9 + P.seed) * 2.5;
    const sq = 1 + Math.sin(ph * 2) * 0.05 * g, bob = -Math.abs(Math.sin(ph)) * 14 * g, jig = clamp(P.vx * 0.012, -10, 10);
    const aL = arm(P, -150, -236 + bob, -1, P.armL + Math.sin(ph) * 14 * g, 150, 42), aR = arm(P, 150, -236 + bob, 1, P.armR - Math.sin(ph) * 14 * g, 150, 42);
    const body = (q) => smooth(q, [[0, -432], [86, -414], [130, -346], [142, -272], [188 + br - jig, -172], [204 + br - jig, -92], [168, -24], [0, -6], [-168, -24], [-204 - br - jig, -92], [-188 - br - jig, -172], [-142, -272], [-130, -346], [-86, -414]]);
    const lag = clamp(-P.vx * 0.03, -30, 30) + Math.sin(t * 2.2 + P.seed) * 3;
    const anchors = { head: [0, -440 + bob], top: [lag * 0.6, -500 + bob], face: [tx, -320 + bob], mouth: [tx * 1.3, -214 + bob], center: [0, -210 + bob], feet: [0, 0], handL: aL.hand, handR: aR.hand };
    return {
      anchors, h: 470, w: 420,
      draw(c) {
        for (const s of [-1, 1]) { const fl = Math.sin(ph + (s > 0 ? 0 : Math.PI)) * 0.3 * g; c.save(); c.translate(s * 132, -22); c.rotate(s * (-0.55 + fl) - 0.0); // tail flippers
          blob(c, (q) => { q.beginPath(); q.moveTo(0, -30); q.bezierCurveTo(s * 50, -52, s * 104, -38, s * 112, -8); q.lineTo(s * 92, -4); q.lineTo(s * 104, 10); q.lineTo(s * 80, 10); q.lineTo(s * 84, 24); q.bezierCurveTo(s * 40, 30, s * 6, 22, 0, 12); q.closePath(); }, shade(skin, 0.88), { sh: [0, -6] }); c.restore(); }
        c.save(); c.translate(0, bob); c.scale(1 / sq, sq);
        if (!aL.front) drawArm(c, { ...aL, sy: -236 }, shade(skin, 0.9), { curl: 10, fingers: 1 }); if (!aR.front) drawArm(c, { ...aR, sy: -236 }, shade(skin, 0.9), { curl: 10, fingers: 1 });
        blob(c, body, skin, { sh: [16, -12], dark: shade(skin, 0.76) });
        c.save(); body(c); c.clip(); ell(c, tx * 0.5, -112, 142, 122, belly); ell(c, tx * 0.5 - 12, -122, 128, 108, shade(belly, 1.12)); c.restore();
        for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * 141, -262); c.quadraticCurveTo(s * 120, -250, s * 108, -258); paint(c, null, INK, 5); } // neck rolls
        // woolly hat with a pom-pom that drags behind
        blob(c, (q) => { q.beginPath(); q.moveTo(-96, -396); q.bezierCurveTo(-100, -486, 100, -486, 96, -396); q.closePath(); }, hat, { sh: [10, -8] });
        for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(i * 30, -404); c.quadraticCurveTo(i * 26, -438, i * 16, -460); paint(c, null, shade(hat, 0.72), 4); }
        blob(c, (q) => { q.beginPath(); q.roundRect(-104, -420, 208, 36, 17); }, C('#fff6e0'), { sh: [0, -7] });
        ell(c, lag * 0.5, -480, 27, 27, C('#fff6e0'), INK, 6); ell(c, lag * 0.5 - 7, -487, 9, 9, '#fff');
        // face
        const ex = tx, ey = -332, eo = { skin, blink: P.blink, t };
        eye(c, ex - 38, ey, 27, F, -1, eo); eye(c, ex + 38, ey, 28, F, 1, eo);
        const by = ey - 28 * F.es * Math.min(1.1, Math.max(0.5, F.eo)) - 9;
        brow(c, ex - 40, by, 56, { ...F, by: F.by * 0.6 }, -1, bw, 14); brow(c, ex + 40, by, 56, { ...F, by: F.by * 0.6 }, 1, bw, 14);
        const mx = tx * 1.3, lift = F.sm * 5;
        blush(c, mx - 96, -262, 18, F.bl); blush(c, mx + 96, -262, 18, F.bl);
        mouth(c, mx, -222, 50, F, { t });
        for (const s of [-1, 1]) blob(c, (q) => { q.beginPath(); q.moveTo(mx + s * 30, -250); q.bezierCurveTo(mx + s * 28, -200, mx + s * 40, -158, mx + s * 58, -142); q.bezierCurveTo(mx + s * 68, -180, mx + s * 70, -220, mx + s * 68, -250); q.closePath(); }, ivory, { sh: [s * -6, 0], dark: C('#e6d4a8'), lw: 5 });
        for (const s of [-1, 1]) { blob(c, (q) => { q.beginPath(); q.ellipse(mx + s * 43, -268 - lift, 52, 46, 0, 0, TAU); }, pad, { sh: [6, -6], dark: C('#dcb58a') });
          for (const [dx, dy] of [[-14, -8], [8, -14], [16, 8], [-6, 12]]) ell(c, mx + s * (46 + dx), -268 - lift + dy, 3.6, 3.6, bw);
          for (const [a, l] of [[-0.25, 44], [0.05, 50], [0.35, 42]]) { c.beginPath(); c.moveTo(mx + s * 86, -266 - lift + a * 40); c.lineTo(mx + s * (86 + l), -270 - lift + a * 90); paint(c, null, INK, 3.5); } }
        blob(c, (q) => { q.beginPath(); q.moveTo(mx - 27, -312 - lift); q.bezierCurveTo(mx - 27, -330 - lift, mx + 27, -330 - lift, mx + 27, -312 - lift); q.bezierCurveTo(mx + 24, -288 - lift, mx - 24, -288 - lift, mx - 27, -312 - lift); q.closePath(); }, C('#3b2430'), { sh: null, lw: 5 }); ell(c, mx - 9, -316 - lift, 8, 4.5, 'rgba(255,255,255,.6)');
        if (aL.front) drawArm(c, { ...aL, sy: -236 }, skin, { curl: 10, fingers: 1 }); if (aR.front) drawArm(c, { ...aR, sy: -236 }, skin, { curl: 10, fingers: 1 });
        c.restore();
      },
    };
  },

  // ---------- DOT: baby seal, pure innocence ----------
  dot(P) {
    const C = tinter(P), t = P.t, F = { ...P.F, ps: P.F.ps * 1.55 }, fur = C((P.look || {}).body || '#f8fbff'), dk = C('#cfdfee');
    const ph = P.walk * TAU, g = P.gait, tx = P.turn * 12, inch = Math.sin(ph * 2) * g, wag = Math.sin(t * 9 + P.seed) * (0.15 + 0.5 * clamp(F.sm)) * 0.5;
    const hx = 78 + inch * 10, hy = -128 - Math.abs(inch) * 10 + Math.sin(t * 2.4 + P.seed) * 2;
    const anchors = { head: [hx, hy - 66], top: [hx, hy - 86], face: [hx + tx, hy], mouth: [hx + tx * 1.4, hy + 32], center: [0, -70], feet: [0, 0], handL: [40, -10], handR: [60, -10] };
    return {
      anchors, h: 200, w: 300,
      draw(c) {
        c.save(); c.translate(-150 - inch * 8, -44); c.rotate(wag); for (const k of [-1, 1]) blob(c, (q) => { q.beginPath(); q.moveTo(8, 0); q.bezierCurveTo(-20, k * 8, -62, k * 16, -70, k * 40); q.bezierCurveTo(-40, k * 48, -6, k * 30, 8, k * 14); q.closePath(); }, dk, { sh: [0, -4] }); c.restore();
        blob(c, (q) => smooth(q, [[-160 - inch * 8, -46], [-110, -92 - Math.abs(inch) * 14], [-20, -112 - Math.abs(inch) * 8], [60, -100], [112, -60], [96, -12], [0, -4], [-110, -8]]), fur, { sh: [8, -10], dark: dk });
        for (const k of [0, 1]) { c.save(); c.translate(30 + k * 44, -22); c.rotate(-1.05 + k * 0.3 + Math.sin(ph + k * 2) * 0.5 * g - (F.sm > 0.8 ? Math.abs(Math.sin(t * 12)) * 0.5 : 0)); blob(c, (q) => { q.beginPath(); q.moveTo(-14, -6); q.bezierCurveTo(-22, 30, -4, 54, 12, 52); q.bezierCurveTo(26, 40, 22, 6, 14, -6); q.closePath(); }, k ? fur : dk, { sh: [0, -4] }); c.restore(); }
        blob(c, (q) => { q.beginPath(); q.ellipse(hx, hy, 72, 66, 0, 0, TAU); }, fur, { sh: [8, -8], dark: dk });
        const eo = { skin: fur, blink: P.blink, t }, ex = hx + tx;
        eye(c, ex - 30, hy - 8, 20, F, -1, eo); eye(c, ex + 30, hy - 8, 21, F, 1, eo);
        for (const s of [-1, 1]) brow(c, ex + s * 30, hy - 8 - 21 * F.es - 9, 26, F, s, C('#9fb4c8'), 6, null);
        blush(c, ex - 50, hy + 18, 13, Math.max(0.5, F.bl)); blush(c, ex + 50, hy + 18, 13, Math.max(0.5, F.bl));
        const mx = hx + tx * 1.4; mouth(c, mx, hy + 34, 15, F, { t, lw: 4 });
        poly(c, [[mx - 9, hy + 14], [mx + 9, hy + 14], [mx, hy + 24]], '#232033', INK, 4);
        for (const s of [-1, 1]) for (const d of [-7, 4]) { c.beginPath(); c.moveTo(mx + s * 24, hy + 26 + d * 0.5); c.lineTo(mx + s * 52, hy + 22 + d * 1.6); paint(c, null, INK, 2.5); }
      },
    };
  },

  // ---------- FISH: the prize. look.gold makes it the legendary golden fish ----------
  fish(P) {
    const C = tinter(P), L = P.look || {}, t = P.t, F = P.F, gold = L.gold, col = C(L.body || (gold ? '#ffc21f' : '#48b4e6')), bel = C(L.belly || (gold ? '#fff0a3' : '#d6f2ff')), fin = C(L.fin || (gold ? '#ff8f1f' : '#2a86c7'));
    const fl = Math.sin(t * (6 + 10 * P.gait) + P.seed) * (0.18 + 0.5 * P.gait), tx = P.turn * 4;
    const anchors = { head: [50, -92], top: [0, -105], face: [44, -52], mouth: [84, -40], center: [0, -48], feet: [0, 0], handL: [0, -20], handR: [0, -20] };
    return {
      anchors, h: 100, w: 190,
      draw(c) {
        if (gold) { K.glow(c, 0, -48, 150, '#fff3a0', 0.55); }
        c.save(); c.translate(-62, -48); c.rotate(fl); blob(c, (q) => { q.beginPath(); q.moveTo(8, 0); q.bezierCurveTo(-20, -8, -50, -44, -66, -40); q.bezierCurveTo(-56, -14, -56, 14, -66, 40); q.bezierCurveTo(-50, 44, -20, 8, 8, 0); q.closePath(); }, fin, { sh: [0, -5] }); c.restore();
        blob(c, (q) => { q.beginPath(); q.moveTo(-18, -84); q.bezierCurveTo(4, -112, 34, -108, 40, -84); q.closePath(); }, fin, { sh: null });
        const body = (q) => { q.beginPath(); q.moveTo(-70, -48); q.bezierCurveTo(-40, -98, 60, -104, 92, -48); q.bezierCurveTo(60, 6, -40, 2, -70, -48); q.closePath(); };
        blob(c, body, col, { sh: [6, -8] }); c.save(); body(c); c.clip(); ell(c, 10, -8, 90, 30, bel); for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(-34 + i * 24, -52, 16, -0.9, 0.9); paint(c, null, shade(col, 0.8), 3); } c.restore();
        c.save(); c.translate(6, -36); c.rotate(0.5 + fl * 0.8); blob(c, (q) => { q.beginPath(); q.moveTo(0, 0); q.bezierCurveTo(-10, 16, -30, 26, -38, 20); q.bezierCurveTo(-30, 6, -16, -6, 0, 0); q.closePath(); }, fin, { sh: null, lw: 4 }); c.restore();
        eye(c, 46 + tx, -58, 17, F, 1, { skin: col, blink: P.blink, t, lw: 4 });
        mouth(c, 80, -36, 9, F, { t, lw: 4 });
        if (gold) for (let i = 0; i < 4; i++) { const a = t * 1.4 + i * 1.7, r = 80 + 26 * Math.sin(t * 2 + i); K.twinkle(c, Math.cos(a) * r * 1.2, -48 + Math.sin(a) * r * 0.7, 9 + 6 * Math.sin(t * 5 + i * 2), '#fffbe0', t + i); }
      },
    };
  },

  // ---------- GULL: cheeky seagull, flies (origin is the body centre-bottom) ----------
  gull(P) {
    const C = tinter(P), t = P.t, F = P.F, w = C('#ffffff'), gr = C('#aeb9cc'), fl = Math.sin(t * (5 + 12 * P.gait) + P.seed) * (0.25 + 0.6 * P.gait);
    const anchors = { head: [56, -112], top: [56, -124], face: [58, -86], mouth: [98, -72], center: [0, -50], feet: [0, 0], handL: [0, -10], handR: [0, -10] };
    return {
      anchors, h: 130, w: 200,
      draw(c) {
        for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * 12, -14); c.lineTo(s * 14, 0); c.lineTo(s * 14 + 14, 2); paint(c, null, '#ff9d1e', 6); }
        c.save(); c.translate(-10, -62); c.rotate(-0.5 + fl); blob(c, (q) => { q.beginPath(); q.moveTo(20, 6); q.bezierCurveTo(-20, -30, -90, -50, -124, -34); q.bezierCurveTo(-90, -8, -40, 22, 20, 22); q.closePath(); }, gr, { sh: [0, -6] }); c.restore();
        blob(c, (q) => smooth(q, [[-90, -40], [-40, -76], [30, -72], [62, -40], [20, -10], [-40, -14]]), w, { sh: [6, -8], dark: C('#d5deea') });
        blob(c, (q) => { q.beginPath(); q.ellipse(56, -84, 34, 31, 0, 0, TAU); }, w, { sh: [5, -6], dark: C('#d5deea') });
        K.beak(c, 92, -74, 15, F, C('#ffb21f'), { t, lw: 4 });
        eye(c, 54, -92, 12, F, -1, { skin: w, blink: P.blink, t, lw: 4 }); eye(c, 76, -92, 12, F, 1, { skin: w, blink: P.blink, t, lw: 4 });
        brow(c, 54, -110, 20, F, -1, INK, 5, null); brow(c, 76, -110, 20, F, 1, INK, 5, null);
        c.save(); c.translate(-4, -54); c.rotate(0.3 - fl); blob(c, (q) => { q.beginPath(); q.moveTo(26, 0); q.bezierCurveTo(-20, -20, -90, -20, -120, 6); q.bezierCurveTo(-80, 26, -20, 30, 26, 16); q.closePath(); }, gr, { sh: [0, -6] }); c.restore();
      },
    };
  },
};

module.exports = { RIG, arm, drawArm, tinter };
