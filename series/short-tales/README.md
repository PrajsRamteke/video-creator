# Short Tales

Episode 001 follows a phone check from a bright studio through an illustrated explanation to a night-time repeat. The host, drawn facial animation and handset live in `engine/snake3d/human.js`. The studio, train and motion graphics backgrounds live in `engine/snake3d/talestudio.js`. The shot choreography lives in the episode’s `film.js`.

The supplied MP3 stays in the episode folder. The 30 fps carrier supplies the timeline and an AAC encoding of the same performance. To rebuild Episode 001 from the repository root, run the following commands.

```sh
R=series/short-tales/episodes/ep001
npm run snake3d -- "$R" --sheet
npm run snake3d -- "$R"
node series/short-tales/captions.cjs "$R"
ffmpeg -v error -y -ss 9.533 -i "$R/output/reel.mp4" -frames:v 1 "$R/output/cover.png"
```

The clean render is `output/reel.mp4`. The caption pass writes `output/short-tales-01.mp4` and `output/hinglish.srt`. The asterisks in `captions.json` mark the highlighted words. They are removed from the subtitle file.

## Episodes 02 onward

Each episode has an original narration, its own camera and acting cues, editable Hinglish captions and a clean render. The ready-to-share MP4s are in [exports](exports/). The character in `engine/snake3d/paper.js` has drawn hair, face and clothing, with posed limbs in the 3D scene. `tales.js` controls acting and camera framing. `taleprops.js` contains reusable scenery. The first episode retains its original human model.

Run the following commands from the Habuild root. For a new episode, pass the supplied MP3 path as a second argument to prepare.py, then add the film, caption cues, slug and cover time. To rebuild an existing episode, keep its saved recording.

```sh
N=2
D=series/short-tales
R=$(printf '%s/episodes/ep%03d' "$D" "$N")
.venv/bin/python "$D/prepare.py" "$R"
npm run snake3d -- "$R" --sheet
npm run snake3d -- "$R"
.venv/bin/python "$D/finish.py" "$N"
```

The final pass renders the subtitles and channel handle, checks the entire audio against the source, and saves the cover, subtitle file and branded MP4. The exported MP4 and episode copy share disk storage. Review `build/final.jpg` and `build/marks.jpg` to see the cuts and the watermark change.

## Staging stories in a location

Use [Episode 17](episodes/ep017/film.js) as the reference for a story where the room matters. Keep the characters mostly illustrated, with drawn faces and clothing, posed limbs and dimensional props. Establish the location and the central question in the opening shot. Show what changes there as the story unfolds. Return to a familiar camera position when a new detail changes the meaning of the scene.

Build the foreground, working area and distant wall in the same coordinate system. Use wider shots for movement and handoffs. Follow eye lines and pointing gestures to important details. Use `reach` to keep hands on moving props during a lean or a step. Check the start, middle and end of each move for contact and occlusion.

For meals, `platter`, `bowl` and `thali` use circular cross sections with raised rims. Show a full overhead view and a low three-quarter or side view. Leave room below the rim for captions. Check the overhead camera for ceilings, fans and edge-on character planes before rendering.
