# Hipi and the Little Whys · Season 5

## What the review found

| Area | Seasons 1 to 4 | Season 5 |
|---|---|---|
| Engine | A one-file renderer per season (`season4/film.cjs`), cues matched by line number | The Miso & Fizz stage engine (`engine/toon`), so acting, camera and sound share one timeline |
| Heads | Side-on snout, both eyes on one side, round cheek patch | Front and three-quarter heads, see below |
| Voices | Kokoro at one steady mood | Chatterbox takes directed line by line. Season 4 measured at adult pitch, so `references.py` builds new, higher synthetic references (no real person's voice) |
| Lips | Six shapes from Kokoro timings | Jaw, width, rounding, teeth and tongue from aligned phonemes |
| Sound | Voice, score and effects mixed at fixed levels | Separate stems, music ducked by the actual voice, two-pass loudness |
| Staging | Two characters either side of a prop | Shot list with a purpose for every cut |

## 1. Character redesign

- **Hipi**: periwinkle hippo. Wide, soft, front-facing muzzle in pale lilac, nostrils on top of it, two tiny peg teeth, small ears set wide. Explorer goggles on a coral band, mustard dungarees, striped teal top. Freckles, never a round cheek patch.
- **Buddy**: caramel puppy. Short centred muzzle, one floppy ear and one that pops up when he is excited, cream blaze, chunky green woolly jumper.
- **Mimi**: apricot dormouse. Leaf-shaped ears, round glasses, a big brush tail, plum raincoat.
- **All**: two symmetrical eyes with coloured irises, independent lids and brows. Hands are pale mitts with a thumb and fingers, lighter than every costume.
- Test for each design: it must be recognisable as a black silhouette, and no head may be a side profile with both eyes on one side.

## 2. Animation and staging

- Every scene needs a wide, a close-up, an insert and one unusual angle (over the shoulder, overhead, low, through an object).
- No more than two consecutive dialogue lines from the same camera position.
- Something physical happens at least every eight seconds. Listeners react while others talk.
- Characters get a rim light and a soft dark edge. Backgrounds are paler, softer and carry less outline than the cast.
- Caption-safe area: the bottom 150 px of the frame stays clear of faces and hands during speech. `build.js --check` measures it.

## 3. Voice, lips and sound

1. `voices.py` records each line with its own emotion settings, makes several takes, transcribes them offline and keeps the clearest one.
2. The same line is spoken by Kokoro, which reports phoneme times. Dynamic time warping maps those times onto the chosen take. That drives the mouth.
3. `build.js` renders voice, music and effects as separate stems. The voice pulls the music down, effects less so.
4. Final loudness is -16 LUFS with peaks under -1.5 dBTP, measured on the finished file.

## 4. Changes to finishing

Season 4 has no check that blocks music (that one belongs to Short Tales, in `finish.py`). Season 5 replaces "the audio must equal the narration" with checks that still work once music and effects are mixed in: every line is found at its cue in the final mix, words are recognisable, loudness and peak are in range, and picture and sound lengths agree.

## 5. Story rules

- Someone wants something by a deadline. The "why" gets in the way, then becomes the way to win.
- One quiet, honest moment per episode before the discovery.
- The audience sees the answer before anyone explains it. No explanation longer than two lines.
- The last joke pays off something from the first minute.

## Season outline

| Ep | Title | Why | Heart |
|---|---|---|---|
| 1 | The Sock That Wouldn't Let Go | Static electricity | Buddy thinks he is a mess |
| 2 | The Spoon With Two Hipis | Curved reflections | Being silly on purpose |
| 3 | The Ice Cube Rescue | Insulation | Letting go of a keepsake |
| 4 | The Bridge Made of Paper | Folds are strong | Mimi is small, not weak |
| 5 | Who Moved the Morning? | The Earth turns | Missing someone far away |
| 6 | The Whispering String | Sound travels in solids | Saying sorry |
| 7 | The Leaf That Changed Its Mind | Autumn colour | Change is allowed |
| 8 | Buddy Versus the Hill | Ramps and pulleys | Asking for help |
| 9 | The Rainbow in the Hosepipe | Splitting light | Sharing the good spot |
| 10 | The Longest Question | Not knowing yet | The three friends' first big why |

## Make an episode

The full guide, with every helper and known trap, is `SERIES.md`. Run from this folder (`season5`).

1. Write `episodes/epNNN/script.txt` (lines and direction), then turn it into `script.json` with `script.js`.
2. Write `episodes/epNNN/episode.js` (choreography), built from the `beat(...)` helpers in `director.js`.
3. Look at stills before recording. Unrecorded lines use estimated lengths; real voices come out about 7 to 12% shorter.
4. Record and render. The two scripts can run side by side, and both can be stopped and started again.

```sh
node sheets.js 7 out.jpg 6 0:320:9 330     # contact sheet: episode, file, columns, from:to:step, width
node audit.js 7                            # overlaps, static shots, wordless gaps, missing voices
sh record_all.sh 7 8 9                     # voices, one episode after another
sh queue.sh 7 8 9                          # waits for each voice set, then checks, renders and verifies it
```

One at a time, or after a change:

```sh
node build.js 7 --check                    # framing and caption-safe area
sh finish.sh 7                             # render, verify, audit, youtube.md, thumbnail, word check
node build.js 7 --remix                    # sound changes only: new mix on the rendered picture
python3 words.py 7                         # which words are hard to make out in the final mix?
```

- A line that is clear on its own but lost in the mix: add it to `E.louder` in `episode.js` (1.2 to 1.45), then `--remix`.
- `WORKERS=3` limits how many cores a render uses. Rendering and recording together is fine on 16 GB with other heavy apps closed.
- The Mac must stay awake: `caffeinate -i sh queue.sh 7 8 9`.

Files: `cast.js` (characters and light), `world.js` and `world2.js` (places, pictures and props), `score.js` (music), `series.js` (speech, lip-sync, framing, title and end cards), `director.js` (shots and beats), `voices.py`, `build.js`, `thumb.js` and `output.js` (thumbnail and YouTube text).
