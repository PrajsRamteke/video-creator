// The stage: an episode script calls these methods to lay down keyframes, effects and sounds on a timeline.
// Nothing is drawn here. Time only moves with E.wait(); every move starts at the current time and returns
// the entity, so `flip.runTo(900).w()` means "start running now and wait until he arrives".
const { W, H, GY, TAU, clamp, lerp, rad, hash, noise1, Track, Step, Mat } = require('./core');
const { FACE0, faceOf } = require('./kit');
const { RIG } = require('./rigs');
const { PROP } = require('./props');
const { PLACE } = require('./places');

const NUM0 = { x: 0, y: GY, rot: 0, spin: 0, sx: 1, sy: 1, size: 1, alpha: 1, lean: 0, armL: 12, armR: 12, walk: 0, gait: 0, turn: 0.55, red: 0, frost: 0, soot: 0, ice: 0, ...FACE0 };
const FKEYS = Object.keys(FACE0);
const CH = { // per-character feel
  flip: { walk: 300, run: 1050, step: 92, h: 270, w: 200, voice: 'flip' },
  tusk: { walk: 215, run: 720, step: 150, h: 470, w: 420, heavy: true, voice: 'tusk' },
  dot: { walk: 260, run: 760, step: 120, h: 200, w: 300, voice: 'dot' },
  fish: { walk: 300, run: 900, step: 100, h: 100, w: 190, voice: 'dot', noStep: true },
  gull: { walk: 400, run: 1000, step: 120, h: 130, w: 200, voice: 'gull', noStep: true },
};
const ARMS = { down: [12, 12], up: [168, 168], out: [90, 90], cheer: [150, 150], shrug: [65, 65], hips: [38, 38], cover: [-55, -55], point: [12, 92], back: [92, 12], hold: [12, 70], carry: [150, 150], think: [12, -48], beg: [-35, -35], tiptoe: [72, 72], reach: [40, 120], hug: [100, 100] };
const PIZZ = [60, 62, 64, 65, 67, 69, 71, 72, 74, 76];

// ---------------- evaluation (shared with the renderer) ----------------
function impulses(e, t) {
  const o = { dx: 0, dy: 0, sqx: 1, sqy: 1, rot: 0, add: null };
  for (const m of e.imp) {
    if (t < m.t0 || t > m.t0 + m.dur) continue;
    const tau = t - m.t0, p = tau / m.dur, env = Math.min(1, p * 8, (1 - p) * 5);
    if (m.k === 'hop') o.dy -= m.amp * 4 * p * (1 - p);
    else if (m.k === 'sq') { const s = m.amp * Math.exp(-4.5 * p) * Math.cos(TAU * m.f * p) * Math.min(1, (1 - p) * 4); o.sqy *= 1 - s; o.sqx *= 1 + s * 0.75; }
    else if (m.k === 'shake') o.dx += m.amp * Math.sin(TAU * m.f * tau) * (m.grow ? p : 1 - p);
    else if (m.k === 'jit') { o.dx += m.amp * noise1(tau * m.f + e.seed * 9) * env; o.dy += m.amp * 0.6 * noise1(tau * m.f + 50 + e.seed * 9) * env; }
    else if (m.k === 'bounce') o.dy -= m.amp * Math.abs(Math.sin(Math.PI * m.f * tau)) * env;
    else if (m.k === 'osc') { (o.add || (o.add = {}))[m.p] = ((o.add && o.add[m.p]) || 0) + m.amp * Math.sin(TAU * m.f * tau + (m.ph || 0)) * (m.decay ? 1 - p : env); }
  }
  return o;
}
const jumped = (tr, t) => { if (!tr) return false; for (const k of tr.k) if (k.t0 === k.t1 && k.t0 > t - 1 / 60 && k.t0 <= t) return true; return false; };
function rawPos(sc, e, t, memo) {
  const a = e.st.att.at(t);
  if (a) { const ps = entState(sc, a.to, t, memo), an = ps.anch[a.anchor] || ps.anch.center; return ps.M.pt(an[0] + a.dx, an[1] + a.dy); }
  const x = e.v('x', t), y = e.v('y', t); return [x, y + (sc.slope || 0) * (x - 960)];
}
// full state of an entity at time t: matrix, pose, anchors
function entState(sc, e, t, memo) {
  if (memo && memo.has(e)) return memo.get(e);
  const I = impulses(e, t), val = (p) => e.v(p, t) + ((I.add && I.add[p]) || 0), a = e.st.att.at(t);
  let [x, y] = rawPos(sc, e, t, memo), flip = e.st.flip.at(t), size = val('size'), rot = rad(val('rot')), vx = 0, vy = 0, par = null;
  if (a) { par = entState(sc, a.to, t, memo); if (a.flip !== false) flip *= par.flip; if (a.scale !== false) size *= par.size; if (a.rot !== false) rot += par.rotAll; }
  else if (!(t - 1 / 60 < e.born || e.st.att.since(t) > t - 1 / 60 || jumped(e.tr.x, t) || jumped(e.tr.y, t))) { const [x1, y1] = rawPos(sc, e, t - 1 / 60, null); vx = (x - x1) * 60; vy = (y - y1) * 60; } // no speed on the frame of a teleport
  x += I.dx; y += I.dy;
  const sx = val('sx') * I.sqx, sy = val('sy') * I.sqy, hc = (e.bh || 100) * 0.5 * size * sy, spin = rad(val('spin')), sp = Math.hypot(vx, vy);
  const M = new Mat().translate(x, y).rotate(rot);
  if (sp > 800 && e.stretch !== false && !a) { const k = 1 + Math.min(0.45, (sp - 800) / 5000), th = Math.atan2(vy, vx); M.translate(0, -hc).rotate(th).scale(k, 1 / k).rotate(-th).translate(0, hc); }
  if (spin) M.translate(0, -hc).rotate(spin).translate(0, hc);
  M.scale(flip * size * sx, size * sy); const lean = val('lean'); if (lean) M.skewX(-lean);
  const s = { e, x, y, flip, size, rot, rotAll: rot + spin, sx, sy, M, vx, vy, sp, alpha: val('alpha'), vis: e.st.vis.at(t), att: a, par, val, ice: val('ice') };
  if (e.rig) {
    const F = {}; for (const k of FKEYS) F[k] = val(k); F.style = e.st.style.at(t);
    let blink = 0; if (F.eo > 0.4 && F.style === 'n' && s.ice < 0.5) { const per = 2.9, k = Math.floor((t + e.seed * 1.7) / per), d = t - (k * per + hash(k + e.seed * 13) * 1.9 - e.seed * 1.7); if (d >= 0 && d < 0.14) blink = Math.sin((d / 0.14) * Math.PI); }
    const ft = s.ice > 0.5 ? e.st.iceT.at(t) : t;
    s.P = { t: ft, seed: e.seed, F, blink, armL: val('armL'), armR: val('armR'), walk: val('walk'), gait: clamp(val('gait')), turn: val('turn'), vx: vx * flip, vy, red: clamp(val('red')), frost: clamp(val('frost')), soot: clamp(val('soot')), look: e.skin, val, e };
    s.rig = RIG[e.rig](s.P); s.anch = s.rig.anchors;
  } else {
    const P = { t, seed: e.seed, val, vx: vx * flip, vy, size, opts: e.opts || {} }; for (const k in e.def.params || {}) P[k] = val(k);
    s.P = P; const h = e.bh, w = e.bw; s.anch = { center: [0, -h / 2], top: [0, -h], base: [0, 0], head: [0, -h], face: [0, -h / 2], mouth: [0, -h / 2], handL: [-w / 2, -h / 2], handR: [w / 2, -h / 2], feet: [0, 0], ...(e.def.anchors ? e.def.anchors(P) : {}) };
  }
  if (memo) memo.set(e, s);
  return s;
}
function camAt(sc, t) {
  let cx = sc.cam.x.at(t), cy = sc.cam.y.at(t), zoom = sc.cam.zoom.at(t), rot = rad(sc.cam.rot.at(t));
  const f = sc.cam.follow.at(t);
  if (f) { // track an entity, smoothed a little so the camera feels hand-operated
    let fx = 0, fy = 0; const n = 5; for (let i = 0; i < n; i++) { const p = rawPos(sc, f.ent, t - (f.lag || 0.12) * (i / (n - 1)), null); fx += p[0] / n; fy += p[1] / n; }
    const since = t - sc.cam.follow.since(t), b = clamp(since / (f.blend || 0.35)), bb = b * b * (3 - 2 * b);
    cx = lerp(cx, fx + (f.dx || 0), bb); if (f.y !== false) cy = lerp(cy, fy + (f.dy === undefined ? -(f.ent.bh || 200) * 0.5 : f.dy), bb); if (f.zoom) zoom = lerp(zoom, f.zoom, bb);
  }
  let shx = 0, shy = 0;
  for (const s of sc.cam.shakes) { if (t < s.t0 || t > s.t0 + s.dur) continue; const p = (t - s.t0) / s.dur, k = s.amp * (1 - p) * (1 - p); shx += k * noise1(t * 31 + s.t0 * 7); shy += k * noise1(t * 37 + 99 + s.t0 * 3); }
  zoom = clamp(zoom, 0.6, 12);
  const B = sc.bounds || [-640, -360, 2560, 1440], hw = 960 / zoom, hh = 540 / zoom;
  cx = clamp(cx, Math.min(B[0] + hw, 960), Math.max(B[2] - hw, 960)); cy = clamp(cy, Math.min(B[1] + hh, 540), Math.max(B[3] - hh, 540));
  return { cx, cy, zoom, rot, shx, shy };
}

