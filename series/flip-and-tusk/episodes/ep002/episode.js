// Flip & Tusk, episode 2: Snowball Trouble
module.exports = {
  title: 'Snowball Trouble',
  description: 'Tusk the walrus is having a fish picnic at the bottom of a snowy mountain, and Flip the penguin wants it. His plan: roll a snowball down the hill. Then a bigger one. Then a MUCH bigger one... and it collects everyone on the way down!',
  tags: 'flip and tusk, funny cartoon, cartoon for kids, no dialogue cartoon, penguin cartoon, walrus, snowball, giant snowball, snowman, slapstick, funny animation, kids cartoon, silent cartoon, tiny wiggle tv',
  thumb: { t: 82.95, text: 'GIANT SNOWBALL!', pos: 'top' },
  build(E, T) {
    const GY = T.GY, K = T.K, TAU = T.TAU, SL = 0.24;
    const gy = (x) => GY + SL * (x - 960); // ground height on the slope (world y)

    // ---------------- custom props ----------------
    // a snowball that rolls by itself (its surface turns with x), outline stays thin when it is huge
    E.defProp('bigball', { w: 130, h: 130, stretch: false, params: { rx: 0 }, draw(c, P) {
      const s = Math.max(0.2, P.size || 1), lw = Math.max(1.4, 6.5 / s), R = 65, roll = ((P.val('x') + P.rx) / (R * s));
      K.blob(c, (q) => { q.beginPath(); q.arc(0, -R, R, 0, TAU); }, '#ffffff', { sh: [-8, -8], dark: '#cfe4f6', lw });
      c.save(); c.beginPath(); c.arc(0, -R, R - lw, 0, TAU); c.clip();
      for (let i = 0; i < 11; i++) { const a = roll + i * 2.39, r = 12 + ((i * 23) % 44), x = Math.cos(a) * r, y = -R + Math.sin(a) * r; c.beginPath(); c.arc(x, y, 5 + (i % 3) * 3, a + 0.4, a + 2.3); K.paint(c, null, '#b9d6ee', lw * 0.8); }
      for (let i = 0; i < 4; i++) { const a = roll + i * 1.7 + 0.8, r = 22 + i * 9; K.ell(c, Math.cos(a) * r, -R + Math.sin(a) * r, 3.2, 2.6, '#8d9dbb', K.INK, lw * 0.45); }
      c.restore();
      K.ell(c, -24, -R - 30, 12, 7, 'rgba(255,255,255,.9)', null, 0, -0.6);
    } });
    // Tusk packed in snow: covers him up to the tusks, twig arms, coal buttons
    E.defProp('snowcoat', { w: 480, h: 230, shadow: false, stretch: false, draw(c, P) {
      for (const s of [-1, 1]) { K.line(c, [[s * 200, -150], [s * 330, -250]], K.INK, 15); K.line(c, [[s * 200, -150], [s * 330, -250]], '#8a5228', 8); K.line(c, [[s * 290, -220], [s * 300, -280]], K.INK, 12); K.line(c, [[s * 290, -220], [s * 300, -280]], '#8a5228', 6); K.line(c, [[s * 300, -228], [s * 350, -222]], K.INK, 12); K.line(c, [[s * 300, -228], [s * 350, -222]], '#8a5228', 6); }
      K.blob(c, (q) => K.smooth(q, [[-238, 4], [-250, -100], [-222, -200], [-160, -196], [-80, -150], [0, -134], [80, -150], [160, -196], [222, -200], [250, -100], [238, 4], [0, 14]]), '#ffffff', { sh: [-16, -12], dark: '#cfe4f6' });
      for (const [x, y] of [[-120, -60], [110, -100], [160, -40], [-170, -130]]) { c.beginPath(); c.arc(x, y, 18, 3.6, 5.6); K.paint(c, null, '#cfe4f6', 5); }
      for (const y of [-34, -84]) K.ell(c, 0, y, 13, 12, '#2c3047', K.INK, 4);
    } });
    // Flip packed in snow up to the beak
    E.defProp('snowmid', { w: 260, h: 150, shadow: false, stretch: false, draw(c, P) {
      K.blob(c, (q) => K.smooth(q, [[-118, 2], [-136, -70], [-112, -140], [-58, -116], [0, -104], [58, -116], [112, -140], [136, -70], [118, 2], [0, 10]]), '#ffffff', { sh: [-10, -8], dark: '#cfe4f6' });
      for (const y of [-30, -64]) K.ell(c, 0, y, 9, 8, '#2c3047', K.INK, 3.5);
    } });
    // one fish from the picnic
    E.defProp('snack', { w: 170, h: 70, shadow: false, draw(c, P) { T.fishShape(c, 0, -34, 0.82, P.opts.col || '#48b4e6', 0, false); } });
    // a snowy pine tree
    E.defProp('pine', { w: 300, h: 440, draw(c, P) {
      K.blob(c, (q) => { q.beginPath(); q.roundRect(-22, -90, 44, 92, 8); }, '#8a5228', { sh: [7, 0] });
      for (let k = 0; k < 3; k++) { const y0 = -70 - k * 100, w = 140 - k * 30, h = 170; K.blob(c, (q) => { q.beginPath(); q.moveTo(-w, y0); q.lineTo(0, y0 - h); q.lineTo(w, y0); q.quadraticCurveTo(w * 0.5, y0 + 16, 0, y0 + 4); q.quadraticCurveTo(-w * 0.5, y0 + 16, -w, y0); q.closePath(); }, '#2f9a7a', { sh: [12, -6] });
        K.poly(c, [[-w * 0.32, y0 - h * 0.68], [0, y0 - h], [w * 0.32, y0 - h * 0.68], [w * 0.12, y0 - h * 0.6], [0, y0 - h * 0.7], [-w * 0.14, y0 - h * 0.6]], '#ffffff', K.INK, 4); }
    } });
    // Tusk's napkin
    E.defProp('bib', { w: 150, h: 110, shadow: false, stretch: false, draw(c, P) {
      const p = (q) => { q.beginPath(); q.moveTo(-72, -104); q.lineTo(72, -104); q.quadraticCurveTo(20, -30, 0, 0); q.quadraticCurveTo(-20, -30, -72, -104); q.closePath(); };
      p(c); c.fillStyle = '#ffffff'; c.fill(); c.save(); p(c); c.clip(); for (let i = -4; i <= 4; i++) { c.fillStyle = 'rgba(240,72,62,.55)'; c.fillRect(i * 30 - 8, -110, 15, 120); c.fillRect(-80, -104 + (i + 4) * 28, 160, 14); } c.restore(); p(c); K.paint(c, null, K.INK, 5);
      K.ell(c, -70, -104, 12, 9, '#f0483e', K.INK, 4); K.ell(c, 70, -104, 12, 9, '#f0483e', K.INK, 4);
    } });

    // ---------------- helpers ----------------
    // stick a rider into a ball: angle in degrees from the top of the ball (world angle), depth = px buried
    const stick = (ball, r, worldAng, depth, o = {}) => {
      const s = ball.v('size'), ang = worldAng - ball.v('spin'), d = 65 - depth / s, a = (ang * Math.PI) / 180;
      r.attach(ball, 'center', { dx: d * Math.sin(a), dy: -d * Math.cos(a), scale: false });
      r.set({ rot: ang + (o.rot || 0), spin: 0 }); r.layer(o.layer === undefined ? -3 : o.layer); return r;
    };
    const cam2 = (who) => { who.face('deadpan', 0.1, 'back', { lx: 0, ly: 0 }); who.tw({ turn: 0 }, 0.1); }; // look at the audience
    const uncam = (who, d = 0.1) => who.tw({ turn: 0.55 }, d);
    const plan = (big) => (c, t, env) => { // thought bubble: a snowball bowls Tusk away from the fish
      const p = (t % 2.4) / 2.4, hit = 0.45, r = big ? 52 : 17, G = 58;
      K.line(c, [[-140, G], [140, G]], '#9fcbe8', 6);
      T.fishShape(c, 100, G - 14, 0.42, '#48b4e6'); T.fishShape(c, 112, G - 30, 0.42, '#5fc9d8', 0.3);
      if (p < hit) { c.save(); c.translate(30, G - 48); env.icon(c, 'tusk', 100, t); c.restore(); }
      else if (!big) { const q = (p - hit) / (1 - hit); c.save(); c.translate(30 + q * 150, G - 48 - Math.sin(q * 2.6) * 110); c.rotate(q * 8); env.icon(c, 'tusk', 100, t); c.restore(); }
      else { c.save(); c.translate(30, G - 8); c.scale(1.5, 0.2); env.icon(c, 'tusk', 100, t); c.restore(); }
      const bx = p < hit ? -125 + (p / hit) * (big ? 100 : 140) : (big ? -25 + (p - hit) * 250 : 15 + (p - hit) * 300);
      c.save(); c.translate(bx, G - r); c.rotate(bx * 0.06); K.ell(c, 0, 0, r, r, '#fff', K.INK, 5); K.line(c, [[-r * 0.4, -r * 0.2], [r * 0.2, -r * 0.5]], '#b9d6ee', 4); c.restore();
      if (p < hit) for (let i = 0; i < 3; i++) K.line(c, [[bx - r - 12 - i * 10, G - r * 0.5 - 16 + i * 16], [bx - r - 40 - i * 10, G - r * 0.5 - 16 + i * 16]], '#9fcbe8', 4);
    };
    const tummy = (who, k = 1) => { who.sfx('rumble', { gain: 0.55 * k, pitch: 1.9 / k, dur: 0.55 }); who.osc('sx', 0.06 * k, 9, 0.55); who.osc('sy', -0.04 * k, 9, 0.55); };

    // =============== COLD OPEN: the picnic ===============
    E.scene('slope');
    const umb = E.prop('umbrella', 1960, GY + 6, { color: '#ff5a5a' }); umb.layer(-30);
    const table = E.prop('table', 1760, GY, { cloth: '#ff6b6b' });
    const plate = E.prop('plate', 1760, GY - 180, { size: 1.25 }); plate.layer(400);
    const pile = E.prop('fishpile', 1760, GY - 186, { size: 0.6 }); pile.layer(420);
    const rock = E.prop('rock', 1170, GY + 16, { size: 0.9 });
    const sign = E.prop('sign', 800, GY + 8, { icon: 'fish' });
    const gull = E.add('gull', 806, GY - 246, { face: 'smug' }); gull.layer(300);
    const tusk = E.add('tusk', 1470, GY, { face: 'joy' });
    const bib = E.prop('bib', 0, 0); bib.attach(tusk, 'mouth', { dy: 70 }); bib.layer(3); bib.hide();
    const flip = E.add('flip', 60);
    const fish1 = E.prop('snack', 0, 0); fish1.hide();

    E.cam.cut({ x: 1630, y: 760, zoom: 1.45 });
    tusk.arms('carry', 0); pile.set({ y: GY - 186 - 420 }); E.sfx('whoosh', { gain: 0.6 });
    tusk.tw({ armL: 60, armR: 60 }, 0.14, 'snap'); pile.keys('y', [[0.2, GY - 186, 'in']]);
    E.wait(0.2);
    E.sfx('thud'); E.sfx('splat', { pitch: 0.8, gain: 0.6 }); pile.squash(0.3, 0.4); plate.squash(0.4, 0.4); table.squash(0.12, 0.4); E.cam.shake(14, 0.3); E.fx('dust', [1760, gy(1760) - 180], { s: 1.2 }); E.fx('sparkle', [1760, gy(1760) - 250], { n: 7, r: 140 });
    E.music('stroll'); tusk.face('joy', 0.1); tusk.voice('ooh'); tusk.squash(0.1, 0.4);
    E.wait(0.6);
    bib.pop(1, 0.25); tusk.tw({ armL: -40, armR: -40 }, 0.12, 'back'); tusk.face('grin'); E.sfx('swish', { gain: 0.5 }); // napkin on
    E.wait(0.5);
    tusk.arms('down'); tusk.osc('armL', 18, 6, 0.6); tusk.osc('armR', 18, 6, 0.6, { ph: 3 }); tusk.voice('hum', { dur: 0.6 }); tusk.face('yum');
    E.wait(0.6);
    tusk.hold(fish1, 'R', { arm: 70 }); fish1.show(); fish1.layer(3); E.sfx('pop'); tusk.tw({ armR: 150 }, 0.35, 'back'); tusk.face('happy', 0.15, 'back', { mo: 1.3 });
    E.wait(0.55);
    // up the hill, someone smells fish
    E.mark('flip-smells'); E.cam.cut({ x: 230, y: gy(230) - 170, zoom: 1.8 });
    flip.walkTo(230, 0.8); flip.face('happy');
    E.wait(0.8);
    flip.face('think', 0.1, 'back', { ly: -0.8 }); flip.tw({ lean: -0.12 }, 0.2); flip.osc('sy', 0.04, 6, 0.6); E.sfx('swish', { gain: 0.3, pitch: 2 }); E.sfx('swish', { gain: 0.3, pitch: 2.2, dt: 0.25 }); // sniff sniff
    E.wait(0.7);
    flip.tw({ lean: 0 }, 0.1); flip.face('oh', 0.08, 'big', { lx: 1, ly: 0.5 }); E.sfx('blink'); flip.squash(-0.12, 0.3);
    E.wait(0.5);
    tummy(flip); flip.arms('cover'); flip.face('plead', 0.15);
    E.wait(0.8);
    E.cutaway('rays', { color: '#ffb52e' }, () => { // glory shot of the picnic
      E.prop('plate', 960, 850, { size: 3.2 });
      const p = E.prop('fishpile', 960, 830, { size: 2.1 }); p.layer(100); p.osc('y', 10, 0.5, 2);
      E.sfx('magic'); E.sfx('harp', { gain: 0.6 }); E.music('heroic'); E.fx('sparkle', [960, 620], { n: 14, r: 420, dur: 2, s: 1.6 });
      E.cam.cut({ zoom: 1 }); E.cam.to({ zoom: 1.15 }, 2, 'out'); E.wait(2.0);
    });
    E.music(null); E.cam.cut({ x: 240, y: gy(240) - 170, zoom: 2.0 });
    flip.face('yum', 0.12, 'back', { tg: 1, mo: 0.7 }); flip.arms('down'); E.sfx('drip'); E.sfx('drip', { dt: 0.4, pitch: 1.2 });
    E.wait(0.8);
    flip.face('scheme', 0.1);
    E.wait(0.3);
    E.backdrop('speed', { color: '#6fb8ff', only: [flip] }); E.cam.punch(flip, 2.7); flip.snicker(1.0); E.sfx('sting', { gain: 0.5 });
    E.wait(1.1); E.backdrop(null);
    E.title();

    // =============== PLAN 1: a little snowball ===============
    E.mark('plan1'); E.cam.cut({ x: 1100, y: 720, zoom: 0.75 }); E.music('stroll');
    flip.face('neutral', 0); flip.arms('down', 0);
    tusk.eat(fish1); E.sfx('chomp', { dt: 0.25 }); E.sfx('munch', { dt: 0.5 });
    E.wait(0.8); tusk.face('yum'); tusk.fx('hearts', { anchor: 'head', n: 3 });
    E.wait(0.8);
    E.cam.to({ x: 330, y: gy(230) - 390, zoom: 1.3 }, 0.5); E.music('scheme');
    E.wait(0.4); flip.face('scheme'); flip.look(1, 0.4);
    flip.think(plan(false), 2.6, { s: 1.3 }); E.wait(2.7);
    E.cam.to({ x: 380, y: gy(380) - 200, zoom: 1.45 }, 0.3);
    flip.snicker(0.9); E.wait(1.0);
    // make the snowball
    const b1 = E.prop('bigball', 330, GY, { size: 0.3 }); b1.hide();
    flip.face('determined'); flip.squash(0.2, 0.3); flip.arms([40, 40]);
    for (let i = 0; i < 4; i++) E.at(i * 0.22, () => { flip.tw({ armL: 20, armR: 20 }, 0.1, 'snap'); E.at(0.1, () => flip.tw({ armL: 45, armR: 45 }, 0.1)); E.sfx('pat', { pitch: 1 + i * 0.1 }); E.fx('snow', [320, gy(320) - 30], { n: 5, s: 0.6 }); });
    E.at(0.3, () => b1.pop(0.35, 0.2)); E.at(0.52, () => b1.grow(0.42, 0.15, 'back')); E.at(0.74, () => b1.grow(0.5, 0.15, 'back'));
    E.wait(1.0);
    flip.arms('hips'); flip.face('smug'); b1.squash(0.15, 0.3); E.sfx('ding', { gain: 0.5 });
    E.wait(0.8);
    // take aim: one eye shut, flipper out
    flip.face('sus', 0.15, 'back', { lx: 1, ly: 0.3, la: 0.6 }); flip.arms([12, 95]); flip.tw({ lean: 0.12 }, 0.2); E.sfx('tick'); E.wait(0.6);
    E.cam.cut({ x: 1520, y: gy(1520) - 300, zoom: 1.6 }); tusk.face('yum'); tusk.osc('sy', 0.03, 4, 1.2); E.sfx('munch', { gain: 0.6 }); E.sfx('beep', { dt: 0.5, gain: 0.4 });
    E.overlay((c, t, tau) => { const r = 330 * (1 + 0.6 * Math.max(0, 0.2 - tau)), x = 960 + Math.sin(tau * 3) * 30, y = 540 + Math.cos(tau * 2.3) * 20; c.fillStyle = '#0b0d1a'; c.beginPath(); c.rect(0, 0, 1920, 1080); c.arc(x, y, r, 0, TAU, true); c.fill('evenodd'); c.lineWidth = 10; c.strokeStyle = '#161b33'; c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke(); c.lineWidth = 14; c.strokeStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.arc(x, y, r - 26, 3.5, 4.5); c.stroke(); }, { dur: 1.3 });
    E.wait(1.3);
    E.cam.cut({ x: 380, y: gy(380) - 200, zoom: 1.45 }); flip.face('grin'); flip.arms('down'); flip.tw({ lean: 0 }, 0.15); E.wait(0.4);
    flip.face('determined'); flip.tw({ lean: -0.28 }, 0.3, 'antic'); flip.arms([40, 150]); E.sfx('windup', { gain: 0.6 }); E.wait(0.4);
    flip.tw({ lean: 0.3, armR: 60 }, 0.08, 'snap'); E.sfx('swish'); E.at(0.1, () => flip.tw({ lean: 0 }, 0.3, 'back'));
    // it rolls
    E.mark('roll1'); E.cam.to({ x: 1100, y: 720, zoom: 0.75 }, 0.6); E.music('polka');
    b1.tw({ x: 1000, size: 1.35 }, 1.9, 'in'); E.sfx('roll', { dur: 1.9, gain: 0.6 });
    E.wait(0.4); flip.cheer(1.2);
    E.wait(0.7); gull.look(-1, 0.6); gull.face('oh'); E.wait(0.4); gull.look(1, 0.6);
    E.wait(0.4);
    // off the rock, over Tusk, onto the umbrella
    rock.squash(0.25, 0.3); E.sfx('bonk', { pitch: 1.3 }); E.sfx('boing', { pitch: 0.8 }); E.fx('snow', [1060, gy(1060) - 40], { n: 8 });
    b1.arcTo(1960, GY - 272, 300, 1.0, { land: false }); E.sfx('whistleUp', { gain: 0.5 });
    tusk.tw({ lean: 0.32 }, 0.25, 'out'); tusk.arms('reach'); tusk.face('happy'); // he bends to grab another fish just in time
    E.wait(0.45);
    E.cam.to({ x: 1520, y: 640, zoom: 1.0 }, 0.4);
    E.wait(0.55);
    umb.squash(0.45, 0.55); E.sfx('boing'); E.sfx('spring', { gain: 0.5 }); E.music(null);
    const fish2 = E.prop('snack', 0, 0, { col: '#5fc9d8' }); tusk.hold(fish2, 'R', { arm: 70 }); fish2.layer(3); tusk.tw({ lean: 0 }, 0.3, 'back');
    b1.arcTo(260, GY, 900, 2.4, { land: false }); E.sfx('whistleUp'); E.sfx('fall', { dt: 1.2, gain: 0.6 });
    E.wait(0.35);
    E.cam.cut({ x: 270, y: gy(270) - 160, zoom: 1.7 }); E.mark('incoming');
    flip.face('joy'); flip.arms('cheer'); E.wait(0.4);
    flip.arms('down'); flip.face('oh', 0.12, 'back', { lx: 1, ly: -1 }); E.wait(0.6);
    flip.look(0.4, -1); E.wait(0.4); flip.look(0, -1); flip.face('gulp', 0.12, 'back', { ly: -1 }); flip.voice('gulp'); E.wait(0.6);
    cam2(flip); E.wait(0.15);
    // SPLAT
    flip.flatten(); uncam(flip, 0); E.cam.shake(26, 0.5); E.sfx('splat'); E.sfx('thud'); E.fx('snow', [260, gy(260) - 80], { n: 16, s: 1.3 }); E.fx('text', [270, gy(270) - 330], { text: 'SPLAT!', col: '#7fd3ff', s: 0.8 });
    E.sfx('fail', { dt: 0.3, gain: 0.6 });
    E.wait(1.3);
    // nobody noticed
    E.cam.cut({ x: 1560, y: gy(1560) - 300, zoom: 1.5 }); E.music('stroll', { vol: 0.7 });
    tusk.look(-1, -0.4); tusk.emote('?', 0.9); E.wait(1.0);
    tusk.arms('shrug'); tusk.face('neutral'); E.wait(0.5); tusk.arms([12, 150]); E.wait(0.3);
    tusk.eat(fish2); E.sfx('chomp', { dt: 0.25 }); E.wait(0.7); tusk.face('yum'); tusk.arms('down');
    E.cam.cut({ x: 840, y: gy(840) - 300, zoom: 2.0 }); gull.face('laugh'); gull.voice('laugh', { dur: 1.0 }); gull.bounce(10, 6, 1.0); E.wait(1.1);
    // dig out
    E.cam.cut({ x: 300, y: gy(300) - 140, zoom: 1.7 }); E.music(null);
    E.wait(0.3); b1.vanish(); E.fx('snow', [260, gy(260) - 60], { n: 14 }); E.sfx('crack', { gain: 0.5 });
    E.wait(0.5); flip.unflatten(); E.wait(0.5); flip.face('dizzy'); flip.osc('rot', 7, 1.5, 0.9); E.sfx('tweet', { gain: 0.5 }); E.wait(0.9);
    flip.shake(10, 0.4, 14); E.fx('snow', flip, { n: 8 }); flip.face('angry', 0.2); E.wait(0.7);
    flip.emote('idea'); flip.face('scheme'); E.wait(1.0);

    // =============== PLAN 2: a MUCH bigger snowball ===============
    E.mark('plan2'); E.music('scheme');
    E.cam.to({ x: 330, y: gy(230) - 390, zoom: 1.3 }, 0.4); E.wait(0.2);
    flip.think(plan(true), 2.6, { s: 1.3 }); E.wait(2.7);
    flip.laugh(0.9, { voice: false }); flip.voice('snicker', { dur: 0.9 }); flip.face('scheme'); E.wait(1.0);
    const B = E.prop('bigball', 410, GY, { size: 0.3 }); B.hide();
    const wedge = E.prop('rock', 410 + 156 + 34, GY + 6, { size: 0.36 });
    E.cam.to({ x: 330, y: gy(330) - 200, zoom: 1.25 }, 0.4);
    flip.walkTo(200, 0.4); E.wait(0.4); flip.turn('right');
    // the blur of packing
    flip.layer(100); flip.jitter(14, 1.5, 26); flip.osc('armL', 60, 8, 1.5); flip.osc('armR', 60, 8, 1.5, { ph: 2 }); flip.face('determined');
    for (let i = 0; i < 18; i++) E.at(i * 0.085, () => E.sfx('pat', { pitch: 0.8 + (i % 5) * 0.12, gain: 0.5 }));
    for (let i = 0; i < 6; i++) E.at(i * 0.25, () => { E.fx('poof', [300 + (i % 2) * 90, gy(300) - 140 - (i % 3) * 30], { s: 1.6 }); E.fx('snow', [320, gy(320) - 120], { n: 6 }); });
    E.at(0.2, () => { B.show(); B.grow(2.4, 1.2, 'out'); }); E.sfx('inflate', { gain: 0.5 });
    E.wait(1.6);
    flip.arms('hips'); flip.face('smug'); E.sfx('tada', { gain: 0.5 }); B.squash(0.06, 0.4);
    E.wait(0.9);
    flip.look(1, -0.8); flip.face('oh'); E.wait(0.4); flip.hop(2, 70, 0.32); flip.arms('up', 0.1); E.wait(0.7); flip.arms('down'); flip.face('joy'); flip.voice('ooh'); E.wait(0.6); flip.face('smug');
    flip.tw({ armR: 100 }, 0.1); E.at(0.15, () => { E.sfx('click', { pitch: 0.7 }); B.squash(0.02, 0.2); }); E.at(0.35, () => { E.sfx('click', { pitch: 0.7 }); }); flip.osc('armR', 12, 5, 0.5); // knock knock
    E.wait(0.7); flip.arms('down'); flip.face('grin'); flip.look(0, 0); E.wait(0.4);
    // push 1: it won't budge
    E.cam.to({ x: 380, y: gy(380) - 170, zoom: 1.6 }, 0.3);
    flip.arms([100, 100]); flip.tw({ lean: 0.25 }, 0.2); flip.face('determined', 0.15, 'back', { te: 1 });
    E.wait(0.3);
    flip.shake(4, 1.4, 22); flip.tw({ red: 0.75 }, 1.2, 'in'); flip.tw({ gait: 1 }, 0.1); flip.tw({ walk: flip.v('walk') + 7 }, 1.4, 'lin'); E.sfx('scramble'); E.sfx('stretch', { gain: 0.7 }); E.sfx('scramble', { dt: 0.6 }); B.jitter(2, 1.4);
    for (let i = 0; i < 5; i++) E.at(i * 0.28, () => E.fx('dust', [190, gy(190)], { s: 0.6, dir: -1, back: true }));
    E.at(0.7, () => flip.fx('sweat', { anchor: 'head' }));
    E.wait(1.4);
    flip.tw({ gait: 0, lean: 0, red: 0 }, 0.3); flip.arms('down'); flip.face('ouch'); flip.voice('phew'); flip.osc('sy', 0.04, 3, 0.9); E.wait(1.0);
    // push 2: a running start
    flip.face('angry'); flip.walkTo(60, 0.6, { keepDir: true }); E.cam.to({ x: 250, y: gy(250) - 170, zoom: 1.4 }, 0.6); E.wait(0.7);
    flip.face('determined', 0.1); flip.runTo(190, 0.2, { skid: false });
    E.wait(0.5);
    E.sfx('boing'); E.sfx('bonk', { pitch: 0.8 }); B.squash(0.06, 0.3); flip.fx('impact', { anchor: 'head', s: 0.6 }); E.cam.shake(10, 0.3);
    flip.face('ouch', 0.05); flip.arcTo(20, GY, 120, 0.5, { spin: -360, squash: 0.3 });
    E.wait(0.5); flip.set({ spin: 0 }); flip.faint({ face: 'dizzy' }); flip.fx('stars', { anchor: 'head', dur: 1.4 }); E.sfx('tweet', { gain: 0.5, dt: 0.2 });
    E.wait(1.5);
    flip.getUp(); flip.face('angry'); E.wait(0.5);
    flip.look(1, 0.2); flip.face('sus'); E.wait(0.5);
    // around the back of it...
    flip.layer(-500); flip.walkTo(765, 1.5); E.cam.to({ x: 560, y: gy(560) - 200, zoom: 1.4 }, 1.0);
    E.wait(1.5); flip.layer(100); flip.turn('left'); flip.face('sus'); flip.look(-1, 0.6); E.wait(0.5);
    E.cam.cut({ x: 610, y: gy(610) - 50, zoom: 3.4 }); wedge.layer(200); E.sfx('ting'); wedge.squash(0.15, 0.3); E.fx('alert', [600, gy(600) - 60], { s: 0.6 }); E.wait(0.8); // the culprit: a tiny stone
    E.cam.cut({ x: 600, y: gy(600) - 170, zoom: 1.6 }); flip.face('grin'); flip.emote('idea', 0.9); E.wait(0.9);
    // pull it out
    flip.arms([30, 60]); flip.tw({ lean: 0.2 }, 0.2); E.wait(0.25);
    flip.tw({ lean: -0.25 }, 0.4, 'in'); flip.face('determined', 0.1, 'back', { te: 1 }); E.sfx('stretch', { gain: 0.5 }); wedge.jitter(3, 0.4);
    E.wait(0.4);
    flip.hold(wedge, 'R', { arm: 90 }); wedge.layer(3); E.sfx('pop'); flip.tw({ lean: 0 }, 0.3, 'back'); flip.face('joy');
    E.wait(0.5);
    flip.face('smug'); flip.toss(wedge, 1760, GY - 200, { h: 260, dur: 0.9, spin: 720 }); E.sfx('whistleUp', { gain: 0.4, dt: 0.12 });
    E.wait(0.4); flip.arms('down'); flip.turn('right'); E.at(0.1, () => { flip.tw({ armL: 50, armR: 50 }, 0.1); flip.osc('armL', 15, 7, 0.5); flip.osc('armR', 15, 7, 0.5, { ph: 3 }); E.sfx('pat', { pitch: 1.4, gain: 0.4 }); E.sfx('pat', { pitch: 1.5, gain: 0.4, dt: 0.2 }); });
    E.wait(0.7);
    // meanwhile, the stone lands in Tusk's lunch
    E.cam.cut({ x: 1620, y: gy(1620) - 330, zoom: 1.7 }); E.music(null); wedge.detach();
    wedge.set({ x: 1760, y: GY - 600, spin: 0 }); wedge.layer(500); wedge.keys('y', [[0.2, GY - 205, 'in']]); E.wait(0.2);
    E.sfx('pop', { pitch: 0.7 }); pile.squash(0.15, 0.3); wedge.hide();
    tusk.tw({ armR: 60 }, 0.15); E.wait(0.3);
    const fish3 = E.prop('snack', 0, 0); const stone = E.prop('rock', 0, 0, { size: 0.34 }); stone.attach(fish3, 'center', { dx: 20, dy: -18 }); stone.layer(6);
    tusk.hold(fish3, 'R', { arm: 75 }); fish3.layer(3); E.music('stroll', { vol: 0.6 }); tusk.face('happy'); E.wait(0.3);
    tusk.tw({ armR: 150 }, 0.3, 'back'); E.wait(0.3);
    tusk.eat(fish3); stone.detach(); stone.hide(); E.wait(0.3);
    E.music(null); E.sfx('clang'); E.sfx('ting', { dt: 0.05 }); tusk.face('ouch', 0.05, 'big', { mo: 0.4, te: 1 }); tusk.shake(10, 0.5, 30); E.cam.shake(8, 0.3);
    E.wait(0.8);
    const spit = E.prop('rock', 0, 0, { size: 0.26 }); const mp = tusk.anchor('mouth'); spit.set({ x: mp[0], y: mp[1] - SL * (mp[0] - 960) }); spit.layer(500);
    E.sfx('pfft'); spit.arcTo(2300, GY - 400, 140, 0.5, { land: false, spin: 540 }); tusk.squash(-0.1, 0.3);
    E.wait(0.5); cam2(tusk); tusk.face('deadpan', 0.1, 'back', { lx: 0, ly: 0, te: 0 }); E.wait(1.1);
    uncam(tusk); tusk.face('yum'); tusk.arms('down'); E.music('stroll', { vol: 0.6 }); E.wait(0.3);

    // back up the hill: the ball moves
    E.mark('loom'); E.cam.cut({ x: 600, y: gy(600) - 200, zoom: 1.5 }); E.music(null);
    flip.face('whistle'); flip.voice('hum', { dur: 1.3 }); flip.fx('notes', { anchor: 'head', dur: 1.4 }); flip.arms('hips');
    E.wait(0.6);
    E.sfx('creak'); B.tw({ x: 440 }, 1.2, 'in'); B.osc('rot', 2, 3, 1.2);
    E.wait(0.7); flip.face('oh', 0.1, 'back', { lx: -1 }); E.sfx('blink'); E.wait(0.5);
    E.sfx('creak', { pitch: 0.8 }); E.music('tense'); flip.look(-1, -0.4); flip.face('gulp', 0.1, 'back', { lx: -1, ly: -0.4 }); flip.voice('gulp'); E.wait(0.6);
    cam2(flip); E.music(null); E.wait(0.6);
    uncam(flip); flip.turn('left'); flip.take('scared', { sweat: true }); E.wait(0.2);
    B.tw({ x: 530 }, 0.18, 'in'); E.sfx('whoosh'); E.wait(0.18);
    // THWUMP: Flip is stuck in it
    E.mark('stuck'); E.cam.shake(22, 0.4); E.sfx('thud'); E.sfx('splat', { pitch: 0.7 }); E.fx('snow', [600, gy(600) - 150], { n: 14, s: 1.2 }); flip.voice('scream', { dur: 0.6 });
    flip.turn('right'); stick(B, flip, 55, 95); flip.face('scared'); flip.arms('up', 0.1); flip.osc('armL', 30, 4, 4); flip.osc('armR', 30, 4, 4, { ph: 2 });
    E.music('chase'); E.cam.follow(B, { zoom: 1.2, dy: -260 });
    B.tw({ x: 620 }, 0.8, 'lin'); B.spinBy(1, 0.8, 'lin'); E.sfx('roll', { dur: 6, gain: 0.7 }); E.sfx('rumble', { dur: 6, gain: 0.4 });
    E.wait(0.8);
    E.cutaway('streak', { color: '#49b8f2' }, () => { // round and round he goes
      const bb = E.prop('bigball', 960, 1380, { size: 6 }), ff = E.add('flip', 0, 0, { face: 'dizzy' }); stick(bb, ff, 10, 100); ff.arms('up', 0); ff.osc('armL', 30, 4, 1.4); ff.osc('armR', 30, 4, 1.4, { ph: 2 });
      bb.tw({ rx: 3000 }, 1.4, 'lin'); bb.osc('rot', 22, 1.4, 1.4); ff.voice('wah'); E.sfx('wobble', { gain: 0.5 }); E.cam.cut({ x: 960, y: 560, zoom: 1.35 }); E.wait(1.4);
    });
    B.set({ spin: 0 }); stick(B, flip, 55, 95);
    // the sign and the gull
    B.tw({ x: 650 }, 0.15, 'lin'); E.wait(0.15);
    E.sfx('crack'); E.sfx('thud', { pitch: 1.2 }); E.fx('snow', [800, gy(800) - 100], { n: 10 }); sign.layer(0);
    B.grow(2.7, 0.2, 'back'); E.wait(0.01); stick(B, sign, 95, 70); stick(B, flip, 55, 95);
    gull.face('shock'); gull.voice('squawk'); gull.fx('alert', { anchor: 'head' }); gull.tw({ gait: 1 }, 0.1); gull.layer(600);
    gull.arcTo(1170, GY - 92, 260, 1.0, { land: false }); E.at(1.0, () => { gull.tw({ gait: 0 }, 0.2); gull.squash(0.2, 0.3); E.sfx('pat', { pitch: 1.5 }); });
    B.tw({ x: 900, size: 2.9 }, 2.3, 'in');
    E.wait(0.4); E.cam.unfollow(); E.cam.to({ x: 920, y: gy(920) - 300, zoom: 0.95 }, 0.6);
    E.wait(0.6);
    E.cam.cut({ x: 1170, y: gy(1170) - 170, zoom: 2.1 }); gull.face('smile'); gull.voice('phew');
    E.wait(0.5); gull.face('smug'); gull.look(1, 0); E.wait(0.4);
    gull.face('oh', 0.1, 'back', { lx: -1 }); gull.turn('left'); E.sfx('blink'); E.wait(0.3);
    gull.take('shock', { voice: false }); gull.voice('squawk'); E.wait(0.3);
    stick(B, sign, 95, 70); stick(B, flip, 55, 95);
    E.cam.cut({ x: 1000, y: gy(1000) - 330, zoom: 1.0 });
    E.wait(0.05);
    E.sfx('thud'); E.sfx('crack'); E.cam.shake(18, 0.35); E.fx('snow', [1120, gy(1120) - 160], { n: 14 }); rock.hide();
    B.grow(3.4, 0.2, 'back'); E.wait(0.01); stick(B, gull, 20, 40); gull.turn('right'); gull.face('scared'); gull.tw({ gait: 1 }, 0.1); stick(B, sign, 95, 90); stick(B, flip, 55, 95);
    E.cam.follow(B, { zoom: 1.0, dy: -330 });
    B.tw({ x: 1040 }, 0.7, 'lin');
    // Tusk hears it coming
    E.wait(0.3);
    E.cam.unfollow(); E.cam.cut({ x: 1520, y: gy(1520) - 330, zoom: 1.6 }); E.mark('tusk-hears');
    tusk.face('happy'); pile.jitter(4, 1.4); plate.jitter(3, 1.4); E.sfx('chatter', { gain: 0.4, dur: 1.0 });
    E.wait(0.5); tusk.face('sus', 0.1); tusk.sfx('blink'); E.wait(0.4);
    tusk.turn('left'); tusk.face('oh', 0.1, 'back', { lx: 0.9, ly: -0.3 }); E.wait(0.3);
    tusk.take('shock', { sweat: true }); E.wait(0.4);
    tusk.arms('hug', 0.15); tusk.face('scared'); tusk.jitter(5, 0.5); // he hugs his lunch
    B.tw({ x: 1090 }, 0.35, 'in'); E.wait(0.35);
    // THWUMP: Tusk and his table
    E.cam.cut({ x: 1300, y: gy(1300) - 380, zoom: 0.85 }); E.mark('tusk-scooped');
    E.sfx('crash'); E.sfx('boom', { gain: 0.6 }); E.cam.shake(34, 0.5); E.fx('snow', [1300, gy(1300) - 200], { n: 20, s: 1.6 }); E.fx('poof', [1300, gy(1300) - 100], { s: 2 });
    B.grow(4.2, 0.25, 'back'); E.wait(0.01);
    stick(B, tusk, -35, 230); tusk.turn('right'); tusk.face('scared'); tusk.arms('up', 0.1); tusk.voice('yell', { dur: 0.6 }); bib.hide();
    stick(B, gull, 25, 40); stick(B, sign, 100, 110); stick(B, flip, 60, 95);
    tusk.osc('armL', 25, 3, 6); tusk.osc('armR', 25, 3, 6, { ph: 2 });
    B.tw({ x: 1420 }, 0.4, 'lin'); E.wait(0.4);
    stick(B, table, -100, -110, { rot: 180 }); table.layer(-2); plate.hide(); pile.hide(); E.sfx('crash', { pitch: 1.3 });
    const flying = [[2400, GY - 900, '#48b4e6'], [1500, GY - 700, '#5fc9d8'], [2100, GY - 300, '#3f9ad8'], [1900, GY - 1100, '#62b0f0']].map(([x, y, col], i) => { const f = E.prop('snack', 1760, GY - 200, { col }); f.layer(700); f.arcTo(x, y, 200 + i * 60, 0.9, { land: false, spin: 540 + i * 180 }); return f; });
    const hero = E.prop('snack', 1760, GY - 200, { col: '#ffc21f' }); hero.layer(700); hero.keys('y', [[1.0, GY - 2200, 'out']]); hero.tw({ x: 1700 }, 1.0); hero.spinBy(3, 1.0, 'lin');
    E.sfx('whistleUp'); E.at(1.1, () => flying.forEach((f) => f.hide()));
    B.tw({ x: 2700 }, 1.3, 'in'); E.cam.to({ x: 1700, y: gy(1700) - 450, zoom: 0.8 }, 1.0);
    E.wait(0.6); E.fx('twinkle', [1700, gy(1700) - 1100], { s: 0.9 }); E.sfx('ting');
    E.wait(0.7); umb.osc('rot', 8, 2, 1.2); E.wait(0.4);

    // =============== DOWN THE MOUNTAIN ===============
    E.mark('run'); E.scene('slope', { tr: 'whip' });
    const ball = (x, y, size, withTree) => { // the giant ball with everybody in it, for the next scenes
      const b = E.prop('bigball', x, y, { size });
      const f = E.add('flip', 0, 0, { face: 'scared' }), tk = E.add('tusk', 0, 0, { face: 'scared' }), g = E.add('gull', 0, 0, { face: 'scared' }), s = E.prop('sign', 0, 0, { icon: 'fish' }), tb = E.prop('table', 0, 0, { cloth: '#ff6b6b' });
      stick(b, tk, -40, 230); stick(b, g, 2, 40, { layer: -2 }); stick(b, s, 100, 90); stick(b, f, 45, 95); stick(b, tb, -100, -110, { rot: 180 }); tb.layer(-2);
      f.arms('up', 0); tk.arms('up', 0); g.set({ gait: 1 });
      const tr = withTree ? E.prop('pine', 0, 0) : null; if (tr) stick(b, tr, 28, 110);
      return { b, f, tk, g, s, tb, tr };
    };
    const R1 = ball(860, GY, 4.6), b2 = R1.b;
    const CX = 860, CY = gy(860) - 320;
    E.cam.cut({ x: CX + 120, y: CY, zoom: 0.85 }); E.scroll(1900, 0.01); b2.tw({ rx: 1900 * 30 }, 30, 'lin'); E.music('chase');
    E.sfx('roll', { dur: 24, gain: 0.7 }); E.sfx('rumble', { dur: 24, gain: 0.5 }); E.cam.shake(8, 24);
    for (let i = 0; i < 92; i++) E.at(i * 0.25, () => E.fx('dust', [CX - 200, gy(CX - 200)], { s: 2, dir: -1, back: true }));
    b2.bounce(10, 3, 24);
    R1.f.osc('armL', 30, 4, 24); R1.f.osc('armR', 30, 4, 24, { ph: 2 }); R1.tk.osc('armL', 25, 3, 24); R1.tk.osc('armR', 25, 3, 24, { ph: 2 });
    R1.f.voice('scream', { dur: 0.8 }); R1.tk.voice('yell', { dur: 0.7, dt: 0.2 }); R1.g.voice('squawk', { dt: 0.4 });
    // a pine rushes past
    const pine = E.prop('sign', 2600, GY, { icon: 'arrow', size: 1.2 }); pine.tw({ x: -900 }, 1.8, 'lin'); E.at(1.0, () => E.sfx('whoosh'));
    E.wait(1.8);
    // bumpity bump bump
    E.cam.to({ x: CX + 200, y: CY - 60, zoom: 0.8 }, 0.3);
    for (let i = 0; i < 3; i++) { const x0 = 2300 + 520 * i, m = E.prop('mound', x0, GY + 30, { size: 0.55 }); m.tw({ x: -900 }, (x0 + 900) / 1900, 'lin'); const hit = (x0 - CX - 200) / 1900;
      E.at(hit, () => { b2.keys('y', [[0.16, GY - 90, 'out'], [0.34, GY, 'in']]); E.sfx('boing', { pitch: 0.7 + i * 0.15, gain: 0.7 }); E.at(0.34, () => { E.sfx('thud', { gain: 0.6 }); b2.squash(0.06, 0.3); for (const w of [R1.f, R1.tk, R1.g]) w.squash(0.2, 0.3); R1.f.voice('oof', { pitch: 1 + i * 0.1 }); R1.tk.voice('oof', { dt: 0.05 }); }); }); }
    E.wait(2.3);
    // dizzy close-ups
    E.backdrop('streak', { color: '#49b8f2', only: [b2] }); E.cam.punch(R1.f, 2.6); R1.f.face('dizzy', 0.1); E.sfx('wobble', { gain: 0.5 }); R1.f.voice('wah');
    E.wait(1.3);
    E.backdrop('streak', { color: '#ff9d4a', only: [b2] }); E.cam.punch(R1.tk, 2.2); R1.tk.face('dizzy', 0.1); R1.tk.voice('grumble', { dur: 0.9 });
    E.wait(1.2);
    E.backdrop('streak', { color: '#ff8fc7', only: [b2] }); E.cam.punch(R1.g, 2.2, { dy: 40 }); R1.g.face('dizzy', 0.1); R1.g.voice('squawk');
    E.wait(1.0);
    E.backdrop(null); E.cam.cut({ x: CX + 120, y: CY, zoom: 0.85 });
    // round and round
    b2.spinBy(1, 0.9, 'io'); E.sfx('swish'); R1.f.voice('scream', { dur: 0.8 }); R1.tk.voice('yell', { dur: 0.7 }); R1.g.voice('squawk', { dt: 0.3 });
    E.wait(1.0);
    R1.f.face('dizzy'); R1.tk.face('dizzy'); R1.g.face('dizzy');
    E.wait(0.4);
    // the gull tries to pull himself out
    E.cam.to({ x: CX + 60, y: CY - 330, zoom: 1.6 }, 0.3); R1.g.face('determined', 0.15); R1.g.tw({ gait: 1 }, 0.1); E.wait(0.3);
    R1.g.tw({ sy: 1.7, sx: 0.72 }, 0.7, 'out'); E.sfx('stretch'); R1.g.voice('squawk', { dur: 0.5 }); E.wait(0.5); R1.g.face('happy', 0.1); E.wait(0.3);
    R1.g.tw({ sy: 1, sx: 1 }, 0.35, 'elastic'); E.sfx('boing'); R1.g.face('dizzy', 0.05); R1.g.fx('stars', { anchor: 'head', dur: 1, r: 50 }); E.wait(0.8);
    // a pine tree dead ahead
    E.cam.to({ x: CX + 350, y: CY - 120, zoom: 0.72 }, 0.3);
    const tree = E.prop('pine', 2900, GY + 10); tree.tw({ x: CX + 250 }, 1.0, 'lin');
    E.wait(0.4); for (const w of [R1.f, R1.tk, R1.g]) { w.face('oh', 0.1); w.look(1, 0.1); } E.music(null);
    E.wait(0.3); for (const w of [R1.f, R1.tk, R1.g]) w.take('scared', { voice: false }); R1.f.voice('eek'); R1.tk.voice('gasp');
    E.wait(0.3);
    E.sfx('crack'); E.sfx('crash', { pitch: 1.2 }); E.cam.shake(28, 0.45); E.fx('debris', [CX + 230, gy(CX + 230) - 380], { n: 16, s: 1.4, col: ['#2f9a7a', '#2f7f7a', '#8a5228', '#ffffff'] }); E.fx('snow', [CX + 230, gy(CX + 230) - 300], { n: 14, s: 1.3 });
    stick(b2, tree, 28, 110); for (const w of [R1.f, R1.tk, R1.g]) w.face('ko', 0.05);
    E.wait(0.7); E.music('chase'); for (const w of [R1.f, R1.tk, R1.g]) w.face('dizzy', 0.2); E.sfx('tweet', { gain: 0.5 }); E.wait(0.6);
    // Tusk works out whose fault this is
    E.cam.to({ x: CX + 40, y: CY - 200, zoom: 1.35 }, 0.4);
    E.wait(0.4); R1.tk.face('angry', 0.2); R1.tk.look(R1.f); R1.tk.sfx('blink'); E.wait(0.6);
    R1.tk.rage(1.0); R1.tk.osc('armL', 0, 1, 0.1); E.wait(1.0);
    R1.f.face('grin', 0.15); R1.f.look(R1.tk); R1.f.fx('sweat', { anchor: 'head' }); E.wait(0.4); R1.f.arms([12, 150]); R1.f.osc('armR', 22, 5, 0.8); E.wait(0.8);
    R1.tk.calm(0.3); R1.f.arms('up');
    // the bump
    E.cam.to({ x: CX + 300, y: CY - 50, zoom: 0.8 }, 0.4); E.music(null);
    const bump = E.prop('mound', 2700, GY + 30, { size: 1.8 }); bump.tw({ x: CX + 300 }, 0.75, 'lin');
    R1.f.face('oh'); R1.f.look(1, 0.5); R1.tk.face('oh'); R1.tk.look(1, 0.5); R1.g.face('oh'); R1.g.look(1, 0.5);
    E.wait(0.75);
    E.sfx('boing', { pitch: 0.6 }); E.sfx('whistleUp'); b2.tw({ y: GY - 1700, x: CX + 500 }, 0.6, 'in'); b2.spinBy(0.5, 0.6, 'in'); E.scroll(0, 0.4); bump.tw({ x: CX - 500 }, 0.6, 'lin');
    R1.f.voice('scream', { dur: 0.6 }); R1.tk.voice('yell', { dur: 0.6 });
    E.wait(0.55);

    // =============== HANG TIME ===============
    E.mark('hang'); E.scene('sky', { tr: 'cut' });
    const R2 = ball(960, 1700, 4.6, true), b3 = R2.b;
    E.cam.cut({ x: 960, y: 400, zoom: 0.9 }); E.scroll(500, 0.01);
    b3.set({ spin: 180 }); b3.tw({ y: 820 }, 1.0, 'out'); b3.tw({ spin: 360 }, 1.0, 'out'); E.sfx('wind', { dur: 3 });
    for (const w of [R2.f, R2.tk, R2.g]) w.face('scared', 0);
    R2.g.set({ gait: 1 });
    E.wait(1.0);
    E.scroll(0, 0.4); b3.set({ spin: 0 }); b3.osc('y', 6, 0.5, 6); R2.g.tw({ gait: 0.2 }, 0.3);
    for (const w of [R2.f, R2.tk]) w.arms('down', 0.4);
    R2.f.face('neutral', 0.2); R2.tk.face('neutral', 0.2); R2.g.face('neutral', 0.2);
    E.wait(0.5); E.cam.to({ x: 980, y: 270, zoom: 1.35 }, 0.3); E.wait(0.2);
    R2.f.look(R2.tk); R2.tk.look(R2.f); R2.g.look(-1, 0.3); E.sfx('blink'); E.wait(0.8); // a look
    R2.g.look(1, 0.3); E.sfx('blink', { pitch: 1.3 }); E.wait(0.6);
    E.cam.to({ x: 960, y: 520, zoom: 0.75 }, 0.6);
    R2.f.look(0.2, 1); R2.tk.look(0.2, 1); R2.g.look(0.2, 1); E.wait(1.0); // down...
    // the gull tries to fly everybody to safety
    E.cam.on(R2.g, 2.1, 0, { dy: 60 }); R2.g.face('determined', 0.1); R2.g.tw({ gait: 1 }, 0.1); R2.g.osc('rot', 5, 7, 1.6); for (let i = 0; i < 8; i++) E.sfx('swish', { dt: i * 0.18, gain: 0.35, pitch: 1.3 });
    b3.tw({ y: 790 }, 1.3, 'out'); E.sfx('slideUp', { gain: 0.4 }); E.wait(0.4); R2.f.look(R2.g); R2.tk.look(R2.g); R2.f.face('happy', 0.15); R2.tk.face('happy', 0.15); E.wait(0.9);
    R2.g.tw({ red: 0.8 }, 0.4); R2.g.face('ouch', 0.1); R2.g.shake(4, 0.5, 20); E.wait(0.5);
    R2.g.tw({ gait: 0, red: 0 }, 0.2); R2.g.face('ko', 0.1, 'back', { tg: 1 }); E.sfx('pfft'); b3.tw({ y: 820 }, 0.3, 'in'); E.sfx('slideDown', { gain: 0.4 }); R2.f.face('neutral', 0.2); R2.tk.face('neutral', 0.2); E.wait(0.8);
    E.cam.cut({ x: 960, y: 300, zoom: 1.25 });
    cam2(R2.f); cam2(R2.tk); cam2(R2.g); E.wait(1.0); // ...at us
    R2.f.arms([12, 150]); R2.f.osc('armR', 22, 5, 0.9); R2.f.face('grin', 0.15); E.wait(0.5); R2.tk.voice('gulp'); R2.tk.face('gulp', 0.1, 'back', { lx: 0 }); E.wait(0.7);
    uncam(R2.f, 0); uncam(R2.tk, 0); uncam(R2.g, 0);
    R2.f.face('scared', 0.05); R2.tk.face('scared', 0.05); R2.g.face('scared', 0.05); R2.f.arms('up', 0.08); R2.tk.arms('up', 0.08); R2.g.tw({ gait: 1 }, 0.1);
    b3.keys('y', [[0.7, 2400, 'in']]); E.sfx('fall'); R2.f.voice('scream', { dur: 0.8 }); R2.tk.voice('yell', { dur: 0.8 });
    E.wait(0.8);

    // =============== CRASH LANDING ===============
    E.mark('crash'); E.scene('igloo', { tr: 'cut' }); E.music(null);
    const SX = 780;
    E.cam.cut({ x: 900, y: 520, zoom: 0.9 });
    const shadow = E.custom((c, t) => { const k = T.clamp((t - shadow.t0) / 1.0); c.fillStyle = `rgba(30,50,110,${(0.1 + 0.25 * k).toFixed(3)})`; c.beginPath(); c.ellipse(SX, GY + 4, 60 + 300 * k * k, (60 + 300 * k * k) * 0.18, 0, 0, TAU); c.fill(); }, { z: -100, dur: 1.15 });
    E.sfx('fall', { gain: 0.8 }); E.wait(1.0);
    const R3 = ball(SX, -1400, 4.6, true); R3.b.keys('y', [[0.15, GY, 'in']]); E.wait(0.15);
    for (const k of ['b', 'f', 'tk', 'g', 's', 'tb', 'tr']) R3[k].hide();
    E.fx('flash', null, { a: 1 }); E.sfx('crash'); E.sfx('boom'); E.cam.shake(44, 0.8); E.fx('poof', [SX, GY - 250], { s: 6 }); E.fx('snow', [SX, GY - 300], { n: 30, s: 2.2 }); E.fx('debris', [SX, GY - 200], { n: 14, s: 2 });
    const white = E.overlay((c, t, tau) => { c.globalAlpha = T.clamp(1 - (tau - 0.4) / 1.0); c.fillStyle = '#f4fbff'; c.fillRect(0, 0, 1920, 1080); }, { dur: 1.4 });
    // the reveal: a perfect snowman
    const tk3 = E.add('tusk', SX, GY, { face: 'dizzy' }), coat = E.prop('snowcoat', 0, 0), f3 = E.add('flip', 0, 0, { face: 'dizzy' }), mid = E.prop('snowmid', 0, 0), g3 = E.add('gull', 0, 0, { face: 'dizzy' });
    coat.attach(tk3, 'feet'); coat.layer(5); f3.attach(tk3, 'top', { dy: 28 }); f3.layer(8); mid.attach(f3, 'feet'); mid.layer(12); g3.attach(f3, 'top', { dx: -40, dy: 12 }); g3.layer(9);
    const sg3 = E.prop('sign', SX + 330, GY + 20, { icon: 'fish' }); sg3.set({ rot: 14 }); const pn3 = E.prop('pine', SX - 700, GY + 4, { size: 0.9 }); pn3.set({ rot: -8 });
    const tb3 = E.prop('table', SX + 610, GY + 10, { cloth: '#ff6b6b' }); tb3.set({ rot: 180, y: GY - 170 });
    E.fx('snowfall', null, { dur: 6, n: 40 });
    E.music(null); E.wait(1.5);
    E.mark('snowman'); E.sfx('tada', { gain: 0.6 }); E.music('stroll', { vol: 0.8 });
    E.fx('stars', tk3, { anchor: 'head', dur: 1.6 }); E.fx('stars', f3, { anchor: 'head', dur: 1.6, r: 60 }); tk3.osc('rot', 3, 1.2, 1.6); E.sfx('tweet', { gain: 0.5 });
    E.wait(1.6);
    tk3.face('neutral', 0.2); f3.face('neutral', 0.2); g3.face('neutral', 0.2); E.sfx('blink'); E.wait(0.5);
    f3.look(0, 1); f3.face('oh'); E.wait(0.5); tk3.look(0, -1); tk3.face('sus'); E.wait(0.5); g3.look(0, 1); E.wait(0.4);
    E.cam.to({ x: SX, y: 380, zoom: 1.25 }, 0.4);
    tk3.face('angry', 0.2, 'back', { ly: -1 }); tk3.voice('grumble', { dur: 0.8 }); E.wait(0.9);
    f3.face('grin', 0.15, 'back', { ly: 1 }); f3.fx('sweat', { anchor: 'head' }); E.wait(0.8);
    // they try to wriggle free: no chance
    E.cam.to({ x: SX, y: 420, zoom: 1.1 }, 0.3); f3.face('determined'); tk3.face('determined'); f3.jitter(6, 0.9, 24); tk3.jitter(5, 0.9, 18); E.sfx('stretch', { gain: 0.5 }); tk3.voice('grumble', { dur: 0.7 }); f3.voice('hmm');
    E.wait(1.0); f3.face('sad'); tk3.face('deadpan'); E.sfx('pfft', { gain: 0.5 }); E.wait(0.6);
    // the last fish comes home
    E.sfx('fall', { gain: 0.6 }); f3.look(0, -1); tk3.look(0, -1); g3.look(0, -1); f3.face('oh'); tk3.face('oh'); g3.face('oh');
    E.cam.to({ x: SX, y: 260, zoom: 1.25 }, 0.6);
    const fishEnd = E.prop('snack', SX - 30, -900, { col: '#ffc21f' }); fishEnd.layer(900); fishEnd.set({ spin: 0 }); fishEnd.spinBy(3, 1.1, 'lin');
    const bk = g3.anchor('mouth', E.t + 1.1);
    fishEnd.keys('y', [[1.1, bk[1] + 30, 'in']]); fishEnd.tw({ x: bk[0] + 50 }, 1.1, 'lin');
    E.wait(1.1);
    fishEnd.set({ spin: 0 }); fishEnd.attach(g3, 'mouth', { dx: 50, dy: 30 }); fishEnd.layer(11); E.sfx('pop'); E.sfx('ding', { gain: 0.6 }); g3.squash(0.2, 0.3); g3.face('happy');
    E.cam.to({ x: SX, y: 200, zoom: 1.9 }, 0.3);
    E.wait(0.6); g3.look(-1, 0.4); g3.face('smug'); E.wait(0.4); g3.look(1, 0.4); E.wait(0.4);
    E.cam.to({ x: SX, y: 300, zoom: 1.3 }, 0.3);
    f3.face('plead', 0.15, 'back', { ly: -1 }); tk3.face('plead', 0.15, 'back', { ly: -1 }); E.wait(0.7);
    g3.eat(fishEnd); E.sfx('chomp', { dt: 0.2 }); E.wait(0.7); g3.face('yum'); g3.voice('laugh', { dur: 0.6 }); E.wait(0.8);
    f3.face('sad'); tk3.face('sad'); E.music('sad', { vol: 0.7 }); E.wait(0.4);
    tummy(f3); E.wait(0.7); tummy(tk3, 1.6); tk3.shake(6, 0.6); E.wait(0.9);
    cam2(f3); cam2(tk3); E.music(null); E.wait(1.1);
    uncam(f3); uncam(tk3);
    // button: the first little snowball finally arrives
    E.mark('button'); E.cam.to({ x: SX - 150, y: 520, zoom: 0.95 }, 0.5);
    const tiny = E.prop('bigball', -200, GY, { size: 0.45 }); tiny.tw({ x: SX - 265 }, 2.0, 'out'); E.sfx('roll', { dur: 1.8, gain: 0.4 });
    for (let i = 0; i < 5; i++) E.sfx('pizz', { midi: 72 - i * 2, dt: i * 0.32, gain: 0.6 });
    E.wait(1.0); f3.look(-1, 1); tk3.look(-1, 0.6); g3.look(-1, 1); f3.face('oh'); tk3.face('oh'); E.wait(1.0);
    E.sfx('click'); E.wait(0.6); // tok
    tk3.osc('rot', 4, 2.5, 1.2); E.sfx('wobble'); E.sfx('creak', { dt: 0.3 }); f3.face('scared'); tk3.face('scared'); g3.face('scared'); E.wait(1.2);
    tk3.tw({ rot: -88 }, 0.55, 'in'); E.sfx('whoosh', { dt: 0.2 }); f3.voice('wah'); E.wait(0.55);
    E.sfx('crash'); E.cam.shake(30, 0.5); E.fx('poof', [SX - 400, GY - 120], { s: 3 }); E.fx('snow', [SX - 400, GY - 150], { n: 20, s: 1.6 }); coat.hide(); mid.hide(); E.fx('poof', [SX - 100, GY - 100], { s: 2.5 });
    tk3.face('ko'); f3.face('dizzy'); g3.face('dizzy'); E.music(null);
    E.wait(0.9);
    // everybody up: Tusk is NOT happy
    f3.detach(); g3.detach(); g3.set({ rot: 0 }); g3.layer(0); g3.tw({ gait: 1 }, 0.1); g3.moveTo(SX - 500, GY - 600, 0.7, 'out'); g3.face('happy'); E.sfx('swish');
    f3.layer(0); f3.tw({ rot: 0, y: GY }, 0.35, 'back'); E.sfx('pop'); f3.turn('right'); f3.face('dizzy'); E.wait(0.5);
    tk3.getUp(); tk3.face('dizzy'); E.cam.to({ x: SX - 120, y: 500, zoom: 1.0 }, 0.4); E.wait(0.6);
    f3.shakeHead(3); E.wait(0.7); f3.face('smile'); f3.look(1, 0); E.wait(0.3);
    tk3.turn('left'); tk3.face('angry'); tk3.look(f3); E.wait(0.3); tk3.rage(1.2); E.music('tense'); E.cam.to({ x: SX - 220, y: 480, zoom: 1.15 }, 0.5);
    f3.face('grin', 0.1); f3.fx('sweat', { anchor: 'head' }); E.wait(0.7); f3.wave(0.6); E.wait(0.6);
    E.music('chase'); f3.face('scared'); f3.layer(50); f3.runTo(-1400, 0.8, { skid: false }); E.wait(0.3); tk3.runTo(-1400, 1.0, { skid: false }); tk3.voice('yell', { dur: 0.6 }); E.cam.to({ x: SX - 300, y: 500, zoom: 0.95 }, 0.6);
    // the gull wins
    g3.moveTo(SX - 690, GY - 395, 1.0, 'io'); E.wait(1.0); g3.tw({ gait: 0 }, 0.2); g3.squash(0.2, 0.3); E.sfx('pat', { pitch: 1.5 }); E.music(null);
    E.cam.to({ x: SX - 640, y: GY - 420, zoom: 1.6 }, 0.5); E.wait(0.5);
    g3.turn('right'); g3.face('smug'); E.wait(0.5); g3.voice('hic'); g3.squash(-0.2, 0.3); g3.fx('notes', { anchor: 'head', n: 2, dur: 0.8 }); E.wait(0.6);
    cam2(g3); E.sfx('ding', { gain: 0.5 }); E.wait(0.8);
    E.end(g3, { r: 170 });
  },
};
