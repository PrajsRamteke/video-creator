# Flip & Tusk: series guide

A silent slapstick cartoon (no dialogue, no narrator, no on-screen words in the story). Every episode stands alone.
It is rendered by the toon engine in `engine/toon/` (not the dialogue engine used by the other series).

- **Flip**: small rockhopper penguin. Clever, greedy, over-confident. Always has a plan; the plan always backfires.
- **Tusk**: huge walrus in a woolly hat. Wants his fish, his nap and peace. Slow to anger, then volcanic. Not a villain: he usually wins by accident.
- **Dot**: baby seal. Pure innocence, adores everyone, ruins plans by being cute. Use sparingly.
- **Fish**: the prize. Fish have faces and can react. `look: { gold: true }` is the legendary golden fish.
- **Gull**: cheeky seagull, a thief who can rob both of them.

Tone: fast, physical, kind-hearted. Bonks, squashes, freezes and soot are fine (everyone pops back to normal). No blood, weapons, real danger or meanness that sticks. Made for kids 3 and up.

## Commands (run from `YT-video-creator/`)

```
node engine/toon/build.js N --series=flip-and-tusk --sheet=auto        # 24 stills across the episode -> episodes/epNNN/build/sheet.png
node engine/toon/build.js N --series=flip-and-tusk --sheet=3,7.5,12    # stills at these seconds
node engine/toon/build.js N --series=flip-and-tusk --strip=12,14       # 18 stills between 12 s and 14 s: check one movement
node engine/toon/build.js N --series=flip-and-tusk --at=12.4           # one full-size frame -> build/frame.png
node engine/toon/build.js N --series=flip-and-tusk --marks             # print the time of every E.mark('label') (no render)
node engine/toon/build.js N --series=flip-and-tusk --draft             # half-size video (fast)
node engine/toon/build.js N --series=flip-and-tusk                     # final 1080p mp4 + epNNN-thumbnail.png + youtube.md in output/
```
A full render takes about a minute. Sheets take seconds: look at them often.

## Episode file: `series/flip-and-tusk/episodes/epNNN/episode.js`

```js
module.exports = {
  title: 'The Golden Fish',
  description: 'Two or three sentences for YouTube.',
  tags: 'flip and tusk, funny cartoon, no dialogue cartoon, penguin cartoon, ...',
  thumb: { t: 41.2, text: 'GOLDEN|FISH!', pos: 'top', zoom: 1.3, x: 900, y: 500 },   // t = second of the episode to use; | = line break
  build(E, T) {            // E = the stage, T = toolkit (T.K drawing kit, T.GY ground y, T.clamp, T.lerp, T.hash ...)
    E.scene('floe');
    const tusk = E.add('tusk', 1350, undefined, { dir: -1 });
    const flip = E.add('flip', -300);
    E.music('chill');
    flip.enter(500, 'sneak').w();        // start the move and wait for it
    flip.face('scheme'); E.wait(0.4);
    ...
    E.end(flip);                         // iris out on Flip + end card
  },
};
```

### Time
- The clock only moves with `E.wait(seconds)`. Every move starts **now** and returns the entity, so several things started without a wait happen together.
- `x.w()` waits for x's last move to finish; `x.w(0.3)` waits 0.3 s longer. `E.wait(x)` is the same.
- `E.at(dt, () => {...})` schedules things dt seconds from now without moving the clock. `E.fork(() => {...})` runs a whole sub-sequence in parallel.
- `E.mark('label')` names a moment (see `--marks`).

### Stage
1920 x 1080. Ground is y 860 (`T.GY`). x 0 is the left edge. An entity's position is its feet / bottom centre.
Flip is 270 tall and 200 wide, Tusk 470 x 420, Dot 200 x 300 (lying), fish 100 x 190, gull 130 x 200. Keep 350+ px between Flip and Tusk centres unless they are meant to touch.

### Scenes and places
`E.scene(place, { time: 'day' | 'sunset' | 'night', tr: 'cut' | 'fade' | 'iris' | 'whip', ...options })` starts a new, empty scene.

| Place | What | Options / notes |
|---|---|---|
| `floe` | the home ice floe by the sea | |
| `igloo` | floe with Tusk's igloo | `iglooX` (default 1480; door is 150 px left of it) |
| `cliff` | ice ends in a drop to the sea | `edge` (default 1150). Sea level for falling: y about 1250 |
| `slope` | snowy mountainside, ground tilts down to the right | entities follow the slope automatically; great with `E.scroll` |
| `inside` | inside the igloo: rug, window, shelf | |
| `sea` | underwater, seabed at y 900 | characters float: use `moveTo` and `osc('y', ...)` |
| `cave` | glowing crystal cave | |
| `sky` | clouds only (flying, falling) | use with `E.scroll` |
| `space` | stars and Earth | `moon: true` |
| `speed` `rays` `flat` `spiral` `streak` `dream` | abstract colour backgrounds for inserts | `color` |

