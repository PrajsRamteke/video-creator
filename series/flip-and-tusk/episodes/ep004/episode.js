// Flip & Tusk, episode 4: Sleepwalker
module.exports = {
  title: 'Sleepwalker',
  description: 'Tusk the walrus is sleepwalking through the night, hugging a big fish like a teddy bear. Flip the penguin wants that fish, but there is one rule: whatever happens, Tusk must NOT wake up! Fishing holes, a giant gap in the ice and a ticking alarm clock: Flip takes every bump so Tusk can sleep on.',
  tags: 'flip and tusk, funny cartoon, cartoon for kids, no dialogue cartoon, penguin cartoon, walrus, sleepwalker, sleepwalking cartoon, bedtime cartoon, slapstick, funny animation, kids cartoon, silent cartoon, tiny wiggle tv',
  thumb: { t: 27.0, text: 'SHHH!|DON\'T|WAKE HIM!', pos: 'right' },
  build(E, T) {
    const GY = T.GY, K = T.K;
    const HUG = [-45, -45], FISHAT = { dx: 40, dy: 70 };
    const LE = 760, RE = 1520; // the two ledges of the ice gap

    // =============== episode-only place: two ice ledges with a deep gap between ===============
    const CL = E.places.cliff;
    E.defPlace('gap', { sky: CL.sky, layers: [CL.layers[0], CL.layers[1], { d: 1, draw(c, o) {
      const P = T.pal(o);
      // the deep chasm
      const g = c.createLinearGradient(0, 840, 0, 1440); g.addColorStop(0, '#30468f'); g.addColorStop(1, '#0b1238'); c.fillStyle = g; c.fillRect(LE - 80, 840, RE - LE + 160, 700);
      c.beginPath(); c.moveTo(LE - 80, 852); for (let x = LE - 80; x <= RE + 80; x += 40) c.lineTo(x, 848 + 7 * Math.sin(x * 0.05)); c.lineTo(RE + 80, 884); c.lineTo(LE - 80, 884); c.closePath(); c.fillStyle = P.iceSh; c.fill();
      for (let i = 0; i < 9; i++) { const x = LE + 30 + i * 85; K.line(c, [[x, 910 + (i % 3) * 30], [x + 24, 1160 + (i % 4) * 40]], K.alpha('#9fb6ee', 0.22), 7); }
      c.fillStyle = '#2a58b0'; c.fillRect(LE - 80, 1380, RE - LE + 160, 200);
      for (let i = 0; i < 7; i++) { const x = LE - 20 + i * 120; K.line(c, [[x, 1394 + (i % 2) * 12], [x + 60, 1394 + (i % 2) * 12]], K.alpha('#ffffff', 0.45), 5); }
      const ledge = (x0, x1, fx, s) => { // s = 1: the drop is on the right of this ledge
        c.beginPath(); c.moveTo(x0, 1500); for (let x = x0; s > 0 ? x <= x1 : x >= x1; x += 30 * s) c.lineTo(x, 772 + 12 * Math.sin(x * 0.006) + 7 * Math.sin(x * 0.013 + 1));
        c.lineTo(fx, 800); c.lineTo(fx + 14 * s, GY + 6); c.lineTo(fx - 16 * s, 1500); c.closePath(); c.fillStyle = K.vgrad(c, 760, 1440, [P.ice, P.iceSh]); c.fill();
        c.beginPath(); c.moveTo(fx + 14 * s, GY + 6); c.lineTo(fx - 14 * s, 1010); c.lineTo(fx + 4 * s, 1500); c.lineTo(fx - 86 * s, 1500); c.lineTo(fx - 56 * s, GY + 40); c.closePath(); c.fillStyle = K.shade(P.berg[2], 0.92); c.fill();
        for (let i = 0; i < 6; i++) { const y = 900 + i * 90; c.beginPath(); c.moveTo(fx - 66 * s, y); c.lineTo(fx, y - 20); K.paint(c, null, K.alpha('#ffffff', 0.35), 4); }
      };
      ledge(-700, LE - 26, LE, 1); ledge(2620, RE + 26, RE, -1);
      for (const [x, w] of [[-300, 300], [420, 200], [1900, 260], [2300, 240]]) T.drift(c, x, 790, w, 30, P);
    } }] });

    // =============== helpers ===============
    const zz = (who, d) => who.fx('zzz', { anchor: 'head', dur: d });
    const snores = (who, d, every = 2.4, gain = 0.4) => { for (let k = 0; k * every < d - 0.3; k++) E.at(k * every, () => who.voice('snore', { gain })); };
    const sleepTo = (who, x, speed = 110) => who.walkTo(x, Math.abs(x - who.v('x')) / speed, { ease: 'lin' });
    const ticks = (d, every = 0.5, gain = 0.45) => { for (let k = 0; k * every < d; k++) E.sfx('tick', { dt: k * every, gain, pitch: k % 2 ? 0.8 : 1 }); };
    const hum = (who, d) => { who.voice('hum', { dur: d }); who.fx('notes', { anchor: 'head', dur: d }); };
    const dress = (tk, clock = true) => { // the fish teddy (and the alarm clock on his hat)
      const f = E.add('fish', 0, 0, { face: 'asleep' }); f.attach(tk, 'center', FISHAT); f.layer(3); f.set({ spin: -70 });
      let ck = null; if (clock) { ck = E.prop('clock', 0, 0, { size: 0.55 }); ck.attach(tk, 'head', { dx: 40, dy: -40 }); ck.layer(-2); }
      tk.arms(HUG, 0); return [f, ck];
    };
    const pose = (face, o = {}) => ({ t: 0, seed: 1, F: K.faceOf(face), blink: 0, armL: 12, armR: 12, walk: 0, gait: 0, turn: 0.4, vx: 0, vy: 0, red: 0, frost: 0, soot: 0, ...o });
    const doom = (c, tau) => { // thought bubble: a furious, wide-awake Tusk stomping Flip flat
      c.fillStyle = '#ffb0a0'; c.fillRect(-240, -170, 480, 340); K.glow(c, 0, -20, 220, '#ff5a3c', 0.5);
      c.fillStyle = '#e8f4ff'; c.fillRect(-240, 96, 480, 80); K.line(c, [[-240, 96], [240, 96]], '#8fb9dc', 5);
      const ph = (tau * 2.2) % 1, up = Math.sin(ph * Math.PI) * 60, hit = ph < 0.12;
      c.save(); c.translate(0, 98); c.scale(0.7, 0.1); T.RIG.flip(pose('ko')).draw(c); c.restore();
      c.save(); c.translate(hit ? Math.sin(tau * 90) * 4 : 0, 96 - up + (hit ? 4 : 0)); c.scale(0.4, 0.4 * (hit ? 0.88 : 1)); T.RIG.tusk(pose('rage', { armL: 160, armR: 160, red: 0.8, t: tau })).draw(c); c.restore();
      if (hit) K.star(c, 0, 92, 70, '#fff', '#ffcf2e', 6, 9, 0.5, tau);
      for (let i = 0; i < 3; i++) { const a = tau * 3 + i * 2.1; K.ell(c, 130 + Math.cos(a) * 20, -70 - i * 30 - (tau * 60 % 40), 12 + i * 4, 10 + i * 3, 'rgba(255,255,255,.8)'); }
    };

    // =============== COLD OPEN: something walks out of the igloo ===============
    E.scene('igloo', { time: 'night', iglooX: 520 });
    const tusk = E.add('tusk', 370, undefined, { face: 'asleep' }); const [fish0, clock0] = dress(tusk); fish0.hide(); clock0.hide();
    tusk.set({ alpha: 0, sx: 0.4 }); // still squeezed in the doorway
    const flip = E.add('flip', 1350, undefined, { dir: -1 }); flip.layer(-20);
    E.cam.cut({ x: 980, y: 600, zoom: 1.35 }); E.music('sneak');
    flip.face('scheme', 0); flip.sneakTo(760, 1.5); E.cam.to({ x: 800, y: 600, zoom: 1.45 }, 1.5);
    E.wait(1.5);
    flip.snicker(0.7); E.wait(0.7);
    E.music(null); tusk.voice('snore', { gain: 0.9 }); flip.face('oh', 0.08); flip.look(-1, -0.1); E.wait(0.45); // a snore... from inside
    E.mark('squeeze');
    tusk.tw({ alpha: 1 }, 0.1); tusk.tw({ sx: 1 }, 0.55, 'elastic'); E.at(0.12, () => { fish0.show(); clock0.show(); }); tusk.sfx('stretch'); E.sfx('pop', { dt: 0.12 }); E.music('lullaby');
    E.cam.to({ x: 620, y: 560, zoom: 1.1 }, 0.4, 'out'); zz(tusk, 12);
    sleepTo(tusk, 2600, 160);
    E.wait(0.3);
    flip.take('shock', { sweat: true }); E.wait(0.5);
    flip.face('scared'); flip.jitter(5, 0.9);
    E.wait(0.26);
    flip.flatten(); flip.sfx('squeak', { pitch: 1.5 }); E.sfx('thud', { gain: 0.6 }); E.cam.shake(10, 0.3); E.mark('flat');
    E.wait(0.5);
    E.cam.on(tusk, 1.9); E.cam.follow(tusk, { zoom: 1.9, dy: -330, lag: 0.05, blend: 0.01 }); tusk.face('asleep', 0.3, 'io', { sm: 0.8, bl: 0.5 }); tusk.voice('snore', { gain: 0.6 }); // not a clue
    E.wait(2.1);
    E.cam.unfollow(); E.cam.cut({ x: 860, y: 640, zoom: 1.55 });
    E.wait(0.4);
    flip.unflatten(); E.wait(0.5); flip.face('dizzy'); flip.osc('rot', 7, 1.6, 0.8); E.sfx('wobble', { gain: 0.4 }); E.wait(0.85);
    flip.shakeHead(2); flip.face('neutral'); E.wait(0.5);
    flip.turn('right'); flip.look(1, -0.3); flip.face('oh'); E.wait(0.45); // the fish goes by...
    flip.face('star', 0.1, 'big'); flip.sfx('sparkle'); flip.fx('sparkle', { anchor: 'face', n: 6, r: 130 }); E.wait(0.8);
    E.backdrop('speed', { color: '#ffb52e', only: [flip] }); E.cam.punch(flip, 2.6); flip.snicker(1.0); E.sfx('sting', { gain: 0.5 }); E.wait(1.1); E.backdrop(null);
    E.title();

    // =============== ACT 1: the teddy fish ===============
    E.mark('act1'); E.scene('floe', { time: 'night' });
    const HX = 1700; E.prop('hole', HX, 868);
    const tk = E.add('tusk', 60, undefined, { face: 'asleep' }); const [fish] = dress(tk);
    const fl = E.add('flip', -340);
    E.music('lullaby'); E.cam.cut({ x: 420, y: 560, zoom: 1.15 }); E.cam.to({ x: 600, y: 560, zoom: 1.1 }, 2.5, 'lin');
    sleepTo(tk, 700, 120); zz(tk, 5.6); snores(tk, 5.4);
    E.wait(0.2);
    fl.face('determined'); fl.sneakTo(250, 5.0);
    E.wait(2.4);
    E.cam.on(fl, 2.1, 0, { dy: -30 }); fl.face('yum'); fl.fx('sparkle', { anchor: 'face', n: 4, r: 100 }); // mmm, fish
    E.wait(1.4);
    E.cam.cut({ x: 700, y: 560, zoom: 1.05 }); fl.face('scheme');
    E.wait(1.4); // Tusk stops, Flip sneaks round to the front
    tk.osc('rot', 2.2, 0.45, 60);
    fl.layer(-500); fl.sneakTo(1060, 2.0); E.wait(2.0); fl.layer(0); fl.turn('left');
    E.cam.to({ x: 900, y: 560, zoom: 1.5 }, 0.5); fl.face('yum'); fl.look(-1, 0.1);
    E.wait(0.6);
    fl.arms('reach'); fl.sneakTo(1000, 0.5, { sfx: false }); E.sfx('pizz', { midi: 72, gain: 0.5 }); E.wait(0.7);
    // pull number one
    E.mark('pull1');
    fish.detach(); fish.tw({ x: fish.v('x') + 110 }, 0.8, 'io'); fl.tw({ x: 1070, lean: -0.25 }, 0.8, 'io'); tk.arms([-15, -15], 0.7); E.sfx('stretch', { gain: 0.5 }); fl.face('grin');
    E.wait(0.8);
    E.music(null); tk.voice('mumble', { dur: 0.7 }); tk.arms([-62, -62], 0.1, 'out'); tk.squash(0.1, 0.4); tk.face('sleepy', 0.2); // he half wakes!
    fish.tw({ x: fish.v('x') - 110 }, 0.12, 'in'); E.at(0.12, () => { fish.attach(tk, 'center', FISHAT); fish.face('gulp', 0.1); });
    fl.tw({ x: 990, lean: 0.2 }, 0.12, 'in'); E.at(0.15, () => { fl.face('scared', 0.06); fl.arms('up', 0.08); fl.jitter(5, 1.6); fl.tw({ lean: 0 }, 0.2); });
    E.sfx('heartbeat', { dt: 0.2 }); E.sfx('heartbeat', { dt: 0.8 }); E.sfx('heartbeat', { dt: 1.4 });
    E.wait(0.35); E.cam.on(tk, 2.3); E.wait(0.9);
    E.cam.on(fl, 2.3); fl.fx('sweat', { anchor: 'head' }); E.wait(0.8);
    // ...what if he wakes up?
    E.music('tense'); E.cam.cut({ x: 1010, y: 420, zoom: 1.45 });
    fl.think(doom, 2.9, { w: 460, h: 330 }); E.sfx('sting', { gain: 0.45, dt: 0.2 });
    for (let k = 0; k < 6; k++) E.sfx('thud', { dt: 0.4 + k * 0.455, gain: 0.35 }); E.sfx('voice:tusk:growl', { dt: 0.4, dur: 2.2, gain: 0.4 });
    E.wait(3.0);
    fl.face('gulp'); fl.voice('gulp'); fl.arms('down'); E.wait(0.6);
    // rock-a-bye walrus
    E.cam.to({ x: 900, y: 540, zoom: 1.35 }, 0.5); E.music('lullaby', { vol: 0.6 });
    fl.face('smile', 0.2, 'io', { lid: 0.5 }); hum(fl, 2.2); fl.arms([70, 70]); fl.osc('rot', 6, 0.7, 2.2); fl.osc('armL', 18, 1.4, 2.2); fl.osc('armR', 18, 1.4, 2.2, { ph: 3.14 });
    E.at(0.9, () => tk.face('asleep', 0.6)); E.at(1.5, () => { tk.voice('snore', { gain: 0.45 }); zz(tk, 3.4); });
    E.wait(2.3);
    fl.arms('down'); fl.face('smile'); fl.voice('phew'); fl.tw({ armR: 150 }, 0.15); E.at(0.5, () => fl.arms('down')); E.wait(0.9);
    // pull number two: harder!
    E.mark('pull2');
    E.cam.cut({ x: 860, y: 560, zoom: 1.25 });
    fl.face('determined'); fl.arms([-38, -38]); fl.osc('armL', 12, 7, 0.6); fl.osc('armR', 12, 7, 0.6, { ph: 3.14 }); E.sfx('squeak', { gain: 0.3 }); E.wait(0.7);
    fl.arms('reach'); fl.tw({ x: 975 }, 0.15); E.wait(0.2);
    E.sfx('stretch', { dur: 1.2 }); fl.face('ouch', 0.1, 'io', { style: 'n', eo: 0.2 }); fl.tw({ lean: -0.4, sy: 1.25, sx: 0.85 }, 1.1, 'out'); fl.tw({ walk: fl.v('walk') + 4 }, 1.1, 'lin'); fl.set({ gait: 1 }); E.sfx('scramble', { dur: 1 });
    for (let k = 0; k < 6; k++) E.at(k * 0.18, () => E.fx('dust', [1000, GY], { s: 0.6, dir: 1, back: true }));
    tk.arms([-70, -70], 0.8); tk.face('asleep', 0.4, 'io', { sm: 0.9, bl: 0.6 }); fish.face('shock', 0.2);
    E.wait(1.2);
    E.sfx('pop'); fl.set({ gait: 0 }); fl.tw({ sy: 1, sx: 1 }, 0.2, 'back'); fl.face('shock', 0.05); fl.arms('up', 0.08); E.cam.to({ x: 1060, y: 560, zoom: 1.1 }, 0.3); // his flippers slip
    fl.arcTo(1270, GY, 150, 0.45, { land: false, spin: -360 }); E.sfx('whoosh');
    E.wait(0.45);
    fl.set({ spin: 0, lean: 0 }); fl.tw({ rot: 90 }, 0.12, 'in'); E.at(0.12, () => { E.sfx('thud'); fl.fx('dust', { anchor: 'feet', s: 1.3 }); E.cam.shake(10, 0.3); fl.face('dizzy'); });
    E.wait(0.5);
    E.music(null); tk.voice('mumble', { dur: 0.6 }); tk.face('sleepy', 0.2); tk.squash(0.08, 0.4); fish.face('asleep', 0.3); E.sfx('heartbeat', { dt: 0.3 }); E.sfx('heartbeat', { dt: 0.9 });
    E.wait(0.4); E.cam.on(fl, 1.9, 0.3); fl.face('scared', 0.1); E.wait(0.7);
    fl.face('smile', 0.2, 'io', { lid: 0.5 }); fl.tw({ armL: 150 }, 0.2); fl.osc('armL', 25, 1.5, 1.6); hum(fl, 1.6); // conducting him back to sleep, lying down
    E.at(0.8, () => { tk.face('asleep', 0.5); tk.voice('snore', { gain: 0.45 }); });
    E.wait(1.7); fl.arms('down'); E.music('lullaby');
    // =============== RESCUE 1: the fishing hole ===============
    E.mark('hole');
    zz(tk, 9); sleepTo(tk, 2500, 100); const t0 = E.t, tkx = (t) => 700 + 100 * (t - t0); // he walks on, right at Flip
    E.cam.cut({ x: 1000, y: 560, zoom: 1.1 });
    E.wait(0.4); fl.getUp(); fl.face('neutral'); E.wait(0.5);
    fl.look(1, 0.5); E.wait(0.3); fl.turn('right'); E.cam.to({ x: HX - 120, y: 700, zoom: 1.8 }, 0.4); E.wait(0.4); // the hole!
    fl.look(1, 1); fl.face('oh'); E.sfx('drip'); E.wait(0.7);
    fl.turn('left'); fl.look(0, 0); E.cam.cut({ x: 1050, y: 560, zoom: 1.15 }); E.sfx('tick', { gain: 0.6 }); E.wait(0.35);
    fl.take('shock', { sweat: true }); E.wait(0.8);
    // push him back: no chance
    fl.face('determined'); fl.runTo(tkx(E.t + 0.5) + 270, 0.25); E.wait(0.55);
    { const a = E.t, d = (HX - 180 - fl.v('x')) / 100; fl.turn('left'); fl.set({ gait: 1 }); fl.tw({ lean: 0.35 }, 0.15); fl.arms([70, 70]); fl.tw({ x: HX - 180 }, d, 'lin'); fl.tw({ walk: fl.v('walk') + 9 }, d, 'lin'); fl.face('ouch', 0.1, 'io', { style: 'n', eo: 0.15 }); E.sfx('scramble', { dur: d }); E.sfx('skid', { gain: 0.4, dt: 0.5 });
      for (let k = 0; k < d / 0.2; k++) E.at(k * 0.2, () => E.fx('dust', [fl.v('x') - 30, GY], { s: 0.6, dir: -1, back: true }));
    E.cam.to({ x: HX - 350, y: 560, zoom: 1.3 }, d);
    E.wait(d); }
    fl.set({ gait: 0 }); fl.tw({ lean: -0.2 }, 0.15); fl.face('shock', 0.08); fl.arms([130, 130], 0.1); fl.osc('armL', 50, 3, 0.9); fl.osc('armR', 50, 3, 0.9, { ph: 3.14 }); fl.osc('rot', 10, 1.4, 0.9); E.sfx('wobble'); // teeter on the edge
    E.cam.to({ x: HX - 220, y: 620, zoom: 1.6 }, 0.3);
    E.wait(0.9);
    fl.emote('idea', 0.6); fl.face('determined'); fl.arms('down', 0.1); fl.tw({ lean: 0 }, 0.1); E.wait(0.4);
    fl.tw({ rot: 90 }, 0.25, 'in'); fl.layer(-30); E.at(0.25, () => { E.sfx('thud'); E.fx('splash', [HX, 870], { s: 0.6 }); fl.face('ouch', 0.08); }); // a penguin bridge
    E.cam.to({ x: HX - 200, y: 600, zoom: 1.2 }, 0.4);
    E.wait(0.7);
    tk.face('asleep', 0.3, 'io', { sm: 0.8, bl: 0.5 });
    E.wait(Math.max(0, t0 + (HX - 220 - 700) / 100 - E.t));
    fl.tw({ sx: 0.45 }, 0.08, 'out'); E.sfx('splat'); E.sfx('squeak', { pitch: 1.2 }); E.fx('splash', [HX - 60, 870], { s: 0.5 }); E.cam.shake(8, 0.25); E.mark('squish');
    E.wait(Math.max(0, t0 + (HX - 60 - 700) / 100 - E.t));
    fl.tw({ sx: 0.18, y: GY + 14 }, 0.08, 'out'); E.sfx('splat'); E.sfx('squeak', { pitch: 1.6 }); E.fx('splash', [HX + 60, 870], { s: 0.6 }); E.cam.shake(10, 0.25); tk.voice('snore', { gain: 0.45 });
    E.wait(1.0);
    E.cam.on(tk, 1.9, 0, { dy: 40 }); tk.face('asleep', 0.4, 'io', { sm: 1, bl: 0.7 }); tk.fx('hearts', { anchor: 'head', n: 3 }); E.wait(2.0); // so comfy
    E.cam.cut({ x: HX - 40, y: 700, zoom: 1.9 });
    E.wait(Math.max(0, t0 + (HX + 330 - 700) / 100 - E.t));
    E.sfx('drip'); E.wait(0.6);
    fl.tw({ rot: 0, y: GY }, 0.35, 'back'); E.sfx('creak'); E.wait(0.6); // up he gets, thin as paper
    fl.face('deadpan', 0.1); fl.tw({ turn: 0 }, 0.1); E.wait(0.9);
    fl.tw({ turn: 0.55 }, 0.05); fl.unflatten(); fl.face('dizzy'); E.wait(0.6); fl.shakeHead(2); fl.face('determined'); E.wait(0.7);
    fl.turn('right'); E.music('chase', { vol: 0.7 }); fl.exit('right', 'run'); E.cam.to({ x: HX + 100, y: 560, zoom: 1.2 }, 0.5); E.wait(0.9);

    // =============== RESCUE 2: the big gap ===============
    E.mark('gap'); E.scene('gap', { time: 'night' });
    const PILE = [[307, 674], [142, 674], [390, 860], [225, 860], [60, 860]];
    const blocks = PILE.map(([x, y]) => { const b = E.prop('iceblock', x, y, { size: 0.62 }); b.layer(-100); return b; });
    const tg = E.add('tusk', -650, undefined, { face: 'asleep' }); const [fishG] = dress(tg);
    const fg = E.add('flip', -360); fg.layer(5);
    const S = E.t;
    sleepTo(tg, 2500, 100); zz(tg, 30); // he never stops
    E.music(null); E.sfx('wind', { dur: 4, gain: 0.6 }); E.cam.cut({ x: 760, y: 620, zoom: 1.35 });
    fg.face('determined'); fg.runTo(680, 0.9); E.wait(1.3);
    fg.face('shock', 0.06); fg.arms([120, 120], 0.1); fg.osc('armL', 50, 3, 1.1); fg.osc('armR', 50, 3, 1.1, { ph: 3.14 }); fg.osc('rot', 10, 1.5, 1.1); E.sfx('wobble'); // whoa, an edge
    E.fx('snow', [790, 870], { n: 6 });
    E.wait(1.2);
    fg.face('gulp'); fg.look(1, 1); fg.arms('down'); E.wait(0.4);
    E.cam.to({ x: 960, y: 765, zoom: 0.8 }, 0.8); // tilt down: it is a long way
    const peb = E.prop('snowball', 800, GY, { size: 0.16 }); peb.layer(50); peb.tw({ y: 1390 }, 1.6, 'in'); peb.tw({ spin: 400 }, 1.6, 'lin'); E.sfx('fall', { pitch: 1.3, gain: 0.35 });
    E.wait(1.6); peb.hide(); E.fx('splash', [800, 1388], { s: 0.3 }); E.sfx('splash', { gain: 0.18, pitch: 1.7 });
    E.wait(0.6);
    E.cam.cut({ x: 700, y: 600, zoom: 1.5 }); fg.face('gulp'); fg.voice('gulp'); fg.fx('sweat', { anchor: 'head' }); E.wait(0.8);
    E.music('lullaby'); E.wait(0.4); fg.turn('left'); fg.look(-1, 0); E.wait(0.2);
    E.cam.to({ x: 420, y: 560, zoom: 1.0 }, 0.3); fg.take('shock'); E.wait(0.9); // here he comes
    fg.face('plead'); fg.arms('up'); fg.osc('armL', 30, 3, 1.0); fg.osc('armR', 30, 3, 1.0, { ph: 3.14 }); fg.shakeHead(3); fg.voice('whimper', { gain: 0.5 });
    E.at(0.5, () => tg.face('asleep', 0.3, 'io', { sm: 0.8 }));
    E.wait(1.0);
    fg.arms('down'); fg.face('think'); fg.look(-1, 0.2); E.wait(0.4); fg.look(0.6, 0.2); E.sfx('tick', { gain: 0.5 }); E.wait(0.35); fg.look(-1, 0.3); E.sfx('tick', { gain: 0.5 }); E.wait(0.3);
    E.fx('sparkle', [230, 600], { n: 6, r: 140, s: 1.3 }); E.sfx('ting'); E.wait(0.4); fg.emote('idea', 0.7); fg.face('grin'); E.wait(0.75);
    fg.zipTo(PILE[0][0] + 70); E.wait(0.45);
    // --- build a bridge under his feet, one block at a time ---
    E.mark('blocks'); const G = E.t;
    const tkG = tg.v('x'), XS = [830, 980, 1130, 1280, 1430], TT = XS.map((x) => (x - 80 - tkG) / 100);
    const grab = (i) => { const b = blocks[i], fx = fg.v('x'); b.layer(6); b.tw({ x: fx, y: GY - 270 }, 0.14, 'out'); fg.arms('carry', 0.12); E.sfx('pop', { pitch: 0.8 }); E.at(0.14, () => { b.attach(fg, 'top', { dy: 14 }); b.layer(6); fg.squash(0.15, 0.3); }); };
    const slam = (i) => { const b = blocks[i]; b.detach(); b.layer(-300); b.tw({ x: XS[i], y: GY + 186 }, 0.13, 'in'); fg.arms('down', 0.1); E.at(0.13, () => { E.sfx('thud', { at: XS[i] }); E.fx('dust', [XS[i], GY], { s: 0.9 }); b.squash(0.12, 0.3); }); };
    E.at(0.0, () => { fg.face('determined'); fg.turn('left'); fg.look(-1, -0.3); E.cam.on(fg, 1.8, 0.25, { dy: -60 }); });
    E.at(0.5, () => { fg.arms([-38, -38]); fg.osc('armL', 12, 7, 0.6); fg.osc('armR', 12, 7, 0.6, { ph: 3.14 }); E.sfx('squeak', { gain: 0.25 }); });
    E.at(TT[0] - 1.6, () => E.cam.to({ x: 930, y: 560, zoom: 0.85 }, 0.4));
    E.at(TT[0] - 1.4, () => { grab(0); fg.jitter(4, 0.5); fg.face('ouch', 0.1, 'io', { style: 'n', eo: 0.2 }); E.sfx('stretch', { gain: 0.4 }); });
    E.at(TT[0] - 0.8, () => { fg.face('determined'); fg.zipTo(XS[0] + 190); });
    for (let i = 0; i < 5; i++) {
      E.at(TT[i] - 0.36, () => slam(i));
      if (i < 4) {
        E.at(TT[i] - 0.15, () => { fg.zipTo(PILE[i + 1][0] + 70); fg.face(i % 2 ? 'scared' : 'determined', 0.1); });
        E.at(TT[i] + 0.33, () => grab(i + 1));
        E.at(TT[i] + 0.55, () => fg.zipTo(XS[i + 1] + 190));
      }
      E.at((XS[i] + 180 - tkG) / 100, () => { const b = blocks[i]; b.tw({ y: 1560, rot: 30 }, 0.7, 'in'); E.sfx('whoosh', { gain: 0.3, at: XS[i] }); E.sfx('splash', { dt: 0.75, gain: 0.12, pitch: 1.6 }); });
    }
    E.at(1.6, () => E.music('chase', { vol: 0.8 }));
    E.at(TT[2] + 0.1, () => { E.cam.on(tg, 1.9); tg.face('asleep', 0.2, 'io', { sm: 0.9, bl: 0.5 }); }); E.at(TT[2] + 1.0, () => E.cam.cut({ x: 930, y: 560, zoom: 0.85 })); // meanwhile, sweet dreams
    E.wait(TT[4] - 0.12);
    fg.zipTo(1130); fg.face('scared'); E.wait(0.5); // heading back for more... but that was the last gap
    fg.turn('right'); fg.face('gulp'); fg.arms('beg'); fg.jitter(4, 1.6); E.music(null); E.cam.to({ x: 1350, y: 560, zoom: 1.2 }, 0.6);
    E.wait(Math.max(0, G + (1640 - tkG) / 100 - E.t));
    E.music('lullaby'); fg.face('joy'); fg.voice('phew'); fg.arms('down'); E.wait(0.5);
    fg.face('smug'); fg.arms([-30, -30]); E.sfx('pat', { gain: 0.5 }); E.sfx('pat', { gain: 0.5, dt: 0.2 }); fg.fx('snow', { anchor: 'center', n: 4 }); E.wait(0.6); fg.arms('down'); // dust off the flippers
    E.music(null); E.cam.on(fg, 1.9, 0.4); E.wait(0.6);
    fg.look(0, 1); fg.face('oh'); E.wait(0.8); // ...hm?
    fg.face('deadpan', 0.1); fg.tw({ turn: 0 }, 0.1); E.wait(1.0);
    fg.face('grin', 0.15); fg.wave(0.7); E.wait(0.9);
    E.mark('fall'); fg.face('scared', 0.06); fg.arms('up', 0.08); fg.tw({ turn: 0.55 }, 0.05); fg.tw({ y: 1700 }, 0.6, 'in'); E.sfx('fall', { pitch: 0.55, gain: 0.8 });
    E.wait(2.0);
    E.cam.cut({ x: 960, y: 765, zoom: 0.6 }); E.fx('splash', [1130, 1388], { s: 0.35 }); E.sfx('splash', { gain: 0.25, pitch: 1.5 }); E.wait(1.4);
    E.cam.cut({ x: 1640, y: 600, zoom: 1.3 }); fg.set({ x: 1450, y: 1300, rot: 0 }); fg.arms('up', 0); fg.face('shock', 0); fg.set({ frost: 1, ice: 1 }); E.sfx('freeze');
    fg.arcTo(1660, GY, 520, 0.85, { sfx: 'clang', squash: 0.1 }); E.at(0.85, () => E.cam.shake(14, 0.3)); E.wait(1.2);
    fg.jitter(3, 1.4, 35); E.sfx('chatter', { dur: 1.4 }); E.wait(1.5);
    fg.thaw(); fg.face('sad'); fg.arms('down'); E.wait(0.3); fg.shiver(1.0); fg.voice('brr'); E.wait(1.1);
    fg.face('determined'); fg.tw({ frost: 0 }, 0.6); E.music('chase', { vol: 0.7 }); fg.exit('right', 'run'); E.wait(0.9);

    // =============== RESCUE 3: the alarm clock ===============
    E.mark('clock'); E.scene('floe', { time: 'night' });
    const tc = E.add('tusk', 300, undefined, { face: 'asleep' }); const [fishC, clock] = dress(tc);
    const fc = E.add('flip', -300); fc.set({ frost: 0.5 });
    E.music('lullaby'); E.cam.cut({ x: 760, y: 560, zoom: 1.1 });
    sleepTo(tc, 900, 110); zz(tc, 5.4); snores(tc, 5);
    E.wait(1.5); fc.walkTo(420, 2.8); E.sfx('chatter', { dur: 2.8, gain: 0.4 }); fc.face('sad'); E.wait(2.9);
    fc.shake(12, 0.4, 14); fc.tw({ frost: 0 }, 0.4); fc.fx('snow', { anchor: 'center', n: 8 }); fc.face('determined'); E.wait(0.6);
    tc.osc('rot', 2.2, 0.45, 40);
    E.wait(0.9);
    E.music(null); ticks(5.6); E.wait(0.6); // tick... tock...
    fc.face('oh'); fc.look(-1, 0); E.cam.on(fc, 2.0); E.wait(0.6); fc.look(1, 0); E.wait(0.5); fc.look(1, -1); E.wait(0.5);
    E.cam.on(clock, 2.8, 0, { anchor: 'center' }); E.wait(0.6);
    clock.tw({ ring: 0.35 }, 0.04); E.sfx('click'); E.at(0.18, () => clock.tw({ ring: 0 }, 0.04)); E.wait(0.8); // the hammer twitches
    clock.tw({ ring: 0.5 }, 0.04); E.sfx('ting', { gain: 0.35 }); E.at(0.2, () => clock.tw({ ring: 0 }, 0.04)); E.wait(0.6);
    E.cam.cut({ x: 760, y: 500, zoom: 1.3 }); fc.take('scared', { sweat: true }); E.wait(0.9);
    fc.face('determined'); fc.layer(600); fc.squash(0.3, 0.2); E.wait(0.14); E.sfx('jump', { gain: 0.4 });
    fc.arcTo(845, GY - 478, 200, 0.6, { land: false }); E.cam.to({ x: 880, y: 330, zoom: 1.35 }, 0.6); E.wait(0.6);
    fc.squash(0.12, 0.3); E.sfx('pizz', { midi: 76, gain: 0.6 }); tc.squash(0.05, 0.3); E.wait(0.5); // softly on his hat
    fc.turn('right'); fc.arms('reach'); fc.face('yum', 0.1, 'io', { tg: 0 }); E.wait(0.4);
    E.mark('ring'); clock.tw({ ring: 1 }, 0.04); E.sfx('alarm', { dur: 0.9 }); E.cam.shake(10, 0.9); fc.take('shock', { voice: false }); tc.face('sleepy', 0.2); tc.voice('mumble', { dur: 0.6 }); // RIIING
    E.wait(0.6);
    clock.attach(fc, 'center', { dx: 20, dy: 30 }); clock.layer(3); fc.arms('cover', 0.1); fc.face('gulp'); E.sfx('alarm', { dur: 1.1, gain: 0.45, pitch: 0.85 }); fc.shake(5, 1.1, 30); E.wait(1.2);
    fc.face('determined'); E.wait(0.15); fc.eat(clock); E.wait(0.7); // gulp
    clock.tw({ ring: 0 }, 0); fc.face('smile'); E.wait(0.55);
    fc.face('gulp', 0.05, 'big', { mo: 0, es: 1.5 }); fc.arms('cover', 0.08); E.sfx('alarm', { dur: 1.6, gain: 0.6, pitch: 0.7 }); E.mark('inside');
    fc.shake(9, 1.6, 34); fc.jitter(4, 1.6, 40); fc.osc('sx', 0.12, 9, 1.6); fc.fx('glow', { anchor: 'center', col: '#ffd633', r: 120, dur: 1.6 }); tc.jitter(3, 1.6, 40); tc.face('sleepy', 0.3, 'io', { lid: 0.45 });
    E.cam.to({ x: 880, y: 380, zoom: 1.7 }, 0.3);
    E.wait(1.7);
    fc.face('gulp'); tc.face('asleep', 0.6); E.wait(0.7); tc.voice('snore', { gain: 0.5 }); zz(tc, 3); fc.voice('phew'); fc.arms('down'); fc.face('smile'); E.wait(1.0);
    fc.voice('hic'); E.sfx('ding', { gain: 0.6 }); fc.hop(1, 30, 0.25); fc.face('oh', 0.05); fc.arms('cover', 0.06); E.wait(0.5); // hic... DING
    tc.squash(0.08, 0.3); tc.voice('mumble', { dur: 0.3 }); E.sfx('heartbeat'); E.wait(0.9); tc.voice('snore', { gain: 0.45 }); fc.face('smile'); fc.voice('phew'); E.wait(0.7);
    // slide down his front, right to the fish
    fc.turn('right'); fc.arcTo(1160, GY, 40, 0.6, { squash: 0.15, sfx: 'land' }); E.sfx('slideDown', { gain: 0.6 }); E.wait(0.6); fc.layer(0); fc.turn('left'); fc.arms('down');
    // =============== THE SWAP ===============
    E.mark('swap'); E.cam.to({ x: 1030, y: 560, zoom: 1.6 }, 0.4);
    fc.face('think'); E.wait(0.7); fc.emote('idea', 0.7); fc.face('scheme'); E.wait(0.8);
    const pillow = E.prop('pillow', 0, 0, { size: 0.8 }); fc.hold(pillow, 'R', { arm: 60 }); pillow.layer(4); pillow.pop(0.8, 0.25); E.music('sneak', { vol: 0.6 }); fc.snicker(0.7); E.wait(0.9);
    fc.arms('reach'); E.wait(0.3);
    { const fp = fishC.anchor('center'), pp = pillow.anchor('center'); fishC.detach(); pillow.detach(); pillow.layer(4);
      fishC.tw({ x: pp[0] - 20, y: pp[1] + 40, spin: 0 }, 0.9, 'io'); pillow.tw({ x: fp[0], y: fp[1] + 30, spin: -15, size: 1.15 }, 0.9, 'io'); E.sfx('slideUp', { gain: 0.3 }); ticks(0.9, 0.3, 0.3); tc.arms([-10, -10], 0.5); }
    E.wait(0.9);
    pillow.attach(tc, 'center', { dx: 30, dy: 70 }); pillow.layer(3); pillow.set({ size: 1.15 }); tc.arms([-62, -62], 0.25, 'back'); fc.hold(fishC, 'R', { arm: 70 }); fishC.layer(3); fishC.turn(-1); E.sfx('pop', { gain: 0.5 });
    tc.face('asleep', 0.3, 'io', { sm: 1, bl: 0.9 }); tc.fx('hearts', { anchor: 'head' }); tc.voice('aww', { gain: 0.4 }); E.wait(1.0);
    E.cam.punch(fc, 2.2); fc.tw({ armR: 160 }, 0.15, 'back'); fc.face('joy', 0.1, 'io', { mo: 0.9 }); fc.bounce(10, 4, 1.0); fishC.face('shock', 0.1); E.music('heroic', { vol: 0.35 }); E.wait(1.2); // a silent victory
    fc.face('happy'); fc.arms([12, 100]); fc.sneakTo(2300, 3.2); E.cam.to({ x: 1300, y: 560, zoom: 1.1 }, 1.0); E.wait(2.4);

    // =============== SUNRISE: who is the sleepwalker now? ===============
    E.mark('sunrise'); E.scene('cliff', { time: 'sunset', tr: 'fade', trDur: 1.0 });
    const tw = E.add('tusk', 280, undefined, { face: 'asleep' }); tw.arms(HUG, 0);
    const pil2 = E.prop('pillow', 0, 0, { size: 1.15 }); pil2.attach(tw, 'center', { dx: 30, dy: 70 }); pil2.layer(3); pil2.set({ spin: -15 });
    const fw = E.add('flip', 640); const fishW = E.add('fish', 0, 0, { face: 'scared', dir: -1 }); fw.hold(fishW, 'R', { arm: 100 }); fishW.layer(3);
    E.music('chill'); E.cam.cut({ x: 700, y: 560, zoom: 1.15 }); zz(tw, 9.8); snores(tw, 9.5, 3, 0.3); E.sfx('tweet', { gain: 0.4, dt: 0.6 });
    fw.face('smug'); fw.walkTo(860, 1.5); E.wait(1.6);
    fw.turn('left'); fw.tw({ turn: 0.2 }, 0.2); E.cam.on(fw, 1.9, 0.4); E.wait(0.4);
    fw.tw({ armR: 165 }, 0.3, 'back'); fw.face('yum', 0.15, 'io', { mo: 1.1 }); fw.squash(-0.1, 0.4); E.sfx('slideUp', { gain: 0.3 }); E.wait(0.7); // dinner time!
    fw.face('oh', 0.2, 'io', { mo: 1.4, lid: 0.6, eo: 0.6 }); fw.voice('yawn'); fw.squash(-0.15, 1.0); fw.tw({ armR: 100 }, 0.4); E.wait(1.2); // ...a yawn
    fw.face('sleepy'); E.wait(0.5); fw.shakeHead(3); fw.face('determined'); E.wait(0.8);
    fw.tw({ armR: 165 }, 0.25, 'back'); fw.face('yum', 0.15, 'io', { mo: 1.1 }); E.wait(0.6);
    fw.face('oh', 0.3, 'io', { mo: 1.5, lid: 0.8, eo: 0.4 }); fw.voice('yawn', { pitch: 0.9 }); fw.squash(-0.18, 1.2); E.wait(1.3);
    fw.face('asleep', 0.6); fw.tw({ armR: 100 }, 0.5); fw.nod(1); E.wait(0.7); fw.voice('snore', { gain: 0.5 }); zz(fw, 12); fishW.face('oh', 0.2); E.wait(0.6);
    E.mark('flipsleeps'); E.music('lullaby'); fw.tw({ turn: 0.55 }, 0.2); fw.turn('right'); fw.arms([95, 95], 0.5); E.cam.to({ x: 900, y: 560, zoom: 1.2 }, 1.0);
    sleepTo(fw, 1440, 85); const wEnd = E.t + fw.last; E.wait(1.6);
    // Tusk wakes up
    E.cam.on(tw, 1.9); tw.voice('yawn'); tw.face('oh', 0.4, 'io', { mo: 1.2, eo: 0.3 }); tw.squash(-0.12, 1.2); E.wait(1.3);
    tw.face('sleepy', 0.3); E.wait(0.4); tw.face('neutral', 0.3); tw.sfx('blink'); E.wait(0.5);
    tw.look(0.3, 1); tw.face('oh'); E.wait(0.5); tw.emote('?', 0.9); E.wait(1.0); // a pillow?
    tw.face('happy'); tw.arms([-70, -70], 0.2); tw.fx('hearts', { anchor: 'head' }); E.sfx('squeak', { gain: 0.3 }); E.wait(1.0); tw.arms(HUG, 0.3);
    tw.look(1, 0); tw.face('neutral'); E.wait(0.3);
    E.cam.wide(0.6); E.wait(0.9);
    tw.sfx('blink'); tw.face('deadpan', 0.1); E.wait(Math.max(0.8, wEnd - E.t));
    E.mark('onair'); E.wait(0.6);
    tw.tw({ turn: 0 }, 0.1); E.wait(0.7); tw.arms('shrug', 0.2); tw.face('smile', 0.2, 'io', { lid: 0.4 }); E.wait(0.9); tw.arms(HUG, 0.2); tw.tw({ turn: 0.55 }, 0.1);
    fw.face('asleep'); fw.tw({ y: 1700 }, 0.6, 'in'); E.sfx('fall', { pitch: 0.5, gain: 0.55 }); E.music(null); E.wait(2.2);
    E.fx('splash', [1440, 1070], { s: 0.6 }); E.sfx('splash', { gain: 0.3, pitch: 1.3 }); E.wait(0.8);
    // the fish comes home
    fishW.detach(); fishW.set({ x: 1440, y: 1250, rot: 0 }); fishW.face('joy'); fishW.arcTo(470, 640, 520, 1.0, { land: false, spin: 720 }); E.sfx('whistleUp', { gain: 0.5 });
    E.wait(1.0); fishW.set({ spin: -70 }); fishW.attach(tw, 'center', { dx: 40, dy: 10 }); fishW.layer(4); fishW.face('happy'); E.sfx('pop'); tw.take('oh', { voice: false, mark: false }); E.wait(0.8);
    tw.face('happy'); tw.arms([-70, -70], 0.2); tw.fx('hearts', { anchor: 'head' }); tw.voice('aww', { gain: 0.5 }); E.music('lullaby'); E.cam.on(tw, 1.6, 0.5); E.wait(1.2);
    tw.face('asleep', 0.6); tw.voice('snore', { gain: 0.5 }); zz(tw, 5); fishW.face('asleep', 0.5); E.wait(1.3);
    E.end(tw);
  },
};
