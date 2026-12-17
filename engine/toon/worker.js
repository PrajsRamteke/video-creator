// Renders frames [a, b) of an episode and pipes raw pixels into ffmpeg. Spawned by build.js, one per CPU core.
const { spawn } = require('child_process'), { once } = require('events');
const { createCanvas } = require('@napi-rs/canvas');
const { load } = require('./load'), { makeRenderer } = require('./render'), { FPS } = require('./core');
const [file, a, b, K, out] = process.argv.slice(2);
const { E } = load(file), R = makeRenderer(E, +K), cv = createCanvas(R.w, R.h), ctx = cv.getContext('2d');
const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${R.w}x${R.h}`, '-r', String(FPS), '-i', '-',
  '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '17', '-pix_fmt', 'yuv420p', '-r', String(FPS), out], { stdio: ['pipe', 'inherit', 'inherit'] });
(async () => {
  for (let f = +a; f < +b; f++) { R.frame(ctx, f / FPS); if (!ff.stdin.write(Buffer.from(cv.data()))) await once(ff.stdin, 'drain'); }
  ff.stdin.end(); const [code] = await once(ff, 'exit'); process.exit(code || 0);
})().catch((e) => { console.error(e); process.exit(1); });