- `E.cutaway(place, options, () => { ... })`: a short insert somewhere else (glory shot of an object on `rays`, a dream on `dream`), then the main scene carries on exactly as it was. Add what you need inside the function.
- `E.backdrop('speed', { color: '#ffb52e', only: [flip] })` swaps the background for speed lines while keeping `only` entities; `E.backdrop(null)` restores. Use with `E.cam.punch(flip, 2.2)` for a reaction close-up.
- `E.scroll(pixelsPerSecond, easeSeconds)`: the background slides past (run on the spot = chase). `E.scroll(0)` stops.
- `E.bars(true)` / `E.bars(false)`: cinema bars for a dramatic beat. `E.card('LATER...', 1.6)`: text card (use at most once).
- `E.title()`: the series title card with the episode name (2.6 s). Put it right after the cold-open gag, 6 to 14 s in.
- `E.end(entity)`: iris out on the entity, end card, music. Always the last line.

### Characters: `E.add(rig, x, y, { dir: -1, size, look, face })`
Rigs: `flip`, `tusk`, `dot`, `fish`, `gull`. `dir: -1` faces left. `look` recolours: `{ body, belly, beak, brow, hat }` (hex), `{ gold: true }` for the fish. A second penguin is just `E.add('flip', x, y, { look: { body: '#7a4fb3' }, size: 0.8 })`.

**Faces** (`x.face(name, seconds = 0.16)`; they morph smoothly): neutral, smile, happy, grin, joy, laugh, smug, scheme, angry, rage, shock, scared, sad, cry, love, dizzy, sleepy, asleep, think, ouch, ko, deadpan, plead, determined, whistle, gulp, yum, oh, sus, star.
Extra numbers override a face: `x.face('angry', { mo: 0.6 })`. Numbers: eo eye open, es eye size, ps pupil size, lx/ly look, lid, la lid angle, ba brow angle (-1 angry, 1 sad), by brow height, mw mouth width, mo mouth open, sm smile (-1..1), te teeth, tg tongue, bl blush.

**Arms** (`x.arms(name)` or `x.arms([left, right])` in degrees: 0 down, 90 sideways, 170 up, negative = across the body): down, up, out, cheer, shrug, hips, cover, point (forward), back (pointing behind), hold, carry, think, beg, tiptoe, reach, hug.

**Moves** (all return the entity; chain `.w()` to wait)

| Move | Does |
|---|---|
| `walkTo(x, seconds?)` | walk (Flip waddles, Tusk lumbers with thumps) |
| `runTo(x, seconds?, { scramble: false, skid: false })` | feet scramble on the spot, dust, zoom, skid stop |
| `zipTo(x, y?)` | wind up, vanish in a blur, appear there |
| `sneakTo(x, seconds?)` | tiptoe with a plucked note per step |
| `jumpTo(x, y?, height = 260, seconds = 0.6)` | crouch, arc, squashy landing |
| `enter(x, 'walk' \| 'run' \| 'sneak' \| 'zip', 'left' \| 'right')`, `exit('right', 'run')` | come on / leave |
| `turn('left' \| 'right' \| entity)`, `look(entity)` or `look(x, y)` (-1..1) | face / glance |
| `take('shock', { sweat: true })` | the big surprise: squash, spring up, huge eyes, gasp |
| `doubleTake()` | look away, then snap back in shock |
| `bonk()` | hit on the head: squash, stars, dizzy face |
| `flatten()` / `unflatten()` | pancake / pop back |
| `faint()` / `getUp()` | fall flat backwards / stand |
| `launch(dx = 900)` | blasted off screen, twinkles like a star (hidden afterwards: `show()` + `at()` or `dropIn(x)` to bring back) |
| `dropIn(x)` | falls from the sky with a whistle and crashes |
| `laugh(s)`, `snicker(s)`, `cry(s)`, `cheer(s)`, `shiver(s)`, `dance(s, bpm)`, `wave(s)` | acting loops with their sound |
| `rage(s)` then `calm()` | turns red, shakes, steam; back to normal |
| `nod()`, `shakeHead()` | |
| `emote(sym, s)` | sign over the head: `!` `?` `!?` `...` `idea` `heart` `anger` `note` `sweat` `skull` `star`, or a prop / rig name (`'fish'`) in a bubble |
| `think(content, s)` | thought cloud. content: prop or rig name, or `(c, t) => { draw in a 200x150 box around 0,0 }` |
| `hold(prop, 'R' \| 'L')`, `drop(prop)`, `toss(prop, x, y, { h })`, `eat(prop)` | props in hands |
| `freeze()` / `thaw()` | block of ice / shatter free |
| `scorch()` / `clean()` | covered in soot after a bang |
| `voice(name)` | laugh, snicker, scream, eek, yell, wah, gasp, huh, hmm, grumble, growl, sigh, whimper, yay, cry, snore, yawn, ooh, aha, oof, ow, hey, nya, hum, gulp, hic, mumble, brr, phew, aww, tada, no, squawk, kiss |

