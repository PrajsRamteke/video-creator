# Miso & Fizz

A 5 to 10 minute wordless 2D cartoon set in Croissant Cove. Episode 1 is [The Runaway Donut](episodes/ep001/episode.js). The video, thumbnail and YouTube copy go into the episode's `output/` folder. All drawings, themes, voices and effects are produced locally with code.

## Make one episode

For a new story, give Codex an episode number and a premise. For example, “Make Miso & Fizz episode N about [one small bakery problem]. Use the series guide. Check the chase and the last joke, render and verify the MP4.” Only create an episode when requested.

The production needs the repo's Node dependencies (`npm ci` on a fresh checkout), FFmpeg and FFprobe on PATH. The toon engine works offline without TTS models. Run commands from the repository root.

| Task | Command |
|---|---|
| Read timing, chapter marks and cue counts | `npm run miso -- 1 --marks` |
| Sample the whole story | `npm run miso -- 1 --sheet=auto` |
| Review specific shots | `npm run miso -- 1 --sheet=0,6.7,17.8,66,114,211.34` |
| Check a motion frame by frame | `npm run miso -- 1 --strip=243.7,244.3,18` |
| Inspect a full-resolution frame | `npm run miso -- 1 --at=211.34` |
| Preview a short video with audio | `npm run miso -- 1 --draft --from=84 --to=98` |
| Listen to the mix | `npm run miso -- 1 --audio` |
| Render the complete episode and verify it | `npm run miso -- 1` |
| Refresh cover and metadata | `npm run miso -- 1 --thumb` |
| Check an existing export and refresh chapters | `npm run miso -- 1 --check` |

Replace 1 with the requested number. A partial preview uses `--draft` so the full-resolution file stays intact. The full command checks dimensions, codecs, frame count, audio length and cover size. It adds chapters inside the description using the selected marks. Inspect the contact sheets in `build/` yourself for clipped eyes, covered mouths and mistimed hand contact. Run a single final render at a time.

## How to write a new story

Write one file, `episodes/epNNN/episode.js`. Use a three-digit folder number. Copy the shape of episode 1's export, including `title`, `description`, `tags`, `chapters`, `thumb` and `build(E,T)`. Set `thumb.t` to a real shot with room for lettering. Choose a short hook and check the cover at phone size. Select chapter labels that match `E.mark()`, starting at zero and with at least ten seconds between chapters.

- Start on a clear action. Show the wish and a snag before the animated title. A tiny misunderstanding should grow into a big visual problem.
- Miso is a precise baker whose best-laid plans wobble at the worst time. Let the audience see the problem while Miso is still proud. A slow look to camera is Miso's signature.
- Fizz is small, curious and generous. A puffed cheek and two hiccups signal bubbles. The quirk that causes trouble should help fix it.
- The sailor crab knows its way around the harbour. Let it help or surprise the friends. Keep everyone safe and the consequences brief and silly.
- Give each attempt its own rhythm. Alternate wide physical action, close reactions and inserts of the crucial prop. Finish with a callback that rewards paying attention.
- In the pilot, the cherry demonstrates the bubble rule, the fruit stall raises the stakes, the crab earns a favour and the rescue cashes it in. Invent a new chain of events next time.

## Stage and acting

Use the [toon engine reference](../flip-and-tusk/SERIES.md) for faces, arms, moves, effects and cameras. Stage size is 1920×1080 at 30 fps. Feet usually sit at y 860. Actions start together until `E.wait(seconds)` or `.w()` advances the clock. `E.at(delay, fn)` schedules parallel work. `E.scene()` starts with a fresh cast. Add any one-story drawings or effects in the episode with `E.defProp` or `E.custom`.

