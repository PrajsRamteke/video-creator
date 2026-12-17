// Loads an episode module and runs its build(E) to produce the timeline (a Stage). Used by build.js and every render worker.
const path = require('path'), fs = require('fs');
const { Stage } = require('./stage');
function load(file) {
  const ep = require(path.resolve(file)), dir = path.dirname(path.resolve(file)), ser = path.resolve(dir, '../..');
  const show = fs.existsSync(path.join(ser, 'show.json')) ? JSON.parse(fs.readFileSync(path.join(ser, 'show.json'), 'utf8')) : { show: 'FLIP & TUSK' };
  const m = /ep(\d+)/.exec(dir), E = new Stage();
  E.meta = { ...show, show: (show.show || '').toUpperCase(), title: ep.title, num: m ? +m[1] : 0 };
  const api = require('./api'), sfile = path.join(ser, 'series.js'); // a series may add its own cast, places, props and tunes
  const extra = fs.existsSync(sfile) ? require(sfile).setup(E, api) || {} : {};
  ep.build(E, { ...api, ...extra });
  if (!E.total) E.total = E.t;
  return { E, ep, show, dir, num: m ? +m[1] : 0 };
}
module.exports = { load };
