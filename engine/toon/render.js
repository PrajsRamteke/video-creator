// Draws one frame of a built Stage. frame(ctx, t) is a pure function of time.
const { W, H, GY, TAU, clamp, lerp, EASE, Mat } = require('./core');
const K = require('./kit');
const { RIG } = require('./rigs');
const { FX } = require('./fx');
const { pal, TILE } = require('./places');
const { iceBlock } = require('./props');
const { entState, camAt } = require('./stage');
const { faceOf, createCanvas, mixc } = K;

function makeRenderer(E, k = 1) {
  const OW = Math.round((W * k) / 2) * 2, OH = Math.round((H * k) / 2) * 2, S = Math.min(1.25, k * 1.25), cache = new Map();
  let entLayer = null, vig = null;
  E.cuts.forEach((c) => { if (c.sc.t0 === undefined) c.sc.t0 = c.t; });
  const total = E.total || E.t;

  function layersOf(sc) { // paint the static background layers once per scene (3 copies side by side so they tile)
    if (cache.has(sc.id)) return cache.get(sc.id);
    if (cache.size >= 3) cache.delete(cache.keys().next().value);
    const L = (sc.def.layers || []).map((l) => { const cv = createCanvas(Math.round(TILE * S), Math.round(1800 * S)), c = cv.getContext('2d'); c.scale(S, S); c.translate(640, 360); for (const dx of [-TILE, 0, TILE]) { c.save(); c.translate(dx, 0); l.draw(c, sc.o); c.restore(); } K.grain(c, -640, -360, TILE, 1800, 0.06); return { cv, d: l.d, shear: l.shear || 0 }; });
    cache.set(sc.id, L); return L;
  }
  function scrollAt(sc, t) { if (!sc.scrollV) return 0; if (!sc.scrollI) { const n = Math.ceil((total - sc.t0) * 60) + 2; sc.scrollI = new Float64Array(n); for (let i = 1; i < n; i++) sc.scrollI[i] = sc.scrollI[i - 1] + sc.scrollV.at(sc.t0 + i / 60) / 60; } const f = clamp((t - sc.t0) * 60, 0, sc.scrollI.length - 1.001), i = Math.floor(f); return lerp(sc.scrollI[i], sc.scrollI[i + 1] || sc.scrollI[i], f - i); }
  const env = {
    icon(c, name, size, tau) { // little picture of a character or prop, centred on 0,0
      if (RIG[name]) { const r = RIG[name]({ t: tau, seed: 1, F: faceOf('happy'), blink: 0, armL: 12, armR: 12, walk: 0, gait: 0, turn: 0.4, vx: 0, vy: 0, red: 0, frost: 0, soot: 0 }), s = size / Math.max(r.h, r.w); c.save(); c.translate(0, r.h * s * 0.5); c.scale(s, s); r.draw(c); c.restore(); }
      else if (E.props[name]) { const d = E.props[name], s = size / Math.max(d.h || 100, d.w || 100, 60), P = { t: tau, seed: 1, val: () => 0, vx: 0, vy: 0, size: 1, opts: {}, ...(d.params || {}) }; c.save(); c.translate(0, (d.h || 100) * s * 0.5); c.scale(s, s); d.draw(c, P); c.restore(); }
      else K.text(c, String(name), 0, 0, size * 0.5, '#fff', K.INK, size * 0.1);
    },
  };
  function world(ctx, cam, d, scroll) { ctx.translate(960 + cam.shx, 540 + cam.shy); ctx.rotate(cam.rot); ctx.scale(cam.zoom, cam.zoom); ctx.translate(-(960 + (cam.cx - 960) * d), -(540 + (cam.cy - 540) * d)); }
  function drawEnt(ctx, s, t) {
    const e = s.e; ctx.save(); s.M.apply(ctx); if (s.alpha < 0.995) ctx.globalAlpha = clamp(s.alpha);
    if (e.rig) s.rig.draw(ctx); else e.def.draw(ctx, s.P);
    ctx.restore();
    if (s.ice > 0.02) { ctx.save(); new Mat().translate(s.x, s.y).rotate(s.rot).scale(s.size * EASE.back(clamp(s.ice)), s.size * EASE.back(clamp(s.ice))).apply(ctx); iceBlock(ctx, (e.bw || 200) * 1.2, (e.bh || 200) * 1.12); ctx.restore(); }
  }

  function drawScene(ctx, sc, t) {
    const def = sc.def, o = sc.o, cam = camAt(sc, t), memo = new Map(), bd = sc.backdrop.at(t), P = pal(o), scroll = scrollAt(sc, t);
    // ---- background ----
    if (def.abstract) def.draw(ctx, t - sc.t0, { show: E.meta.show, channel: E.meta.channel, ...o });
    else if (bd) E.places[bd.kind].draw(ctx, t - bd.t0, bd.o);
    else {
      if (def.sky) def.sky(ctx, t, o, cam);
      for (const L of layersOf(sc)) {
        ctx.save(); world(ctx, cam, L.d);
        if (L.shear && sc.slope) { const sh = sc.slope * L.shear; ctx.transform(1, sh, 0, 1, 0, -sh * 960); if (L.d === 1) { ctx.fillStyle = mixc(P.ice, P.iceSh, 0.7); ctx.fillRect(-6000, 1380, 12000, 3000); } }
        const lx = 960 + (cam.cx - 960) * L.d + scroll * L.d, hw = 1300 / cam.zoom; ctx.translate(-scroll * L.d, 0);
        for (let q = Math.floor((lx - hw + 640) / TILE); q <= Math.floor((lx + hw + 640) / TILE); q++) ctx.drawImage(L.cv, -640 + q * TILE, -360, TILE, 1800);
        ctx.restore();
      }
      if (def.live) { ctx.save(); world(ctx, cam, 1); def.live(ctx, t, o); ctx.restore(); }
    }
    // ---- entities ----
    const only = bd && bd.o.only ? new Set(bd.o.only) : null, list = [];
    for (const e of sc.ents) { if (only && !only.has(e) && !(e.st.att.at(t) && only.has(e.st.att.at(t).to))) continue; const s = entState(sc, e, t, memo); if (!s.vis) continue; list.push(s); }
    for (const s of list) { let z = s.y + s.e.st.zb.at(t), q = s; let depth = 0; while (q.att && depth++ < 6) { q = q.par; z = q.y + q.e.st.zb.at(t) + (s.e.st.zb.at(t) >= 0 ? 0.5 : -0.5) + s.e.st.zb.at(t) * 0.001; } s.z = z; }
    const S2 = { state: (e) => entState(sc, e, t, memo), anchor: (e, n = 'center') => { const s = entState(sc, e, t, memo), a = s.anch[n] || s.anch.center; return s.M.pt(a[0], a[1]); }, cam, K, t };
    const items = list.map((s) => ({ z: s.z, s }));
    if (!bd || !only) for (const cu of sc.customs) if (t >= cu.t0 && t < cu.t1 && !cu.front) items.push({ z: cu.z, cu });
    items.sort((a, b) => a.z - b.z);
    const tint = !def.abstract && !bd ? P.tint : null;
    let c = ctx;
    if (tint) { if (!entLayer) entLayer = createCanvas(OW, OH); c = entLayer.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, OW, OH); const m = ctx.getTransform(); c.setTransform(m.a, m.b, m.c, m.d, m.e, m.f); }
    c.save(); world(c, cam, 1);
    const fxs = sc.fx.filter((f) => { const d = FX[f.kind]; if (!d) throw new Error(`unknown fx "${f.kind}". Effects: ${Object.keys(FX).join(', ')}`); f.dur = f.o.dur || d.dur; return t >= f.t0 && t < f.t0 + f.dur && !(only && f.on && !only.has(f.on)); });
    const drawFx = (cc, f) => { const d = FX[f.kind], tau = t - f.t0; let x = f.x, y = f.y; if (f.on) { const s = d.stick ? entState(sc, f.on, t, memo) : (f.born || (f.born = entState(sc, f.on, f.t0, null))), a = s.anch[f.anchor] || s.anch.center, p = s.M.pt(a[0], a[1]); x = p[0]; y = p[1]; } cc.save(); cc.translate(x + (f.o.dx || 0), y + (f.o.dy || 0)); d.draw(cc, f, tau / f.dur, tau, env); cc.restore(); cc.globalAlpha = 1; };
    if (!def.noShadow && !def.abstract && !bd) for (const s of list) { // ground shadows
      if (s.att || !s.e.st.shadow.at(t) || s.e.def && s.e.def.shadow === false) continue;
      const gy = GY + (sc.slope || 0) * (s.x - 960), base = Math.max(gy, s.y), hgt = base - s.y, q = clamp(1 - hgt / 800, 0.25, 1), w = (s.e.bw || 100) * s.size * Math.abs(s.sx) * 0.46 * q;
      c.fillStyle = `rgba(30,50,110,${(0.2 * q * clamp(s.alpha)).toFixed(3)})`; c.beginPath(); c.ellipse(s.x, base + 4, w, w * 0.2, 0, 0, TAU); c.fill();
    }
    for (const f of fxs) if (!FX[f.kind].screen && (FX[f.kind].back || f.o.back)) drawFx(c, f);
    for (const it of items) {
      if (it.cu) { c.save(); it.cu.fn(c, t, S2); c.restore(); continue; }
      const s = it.s;
      if (s.sp > 1700 && !s.att && s.e.stretch !== false) for (const [dt, a] of [[2 / 60, 0.14], [1 / 60, 0.28]]) { const g = entState(sc, s.e, t - dt, null); c.globalAlpha = a; drawEnt(c, { ...g, alpha: 1 }, t); c.globalAlpha = 1; }
      drawEnt(c, s, t);
    }
    c.restore();
    if (tint) { c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-atop'; c.fillStyle = tint; c.fillRect(0, 0, OW, OH); c.globalCompositeOperation = 'source-over'; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(entLayer, 0, 0); ctx.restore(); }
    ctx.save(); world(ctx, cam, 1);
    if (def.front && !bd) def.front(ctx, t, o);
    for (const f of fxs) if (!FX[f.kind].screen && !(FX[f.kind].back || f.o.back)) drawFx(ctx, f);
    for (const cu of sc.customs) if (t >= cu.t0 && t < cu.t1 && cu.front) { ctx.save(); cu.fn(ctx, t, S2); ctx.restore(); }
    ctx.restore();
    // ---- screen overlays ----
    for (const f of fxs) if (FX[f.kind].screen) { ctx.save(); FX[f.kind].draw(ctx, f, (t - f.t0) / f.dur, t - f.t0, env); ctx.restore(); ctx.globalAlpha = 1; }
    for (const ov of sc.overlays || []) if (t >= ov.t0 && t < ov.t1) { ctx.save(); ov.fn(ctx, t, t - ov.t0); ctx.restore(); ctx.globalAlpha = 1; }
    const bars = sc.bars.at(t); if (bars > 0.005) { ctx.fillStyle = '#0b0d1a'; ctx.fillRect(0, 0, W, 118 * bars); ctx.fillRect(0, H - 118 * bars, W, 118 * bars + 2); }
    if (sc.iris && t >= sc.iris.t0) { const I = sc.iris, tau = t - I.t0, r = tau < I.close ? lerp(1500, I.r || 170, EASE.out(tau / I.close)) : tau < I.close + I.hold ? (I.r || 170) * (1 + 0.03 * Math.sin(tau * 9)) : lerp(I.r || 170, 0, clamp((tau - I.close - I.hold) / I.shut)); const x = (I.x - cam.cx) * cam.zoom + 960, y = (I.y - cam.cy) * cam.zoom + 540; ctx.fillStyle = '#0b0d1a'; ctx.beginPath(); ctx.rect(-10, -10, W + 20, H + 20); ctx.arc(x, y, Math.max(0, r), 0, TAU, true); ctx.fill('evenodd'); }
  }

  function frame(ctx, t) {
    let i = 0; while (i + 1 < E.cuts.length && E.cuts[i + 1].t <= t) i++;
    const cut = E.cuts[i], nx = E.cuts[i + 1];
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.fillStyle = '#0b0d1a'; ctx.fillRect(0, 0, OW, OH); ctx.save(); ctx.scale(OW / W, OW / W);
    let off = 0, dark = 0, iris = -1; // transitions
    const tin = t - cut.t, tout = nx ? nx.t - t : 1e9;
    if (cut.tr === 'whip' && tin < cut.dur / 2) off = (1 - EASE.out(tin / (cut.dur / 2))) * W; else if (nx && nx.tr === 'whip' && tout < nx.dur / 2) off = -EASE.in(1 - tout / (nx.dur / 2)) * W;
    if (cut.tr === 'fade' && tin < cut.dur / 2) dark = 1 - tin / (cut.dur / 2); else if (nx && nx.tr === 'fade' && tout < nx.dur / 2) dark = 1 - tout / (nx.dur / 2);
    if (cut.tr === 'iris' && tin < cut.dur / 2) iris = EASE.in(tin / (cut.dur / 2)); else if (nx && nx.tr === 'iris' && tout < nx.dur / 2) iris = EASE.in(tout / (nx.dur / 2));
    if (off) { ctx.save(); ctx.translate(off, 0); drawScene(ctx, cut.sc, t); ctx.restore(); ctx.fillStyle = '#eaf6ff'; if (off > 0) ctx.fillRect(0, 0, off, H); else ctx.fillRect(W + off, 0, -off, H); for (let q = 0; q < 26; q++) { ctx.fillStyle = `rgba(255,255,255,${0.25 + 0.5 * ((q * 37) % 10) / 10})`; ctx.fillRect(((q * 211 + t * 9000) % 2600) - 400, (q * 97) % H, 500 + (q * 53) % 500, 6 + (q % 4) * 5); } }
    else drawScene(ctx, cut.sc, t);
    if (!vig) { vig = createCanvas(480, 270); const v = vig.getContext('2d'), g = v.createRadialGradient(240, 135, 120, 240, 135, 300); g.addColorStop(0, 'rgba(10,14,40,0)'); g.addColorStop(1, 'rgba(10,14,40,.3)'); v.fillStyle = g; v.fillRect(0, 0, 480, 270); }
    ctx.drawImage(vig, 0, 0, W, H);
    if (dark > 0) { ctx.fillStyle = `rgba(11,13,26,${clamp(dark).toFixed(3)})`; ctx.fillRect(0, 0, W, H); }
    if (iris >= 0) { ctx.fillStyle = '#0b0d1a'; ctx.beginPath(); ctx.rect(-10, -10, W + 20, H + 20); ctx.arc(960, 540, iris * 1150, 0, TAU, true); ctx.fill('evenodd'); }
    ctx.restore();
  }
  return { frame, w: OW, h: OH, total };
}

module.exports = { makeRenderer };