```js
// A sample beat inside build(E,T). The sneeze advances time up to its release.
const {miso,fizz,shot,dolly,hover,sneeze,wrap,burst,glance} = T;
E.mark('The cherry on top');
E.scene('bakery');
E.music('bake');
const baker = miso(500, 'smile');
const dragon = fizz(1350, 570, 'happy');
const treat = E.prop('cherry', 935, 650);
shot(960, 510, 1.2);
hover(dragon, 1.5);
baker.look(treat).arms('point');
E.wait(1.5);
E.music(null);
sneeze(dragon, 2);
const soap = wrap(treat, 96);
treat.moveTo(713, 488, 1.2, 'out2');
dolly(737, 514, 1.68, 1.1);
E.wait(1.3);
burst(soap);
glance(baker);
E.wait(1.1);
```

For branding, use `E.scene('title',{title:E.meta.title})`, `E.music('theme')` and `E.wait(3.33)` after the opening. Start a new scene immediately afterwards. Finish on the last joke with `E.end(actor)`. This closes the iris and plays the series end card.

| Series helper | Use |
|---|---|
| `T.miso(x,face,dir,y)` | 490 px tall with a separately moving tail, chef's hat and apron. Defaults to facing right. |
| `T.fizz(x,y,face,dir)` | 265 px tall. Defaults to facing left. Below y 860 in numerical coordinates, wing beats start automatically. |
| `actor.tw({tilt:12,turn:.9},.3)` | Head tilt in degrees and a stronger three-quarter view. Use turn 0 for a direct look. |
| `actor.voice('ooh')` | Synthesized vocal reactions activate the jaw. Use the series constructors above for automatic mouth movement. |
| `T.shot(x,y,zoom,rot)` and `T.dolly(x,y,zoom,seconds,rot,ease)` | Cut or ease to the centre point. Rotation is in degrees. A shot cancels tracking. |
| `T.fly(f,x,y,seconds,arc,{back,spin,quiet})` | Move on an arc, face the destination and tuck the feet. Spin uses degrees. |
| `T.hover(f,duration,amplitude)` and `T.stride(m,duration,speed)` | Bob in flight or run in place against `E.scroll(speed,0)`. |
| `T.sneeze(f,beats)` | The one blocking helper. Cue the next action immediately at release. |
| `T.bubble(x,y,radius)`, `T.wrap(obj,radius,dy,duration)`, `T.burst(bubble)` | Free bubble, attached bubble and pop. Use a free bubble as the parent for a passenger who spins inside. |
| `T.glance(actor,seconds)` | Deadpan blink to camera. Change expression after the beat. |
| `T.spray(x,y,dir,count,reach,spread,duration)` | A spray of tiny soap bubbles with a synchronised sound. |

## Art and sound library

- [cast.js](cast.js) and [crab.js](crab.js) contain the recurring characters. Use `E.prop('crab',x,860)` and tween `pinch`, `happy`, `lx`, `ly`. Crab eyes fit in the donut when the feet are 75 px below the donut centre. A prop's layer is added to its y coordinate. Raise it if it must stay visible in flight.
- [places.js](places.js) supplies `bakery`, `lane`, `pier`, `roof` and `aloft`. Bakery and pier have `{time:'sunset'}` variants. Scroll lane, roof and aloft. The roof ridge is near y 650. Hide ground shadows for airborne rooftop shots. Keep zoom at least 1 and roll within 9°.
- [props.js](props.js) supplies `stand`, `donut`, `piece`, `cherry`, `suds`, `bowl`, `pin`, `orange`, `crateCove` and `buoy`. The donut is 404 px across with a true opening. The top of a ground-level stand is near y 615.
- [score.js](score.js) supplies `theme` (144 bpm), `bake` (120), `tiptoe` (100), `rush` (180), `teeter` (120), `float` (90) and `together` (80). Play `sprinkle` for a reveal or `deflate` for a flop, then change cues within a few seconds. Use a brief rest before a surprise.
- [series.js](series.js) loads the library and defines the series title, end card and acting helpers. The shared toon engine remains independent of this series.
