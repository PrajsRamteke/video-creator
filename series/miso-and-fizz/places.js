// The waterfront. Only the breeze, light, gulls, steam and big wheel are drawn live.
// All painted layers repeat on the engine's 3200-unit tile.
const { Path2D } = require('@napi-rs/canvas');

module.exports = function places(E, T) {
  const { hash, TAU, TILE } = T;
  const { ell, rr, poly, line, heart, vgrad, mixc, glow, twinkle, alpha } = T.K;
  const { sin, cos } = Math;
  const bounds = [-640, -150, 2560, 1230];
  const cream = '#fff8da', wood = '#b16652', pink = '#f56271', teal = '#36aaa9', gold = '#ffbf44';
  const pennants = [pink, '#ffbd47', '#55cac3', '#ff9561', '#a584d2'];
  const dusk = o => o.time === 'sunset';
  const at = (c, x, y, s = 1, a = 0) => {
    c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s);
    c.lineCap = c.lineJoin = 'round';
  };
  function path(c, d, fill, stroke, lw = 3) {
    const p = new Path2D(d);
    if (fill) { c.fillStyle = fill; c.fill(p); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(p); }
  }
  function box(c, x, y, w, h, color) {
    c.fillStyle = color; c.fillRect(x, y, w, h);
  }
  const band = (c, y, h, color) => box(c, -640, y, TILE, h, color);
  const dot = (c, x, y, r, col, stroke, lw) => ell(c, x, y, r, r, col, stroke, lw);
  const strip = (c, x, y, w, h, col) => rr(c, x, y, w, h, h / 2, col);
  const skyDay = ['#4ab6ef', '#81e0f6', '#fffcd6'];
  const skyDusk = ['#8561c8', '#fc8f9c', '#ffdf86'];

  function cloud(c, x, y, s, warm, flip = false) {
    at(c, x, y, s);
    if (flip) c.scale(-1, 1);
    const p = 'M-209 5Q-247-3-211-11L-181-14Q-173-54-125-47C-121-87-80-95-49-80C-9-177 121-128 111-65Q163-78 173-32Q216-38 219-11Q277-10 251 3Q193 12-209 5Z';
    path(c, p, warm ? '#ffa998' : '#c7f4ff');
    c.translate(-7, -9); path(c, p, warm ? '#ffdeae' : '#fffef0');
    path(c, 'M-144-44Q-111-48-100-33Q-75-62-32-43Q13-89 70-39Q95-48 111-30C82-27 81-9 53-20Q-53-18-125-20Z', warm ? '#ffd0a7' : '#eefcf7');
    strip(c, -255, 31, 163, 9, warm ? '#ffcfa0' : '#f4ffff');
    strip(c, -70, 31, 26, 9, warm ? '#ffcfa0' : '#f4ffff');
    c.restore();
  }
  function sky(c, t, o, cam) {
    const warm = dusk(o);
    box(c, 0, 0, 1920, 1080, vgrad(c, -70, 760, warm ? skyDusk : skyDay));
    const x = (warm ? 1040 : 595) - 0.06 * (cam.cx - 960), y = (warm ? 337 : 138) - 0.06 * (cam.cy - 540);
    glow(c, x, y, 435, '#fffad5', 0.78);
    dot(c, x, y, warm ? 106 : 77, '#fff8be');
    dot(c, x, y - 3, warm ? 97 : 70, '#fffde0');
    for (let i = 0; i < 5; i++) {
      const bx = (i * 587 + t * (11 + 3 * i)) % 2800 - 415 - 0.1 * (cam.cx - 960);
      cloud(c, bx, [308, 225, 331, 162, 259][i] - 0.1 * (cam.cy - 540), [1, 0.94, 0.63, 0.86, 1.35][i], warm, i % 2);
    }
  }
  function gulls(c, t, x, y, scale, col) {
    at(c, x, y, scale);
    for (let i = 0; i < 3; i++) {
      at(c, i * 68, i === 1 ? -27 : 10, i === 0 ? 1 : 0.74);
      const h = -6 + 13 * sin(t * 4 + i * 1.8);
      path(c, 'M-24 ' + h + 'Q-9 ' + (h - 5) + ' 0 4Q7 ' + (h - 5) + ' 18 ' + h, null, col, 4.6);
      c.restore();
    }
    c.restore();
  }
  function yacht(c, x, y, s, color) {
    at(c, x, y, s);
    line(c, [[0, -7], [0, -139]], '#7095ad', 4);
    path(c, 'M-5-127L-65-28Q-40-36-5-24Z', cream);
    path(c, 'M-38-72L-52-49L-5-48L-5-72Z', color);
    path(c, 'M5-109Q36-86 48-25L5-25Z', '#ffffff');
    path(c, 'M-70-19L62-19Q53-2 42 0H-51Z', color);
    strip(c, -72, -21, 139, 7, cream);
    poly(c, [[0, -140], [34, -133], [0, -122]], color);
    c.restore();
  }
  function town(c, base, count, scale, sunset, seed = 0) {
    const walls = sunset ? ['#ef8996', '#f5a691', '#ffcf93', '#df92ad'] : ['#ffe0b7', '#feeedd', '#ffd6c5', '#a1e3e5'];
    const roofs = sunset ? ['#be6e95', '#a05e9b', '#d57485'] : ['#fa9885', '#f1ae7e', '#82c4d9'];
    for (let i = 0; i < count; i++) {
      const k = seed + i * 27, s = scale * (0.7 + 0.6 * hash(k + 7));
      const x = -640 + (i + 0.5) * TILE / count, y = base + sin(i * TAU * 2 / count) * scale * 46 + 60 * hash(k + 11) * scale;
      at(c, x, y, s);
      const col = roofs[(i + seed) % 3], shade = mixc('#3f5890', col, 0.7);
      const roofHeight = 35 + 28 * hash(k + 5);
      rr(c, -67, -93, 134, 265, 8, walls[(i + seed) % 4]);
      box(c, 18, -93, 49, 264, '#63578929');
      if (i % 2) rr(c, -49, -136, 18, 43, 4, walls[(i + seed) % 4]);
      poly(c, [[-75,-87], [-49,-87-roofHeight], [36,-87-roofHeight], [76,-87]], col);
      poly(c, [[19,-87], [36,-87-roofHeight], [76,-87]], shade);
      for (const dx of [-50, -20, 36]) {
        rr(c, dx, -68, 14, 25, 6, shade);
        rr(c, dx, -22, 14, 25, 6, sunset ? '#ffe3a1' : shade);
      }
      if (i % 3 === 1) {
        strip(c, -67, -43, 78, 9, '#fff4cc');
        for (let j = 0; j < 5; j++) dot(c, -60 + j * 14, -47, 9, sunset ? '#d47681' : '#74cfab');
      }
      c.restore();
    }
  }
  function lighthouse(c, x, y, s, warm) {
    at(c, x, y, s);
    const red = warm ? '#db6578' : '#ff7561', ink = warm ? '#784b86' : '#427f9d';
    path(c, 'M-75 0L-44-268H44L75 0Z', '#fff9d8', ink, 4);
    path(c, 'M-57-165L-49-226H49L57-165Z M-69-52L-62-111H62L69-52Z', red);
    path(c, 'M15-268H44L75 0H22Z', '#68538833');
    for (const h of [-237,-141,-84]) dot(c, -12, h, 10, ink, '#ffe8ac', 4);
    rr(c, -22, -44, 44, 65, 19, ink, '#ffdb8e', 5);
    rr(c, -45, -337, 90, 74, 9, ink);
    rr(c, -37, -331, 74, 59, 7, '#ffe88f');
    for (const dx of [-17, 17]) line(c, [[dx,-331],[dx,-272]], ink, 4);
    path(c, 'M-63-334Q-44-379 0-382Q44-380 63-334Z', red, ink, 4);
    line(c, [[0, -382], [0,-417]], ink, 4);
    path(c, 'M0-423Q40-433 68-414Q44-411 0-398Z', red);
    strip(c, -66, -342, 132, 12, ink);
    rr(c, -65, -287, 130, 29, 5, null, ink, 5);
    for (const dx of [-47,-23,0,23,47]) line(c, [[dx,-287],[dx,-258]], ink, 3);
    strip(c, -72, -264, 144, 12, ink);
    glow(c, 0, -305, warm ? 90 : 50, '#fffdba', 0.9);
    c.restore();
  }
  function bay(c, o) {
    const warm = dusk(o);
    for (let i = 0; i < 10; i++) {
      const x = -640 + i * 320, s = 0.45 + hash(i) * 0.55;
      ell(c, x, 541, 370 * s, 200 * s, warm ? '#ffac9b' : '#a7e5e1');
      ell(c, x + 130, 550, 312 * s, 137 * s, warm ? '#f39993' : '#85dcd6');
    }
    town(c, 514, 38, 0.85, warm);
    band(c, 520, 920, vgrad(c, 520, 840, warm ? ['#ffb388','#f4818b','#aa68a0'] : ['#63d6e8','#43c8de','#179ecf']));
    band(c, 519, 5, '#fff7cf');
    for (let i = 0; i < 100; i++) {
      const x = -631 + hash(i) * 3080, y = 530 + hash(i+1) * 242;
      strip(c, x, y, 16 + 87 * hash(i+9), 3 + 4 * hash(i+13), i % 3 ? '#fffacf8c' : '#6b6cb52b');
    }
    for (let i = 0; i < 18; i++) {
      const x = (warm ? 1040 : 588) + 120 * hash(350+i) - 150, w = 24 + hash(i) * 194;
      strip(c, x, 525 + i * 8, w, 7, '#fff5aaa8');
    }
    yacht(c, 821, 580, 0.7, pink);
    yacht(c, 1257, 552, 0.44, '#ffb74f');
    yacht(c, -312, 598, 1.06, teal);
    band(c, 278, 357, vgrad(c, 276, 594, ['#fffaf000', '#fffbeb47']));
  }
  function bunting(c, x, y, span, sag, n) {
    const Y = t => y + sag * (1 - (2*t-1)**2);
    const rope = Array.from({length: n*2+1}, (_, i) => [x + i * span / (n*2), Y(i/(n*2))]);
    line(c, rope, '#a56d638a', 5);
    line(c, rope, cream, 3);
    for (let i = 0; i < n; i++) {
      const p = (i + 0.5) / n;
      at(c, x + p * span, Y(p), span / n / 100, Math.atan(4*sag*(1-2*p)/span));
      path(c, 'M-36 0Q-21 44 0 73Q20 46 36 0Z', pennants[i%5]);
      path(c, 'M-34 4L-24 6L0 73Q-22 43-34 4', '#b5405d22');
      if (!(i%3)) heart(c, 0, 22, 12, cream);
      c.restore();
    }
  }
  function blooms(c, x, y, size, n, col) {
    at(c, x, y, size);
    for (let i = 0; i < n; i++) {
      const a = i * TAU/n;
      ell(c, cos(a)*13, sin(a)*13, 12, 10, col, null, 0, a);
    }
    dot(c, 0, 0, 9, gold); dot(c, -2, -3, 4, '#ffe89a');
    c.restore();
  }
  function planter(c, x, y, s, col = '#d77757') {
    at(c, x, y, s);
    const colors = ['#f7ffb7', '#f77a85', '#fff8f2', '#ffd352'];
    ell(c, 4, 0, 85, 9, '#722d512d');
    rr(c, -60, -68, 120, 69, 18, col, wood, 3);
    box(c, -60, -61, 120, 20, '#82393638');
    rr(c, -70, -76, 140, 24, 9, mixc(col, cream, 0.18), wood, 3);
    heart(c, 0, -24, 14, cream);
    for (let i = 0; i < 13; i++) {
      const px = i * 12 - 72;
      ell(c, px, -101, 15 + i % 12, 32 + 22*hash(i+17), ['#4ea37e','#88cc66','#51b894'][i%3], null, 0, px / 50);
    }
    for (let i = 0; i < 8; i++) blooms(c, (i*19 - 66), -100 - i%2 * 42 - hash(i)*15, 0.72 + hash(73+i)*0.5, 6, colors[i%4]);
    c.restore();
  }

  // Whitewashed, round-arched window and shell pink tiles at the bakery.
  function jar(c, x, y, s, flavor, jam = false) {
    at(c, x, y, s);
    rr(c, -39, -92, 78, 92, 18, '#fffde9', '#c68e78', 3);
    rr(c, -34, -72, 68, 67, 14, flavor);
    if (!jam) {
      for (let i = 0; i < 8; i++) {
        const bx = -22 + i % 3 * 21 + hash(i)*4, by = -18 - 19 * Math.floor(i / 3);
        dot(c, bx, by, 11, '#eea14a', '#d98642', 1);
        for (const dx of [-4, 4]) dot(c, bx + dx, by + dx*0.5, 2.5, wood);
      }
    }
    rr(c, -34, -98, 68, 15, 6, jam ? pink : '#f1a456', wood, 3);
    if (jam) {
      for (let i = 0; i < 7; i++) rr(c, -38 + i*11, -94, 12, 20, 5, i%2 ? cream : '#ff747b');
      dot(c, 0, -41, 19, cream); heart(c, 0, -40, 12, pink);
    } else dot(c, 0, -105, 10, gold, wood, 2);
    strip(c, -29, -63, 7, 30, '#ffffff80');
    c.restore();
  }
  function globeLamp(c, x, y, s) {
    at(c, x, y, s);
    box(c, -5, -585, 10, 542, '#a16952');
    rr(c, -23, -64, 46, 40, 10, '#bd7153', '#955259', 3);
    glow(c, 0, 3, 163, '#fff7b5', 0.75);
    dot(c, 0, -1, 30, '#fffdcd');
    path(c, 'M-70 0Q-56-55 0-55Q56-55 70 0Z', '#f68657', '#b55a4e', 4);
    path(c, 'M-46-13Q-36-37-12-40', null, '#ffda8b', 9);
    strip(c, -76,-7,152,14, '#ffc967');
    c.restore();
  }
  function bakeryWindow(c, o) {
    const warm = dusk(o), pane = 'M571 445V244C571-34 1349-34 1349 244V445Z';
    path(c, pane, '#ebbb91', '#efb388', 77);
    path(c, pane, '#fffeed', '#fffae0', 54);
    c.save(); c.clip(new Path2D(pane));
    box(c, 552, 0, 815, 510, vgrad(c, 8, 338, warm ? skyDusk : skyDay));
    glow(c, 793, warm ? 229 : 154, 207, '#fffabf', 1);
    dot(c, 793, warm ? 229 : 154, 46, '#fffed5');
    cloud(c, 1074, 190, 0.62, warm); cloud(c, 647, 232, 0.45, warm);
    at(c, 516, 81, 0.478); bay(c, o); lighthouse(c, 1430, 520, 0.88, warm);
    c.restore();
    for (const x of [607, 774, 1130]) poly(c, [[x,438],[x+234,19],[x+295,19],[x+61,438]], '#ffffe235');
    box(c, 550, 0, 820, 450, '#ffffe033');
    c.restore();
    path(c, pane, null, '#e6aa7c', 10);
    line(c, [[960,38],[960,448]], '#fffce6', 24);
    line(c, [[565,224],[1355,224]], '#fffce6', 17);
    // Tied curtains, piped seams and a heart-shaped button.
    for (const dir of [-1,1]) {
      at(c, 960, 0); c.scale(dir, 1);
      path(c, 'M485-26H155Q236 171 379 273Q338 334 310 423Q365 453 392 424Q414 454 464 424Q517 458 543 421Q492 341 464 273Q484 215 485-26Z', '#fc8586', '#d7656a', 5);
      path(c, 'M216-4Q271 132 387 242Q303 114 288-3M425 277Q470 393 462 422Q449 444 428 438Z', '#e76772');
      path(c, 'M317-24Q334 66 394 159M376 318Q348 359 342 395', null, '#ffb099', 17);
      rr(c, 368, 262, 102, 30, 12, gold, wood, 3);
      heart(c, 377, 277, 26, '#ffdb60', '#c37947', 4);
      heart(c, 373, 271, 12, '#fff9a8');
      c.restore();
    }
    rr(c, 486, 437, 948, 33, 15, cream, '#d19875', 4);
    strip(c, 496, 443, 893, 9, '#fff');
  }
  function oven(c, x, y) {
    at(c, x, y);
    rr(c, -166, -275, 332, 273, 27, '#ef7e63', '#ba5353', 6);
    rr(c, -151,-257,302,219,29, '#ffb07c', '#c9594f', 4);
    rr(c, -129,-198,258,140,38, '#b95e55', cream, 6);
    rr(c, -114,-184,228,110,25, vgrad(c,-182,-75,['#84465a','#e57b52','#ffce6c']));
    for (const j of [-1,0,1]) {
      ell(c, j*65, -109, 31, 19, '#ffca65');
      for (const k of [-1,0,1]) ell(c, j*65+k*12, -118, 3, 7, '#de8258', null, 0, 0.4);
    }
    strip(c,-114,-100,228,9,'#f1a77f');
    for (const j of [-1,1]) {
      dot(c, 111*j, -229, 19, '#ffe9bb', wood, 3);
      line(c, [[111*j,-230],[111*j+7,-240]], '#c47754', 5);
    }
    strip(c,-74,-235,148,19, '#a85a52');
    strip(c,-74,-240,148,16, '#fff4bb');
    c.restore();
  }
  function cookbooks(c, x, y) {
    at(c, x, y);
    for (const [dx, h, color, angle] of [[0,116,teal,0],[46,142,'#e55b60',0],[90,123,gold,0],[133,129,'#6997bf',0.22]]) {
      at(c,dx,0,1,angle);
      rr(c, -20, -h, 40, h, 7, color,'#a56659',2.5);
      for (const top of [-h+13,-h+23,-18]) strip(c,-18,top,36,5,cream);
      heart(c,0,-h*0.46,11,cream);
      c.restore();
    }
    c.restore();
  }
  function whiskAndSpoons(c, x, y) {
    at(c,x,y);
    for (let i=0;i<3;i++) {
      at(c,53*i,0,1,[0.01,-0.05,0.08][i]);
      rr(c,-8,0,16,65,8,'#ebac70',wood,3);
      dot(c,0,10,4,'#ffe0a2');
      if (i===1) {
        for (const w of [7,18]) ell(c,0,84,w,31,null,'#6b9caa',4);
        strip(c,-11,47,22,9,teal);
      } else {
        ell(c,0,78,i?17:21,i?20:27,'#e99963',wood,3);
        ell(c,-2,75,10,16,'#cc7953');
      }
      c.restore();
    }
    c.restore();
  }
  function kitchen(c, o) {
    const wall = vgrad(c, -140, 590, ['#ffe1ad','#fff1c5','#f6c394']);
    band(c, -360, 1300, wall);
    for (let x=-608; x<2560; x+=64) box(c, x, -360, 29, 891, '#f9ab7a21');
    for (let i=0; i<20; i++) for (const y of [-120, 45, 210, 375]) heart(c, -530+160*i, y, 11, '#f3ac783a');
    band(c, 311, 215, '#b3e9db');
    for (let i=0; i<40; i++) {
      for (let j=0; j<4; j++) rr(c, -638+80*i, 313+j*54, 76, 50, 8, (j+i)%3 ? '#d2f4e4' : '#f1ffe4');
    }
    band(c, 299, 15, '#82ccba');
    bakeryWindow(c, o);
    band(c, 678, 800, vgrad(c, 690, 1130, ['#e99477','#ffdfaa','#ffefc4','#fdc392']));
    const projected = (x,y) => 960 + (x-960)*(y-190)/(734-190);
    for (let j=0, y=734; j<7; j++) {
      const h = 42 + 17*j;
      c.save(); c.beginPath(); c.rect(-640,y,TILE,h); c.clip();
      for (let i=0; i<16; i++) {
        const x = -640+200*i;
        if ((i+j)%2) poly(c, [[projected(x,y),y],[projected(x+200,y),y],[projected(x+200,y+h),y+h],[projected(x,y+h),y+h]], '#e68f7034');
      }
      c.restore();
      band(c, y, 3, '#fffae36b'); y+=h;
    }
    band(c, 486, 242, '#75bfad');
    band(c, 703, 35, '#ad795e');
    band(c, 730, 13, '#bf7e5b');
    band(c, 742, 13, '#b8595340');
    for (let i=0; i<16; i++) {
      const x = -632+i*200;
      rr(c, x, 513, 186, 186, 14, '#ace6c8', '#58aba0', 4);
      rr(c, x+12, 527, 162, 155, 12, '#8bdbc0', '#d1f5d4', 5);
      rr(c, x+58, 541, 70, 15, 8, '#d87b54', '#b47550', 2);
      strip(c,x+58,538,70,11,'#ffe48a');
    }
    band(c, 469, 44, wood);
    band(c, 470, 27, '#e59962');
    band(c, 469, 9, '#fff0bb');
    oven(c, 213, 736);
    // Wooden shelves with cookies, copper bowls, jams and flowers.
    for (const x of [-485, 0, 1460, 1980]) {
      rr(c,x,183,429,32,12,'#ad654c');
      rr(c,x-2,180,433,21,9,'#e49360');
      strip(c,x,181,425,6,'#ffd595');
      for (const dx of [26,363]) rr(c,x+dx,208,33,31,10,'#ba7157');
      if (x===0) cookbooks(c,145,180);
      for (let j=0; j<4; j++) {
        if (x===0 && (j===1 || j===2)) continue;
        jar(c, x+55+j*103, 179, j===0 || j===3 ? 1.15 : 0.85, ['#ffe2ad','#ffac4f','#ec5d72','#ba7ace'][j], x===1460 || j===1 || j===2);
      }
    }
    whiskAndSpoons(c,1631,209);
    for (const x of [-290, 560, 1365, 2154]) planter(c, x, 463, 0.88, '#dd775d');
    for (const x of [-113, 716, 1206, 1934]) jar(c, x, 465, 0.75,'#e97988', true);
    // Teapot with double curved spout.
    at(c,198,465);
    path(c,'M66-89C148-125 153-31 68-39',null,'#df7258',22);
    path(c,'M-60-67Q-83-62-104-113L-136-110Q-106-88-103-47Q-95-23-68-20Z','#ef8661',wood,4);
    path(c,'M-69-2Q-97-32-62-97Q0-130 62-97Q97-32 69-2Z','#f98b64',wood,4);
    heart(c,0,-46,29,cream); strip(c,-68,-106,136,17,'#ffcf66');
    dot(c,0,-123,14,'#e96a58',wood,3);
    c.restore();
    for (const dx of [1545, 1645, 1742]) jar(c,dx,464,dx===1645 ? 1.14 : 1.04,'#ffe5a2');
    for (const x of [-535, 449, 1471, 2440]) globeLamp(c,x,92,0.95);
    poly(c, [[699,466],[939,466],[455,1040],[31,1040]], vgrad(c,482,1040,['#fffad935','#fff8ce46','#fffacf00']));
    poly(c, [[963,466],[1290,466],[912,1040],[516,1040]], vgrad(c,482,1040,['#fffad935','#fff8ce46','#fffacf00']));
    if (dusk(o)) {
      band(c,-360,1800,'#ed54582d');
      for (const x of [449,1471]) glow(c,x,118,272,'#ffffa2',0.44);
    }
  }
  function steam(c,t) {
    for (let i=0;i<3;i++) {
      const u = (t*0.48+i/3)%1;
      at(c, 82 + 9*sin(7*u), 354-106*u, 0.8+u/3);
      path(c,'M0 0C23-21-27-16 3-40', null, alpha('#ffffff',sin(Math.PI*u)*0.72), 8);
      c.restore();
    }
    for (let i=0;i<26;i++) {
      const x = 325 + hash(i+83)*1030 + 40*sin(t*0.4+i), y = 800-(hash(i+5)*566+t*16)%571;
      dot(c, x, y, 2+2*hash(i), alpha('#fffde0', 0.3+0.28*sin(i+t*2.5)));
    }
  }
  E.defPlace('bakery', { bounds, layers: [{d:1, draw:kitchen}], live:steam });

  // The wheel turns slowly on the wharf. Gondolas stay vertical on their pins.
  function wheel(c, t, warm) {
    at(c, 324, 276);
    const rim = warm ? '#c46492' : '#ff9b86', strut = warm ? '#935c99' : '#5eaecc';
    for (const r of [169,191]) dot(c,0,0,r,null,rim,6);
    for (let i=0; i<12; i++) {
      const a = i*TAU/12 + t*0.105;
      const x = cos(a)*190, y = sin(a)*190;
      line(c,[[0,0],[x,y]],strut,4);
      line(c,[[x,y],[cos(a+TAU/24)*169,sin(a+TAU/24)*169],[cos(a+TAU/12)*190,sin(a+TAU/12)*190]],rim,3);
      dot(c,cos(a+TAU/24)*169,sin(a+TAU/24)*169,6,'#ffec93');
      at(c,x,y);
      const col = [pink, gold, teal, '#b080c9'][i%4];
      rr(c,-23,2,46,39,12,cream,rim,4);
      rr(c,-26,19,52,25,10,col);
      strip(c,-29,-2,58,10,col);
      dot(c,0,1,5,strut);
      heart(c,0,32,7,cream);
      c.restore();
    }
    dot(c,0,0,36,'#ffc362',cream,6);
    heart(c,0,1,22,'#ff7d83');
    c.restore();
  }
  function wharf(c,o) {
    const warm=dusk(o);
    bay(c,o);
    line(c,[[212,520],[324,276],[436,520]],warm ? '#9b668f':'#5395ae',20);
    line(c,[[216,520],[324,276],[440,520]],cream,9);
    lighthouse(c,1570,499,0.94,warm);
    for (const x of [324,1580]) {
      c.save(); c.beginPath(); c.rect(x-268,431,537,83); c.clip();
      for (let i=0;i<14;i++) {
        const xx = x-225+35*i;
        ell(c,xx,502,26+hash(i)*22,20+hash(i+31)*32,warm ? '#c8798c':(i%2?'#6bcbbc':'#54b6a7'));
      }
      c.restore();
      rr(c,x-259,510,534,28,12,warm?'#bc6797':'#559ab0');
      strip(c,x-261,507,544,10,'#ffe7bb');
      for(let j=0;j<4;j++) {
        const px=x-237+j*146;
        strip(c,px,544+6*(j%2),77+hash(j)*64,7,warm?'#b7608f66':'#288fa944');
      }
    }
    // Boardwalk planks and worn highlights.
    band(c,719,750,vgrad(c,719,1100,warm ? ['#ffa875','#ed9867','#ba6877']:['#ffd288','#ffc07c','#ec8a60']));
    for (let i=0,y=719;i<10;i++) {
      const h=28+i*11;
      band(c,y,4,'#a5575468');
      band(c,y+4,4,'#fff5bc88');
      for (let j=0;j<5;j++) {
        const x=-640+640*j+(i%2 ? 394 : 78);
        box(c,x,y,4,h,'#ac5b564d');
        for (const dx of [-19,23]) dot(c,x+dx,y+0.55*h,3,'#ad5b56aa');
        for (let k=0;k<3;k++) strip(c,x+38+hash(j*7+i*18+k)*291,y+(0.28+0.22*k)*h,68+hash(i+k)*134,5,'#fff5bc54');
      }
      y+=h;
    }
    for (let i=0; i<5; i++) {
      const x=-569+i*640;
      path(c,'M'+x+' 594q320 167 640 0',null,'#bc7460',17);
      path(c,'M'+x+' 589q320 167 640 0',null,'#ffe29e',10);
    }
    for (let i=0;i<5;i++) {
      const x=-569+i*640;
      ell(c,x+24,738,101,10,'#ae636040');
      rr(c,x-31,529,62,214,13,'#c57d58','#ac6756',4);
      strip(c,x-25,539,14,193,'#e7a164');
      ell(c,x,530,34,10,'#ffe098',wood,3);
      for(let j=0;j<3;j++) rr(c,x-38,571+13*j,76,14,6,'#ffe3a6','#c28458',2);
    }
    if (warm) band(c,-360,1800,'#ee52642b');
  }
  function harbour(c,t,o) {
    wheel(c,t,dusk(o));
    for (let i=0;i<25;i++) {
      const x = -423 + hash(i+5)*2750 + 12*sin(i+t*1.7), y = 549 + hash(i)*146;
      const phase = ((x+569)%640+640)%640;
      if (phase<76 || phase>564 || Math.abs(y-594-334*phase/640*(1-phase/640))<23) continue;
      const a = sin(i+t*2.4);
      ell(c,x,y,13+10*a,3,'#ffffffad');
      if (a>0.4) twinkle(c,x+3,y,(a-0.4)*22,'#fffdee');
    }
    gulls(c,t,(t*68+705)%2480-260,170+38*sin(t*0.38),0.91,dusk(o)?'#a25788':'#579cba');
  }
  E.defPlace('pier',{ bounds,sky,layers:[{d:1,draw:wharf}],live:harbour });

  // A striped awning, picture sign, shop window and upstairs shutters.
  function shop(c,x,w,wall,trim,accent,sign) {
    at(c,x,733,w/900);
    const h=sign===2 ? 1040 : 1550;
    box(c,-450,-h,900,h,wall);
    if (sign===2) {
      path(c,'M-493-995Q-338-1160-309-1320H309Q338-1160 493-995Z',trim,'#795688',10);
      strip(c,-348,-1335,696,42,'#c797c6');
      strip(c,-511,-1021,1022,42,'#885a95');
      dot(c,0,-1160,111,cream,'#795688',10);
      dot(c,0,-1160,88,'#ffe1a2');
      line(c,[[0,-1230],[0,-1160],[57,-1123]],'#885a95',13);
      dot(c,0,-1160,17,pink);
    }
    for (const y of [-998,-621,-53]) {
      box(c,-450,y,900,35,'#a4505325');
      box(c,-450,y,900,22,cream);
    }
    for (const dx of [-414,391]) {
      rr(c,dx,-945,28,939,8,cream);
      rr(c,dx+16,-945,13,939,6,'#ce8a7938');
    }
    for (const dx of [-200,200]) {
      at(c,dx,-673);
      rr(c,-110,-263,220,261,105,cream);
      rr(c,-99,-248,198,241,93,'#9ddfe8');
      box(c,-99,-140,198,140,'#9ddfe8');
      line(c,[[0,-240],[0,-3]],cream,14);
      line(c,[[-96,-142],[96,-142]],cream,13);
      for (const side of [-1,1]) {
        at(c,side*143,-85);
        rr(c,-32,-92,64,190,10,trim);
        for(let j=0;j<7;j++) strip(c,-25,-78+23*j,50,11,'#ffffff55');
        c.restore();
      }
      rr(c,-130,-19,260,38,8,accent);
      for(let i=0;i<13;i++) {
        dot(c,-112+i*19,-20,16,i%2?'#63af7e':'#89cc77');
        if(i%2) blooms(c,-110+i*19,-33,0.68,5,i%3 ? '#fff5d1':'#ff8583');
      }
      c.restore();
    }
    const glass = vgrad(c,-465,-58,['#5d9cbb','#96dce7','#dff8ef']);
    for (const [dx,ww] of [[-370,424],[83,271]]) {
      rr(c,dx,-469,ww,dx<0?393:460,25,trim,cream,8);
      rr(c,dx+18,-440,ww-36,335,17,glass);
      for(const k of [0,1]) poly(c,[[dx+40+70*k,-105],[dx+151+70*k,-439],[dx+185+70*k,-439],[dx+74+70*k,-105]],'#ffffff33');
      if (dx<0) {
        for(const hy of [-143,-239]) {
          for(let i=0;i<4;i++) {
            at(c,dx+62+i*99,hy);
            if (sign===0) {
              ell(c,0,-22,41,26,'#fab865','#c8844e',3);
              for (let k=-1;k<=1;k++) ell(c,18*k,-35,5,11,'#ffe4a3',null,0,0.6);
            } else {
              rr(c,-30,-39,60,39,10,cream);
              strip(c,-32,-41,64,14,accent);
              heart(c,0,-14,11,trim);
            }
            c.restore();
          }
          box(c,dx+15,hy,ww-30,14,cream);
        }
        box(c,dx+18,-440,ww-36,335,'#aff0f226');
        box(c,dx+202,-458,18,354,trim);
      } else {
        line(c,[[dx+43,-233],[dx+43,-171]],trim,32);
        line(c,[[dx+43,-233],[dx+43,-171]],'#ffc866',21);
        dot(c,dx+43,-235,9,cream);
      }
    }
    // The hem casts a shadow on the glass.
    box(c,-402,-544,804,189,'#743c6424');
    for (let j=0;j<11;j++) {
      const color=j%2?cream:accent;
      const x=-463+84*j, top=(x+42)*0.81;
      poly(c,[[top-35,-555],[top+35,-555],[x+85,-433],[x,-433]],color);
      rr(c,x,-456,84,84,33,mixc(color,'#953859',0.15));
      box(c,x,-460,84,39,color);
      strip(c,x+16,-398,52,7,'#fff6e075');
    }
    strip(c,-388,-565,776,20,cream);
    // No lettering, only a pastry or daisy.
    at(c,0,-540);
    ell(c,0,0,143,79,cream,trim,10);
    if (sign===0) {
      path(c,'M-92 29Q-88-22-48-23Q-2-70 44-23Q90-24 93 30Q88 42 50 23Q0 43-56 22Q-94 53-92 29Z','#f3a756','#bf6f4b',5);
      for (const dx of [-38,38]) ell(c,dx,-1,6,26,'#ffed9a',null,0,-dx/83);
      heart(c,0,-11,21,pink);
    } else blooms(c,0,0,2.2,7,accent);
    c.restore();
    c.restore();
  }
  function orangeTree(c,x,y,s) {
    at(c,x,y,s);
    ell(c,20,0,165,12,'#b1665833');
    path(c,'M-42 0Q-2-110-21-238L-72-298L-10-257L22-335L12-196L69-247L18-171Q6-107 41 0Z','#bd7758');
    for(let i=0;i<13;i++){
      const a=i*TAU/13;
      const px=114*cos(a), py=-344+119*sin(a);
      dot(c,px,py,85+hash(i)*20,py>-289?'#43aa8f':'#75c880');
    }
    dot(c,-7,-343,153,'#75c880');
    for(let i=0;i<28;i++){
      const px=hash(i+8)*304-152, py=-385+hash(i+15)*155-105;
      ell(c,px,py,21,11,i%3?'#99df7c':'#59b985',null,0,hash(i)*2-1);
      if (!(i%4)) {
        dot(c,px,py+19,22,'#fda246');
        dot(c,px-4,py+14,16,'#ffce4c');
        dot(c,px-9,py+9,5,cream);
      }
    }
    c.restore();
  }
  function lane(c) {
    band(c,693,800,vgrad(c,710,1180,['#f4b787','#ffdeb0','#ffe9c5','#efb786']));
    band(c,677,43,'#eaaa80');
    band(c,680,8,cream);
    for(let i=0;i<16;i++) {
      rr(c,-640+200*i,727,199,37,6,'#ffefd4','#e4ac80',2);
      rr(c,-640+200*i,756,199,14,5,'#d7927a');
      for(let j=0;j<8;j++) {
        const w=104+87*hash(i+j);
        const x=-638+i*200+(j%2)*75, y=787+j*68;
        rr(c,x,y,w,37,16,j%2?'#fff1cc':'#f9c38860');
        strip(c,x+16,y+3,w*0.4,6,'#ffffff44');
      }
    }
    shop(c,114,942,'#ffda94','#55bbb3','#f97476',0);
    shop(c,1798,860,'#ffbfad','#4cacc2','#6ed1d6',1);
    shop(c,2372,315,'#e6caf9','#9584bd','#ffb955',2);
    orangeTree(c,1393,740,0.95);
    orangeTree(c,-405,747,0.9);
    for(const x of [488,578,1355,1446,2130]) planter(c,x,743,0.84);
    bunting(c,498,9,974,100,12);
    band(c,-350,1110,'#fff6e924');
  }
  E.defPlace('lane',{bounds,sky,layers:[{d:0.32,draw:bay},{d:1,draw:lane}]});

  // Horizon, ridge tiles and high clouds travel at different speeds.
  function upperTown(c,o) {
    at(c,0,79,1); bay(c,o); c.restore();
    town(c,731,27,1.34,dusk(o),5);
    town(c,781,15,2.15,dusk(o),18);
    band(c,245,700,vgrad(c,245,830,['#fdfffc00','#fff7cf4c']));
  }
  function rooftop(c) {
    for (const x of [-420,223,1810,2199]) {
      rr(c,x-69,436,138,312,4,'#d8826f','#b16562',5);
      box(c,x-64,436,94,299,'#efad81');
      for(let j=0;j<6;j++){
        strip(c,x-57+(j%2)*31,505+31*j,37,17,'#e89374');
        strip(c,x-64,488+31*j,131,4,'#b5615b40');
      }
      rr(c,x-87,422,174,56,11,'#c9625d','#b66159',5);
      strip(c,x-81,429,157,15,'#ffbf8e');
    }
    band(c,710,732,'#db6357');
    for (let j=8;j>=0;j--) {
      const w=128, y=714+82*j;
      for (let i=-1;i<26;i++) {
        const x=-640+w*i+64*(j%2);
        const color=mixc('#ffad75','#f27363',hash(i+j*12)*0.65);
        rr(c,x,y-31,w,124,46,color,'#db6357',5);
        strip(c,x+18,y+8,15,52,'#ffce8772');
        rr(c,x+38,y+73,49,9,4,'#efa0647f');
      }
    }
    band(c,701,17,'#b35953');
    for(let i=0;i<16;i++){
      rr(c,-640+200*i,651,200,59,15,'#fe9b6f','#cd6550',4);
      strip(c,-630+200*i,657,160,14,'#ffdc90');
    }
  }
  function highHorizon(c,o) {
    at(c,0,284,1);
    bay(c,o);
    town(c,710,30,1.27,dusk(o),9);
    town(c,760,18,1.92,dusk(o),6);
    band(c,712,540,'#afdfea');
    band(c,340,680,vgrad(c,340,810,['#ffffee00','#f9fff1a0']));
    c.restore();
  }
  function highClouds(c,o) {
    const warm=dusk(o);
    cloud(c,25,748,1.61,warm);
    cloud(c,1515,632,0.62,warm,true);
    cloud(c,2320,517,1.5,warm);
    cloud(c,632,499,0.48,warm);
    // A bank of softly lit cumulus. Draw the overlap on both edges of the tile.
    for (let j=0;j<3;j++) {
      const col = (warm?['#fca599','#ffdab3','#ffebc3']:['#cbf2fb','#fffef2','#ebf9ff'])[j];
      for(let i=-2;i<18;i++) {
        const n=(i+16)%16+j*28;
        const x=-640+200*i+47*j, y=1036+j*97+80*hash(n+13);
        const w=162+148*hash(n), h=137+140*hash(n+4);
        ell(c,x,y,w,h,col);
      }
      band(c,1119+97*j,371,col);
    }
  }
  E.defPlace('roof',{bounds,sky,layers:[{d:0.39,draw:upperTown},{d:1,draw:rooftop}]});
  E.defPlace('aloft',{bounds,sky,noShadow:true,layers:[{d:0.21,draw:highHorizon},{d:0.78,draw:highClouds}]});
};
