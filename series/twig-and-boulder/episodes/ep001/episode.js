// Twig & Boulder, episode 1: The Giant Melon
module.exports = {
  title: 'The Giant Melon',
  description: 'A giant watermelon rolls up to Boulder the capybara, and Twig the chameleon wants it all for himself. He tries his super-long tongue, he tries turning invisible, he dresses up as a melon, he even builds a see-saw... but nothing ever bothers Boulder.',
  tags: 'twig and boulder, funny cartoon, cartoon for kids, no dialogue cartoon, chameleon cartoon, capybara, watermelon, slapstick, funny animation, kids cartoon, silent cartoon, tiny wiggle tv',
  thumb: { t: 45.0, text: 'GIANT|MELON!', pos: 'top' },
  build(E, T) {
    const GY = T.GY, K = T.K, { skin, tongue, stack } = T;
    const BX = 1480, MX = 1135, SX = 885, LX = 635, RX = SX + 252, UPY = GY - 179; // Boulder, melon at rest, see-saw middle, its two ends, height of a raised end
    const pat = () => { boulder.osc('armR', 7, 3.4, 0.6); E.sfx('pat', { at: MX + 60 }); E.at(0.3, () => E.sfx('pat', { at: MX + 60 })); };
    const hand = (d = 0.35) => boulder.arms([12, 78], d, 'io'); // his hand rests on the melon
    const toCam = (who, s) => { who.tw({ turn: 0, lx: 0, ly: 0 }, 0.1); E.wait(s); who.tw({ turn: 0.55 }, 0.1); }; // a look straight at the audience

    // =============== COLD OPEN: nothing bothers Boulder ===============
    E.scene('bank');
    E.prop('bush', 120, 905);
    const boulder = E.add('boulder', BX, undefined, { dir: -1, face: 'zen' });
    const st = stack(boulder);
    const orange = E.prop('orange', BX, -400), tot = E.add('tot', 2400, 260, { dir: -1 });
    const melon = E.prop('melon', -420);
    const twig = E.add('twig', 150, GY, { face: 'oh' }); skin(twig, 'leaf', 0); twig.set({ ghost: 1 }); twig.layer(100); twig.hide();
    const tg = tongue(twig);

    E.music('zen'); E.cam.cut({ x: BX - 20, y: 440, zoom: 1.75 });
    E.wait(0.35); E.sfx('fall', { gain: 0.45 }); E.wait(0.55);
    st.add(orange, { drop: 700, dur: 0.3, sfx: 'boing' }); E.wait(0.3); boulder.squash(0.14, 0.5); E.wait(0.5); // an orange lands on his head
    boulder.face('chill', 0.4, 'io'); E.wait(0.5); boulder.tw({ ly: -1 }, 0.25); boulder.sfx('blink'); E.wait(0.9);
    boulder.face('zen', 0.5, 'io'); boulder.voice('sigh', { gain: 0.5 }); E.wait(0.8);
    tot.set({ gait: 1 }); st.add(tot, { dur: 0.9, h: 70, sfx: 'pop' }); E.sfx('tweet', { gain: 0.6 }); E.wait(0.9); tot.set({ gait: 0 }); tot.face('happy'); tot.hop(2, 18, 0.2); // and a bird
    E.wait(1.2);
    E.mark('melon'); E.music(null); E.sfx('rumble', { dur: 2.2, gain: 0.7 }); E.cam.wide(0.7); E.cam.shake(8, 2.0); tot.face('oh'); tot.look(1, 0);
    E.wait(0.5); E.sfx('roll', { dur: 2.0 }); melon.rollTo(MX + 24, 2.0, 'out'); melon.bounce(26, 2.2, 1.4);
    E.wait(2.0); E.sfx('thud'); boulder.shake(8, 0.4); boulder.squash(0.1, 0.5); st.wobble(6, 1.1); melon.rollTo(MX, 0.4, 'back'); E.cam.shake(14, 0.3);
    E.wait(0.8); boulder.face('chill', 0.3, 'io'); boulder.look(melon); boulder.sfx('blink'); E.wait(1.1);
    hand(); E.wait(0.4); pat(); E.wait(0.8); // pat pat: mine now
    boulder.face('zen', 0.5, 'io'); E.wait(0.8);
    // someone in the bush is watching
    E.mark('peek'); E.cam.cut({ x: 280, y: 720, zoom: 1.9 }); E.wait(0.3);
    twig.show(); twig.sfx('pop'); twig.squash(-0.2, 0.3); twig.look(1, 0); E.wait(0.6); twig.sfx('blink'); E.wait(0.5);
    twig.tw({ ghost: 0 }, 0.3); E.sfx('magic', { gain: 0.5 }); E.wait(0.55); skin(twig, 'green', 0.35); twig.fx('sparkle', { n: 6, r: 150 }); E.wait(0.7);
    twig.face('star', 0.1, 'big'); twig.sfx('sparkle'); E.wait(0.5);
    E.cutaway('rays', { color: '#ff7f6b' }, () => { // glory shot
      const g = E.prop('melon', 960, 800, { size: 2.1 }); g.set({ rot: -6 }); g.osc('rot', 3, 0.4, 2); g.osc('y', 12, 0.5, 2);
      E.sfx('magic'); E.music('heroic'); E.fx('sparkle', g, { n: 12, r: 420, dur: 1.9, s: 1.6 }); E.cam.cut({ zoom: 1 }); E.cam.to({ zoom: 1.15 }, 1.9, 'out'); E.wait(1.9);
    });
    E.music(null); twig.face('yum', 0.12); twig.fx('sweat', { anchor: 'mouth', n: 2 }); E.wait(0.6);
    E.backdrop('speed', { color: '#ffb52e', only: [twig] }); E.cam.punch(twig, 2.6); twig.snicker(1.1); E.sfx('sting', { gain: 0.5 });
    E.wait(1.25); E.backdrop(null);
    E.title();

    // =============== ACT 1: just take it. Then: the tongue ===============
    E.mark('act1'); E.cam.cut({ x: 380, y: 640, zoom: 1.5 }); E.music('scheme'); twig.face('scheme', 0); twig.arms('down');
    E.wait(0.3); twig.think('melon', 1.4); E.wait(1.6);
    twig.layer(0); twig.jumpTo(430, GY, 230, 0.55); E.wait(0.85);
    E.music('sneak'); E.cam.wide(0.8); twig.face('determined'); twig.sneakTo(MX - 240, 2.4).w();
    E.music(null); twig.face('grin'); twig.look(1, -0.4); E.wait(0.7); // Boulder has not moved. Easy!
    twig.arms('reach'); twig.tw({ lean: 0.35, x: MX - 215 }, 0.2, 'out'); E.wait(0.25);
    twig.face('strain'); twig.tw({ gait: 1 }, 0.1); twig.tw({ walk: twig.v('walk') + 7 }, 1.5, 'lin'); E.sfx('stretch'); twig.fx('sweat', { anchor: 'head' }); melon.shake(2, 1.5); // push!
    for (let i = 0; i < 4; i++) E.at(i * 0.36, () => { E.sfx('scramble', { gain: 0.6 }); E.fx('dust', [MX - 270, GY], { s: 0.8, dir: -1, back: true }); });
    E.wait(1.5); twig.tw({ gait: 0 }, 0.1); twig.tw({ lean: 0 }, 0.2); twig.face('dizzy'); twig.voice('phew'); twig.arms('down'); E.wait(0.8);
    twig.face('angry'); twig.tw({ lean: -0.22 }, 0.25, 'out'); E.sfx('windup', { gain: 0.6 }); E.wait(0.32); twig.tw({ lean: 0.3 }, 0.07, 'snap'); E.sfx('bonk', { pitch: 0.8 }); E.fx('impact', [MX - 150, GY - 50], { s: 0.5 }); melon.squash(0.03, 0.2); // kick!
    E.wait(0.3); twig.tw({ lean: 0 }, 0.1); twig.face('gulp', 0.05); twig.tw({ red: 0.7 }, 0.5); E.wait(0.6);
    twig.face('cry', 0.06); twig.voice('scream', { dur: 0.6, pitch: 1.2 }); twig.tw({ armL: -40, armR: -40 }, 0.1); twig.hop(4, 60, 0.24); twig.tw({ x: 720 }, 0.96, 'lin'); twig.tw({ red: 0 }, 0.9); E.wait(1.1); twig.arms('down'); // ow ow ow ow
    tot.laugh(0.9); E.wait(0.5); twig.face('angry'); twig.look(1, -0.8); E.wait(0.7); tot.face('whistle'); tot.look(1, -0.5); E.wait(0.5);
    twig.face('think'); E.wait(0.5); twig.fx('sweat', { anchor: 'mouth', n: 1 }); twig.emote('idea'); twig.face('scheme'); E.wait(1.1); tot.face('happy'); tot.look(-1, 0.3);
    E.music('sneak'); twig.walkTo(600, 0.9, { keepDir: true }).w(); E.music(null);
    E.mark('aim'); E.cam.to({ x: 760, y: 640, zoom: 1.45 }, 0.4); twig.face('aim'); twig.set({ split: 1 }); twig.look(0.9, 0); // take aim: one eye at a time
    E.wait(0.55); twig.tw({ split: 0 }, 0.1, 'big'); twig.sfx('blink'); E.wait(0.35);
    twig.tw({ lean: -0.32 }, 0.9, 'out'); twig.tw({ armL: 60, armR: 60 }, 0.3); E.sfx('drumroll', { dur: 0.9, gain: 0.6 }); E.wait(0.95);
    twig.tw({ lean: 0.2 }, 0.08, 'snap'); twig.face('happy', 0.05, 'lin', { mo: 0.8 }); tg.shoot(melon, 0.11, { dx: -112 }); E.sfx('zip'); E.cam.to({ x: 900, y: 600, zoom: 1.2 }, 0.25, 'out'); // THWIP
    E.wait(0.11); tg.stick(melon, { dx: -112 }); E.sfx('splat', { pitch: 1.5 }); melon.squash(0.07, 0.3); E.fx('impact', [MX - 112, GY - 135], { s: 0.5 }); tot.face('oh'); tot.look(-1, 0.5);
    twig.tw({ lean: 0 }, 0.3, 'elastic'); twig.arms('down'); E.wait(0.8);
    twig.face('strain'); twig.tw({ lean: -0.36 }, 0.25, 'out'); E.sfx('stretch'); E.wait(0.6); twig.tw({ lean: 0.08 }, 0.3, 'elastic'); twig.face('oh', 0.1, 'lin', { mo: 0.6 }); E.wait(0.7); // tug... nothing
    // Tot finds a tightrope
    E.mark('tightrope'); E.cam.wide(0.5); tot.detach(); tot.set({ gait: 1 }); tot.layer(6100); tot.arcTo(840, GY - 124, 170, 0.8, { land: false }); E.sfx('tweet', { gain: 0.6 }); E.wait(0.8); tot.set({ gait: 0 }); tot.face('joy');
    for (let i = 0; i < 3; i++) { tot.imp_({ k: 'hop', amp: 60 + i * 34, dur: 0.42 }); E.sfx('twang', { pitch: [1, 1.26, 1.5][i], at: 840 }); twig.jitter(5, 0.3); twig.face(i ? 'deadpan' : 'ouch', 0.06, 'lin', { mo: 0.6 }); E.wait(0.46); }
    twig.face('angry', 0.1, 'lin', { mo: 0.6 }); twig.voice('mumble', { dur: 0.7 }); twig.arms([12, 150]); twig.osc('armR', 18, 6, 0.7); E.wait(0.4);
    tot.set({ gait: 1 }); { const a = orange.anchor('top', E.t + 0.7); tot.arcTo(a[0], a[1], 130, 0.7, { land: false }); } E.wait(0.7); tot.set({ gait: 0 }); tot.attach(orange, 'top', { scale: false }); tot.layer(3); tot.squash(0.2, 0.3); tot.face('happy'); twig.arms('down');
    E.cam.to({ x: 900, y: 600, zoom: 1.2 }, 0.4);
    twig.face('strain'); twig.arms('reach'); twig.tw({ lean: -0.42 }, 0.2, 'out'); twig.tw({ gait: 1 }, 0.1); twig.tw({ walk: twig.v('walk') - 7 }, 1.5, 'lin'); twig.tw({ x: 520 }, 1.5, 'out'); twig.fx('sweat', { anchor: 'head' }); E.mark('thumb'); // heave!
    for (let i = 0; i < 4; i++) E.at(i * 0.36, () => { E.sfx('scramble', { gain: 0.6 }); E.fx('dust', [twig.T('x').at(E.t) + 30, GY], { s: 0.8, dir: 1, back: true }); });
    E.wait(1.5); twig.tw({ gait: 0 }, 0.1); twig.tw({ x: 600, lean: 0.1 }, 0.3, 'elastic'); twig.face('dizzy'); twig.voice('phew'); twig.arms('down'); E.wait(0.7);
    E.cam.cut({ x: BX - 120, y: 500, zoom: 1.5 }); pat(); E.music('zen'); E.wait(1.4); // meanwhile, Boulder: pat pat
    E.music('tense'); E.cam.wide(); twig.face('determined'); twig.tw({ lean: -0.3 }, 0.3); twig.walkTo(420, 1.7, { keepDir: true }); E.sfx('creak'); E.at(0.8, () => E.sfx('stretch')); E.wait(1.7); // back, back, back...
    twig.face('strain'); twig.jitter(5, 1.0); E.sfx('heartbeat'); E.at(0.5, () => E.sfx('heartbeat')); E.wait(1.0);
    E.music(null); twig.face('gulp', 0.08); twig.tw({ turn: 0, lean: 0 }, 0.08); twig.sfx('squeak'); E.wait(0.7); // his feet let go
    twig.tw({ turn: 0.55 }, 0); twig.face('scared', 0.05); twig.voice('scream', { dur: 0.4 }); E.sfx('zip'); twig.tw({ x: MX - 150, y: GY - 60 }, 0.15, 'in'); E.fx('lines', [700, GY - 150], { dir: 1, len: 620 });
    E.wait(0.15); tg.off(); twig.tw({ sx: 0.22, sy: 1.24 }, 0.05, 'out'); twig.face('ko', 0.03); E.sfx('splat'); E.sfx('bonk', { gain: 0.7 }); E.cam.shake(28, 0.45); E.fx('impact', [MX - 140, GY - 200]); melon.shake(8, 0.4); boulder.shake(5, 0.4); st.wobble(8, 1.3); E.mark('splat');
    const flower = E.prop('flower', MX - 60, GY - 300, { color: '#ff7fb5' }); st.add(flower, { dur: 1.3, h: 330, spin: 360 }); tot.look(0, -1); // a flower is shaken loose... onto the pile
    E.wait(1.0); E.sfx('slideDown', { gain: 0.5 }); twig.tw({ y: GY }, 0.7, 'in'); E.wait(0.7); tot.face('deadpan'); tot.look(0, -1);
    twig.tw({ sx: 1, sy: 1 }, 0.35, 'elastic'); E.sfx('pop'); twig.faint(); twig.fx('stars', { anchor: 'head', dur: 1.5 }); E.at(0.5, () => E.sfx('tweet', { gain: 0.5 })); E.cam.to({ x: 860, y: 660, zoom: 1.45 }, 0.6);
    E.wait(1.7); twig.getUp(); twig.face('dizzy'); twig.osc('rot', 6, 1.5, 0.8); E.wait(0.9);
    tg.shoot([twig.v('x') - 200, GY - 30], 0.35, { ease: 'out', slack: 70, sfx: false }); twig.turn('left'); E.sfx('pfft', { gain: 0.6 }); twig.face('dizzy', 0.1, 'lin', { mo: 0.5 }); E.wait(0.8); // his tongue has had enough
    twig.face('deadpan', 0.1, 'lin', { mo: 0.4 }); twig.look(0.6, 1); E.wait(0.6); toCam(twig, 0.9);
    twig.arms([40, 110]); twig.osc('armR', 30, 6, 0.7); E.sfx('rewind', { dur: 0.7 }); tg.retract(0.7); E.wait(0.7); // reel it in...
    twig.face('ouch', 0.04); twig.squash(-0.3, 0.5); E.sfx('snap'); E.sfx('bonk', { pitch: 1.5, gain: 0.6 }); twig.fx('impact', { anchor: 'face', s: 0.6 }); twig.arms('down'); E.wait(0.5); twig.face('dizzy'); E.wait(0.8);
    twig.turn('right'); twig.face('angry', 0.2); twig.hop(2, 50, 0.24); twig.voice('grumble', { dur: 0.7 }); twig.arms([12, 150]); twig.osc('armR', 18, 6, 0.8); E.wait(1.0); twig.arms('down');
    twig.emote('idea'); twig.face('scheme'); E.wait(1.1);

    // =============== ACT 2: the invisible chameleon ===============
    E.mark('act2'); E.music('scheme'); E.cam.wide(0.4); twig.zipTo(500).w(0.25); twig.turn('right'); E.cam.to({ x: 540, y: 650, zoom: 1.6 }, 0.4); E.wait(0.5);
    const strain = (d, g = 0.5) => { twig.face('strain', 0.1); twig.shake(5, d, 22); twig.tw({ armL: 40, armR: 40 }, 0.1); E.sfx('kettle', { dur: d, gain: g }); E.wait(d); twig.arms('down'); };
    strain(0.8); skin(twig, 'pink', 0.08); E.sfx('pop'); twig.squash(-0.2, 0.3); twig.face('happy'); E.wait(0.4); twig.look(0, 1); twig.face('oh'); E.wait(0.5); twig.shakeHead(2); E.wait(0.75); // pink? no
    strain(0.8); skin(twig, 'plaid', 0.08); E.sfx('honk'); twig.squash(-0.2, 0.3); twig.face('oh'); twig.look(0, 1); E.wait(0.5); twig.face('deadpan'); toCam(twig, 0.9); // tartan?!
    twig.face('strain', 0.1); twig.tw({ red: 0.8 }, 1.1, 'in'); twig.shake(8, 1.2, 24); twig.tw({ armL: 40, armR: 40 }, 0.1); E.sfx('kettle', { dur: 1.2 }); E.sfx('drumroll', { dur: 1.2, gain: 0.5 }); E.wait(1.2);
    twig.set({ red: 0 }); skin(twig, 'green', 0); twig.tw({ ghost: 1 }, 0.12); E.sfx('magic'); twig.fx('sparkle', { n: 8, r: 150 }); twig.fx('poof', { s: 0.8 }); twig.arms('down'); twig.face('oh', 0.1); E.mark('ghost'); // gone! (almost)
    E.wait(0.8); twig.look(-1, 0); twig.sfx('blink'); E.wait(0.4); twig.look(1, 0); E.wait(0.4); twig.face('smug'); E.wait(0.8);
    const puffs = (x0, x1, n, dur) => { for (let i = 0; i < n; i++) E.at(((i + 0.6) / n) * dur, () => E.fx('dust', [x0 + ((x1 - x0) * (i + 1)) / n, GY], { s: 0.5 })); };
    E.music('sneak'); E.cam.wide(0.8); puffs(500, 760, 5, 1.9); twig.sneakTo(760, 1.9).w();
    E.music(null); boulder.face('chill', 0.1); boulder.look(twig); boulder.sfx('blink'); twig.face('scared', 0.08); E.cam.to({ x: 1060, y: 560, zoom: 1.15 }, 0.3); // Boulder looks straight at him
    E.wait(0.9); twig.face('asleep', 0.06, 'lin', { sm: 0 }); twig.sfx('blink'); E.wait(0.4); // eyes shut: now there is nothing there at all
    boulder.emote('?', 0.9); E.wait(1.0); boulder.look(-1, 0.3); E.wait(0.5); boulder.look(twig); E.wait(0.5);
    for (const k of [0, 1]) { twig.face('sus', 0.15); E.wait(0.55); twig.face('asleep', 0.04, 'lin', { sm: 0 }); twig.sfx('squeak', { pitch: 1.3 + k * 0.2 }); E.wait(0.6 - k * 0.1); } // a peek... still looking!
    boulder.sfx('blink'); E.wait(0.5); boulder.face('zen', 0.4, 'io'); boulder.voice('sigh', { gain: 0.5 }); E.wait(1.0);
    twig.face('oh', 0.08, 'big'); twig.sfx('pop', { pitch: 1.4 }); twig.look(1, -0.3); E.wait(0.6); twig.face('smile'); twig.voice('phew'); E.wait(0.7);
    E.music('sneak'); puffs(760, MX - 150, 4, 1.5); twig.sneakTo(MX - 150, 1.5).w(); E.music(null);
    twig.face('smug'); twig.look(1, -0.7); E.wait(0.7); // too easy. One little boop on the nose, just because
    const boop = (p) => { const n = boulder.anchor('mouth'), q = [n[0] - 30, n[1] - 46]; tg.shoot(q, 0.1, { sfx: false }); E.sfx('zip', { gain: 0.5 }); E.wait(0.1); E.sfx('squeak', { pitch: p }); boulder.squash(0.07, 0.3); E.fx('impact', q, { s: 0.35 }); tg.retract(0.1); E.wait(0.2); };
    E.cam.to({ x: MX + 120, y: 540, zoom: 1.3 }, 0.4); E.wait(0.4);
    boop(1.3); boulder.face('chill', 0.1); boulder.tw({ lx: -0.4, ly: 0.9 }, 0.1); twig.face('asleep', 0.04, 'lin', { sm: 0 }); E.wait(0.9); boulder.look(-1, 0); E.wait(0.5); boulder.look(1, 0); E.wait(0.5); boulder.face('zen', 0.4, 'io'); E.wait(0.8);
    twig.face('laugh', 0.1); twig.voice('snicker', { dur: 0.7 }); twig.jitter(3, 0.7); E.wait(0.9); twig.face('smug'); twig.look(1, -0.7); E.wait(0.3);
    boop(1.5); boop(1.7); boulder.face('chill', 0.1); boulder.tw({ lx: -0.4, ly: 0.9 }, 0.1); twig.face('asleep', 0.04, 'lin', { sm: 0 }); E.wait(0.8);
    boulder.tw({ armL: 150 }, 0.3, 'io'); E.wait(0.3); boulder.osc('armL', 8, 5, 0.6); E.sfx('scratch', { gain: 0.5 }); E.wait(0.8); boulder.arms([12, 78], 0.3, 'io'); boulder.voice('hmm', { gain: 0.6 }); boulder.face('zen', 0.4, 'io'); E.wait(0.9); // scratch scratch. Must have been a fly
    twig.face('smug', 0.1); twig.look(1, 0); E.cam.wide(0.5); E.wait(0.6);
    twig.layer(-500); twig.tw({ x: MX }, 0.45); E.wait(0.6); twig.voice('grumble', { dur: 0.6 }); E.sfx('stretch'); melon.shake(5, 0.5); E.wait(0.6); // under it... and up
    melon.tw({ y: GY - 256 }, 0.5, 'back'); twig.arms('carry'); twig.face('strain'); twig.fx('sweat', { anchor: 'head' }); boulder.arms('down', 0.3, 'bounce'); E.sfx('pat', { at: MX + 90 }); E.wait(0.5);
    melon.attach(twig, 'top', { dy: 20, scale: false }); melon.layer(3); E.mark('float');
    boulder.face('chill', 0.2); boulder.look(-0.9, -0.3); tot.emote('?', 1.0); tot.look(-1, 0); E.wait(1.0);
    E.music('stroll'); E.cam.to({ x: 960, y: 540, zoom: 1.12 }, 1.0); twig.walkTo(760, 2.8); melon.osc('rot', 4, 1.3, 2.8); twig.voice('grumble', { dur: 0.8, dt: 1.0 }); // a melon floats away, quite by itself
    E.at(1.2, () => { boulder.sfx('blink'); boulder.voice('hmm', { gain: 0.6 }); }); E.at(2.0, () => boulder.face('zen', 0.5, 'io'));
    const bf = E.prop('butterfly', -80, 330, { color: '#ffb52e' }); bf.layer(4000); bf.moveTo(420, 470, 1.6, 'io'); bf.osc('y', 26, 1.6, 2.8);
    E.wait(1.6); bf.moveTo(720, GY - 150, 1.2, 'io'); E.wait(1.2);
    bf.attach(twig, 'face', { dx: 34, dy: 34, scale: false }); E.music(null); E.sfx('ting', { gain: 0.5 }); twig.tw({ split: 1, lx: -0.8, ly: 0.5 }, 0.15); E.cam.to({ x: 780, y: 560, zoom: 1.5 }, 0.5); // it lands on a nose that is not there
    E.wait(0.9); twig.jitter(3, 0.6); E.sfx('squeak'); E.wait(0.8);
    for (const k of [0, 1]) { twig.voice('gasp', { pitch: 1 + k * 0.18 }); twig.tw({ sy: 1.1 + k * 0.12, sx: 0.95 - k * 0.05 }, 0.32, 'out'); twig.face('oh', 0.1, 'lin', { eo: 0.7 - k * 0.3, mo: 0.6 }); E.wait(0.62); } // ah... AH...
    E.wait(0.4);
    twig.tw({ sy: 0.6, sx: 1.3 }, 0.07, 'snap'); E.at(0.07, () => twig.tw({ sy: 1, sx: 1 }, 0.45, 'elastic')); E.sfx('boom', { gain: 0.6 }); twig.voice('yell', { dur: 0.3, pitch: 1.4 }); E.cam.shake(32, 0.5); E.fx('poof', [660, GY - 150], { s: 1.7 }); E.fx('lines', [530, GY - 150], { dir: -1, len: 420 }); E.mark('sneeze'); // CHOO!
    bf.detach(); bf.launch(-900, { twinkle: false, sfx: 'whoosh' }); melon.detach(); melon.layer(0); melon.set({ rot: 0 }); melon.keys('y', [[0.5, -520, 'out2']]); E.sfx('whistleUp', { gain: 0.6 });
    twig.set({ ghost: 0, split: 0 }); twig.layer(0); ['red', 'blue', 'plaid', 'stripes', 'pink'].forEach((s, i) => E.at(i * 0.1, () => { skin(twig, s, 0.05); E.sfx('blink', { pitch: 1 + i * 0.12 }); })); twig.face('dizzy'); twig.arms('down');
    E.wait(1.0); twig.face('oh'); twig.look(0, 1); twig.arms([60, 60]); E.wait(0.6); twig.emote('?', 0.7); E.wait(0.5); E.sfx('fall', { gain: 0.7 }); E.wait(0.35); twig.look(0, -1); twig.face('gulp', 0.1); E.wait(0.4);
    twig.face('deadpan', 0.08); twig.tw({ turn: 0, ly: 0 }, 0.08); melon.keys('y', [[0.28, GY, 'in']]); E.wait(0.28);
    twig.arms('down'); twig.flatten(); twig.tw({ turn: 0.55 }, 0); E.sfx('crash'); E.cam.shake(38, 0.5); melon.squash(0.2, 0.4); E.fx('ring', [760, GY], { flat: true, s: 2 }); E.wait(1.1);
    E.cam.wide(0.8); E.sfx('roll', { dur: 1.5, gain: 0.7 }); melon.rollTo(MX + 16, 1.5, 'io'); E.wait(1.5); E.sfx('thud', { gain: 0.6 }); boulder.squash(0.07, 0.4); melon.rollTo(MX, 0.3, 'back'); st.wobble(4, 0.8); // and home it rolls
    hand(); E.wait(0.4); pat();
    bf.show(); bf.set({ x: -80, y: 240, spin: 0 }); st.add(bf, { dur: 1.5, h: 90, sfx: 'ting' }); E.wait(1.6); tot.face('deadpan'); tot.look(0, -1); // the butterfly joins the pile
    E.cam.to({ x: 760, y: 680, zoom: 1.55 }, 0.5); E.wait(0.5); twig.unflatten(); E.wait(0.6); twig.face('dizzy'); twig.osc('rot', 6, 1.5, 0.8); E.wait(0.9);
    twig.look(0, 1); twig.take('shock', { mark: false }); E.wait(0.9); strain(0.7); skin(twig, 'green', 0.1); E.sfx('ding'); twig.squash(-0.2, 0.3); twig.face('smile'); twig.voice('phew'); E.wait(0.9); // pink?! back to green
    twig.face('angry'); twig.look(1, 0); E.wait(0.6); twig.face('think'); E.wait(0.6); twig.emote('idea'); twig.face('scheme'); E.wait(1.1);

    // =============== ACT 3: the small melon ===============
    E.mark('act3'); E.music('scheme');
    strain(0.8); skin(twig, 'stripes', 0.1); E.sfx('ding'); twig.squash(-0.2, 0.3); twig.face('grin'); E.wait(0.7); twig.look(0, 1); E.wait(0.4); twig.snicker(0.9); E.wait(1.0);
    const ball = (on) => { twig.tw(on ? { sy: 0.74, sx: 1.22 } : { sy: 1, sx: 1 }, 0.2, 'back'); twig.arms(on ? 'cover' : 'down'); if (on) twig.face('asleep', 0.1, 'lin', { sm: 0 }); E.sfx('pop', { pitch: on ? 0.8 : 1.2 }); };
    ball(true); E.wait(0.9); // nobody here but us melons
    const scoot = (x1, n, each) => { const x0 = twig.v('x'); for (let i = 0; i < n; i++) E.at(i * each, () => { twig.tw({ x: x0 + ((x1 - x0) * (i + 1)) / n }, each * 0.7, 'out'); twig.imp_({ k: 'hop', amp: 24, dur: each * 0.7 }); E.sfx('pizz', { midi: 60 + [0, 2, 4, 5, 7, 9][i % 6], at: twig }); }); E.wait(n * each); };
    E.music('sneak'); E.cam.wide(0.7); scoot(MX - 250, 3, 0.36);
    E.music(null); tot.look(-1, 0.6); tot.emote('?', 0.8); E.wait(1.1); tot.look(0, 0); tot.face('happy'); E.wait(0.4);
    E.cam.to({ x: MX - 120, y: 640, zoom: 1.5 }, 0.5); twig.face('sus'); twig.look(1, -0.5); E.wait(0.7); twig.face('yum'); twig.look(1, 0.2); twig.arms('down'); E.wait(0.6); // one little bite
    twig.face('happy', 0.15, 'back', { mo: 1.5, eo: 0 }); twig.tw({ lean: -0.2 }, 0.3, 'out'); E.sfx('windup', { gain: 0.5 }); E.wait(0.4);
    twig.tw({ lean: 0.32, x: MX - 232 }, 0.07, 'snap'); twig.face('ouch', 0.05, 'lin', { te: 1, mo: 0.5 }); E.sfx('clang', { gain: 0.7 }); E.sfx('chomp'); E.fx('impact', [MX - 150, GY - 140], { s: 0.6 }); E.cam.shake(12, 0.3); E.mark('chomp');
    twig.jitter(9, 1.0, 26); E.sfx('chatter', { dur: 0.9 }); twig.tw({ lean: 0 }, 0.3); E.wait(1.1); twig.face('dizzy'); twig.fx('stars', { anchor: 'head', dur: 0.9, n: 3 }); E.wait(0.5);
    E.cam.to({ x: MX + 60, y: 560, zoom: 1.2 }, 0.4); boulder.face('chill', 0.15); boulder.look(twig); boulder.sfx('blink'); E.wait(0.15); twig.tw({ x: MX - 250 }, 0.1); ball(true); twig.fx('sweat', { anchor: 'head' }); E.wait(1.0); // Boulder heard that
    boulder.emote('?', 1.0); boulder.look(melon); E.wait(0.7); boulder.look(twig); boulder.voice('hmm', { gain: 0.7 }); E.wait(1.0); // one melon... two melons?
    boulder.arms('down', 0.2); boulder.face('oh', 0.3, 'io', { mw: 0.4, mo: 0.7 }); boulder.tw({ sy: 1.1, sx: 0.96 }, 0.9, 'io'); E.sfx('wind', { dur: 1.3, gain: 0.8 }); E.sfx('inflate', { gain: 0.5 }); E.mark('sniff'); // sniiiiiff
    for (let i = 0; i < 5; i++) E.at(i * 0.16, () => E.fx('lines', [MX - 60 + i * 30, GY - 300 + (i % 3) * 60], { dir: 1, len: 300, h: 60 })); twig.jitter(4, 0.5); twig.tw({ x: MX - 215, lean: 0.25 }, 0.5, 'in'); E.wait(0.5);
    boulder.tw({ armR: 130 }, 0.3, 'out'); twig.turn('left'); twig.layer(1000); { const h = boulder.anchor('handR', E.t + 0.45); twig.arcTo(h[0], h[1] + 150, 210, 0.45, { land: false, spin: -360 }); } E.sfx('whoosh');
    E.wait(0.45); twig.set({ spin: 0, lean: 0 }); twig.attach(boulder, 'handR', { dy: 150, scale: false, rot: false }); twig.layer(3); E.sfx('pop'); twig.squash(0.2, 0.3); boulder.tw({ sy: 1, sx: 1 }, 0.4, 'elastic'); boulder.face('chill', 0.2); boulder.look(-1, -0.2); E.mark('held'); // the small one comes when called
    E.cam.to({ x: BX - 190, y: 500, zoom: 1.6 }, 0.6); E.wait(0.9); E.sfx('squeak', { pitch: 0.7 }); boulder.squash(-0.04, 0.3); E.at(0.35, () => E.sfx('squeak', { pitch: 0.7 })); E.wait(0.9);
    boulder.face('happy', 0.35, 'io', { mo: 1.5, mw: 1.3 }); boulder.tw({ armR: 148 }, 0.5, 'io'); E.sfx('slideUp', { gain: 0.4 }); E.music('tense'); E.wait(0.6); // snack-sized!
    twig.tw({ sy: 1, sx: 1 }, 0.1, 'big'); twig.face('shock', 0.06, 'big'); twig.arms('up', 0.08); twig.voice('scream', { dur: 0.9 }); twig.jitter(6, 1.2); ['red', 'blue', 'plaid', 'pink', 'stone', 'red'].forEach((s, i) => E.at(i * 0.14, () => { skin(twig, s, 0.06); E.sfx('blink', { pitch: 1 + i * 0.1 }); })); E.mark('panic');
    E.wait(1.2); E.music(null); boulder.face('deadpan', 0.2); boulder.tw({ armR: 118 }, 0.3); twig.face('scared'); E.wait(0.6); E.sfx('tick'); toCam(boulder, 1.1); // this one has gone off
    boulder.tw({ armR: 60 }, 0.2, 'antic'); E.wait(0.22); twig.detach(); twig.layer(0); twig.launch(1100, { dur: 0.5 }); boulder.tw({ armR: 165 }, 0.1, 'snap'); twig.voice('wah'); E.wait(0.5); hand(0.5); boulder.face('zen', 0.5, 'io'); E.cam.wide(0.8); E.wait(1.3);
    skin(twig, 'red', 0); twig.turn('right'); twig.dropIn(480); E.wait(1.0); twig.face('dizzy'); twig.arms('down'); twig.osc('rot', 6, 1.5, 0.9); E.cam.to({ x: 560, y: 660, zoom: 1.5 }, 0.5); E.wait(1.0);
    strain(0.6); skin(twig, 'green', 0.1); E.sfx('ding'); twig.squash(-0.2, 0.3); E.wait(0.4); twig.rage(1.3); E.wait(1.4); twig.calm(0.3); twig.face('angry'); E.wait(0.4); twig.emote('idea'); twig.face('scheme'); E.wait(1.1);

    // =============== ACT 4: the see-saw ===============
    E.mark('act4'); E.music('polka'); E.cam.wide(0.5);
    const seesaw = E.prop('seesaw', SX, GY, { tilt: 1, hide: true }); seesaw.layer(-50);
    twig.runTo(SX, 0.45, { skid: false }); E.wait(0.75); twig.hide();
    for (let i = 0; i < 7; i++) E.at(i * 0.22, () => { E.fx('poof', [SX - 220 + T.hash(i) * 440, GY - 50 - T.hash(i + 3) * 130], { s: 1.4 }); E.sfx(['bonk', 'click', 'scratch', 'clang', 'pop', 'bonk', 'ding'][i], { gain: 0.6, pitch: 0.9 + 0.08 * i }); if (i % 2) E.fx('debris', [SX, GY - 80], { col: '#c98a4f', n: 5 }); });
    E.wait(0.8); seesaw.show(); melon.set({ x: RX, y: GY - 19 }); E.wait(0.85);
    twig.show(); twig.at(440, GY); twig.turn('right'); twig.face('smug'); twig.arms('hips'); E.music(null); E.sfx('tada', { gain: 0.5 }); E.wait(1.1);
    const plan = (c, t) => { K.line(c, [[-70, 44], [56, 22]], K.INK, 8); K.poly(c, [[-22, 62], [-8, 38], [6, 62]], '#8d9dbb', K.INK, 4); const p = (t * 0.8) % 1; K.ell(c, 52 - p * 122, 6 - Math.sin(p * Math.PI) * 62, 17, 17, '#45b955', K.INK, 4); K.ell(c, -78, 4, 15, 20, '#5a1326', K.INK, 4); };
    twig.think(plan, 1.9); E.wait(2.1);
    E.music('stroll'); twig.face('determined'); twig.arms('down'); twig.jumpTo(LX, UPY, 300, 0.6); E.wait(0.9); twig.layer(20); // one: jump on
    E.music(null); twig.look(1, 0.3); E.wait(0.8); twig.hop(3, 70, 0.26); for (let i = 1; i <= 3; i++) E.at(i * 0.26, () => E.sfx('pat', { at: LX })); E.wait(1.2);
    twig.face('deadpan'); E.sfx('tick'); E.at(0.45, () => E.sfx('tick')); toCam(twig, 1.2);
    E.music('stroll'); twig.face('angry'); twig.layer(0); twig.jumpTo(430, GY, 160, 0.5); E.wait(0.8); twig.zipTo(-300).w(0.4); // two: something heavy
    const rock = E.prop('rock', 0, 0, { size: 0.8 }); rock.attach(twig, 'top', { dy: 12, scale: false }); rock.layer(3);
    twig.arms('carry'); twig.face('strain'); twig.walkTo(430, 1.8).w(0.2); twig.face('determined');
    twig.toss(rock, LX, UPY, { h: 260, dur: 0.6, spin: 360 }); E.wait(0.72); seesaw.tw({ tilt: 0.84 }, 0.06, 'out'); E.at(0.06, () => seesaw.tw({ tilt: 1 }, 0.35, 'elastic')); E.sfx('boing'); E.music(null); twig.face('grin');
    rock.arcTo(430, GY - 262, 330, 0.6, { land: false, spin: -360 }); E.wait(0.3); twig.face('oh'); twig.look(0.4, -1); E.wait(0.3);
    twig.bonk(); rock.arcTo(290, GY, 130, 0.4, { spin: -180 }); E.at(0.4, () => { rock.rollTo(-420, 1.1, 'in'); E.sfx('roll', { dur: 1.0, gain: 0.4 }); }); E.wait(1.9);
    twig.shakeHead(3); twig.face('angry', 0.3); E.wait(0.8); twig.face('determined'); twig.look(0.3, -1); E.wait(0.5); // three: from the sky
    tg.shoot([twig.v('x') + 60, -120], 0.12); E.sfx('zip'); E.wait(0.12); E.sfx('splat', { pitch: 1.5, gain: 0.6 }); E.wait(0.5);
    twig.tw({ y: -640 }, 0.22, 'in'); E.sfx('zip'); twig.fx('poof', { anchor: 'feet' }); E.wait(0.22); tg.off();
    E.wait(0.7); tot.look(-0.6, -1); E.sfx('fall'); E.wait(0.85);
    twig.set({ x: LX, y: -500 }); twig.face('determined', 0); twig.arms('up', 0); twig.fallTo(UPY, 0.3, { sfx: 'thud', shake: 14 }); E.wait(0.3);
    twig.attach(seesaw, 'endL', { scale: false, rot: false }); seesaw.tw({ tilt: 0.7 }, 0.08, 'out'); E.sfx('creak'); twig.face('grin'); twig.arms('down'); twig.look(1, 0.2); E.wait(1.0); // ...is it going?
    seesaw.tw({ tilt: 1 }, 0.07, 'in'); E.wait(0.07); E.sfx('spring'); twig.face('shock', 0.05); twig.voice('wah'); twig.launch(-320); seesaw.osc('tilt', 0.05, 8, 0.5, { decay: 1 }); E.wait(1.7);
    twig.dropIn(400); E.wait(0.9); twig.faint(); twig.fx('stars', { anchor: 'head', dur: 2.2 }); E.at(0.5, () => E.sfx('tweet', { gain: 0.5 })); E.wait(1.3);
    // Tot likes the new perch, and where Tot goes, Boulder goes
    E.mark('boulderMoves'); E.music('zen'); const pe = seesaw.anchor('endL');
    tot.detach(); tot.set({ gait: 1 }); tot.turn('left'); tot.layer(30); tot.arcTo(pe[0], pe[1], 190, 1.0, { land: false }); E.sfx('tweet', { gain: 0.6 }); E.wait(1.0); tot.set({ gait: 0 }); tot.squash(0.2, 0.3); tot.turn('right'); tot.face('joy'); tot.hop(2, 22, 0.2); E.sfx('tweet', { gain: 0.6, pitch: 1.1 });
    boulder.face('chill', 0.3, 'io'); E.wait(0.6); boulder.tw({ ly: -1, lx: 0 }, 0.2); boulder.emote('?', 1.0); E.wait(1.1); boulder.look(tot); boulder.voice('hmm', { gain: 0.7 }); E.wait(1.0);
    boulder.arms('down'); boulder.layer(-400); boulder.walkTo(LX + 230, 3.3); for (let i = 0; i < 5; i++) E.at(0.33 + i * 0.66, () => E.cam.shake(9, 0.2)); orange.osc('rot', 7, 1.5, 3.3); // thump... thump... thump
    E.at(0.8, () => { twig.getUp(); twig.face('dizzy'); }); E.at(1.7, () => { twig.shakeHead(2); twig.turn('right'); twig.face('sus'); twig.look(1, -0.2); }); E.at(2.6, () => { twig.face('oh'); twig.emote('!', 0.8); });
    E.wait(3.5); twig.snicker(0.9); E.music(null); E.wait(0.6);
    boulder.squash(0.2, 0.3, 0.6); E.wait(0.22); tot.set({ gait: 1 }); tot.tw({ y: pe[1] - 440 }, 0.4, 'out'); boulder.arcTo(LX + 6, UPY, 170, 0.55, { land: false }); boulder.sfx('jump', { pitch: 0.6 });
    E.wait(0.55); boulder.attach(seesaw, 'endL', { scale: false, rot: false }); seesaw.tw({ tilt: -1 }, 0.09, 'in'); E.wait(0.09); E.mark('wham'); // he sits down. WHAM
    E.sfx('crash'); E.sfx('boing', { pitch: 0.8 }); E.cam.shake(42, 0.55); boulder.squash(0.3, 0.5); E.fx('dust', [LX, GY], { s: 2.2 }); E.fx('ring', [LX, GY], { flat: true, s: 2.2 });
    melon.keys('y', [[0.5, -720, 'out2']]); melon.tw({ spin: 720 }, 0.5, 'lin'); E.sfx('whistleUp'); E.at(0.75, () => { E.fx('twinkle', [RX, 90]); E.sfx('ting'); });
    boulder.turn('right'); boulder.face('chill');
    E.at(0.5, () => { const a = orange.anchor('top', E.t + 0.5); tot.arcTo(a[0], a[1], 60, 0.5, { land: false }); E.at(0.5, () => { tot.set({ gait: 0 }); tot.attach(orange, 'top', { scale: false }); tot.layer(3); tot.squash(0.2, 0.3); tot.turn('right'); }); });
    twig.take('shock'); E.wait(0.9); E.music('heroic'); twig.cheer(1.1); E.wait(1.3); // it WORKED
    twig.look(0.3, -1); twig.arms('carry'); twig.layer(40); twig.runTo(RX - 190, 0.6); E.wait(1.0); twig.face('laugh'); twig.tw({ armL: 150, armR: 150 }, 0.1); E.music(null); E.sfx('fall'); E.wait(0.9); // mouth open, eyes shut, here it comes
    const thunk = () => { melon.set({ y: UPY, spin: 0 }); melon.squash(0.25, 0.3); E.sfx('thud', { at: RX }); E.cam.shake(12, 0.25); seesaw.tw({ tilt: -0.3 }, 0.07, 'out'); melon.tw({ y: UPY + 55 }, 0.07, 'out'); orange.osc('rot', 5, 2.4, 0.6); E.at(0.07, () => { seesaw.tw({ tilt: -1 }, 0.15, 'in'); melon.tw({ y: UPY }, 0.15, 'in'); }); E.wait(0.22); };
    const fling = (P, top, k) => { E.sfx('boing', { pitch: 1 + k * 0.1 }); E.sfx('thump', { at: LX }); E.cam.shake(10, 0.2); boulder.squash(0.14, 0.3); melon.keys('y', [[P / 2, top, 'out2'], [P, UPY, 'in']]); melon.tw({ spin: 360 }, P, 'lin'); twig.keys('ly', [[P / 2, -1, 'out'], [P, 0.1, 'in']]); };
    melon.keys('y', [[0.3, UPY, 'in']]); E.wait(0.3); E.mark('bounce');
    thunk(); boulder.face('oh', 0.08, 'big'); E.music('polka'); fling(1.1, 150, 0); E.wait(0.3); twig.face('oh'); twig.arms('down'); twig.look(0.6, 0); twig.emote('?', 0.7); E.wait(0.8);
    thunk(); boulder.face('happy', 0.2); tot.face('joy'); fling(1.0, 190, 1); E.wait(0.5); twig.face('sus'); E.wait(0.5);
    thunk(); boulder.face('zen', 0.2); boulder.voice('ooh', { gain: 0.7 }); fling(0.9, 220, 2); E.wait(0.4); twig.face('angry'); twig.voice('grumble', { dur: 0.5 }); E.wait(0.5);
    thunk(); fling(1.0, 190, 1); E.wait(1.0); thunk(); boulder.face('joy', 0.2); fling(1.2, 120, 3); twig.face('aim'); E.wait(0.5); // Boulder is having a lovely time
    tg.shoot(melon, 0.1); E.sfx('zip'); E.wait(0.1); tg.stick(melon); E.sfx('splat', { pitch: 1.5 }); twig.face('grin'); E.mark('caught'); E.wait(0.6); // got it! ...oh no
    thunk(); twig.face('gulp', 0.08);
    E.sfx('boing', { pitch: 0.75 }); E.sfx('thump', { at: LX }); E.cam.shake(16, 0.3); boulder.squash(0.2, 0.4); melon.arcTo(2800, GY - 320, 520, 0.95, { spin: 900, land: false }); E.sfx('whistleUp', { gain: 0.6 });
    E.wait(0.1); twig.face('scared', 0.05); twig.voice('scream', { dur: 0.8 }); twig.tw({ lean: 0.5 }, 0.1); twig.tw({ x: 2620 }, 0.8, 'in'); E.sfx('skid', { gain: 0.6 }); for (let k = 0; k < 7; k++) E.at(0.15 + k * 0.09, () => E.fx('dust', [twig.T('x').at(E.t), GY], { s: 0.9, dir: -1, back: true }));
    E.music(null); boulder.face('chill', 0.15); boulder.look(1, -0.2); E.wait(1.0); tg.off(); twig.hide(); boulder.sfx('blink'); E.wait(0.8); boulder.face('zen', 0.4, 'io'); E.sfx('tweet', { gain: 0.5 }); E.wait(0.7);

    // =============== ACT 5: the long way round ===============
    E.mark('act5');
    E.cutaway('jungle', { tr: 'whip', back: 'whip' }, () => {
      const SP = 1400, RIDE = 15.4, m = E.prop('melon', 960, GY), tw = E.add('twig', 0, 0, { size: 0.78 }); tw.attach(m, 'center', { dy: 96, scale: false }); tw.layer(3); tw.face('scared'); tw.arms('out');
      const mk = (name, y, o) => E.prop(name, 0, y, { hide: true, ...o });
      const pass = (p, at, stop) => E.at(at - (2500 - 960) / SP, () => { p.show(); p.set({ x: 2500 }); if (stop) p.tw({ x: stop }, (2500 - stop) / SP, 'lin'); else p.tw({ x: 2500 - SP * 2.4 }, 2.4, 'lin'); });
      const hit = (at, name, face, fn) => E.at(at, () => { skin(tw, name, 0.08); tw.face(face); E.cam.shake(10, 0.2); fn(); });
      E.cam.cut({ x: 960, y: 590, zoom: 1.2 }); E.scroll(SP, 0.01); E.music('chase'); E.sfx('roll', { dur: RIDE, gain: 0.5 }); m.tw({ spin: 360 * RIDE }, RIDE, 'lin'); m.bounce(12, 3.2, RIDE); tw.voice('scream', { dur: 0.9 });
      for (let k = 0; k < 3; k++) E.at(0.5 + k, () => { E.sfx('bonk', { pitch: 1 + k * 0.14, gain: 0.7 }); E.fx('impact', [960, GY - 6], { s: 0.6 }); tw.face('ouch', 0.04); tw.voice('ow', { pitch: 1 + k * 0.1 }); E.cam.shake(8, 0.15); E.at(0.3, () => tw.face('dizzy')); }); // bonk, bonk, bonk
      pass(mk('bush', GY + 20, { layer: -200 }), 3.4); hit(3.4, 'leaf', 'oh', () => { E.fx('debris', [960, GY - 140], { col: '#2f9a4f', n: 14, s: 1.2 }); E.sfx('swish'); E.sfx('crash', { gain: 0.35 }); }); // through a bush: leafy
      pass(mk('puddle', GY + 16, { color: '#8a6a4a' }), 5.8); hit(5.8, 'mud', 'deadpan', () => { E.fx('splash', [960, GY], { col: '#8a6a4a', s: 1.6 }); E.sfx('splash'); }); // through the mud: muddy
      pass(mk('puddle', GY + 16, { color: '#59c8ec' }), 8.1); hit(8.1, 'blue', 'oh', () => { E.fx('splash', [960, GY], { s: 1.8 }); E.sfx('splash', { pitch: 1.2 }); E.sfx('bubble'); }); // through a puddle: clean, and blue
      for (let i = 0; i < 4; i++) pass(mk('shroom', GY + 8 + (i % 2) * 12, { size: 0.9 + (i % 2) * 0.3, layer: -100 }), 10.3 + i * 0.07);
      hit(10.4, 'shroom', 'sus', () => { E.fx('debris', [960, GY - 60], { col: '#f2503f', n: 10, s: 1.1 }); E.sfx('boing', { pitch: 1.4 }); E.sfx('pop'); }); // through the toadstools: spotty
      for (let i = 0; i < 5; i++) pass(mk('flower', GY + 10 + (i % 2) * 14, { color: ['#ff7fb5', '#ffffff', '#ffd23f'][i % 3] }), 12.5 + i * 0.06);
      hit(12.6, 'pink', 'love', () => { E.fx('debris', [960, GY - 60], { col: '#ff7fb5', n: 14, s: 1.1 }); E.sfx('sparkle'); }); // through the flowers: oh dear
      E.at(13.8, () => { tw.face('dizzy'); E.cam.to({ x: 1040, zoom: 1.05 }, 0.6); }); pass(mk('rock', GY, { size: 1.7 }), RIDE, 1130);
      E.at(RIDE - 0.8, () => { tw.face('shock', 0.06, 'big'); tw.voice('scream', { dur: 0.7 }); });
      E.wait(RIDE); E.scroll(0, 0.03); E.music(null); E.sfx('crash'); E.cam.shake(40, 0.5); E.fx('impact', [1060, GY - 110], { s: 1.4 }); m.arcTo(2500, -500, 240, 0.6, { land: false }); E.sfx('whistleUp'); E.wait(0.9); // a rock: up we go
    });

    // =============== THE END OF THE MELON ===============
    E.mark('finale'); E.cam.wide(); E.music('zen');
    skin(twig, 'pink', 0); twig.show(); twig.set({ lean: 0, rot: 0, spin: 0, sx: 1, sy: 1 }); twig.turn('right'); twig.attach(melon, 'center', { dy: -14, scale: false }); twig.layer(-3); twig.face('scared'); twig.look(0, 1); twig.arms('down'); melon.set({ x: LX + 6, y: -700, spin: 0, rot: 0 });
    E.wait(1.8); E.music(null); E.sfx('fall'); tot.look(0, -1); tot.face('oh'); E.cam.to({ x: 960, y: 392, zoom: 1 }, 0.6); E.wait(0.5); bf.detach(); bf.launch(-700, { twinkle: false, sfx: 'whoosh' }); E.wait(0.35); // the butterfly knows
    { const a = flower.anchor('top', E.t + 0.3); melon.set({ x: a[0] }); melon.tw({ y: a[1] }, 0.3, 'in'); }
    E.wait(0.3); melon.attach(flower, 'top', { scale: false }); melon.layer(3); tot.tw({ sy: 0.45, sx: 1.35 }, 0.06, 'out'); orange.tw({ sy: 0.6, sx: 1.25 }, 0.06, 'out'); tot.face('ko'); E.mark('pile');
    boulder.squash(0.3, 0.6); boulder.face('shock', 0.06, 'big'); boulder.fx('sweat', { anchor: 'head' }); E.sfx('crash'); E.cam.shake(36, 0.5); E.fx('ring', [LX, GY], { flat: true, s: 2 }); E.wait(1.1); // on top of everything. Boulder notices!
    E.sfx('wobble'); E.sfx('drumroll', { dur: 1.4, gain: 0.5 }); orange.osc('rot', 7, 1.5, 1.4); tot.osc('rot', 6, 1.5, 1.4, { ph: 1 }); melon.osc('rot', 6, 1.5, 1.4, { ph: 2 }); boulder.tw({ ly: -1, lx: 0 }, 0.2); boulder.face('gulp', 0.2); E.wait(1.4);
    twig.face('dizzy'); E.cam.wide(0.7); melon.detach(); melon.layer(0); melon.arcTo(1010, GY, 70, 0.6, { spin: 360, land: false }); tot.tw({ sy: 1, sx: 1 }, 0.4, 'elastic'); orange.tw({ sy: 1, sx: 1 }, 0.4, 'elastic'); E.sfx('slideDown', { gain: 0.5 });
    E.wait(0.6); melon.set({ crack: 1, spin: 0 }); melon.squash(0.2, 0.3); E.sfx('crack'); E.sfx('thud'); E.cam.shake(20, 0.3); boulder.face('chill', 0.3); boulder.look(1, 0.6); tot.face('oh'); E.wait(0.9); // crack
    melon.hide(); twig.detach(); twig.layer(0); twig.set({ x: 1010, y: GY, rot: 0, spin: 0 }); twig.turn('right'); twig.arms('down'); twig.osc('rot', 6, 1.3, 1.4); E.sfx('pop'); E.sfx('shatter', { gain: 0.4 }); E.fx('debris', [1010, GY - 130], { col: '#ff5d6c', n: 12 }); E.fx('splash', [1010, GY - 110], { col: '#ff8a92', s: 1.3 }); E.mark('split');
    const hL = E.prop('melonhalf', 1010, GY - 110), hR = E.prop('melonhalf', 1010, GY - 110);
    boulder.tw({ armR: 80 }, 0.2, 'out'); { const hp = boulder.anchor('handR', E.t + 0.6); hL.arcTo(hp[0] + 46, hp[1] + 74, 280, 0.6, { spin: -360, land: false }); } hR.arcTo(1010, GY - 150, 400, 0.85, { spin: 540, land: false }); // one half for Boulder...
    E.wait(0.6); hL.attach(boulder, 'handR', { dx: 46, dy: 74, scale: false }); hL.set({ spin: 0 }); hL.layer(3); hL.squash(0.2, 0.3); E.sfx('pop'); boulder.look(1, 0.5);
    E.wait(0.25); hR.attach(twig, 'feet', { dy: -150, scale: false }); hR.layer(3); twig.squash(0.3, 0.5); E.sfx('bonk', { pitch: 0.7 }); E.cam.shake(12, 0.25); E.wait(0.8); // ...and one for Twig
    E.music('stroll'); twig.walkTo(1150, 0.8).w(0.3); twig.walkTo(1000, 0.9).w(0.3); // where did everybody go?
    boulder.tw({ armR: 118 }, 0.25, 'back'); boulder.face('happy', 0.2, 'big', { mo: 0.9 }); E.wait(0.3); E.sfx('chomp'); hL.squash(0.2, 0.3); boulder.squash(0.08, 0.3); E.wait(0.3); boulder.face('yum', 0.2); E.sfx('munch'); boulder.tw({ armR: 80 }, 0.3); E.mark('bite');
    E.wait(0.6); twig.tw({ armL: 160, armR: 160 }, 0.15, 'back'); E.wait(0.2); hR.detach(); hR.layer(0); hR.arcTo(1400, GY, 220, 0.6, { spin: 180 }); E.sfx('pop'); twig.arms('down'); twig.face('dizzy'); E.wait(0.8);
    twig.shakeHead(2); twig.turn('left'); twig.face('oh'); twig.look(boulder); E.wait(0.8); E.music('sad'); twig.face('plead', 0.3); E.sfx('rumble', { dur: 0.7, gain: 0.35 }); twig.jitter(2, 0.7); E.cam.to({ x: 820, y: 560, zoom: 1.25 }, 0.8); E.wait(1.6); // all that work, and nothing
    boulder.look(twig); boulder.face('chill', 0.3); boulder.sfx('blink'); E.wait(1.0); boulder.tw({ ly: 0.6, lx: 0.6 }, 0.2); E.wait(0.7); boulder.look(twig); boulder.face('smile', 0.4); E.music(null); E.wait(0.6);
    const slice = E.prop('slice', 0, 0, { hide: true }); { const h = hL.anchor('top'); slice.set({ x: h[0], y: h[1] + 20 }); slice.pop(1, 0.25); E.wait(0.4); const hd = twig.anchor('handR', E.t + 0.6); slice.arcTo(hd[0] - 30, hd[1] + 40, 230, 0.6, { spin: 360, land: false }); }
    twig.face('oh'); twig.look(0.5, -0.8); E.wait(0.6); twig.hold(slice, 'R', { arm: 80 }); slice.set({ spin: 0 }); E.sfx('pop'); twig.squash(0.12, 0.3);
    E.wait(0.6); twig.face('sus'); twig.look(boulder); E.wait(0.8); boulder.nod(); boulder.face('zen', 0.3); E.wait(0.9); twig.face('happy', 0.2); E.music('love'); E.wait(0.5);
    twig.eat(slice); E.wait(0.7); E.sfx('munch'); twig.bounce(8, 5, 0.6); E.wait(0.8);
    skin(twig, 'melon', 0.4); E.sfx('magic', { gain: 0.6 }); twig.fx('sparkle', { n: 8, r: 150 }); twig.squash(-0.2, 0.4); twig.face('oh'); twig.look(0, 1); E.wait(0.9); twig.cheer(1.0); boulder.laugh(1.2, { face: 'laugh' }); E.wait(1.5); // you are what you eat
    // sunset: friends, more or less
    E.mark('sunset'); E.scene('bank', { time: 'sunset', tr: 'fade' }); E.music('chill');
    const b2 = E.add('boulder', 1200, undefined, { dir: -1, face: 'zen' }), o2 = E.prop('orange', 0, 0), tot2 = E.add('tot', 0, 0, { dir: -1, face: 'asleep' });
    o2.attach(b2, 'top', { scale: false }); o2.layer(3); tot2.attach(o2, 'top', { scale: false }); tot2.layer(3); tot2.fx('zzz', { anchor: 'head', dur: 12 });
    const t2 = E.add('twig', 760, undefined, { face: 'yum' }); skin(t2, 'melon', 0); E.prop('melonhalf', 960, GY + 40);
    const spit = (who, x, h, o = {}) => { const s = E.prop('seed', 0, 0, { hide: true, size: o.size || 1 }), m = who.anchor('mouth'); s.show(); s.layer(2000); s.set({ x: m[0], y: m[1] }); s.arcTo(x, o.y === undefined ? GY + 60 : o.y, h, o.dur || 0.6, { spin: 720, land: false }); return s; };
    E.cam.cut({ x: 980, y: 570, zoom: 1.3 }); E.cam.to({ zoom: 1.14 }, 9); E.wait(1.6);
    for (let i = 0; i < 3; i++) { t2.face('whistle', 0.06, 'lin', { lx: 0.6, ly: -0.3 }); t2.squash(-0.16, 0.25); spit(t2, 1560 + i * 110, 300 - i * 40); E.sfx('pop', { pitch: 1.6 + i * 0.2 }); E.wait(0.42); } // pt! pt! pt!
    t2.face('smug'); t2.look(boulder); t2.arms('hips'); E.wait(1.0);
    b2.face('chill', 0.3); b2.look(t2); E.wait(0.7); b2.face('oh', 0.3, 'io', { mw: 0.4, mo: 0.6 }); b2.tw({ sy: 1.1, sx: 0.96 }, 0.7, 'io'); E.sfx('inflate', { gain: 0.6 }); t2.face('oh'); t2.arms('down'); E.wait(0.8); // Boulder's turn
    b2.tw({ sy: 1, sx: 1 }, 0.3, 'elastic'); b2.squash(0.2, 0.4); E.sfx('boom', { gain: 0.5 }); E.cam.shake(22, 0.4); spit(b2, -500, 120, { y: 200, dur: 0.4, size: 1.8 }); E.fx('lines', [760, GY - 330], { dir: -1, len: 700, h: 80 }); t2.tw({ lean: 0.3 }, 0.08, 'snap'); t2.squash(0.2, 0.4); t2.face('scared', 0.06);
    E.wait(0.4); t2.tw({ lean: 0 }, 0.4, 'elastic'); b2.face('zen', 0.4); E.wait(0.5); E.sfx('ting'); E.fx('twinkle', [360, 140]); t2.turn('left'); t2.look(-0.6, -1); t2.face('shock', 0.1, 'big'); E.wait(1.2); t2.turn('right'); t2.face('deadpan'); E.wait(0.7);
    const hic = (name) => { t2.voice('hic'); t2.hop(1, 46, 0.24); skin(t2, name, 0.08); t2.face('oh', 0.06); };
    hic('blue'); E.wait(0.9); t2.look(0, 1); E.wait(0.5); hic('plaid'); E.wait(0.6); b2.face('chill', 0.2); b2.look(t2); E.wait(0.6); hic('mud'); E.mark('brown'); E.wait(1.0); // hic! hic! hic! ...brown, like somebody we know
    tot2.face('oh', 0.1); tot2.sfx('tweet'); E.wait(0.6); tot2.look(-1, 0.6); tot2.emote('?', 0.8); E.wait(1.0);
    tot2.detach(); tot2.set({ gait: 1 }); { const tp = t2.anchor('top', E.t + 0.8); tot2.arcTo(tp[0], tp[1], 130, 0.8, { land: false }); }
    E.wait(0.8); tot2.set({ gait: 0 }); tot2.attach(t2, 'top', { scale: false }); tot2.layer(3); tot2.squash(0.25, 0.3); t2.squash(0.2, 0.4); E.sfx('pop'); tot2.face('asleep', 0.6); // Tot moves house
    t2.face('deadpan'); E.music(null); toCam(t2, 1.4);
    b2.face('happy', 0.4); b2.voice('laugh', { dur: 0.7, gain: 0.6 }); b2.bounce(8, 5, 0.7); E.wait(1.0); t2.face('smile', 0.4); E.wait(1.0);
    E.end(t2);
  },
};
