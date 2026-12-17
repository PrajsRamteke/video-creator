// Channel art in the show's own style:  node engine/brand.js  ->  channel/profile.png (800x800) and channel/banner.png (2560x1440)
const fs = require('fs'), path = require('path');
const { createCanvas } = require('@napi-rs/canvas');
const { RIG, FONT, INK } = require('./draw');
const show = JSON.parse(fs.readFileSync(path.join(__dirname, '../show.json'), 'utf8'));
const out = path.join(__dirname, '../channel'), TAU = Math.PI * 2;
fs.mkdirSync(out, { recursive: true });

function burst(c, w, h, cx, cy) {
  c.fillStyle = '#ffd447'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffc31f';
  for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU + 0.2; c.beginPath(); c.moveTo(cx, cy); c.arc(cx, cy, w * 1.5, a, a + TAU / 24); c.closePath(); c.fill(); }
}
function ground(c, cx, cy, rx, ry) { c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, 0, TAU); c.fillStyle = '#7fd95a'; c.fill(); c.lineWidth = 10; c.strokeStyle = '#3f9a2f'; c.stroke(); }
function who(c, id, x, y, s, flip, mood, open, fly = false) {
  const k = show.cast[id]; c.save(); c.translate(x, y); c.scale(s * flip, s); c.lineJoin = c.lineCap = 'round';
  RIG[k.rig](c, { t: 0.4, col: k.color, seed: 1, mood, open, moving: false, fly, blink: false }); c.restore();
}
function label(c, text, x, y, size, maxW, fill = '#fff') {
  c.textAlign = 'center'; c.lineJoin = 'round'; c.font = `${size}px ${FONT}`;
  const w = c.measureText(text).width; if (w > maxW) c.font = `${(size *= maxW / w)}px ${FONT}`;
  c.lineWidth = size * 0.16; c.strokeStyle = '#b3262b'; c.strokeText(text, x + size * 0.05, y + size * 0.08);
  c.strokeStyle = INK; c.strokeText(text, x, y); c.fillStyle = fill; c.fillText(text, x, y);
}

// profile picture: YouTube crops it to a circle, so the face sits in the middle
const face = (c) => { burst(c, 800, 800, 400, 430); ground(c, 400, 1010, 720, 300); who(c, 'noodle', 205, 1010, 2.75, 1, 'happy', 0); };
let cv = createCanvas(800, 800), c = cv.getContext('2d');
face(c);
fs.writeFileSync(path.join(out, 'profile.png'), cv.toBuffer('image/png'));

// video watermark: 150x150, the same face in a round badge on a transparent background
cv = createCanvas(150, 150); c = cv.getContext('2d'); c.scale(150 / 800, 150 / 800);
c.save(); c.beginPath(); c.arc(400, 400, 380, 0, TAU); c.clip(); face(c); c.restore();
c.beginPath(); c.arc(400, 400, 380, 0, TAU); c.lineWidth = 36; c.strokeStyle = '#fff'; c.stroke();
fs.writeFileSync(path.join(out, 'watermark.png'), cv.toBuffer('image/png'));

// banner: everything important stays inside the centre 1546x423 strip that phones show
cv = createCanvas(2560, 1440); c = cv.getContext('2d');
burst(c, 2560, 1440, 1280, 760); ground(c, 1280, 1900, 2700, 1000);
who(c, 'momo', 250, 905, 1.0, 1, 'happy', 0); who(c, 'peep', 2330, 905, 0.6, -1, 'joy', 0);
who(c, 'noodle', 905, 905, 1.0, 1, 'happy', 0); who(c, 'pip', 1900, 905, 0.9, -1, 'joy', 0); who(c, 'bibi', 1975, 650, 0.7, -1, 'happy', 0, true);
label(c, show.channel, 1440, 735, 150, 720);
label(c, 'Cartoons and songs for little kids', 1440, 822, 52, 700, '#fff7b8');
fs.writeFileSync(path.join(out, 'banner.png'), cv.toBuffer('image/png'));
console.log('wrote', path.join(out, 'profile.png'), 'banner.png and watermark.png');
