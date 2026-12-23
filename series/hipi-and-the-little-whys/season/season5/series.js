// Season 5 toolkit: speech with aligned lips, framing helpers that respect the caption area, title and end cards.
const fs = require('fs'), path = require('path');
exports.setup = (E, T) => {
  require('./cast')(E, T); require('./world')(E, T); require('./world2')(E, T); require('./score')(E, T);
  const { K, clamp, EASE, hash, TAU } = T, wait = d => E.wait(d);
  E.speech = []; E.crew = []; E.meta.duck = 0; // build.js does the ducking, from the voice stem

  // Each phoneme becomes [opening, width, rounding, teeth, tongue].
  const V = {}; const set = (keys, v) => { for (const k of keys) V[k] = v; };
  set('æɑaʌIW', [.92, 1, 0, .1, .05]); set('ɛeA', [.62, 1.12, 0, .35, .1]); set('iɪj', [.36, 1.22, 0, .65, .1]); set('əɜɚᵊɐ', [.42, .86, .1, .2, .1]); set('ɔoOY', [.72, .62, .75, 0, 0]); set('uʊw', [.4, .42, 1, 0, 0]);
  set('ɹ', [.32, .6, .6, .1, 0]); set('mbp', [0, .9, 0, 0, 0]); set('fv', [.13, .92, 0, 1, 0]); set('szdtnɾT', [.2, .98, 0, .9, .15]); set('ʃʒʧʤ', [.27, .6, .55, .9, 0]); set('lθð', [.36, .95, 0, .4, 1]); set('kɡhŋ', [.34, .9, 0, .15, 0]);
  let vdir = '';
  // not recorded yet: a length guessed from the script, so staging can start before the voices are ready
  const guess = id => { const g = path.join(vdir, '../script.json'), l = fs.existsSync(g) && JSON.parse(fs.readFileSync(g)).lines.find(q => q[0] === id), text = l ? l[2] : '[' + id + ']', syl = (text.toLowerCase().match(/[aeiouy]+/g) || []).length; return { dur: .35 + syl * .25 + .18 * (text.match(/[.,!?]\s/g) || []).length, text, phones: [], rms: [], missing: true }; };
  const cue = id => { const f = path.join(vdir, id + '.json'); return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f)) : guess(id); };
  /** Speak a recorded line. The clock does not move; use talk() to wait for it. */
  function say(who, id, o = {}) {
    const q = cue(id), t0 = E.t, f = path.join(vdir, id + '.wav'), peak = Math.max(.02, ...q.rms.slice().sort((a, b) => a - b).slice(0, Math.ceil(q.rms.length * .92)));
    E.speech.push({ id, t: t0, dur: q.dur, file: q.missing ? null : f, text: q.text, gain: o.gain || (E.louder && E.louder[id]) || 1, who, sc: E.sc, off: !!o.off, x: o.x });
    if (who && !o.off) {
      const level = t => clamp((q.rms[Math.round(t * 100)] || 0) / peak, 0, 1.2), names = ['vo', 'vw', 'vr', 'vt', 'vl'];
      who.T('talk').add(t0 - .04, t0 + .05, 0, 1, 'out2'); who.T('talk').add(t0 + q.dur - .1, t0 + q.dur + .1, 1, 0, 'out2');
      let prev = [0, .9, 0, 0, 0], beat = -1, side = 1;
      const go = (a, b, v) => { names.forEach((n, i) => who.T(n).add(t0 + a, t0 + Math.max(a + .02, b), prev[i], v[i], 'out2')); prev = v; };
      q.phones.forEach(([p, end], i) => {
        const a = i ? q.phones[i - 1][1] : 0, d = end - a; if (/[ˈˌ]/.test(p)) { if (p === 'ˈ' && end - beat > .42) { beat = end; const u = t0 + end, k = who.T('nod'); k.add(u - .06, u + .08, 0, side, 'out2'); k.add(u + .1, u + .36, side, 0, 'io'); side = side > 0 ? -.7 : 1; } return; }
        let v = V[p]; if (!v) { if (d > .09 && level((a + end) / 2) < .2) go(a, a + .07, [0, .92, 0, 0, 0]); return; }
        if (d < .012) return; const shut = 'mbp'.includes(p), lv = Math.max(level(a + d * .4), level(a + d * .7)); v = v.slice(); if (!shut) v[0] = Math.min(1.12, v[0] * (.72 + .72 * lv));
        go(Math.max(0, a - .035), a + Math.min(.075, d * .6), v); // lips lead the sound a little
      });
      go(q.dur - .05, q.dur + .06, [0, .95, 0, 0, 0]);
    }
    return q.dur;
  }
  const talk = (who, id, gap = .28, o) => { const d = say(who, id, o); wait(d + gap); return d; };

  // Framing. The face sits a little above the middle, so the bottom 150 px stay free for captions.
  // Close-ups are true singles: anyone else who would poke into the frame steps out until the next wider shot.
  let away = []; const seen = () => { for (const e of away) e.set({ alpha: 1 }); away = []; };
  const single = a => { const who = E.crew.filter(x => x !== a && x.sc === a.sc); away = E.sc.ents.filter(e => who.includes(e) || (e.st.att.at(E.t) && who.includes(e.st.att.at(E.t).to))); for (const e of away) e.set({ alpha: 0 }); };
  const shot = (x, y, zoom = 1, rot = 0) => { seen(); return E.cam.unfollow().cut({ x, y, zoom, rot }); };
  const dolly = (x, y, zoom, d, rot = 0, ease = 'io') => E.cam.to({ x, y, zoom, rot }, d, ease);
  function focus(list, zoom, o = {}) { const p = [].concat(list).map(a => a.anchor('face')), x = p.reduce((s, q) => s + q[0], 0) / p.length + (o.dx || 0), y = p.reduce((s, q) => s + q[1], 0) / p.length + (o.dy === undefined ? 62 : o.dy) / zoom; return { x, y, zoom, rot: o.rot || 0 }; }
  const cut = (list, zoom, o = {}) => { const f = focus(list, zoom, o); shot(f.x, f.y, zoom, f.rot); if (!Array.isArray(list) && !o.both) single(list); if (o.push) dolly(f.x, f.y, zoom * (1 + o.push), o.d || 3, f.rot, 'lin'); };
  const push = (list, zoom, d, o = {}) => { const f = focus(list, zoom, o); dolly(f.x, f.y, zoom, d, f.rot, o.ease || 'io'); };

  // Put a hand on a point of the stage. The arm bends to reach it.
  function reach(a, h, x, y, d = .25, e = 'back') { const s = a.v('size'), lx = (x - a.v('x')) * a.dir / s, ly = (y - a.v('y')) / s; if (a.v('ik' + h) < .05) a.set({ ['ix' + h]: lx, ['iy' + h]: ly }); return a.tw({ ['ik' + h]: 1, ['ix' + h]: lx, ['iy' + h]: ly }, d, e); }
  const release = (a, h, d = .25) => a.tw({ ['ik' + h]: 0 }, d, 'out');
  const add = rig => (x, face = 'smile', dir = 1, o = {}) => { const a = E.add(rig, x, o.y, { face, dir, size: o.size }); a.set({ turn: o.turn === undefined ? .45 : o.turn }); if (o.back) a.set({ back: 1, turn: 0 }); E.crew.push(a); return a; };
  const nod = a => a.keys('tilt', [[.12, 7, 'out'], [.3, -2, 'io'], [.45, 0, 'io']]);
  const blinkAt = (a, t = 0) => E.at(t, () => a.tw({ eo: 0 }, .06, 'in')) && E.at(t + .09, () => a.tw({ eo: 1 }, .08, 'out'));
  // Paper stars drifting down on their own paths.
  function flutter(n, x, y, w, h, d) { const t0 = E.t; E.custom((c, t) => { for (let i = 0; i < n; i++) { const q = clamp((t - t0 - hash(i) * d * .4) / (d * .6)); if (q <= 0) continue; c.save(); c.translate(x + (hash(i + 2) - .5) * w + Math.sin(q * 9 + i) * 40 * (1 - q), y + h * q * (.94 + .06 * hash(i + 5))); c.scale(Math.max(.2, Math.abs(Math.cos(q * 8 + i * (q < 1 ? 1 : 0)))), q < 1 ? 1 : .4); T.paperStar(c, 0, 0, 24, T.STARCOL[i % 6], q * 4 + i); c.restore(); } }, { z: 1500 }); }
  function burst(n, x, y, d = 1.1) { const t0 = E.t; E.custom((c, t) => { const q = t - t0; for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (hash(i) - .5) * 2.6, v = 700 + 900 * hash(i + 3), px = x + Math.cos(a) * v * q, py = y + Math.sin(a) * v * q + 1100 * q * q; if (py > y + 200) continue; c.save(); c.translate(px, py); T.paperStar(c, 0, 0, 22 + 16 * hash(i + 8), T.STARCOL[i % 6], q * 7 + i); c.restore(); } }, { z: 2600, dur: d }); }

  function badge(c, s, x, y, size, col, r = 0) { K.text(c, s, x + 3, y + size * .09, size, '#7a2f55', '#7a2f55', size * .3, r); K.text(c, s, x, y, size, col, '#7a2f55', size * .24, r); K.text(c, s, x, y, size, col, '#fffaf0', size * .06, r); }
  const card = end => ({ abstract: true, draw(c, t, o) {
    c.fillStyle = K.vgrad(c, 0, 1080, end ? ['#ffb48c', '#ff8f8a'] : ['#7fd6d8', '#3fa9b5']); c.fillRect(0, 0, 1920, 1080); c.save(); c.translate(960, 640); c.rotate(t * .05); for (let i = 0; i < 14; i++) { c.rotate(TAU / 14); K.poly(c, [[0, 0], [-150, -1500], [150, -1500]], 'rgba(255,255,255,.10)'); } c.restore();
    for (let i = 0; i < 16; i++) { const y = (hash(i) * 1200 + t * (40 + 40 * hash(i + 2))) % 1240 - 60; T.paperStar(c, hash(i + 5) * 1920, 1100 - y, 18 + hash(i) * 20, T.STARCOL[i % 6], t * (hash(i) - .5) * 2 + i); }
    const pop = (at, x, y, fn) => { const p = EASE.back(clamp((t - at) / .42)); if (p <= 0) return; c.save(); c.translate(x, y); c.scale(p, p); fn(); c.restore(); };
    const who = (r, x, y, s, at, f, v) => pop(at, x, y, () => { c.scale(s * (x > 960 ? -1 : 1), s); const P = { t, seed: x / 999, F: { ...K.faceOf(f) }, blink: Math.max(0, 1 - Math.abs(t - 2.1 - at) * 12), armL: v.L || 20, armR: (v.R || 20) + 14 * Math.sin(t * 9), walk: 0, gait: 0, turn: .3, vx: 0, vy: 0, val: k => k === 'ear' ? .8 : k === 'openR' ? 1 : (v.live ? v.live(k) : 0) }; T.RIG[r](P).draw(c); });
    who('buddy', 1610, 1010, 1.22, .12, 'joy', { R: 140 }); who('mimi', end ? 1250 : 965, 1050, end ? 1.1 : 1, .3, 'happy', { R: 30 });
    who('hipi', 310, 1010, 1.3, 0, 'happy', { R: end ? 60 : 140, live: k => (E.endTalk && end ? E.endTalk.v(k, E.endT + t) : 0) });
    if (end) { pop(.3, 1010, 215, () => badge(c, 'YOUR TURN!', 0, 0, 170, '#ffe066', -.03)); pop(.7, 1010, 400, () => { K.rr(c, -560, -58, 1120, 116, 58, '#fffaf0', '#7a2f55', 9); K.text(c, o.ask || 'WHAT IS YOUR WHY?', 0, 4, 62, '#d9506a'); }); }
    else { pop(.1, 960, 205, () => badge(c, 'HIPI', 0, 0, 260, '#ffe066', -.035)); pop(.35, 960, 385, () => badge(c, 'AND THE LITTLE WHYS', 0, 0, 92, '#ffffff', .012)); pop(.8, 960, 545, () => { c.font = '70px ' + K.FONT; const w = c.measureText(o.title).width; K.rr(c, -w / 2 - 50, -58, w + 100, 116, 58, '#7a2f55', '#fffaf0', 7); K.text(c, o.title, 0, 4, 70, '#fff4dc'); }); }
  } });
  E.defPlace('title', card(false)); E.defPlace('endcard', card(true));
  const out = { say, talk, cue, shot, dolly, cut, push, reach, release, nod, blinkAt, flutter, burst, wait, voices: d => { vdir = d; }, hipi: add('hipi'), buddy: add('buddy'), mimi: add('mimi') };
  out.nana = add('nana'); Object.assign(T, out); require('./director')(E, T);
  return T;
};
