'use strict';
// All sound is synthesised here: cartoon sound effects, character voices (formant synth, no words),
// comedy music cues, and the stereo mixer. Nothing is downloaded.
const fs = require('fs');
const SR = 44100, TAU = Math.PI * 2;

// ---------- helpers ----------
const rng = (s) => () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const blank = (sec) => new Float32Array(Math.max(1, Math.round(sec * SR)));
const gen = (dur, fn) => { const o = blank(dur); for (let i = 0; i < o.length; i++) o[i] = fn(i / SR); return o; };
const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
// oscillator with moving pitch f(t), loudness amp(t) and harmonic amplitudes h
function sweep(dur, f, amp = () => 1, h = [1]) { let ph = 0; return gen(dur, (t) => { ph += (TAU * f(t)) / SR; let v = 0; for (let k = 0; k < h.length; k++) if (h[k]) v += h[k] * Math.sin(ph * (k + 1)); return v * amp(t); }); }
// noise through a one-pole lowpass with moving cutoff coefficient a(t) (1 = white, small = dark); hp = also remove lows
function nz(dur, seed, a, amp = () => 1, hp = 0) { const r = rng(seed); let y = 0, z = 0; return gen(dur, (t) => { const x = r() * 2 - 1; y += a(t) * (x - y); let v = y; if (hp) { z += hp * (y - z); v = y - z; } return v * amp(t); }); }
function add(dst, src, t0 = 0, g = 1) { const s0 = Math.round(t0 * SR); for (let i = 0; i < src.length && s0 + i < dst.length; i++) if (s0 + i >= 0) dst[s0 + i] += src[i] * g; return dst; }
function mixb(dur, ...parts) { const o = blank(dur); for (const [b, t0, g] of parts) add(o, b, t0 || 0, g === undefined ? 1 : g); return o; }
function fit(o, peak = 0.8, fade = 0.004) { const f = Math.min(o.length >> 1, Math.round(fade * SR)); for (let i = 0; i < f; i++) { o[i] *= i / f; o[o.length - 1 - i] *= i / f; } let m = 0; for (let i = 0; i < o.length; i++) m = Math.max(m, Math.abs(o[i])); if (m > 0) for (let i = 0; i < o.length; i++) o[i] *= peak / m; return o; }
const ad = (a, d) => (t) => Math.min(1, t / a) * Math.exp(-d * t);
const hold = (dur, a = 0.01, r = 0.03) => (t) => Math.max(0, Math.min(1, t / a, (dur - t) / r));
function resample(b, k) { if (Math.abs(k - 1) < 0.001) return b; const n = Math.floor(b.length / k), o = new Float32Array(n); for (let i = 0; i < n; i++) { const p = i * k, j = Math.floor(p), f = p - j; o[i] = b[j] * (1 - f) + (b[j + 1] || 0) * f; } return o; }
// plucked string (Karplus-Strong): pizzicato, ukulele, bass
function pluck(f, dur, bright = 0.6, damp = 0.994, seed = 7) { const n = Math.round(dur * SR), out = new Float32Array(n), N = Math.max(2, Math.round(SR / f)), buf = new Float32Array(N), r = rng(seed + Math.round(f)); let lp = 0; for (let i = 0; i < N; i++) { lp += bright * (r() * 2 - 1 - lp); buf[i] = lp; } let m = 0; for (let i = 0; i < N; i++) m = Math.max(m, Math.abs(buf[i])); for (let i = 0; i < N; i++) buf[i] /= m || 1; let idx = 0; for (let i = 0; i < n; i++) { const a = buf[idx], nx = (idx + 1) % N; out[i] = a * Math.min(1, (n - i) / 400); buf[idx] = (a + buf[nx]) * 0.5 * damp; idx = nx; } return out; }
// sustained tone from harmonics. o: { h: amps or fn(n, f), atk, rel, dec, vib: [rate, depth, delay], bright: [from, to] }
function tone(f, dur, o = {}) {
  const N = o.n || 8, atk = o.atk || 0.02, rel = o.rel || 0.04, dec = o.dec || 0, vib = o.vib, amps = []; for (let k = 1; k <= N; k++) amps.push(typeof o.h === 'function' ? o.h(k, f) : (o.h || [1])[k - 1] || 0);
  let ph = 0; const n = Math.round(dur * SR), out = new Float32Array(n);
  for (let i = 0; i < n; i++) { const t = i / SR, v = vib && t > vib[2] ? 1 + vib[1] * Math.sin(TAU * vib[0] * t) * Math.min(1, (t - vib[2]) * 5) : 1; ph += (TAU * f * v) / SR; const e = Math.min(1, t / atk, (dur - t) / rel) * (dec ? Math.exp(-dec * t) : 1), br = o.bright ? o.bright[0] + (o.bright[1] - o.bright[0]) * Math.min(1, t / atk) : 1; let s = 0, bk = 1; for (let k = 0; k < N; k++) { if (amps[k] && f * (k + 1) < 16000) s += amps[k] * bk * Math.sin(ph * (k + 1)); bk *= br; } out[i] = s * e; }
  return out;
}
const bellb = (f, dur, dec = 5) => mixb(dur, [tone(f, dur, { h: [1], dec, atk: 0.002 })], [tone(f * 2.76, dur, { h: [1], dec: dec * 1.8, atk: 0.002 }), 0, 0.35], [tone(f * 5.4, dur, { h: [1], dec: dec * 2.8, atk: 0.002 }), 0, 0.12]);

// ---------- instruments (midi, seconds) -> buffer ----------
const INST = {
  pizz: (m, d) => pluck(hz(m), Math.min(d + 0.3, 0.9), 0.6, 0.992),
  bassp: (m, d) => pluck(hz(m), Math.min(d + 0.3, 0.8), 0.38, 0.996),
  uke: (m, d) => pluck(hz(m), 0.4, 0.85, 0.989),
  xylo: (m, d) => mixb(0.45, [tone(hz(m), 0.45, { h: [1], dec: 13, atk: 0.002 })], [tone(hz(m) * 3, 0.2, { h: [1], dec: 30, atk: 0.001 }), 0, 0.4]),
  marimba: (m, d) => mixb(0.6, [tone(hz(m), 0.6, { h: [1], dec: 8, atk: 0.003 })], [tone(hz(m) * 4, 0.15, { h: [1], dec: 40, atk: 0.001 }), 0, 0.25]),
  glock: (m, d) => bellb(hz(m), 1.2, 4.5),
  musicbox: (m, d) => bellb(hz(m), 1.0, 6),
  clar: (m, d) => tone(hz(m), d, { n: 9, h: [1, 0.04, 0.5, 0.03, 0.26, 0.02, 0.12, 0, 0.06], atk: 0.03, rel: 0.05, vib: [5.2, 0.004, 0.2] }),
  bassoon: (m, d) => tone(hz(m), d, { n: 10, h: (k, f) => (1 / k) * (1 + 2.2 * Math.exp(-Math.pow((k * f - 520) / 260, 2))), atk: 0.018, rel: 0.05 }),
  tuba: (m, d) => tone(hz(m), d, { n: 6, h: (k) => 1 / Math.pow(k, 1.5), atk: 0.03, rel: 0.06, dec: 1.2 }),
  brass: (m, d) => tone(hz(m), d, { n: 10, h: (k) => 1 / k, bright: [0.45, 0.82], atk: 0.04, rel: 0.06, vib: [5.5, 0.004, 0.25] }),
  strings: (m, d) => mixb(d, [tone(hz(m) * 1.004, d, { n: 8, h: (k) => 1 / k, atk: 0.12, rel: 0.16, bright: [0.6, 0.72] })], [tone(hz(m) * 0.996, d, { n: 8, h: (k) => 1 / k, atk: 0.12, rel: 0.16, bright: [0.6, 0.72] })]),
  violin: (m, d) => tone(hz(m), d, { n: 10, h: (k) => 1 / k, bright: [0.6, 0.8], atk: 0.08, rel: 0.1, vib: [5.6, 0.009, 0.15] }),
  whistle: (m, d) => tone(hz(m), d, { n: 2, h: [1, 0.07], atk: 0.04, rel: 0.06, vib: [5.5, 0.006, 0.12] }),
  accordion: (m, d) => mixb(d, [tone(hz(m) * 1.004, d, { n: 9, h: [1, 0.5, 0.6, 0.3, 0.35, 0.15, 0.2, 0.1, 0.1], atk: 0.02, rel: 0.05 })], [tone(hz(m) * 0.996, d, { n: 6, h: [1, 0.5, 0.33, 0.25, 0.2, 0.16], atk: 0.02, rel: 0.05 })]),
};
const DRUM = {
  kick: () => sweep(0.2, (t) => 48 + 110 * Math.exp(-28 * t), ad(0.002, 16)),
  snare: () => mixb(0.16, [nz(0.16, 11, () => 0.7, ad(0.001, 26), 0.3)], [sweep(0.08, () => 190, ad(0.001, 40)), 0, 0.5]),
  hat: () => nz(0.04, 12, () => 1, ad(0.001, 110), 0.6),
  ohat: () => nz(0.16, 13, () => 1, ad(0.001, 22), 0.6),
  wood: () => mixb(0.07, [sweep(0.07, () => 1050, ad(0.001, 70))], [sweep(0.07, () => 1580, ad(0.001, 90)), 0, 0.5]),
  shaker: () => nz(0.06, 14, () => 0.9, (t) => Math.sin(Math.PI * Math.min(1, t / 0.06)) * 0.8, 0.5),
  clap: () => mixb(0.14, [nz(0.02, 15, () => 0.6, ad(0.001, 120), 0.2)], [nz(0.02, 16, () => 0.6, ad(0.001, 120), 0.2), 0.012], [nz(0.1, 17, () => 0.6, ad(0.001, 35), 0.2), 0.026]),
  timp: (m = 41) => mixb(0.9, [sweep(0.9, (t) => hz(m) * (1 + 0.06 * Math.exp(-20 * t)), ad(0.003, 4), [1, 0.4, 0.2])], [nz(0.05, 18, () => 0.2, ad(0.001, 60)), 0, 0.6]),
  crash: () => nz(1.3, 19, () => 1, ad(0.002, 3.2), 0.5),
  rim: () => sweep(0.03, () => 1750, ad(0.001, 120)),
};

