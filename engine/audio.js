'use strict';
// Audio module: procedural SFX, generative music loops, episode mixer, WAV I/O.
// All audio is mono Float32Array at 44100 Hz.
const fs = require('fs');
const SR = 44100, TAU = Math.PI * 2;

// ---------- WAV I/O ----------
function readWav(path) {
  const b = fs.readFileSync(path);
  if (b.toString('ascii', 0, 4) !== 'RIFF' || b.toString('ascii', 8, 12) !== 'WAVE') throw new Error('Not a WAV: ' + path);
  for (let o = 12; o + 8 <= b.length;) {
    const id = b.toString('ascii', o, o + 4), sz = b.readUInt32LE(o + 4);
    if (id === 'data') {
      const n = Math.min(sz, b.length - o - 8) >> 1, out = new Float32Array(n);
      for (let i = 0; i < n; i++) out[i] = b.readInt16LE(o + 8 + 2 * i) / 32768;
      return out;
    }
    o += 8 + sz + (sz & 1); // chunks are word-aligned
  }
  throw new Error('No data chunk: ' + path);
}

function writeWav(path, f32) {
  const n = f32.length, b = Buffer.alloc(44 + 2 * n);
  b.write('RIFF', 0); b.writeUInt32LE(36 + 2 * n, 4); b.write('WAVEfmt ', 8);
  b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22);
  b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34);
  b.write('data', 36); b.writeUInt32LE(2 * n, 40);
  for (let i = 0; i < n; i++) b.writeInt16LE(Math.round(Math.max(-1, Math.min(1, f32[i])) * 32767), 44 + 2 * i);
  fs.writeFileSync(path, b);
}

