// episode.txt -> commands -> timeline of keyframe tracks. See .claude/skills/create-episode/SKILL.md for the script format.
const fs = require('fs'), path = require('path');
const { W, GY, tv, sv, lerp, meta, pos } = require('./util');
const { PROPS, PLACES, TIMES, textWidth } = require('./draw');
const MOODS = ['happy', 'joy', 'sad', 'angry', 'surprised', 'scared', 'sleepy', 'think', 'love'];
const GEST = { hop: [0.5, 'boing'], jump: [0.7, 'slide'], bounce: [0.9, 'boing'], shake: [0.6], nod: [0.6], spin: [0.7, 'whoosh'], squash: [0.5, 'bonk'] };
const FXS = { sparkle: 'sparkle', hearts: 'ding', dust: 'pop', splash: 'splash', confetti: 'tada' };
const isNum = (s) => /^-?\d+(\.\d+)?$/.test(s || '');

const PAL = ['#ff5a5f', '#ff9f1c', '#f5c400', '#4fc44a', '#3ab0ff', '#a97bff', '#ff6fb0'], IMGDIR = path.join(__dirname, '../assets/img');
const us = (s) => s.trim().replace(/\s+/g, '_');
let mc = 0;
// "@" lines are lesson macros: each expands into ordinary script lines (documented in SKILL.md)
function macro(line) {
  const m = line.match(/^@(\w+)\s*(.*)$/), f = m[2].split('|').map((s) => s.trim()), n = ++mc, out = [];
  if (m[1] === 'set') return ['> cam wide', '> panel prop 1150,830', `> ${f[0]} at ${f[0] === 'bibi' ? '1770,470' : 1790}`];
  if (m[1] === 'row') { // a row of big symbols popping in while the host says them
    const [who, syms, speech, cl] = f, cols = cl ? cl.split(/\s+/) : null, list = syms.split(/\s+/), slot = 1400 / list.length, sc = Math.min(3.4, (slot * 0.86) / Math.max(...list.map(textWidth)));
    out.push('> mark', '& panel hide');
    list.forEach((x, i) => out.push(`&+${(i * 0.22).toFixed(2)} r${n}_${i} prop:text:${us(x)} ${Math.round(140 + slot * (i + 0.5))},${Math.round(560 + sc * 50)} ${sc.toFixed(2)} ${cols ? cols[i % cols.length] : PAL[(n + i) % 7]}`, `&+${(i * 0.22).toFixed(2)} sfx pop`));
    out.push(`& ${who} bounce`, `${who}: ${speech}`, `> atleast ${(list.length * 0.22 + 0.9).toFixed(2)}`, '> wait 0.4', ...list.map((x, i) => `& r${n}_${i} hide`), '& panel show', '> wait 0.3');
    return out;
  }
  // @host symbol | word | picture[*count][,picture] | speech [| #colour]
  const who = m[1], [sym, word, imgs, speech, colr] = f, col = colr || PAL[n % 7], ids = [`s${n}`];
  const pics = (imgs || '').split(',').filter(Boolean).flatMap((x) => { const [nm, k] = x.trim().split('*'); return Array(+k || 1).fill(nm); }), N = pics.length;
  out.push('> mark', `& s${n} prop:text:${us(sym)} 360,${word ? 660 : 740} ${Math.min(4.2, 600 / textWidth(sym)).toFixed(2)} ${col}`, '& sfx pop', `& ${who} ${['hop', 'nod', 'bounce'][n % 3]}`);
  if (word) { ids.push(`w${n}`); out.push(`&+0.6 w${n} prop:text:${us(word)} 360,850 ${Math.min(1.5, 600 / textWidth(word)).toFixed(2)} ${col} word`); }
  const cols = Math.min(N, 5), rows = Math.ceil(N / 5), sc = N === 1 ? 3.6 : N <= 3 ? 2.6 : N <= 10 ? 1.72 : 1.15, dx = N <= 3 ? sc * 100 + 40 : 168, dy = sc * 100 + 22, st = N > 1 ? Math.min(0.16, 1.8 / N) : 0;
  pics.forEach((nm, i) => {
    const r = Math.floor(i / 5), nr = r === rows - 1 ? N - r * 5 : cols, x = 1150 + ((i % 5) - (nr - 1) / 2) * dx, y = 550 - (rows * dy) / 2 + (r + 1) * dy - 11, at = (0.4 + i * st).toFixed(2);
    ids.push(`p${n}_${i}`); out.push(`&+${at} p${n}_${i} prop:${fs.existsSync(path.join(IMGDIR, nm + '.svg')) ? 'img:' : ''}${nm} ${Math.round(x)},${Math.round(y)} ${sc}`); if (N > 1) out.push(`&+${at} sfx pop`);
  });
  if (N === 1) out.push('&+0.4 fx sparkle 1150,520');
  out.push(`${who}: ${speech}`, `> atleast ${(0.4 + N * st + 0.9).toFixed(2)}`, '> wait 0.35', ...ids.map((id) => `& ${id} hide`), '> wait 0.3');
  return out;
}