// ---------------- entities ----------------
class Ent {
  constructor(E, sc, o) {
    this.E = E; this.sc = sc; this.born = E.t; this.tr = {}; this.imp = []; this.last = 0; this.def0 = {}; this.seed = sc.ents.length * 0.37 + 0.11;
    this.st = { flip: new Step(1), vis: new Step(false).set(E.t, true), att: new Step(null), zb: new Step(0), style: new Step('n'), iceT: new Step(0), shadow: new Step(true) };
    Object.assign(this, o); sc.ents.push(this);
  }
  T(p) { return this.tr[p] || (this.tr[p] = new Track(p in this.def0 ? this.def0[p] : p in NUM0 ? NUM0[p] : 0)); }
  v(p, t = this.E.t) { return this.tr[p] ? this.tr[p].at(t) : p in this.def0 ? this.def0[p] : p in NUM0 ? NUM0[p] : 0; }
  get dir() { return this.st.flip.at(this.E.t); }
  /** set values instantly: e.set({ x: 100, size: 2 }) */
  set(o) { const t = this.E.t; for (const k in o) this.T(k).add(t, t, o[k], o[k]); this.last = 0; return this; }
  /** tween values: e.tw({ y: 300 }, 0.5, 'out') */
  tw(o, dur = 0.3, e = 'io') { const t = this.E.t; for (const k in o) this.T(k).add(t, t + dur, this.v(k), o[k], e); this.last = dur; return this; }
  /** keyframes for one value: e.keys('y', [[0.2, 300, 'out'], [0.5, 860, 'in']]) (times are seconds from now) */
  keys(p, list) { let t0 = this.E.t, v0 = this.v(p); for (const [dt, v, e] of list) { this.T(p).add(t0, this.E.t + dt, v0, v, e || 'io'); t0 = this.E.t + dt; v0 = v; } this.last = list[list.length - 1][0]; return this; }
  /** wait until the last move of this entity is finished (plus extra seconds) */
  w(extra = 0) { this.E.wait(this.last + extra); return this; }
  at(x, y) { const o = { x }; if (y !== undefined) o.y = y; return this.set(o); }
  hide() { this.st.vis.set(this.E.t, false); return this; }
  show() { this.st.vis.set(this.E.t, true); return this; }
  /** draw order: higher = more in front (default order is by y) */
  layer(n) { this.st.zb.set(this.E.t, n); return this; }
  shadow(on) { this.st.shadow.set(this.E.t, on); return this; }
  /** face left/right or towards another entity */
  turn(d) { if (d && d.tr) { const a = this.pos(), b = d.pos(); d = b[0] >= a[0] ? 1 : -1; } else if (d === 'left') d = -1; else if (d === 'right') d = 1; if (d && d !== this.dir) this.st.flip.set(this.E.t, d); return this; }
  pos(t = this.E.t) { const s = entState(this.sc, this, t, null); return [s.x, s.y]; }
  anchor(name = 'center', t = this.E.t) { const s = entState(this.sc, this, t, null), a = s.anch[name] || s.anch.center; return s.M.pt(a[0], a[1]); }
  imp_(o) { this.imp.push({ t0: this.E.t, ...o }); return this; }
  sfx(name, o = {}) { this.E.sfx(name, { at: this, ...o }); return this; }
  fx(kind, o = {}) { this.E.fx(kind, this, o); return this; }
  /** squash (amp > 0) or stretch (amp < 0) that springs back */
  squash(amp = 0.25, dur = 0.5, f = 2.4) { this.last = dur; return this.imp_({ k: 'sq', amp, dur, f }); }
  /** little hops on the spot */
  hop(n = 1, h = 70, each = 0.3) { for (let i = 0; i < n; i++) { this.E.at(i * each, () => { this.imp_({ k: 'hop', amp: h, dur: each }); this.sfx('hop', { gain: 0.5, pitch: 1 + i * 0.08 }); }); this.E.at((i + 1) * each, () => this.imp_({ k: 'sq', amp: 0.14, dur: 0.25, f: 2 })); } this.last = n * each; return this; }
  shake(amp = 10, dur = 0.4, f = 16) { this.last = dur; return this.imp_({ k: 'shake', amp, dur, f }); }
  jitter(amp = 5, dur = 0.6, f = 20) { this.last = dur; return this.imp_({ k: 'jit', amp, dur, f }); }
  /** wobble any value around its track: e.osc('rot', 8, 3, 1.5) */
  osc(p, amp, f, dur, o = {}) { this.last = dur; return this.imp_({ k: 'osc', p, amp, f, dur, ...o }); }
  bounce(amp = 20, f = 4, dur = 1) { this.last = dur; return this.imp_({ k: 'bounce', amp, f, dur }); }
  /** generic move */
  moveTo(x, y, dur = 0.5, e = 'io') { const o = {}; if (x !== null && x !== undefined) o.x = x; if (y !== null && y !== undefined) o.y = y; return this.tw(o, dur, e); }
  /** fly through the air in an arc and land */
  arcTo(x, y, h = 260, dur = 0.6, o = {}) {
    const E = this.E, y0 = this.v('y'), top = Math.min(y0, y) - h;
    this.T('x').add(E.t, E.t + dur, this.v('x'), x, 'lin');
    const up = dur * Math.sqrt(Math.max(1, y0 - top)) / (Math.sqrt(Math.max(1, y0 - top)) + Math.sqrt(Math.max(1, y - top)));
    this.T('y').add(E.t, E.t + up, y0, top, 'out2'); this.T('y').add(E.t + up, E.t + dur, top, y, 'in');
    if (o.spin) this.T('spin').add(E.t, E.t + dur, this.v('spin'), this.v('spin') + o.spin, 'lin');
    if (o.land !== false) E.at(dur, () => { this.squash(o.squash === undefined ? 0.28 : o.squash, 0.45); if (o.dust !== false) this.fx('dust', { anchor: 'feet' }); if (o.sfx !== false) this.sfx(o.sfx || 'land'); });
    this.last = dur; return this;
  }
  /** roll along the ground (spins to match the distance) */
  rollTo(x, dur = 1, e = 'io', r) { const E = this.E, x0 = this.v('x'), rr = r || (this.bh || 100) * this.v('size') / 2; this.T('x').add(E.t, E.t + dur, x0, x, e); this.T('spin').add(E.t, E.t + dur, this.v('spin'), this.v('spin') + ((x - x0) / rr) * 57.3, e); this.last = dur; return this; }
  /** drop straight down with a whistle and a thud */
  fallTo(y, dur = 0.4, o = {}) { const E = this.E; this.T('y').add(E.t, E.t + dur, this.v('y'), y, 'in'); E.at(dur, () => { this.squash(o.squash === undefined ? 0.35 : o.squash, 0.5); if (o.dust !== false) this.fx('dust', { anchor: 'feet', s: 1.4 }); this.sfx(o.sfx || 'thud'); if (o.shake !== false) E.cam.shake(o.shake || 12, 0.3); }); this.last = dur; return this; }
  /** appear with a pop */
  pop(size = 1, dur = 0.3) { this.show(); const E = this.E; this.T('size').add(E.t, E.t + dur, 0, size, 'big'); this.sfx('pop'); this.last = dur; return this; }
  /** vanish in a puff */
  vanish() { this.fx('poof'); this.sfx('pop', { pitch: 0.7 }); this.hide(); this.last = 0.1; return this; }
  grow(to, dur = 0.5, e = 'elastic') { const E = this.E; this.T('size').add(E.t, E.t + dur, this.v('size'), to, e); this.last = dur; return this; }
  /** spin around the middle: n full turns */
  spinBy(n = 1, dur = 0.5, e = 'io') { const E = this.E; this.T('spin').add(E.t, E.t + dur, this.v('spin'), this.v('spin') + 360 * n, e); this.last = dur; return this; }
  /** blast off the screen and twinkle like a star */
  launch(dx = 900, o = {}) {
    const E = this.E, dur = o.dur || 0.55, x1 = this.v('x') + dx, y1 = o.y === undefined ? -420 : o.y;
    this.detach(); this.T('x').add(E.t, E.t + dur, this.v('x'), x1, 'lin'); this.T('y').add(E.t, E.t + dur, this.v('y'), y1, 'in'); this.T('spin').add(E.t, E.t + dur, this.v('spin'), this.v('spin') + 720 * Math.sign(dx || 1), 'lin');
    this.sfx(o.sfx || 'whistleUp'); if (o.poof !== false) this.fx('poof', { anchor: 'feet' });
    if (o.twinkle !== false) E.at(dur + 0.25, () => { const c = camAt(this.sc, E.t); E.fx('twinkle', [clamp(x1, c.cx - 800 / c.zoom, c.cx + 800 / c.zoom), c.cy - 420 / c.zoom], { s: 1 / c.zoom }); E.sfx('ting'); });
    E.at(dur, () => this.hide()); this.last = dur + 0.5; return this;
  }
  /** fall from the sky and crash at x */
  dropIn(x, y, o = {}) {
    const E = this.E, dur = o.dur || 0.38, gy = y === undefined ? GY : y; this.show(); this.set({ x, y: gy - 1500, spin: 0, rot: 0 }); this.sfx('fall', { gain: 0.7 });
    E.at(o.lead === undefined ? 0.5 : o.lead, () => this.fallTo(gy, dur, { squash: 0.5, shake: 22, sfx: o.sfx || 'crash' })); this.last = (o.lead === undefined ? 0.5 : o.lead) + dur; return this;
  }
  /** stick to another entity's anchor (handR, handL, head, top, mouth, center, feet, face) */
  attach(to, anchor = 'handR', o = {}) { this.st.att.set(this.E.t, { to, anchor, dx: o.dx || 0, dy: o.dy || 0, rot: o.rot, flip: o.flip, scale: o.scale }); if (o.front !== undefined) this.layer(o.front ? 3 : -3); return this; }
  /** let go: stays where it is in the world */
  detach() { const a = this.st.att.at(this.E.t); if (!a) return this; const s = entState(this.sc, this, this.E.t, null), sl = (this.sc.slope || 0) * (s.x - 960); this.st.att.set(this.E.t, null); this.set({ x: s.x, y: s.y - sl }); if (a.flip !== false) this.st.flip.set(this.E.t, s.flip); if (a.scale !== false) this.set({ size: s.size }); return this; }
  /** frozen in a block of ice / free again */
  freeze() { const E = this.E; this.st.iceT.set(E.t, E.t); this.set({ gait: 0 }); this.tw({ frost: 1, ice: 1 }, 0.18, 'out'); this.sfx('freeze'); this.fx('sparkle', { n: 6 }); return this; }
  thaw() { this.tw({ ice: 0 }, 0.05); this.tw({ frost: 0 }, 0.8); this.fx('shards'); this.sfx('shatter'); return this; }
}

