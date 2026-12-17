// Flip & Tusk, episode 1: The Golden Fish
module.exports = {
  title: 'The Golden Fish',
  description: 'Tusk the walrus catches a shiny golden fish. Flip the penguin wants it, badly! He sneaks, he fishes, he even dives under the ice... but the little golden fish has a very big surprise waiting.',
  tags: 'flip and tusk, funny cartoon, cartoon for kids, no dialogue cartoon, penguin cartoon, walrus, golden fish, slapstick, funny animation, kids cartoon, silent cartoon, tiny wiggle tv',
  thumb: { t: 29.75, text: 'THE GOLDEN FISH!', pos: 'bottom', y: 420 },
  build(E, T) {
    const GY = T.GY, K = T.K;
    const plan = (what) => (c, t) => { K.ell(c, 0, 34, 86, 18, '#fff', K.INK, 5); K.ell(c, 0, 32, 58, 10, '#dfe8f5'); c.save(); c.translate(0, 26); c.rotate(-0.12 + Math.sin(t * 5) * 0.05); T.fishShape(c, 4, -26, 0.9, '#ffc21f'); c.restore(); if (what === 'rod') { c.beginPath(); c.moveTo(-96, 70); c.quadraticCurveTo(-60, -60, 40, -86); K.paint(c, null, K.INK, 11); K.paint(c, null, '#e8b04a', 5); K.line(c, [[40, -86], [30, -40]], K.INK, 3); } else for (let i = 0; i < 3; i++) K.twinkle(c, -70 + i * 70, -56 + (i % 2) * 14, 13 + 6 * Math.sin(t * 6 + i), '#ffd633', t + i); };

    E.defProp('snowsuit', { w: 220, h: 290, shadow: false, stretch: false, anchors: () => ({ top: [8, -290] }), draw(c, P) { // snowman costume with eye holes
      K.line(c, [[-70, -150], [-150, -210]], '#8a5228', 9); K.line(c, [[80, -150], [158, -200]], '#8a5228', 9);
      K.blob(c, (q) => { q.beginPath(); q.arc(0, -100, 108, 0, T.TAU); }, '#ffffff', { sh: [-10, -10], dark: '#cfe4f6' });
      for (const y of [-128, -92, -56]) K.ell(c, 6, y, 8, 8, K.INK);
      const head = () => { c.beginPath(); c.arc(8, -196, 88, 0, T.TAU); c.moveTo(18, -176); c.arc(-14, -176, 32, 0, T.TAU); c.moveTo(84, -176); c.arc(50, -176, 34, 0, T.TAU); };
      head(); c.fillStyle = '#ffffff'; c.fill('evenodd'); c.save(); head(); c.clip('evenodd'); c.beginPath(); c.arc(24, -180, 88, 0, T.TAU); c.arc(8, -196, 96, 0, T.TAU, true); c.fillStyle = '#cfe4f6'; c.fill(); c.restore(); head(); K.paint(c, null, K.INK, 6);
      K.blob(c, (q) => { q.beginPath(); q.roundRect(-34, -330, 84, 60, 8); }, '#d8463f', { sh: [8, 0] }); K.rr(c, -52, -282, 120, 16, 7, '#d8463f', K.INK, 5);
    } });
    E.defProp('carrot', { w: 80, h: 30, shadow: false, draw(c, P) { K.poly(c, [[-4, -16], [74, 0], [-4, 16]], '#ff8a1f', K.INK, 5); K.line(c, [[14, -6], [20, 4]], '#d96a0c', 3); K.line(c, [[34, -5], [38, 3]], '#d96a0c', 3); } });

    // =============== COLD OPEN: the catch ===============
    E.scene('floe');
    const hole = E.prop('hole', 1000, 930);
    const mound = E.prop('mound', 330, 890);
    const tusk = E.add('tusk', 1400, undefined, { dir: -1, face: 'asleep' });
    const rod = E.prop('rod'); tusk.hold(rod, 'L', { arm: 62 });
    const line = E.rope([rod, 'tip'], [hole, 'center'], { color: '#ffffff', w: 3, z: 100 });
    const bucket = E.prop('bucket', 1730, undefined, { fish: 0 });
    const flip = E.add('flip', 330); flip.set({ sy: 0.02 });
    const gold = E.add('fish', 1000, 930, { look: { gold: true }, size: 0.95 }); gold.hide();

    E.music('chill'); E.cam.cut({ x: 1230, y: 610, zoom: 1.5 });
    tusk.fx('zzz', { anchor: 'head', dur: 1.1 }); tusk.voice('snore', { gain: 0.6 });
    E.wait(0.8);
    rod.tw({ bend: 1 }, 0.08, 'snap'); rod.osc('bend', 0.22, 9, 2.0); E.sfx('twang'); E.music(null); E.fx('bubbles', [1000, 930], { n: 5, h: 120 }); // a bite!
    E.wait(0.25);
    tusk.take('shock'); E.wait(0.75);
    tusk.face('determined'); tusk.osc('rot', 5, 5, 0.9); tusk.voice('grumble', { dur: 0.9 }); E.sfx('stretch'); E.cam.to({ x: 1150, y: 560, zoom: 1.25 }, 0.9);
    E.wait(0.9);
    line.t1 = E.t; rod.tw({ bend: 0 }, 0.3, 'elastic'); // out it comes
    gold.show(); gold.set({ spin: -90 }); E.fx('splash', [1000, 925], { s: 1.3 }); E.sfx('splash'); E.sfx('whistleUp', { gain: 0.5 });
    gold.keys('y', [[0.5, 300, 'out']]); gold.tw({ spin: 270 }, 0.5, 'out'); E.cam.to({ x: 1080, y: 460, zoom: 1.15 }, 0.45, 'out');
    tusk.face('oh'); tusk.look(-0.2, -1);
    E.wait(0.5);
    E.cutaway('rays', { color: '#2fb6d2' }, () => { // glory shot
      const g = E.add('fish', 960, 660, { look: { gold: true }, size: 3.1, face: 'smile' }); g.set({ rot: -7 }); g.osc('rot', 3, 0.4, 2.2); g.osc('y', 14, 0.5, 2.2);
      E.sfx('magic'); E.music('heroic'); E.fx('sparkle', g, { n: 12, r: 400, dur: 2.1, s: 1.6 }); E.cam.cut({ zoom: 1 }); E.cam.to({ zoom: 1.18 }, 2.1, 'out'); E.wait(2.1);
    });
    E.music(null); E.mark('catch');
    tusk.tw({ armR: 105 }, 0.12, 'out'); rod.detach(); rod.hide();
    const hand = tusk.anchor('handR', E.t + 0.3); gold.set({ spin: 0 }); gold.turn(1); gold.tw({ x: hand[0], y: hand[1] }, 0.3, 'in'); E.sfx('slideDown', { gain: 0.5 });
    E.wait(0.3);
    gold.attach(tusk, 'handR'); gold.turn(-1); gold.layer(3); tusk.squash(0.16, 0.4); E.sfx('pop'); gold.face('gulp');
    tusk.face('love', 0.14, 'big'); tusk.fx('hearts', { anchor: 'head' }); tusk.voice('aww'); E.music('love'); E.cam.to({ x: 1260, y: 520, zoom: 1.5 }, 0.5);
    E.wait(1.5);
    // someone is watching...
    E.music(null); E.cam.cut({ x: 400, y: 660, zoom: 2.1 }); E.mark('peek');
    E.wait(0.25); flip.tw({ sy: 1 }, 0.22, 'big'); flip.sfx('pop'); flip.face('oh'); flip.look(1, -0.2);
    E.wait(0.7); flip.sfx('blink'); E.wait(0.35);
    flip.face('star', 0.1, 'big'); flip.sfx('sparkle'); flip.fx('sparkle', { anchor: 'face', n: 6, r: 130 });
    E.wait(0.9);
    E.backdrop('speed', { color: '#ffb52e', only: [flip] }); E.cam.punch(flip, 2.7); flip.snicker(1.1); E.sfx('sting', { gain: 0.5 });
    E.wait(1.25); E.backdrop(null);
    E.title();

    // =============== ACT 1: the sneak ===============
    E.mark('act1'); E.cam.wide(); E.music('stroll'); flip.set({ sy: 0.02 }); flip.face('neutral', 0);
    tusk.turn('right'); tusk.face('happy'); E.wait(0.35);
    gold.detach(); gold.layer(0); gold.tw({ spin: -90 }, 0.4); gold.arcTo(1730, 800, 170, 0.42, { land: false }); // into the bucket
    E.wait(0.42); E.sfx('pop'); bucket.squash(0.2, 0.3); gold.face('sus');
    tusk.tw({ armR: 60 }, 0.15); E.at(0.2, () => { bucket.squash(0.12, 0.2); E.sfx('pat', { at: 1700 }); }); E.at(0.45, () => { bucket.squash(0.12, 0.2); E.sfx('pat', { at: 1700 }); });
    E.wait(0.8);
    tusk.turn('left'); tusk.arms('down'); tusk.voice('yawn'); tusk.face('sleepy', 0.6); E.wait(1.2);
    tusk.face('asleep', 0.4); tusk.fx('zzz', { anchor: 'head', dur: 6.2 }); tusk.voice('snore', { gain: 0.6 }); E.wait(0.9);
    E.cam.to({ x: 560, y: 600, zoom: 1.55 }, 0.5); E.music('scheme');
    E.wait(0.4); flip.tw({ sy: 1 }, 0.22, 'big'); flip.sfx('pop'); flip.face('scheme'); flip.look(1, 0);
    E.wait(0.6); flip.think(plan('eat'), 1.5); E.wait(1.7);
    flip.jumpTo(640, GY, 250, 0.55); E.wait(0.85);
    flip.face('determined'); E.music('sneak'); E.cam.wide(0.9); flip.layer(-500);
    flip.sneakTo(1140, 2.0).w();
    // Tusk stirs: freeze!
    E.music(null); tusk.squash(0.1, 0.4); tusk.voice('mumble', { dur: 0.7 }); tusk.face('sleepy', 0.1);
    flip.face('scared', 0.08, 'big'); flip.arms('up', 0.08); flip.fx('sweat', { anchor: 'head' }); E.sfx('heartbeat'); E.at(0.6, () => E.sfx('heartbeat'));
    E.wait(1.25);
    tusk.face('asleep', 0.3); tusk.voice('snore', { gain: 0.6 }); E.wait(0.5);
    flip.face('smile'); flip.arms('down'); flip.voice('phew'); E.wait(0.5);
    E.music('sneak'); flip.face('determined'); flip.sneakTo(1910, 2.6).w();
    flip.layer(0); flip.turn('left'); flip.face('yum'); flip.arms('reach'); E.cam.to({ x: 1680, y: 600, zoom: 1.65 }, 0.5); E.music(null);
    E.wait(0.7);
    flip.hold(gold, 'R', { arm: 100 }); gold.set({ spin: 0 }); gold.turn(-1); E.sfx('pop'); bucket.squash(0.15, 0.3); // got it!
    flip.face('joy'); flip.hop(2, 36, 0.24); E.music('heroic');
    E.wait(0.9);
    E.music(null); gold.face('angry', 0.1, 'big'); E.sfx('squeak'); gold.osc('rot', 12, 7, 0.5); E.wait(0.5);
    flip.face('oh'); flip.look(-1, 0); E.wait(0.5);
    gold.osc('rot', 40, 4.5, 0.72); flip.face('ouch', 0.06); flip.osc('turn', 0.8, 4.5, 0.72); flip.shake(8, 0.72, 9); // slap slap slap
    for (let i = 0; i < 3; i++) E.at(i * 0.22 + 0.05, () => { E.sfx('splat', { at: flip, pitch: 1.35 }); flip.fx('impact', { anchor: 'face', s: 0.5 }); });
    E.wait(0.85); flip.face('dizzy'); E.wait(0.35);
    E.cam.to({ x: 1560, y: 560, zoom: 1.25 }, 0.3); tusk.face('sus', 0.12); tusk.sfx('blink'); E.wait(0.6); // uh oh
    tusk.turn('right');
    gold.attach(flip, 'handL', { dy: 10 }); gold.layer(-3); flip.arms([70, 12]); flip.face('whistle'); flip.voice('hum', { dur: 1.5 }); flip.fx('notes', { anchor: 'head' });
    E.wait(0.7); tusk.look(1, 0.6); tusk.emote('?'); E.wait(1.1);
    tusk.face('sus'); tusk.look(1, 0.2); E.wait(0.6);
    gold.attach(flip, 'top', { dy: 34 }); gold.layer(3); gold.turn(1); E.sfx('pop'); gold.face('laugh'); gold.voice('nya'); gold.bounce(10, 6, 0.9); // the fish tells on him
    flip.face('gulp'); flip.look(0, -1); flip.fx('sweat', { anchor: 'head' });
    E.wait(1.1);
    E.music('tense'); tusk.rage(1.2); E.cam.to({ x: 1500, y: 520, zoom: 1.12 }, 0.5); flip.face('scared'); flip.jitter(6, 1.2);
    E.wait(1.2);
    E.music(null); tusk.face('angry'); tusk.jumpTo(1900, null, 430, 0.8); E.cam.to({ x: 1560, y: 440, zoom: 1.0 }, 0.4); E.mark('bellyflop');
    E.at(0.3, () => { flip.look(0, -1); flip.face('gulp', 0.1); }); E.at(0.55, () => { flip.face('deadpan', 0.08); flip.tw({ turn: 0 }, 0.08); });
    E.wait(0.94);
    gold.detach(); gold.layer(0); gold.face('joy'); gold.tw({ spin: -450 }, 0.85, 'lin'); gold.arcTo(1730, 800, 420, 0.85, { land: false }); E.at(0.85, () => { E.sfx('pop'); bucket.squash(0.2, 0.3); });
    flip.flatten(); flip.tw({ turn: 0.55 }, 0); E.cam.shake(36, 0.5); E.sfx('crash'); E.fx('ring', [1900, GY], { flat: true, s: 2.2 }); E.fx('text', [1900, 420], { text: 'SPLAT!', col: '#ff5a5a', s: 1.1 });
    E.wait(1.2);
    tusk.calm(0.4); tusk.face('smug'); tusk.turn('left'); E.wait(0.5);
    tusk.tw({ armR: 80 }, 0.15); E.wait(0.2);
    gold.attach(tusk, 'center', { dx: 30, dy: 110 }); gold.layer(3); gold.set({ spin: 0 }); gold.turn(-1); gold.tw({ rot: -70 }, 0); gold.face('deadpan'); tusk.arms([30, 30]); E.sfx('pop'); bucket.squash(0.15, 0.3);
    E.music('stroll'); E.cam.wide(1.0); tusk.walkTo(1400, 2.0).w();
    tusk.voice('yawn'); tusk.face('sleepy', 0.5); E.wait(0.9); tusk.face('asleep', 0.4); tusk.fx('zzz', { anchor: 'head', dur: 11 }); E.wait(0.5);
    E.cam.to({ x: 1780, y: 660, zoom: 1.7 }, 0.5); E.wait(0.6);
    flip.unflatten(); E.wait(0.55); flip.face('dizzy'); flip.osc('rot', 7, 1.5, 0.9); E.sfx('wobble', { gain: 0.5 }); E.wait(1.0);
    flip.shakeHead(3); flip.face('angry', 0.3); E.wait(0.9);
    flip.emote('idea'); flip.face('scheme'); E.wait(1.1);

    // =============== ACT 2: gone fishing ===============
    E.mark('act2'); E.music('scheme'); flip.layer(-500); flip.arms('down'); E.cam.wide(0.5);
    flip.zipTo(330).w(0.2); flip.set({ sy: 0.02 }); flip.layer(0);
    E.cam.to({ x: 520, y: 600, zoom: 1.5 }, 0.5);
    for (let i = 0; i < 5; i++) E.at(i * 0.17, () => { E.fx('snow', [330 + (i % 2 ? 70 : -70), 740], { n: 7 }); E.sfx('pat', { pitch: 0.8 + i * 0.1 }); }); // busy behind the mound
    E.wait(1.0);
    const suit = E.prop('snowsuit', 0, 0); suit.attach(flip, 'feet'); suit.layer(3);
    const carrot = E.prop('carrot', 0, 0); carrot.attach(flip, 'mouth', { dx: 6, dy: 4 }); carrot.layer(4);
    flip.turn('right'); flip.face('neutral', 0, 'lin', { sm: 0 }); flip.tw({ sy: 1 }, 0.25, 'big'); E.sfx('pop'); E.sfx('tada', { gain: 0.45 }); // ta-da: a snowman
    E.wait(0.9); flip.look(1, 0); flip.sfx('blink'); E.wait(0.35); flip.look(-1, 0); E.wait(0.35); flip.look(1, 0); E.wait(0.3);
    const scoot = (x1, n, each) => { const x0 = flip.v('x'); for (let i = 0; i < n; i++) E.at(i * each, () => { flip.tw({ x: x0 + ((x1 - x0) * (i + 1)) / n }, each * 0.7, 'out'); flip.imp_({ k: 'hop', amp: 26, dur: each * 0.7 }); E.sfx('pizz', { midi: 60 + [0, 2, 4, 5, 7, 9][i % 6], at: flip }); }); E.wait(n * each); };
    E.music('sneak'); E.cam.wide(0.7); scoot(720, 3, 0.36);
    E.music(null); tusk.face('sus', 0.08); tusk.sfx('blink'); flip.look(0, 0); E.mark('redlight'); // red light!
    E.wait(1.2); tusk.face('asleep', 0.3); tusk.voice('snore', { gain: 0.5 }); E.wait(0.7);
    flip.look(1, 0); flip.sfx('blink'); E.wait(0.3); E.music('sneak'); scoot(960, 3, 0.3);
    E.music(null); tusk.face('sus', 0.06); tusk.sfx('blink'); flip.look(0, 0); tusk.emote('?', 0.9); E.cam.to({ x: 1150, y: 560, zoom: 1.3 }, 0.4);
    E.wait(1.3); suit.fx('sweat', { anchor: 'top', dy: 60 }); E.wait(0.5); tusk.face('asleep', 0.3); E.wait(0.6);
    flip.look(1, 0); E.music('sneak'); scoot(1100, 2, 0.24);
    E.music(null); tusk.face('deadpan', 0.06, 'big', { lx: 0.9 }); tusk.sfx('blink'); flip.look(0, 0); E.cam.to({ x: 1200, y: 560, zoom: 1.55 }, 0.3);
    E.wait(0.9); flip.osc('lx', 0.9, 3, 0.9); E.sfx('tick', { dt: 0 }); E.sfx('tick', { dt: 0.3 }); E.sfx('tick', { dt: 0.6 }); E.wait(1.0);
    tusk.tw({ lean: 0.16 }, 0.3); tusk.voice('hmm'); E.wait(0.7);
    carrot.detach(); tusk.hold(carrot, 'R', { arm: 95 }); carrot.layer(4); E.sfx('pop'); flip.face('shock', 0.08, 'big'); // he takes the nose
    E.wait(0.6); tusk.tw({ lean: 0 }, 0.2); tusk.face('think'); E.wait(0.6);
    tusk.eat(carrot); E.sfx('chomp', { dt: 0.25 }); E.wait(0.9); tusk.face('yum'); tusk.arms([30, 30]); E.wait(0.5);
    tusk.face('oh', 0.2, 'io', { mo: 0.8, by: 0.9 }); for (const k of [0, 0.5]) E.at(k, () => { tusk.squash(-0.14, 0.45, 1); tusk.voice('gasp', { pitch: 0.9 + k * 0.3 }); tusk.tw({ lean: -0.12 - k * 0.3 }, 0.35, 'out'); }); // ah... ah...
    E.wait(1.15);
    tusk.tw({ lean: 0.36 }, 0.07, 'snap'); tusk.face('ouch', 0.05, 'lin', { mo: 1.2 }); E.sfx('boom', { gain: 0.55 }); E.sfx('whoosh'); tusk.voice('yell', { dur: 0.3 }); E.cam.shake(32, 0.5); E.cam.wide(0.15, 'out'); // ACHOO!
    E.fx('lines', [900, 640], { dir: -1, len: 800, h: 320 }); suit.hide(); E.fx('poof', [1100, 700], { s: 2 }); E.fx('snow', [1100, 700], { n: 18, s: 1.5 });
    flip.face('shock', 0.05); flip.tw({ x: 760, lean: -0.3 }, 0.4, 'out'); E.sfx('skid', { dt: 0.1 }); E.at(0.4, () => { flip.tw({ lean: 0 }, 0.3, 'elastic'); flip.fx('dust', { anchor: 'feet', s: 1.3 }); });
    E.wait(0.7); tusk.tw({ lean: 0 }, 0.3, 'back'); tusk.face('angry');
    flip.face('deadpan', 0.1); flip.tw({ turn: 0 }, 0.1); E.wait(0.9); // well, this is awkward
    flip.tw({ turn: 0.55 }, 0.1); flip.face('grin'); flip.fx('sweat', { anchor: 'head' }); flip.wave(0.8); E.wait(0.9);
    tusk.face('determined'); tusk.tw({ size: 1.16, lean: -0.3 }, 0.6, 'out'); E.sfx('inflate'); flip.face('gulp'); E.wait(0.7); // one big breath
    tusk.tw({ size: 1, lean: 0.3 }, 0.1, 'snap'); tusk.face('oh', 0.05, 'lin', { mo: 1, mw: 0.6 }); E.sfx('whoosh'); E.sfx('wind', { dur: 1 }); E.fx('lines', [1000, 640], { dir: -1, len: 900, h: 320, dur: 0.5 });
    flip.face('scared', 0.05); flip.voice('wah'); flip.launch(-1300, { y: 250, dur: 0.5, poof: false, sfx: 'zip' });
    E.wait(0.6); tusk.tw({ lean: 0 }, 0.3, 'back'); tusk.face('smug'); E.wait(0.7);
    tusk.voice('yawn'); tusk.face('sleepy', 0.5); E.wait(0.8); tusk.face('asleep', 0.4); tusk.fx('zzz', { anchor: 'head', dur: 9 });
    E.cam.to({ x: 560, y: 540, zoom: 1.45 }, 0.5);
    flip.tw({ turn: 0.55 }, 0); flip.dropIn(330, 742, { sfx: 'thud' }); E.wait(0.95); flip.face('dizzy'); flip.fx('stars', { anchor: 'head', dur: 1.2 }); E.sfx('tweet', { gain: 0.5 }); E.wait(1.3);
    flip.shakeHead(3); flip.face('angry', 0.3); E.wait(0.9); flip.emote('idea'); flip.face('scheme'); E.wait(1.1);

    // =============== ACT 3: gone fishing ===============
    E.mark('act3'); E.music('scheme');
    const rod2 = E.prop('rod'); flip.turn('right'); flip.hold(rod2, 'R', { arm: 75 }); rod2.pop(1, 0.25);
    flip.think(plan('rod'), 1.4); E.wait(1.6);
    flip.snicker(0.9); E.wait(1.0);
    const hook = E.prop('hook', 0, 0); hook.attach(rod2, 'tip', { dy: 60 });
    const line2 = E.rope([rod2, 'tip'], [hook, 'top'], { color: '#ffffff', w: 3, slack: 30 });
    flip.face('determined'); flip.tw({ armR: 172 }, 0.3, 'antic'); E.sfx('windup'); E.wait(0.4);
    flip.tw({ armR: 55 }, 0.1, 'snap'); E.sfx('swish'); E.sfx('whistleUp', { gain: 0.35 }); // cast!
    const gp = gold.anchor('center'); hook.detach(); hook.arcTo(gp[0], gp[1] - 10, 380, 0.9, { land: false }); E.cam.follow(hook, { zoom: 1.3, dy: 40 }); E.music(null);
    E.wait(0.9);
    E.cam.unfollow(); E.sfx('click'); E.sfx('ting', { gain: 0.5 }); gold.face('shock', 0.1, 'big'); gold.fx('alert', { anchor: 'head' });
    E.wait(0.7);
    E.cam.to({ x: 900, y: 520, zoom: 1.05 }, 0.3); flip.face('grin'); flip.tw({ armR: 140 }, 0.12, 'snap'); rod2.tw({ bend: 1 }, 0.1); E.sfx('zip'); // yank
    gold.detach(); gold.layer(2); hook.attach(gold, 'mouth'); gold.tw({ rot: 0 }, 0.1); gold.turn(-1); gold.arcTo(480, 700, 240, 0.6, { land: false }); gold.face('scared');
    tusk.squash(-0.12, 0.4); tusk.arms('hug', 0.2);
    E.wait(0.6);
    line2.t1 = E.t; hook.hide(); rod2.detach(); rod2.tw({ y: 1300, rot: 120 }, 0.4, 'in'); rod2.layer(-900);
    flip.hold(gold, 'R', { arm: 110 }); gold.layer(3); flip.cheer(1.2); E.music('heroic'); E.cam.to({ x: 420, y: 560, zoom: 1.7 }, 0.4);
    E.wait(1.4);
    E.music(null); flip.face('yum'); flip.arms([12, 100]); gold.face('angry', 0.1, 'big'); E.sfx('squeak'); E.wait(0.6);
    gold.detach(); gold.arcTo(330, 500, 190, 0.32, { land: false, spin: 360 }); E.sfx('boing'); E.wait(0.32); // the fish fights back
    flip.bonk({ dur: 1.4 }); gold.face('determined'); gold.turn(1); gold.arcTo(640, GY, 260, 0.5, { spin: 360, sfx: 'boing' }); E.cam.wide(0.5);
    E.wait(0.55);
    E.music('chase');
    for (const [x, y] of [[800, GY], [930, 900]]) { gold.arcTo(x, y, 170, 0.4, { sfx: 'boing' }); E.wait(0.42); }
    gold.arcTo(1000, 940, 200, 0.4, { land: false, spin: 180 }); E.at(0.2, () => flip.take('shock', { mark: false })); E.wait(0.4);
    gold.hide(); E.fx('splash', [1000, 925], { s: 1.2 }); E.sfx('splash'); // home!
    E.wait(0.5);
    flip.face('angry'); flip.jumpTo(620, GY, 200, 0.45).w(0.1); flip.runTo(820).w(0.2);
    flip.face('oh'); flip.look(1, 1); E.cam.to({ x: 1000, y: 700, zoom: 1.5 }, 0.5); E.wait(0.8);
    // meanwhile...
    E.cam.cut({ x: 1400, y: 520, zoom: 1.5 }); E.music(null); tusk.arms('hug', 0); tusk.osc('armL', 12, 3, 1.0); tusk.osc('armR', 12, 3, 1.0, { ph: 3.14 }); E.sfx('pat', { dt: 0.2 }); E.sfx('pat', { dt: 0.5 }); E.sfx('pat', { dt: 0.8 });
    E.wait(1.1); tusk.face('sus', 0.1); tusk.sfx('blink'); E.wait(0.5); tusk.look(0, 1); E.wait(0.4);
    tusk.arms('down', 0.1); tusk.take('shock'); E.wait(0.8);
    E.cam.wide(); E.music('chase'); tusk.face('rage', 0.15, 'big', { mo: 1.1 }); tusk.voice('yell');
    flip.take('scared', { sweat: true, mark: false }); E.wait(0.5);
    flip.face('determined'); flip.arms('cover'); flip.jumpTo(1000, 930, 260, 0.5, { landSfx: 'splash' }); tusk.runTo(1300, 0.7);
    E.wait(0.64); flip.tw({ size: 0.05 }, 0.1, 'in'); E.fx('splash', [1000, 925], { s: 1.5 }); E.wait(0.1); flip.hide();
    E.wait(0.5); tusk.calm(0.3); tusk.face('oh'); tusk.look(-1, 1); tusk.tw({ lean: 0.18 }, 0.4); E.cam.to({ x: 1150, y: 640, zoom: 1.4 }, 0.5); E.music(null);
    E.wait(0.7); tusk.emote('?'); E.wait(1.1);

    // =============== ACT 3: under the ice ===============
    E.mark('act4'); E.scene('sea', { tr: 'fade' }); E.music('sneak', { vol: 0.8 });
    const f2 = E.add('flip', 760, -260), g2 = E.add('fish', 1330, 560, { look: { gold: true }, size: 0.95, dir: -1, face: 'smug' });
    const mama = E.add('fish', -900, 930, { look: { gold: true }, size: 5.2, face: 'angry' }); mama.layer(-600);
    g2.osc('y', 16, 0.8, 30); f2.face('gulp', 0, 'lin', { mw: 0.5, by: 0 }); f2.arms('out', 0);
    f2.moveTo(760, 500, 0.9, 'out'); E.fx('splash', [760, 60], { s: 1.4, col: '#e6f8ff' }); E.sfx('splash', { gain: 0.6 }); E.fx('bubbles', f2, { n: 9, dur: 1.4 }); E.sfx('bubble');
    f2.osc('armL', 30, 1.6, 20); f2.osc('armR', 30, 1.6, 20, { ph: 3.14 }); f2.osc('y', 12, 0.7, 20);
    E.wait(1.2); f2.look(1, 0.2); E.wait(0.3); f2.face('scheme'); f2.emote('!', 0.8); E.wait(0.9);
    g2.voice('nya'); g2.face('laugh'); E.wait(0.9);
    f2.tw({ spin: 60 }, 0.3, 'back'); f2.moveTo(1160, 560, 1.0, 'io'); E.sfx('swish'); E.fx('bubbles', f2, { n: 6 }); g2.face('smug');
    E.wait(1.05);
    f2.tw({ spin: 0 }, 0.2, 'back'); f2.hold(g2, 'R', { arm: 110 }); g2.turn(-1); g2.layer(3); E.sfx('pop'); f2.face('joy'); f2.cheer(1.2); E.music('heroic'); E.cam.to({ x: 1160, y: 500, zoom: 1.5 }, 0.4);
    E.wait(1.3);
    // ...mother
    E.music(null); E.sfx('rumble', { dur: 2.2 }); E.cam.to({ x: 900, y: 540, zoom: 1.0 }, 1.2); mama.moveTo(360, 930, 1.7, 'out'); f2.face('happy'); E.cam.shake(8, 1.6);
    E.wait(0.9); g2.face('smug'); g2.look(-1, 0); f2.face('think'); f2.arms([12, 110]); E.wait(0.8);
    E.music('tense'); f2.emote('?', 0.7); E.wait(0.8);
    f2.tw({ turn: -0.5 }, 0.5); E.wait(0.7); // sloooow look back
    f2.turn('left'); f2.tw({ turn: 0.55 }, 0); f2.take('scared', { sweat: true }); E.bars(true); E.sfx('sting'); E.music(null); mama.face('rage', 0.2, 'big', { mo: 0.9 }); mama.voice('growl', { as: 'tusk', dur: 1.2 }); mama.jitter(5, 1.2); E.mark('mama');
    E.wait(1.5);
    f2.face('grin', 0.2); f2.fx('sweat', { anchor: 'head' }); g2.voice('laugh', { dur: 0.8 }); g2.face('laugh'); E.wait(0.9);
    g2.detach(); g2.layer(0); g2.turn(-1); g2.moveTo(840, 420, 0.7, 'io'); f2.arms('down'); E.wait(0.7); g2.turn(1); g2.face('smug');
    f2.wave(0.8); f2.face('whistle'); f2.voice('hum', { dur: 1.2 }); E.wait(0.9);
    f2.turn('right'); f2.moveTo(1400, 560, 1.3, 'in'); E.bars(false);
    E.wait(0.6);
    mama.tw({ rot: -22 }, 0.25, 'antic'); E.sfx('windup'); E.wait(0.3);
    mama.tw({ rot: 14 }, 0.1, 'snap'); mama.tw({ x: 560 }, 0.1, 'snap'); E.sfx('whoosh'); E.wait(0.1); // tail slap
    E.fx('impact', f2, { s: 1.6 }); E.sfx('bonk'); E.cam.shake(30, 0.5); f2.face('ouch', 0.05); f2.tw({ spin: 720 }, 0.5, 'lin'); f2.moveTo(1500, -500, 0.5, 'in'); E.sfx('whistleUp'); E.fx('bubbles', f2, { n: 10, dur: 1 });
    mama.tw({ rot: 0, x: 360 }, 0.4, 'back'); mama.face('smug'); g2.face('joy'); g2.spinBy(1, 0.5);
    E.wait(0.9);

    // =============== ENDING: frozen stiff ===============
    E.mark('ending'); E.scene('floe'); E.music(null);
    const hole2 = E.prop('hole', 1000, 930), tusk2 = E.add('tusk', 1300, undefined, { dir: -1, face: 'oh' }), flip3 = E.add('flip', 1000, 930), gold3 = E.add('fish', 1000, 950, { look: { gold: true }, size: 0.95, face: 'smug' });
    flip3.hide(); gold3.hide(); tusk2.set({ lean: 0.18 }); tusk2.look(-1, 1); E.cam.cut({ x: 1150, y: 640, zoom: 1.4 });
    E.sfx('rumble', { dur: 1.2 }); E.fx('bubbles', [1000, 930], { n: 8, h: 160 }); E.cam.shake(10, 1.2); tusk2.face('scared', 0.3);
    E.wait(1.2);
    E.cam.wide(0.25, 'out'); flip3.show(); flip3.set({ spin: 0 }); flip3.face('shock', 0); flip3.arms('up', 0); flip3.keys('y', [[0.45, -500, 'out']]); flip3.spinBy(2, 0.45, 'lin'); // geyser
    E.fx('splash', [1000, 925], { s: 2.6 }); E.fx('splash', [1000, 860], { s: 1.8, dur: 0.9 }); E.sfx('splash'); E.sfx('whistleUp'); flip3.voice('scream', { dur: 0.7 }); E.cam.shake(24, 0.5);
    tusk2.tw({ lean: 0 }, 0.15); tusk2.take('shock'); tusk2.look(-0.3, -1);
    E.wait(0.8); tusk2.fx('splash', { anchor: 'head', s: 1.5 }); E.sfx('splash', { gain: 0.6 }); tusk2.face('deadpan', 0.15); tusk2.tw({ turn: 0 }, 0.15); // soaked
    E.wait(0.9); tusk2.shiver(0.7); tusk2.voice('brr'); E.wait(0.7);
    tusk2.freeze(); tusk2.face('shock', 0.05); E.wait(0.6);
    flip3.dropIn(640, GY, { sfx: 'thud' }); E.wait(0.95); flip3.face('dizzy'); flip3.set({ spin: 0 }); flip3.arms('down'); E.wait(0.5);
    flip3.shiver(0.6); flip3.voice('brr'); E.wait(0.6); flip3.freeze(); flip3.face('shock', 0.05); E.wait(0.7);
    E.sfx('wind', { dur: 2 }); E.fx('snowfall', null, { dur: 5, n: 40 }); E.wait(0.9);
    gold3.show(); gold3.set({ spin: -90 }); gold3.keys('y', [[0.35, 760, 'out']]); E.fx('splash', [1000, 925]); E.sfx('splash', { gain: 0.6 }); E.cam.to({ x: 1000, y: 700, zoom: 1.6 }, 0.4); // last laugh
    E.wait(0.4); gold3.tw({ spin: 0 }, 0.2, 'back'); gold3.face('laugh'); gold3.voice('laugh', { dur: 1.0 }); gold3.bounce(12, 6, 1.0); E.music('stroll'); E.wait(1.2);
    gold3.face('smug'); gold3.sfx('blink'); E.wait(0.5);
    gold3.tw({ spin: 90 }, 0.15); gold3.keys('y', [[0.25, 960, 'in']]); E.wait(0.25); gold3.hide(); E.fx('splash', [1000, 925]); E.sfx('splash', { gain: 0.6 });
    E.wait(0.4); E.cam.wide(0.6); E.wait(0.9);
    E.sfx('drip'); E.sfx('chatter', { dur: 0.5, gain: 0.5, dt: 0.3 });
    E.end(flip3, { r: 230 });
  },
};