// ---------- sound effects ----------
const steps = (dur, n, f, mk) => { const o = blank(dur); for (let i = 0; i < n; i++) add(o, mk(i), f(i)); return o; };
const bongo = (f, g = 1) => { const b = sweep(0.11, (t) => f * (1 + 0.5 * Math.exp(-70 * t)), ad(0.001, 34), [1, 0.3]); add(b, nz(0.01, 3, () => 0.5, ad(0.0005, 300)), 0, 0.4); for (let i = 0; i < b.length; i++) b[i] *= g; return b; };
const SFX = {
  pat: () => mixb(0.07, [nz(0.05, 21, () => 0.12, ad(0.001, 70))], [sweep(0.06, (t) => 170 - 600 * t, ad(0.001, 55)), 0, 0.6]),
  thump: () => mixb(0.25, [sweep(0.25, (t) => 50 + 60 * Math.exp(-25 * t), ad(0.002, 14), [1, 0.3])], [nz(0.06, 22, () => 0.1, ad(0.001, 50)), 0, 0.8]),
  scramble: () => steps(0.34, 9, (i) => 0.34 * (1 - Math.pow(1 - i / 9, 1.4)), (i) => bongo(i % 2 ? 300 : 230, 0.6 + i * 0.05)),
  run: (o) => { const d = o.dur || 0.6, n = Math.max(2, Math.round(d / 0.085)); return steps(d + 0.1, n, (i) => (i / n) * d, (i) => bongo([260, 330, 290, 350][i % 4], 0.8)); },
  runHeavy: (o) => { const d = o.dur || 0.6, n = Math.max(2, Math.round(d / 0.13)); return steps(d + 0.2, n, (i) => (i / n) * d, (i) => bongo([110, 140][i % 2], 1)); },
  hop: () => sweep(0.13, (t) => 380 + 900 * t * 8 * (1 - t * 4), ad(0.004, 16), [1, 0.2]),
  jump: () => sweep(0.2, (t) => 280 * Math.pow(3.4, t / 0.2), hold(0.2, 0.01, 0.06), [1, 0.25, 0.1]),
  land: () => mixb(0.2, [sweep(0.18, (t) => 60 + 110 * Math.exp(-30 * t), ad(0.002, 20), [1, 0.2])], [nz(0.08, 23, () => 0.25, ad(0.001, 45)), 0, 0.5]),
  boing: () => sweep(0.5, (t) => 220 + 280 * Math.exp(-6 * t) + 60 * Math.sin(TAU * 15 * t) * Math.exp(-3 * t), ad(0.003, 4.2), [1, 0.3, 0.1]),
  twang: () => { const b = pluck(180, 0.7, 0.8, 0.997); const w = gen(0.7, (t) => 1 + 0.5 * Math.sin(TAU * 11 * t) * Math.exp(-4 * t)); for (let i = 0; i < b.length; i++) b[i] *= w[i]; return mixb(0.7, [b], [sweep(0.6, (t) => 260 + 120 * Math.sin(TAU * 13 * t) * Math.exp(-5 * t), ad(0.002, 6), [1, 0.5]), 0, 0.5]); },
  pop: () => sweep(0.09, (t) => 160 + 1000 * Math.exp(-45 * t), ad(0.001, 38)),
  whoosh: () => nz(0.38, 24, (t) => 0.04 + 0.4 * Math.pow(Math.sin(Math.PI * t / 0.38), 2), (t) => Math.pow(Math.sin(Math.PI * t / 0.38), 2)),
  zip: () => mixb(0.2, [sweep(0.16, (t) => 500 * Math.pow(7, t / 0.16), hold(0.16, 0.008, 0.05), [1, 0.4, 0.2])], [nz(0.2, 25, (t) => 0.1 + 0.6 * t / 0.2, hold(0.2, 0.02, 0.1), 0.3), 0, 0.5]),
  windup: () => { const o = blank(0.28); for (let i = 0; i < 9; i++) add(o, sweep(0.03, () => 500 + i * 110, ad(0.001, 90), [1, 0.5, 0.3]), i * 0.028 + i * i * 0.0006); return o; },
  bonk: () => mixb(0.3, [sweep(0.2, () => 430, ad(0.001, 26), [1, 0.5, 0.25])], [sweep(0.2, () => 640, ad(0.001, 36)), 0, 0.5], [sweep(0.25, (t) => 70 + 80 * Math.exp(-30 * t), ad(0.001, 18)), 0, 0.9], [nz(0.012, 26, () => 0.6, ad(0.0005, 300)), 0, 0.6]),
  clang: () => { const o = blank(1.1); for (const [r, g, d] of [[1, 1, 4], [2.76, 0.6, 6], [5.4, 0.4, 9], [8.9, 0.25, 14]]) add(o, sweep(1.1, () => 310 * r, ad(0.001, d)), 0, g); add(o, nz(0.02, 27, () => 0.8, ad(0.0005, 200)), 0, 0.8); return o; },
  thud: () => mixb(0.45, [sweep(0.42, (t) => 38 + 70 * Math.exp(-18 * t), ad(0.002, 9), [1, 0.35])], [nz(0.18, 28, () => 0.08, ad(0.001, 22)), 0, 1.2]),
  splat: () => mixb(0.3, [nz(0.28, 29, (t) => 0.5 * Math.exp(-14 * t) + 0.03, ad(0.002, 13))], [sweep(0.12, (t) => 300 * Math.exp(-14 * t) + 60, ad(0.001, 26)), 0, 0.6]),
  crash: () => { const o = mixb(1.2, [nz(1.1, 30, (t) => 0.9 * Math.exp(-3 * t) + 0.05, ad(0.001, 4.5), 0.2)], [sweep(0.5, (t) => 40 + 80 * Math.exp(-14 * t), ad(0.002, 8), [1, 0.4]), 0, 1.2]); const r = rng(5); for (let i = 0; i < 7; i++) add(o, sweep(0.12, () => 500 + r() * 2200, ad(0.001, 40)), 0.03 + r() * 0.5, 0.25); return o; },
  boom: () => { const o = mixb(1.4, [sweep(1.2, (t) => 30 + 70 * Math.exp(-7 * t), ad(0.003, 3.4), [1, 0.5, 0.25])], [nz(1.3, 31, (t) => 0.35 * Math.exp(-4 * t) + 0.02, ad(0.002, 3))]); for (let i = 0; i < o.length; i++) o[i] = Math.tanh(o[i] * 2.5); return o; },
  slideUp: () => sweep(0.55, (t) => 450 * Math.pow(3.6, t / 0.55) * (1 + 0.012 * Math.sin(TAU * 7 * t)), hold(0.55, 0.03, 0.08), [1, 0.12]),
  slideDown: () => sweep(0.6, (t) => 1600 * Math.pow(0.24, t / 0.6) * (1 + 0.012 * Math.sin(TAU * 7 * t)), hold(0.6, 0.03, 0.1), [1, 0.12]),
  fall: () => sweep(0.95, (t) => 2300 * Math.pow(0.2, t / 0.95) * (1 + 0.015 * Math.sin(TAU * 8 * t)), (t) => Math.min(1, t / 0.05, (0.95 - t) / 0.04) * (0.35 + 0.65 * t / 0.95), [1, 0.1]),
  whistleUp: () => sweep(0.65, (t) => 600 * Math.pow(5, t / 0.65) * (1 + 0.01 * Math.sin(TAU * 9 * t)), (t) => Math.min(1, t / 0.03) * (1 - 0.8 * t / 0.65), [1, 0.1]),
  ting: () => mixb(0.7, [bellb(2637, 0.7, 7)], [bellb(3951, 0.5, 9), 0.05, 0.6]),
  sparkle: () => { const o = blank(0.75); [1047, 1319, 1568, 2093, 2637, 3136].forEach((f, i) => add(o, bellb(f, 0.3, 12), i * 0.065, 0.5)); return o; },
  magic: () => { const o = blank(1.2); [523, 659, 784, 1047, 1319, 1568, 2093, 2637, 3136, 4186].forEach((f, i) => add(o, bellb(f, 0.5, 8), i * 0.055, 0.45)); add(o, nz(1.0, 32, () => 1, (t) => 0.05 * Math.sin(Math.PI * t), 0.7), 0.1); return o; },
  ding: () => mixb(0.9, [bellb(1568, 0.9, 5)], [bellb(2093, 0.8, 6), 0.0, 0.5]),
  take: () => { const o = blank(0.5); [72, 76, 79, 84, 88, 91].forEach((m, i) => add(o, INST.xylo(m), i * 0.028, 0.7)); add(o, sweep(0.3, (t) => 300 + 500 * Math.exp(-9 * t) + 50 * Math.sin(TAU * 18 * t), ad(0.003, 9), [1, 0.3]), 0.02, 0.5); return o; },
  blink: () => mixb(0.2, [INST.xylo(96), 0, 0.5], [INST.xylo(96), 0.09, 0.5]),
  pizz: (o) => INST.pizz(o.midi || 60, 0.4),
  skid: () => mixb(0.4, [nz(0.38, 33, () => 0.5, hold(0.38, 0.02, 0.15), 0.3), 0, 0.5], [sweep(0.36, (t) => 1500 * Math.pow(0.45, t / 0.36) * (1 + 0.03 * Math.sin(TAU * 40 * t)), hold(0.36, 0.01, 0.12), [1, 0.5, 0.3]), 0, 0.6]),
  gulp: () => mixb(0.25, [sweep(0.07, (t) => 240 - 1400 * t, ad(0.003, 18), [1, 0.3])], [sweep(0.11, (t) => 150 + 2200 * t, hold(0.11, 0.01, 0.05), [1, 0.3]), 0.1]),
  splash: () => { const o = nz(0.7, 34, (t) => 0.55 * Math.exp(-5 * t) + 0.04, ad(0.002, 5.5)); for (let i = 0; i < o.length; i++) o[i] *= 3; add(o, sweep(0.22, (t) => 250 + 700 * Math.exp(-6 * t), ad(0.002, 14)), 0, 0.5); return o; },
  bubble: () => steps(0.4, 4, (i) => i * 0.085, (i) => sweep(0.07, (t) => (380 + i * 130) * (1 + 9 * t), ad(0.004, 22))),
  freeze: () => { const o = blank(0.8); [1568, 1976, 2349, 2794, 3520, 4186, 5274].forEach((f, i) => add(o, bellb(f, 0.4, 10), i * 0.045, 0.4)); add(o, nz(0.5, 35, () => 1, (t) => 0.12 * Math.sin(Math.PI * t / 0.5), 0.8)); return o; },
  shatter: () => { const o = nz(0.5, 36, () => 1, ad(0.001, 9), 0.7); const r = rng(9); for (let i = 0; i < 14; i++) add(o, bellb(1800 + r() * 4000, 0.2, 22), r() * 0.3, 0.3); return o; },
  crack: () => mixb(0.35, [nz(0.03, 37, () => 1, ad(0.0005, 120), 0.3)], [nz(0.3, 38, (t) => 0.3 * Math.exp(-12 * t) + 0.02, ad(0.001, 11)), 0.01, 0.8], [sweep(0.15, (t) => 90 + 200 * Math.exp(-30 * t), ad(0.001, 22)), 0, 0.7]),
  kettle: (o) => { const d = o.dur || 1.3; return mixb(d, [sweep(d, (t) => 800 * Math.pow(2.9, t / d) * (1 + 0.01 * Math.sin(TAU * 30 * t)), (t) => Math.min(1, t / 0.2, (d - t) / 0.05) * (0.3 + 0.7 * t / d), [1, 0.2, 0.1])], [nz(d, 39, () => 1, (t) => 0.25 * t / d, 0.7)]); },
  steam: () => nz(0.6, 40, () => 1, (t) => Math.min(1, t / 0.03) * Math.exp(-5 * t), 0.75),
  honk: () => tone(311, 0.26, { n: 9, h: [1, 0.9, 0.8, 0.5, 0.6, 0.3, 0.3, 0.2, 0.2], atk: 0.01, rel: 0.05 }),
  squeak: () => sweep(0.14, (t) => 900 + 2600 * t * (1 - t / 0.14) * 4, hold(0.14, 0.008, 0.04), [1, 0.3]),
  stretch: () => { const b = sweep(0.55, (t) => 90 * Math.pow(3, t / 0.55), hold(0.55, 0.02, 0.05), [1, 0.6, 0.5, 0.3, 0.3]); for (let i = 0; i < b.length; i++) b[i] *= 0.6 + 0.4 * Math.sign(Math.sin(TAU * (24 + 30 * i / b.length) * i / SR)); return b; },
  snap: () => mixb(0.1, [nz(0.02, 41, () => 1, ad(0.0003, 200), 0.4)], [sweep(0.08, (t) => 900 * Math.exp(-30 * t) + 200, ad(0.001, 45)), 0.004]),
  zap: () => { const r = rng(4); let f = 900; return sweep(0.35, (t) => { if (r() < 0.02) f = 300 + r() * 2400; return f; }, hold(0.35, 0.005, 0.1), [1, 0.6, 0.5, 0.4, 0.3]); },
  ray: () => sweep(0.6, (t) => 1800 * Math.pow(0.25, t / 0.6) * (1 + 0.25 * Math.sin(TAU * 28 * t)), hold(0.6, 0.01, 0.2), [1, 0.4, 0.2]),
  tada: () => { const o = blank(1.3); [60, 64, 67, 72].forEach((m, i) => add(o, INST.brass(m + 12, 0.14), i * 0.1, 0.5)); [60, 64, 67, 72].forEach((m) => add(o, INST.brass(m + 12, 0.75), 0.42, 0.4)); add(o, DRUM.crash(), 0.42, 0.25); return o; },
  fail: () => { const o = blank(1.9), h = { n: 6, h: [1, 0.6, 0.4, 0.25, 0.15, 0.1], atk: 0.03, rel: 0.05 }; [58, 57, 56].forEach((m, i) => add(o, tone(hz(m), 0.26, h), i * 0.3)); add(o, sweep(0.9, (t) => hz(55) * (1 + 0.025 * Math.sin(TAU * 5.5 * t) * Math.min(1, t * 3)) - 14 * t, (t) => Math.exp(-0.8 * t) * Math.min(1, t / 0.03, (0.9 - t) / 0.06), [1, 0.6, 0.4, 0.25, 0.15]), 0.92); return o; },
  sting: () => { const o = blank(2.0); [[0, 50], [0.28, 50], [0.62, 46]].forEach(([t, m], i) => { for (const q of [0, 12, 19, 24]) add(o, INST.brass(m + q, i === 2 ? 1.2 : 0.2), t, 0.3); add(o, DRUM.timp(m - 12), t, 0.8); }); add(o, DRUM.crash(), 0.62, 0.3); return o; },
  titleSting: () => { const o = blank(2.6); [[0, 67, 0.16], [0.18, 72, 0.16], [0.36, 76, 0.16], [0.54, 79, 0.3], [0.9, 76, 0.16], [1.08, 79, 1.0]].forEach(([t, m, d]) => { add(o, INST.brass(m, d), t, 0.45); add(o, INST.xylo(m + 12), t, 0.35); }); [[0, 36], [0.54, 43], [1.08, 36]].forEach(([t, m]) => { add(o, INST.tuba(m, 0.4), t, 0.7); add(o, DRUM.timp(m), t, 0.5); }); add(o, DRUM.crash(), 1.08, 0.35); for (const m of [60, 64, 67]) add(o, INST.strings(m, 1.1), 1.08, 0.12); return o; },
  timp: (o) => DRUM.timp(o.midi || 41),
  cymbal: () => DRUM.crash(),
  drumroll: (o) => { const d = o.dur || 1.2, n = Math.round(d / 0.035); const b = steps(d + 0.2, n, (i) => i * 0.035, (i) => { const s = DRUM.snare(); for (let k = 0; k < s.length; k++) s[k] *= 0.3 + 0.7 * i / n; return s; }); return b; },
  rimshot: () => mixb(1.3, [DRUM.snare(), 0, 0.9], [DRUM.kick(), 0.16, 1], [DRUM.crash(), 0.34, 0.6], [DRUM.snare(), 0.34, 0.6]),
  heartbeat: () => mixb(0.6, [sweep(0.16, (t) => 60 + 40 * Math.exp(-30 * t), ad(0.004, 20)), 0], [sweep(0.16, (t) => 50 + 40 * Math.exp(-30 * t), ad(0.004, 22)), 0.22, 0.8]),
  tick: () => DRUM.wood(),
  alarm: (o) => { const d = o.dur || 1; return steps(d + 0.3, Math.round(d / 0.05), (i) => i * 0.05, (i) => bellb(i % 2 ? 2100 : 2500, 0.2, 20)); },
  chatter: (o) => { const d = o.dur || 0.7; return steps(d + 0.1, Math.round(d / 0.05), (i) => i * 0.05, () => DRUM.wood()); },
  tweet: () => steps(0.9, 5, (i) => i * 0.16, (i) => sweep(0.1, (t) => 2600 + 1400 * Math.sin(TAU * 9 * t) + i * 120, hold(0.1, 0.01, 0.03))),
  kiss: () => mixb(0.2, [sweep(0.09, (t) => 1500 + 9000 * t, hold(0.09, 0.02, 0.02), [1, 0.3])], [nz(0.05, 42, () => 0.9, ad(0.001, 60), 0.6), 0.09, 0.8]),
  fuse: (o) => nz(o.dur || 1, 43, () => 1, (t) => 0.5 + 0.5 * Math.sin(TAU * 31 * t), 0.8),
  inflate: () => mixb(0.7, [nz(0.7, 44, (t) => 0.1 + 0.5 * t / 0.7, hold(0.7, 0.05, 0.05), 0.3)], [sweep(0.7, (t) => 200 * Math.pow(3, t / 0.7), hold(0.7, 0.05, 0.05), [1, 0.4]), 0, 0.35]),
  pfft: () => { const b = sweep(0.8, (t) => 150 * Math.pow(0.45, t / 0.8), hold(0.8, 0.01, 0.2), [1, 0.8, 0.6, 0.5, 0.4, 0.3]); for (let i = 0; i < b.length; i++) b[i] *= Math.sin(TAU * 38 * (i / SR)) > -0.2 ? 1 : 0.15; return mixb(0.8, [b], [nz(0.8, 45, () => 0.6, hold(0.8, 0.01, 0.3), 0.3), 0, 0.4]); },
  wind: (o) => { const d = o.dur || 2; return nz(d, 46, (t) => 0.03 + 0.03 * Math.sin(TAU * 0.4 * t), hold(d, 0.4, 0.5)); },
  scratch: () => sweep(0.3, (t) => 1400 * Math.pow(0.12, t / 0.3) * (1 + 0.3 * Math.sin(TAU * 70 * t)), hold(0.3, 0.005, 0.05), [1, 0.7, 0.6, 0.5, 0.4]),
  chomp: () => mixb(0.2, [nz(0.1, 47, () => 0.5, ad(0.001, 45))], [sweep(0.06, () => 120, ad(0.001, 50), [1, 0.6, 0.4]), 0.01], [DRUM.wood(), 0.02, 0.6]),
  munch: () => steps(0.7, 4, (i) => i * 0.17, () => mixb(0.14, [nz(0.1, 48, () => 0.5, ad(0.001, 40))], [sweep(0.06, () => 130, ad(0.001, 50), [1, 0.6, 0.4]), 0.01])),
  click: () => mixb(0.04, [sweep(0.03, () => 2200, ad(0.0005, 150))], [nz(0.01, 49, () => 1, ad(0.0003, 300)), 0, 0.5]),
  beep: () => tone(988, 0.12, { n: 3, h: [1, 0.3, 0.1], atk: 0.005, rel: 0.02 }),
  rewind: (o) => { const d = o.dur || 0.8; return sweep(d, (t) => (500 + 900 * (t / d)) * (1 + 0.5 * Math.sin(TAU * (12 + 30 * t / d) * t)), hold(d, 0.02, 0.05), [1, 0.5, 0.3]); },
  rumble: (o) => { const d = o.dur || 1.5; return mixb(d, [nz(d, 50, () => 0.02, hold(d, 0.2, 0.4))], [sweep(d, (t) => 40 + 8 * Math.sin(TAU * 3 * t), hold(d, 0.2, 0.4), [1, 0.5]), 0, 0.06]); },
  roll: (o) => { const d = o.dur || 1; return mixb(d, [nz(d, 51, () => 0.03, (t) => (0.6 + 0.4 * Math.sin(TAU * 11 * t)) * Math.min(1, t / 0.1, (d - t) / 0.2))], [sweep(d, () => 52, (t) => 0.05 * (0.6 + 0.4 * Math.sin(TAU * 11 * t)) * Math.min(1, t / 0.1, (d - t) / 0.2)), 0, 1]); },
  drip: () => sweep(0.09, (t) => 900 + 7000 * t, ad(0.003, 30)),
  creak: () => { const b = sweep(0.5, (t) => 300 + 200 * t, hold(0.5, 0.03, 0.1), [1, 0.7, 0.5, 0.4]); for (let i = 0; i < b.length; i++) b[i] *= Math.sin(TAU * 45 * (i / SR)) > 0 ? 1 : 0.1; return b; },
  wobble: () => sweep(1.0, (t) => 420 + 160 * Math.sin(TAU * 4 * t), hold(1, 0.05, 0.3), [1, 0.2]),
  harp: () => { const o = blank(1.4); for (let i = 0; i < 14; i++) add(o, pluck(hz(60 + [0, 2, 4, 7, 9][i % 5] + 12 * Math.floor(i / 5)), 0.8, 0.5, 0.997), i * 0.055, 0.5); return o; },
  spring: () => sweep(0.7, (t) => 180 + 240 * Math.abs(Math.sin(TAU * 7 * t)) * Math.exp(-3 * t), ad(0.003, 3.5), [1, 0.4, 0.2]),
  swish: () => nz(0.22, 52, (t) => 0.2 + 0.7 * Math.sin(Math.PI * t / 0.22), (t) => Math.sin(Math.PI * t / 0.22), 0.4),
  horn: () => mixb(0.9, [tone(220, 0.9, { n: 8, h: (k) => 1 / k, atk: 0.05, rel: 0.2, bright: [0.5, 0.8] })], [tone(277, 0.9, { n: 8, h: (k) => 1 / k, atk: 0.05, rel: 0.2, bright: [0.5, 0.8] })]),
};