class Actor extends Ent {
  get cfg() { return CH[this.rig] || CH.flip; }
  /** expression. Morphs from the current face. over = extra numbers, e.g. { mo: 1 } */
  face(name, dur = 0.16, ease = 'back', over = {}) {
    if (typeof dur === 'object') { over = dur; dur = 0.16; }
    const F = { ...faceOf(name), ...over }, t = this.E.t; for (const k of FKEYS) this.T(k).add(t, t + dur, this.v(k), F[k], ease); this.st.style.set(t, F.style); this.last = dur; return this;
  }
  /** where the eyes look: another entity, or x,y in -1..1 */
  look(a, b = 0) {
    if (a && a.tr) { const me = this.anchor('face'), p = a.anchor('face'), dx = (p[0] - me[0]) * this.dir, dy = p[1] - me[1], d = Math.hypot(dx, dy) || 1; a = clamp((dx / d) * 1.1, -1, 1); b = clamp((dy / d) * 1.1, -1, 1); }
    return this.tw({ lx: a, ly: b }, 0.12, 'out');
  }
  /** arm pose by name or [left, right] degrees (0 down, 90 out, 170 up, negative across the body) */
  arms(a, dur = 0.18, e = 'back') { const p = Array.isArray(a) ? a : ARMS[a]; if (!p) throw new Error(`unknown arms "${a}". Arms: ${Object.keys(ARMS).join(', ')}`); return this.tw({ armL: p[0], armR: p[1] }, dur, e); }
  /** character sound: laugh, snicker, scream, yell, gasp, huh, hmm, grumble, growl, sigh, whimper, yay, cry, snore, yawn, ooh, aha, oof, ow, hey, nya, hum, gulp, hic, mumble, kiss */
  voice(name, o = {}) { this.E.sfx('voice:' + (o.as || this.cfg.voice) + ':' + name, { at: this, gain: 0.9, ...o }); return this; }

