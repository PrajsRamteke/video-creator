# Hipi and the Little Whys · Season 4

Use two digits for the episode number, from 01 to 10. Run from this folder. The voice model, voice bank and Python environment come from the local Season 3 installation. All dialogue is rendered offline. Hipi, Buddy, Kitty, Mimi and Rocky retain the Season 3 voice settings. Dad and Mum have their own blends.

Each script starts with a title and cast name. A line beginning with @ sets the location. The first letter of each dialogue line names its speaker. Camera, action and sound cues are paired by scene and line number, both counting from zero. Update those in film.cjs and cues.json when changing the order of lines. Episode 1 retains its original cues in mix.py.

## Rebuild one episode

```sh
../season3/work/env/bin/python voices.py 02
../season3/work/env/bin/python mix.py 02
node film.cjs 02 sheet
node film.cjs 02 strip
node film.cjs 02
python3 verify.py 02
```

Use `node film.cjs 02 still 1.4` to check an individual frame in `work/02/still.jpg`. Optional offline transcription uses `../season3/work/env/bin/python listen.py 02` with the cached Whisper model and Metal access.

The video, English captions and frame-based poster go in ../../output/season-4/ep02. Thumbnails are separate model-generated illustrations using the matching poster as character reference. Keep the original PNG and 1280 × 720 JPEG in the episode directory. Rendering a video does not change its thumbnail.

Run `node collection.cjs` after all ten episodes and their artwork are present to rebuild the galleries, playlist and index. Run `python3 audit.py` to check the scripts, timings and soundtrack silence.

Use `node film.cjs 08 poster` for a poster-only pass with wider actor positions. The adjusted poster framing was used for episodes 02, 05, 08, 09 and 10. Run `python3 artwork.py` after rebuilding the galleries to package the images under numbered episode titles.
