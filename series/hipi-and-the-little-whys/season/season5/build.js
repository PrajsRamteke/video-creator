#!/usr/bin/env node
// Season 5 build: previews go through the toon engine; the full build adds speech, ducking, two-pass loudness and checks.
//   node build.js 1 [--sheet=auto|t,t] [--strip=a,b] [--at=t] [--marks] [--check] [--audio] [--draft --from=a --to=b] [--verify]
const fs = require('fs'), path = require('path'), os = require('os'), { spawnSync, spawn } = require('child_process');
const TOON = path.join(__dirname, '../../../../engine/toon'), { load } = require(TOON + '/load'), { FPS } = require(TOON + '/core'), sound = require(TOON + '/sound'), { entState, camAt } = require(TOON + '/stage');
const args = process.argv.slice(2), num = args.find(a => /^\d+$/.test(a)) || '1', flag = n => { const a = args.find(x => x === '--' + n || x.startsWith('--' + n + '=')); return a && (a.includes('=') ? a.slice(a.indexOf('=') + 1) : true); };
const id = 'ep' + num.padStart(3, '0'), dir = path.join(__dirname, 'episodes', id), bdir = dir + '/build', odir = dir + '/output', SR = sound.SR;
fs.mkdirSync(bdir, { recursive: true }); fs.mkdirSync(odir, { recursive: true });
const run = (c, a, o = {}) => { const r = spawnSync(c, a, { encoding: 'utf8', maxBuffer: 1 << 28, ...o }); if (r.status !== 0) throw new Error(`${c} failed\n${String(r.stderr).slice(-1500)}`); return r; };
const stamp = s => { const m = Math.round(s * 1000), p = (n, k) => String(n).padStart(k, '0'); return `${p(Math.floor(m / 36e5), 2)}:${p(Math.floor(m / 6e4) % 60, 2)}:${p(Math.floor(m / 1000) % 60, 2)},${p(m % 1000, 3)}`; };