  walkTo(x, dur, o = {}) {
    const E = this.E, x0 = this.v('x'), d = x - x0, c = this.cfg; if (Math.abs(d) < 1) { this.last = 0; return this; }
    dur = dur || Math.abs(d) / c.walk; if (!o.keepDir) this.turn(Math.sign(d));
    const e = o.ease || 'io', cyc = Math.abs(d) / c.step / 2, ph = this.v('walk');
    this.T('x').add(E.t, E.t + dur, x0, x, e); this.T('walk').add(E.t, E.t + dur, ph, ph + cyc, e);
    this.T('gait').add(E.t, E.t + 0.12, this.v('gait'), 1, 'out'); this.T('gait').add(E.t + dur - 0.08, E.t + dur + 0.06, 1, 0, 'out');
    if (!c.noStep && o.sfx !== false) { const n = Math.max(1, Math.round(cyc * 2)); for (let i = 0; i < n; i++) E.sfx(c.heavy ? 'thump' : 'pat', { dt: dur * (i + 0.5) / n, at: this, gain: c.heavy ? 0.5 : 0.4, pitch: 0.92 + 0.16 * hash(i + x) }); }
    this.last = dur; return this;
  }
  /** cartoon run: feet scramble on the spot, zoom off in a dust cloud, skid to a stop */
  runTo(x, dur, o = {}) {
    const E = this.E, x0 = this.v('x'), d = x - x0, c = this.cfg, dir = Math.sign(d) || 1; this.turn(dir);
    let s = 0, ph = this.v('walk');
    this.T('gait').add(E.t, E.t + 0.06, this.v('gait'), 1, 'out');
    if (o.scramble !== false) { s = 0.3; this.T('walk').add(E.t, E.t + s, ph, ph + 2.5, 'lin'); ph += 2.5; this.T('lean').add(E.t, E.t + s, this.v('lean'), 0.3, 'out'); this.sfx('scramble'); for (let i = 0; i < 3; i++) E.at(i * 0.1, () => E.fx('dust', [x0 - dir * 40, this.v('y')], { s: 0.8, dir: -dir, back: true })); }
    else this.T('lean').add(E.t, E.t + 0.1, this.v('lean'), 0.26, 'out');
    dur = dur || Math.max(0.25, Math.abs(d) / c.run); const t0 = E.t + s, cyc = Math.abs(d) / c.step / 2 * 0.75, e = o.ease || (o.skid === false ? 'in' : 'io');
    this.T('x').add(t0, t0 + dur, x0, x, e); this.T('walk').add(t0, t0 + dur, ph, ph + cyc, 'lin');
    if (!c.noStep) this.E.sfx(c.heavy ? 'runHeavy' : 'run', { dt: s, dur, at: this, gain: 0.5 });
    for (let k = 0.05; k < dur - 0.05; k += 0.1) E.at(s + k, () => E.fx('dust', [this.T('x').at(E.t), this.v('y')], { s: c.heavy ? 1.1 : 0.7, dir: -dir, back: true }));
    if (o.skid !== false) { this.T('lean').add(t0 + dur - 0.2, t0 + dur - 0.05, 0.28, -0.3, 'out'); this.T('lean').add(t0 + dur - 0.02, t0 + dur + 0.22, -0.3, 0, 'back'); E.at(s + dur - 0.22, () => this.sfx('skid', { gain: 0.5 })); E.at(s + dur - 0.05, () => { E.fx('dust', [x + dir * 50, this.v('y')], { s: 1.2, dir }); this.imp_({ k: 'sq', amp: 0.14, dur: 0.35, f: 2 }); }); }
    else this.T('lean').add(t0 + dur, t0 + dur + 0.1, 0.28, 0, 'out');
    this.T('gait').add(t0 + dur - 0.05, t0 + dur + 0.05, 1, 0, 'out');
    this.last = s + dur; return this;
  }
  /** wind up, then vanish in a blur and appear at the target */
  zipTo(x, y, o = {}) {
    const E = this.E, x0 = this.v('x'), y0 = this.v('y'), d = x - x0, dir = Math.sign(d) || 1, a = o.antic === undefined ? 0.22 : o.antic, dur = o.dur || 0.13; this.turn(dir);
    if (a) { this.T('x').add(E.t, E.t + a, x0, x0 - dir * 46, 'out'); this.T('lean').add(E.t, E.t + a, this.v('lean'), -0.3, 'out'); this.imp_({ k: 'sq', amp: 0.2, dur: a, f: 0.5 }); this.sfx('windup', { gain: 0.6 }); }
    E.at(a, () => { this.T('x').add(E.t, E.t + dur, this.v('x'), x, 'in'); if (y !== undefined && y !== null) this.T('y').add(E.t, E.t + dur, y0, y, 'in'); this.T('lean').add(E.t, E.t + dur, -0.3, 0.35, 'out'); this.sfx('zip'); E.fx('poof', [x0, y0 - (this.bh || 200) * 0.3], { s: 0.9 }); E.fx('lines', [x0 + d * 0.5, y0 - (this.bh || 200) * 0.5], { dir, len: Math.min(900, Math.abs(d)) }); });
    E.at(a + dur, () => { this.T('lean').add(E.t, E.t + 0.3, 0.35, 0, 'elastic'); this.imp_({ k: 'sq', amp: -0.18, dur: 0.4, f: 2.5 }); });
    this.last = a + dur + 0.1; return this;
  }
  /** tiptoe with a plucked note on every step */
  sneakTo(x, dur, o = {}) {
    const E = this.E, x0 = this.v('x'), d = x - x0, c = this.cfg, n = Math.max(2, Math.round(Math.abs(d) / (c.step * 1.25))); dur = dur || n * 0.34; this.turn(Math.sign(d) || 1);
    const aL = this.v('armL'), aR = this.v('armR'); this.tw({ armL: 72, armR: 72, lean: 0.12 }, 0.2, 'out');
    for (let i = 0; i < n; i++) { const t0 = E.t + (i / n) * dur, st = dur / n; this.T('x').add(t0, t0 + st * 0.7, x0 + d * (i / n), x0 + d * ((i + 1) / n), 'out'); this.T('walk').add(t0, t0 + st * 0.7, this.v('walk') + i * 0.5, this.v('walk') + (i + 1) * 0.5, 'out');
      E.at((i / n) * dur, () => { this.imp_({ k: 'hop', amp: c.heavy ? 12 : 22, dur: st * 0.7 }); this.imp_({ k: 'sq', amp: -0.1, dur: st * 0.7, f: 1 }); if (o.sfx !== false) this.sfx('pizz', { midi: PIZZ[(o.down ? n - 1 - i : i) % PIZZ.length] + (c.heavy ? -24 : 0), gain: 0.75 }); }); }
    this.T('gait').add(E.t, E.t + 0.1, this.v('gait'), 0.7, 'out'); this.T('gait').add(E.t + dur - 0.05, E.t + dur + 0.05, 0.7, 0, 'out');
    E.at(dur, () => this.tw({ armL: aL, armR: aR, lean: 0 }, 0.2, 'out')); this.last = dur; return this;
  }
  /** crouch, leap in an arc, land with a squash */
  jumpTo(x, y, h = 260, dur = 0.6, o = {}) {
    const E = this.E, a = 0.14; if (x === null || x === undefined) x = this.v('x'); if (y === null || y === undefined) y = this.v('y'); if (Math.abs(x - this.v('x')) > 5) this.turn(Math.sign(x - this.v('x')));
    this.imp_({ k: 'sq', amp: 0.3, dur: a * 1.4, f: 0.6 }); E.at(a, () => { this.sfx(o.sfx || 'jump'); this.arcTo(x, y, h, dur, { spin: o.spin, sfx: o.landSfx }); });
    this.last = a + dur; return this;
  }
  /** the classic surprise "take": squash down, then spring up with huge eyes */
  take(face = 'shock', o = {}) {
    const E = this.E; this.imp_({ k: 'sq', amp: 0.32, dur: 0.14, f: 0.5 });
    E.at(0.1, () => { this.face(face, 0.09, 'big'); this.imp_({ k: 'hop', amp: o.h || 80, dur: 0.36 }); this.imp_({ k: 'sq', amp: -0.36, dur: 0.55, f: 2.2 }); this.tw({ armL: 150, armR: 150 }, 0.1, 'big'); if (o.sfx !== false) this.sfx(o.sfx || 'take'); if (o.voice !== false) this.voice(o.voice || 'gasp'); if (o.mark !== false) this.fx('alert', { anchor: 'head' }); if (o.sweat) this.fx('sweat', { anchor: 'head' }); });
    E.at(0.75, () => this.tw({ armL: 12, armR: 12 }, 0.25, 'back'));
    this.last = 0.7; return this;
  }
  /** look away, then snap back in shock */
  doubleTake(o = {}) { const E = this.E, tn = this.v('turn'); this.tw({ turn: -0.3 }, 0.15, 'out'); E.at(0.45, () => { this.tw({ turn: tn }, 0.08, 'big'); this.take('shock', o); }); this.last = 1.15; return this; }
  /** hit on the head: flattens, sees stars */
  bonk(o = {}) {
    const E = this.E; this.face(o.face || 'dizzy', 0.06, 'big'); this.imp_({ k: 'sq', amp: 0.55, dur: 0.7, f: 2.6 }); this.fx('impact', { anchor: 'head' }); this.sfx(o.sfx || 'bonk'); E.cam.shake(o.shake || 16, 0.35);
    if (o.stars !== false) { this.fx('stars', { anchor: 'head', dur: o.dur || 1.6 }); E.at(0.25, () => this.sfx('tweet', { gain: 0.5 })); this.osc('rot', 5, 1.4, o.dur || 1.6); }
    this.last = 0.7; return this;
  }
  /** squashed flat like a pancake (stays flat until unflatten) */
  flatten() { this.tw({ sy: 0.1, sx: 1.7 }, 0.07, 'out'); this.face('ko', 0.05); this.sfx('splat'); this.fx('dust', { anchor: 'feet', s: 1.5 }); this.last = 0.1; return this; }
  unflatten() { this.tw({ sy: 1, sx: 1 }, 0.5, 'elastic'); this.sfx('pop'); this.last = 0.5; return this; }
  /** fall over backwards, stiff as a board */
  faint(o = {}) { const E = this.E, d = -this.dir * 90; this.tw({ rot: d }, 0.42, 'in'); if (o.face !== false) this.face(o.face || 'ko', 0.1); E.at(0.42, () => { this.sfx('thud'); this.fx('dust', { anchor: 'feet', s: 1.3 }); E.cam.shake(this.cfg.heavy ? 26 : 10, 0.3); }); this.last = 0.5; return this; }
  getUp() { this.tw({ rot: 0 }, 0.35, 'back'); this.sfx('hop', { gain: 0.5 }); this.last = 0.35; return this; }
  shiver(dur = 1.2) { this.imp_({ k: 'shake', amp: 6, dur, f: 19, grow: false }); this.jitter(4, dur, 30); this.tw({ frost: 0.5 }, 0.4); this.sfx('chatter', { dur }); this.last = dur; return this; }
  laugh(dur = 1.3, o = {}) { this.face(o.face || 'laugh', 0.12); this.bounce(18, 6.5, dur); this.osc('rot', 4, 3.2, dur); if (o.voice !== false) this.voice('laugh', { dur }); this.last = dur; return this; }
  /** evil little chuckle, rubbing hands */
  snicker(dur = 1.1) { this.face('scheme', 0.14); this.tw({ armL: -38, armR: -38 }, 0.15, 'back'); this.osc('armL', 12, 7, dur); this.osc('armR', 12, 7, dur, { ph: Math.PI }); this.bounce(7, 7, dur); this.voice('snicker', { dur }); this.E.at(dur, () => this.tw({ armL: 12, armR: 12 }, 0.2, 'back')); this.last = dur; return this; }
  /** turn red, shake, blow steam */
  rage(dur = 1.5, o = {}) { const E = this.E; this.face('rage', 0.15, 'big'); this.tw({ red: 1 }, dur * 0.75, 'in'); this.imp_({ k: 'shake', amp: this.cfg.heavy ? 9 : 6, dur, f: 21, grow: true }); this.sfx('kettle', { dur }); if (o.voice !== false) this.voice('growl', { dur: dur * 0.8 }); E.at(dur * 0.6, () => { this.fx('steam', { anchor: 'head', n: 6 }); this.fx('anger', { anchor: 'head', dur: dur * 0.6 }); }); this.last = dur; return this; }
  calm(dur = 0.5) { this.tw({ red: 0 }, dur); this.last = dur; return this; }
  cry(dur = 1.6) { this.face('cry', 0.14); this.fx('tears', { anchor: 'face', dur }); this.bounce(6, 5, dur); this.voice('cry', { dur }); this.last = dur; return this; }
  nod(n = 2) { this.osc('ly', 0.7, n / 0.6, 0.6, { decay: 1 }); this.osc('sy', 0.04, n / 0.6, 0.6); this.last = 0.6; return this; }
  shakeHead(n = 2) { this.osc('turn', 0.55, n / 0.7, 0.7); this.last = 0.7; return this; }
  wave(dur = 1) { this.tw({ armR: 150 }, 0.14, 'back'); this.osc('armR', 22, 5, dur); this.E.at(dur, () => this.tw({ armR: 12 }, 0.2, 'back')); this.last = dur; return this; }
  cheer(dur = 1.2) { this.face('joy', 0.12); this.tw({ armL: 160, armR: 160 }, 0.12, 'big'); this.bounce(40, 3.3, dur); this.osc('armL', 14, 6, dur); this.osc('armR', 14, 6, dur, { ph: 2 }); this.voice('yay'); this.E.at(dur, () => this.tw({ armL: 12, armR: 12 }, 0.2, 'back')); this.last = dur; return this; }
  /** dance on the beat */
  dance(dur = 2, bpm = 126) { const f = bpm / 60; this.bounce(26, f, dur); this.osc('rot', 9, f / 2, dur); this.osc('armL', 60, f / 2, dur); this.osc('armR', 60, f / 2, dur, { ph: Math.PI }); this.tw({ armL: 90, armR: 90 }, 0.15, 'back'); this.E.at(dur, () => this.tw({ armL: 12, armR: 12 }, 0.2, 'back')); this.last = dur; return this; }
  /** a little picture or sign pops over the head: '!', '?', '!?', '...', 'idea', 'heart', 'anger', 'zzz', 'note', 'sweat', 'skull', 'star', or a prop name like 'fish' */
  emote(sym, dur = 1.1, o = {}) { const S = { '!': 'alertSfx', '?': 'huhSfx', idea: 'ding', heart: 'sparkle', anger: 'steam', note: null, zzz: null }; this.fx('emote', { anchor: 'top', sym, dur, ...o }); const s = S[sym]; if (s === 'alertSfx') this.sfx('take', { gain: 0.6 }); else if (s === 'huhSfx') this.voice('huh'); else if (s) this.sfx(s, { gain: 0.7 }); this.last = dur; return this; }
  /** thought bubble. content = prop name ('fish'), a face-rig name, or a draw function (c) => {} drawing in a 200x150 box centred on 0,0 */
  think(content, dur = 2, o = {}) { this.fx('think', { anchor: 'top', content, dur, ...o }); this.sfx('bubble'); this.last = dur; return this; }
  /** hold a prop in a hand ('R' is the front hand) */
  hold(prop, hand = 'R', o = {}) { prop.attach(this, 'hand' + hand, { front: hand === 'R', ...o }); this.tw({ ['arm' + hand]: o.arm === undefined ? 70 : o.arm }, 0.15, 'back'); return this; }
  drop(prop) { prop.detach(); return this; }
  /** throw a held prop to x,y */
  toss(prop, x, y, o = {}) { const E = this.E; this.tw({ armR: 165 }, 0.12, 'out'); E.at(0.12, () => { this.tw({ armR: 30 }, 0.1, 'snap'); prop.detach(); prop.layer(0); prop.arcTo(x, y, o.h === undefined ? 300 : o.h, o.dur || 0.6, { spin: o.spin === undefined ? 540 : o.spin, sfx: o.sfx, dust: o.dust }); this.sfx('whoosh'); }); E.at(0.5, () => this.tw({ armR: 12 }, 0.2, 'back')); this.last = 0.12 + (o.dur || 0.6); return this; }
  /** gobble a prop */
  eat(prop) { const E = this.E; this.face('happy', 0.1, 'big', { mo: 1.3 }); E.at(0.12, () => { prop.detach(); const m = this.anchor('mouth'); prop.tw({ x: m[0], y: m[1] - (this.sc.slope || 0) * (m[0] - 960) + 20, size: 0.05 }, 0.14, 'in'); }); E.at(0.27, () => { prop.hide(); this.face('yum', 0.1); this.sfx('gulp'); this.imp_({ k: 'sq', amp: 0.18, dur: 0.4, f: 2 }); }); this.last = 0.6; return this; }
  /** covered in soot after a bang (blinks sadly) / clean again */
  scorch() { this.set({ soot: 1 }); this.face('deadpan', 0.05); this.fx('poof', { col: '#3a3a44', s: 1.4 }); this.fx('smoke', { anchor: 'head', dur: 1.6 }); this.last = 0.3; return this; }
  clean() { this.shake(12, 0.4, 14); this.tw({ soot: 0 }, 0.3); this.fx('poof', { col: '#555', s: 0.8 }); this.last = 0.4; return this; }
  /** come on / leave the screen. mode: walk, run, sneak, zip */
  enter(x, mode = 'walk', from, dur) { const side = from || (x < 960 ? 'left' : 'right'); this.show(); this.set({ x: side === 'left' ? -300 : 2220 }); return this.go(x, mode, dur); }
  exit(side = 'right', mode = 'run', dur) { const x = side === 'left' ? -420 : 2340; if (mode === 'run') return this.runTo(x, dur, { skid: false }); return this.go(x, mode, dur); }
  go(x, mode = 'walk', dur) { return mode === 'run' ? this.runTo(x, dur) : mode === 'sneak' ? this.sneakTo(x, dur) : mode === 'zip' ? this.zipTo(x) : this.walkTo(x, dur); }
}

