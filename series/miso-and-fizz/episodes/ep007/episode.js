// Miso & Fizz • 07. A proud upside-down cake that refuses to stay right-side up.
module.exports = {
  title: 'The Upside-Down Cake',
  description: 'Miso presents a layered upside-down cake ready for its big flip. The cake sticks, then flips the wrong way onto a plate, a hat, a rooftop and the sky! Fizz\'s helpful bubbles only spin it harder, until a sailor crab, a bubble cradle and one careful sneeze bring dessert home for a warm sunset share.',
  tags: 'Miso and Fizz, The Upside-Down Cake, upside down cake, bakery cartoon, red panda, bubble dragon, sailor crab, funny cartoon for kids, slapstick, wordless animation, friendship, sharing, original 2D animation, Tiny Wiggle TV',
  chapters: [
    'Fruit side up', 'A sticky flip', 'Plate, please', 'Hat cake',
    'Down the lane', 'Over the ridge', 'Cake in the clouds', 'Spin cycle',
    'A borrowed shell', 'Bubble cradle', 'Right side up', 'One cherry button',
  ],
  thumb: {t: 62, text: 'UPSIDE DOWN!', pos: 'top', size: 100, colors: ['#ffdf3f', '#ec346b']},
  build(E, T) {
    const {miso, fizz, shot, dolly, hover, fly, glance, sneeze, wrap, burst, spray, stride, K, GY: G, hash, TAU} = T;
    const {ell, rr, line, paint, smooth, star} = K;
    const ink = '#4a223f', cream = '#fff8e4', gold = '#ffc13a', coral = '#ff4d6d',
      sponge = '#ffb45a', jam = '#d63a5c', glaze = '#ffe08a', fruit = '#ff8f3a';
    const w = d => E.wait(d), after = (d, fn) => E.at(d, fn), music = (name, vol = 1) => E.music(name, {vol});
    const snd = (name, gain = .66, pitch = 1) => E.sfx(name, {gain, pitch});
    const shine = (x, y) => { E.fx('twinkle', [x, y]); snd('ting', .5); };
    const bump = (x, y) => { E.fx('impact', [x, y], {s: .7}); E.cam.shake(10, .22); snd('boing'); };
    const hop = (a, x, y, h, d, spin = 0) => a.arcTo(x, y, h, d, {spin, land: false});
    const crab = (x, y = G) => E.prop('crab', x, y, {layer: 700});
    const pinch = (a, n = 1) => {
      for (let i = 0; i < n; i++) after(.32 * i, () => {
        a.keys('pinch', [[.09, 1, 'back'], [.28, .1]]).sfx('click', {pitch: 1 + .14 * i, gain: .62});
      });
    };
    const blink = a => { a.tw({eo: 0}, .08).sfx('blink', {gain: .42}); after(.12, () => a.tw({eo: 1}, .1)); };
    const point = {shadow: false, stretch: false};

    // Fruit lives at the drawn top. A 180° spin puts it on the plate the right way.
    E.defProp('cake', {
      ...point, w: 280, h: 220, layer: 1100,
      anchors: () => ({center: [0, 0], top: [0, -96], base: [0, 78], fruit: [0, -88]}),
      draw(c, P) {
        const t = P.t;
        ell(c, 0, 86, 118, 18, '#00000022');
        smooth(c, [[-118, 72], [-112, 18], [-70, 8], [0, 14], [72, 8], [114, 20], [118, 72], [70, 88], [0, 94], [-72, 88]]);
        paint(c, '#e8893a', ink, 6);
        ell(c, 0, 48, 108, 28, sponge);
        rr(c, -102, 8, 204, 22, 10, jam, ink, 5);
        rr(c, -96, 12, 192, 12, 7, '#ff6b8a');
        smooth(c, [[-108, 14], [-104, -36], [-58, -48], [0, -42], [60, -48], [106, -34], [110, 14], [60, 28], [0, 34], [-62, 28]]);
        paint(c, sponge, ink, 6);
        ell(c, 0, -10, 98, 26, glaze);
        for (let i = -2; i <= 2; i++) {
          const x = i * 38;
          ell(c, x, -58, 28, 14, fruit, ink, 4);
          ell(c, x, -62, 22, 10, '#ffd27a');
          ell(c, x - 6, -66, 5, 3, cream);
        }
        for (const d of [-1, 1, 0]) {
          const x = d * 52, y = -78 - (d ? 0 : 6);
          ell(c, x, y, 14, 14, coral, ink, 4);
          ell(c, x - 4, y - 4, 4, 3, cream);
          line(c, [[x, y - 12], [x + 4, y - 28]], '#4a9a3e', 4);
        }
        for (let i = 0; i < 7; i++) {
          const a = i * 1.1 + t;
          ell(c, Math.cos(a) * 70, -20 + Math.sin(a * 2) * 8, 2.5, 2.5, cream);
        }
      },
    });
    E.defProp('pan', {
      ...point, w: 300, h: 120, layer: 900,
      anchors: () => ({center: [0, -10], rim: [0, -40], handle: [140, -10]}),
      draw(c) {
        ell(c, 0, 28, 132, 22, '#00000028');
        rr(c, 108, -18, 86, 28, 14, '#e76856', ink, 6);
        ell(c, 186, -4, 8, 8, cream, ink, 3);
        ell(c, 0, 8, 128, 36, '#b86a3e', ink, 7);
        ell(c, 0, -8, 122, 34, '#d4924e', ink, 6);
        ell(c, 0, -16, 112, 28, '#ffce79');
        ell(c, 0, -20, 96, 20, '#e8a45a');
        ell(c, -40, -28, 28, 8, '#fff3c888');
      },
    });
    E.defProp('plate', {
      ...point, w: 260, h: 60, layer: 80,
      anchors: () => ({center: [0, 0], top: [0, -12]}),
      draw(c) {
        ell(c, 0, 10, 118, 16, '#00000022');
        ell(c, 0, 0, 118, 22, cream, ink, 7);
        ell(c, 0, -4, 98, 16, '#fffdf2', ink, 4);
        ell(c, 0, -6, 72, 10, '#f0e6d0');
        for (let i = 0; i < 8; i++) {
          const a = i * TAU / 8;
          ell(c, Math.cos(a) * 86, Math.sin(a) * 12 - 2, 4, 3, gold);
        }
      },
    });

    const cake = (x, y, size = 1) => E.prop('cake', x, y, {size, layer: 1100});
    const pan = (x, y) => E.prop('pan', x, y, {layer: 900});
    const plate = (x, y = G) => E.prop('plate', x, y, {layer: 85});
    let m, f, ck, pn, pl, b, guest, cherry;

    // ——— Cold open: proud reveal, then the flip sticks ———
    E.mark('Fruit side up'); E.scene('bakery'); music('bake');
    m = miso(420, 'happy'); E.prop('stand', 960);
    pn = pan(960, 640); ck = cake(960, 555).attach(pn, 'rim', {dy: -6, rot: false});
    f = fizz(2100, 640, 'happy');
    shot(520, 620, 2.1, -4); m.arms('hips').voice('hum', {dur: 2.0, gain: .58});
    m.walkTo(560, 2.3); dolly(780, 540, 1.45, 2.3); w(2.4);
    shot(960, 480, 1.55); m.look(ck).face('grin').arms('hold').nod();
    shine(960, 470); ck.fx('sparkle', {n: 12, r: 200, dur: 1.8}); snd('harp', .5); w(1.7);
    m.face('smug').tw({tilt: 8}, .4).voice('hum', {dur: 1.1}); w(1.4);
    fly(f, 1420, 560, 1.55, 48); f.face('star').voice('ooh').arms('beg');
    hover(f, 2.4); dolly(1180, 460, 1.5, 1.4); w(1.9);
    shot(1380, 480, 2.0); f.emote('heart', 1.0).tw({tilt: 12}, .4); w(1.4);
    f.arms('cheer').voice('yay'); m.look(f).face('happy').wave(.8); w(1.3);
    // Show the fruit crown close
    shot(960, 470, 2.3); shine(960, 430); ck.fx('sparkle', {n: 8, r: 120, dur: 1.4}); w(1.8);
    m.arms('point').face('smug').look(0, -1); w(1.2);
    // Big flip wind-up
    shot(900, 540, 1.4); music('teeter'); m.face('determined').arms('out').look(pn);
    m.tw({armR: 145, lean: .18, sy: .88}, .6); snd('windup', .52, 1.25); w(.75);
    m.nod().voice('hmm'); pn.osc('rot', 4, 2, 1.0); f.face('gulp').arms('cover'); w(1.1);
    music(null); m.tw({armR: 35, lean: -.22, sy: 1.12, rot: -22}, .32, 'back').face('oh');
    pn.tw({rot: 180, y: 560}, .6, 'out'); snd('swish'); w(.62);
    // Stuck!
    ck.detach().layer(1300).attach(pn, 'rim', {dy: 48, rot: false});
    pn.osc('rot', 10, 2.5, 1.4, {decay: 1}); ck.osc('y', 8, 3, 1.3); snd('creak', .6);
    bump(960, 600); m.face('shock').arms('out').look(ck); f.face('scared').arms('up'); w(1.5);
    shot(980, 520, 1.95); m.face('sus').look(0, -1); blink(m); w(.9);
    f.face('plead').arms('beg').voice('whimper'); hover(f, 1.5); w(1.3);
    glance(m, 1.45); music('deflate'); w(2.0);
    E.scene('title', {title: E.meta.title}); music('theme'); snd('pop');
    after(.55, () => snd('ting')); w(3.33);

    // ——— Sticky peel, wobble, then a flip that overshoots ———
    E.mark('A sticky flip'); E.scene('bakery'); music('tiptoe');
    m = miso(500, 'determined'); f = fizz(1480, 620, 'think');
    E.prop('stand', 960); pn = pan(960, 640); ck = cake(960, 545);
    pl = plate(1200, 780).set({alpha: 0});
    shot(960, 560, 1.28); m.arms('hips').look(ck); hover(f, 3.0); w(1.6);
    // Still stuck from the cold open — pan upside down, cake clinging
    shot(960, 520, 1.9); pn.set({rot: 180}); ck.attach(pn, 'rim', {dy: 48, rot: false});
    m.face('sus').look(ck); f.face('plead').arms('beg'); w(1.4);
    m.walkTo(700, 1.5).arms('point').voice('hmm', {dur: 1.1}); dolly(860, 520, 1.55, 1.4); w(1.7);
    // Right the pan first
    m.tw({armR: 140}, .35).sfx('swish'); pn.tw({rot: 0, y: 640}, .6, 'out');
    ck.detach().moveTo(960, 545, .5); bump(960, 560); m.face('determined'); w(1.2);
    shot(960, 490, 1.9); m.tw({armR: 125, tilt: 10}, .45).look(ck);
    ck.jitter(5, 1.1); snd('squeak', .42); f.face('plead').arms('beg').voice('whimper'); w(1.4);
    // Peel attempt 1
    m.tw({armR: 155, lean: .22}, .18, 'snap').sfx('swish');
    ck.tw({y: 490, rot: 25}, .45, 'out'); snd('stretch', .55); w(.5);
    ck.tw({y: 545, rot: 0}, .55, 'elastic'); bump(960, 545); m.squash(.16).face('ouch');
    f.face('oh').voice('huh'); w(1.3);
    music('teeter'); m.face('angry').shakeHead().arms('out'); w(1.0);
    // Peek under pan
    shot(960, 640, 2.1); m.tw({sy: .7, tilt: -15}, .45, 'in').arms('cover').look(0, 1);
    snd('squeak', .35); pn.osc('rot', 6, 2, 1.2); w(1.3);
    m.face('think').voice('hmm'); blink(m); w(1.1);
    // Fizz taps the pan — still stuck
    shot(1200, 560, 1.7); fly(f, 1180, 580, 1.0, 20); f.arms('point').face('determined');
    f.tw({armR: 120}, .2).sfx('pat'); pn.osc('rot', 8, 3, .8); ck.jitter(4, .8); w(1.1);
    f.face('gulp').arms('cover'); m.face('sus').look(f); w(1.0);
    shot(960, 520, 1.45); m.tw({sy: 1, tilt: 0}, .45, 'back').face('determined').arms('out');
    f.face('scheme').tw({tilt: 10}, .3).nod(); hover(f, 1.5); w(1.2);
    // Wind-up 2 — big snap
    m.tw({sy: .72, tilt: -14, armR: 40}, .4, 'in'); snd('stretch'); w(.5);
    m.tw({sy: 1.15, tilt: 10, armR: 165}, .22, 'back').face('grin'); snd('boing');
    ck.layer(1500).arcTo(960, 360, 110, 1.0, {spin: 400, land: false}); snd('whistleUp', .58);
    pn.tw({rot: -30, y: 720}, .6); m.face('joy').look(ck); f.face('star').look(ck);
    dolly(960, 340, 1.65, .95); w(1.15);
    // Brief hover at apex — almost right — then overshoots
    shot(960, 340, 1.9); ck.tw({rot: 180}, .5); shine(960, 300); m.face('grin'); w(.9);
    music('rush'); ck.arcTo(1240, 580, 150, 1.2, {spin: 600, land: false}); snd('zip', .55);
    m.face('oh').arms('reach').look(1, -1); f.face('scared').arms('up').voice('eek');
    dolly(1100, 480, 1.35, 1.0); w(1.3);

    // ——— Lands fruit-up on the plate (still wrong) ———
    E.mark('Plate, please'); music('bake');
    pl.tw({alpha: 1, x: 1180, y: G}, .35); shine(1180, 700);
    ck.moveTo(1180, 725, .5, 'in').tw({rot: 0}, .45); bump(1180, 780); w(.7);
    shot(1180, 660, 1.85); ck.fx('sparkle', {n: 10, r: 160, dur: 1.4}); snd('ding');
    m.walkTo(860, 1.4).face('smug').arms('hold'); fly(f, 1500, 560, 1.3, 30);
    hover(f, 2.3); dolly(1100, 580, 1.4, 1.3); w(1.7);
    m.cheer(1.2); f.arms('cheer').voice('yay'); w(1.5);
    // Proud present pose
    shot(1050, 560, 1.45); m.arms('hold').face('smug').voice('hum', {dur: 1.0}); w(1.3);
    // Realise fruit is still on top
    shot(1180, 640, 2.25); m.look(ck).face('deadpan'); f.face('sus').look(ck); w(1.0);
    blink(m); w(.65); glance(m, 1.35); music('deflate'); w(1.8);
    music('tiptoe'); shot(1000, 560, 1.4); m.face('think').arms('think').look(f);
    f.face('scheme').tw({tilt: 14}, .4).arms('point').voice('hey'); w(1.4);
    m.nod().face('determined').arms('point'); f.nod().face('grin'); hover(f, 1.5); w(1.2);
    // Flip from plate — slow careful approach
    shot(1100, 600, 1.55); m.sneakTo(1000, 1.8); m.tw({armR: 100, tilt: 8}, .55);
    f.face('gulp').arms('cover'); hover(f, 2.2); ck.osc('y', 5, 1, 1.7); w(2.0);
    m.tw({armR: 150, lean: .15}, .2, 'snap').sfx('swish');
    ck.arcTo(560, 360, 180, 1.35, {spin: 780, land: false}); snd('whistleUp', .52);
    pl.osc('rot', 12, 2.5, 1.1, {decay: 1}); m.face('shock').look(0, -1);
    f.face('oh').voice('ooh'); dolly(700, 400, 1.5, 1.2); w(1.5);

    // ——— Cake parks on Miso's chef hat ———
    E.mark('Hat cake'); music('teeter');
    pn.hide(); pl.hide();
    ck.attach(m, 'top', {dy: 18, rot: false}).squash(.2); snd('bonk', .72); m.squash(.22);
    bump(560, 380); m.face('dizzy').osc('rot', 12, 2, 1.5); ck.osc('rot', 16, 2.5, 1.5);
    shot(620, 460, 1.7); f.laugh(1.4); hover(f, 2.2); w(1.7);
    m.face('sus').look(0, -1); glance(m, 1.2); w(1.4);
    shot(560, 420, 2.2); m.shakeHead().arms('out').voice('grumble');
    ck.jitter(6, .9); snd('creak', .5); w(1.1);
    m.tw({tilt: 15}, .4).look(f); f.face('grin').snicker(1.2); w(1.6);
    // Try to lift cake off hat carefully
    music('tiptoe'); shot(580, 400, 2.0); m.tw({armR: 130, sy: .92}, .55).face('determined');
    ck.osc('y', 6, 2, 1.4); snd('squeak', .35); w(1.5);
    m.tw({armR: 40}, .25).face('ouch'); ck.squash(.12); bump(560, 390); w(1.2);
    m.face('angry').shakeHead(); f.face('plead').arms('beg'); hover(f, 2.0); w(1.5);
    // Walk proudly with hat-cake — then it tips
    music('bake'); shot(700, 480, 1.4); m.walkTo(900, 1.8).face('smug').arms('hips');
    ck.osc('rot', 8, 2, 1.8); f.moveTo(1200, 520, 1.7); hover(f, 2); dolly(950, 450, 1.35, 1.7); w(2.0);
    m.face('happy').wave(.7); w(1.0);
    // Tip-off toward the door
    music('rush'); shot(800, 500, 1.3); m.tw({tilt: 28, armR: 25}, .35).face('scared');
    ck.detach().layer(1600).arcTo(1700, 680, 110, 1.15, {spin: 420, land: false});
    snd('slideUp', .58); m.arms('reach').look(1, 0); f.turn(1).face('scared').voice('eek');
    fly(f, 1750, 480, 1.0); dolly(1300, 540, 1.2, .9); w(1.1);
    m.runTo(1900, 1.4); stride(m, 1.4, 950); w(1.2);

    // ——— Lane chase: cake flips past the fruit stall ———
    E.mark('Down the lane'); E.scene('lane', {tr: 'whip'}); music('rush'); E.scroll(680, 0);
    m = miso(150, 'determined', 1); f = fizz(40, 480, 'scared', 1);
    ck = cake(500, 700).set({rot: 45});
    const stall = E.prop('stand', 1500);
    const orange = E.prop('orange', 1480, 600, {layer: 500});
    shot(650, 560, 1.18);
    ck.rollTo(1000, 2.4, 'lin'); ck.sfx('roll', {gain: .26, dur: 2.3});
    stride(m, 2.4, 680); m.arms('reach').voice('brr', {dur: 1.6});
    fly(f, 800, 420, 2.2, 40); dolly(850, 520, 1.15, 2.2); w(2.5);
    // Near miss — Miso dives, cake flips over him
    music('teeter'); E.scroll(0, .5); shot(1000, 580, 1.55);
    m.tw({sy: .55, lean: .3}, .3).face('determined'); ck.arcTo(1150, 420, 100, .8, {spin: 360, land: false});
    snd('swish'); f.face('oh').voice('ooh'); w(.9);
    m.tw({sy: 1, lean: 0}, .4, 'back').face('dizzy').osc('rot', 10, 2, 1.0); bump(1000, G); w(1.2);
    music('rush'); E.scroll(740, 0); ck.rollTo(1450, 1.9, 'lin'); ck.sfx('roll', {gain: .24, dur: 1.8});
    stride(m, 1.9, 740); fly(f, 1200, 400, 1.7, 35); dolly(1250, 510, 1.18, 1.7); w(2.0);
    // Hits the stall — oranges bounce, cake flips up
    music('teeter'); E.scroll(0, .6); shot(1480, 560, 1.55);
    ck.arcTo(1580, 480, 90, .8, {spin: 400, land: false}); bump(1500, 615);
    orange.arcTo(1750, G, 130, 1.0, {spin: 420, land: false}); stall.squash(.2);
    m.face('shock').arms('out'); f.face('scared').arms('up'); w(1.3);
    glance(m, 1.0); w(1.2);
    music('rush'); E.scroll(820, 0); ck.rollTo(2200, 2.0, 'in'); ck.sfx('roll', {gain: .22, dur: 1.9});
    stride(m, 2.0, 820); fly(f, 1800, 380, 1.8, 35); dolly(1700, 500, 1.2, 1.8, 4); w(2.1);
    // Cake vaults onto a crate then toward the rooftops
    E.scroll(0, .5); shot(1900, 520, 1.4); const crate = E.prop('crateCove', 1850, G);
    ck.arcTo(1850, 500, 110, .95, {spin: 300, land: false}); bump(1850, 560); crate.squash(.15);
    m.face('gulp').look(ck); f.face('scared').arms('up').voice('eek'); w(1.3);
    music(null); ck.arcTo(2300, 80, 170, 1.2, {spin: 560, land: false}); snd('whistleUp', .62);
    m.face('shock').voice('wah'); fly(f, 2100, 180, 1.0); w(1.35);

    // ——— Roof chase along the ridge ———
    E.mark('Over the ridge'); E.scene('roof'); music('rush'); E.scroll(260, 0);
    m = miso(-280, 'determined', 1, 650).shadow(false).arms('reach', 0);
    f = fizz(-180, 380, 'scared', 1).shadow(false);
    ck = cake(250, 510).shadow(false).set({rot: 60});
    shot(550, 470, 1.12, -4);
    ck.moveTo(650, 500, 1.8, 'lin').spinBy(1.3, 1.8, 'lin');
    after(.05, () => { stride(m, 1.8, 260); });
    fly(f, 520, 360, 1.7, 45); dolly(580, 450, 1.15, 1.7, 3); w(1.9);
    // Near miss grab
    shot(700, 480, 1.6); m.jumpTo(650, 650, 90, .8).arms('up'); w(.65);
    ck.moveTo(850, 480, .55); m.face('ouch').squash(.16); snd('swish'); f.face('oh'); w(1.1);
    m.shakeHead().face('angry'); f.face('plead').arms('beg'); hover(f, 1.5); w(1.2);
    // Bounce on a chimney
    music('teeter'); ck.arcTo(1050, 420, 100, 1.05, {spin: 380, land: false}); snd('boing');
    bump(1050, 470); m.face('oh').voice('huh'); f.face('gulp'); hover(f, 1.6); w(1.5);
    // Cake balances briefly — gravity joke
    shot(1050, 400, 1.9); ck.tw({rot: 0}, .5); shine(1050, 360); music('sprinkle');
    m.face('joy').arms('cheer'); f.face('star').voice('yay'); w(1.3);
    music('teeter'); ck.spinBy(1, .8).tw({rot: 90}, .8); snd('zip', .4);
    m.face('oh'); f.face('gulp'); music('deflate'); w(1.2);
    music('rush'); E.scroll(300, 0); ck.moveTo(1480, 490, 2.4, 'lin').spinBy(2.4, 2.4, 'lin');
    stride(m, 2.4, 300); m.voice('brr', {dur: 1.7}); fly(f, 1200, 340, 2.2, 40);
    dolly(1100, 440, 1.18, 2.2, 5); w(2.5);
    // Teeter at the edge — three wobbles
    music('teeter'); E.scroll(0, .9); shot(1460, 470, 1.55);
    ck.osc('rot', 20, 2, 2.5); ck.osc('y', 14, 2.5, 2.5); snd('wobble', .55);
    m.face('gulp').arms('out').look(ck); f.face('plead').arms('beg').voice('whimper');
    hover(f, 2.6); w(1.6);
    m.tw({armR: 150}, .35).face('determined'); ck.tw({rot: 40}, .5); snd('creak'); w(1.1);
    f.arms('reach').face('scared'); ck.tw({rot: -35}, .55); w(1.1);
    m.face('scared').arms('cover'); ck.tw({rot: 25}, .4); w(.9);
    music(null); ck.arcTo(1850, 100, 130, 1.15, {spin: 520, land: false}); snd('whistleUp', .65);
    m.face('shock').voice('wah'); f.face('scared').voice('eek');
    fly(f, 1750, 180, 1.0); dolly(1650, 260, 1.25, .9, -4); w(1.3);

    // ——— Aloft: gravity jokes ———
    E.mark('Cake in the clouds'); E.scene('aloft'); music('float'); E.scroll(180, 0);
    ck = cake(400, 180).shadow(false).set({rot: 200});
    m = miso(280, 'oh', 1, 740).shadow(false).arms('out', 0);
    f = fizz(720, 400, 'joy').shadow(false);
    shot(650, 400, 1.08);
    // Cake rises; friends float after
    ck.moveTo(700, 280, 2.8).spinBy(1.5, 2.8, 'lin').osc('y', 40, .8, 2.8);
    fly(f, 780, 340, 2.6, 55); m.moveTo(500, 660, 2.7).face('dizzy');
    b = wrap(m, 280, -20, .6); m.moveTo(520, 580, 2.2);
    dolly(700, 380, 1.12, 2.6); snd('wind', .42); w(2.9);
    // Gravity gag: cake "falls" up
    shot(750, 300, 1.5); music('teeter'); ck.moveTo(750, 100, 1.5, 'out'); snd('slideUp', .5);
    m.face('shock').look(0, -1); f.face('oh').voice('huh'); hover(f, 1.7); w(1.7);
    ck.moveTo(820, 200, 1.0, 'in'); f.face('gulp').arms('cover'); w(1.1);
    ck.moveTo(880, 400, 1.3, 'in').spinBy(1.2, 1.3); bump(880, 420); w(1.4);
    // Pauses upright (fruit down = correct!) — celebration too early
    shot(920, 340, 1.7); ck.tw({rot: 180}, .8); shine(920, 280); music('sprinkle');
    m.face('joy').arms('cheer').look(ck); f.face('star').voice('ooh').cheer(1.2);
    hover(f, 2.2); w(2.0);
    music('teeter'); ck.spinBy(1.5, 1.8, 'in').moveTo(1180, 350, 1.8); snd('zip', .45);
    m.face('oh').arms('reach'); f.face('gulp').arms('cover'); music('deflate'); w(2.0);
    shot(1120, 370, 1.45); ck.osc('rot', 22, 1.8, 2.2); f.look(ck).arms('point');
    m.look(ck).face('scared'); hover(f, 2.4); w(2.3);
    burst(b); m.tw({y: 720}, .55).squash(.18).sfx('pat'); w(1.0);

    // ——— Fizz "helps" with bubbles — more spin ———
    E.mark('Spin cycle'); music('tiptoe');
    shot(1000, 400, 1.5); f.face('determined').tw({puff: .55, tilt: -10}, .6); snd('stretch'); w(.9);
    f.arms('point').nod().voice('hey'); m.face('think').look(f).arms('hips'); w(1.4);
    shot(1100, 360, 1.8); f.tw({puff: .3}, .45).face('scheme'); ck.osc('y', 20, 1, 1.4); w(1.5);
    music(null); sneeze(f, 2);
    b = wrap(ck, 170, 0, .5); music('float');
    ck.moveTo(880, 240, 2.2, 'out2'); b.spinBy(2.2, 2.2, 'lin');
    f.face('grin').arms('cheer').voice('yay'); m.face('oh').look(ck).arms('out');
    dolly(900, 300, 1.4, 2.0); hover(f, 2.4); w(2.4);
    // Looks almost upright… Miso reaches
    shot(880, 260, 1.85); ck.tw({rot: 150}, 1.0);
    m.moveTo(700, 520, 1.5).arms('reach').face('determined'); f.face('smug').tw({puff: .7}, .5); w(1.7);
    m.tw({armR: 155}, .25); ck.tw({x: 960}, .35); snd('swish'); m.face('ouch'); w(1.1);
    f.voice('hmm').jitter(3, .6); snd('squeak', .4); w(1.0);
    // Second hiccup makes it worse
    f.voice('hic').tw({puff: 0, tilt: 12}, .12).face('ouch');
    spray(...f.anchor('mouth'), -1, 11, 420, 130);
    const b2 = wrap(ck, 210, -8, .4);
    ck.spinBy(3.5, 3.0, 'lin').moveTo(1380, 300, 3.0); snd('inflate', .58);
    f.face('gulp').arms('cover'); m.face('dizzy').osc('rot', 10, 2, 2.2);
    dolly(1180, 330, 1.25, 2.6); w(3.1);
    music('teeter'); shot(1300, 350, 1.35); ck.osc('y', 35, .65, 2.2);
    f.face('plead').arms('beg').voice('whimper'); m.arms('reach').voice('huh'); w(1.7);
    glance(m, 1.3); w(1.5);
    // Pop and dive toward harbour
    music('rush'); burst(b2); after(.2, () => burst(b));
    ck.arcTo(1950, 650, 100, 1.5, {spin: 620, land: false}); snd('zip', .55);
    fly(f, 1800, 480, 1.3); m.face('scared').look(1, 0).voice('wah'); w(1.5);

    // ——— Pier: crab borrows the cake as a shell ———
    E.mark('A borrowed shell'); E.scene('pier'); music('bake');
    guest = crab(1350).set({happy: 0, lx: -1});
    ck = cake(-350, 460).set({rot: 100});
    m = miso(-500, 'determined'); f = fizz(-300, 360, 'scared', 1);
    E.prop('buoy', 1680, G); E.prop('crateCove', 380, G);
    shot(650, 560, 1.15);
    ck.rollTo(900, 2.2, 'out2'); ck.sfx('roll', {gain: .24, dur: 2.1});
    fly(f, 600, 450, 2.1, 42); m.walkTo(420, 2.1).voice('hey');
    dolly(780, 540, 1.2, 2.1); w(2.3);
    // Cake skids past crab, crab tracks it
    shot(1200, 700, 1.5); guest.tw({lx: -1, ly: -1}, .3).sfx('tweet');
    ck.rollTo(1280, 1.4, 'out'); pinch(guest, 2); m.face('oh'); f.face('gulp'); w(1.5);
    ck.moveTo(1280, 780, .55, 'in').tw({rot: 180}, .45); bump(1280, 820); w(.8);
    shot(1300, 720, 1.8); guest.tw({happy: 1}, .25).hop(1, 50, .55); w(1.0);
    // Crab hops under cake as a new shell / hat
    guest.hop(1, 90, .75); ck.attach(guest, 'top', {dy: -8, rot: false}).squash(.16);
    snd('pat'); guest.squash(.22).tw({happy: 1, pinch: 1}, .3);
    m.face('oh').arms('out'); f.face('star').voice('ooh'); hover(f, 2.2); w(1.6);
    music('together'); shot(1320, 650, 1.65);
    guest.moveTo(1550, G, 2.0).osc('rot', 6, 1.4, 2.0); ck.osc('rot', 8, 1.8, 2.0);
    pinch(guest); dolly(1450, 600, 1.4, 1.8); w(2.2);
    // Parade pose
    shot(1500, 680, 1.9); guest.tw({pinch: 1, ly: 0}, .3).sfx('tweet');
    shine(1500, 620); f.laugh(1.5); m.face('sus').arms('hips'); w(1.9);
    glance(m, 1.35); w(1.7);
    // Crab struts; cake wobbles as a shell
    music('teeter'); guest.moveTo(1200, G, 1.8).osc('rot', 5, 1.5, 1.8);
    ck.osc('rot', 10, 2, 1.8); m.face('oh').arms('out'); f.face('grin');
    dolly(1300, 620, 1.4, 1.6); w(2.0);
    // Negotiation — Miso points, crab refuses, Fizz schemes
    music('tiptoe'); shot(1100, 600, 1.35); m.walkTo(1150, 1.8).arms('point').voice('hey');
    guest.tw({lx: 1}, .35).hop(2, 48, .55); f.face('think').arms('think'); hover(f, 2.4); w(2.2);
    shot(1450, 680, 1.85); m.face('plead').arms('beg'); guest.tw({lx: -1, ly: 0}, .35);
    pinch(guest); w(1.6);
    m.shakeHead().face('determined').arms('out'); w(1.2);
    f.face('scheme').tw({tilt: 14}, .45).nod().voice('hmm'); m.look(f).face('oh'); w(1.6);
    // Failed grab — crab scuttles away with cake
    music('teeter'); shot(1400, 680, 1.6); m.tw({armR: 150}, .25).sfx('swish');
    guest.moveTo(1650, G, 1.1).hop(1, 35, .4); m.face('ouch'); f.face('oh'); w(1.4);
    guest.moveTo(1500, G, 1.0).tw({lx: -1}, .3); pinch(guest); w(1.2);

    // ——— Bubble cradle rescue ———
    E.mark('Bubble cradle'); music(null);
    shot(900, 480, 1.4); f.face('determined').tw({puff: .5, tilt: -8}, .65); snd('squeak', .42); w(1.0);
    f.look(ck).arms('point').voice('hmm'); m.look(f).face('oh').arms('hips'); w(1.4);
    sneeze(f, 2);
    b = wrap(ck, 185, 12, .55); music('float');
    ck.detach().layer(1700); guest.tw({happy: 0, ly: -1}, .3).sfx('tweet').hop(1, 42, .55);
    ck.moveTo(980, 360, 2.3, 'out2').tw({rot: 90}, 2.2);
    f.face('grin').look(ck); m.face('oh').look(ck).arms('reach');
    dolly(980, 380, 1.35, 2.2); hover(f, 3.0); w(2.5);
    // Crab watches sadly then cheers them on
    shot(1500, 720, 1.7); guest.tw({lx: -1, ly: 0}, .3).sfx('tweet'); pinch(guest); w(1.5);
    // Plate ready; guide the cradle
    pl = plate(960, G); shine(960, 790); snd('ting', .45); music('bake');
    shot(960, 520, 1.25); m.walkTo(660, 1.6).face('smile').arms('hold');
    ck.moveTo(960, 280, 2.1); fly(f, 1240, 390, 1.9, 35, {back: true});
    hover(f, 2.4); dolly(980, 420, 1.28, 1.9); w(2.3);
    // Align — rotate toward upright slowly
    music('teeter'); shot(960, 340, 1.65); ck.tw({rot: 110}, 1.4); m.face('gulp').look(ck);
    f.face('think').tw({tilt: 8}, .45); w(1.7);
    ck.tw({rot: 140}, 1.2); f.arms('point').nod(); m.nod().face('determined'); w(1.5);
    ck.tw({rot: 165}, 1.0); shine(960, 300); m.face('smile'); f.face('grin'); w(1.3);
    // Careful single hiccup
    shot(1200, 380, 1.9); f.face('gulp').jitter(3, .7); snd('squeak', .48); w(1.1);
    f.tw({puff: .8, tilt: -18}, .6); m.arms('cover').face('scared'); guest.tw({ly: -1}, .25); w(.85);
    f.face('ouch').tw({puff: 0, tilt: 18}, .1).voice('hic');
    spray(...f.anchor('mouth'), -1, 9, 360, 110); snd('pfft', .58, 1.25); w(.25);

    // ——— Lands fruit-down as Miso bows ———
    E.mark('Right side up'); music('sprinkle');
    burst(b);
    ck.arcTo(960, 735, 75, 1.2, {spin: 180, land: false});
    m.face('joy').tw({tilt: 24, armR: 32, armL: 32, sy: .86}, 1.0).look(ck);
    f.face('star').arms('cheer'); dolly(960, 550, 1.38, 1.15); w(1.4);
    ck.tw({rot: 180, y: 740}, .28); bump(960, 790); shine(960, 680);
    ck.fx('sparkle', {n: 18, r: 230, dur: 2.0}); snd('harp', .6); snd('tada', .55);
    m.tw({sy: 1, tilt: 0}, .55, 'back').face('smug').arms('hold').voice('tada');
    f.cheer(1.6); hover(f, 2.4); guest.tw({happy: 1, lx: -1}, .3).hop(2, 40, .55);
    shot(960, 560, 1.2); w(1.9);
    m.wave(1.0); f.wave(1.0); pinch(guest); w(1.7);
    // Confirm fruit is on the bottom
    shot(960, 720, 2.4); m.look(ck).face('grin').nod(); f.face('joy').voice('yay'); w(1.5);
    glance(m, 1.3); music('together'); w(1.8);
    // Close insert of perfect cake — fruit now on the plate
    shot(960, 690, 2.2); shine(960, 710); ck.fx('sparkle', {n: 10, r: 150, dur: 1.6}); w(2.1);
    shot(1100, 580, 1.35); m.face('happy').look(f); f.face('love').emote('heart'); w(1.8);
    guest.moveTo(1400, G, 1.3).sfx('tweet'); pinch(guest); w(1.5);
    m.cheer(1.2); f.cheer(1.1); hover(f, 1.5); w(1.6);

    // ——— Callback: cherry becomes crab's button; sunset share ———
    E.mark('One cherry button'); E.scene('pier', {time: 'sunset', tr: 'iris', trDur: .75});
    music('together');
    m = miso(480, 'happy'); f = fizz(1450, 530, 'happy');
    guest = crab(1320).set({happy: 1});
    pl = plate(860, G); ck = cake(860, 740).set({rot: 180});
    cherry = E.prop('cherry', 860, 670, {layer: 1250});
    shot(960, 580, 1.25); m.wave(.8); f.wave(.85); hover(f, 2.8); pinch(guest); w(1.8);
    dolly(960, 620, 1.45, 1.6); shine(860, 700); w(1.7);
    // All admire the perfect cake
    shot(860, 680, 2.0); m.face('yum').look(ck); f.face('yum').look(ck);
    guest.tw({ly: -1}, .3); w(1.8);
    m.voice('hum', {dur: 1.0}); f.emote('heart'); w(1.4);
    // Proud puff from Fizz
    shot(1400, 490, 1.9); f.face('smug').tw({puff: .95, tilt: -6}, .7).voice('hum', {dur: 1.2});
    snd('inflate', .45, 1.35); m.look(f).face('grin'); w(1.3);
    music(null); cherry.layer(1400);
    cherry.arcTo(1320, 800, 90, 1.25, {spin: 420, land: false}); snd('slideDown', .55);
    f.face('oh').look(cherry); m.face('oh').look(cherry); guest.tw({ly: -1}, .25);
    dolly(1240, 700, 1.55, 1.1); w(1.4);
    cherry.attach(guest, 'top', {dy: 28, rot: false}).squash(.14); snd('pat');
    guest.squash(.16).tw({happy: 1, ly: 0, pinch: 1}, .35).sfx('tweet');
    shot(1320, 740, 2.4); shine(1320, 765);
    E.fx('hearts', guest, {anchor: 'top', n: 7, s: .7});
    f.tw({puff: 0}, .4).face('love').voice('aww').arms('hug');
    m.face('joy').arms('cheer'); w(2.0);
    // Button admire
    shot(1320, 760, 2.8); guest.tw({pinch: 1}, .3).sfx('click'); blink(m); w(1.5);
    glance(m, 1.1); w(1.3);
    // Warm share at sunset
    music('bake'); shot(1000, 600, 1.18);
    m.walkTo(660, 1.4).look(ck).face('yum'); f.moveTo(1100, 590, 1.5).face('yum');
    guest.moveTo(1500, G, 1.4); hover(f, 2.5); w(1.8);
    m.tw({armR: 118}, .5).nod(); f.emote('heart').arms('hug');
    pinch(guest); E.fx('hearts', [960, 480], {n: 12, s: .8}); snd('harp', .5); w(2.0);
    shot(1080, 620, 1.38); m.laugh(1.25); f.laugh(1.35); guest.hop(2, 34, .55); w(1.7);
    glance(m, 1.15); w(1.4);
    m.face('happy').wave(.7); f.face('grin').wave(.75);
    guest.tw({pinch: 1, happy: 1}, .25).sfx('click');
    w(1.2);
    shot(1100, 600, 1.25); music('together');
    m.look(guest).face('love'); f.look(ck).face('yum'); guest.hop(1, 28, .5);
    E.fx('hearts', [1100, 520], {n: 8, s: .65}); w(2.2);
    m.laugh(1.2); f.laugh(1.3); guest.hop(2, 30, .5); w(2.0);
    shot(1000, 620, 1.3); m.face('happy').nod(); f.face('grin').wave(.8);
    guest.tw({happy: 1, pinch: 1}, .3); cherry.osc('rot', 8, 2, 1.5); w(2.5);
    music('bake'); m.look(ck).face('yum'); f.look(guest).face('love'); w(2.8);
    shine(860, 700); shine(1320, 760); w(2.0);
    m.wave(.7); f.wave(.7); pinch(guest); w(4.0);
    E.end(guest, {r: 235, hold: 1.4});
  },
};
