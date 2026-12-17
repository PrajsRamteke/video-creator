#!/usr/bin/env node
// Builds one episode of a toon series:  node engine/toon/build.js <number> --series=<folder> [options]
//   --sheet=auto | --sheet=24 | --sheet=1.5,3,10   contact sheet of stills (build/sheet.png), no video
//   --strip=12,16[,18]                            18 stills between 12 s and 16 s (to check a movement)
//   --at=12.4                                     one full-size frame (build/frame.png)
//   --draft                                       half-size video, fast      --from=10 --to=25   only part of it
//   --thumb                                       only redo the thumbnail    --marks             list E.mark() times
const fs = require('fs'), path = require('path'), os = require('os');
const { spawnSync, spawn } = require('child_process');
const { createCanvas } = require('@napi-rs/canvas');
const { load } = require('./load'), { makeRenderer } = require('./render'), { FPS } = require('./core'), K = require('./kit'), sound = require('./sound');
const ROOT = path.join(__dirname, '../..'), args = process.argv.slice(2);
const flag = (n) => { const a = args.find((x) => x === '--' + n || x.startsWith('--' + n + '=')); return a ? (a.includes('=') ? a.slice(a.indexOf('=') + 1) : true) : null; };
const run = (cmd, a) => { const r = spawnSync(cmd, a, { encoding: 'utf8', maxBuffer: 1 << 26 }); if (r.status !== 0) throw new Error(`${cmd} failed:\n${(r.stderr || r.error || '').toString().slice(-1500)}`); return r; };
const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

