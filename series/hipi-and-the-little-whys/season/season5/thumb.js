// Thumbnail: one big worried dog covered in stars, one delighted hippo, one word.
const path = require('path'), R = path.join(__dirname, '../../../../'), K = require(R + 'engine/toon/kit');
module.exports = (E, ep) => { const T = require(R + 'engine/toon/api'); return c => { const P = ep.poster;
  c.fillStyle = K.vgrad(c, 0, 720, P ? P.bg : ['#ffdb6b', '#ff9a5c']); c.fillRect(0, 0, 1280, 720); c.save(); c.translate(860, 380); for (let i = 0; i < 18; i++) { c.rotate(Math.PI / 9); K.poly(c, [[0, 0], [-70, -1100], [70, -1100]], 'rgba(255,255,255,.2)'); } c.restore();
  const who = (r, x, y, s, f, v) => { c.save(); c.translate(x, y); c.scale(s * (v.dir || 1), s); T.RIG[r]({ t: .4, seed: 1, F: { ...K.faceOf(f) }, blink: 0, armL: v.L, armR: v.R, walk: 0, gait: 0, turn: .2, vx: 0, vy: 0, val: k => v[k] || 0 }).draw(c); c.restore(); };
  // exports.poster = { bg: [top, bottom], text, at: [x, y], size, draw(c, { who, prop, K, T }) }   (1280 x 720)
  const prop = (kind, x, y, s, v = {}) => { const d = E.props[kind]; c.save(); c.translate(x, y); c.scale(s, s); c.rotate((v.rot || 0) * Math.PI / 180); d.draw(c, { t: .6, seed: 1, x, ...d.params, ...v }); c.restore(); };
  if (P) { P.draw(c, { who, prop, K, T: Object.assign(T, ep.T || {}) }); const lines = P.text.split('|'), [x, y] = P.at || [312, 100], z = P.size || 150; lines.forEach((w, i) => { const yy = y + i * z * .98; K.text(c, w, x + 4, yy + 7, z, '#7a2f55', '#7a2f55', z * .3, -.05); K.text(c, w, x, yy, z, '#fff', '#7a2f55', z * .215, -.05); }); return; }
  who('hipi', 330, 940, 1.55, 'star', { L: 20, R: 108, ptR: 1, vo: .5, vw: 1, talk: 1 }); who('buddy', 880, 960, 1.95, 'shock', { L: 95, R: 95, stars: 12, ear: .6, dir: -1 });
  for (let i = 0; i < 9; i++) T.paperStar(c, [600, 1180, 1120, 620, 1215, 560, 1230, 690, 60][i], [330, 110, 330, 520, 480, 640, 250, 200, 560][i], 34 + i % 3 * 8, T.STARCOL[i % 6], i);
  const w = ep.thumb.text; K.text(c, w, 312, 104, 158, '#7a2f55', '#7a2f55', 48, -.05); K.text(c, w, 308, 97, 158, '#fff', '#7a2f55', 34, -.05);
}; };