**Any entity** (characters and props):
`at(x, y)`, `set({ x, size, rot, alpha, ... })`, `tw({ ... }, seconds, ease)`, `keys('y', [[0.2, 300, 'out'], [0.5, 860, 'in']])`, `moveTo(x, y, s, ease)`, `arcTo(x, y, height, s, { spin: 360 })`, `rollTo(x, s)`, `fallTo(y, s)`, `squash(0.3)` (negative = stretch), `hop(n)`, `shake(px, s)`, `jitter(px, s)`, `bounce(px, perSec, s)`, `osc(prop, amount, perSec, s)` (wobble any value, e.g. `osc('rot', 8, 3, 1.5)`), `spinBy(turns, s)`, `grow(size, s)`, `pop()`, `vanish()`, `hide()`, `show()`, `layer(n)` (draw order; default is by y, higher y = in front), `attach(other, anchor, { dx, dy })` / `detach()`, `pos()`, `anchor(name)`.
Values: x, y, rot (degrees, pivot at feet), spin (degrees, pivot at middle), sx, sy, size, alpha, lean. Anchors: head, top, face, mouth, center, feet, handL, handR.
Eases: lin, in, out, io, snap (fast start), back (overshoot), big (big overshoot), antic (pulls back first), elastic, bounce.
Fast movement stretches and smears automatically; landing moves squash automatically.

### Props: `E.prop(name, x, y, { size, dir, layer, hide, ...params })`
hole (fishing hole), rod (`bend`; anchor `tip`), bucket (`fish` 0..3), fishpile, bone, snowball, snowman, mallet, anvil, spring (`comp` 0..1), crate (`label`), barrel, balloon (`color`), rocket (`fire` 0..1; points up), egg (`crack` 0..1, `color`, `spots`), sign (`icon`: fish, no, arrow, or `text`), rock, bed, blanket, campfire (`lit`), plate, table (`cloth`), cannon (anchor `muzzle`), trampoline (`dip`), umbrella, sled, magnet (`on`; anchor `tip`), remote, gramophone (`play`), raygun (anchor `muzzle`), glue, puddle (`color`, `grow`), clock (`ring`), net, cake, pillow, glove, bubble, iceblock, orb (`color`).
Params are tweened like any value: `rocket.tw({ fire: 1 }, 0.2)`.
`E.rope([a, 'handR'], [b, 'top'], { slack: 40, color })` draws a line between two things every frame (fishing line, balloon string). Ends are `[entity, anchor, dx, dy]` or `[x, y]`.

**Your own prop** (draw with the kit, bottom-centre at 0,0, dark outline, flat colours):
```js
const K = T.K;
E.defProp('cheese', { w: 160, h: 110, params: { glow: 0 },
  draw(c, P) {                                  // P.t = time, P.glow = current value, P.opts = options
    K.blob(c, (q) => { q.beginPath(); q.moveTo(-80, 0); q.lineTo(80, 0); q.lineTo(70, -90); q.closePath(); }, '#ffd23f');   // colour + shadow + outline
    K.ell(c, 10, -30, 12, 10, '#e0a61c', K.INK, 4);
  } });
```
Kit: `K.blob(c, pathFn, colour, { sh: [dx, dy] shadow offset, lw })`, `K.ell(c, x, y, rx, ry, fill, stroke, lw, rot)`, `K.rr(c, x, y, w, h, r, fill, stroke, lw)`, `K.poly(c, pts, fill, stroke, lw)`, `K.line(c, pts, stroke, lw)`, `K.smooth(c, pts)` (smooth closed path), `K.star`, `K.heart`, `K.twinkle`, `K.glow(c, x, y, r, colour)`, `K.text(c, str, x, y, size, fill, stroke)`, `K.shade(hex, 0.7)`, `K.INK`. Outline width 5 to 6.
`E.custom((c, t, S) => { ... }, { z })` draws anything in world space every frame; `S.anchor(entity, 'handR')` gives live points.
Always look at a new prop with `--at=` before using it in ten places.