// ---------- character voices: a tiny formant synthesiser (vowel sounds, no words) ----------
const VOW = { a: [800, 1250, 2600], e: [530, 1900, 2550], i: [320, 2300, 3000], o: [500, 900, 2500], u: [350, 750, 2400], m: [270, 900, 2200], x: [600, 1250, 2500] };
const WHO = { flip: { f0: 330, fs: 1.28, lv: 'a', rate: 1 }, tusk: { f0: 104, fs: 0.82, lv: 'o', rate: 1.3 }, dot: { f0: 540, fs: 1.5, lv: 'i', rate: 0.9 }, gull: { f0: 430, fs: 1.3, lv: 'a', rate: 0.9, rough: 0.6 } };
// segs: [{ d, f: [from, to] (x base pitch), v: [vowelFrom, vowelTo], a: [from, to], n: breath 0..1, vib: [rate, depth], rough, gap }]
function speak(ch, segs) {
  let total = 0; for (const s of segs) total += s.d + (s.gap || 0);
  const out = blank(total + 0.05), r = rng(77), Q = [5, 9, 10], G = [1, 0.55, 0.28];
  let ph = 0, lp = 0, pos = 0; const st = [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]], co = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
  for (const s of segs) {
    const n = Math.round(s.d * SR), f = s.f || [1, 1], v0 = VOW[(s.v || ['a'])[0]], v1 = VOW[(s.v || ['a', 'a'])[1] || (s.v || ['a'])[0]], a = Array.isArray(s.a) ? s.a : [s.a === undefined ? 1 : s.a, s.a === undefined ? 1 : s.a], nzA = s.n || 0, rough = (s.rough || 0) + (ch.rough || 0);
    for (let i = 0; i < n; i++) {
      const p = i / n, t = i / SR;
      if (i % 48 === 0) for (let k = 0; k < 3; k++) { const fc = Math.min(SR * 0.45, (v0[k] + (v1[k] - v0[k]) * p) * ch.fs), w0 = (TAU * fc) / SR, al = Math.sin(w0) / (2 * Q[k]), a0 = 1 + al; co[k][0] = al / a0; co[k][1] = (-2 * Math.cos(w0)) / a0; co[k][2] = (1 - al) / a0; }
      let f0 = ch.f0 * (f[0] + (f[1] - f[0]) * p); if (s.vib) f0 *= 1 + s.vib[1] * Math.sin(TAU * s.vib[0] * t);
      ph += f0 / SR; ph -= Math.floor(ph);
      let src = (2 * ph - 1) * (1 - nzA) + (r() * 2 - 1) * nzA * 1.4; lp += 0.5 * (src - lp); src = lp;
      if (rough) src *= 1 - rough * 0.5 * (1 + Math.sin(TAU * (ch.f0 < 200 ? 27 : 46) * t));
      let y = 0; for (let k = 0; k < 3; k++) { const q = st[k], c = co[k], o = c[0] * src - c[0] * q[1] - c[1] * q[2] - c[2] * q[3]; q[1] = q[0]; q[0] = src; q[3] = q[2]; q[2] = o; y += o * G[k]; }
      out[pos + i] = y * (a[0] + (a[1] - a[0]) * p) * Math.min(1, i / 300, (n - i) / 500);
    }
    pos += n + Math.round((s.gap || 0) * SR);
  }
  return out;
}
const rep = (n, fn) => { const o = []; for (let i = 0; i < n; i++) o.push(...fn(i)); return o; };
const VOICE = {
  laugh: (c, o) => rep(Math.max(3, Math.round((o.dur || 1.2) / (0.17 * c.rate))), (i) => [{ d: 0.035, n: 1, a: 0.3, v: [c.lv], f: [1.3, 1.3] }, { d: 0.085 * c.rate, f: [1.42 - 0.035 * i, 1.2 - 0.035 * i], v: [c.lv], gap: 0.05 * c.rate }]),
  snicker: (c, o) => rep(Math.max(4, Math.round((o.dur || 1) / (0.115 * c.rate))), (i) => [{ d: 0.02, n: 1, a: 0.25, v: ['i'], f: [1.5, 1.5] }, { d: 0.055 * c.rate, f: [1.62 - 0.02 * (i % 4), 1.5], v: [c.f0 < 200 ? 'e' : 'i'], a: 0.8, gap: 0.04 * c.rate }]),
  scream: (c, o) => { const d = o.dur || 0.8; return [{ d: 0.09, f: [1.5, 2.25], v: ['a'], n: 0.1 }, { d: d - 0.24, f: [2.25, 2.35], v: ['a'], vib: [7.5, 0.035], n: 0.08 }, { d: 0.15, f: [2.35, 1.6], v: ['a', 'x'], a: [1, 0.2] }]; },
  eek: () => [{ d: 0.3, f: [2.5, 2.7], v: ['i'], vib: [9, 0.03] }],
  yell: (c, o) => [{ d: o.dur || 0.6, f: [1.3, 1.55], v: ['a'], rough: 0.7, n: 0.15 }],
  wah: () => [{ d: 0.26, f: [1.6, 2.05], v: ['a'] }],
  gasp: () => [{ d: 0.22, f: [1.3, 1.95], v: ['i', 'a'], n: 0.6, a: 0.8 }],
  huh: () => [{ d: 0.22, f: [1.0, 1.5], v: ['x'], a: 0.85 }],
  hmm: () => [{ d: 0.4, f: [1.0, 0.92], v: ['m'], a: 0.8 }, { d: 0.16, f: [0.92, 1.18], v: ['m'], a: 0.8 }],
  grumble: (c, o) => rep(Math.round((o.dur || 0.9) / 0.1), (i) => [{ d: 0.1, f: [0.78 + 0.1 * ((i * 7) % 3) / 2, 0.8 + 0.1 * ((i * 5) % 3) / 2], v: [['o', 'x', 'u', 'a'][i % 4], ['x', 'u', 'o', 'x'][i % 4]], rough: 0.5, a: 0.85 }]),
  growl: (c, o) => [{ d: o.dur || 1, f: [0.72, 0.62], v: ['o', 'a'], rough: 1, n: 0.25 }],
  sigh: () => [{ d: 0.7, f: [1.15, 0.75], v: ['a', 'x'], n: 0.45, a: [0.85, 0.15] }],
  whimper: () => rep(3, (i) => [{ d: 0.16, f: [1.95 - i * 0.1, 1.6 - i * 0.1], v: ['i'], a: 0.55, vib: [9, 0.03], gap: 0.08 }]),
  yay: () => [{ d: 0.12, f: [1.2, 1.5], v: ['i', 'e'] }, { d: 0.36, f: [1.5, 1.85], v: ['e', 'a'], vib: [7, 0.02] }],
  cry: (c, o) => rep(Math.max(2, Math.round((o.dur || 1.6) / 0.5)), () => [{ d: 0.32, f: [1.75, 1.3], v: ['u', 'a'], vib: [8, 0.045] }, { d: 0.09, n: 1, a: 0.3, f: [1.5, 1.7], v: ['i'], gap: 0.08 }]),
  snore: () => [{ d: 0.9, f: [0.5, 0.56], v: ['o'], rough: 1, n: 0.6, a: 0.7, gap: 0.12 }, { d: 0.75, f: [3.6, 2.7], v: ['u'], a: [0.3, 0.05], n: 0.3 }],
  yawn: () => [{ d: 0.5, f: [0.9, 1.4], v: ['a'], a: [0.3, 1] }, { d: 0.6, f: [1.4, 0.8], v: ['a', 'o'], a: [1, 0.2], n: 0.3 }],
  ooh: () => [{ d: 0.26, f: [1.1, 1.5], v: ['u', 'o'] }, { d: 0.22, f: [1.5, 1.3], v: ['o', 'u'] }],
  aha: () => [{ d: 0.11, f: [1.2, 1.2], v: ['a'], gap: 0.04 }, { d: 0.3, f: [1.5, 1.72], v: ['a'] }],
  oof: () => [{ d: 0.03, n: 1, a: 0.6, v: ['o'] }, { d: 0.18, f: [1.2, 0.8], v: ['o', 'u'], n: 0.3 }],
  ow: () => [{ d: 0.3, f: [1.85, 1.2], v: ['a', 'u'] }],
  hey: () => [{ d: 0.28, f: [1.4, 1.72], v: ['e', 'i'] }],
  nya: () => [{ d: 0.17, f: [1.5, 1.5], v: ['i', 'a'], gap: 0.02 }, { d: 0.17, f: [1.25, 1.25], v: ['i', 'a'], gap: 0.02 }, { d: 0.19, f: [1.5, 1.5], v: ['i', 'a'], gap: 0.02 }, { d: 0.3, f: [1.25, 1.2], v: ['i', 'a'] }],
  hum: (c, o) => rep(Math.max(4, Math.round((o.dur || 1.6) / 0.22)), (i) => [{ d: 0.19, f: [Math.pow(2, [0, 4, 7, 4, 5, 9, 7, 4][i % 8] / 12), Math.pow(2, [0, 4, 7, 4, 5, 9, 7, 4][i % 8] / 12)], v: ['m'], a: 0.7, gap: 0.03 }]),
  gulp: () => [{ d: 0.06, f: [0.9, 0.6], v: ['u'], gap: 0.03 }, { d: 0.09, f: [0.7, 1.3], v: ['o', 'u'] }],
  hic: () => [{ d: 0.07, f: [1.6, 2.7], v: ['i'], gap: 0.025 }, { d: 0.04, f: [1.2, 1.0], v: ['x'], a: 0.4 }],
  mumble: (c, o) => rep(Math.round((o.dur || 1) / 0.11), (i) => [{ d: 0.1, f: [0.9 + 0.2 * ((i * 3) % 4) / 3, 0.95 + 0.2 * ((i * 5) % 4) / 3], v: [['a', 'u', 'e', 'o', 'i'][i % 5], ['u', 'e', 'o', 'a', 'x'][i % 5]], a: 0.6, gap: 0.01 }]),
  brr: () => [{ d: 0.6, f: [1, 1], v: ['u'], rough: 1 }],
  phew: () => [{ d: 0.5, f: [1.5, 0.9], v: ['u', 'u'], n: 0.7, a: [0.9, 0.1] }],
  aww: () => [{ d: 0.6, f: [1.5, 1.05], v: ['a', 'o'], a: [1, 0.4] }],
  tada: () => [{ d: 0.12, f: [1.5, 1.5], v: ['a'], gap: 0.04 }, { d: 0.4, f: [2, 2], v: ['a'], vib: [6, 0.02] }],
  no: () => [{ d: 0.14, f: [1.3, 1.1], v: ['o'], gap: 0.03 }, { d: 0.14, f: [1.3, 1.1], v: ['o'], gap: 0.03 }, { d: 0.2, f: [1.3, 1.0], v: ['o'] }],
  squawk: () => [{ d: 0.2, f: [1.4, 1.1], v: ['a'], rough: 0.8 }, { d: 0.2, f: [1.5, 1.0], v: ['a'], rough: 0.8 }],
};

