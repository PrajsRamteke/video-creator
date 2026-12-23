// The Spoon With Two Hipis. Curved mirrors, a very serious portrait, and a mouse who was laughed at once.
exports.title = 'The Spoon With Two Hipis';
exports.description = "It's portrait day at the clubhouse, and everybody has to look serious. Then Buddy finds a tiny hippo in the soup spoon, standing on his head! Who is he? How do they get him out? And why won't Mimi look in the spoon anymore?\n\nA gentle, funny story about reflections and curved mirrors, for curious children aged 3 to 7.\n\nTry it with a grown-up: look into both sides of a clean, shiny spoon. Which side turns you upside down?";
exports.tags = 'reflection for kids, why is my reflection upside down in a spoon, curved mirrors, science cartoon, preschool cartoon, why stories, Hipi and the Little Whys, friendship story for kids, curious kids';
exports.suffix = 'Science Story for Kids';
exports.chapters = ['Picture day', 'A hippo in the spoon', 'The bumpy side', 'A quiet moment', 'Why it flips', 'The biggest spoon of all'];
exports.poster = { bg: ['#7fe0d6', '#3aa7b8'], text: 'UPSIDE|DOWN!', at: [292, 96], size: 128, draw(c, { who, K }) {
  c.save(); c.translate(860, 330); c.rotate(.12); const g = c.createLinearGradient(-330, 0, 330, 0); ['#8b9cb0', '#e9f2f8', '#b6c5d4', '#f6fbff', '#7c8da2'].forEach((k, i) => g.addColorStop(i / 4, k)); K.poly(c, [[-40, 260], [40, 260], [30, 700], [-30, 700]], g, '#3b2440', 11); K.ell(c, 0, 0, 340, 300, g, '#3b2440', 13); K.ell(c, 0, 0, 304, 266, '#d6ece2'); c.save(); c.beginPath(); c.ellipse(0, 0, 304, 266, 0, 0, 7); c.clip(); c.scale(1, -1); who('hipi', 0, 250, 1.24, 'shock', { L: 120, R: 120, perk: 1 }); c.restore(); c.save(); c.globalAlpha = .8; K.ell(c, -190, -150, 26, 70, '#fff', null, 0, .7); c.restore(); c.restore();
  who('buddy', 250, 1010, 1.75, 'shock', { L: 20, R: 105, ear: 1, ptR: 1 }); } };

