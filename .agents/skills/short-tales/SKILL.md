---
name: short-tales
description: Animate supplied Hindi or Hinglish voiceovers as TinyWiggleTV Short Tales reels in Habuild. Use for new or revised human-presenter shorts with illustrated characters, 3D sets, lip-sync, captions and a moving channel watermark.
---
# Short Tales

Work from the Habuild repository root. Read `series/short-tales/README.md` for commands. Keep the original narration intact. For batches, map files in the user's attachment order to separate fresh episode folders. For revisions, use the requested existing episode. Retain Episode 01's original look on its own timeline.

## Direct the performance

Use the flat, illustrated human from `engine/snake3d/paper.js` with the dark quiff, teal lightning hoodie, black stick limbs and red shoes. The face, head and body should read about 80 percent 2D. Maintain dimensional props, hand contacts, camera parallax and lighting in the 3D environment. Use the supplied MP3 directly to drive lip-sync. Keep natural gaps and original speed. The series has no automatic comedy reaction.

Listen all the way through. Map phrases, emphasis and pauses before writing the caption cues. From the repo root, use `.venv/bin/python series/short-tales/prepare.py "$R" "$MP3"` to prepare a fresh episode directory R. Use one number for one performance. Give reel.json a distinct lowercase slug, a cover timestamp in seconds and review times that include cuts, moving hands, and the payoff.

Use ep002 for reflection and camera staging, ep004 for mechanical props, ep005 for emotional continuity, or ep007 for a scene with multiple people. In film.js export an empty cast and the home and direct functions returned by episode(shots, setup, act) from ./tales.js. Shot rows have [startSeconds, set, framing, gesture, mood, optionalPropGroup]. Use the existing named environments or numeric graphic sets. In setup, build original geometry and return the time-dependent update. In act, adjust the host pose and lens for each shot. Keep poses deterministic when scrubbing. Frame new ideas every two to three seconds. Use a reaction, an insert, a change in angle or a specific action timed to the words. Keep gestures clear of the eyes and captions.

## Verify and deliver

Write captions.json as [startSeconds, endSeconds, "one short *emphasis* phrase"] rows. Preserve the actual words in readable Romanized Hinglish. Preview the sheet before full rendering. Inspect extra frames around interactions. Use finish.py after rendering to create the ready-to-share export, clean cover, SRT and QA sheets. Check 1080 × 1920 at 30 fps, the full narration, and the branded output itself. Review the first, last and two midpoint frames in build/marks.jpg. Use the small @TinyWiggleTV handle at bottom left for the first half and top left for the second half unless the user changes it. Deliver the branded MP4 from exports, keeping clean files available in each episode folder. Do not publish automatically.
