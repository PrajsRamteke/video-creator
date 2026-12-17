---
name: what-if-reel
description: Create or revise one original 15–20 second vertical “what if” science cartoon in the habuild project, with English narration, timed animated captions, a visual explanation and a human-world punchline. Use for this reel series and requests for the next reel.
---

# What if reels

Run from the project root containing `reels/build.sh`. The working example is `reels/001-giant-ants/`. Preserve previous reels. For a new one, choose the next unused three-digit number and a short topic slug. Keep the story, art and sound cues specific to the requested premise. If asked to choose, pick one surprising change with an everyday consequence and a single demonstrable principle.

## Story and timing

Plan a 40–48 word conversation with the viewer. Open on the impossible event in frame one. Around 3 seconds give it a familiar target. Around 5 seconds overturn the viewer’s guess. At 8–10 seconds show why, using a diagram that moves in time with the key words. Resolve the original question by 15 seconds, then use the same prop for a short visual joke. Adjust the cuts to the recorded performance.

Verify the central claim with an authoritative reference. Describe model assumptions in the reel's `readmi.md`, and signal uncertainty in the script where appropriate. Include the timed story, exact spoken copy, source links, file locations, build commands and actual review results there.

## Local production

Use original code artwork and synthesized audio. The shared renderer uses Node with @napi-rs/canvas and FFmpeg. The local Kokoro Python environment, timed model and voices are in `series/hipi-and-the-little-whys/season/season3/work/`.

1. Create `reels/NNN-slug/story.json` with title, voice, lines, tail and cover. Start with `["af_heart","af_bella",0.28]` for the conversational US English AI voice. Each line is `[spoken text, speed multiplier, preceding pause in seconds]`. Spell out numbers for the voice. Try 0.86–0.96 speed and give the punchline room. Cover is a time in seconds with the complete hook visible. If the user supplies a human recording, align that track to the same cue schema and skip synthetic narration.
2. From the reel directory run `../../series/hipi-and-the-little-whys/season/season3/work/env/bin/python ../voice.py`. Listen to `build/voice.wav` and check `build/cues.json`. Adjust copy and gaps until the cut fits. If token counts disagree, rewrite ambiguous punctuation or abbreviations. The cue file contains duration and lines, each with text, absolute word start times and end time in seconds.
3. Write `film.js` exporting `draw(kit,t)`, `caption(kit,t)` and `review` (array of sample times). See `reels/render.js` for helpers. Use `kit.at(line,word)` with zero-based indices to drive action, not estimated reading times. Draw the whole portrait frame at every time, with no state carried from earlier frames. Keep the bold outlined Lilita captions high, away from social controls. Reveal one phrase per stress. Use a clear silhouette, anticipation, reaction and follow-through. Show what the explanation changes for a person.
4. Adapt the example `score.py` for the new duration and cues. Replace all story-specific events and indices. Retain its seeded synthesis or create a new original score. Keep music and effects below speech. It writes `build/score.wav` for `reels/mix.sh`.
5. From project root run `sh reels/build.sh NNN-slug preview` for AI narration, mix, SRT and sheet. For aligned recorded narration, use the reel directory to run the local Python on `score.py`, then `sh ../mix.sh` and `node ../render.js sheet`. Inspect `build/review.jpg`, listen to `build/mix.wav` and check hard cuts with `node ../render.js sheet 2.8,3,3.2,3.4` inside the reel folder. Correct any collisions, unclear facts or missed cues.
6. Run `sh reels/build.sh NNN-slug final` from the project root using the reviewed audio. This generates the cover, MP4 and captions and checks the decoded media. Inspect `build/encoded.jpg` and listen to the final MP4. Confirm 1080×1920, 30 fps, 15–20 seconds, equal track lengths within one frame, audible narration and an unobscured ending. Link the MP4, cover, English.srt and readmi.md. Identify AI narration when used.
