# What if ants were taller than you?

[Watch the reel](output/reel.mp4) · [Cover image](output/cover.png) · [English subtitles](output/English.srt)

**Reel 001** runs 18.7 seconds. An enormous ant eyes a yellow car, wobbles under its own weight and takes a nap in the parking space. The joke gives viewers a reason to remember the science. Under uniform scaling, weight grows faster than muscle force.

## Timed plan and narration

The camera starts close to the ant and pulls back to reveal a pedestrian. The first three questions are visual as well as spoken. How big is it? Can it carry a car? Can it even stand? The diagram answers the last question before we return to the original street.

| Time (s) | English voiceover | Picture and sound |
|---|---|---|
| 0–2.3 | What if ants were taller than you? | Open on the red ant. Three footsteps accompany the reveal. The pedestrian throws up his hands. |
| 2.3–4.4 | Could one carry off your car? | A yellow car rolls in. The ant leans closer. A question mark pops up and the horn toots twice. |
| 4.4–5.5 | Forget the car. | The car backs out. The ant grits its teeth as the music breaks. |
| 5.5–7.8 | It might struggle just to stand. | Its knees shake, its body sinks and it strains to rise. |
| 7.8–9.6 | Double every dimension. | A yellow wipe opens a blue grid. Three arrows show the change in length, width and height. |
| 9.6–11.9 | Its muscles pull four times as hard, | A square grows into four mint tiles. Four plucked notes lead into the force comparison. |
| 11.9–14.3 | but it weighs eight times as much. | The diagram turns into two layers of four gold cubes. Eight quick notes mark the change in volume. |
| 14.3–15.8 | Your car’s safe. | Back on the street, the car sparkles on a rising chime. |
| 15.8–17.6 | Your parking spot? | The car rolls away. A shadow expands over the empty bay during the pause. |
| 17.6–18.7 | Gone! | The ant lands with a thump and falls asleep. Hold the gag through the final chord. |

## Why the numbers work

Imagine a scale model with unchanged proportions, density, gravity and muscle quality. Doubling every length multiplies muscle cross-sectional area by 2 × 2 = 4. Maximum muscle force therefore increases about fourfold. Volume and weight increase by 2 × 2 × 2 = 8. The ant now has **half as much muscle force per unit of body weight**. The [University of Wisconsin–Madison scaling notes](https://lakeslab.ep.wisc.edu/BME315ScalingStrength.html) explain the fixed-shape assumption. The [University of Virginia chapter on allometric scaling](https://galileo.phys.virginia.edu/classes/304/scaling.pdf#page=6) derives the area and volume relationships.

Doubling illustrates one step toward giant size. A human-sized ant would require many more changes. The line about struggling to stand is a prediction under the simplified model. The parking-space ending is fictional.

## Production and review

The artwork is drawn in code. Gold highlights the question and weight, mint highlights muscle force. The US English narrator is synthesized locally with Kokoro using 72% af_heart and 28% af_bella. Speech timings drive the animated captions and sound cues. All music and effects are synthesized for the reel. The separate SRT repeats the spoken lines for accessibility. The MP4 already has visible captions.

- Reviewed the [rendered frames](build/encoded.jpg), transition samples and the complete English soundtrack. Fixed missing colors and separated the cube layers so viewers can count them.
- The final MP4 decoded successfully with 561 frames at 30 fps, 1080 × 1920 portrait H.264, and stereo AAC at 48 kHz. Both streams last 18.700 seconds.
- Measured integrated loudness of −15.35 LUFS and true peak of −1.80 dBTP. The cover uses the frame at 1.75 seconds.

## Rebuild from the project root

The local setup uses Node, @napi-rs/canvas, FFmpeg, ffprobe, the bundled Lilita One font and the Python environment, timed.onnx and cast.bin under `series/hipi-and-the-little-whys/season/season3/work/`. Keep those local model files available. No paid service is used.

```sh
sh reels/build.sh 001-giant-ants preview
sh reels/build.sh 001-giant-ants final
```

Preview regenerates speech, word timings, music, the mix, subtitles and [review sheet](build/review.jpg). Final uses the reviewed mix and timings, renders the video and cover, then runs the media checks. To rebuild everything in one pass, run `sh reels/build.sh 001-giant-ants all`. These commands replace generated files for this reel.

Edit [story.json](story.json) for narration, speed and pauses, [film.js](film.js) for drawing and captions, and [score.py](score.py) for the music and effects. When changing the text, update the caption phrases and word indices in both animation and sound cues. Rebuild the preview before the final render.

For a new story, use the [what-if-reel skill](../../.agents/skills/what-if-reel/SKILL.md) with a prompt such as “Use $what-if-reel to make the next reel about what would happen if Earth had two moons.”
