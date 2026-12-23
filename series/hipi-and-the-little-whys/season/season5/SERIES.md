# Season 5: how an episode is made

`script.txt` (words, mood, face, arms) -> `node script.js N` -> `script.json` -> `voices.py N` (takes, choice, lip timings) -> `episode.js` (staging) -> `node build.js N`.
Reference for staging: `episodes/ep002/episode.js`. Lines without a recorded voice get an estimated length, so staging can start early.

## The director (`director.js`)

`beat(name, hooks, options)` plays every line of a beat of the script: face, gesture, camera, listeners' reactions, timing.
- **hooks** are keyed by the line's number in the beat (from 0). `{ cam, pre, do, after, gap, view, facing, look, react, faces, keep, slow }`
  - `cam`: `'group' 'two' 'single' 'close' 'low' 'ots' 'hold'` or `[x, y, zoom, rot]`. Left out, the director cycles through angles.
  - `pre(actor)` runs before the line, `do(actor, dur)` as it starts (use `at(dt, fn)` inside), `after()` when it ends (use `wait`).
  - `view: { place, ...o }`: the line plays over a full-screen picture ("why" views). Reuse the same object to stay in it.
  - `facing: false` leaves the direction alone, `react: false` leaves listeners alone, `faces: { m: 'sad' }` sets a listener's face, `look: [entity]` or `[x, y]`.
- **options**: `slow` (quiet scenes: longer pauses, closer, calmer), `gap`, `cams`, `from`, `to` (part of a beat).
- `stage({ hipi, buddy, mimi, nana })` says who is present, `only({...})` replaces the list. `why` is the ready-made hook for "I see a why!".
- `title()`, `back(scene, 'fade')` returns to an earlier scene, `finish(actor, 'QUESTION?')` irises out on an actor and plays the end card.
- `group(list, { push })`, `cam(mode, actor)`, `shot`, `dolly`, `cut`, `push`, `reach`, `release` for hand-made shots.
- `phone` + `onScreen(phone, nana)` shows Nana live on the picture phone.

## Rules learned

- Ground is y 860. Stand friends about 290 apart, or they overlap. Face, hands and action stay above the bottom 150 px of the frame; `--check` measures it. A deliberate insert goes in `E.inserts.push([t0, t1])`.
- `E.prop` ignores options the prop does not declare: use `.set({ rot, sy, ... })`.
- Props held in a hand: `p.attach(actor, 'handR', { dy: 30, front: true })`, and raise the arm to about 95.
- Every beat needs something physical, not only talk. A gag needs a hold after it. One quiet scene, one "why" picture sequence, one race, one closing joke.
- Music: never leave one tune running for more than about 70 s. Tunes: theme prep blue wonder sleuth rush stroll cosy tick night.

## Checks

`node build.js N --check` (framing), `--marks` (timeline), `node sheets.js N out.jpg cols a:b:step width` (stills), `words.py N` (are the words understood in the mix), `node output.js N` (youtube.md and thumbnail, from `exports.poster`).

## Traps

- `shot()` brings back actors a close-up had hidden. Set `alpha: 0` after it, not before.
- Drawing callbacks (`E.custom`, `E.overlay`) run at render time: do not read a variable that is later given a new actor.
- To flip an actor upside down in place use `spin` (about the middle), not `rot` (about the feet).
