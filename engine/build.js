#!/usr/bin/env node
// One command builds an episode:  node engine/build.js <number> [--draft] [--sheet=t1,t2,..] [--from=s --to=s]
//   episodes/epNNN/episode.txt -> voices (cached) -> timeline -> audio mix -> parallel render -> mp4 + thumbnail + youtube.md
const fs = require('fs'), path = require('path'), os = require('os'), crypto = require('crypto');
const { spawnSync, spawn } = require('child_process');
const ROOT = path.join(__dirname, '..'), TTS = path.join(ROOT, 'cache/tts'), PY = path.join(ROOT, '.venv/bin/python');
const { parse, compile } = require('./parse');
const { makeRenderer } = require('./draw');
const { createCanvas } = require('@napi-rs/canvas');
const audio = require('./audio');

const args = process.argv.slice(2);
const flag = (n) => { const a = args.find((x) => x === '--' + n || x.startsWith('--' + n + '=')); return a ? (a.includes('=') ? a.split('=')[1] : true) : null; };
// --series=<folder> builds an episode of series/<folder>/ (own show.json + episodes/); without it, the Noodle show at the project root
const SER = flag('series') ? path.join(ROOT, 'series', String(flag('series'))) : ROOT, show = JSON.parse(fs.readFileSync(path.join(SER, 'show.json'), 'utf8'));
const run = (cmd, a, opt = {}) => { const r = spawnSync(cmd, a, { encoding: 'utf8', maxBuffer: 1 << 26, ...opt }); if (r.status !== 0) throw new Error(`${cmd} failed:\n${(r.stderr || r.error || '').toString().slice(-1500)}`); return r; };
const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

// text -> wav (44.1k mono), cached by content so unchanged lines are never regenerated
function speak(lines) {
  fs.mkdirSync(TTS, { recursive: true });
  const out = lines.map((l) => { const key = crypto.createHash('sha1').update([show.tts.model, l.voice, l.speed, l.pitch, l.text].concat(l.performance ? ['performance-v2'] : []).concat(l.tempo !== 1 ? [l.tempo] : []).join('|')).digest('hex').slice(0, 16); return { ...l, key, wav: path.join(TTS, key + '.wav'), raw: path.join(TTS, key + '.raw.wav') }; });
  const todo = out.filter((l, i) => !fs.existsSync(l.wav) && out.findIndex((o) => o.key === l.key) === i);
  if (!todo.length) return out;
  console.log(`voices: generating ${todo.length} new lines`);
  const jobs = path.join(TTS, `jobs-${process.pid}.json`), hf = path.join(ROOT, 'cache/hf');
  fs.writeFileSync(jobs, JSON.stringify({ model: show.tts.model, items: todo.map((l) => ({ text: l.text, voice: l.voice, speed: l.speed, performance: l.performance, out: l.raw })) }));
  const have = fs.existsSync(path.join(hf, 'hub', 'models--' + show.tts.model.replace('/', '--')));
  run(PY, [path.join(__dirname, 'tts.py'), jobs], { env: { ...process.env, HF_HOME: hf, ...(have ? { HF_HUB_OFFLINE: '1' } : {}) } });
  const trim = 'silenceremove=start_periods=1:start_threshold=-45dB';
  for (const l of todo) { // pitch shift (keeps tempo) is what makes the voices cute; then trim silence
    run('ffmpeg', ['-y', '-loglevel', 'error', '-i', l.raw, '-af', `asetrate=${Math.round(24000 * l.pitch)},aresample=44100,atempo=${(l.tempo / l.pitch).toFixed(4)},${trim},areverse,${trim},areverse`, '-ac', '1', '-ar', '44100', '-c:a', 'pcm_s16le', l.wav]);
    fs.unlinkSync(l.raw);
  }
  fs.unlinkSync(jobs);
  return out;
}