class Prop extends Ent {}

// ---------------- the stage ----------------
class Stage {
  constructor() { this.t = 0; this.scenes = []; this.cuts = []; this.sfxs = []; this.musics = []; this.marks = []; this.sc = null; this.props = { ...PROP }; this.places = { ...PLACE }; this.tunes = {}; this.total = 0; }
  /** let time pass. Accepts seconds, or an entity (waits for its last move) */
  wait(d = 0) { this.t += typeof d === 'number' ? d : d.last; return this; }
  w(d) { return this.wait(d); }
  /** run fn starting dt seconds from now, without moving the clock */
  at(dt, fn) { const t = this.t; this.t = t + dt; fn(); this.t = t; return this; }
  /** run fn in parallel: the clock is put back afterwards. Returns how long fn took */
  fork(fn) { const t = this.t; fn(); const d = this.t - t; this.t = t; return d; }
  mark(label) { this.marks.push({ t: this.t, label }); return this; }

  /** start a new scene. o: { time: day|sunset|night, tr: cut|fade|iris|whip, ...place options } */
  scene(place, o = {}) {
    const def = this.places[place]; if (!def) throw new Error(`unknown place "${place}". Places: ${Object.keys(this.places).join(', ')}`);
    const sc = { place, def, o: { time: 'day', ...o }, ents: [], fx: [], customs: [], slope: def.slope || 0, bounds: def.bounds, cam: { x: new Track(960), y: new Track(540), zoom: new Track(1), rot: new Track(0), follow: new Step(null), shakes: [] }, backdrop: new Step(null), scroll: new Track(0), bars: new Track(0), id: this.scenes.length };
    this.scenes.push(sc); this.sc = sc; this.cuts.push({ t: this.t, sc, tr: o.tr || 'cut', dur: o.trDur || (o.tr === 'whip' ? 0.24 : 0.5) }); return sc;
  }
  /** a short scene somewhere else (close-up insert, dream, glory shot); afterwards the main scene carries on untouched */
  cutaway(place, o, fn) { if (typeof o === 'function') { fn = o; o = {}; } const back = this.sc; this.scene(place, o); fn(this.sc); this.sc = back; this.cuts.push({ t: this.t, sc: back, tr: o.back || 'cut', dur: 0.4 }); return this; }
  /** add a character: flip, tusk, dot, fish, gull. o: { look: {...colours}, size, dir } */
  add(rig, x = 960, y, o = {}) {
    if (!RIG[rig]) throw new Error(`unknown character "${rig}". Characters: ${Object.keys(RIG).join(', ')}`);
    const c = CH[rig] || CH.flip, a = new Actor(this, this.sc, { rig, bh: c.h, bw: c.w, skin: o.look, name: o.name || rig }); a.set({ x, y: y === undefined ? GY : y }); if (o.size) a.set({ size: o.size }); if (o.dir) a.st.flip.set(this.t, o.dir); if (o.face) a.face(o.face, 0); return a;
  }
  /** add a prop by name (see props.js) or a definition { w, h, draw(c, P), params } */
  prop(kind, x = 960, y, o = {}) {
    const def = typeof kind === 'string' ? this.props[kind] : kind; if (!def) throw new Error(`unknown prop "${kind}". Props: ${Object.keys(this.props).join(', ')}`);
    const p = new Prop(this, this.sc, { def, bh: def.h || 100, bw: def.w || 100, name: typeof kind === 'string' ? kind : 'custom', opts: o, def0: { ...(def.params || {}) }, stretch: def.stretch }); p.set({ x, y: y === undefined ? GY : y });
    if (o.size) p.set({ size: o.size }); if (o.dir) p.st.flip.set(this.t, o.dir); if (o.layer !== undefined) p.layer(o.layer); else if (def.layer !== undefined) p.layer(def.layer); if (def.shadow === false || o.shadow === false) p.st.shadow.set(this.t, false); if (o.hide) p.hide(); for (const k in o) if (def.params && k in def.params) p.set({ [k]: o[k] });
    return p;
  }
  defProp(name, def) { this.props[name] = def; return this; }
  defPlace(name, def) { this.places[name] = def; return this; }
  defTune(name, def) { this.tunes[name] = def; return this; }
  /** effect at an entity or at [x, y]. o: { dur, s (size), anchor, dx, dy, back, ... } */
  fx(kind, where, o = {}) { const f = { kind, t0: this.t, o, seed: this.sc.fx.length * 1.37 + this.t }; if (Array.isArray(where)) { f.x = where[0]; f.y = where[1]; } else if (where) { f.on = where; f.anchor = o.anchor || 'center'; } else { f.x = 960; f.y = 540; } this.sc.fx.push(f); return this; }
  /** sound effect. o: { gain, pitch, dt (delay), at (entity or x, for stereo), dur, midi } */
  sfx(name, o = {}) { const t = this.t + (o.dt || 0); let x = 960; if (o.at !== undefined) x = typeof o.at === 'number' ? o.at : o.at.sc === this.sc ? (o.at.tr.x ? o.at.tr.x.at(t) : 960) : 960; this.sfxs.push({ name, t, gain: o.gain === undefined ? 1 : o.gain, pitch: o.pitch || 1, pan: clamp((x - 960) / 1300, -0.8, 0.8), dur: o.dur, midi: o.midi }); return this; }
  /** change the music (null = silence). Tunes: see sound.js */
  music(name, o = {}) { this.musics.push({ t: this.t, name, vol: o.vol === undefined ? 1 : o.vol, fade: o.fade === undefined ? 0.12 : o.fade }); return this; }
  /** replace the background with an abstract one for close-ups: speed, rays, flat, spiral, streak, dream. null = back to the place. o: { color, only: [entities to keep visible] } */
  backdrop(kind, o = {}) { this.sc.backdrop.set(this.t, kind ? { kind, o, t0: this.t } : null); return this; }
  /** scrolling background (chase on the spot): pixels per second, eased over dur */
  scroll(speed, dur = 0.4) { const sc = this.sc, t = this.t; sc.scrollV = sc.scrollV || new Track(0); sc.scrollV.add(t, t + dur, sc.scrollV.at(t), speed, 'io'); return this; }
  /** cinema bars slide in/out for a dramatic moment */
  bars(on = true, dur = 0.25) { this.sc.bars.add(this.t, this.t + dur, this.sc.bars.at(this.t), on ? 1 : 0, 'out'); return this; }
  /** free drawing in world space every frame: fn(c, t, S) where S.state(entity) gives { x, y, M, anch } and S.anchor(entity, name) a point */
  custom(fn, o = {}) { this.sc.customs.push({ fn, z: o.z === undefined ? 0 : o.z, front: !!o.front, t0: this.t, t1: o.dur ? this.t + o.dur : 1e9, id: this.sc.customs.length }); return this.sc.customs[this.sc.customs.length - 1]; }
  /** free drawing in screen space (1920x1080) on top of everything: fn(c, t, tau) where tau = seconds since it started. o: { dur } */
  overlay(fn, o = {}) { const r = { fn, t0: this.t, t1: o.dur ? this.t + o.dur : 1e9 }; (this.sc.overlays || (this.sc.overlays = [])).push(r); return r; }
  /** a line between two things (fishing line, rope, balloon string). a/b: [entity, anchor, dx, dy] or [x, y] */
  rope(a, b, o = {}) {
    const end = (S, p) => (p[0] && p[0].tr ? (() => { const s = S.state(p[0]), an = s.anch[p[1] || 'center'] || s.anch.center; return s.M.pt(an[0] + (p[2] || 0), an[1] + (p[3] || 0)); })() : p);
    return this.custom((c, t, S) => { const A = end(S, a), B = end(S, b), sl = (o.slack || 0) * (1 + 0.08 * Math.sin(t * 3)); c.beginPath(); c.moveTo(A[0], A[1]); c.quadraticCurveTo((A[0] + B[0]) / 2, (A[1] + B[1]) / 2 + sl, B[0], B[1]); c.lineCap = 'round'; if (o.ink !== false) { c.strokeStyle = '#161b33'; c.lineWidth = (o.w || 4) + 4; c.stroke(); } c.strokeStyle = o.color || '#f4f1e6'; c.lineWidth = o.w || 4; c.stroke(); }, { z: o.z === undefined ? 5000 : o.z, dur: o.dur });
  }
  /** full-screen text card ("LATER...") */
  card(text, dur = 1.6, o = {}) { const back = this.sc; this.scene('card', { text, ...o }); this.sfx(o.sfx || 'pop'); this.wait(dur); if (back) { this.sc = back; this.cuts.push({ t: this.t, sc: back, tr: 'cut', dur: 0.4 }); } return this; }
  /** show title card: series logo + episode title */
  title(dur = 2.6) { const back = this.sc; this.scene('title', { title: this.meta.title, num: this.meta.num, tr: 'cut' }); const m = this.musics.length ? this.musics[this.musics.length - 1] : null; this.music(null, { fade: 0.03 }); this.sfx('titleSting'); this.wait(dur); if (back) { this.sc = back; this.cuts.push({ t: this.t, sc: back, tr: 'cut', dur: 0.4 }); } if (m && m.name) this.music(m.name, { vol: m.vol }); return this; }
  /** iris out on an entity (or [x,y]) and show the end card */
  end(on, o = {}) {
    const p = on ? (Array.isArray(on) ? on : on.anchor('face')) : [960, 540], hold = o.hold === undefined ? 0.9 : o.hold;
    this.sc.iris = { t0: this.t, close: 0.55, hold, shut: 0.2, x: p[0], y: p[1], r: o.r || 170 }; this.sfx('slideDown', { gain: 0.6 }); this.wait(0.55 + hold); this.sfx('pop'); this.wait(0.45);
    this.scene('endcard', { tr: 'cut' }); this.music('theme'); this.wait(3.4); this.music(null, { fade: 0.5 }); this.wait(0.3); this.total = this.t; return this;
  }
  get cam() {
    const E = this, sc = this.sc, C = sc.cam, spec = (o) => ({ x: o.x === undefined ? C.x.at(E.t) : o.x, y: o.y === undefined ? C.y.at(E.t) : o.y, zoom: o.zoom === undefined ? C.zoom.at(E.t) : o.zoom, rot: o.rot === undefined ? C.rot.at(E.t) : o.rot });
    const api = {
      /** jump the camera: { x, y, zoom, rot } (x,y = the world point in the middle of the screen) */
      cut(o) { const s = spec(o); for (const k of ['x', 'y', 'zoom', 'rot']) C[k].add(E.t, E.t, s[k], s[k]); return api; },
      /** move the camera smoothly */
      to(o, dur = 0.6, e = 'io') { const s = spec(o); for (const k of ['x', 'y', 'zoom', 'rot']) if (o[k] !== undefined) C[k].add(E.t, E.t + dur, C[k].at(E.t), s[k], e); return api; },
      /** frame an entity's face. dur 0 = hard cut */
      on(ent, zoom = 1.7, dur = 0, o = {}) { const p = ent.anchor(o.anchor || 'face', E.t), s = { x: p[0] + (o.dx || 0), y: p[1] + (o.dy || 0), zoom }; return dur ? api.to(s, dur, o.ease || 'io') : api.cut(s); },
      /** crash zoom onto an entity with a whoosh */
      punch(ent, zoom = 2.2, o = {}) { E.sfx('whoosh', { gain: 0.6 }); return api.on(ent, zoom, o.dur || 0.16, { ease: 'snap', ...o }); },
      /** back to the full stage */
      wide(dur = 0, e = 'io') { C.follow.set(E.t, null); return dur ? api.to({ x: 960, y: 540, zoom: 1, rot: 0 }, dur, e) : api.cut({ x: 960, y: 540, zoom: 1, rot: 0 }); },
      shake(amp = 18, dur = 0.4) { C.shakes.push({ t0: E.t, amp, dur }); return api; },
      /** keep following an entity until unfollow(). o: { zoom, dx, dy, y:false to lock height, lag } */
      follow(ent, o = {}) { C.follow.set(E.t, { ent, ...o }); return api; },
      unfollow() { if (C.follow.at(E.t)) { const c = camAt(sc, E.t); C.follow.set(E.t, null); api.cut({ x: c.cx, y: c.cy, zoom: c.zoom }); } return api; },
    };
    return api;
  }
}

module.exports = { Stage, Actor, Prop, Ent, entState, rawPos, camAt, impulses, CH, ARMS, NUM0 };
