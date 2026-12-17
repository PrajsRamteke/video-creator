// Flip & Tusk, episode 10: Remote Control
const path = require('path');
const ENG = path.join(__dirname, '../../../../engine/toon');
const { entState } = require(path.join(ENG, 'stage'));
const { TUNES } = require(path.join(ENG, 'sound'));

module.exports = {
  title: 'Remote Control',
  description: 'A TV remote falls out of the sky and Flip discovers it controls the cartoon itself! Pause Tusk mid-bite, rewind him, slow him down, fast-forward his whole day, even mute him... until the remote gets wet and starts pressing its own buttons.',
  tags: 'flip and tusk, funny cartoon, cartoon for kids, no dialogue cartoon, penguin cartoon, walrus, remote control, pause rewind, slapstick, funny animation, kids cartoon, silent cartoon, tiny wiggle tv',
  thumb: { t: 33.3, text: 'PAUSED!', pos: 'bottom' },
  build(E, T) {
    const GY = T.GY, K = T.K, INK = K.INK, EASE = T.EASE, clamp = T.clamp, lerp = T.lerp, TAU = T.TAU, hash = T.hash, noise1 = T.noise1;
    E.defTune('ffwd', { ...TUNES.polka, bpm: 300 });
    E.defTune('slowmo', { ...TUNES.heroic, bpm: 44 });

    // ================= props =================
    // the remote, held sideways: grip at 0,0, pointing along +x (it mirrors with its holder)
    E.defProp('remoteH', { w: 150, h: 56, shadow: false, stretch: false, params: { led: 0, broke: 0 }, anchors: () => ({ tip: [142, -4], center: [62, -4] }),
      draw(c, P) {
        K.blob(c, (q) => { q.beginPath(); q.roundRect(-16, -30, 152, 52, 20); }, '#3b3f58', { sh: [0, -7] });
        K.ell(c, 112, -4, 13, 13, '#f0483e', INK, 4);
        [['#ffd633', 80], ['#44c8f5', 52], ['#8be36a', 24]].forEach(([col, x]) => { K.ell(c, x, -15, 7.5, 7.5, col, INK, 3); K.ell(c, x, 7, 7.5, 7.5, col, INK, 3); });
        const on = P.led > 0.5 || (P.broke > 0.5 && Math.floor(P.t * 9) % 3 === 0);
        if (P.led > 0.05) K.glow(c, 140, -4, 60 * P.led, '#fff27a', 0.9);
        K.ell(c, 140, -4, 7, 7, on ? '#fff27a' : '#ff5a5a', INK, 3);
        if (P.broke > 0.02) { // cracked, dripping, sparking
          K.line(c, [[30, -30], [44, -12], [36, 0], [52, 18]], INK, 4);
          const k = Math.floor(P.t * 14);
          for (let i = 0; i < 2; i++) if (hash(k * 3 + i) > 0.45) { const x = 10 + hash(k + i * 7) * 120, y = -30 - hash(k + i * 5) * 20; K.line(c, [[x, y], [x + 10, y - 18], [x + 2, y - 22], [x + 14, y - 40]], INK, 9); K.line(c, [[x, y], [x + 10, y - 18], [x + 2, y - 22], [x + 14, y - 40]], '#fff27a', 4); }
          const d = (P.t * 1.6) % 1; c.globalAlpha = 1 - d; K.ell(c, 70, 26 + d * 30, 6, 8, '#9fe1ff', INK, 3); c.globalAlpha = 1;
        }
      } });
    E.defProp('marker', { w: 30, h: 100, shadow: false, stretch: false, draw(c) { K.rr(c, -11, -46, 22, 76, 8, '#ff4f6d', INK, 4); K.rr(c, -11, 6, 22, 24, 6, '#ffffff', INK, 4); K.poly(c, [[-8, -46], [8, -46], [0, -66]], '#1b1f3a', INK, 3); } });
    // draws in the local space of another entity, following it exactly (squash, lean and all)
    const inv = (m) => { const [a, b, c, d, e, f] = m, det = a * d - b * c; return [d / det, -b / det, -c / det, a / det, (c * f - d * e) / det, (b * e - a * f) / det]; };
    E.defProp('decal', { w: 10, h: 10, shadow: false, stretch: false, params: { p: 0 }, draw(c, P) {
      const o = P.opts; if (!o.self) return; const me = entState(o.self.sc, o.self, P.t, null), hs = entState(o.host.sc, o.host, P.t, null), m = inv(me.M.m);
      c.transform(m[0], m[1], m[2], m[3], m[4], m[5]); hs.M.apply(c); o.draw(c, P.p, hs, P.t);
    } });
    const decal = (host, draw, p = 0) => { const o = { host, draw }; const d = E.prop('decal', 0, 0, o); o.self = d; d.attach(host, 'feet'); d.set({ p }); return d; };
    // marker doodles on Tusk: p 0..1 glasses, 1..2 curly moustache, 2..3 heart on the belly
    const pen = (c, pts, f) => { if (f <= 0) return; const n = pts.length - 1, up = clamp(f) * n; c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i <= Math.ceil(up); i++) { const k = Math.min(1, up - (i - 1)); c.lineTo(lerp(pts[i - 1][0], pts[i][0], k), lerp(pts[i - 1][1], pts[i][1], k)); } c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = '#1b1f3a'; c.lineWidth = 10; c.stroke(); };
    const circ = (x, y, r, a0 = -Math.PI / 2) => [...Array(29)].map((_, i) => [x + Math.cos(a0 + (i / 28) * TAU) * r, y + Math.sin(a0 + (i / 28) * TAU) * r]);
    const doodle = (c, p, hs) => {
      const tx = hs.P.turn * 20, mx = tx * 1.3, lift = hs.P.F.sm * 5, ey = -332;
      pen(c, circ(tx - 40, ey, 37), p / 0.35); pen(c, circ(tx + 40, ey, 37), (p - 0.35) / 0.35);
      pen(c, [[tx - 4, ey - 4], [tx + 4, ey - 4]], (p - 0.7) / 0.1); pen(c, [[tx - 77, ey - 4], [tx - 104, ey - 18]], (p - 0.8) / 0.1); pen(c, [[tx + 77, ey - 4], [tx + 104, ey - 18]], (p - 0.9) / 0.1);
      for (const s of [-1, 1]) pen(c, [[0, -300], [-40, -314], [-82, -314], [-114, -298], [-136, -304], [-144, -326], [-132, -342], [-114, -336], [-116, -322]].map(([x, y]) => [mx + s * x, y - lift]), (p - (s < 0 ? 1 : 1.5)) / 0.5);
      const hp = []; for (let i = 0; i <= 30; i++) { const a = (i / 30) * TAU; hp.push([tx * 0.5 + 3 * 16 * Math.pow(Math.sin(a), 3), -140 - 3 * (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a))]); }
      pen(c, hp, p - 2);
    };
    const cakeFace = (c, p, hs) => { if (p <= 0.01) return; const tx = hs.P.turn * 20; c.globalAlpha = clamp(p * 1.5); c.save(); c.translate(tx, -300); c.scale(0.5 + 0.5 * p, 0.5 + 0.5 * p);
      K.blob(c, (q) => K.smooth(q, [[-130, -40], [-90, -96], [0, -110], [96, -92], [134, -30], [110, 40], [60, 20], [40, 70], [0, 30], [-50, 66], [-70, 20], [-120, 30]]), '#fffdf6', { sh: [0, -8], dark: '#efe3d0' });
      K.ell(c, -60, 50, 22, 30, '#ffb3c8', INK, 4); K.ell(c, 70, 40, 18, 26, '#ffb3c8', INK, 4); K.ell(c, 8, -64, 20, 20, '#f0483e', INK, 5); K.ell(c, 2, -70, 5, 5, '#fff');
      K.ell(c, -44, -20, 12, 14, '#fff', INK, 4); K.ell(c, -42, -18, 5, 6, INK); K.ell(c, 40, -20, 12, 14, '#fff', INK, 4); K.ell(c, 42, -18, 5, 6, INK); // eyes peeking out
      c.restore(); c.globalAlpha = 1; };

    // ================= screen effects =================
    const ICOL = { pause: '#ffb21f', play: '#3fbf5a', rew: '#2f9bff', ff: '#2f9bff', slow: '#9a6bff', mute: '#ff4f6d', sound: '#3fbf5a', ch: '#ff8a3d', zoom: '#1fb5a3', inv: '#6b5bd6', power: '#f0483e' };
    const sym = (c, k, tau) => {
      const Wh = '#ffffff', L = 6;
      if (k === 'pause') { K.rr(c, -38, -44, 27, 88, 7, Wh, INK, L); K.rr(c, 11, -44, 27, 88, 7, Wh, INK, L); }
      else if (k === 'play') K.poly(c, [[-26, -46], [44, 0], [-26, 46]], Wh, INK, L);
      else if (k === 'rew' || k === 'ff') { c.scale(k === 'ff' ? 1 : -1, 1); K.poly(c, [[-52, -40], [-4, 0], [-52, 40]], Wh, INK, L); K.poly(c, [[-4, -40], [44, 0], [-4, 40]], Wh, INK, L); }
      else if (k === 'slow') { K.rr(c, -62, 18, 128, 26, 13, '#8be36a', INK, 5); for (const [x, y] of [[44, -16], [62, -12]]) { K.line(c, [[x - 4, 20], [x, y]], INK, 5); K.ell(c, x, y, 7, 7, Wh, INK, 3); } K.ell(c, -8, -6, 40, 38, '#ffb21f', INK, 6); K.spiral(c, -8, -6, 28, INK, 5, 0); }
      else if (k === 'mute' || k === 'sound') { K.poly(c, [[-56, -18], [-32, -18], [-4, -44], [-4, 44], [-32, 18], [-56, 18]], Wh, INK, L);
        if (k === 'mute') for (const pts of [[[14, -22], [54, 22]], [[14, 22], [54, -22]]]) { K.line(c, pts, INK, 17); K.line(c, pts, Wh, 8); }
        else for (const r of [22, 44]) { c.beginPath(); c.arc(4, 0, r, -0.8, 0.8); K.paint(c, null, INK, 15); K.paint(c, null, Wh, 7); } }
      else if (k === 'ch') { K.line(c, [[-6, -34], [-28, -60]], INK, 6); K.line(c, [[6, -34], [30, -62]], INK, 6); K.rr(c, -56, -36, 112, 82, 14, Wh, INK, L); K.rr(c, -44, -26, 70, 62, 9, '#44c8f5', INK, 4); K.line(c, [[-36, 4], [-22, -10], [-8, 10], [8, -14], [18, 0]], Wh, 5); K.ell(c, 42, -12, 6, 6, INK); K.ell(c, 42, 10, 6, 6, INK); }
      else if (k === 'zoom') { K.line(c, [[18, 18], [50, 48]], INK, 20); K.line(c, [[18, 18], [50, 48]], Wh, 10); K.ell(c, -10, -10, 38, 38, 'rgba(255,255,255,.35)', INK, 16); K.ell(c, -10, -10, 38, 38, null, Wh, 7); K.line(c, [[-28, -10], [8, -10]], Wh, 7); K.line(c, [[-10, -28], [-10, 8]], Wh, 7); }
      else if (k === 'inv') { K.ell(c, 0, 0, 44, 44, Wh, INK, L); c.beginPath(); c.arc(0, 0, 44, Math.PI / 2, Math.PI * 1.5); c.closePath(); K.paint(c, INK, null); }
      else if (k === 'power') { c.beginPath(); c.arc(0, 4, 38, -1.05, Math.PI + 1.05); K.paint(c, null, INK, 18); K.paint(c, null, Wh, 9); K.line(c, [[0, -48], [0, 0]], INK, 18); K.line(c, [[0, -48], [0, 0]], Wh, 9); }
    };
    // button picture in the top-right corner
    const icon = (kind, dur = 1.3, o = {}) => E.overlay((c, t, tau) => {
      if (o.blink && tau > 0.7 && Math.floor(tau * 2.2) % 2 === 1) return;
      const pop = tau < 0.2 ? EASE.big(tau / 0.2) : 1, out = o.hold ? 1 : clamp((dur - tau) / 0.15), s = pop * out * (o.s || 1);
      c.translate(o.x || 1745, o.y || 150); c.scale(s, s); c.rotate(-0.04);
      K.rr(c, -94, -76, 188, 152, 36, ICOL[kind], INK, 8); K.rr(c, -78, -64, 156, 40, 20, 'rgba(255,255,255,.22)'); sym(c, kind, tau);
    }, { dur: o.hold ? undefined : dur });
    let grabCv = null;
    const grab = (c) => { const cv = c.canvas; if (!grabCv || grabCv.width !== cv.width || grabCv.height !== cv.height) grabCv = K.createCanvas(cv.width, cv.height); const g = grabCv.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'copy'; g.drawImage(cv, 0, 0); g.globalCompositeOperation = 'source-over'; return grabCv; };
    // paused-tape look: scan lines and a soft rolling band
    const scan = () => E.overlay((c, t, tau) => { c.fillStyle = 'rgba(12,16,44,.10)'; for (let y = 0; y < 1080; y += 7) c.fillRect(0, y, 1920, 3); const by = ((tau * 0.35) % 1.3) * 1200 - 100; c.fillStyle = 'rgba(255,255,255,.07)'; c.fillRect(0, by, 1920, 60); });
    // rewind / fast-forward tape: the picture tears into shifted strips, noise lines roll by
    const vhs = (dur, amp = 1) => E.overlay((c, t, tau) => {
      const cv = grab(c), W2 = cv.width, H2 = cv.height, k = W2 / 1920, env = Math.min(1, tau * 8, (dur - tau) * 8);
      c.save(); c.setTransform(1, 0, 0, 1, 0, 0); const n = 16;
      for (let i = 0; i < n; i++) { const y0 = Math.floor((i * H2) / n), h = Math.ceil(H2 / n) + 1, off = (noise1(t * 9 + i * 0.8) * 16 + (hash(Math.floor(t * 18) * 7 + i) > 0.86 ? 46 : 0)) * k * amp * env; if (off) c.drawImage(cv, 0, y0, W2, h, off, y0, W2, h); }
      c.fillStyle = 'rgba(12,16,44,.12)'; for (let y = 0; y < H2; y += 7 * k) c.fillRect(0, y, W2, 3 * k);
      for (let j = 0; j < 2; j++) { const by = (((tau * 1.4 + j * 0.5) % 1) * 1.2 - 0.1) * H2; c.fillStyle = 'rgba(255,255,255,.22)'; c.fillRect(0, by, W2, 26 * k); for (let q = 0; q < 26; q++) { c.fillStyle = q % 2 ? 'rgba(255,255,255,.7)' : 'rgba(20,20,40,.5)'; c.fillRect(hash(q + Math.floor(t * 30) * 3 + j * 50) * W2, by + hash(q * 5 + j) * 26 * k, (20 + 90 * hash(q + 9)) * k, 4 * k); } }
      c.restore();
    }, { dur });
    const invert = (dur) => E.overlay((c) => { c.globalCompositeOperation = 'difference'; c.fillStyle = '#fff'; c.fillRect(0, 0, 1920, 1080); c.globalCompositeOperation = 'source-over'; }, { dur });
    const fuzz = (dur = 0.14) => E.overlay((c, t, tau) => { const f = Math.floor(t * 30); c.globalAlpha = 0.85 * (1 - tau / dur); c.fillStyle = '#7b7f92'; c.fillRect(0, 0, 1920, 1080); for (let i = 0; i < 420; i++) { c.fillStyle = hash(i + f * 11) > 0.5 ? '#f4f6ff' : '#22253a'; c.fillRect(hash(i * 3 + f) * 1920, hash(i * 7 + f * 3) * 1080, 30 + 80 * hash(i + 5), 6 + 10 * hash(i + f)); } c.globalAlpha = 1; }, { dur });
    // fast forward: sky flicks day / sunset / night, a sun and moon race across, speed streaks
    const skyFlick = (dur) => E.overlay((c, t, tau) => {
      const ph = (tau / 0.75) % 1, env = Math.min(1, tau * 6, (dur - tau) * 6);
      const night = env * clamp(Math.sin(ph * TAU) * 1.6), dusk = env * clamp(1 - Math.abs(ph - 0.25) * 6) + env * clamp(1 - Math.abs(ph - 0.75) * 6);
      c.globalAlpha = night * 0.5; c.fillStyle = '#1a2470'; c.fillRect(0, 0, 1920, 1080); c.globalAlpha = dusk * 0.4; c.fillStyle = '#ff6a3c'; c.fillRect(0, 0, 1920, 1080); c.globalAlpha = env;
      const x = ph * 2300 - 190, y = 300 - Math.sin(ph * Math.PI) * 220;
      if (night > 0.3) { K.ell(c, x, y, 54, 54, '#f2f4ff', INK, 5); K.ell(c, x - 16, y - 10, 10, 10, '#cfd4e6'); } else { K.glow(c, x, y, 140, '#fff3a0', 0.8); K.ell(c, x, y, 56, 56, '#ffe45c', INK, 5); }
      for (let i = 0; i < 14; i++) { const yy = hash(i) * 1080, len = 200 + hash(i + 1) * 500, xx = 1920 - ((tau * (2600 + 1400 * hash(i + 2)) + hash(i + 3) * 2400) % 2600); c.fillStyle = 'rgba(255,255,255,.45)'; c.fillRect(xx, yy, len, 5 + 6 * hash(i + 4)); }
      c.globalAlpha = 1;
    }, { dur });

    // ================= remote helpers =================
    let rem = null, flip = null;
    const beam = (to, o = {}) => { const t0 = E.t, src = o.src || rem;
      E.custom((c, t, S) => { const tau = t - t0, A = S.anchor(src, 'tip'), B = to.tr ? S.anchor(to, o.anchor || 'center') : to, p = clamp(tau / 0.2), q = clamp((tau - 0.2) / 0.16), X = lerp(A[0], B[0], p), Y = lerp(A[1], B[1], p);
        c.globalAlpha = 1 - q; c.lineCap = 'round'; c.setLineDash([24, 18]); c.lineDashOffset = -tau * 500; c.beginPath(); c.moveTo(A[0], A[1]); c.lineTo(X, Y); c.strokeStyle = INK; c.lineWidth = 13; c.stroke(); c.strokeStyle = '#fff27a'; c.lineWidth = 6; c.stroke(); c.setLineDash([]);
        K.glow(c, X, Y, 70, '#fff27a', 0.9); K.ell(c, X, Y, 13, 13, '#ffffff', INK, 4); c.globalAlpha = 1; }, { front: true, dur: 0.36 });
      E.at(0.2, () => { if (to.tr) E.fx('ring', to, { anchor: o.anchor || 'center', s: 0.55, col: '#fff27a' }); else E.fx('ring', to, { s: 0.55, col: '#fff27a' }); E.fx('sparkle', to.tr ? to : to, { anchor: o.anchor || 'center', n: 4, r: 80 }); });
    };
    // point, click, beam, picture: takes 0.36 s (0.22 with lead 0)
    const press = (kind, target, o = {}) => {
      const who = o.who || flip, R = o.src || rem;
      if (o.lead !== 0) { who.tw({ armR: o.arm || 92 }, 0.12, 'back'); who.squash(0.06, 0.2); }
      E.wait(o.lead === undefined ? 0.14 : o.lead);
      E.sfx('click', { at: who }); E.sfx('beep', { dt: 0.03, pitch: o.pitch || (kind === 'pause' ? 1 : kind === 'play' ? 1.26 : kind === 'rew' ? 0.84 : 1.12), gain: 0.55 });
      R.tw({ led: 1 }, 0.04); E.at(0.3, () => R.tw({ led: 0 }, 0.15));
      if (target) beam(target, o);
      const ic = o.noIcon ? null : icon(kind, o.dur || 1.3, o.icon || {});
      E.wait(0.22); return ic;
    };
    // pause an entity: hide it and draw a still, slightly faded copy of the frame it stopped on
    const still = (ent, o = {}) => { const t0 = E.t + 0.02, sc = E.sc; ent.hide();
      const cu = E.custom((c) => { const s = entState(sc, ent, t0, null); if (o.shadow !== false && s.y > GY - 400) { c.fillStyle = 'rgba(30,50,110,.2)'; c.beginPath(); c.ellipse(s.x, GY + 4, (ent.bw || 200) * 0.46 * s.size, (ent.bw || 200) * 0.09 * s.size, 0, 0, TAU); c.fill(); }
        // the frozen pose never changes, so draw it once into a picture and fade that (filtering every shape live is far too slow)
        const bw = ent.bw || 200, bh = ent.bh || 200; if (!cu.pic) { cu.pic = K.createCanvas(Math.ceil(bw * 6), Math.ceil(bh * 4)); const g = cu.pic.getContext('2d'); g.scale(2, 2); g.translate(bw * 1.5, bh * 1.75); g.lineJoin = 'round'; g.lineCap = 'round'; if (ent.rig) s.rig.draw(g); else ent.def.draw(g, s.P); }
        c.save(); c.filter = 'saturate(0.35) brightness(1.04)'; s.M.apply(c); c.drawImage(cu.pic, -bw * 1.5, -bh * 1.75, bw * 3, bh * 2); c.restore(); }, { z: o.z === undefined ? ent.v('y') + ent.st.zb.at(E.t) : o.z });
      return { play() { cu.t1 = E.t; ent.show(); } };
    };
    const pauseFx = () => { const a = icon('pause', 1, { blink: true, hold: true }), b = scan(); return { end() { a.t1 = E.t; b.t1 = E.t; } }; };
    const rewind = (dur, kind = 'rew') => { vhs(dur, kind === 'rew' ? 1 : 0.6); if (kind === 'rew') E.sfx('rewind', { dur, gain: 0.6 }); };

    // ======================================================================
    // COLD OPEN: a remote falls from the sky
    // ======================================================================
    E.scene('floe');
    const hole = E.prop('hole', 1000, 930);
    flip = E.add('flip', 300);
    const remUp = E.prop('remote', 640, -420, { size: 0.55 });
    rem = E.prop('remoteH', 0, 0); rem.hide();
    const leaper = E.add('fish', 1000, 940, { face: 'joy' }); leaper.hide();

    E.music('stroll'); E.cam.cut({ x: 600, y: 610, zoom: 1.6 });
    flip.face('whistle', 0); flip.walkTo(640, 1.0); flip.voice('hum', { dur: 0.8 }); flip.fx('notes', { anchor: 'head', dur: 1 });
    E.sfx('fall', { gain: 0.7 }); remUp.spinBy(2, 1.0, 'lin'); remUp.keys('y', [[1.0, 575, 'in']]);
    E.wait(1.0);
    E.music(null); flip.bonk({ dur: 1.1 }); E.fx('text', [700, 380], { text: 'BONK!', s: 0.7 }); E.cam.to({ x: 640, y: 580, zoom: 1.75 }, 0.2, 'out');
    remUp.tw({ x: 760 }, 0.6, 'lin'); remUp.keys('y', [[0.25, 380, 'out'], [0.6, 760, 'in']]); remUp.spinBy(1, 0.6, 'lin'); E.sfx('boing', { pitch: 1.3, gain: 0.6 });
    E.at(0.35, () => flip.tw({ armR: 62 }, 0.2, 'back'));
    E.wait(0.6);
    remUp.hide(); rem.show(); flip.hold(rem, 'R', { arm: 62 }); E.sfx('pop'); flip.squash(0.12, 0.3);
    E.wait(0.4); flip.face('oh'); flip.look(0.6, 0.7); E.cam.to({ x: 700, y: 640, zoom: 1.9 }, 0.3); E.wait(0.2);
    flip.emote('?', 0.8); rem.osc('spin', 10, 4, 0.5); E.wait(0.55);
    // a fish leaps out of the hole... PAUSE
    E.cam.to({ x: 820, y: 560, zoom: 1.3 }, 0.35, 'out');
    leaper.show(); leaper.set({ x: 1010, y: 930, spin: -80 }); leaper.tw({ x: 935, y: 545 }, 0.42, 'lin'); leaper.tw({ spin: -58 }, 0.42, 'lin'); E.fx('splash', [1000, 925], { s: 1.1 }); E.sfx('splash'); leaper.voice('yay', { pitch: 1.4, gain: 0.6 });
    E.wait(0.06); flip.face('shock', 0.08); flip.look(1, -0.4);
    press('pause', leaper, { arm: 100 });
    const pz1 = still(leaper), pf1 = pauseFx(); E.mark('pause-fish');
    E.wait(0.4); flip.take('shock', { h: 50 }); E.wait(0.7);
    E.cam.to({ x: 900, y: 540, zoom: 2.0 }, 0.25, 'snap'); E.wait(0.7);
    E.music('sneak'); E.cam.to({ x: 820, y: 600, zoom: 1.45 }, 0.4);
    flip.face('think'); flip.walkTo(860, 0.8); E.wait(0.85);
    flip.look(0.5, -1); flip.tw({ armL: 170 }, 0.15, 'back'); flip.hop(1, 70, 0.4); E.at(0.2, () => { E.sfx('squeak', { pitch: 1.4 }); E.fx('impact', [920, 560], { s: 0.3 }); }); E.wait(0.5);
    flip.hop(1, 70, 0.4); E.at(0.2, () => { E.sfx('thud', { pitch: 1.8, gain: 0.6 }); E.fx('impact', [920, 560], { s: 0.3 }); }); E.wait(0.55);
    flip.tw({ armL: 12 }, 0.2); E.music(null); E.cam.on(flip, 2.3); flip.face('deadpan', { lx: 0, ly: 0 }); flip.tw({ turn: 0 }, 0.1); E.wait(0.75); // it really stopped
    flip.tw({ turn: 0.55 }, 0.1); flip.face('grin'); E.cam.to({ x: 860, y: 560, zoom: 1.4 }, 0.3); E.wait(0.35);
    press('play', leaper, { arm: 150 });
    pz1.play(); pf1.end(); E.mark('play-fish');
    leaper.tw({ x: 880 }, 0.42, 'lin'); leaper.keys('y', [[0.14, 510, 'out'], [0.42, 586, 'in']]); leaper.tw({ spin: 90 }, 0.42, 'lin'); flip.face('oh'); flip.look(0.3, -1);
    E.wait(0.42);
    flip.bonk({ dur: 1.0 }); E.sfx('splat', { pitch: 1.3 }); leaper.face('dizzy'); leaper.arcTo(1000, 945, 240, 0.6, { land: false, spin: 300 }); flip.tw({ armR: 40 }, 0.2);
    E.wait(0.5); leaper.hide(); E.fx('splash', [1000, 925]); E.sfx('splash', { gain: 0.7 });
    E.wait(0.4); flip.shakeHead(3); flip.face('angry', 0.3); E.wait(0.65);
    flip.look(0.6, 0.7); flip.face('oh'); E.wait(0.4); flip.face('star', 0.1, 'big'); flip.sfx('sparkle'); flip.fx('sparkle', { anchor: 'face', n: 6, r: 130 }); E.wait(0.45);
    E.cutaway('rays', { color: '#ffb21f' }, () => { // glory shot of the remote
      const g = E.prop('remote', 960, 900, { size: 3.0 }); g.set({ rot: -8 }); g.osc('rot', 3, 0.5, 2.0); g.osc('y', 12, 0.6, 2.0);
      E.sfx('magic'); E.music('heroic'); E.fx('sparkle', [960, 560], { n: 12, r: 420, dur: 1.9, s: 1.6 }); E.cam.cut({ zoom: 1 }); E.cam.to({ zoom: 1.12 }, 1.6, 'out'); E.wait(1.6);
    });
    E.music(null); E.backdrop('speed', { color: '#9a6bff', only: [flip, rem] }); E.cam.punch(flip, 2.6); flip.snicker(1.0); E.sfx('sting', { gain: 0.5 });
    E.wait(1.05); E.backdrop(null);
    E.title();

    // ======================================================================
    // ACT 1: PAUSE (Tusk mid-bite)
    // ======================================================================
    E.mark('act1-pause'); E.cam.wide(); E.music('chill');
    flip.set({ x: 560, armR: 40, armL: 12 }); flip.turn('right'); flip.face('neutral', 0); flip.look(0, 0);
    const tusk = E.add('tusk', 1450, undefined, { dir: -1, face: 'yum' });
    const bucket = E.prop('bucket', 1730, undefined, { fish: 3 });
    const lunch = E.add('fish', 0, 0, { size: 0.8, face: 'scared' }); tusk.hold(lunch, 'R', { arm: 140 }); lunch.layer(3);
    const scribble = decal(tusk, doodle, 0);
    tusk.set({ armR: 140 }); lunch.jitter(4, 1.6); tusk.voice('hum', { dur: 1.0 }); tusk.fx('notes', { anchor: 'head' });
    E.wait(1.2);
    E.cam.to({ x: 560, y: 620, zoom: 1.7 }, 0.4); flip.face('scheme'); flip.look(1, -0.2); E.wait(0.5); flip.snicker(0.7); E.wait(0.8);
    E.cam.to({ x: 1100, y: 560, zoom: 1.12 }, 0.35);
    tusk.face('happy', 0.25, 'out', { mo: 1.3, eo: 0.15 }); tusk.tw({ armR: -70 }, 0.36, 'in'); tusk.tw({ lean: -0.08 }, 0.36); lunch.face('scared', { mo: 1 }); lunch.voice('eek', { pitch: 1.5, gain: 0.6 });
    press('pause', tusk, { anchor: 'face' });
    const pz2 = still(tusk), pf2 = pauseFx(); E.mark('tusk-paused'); E.music(null);
    E.wait(0.7); lunch.face('oh'); lunch.look(-1, 0); E.wait(0.5); lunch.look(0, -0.4); lunch.face('deadpan'); E.wait(0.6); lunch.look(-1, 0.2); E.wait(0.4);
    // Flip tiptoes over
    E.music('sneak'); E.cam.to({ x: 1050, y: 560, zoom: 1.2 }, 0.6); flip.layer(5); flip.face('grin'); flip.sneakTo(1170, 1.4).w();
    flip.wave(0.9); flip.hop(2, 90, 0.42); flip.voice('hey', { pitch: 1.1 }); E.cam.to({ x: 1290, y: 520, zoom: 1.55 }, 0.4); E.wait(1.0);
    flip.face('think'); E.wait(0.4);
    flip.tw({ x: 1210 }, 0.1, 'snap'); flip.tw({ armR: 96 }, 0.1, 'snap'); E.sfx('pat', { pitch: 0.7 }); E.sfx('boing', { pitch: 0.7, gain: 0.4 }); E.wait(0.2); flip.tw({ x: 1170 }, 0.2); E.wait(0.4); // poke the belly: nothing
    flip.face('deadpan', { lx: 0, ly: 0 }); flip.tw({ turn: 0 }, 0.1); E.cam.on(flip, 2.2); E.wait(0.8); flip.tw({ turn: 0.55 }, 0.1); flip.face('scheme'); E.cam.to({ x: 1290, y: 520, zoom: 1.55 }, 0.3); E.wait(0.3);
    // take the fish, let it go
    flip.jumpTo(1230, GY, 230, 0.5); E.wait(0.4);
    lunch.detach(); lunch.attach(flip, 'handL', { dy: 10 }); lunch.layer(-3); flip.tw({ armL: 120 }, 0.1); E.sfx('pop'); lunch.face('oh');
    E.wait(0.5); flip.tw({ armL: 60 }, 0.2); lunch.face('love', 0.15); lunch.fx('hearts', { anchor: 'head' }); lunch.voice('kiss', { pitch: 1.4, gain: 0.7 }); E.wait(0.8);
    E.cam.to({ x: 1150, y: 560, zoom: 1.2 }, 0.4); flip.turn('left'); flip.tw({ armL: 170 }, 0.15, 'antic'); E.wait(0.15);
    lunch.detach(); lunch.layer(0); lunch.arcTo(1000, 940, 260, 0.6, { land: false, spin: -360 }); E.sfx('whoosh'); flip.tw({ armL: 20 }, 0.15); lunch.face('joy');
    E.wait(0.6); lunch.hide(); E.fx('splash', [1000, 925]); E.sfx('splash', { gain: 0.7 }); E.wait(0.3);
    // a snowball instead
    flip.face('scheme'); flip.tw({ lean: 0.3 }, 0.2); for (let i = 0; i < 3; i++) E.at(0.2 + i * 0.16, () => { E.fx('snow', [1120, 850], { n: 5 }); E.sfx('pat', { pitch: 0.9 + i * 0.15 }); });
    E.wait(0.7);
    const sball = E.prop('snowball', 0, 0, { size: 0.42 }); sball.attach(flip, 'handL', { dy: 26 }); sball.layer(-3); sball.pop(0.42, 0.25); flip.tw({ lean: 0, armL: 100 }, 0.2);
    E.wait(0.4); flip.turn('right'); flip.jumpTo(1230, GY, 230, 0.5); E.wait(0.4);
    sball.detach(); sball.attach(tusk, 'handR', { dy: -6 }); sball.layer(3); E.sfx('pop'); E.sfx('pat'); flip.tw({ armL: 12 }, 0.2);
    E.wait(0.5);
    // the marker
    rem.attach(flip, 'handL'); rem.layer(-3); const mk = E.prop('marker', 0, 0); flip.hold(mk, 'R', { arm: 120 }); mk.pop(1, 0.25); flip.face('grin'); flip.snicker(0.6); E.wait(0.7);
    E.cam.to({ x: 1360, y: 470, zoom: 1.9 }, 0.4); E.music('polka');
    for (let i = 0; i < 3; i++) {
      flip.jumpTo(1240, GY, 300, 0.62); flip.tw({ armR: 150 }, 0.15);
      E.at(0.3, () => { scribble.tw({ p: i + 1 }, 0.36, 'lin'); for (let k = 0; k < 4; k++) E.sfx('squeak', { dt: k * 0.08, pitch: 1.6 + hash(k + i) * 0.6, gain: 0.45 }); flip.osc('armR', 16, 9, 0.36); });
      E.wait(0.8);
    }
    E.mark('doodled');
    flip.tw({ armR: 60 }, 0.2); flip.walkTo(1060, 0.5, { keepDir: true }); E.wait(0.55); flip.laugh(1.0); E.cam.to({ x: 1260, y: 520, zoom: 1.35 }, 0.3); E.wait(1.0);
    E.music(null); E.cam.to({ x: 1440, y: 500, zoom: 2.4 }, 0.2, 'snap'); E.sfx('rimshot', { gain: 0.6 }); E.wait(1.0); // admire the art
    E.cam.wide(0.4); mk.vanish(); flip.hold(rem, 'R', { arm: 40 }); rem.layer(3); flip.layer(0);
    flip.runTo(700, 0.4); E.wait(0.85); flip.turn('right'); flip.face('grin');
    press('play', tusk, { anchor: 'face' });
    pz2.play(); pf2.end(); E.mark('chomp');
    tusk.tw({ armR: 80, lean: 0 }, 0.12); tusk.eat(sball); E.at(0.27, () => { E.sfx('chomp'); E.sfx('crack', { gain: 0.6 }); tusk.fx('snow', { anchor: 'mouth', n: 8 }); });
    E.wait(0.6); tusk.tw({ armR: 12 }, 0.25); E.wait(0.2); tusk.face('yum'); E.wait(0.4);
    tusk.face('shock', 0.1, 'big', { mo: 0.3 }); tusk.tw({ frost: 1 }, 0.5, 'in'); E.sfx('freeze', { gain: 0.6 }); E.cam.on(tusk, 1.7, 0.25); E.wait(0.6); // brain freeze
    tusk.shiver(1.1); tusk.voice('brr'); tusk.fx('sweat', { anchor: 'head' }); E.wait(1.2);
    tusk.tw({ frost: 0 }, 0.4); tusk.shake(14, 0.4, 14); tusk.face('sus', 0.2); E.wait(0.6);
    tusk.look(1, 0.6); tusk.tw({ armR: 60 }, 0.2); E.wait(0.5); tusk.emote('?', 0.9); E.wait(0.9); // where's my fish?
    E.cam.wide(0.3); flip.face('whistle'); flip.arms([12, -30]); flip.voice('hum', { dur: 0.9 }); flip.fx('notes', { anchor: 'head' }); tusk.look(-1, 0); tusk.face('sus'); E.wait(1.1);

    // ======================================================================
    // ACT 2: REWIND
    // ======================================================================
    E.mark('act2-rewind'); E.music('tense'); flip.arms([12, 40]);
    tusk.rage(1.1); E.cam.to({ x: 1350, y: 480, zoom: 1.5 }, 0.3); E.wait(1.1);
    E.cam.wide(0.3); E.music('chase'); flip.face('gulp'); flip.jitter(5, 1.0); tusk.walkTo(1150, 1.0); E.wait(1.0);
    E.music(null); tusk.squash(0.25, 0.22, 0.6); E.wait(0.16);
    tusk.tw({ x: 960 }, 0.5, 'out2'); tusk.keys('y', [[0.5, 380, 'out2']]); E.sfx('jump'); tusk.voice('yell', { dur: 0.5 }); E.cam.to({ x: 960, y: 480, zoom: 0.95 }, 0.4);
    E.wait(0.1); flip.face('scared', 0.08); flip.look(1, -1);
    press('rew', tusk, { arm: 140, dur: 1.9 }); E.mark('rewind');
    rewind(1.7);
    tusk.tw({ x: 1150 }, 0.45, 'in'); tusk.keys('y', [[0.45, GY, 'in']]); E.at(0.45, () => tusk.squash(0.2, 0.2, 0.6));
    E.wait(0.5); flip.face('oh'); tusk.walkTo(1450, 0.85, { keepDir: true }); E.wait(0.9);
    tusk.calm(0.3); tusk.face('sus', 0.3); E.wait(0.5);
    flip.face('joy'); flip.look(0, 0); flip.tw({ turn: 0 }, 0.1); E.cam.on(flip, 2.0); flip.voice('laugh', { dur: 0.5 }); E.wait(0.7); flip.tw({ turn: 0.55 }, 0.1); flip.face('scheme'); E.cam.wide(0.3); E.wait(0.3);
    // back and forth: DJ Flip
    flip.tw({ armR: 92 }, 0.15); E.music('disco'); const dj = [[1250, 0.55], [1450, 0.4], [1300, 0.4], [1450, 0.3], [1330, 0.3], [1450, 0.25]];
    tusk.face('angry', 0.1);
    dj.forEach(([x, d], i) => {
      const fwd = i % 2 === 0;
      press(fwd ? 'play' : 'rew', tusk, { lead: 0, dur: d + 0.15, anchor: 'face' });
      if (!fwd) { rewind(d); E.sfx('scratch', { gain: 0.7 }); } else E.sfx('scratch', { gain: 0.5, pitch: 1.3 });
      tusk.walkTo(x, d, { keepDir: true }); tusk.face(i > 2 ? 'dizzy' : fwd ? 'angry' : 'oh', 0.1); flip.osc('armL', 30, 6, d); flip.bounce(14, 4, d);
      E.wait(d);
    });
    E.music(null); press('play', tusk, { lead: 0, anchor: 'face' }); tusk.face('dizzy'); tusk.fx('stars', { anchor: 'head', dur: 1.2 }); tusk.osc('rot', 4, 1.5, 1.2); E.sfx('wobble'); E.wait(1.2);
    tusk.shakeHead(3); E.wait(0.7); tusk.face('rage', 0.15, 'big', { mo: 1 }); tusk.voice('growl'); tusk.tw({ red: 1 }, 0.4); E.cam.on(tusk, 1.6, 0.2); E.wait(0.8);

    // ======================================================================
    // ACT 3: SLOW MOTION
    // ======================================================================
    E.mark('act3-slow'); E.cam.wide(0.3); E.music('chase'); flip.face('scared'); flip.look(1, 0);
    tusk.runTo(1150, 0.35); E.wait(0.7);
    tusk.squash(0.25, 0.22, 0.6); E.wait(0.16); tusk.tw({ x: 820 }, 0.45, 'out2'); tusk.keys('y', [[0.45, 420, 'out2']]); E.sfx('jump'); tusk.arms('up', 0.2); E.cam.to({ x: 860, y: 470, zoom: 0.9 }, 0.3);
    E.wait(0.09); press('slow', tusk, { arm: 140, dur: 9.4 }); E.mark('slow');
    E.music('slowmo', { vol: 0.8 }); const SL = 8.6;
    tusk.tw({ x: 700 }, SL, 'lin'); tusk.tw({ y: 515 }, SL, 'lin'); tusk.face('shock', 3.5, 'io', { mo: 1.2 }); tusk.voice('yell', { pitch: 0.42, dur: 1.6 }); tusk.tw({ armL: 170, armR: 170 }, 4); tusk.osc('lean', 0.06, 0.25, SL);
    E.at(3.6, () => tusk.voice('gasp', { pitch: 0.45 })); E.at(1.5, () => tusk.fx('sweat', { anchor: 'head', dur: 3 }));
    E.wait(0.4); flip.face('oh'); E.wait(0.4); flip.face('smug', 0.4); E.wait(0.4);
    flip.voice('yawn'); flip.face('sleepy', 0.3); flip.tw({ armL: 170, armR: 170 }, 0.4, 'out'); flip.squash(-0.15, 1.0, 1); E.wait(1.1); flip.arms([12, 40]); flip.face('scheme'); E.cam.to({ x: 760, y: 540, zoom: 1.0 }, 0.5); E.wait(0.3);
    // fetch a spring
    flip.zipTo(-250).w(0.15);
    const spring = E.prop('spring', 0, 0); spring.attach(flip, 'top', { dy: 10 });
    flip.zipTo(650).w(0.1); spring.detach(); spring.layer(0); spring.set({ y: GY }); spring.squash(0.3, 0.3); E.sfx('spring', { gain: 0.6 }); flip.tw({ x: 520 }, 0.2); E.wait(0.4);
    flip.zipTo(-250).w(0.15);
    const cake = E.prop('cake', 0, 0); cake.attach(flip, 'top', { dy: 10 });
    flip.zipTo(520).w(0.1); flip.turn('right'); flip.jumpTo(520, GY, 120, 0.3); E.wait(0.2); cake.detach(); cake.attach(spring, 'top'); E.sfx('pop'); cake.squash(0.2, 0.3); E.wait(0.4);
    flip.face('think'); flip.tw({ armL: 150 }, 0.2); flip.look(0.6, -1); E.wait(0.6); // measure: a little to the left
    spring.tw({ x: 640 }, 0.15); E.sfx('squeak', { pitch: 1.2 }); E.wait(0.3); spring.tw({ x: 650 }, 0.1); E.sfx('squeak', { pitch: 1.5 }); E.wait(0.3);
    flip.tw({ armL: 12 }, 0.2); flip.face('smug'); flip.walkTo(300, 0.7); E.wait(0.75); flip.turn('right'); E.wait(0.2);
    // ... PLAY
    E.cam.to({ x: 700, y: 520, zoom: 1.05 }, 0.3);
    press('play', tusk, { arm: 120 }); E.music(null);
    const ty = tusk.v('y'); tusk.tw({ x: 650 }, 0.16, 'in'); tusk.keys('y', [[0.16, GY - 300, 'in']]); E.sfx('whoosh');
    E.wait(0.16); E.mark('cake-spring');
    cake.hide(); E.fx('poof', [650, 600], { col: '#fffdf6', s: 1.6 }); E.fx('debris', [650, 600], { col: ['#ffb3c8', '#fffdf6', '#f0483e'], n: 14 }); E.sfx('splat'); E.cam.shake(26, 0.4);
    spring.tw({ comp: 1 }, 0.1, 'out'); tusk.tw({ y: GY - 140 }, 0.1, 'out'); tusk.squash(0.3, 0.3);
    const tcake = decal(tusk, cakeFace, 1); tusk.face('ouch', 0.05);
    E.wait(0.32);
    spring.tw({ comp: 0 }, 0.5, 'elastic'); E.sfx('boing'); E.sfx('spring'); tusk.face('shock', 0.05); tusk.tw({ armL: 160, armR: 160 }, 0.1); tusk.launch(220, { y: -700, dur: 0.6, poof: false });
    E.wait(0.5); flip.laugh(1.3); E.cam.to({ x: 500, y: 560, zoom: 1.5 }, 0.4); E.music('stroll'); E.wait(1.4);
    E.music(null); E.sfx('fall', { gain: 0.8 }); flip.face('oh'); flip.look(0.2, -1); E.wait(0.6); flip.face('gulp'); flip.fx('sweat', { anchor: 'head' }); E.wait(0.4);
    tusk.show(); tusk.set({ x: 300, y: GY - 1500, spin: 0, rot: 0, red: 0 }); tusk.arms('down', 0); tusk.face('ko', 0); tusk.turn('left');
    tusk.fallTo(GY, 0.3, { squash: 0.45, shake: 30, sfx: 'crash' }); E.cam.wide(0.2); E.wait(0.3);
    flip.flatten(); flip.layer(8); E.mark('flattened'); E.wait(1.0);
    tusk.face('oh', 0.3); E.wait(0.5); tusk.face('yum', 0.2, 'back', { tg: 1 }); tcake.tw({ p: 0 }, 1.4, 'in'); tusk.voice('ooh', { gain: 0.7 }); E.sfx('munch', { dt: 0.4 }); E.sfx('munch', { dt: 0.9 }); E.cam.on(tusk, 1.6, 0.3); E.wait(1.5);
    tusk.face('happy'); tusk.fx('hearts', { anchor: 'head' }); E.wait(0.6); tusk.look(0, 1); tusk.face('oh'); E.wait(0.5);
    E.cam.wide(0.3); tusk.walkTo(940, 0.9, { keepDir: true }); E.wait(0.95); flip.layer(0); flip.unflatten(); E.wait(0.6); flip.face('dizzy'); flip.osc('rot', 7, 1.5, 0.8); E.sfx('wobble', { gain: 0.5 }); E.wait(0.9);

    // ======================================================================
    // ACT 4: FAST FORWARD
    // ======================================================================
    E.mark('act4-ff'); flip.face('angry'); flip.shakeHead(2); tusk.turn('right'); tusk.face('angry', 0.2); tusk.look(flip); E.sfx('crack'); tusk.squash(0.1, 0.3); E.wait(0.7);
    E.music('tense'); tusk.walkTo(650, 0.8); flip.face('scared'); flip.walkTo(230, 0.5, { keepDir: true }); E.wait(0.4);
    flip.face('determined'); press('ff', tusk, { dur: 3.3, anchor: 'face' }); E.mark('ff');
    E.music('ffwd'); skyFlick(3.1); vhs(3.1, 0.35); E.sfx('rewind', { dur: 3.0, pitch: 1.6, gain: 0.35 });
    // his whole day in three seconds
    tusk.face('angry', 0.04); tusk.tw({ x: 1100 }, 0.22, 'io'); spring.arcTo(2400, 300, 200, 0.4, { land: false, spin: 720 }); E.sfx('boing', { pitch: 2 }); E.at(0, () => { for (let k = 0; k < 4; k++) E.sfx('thump', { dt: k * 0.05, pitch: 2 }); });
    E.wait(0.25); tusk.turn('right'); tusk.tw({ x: 1630 }, 0.2); E.wait(0.22); // to the bucket
    for (let k = 0; k < 3; k++) E.at(k * 0.16, () => { tusk.squash(0.15, 0.12); bucket.set({ fish: 2 - k }); E.sfx('chomp', { pitch: 2 }); tusk.face(k % 2 ? 'yum' : 'happy', 0.03, 'lin', { mo: 1 }); });
    E.wait(0.5); tusk.turn('left'); tusk.tw({ x: 1150 }, 0.18); E.wait(0.2); // fishing
    const rod = E.prop('rod'); tusk.hold(rod, 'L', { arm: 70 }); rod.layer(-3); tusk.face('neutral', 0.03); E.sfx('pop', { pitch: 2 });
    E.wait(0.15); rod.tw({ bend: 1 }, 0.05); E.sfx('twang', { pitch: 2 }); E.wait(0.1); rod.tw({ bend: 0 }, 0.05); const catch1 = E.add('fish', 1000, 930, { size: 0.7, face: 'shock' }); catch1.keys('y', [[0.12, 600, 'out']]); E.sfx('splash', { pitch: 2, gain: 0.5 });
    E.wait(0.14); tusk.eat(catch1); E.sfx('chomp', { pitch: 2, dt: 0.1 }); E.wait(0.3); rod.hide(); tusk.tw({ armL: 12 }, 0.1);
    tusk.face('sleepy', 0.05); tusk.voice('yawn', { pitch: 2.2 }); E.wait(0.15); tusk.face('asleep', 0.04); tusk.fx('zzz', { anchor: 'head', dur: 0.6 }); tusk.voice('snore', { pitch: 2.2, gain: 0.6 }); tusk.osc('sy', 0.04, 6, 0.6); E.wait(0.6);
    tusk.face('oh', 0.04); tusk.squash(-0.15, 0.2); tusk.tw({ x: 640 }, 0.2); E.wait(0.25); // up and back
    tusk.turn('left'); tusk.face('sleepy', 0.05); E.wait(0.12);
    press('play', tusk, { lead: 0, anchor: 'face' }); E.music(null);
    tusk.voice('yawn'); tusk.face('sleepy', 0.3); tusk.tw({ armL: 150, armR: 150 }, 0.4); E.cam.to({ x: 440, y: 560, zoom: 1.35 }, 0.4); E.wait(1.1); tusk.arms('down'); flip.face('smile'); flip.voice('phew'); E.wait(0.7);
    tusk.look(flip); tusk.face('sus', 0.2); E.wait(0.5); tusk.face('angry', 0.15); tusk.emote('anger', 0.9); E.wait(0.6);
    tusk.face('determined'); tusk.tw({ size: 1.14, lean: 0.2 }, 0.7, 'out'); E.sfx('inflate'); flip.face('gulp'); E.wait(0.75); // big breath for a big yell

    // ======================================================================
    // ACT 5: MUTE
    // ======================================================================
    E.mark('act5-mute');
    press('mute', tusk, { anchor: 'face', dur: 4.4 }); E.music(null);
    const MU = 3.6; tusk.tw({ size: 1, lean: -0.15 }, 0.15, 'snap'); tusk.face('rage', 0.08, 'big', { mo: 1.2 }); tusk.osc('mo', 0.6, 5, MU); tusk.jitter(7, MU); tusk.tw({ red: 1 }, 1.0); tusk.osc('armL', 30, 3, MU); tusk.osc('armR', 30, 3, MU, { ph: 2 });
    E.at(1.0, () => { tusk.fx('steam', { anchor: 'head', n: 6 }); tusk.fx('anger', { anchor: 'head', dur: 2.2 }); }); E.at(2.0, () => tusk.fx('steam', { anchor: 'head', n: 6 }));
    E.cam.on(tusk, 1.5, 0.2, { dx: -200 }); E.wait(0.8);
    flip.face('deadpan', 0.2); flip.tw({ armL: 160 }, 0.2); flip.osc('armL', 8, 4, 0.8); E.wait(0.9); // picks his ear
    flip.tw({ armL: 12 }, 0.2); flip.face('sleepy'); flip.tw({ turn: 0 }, 0.1); E.cam.on(flip, 2.0, 0.25); E.wait(0.8); // a silent yawn at us
    flip.tw({ turn: 0.55 }, 0.1); flip.face('smug'); flip.tw({ armL: 80 }, 0.15); flip.osc('armL', 16, 5, 1.0); E.cam.to({ x: 460, y: 520, zoom: 1.4 }, 0.3); E.wait(1.1); // blah blah blah
    flip.face('scheme'); flip.tw({ armL: 12 }, 0.2); flip.tw({ x: 330 }, 0.3); E.wait(0.3);
    press('sound', tusk, { anchor: 'face', arm: 110 }); E.mark('unmute');
    E.cam.wide(0.12, 'out'); tusk.face('rage', 0.05, 'lin', { mo: 1.3 }); tusk.voice('yell', { dur: 1.2, gain: 1.3 }); E.sfx('boom', { gain: 0.6 }); E.sfx('wind', { dur: 1.2 }); E.cam.shake(40, 0.8);
    E.fx('lines', [200, 620], { dir: -1, len: 900, h: 360, dur: 0.6 }); E.fx('lines', [300, 520], { dir: -1, len: 700, h: 240, dur: 0.6 });
    flip.face('shock', 0.05); flip.tw({ x: 90, lean: -0.35 }, 0.5, 'out'); flip.voice('wah'); E.sfx('skid', { dt: 0.1 }); flip.tw({ armR: 160 }, 0.1);
    E.wait(0.12); rem.detach(); rem.layer(0); rem.arcTo(1000, 945, 420, 1.0, { land: false, spin: 900 }); E.sfx('whistleUp', { gain: 0.6 });
    E.wait(0.5); flip.tw({ lean: 0 }, 0.3, 'elastic'); flip.fx('dust', { anchor: 'feet', s: 1.3 }); E.wait(0.5);
    rem.hide(); E.fx('splash', [1000, 925], { s: 1.2 }); E.sfx('splash'); tusk.calm(0.4); tusk.face('oh'); tusk.tw({ lean: 0 }, 0.3); flip.face('oh'); E.mark('splash');
    E.cam.to({ x: 1000, y: 600, zoom: 1.1 }, 0.6); E.music('chase', { vol: 0.7 }); tusk.walkTo(1320, 1.1); flip.runTo(700, 0.6); E.wait(1.15); tusk.turn('left'); tusk.look(-0.6, 1); tusk.tw({ lean: 0.15 }, 0.3); flip.look(1, 1); flip.tw({ lean: 0.2 }, 0.3); flip.face('oh'); E.music(null); E.wait(0.8);

    // ======================================================================
    // ACT 6: THE REMOTE GOES HAYWIRE
    // ======================================================================
    E.mark('act6-haywire'); E.music('tense');
    E.fx('bubbles', [1000, 930], { n: 6, h: 140 }); E.sfx('bubble'); E.wait(0.6); E.fx('zap', [960, 930], { dx: 80, dy: -30 }); E.sfx('zap', { gain: 0.5 }); E.fx('bubbles', [1000, 930], { n: 6, h: 140 }); E.wait(0.7);
    flip.face('gulp'); tusk.face('gulp'); E.wait(0.3); E.music(null);
    flip.tw({ lean: 0 }, 0.2); tusk.tw({ lean: 0 }, 0.2); const wet = E.prop('remoteH', 1000, 930, { size: 1.25, broke: 1 }); wet.set({ spin: 0 }); wet.keys('y', [[0.35, 420, 'out'], [0.75, GY - 28, 'in']]); wet.tw({ x: 960 }, 0.75, 'lin'); wet.spinBy(2, 0.75, 'lin');
    E.fx('splash', [1000, 925], { s: 1.8 }); E.sfx('splash'); E.sfx('whistleUp', { gain: 0.5 }); flip.take('shock', { mark: false }); tusk.take('shock', { mark: false }); E.cam.wide(0.3);
    E.wait(0.75); wet.squash(0.3, 0.3); E.sfx('clang', { gain: 0.5 }); E.fx('zap', [930, 800], { dx: 40, dy: -120 }); E.sfx('zap', { gain: 0.4 });
    // wet remote fires on its own
    const fire = (kind, target, o = {}) => { wet.hop(1, 26, 0.2); wet.jitter(4, 0.3); E.fx('zap', [930 + (hash(E.t) - 0.5) * 80, 800], { dx: (hash(E.t + 1) - 0.5) * 160, dy: -120 }); E.sfx('zap', { gain: 0.35, pitch: 0.8 + hash(E.t) * 0.6 }); return press(kind, target, { who: tusk, src: wet, lead: 0, ...o }); };
    E.wait(0.5); E.music('sneak'); flip.face('determined'); flip.turn('right'); flip.sneakTo(840, 1.0); E.wait(0.82);
    fire('pause', flip); E.mark('flip-paused');
    const pz3 = still(flip), pf3 = pauseFx(); E.music(null); E.wait(0.6);
    E.cam.to({ x: 1000, y: 560, zoom: 1.35 }, 0.3); tusk.face('oh'); tusk.look(flip); E.wait(0.6); tusk.walkTo(1180, 0.5).w(0.1); tusk.tw({ armR: 100 }, 0.15); tusk.osc('armR', 14, 5, 0.6); E.wait(0.7); // wave
    tusk.tw({ armR: 80, x: 1140 }, 0.1, 'snap'); E.sfx('pat', { pitch: 1.3 }); E.wait(0.2); tusk.tw({ x: 1180, armR: 12 }, 0.2); E.wait(0.3); // poke: nothing
    tusk.face('grin'); tusk.tw({ turn: 0 }, 0.1); tusk.snicker(0.9); E.cam.on(tusk, 1.6, 0.2); E.wait(1.0); tusk.tw({ turn: 0.55 }, 0.1);
    fire('ff', tusk, { anchor: 'face', dur: 1.6 }); E.music('ffwd'); vhs(1.4, 0.4);
    E.cam.wide(0.15); tusk.face('shock', 0.04); for (let k = 0; k < 4; k++) E.at(k * 0.32, () => { tusk.tw({ x: k % 2 ? 1100 : 1700 }, 0.16, 'io'); tusk.turn(k % 2 ? 'left' : 'right'); E.sfx('zip', { pitch: 1.6 }); }); tusk.voice('scream', { pitch: 2.2, dur: 0.7 });
    tusk.spinBy(3, 1.3, 'io'); E.wait(1.4); E.music(null); tusk.tw({ x: 1350 }, 0.12); tusk.face('dizzy'); tusk.fx('stars', { anchor: 'head', dur: 1.3 }); tusk.osc('rot', 6, 1.5, 1.3); E.sfx('tweet'); E.wait(0.9);
    fire('play', flip); pz3.play(); pf3.end(); E.music('chase');
    flip.tw({ rot: 80 }, 0.25, 'in'); flip.face('shock', 0.05); E.at(0.25, () => { E.sfx('thud'); flip.fx('dust', { anchor: 'feet', s: 1.2 }); flip.face('ko'); }); E.wait(0.7); flip.getUp(); flip.face('dizzy'); E.wait(0.5);
    // backwards, then forwards: bonk
    fire('rew', flip, { dur: 1.3 }); rewind(1.1); flip.face('shock', 0.05); tusk.face('shock', 0.05); flip.walkTo(260, 1.0, { keepDir: true }); tusk.turn('left'); tusk.walkTo(1700, 1.0, { keepDir: true }); E.wait(1.1);
    fire('ff', tusk, { anchor: 'face', dur: 1.0 }); rewind(0.5, 'ff'); E.music('ffwd'); flip.walkTo(860, 0.5); tusk.walkTo(1150, 0.5); E.wait(0.5);
    E.music(null); E.sfx('bonk'); E.sfx('clang', { gain: 0.6 }); E.fx('impact', [1010, 520], { s: 1.2 }); flip.bonk({ dur: 1.2 }); tusk.bonk({ dur: 1.2 }); flip.tw({ x: 760 }, 0.3, 'out'); tusk.tw({ x: 1250 }, 0.3, 'out'); E.cam.shake(24, 0.4); E.mark('bonk');
    E.wait(1.2);
    // zoom, zoom, zoom
    fire('zoom', tusk, { anchor: 'face', dur: 2.6 }); E.music('disco');
    const zooms = [[tusk, 3.2], [null, 1], [flip, 3.2], [null, 1], [wet, 2.6], [null, 0.8]];
    zooms.forEach(([who, z], i) => { if (who) E.cam.punch(who, z, { anchor: who === wet ? 'center' : 'face' }); else { E.cam.wide(0.12, 'snap'); E.sfx('whoosh', { gain: 0.5, pitch: 0.8 }); } if (who === tusk) { tusk.face('shock', 0.05); tusk.look(0, 0); } if (who === flip) { flip.face('scared', 0.05); flip.look(0, 0); } E.wait(0.4); });
    // colours flip
    fire('inv', flip, { dur: 2.0 }); E.music(null); E.sfx('zap'); invert(0.35); E.wait(0.5); E.sfx('zap'); invert(0.3); E.wait(0.4); E.sfx('zap', { pitch: 1.3 }); invert(0.9);
    flip.take('scared', { mark: false }); tusk.take('scared', { mark: false }); E.wait(0.4); flip.tw({ armL: 120, armR: 120 }, 0.2); flip.look(0.3, 0.5); tusk.look(0.3, 0.5); E.wait(0.7);
    // channel surfing
    fire('ch', tusk, { anchor: 'face', dur: 0.6 }); E.mark('channels');
    const CH = [['space', 1.0], ['sea', 0.95], ['cave', 0.85], ['dream', 0.8], ['slope', 0.8], ['space', 0.6], ['sea', 0.55], ['dream', 0.5], ['cave', 0.45], ['slope', 0.45]];
    CH.forEach(([pl, d], i) => E.cutaway(pl, pl === 'space' ? { moon: true } : {}, () => {
      const fy = pl === 'space' || pl === 'dream' ? 640 : pl === 'sea' ? 560 : pl === 'cave' ? 820 : GY, ky = fy + (pl === 'space' || pl === 'sea' || pl === 'dream' ? 60 : 0);
      const f = E.add('flip', 720, fy, { face: i % 2 ? 'scared' : 'shock' }), k = E.add('tusk', 1240, ky, { dir: -1, face: i % 2 ? 'oh' : 'shock' }); decal(k, doodle, 3);
      f.arms(i % 2 ? 'up' : 'out', 0); k.arms(i % 2 ? 'out' : 'up', 0); f.look(0, 0); k.look(0, 0);
      if (pl === 'space') { f.set({ rot: -14 }); k.set({ rot: 10 }); f.osc('rot', 10, 0.6, d); k.osc('rot', 8, 0.5, d); f.osc('y', 16, 1, d); E.sfx('magic', { gain: 0.4, pitch: 0.8 }); }
      if (pl === 'sea') { f.osc('y', 14, 1.2, d); k.osc('y', 10, 1, d); E.fx('bubbles', f, { n: 8, anchor: 'mouth' }); E.fx('bubbles', k, { n: 8, anchor: 'mouth' }); E.sfx('bubble'); }
      if (pl === 'cave') { E.sfx('ting', { gain: 0.4 }); f.jitter(4, d); k.jitter(4, d); }
      if (pl === 'dream') { f.osc('y', 18, 0.8, d); k.osc('y', 12, 0.7, d); E.fx('hearts', f, { anchor: 'head' }); E.sfx('harp', { gain: 0.5 }); }
      if (pl === 'slope') { f.set({ lean: -0.25 }); k.set({ lean: -0.2 }); E.scroll(1400, 0.1); E.sfx('whoosh'); E.fx('snow', f, { anchor: 'feet' }); }
      E.cam.cut({ x: 980, y: pl === 'sea' || pl === 'space' || pl === 'dream' ? 470 : 560, zoom: 1.1 });
      fuzz(0.09); E.sfx('zap', { gain: 0.3, pitch: 0.9 + i * 0.07 }); E.sfx('click', { gain: 0.6 }); icon('ch', d, { s: 0.85 });
      E.wait(d);
    }));
    fuzz(0.15); E.sfx('zap', { gain: 0.4 });

    // ======================================================================
    // ENDING: the big red button
    // ======================================================================
    E.mark('ending'); flip.set({ x: 700, rot: 0, lean: 0, armL: 12, armR: 12 }); tusk.set({ x: 1240, rot: 0, lean: 0, armL: 12, armR: 12 }); tusk.turn('left'); flip.turn('right');
    flip.face('dizzy', 0); tusk.face('dizzy', 0); flip.osc('rot', 8, 1.3, 1.3); tusk.osc('rot', 5, 1.1, 1.3); E.sfx('wobble'); E.cam.cut({ x: 960, y: 600, zoom: 1.2 });
    E.wait(1.4); flip.face('angry', 0.2); tusk.face('angry', 0.2); flip.look(1, 0.6); tusk.look(-1, 0.6); E.wait(0.5);
    E.music('chase'); flip.jumpTo(760, GY, 160, 0.4); tusk.jumpTo(1250, GY, 160, 0.4); E.wait(0.5);
    wet.set({ spin: 0 }); wet.tw({ x: 862, y: 700 }, 0.15); wet.layer(300); flip.tw({ armR: 92 }, 0.1); tusk.tw({ armR: 66 }, 0.1); E.sfx('pop'); E.wait(0.15);
    E.music(null); wet.osc('x', 20, 2.2, 1.6); flip.osc('lean', 0.12, 2.2, 1.6); tusk.osc('lean', 0.08, 2.2, 1.6, { ph: 3.14 }); flip.face('determined'); tusk.face('determined'); flip.voice('grumble', { dur: 1.2 }); tusk.voice('grumble', { dur: 1.2 }); E.sfx('stretch'); E.cam.to({ x: 980, y: 600, zoom: 1.5 }, 1.5); E.wait(1.6);
    // the remote keeps firing during the tug of war: slow...
    fire('slow', flip, { dur: 2.0, anchor: 'face' }); E.music('slowmo', { vol: 0.6 }); flip.voice('grumble', { pitch: 0.5, dur: 1 }); tusk.voice('grumble', { pitch: 0.45, dur: 1 });
    flip.face('angry', 1.0, 'io', { mo: 0.8 }); tusk.face('rage', 1.2, 'io', { mo: 0.8 }); wet.osc('x', 10, 0.5, 1.8); flip.osc('lean', 0.1, 0.5, 1.8); tusk.osc('lean', 0.07, 0.5, 1.8, { ph: 3.14 }); E.cam.to({ x: 960, y: 620, zoom: 1.8 }, 1.8); E.wait(1.9);
    // ...then fast
    fire('ff', tusk, { anchor: 'face', dur: 1.4 }); E.music('ffwd'); vhs(1.2, 0.4); E.cam.to({ x: 980, y: 600, zoom: 1.3 }, 0.15); wet.osc('x', 24, 7, 1.2); flip.osc('lean', 0.14, 7, 1.2); tusk.osc('lean', 0.1, 7, 1.2, { ph: 3.14 }); flip.voice('grumble', { pitch: 2, dur: 0.6 }); tusk.voice('grumble', { pitch: 2.1, dur: 0.6 }); flip.face('determined', 0.05); tusk.face('determined', 0.05);
    E.wait(1.3); E.music(null); flip.face('sleepy', 0.2); tusk.face('sleepy', 0.2); flip.fx('sweat', { anchor: 'head' }); tusk.fx('sweat', { anchor: 'head' }); flip.voice('sigh'); E.wait(0.7);
    // the red button
    E.cutaway('rays', { color: '#f0483e' }, () => { const g = E.prop('remote', 960, 1300, { size: 4.6 }); g.osc('y', 8, 0.8, 1.6); E.fx('glow', [960, 520], { col: '#ff8a8a', r: 260, dur: 1.6 }); E.sfx('sting', { gain: 0.5 }); E.cam.cut({ zoom: 1 }); E.cam.to({ zoom: 1.25, y: 480 }, 1.6, 'out'); E.wait(1.6); });
    flip.look(1, 0); tusk.look(-1, 0); flip.face('oh'); tusk.face('oh'); E.cam.to({ x: 960, y: 560, zoom: 1.35 }, 0.3); E.wait(0.7);
    flip.nod(); tusk.nod(); flip.face('smile'); tusk.face('smile'); E.wait(0.8);
    E.cam.to({ x: 950, y: 640, zoom: 2.0 }, 0.3); flip.face('determined'); tusk.face('determined'); flip.tw({ armR: 165 }, 0.25, 'antic'); flip.squash(-0.12, 0.3); E.wait(0.4);
    flip.tw({ armR: 96 }, 0.07, 'snap'); wet.squash(0.35, 0.3); E.fx('impact', [1000, 690], { s: 0.6 }); E.wait(0.07);
    E.sfx('click', { gain: 1 }); E.sfx('beep', { pitch: 0.7 }); icon('power', 0.5); E.mark('off');
    E.overlay((c, t, tau) => { // the old TV switches off
      const cv = grab(c), W2 = cv.width, H2 = cv.height, k = W2 / 1920;
      c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#0b0d1a'; c.fillRect(0, 0, W2, H2);
      if (tau < 0.3) { const p = EASE.in(tau / 0.3), h = Math.max(3 * k, H2 * (1 - p)); c.drawImage(cv, 0, 0, W2, H2, 0, H2 / 2 - h / 2, W2, h); c.globalAlpha = p * 0.9; c.fillStyle = '#ffffff'; c.fillRect(0, H2 / 2 - h / 2, W2, h); c.globalAlpha = 1; }
      else if (tau < 0.52) { const p = EASE.in((tau - 0.3) / 0.22), w = W2 * (1 - p) + 10 * k; K.glow(c, W2 / 2, H2 / 2, 120 * k, '#dfe8ff', 0.6); c.fillStyle = '#ffffff'; c.fillRect(W2 / 2 - w / 2, H2 / 2 - 3 * k, w, 6 * k); }
      else if (tau < 0.95) { const p = (tau - 0.52) / 0.43, r = (14 * (1 - p) + 1) * k; K.glow(c, W2 / 2, H2 / 2, 90 * k * (1 - p), '#dfe8ff', 0.8 * (1 - p)); c.globalAlpha = 1 - p * p; K.ell(c, W2 / 2, H2 / 2, r, r, '#ffffff'); c.globalAlpha = 1; }
      // the button gag: eyes in the dark
      const eyes = (x, y, r, lx, open) => { for (const s of [-1, 1]) { K.ell(c, (x + s * r * 1.25) * k, y * k, r * k, r * k * open, '#ffffff'); if (open > 0.3) K.ell(c, (x + s * r * 1.25 + lx * r * 0.4) * k, (y + r * 0.1) * k, r * 0.45 * k, r * 0.45 * k * open, '#10131f'); } };
      const blinkA = (a) => { const d = tau - a; return d > 0 && d < 0.16 ? Math.abs(Math.cos((d / 0.16) * Math.PI)) : 1; };
      if (tau > 1.5) { const o1 = tau < 1.6 ? (tau - 1.5) / 0.1 : blinkA(2.3) * (tau > 3.05 ? 1.35 : 1), o2 = tau < 1.8 ? clamp((tau - 1.7) / 0.1) : blinkA(2.6) * (tau > 3.05 ? 1.35 : 1), lk = tau > 2.0 && tau < 2.9 ? 1 : 0, hop = tau > 3.05 && tau < 3.25 ? -Math.sin(((tau - 3.05) / 0.2) * Math.PI) * 30 : 0;
        eyes(820, 530 + hop, 24, lk, o1); if (tau > 1.7) eyes(1100, 480 + hop, 34, -lk, o2); }
      if (tau > 3.0 && Math.floor((tau - 3.0) * 4) % 2 === 0) { K.glow(c, 960 * k, 700 * k, 40 * k, '#ff5a5a', 0.9); K.ell(c, 960 * k, 700 * k, 7 * k, 7 * k, '#ff5a5a'); }
      c.restore();
    });
    E.sfx('slideDown', { gain: 0.8 }); E.sfx('pfft', { dt: 0.3, gain: 0.5 }); E.wait(1.5);
    E.sfx('blink', { dt: 0.05 }); E.sfx('blink', { dt: 0.25, pitch: 0.7 }); E.wait(0.8); E.sfx('blink', { dt: 0.0 }); E.sfx('blink', { dt: 0.3, pitch: 0.7 }); E.wait(0.7);
    E.sfx('beep', { gain: 0.5, pitch: 1.3 }); E.sfx('squeak', { dt: 0.05, pitch: 1.6 }); E.sfx('voice:flip:hic', { dt: 0.05 }); E.wait(0.9);
    E.end([960, 520], { r: 240, hold: 0.4 });
  },
};