(async () => {
  if (flag('voices')) { // audition every voice so you can pick the cutest: writes voices/<Voice>-<pitch>.wav
    const dir = path.join(ROOT, 'voices'); fs.mkdirSync(dir, { recursive: true });
    const names = ['Bella', 'Jasper', 'Luna', 'Bruno', 'Rosie', 'Hugo', 'Kiki', 'Leo'], pitches = [1, 1.2, 1.35];
    const made = speak(names.flatMap((voice) => pitches.map((pitch) => ({ text: show.tts.sample, voice, speed: 1, pitch, tempo: 1 }))));
    made.forEach((m) => fs.copyFileSync(m.wav, path.join(dir, `${m.voice}-pitch${m.pitch}.wav`)));
    return console.log(`wrote ${made.length} samples to ${dir}. Set "voice" and "pitch" per character in show.json.`);
  }
  const num = args.find((a) => /^\d+$/.test(a));
  if (!num) throw new Error('usage: node engine/build.js <episode number> [--draft] [--sheet=t1,t2] [--from=s] [--to=s] | --voices');
  const id = 'ep' + String(num).padStart(3, '0'), dir = path.join(SER, 'episodes', id), bdir = path.join(dir, 'build'), odir = path.join(dir, 'output');
  fs.mkdirSync(bdir, { recursive: true }); fs.mkdirSync(odir, { recursive: true });
  const ep = parse(fs.readFileSync(path.join(dir, 'episode.txt'), 'utf8'), show), hd = ep.head;
  for (const k of ['title', 'description', 'tags']) if (!hd[k]) throw new Error(`episode.txt needs a "${k}:" line at the top`);
  const star = Object.keys(show.cast).find((k) => show.cast[k].rig);
  const wrap = (s) => parse(s, show).cmds;
  const intro = hd.intro ? hd.intro !== 'off' : show.intro !== false, mult = +hd.speed || 1, fast = hd.pace === 'fast';
  const cmds = [
    ...(intro ? wrap(`== title day\n> music theme\n> ${star} pop 430\n> wait 1.6\nnarrator: ${show.show}! ${hd.title}.\n> ${star} hop\n> wait 0.5`) : []),
    ...ep.cmds,
    ...(hd.ending === 'scene' ? [] : wrap(`== outro day\n> music theme\n> ${star} pop 760\n> wait 0.8\nnarrator: ${hd.outro || 'Thanks for watching! See you tomorrow, for a brand new story. Bye bye!'}\n> ${star} bounce\n> wait 1.2`)),
  ];

  // 1. voices ("letters: on" makes single capital letters be read as letter names, for alphabet songs)
  const LET = { A: 'ay', B: 'bee', C: 'see', D: 'dee', E: 'ee', F: 'eff', G: 'jee', H: 'aitch', I: 'eye', J: 'jay', K: 'kay', L: 'el', M: 'em', N: 'en', O: 'oh', P: 'pee', Q: 'cue', R: 'ar', S: 'ess', T: 'tee', U: 'you', V: 'vee', W: 'double you', X: 'ex', Y: 'why', Z: 'zee' };
  const spoken = (s) => { s = s.replace(/\.\.\./g, ','); return hd.letters === 'on' ? s.replace(/\b[A-Z]\b/g, (L) => LET[L]) : s; };
  const sayIdx = cmds.map((c, i) => (c.type === 'say' ? i : -1)).filter((i) => i >= 0);
  const voiced = speak(sayIdx.map((i) => { const k = show.cast[cmds[i].who]; if (hd.delivery === 'tour') {
      const role = show.tourVoices[cmds[i].who], mood = cmds[i].mood;
      const pace = {think:0.94, sad:0.91, surprised:1.06, joy:1.035}[mood] || 1;
      return {text: spoken(cmds[i].text), voice:role.voice, speed:+(role.speed*pace*mult).toFixed(2), pitch:1, tempo:1, performance:true};
    }
    return { text: spoken(cmds[i].text), voice: k.voice, speed: +((k.speed || 1) * mult).toFixed(2), pitch: k.pitch || 1, tempo: k.tempo || 1 }; }));
  const durs = {}, pcm = {};
  sayIdx.forEach((i, j) => {
    const b = audio.readWav(voiced[j].wav); let pk = 0; for (const v of b) pk = Math.max(pk, Math.abs(v));
    const g = pk ? 0.85 / pk : 1; for (let q = 0; q < b.length; q++) b[q] *= g;
    pcm[voiced[j].wav] = b; durs[i] = b.length / audio.SR;
  });

  // 2. timeline (+ per-frame loudness of each line, which drives the mouths)
  const tl = compile(cmds, show, durs, fast ? [0.12, 0.25] : [0.3, 0.45], +hd.beat || 0); tl.fps = show.fps; tl.head = hd; tl.show = show;
  for (const s of tl.says) {
    s.file = voiced[sayIdx.indexOf(s.i)].wav;
    const b = pcm[s.file], hop = audio.SR / tl.fps, e = [];
    for (let k = 0; k * hop < b.length; k++) { let sum = 0; const a = Math.floor(k * hop), z = Math.min(b.length, Math.floor((k + 1) * hop)); for (let q = a; q < z; q++) sum += b[q] * b[q]; e.push(Math.sqrt(sum / Math.max(1, z - a))); }
    const mx = Math.max(...e, 0.001); s.env = e.map((v) => Math.min(9, Math.round(Math.pow(v / mx, 0.6) * 9))).join('');
  }
  if (hd.thumb && !tl.says.some((q) => q.text.toLowerCase().includes(hd.thumb.toLowerCase()))) throw new Error(`thumb: no spoken line contains "${hd.thumb}"`); // checked early so --sheet catches it too
  const tlPath = path.join(bdir, 'timeline.json'); fs.writeFileSync(tlPath, JSON.stringify(tl));
  const words = tl.says.reduce((n, s) => n + s.text.split(/\s+/).length, 0);
  console.log(`${id} "${hd.title}": ${clock(tl.total)} long, ${tl.scenes.length} scenes, ${tl.says.length} lines, ${words} words`);

  // quick look: contact sheet of stills, no video
  if (flag('sheet')) {
    const times = String(flag('sheet')).split(',').map(Number), cols = Math.min(3, times.length), cw = 640, ch = 360;
    const sheet = createCanvas(cw * cols, ch * Math.ceil(times.length / cols)), sx = sheet.getContext('2d'), cv = createCanvas(cw, ch), R = makeRenderer(tl, show, cw / 1920);
    times.forEach((t, i) => { R.frame(cv.getContext('2d'), t); sx.drawImage(cv, (i % cols) * cw, Math.floor(i / cols) * ch); });
    fs.writeFileSync(path.join(bdir, 'sheet.png'), sheet.toBuffer('image/png'));
    return console.log('sheet:', path.join(bdir, 'sheet.png'));
  }

  const slug = hd.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const video = path.join(odir, `${id}-${slug}${flag('draft') ? '-draft' : ''}.mp4`);
  if (!flag('meta') && !flag('thumb')) {
  // 3. audio
  const wav = path.join(bdir, 'audio.wav'); audio.writeWav(wav, audio.mix(tl, (f) => pcm[f]));

  // 4. video: split the frames across CPU cores, then join
  const K = flag('draft') ? 0.5 : 1, fps = tl.fps, f0 = Math.floor((+flag('from') || 0) * fps), f1 = Math.min(Math.ceil(tl.total * fps), flag('to') ? Math.ceil(+flag('to') * fps) : Infinity);
  const nW = Math.max(1, Math.min(hd.delivery === "tour" ? 4 : 8, os.cpus().length - 2)), per = Math.ceil((f1 - f0) / nW), parts = [], t0 = Date.now();
  await Promise.all([...Array(nW)].map((_, w) => {
    const a = f0 + w * per, b = Math.min(f1, a + per); if (a >= b) return null;
    parts[w] = path.join(bdir, `part${w}.mp4`);
    return new Promise((res, rej) => spawn(process.execPath, [path.join(__dirname, 'worker.js'), tlPath, a, b, K, parts[w]], { stdio: ['ignore', 'inherit', 'inherit'] }).on('exit', (c) => (c ? rej(new Error('render worker failed')) : res())));
  }));
  const list = path.join(bdir, 'parts.txt'); fs.writeFileSync(list, parts.filter(Boolean).map((p) => `file '${p}'`).join('\n'));
  run('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', list, '-ss', String(f0 / fps), '-i', wav, '-c:v', 'copy', '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-ar', '48000', '-c:a', 'aac', '-b:a', '192k', '-ac', '2', '-shortest', '-movflags', '+faststart', video]);
  parts.filter(Boolean).forEach((p) => fs.unlinkSync(p)); fs.unlinkSync(list);
  console.log(`video: ${video}  (rendered in ${Math.round((Date.now() - t0) / 1000)}s)`);

  }

  // 5. thumbnail + everything YouTube asks for (--thumb redoes only the thumbnail, --meta the thumbnail and youtube.md)
  // a real moment from THIS episode with the title in big letters, so no two thumbnails look alike.
  // Header "thumb: <part of a spoken line>" picks the moment; "thumbtext:" overrides the words.
  const story = tl.says.filter((s) => { const q = tl.scenes.find((z) => s.t0 < z.t1); return q && !['title', 'outro'].includes(q.place); });
  const want = hd.thumb && story.find((s) => s.text.toLowerCase().includes(hd.thumb.toLowerCase()));
  if (hd.thumb && !want) throw new Error(`thumb: no spoken line contains "${hd.thumb}"`);
  const pick = want || story[Math.floor(story.length * 0.45)], thumb = `${id}-thumbnail.png`;
  const th = createCanvas(1280, 720), x = th.getContext('2d'), F = (z) => `${z}px "Lilita", "Arial Rounded MT Bold", sans-serif`;
  makeRenderer(tl, show, 1280 / 1920).frame(x, pick.t0 + (pick.t1 - pick.t0) * 0.7, true);
  const txt = (hd.thumbtext || hd.title).replace(/:/g, ''), tw = txt.split(/\s+/), acc = ['#e8433f', '#2f9bff', '#ff6fb0', '#3fae49', '#ff8a1c', '#9b6bff'][+num % 6];
  x.font = F(100); let lines = [txt], size = Math.min(112, 118000 / x.measureText(txt).width);
  if (size < 78 && tw.length > 1) { // too long for one line: split into two balanced lines
    let best = 1, bd = 1e9; for (let i = 1; i < tw.length; i++) { const d = Math.abs(x.measureText(tw.slice(0, i).join(' ')).width - x.measureText(tw.slice(i).join(' ')).width); if (d < bd) { bd = d; best = i; } }
    lines = [tw.slice(0, best).join(' '), tw.slice(best).join(' ')]; size = Math.min(88, 118000 / Math.max(...lines.map((l) => x.measureText(l).width)));
  }
  x.save(); x.translate(640, 0); x.rotate(-0.02); x.textAlign = 'center'; x.lineJoin = 'round'; x.font = F(size);
  lines.forEach((l, i) => { const y = size * 0.95 + 16 + i * size * 1.02; x.lineWidth = size * 0.22; x.strokeStyle = acc; x.strokeText(l, 5, y + 7); x.strokeStyle = '#2b2140'; x.strokeText(l, 0, y); x.fillStyle = i ? '#fff27a' : '#fff'; x.fillText(l, 0, y); });
  x.restore(); x.font = F(32); x.textAlign = 'left'; x.lineJoin = 'round';
  const bw = x.measureText(show.show).width + 48; x.beginPath(); x.roundRect(22, 650, bw, 50, 25); x.fillStyle = acc; x.fill(); x.lineWidth = 5; x.strokeStyle = '#2b2140'; x.stroke(); x.fillStyle = '#fff'; x.fillText(show.show, 46, 686);
  fs.writeFileSync(path.join(odir, thumb), th.toBuffer('image/png'));
  if (flag('thumb')) return console.log('thumbnail:', path.join(odir, thumb));
  const tags = hd.tags.split(',').map((s) => s.trim()).filter(Boolean), chapters = tl.scenes.filter((s) => s.label).map((s) => `${clock(s.t0)} ${s.label}`);
  const hash = [...(show.channel ? ['#' + show.channel.replace(/\s+/g, '')] : []), '#' + show.show.replace(/\s+/g, ''), '#KidsCartoon', '#CartoonForKids', '#BedtimeStory'].join(' ');
  fs.writeFileSync(path.join(odir, 'youtube.md'), `# ${show.show} · Episode ${+num}: ${hd.title}

Length: ${clock(tl.total)} · Video: \`${path.basename(video)}\` · Thumbnail: \`${thumb}\`

## Title
\`\`\`
${hd.title} | ${show.show} | ${hd.suffix || 'Funny Cartoon for Kids'}
\`\`\`

## Description
\`\`\`
${hd.description}
${hd.moral ? `\nToday's little lesson: ${hd.moral}\n` : ''}
${chapters.length > 2 ? [...(intro ? ['0:00 Hello!'] : []), ...chapters].join('\n') + '\n\n' : ''}${show.blurb}

${show.channelLine || `A new episode every day on ${show.channel || show.show}. Subscribe so you never miss a story!`}

${hash}
\`\`\`

## Tags
\`\`\`
${tags.join(', ')}
\`\`\`

## Upload settings
- Audience: **Yes, it's made for kids**
- Category: Film & Animation
- Video language: English
- Altered content: No (it is clearly a cartoon, nothing realistic)
- Playlist: ${show.show} - All Episodes
- Comments are switched off automatically by YouTube on made-for-kids videos
`);
  console.log('youtube:', path.join(odir, 'youtube.md'));
})().catch((e) => { console.error('BUILD FAILED: ' + e.message); process.exit(1); });