### Camera: `E.cam`
`cut({ x, y, zoom })`, `to({ x, y, zoom, rot }, seconds, ease)`, `on(entity, zoom = 1.7, seconds = 0)` (frame the face; 0 = hard cut), `punch(entity, zoom = 2.2)` (crash zoom), `wide(seconds = 0)`, `shake(amount = 18, seconds = 0.4)`, `follow(entity, { zoom, dx, dy, y: false })` / `unfollow()`.
x, y = the world point in the middle of the screen. Zoom range 0.6 (very wide, tiny characters) to about 3.

### Effects: `E.fx(kind, entity | [x, y], { anchor, s, dur, dx, dy, ... })` or `x.fx(kind, {...})`
dust, poof (`col`), impact, stars, sweat, lines (`dir`, `len`), ring, sparkle, hearts, notes, zzz, steam, splash, bubbles, debris (`col`), snow, shards, crack, flash, smoke, fire, text (`text: 'BONK!'`; use rarely), tears, twinkle, confetti, zap (`dx`, `dy`), glow (`col`, `r`), rays, anger, alert, snowfall (whole screen; give `dur`).

### Sound: `E.sfx(name, { gain, pitch, at: entity, dt, dur, midi })`
pat, thump, scramble, run, hop, jump, land, boing, twang, pop, whoosh, zip, windup, bonk, clang, thud, splat, crash, boom, slideUp, slideDown, fall, whistleUp, ting, sparkle, magic, ding, take, blink, pizz (`midi`), skid, gulp, splash, bubble, freeze, shatter, crack, kettle, steam, honk, squeak, stretch, snap, zap, ray, tada, fail (sad trombone), sting (dun dun DUN), timp, cymbal, drumroll (`dur`), rimshot, heartbeat, tick, alarm, chatter, tweet, kiss, fuse, inflate, pfft, wind, scratch, chomp, munch, click, beep, rewind, rumble, roll, drip, creak, wobble, harp, spring, swish, horn.
Moves already play their own sounds; add extra ones for props and accents.

### Music: `E.music(name)`, `E.music(null)` for silence
theme (title energy), stroll (happy walk), sneak (tiptoe), chase, scheme (plotting), chill (peace), tense, sad (tiny violin), heroic, polka, disco, lullaby, love.
Change the music with the mood, often (every 8 to 20 s). Cut to silence before a big hit, then `sting` or `fail`. `E.music('x', { vol: 0.6 })`.

## Recipes and gotchas (read `episodes/ep001/episode.js`: it is the reference for style and density)