// ---------- music ----------
const PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const midi = (s) => { const m = /^([A-G])(#|b?)(\d)$/.exec(s); if (!m) throw new Error('bad note ' + s); return 12 * (+m[3] + 1) + PC[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0); };
function chord(sym) { const m = /^([A-G])(#|b?)(m?)(7?)$/.exec(sym); if (!m) throw new Error('bad chord ' + sym); const pc = PC[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0), minor = !!m[3]; let root = 36 + ((pc + 12) % 12); if (root > 45) root -= 12; const tri = [0, minor ? 3 : 4, 7].concat(m[4] ? [10] : []).map((iv) => { let n = 48 + ((pc + iv) % 12); while (n < 55) n += 12; while (n > 67) n -= 12; return n; }); return { root, minor, tri }; }
const mel = (str, per) => str.split('|').map((bar, bi) => { let slot = 0; const ns = []; for (const tok of bar.trim().split(/\s+/)) { const [nm, len] = tok.split(':'); if (nm !== 'R') ns.push([slot, midi(nm), +len]); slot += +len; } if (Math.abs(slot - per) > 0.001) throw new Error(`melody bar ${bi + 1} has ${slot} eighths, needs ${per}`); return ns; });
const THEME = `G4:1 C5:1 E5:1 G5:1 E5:2 C5:2 | D5:1 E5:1 D5:1 C5:1 G4:4 | A4:1 C5:1 F5:1 A5:1 F5:2 C5:2 | B4:1 D5:1 G5:1 F5:1 D5:4 | E5:2 G5:1 E5:1 C5:2 E5:2 | A4:2 C5:1 E5:1 A5:3 R:1 | F5:1 E5:1 D5:1 F5:1 G5:1 F5:1 D5:1 B4:1 | C5:2 R:1 G4:1 C5:2 R:2 |
  A5:2 F5:1 A5:1 C6:2 A5:2 | G5:2 E5:1 G5:1 C6:2 G5:2 | A5:1 G5:1 F5:1 E5:1 F5:2 A5:2 | G5:3 F5:1 D5:2 B4:2 | E5:2 G5:1 E5:1 C5:2 E5:2 | A4:2 C5:1 E5:1 A5:3 R:1 | F5:1 E5:1 D5:1 F5:1 B4:1 D5:1 G5:1 B5:1 | C6:2 G5:1 E5:1 C5:2 R:2`;
const THEMECH = 'C C F G C Am Dm.G C F C F G C Am Dm.G C';
const TUNES = {
  // jaunty main theme
  theme: { bpm: 132, swing: 0.12, ch: THEMECH, parts: [{ inst: 'brass', mel: THEME, vol: 0.34, pan: -0.15, gate: 0.85 }, { inst: 'xylo', mel: THEME, vol: 0.3, pan: 0.25, oct: 12 }], bass: ['oompah', 'tuba', 0.55], comp: ['offbeat', 'uke', 0.2, 0.3], drums: 'polka' },
  // easy-going version of the theme for calm, happy moments
  stroll: { bpm: 112, swing: 0.16, ch: THEMECH, parts: [{ inst: 'clar', mel: THEME, vol: 0.4, pan: -0.15, gate: 0.8 }], bass: ['oompah', 'bassp', 0.6], comp: ['offbeat', 'uke', 0.22, 0.3], drums: 'brush' },
  // tiptoe
  sneak: { bpm: 100, ch: 'Am Am Dm E Am F Dm.E Am', parts: [{ inst: 'bassoon', vol: 0.36, gate: 0.6, pan: 0.15, mel: `A3:1 R:1 C4:1 R:1 E4:1 R:1 D#4:1 E4:1 | R:2 C4:1 R:1 A3:2 R:2 | D4:1 R:1 F4:1 R:1 A4:1 R:1 G#4:1 A4:1 | R:2 E4:1 R:1 G#3:1 R:1 B3:1 R:1 | A3:1 R:1 C4:1 R:1 E4:1 R:1 A4:2 | F4:1 R:1 A4:1 R:1 C5:2 R:2 | D4:1 F4:1 A4:1 R:1 E4:1 G#4:1 B4:1 R:1 | A4:1 R:1 E4:1 R:1 A3:2 R:2` }], bass: ['tiptoe', 'bassp', 0.6], comp: ['offbeat', 'pizz', 0.18, -0.3], drums: 'tick' },
  // frantic chase
  chase: { bpm: 168, ch: 'C G G C C F G C', parts: [{ inst: 'xylo', vol: 0.42, pan: 0.2, mel: `C5:1 C5:1 E5:1 G5:1 C6:2 G5:2 | B5:1 A5:1 G5:1 F5:1 D5:2 G4:2 | D5:1 D5:1 F5:1 A5:1 B5:2 G5:2 | A5:1 G5:1 E5:1 D5:1 C5:2 R:2 | E5:1 G5:1 E5:1 G5:1 C6:1 G5:1 E5:1 C5:1 | F5:1 A5:1 F5:1 A5:1 C6:1 A5:1 F5:1 C5:1 | B4:1 D5:1 G5:1 B5:1 A5:1 G5:1 F5:1 D5:1 | C5:2 G5:2 C6:2 R:2` }, { inst: 'clar', vol: 0.22, pan: -0.25, oct: -12, gate: 0.7, mel: `C5:1 C5:1 E5:1 G5:1 C6:2 G5:2 | B5:1 A5:1 G5:1 F5:1 D5:2 G4:2 | D5:1 D5:1 F5:1 A5:1 B5:2 G5:2 | A5:1 G5:1 E5:1 D5:1 C5:2 R:2 | E5:1 G5:1 E5:1 G5:1 C6:1 G5:1 E5:1 C5:1 | F5:1 A5:1 F5:1 A5:1 C6:1 A5:1 F5:1 C5:1 | B4:1 D5:1 G5:1 B5:1 A5:1 G5:1 F5:1 D5:1 | C5:2 G5:2 C6:2 R:2` }], bass: ['gallop', 'tuba', 0.55], comp: ['ands', 'uke', 0.2, -0.3], drums: 'gallop' },
  // cooking up a plan
  scheme: { bpm: 104, ch: 'Dm Dm Gm A Dm Bb Gm.A Dm', parts: [{ inst: 'clar', vol: 0.38, gate: 0.8, pan: 0.1, mel: `D4:3 E4:1 F4:2 A4:2 | G4:1 F4:1 E4:1 F4:1 D4:4 | G4:3 A4:1 A#4:2 D5:2 | C#5:1 D5:1 C#5:1 A#4:1 A4:4 | D5:3 C5:1 A#4:2 A4:2 | G4:2 A#4:2 D5:3 R:1 | E4:1 G4:1 A#4:1 A4:1 G4:1 F4:1 E4:1 C#4:1 | D4:2 A3:2 D4:2 R:2` }], bass: ['habanera', 'bassp', 0.6], comp: ['offbeat', 'accordion', 0.1, -0.3], drums: 'tick' },
  // peaceful
  chill: { bpm: 80, ch: 'F Dm Bb C F Dm Gm.C F', parts: [{ inst: 'whistle', vol: 0.26, gate: 0.9, pan: 0.1, mel: `A4:2 C5:2 F5:4 | E5:2 D5:2 A4:4 | D5:2 F5:2 A#4:2 D5:2 | C5:4 E5:2 G5:2 | F5:2 C5:2 A4:4 | D5:2 F5:2 A5:4 | G5:2 A#4:2 E5:2 C5:2 | F5:6 R:2` }], bass: ['hold', 'tuba', 0.3], comp: ['arp', 'marimba', 0.22, -0.2], drums: 'none' },
  // something is about to go wrong
  tense: { bpm: 96, ch: 'Am Am Am Am F F E E', parts: [{ inst: 'bassoon', vol: 0.34, gate: 0.95, mel: `A3:4 R:4 | A3:2 A#3:2 A3:4 | A3:4 R:4 | A3:2 A#3:2 B3:2 C4:2 | C4:4 R:4 | C4:2 C#4:2 C4:4 | B3:2 C4:2 D4:2 D#4:2 | E4:6 R:2` }], bass: ['hold', 'tuba', 0.35], comp: ['trem', 'strings', 0.13], drums: 'heart' },
  // tiny violin
  sad: { bpm: 66, ch: 'Am Dm E Am', parts: [{ inst: 'violin', vol: 0.34, gate: 0.97, mel: `E5:3 D5:1 C5:2 A4:2 | F5:3 E5:1 D5:4 | E5:2 D5:1 C5:1 B4:2 G#4:2 | A4:6 R:2` }], bass: ['hold', 'tuba', 0.25], comp: ['pad', 'strings', 0.12], drums: 'none' },
  // big brave fanfare
  heroic: { bpm: 126, ch: 'C F.G C G Am F Dm.G C', parts: [{ inst: 'brass', vol: 0.36, gate: 0.85, mel: `G4:1.5 G4:0.5 C5:2 E5:2 G5:2 | A5:2 F5:2 G5:3 D5:1 | E5:1.5 E5:0.5 G5:2 C6:4 | B5:2 G5:2 D5:4 | C6:2 A5:2 E5:2 A5:2 | A5:1 G5:1 F5:2 C5:4 | D5:2 F5:2 G5:2 B5:2 | C6:4 C6:1 R:3` }], bass: ['pulse', 'tuba', 0.5], comp: ['offbeat', 'strings', 0.12], drums: 'march' },
  // silly oom-pah party
  polka: { bpm: 132, ch: 'F F C C C C F F', parts: [{ inst: 'accordion', vol: 0.22, gate: 0.75, pan: 0.15, mel: `C5:1 F5:1 A5:1 F5:1 C6:2 A5:2 | F5:1 A5:1 C6:1 A5:1 F5:4 | E5:1 G5:1 A#5:1 G5:1 C6:2 A#5:2 | G5:1 E5:1 C5:1 E5:1 G5:4 | C5:1 E5:1 G5:1 E5:1 A#5:2 G5:2 | A#5:1 G5:1 E5:1 G5:1 C5:4 | A5:1 F5:1 A5:1 C6:1 F6:2 C6:2 | A5:2 C6:2 F5:2 R:2` }], bass: ['oompah', 'tuba', 0.6], comp: ['offbeat', 'accordion', 0.09, -0.3], drums: 'polka' },
  // dance floor
  disco: { bpm: 124, ch: 'Am Am F G Am Am F E', parts: [{ inst: 'brass', vol: 0.3, gate: 0.7, pan: 0.15, mel: `A4:1 C5:1 E5:1 A5:1 R:1 G5:1 E5:2 | R:1 E5:1 G5:1 A5:1 G5:1 E5:1 C5:2 | A4:1 C5:1 F5:1 A5:1 R:1 G5:1 F5:2 | G5:1 B5:1 D6:2 B5:2 G5:2 | A4:1 C5:1 E5:1 A5:1 R:1 G5:1 E5:2 | A5:1 A5:1 G5:1 E5:1 G5:2 A5:2 | F5:1 A5:1 C6:2 A5:1 F5:1 C5:2 | E5:1 G#5:1 B5:2 E6:2 R:2` }], bass: ['disco', 'bassp', 0.6], comp: ['ands', 'xylo', 0.16, -0.3], drums: 'disco' },
  // music box
  lullaby: { bpm: 76, beats: 3, ch: 'C G C F C G G C', parts: [{ inst: 'musicbox', vol: 0.4, mel: `E5:2 G5:2 E5:2 | D5:2 G5:2 B4:2 | C5:2 E5:2 G5:2 | A5:4 F5:2 | E5:2 G5:2 C6:2 | B5:2 G5:2 D5:2 | F5:2 D5:2 B4:2 | C5:6` }], bass: ['waltz', 'marimba', 0.4], comp: ['waltz', 'glock', 0.1, 0.3], drums: 'none' },
  // soppy waltz
  love: { bpm: 100, beats: 3, ch: 'F Dm Gm C F Dm C F', parts: [{ inst: 'violin', vol: 0.32, gate: 0.97, mel: `A4:2 C5:2 F5:2 | A5:4 F5:2 | G5:2 A#5:2 D5:2 | E5:4 G5:2 | F5:2 A5:2 C6:2 | D6:4 A5:2 | A#5:2 G5:2 E5:2 | F5:6` }], bass: ['waltz', 'bassp', 0.5], comp: ['waltz', 'pizz', 0.2, 0.3], drums: 'none' },
};
function renderTune(def) { // -> { L, R } one seamless loop (note tails wrap around)
  const beats = def.beats || 4, beat = 60 / def.bpm, e8 = beat / 2, per = beats * 2, chs = def.ch.trim().split(/\s+/), bars = chs.length, n = Math.round(bars * beats * beat * SR), L = new Float32Array(n), R = new Float32Array(n), memo = new Map();
  const put = (buf, t, vol = 1, pan = 0) => { const s0 = Math.round(t * SR), gl = vol * Math.cos((pan + 1) * Math.PI / 4) * 1.414, gr = vol * Math.sin((pan + 1) * Math.PI / 4) * 1.414; for (let i = 0; i < buf.length; i++) { const j = (s0 + i) % n; L[j] += buf[i] * gl; R[j] += buf[i] * gr; } };
  const N = (inst, m, d) => { const k = inst + '|' + m + '|' + d.toFixed(3); if (!memo.has(k)) memo.set(k, fit(INST[inst](m, d), 1, 0.002)); return memo.get(k); };
  const D = (name, arg) => { const k = 'd' + name + (arg || ''); if (!memo.has(k)) memo.set(k, fit(DRUM[name](arg), 1, 0.001)); return memo.get(k); };
  const sw = (slot) => (slot % 2 >= 0.99 && slot % 2 < 1.01 ? (def.swing || 0) * e8 : 0); // delay the off-beat eighths
  const at = (bar, slot) => bar * per * e8 + slot * e8 + sw(slot);
  for (const p of def.parts || []) mel(p.mel, per).forEach((ns, b) => { if (b >= bars) return; for (const [slot, m, len] of ns) put(N(p.inst, m + (p.oct || 0), Math.max(0.06, len * e8 * (p.gate || 1))), at(b, slot), p.vol, p.pan || 0); });
  chs.forEach((sym, b) => {
    const cs = sym.split('.').map(chord), co = (bt) => cs[Math.min(cs.length - 1, Math.floor((bt / beats) * cs.length))];
    if (def.bass) { const [style, inst, vol] = def.bass, B = (bt, iv, d = 0.9) => { const c = co(bt); let m = c.root + iv; if (iv === 7 && c.root - 5 >= 28) m = c.root - 5; put(N(inst, m, beat * d), at(b, bt * 2), vol, 0); };
      if (style === 'oompah') { B(0, 0); if (beats > 2) B(2, 7); } else if (style === 'walk') [0, co(0).minor ? 3 : 4, 7, 9].forEach((iv, k) => k < beats && B(k, iv === 7 ? 7.001 : iv)); else if (style === 'tiptoe') [[0, 0], [1.5, 7], [2, 0], [3.5, 7]].forEach(([k, iv]) => B(k, iv, 0.3)); else if (style === 'habanera') [[0, 0], [1.5, 7], [2, 12], [3, 7]].forEach(([k, iv]) => B(k, iv, 0.5)); else if (style === 'gallop') for (let k = 0; k < beats; k++) B(k, k % 2 ? 7 : 0, 0.6); else if (style === 'hold') B(0, 0, beats * 0.98); else if (style === 'disco') for (let k = 0; k < beats * 2; k++) B(k / 2, k % 2 ? 12 : 0, 0.4); else if (style === 'waltz') B(0, 0, 1.5); else if (style === 'pulse') for (let k = 0; k < beats; k++) B(k, k === 2 ? 7 : 0, 0.7); }
    if (def.comp) { const [style, inst, vol, pan] = def.comp, C = (bt, d = 0.5) => co(bt).tri.forEach((m) => put(N(inst, m, beat * d), at(b, bt * 2), vol, pan || 0));
      if (style === 'offbeat') { for (let k = 1; k < beats; k += 2) C(k); } else if (style === 'ands') for (let k = 0; k < beats; k++) C(k + 0.5, 0.35); else if (style === 'arp') for (let k = 0; k < beats * 2; k++) { const c = co(k / 2); put(N(inst, c.tri[[0, 1, 2, 1][k % 4] % c.tri.length] + 12, beat), at(b, k), vol, pan || 0); } else if (style === 'pad') cs.forEach((c, i) => c.tri.forEach((m) => put(N(inst, m, (beats * beat) / cs.length), b * beats * beat + (i * beats * beat) / cs.length, vol, pan || 0)));
      else if (style === 'trem') cs.forEach((c, i) => c.tri.forEach((m) => { const d = (beats * beat) / cs.length, k = 'tr' + m + d.toFixed(2); if (!memo.has(k)) { const bf = fit(INST[inst](m, d), 1); for (let q = 0; q < bf.length; q++) bf[q] *= 0.55 + 0.45 * Math.sin(TAU * 12 * q / SR); memo.set(k, bf); } put(memo.get(k), b * beats * beat + i * d, vol, pan || 0); }));
      else if (style === 'waltz') { C(1); C(2); } }
    const dr = def.drums, H = (name, bt, vol, arg) => put(D(name, arg), at(b, bt * 2), vol, name === 'hat' || name === 'shaker' ? 0.3 : 0);
    if (dr === 'brush') { for (let k = 0; k < beats; k++) H('shaker', k + 0.5, 0.2); H('wood', 1, 0.22); if (beats > 3) H('wood', 3, 0.22); }
    else if (dr === 'tick') { H('wood', 1, 0.2); H('wood', 3, 0.2); if (b % 2) H('rim', 3.5, 0.2); }
    else if (dr === 'gallop') { for (let k = 0; k < beats * 2; k++) H('hat', k / 2, 0.14); H('kick', 0, 0.6); H('kick', 2, 0.6); H('snare', 1, 0.3); H('snare', 3, 0.3); if (b % 4 === 3) H('snare', 3.5, 0.28); }
    else if (dr === 'polka') { H('kick', 0, 0.55); H('kick', 2, 0.55); H('snare', 1, 0.22); H('snare', 3, 0.22); for (let k = 0; k < beats; k++) H('hat', k + 0.5, 0.1); if (b % 8 === 7) H('crash', 0, 0.12); }
    else if (dr === 'march') { H('kick', 0, 0.55); H('kick', 2, 0.55); H('snare', 1, 0.3); H('snare', 3, 0.3); H('snare', 3.5, 0.24); H('snare', 2.75, 0.14); for (let k = 0; k < beats * 2; k++) H('hat', k / 2, 0.08); if (b % 4 === 0) H('crash', 0, 0.16); }
    else if (dr === 'disco') { for (let k = 0; k < beats; k++) { H('kick', k, 0.6); H('ohat', k + 0.5, 0.12); } H('clap', 1, 0.3); H('clap', 3, 0.3); }
    else if (dr === 'heart') { H('timp', 0, 0.4, 33); H('timp', 0.75, 0.28, 33); H('timp', 2, 0.3, 33); }
  });
  let pk = 0; for (let i = 0; i < n; i++) pk = Math.max(pk, Math.abs(L[i]), Math.abs(R[i])); const g = (def.peak || 0.6) / (pk || 1); for (let i = 0; i < n; i++) { L[i] *= g; R[i] *= g; }
  return { L, R };
}

// ---------- mixer ----------
function reverb(L, R, wet = 0.11) { // small room: four combs and an allpass per side
  for (const [buf, off] of [[L, 0], [R, 23]]) {
    const n = buf.length, out = new Float32Array(n);
    for (const d of [1557, 1617, 1491, 1422]) { const N = d + off, line = new Float32Array(N); let idx = 0, lp = 0; for (let i = 0; i < n; i++) { const y = line[idx]; lp += 0.35 * (y - lp); line[idx] = buf[i] + lp * 0.79; out[i] += y; idx = idx + 1 === N ? 0 : idx + 1; } }
    const N = 556 + off, line = new Float32Array(N); let idx = 0; for (let i = 0; i < n; i++) { const b = line[idx], x = out[i]; line[idx] = x + b * 0.5; out[i] = b - x * 0.5; idx = idx + 1 === N ? 0 : idx + 1; }
    for (let i = 0; i < n; i++) buf[i] += out[i] * wet * 0.25;
  }
}
function mix(E) {
  const total = E.total || E.t, N = Math.round(total * SR), L = new Float32Array(N), R = new Float32Array(N), cache = new Map(), tunes = { ...TUNES, ...E.tunes }, loops = new Map();
  const duck = (E.meta && +E.meta.duck) || 0, ML = duck ? new Float32Array(N) : L, MR = duck ? new Float32Array(N) : R; // with ducking the music is kept apart until the effects are in
  // music: each change starts the tune from its first bar; a short fade avoids clicks
  const ms = E.musics.slice().sort((a, b) => a.t - b.t);
  ms.forEach((m, k) => {
    if (!m.name) return; if (!tunes[m.name]) throw new Error(`unknown music "${m.name}". Tunes: ${Object.keys(tunes).join(', ')}`);
    if (!loops.has(m.name)) loops.set(m.name, renderTune(tunes[m.name]));
    const lp = loops.get(m.name), a = Math.round(m.t * SR), nx = ms[k + 1], b = Math.min(N, nx ? Math.round(nx.t * SR) + Math.round((nx.fade || 0.1) * SR) : N), fi = Math.round(0.02 * SR), fo = Math.round((nx ? nx.fade || 0.1 : 0.4) * SR), g = 0.5 * m.vol;
    for (let i = 0; a + i < b; i++) { const e = Math.min(1, i / fi, (b - a - i) / fo); ML[a + i] += lp.L[i % lp.L.length] * g * e; MR[a + i] += lp.R[i % lp.R.length] * g * e; }
  });
  for (const s of E.sfxs) {
    if (s.t >= total) continue;
    const key = s.name + '|' + (s.dur ? s.dur.toFixed(2) : '') + '|' + (s.midi || '') + '|' + s.pitch.toFixed(3);
    if (!cache.has(key)) {
      let b; const o = { dur: s.dur, midi: s.midi };
      if (s.name.startsWith('voice:')) { const [, who, what] = s.name.split(':'); if (what === 'kiss') b = SFX.kiss(); else { if (!VOICE[what]) throw new Error(`unknown voice "${what}". Voices: ${Object.keys(VOICE).join(', ')}`); b = speak(WHO[who] || WHO.flip, VOICE[what](WHO[who] || WHO.flip, o)); } }
      else { if (!SFX[s.name]) throw new Error(`unknown sfx "${s.name}". Sounds: ${Object.keys(SFX).join(', ')}`); b = SFX[s.name](o); }
      cache.set(key, resample(fit(b, 0.8), s.pitch));
    }
    const b = cache.get(key), s0 = Math.round(s.t * SR), g = 0.55 * s.gain, gl = g * Math.cos((s.pan + 1) * Math.PI / 4) * 1.414, gr = g * Math.sin((s.pan + 1) * Math.PI / 4) * 1.414;
    for (let i = 0; i < b.length && s0 + i < N; i++) { L[s0 + i] += b[i] * gl; R[s0 + i] += b[i] * gr; }
  }
  if (duck) { let env = 0; const up = 1 - Math.exp(-1 / (0.01 * SR)), dn = 1 - Math.exp(-1 / (0.35 * SR)); for (let i = 0; i < N; i++) { const a = Math.max(Math.abs(L[i]), Math.abs(R[i])); env += (a > env ? up : dn) * (a - env); const g = 1 - duck * Math.min(1, env * 5); L[i] += ML[i] * g; R[i] += MR[i] * g; } }
  reverb(L, R);
  for (let i = 0; i < N; i++) { L[i] = Math.tanh(L[i] * 1.1); R[i] = Math.tanh(R[i] * 1.1); }
  return { L, R };
}
function writeWav(path, L, R) {
  const n = L.length, b = Buffer.alloc(44 + 4 * n);
  b.write('RIFF', 0); b.writeUInt32LE(36 + 4 * n, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(2, 22); b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 4, 28); b.writeUInt16LE(4, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(4 * n, 40);
  for (let i = 0; i < n; i++) { b.writeInt16LE(Math.round(clamp(L[i], -1, 1) * 32767), 44 + 4 * i); b.writeInt16LE(Math.round(clamp(R[i], -1, 1) * 32767), 46 + 4 * i); }
  fs.writeFileSync(path, b);
}

module.exports = { SR, SFX, VOICE, TUNES, INST, DRUM, WHO, mix, writeWav, renderTune, speak, fit, tone, sweep, nz, pluck, mixb, blank, add, hz };