(async () => {
  const num = args.find((a) => /^\d+$/.test(a)), series = flag('series');
  if (!num || !series) throw new Error('usage: node engine/toon/build.js <episode number> --series=<folder> [--sheet=auto] [--strip=a,b] [--at=t] [--draft] [--from=s --to=s] [--thumb] [--marks]');
  const id = 'ep' + String(num).padStart(3, '0'), dir = path.join(ROOT, 'series', String(series), 'episodes', id), file = path.join(dir, 'episode.js'), bdir = path.join(dir, 'build'), odir = path.join(dir, 'output');
  fs.mkdirSync(bdir, { recursive: true }); fs.mkdirSync(odir, { recursive: true });
  const { E, ep, show } = load(file), total = E.total;
  for (const k of ['title', 'description', 'tags']) if (!ep[k]) throw new Error(`episode.js needs "${k}"`);
  console.log(`${id} "${ep.title}": ${clock(total)} (${total.toFixed(1)} s), ${E.scenes.length} scenes, ${E.sfxs.length} sounds, ${E.musics.length} music cues`);
  if (flag('marks')) console.log(E.marks.map((m) => `${m.t.toFixed(2).padStart(7)}  ${m.label}`).join('\n'));
  if (flag('marks') && !flag('sheet') && !flag('strip') && !flag('at') && !flag('audio') && !flag('draft') && !flag('thumb')) return;

  const stills = (times, name, cols = 6, cw = 480) => {
    const ch = cw * 9 / 16, R = makeRenderer(E, cw / 1920), cv = createCanvas(R.w, R.h), sheet = createCanvas(cw * Math.min(cols, times.length), ch * Math.ceil(times.length / cols)), sx = sheet.getContext('2d');
    times.forEach((t, i) => { R.frame(cv.getContext('2d'), t); const x = (i % cols) * cw, y = Math.floor(i / cols) * ch; sx.drawImage(cv, x, y); K.text(sx, t.toFixed(2), x + 44, y + 18, 22, '#fff', '#000', 5); });
    const out = path.join(bdir, name); fs.writeFileSync(out, sheet.toBuffer('image/png')); console.log(name + ':', out);
  };
  if (flag('sheet')) { const s = String(flag('sheet')), n = s === 'auto' || s === 'true' ? 24 : /^\d+$/.test(s) && !s.includes(',') && +s > 0 && Number.isInteger(+s) && s.length <= 2 ? +s : 0; return stills(n ? [...Array(n)].map((_, i) => ((i + 0.5) / n) * total) : s.split(',').map(Number), 'sheet.png'); }
  if (flag('strip')) { const [a, b, n = 18] = String(flag('strip')).split(',').map(Number); return stills([...Array(n)].map((_, i) => a + ((b - a) * i) / (n - 1)), 'strip.png'); }
  if (flag('at')) { const R = makeRenderer(E, 1), cv = createCanvas(R.w, R.h); R.frame(cv.getContext('2d'), +flag('at')); const out = path.join(bdir, 'frame.png'); fs.writeFileSync(out, cv.toBuffer('image/png')); return console.log('frame:', out); }

  const slug = ep.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), video = path.join(odir, `${id}-${slug}${flag('draft') ? '-draft' : ''}.mp4`);
  if (!flag('thumb')) {
    const t0 = Date.now(), wav = path.join(bdir, 'audio.wav'), m = sound.mix(E); sound.writeWav(wav, m.L, m.R); console.log(`audio: mixed in ${Math.round((Date.now() - t0) / 1000)}s`);
    if (flag('audio')) return console.log('audio:', wav);
    const k = flag('draft') ? 0.5 : 1, f0 = Math.floor((+flag('from') || 0) * FPS), f1 = Math.min(Math.ceil(total * FPS), flag('to') ? Math.ceil(+flag('to') * FPS) : Infinity);
    const nW = Math.max(1, Math.min(7, os.cpus().length - 2)), per = Math.ceil((f1 - f0) / nW), parts = [], t1 = Date.now();
    await Promise.all([...Array(nW)].map((_, w) => { const a = f0 + w * per, b = Math.min(f1, a + per); if (a >= b) return null; parts[w] = path.join(bdir, `part${w}.mp4`); return new Promise((res, rej) => spawn(process.execPath, [path.join(__dirname, 'worker.js'), file, a, b, k, parts[w]], { stdio: ['ignore', 'inherit', 'inherit'] }).on('exit', (c) => (c ? rej(new Error('render worker failed')) : res()))); }));
    const list = path.join(bdir, 'parts.txt'); fs.writeFileSync(list, parts.filter(Boolean).map((p) => `file '${p}'`).join('\n'));
    run('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', list, '-ss', String(f0 / FPS), '-i', wav, '-c:v', 'copy', '-af', `loudnorm=I=${show.loud || -15}:TP=-1.5:LRA=11`, '-ar', '48000', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', video]);
    parts.filter(Boolean).forEach((p) => fs.unlinkSync(p)); fs.unlinkSync(list);
    console.log(`video: ${video}  (rendered in ${Math.round((Date.now() - t1) / 1000)}s)`);
    if (flag('from') || flag('to')) return;
  }
  // thumbnail: a real moment of this episode (thumb.t), optionally zoomed (thumb.zoom, thumb.x, thumb.y = centre in 1920x1080 screen pixels), with big words
  const th = ep.thumb || {}, R = makeRenderer(E, 1), big = createCanvas(R.w, R.h); R.frame(big.getContext('2d'), th.t === undefined ? total * 0.45 : th.t);
  const tc = createCanvas(1280, 720), x = tc.getContext('2d'), z = th.zoom || 1, sw = 1920 / z, sh = 1080 / z, cx = Math.max(sw / 2, Math.min(1920 - sw / 2, th.x === undefined ? 960 : th.x)), cy = Math.max(sh / 2, Math.min(1080 - sh / 2, th.y === undefined ? 540 : th.y));
  x.drawImage(big, cx - sw / 2, cy - sh / 2, sw, sh, 0, 0, 1280, 720);
  const words = String(th.text || ep.title).toUpperCase().split('|'), pos = th.pos || ['top', 'bottom', 'left', 'right'][+num % 4], pal = [['#ffd633', '#ff4f6d'], ['#ffffff', '#2f9bff'], ['#8be36a', '#7a3cff'], ['#ff8a3d', '#1d2f6f'], ['#ff7ad1', '#10131f']][+num % 5], cols = th.colors || pal;
  x.font = `100px ${K.FONT}`; const side = pos === 'left' || pos === 'right', maxW = side ? 560 : 1180, size = Math.min(th.size || (side ? 130 : 150), ...words.map((w) => (100 * maxW) / x.measureText(w).width));
  const bx = pos === 'left' ? 330 : pos === 'right' ? 950 : 640, by = pos === 'top' ? size * 0.62 + 22 : pos === 'bottom' ? 720 - size * (words.length - 0.42) - 22 : 360 - (words.length - 1) * size * 0.5;
  words.forEach((w, i) => { const y = by + i * size * 1.0, r = (th.tilt === undefined ? -0.04 : th.tilt) * (i % 2 ? -1 : 1); K.text(x, w, bx + 7, y + 9, size, cols[1], cols[1], size * 0.26, r); K.text(x, w, bx, y, size, i % 2 ? '#ffffff' : cols[0], '#10131f', size * 0.2, r); });
  const badge = (show.show || '').toUpperCase(); x.font = `38px ${K.FONT}`; const bw = x.measureText(badge).width + 56, bxx = pos === 'left' || pos === 'bottom' ? 1280 - bw - 22 : 22, byy = pos === 'bottom' ? 22 : 720 - 82; x.beginPath(); x.roundRect(bxx, byy, bw, 60, 30); x.fillStyle = cols[1]; x.fill(); x.lineWidth = 6; x.strokeStyle = '#10131f'; x.stroke(); K.text(x, badge, bxx + bw / 2, byy + 32, 38, '#fff', null);
  const thumb = `${id}-thumbnail.png`; fs.writeFileSync(path.join(odir, thumb), tc.toBuffer('image/png')); console.log('thumbnail:', path.join(odir, thumb));
  const tags = ep.tags.split(',').map((s) => s.trim()).filter(Boolean), hash = [...(show.channel ? ['#' + show.channel.replace(/\s+/g, '')] : []), '#' + (show.show || '').replace(/[^A-Za-z]+/g, ''), '#FunnyCartoon', '#CartoonForKids', '#NoDialogue'].join(' ');
  fs.writeFileSync(path.join(odir, 'youtube.md'), `# ${show.show} · Episode ${+num}: ${ep.title}\n\nLength: ${clock(total)} · Video: \`${path.basename(video)}\` · Thumbnail: \`${thumb}\`\n\n## Title\n\`\`\`\n${ep.title} | ${show.show} | ${ep.suffix || `Funny Cartoon for Kids - E${String(+num).padStart(2, '0')}`}\n\`\`\`\n\n## Description\n\`\`\`\n${ep.description}\n\n${show.blurb || ''}\n\nNo words, just laughs: kids everywhere can enjoy it. Subscribe to ${show.channel || show.show} for a new episode!\n\n${hash}\n\`\`\`\n\n## Tags\n\`\`\`\n${tags.join(', ')}\n\`\`\`\n\n## Upload settings\n- Audience: **Yes, it's made for kids**\n- Category: Film & Animation\n- Video language: No linguistic content (or English)\n- Altered content: No (it is clearly a cartoon)\n- Playlist: ${show.show} - All Episodes\n`);
  console.log('youtube:', path.join(odir, 'youtube.md'));
})().catch((e) => { console.error('BUILD FAILED: ' + (e.stack || e.message)); process.exit(1); });
