---
name: create-episode
description: Create a new "Noodle the Snake" kids cartoon episode end to end (story, script, voices, rendered mp4, thumbnail, youtube.md). Use when the user says "create episode 2", "new episode", "make today's video", gives a story idea for the channel, or asks to change or re-render an existing episode.
---

# Create an episode

The whole show is code. You write ONE text file (the screenplay); the engine does voices, lip sync, animation, music, sound effects, video, thumbnail and the YouTube text. Work from the project root (`YT-video-creator/`).

## Which series

The project holds more than one show. Each is one YouTube playlist.

- **Noodle the Snake** (stories and learning songs): files at the project root, `episodes/epNNN/`. Build with `node engine/build.js N`.
- **Zuzu and Bolt** (space adventures): `series/zuzu-and-bolt/`. Read `series/zuzu-and-bolt/SERIES.md` first for its cast, places and episode list. Build with `node engine/build.js N --series=zuzu-and-bolt`.
- **The Elephant Family** (everyday family life): `series/elephant-family/`. Read its `SERIES.md` first. Build with `node engine/build.js N --series=elephant-family`.
- **Flip & Tusk** (silent slapstick, no dialogue): `series/flip-and-tusk/`. This one does NOT use `episode.txt` or this skill's script format. Read `series/flip-and-tusk/SERIES.md` and write `episodes/epNNN/episode.js`; build with `node engine/toon/build.js N --series=flip-and-tusk`.
- A new series: copy that folder layout (`series/<name>/show.json`, `SERIES.md`, `episodes/`). A series has its own cast, voices, logo and title-card colours in its `show.json`; places and character rigs are shared in `engine/draw.js`.

Everything below applies to every series; add `--series=<name>` to each build command.

## Steps (keep it cheap: no planning docs, do not re-read engine files)

1. Pick the number: `ls episodes` and use the next one, unless the user named one. Run `head -1 episodes/*/episode.txt` so the new story does not repeat an old one.
2. Write `episodes/epNNN/episode.txt` (format below). If the user gave an idea, use it; otherwise invent one.
3. Check it: `node engine/build.js N --sheet=20,90,180,270,360,450`. This generates the voices, prints the length, and writes `episodes/epNNN/build/sheet.png` (6 stills). Fix any `line N:` error it reports. Look at the sheet once: characters must not sit on top of each other, and nothing important may hide behind a prop.
4. Length: the build prints it. Normal pace is about 100 spoken words per minute; with `pace: fast` and `speed: 1.15` it is about 120. Ask the user if they have not said how long they want; their original plan was 10 to 15 minutes, but they prefer fast and hooky over padded. Too short: add a scene or a gag. Too long: cut lines.
5. Render: `node engine/build.js N` (about 3 to 6 minutes, run it in the background). Add `--draft` for a fast half-size test, `--from=60 --to=90` for a part.
6. Tell the user the three files in `episodes/epNNN/output/`: the `.mp4`, `epNNN-thumbnail.png`, and `youtube.md` (title, description, tags, upload settings, ready to copy).

Thumbnails: every episode gets its own, made from a real moment of that episode with the title in big letters (the user asked on 2026-11-26 that no two look alike). Always set `thumb:` in the header to part of a spoken line at the most exciting, colourful moment, with the main characters and the key prop on screen. `thumbtext:` gives shorter words than the title. `node engine/build.js N --thumb` redoes only the thumbnail.

Voices are cached per line in `cache/tts`, so editing a few lines and rebuilding is fast.

## Story rules

- Audience: kids 3 to 7. Gentle, silly, warm. No violence, no scary villains, nobody is mean without saying sorry.
- One simple problem, three funny failed tries, friends help, small kind lesson, cosy ending with a last little joke.
- **Hook first (the user asked for this on 2026-11-26):** no intro. The first 5 seconds must be action: something rolls in, falls, pops or bumps. Plant one curious question straight away (what is in the egg? who took the cake?) and only answer it near the end. Have the narrator ask the viewer ("What do you think?") at scene ends. Keep lines short, scenes under 90 seconds, and change background every scene: 6 or more different places per episode.
- Cast and running gags: **Noodle** (snake, star, eager, forgets he has no hands or legs), **Pip** (frog, bouncy, lists his "first best thing, second best thing"), **Bibi** (little bird, brags about being strong or clever, is neither), **Momo** (old turtle, very slow, wise, talks with pauses), **narrator**. Guests so far: **Peep** (tiny baby bird, says only "Peep!" and one-word lines) and **Mama** (Mama Bird, flies). A new guest that reuses a rig (snake, frog, bird, turtle) only needs a line in `show.json` with a new colour, size and voice.
- 6 to 8 short story scenes, each with a chapter label. First scene starts with `> music happy`. There is no intro title card (set `intro: on` in the header to get one); the bye-bye outro is added automatically.
- Write for the voice engine: plain everyday words, short sentences, one line under 110 characters, numbers as words, no made-up spellings (write "Wow" not "Woooow"). Use `...` for a pause. Jokes that depend on sound should use real words.

