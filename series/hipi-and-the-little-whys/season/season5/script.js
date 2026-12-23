// script.txt -> script.json. Beats start with "== name"; lines are "WHO mood face arms | text".
//   node script.js 2 3 4
const fs = require('fs'), path = require('path'), WHO = { H: 'hipi', B: 'buddy', M: 'mimi', N: 'nana' };
const hash = s => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h.toString(36).slice(-5); };
for (const n of process.argv.slice(2)) {
  const dir = path.join(__dirname, 'episodes', 'ep' + n.padStart(3, '0')), lines = [], beats = []; let beat, words = 0;
  for (const raw of fs.readFileSync(dir + '/script.txt', 'utf8').split('\n')) { const l = raw.trim(); if (!l) continue; if (l.startsWith('==')) { beats.push([l.slice(2).trim(), beat = []]); continue; }
    const m = /^([HBMN]) (\.\d+) (\w+) (\w+) \| (.+)$/.exec(l); if (!m) throw new Error(`${dir}: ${l}`); const id = m[1].toLowerCase() + '_' + hash(m[5] + m[2]); if (!lines.some(x => x[0] === id)) lines.push([id, WHO[m[1]], m[5], +m[2]]); beat.push([id, m[3], m[4]]); words += m[5].split(/\s+/).length; }
  fs.writeFileSync(dir + '/script.json', JSON.stringify({ lines, beats }, null, 0).replace(/\],\[/g, '],\n[')); console.log('ep' + n, beats.length, 'beats', beats.reduce((s, b) => s + b[1].length, 0), 'lines', words, 'words');
}