// ---------- helpers ----------
const rng = (s) => () => { // mulberry32, seeded so builds are reproducible
  s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
// One-pole lowpassed noise: call with coefficient a (1 = white, small = dark).
const noise = (seed) => { const r = rng(seed); let y = 0; return (a) => (y += a * (r() * 2 - 1 - y)); };
const blank = (sec) => new Float32Array(Math.round(sec * SR));
const gen = (dur, fn) => { const o = blank(dur); for (let i = 0; i < o.length; i++) o[i] = fn(i / SR); return o; };
// Oscillator with time-varying frequency f(t) and amplitude amp(t), harmonics h.
const sweep = (dur, f, amp = () => 1, h = [1]) => {
  let ph = 0;
  return gen(dur, (t) => { ph += TAU * f(t) / SR; let v = 0; for (let k = 0; k < h.length; k++) v += h[k] * Math.sin(ph * (k + 1)); return v * amp(t); });
};
function add(dst, src, t0, g = 1) {
  const s0 = Math.round(t0 * SR);
  for (let i = 0; i < src.length && s0 + i < dst.length; i++) if (s0 + i >= 0) dst[s0 + i] += src[i] * g;
}
// Short fade in/out, then scale to the given peak.
function fit(o, peak, fade = 0.006) {
  const f = Math.min(o.length >> 1, Math.round(fade * SR));
  for (let i = 0; i < f; i++) { o[i] *= i / f; o[o.length - 1 - i] *= i / f; }
  let m = 0; for (const v of o) m = Math.max(m, Math.abs(v));
  if (m > 0) for (let i = 0; i < o.length; i++) o[i] *= peak / m;
  return o;
}
// Plucked/struck note added into buffer L (optionally wrapping, for loops).
function note(L, t0, f, dur, o = {}) {
  const { a = 0.3, h = [1], dec = 6, atk = 0.005, rel = 0.02, wrap = false } = o;
  const s0 = Math.round(t0 * SR), n = Math.round(dur * SR);
  for (let i = 0; i < n; i++) {
    const t = i / SR, j = wrap ? (s0 + i) % L.length : s0 + i;
    if (j >= L.length) break;
    let v = 0; for (let k = 0; k < h.length; k++) v += h[k] * Math.sin(TAU * f * (k + 1) * t);
    L[j] += a * v * Math.exp(-dec * t) * Math.min(1, t / atk, (dur - t) / rel);
  }
}
const bell = (L, t, f, dur, a = 1) => [[1, 1, 5], [2.76, 0.35, 9], [5.4, 0.12, 14]]
  .forEach(([r, g, d]) => note(L, t, f * r, dur, { a: a * g, dec: d, atk: 0.002, rel: 0.03 }));

// ---------- SFX ----------
const RAW = {
  tick: () => sweep(.085, t => 1280-630*t/.085, t => Math.exp(-90*t), [1,.26]),
  clack: () => { const n=noise(14); return gen(.12,t=>(n(.8)*.45+Math.sin(505*TAU*t)*.4)*Math.exp(-46*t)); },
  clap: () => { const n=noise(18); return gen(.23,t=>n(.75)*(Math.exp(-36*t)+.65*Math.exp(-70*Math.abs(t-.024)))); },
  plop: () => sweep(0.27, t => 90 + 410 * Math.exp(-27*t), t => Math.min(1,t/0.008)*Math.exp(-20*t), [1,0.18]),
  brush: () => { const n = noise(31); return gen(0.55, t => n(0.15)*Math.sin(Math.PI*t/0.55)**2); },
  boing: () => sweep(0.35, (t) => 240 + 260 * Math.exp(-7 * t) + 45 * Math.sin(TAU * 16 * t) * Math.exp(-3 * t), (t) => Math.exp(-3.5 * t), [1, 0.25]),
  pop: () => sweep(0.08, (t) => 150 + 900 * Math.exp(-45 * t), (t) => Math.exp(-40 * t)),
  whoosh: () => { const n = noise(1); return gen(0.4, (t) => { const s = Math.sin(Math.PI * t / 0.4); return n(0.04 + 0.35 * s) * s * s; }); },
  bonk: () => {
    const o = sweep(0.18, (t) => 60 + 90 * Math.exp(-30 * t), (t) => Math.exp(-18 * t), [1, 0.2]), n = noise(2);
    add(o, gen(0.012, (t) => n(0.4) * Math.exp(-350 * t)), 0, 0.5); return o;
  },
  sparkle: () => { const o = blank(0.6); [1047, 1319, 1568, 2093, 2637, 3136].forEach((f, i) => bell(o, i * 0.07, f, 0.25, 0.5)); return o; },
  splash: () => {
    const n = noise(3), o = gen(0.6, (t) => n(0.55 * Math.exp(-5 * t) + 0.04) * Math.exp(-5.5 * t));
    for (let i = 0; i < o.length; i++) o[i] *= 4;
    add(o, sweep(0.2, (t) => 250 + 700 * Math.exp(-6 * t), (t) => Math.exp(-14 * t)), 0, 0.5); return o;
  },
  tada: () => {
    const o = blank(1.1), p = { h: [1, 0.3], atk: 0.008 };
    [523, 659, 784, 1047].forEach((f, i) => note(o, i * 0.1, f, 0.25, { ...p, dec: 6, a: 0.4 }));
    [523, 659, 784, 1047].forEach((f) => note(o, 0.4, f, 0.7, { ...p, dec: 3.5, a: 0.3 })); return o;
  },
  womp: () => {
    const o = blank(1.6), h = [1, 0.5, 0.3, 0.15];
    [233, 220, 208].forEach((f, i) => note(o, i * 0.27, f, 0.25, { h, dec: 2, a: 0.4, atk: 0.02, rel: 0.04 }));
    add(o, sweep(0.79, (t) => 196 * (1 + 0.02 * Math.sin(TAU * 5.5 * t) * Math.min(1, t * 3)) - 8 * t,
      (t) => 0.4 * Math.exp(-t) * Math.min(1, t / 0.02, (0.79 - t) / 0.05), h), 0.81); return o;
  },
  slide: () => sweep(0.45, (t) => 400 * Math.pow(4, t / 0.45) * (1 + 0.01 * Math.sin(TAU * 7 * t)),
    (t) => Math.min(1, t / 0.03, (0.45 - t) / 0.06), [1, 0.1]),
  fall: () => sweep(0.7, (t) => 1500 * Math.pow(0.2, t / 0.7) * (1 + 0.02 * Math.sin(TAU * 7 * t)),
    (t) => Math.min(1, t / 0.03, (0.7 - t) / 0.08), [1, 0.1]),
  munch: () => {
    const o = blank(0.6), n = noise(4);
    for (let b = 0; b < 3; b++) add(o, gen(0.13, (t) => (n(0.5) * (Math.sin(TAU * 90 * t) > 0 ? 1 : 0.4) + 0.6 * Math.sin(TAU * 140 * t)) * Math.exp(-30 * t)), 0.02 + b * 0.2);
    return o;
  },
  roll: () => { const n = noise(5); return gen(1, (t) => (n(0.03) * 3 + 0.8 * Math.sin(TAU * 52 * t)) * (0.6 + 0.4 * Math.sin(TAU * 13 * t)) * Math.min(1, t / 0.1, (1 - t) / 0.2)); },
  ding: () => { const o = blank(0.7); bell(o, 0, 988, 0.7); return o; },
};
const SFX = {};
for (const k of Object.keys(RAW)) SFX[k] = () => fit(RAW[k](), 0.7);

// ---------- Music ----------
const PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const midi = (s) => { const m = /^([A-G])(#?)(\d)$/.exec(s); return 12 * (+m[3] + 1) + PC[m[1]] + (m[2] ? 1 : 0); };
const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);
// Melody text: bars separated by '|', each token NOTE:eighths (R = rest); every bar must total 8 eighths.
const bars = (str) => str.split('|').map((bar, bi) => {
  let slot = 0; const ns = [];
  for (const tok of bar.trim().split(/\s+/)) { const [nm, len] = tok.split(':'); if (nm !== 'R') ns.push([slot, midi(nm), +len]); slot += +len; }
  if (slot !== 8) throw new Error('melody bar ' + (bi + 1) + ' has ' + slot + ' eighths');
  return ns;
});
const CH = { // chord -> [bass root midi, triad midi]
  C: [48, [60, 64, 67]], G: [43, [59, 62, 67]], Am: [45, [60, 64, 69]], F: [41, [60, 65, 69]],
  Dm: [50, [62, 65, 69]], E: [52, [59, 64, 68]],
};
const HAPPY = bars(`E5:2 G5:1 E5:1 C5:2 E5:2 | D5:2 G5:1 D5:1 B4:2 D5:2 | C5:2 E5:1 C5:1 A4:2 C5:2 | A4:2 C5:2 F5:3 R:1 |
  E5:2 G5:1 A5:1 G5:4 | G5:2 F5:1 E5:1 D5:4 | A5:2 G5:1 F5:1 C5:2 F5:2 | E5:2 D5:1 E5:1 C5:4`);
const SNEAKY = bars(`A4:1 R:1 C5:1 R:1 E5:2 R:2 | R:2 E5:1 C5:1 A4:2 R:2 | D5:1 R:1 F5:1 R:1 A4:2 R:2 | R:2 G#4:1 B4:1 E5:4 |
  E5:1 R:1 C5:1 R:1 A4:2 R:2 | R:2 A4:1 C5:1 E5:1 R:1 C5:2 | F5:1 R:1 D5:1 R:1 A4:1 R:1 D5:2 | B4:1 R:1 G#4:1 R:1 E4:2 R:2`);
const CALM = bars(`E5:4 G5:2 E5:2 | C5:4 R:2 A4:2 | A4:4 C5:2 F5:2 | D5:6 R:2 | G5:4 E5:2 C5:2 | E5:4 C5:4 | F5:4 A4:2 C5:2 | B4:4 D5:4`);
const PLUCK = { a: 0.3, h: [1, 0.4, 0.15], dec: 7, tail: 0.12 };
const DRAWER = bars(`R:1 C5:1 E5:1 G5:2 R:1 E5:2 | D5:3 B4:1 G4:2 R:2 | A4:1 C5:1 E5:2 R:1 C5:1 A4:2 | F5:2 A4:2 C5:3 R:1 |
  C5:1 E5:1 G5:1 A5:2 G5:1 E5:2 | R:1 D5:1 G5:2 D5:2 B4:2 | F5:1 E5:1 C5:2 A4:2 R:2 | G4:1 B4:1 C5:4 R:2`);
const PARADE = bars(`G4:1 C5:2 E5:1 G5:2 R:2 | F5:1 E5:1 D5:2 B4:2 R:2 | A4:2 C5:1 E5:2 G5:1 E5:2 | F5:2 C5:2 A4:3 R:1 |
  G4:1 C5:1 E5:1 G5:1 A5:3 R:1 | G5:2 D5:1 B4:1 D5:2 R:2 | F5:1 E5:1 C5:2 A4:2 G4:2 | C5:4 E5:1 G5:1 C5:2`);
const TIDE = bars(`G4:3 E5:1 D5:2 C5:2 | A4:4 E5:2 R:2 | F4:2 A4:2 C5:3 R:1 | G4:3 B4:1 D5:4 |
  E5:3 D5:1 C5:4 | A4:3 C5:1 E5:2 R:2 | F5:2 E5:2 C5:3 A4:1 | D5:3 B4:1 G4:4`);
const DEF = {
  parade: {bpm:124,ch:'C G Am F C G F C',mel:PARADE,style:'bounce',shaker:true,peak:.48,mt:{a:.32,h:[1,.26,.13,.08],dec:7,tail:.12}},
  tide: {bpm:86,ch:'C Am F G C Am F G',mel:TIDE,style:'calm',peak:.45,mt:{a:.3,h:[1,.11,.18],dec:3.4,tail:.23}},
  drawer: { bpm: 118, ch: 'C G Am F C G F C', mel: DRAWER, style: 'bounce', shaker: true, peak: 0.5, mt: {a:0.36,h:[1,0.15,0.28,0.08],dec:10,tail:0.16} },
  happy:  { bpm: 112, ch: 'C G Am F C G F C', mel: HAPPY, style: 'bounce', shaker: true, peak: 0.5, mt: PLUCK },
  theme:  { bpm: 132, ch: 'C G Am F C G F C', mel: HAPPY, style: 'bounce', shaker: true, peak: 0.59, mt: { ...PLUCK, a: 0.38 }, octave: true },
  sneaky: { bpm: 92, ch: 'Am Am Dm E Am Am Dm E', mel: SNEAKY, style: 'sneak', peak: 0.45, mt: { a: 0.3, h: [1, 0.5, 0.25], dec: 16, tail: 0.1 } },
  calm:   { bpm: 72, ch: 'C Am F G C Am F G', mel: CALM, style: 'calm', peak: 0.45, mt: { a: 0.25, h: [1, 0.2, 0.05], dec: 2, tail: 0.4 } },
};
const MOODS = Object.keys(DEF);

function render(name) { // one seamless 8-bar loop; note tails wrap around the end
  const m = DEF[name], beat = 60 / m.bpm, eighth = beat / 2, L = blank(8 * 4 * beat), w = rng(7);
  const P = (t, mn, d, o) => note(L, t, hz(mn), d, { ...o, wrap: true });
  m.ch.split(' ').forEach((c, b) => {
    const t0 = b * 4 * beat, [root, tri] = CH[c];
    if (m.style === 'bounce') {
      P(t0, root, beat * 0.9, { a: 0.5, h: [1, 0.35], dec: 5 });
      P(t0 + 2 * beat, root + 7, beat * 0.9, { a: 0.45, h: [1, 0.35], dec: 5 });
      for (const k of [1, 3]) tri.forEach((n) => P(t0 + k * beat, n, beat * 0.6, { a: 0.13, h: [1, 0.3], dec: 9 }));
      for (let k = 0; k < 4 && m.shaker; k++) { // soft shaker on off-beats
        const s0 = Math.round((t0 + (k + 0.5) * beat) * SR); let lp = 0;
        for (let i = 0; i < 0.05 * SR; i++) { const x = w() * 2 - 1; lp += 0.15 * (x - lp); L[(s0 + i) % L.length] += 0.25 * (x - lp) * Math.exp(-90 * i / SR) * Math.min(1, i / 60); }
      }
    } else if (m.style === 'sneak') { // staccato tiptoe bass
      [[0, 0], [1.5, 7], [2, 0], [3.5, 7]].forEach(([k, i]) => P(t0 + k * beat, root + i, 0.13, { a: 0.45, h: [1, 0.4], dec: 18, atk: 0.003, rel: 0.03 }));
    } else { // calm: held bass + gentle arpeggio
      P(t0, root, beat * 3.8, { a: 0.3, h: [1, 0.2], dec: 0.7, atk: 0.02, rel: 0.15 });
      [0, 1, 2, 1].forEach((i, k) => P(t0 + k * beat, tri[i], 2, { a: 0.1, h: [1, 0.15], dec: 2.2, atk: 0.01, rel: 0.2 }));
    }
    m.mel[b].forEach(([s, n, len]) => {
      const d = Math.min(len * eighth + m.mt.tail, 0.9), o = { a: m.mt.a, h: m.mt.h, dec: m.mt.dec, atk: 0.004, rel: 0.03 };
      P(t0 + s * eighth, n, d, o);
      if (m.octave) P(t0 + s * eighth, n + 12, d, { ...o, a: o.a * 0.5 }); // theme: doubled an octave up
    });
  });
  return fit(L, m.peak, 0);
}
const loops = {};
function music(mood, seconds) {
  if (!DEF[mood]) throw new Error(`Unknown mood "${mood}". Valid moods: ${MOODS.join(', ')}`);
  const L = loops[mood] || (loops[mood] = render(mood)), o = blank(seconds);
  for (let i = 0; i < o.length; i++) o[i] = L[i % L.length];
  return o;
}

// ---------- Mixer ----------
function mix(tl, loadVoice) {
  const N = Math.round(tl.total * SR), out = new Float32Array(N), say = new Uint8Array(N);
  const clamp = (s) => Math.max(0, Math.min(N, Math.round(s * SR)));
  const names = Object.keys(SFX);
  for (const s of tl.sfx || []) if (!SFX[s.name]) throw new Error(`Unknown sfx "${s.name}". Valid: ${names.join(', ')}`);
  for (const s of tl.says || []) { add(out, loadVoice(s.file), s.t0, 1); say.fill(1, clamp(s.t0), clamp(s.t1)); }
  for (const s of tl.sfx || []) add(out, SFX[s.name](), s.t, 0.45);
  // Duck curve: moving average (0.25s) of the voice flag gives smooth linear ramps.
  const h = Math.round(0.125 * SR), duck = new Float32Array(N);
  let sum = 0; for (let i = 0; i < h && i < N; i++) sum += say[i];
  for (let i = 0; i < N; i++) {
    duck[i] = 1 - 0.65 * sum / (2 * h);
    sum += (i + h < N ? say[i + h] : 0) - (i - h >= 0 ? say[i - h] : 0);
  }
  const ms = tl.music || [], F = Math.round(0.5 * SR);
  ms.forEach((e, k) => {
    if (e.mood === 'off') return;
    const a = clamp(e.t), b = k + 1 < ms.length ? clamp(ms[k + 1].t) : N;
    if (b <= a) return;
    const m = music(e.mood, (b - a) / SR);
    for (let i = 0; i < b - a; i++) out[a + i] += m[i] * 0.5 * duck[a + i] * Math.min(1, i / F, (b - a - i) / F);
  });
  let pk = 0; for (const v of out) pk = Math.max(pk, Math.abs(v));
  if (pk > 0.95) for (let i = 0; i < N; i++) out[i] *= 0.95 / pk;
  return out;
}

module.exports = { SR, readWav, writeWav, SFX, MOODS, music, mix };
