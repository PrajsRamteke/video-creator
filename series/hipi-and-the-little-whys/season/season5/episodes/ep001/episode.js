// The Sock That Wouldn't Let Go. Static electricity, a hundred-second deadline, and a dog who thinks he is a mess.
exports.title = "The Sock That Wouldn't Let Go";
exports.description = "It's Mimi's very first day in the clubhouse, and Hipi and Buddy have until she counts to one hundred to make it magic. Then the tape runs out, the paper stars go flying, and every single one sticks to Buddy! Why won't they let go?\n\nA gentle, funny story about static electricity, for curious children aged 3 to 7.\n\nTry it with a grown-up: rub a balloon on a woolly jumper, then hold it near tiny bits of paper. What happens? Keep balloons, and any broken pieces, away from very young children.";
exports.tags = 'static electricity for kids, science cartoon, preschool cartoon, why stories, Hipi and the Little Whys, balloon experiment, friendship story for kids, curious kids';
exports.suffix = 'Science Story for Kids';
exports.chapters = ['Count to a hundred', 'Stars everywhere', 'I see a why', 'Swoosh', 'Ready or not'];
exports.thumb = { t: 88, text: 'STUCK!', pos: 'left' };

exports.build = (E, T) => {
  const { hipi, buddy, mimi, say, talk, shot, dolly, cut, push, reach, release, nod, flutter, burst, wait, clamp, EASE, K } = T;
  T.voices(__dirname + '/voice'); const at = (d, f) => E.at(d, f), G = 860;

  // Mimi at the counting tree. Called again whenever we need to know how long is left.
  function tree(n) {
    E.cutaway('yard', () => {
      E.sfx('tweet', { gain: .16 });
      if (n === 1) { const m = mimi(330, 'determined', 1, { size: 1.05 }); shot(420, 560, 1.75); dolly(420, 560, 1.95, 3, 0, 'lin'); m.arms([28, 80]).tw({ tilt: -4 }, .2); m.voice; talk(m, 'm4', .25, {}); m.face('proud' in K.FACES ? 'proud' : 'happy').arms('hips'); nod(m); wait(.55); }
      if (n === 2) { const m = mimi(330, 'smile', 1, { back: 1, size: 1.05 }); m.arms([150, 150]); shot(560, 640, 1.25, -2); dolly(520, 600, 1.45, 2.6, 0); say(m, 'm5'); m.bounce(12, 2.4, 2); wait(T.cue('m5').dur + .3); }
      if (n === 3) { const m = mimi(330, 'joy', 1, { size: 1.05 }); shot(400, 610, 2.05, 2); m.arms([132, 132]).bounce(26, 3, 2.4); say(m, 'm6'); wait(T.cue('m6').dur + .15); }
    });
  }

  // ------------------------------------------------ outside
  E.mark('Count to a hundred'); E.scene('yard'); E.music('prep', { vol: .85 });
  let m = mimi(330, 'smile', 1, { back: 1, size: 1.05 }); m.arms([152, 152]);
  let h = hipi(980, 'happy', -1), b = buddy(1240, 'grin', -1); b.set({ wag: 1 });
  shot(330, 610, 2.1); dolly(360, 600, 1.9, 4, 0, 'lin'); wait(.3); m.bounce(10, 2.6, 1.7); talk(m, 'm1', .12);
  m.set({ back: 0, turn: .6 }).face('sus').arms('hips').squash(-.12, .3).sfx('swish', { gain: .4 }); wait(.35); m.face('determined'); nod(m); talk(m, 'm2', .3);
  m.set({ back: 1, turn: 0 }).arms([152, 152]).sfx('swish', { gain: .35 });
  cut([h, b], 1.5, { push: .05 }); h.arms([12, 128]).set({ openR: 1 }); b.look(-1, 0); talk(h, 'h1', .15); h.arms('down');
  shot(330, 600, 2.2, -2); at(1.15, () => { m.set({ back: 0, turn: .5 }).face('think').arms([12, -52]).tw({ tilt: 9 }, .25); }); talk(m, 'm3', .12);
  shot(790, 590, 1.12); b.face('happy').arms([12, 140]).set({ ear: 1, openR: 1 }); talk(b, 'b1', .1); m.set({ back: 1, turn: 0 }).arms([152, 152]).tw({ tilt: 0 }, .2);
  h.face('grin').runTo(1500, .85, { skid: false }); at(.12, () => b.arms('down').tw({ ear: .3 }, .2) && b.runTo(1520, .8, { skid: false })); E.cam.to({ x: 1220, y: 600, zoom: 1.12 }, .9); at(.55, () => { h.tw({ size: .62, y: 826 }, .4); b.tw({ size: .62, y: 828 }, .5); }); wait(1.22);

  // ------------------------------------------------ inside: the plan
  E.scene('club', { tr: 'whip', keySide: 1, rim: '#fff3c4' }); const room = E.sc;
  const dusk = E.prop('dusk', 960, 0), fairy = E.prop('fairy', 960, 52), door = E.prop('door', 1880, 812), box = E.prop('starbox', 1330, 858, { layer: -30 }), pile = E.prop('cushions', 330, 872, { layer: -20 });
  h = hipi(1690, 'joy', -1); b = buddy(1800, 'grin', -1, {}); b.set({ wag: 1 }); door.set({ open: 1 });
  shot(1120, 560, 1.06); E.sfx('creak', { gain: .35 }); h.runTo(790, .8); at(.18, () => b.runTo(1150, .75)); at(.75, () => door.tw({ open: 0 }, .35, 'bounce') && E.sfx('thud', { at: 1880, gain: .4 })); wait(1.3);
  h.turn(1).face('happy').look(b); b.look(h); cut([h, b], 1.32, { push: .06, d: 4 }); h.arms([20, 60]).set({ openR: 1 }); at(2.0, () => b.face('happy').look(h)); at(T.cue('h2').dur * .6, () => { cut(h, 1.75, { push: .12, d: 2 }); h.arms([132, 132]).face('joy').hop(1, 40); }); talk(h, 'h2', .15); b.look(0, 0); h.arms('down').face('smile');
  // each treasure gets its own beat
  const tape = E.prop('tape', 0, 0, { size: .72 }).hide(), bal = E.prop('balloon', 0, 0, { size: .8, col: 0 }).hide(), st0 = E.prop('pstar', 0, 0, { col: 0 }).hide();
  cut(b, 1.72, { dx: -30 }); b.turn(-1).face('happy'); st0.show().attach(b, 'handR', { dy: 26, front: true }); b.arms([12, 120]).sfx('pop', { gain: .5 });
  at(.95, () => { bal.show().attach(b, 'handL', { dy: -20, front: true }); b.arms([128, 120]).sfx('squeak', { gain: .4 }); }); at(1.9, () => { b.osc('rot', 5, 3, .8).sfx('boing', { gain: .35 }); E.fx('sparkle', [1190, 825], { n: 7, r: 70 }); });
  say(b, 'b2'); wait(1.72); E.insert = [E.t, E.t + 2.5]; shot(1175, 770, 3, -3); E.sfx('ting', { gain: .5 }); wait(Math.max(.95, T.cue('b2').dur - 1.72 + .25)); // the one lucky sock
  cut(h, 1.95); h.face('sus').look(.7, .8).tw({ tilt: 7 }, .2); talk(h, 'h3', .12);
  bal.hide(); st0.hide(); b.arms('shrug'); cut(b, 2, { push: .05 }); b.face('sad').look(-.4, .7); b.tw({ ear: 0 }, .3); talk(b, 'b3', .45);
  // the tape
  E.mark('The hole'); const wall = [[640, 330], [760, 240], [900, 205], [1040, 235], [1160, 330]], first = E.prop('pstar', 640, 420, { col: 1, layer: 900 });
  h.at(760).turn(-1).face('determined').tw({ y: 838 }, .01); reach(h, 'R', 652, 428, .01); b.at(1090).turn(-1).face('smile').arms('down'); shot(850, 560, 1.38); E.sfx('chomp', { gain: .3 }); wait(.35); talk(h, 'h4', .05); reach(h, 'L', 850, 660, .2);
  tape.show().attach(b, 'handR', { dy: 30, front: true }); b.arms([12, 78]).face('grin').moveTo(1010, null, .35).sfx('whoosh', { gain: .3 }); talk(b, 'b4', .1); tape.attach(h, 'handL', { dy: -8, front: true }); b.arms('down'); wait(.25);
  // looking at Buddy through what is left of it
  cut(h, 1.9, { dx: 30 }); release(h, 'R'); h.turn(1).face('deadpan').tw({ turn: .1 }, .15); { const p = h.anchor('face'); reach(h, 'L', p[0] - 40, p[1] + 34, .28); } E.sfx('swish', { gain: .3 }); wait(.4); say(h, 'h5'); wait(.95);
  cut(b, 2.1, { dy: 20 }); b.look(0, 0).face('oh'); E.overlay((c, t) => { const s = 1 + .02 * Math.sin(t * 5); c.save(); c.translate(960, 520); c.scale(s, s); c.beginPath(); c.rect(-1400, -900, 2800, 1900); c.moveTo(420, 0); c.arc(0, 0, 420, 0, 7, true); c.fillStyle = '#e8b877'; c.fill('evenodd'); for (const [r, w, col] of [[420, 20, '#7a4a35'], [470, 24, '#f7d8a5'], [600, 14, '#d39d5d'], [760, 14, '#d39d5d']]) K.ell(c, 0, 0, r, r, null, col, w); c.restore(); }, { dur: 1.05 }); wait(1.05);
  // the star lets go
  b.at(1160); shot(620, 480, 2.2); E.music(null, { fade: .4 }); first.osc('rot', 16, 3, .5); E.sfx('creak', { gain: .3, pitch: 1.6 }); wait(.45); first.tw({ tw: 9 }, 1.1, 'lin').keys('x', [[.3, 590], [.6, 640], [.95, 600]]); first.moveTo(null, 850, 1.1, 'in').sfx('slideDown', { gain: .3 }); E.cam.to({ y: 700 }, 1); wait(1.05); E.sfx('pat', { gain: .7 }); wait(.3); tape.hide(); release(h, 'L', .1);
  // the slide: rug, box, stars
  h.at(700).turn(1).set({ y: 860 }).face('oh'); b.at(1060).turn(-1).face('determined').set({ ear: .4 }); shot(960, 560, 1.12); E.music('rush', { vol: .9 }); say(b, 'b5');
  b.turn(-1); b.runTo(560, .42, { skid: false, scramble: false }); at(.42, () => { b.face('scared').arms([128, 128]).set({ gait: 0 }).tw({ lean: -.25, ear: 1 }, .15); b.tw({ x: 440 }, .3, 'out'); E.sfx('skid', { gain: .6 }); });
  at(.8, () => { b.turn(1).tw({ x: 1010, lean: -.2 }, .55, 'io').sfx('zip', { gain: .5 }); E.fx('lines', [760, 700], { dir: 1, len: 600 }); }); at(1.35, () => { b.spinBy(0, .1); b.set({ turn: -.8 }).tw({ turn: .8 }, .25); b.tw({ x: 760 }, .4, 'io').sfx('zip', { gain: .4, pitch: 1.2 }); });
  at(1.75, () => { b.turn(1).tw({ x: 1230, lean: -.3 }, .42, 'in').sfx('slideUp', { gain: .4 }); h.face('shock').arms([128, 128]).turn(1); E.cam.to({ x: 1160, y: 590, zoom: 1.35 }, .42, 'in'); });
  wait(2.17); box.hide(); E.sfx('crash', { gain: .8 }); E.cam.shake(26, .5); E.fx('poof', [1300, 760], { s: 2.2 }); burst(34, 1290, 760, 1.2); b.hide(); E.fx('flash', [0, 0], { a: .5 }); E.music(null, { fade: .05 }); wait(.35); dolly(960, 480, 1, .5); flutter(26, 960, 120, 1500, 760, 2.4); E.sfx('sparkle', { gain: .5 }); wait(1.0);

  E.scene('title', { title: E.meta.title, tr: 'iris', trDur: .4 }); E.music('theme'); E.mark('Title'); at(.1, () => E.sfx('pop', { gain: .4 })); wait(4.1);

  // ------------------------------------------------ stuck
  E.sc = room; E.cuts.push({ t: E.t, sc: room, tr: 'fade', dur: .4 }); E.mark('Stars everywhere'); E.music('sleuth', { vol: .8 });
  box.at(1420, 858).show().set({ full: 0, rot: 24 }); first.hide(); h.at(780).turn(1).arms('down').face('oh'); b.show().at(1160).turn(-1).set({ y: 860, lean: 0, stars: 12, sock: 1, ear: 0, turn: .35, gait: 0 }).arms('out').face('deadpan'); E.cam.wide(); shot(990, 590, 1.25); wait(.35);
  E.fx('sparkle', b, { n: 8 }); wait(.45); cut(b, 1.85, { push: .1, d: 3 }); b.look(-.6, .6); at(.6, () => b.look(.6, .7)); at(1.2, () => b.look(0, 0).arms('shrug')); talk(b, 'b6', .2);
  cut([h, b], 1.4); h.face('laugh').tw({ armL: -50 }, .2).bounce(14, 6, .8); at(.75, () => h.face('happy').arms([12, 95])); wait(.7); talk(h, 'h6', .05); h.arms('down');
  b.face('ouch').shake(26, 1, 13).osc('rot', 9, 6, 1).osc('ear', .8, 6, 1).sfx('chatter', { dur: .9, gain: .3 }).sfx('wobble', { gain: .35 }); E.fx('lines', b, { len: 260 }); h.face('grin'); wait(1.1); b.face('shock').look(0, .8); E.sfx('ting', { gain: .5 }); wait(.35); cut(b, 1.95, { rot: -3 }); talk(b, 'b7', .15);
  // Hipi plucks one, and it jumps back
  shot(985, 600, 1.6); h.moveTo(850, null, .3).face('determined'); const pk = E.prop('pstar', 1096, 730, { col: 4, layer: 900 }).hide(); reach(h, 'R', 1076, 700, .3); wait(.36); b.set({ stars: 11 }); pk.show().sfx('pop', { gain: .5 });
  h.tw({ ixR: 100, iyR: -196 }, .42, 'out'); pk.moveTo(966, 672, .42, 'out'); E.sfx('stretch', { gain: .3 }); b.look(-1, .3); wait(.62); h.look(1, .2); pk.tw({ rot: 14 }, .1).jitter(5, .25); wait(.25); pk.moveTo(1096, 720, .13, 'in').tw({ tw: 6.28 }, .13); E.fx('lines', [1046, 690], { len: 160, h: 60 }); wait(.13); pk.hide(); b.set({ stars: 12 }).squash(.12, .3).sfx('snap', { gain: .8 }); E.fx('impact', [1096, 700], { s: .5 }); h.face('shock').set({ openR: 1 }); b.face('shock'); wait(.5);
  release(h, 'R'); h.face('star').arms([132, 132]); cut(h, 1.9, { push: .06 }); h.hop(2, 34, .42); at(1.05, () => { h.face('happy').arms([12, 100]).set({ openR: 1 }); }); at(2.2, () => { h.arms([132, 132]).face('joy').hop(2, 40, .4); }); talk(h, 'h7', .1); h.arms('down');
  tree(1);

  // ------------------------------------------------ the quiet bit
  E.mark('I see a why'); E.music('blue', { vol: .85 });
  b.at(360).turn(1).set({ y: 806, stars: 12, lean: .04 }).face('sad').arms([-30, -30]).look(.1, .9); h.at(1060).turn(-1).face('oh').arms('down').look(b); shot(700, 600, 1.12); dolly(520, 590, 1.5, 4.5, 0, 'io'); E.sfx('wind', { dur: 3, gain: .12 }); wait(.5); at(1.3, () => h.face('sad')); talk(b, 'b8', .35);
  cut(b, 2.15, { push: .08, d: 3.4 }); b.face('sad', { shine: 1 }).look(.5, .5); b.tw({ tilt: 6 }, .8); talk(b, 'b9', .4);
  h.walkTo(690, 1.0); shot(530, 600, 1.4); wait(.85); h.tw({ y: 826 }, .3).face('smile').look(b); wait(.4); b.look(h);
  cut(h, 2.05); h.face('smile', { lid: .12 }); talk(h, 'h8', .3); cut(b, 2.15); b.look(1, -.1).face('plead'); talk(b, 'b10', .4);
  E.music(null, { fade: .3 }); cut(h, 2.05); h.face('determined').look(.2, -.2); wait(.25); push(h, 2.5, .5, { ease: 'back' }); h.face('star').tw({ perk: 1 }, .2); at(0, () => E.sfx('magic', { gain: .4 })); E.fx('sparkle', h, { anchor: 'top', n: 9, r: 170 }); h.arms([12, 150]).set({ ptR: 1 }); talk(h, 'h9', .25);

  // ------------------------------------------------ working it out
  E.music('sleuth', { vol: .85 }); h.at(800).set({ y: 860, ptR: 0, perk: 0 }).turn(1).arms('think').face('think'); b.at(1160).set({ y: 860, lean: 0 }).turn(-1).arms('down').face('smile'); b.look(h); shot(975, 580, 1.4); dolly(975, 580, 1.52, 5, 0, 'lin');
  const t2 = E.prop('pstar', 835, 690, { col: 2, layer: 900 }); h.look(b); say(h, 'h10'); at(1.15, () => { reach(h, 'R', 890, 660, .2); t2.moveTo(894, 676, .2); }); at(1.75, () => { release(h, 'R'); t2.tw({ tw: 7 }, .9, 'lin').moveTo(960, 868, .9, 'in').sfx('slideDown', { gain: .25 }); h.look(.2, .9); }); wait(Math.max(2.8, T.cue('h10').dur + .2));
  cut(b, 1.9, { dx: -20 }); b.face('think').arms([12, -55]); at(1.3, () => b.face('yum').tw({ tilt: 6 }, .2)); talk(b, 'b11', .12);
  cut(h, 1.9); h.face('deadpan').arms('down'); at(.8, () => h.face('sus').look(.8, 0)); talk(h, 'h11', .1); t2.hide();
  // over Hipi's shoulder while Buddy re-enacts it
  const os = hipi(560, 'smile', 1, { back: 1, size: 1.7, y: 1330, extra: 1 }); os.layer(1500).shadow(false).set({ tilt: 4 }); h.hide(); shot(980, 590, 1.3); b.at(1120).turn(-1).face('happy').arms('out'); say(b, 'b12'); at(1.0, () => { for (const [i, x] of [[0, 1330], [1, 960], [2, 1290]]) at(i * .5, () => b.turn(i % 2 ? -1 : 1).tw({ x }, .42, 'io').tw({ lean: -.18 }, .15).sfx('swish', { gain: .6, pitch: 1 + i * .1 }).fx('dust', { anchor: 'feet', s: .7 })); }); at(2.5, () => b.tw({ lean: 0 }, .2)); wait(Math.max(2.75, T.cue('b12').dur + .15)); os.hide(); h.show();
  cut(h, 1.75, { push: .22, d: .9 }); h.face('oh').arms('down'); wait(.3); say(h, 'h12'); at(.7, () => { h.face('star').arms([12, 100]).set({ ptR: 1 }); E.fx('emote', h, { anchor: 'top', sym: 'idea', dur: 1.3, s: .8 }); E.sfx('ding', { gain: .6 }); }); at(T.cue('h12').dur * .42, () => { cut(b, 1.8, { dx: -30 }); b.at(1160).turn(-1).arms([46, 46]).face('oh').look(0, 1).set({ lean: 0 }); at(.7, () => b.face('star').tw({ ear: 1 }, .15).squash(-.12, .3)); }); wait(T.cue('h12').dur + .25); b.set({ ear: 0 }).look(0, 0); h.set({ ptR: 0 });

  // the test, in two halves
  E.mark('Swoosh'); E.music(null, { fade: .5 });
  const test = charged => E.cutaway('floor', () => { // Hipi's hand lowers the balloon, round side down
    const y0 = 130, y1 = 318, col = E.prop('balloon', 960, y0, { size: 2.5, col: 0, str: 0, layer: 100 }).set({ rot: 180 }), hand = E.prop('grip', 960, y0 + 6, { size: 1.15, layer: 300 }), s = [[960, 0], [690, 1], [1230, 2]].map(([x, k]) => E.prop('pstar', x, 872 + (k ? 22 : 0), { size: 2.6, col: k + 2, layer: 200 + k }).set({ rot: k * 9 - 6, sy: .42 }));
    shot(960, 560, 1.06); if (charged) col.set({ pull: .5 }); for (const q of [col, hand]) q.moveTo(null, (q === hand ? 6 : 0) + y1, .9, 'io'); E.sfx(charged ? 'sparkle' : 'tick', { gain: .4 }); wait(charged ? .72 : 1.2);
    if (!charged) { s[0].osc('rot', 3, 5, .3); wait(.35); E.sfx('drip', { gain: .5 }); return wait(.35); }
    col.tw({ pull: 1 }, .2); s.forEach((q, i) => at(i * .16, () => { q.osc('rot', 10, 9, .3); at(.22, () => { q.tw({ sy: 1 }, .1); q.moveTo(960 + [0, -158, 158][i], [778, 712, 712][i], .16, 'in').tw({ tw: 6.28 }, .16); at(.16, () => { E.sfx('snap', { gain: .8, pitch: 1 + i * .15 }); q.squash(.3, .35); E.fx('sparkle', q, { n: 6, r: 150 }); }); }); })); wait(1.35);
  });
  bal.show().attach(h, 'handR', { dy: -4, front: true, rot: false }); bal.set({ size: .95, pull: 0 }); h.at(780).arms([12, 84]).face('determined'); b.at(1180).turn(-1).look(h).face('oh').arms('down'); cut([h, b], 1.35); talk(h, 'h13', .1); test(false);
  cut(b, 2.05); b.face('deadpan').look(-.5, .2); talk(b, 'b13', .25);
  h.at(860).turn(1); b.at(1130); bal.set({ size: .8 }); shot(995, 610, 1.6); h.face('grin'); say(h, 'h14'); wait(T.cue('h14').dur * .75); E.music('rush', { vol: .6 }); bal.detach().layer(900); { const x0 = 1050; reach(h, 'R', x0, 722, .12); bal.moveTo(x0 + 34, 766, .12); at(.14, () => { bal.osc('x', 34, 4.4, 1.9).set({ press: 1 }); h.osc('ixR', 34, 4.4, 1.9); }); for (let i = 0; i < 8; i++) at(.14 + i * .23, () => E.sfx('swish', { gain: .5, pitch: 1.1 + i * .05 })); }
  b.face('laugh').arms([100, 100]).tw({ ear: 1, wag: 1 }, .2).bounce(12, 6, 2); at(.15, () => say(b, 'b14')); bal.tw({ pull: .8 }, 1.8); wait(2.15); bal.set({ press: 0 }); test(true);
  E.music('wonder', { vol: .9 }); bal.set({ stars: 3, pull: .6 }).attach(h, 'handR', { dy: -4, front: true, rot: false }); release(h, 'R', .01); h.at(760).arms([128, 108]).face('joy'); b.at(1190).arms([132, 132]).face('star'); cut([h, b], 1.32, { push: .08 }); h.hop(2, 50, .4); b.hop(2, 60, .4); wait(.2); talk(h, 'h15', .1);
  tree(2);
  E.scene('tiny', { stop: 3.1 }); E.music('wonder', { vol: .7 }); say(null, 'h16', { off: false, x: 960 }); for (let i = 0; i < 9; i++) at(.2 + i * .33, () => E.sfx('swish', { gain: .22, pitch: 1.2 })); for (let i = 0; i < 10; i++) at(.7 + i * .2, () => E.sfx('pizz', { midi: 65 + [0, 2, 4, 7, 9][i % 5] + 12 * (i > 4), gain: .4 })); at(3.4, () => E.sfx('stretch', { gain: .25 })); for (let i = 0; i < 5; i++) at(3.7 + i * .12, () => E.sfx('pop', { gain: .45, pitch: 1 + i * .1 })); wait(Math.max(4.9, T.cue('h16').dur + .35));
  E.sc = room; E.cuts.push({ t: E.t, sc: room, tr: 'cut', dur: .4 }); E.music(null); bal.hide(); h.at(700).arms('down').face('happy').look(b); b.at(1060).turn(-1).arms('down').face('think').set({ turn: 0 }); cut(b, 1.7); say(b, 'b15'); at(T.cue('b15').dur * .5, () => { b.face('grin').arms([38, 150]).squash(-.2, .4).tw({ ear: 1 }, .15); push(b, 1.42, .18, { ease: 'back', dy: 40 }); E.backdrop('rays', { color: '#ffd257', only: [b] }); E.sfx('tada', { gain: .5 }); b.fx('sparkle', { n: 12, r: 210 }); }); wait(T.cue('b15').dur + .75); E.backdrop(null);

  // ------------------------------------------------ the rush: every cut is a new idea
  E.music('rush', { vol: 1 }); h.at(760).turn(1); b.at(1120).turn(-1).arms('down'); shot(940, 570, 1.4); h.face('star').arms([12, 100]).set({ ptR: 1 }); at(T.cue('h17').dur * .47, () => { cut(b, 1.9, { push: .15, d: 1.6 }); b.face('determined').arms([-30, -30]).tw({ ear: 1, lean: -.08 }, .2); b.shake(4, 1.4, 14); E.sfx('chatter', { dur: 1.2, gain: .2 }); }); talk(h, 'h17', .05); b.set({ lean: 0 }); h.set({ ptR: 0 });
  const spots = [[560, 300, 1], [700, 200, 2], [860, 150, 3], [1060, 150, 4], [1220, 200, 0], [1350, 300, 1]], deco = spots.map(([x, y, col]) => E.prop('balloon', x, y + 90, { col, str: 0, size: .92, layer: -80 }).hide());
  const slide = (x0, x1, y, zoom, col, midi) => { const p = E.prop('balloon', x0, 742, { col, layer: 850, press: .6 }); b.at(x0).turn(Math.sign(x1 - x0)).face('laugh').arms('hug').set({ ear: 1, stars: Math.max(0, b.v('stars')) }); shot((x0 + x1) / 2, y, zoom); p.at(x0 + 40 * b.dir, 760).moveTo(x1 + 40 * b.dir, null, .62, 'io'); b.tw({ x: x1 }, .62, 'io').tw({ lean: -.2 }, .1).sfx('zip', { gain: .4 }); E.sfx('swish', { gain: .6 }); for (let i = 0; i < 4; i++) at(i * .14, () => b.fx('dust', { anchor: 'feet', s: .8 })); wait(.62); p.hide(); E.sfx('xylo' in {} ? '' : 'pizz', { midi, gain: .5 }); };
  const stick = (i, who, x, zoom, dir) => { const [sx, sy] = spots[i], p = deco[i], other = who === h ? b : h; other.set({ alpha: 0 }); at(1.2, () => 0); who.set({ alpha: 1 }); who.at(x).turn(dir).face('determined').set({ lean: 0 }); const tx = sx, ty = sy + 90; shot((tx + x) / 2, (ty + 470) / 2 + 40, zoom); at(-.2, () => p.at(x + dir * 112, 600)); p.show(); reach(who, 'R', x + dir * 104, 604, .01); who.jumpTo(x, 860, 70, .42); p.moveTo(tx, ty, .34, 'out'); at(.34, () => { p.squash(.22, .4).sfx('pop', { gain: .6, pitch: .9 + i * .08 }); who.face('grin'); release(who, 'R', .2); }); wait(.52);
    for (let k = 0; k < 3; k++) at(k * .11, () => { p.set({ stars: k + 1 }); E.sfx('snap', { gain: .45, pitch: 1.1 + k * .15 }); }); b.set({ stars: Math.max(0, 12 - (i + 1) * 2) }); E.fx('sparkle', p, { n: 7, r: 130 }); wait(.42); other.set({ alpha: 1 }); };
  h.hide(); slide(500, 1420, 620, 1.18, 1, 65); h.show(); stick(0, h, 700, 1.55, -1); h.hide(); slide(1420, 520, 640, 1.3, 2, 67); h.show(); stick(1, h, 820, 1.5, -1);
  shot(960, 800, 2.3, 4); h.hide(); { const p = E.prop('balloon', 760, 772, { col: 3, layer: 850, press: .7 }); b.at(720).turn(1).arms('hug').face('joy'); p.moveTo(1240, null, .55, 'io'); b.tw({ x: 1200 }, .55, 'io').sfx('skid', { gain: .4 }); wait(.55); p.hide(); } h.show();
  stick(2, h, 960, 1.4, -1); at(.05, () => {}); b.at(1240).face('grin').arms('down'); stick(3, b, 1180, 1.4, -1); h.at(640).face('happy'); stick(4, h, 1100, 1.4, 1); stick(5, b, 1230, 1.5, 1);
  // a near miss: the dog is wearing the balloon
  b.at(1090).turn(-1).face('oh').arms('out').set({ lean: 0, stars: 0, turn: .2 }); h.at(700).turn(1).arms('down').face('oh'); const hat = E.prop('balloon', 0, 0, { col: 4, stars: 2, pull: .4, layer: 950 }).attach(b, 'top', { dy: 18, front: true }); cut([h, b], 1.35); E.music(null, { fade: .08 }); b.look(0, -1); E.sfx('squeak', { gain: .6 }); wait(.55); h.look(b); b.face('deadpan'); wait(.45); h.face('laugh').bounce(12, 6, .6); b.face('laugh').bounce(12, 6, .6); h.sfx('voice:hipi:snicker', { gain: .3 }); wait(.65); hat.hide();
  tree(3);

  // looking straight up at the last one
  E.scene('up', { keySide: -1, rim: '#ffe7a8' }); E.music('sleuth', { vol: .6 }); const bb = buddy(960, 'ouch', 1, { size: 1.55, y: 1610, turn: 0 }), hh = hipi(960, 'determined', 1, { size: .95, y: 925, turn: .1 }); hh.layer(500); bb.layer(-200).arms([128, 128]).set({ ear: 0 }); const top = E.prop('balloon', 1030, 470, { col: 0, size: .85, layer: 900, stars: 2, pull: .5 });
  shot(960, 700, 1.02, -3); dolly(960, 670, 1.1, 5, 3, 'lin'); reach(hh, 'R', 1036, 480, .01); hh.arms([70, 12]); hh.osc('rot', 3, .8, 5); bb.osc('rot', 1.4, .8, 5); say(hh, 'h18'); wait(T.cue('h18').dur + .1);
  for (const a of [hh, bb]) a.set({ y: a.v('y') - 190 }); hh.set({ iyR: hh.v('iyR') }); top.set({ y: top.v('y') - 190 }); shot(960, 800, 1.25); bb.look(0, -1).face('ouch', { style: 'n', eo: .8 }); bb.jitter(4, 2.4); talk(bb, 'b16', .05);
  for (const a of [hh, bb]) a.set({ y: a.v('y') + 190 }); top.set({ y: top.v('y') + 190 }); shot(960, 560, 1.25, 4); { const q = [1000, 372]; hh.tw({ sy: 1.08 }, .5); reach(hh, 'R', q[0], q[1], .55, 'io'); top.moveTo(q[0] + 4, q[1] - 6, .55, 'io'); E.sfx('stretch', { gain: .4 }); wait(.6); top.moveTo(960, 330, .14, 'in'); wait(.14); top.squash(.3, .5).sfx('pop', { gain: .9 }); E.fx('sparkle', top, { n: 12, r: 190 }); E.sfx('ding', { gain: .5 }); hh.face('joy').tw({ sy: 1 }, .2); release(hh, 'R'); hh.arms([128, 128]); wait(.5); hh.face('shock').osc('rot', 16, 2.4, .9); bb.face('scared').osc('rot', 9, 2.4, .9); E.sfx('wobble', { gain: .6 }); E.cam.to({ rot: -7 }, .8); wait(.85); }
  E.sc = room; E.cuts.push({ t: E.t, sc: room, tr: 'cut', dur: .4 }); const last = E.prop('balloon', 960, 150, { col: 0, stars: 3, str: 0, size: .92, layer: -80 });
  shot(620, 590, 1.25); pile.at(590, 872); h.at(760).set({ y: 200, spin: -30 }).turn(-1).face('shock').arms([128, 128]).layer(5); b.at(860).set({ y: 60, spin: 20 }).face('scared').arms([128, 128]); E.sfx('fall', { gain: .4 }); h.moveTo(440, 800, .5, 'in').tw({ spin: -360 }, .5, 'lin'); b.moveTo(740, 806, .62, 'in').tw({ spin: 360 }, .62, 'lin'); at(.5, () => { pile.squash(.5, .6); h.set({ spin: 0 }).squash(.35, .5).face('dizzy'); E.sfx('thud', { gain: .5 }); E.cam.shake(16, .3); }); at(.62, () => { b.set({ spin: 0 }).squash(.35, .5).face('dizzy'); pile.squash(.4, .6); E.sfx('pfft', { gain: .5 }); E.fx('poof', [600, 820], { s: 1.6 }); }); wait(1.5); h.face('grin').look(b); b.face('grin').look(h); wait(.5);

  // ------------------------------------------------ ready or not
  E.mark('Ready or not'); E.music('rush', { vol: .8 });
  E.cutaway('yard', () => { const q = mimi(330, 'joy', 1, { size: 1.05 }); shot(420, 560, 1.7); q.arms([128, 128]).hop(1, 70, .4); say(q, 'm7'); wait(1.35); E.cam.to({ x: 900, y: 590, zoom: 1.25 }, 1.0); q.face('grin').runTo(1400, 1.25, { skid: false, scramble: false }); q.tw({ size: .66, y: 826 }, 1.25, 'in'); wait(Math.max(1.3, T.cue('m7').dur - 1.35 + .1)); });
  E.music(null, { fade: .1 }); h.at(700).set({ y: 860 }).turn(1).face('shock').arms([128, 128]).layer(0); b.at(960).set({ y: 860, turn: .4 }).turn(1).face('shock').arms('down'); pile.at(330, 872); shot(900, 580, 1.3); E.sfx('thump', { gain: .6 }); at(.22, () => E.sfx('thump', { gain: .6 })); wait(.35); h.face('determined').arms([12, 120]).set({ ptR: 1 }); talk(h, 'h19', .02); h.set({ ptR: 0 });
  dusk.tw({ a: 1 }, .18); fairy.layer(4200); for (const d of [...deco, last]) d.layer(4100).tw({ pull: .85 }, .4); E.sfx('click', { gain: .8 }); h.arms('down').hide(); b.hide(); shot(960, 540, 1); wait(.5);
  // the door opens and a small shape stands in the light
  let q = mimi(1850, 'oh', -1, { size: 1 }); q.hide(); shot(1660, 560, 1.4); door.tw({ open: 1, light: 1 }, .7, 'io').layer(4050); E.sfx('creak', { gain: .5 }); q.show().layer(4060).set({ y: 868 }); wait(.95); q.walkTo(1600, .9); E.cam.to({ x: 1560, y: 570, zoom: 1.6 }, 1); wait(1);
  E.music('wonder', { vol: 1 }); fairy.tw({ on: 1 }, 1.7, 'lin'); for (let i = 0; i < 12; i++) at(i * .13, () => E.sfx('ting', { gain: .22, pitch: .8 + i * .05 })); shot(960, 400, 1.12); dolly(960, 430, 1.0, 2.2, 0, 'io'); for (const d of deco) d.osc('rot', 5, .5, 14); wait(2.1);
  cut(q, 2.1, { push: .1, d: 3 }); q.face('star', { mo: .3 }).look(-.4, -.7).tw({ perk: 1 }, .3); wait(.35); talk(q, 'm8', .5);
  h.show().at(960).layer(4060).turn(1).face('happy').set({ y: 860 }).arms('down'); b.show().at(610).layer(4055).turn(1).face('smile').arms('down').set({ wag: 1, ear: .5 }); q.at(1330).face('happy').look(h); door.tw({ open: 0, light: 0 }, .6); dusk.tw({ a: .42 }, 1); shot(980, 560, 1.2); dolly(980, 570, 1.28, 4, 0, 'lin'); wait(.3); q.arms([-40, -40]); talk(q, 'm9', .3);
  cut(b, 2.0); b.face('smug').look(1, 0); talk(b, 'b17', .35); cut(q, 2.05); q.face('laugh').bounce(8, 6, .7).voice('snicker', { gain: .3 }); wait(.75);
  shot(1140, 580, 1.5); h.face('smile').arms([12, 75]).set({ openR: 1 }); q.face('happy').look(h); talk(h, 'h20', .3);
  // the hug, and the oldest joke in physics
  q.walkTo(1190, .45); b.walkTo(690, .5); shot(950, 580, 1.35); h.arms('out').face('joy'); wait(.5); q.arms('hug').face('joy'); b.arms('hug').face('joy'); push([h, q, b], 1.6, .5); wait(.62); E.music(null, { fade: .02 }); E.sfx('zap', { gain: .7 }); E.fx('flash', [0, 0], { a: .8, col: '#fff6b0' }); E.fx('impact', [1090, 690], { s: 1.1 }); E.cam.shake(18, .3); q.set({ puff: 1 }).face('shock').arms([128, 128]); h.face('shock').arms([128, 128]).tw({ perk: 1 }, .1); b.face('shock').arms([128, 128]).set({ ear: 1 }); wait(.35);
  for (const a of [h, q, b]) a.face('deadpan').arms('down').look(0, 0).tw({ turn: 0 }, .15); E.sfx('tick', { gain: .5 }); wait(.45); E.sfx('blink', { gain: .5 }); for (const a of [h, q, b]) a.tw({ eo: 0 }, .06); at(.1, () => { for (const a of [h, q, b]) a.tw({ eo: 1 }, .08); }); wait(.55); q.face('star').arms([128, 128]).hop(3, 60, .3); cut(q, 1.9, { dy: 80 }); talk(q, 'm10', .1, { gain: 1.25 }); E.music('theme', { vol: .8 }); shot(950, 580, 1.4); for (const a of [h, q, b]) a.laugh(1.3, { voice: false }); h.voice('laugh', { gain: .3 }); b.voice('laugh', { gain: .25 }); wait(1.35); q.tw({ puff: 0 }, .8);
  // the sock
  E.music('sleuth', { vol: .7 }); dusk.tw({ a: .3 }, .5); h.at(720).turn(1).face('smile').arms('down').set({ turn: .45, perk: 0 }); b.at(1060).turn(1).face('happy').arms('down').set({ turn: .5, ear: .4 }); q.at(750).turn(1).arms('down').face('sus').set({ turn: .5, y: 868 }).layer(4070); h.at(60); shot(900, 610, 1.7); q.look(.8, .3).tw({ tilt: 8 }, .3); wait(.3); talk(q, 'm11', .1); shot(985, 720, 2.9); E.sfx('ting', { gain: .6 }); wait(.75);
  const sk = E.prop('sockprop', 0, 0, { layer: 4090 }); b.set({ sock: 0 }).face('shock').turn(-1); sk.attach(b, 'handR', { dy: 40, front: true }); sk.layer(4090); b.arms([12, 128]); E.sfx('pop', { gain: .6 }); cut(b, 1.85); wait(.15); at(.5, () => b.face('star').hop(2, 40, .4)); talk(b, 'b18', .2);
  h.at(900).turn(1).face('smug').arms([38, 12]).look(0, 0).set({ turn: 0 }).layer(4080); b.at(1230).turn(-1).look(h); q.at(600).turn(1).look(h).face('happy'); cut(h, 1.75, { push: .1, d: 2.4 }); E.music(null, { fade: .4 }); wait(.35); talk(h, 'h21', .1); h.tw({ asym: 1 }, .15).sfx('ding', { gain: .5 }); wait(.35);
  const p = h.anchor('face'); room.iris = { t0: E.t, close: .5, hold: .55, shut: .2, x: p[0], y: p[1], r: 215 }; E.sfx('slideDown', { gain: .35 }); wait(1.1); E.sfx('pop', { gain: .5 }); wait(.2);
  E.scene('endcard', { ask: 'What can YOUR balloon pick up?' }); E.mark('Your turn'); E.music('theme'); E.endT = E.t; E.endTalk = hipi(-3000, 'happy', 1, { extra: 1 }); wait(.9); say(E.endTalk, 'h22'); wait(6.6); E.music(null, { fade: .8 }); wait(.9); E.total = E.t;
};
