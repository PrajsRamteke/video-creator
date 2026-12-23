// Stages dialogue. Episodes name a beat from script.txt; this gives each line its performance, camera angle and listener
// reactions, and hands control back for anything physical:
//   beat('open', { 3: () => {...}, 5: { cam: 'group', pre, do, after, gap, react } }, { slow: true })
module.exports = (E, T) => {
  const fs = require('fs'), path = require('path'), { K, clamp } = T, { say, cut, push, shot, dolly, cue, wait } = T, at = (d, f) => E.at(d, f);
  const NAME = { h: 'hipi', b: 'buddy', m: 'mimi', n: 'nana' };
  const ARMS = { down: [12, 12], open: [12, 92], both: [66, 66], point: [12, 100], cheer: [132, 132], shrug: 'shrug', hips: 'hips', think: 'think', hug: [-30, -30], heart: [-42, -42], up: [128, 128], wave: [12, 138] };
  const REACT = { joy: 'happy', laugh: 'laugh', star: 'oh', shock: 'shock', scared: 'scared', sad: 'sad', angry: 'gulp', determined: 'smile', deadpan: 'grin', sus: 'oh', oh: 'oh', think: 'think', plead: 'sad', gulp: 'sus', ouch: 'oh', smug: 'deadpan', yum: 'smile' };
  let C = {}, beats = {}, n = 0, prev = null, last = '', hold = 0; // hold: nobody speaks while the picture is still fading in
  const live = () => Object.values(C).filter(a => a && a.sc === E.sc && a.st.vis.at(E.t));
  const base = T.voices; T.voices = d => { base(d); const f = path.join(d, '../script.json'); if (fs.existsSync(f)) beats = Object.fromEntries(JSON.parse(fs.readFileSync(f)).beats || []); };
  T.stage = o => { C = { ...C, ...o }; return C; }; T.only = o => { C = o; return C; };
  // ---------- camera ----------
  function group(list = live(), o = {}) { const xs = list.map(a => a.v('x')), y = Math.max(...list.map(a => a.v('y'))), a = Math.min(...xs) - 170, b = Math.max(...xs) + 170, z = o.zoom || clamp(1920 / (b - a + 330), .95, 1.42), cx = (a + b) / 2 + (o.dx || 0), cy = y + 18 - .345 * 1080 / z; shot(cx, cy, z, o.rot || 0); if (o.push !== 0) dolly(cx, cy, z * (1 + (o.push || .05)), o.d || 4, o.rot || 0, 'lin'); return [cx, cy, z]; }
  const zoomOf = a => (a.rig === 'mimi' || a.rig === 'nana' ? 2.12 : 1.86) / Math.max(.7, a.v('size'));
  function ots(sp, li) { const s = Math.sign(sp.v('x') - li.v('x')) || 1, x = sp.v('x'), y = sp.v('y'); const mz = sp.rig === 'mimi' || sp.rig === 'nana' ? 1.5 : 1.36; shot(x - s * 130, y - (mz > 1.4 ? 215 : 262), mz, s * -1); const g = E.add(li.rig, x - s * (mz > 1.4 ? 480 : 530), y + (li.rig === 'mimi' ? 420 : 470), { dir: s, size: li.rig === 'mimi' ? 1.85 : 1.7 }); g.set({ back: 1, turn: 0, tilt: s * 4, bare: li.v('bare') || 0 }); g.layer(1500).shadow(false); E.crew.push(g); const hid = live().filter(a => a !== sp); for (const a of hid) a.set({ alpha: 0 }); g.nodder = 1; return () => { g.hide(); for (const a of hid) a.set({ alpha: 1 }); }; }
  function camera(mode, a, o) {
    const others = live().filter(x => x !== a), near = others.sort((p, q) => Math.abs(p.v('x') - a.v('x')) - Math.abs(q.v('x') - a.v('x')))[0], tw = (n % 2 ? 1 : -1);
    if (Array.isArray(mode)) { shot(...mode); if (o.drift !== 0) dolly(mode[0], mode[1], mode[2] * 1.05, 4, mode[3] || 0, 'lin'); return; }
    if (mode === 'group') { group(undefined, { rot: 0 }); return; } if (mode === 'two' && near) { group([a, near], { zoom: Math.min(1.5, 1920 / (Math.abs(a.v('x') - near.v('x')) + 560)) }); return; }
    if (mode === 'ots' && near) return ots(a, near);
    if (mode === 'close') { cut(a, zoomOf(a) * 1.18, { push: .08, d: 4, dy: 70 }); return; } if (mode === 'low') { cut(a, zoomOf(a) * .92, { rot: 3 * tw, dy: 20, push: .1, d: 3 }); return; }
    cut(a, zoomOf(a) * (n % 3 ? 1 : .9), { dx: a.dir * (n % 2 ? 34 : 10), push: n % 3 === 0 ? .09 : .04, d: 3.4, rot: n % 5 === 4 ? tw * 1.6 : 0 });
  }
  T.group = group; T.cam = (m, a, o = {}) => camera(m, a, o);
  const WIDE = new Set(['group', 'two']);
  // ---------- performance ----------
  function perform(a, face, arms, d, o) {
    a.face(face); if (arms) { a.set({ openR: arms === 'open' || arms === 'both' || arms === 'wave' ? 1 : 0, openL: arms === 'both' ? 1 : 0, ptR: arms === 'point' ? 1 : 0 }); a.arms(ARMS[arms] || arms); }
    const up = { joy: 1, star: 1, shock: 1, laugh: .8, scared: .9, happy: .5, oh: .4 }[face]; if (a.rig === 'buddy') a.tw({ ear: up || 0 }, .16).set({ wag: up === 1 || face === 'happy' ? 1 : 0 }); else a.tw({ perk: up || 0 }, .16);
    if (!o.still) { if (face === 'joy' || face === 'star') a.hop(1, 26, .3); else if (face === 'laugh') a.bounce(9, 6, Math.min(1.4, d)); else if (face === 'shock' || face === 'scared') a.squash(-.14, .35); else if (face === 'sad') a.tw({ tilt: 5 }, .5); else if (face === 'determined') a.squash(.07, .3); else if (face === 'sus' || face === 'think') a.tw({ tilt: a.seed * 10 % 2 > 1 ? 6 : -6 }, .3); }
    if (face !== 'sad' && face !== 'sus' && face !== 'think') a.tw({ tilt: 0 }, .25);
    if (d > 2.3 && !o.slow && Array.isArray(ARMS[arms]) && !['hug', 'heart', 'down', 'cheer', 'up'].includes(arms)) at(d * .52, () => { a.set({ ptR: 0, openR: 1, openL: 1 }); a.arms(arms === 'both' ? [30, 96] : [58, 70]); });
  }
  function react(a, sp, face, d, i, o) { a.turn(Math.sign(sp.v('x') - a.v('x')) || a.dir).look(sp); const f = (o.faces || {})[Object.keys(NAME).find(k => NAME[k] === a.rig)] || REACT[face] || 'smile'; at(Math.min(d * .4, .55) + i * .16, () => { a.face(f); if (a.rig === 'buddy') a.tw({ ear: f === 'shock' || f === 'happy' ? .8 : f === 'sad' ? 0 : .3 }, .16); if (f === 'shock' || f === 'scared') a.squash(-.12, .3); if (!o.slow && f === 'smile' && (n + i) % 3 === 0) T.nod(a); }); }
  T.beat = (name, H = {}, o = {}) => {
    const rows = beats[name]; if (!rows) throw new Error('no beat ' + name); const cyc = o.cams || (o.slow ? ['group', 'close', 'two', 'close', 'single'] : ['group', 'single', 'two', 'single', 'ots', 'single', 'low']); let k = 0, room = E.sc, view = null; prev = null;
    const go = v => { if (v === view) return; if (v && v.sc) { E.sc = v.sc; E.cuts.push({ t: E.t, sc: v.sc, tr: 'cut', dur: .4 }); } else if (v) { const { place, sc, ...q } = v; v.sc = E.scene(place, q) && E.sc; } else T.back(room); view = v; };
    rows.forEach(([id, face, arms], i) => { if (i < (o.from || 0) || i >= (o.to || 99)) return;
      let h = H[i] || {}; if (typeof h === 'function') h = { do: h }; const a = C[NAME[id[0]]]; if (!a) throw new Error(name + ' ' + i + ': no ' + id); go(h.view || null); if (h.pre) h.pre(a); E.sc = room; const d = cue(id).dur, ls = live().filter(x => x !== a), opt = { ...o, ...h }; let undo;
      const near = ls.slice().sort((p, q) => Math.abs(p.v('x') - a.v('x')) - Math.abs(q.v('x') - a.v('x')))[0], who = prev && ls.includes(prev) ? prev : near;
      if (opt.facing !== false && who) { a.turn(Math.sign(who.v('x') - a.v('x')) || a.dir); if (!h.look) a.look(who); } if (h.look) a.look(...h.look);
      if (opt.react !== false) ls.forEach((x, j) => react(x, a, face, d, j, opt));
      let mode = h.cam; if (mode === undefined) { if (d < 1 && prev && WIDE.has(last)) mode = 'hold'; else { mode = cyc[k++ % cyc.length]; if (mode === last && !WIDE.has(mode) && prev === a) mode = 'group'; if (!ls.length && (WIDE.has(mode) || mode === 'ots')) mode = i % 2 ? 'low' : 'single'; if (mode === 'ots' && (d < 1.4 || ls.length > 2)) mode = 'single'; } }
      if (view) { mode = 'hold'; last = 'view'; }
      if (mode !== 'hold') { undo = camera(mode, a, opt); last = typeof mode === 'string' ? mode : 'custom'; n++; }
      if (hold) { wait(hold); hold = 0; } perform(a, face, arms, d, opt); if (view) E.sc = view.sc; if (h.do) h.do(a, d);
      if (d > 3.7 && mode === 'single' && !opt.slow && ls.length && h.cam === undefined) at(d * .56, () => { cut(near, zoomOf(near) * .95, { push: .05 }); last = 'listener'; });
      if (o.slow !== true && face === 'star') E.sfx('sparkle', { gain: .22 }); else if (face === 'shock') E.sfx('take', { gain: .2 });
      say(a, id); wait(d); if (undo) undo(); const nx = rows[i + 1]; if (!nx || nx[0][0] !== id[0]) at(.06, () => { if (Array.isArray(ARMS[arms]) && !['hug', 'heart'].includes(arms) && !h.keep) { a.arms('down', .3, 'io').set({ ptR: 0 }); } });
      wait(h.gap === undefined ? (o.gap === undefined ? (o.slow ? .5 : .24) : o.gap) : h.gap); if (h.after) h.after(a, d); prev = a;
    });
    go(null);
  };
  /** "I see a why!" gets the same little burst each time. Use as a hook. */
  T.why = { cam: 'low', do: a => { at(0, () => E.sfx('magic', { gain: .4 })); E.fx('sparkle', a, { anchor: 'top', n: 10, r: 170 }); E.fx('emote', a, { anchor: 'top', sym: 'idea', dur: 1.3, s: .8 }); }, gap: .5 };
  T.title = () => { E.scene('title', { title: E.meta.title, tr: 'iris', trDur: .4 }); E.music('theme'); E.mark('Title'); at(.1, () => E.sfx('pop', { gain: .4 })); wait(4.1); };
  T.back = (sc, tr = 'cut') => { E.sc = sc; E.cuts.push({ t: E.t, sc, tr, dur: tr === 'cut' ? 0 : .5 }); last = ''; hold = tr === 'fade' ? .45 : 0; };
  T.finish = (a, ask) => { const p = a.anchor('face'), sc = E.sc, c = sc.cam; void c; E.music(null, { fade: .4 }); sc.iris = { t0: E.t, close: .5, hold: .7, shut: .2, x: p[0], y: p[1], r: 215 }; E.sfx('slideDown', { gain: .35 }); wait(1.25); E.sfx('pop', { gain: .5 }); wait(.2); E.scene('endcard', { ask }); E.mark('Your turn'); E.music('theme'); E.endT = E.t; E.endTalk = T.hipi(-3000, 'happy', 1, { extra: 1 }); wait(.9); const id = beats.card[0][0]; say(E.endTalk, id); wait(cue(id).dur + 3.6); E.music(null, { fade: .8 }); wait(.9); E.total = E.t; };
  /** the friends' grandmother on the picture phone: a live character clipped to the screen of a 'phone' prop */
  T.onScreen = (phone, a) => E.custom((c, t, S) => { const s = S.state(phone), q = S.state(a); if (!s.vis || s.val('on') < .5 || !q.vis) return; c.save(); c.translate(s.x, s.y); c.scale(s.size, s.size); c.beginPath(); c.roundRect(-160, -382, 320, 238, 14); c.clip(); c.translate(-14, -20); c.scale(.82, .82); T.RIG[a.rig](q.P).draw(c); c.restore(); }, { z: phone.v ? 900 : 0 });
};
