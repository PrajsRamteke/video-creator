// Renders frames [a, b) of a timeline and pipes raw pixels into ffmpeg. Spawned by build.js, one per CPU core.
const fs = require('fs'), path = require('path');
const { spawn } = require('child_process'), { once } = require('events');
const { createCanvas } = require('@napi-rs/canvas');
const { makeRenderer } = require('./draw');
const [tlPath, a, b, K, out] = process.argv.slice(2);
const tl = JSON.parse(fs.readFileSync(tlPath, 'utf8')), show = tl.show;
const w = Math.round((1920 * K) / 2) * 2, h = Math.round((1080 * K) / 2) * 2, cv = createCanvas(w, h), ctx = cv.getContext('2d'), R = makeRenderer(tl, show, w / 1920);
const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${w}x${h}`, '-r', String(tl.fps), '-i', '-',
  '-c:v', 'libx264', ...(tl.head?.delivery === 'tour' ? ['-threads','2'] : []), '-preset', 'veryfast', '-crf', '19', '-pix_fmt', 'yuv420p', '-r', String(tl.fps), out], { stdio: ['pipe', 'inherit', 'inherit'] });
(async () => {
  for (let f = +a; f < +b; f++) {
    R.frame(ctx, f / tl.fps);
    if (!ff.stdin.write(Buffer.from(cv.data()))) await once(ff.stdin, 'drain');
  }
  ff.stdin.end(); const [code] = await once(ff, 'exit'); process.exit(code || 0);
})().catch((e) => { console.error(e); process.exit(1); });