function parse(text, show) {
  const head = {}, cmds = []; let body = false;
  const one = (line, ln) => {
    let m;
    if (line.startsWith('==')) { body = true; const [spec, label] = line.slice(2).split('|'), [place, time = 'day'] = spec.trim().split(/\s+/); cmds.push({ ln, type: 'scene', place, time, label: label && label.trim() }); return; }
    if (!body) { m = line.match(/^(\w+):\s*(.*)$/); if (!m) throw new Error(`line ${ln}: expected "key: value" before the first scene`); head[m[1].toLowerCase()] = m[2]; return; }
    if (line[0] === '@') { for (const l of macro(line)) one(l, ln); return; }
    if (line[0] === '>' || line[0] === '&') { m = line.match(/^[>&](?:\+([\d.]+))?\s*(.*)$/); cmds.push({ ln, type: 'act', par: line[0] === '&', delay: +m[1] || 0, a: m[2].split(/\s+/), raw: m[2] }); return; }
    m = line.match(/^(\w+)\s*(?:\((\w+)\))?\s*:\s*(.+)$/);
    if (m && show.cast[m[1].toLowerCase()]) { cmds.push({ ln, type: 'say', who: m[1].toLowerCase(), mood: m[2], text: m[3].trim() }); return; }
    throw new Error(`line ${ln}: cannot understand "${line}"`);
  };
  text.split('\n').forEach((raw, i) => { const line = raw.replace(/\s+#\s.*$/, '').trim(); if (line && line[0] !== '#') one(line, i + 1); });
  return { head, cmds };
}

// durs[i] = seconds of speech for cmds[i] (say lines only)
function compile(cmds, show, durs, gaps = [0.3, 0.45], bpm = 0) {
  const beat = bpm ? 120 / bpm : 0; // song mode: every line starts on a half-bar of the music
  let t = 0, sc = null, n = 0, tm = 0; const scenes = [], says = [], sfx = [], music = [], PAD = 0.6;
  const fail = (c, msg) => { throw new Error(`line ${c.ln}: ${msg}`); };
  const xy = (c, s, dy) => { const [x, y] = String(s).split(',').map(Number); if (isNaN(x)) fail(c, `expected a position like 900 or 900,400 but got "${s}"`); return { x, y: isNaN(y) ? dy : y }; };
  const set = (a, k, v) => a[k].push({ t0: t, t1: t, v0: v, v1: v });
  const tw = (a, k, v1, d, e) => a[k].push({ t0: t, t1: t + d, v0: tv(a[k], t, v1), v1, e });
  const camTo = (x, y, z, d = 0.9) => { for (const [k, v] of [['x', x], ['y', y], ['z', z]]) sc.cam[k].push({ t0: t, t1: t + d, v0: tv(sc.cam[k], t, v), v1: v }); };
  const head = (a) => { const p = pos(sc, a, t), m = meta(a), S = tv(a.s, t, 1); return { x: p.x + m.hx * S * sv(a.flip, t, 1), y: p.y + m.hy * S }; };
  const focus = (a, z = 1.16) => { const h = head(a); camTo(lerp(960, h.x, 0.7), lerp(540, h.y, 0.6), z); };
  const mood = (c, a, m) => { if (!MOODS.includes(m)) fail(c, `unknown mood "${m}". Moods: ${MOODS.join(', ')}`); a.mood.push({ t, v: m }); };

  for (let i = 0; i < cmds.length; i++) {
    const c = cmds[i];
    if (c.type === 'scene') {
      if (!PLACES.includes(c.place)) fail(c, `unknown place "${c.place}". Places: ${PLACES.join(', ')}`);
      if (!TIMES.includes(c.time)) fail(c, `unknown time "${c.time}". Times: ${TIMES.join(', ')}`);
      if (sc) { sc.t1 = t + 0.3 + PAD; t = sc.t1; }
      sc = { t0: t, place: c.place, time: c.time, label: c.label, actors: {}, cam: { x: [], y: [], z: [] }, fx: [], shakes: [], cards: [], auto: !['title', 'outro'].includes(c.place) };
      scenes.push(sc); camTo(960, 540, 1, 0); t += PAD; continue;
    }
    if (!sc) fail(c, 'the script must start with a scene line like "== meadow day"');
    if (c.type === 'say') {
      const cast = show.cast[c.who], A = sc.actors[c.who];
      if (cast.rig && !A) fail(c, `${c.who} speaks but is not in this scene. Add "> ${c.who} enter 500" first.`);
      if (c.mood && A) mood(c, A, c.mood);
      if (beat && music.length) t = music[0].t + Math.ceil((t - music[0].t - 0.001) / beat) * beat;
      if (sc.auto && A && sc.tour) {
        const point = head(A), wide = !says.length || says[says.length-1].who === c.who;
        const lens = wide ? 1.35 : (says.length % 3 === 0 ? 2.1 : 1.73);
        camTo(point.x, point.y - 24, lens, 0);
        camTo(point.x + (960-point.x)*0.08, point.y-35, lens+0.09, Math.max(1,durs[i]));
      } else if (sc.auto) { if (A) focus(A); else camTo(960, 540, 1); }
      says.push({ t0: t, t1: t + durs[i], who: c.who, text: c.text, i }); t += durs[i] + (A ? gaps[0] : gaps[1]); continue;
    }
    const a = c.a, k = a[0], tS = t; let d = 0; t += c.delay || 0;
    if (k === 'tour') sc.tour = true;
    else if (k === 'wait') d = +a[1] || 1;
    else if (k === 'mark') tm = t; // "> atleast 2" then waits until 2s after the mark
    else if (k === 'atleast') d = Math.max(0, tm + (+a[1] || 0) - t);
    else if (k === 'sfx') sfx.push({ t, name: a[1] });
    else if (k === 'music') music.push({ t, mood: a[1] });
    else if (k === 'shake') { sc.shakes.push({ t }); sfx.push({ t, name: 'bonk' }); }
    else if (k === 'card') { sc.cards.push({ t, d: 2.8, text: c.raw.slice(4).trim() }); d = 2.8; }
    else if (k === 'cut') {
      const [x,y,z] = a[1].split(',').map(Number);
      if (![x,y,z].every(Number.isFinite) || z < 1) fail(c, 'cut needs x,y,zoom');
      sc.auto = false; camTo(x,y,z,0);
    } else if (k === 'cam') {
      const v = a[1]; sc.auto = v === 'auto';
      if (v === 'wide') camTo(960, 540, 1); else if (sc.actors[v]) focus(sc.actors[v], 1.3); else if (v !== 'auto') { const [x, y, z] = String(v).split(',').map(Number); if (isNaN(x) || isNaN(y)) fail(c, 'cam needs: wide | auto | <character> | x,y,zoom'); camTo(x, y, z || 1.2, +a[2] || 0.9); }
    } else if (k === 'fx') {
      if (!FXS[a[1]]) fail(c, `unknown fx "${a[1]}". Effects: ${Object.keys(FXS).join(', ')}`);
      const p = sc.actors[a[2]] ? head(sc.actors[a[2]]) : xy(c, a[2] || '960,500', 500);
      sc.fx.push({ t, k: a[1], x: p.x, y: p.y, seed: t * 13.7 + sc.fx.length }); sfx.push({ t, name: FXS[a[1]] });
    } else {
      const id = k, v = a[1] || '', cast = show.cast[id]; let A = sc.actors[id];
      if (['enter', 'pop', 'at'].includes(v) || v.startsWith('prop')) {
        const isProp = v.startsWith('prop'), xp = {}; let kind = v.slice(5) || id;
        if (isProp && kind.startsWith('img:')) { xp.img = kind.slice(4); kind = 'img'; if (!fs.existsSync(path.join(IMGDIR, xp.img + '.svg'))) fail(c, `no picture "${xp.img}" in assets/img`); }
        else if (isProp && kind.startsWith('text:')) { xp.txt = kind.slice(5).replace(/_/g, ' '); xp.col = a.find((x) => /^#[0-9a-f]{6}$/i.test(x)); xp.word = a.includes('word'); kind = 'text'; }
        if (kind === 'panel') xp.zb = -3000;
        if (isProp && !PROPS.includes(kind)) fail(c, `unknown prop "${kind}". Props: ${PROPS.join(', ')}`);
        if (!isProp && !(cast && cast.rig)) fail(c, `"${id}" is not a character in show.json`);
        if (!A || isProp) A = sc.actors[id] = { id, rig: isProp ? null : cast.rig, prop: isProp ? kind : null, col: cast && cast.color, look: cast && cast.look, fly: !!(cast && cast.fly) && !isProp, seed: ++n * 1.37, x: [], y: [], s: [], rot: [], al: [], mood: [], flip: [], follow: [], gest: [], emo: [] };
        Object.assign(A, xp);
        const P = xy(c, a[2], isProp ? GY : (cast.y || GY)), extra = isNum(a[3]) ? +a[3] : null;
        A.S = isProp ? extra || 1 : cast.size || 1;
        set(A, 'al', 1); set(A, 'y', P.y); set(A, 'rot', 0); A.follow.push({ t, v: null }); if (!A.mood.length) A.mood.push({ t, v: 'happy' });
        if (v === 'enter') {
          const side = a.includes('left') ? -1 : a.includes('right') ? 1 : P.x < 960 ? -1 : 1, x0 = side < 0 ? -420 : W + 420;
          d = extra || Math.max(1, Math.abs(P.x - x0) / 420);
          set(A, 's', A.S); A.x.push({ t0: t, t1: t + d, v0: x0, v1: P.x, e: 'out' }); A.flip.push({ t, v: -side });
        } else {
          set(A, 'x', P.x); A.flip.push({ t, v: isProp || P.x < 960 ? 1 : -1 }); // props are never mirrored
          if (v === 'at') set(A, 's', A.S); else { A.s.push({ t0: t, t1: t + 0.45, v0: 0, v1: A.S, e: 'back' }); if (v === 'pop') { sfx.push({ t, name: 'pop' }); d = 0.45; } }
        }
      } else {
        if (!A) fail(c, show.cast[id] ? `${id} is not in this scene yet. Add "> ${id} enter 500" first.` : `unknown command or actor "${id}"`);
        if (v === 'to') {
          const p0 = pos(sc, A, t), P = xy(c, a[2], p0.y), dist = Math.hypot(P.x - p0.x, P.y - p0.y);
          d = isNum(a[3]) ? +a[3] : Math.max(0.5, dist / 380);
          const e = a.includes('fall') ? 'in' : a.includes('steady') ? 'lin' : 'io'; tw(A, 'x', P.x, d, e); tw(A, 'y', P.y, d, e);
          if (A.rig && Math.abs(P.x - p0.x) > 5) A.flip.push({ t, v: Math.sign(P.x - p0.x) });
          if (a.includes('roll')) tw(A, 'rot', (Math.round((P.x - p0.x) / (55 * A.S) / 6.2832) || Math.sign(P.x - p0.x)) * 6.2832, d, e); // whole turns, so it always lands upright
        } else if (v === 'exit') {
          const p0 = pos(sc, A, t), side = a[2] === 'left' ? -1 : a[2] === 'right' ? 1 : p0.x < 960 ? -1 : 1, x1 = side < 0 ? -420 : W + 420;
          d = Math.max(0.8, Math.abs(x1 - p0.x) / 480); A.x.push({ t0: t, t1: t + d, v0: p0.x, v1: x1, e: 'in' }); A.flip.push({ t, v: side }); A.al.push({ t0: t + d, t1: t + d, v0: 0, v1: 0 });
        } else if (GEST[v]) { d = GEST[v][0]; A.gest.push({ t, k: v, d }); if (GEST[v][1]) sfx.push({ t, name: GEST[v][1] }); }
        else if (v === 'mood') mood(c, A, a[2]);
        else if (v === 'emote') { A.emo.push({ t, ch: a[2] || '!' }); sfx.push({ t, name: 'pop' }); }
        else if (v === 'face') { const T = sc.actors[a[2]]; if (!T && !['left', 'right'].includes(a[2])) fail(c, 'face needs: left | right | <actor>'); A.flip.push({ t, v: a[2] === 'left' ? -1 : a[2] === 'right' ? 1 : Math.sign(pos(sc, T, t).x - pos(sc, A, t).x) || 1 }); }
        else if (v === 'size') { if (!isNum(a[2])) fail(c, 'size needs a number'); d = isNum(a[3]) ? +a[3] : 0.5; A.S = +a[2] * (A.rig ? cast.size || 1 : 1); tw(A, 's', A.S, d); }
        else if (v === 'tilt') { if (!isNum(a[2])) fail(c, 'tilt needs degrees'); d = isNum(a[3]) ? +a[3] : 0.4; tw(A, 'rot', (+a[2] * Math.PI) / 180, d); }
        else if (v === 'hide' || v === 'show') tw(A, 'al', v === 'show' ? 1 : 0, 0.3, 'lin');
        else if (v === 'on') { const T = sc.actors[a[2]]; if (!T) fail(c, `"${a[2]}" is not in this scene`); const m = meta(T), o = a[3] ? xy(c, a[3], 0) : { x: m.ox !== undefined ? m.ox : m.hx, y: -m.top }; A.follow.push({ t, v: { id: a[2], dx: o.x, dy: o.y } }); }
        else if (v === 'off') { const p = pos(sc, A, t); A.follow.push({ t, v: null }); set(A, 'x', p.x); set(A, 'y', p.y); }
        else fail(c, `unknown action "${v}" for ${id}`);
      }
    }
    if (c.par) t = tS; else t += d;
  }
  sc.t1 = t + PAD + 0.4;
  return { total: sc.t1, scenes, says, sfx, music };
}

module.exports = { parse, compile, MOODS, GEST: Object.keys(GEST), FXS: Object.keys(FXS) };