exports.build = (E, T) => {
  E.louder = { h_8av1m: 1.25, m_dbyh9: 1.45, h_wvflk: 1.45 }; // lines the music was covering
  const { hipi, buddy, mimi, beat, stage, only, group, cam, shot, dolly, cut, push, reach, release, wait, title, back, finish, why, K } = T;
  T.voices(__dirname + '/voice'); const at = (d, f) => E.at(d, f), IN = (who, o = {}) => ({ place: 'spoon', side: 'in', who, ...o }), OUT = (who, o = {}) => ({ place: 'spoon', side: 'out', who, ...o });

  // ------------------------------------------------ Mimi arranges everybody
  E.mark('Picture day'); E.scene('club', { keySide: 1, rim: '#fff3c4' }); const room = E.sc; E.music('stroll', { vol: .8 });
  E.prop('door', 1880, 812); E.prop('cushions', 250, 872, { layer: -20 }); const tri = E.prop('camera', 520, 868, { size: 1.15 });
  E.custom((c, t) => { const x = 420 + Math.min(1, t / 300) * 420; c.save(); c.globalAlpha = .3; K.poly(c, [[x, 838], [x + 250, 838], [x + 330, 960], [x + 40, 960]], '#fff3b0'); c.restore(); }, { z: -300 });
  const m = mimi(1440, 'determined', -1), h = hipi(770, 'smile', 1), b = buddy(1070, 'smile', 1); stage({ hipi: h, buddy: b, mimi: m }); const sp = E.prop('spoonp', 0, 0, { size: .72 }).attach(h, 'handR', { dy: 30, front: true });
  shot(1050, 590, 1.05); dolly(1050, 590, 1.2, 3, 0, 'io'); m.walkTo(1370, .7); wait(.55);
  beat('open', {
    0: { cam: 'hold', do: () => { at(.9, () => { h.squash(-.16, .4).arms('hips'); b.squash(-.16, .4).face('determined'); E.sfx('boing', { gain: .3 }); }); } },
    1: { do: () => { at(.2, () => { b.look(-1, .8); b.tw({ turn: -.4 }, .3).set({ wag: 1 }); }); } }, 2: { after: () => b.tw({ turn: .45 }, .2) },
    3: { do: () => at(2.2, () => { (E.inserts = E.inserts || []).push([E.t, E.t + 1.3]); cut(tri, 1.5, { both: 1, dy: 0 }); E.sfx('click', { gain: .4 }); E.at(1.3, () => cam('single', m)); }) },
    4: { do: () => { h.arms([20, 88]); at(.6, () => { h.osc('ixR', 9, 7, 1.2).sfx('squeak', { gain: .3 }); E.fx('sparkle', sp, { n: 9, r: 90 }); }); } },
    5: { cam: [1000, 560, 1.75], do: () => { h.arms([12, 92]); b.moveTo(1010, null, .3).look(-1, .1); } }, 6: { cam: 'close' },
    7: { cam: 'low', after: () => { b.moveTo(1090, null, .15); } },
  });
  E.music(null, { fade: .1 }); at(0, () => E.sfx('sting', { gain: .4 })); const tiny = IN([['hipi', 'oh', { R: 60 }]]); E.scene('spoon', tiny); tiny.sc = E.sc; shot(960, 560, .95); dolly(960, 600, 1.16, 1.5, 0, 'out'); wait(1.5); back(room); title();

  // ------------------------------------------------ a hippo in the spoon
  back(room, 'fade'); E.mark('A hippo in the spoon'); E.music('tick', { vol: .75 }); h.at(810).turn(1).arms([12, 96]); b.at(1110).turn(-1); m.at(1500).turn(1); m.hide();
  beat('first', { 0: { cam: [960, 580, 1.6], do: () => { h.squash(-.2, .4); } }, 1: { view: tiny }, 2: { view: IN([['hipi', 'smile', { R: 125 }]]), do: () => at(.5, () => E.sfx('squeak', { gain: .2, pitch: 1.5 })), gap: .5 }, 3: { cam: 'close' } });
  sp.attach(b, 'handR', { dy: 30, front: true });
  beat('rescue', {
    0: { cam: 'low', do: () => { b.arms([12, 120]); } }, 1: { cam: 'group', after: () => { b.face('ouch').osc('armR', 55, 5, 1.2).osc('rot', 8, 5, 1.2).sfx('chatter', { gain: .3, dur: 1.1 }).sfx('wobble', { gain: .35 }); E.fx('lines', b, { len: 220 }); wait(1.35); b.face('dizzy'); wait(.4); } },
    2: { cam: 'single' }, 3: { gap: .1, after: () => { // he offers a carrot
      const pot = E.prop('soupbowl', 980, 868).pop(1.3); E.sfx('splash', { gain: .4 }); shot(1020, 660, 1.6); b.tw({ armR: 30 }, .25); wait(.45); E.fx('splash', [980, 800], { n: 10 }); b.tw({ armR: 118 }, .2); E.sfx('bubble', { gain: .4 }); wait(.6); pot.hide(); } },
    4: { view: IN([['hipi', 'sus', {}]]), do: () => { E.custom((c, t) => { c.save(); c.translate(960, 800 + 6 * Math.sin(t * 4)); c.rotate(.5); K.poly(c, [[-70, -22], [80, 0], [-70, 24]], '#ff9440', '#3b2440', 8); for (const a of [-.4, 0, .4]) { c.save(); c.translate(-72, 0); c.rotate(a); K.ell(c, -28, 0, 30, 9, '#6fbf62', '#3b2440', 5); c.restore(); } c.restore(); }, { front: true }); }, gap: .5 },
    5: { pre: () => { m.show().at(1700).turn(-1); m.walkTo(1430, .8); }, cam: 'low' }, 6: { cam: 'two' },
    7: { do: () => { b.walkTo(1170, .4); at(.45, () => { sp.attach(m, 'handR', { dy: 30, front: true }); m.arms([12, 96]); }); at(.8, () => { cut(m, 2.35); m.face('shock').squash(-.2, .4); }); } },
    8: { cam: 'group' }, 9: { view: IN([['mimi', 'shock', { R: 90 }]]), gap: .45 },
  });
  // ------------------------------------------------ why?
  E.music('sleuth', { vol: .8 }); h.at(820); b.at(1130); m.at(1430);
  beat('why', { 0: { cam: 'close' }, 1: { cam: 'group', do: () => at(1.3, () => m.nod()) }, 2: { cam: 'single', do: () => { at(1.1, () => { b.look(0, 1).tw({ tilt: 10 }, .3); }); at(2, () => b.look(0, -1)); } }, 3: why, 4: { cam: 'two' } });

  E.mark('The bumpy side'); E.music('stroll', { vol: .8 });
  beat('turn', {
    0: { cam: 'group', do: () => { m.arms([12, 96]); at(1.1, () => { sp.tw({ sx: -.1 }, .15); E.at(.15, () => sp.tw({ sx: 1 }, .15)); E.sfx('swish', { gain: .4 }); }); }, after: () => sp.attach(h, 'handR', { dy: 30, front: true }) },
    1: { view: OUT([['hipi', 'star', {}]]) }, 2: { cam: 'single' }, 3: { view: OUT([['hipi', 'laugh', { R: 130, L: 130 }]]), gap: .4 }, 4: { cam: 'ots' }, 5: { cam: 'low' }, 6: { cam: 'close' },
    7: { pre: () => { b.arms([165, 165]).tw({ spin: -180, y: 846 }, .5, 'back').sfx('hop', { gain: .6 }); E.at(.5, () => { b.sfx('thump', { gain: .5 }); E.fx('dust', [1130, 860], { s: 1 }); }); shot(1010, 580, 1.18); wait(.7); b.osc('rot', 4, 1.6, 9); }, cam: 'hold', facing: false },
    8: { view: IN([['buddy', 'happy', { L: 130, R: 130, flip: 1 }]]) }, 9: { cam: [1130, 640, 1.65], facing: false, do: () => { b.face('dizzy'); E.fx('stars', [1130, 800], { n: 5 }); }, after: () => { b.tw({ spin: -360, y: 860 }, .4, 'in'); E.at(.4, () => { b.set({ spin: 0 }).arms('down').squash(.3, .5).sfx('thud', { gain: .6 }); E.fx('dust', [1130, 860], { s: 1.4 }); }); wait(.9); } },
  });
  // ------------------------------------------------ the nose
  sp.attach(m, 'handR', { dy: 30, front: true }); m.arms([12, 100]); const big = { ...IN([['mimi', 'shock', { R: 60 }]]), near: 1 };
  beat('nose', {
    0: { cam: 'single', do: () => { at(.9, () => push(m, 2.7, 1.2)); } }, 1: { view: big, do: () => { E.sfx('boing', { gain: .45 }); } }, 2: { cam: 'group', faces: { m: 'gulp' }, do: () => b.bounce(12, 5, 1.4) }, 3: { cam: [1180, 600, 1.55], do: () => { E.music(null, { fade: .8 }); b.face('laugh').bounce(10, 5, 1.6); m.look(0, 1); at(.9, () => m.face('sad').tw({ lean: .05 }, .4)); }, react: false, gap: .7 },
    4: { cam: 'close', after: () => { sp.detach(); sp.fallTo(862, .35, { dust: false }); sp.tw({ rot: 82 }, .35); E.sfx('ting', { gain: .5, dt: .35 }); wait(.5); } }, 5: { cam: 'two' },
    6: { cam: 'close', do: () => m.turn(1), facing: false, after: () => { group([h, b, m]); m.turn(1); m.walkTo(1790, 1.5); wait(.7); h.face('sad').look(m); b.face('sad').look(m).tw({ ear: 0 }, .3); wait(1.1); m.hide(); E.sfx('creak', { gain: .3 }); wait(.5); } },
  });
  // ------------------------------------------------ sitting together, outside
  E.mark('A quiet moment'); only({ hipi: h, buddy: b }); beat('quiet', {}, { slow: true, to: 2 });
  E.scene('out', { sky: 'day', house: 1760, tr: 'fade', keySide: -1 }); E.music('blue', { vol: .8 }); const m2 = mimi(560, 'sad', -1, { y: 866 }), h2 = hipi(1260, 'smile', -1), b2 = buddy(1500, 'sad', -1); stage({ hipi: h2, buddy: b2, mimi: m2 }); m2.arms([-30, -30]);
  shot(420, 620, 1.15); dolly(520, 620, 1.3, 3, 0, 'io'); E.sfx('wind', { dur: 3, gain: .1 }); wait(1.6); shot(960, 590, 1.02); h2.walkTo(900, 1.5); b2.walkTo(1140, 1.6); wait(1.7);
  beat('quiet', {
    2: { cam: 'group', after: () => { m2.turn(1); h2.walkTo(800, .5); b2.walkTo(1030, .5); wait(.8); } }, 3: { cam: 'close' }, 4: { cam: 'hold' }, 5: { cam: 'group' }, 6: { cam: 'single' }, 7: { cam: 'close' }, 8: { cam: 'ots' }, 9: { cam: 'close' }, 10: { cam: 'two', after: () => { E.music('cosy', { vol: .8 }); } },
    11: { cam: 'single', slow: false, do: () => { b2.look(0, 0); } }, 12: { cam: 'close', slow: false, do: () => { at(.7, () => { b2.tw({ sx: 1.18, sy: .92 }, .2, 'back'); b2.osc('tilt', 9, 2, 1.6); E.sfx('honk', { gain: .4 }); }); }, after: () => { b2.tw({ sx: 1, sy: 1 }, .3, 'elastic'); cut(m2, 2.2); m2.face('oh'); wait(.35); m2.face('grin'); E.sfx('squeak', { gain: .3 }); wait(.4); m2.laugh(1.2, { voice: false }); wait(.7); } },
    13: { cam: 'hold', slow: false }, 14: { cam: 'group', slow: false, do: () => { b2.arms([60, 140]); m2.bounce(10, 5, 1.3); h2.face('laugh').bounce(10, 5, 1.3); }, after: () => wait(.5) },
  }, { slow: true, from: 2 });

  // ------------------------------------------------ how it does it
  back(room, 'fade'); E.mark('Why it flips'); E.music('wonder', { vol: .8 }); only({ hipi: h, buddy: b, mimi: m }); sp.attach(h, 'handR', { dy: 30, front: true }).set({ rot: 0 }); sp.hide(); h.at(770).turn(1).arms('down').face('smile'); m.show().at(1370).turn(-1).face('smile').arms('down'); b.at(1080).turn(1).face('smile'); const mir = E.prop('mirror', 1590, 868, { size: 1.1 }).set({ who: 0 }), flat = { place: 'cross', flat: 1 }, scoop = { place: 'cross' }, bump = { place: 'cross', out: 1 };
  beat('work', {
    0: { cam: 'group' }, 1: { view: flat, do: () => { at(.4, () => E.sfx('ray', { gain: .2 })); at(1.4, () => E.sfx('ting', { gain: .3 })); }, gap: .5 }, 2: { cam: [1540, 640, 1.6], facing: false, pre: () => { b.at(1420).turn(1); m.at(1130); mir.set({ who: 2 }); }, do: () => { b.look(1, 0); at(1.6, () => b.tw({ tilt: 8 }, .2)); }, react: false },
    3: { pre: () => { b.at(1080); mir.hide(); m.at(1370); sp.show(); h.arms([12, 100]); }, cam: 'single' }, 4: { view: scoop, do: () => { at(.3, () => E.sfx('ray', { gain: .2 })); at(1.2, () => E.sfx('boing', { gain: .3 })); at(1.6, () => E.sfx('ding', { gain: .3 })); }, gap: 0 }, 5: { view: scoop, do: () => E.sfx('sparkle', { gain: .3 }), gap: .7 }, 6: { cam: 'single' }, 7: { view: bump, gap: .5 }, 8: { cam: 'group' },
  });
  // ------------------------------------------------ against the clock
  E.music('rush', { vol: .8 }); sp.hide();
  beat('clock', { 0: { cam: [860, 600, 1.35], do: () => { at(.7, () => { shot(840, 620, 1.12); dolly(760, 640, 1.2, .9); E.sfx('tick', { gain: .5 }); E.at(.9, () => cam('group', h)); }); } }, 1: { cam: 'single' }, 2: { cam: 'group', after: () => { b.runTo(1060, .3); h.squash(-.2, .3).arms('down'); h.at(770); m.at(1340).turn(-1); for (const a of [h, b, m]) a.face('deadpan').look(0, 0).tw({ turn: 0 }, .2); shot(1060, 600, 1.4); E.music(null, { fade: .1 }); E.sfx('tick', { gain: .4 }); wait(.6); E.sfx('tick', { gain: .4 }); wait(.4); } },
    3: { cam: 'hold', facing: false, react: false, gap: .35 }, 4: { cam: 'hold', facing: false, react: false, gap: .35 }, 5: { cam: 'hold', facing: false, react: false, gap: .5, after: () => { b.face('whistle'); b.jitter(6, .9); E.sfx('kettle', { gain: .25, dur: .9 }); push([b], 2.2, .8); wait(.9); } },
    6: { cam: 'group', do: () => { E.music('stroll', { vol: .8 }); h.bounce(12, 5, 1.8); m.bounce(12, 5, 1.8); } }, 7: { cam: 'single' }, 8: { cam: 'low', do: () => E.fx('emote', h, { anchor: 'top', sym: 'idea', dur: 1.2 }) } }, {});
  // ------------------------------------------------ the biggest spoon
  E.mark('The biggest spoon of all'); E.music('prep', { vol: .85 }); const pot = E.prop('pot', 960, 872, { size: 1.35 }).set({ soup: 0 }), all = OUT([['buddy', 'laugh', { L: 110, R: 110 }], ['mimi', 'laugh', { L: 110, R: 110 }], ['hipi', 'joy', { L: 120, R: 120 }]], { gap: 300 }), all2 = OUT([['buddy', 'joy', { L: 130, R: 130 }], ['mimi', 'joy', { L: 130, R: 130 }], ['hipi', 'laugh', { L: 130, R: 130 }]], { gap: 300 });
  tri.at(330, 868); h.at(690).turn(1).face('determined').arms([70, 70]); b.at(1240).turn(-1).face('determined').arms([70, 70]); m.at(1560).turn(-1); pot.osc('rot', 5, 2.4, 2.8);
  beat('portrait', { 0: { cam: [1120, 600, 1.08], do: (a, d) => { E.sfx('scratch', { gain: .3 }); pot.moveTo(900, null, d); h.moveTo(640, null, d); b.moveTo(1170, null, d); m.moveTo(1480, null, d); } }, 1: { cam: [1060, 600, 1.45], after: () => { pot.set({ show: 1 }).tw({ rot: -7 }, .3, 'back'); pot.sfx('clang', { gain: .5 }); E.cam.shake(10, .3); wait(.4); } }, 2: { view: all }, 3: { view: all }, 4: { view: all }, 5: { cam: 'close', do: () => { E.fx('hearts', m, { n: 6 }); } },
    6: { view: all2, do: (a, d) => { at(d - .1, () => { E.fx('flash', [0, 0], { a: .9 }); E.sfx('click', { gain: .8 }); E.sfx('tada', { gain: .35 }); }); }, gap: .7 } });
  // ------------------------------------------------ on the wall
  pot.hide(); E.music('cosy', { vol: .85 }); tri.hide(); const pic = E.prop('portrait', 1080, 420, { size: 1.12, layer: -400 }).set({ rot: 180, y: 118 }); h.at(700).turn(1).arms('down').face('smile'); b.at(1290).turn(-1).arms('down').face('smile'); m.at(985).turn(1).arms('hips').face('happy'); shot(1080, 260, 2); dolly(1000, 540, 1.12, 2.4); wait(1.9);
  beat('end', { 0: { cam: 'hold', look: [pic] }, 1: { cam: 'two', after: () => { E.fx('hearts', m, { n: 4 }); } }, 2: { cam: [1080, 400, 1.35], look: [pic], facing: false }, 3: { cam: 'close' }, 4: { cam: 'single' },
    5: { cam: [1130, 560, 1.12], facing: false, pre: () => { b.at(1290).arms([165, 165]).tw({ spin: -180, y: 846 }, .45, 'back').sfx('hop', { gain: .6 }); shot(1130, 560, 1.12); wait(.6); b.osc('rot', 3, 1.4, 9); }, gap: .5 },
    6: { cam: 'single', facing: false, do: () => { h.arms([12, 90]); } }, 7: { cam: [1250, 640, 1.75], facing: false, do: () => b.face('grin'), gap: .4 } });
  finish(h, 'WHICH WAY UP ARE YOU?');
};
