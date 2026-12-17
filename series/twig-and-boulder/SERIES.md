# Twig & Boulder: silent jungle slapstick

No dialogue, no TTS. Built on the toon engine (`engine/toon/`), same episode format as Flip & Tusk.
**Read `series/flip-and-tusk/SERIES.md` for the full engine API.** This file only lists what is different here.
Reference episode: `episodes/ep001/episode.js` (The Giant Melon).

## Cast

| Who | Rig | What they are for |
|---|---|---|
| **Twig** | `twig` | Tiny chameleon, the schemer. Long tongue, skin that changes colour and pattern, eyes that move one at a time, can turn invisible (only the eyes stay). Every plan backfires on him. |
| **Boulder** | `boulder` | Huge capybara who cannot be bothered. Hardly moves, never angry. Wins by doing nothing. Running gag: things pile up on his head. |
| **Tot** | `tot` | Tiny blue bird. Lives on Boulder's head, laughs at Twig, goes wherever is comfiest. |

Tone: kind slapstick. Nobody is hurt for real, nobody is mean, Boulder always shares at the end. Art is original; do not borrow looks from other shows.

## Rules for an episode

- **Length: 4 to 6 minutes.** Check with `--marks`; aim for 4:15 or more so there is margin. Under 4:00 is not finished.
- One simple want (Twig wants X, Boulder has it or sits on it), 4 or 5 acts, each a new plan that fails in a different way, then a warm ending and a short sunset tag.
- Each act uses a different Twig power (tongue, colour, invisible, building something). Do not repeat a gag; top it.
- Give Boulder at least three tiny reactions per act (blink, look, pat, sigh). His stillness is the joke, but a frozen drawing is not.
- Something lands on Boulder's pile after most failures (`stack`).
- Music follows the action: stop it (`E.music(null)`) before every big hit and on every stare.
- Before rendering: `--marks`, then `--sheet=` on every act. Look for: characters hidden behind the bush (x 120) or each other, things off the top of the frame, a prop covering a face.

## Build

```
node engine/toon/build.js N --series=twig-and-boulder            # full 1080p
  --marks            timeline and total length
  --sheet=t1,t2,..   contact sheet of stills     --at=t   one frame
  --draft            half size                   --thumb  thumbnail only
```
Output: `episodes/epNNN/output/` (mp4, `thumbnail.png`, `youtube.md`). `show.json` here sets music ducking under sound effects (`duck`) and loudness (`loud`: -14 LUFS).

## What `series.js` adds (available in `build(E, T)`)

**Rigs:** `E.add('twig' | 'boulder' | 'tot', x, y, { dir, face, size })`. Boulder has anchor `top` (head) and `handR`; Tot flaps while `gait` is 1.

**Extra faces:** `chill`, `zen` (Boulder's resting faces), `strain`, `aim`.

**Twig's values** (use with `set` / `tw`):
- `ghost` 0..1: invisible, only the eyes show. Eyes shut (`face('asleep')`) = nothing at all.
- `split` 0..1: the eyes look in different directions.

**Helpers**
- `T.skin(who, name, dur)`: morph Twig's skin. Names: `green` (normal), `leaf`, `pink`, `red`, `blue`, `plaid`, `melon`, `stripes`, `shroom`, `mud`, `stone`.
- `const tg = T.tongue(twig)`: `tg.shoot(target | [x, y], dur, { dx, dy, slack, sfx })`, `tg.stick(entity, { dx, dy })`, `tg.limp(slack)`, `tg.retract(dur)`, `tg.off()`. Always `off()` or `retract()` before Twig leaves the scene.
- `const st = T.stack(boulder)`: `st.add(prop, { dur, h, spin, sfx, drop })` puts a thing on top of the pile, `st.wobble(amp, dur)`, `st.top()`. Items are attached to each other, so if one flies away the ones above it go too.

**Places:** `bank` (riverbank; `{ time: 'day' | 'sunset' | 'night' }`), `jungle` (scrolls, for chases with `E.scroll`). `title` and `endcard` are restyled for this show.

**Props:** `melon` (param `crack`), `melonhalf`, `slice`, `seed`, `orange`, `flower`, `bush`, `seesaw` (param `tilt`: -1 left end down, +1 right end down; anchors `endL`, `endR`), `butterfly`, `shroom`. All Flip & Tusk props still work (`rock`, `puddle`, ...).

**Tunes:** `theme` (title and end), `stroll`, `zen`, plus every engine tune (`scheme`, `sneak`, `tense`, `chase`, `polka`, `heroic`, `sad`, `love`, `chill`).

## Layout that works on `bank`

Boulder at x 1480 facing left, the wanted thing beside him around x 1135, Twig's working area x 430 to 1000, bush at x 120 (Twig's hiding place; nothing else should stand left of x 400). When a tall pile matters, tilt the camera up: `E.cam.to({ x: 960, y: 392, zoom: 1 }, 0.6)`.

## Episodes

| # | Title | Twig wants | Setting and main gags |
|---|---|---|---|
| 1 | The Giant Melon | Boulder's watermelon | tongue, invisible, melon disguise, see-saw, jungle chase |
| 2 | The Sleepy Rock | his sunbathing rock back (Boulder is asleep on it) | tickling, log lever, stone disguise, wake-up band |
| 3 | The Coconut | a coconut at the top of a tall palm | short tongue, climbing, throwing, tower, palm catapult |
| 4 | The Rainy Day | to stay dry | rain, a cloud that follows only Twig, leaf umbrellas, flood, rainbow skin |
| 5 | Tot's Egg | to keep Tot's egg safe (Twig is the hero) | egg chase through jungle and river, hatching |
| 6 | The Firefly | a night light | night scene, glows, trap, glowing tail, Boulder as a lantern |
| 7 | The Big Hiccups | to cure Boulder's earthquake hiccups | water, scares, balloon Boulder, upside down |
| 8 | Hide and Seek | to win, then to be found | every camouflage skin; Boulder hides badly |
| 9 | The Windy Day | to get across the screen against the wind | wind fx, tongue as anchor, leaf kite, wind shadow |
| 10 | The Other Side | fruit across the river (he cannot swim) | own `river` place, stepping stones, vine, boat, Boulder as ferry |

Episodes 2 to 10 define their extra props, places, tunes and skins inside their own `episode.js`. Copy from there when a new episode needs the same thing (rain and cloud: ep004; night glow and firefly: ep006; wind: ep009; water and floating: ep010).

Render one episode at a time: running several full renders together can drop frames. After a render, the mp4 length must equal the `--marks` length.
