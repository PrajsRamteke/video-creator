// Toon engine core: maths, easing, keyframe tracks, 2D matrices. Everything is a pure function of time
// so any frame can be drawn on its own (frames are rendered in parallel).
const W = 1920, H = 1080, GY = 860, TAU = Math.PI * 2, FPS = 30;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, p) => a + (b - a) * p;
const rad = (d) => (d * Math.PI) / 180;
// deterministic hash noise: same number in, same number out (0..1)
const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const rng = (s) => () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
// smooth 1D value noise, -1..1
const noise1 = (x) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return lerp(hash(i), hash(i + 1), u) * 2 - 1; };

const EASE = {
  lin: (p) => p,
  in: (p) => p * p,
  in3: (p) => p * p * p,
  out: (p) => 1 - Math.pow(1 - p, 3),
  out2: (p) => 1 - (1 - p) * (1 - p),
  io: (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2),
  snap: (p) => 1 - Math.pow(1 - p, 5), // very fast start, soft landing
  back: (p) => { const c = 1.9; return 1 + (c + 1) * Math.pow(p - 1, 3) + c * Math.pow(p - 1, 2); }, // overshoots then settles
  big: (p) => { const c = 3.2; return 1 + (c + 1) * Math.pow(p - 1, 3) + c * Math.pow(p - 1, 2); }, // big overshoot
  antic: (p) => { const c = 2.2; return (c + 1) * p * p * p - c * p * p; }, // pulls back first
  elastic: (p) => (p <= 0 ? 0 : p >= 1 ? 1 : Math.pow(2, -9 * p) * Math.sin((p * 9 - 0.75) * (TAU / 3)) + 1),
  bounce: (p) => { const n = 7.5625, d = 2.75; if (p < 1 / d) return n * p * p; if (p < 2 / d) return n * (p -= 1.5 / d) * p + 0.75; if (p < 2.5 / d) return n * (p -= 2.25 / d) * p + 0.9375; return n * (p -= 2.625 / d) * p + 0.984375; },
  step: (p) => (p < 1 ? 0 : 1),
};

// numeric track: a list of tweens. The tween that started last (at or before t) wins.
class Track {
  constructor(d = 0) { this.d = d; this.k = []; }
  add(t0, t1, v0, v1, e) {
    const s = { t0, t1: Math.max(t1, t0), v0, v1, e: e || 'io' }; let i = this.k.length;
    while (i > 0 && this.k[i - 1].t0 > t0) i--;
    this.k.splice(i, 0, s); return this;
  }
  at(t) {
    const k = this.k; if (!k.length) return this.d;
    let lo = 0, hi = k.length - 1, f = -1;
    while (lo <= hi) { const m = (lo + hi) >> 1; if (k[m].t0 <= t) { f = m; lo = m + 1; } else hi = m - 1; }
    if (f < 0) return this.d;
    const s = k[f]; if (t >= s.t1) return s.v1;
    return lerp(s.v0, s.v1, (EASE[s.e] || EASE.io)((t - s.t0) / (s.t1 - s.t0)));
  }
}
// step track: last value set at or before t (strings, flags, objects)
class Step {
  constructor(d) { this.d = d; this.k = []; }
  set(t, v) { let i = this.k.length; while (i > 0 && this.k[i - 1].t > t) i--; this.k.splice(i, 0, { t, v }); return this; }
  at(t) { const k = this.k; let lo = 0, hi = k.length - 1, f = -1; while (lo <= hi) { const m = (lo + hi) >> 1; if (k[m].t <= t) { f = m; lo = m + 1; } else hi = m - 1; } return f < 0 ? this.d : k[f].v; }
  since(t) { const k = this.k; let f = -1; for (let i = 0; i < k.length && k[i].t <= t; i++) f = i; return f < 0 ? -1e9 : k[f].t; }
}

// 2D affine matrix [a b c d e f] (same layout as canvas transform)
class Mat {
  constructor(m) { this.m = m || [1, 0, 0, 1, 0, 0]; }
  mul(n) { const [a, b, c, d, e, f] = this.m, [A, B, C, D, E, F] = n; this.m = [a * A + c * B, b * A + d * B, a * C + c * D, b * C + d * D, a * E + c * F + e, b * E + d * F + f]; return this; }
  translate(x, y) { return this.mul([1, 0, 0, 1, x, y]); }
  rotate(r) { const c = Math.cos(r), s = Math.sin(r); return this.mul([c, s, -s, c, 0, 0]); }
  scale(x, y = x) { return this.mul([x, 0, 0, y, 0, 0]); }
  skewX(k) { return this.mul([1, 0, k, 1, 0, 0]); }
  pt(x, y) { const [a, b, c, d, e, f] = this.m; return [a * x + c * y + e, b * x + d * y + f]; }
  apply(ctx) { const m = this.m; ctx.transform(m[0], m[1], m[2], m[3], m[4], m[5]); }
  clone() { return new Mat(this.m.slice()); }
}

module.exports = { W, H, GY, TAU, FPS, clamp, lerp, rad, hash, rng, noise1, EASE, Track, Step, Mat };
