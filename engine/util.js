// Shared helpers: easing, keyframe tracks, actor positions. Everything is a pure function of time `t`
// so any frame can be rendered on its own (that is what lets the renderer run in parallel).
const W = 1920, H = 1080, GY = 880, TAU = Math.PI * 2;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, p) => a + (b - a) * p;
const rnd = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const EASE = {
  lin: (p) => p,
  io: (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2),
  out: (p) => 1 - Math.pow(1 - p, 3),
  in: (p) => p * p,
  back: (p) => { const c = 1.70158; return 1 + (c + 1) * Math.pow(p - 1, 3) + c * Math.pow(p - 1, 2); },
};
// numeric track: [{t0,t1,v0,v1,e}] -> value at t (latest-started segment wins)
function seg(tr, t) { let s = null; for (const k of tr) if (k.t0 <= t && (!s || k.t0 >= s.t0)) s = k; return s; }
function tv(tr, t, d) {
  if (!tr || !tr.length) return d;
  const s = seg(tr, t);
  if (!s) return tr[0].v0;
  if (t >= s.t1) return s.v1;
  return lerp(s.v0, s.v1, EASE[s.e || 'io']((t - s.t0) / (s.t1 - s.t0)));
}
// step track: [{t,v}] -> last value at or before t
function sv(st, t, d) { let v = d, bt = -1; for (const k of st || []) if (k.t <= t && k.t >= bt) { v = k.v; bt = k.t; } return v; }
// is a tween running on this track right now? returns direction (-1/0/1)
function moving(tr, t) { const s = seg(tr || [], t); return s && t < s.t1 && Math.abs(s.v1 - s.v0) > 2 ? Math.sign(s.v1 - s.v0) : 0; }

// per-rig anchor points (at scale 1, facing right, feet at 0,0)
const META = {
  drawerPencil: { hx: 0, hy: -145, top: 284, sx: 0, sw: 46 },
  drawerTape: { hx: 0, hy: -146, top: 212, sx: 0, sw: 88 },
  drawerBell: { hx: 0, hy: -128, top: 214, sx: 0, sw: 99 },
  snake: { hx: 66, hy: -230, top: 300, sx: -150, sw: 250 },
  frog: { hx: 0, hy: -110, top: 178, sx: 0, sw: 110 },
  bird: { hx: 20, hy: -85, top: 150, sx: 0, sw: 70 },
  turtle: { hx: 150, hy: -108, top: 172, sx: 10, sw: 140, ox: 0 },
  elephant: { hx: 0, hy: -200, top: 274, sx: 0, sw: 105 },
  alien: { hx: 0, hy: -125, top: 225, sx: 0, sw: 95 },
  robot: { hx: 0, hy: -190, top: 275, sx: 0, sw: 105 },
  cat: { hx: 0, hy: -160, top: 255, sx: 0, sw: 95 },
  twinkle: { hx: 0, hy: -70, top: 140, sx: 0, sw: 55 },
  prop: { hx: 0, hy: -50, top: 110, sx: 0, sw: 55 },
};
const meta = (a) => META[a.rig || 'prop'];

function pos(sc, a, t) {
  const f = sv(a.follow, t, null);
  if (f && sc.actors[f.id]) {
    const T = sc.actors[f.id], p = pos(sc, T, t), S = tv(T.s, t, 1);
    return { x: p.x + f.dx * S * sv(T.flip, t, 1), y: p.y + f.dy * S };
  }
  return { x: tv(a.x, t, 0), y: tv(a.y, t, GY) };
}

module.exports = { W, H, GY, TAU, clamp, lerp, rnd, EASE, tv, sv, seg, moving, META, meta, pos };