// Is every speaking face whole, and clear of the caption area?
function framing(E) {
  const bad = [];
  for (const s of E.speech) { if (!s.who || s.off) continue; for (const k of [.08, .35, .65, .95]) {
    const t = s.t + s.dur * k; let cut = E.cuts[0]; for (const c of E.cuts) if (c.t <= t) cut = c; if (cut.sc !== s.sc || s.who.sc !== s.sc || cut.sc.place === 'endcard' || s.who.v('x', t) < -2000 || (E.insert ? [E.insert] : []).concat(E.inserts || []).some(([a, b]) => t >= a && t < b)) continue; // the end card draws its own cast; one insert is of a sock
    const cam = camAt(cut.sc, t), st = entState(cut.sc, s.who, t, null), ca = Math.cos(cam.rot), sa = Math.sin(cam.rot), scr = n => { const p = st.M.pt(...st.anch[n]), x = (p[0] - cam.cx) * cam.zoom, y = (p[1] - cam.cy) * cam.zoom; return [960 + x * ca - y * sa, 540 + x * sa + y * ca]; };
    if (st.alpha < .5) continue; const L = scr('cheekL'), R = scr('cheekR'), top = scr('crown'), chin = scr('chin'), why = [];
    if (Math.min(L[0], R[0]) < 12 || Math.max(L[0], R[0]) > 1908) why.push('face cut at the side'); if (top[1] < -30) why.push('head cut at the top'); if (chin[1] > 930) why.push('chin in the caption area');
    for (const h of ['handL', 'handR']) { const p = scr(h), v = h === 'handL' ? 'L' : 'R'; if ((st.val('arm' + v) > 45 || st.val('ik' + v) > .5) && p[1] > 930) why.push('gesture in the caption area'); }
    if (why.length) bad.push(`${t.toFixed(2)}s ${s.id}: ${[...new Set(why)].join(', ')}`);
  } } return bad;
}
function readWav(f) { const b = run('ffmpeg', ['-v', 'error', '-i', f, '-ac', '1', '-ar', String(SR), '-f', 'f32le', '-'], { encoding: 'buffer' }).stdout; return new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + (b.length & ~3))); }
function mix(E) {
  const N = Math.round(E.total * SR), M = sound.mix(Object.assign(Object.create(Object.getPrototypeOf(E)), E, { sfxs: [] })), F = sound.mix(Object.assign(Object.create(Object.getPrototypeOf(E)), E, { musics: [] }));
  const VL = new Float32Array(N), VR = new Float32Array(N), env = new Float32Array(N);
  for (const s of E.speech) { if (!s.file) continue; const x = readWav(s.file), a = Math.round(s.t * SR), far = s.off ? .55 : 1; let px = s.x; if (px === undefined) { px = 960; if (s.who) { const st = entState(s.sc, s.who, s.t, null), c = camAt(s.sc, s.t); px = 960 + (st.x - c.cx) * c.zoom; } } const pan = Math.max(-.35, Math.min(.35, (px - 960) / 2600)), gl = Math.cos((pan + 1) * Math.PI / 4) * 1.414 * s.gain, gr = Math.sin((pan + 1) * Math.PI / 4) * 1.414 * s.gain; let lp = 0;
    for (let i = 0; i < x.length && a + i < N; i++) { lp += .16 * (x[i] - lp); const v = s.off ? lp * 1.25 * far : x[i]; VL[a + i] += v * gl; VR[a + i] += v * gr; for (const [d, g] of [[.031, .05], [.047, .035]]) { const j = a + i + Math.round(d * SR); if (j < N) { VL[j] += v * g; VR[j] += v * g * .8; } } } }
  let e = 0; const up = 1 - Math.exp(-1 / (.03 * SR)), dn = 1 - Math.exp(-1 / (.42 * SR)); for (let i = 0; i < N; i++) { const a = Math.min(1, Math.abs(VL[i] + VR[i]) * 9); e += (a > e ? up : dn) * (a - e); env[i] = Math.min(1, e * 1.7); }
  const L = new Float32Array(N), R = new Float32Array(N), look = Math.round(.06 * SR); for (let i = 0; i < N; i++) { const q = env[Math.min(N - 1, i + look)], m = 1.4 * (1 - .56 * q), f = .74 * (1 - .32 * q); L[i] = VL[i] * 1.75 + M.L[i] * m + F.L[i] * f; R[i] = VR[i] * 1.75 + M.R[i] * m + F.R[i] * f; }
  for (let i = 0; i < N; i++) { L[i] = Math.tanh(L[i] * .8); R[i] = Math.tanh(R[i] * .8); }
  const db = (A, on) => { let s = 0, n = 0; for (let i = 0; i < N; i += 7) if ((env[i] > .5) === on) { s += A[i] * A[i]; n++; } return n ? (10 * Math.log10(s / n + 1e-12)) : -99; }; const duckd = new Float32Array(N); for (let i = 0; i < N; i++) duckd[i] = M.L[i] * 1.4 * (1 - .56 * env[i]); const v2 = VL.map(x => x * 1.75);
  console.log(`levels while someone speaks: voice ${db(v2, true).toFixed(1)} dB, music ${db(duckd, true).toFixed(1)} dB; music between lines ${db(duckd, false).toFixed(1)} dB`);
  const raw = bdir + '/mix.wav'; sound.writeWav(raw, L, R); sound.writeWav(bdir + '/voice.wav', VL, VR); return raw;
}
function master(raw, out) { const I = `loudnorm=I=${-16}:TP=-1.8:LRA=11`, m = JSON.parse(/\{[^{}]*\}/.exec(run('ffmpeg', ['-hide_banner', '-nostats', '-i', raw, '-af', I + ':print_format=json', '-f', 'null', '-']).stderr.trim())[0]); run('ffmpeg', ['-y', '-v', 'error', '-i', raw, '-af', `${I}:measured_I=${m.input_i}:measured_TP=${m.input_tp}:measured_LRA=${m.input_lra}:measured_thresh=${m.input_thresh}:offset=${m.target_offset}:linear=true,aresample=192000,alimiter=limit=0.78:attack=2:release=60:level=false:latency=true`, '-ar', '48000', out]); }
function verify(E, video) {
  const p = JSON.parse(run('ffprobe', ['-v', 'error', '-show_streams', '-show_format', '-of', 'json', video]).stdout), v = p.streams.find(s => s.codec_type === 'video'), a = p.streams.find(s => s.codec_type === 'audio'), fail = [], ok = (c, m) => { console.log((c ? 'ok    ' : 'FAIL  ') + m); if (!c) fail.push(m); };
  ok(v.width === 1920 && v.height === 1080 && v.r_frame_rate === FPS + '/1', `${v.width}x${v.height} at ${v.r_frame_rate}`); ok(+v.nb_frames === Math.ceil(E.total * FPS - 1e-6), `${v.nb_frames} frames for ${E.total.toFixed(2)} s`); ok(Math.abs(v.duration - a.duration) < .08, `picture ${(+v.duration).toFixed(2)} s, sound ${(+a.duration).toFixed(2)} s`);
  const eb = run('ffmpeg', ['-hide_banner', '-nostats', '-i', video, '-vn', '-af', 'ebur128=peak=true', '-f', 'null', '-']).stderr, I = +/I:\s+(-?[\d.]+) LUFS\s+Threshold/.exec(eb.slice(eb.lastIndexOf('Summary')))[1], TP = +/Peak:\s+(-?[\d.]+)/.exec(eb.slice(eb.lastIndexOf('Summary')))[1]; ok(Math.abs(I + 16) <= .7, `loudness ${I} LUFS`); ok(TP <= -1, `true peak ${TP} dBTP`);
  const m = readWav(video); let worst = [1, '']; for (const s of E.speech) { const x = readWav(s.file), o = Math.round(s.t * SR); let xy = 0, xx = 0, yy = 0; for (let i = 0; i < x.length; i += 2) { const y = m[o + i] || 0; xy += x[i] * y; xx += x[i] * x[i]; yy += y * y; } const r = xy / Math.sqrt(xx * yy + 1e-12); if (!s.off && Math.abs(r) < worst[0]) worst = [Math.abs(r), s.id]; } ok(worst[0] > .3, `every line sits on its cue in the final mix (lowest match ${worst[0].toFixed(2)}, ${worst[1]})`);
  const bad = framing(E); ok(!bad.length, `framing: ${bad.length} problems`); bad.slice(0, 20).forEach(b => console.log('        ' + b)); run('ffmpeg', ['-v', 'error', '-xerror', '-i', video, '-f', 'null', '-']); ok(true, 'whole file decodes'); if (fail.length) process.exitCode = 1;
}
(async () => {
  const pass = ['sheet', 'strip', 'at', 'thumb'].some(flag), eng = a => run(process.execPath, [TOON + '/build.js', num, '--series=hipi-and-the-little-whys/season/season5', ...a], { stdio: 'inherit' }); if (pass) return eng(args.filter(a => a !== num));
  const { E, ep } = load(dir + '/episode.js'), slug = ep.title.toLowerCase().replace(/'/g, '').replace(/[^a-z0-9]+/g, '-'), video = `${odir}/${id}-${slug}.mp4`;
  console.log(`${id} "${ep.title}" ${Math.floor(E.total / 60)}:${String(Math.round(E.total % 60)).padStart(2, '0')}, ${E.speech.length} lines, ${E.sfxs.length} sounds, ${E.musics.length} music cues, ${E.cuts.length} scene cuts`);
  if (flag('marks')) return console.log([...E.marks.map(m => [m.t, '# ' + m.label]), ...E.speech.map(s => [s.t, `${s.id} ${s.dur.toFixed(1)}s ${s.text}`])].sort((a, b) => a[0] - b[0]).map(([t, l]) => t.toFixed(2).padStart(7) + '  ' + l).join('\n'));
  if (flag('check')) { const b = framing(E); console.log(b.length ? b.join('\n') : 'framing ok'); return; }
  if (flag('verify')) return verify(E, video);
  const srt = odir + '/captions.en.srt'; fs.writeFileSync(srt, E.speech.map((s, i) => `${i + 1}\n${stamp(s.t)} --> ${stamp(s.t + s.dur + .12)}\n${s.text}\n`).join('\n'));
  const wav = bdir + '/master.wav'; master(mix(E), wav); if (flag('audio')) return console.log(wav);
  if (flag('remix')) { const tmp = bdir + '/remix.mp4'; run('ffmpeg', ['-y', '-v', 'error', '-i', video, '-i', wav, '-map', '0:v', '-map', '1:a', '-map', '0:s?', '-c', 'copy', '-c:a', 'aac', '-b:a', '256k', '-metadata:s:s:0', 'language=eng', '-movflags', '+faststart', tmp]); fs.renameSync(tmp, video); return verify(E, video); } // new sound on the picture already rendered
  const k = flag('draft') ? .5 : 1, f0 = Math.floor((+flag('from') || 0) * FPS), f1 = Math.min(Math.ceil(E.total * FPS - 1e-6), flag('to') ? Math.ceil(+flag('to') * FPS) : 1e9), n = +process.env.WORKERS || Math.min(7, Math.max(1, os.cpus().length - 2)), size = 150, jobs = [], parts = []; for (let a = f0, i = 0; a < f1; a += size, i++) { parts[i] = `${bdir}/part${i}.mp4`; jobs.push([i, a, Math.min(f1, a + size)]); } const t0 = Date.now(); let done = 0;
  await Promise.all([...Array(n)].map(async () => { for (let j; (j = jobs.shift());) { await new Promise((res, rej) => spawn(process.execPath, [TOON + '/worker.js', dir + '/episode.js', j[1], j[2], k, parts[j[0]]].map(String), { stdio: ['ignore', 'inherit', 'inherit'] }).on('exit', c => (c ? rej(new Error('worker failed at frame ' + j[1])) : res()))); console.log(`${++done}/${parts.length} ${Math.round((Date.now() - t0) / 1000)}s`); } }));
  const list = bdir + '/parts.txt', target = flag('draft') || flag('from') || flag('to') ? bdir + '/draft.mp4' : video; fs.writeFileSync(list, parts.map(p => `file '${p}'`).join('\n')); const partial = f0 > 0 || flag('to');
  run('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', list, '-ss', String(f0 / FPS), ...(partial ? ['-t', String((f1 - f0) / FPS)] : []), '-i', wav, ...(partial ? [] : ['-i', srt]), '-map', '0:v', '-map', '1:a', ...(partial ? [] : ['-map', '2:s', '-c:s', 'mov_text', '-metadata:s:s:0', 'language=eng']), '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-movflags', '+faststart', target]); parts.forEach(p => fs.unlinkSync(p)); console.log('video:', target); if (target === video) verify(E, video);
})().catch(e => { console.error(e.stack); process.exit(1); });