## Script format

```
title: Noodle and the Giant Mango
description: Two or three sentences for YouTube.
moral: One sentence.                       (optional)
tags: comma, separated, youtube, tags
thumb: part of a spoken line                (the thumbnail is taken from that moment)
thumbtext: Short Words                     (optional: thumbnail words, default is the title)
outro: Custom goodbye line for the narrator (optional)
pace: fast                                 (optional: shorter gaps between lines)
speed: 1.15                                (optional: everyone talks this much faster)
intro: on                                  (optional: show the title card first)

== meadow day | Chapter name shown in YouTube
> music happy
narrator: Once upon a time...
> noodle enter 500
noodle (joy): Good morning!
& pip enter 1400            # "&" = do not wait, the next line starts at the same time
> wait 1
```

- `== place time | label` starts a scene (iris wipe; the stage is emptied). Places: `meadow`, `orchard` (big mango tree at x 1500), `pond` (water from x 960 to 1800), `forest`, `home` (Noodle's mushroom house at x 100 to 560), `cave` (dark crystal cave, daylight mouth at x 40 to 460), `mountain` (snowy peaks and rocks). Times: `day`, `sunset`, `night`.
- `name: text` or `name (mood): text` is speech. The mood stays until changed. Moods: happy, joy, sad, angry, surprised, scared, sleepy, think, love. A character must be on stage before speaking. The camera moves to the speaker by itself.
- `>` lines are actions and they block; `&` lines run alongside what follows.

### Stage

1920 x 1080. Ground is `y 880` (default). x 0 is the left edge. Noodle's body trails about 400 px behind his head, the others are about 250 px wide. Keep 300 px or more between characters. Bibi flies at `y 560` by default. A position is `x` or `x,y`.

### Actions

| Line | What it does |
|---|---|
| `> noodle enter 500 [seconds] [left\|right]` | walks in from the nearest (or named) edge |
| `> noodle pop 500` / `> noodle at 500` | appears with a pop / is already there (use `at` at scene start) |
| `> noodle to 900 [seconds]` or `to 900,400` | move; faces the way it goes |
| `> noodle exit [left\|right]` | leaves |
| `> noodle hop` `jump` `bounce` `shake` `nod` `spin` `squash` | gestures (hop, jump, spin and squash play a sound) |
| `> noodle mood sad` | change face without talking |
| `> noodle emote !` | bubble over the head: `!` `?` `zzz` `heart` `idea` |
| `> noodle face left\|right\|pip` | turn around |
| `> noodle tilt 20 [seconds]` / `size 1.5 [seconds]` / `hide` / `show` | lean in degrees, grow or shrink, fade out or in |
| `> mango prop 1200 [scale]` | put a prop on stage. Props: mango, apple, ball, rock, cake, balloon, seed, sprout, star, egg, eggcrack. Two of a kind: `> a2 prop:apple 700` |
| `> mango to 600 1.5 roll` | props use the same verbs; `roll` spins it as it moves, `fall` speeds up like dropping, `steady` moves at constant speed (use it for someone crossing the whole screen) |
| `> mark` ... `> atleast 11` | waits until at least 11 s have passed since the mark (use it so a slow background action finishes before the scene ends) |
| `> mango on noodle` / `> mango off` | prop rides on a character (head, or Momo's shell) / is let go where it is |
| `> fx sparkle noodle` or `fx dust 900,880` | effects: sparkle, hearts, dust, splash, confetti (each has its own sound) |
| `> sfx boing` | sounds: boing, pop, whoosh, bonk, sparkle, splash, tada, womp, slide, fall, munch, roll, ding |
| `> music happy` | happy, sneaky, calm, theme, off. Stays until changed |
| `> shake` | camera shake with a bonk |
| `> cam wide` / `cam noodle` / `cam 900,500,1.4` / `cam auto` | camera override; `auto` gives control back |
| `> card Later that day...` | full-screen text card |
| `> wait 1.5` | pause |

Use lots of small actions between lines (a hop, a mood change, an emote, a sound). That is what makes it feel animated.

## Learning songs (ABC, numbers, colours, animals...)

A learning song is the same `episode.txt`, written with three `@` macros so one line makes a whole screen. See `episodes/ep003` (ABC) and `episodes/ep004` (numbers) as models. The voices chant on the beat of the music; the voice engine cannot truly sing.

Header for songs: `pace: fast`, `speed: 1.1`, `beat: 132` (lines start on the beat of `> music theme`), `suffix: Learning Song for Kids` (YouTube title ending), and `letters: on` only for alphabet songs (single capital letters are read as letter names, so avoid the words "A" and "I" in those lines).

```
== meadow day | A B C D E
> music theme                 (first scene only)
@set noodle                   host on the right, white picture board, wide camera (once per scene; host = noodle, pip or bibi)
noodle (joy): Hello, friends! Let us sing!
@noodle A | Apple | apple | A is for Apple. Crunchy, munchy Apple!
@noodle 3 | Three | apple*3 | Three! Three red apples.
@noodle Red | Apple | apple | Red! Red like an apple. | #e8433f
@noodle Circle | | circle,ball | Circle! Round, like a ball.
@row noodle | A B C D E | A, B, C, D, E!
```

- `@host symbol | word | pictures | speech | #colour`: the big symbol on the left (letter, number or a word; it shrinks to fit), an optional word under it, pictures on the board, then the spoken line. Colour is optional.
- Pictures: a name from `assets/img` (run `ls assets/img`), `name*7` for seven copies to count (up to 20), or `a,b` for two different ones. Leave empty for none.
- `@row host | X Y Z | speech | #c1 #c2 #c3`: a recap row of big symbols popping in one by one. The colours are optional; give them when the colour matters (a colours song must show "Red" in red).
- Always use `day` in songs: sunset and night tint the whole picture, which spoils colours and pictures.
- Use 3 to 6 scenes in different places, a different host per scene, 4 to 6 items per scene, a recap row after each group, and `& fx confetti` at the end. Songs run 2 to 4 minutes.
- New picture: download the Noto emoji SVG into `assets/img/<name>.svg` from `https://raw.githubusercontent.com/googlefonts/noto-emoji/main/2D/svg/emoji_u<codepoint>.svg` (free licence, see `assets/img/LICENSE.txt`). They also work in stories as `> x prop:img:<name> 900 2`. Big text in a story: `> t prop:text:Hello 960,500 2 #ff5a5f` (use `_` for spaces).
- Any action can be delayed without blocking: `&+0.8 noodle hop` runs 0.8 s later.

## Adding new things (only when a story really needs it)

- **Prop:** add a function to `PROP` in `engine/draw.js` (bottom-centre at 0,0, about 100 px tall, use the `ell`, `rr`, `poly`, `paint` helpers and a 5 px dark outline).
- **Place:** add an entry to `PLACE` in `engine/draw.js` (trees, flowers, pond, house, forest flags), or a new drawing function called from `buildLayers`.
- **Character:** add a rig function to `RIG` in `engine/draw.js` (feet at 0,0, facing right, use `eye()` and `mouth()`), its anchor numbers to `META` in `engine/util.js`, and an entry in `show.json` with a voice.
- **Tricks:** to make someone speak from off screen or from the dark, put them on stage with `at` and then `hide`; `show` reveals them. To swap one prop for another (egg to cracked egg), `hide` the first and add the second at the same spot.
- **Voice change:** `speed` is the voice engine's own rate and `tempo` is an extra speed-up applied afterwards (the narrator uses both). `node engine/build.js --voices` writes samples of all 8 voices at 3 pitches into `voices/`; set `voice`, `pitch`, `speed` per character in `show.json`.
- After any engine change, check one `--sheet` still before rendering.

Never run git commit or push here; the user does that.