- **Things that appear later**: an entity is invisible before the line that creates it, and it exists until the scene ends. Create a prop where you need it: `const rod = E.prop('rod'); flip.hold(rod, 'R'); rod.pop(1, 0.25);`. Remove with `hide()` or `vanish()`.
- **Held and attached things**: `a.attach(b, anchor, { dx, dy })` glues a to b (it follows position, facing, size and rotation). `a.layer(3)` draws it in front of its holder, `a.layer(-3)` behind. `detach()` leaves it where it is. A held thing faces the way its holder faces; `a.turn(-1)` mirrors it.
- **rot vs spin**: `rot` turns around the feet (falling over); `spin` turns around the middle (tumbling, a fish pointing up: `fish.set({ spin: -90 })`).
- **Hide behind something**: put a `mound` at y 890 and the character at y 860 behind it with `set({ sy: 0.02 })`; pop up with `tw({ sy: 1 }, 0.22, 'big')`.
- **Pass behind someone**: `flip.layer(-500)` while walking, `flip.layer(0)` after.
- **Go into a hole / off a cliff**: `jumpTo(x, y)` then `tw({ size: 0.05 }, 0.1)`, a `splash` fx and sfx, then `hide()`.
- **Look at the camera**: `x.face('deadpan'); x.tw({ turn: 0 }, 0.1);` then put `turn` back to 0.55.
- **Fear trembling**: `x.jitter(6, 1)` (`shiver` is for cold: it tints the character icy).
- **Sneak in a costume**: see the snowman in episode 1 (a custom prop attached to the feet with eye holes, moved with small hops).
- **Remove a rope**: `const r = E.rope(...); ... r.t1 = E.t;`
- **Close-up insert**: `E.cutaway('rays', { color }, () => { const g = E.add('fish', 960, 660, { size: 3 }); E.sfx('magic'); E.wait(2); });`
- **Screen-space drawing** (icons, a "pause" symbol, TV effects): `E.overlay((c, t, tau) => { ... }, { dur })` draws on top in 1920x1080 screen pixels.
- **Tiny or giant characters**: `x.grow(0.25, 0.4)`; a higher voice with `x.voice('yell', { pitch: 1.6 })`.
- **Swimming / flying**: `x.tw({ spin: 60 })` to lean forward, `moveTo`, and `x.osc('y', 12, 0.7, seconds)` to bob; flap with `x.osc('armL', 30, 1.6, seconds)`.
- **Riding a rolling thing**: `flip.attach(ball, 'center')` and the rider turns with the ball's spin.
- **Your own music**: `E.defTune('name', { bpm, ch: 'C G Am F', parts: [{ inst: 'xylo', mel: 'C5:2 E5:2 G5:4 | ...', vol: 0.4 }], bass: ['oompah', 'tuba', 0.5], comp: ['offbeat', 'uke', 0.2], drums: 'polka' })`. One chord per bar; each melody bar must add up to 8 eighth-notes (`NOTE:eighths`, `R` = rest). Instruments: pizz, bassp, uke, xylo, marimba, glock, musicbox, clar, bassoon, tuba, brass, strings, violin, whistle, accordion.
- **More things learned in episodes 2 to 10**: `walkTo` turns the character toward where it walks (pass `{ keepDir: true }` to back up). An attached thing grows with its holder unless you pass `attach(x, anchor, { scale: false })`. `detach()` keeps the mirrored facing it had while held (`x.turn('right')` to reset). Draw order is y plus `layer()`, so someone lifted high (small y) may need a big `layer(1500)` to stay in front. The `zap` effect's `dx`/`dy` both move it and set its length: for a beam between two things draw your own with `E.custom` and `S.anchor` (see `beam()` in episode 8). `hic` and `squawk` are voices (`x.voice('hic')`), not sound effects. For dances that must freeze exactly when the music stops, build the dance beat by beat instead of using long `dance()` / `osc()` loops (episode 7). A paused character is a hidden character plus a still copy drawn with `E.custom` (episode 10). A camera that must go higher or wider than usual: set `E.sc.bounds = [x0, y0, x1, y1]` (episode 8).
- Do not move the clock backwards and do not edit files in `engine/`. Episode-only needs go in the episode file (`E.defProp`, `E.defPlace`, `E.defTune`, `E.custom`, `E.overlay`).
- After `launch()` the entity is hidden; `flatten()` stays flat until `unflatten()`; `rage()` stays red until `calm()`; `freeze()` until `thaw()`; `take()` raises the arms and drops them again after 0.75 s.
- Characters are drawn in the order of their y (then creation order). If two things share y 860 and overlap, give one a `layer(±n)`.

## How to make it funny (the house style)

1. **Hook in 3 seconds**: start in the middle of something moving. No establishing wait.
2. **Show the wish**: a thought bubble or a glory-shot cutaway (`rays` + sparkle + `magic`) tells the audience what the character wants. There is no dialogue, so every plan must be readable from pictures.
3. **Anticipation, action, reaction**: before a fast move there is a wind-up; after it, someone reacts. The reaction is where the laugh is: `take`, a held `deadpan` look at the camera (`face('deadpan', { lx: 0 })` with `turn` value 0: `x.tw({ turn: 0 }, 0.1)`), a slow blink, then the consequence.
4. **Hold, then snap**: let a pose sit for 0.4 to 0.8 s (`E.wait`), then move in 0.1 s. Never drift.
5. **Rule of three**: the plan fails three times, bigger each time, then a twist. The last gag is the biggest and usually hits the planner.
6. **Camera is a character**: punch in on reactions, go wide for big physical gags, shake on impacts, follow chases. Change the framing every 3 to 6 s.
7. **Music follows the action**: sneak music while tiptoeing, chase music when running, silence before the disaster.
8. **Pauses are jokes**: character hangs in the air, looks down, looks at camera, gulps, then falls.
9. Length 2:20 to 3:10. Title card after the cold open. End on a small button gag, then `E.end(who)`.

## Episodes

1. The Golden Fish
2. Snowball Trouble
3. The Hiccups
4. Sleepwalker
5. Magnet Mayhem
6. Stuck Together
7. Dance Fever
8. Big and Small
9. The Egg
10. Remote Control
