# Runaway Snowman! • Hipi and the Little Whys

Season 6, episode 1 · Tiny Wiggle TV · Ages 3–7 · Six minutes · English

![Runaway Snowman cover](output/thumbnail.jpg)

Three chances to get four friends into one picture. When Buttons slides out of the first photo, Buddy holds the sled for the second. All the camera gets of Buddy is his tail. A lens cap and a doormat might save the last shot.

## Finished episode

[Watch the six-minute film](output/ep001-runaway-snowman.mp4) · [Chase clip](output/chase-proof.mp4) · [Quiet scene](output/quiet-proof.mp4) · [English captions](output/captions.en.srt)

See [BUILD.md](BUILD.md) for the actual local render commands and [the export checks](output/qa.md) for results. The editable source is under `src/`. The original production brief below remains useful for future versions. The earlier planning archive contains only the brief and its references.

## Give the next AI this folder

Use a coding agent that can read local images, edit files, run Node and FFmpeg and inspect rendered frames. Open the repository for access to existing tools. If working elsewhere, unpack the ZIP first and keep its relative paths intact. Keep the synthetic voice samples local. The full brief includes every spoken line.

**Copy this instruction for the lowest-cost first session.**

> Read README.md, PLAN.md and task.md in this episode folder. Inspect both visual references at full size. Implement only the reusable original 3D cast, set and tools needed for the two six-second proof shots specified in task.md. Render the chase and the quiet two-shot with their actual dialogue and sound at 1920×1080, 30 fps. Use the local M1 Pro, existing tools and no paid services. Save editable source, the two moving clips, matching frame comparisons, measured render times, disk use and an honest list of remaining visual gaps. Run budget.mjs with the measured time. End this session after the proof and its corrections.

**Use this to complete the episode after the proof looks right.**

> Continue from the verified rigs and shots. Follow task.md and PLAN.md through the remaining stages. Preserve the look across every shot, including the background and quiet moments. Build the whole film, inspect it with sound, repair weak ranges and deliver the checked master, captions, mix, source and quality report. Reuse accepted shots and stay local.

## Files

| Open | Purpose |
|---|---|
| [task.md](task.md) | Full production prompt with both visual targets, embedded screenplay, sound cues, technical direction and delivery checks |
| [PLAN.md](PLAN.md) | Mac setup, production sequence, cost model and troubleshooting |
| [script.md](script.md) | Reading copy of the screenplay with action, acting notes and dialogue |
| [timeline.json](timeline.json) | Machine-readable time blocks and 105 unique line cues for the animation and speech tools |
| [budget.mjs](budget.mjs) | Offline timing validator and optional cost calculator. Requires Node only |
| [Cover PNG](output/thumbnail.png) · [1280×720 JPEG](output/thumbnail.jpg) | Original generated master and lightweight publication copy |
| [Quiet moment](references/quiet-moment.png) · [Season 5 finale](references/season5-finale.png) | Expression and continuity references |
| [Generation prompts](references/image-prompts.txt) | Exact image prompts and the source used for each |
| [Hipi](references/voices/hipi.wav) · [Buddy](references/voices/buddy.wav) · [Mimi](references/voices/mimi.wav) | Existing original Season 5 synthetic voice examples, one per speaking character |

## Check the package locally

In Terminal, from the repository root, run

```sh
cd series/hipi-and-the-little-whys/season/season6/episodes/ep001
node budget.mjs
```

If using the extracted folder, run just the second command there. Expect 61 blocks, 105 lines, 10,800 frames and 360 seconds. This verifies the schedule and checks free disk space. See [the cost example](PLAN.md#calculate-the-cost) for the optional arguments.

If dialogue changes during production, update the matching cue in `timeline.json`, `script.md` and the screenplay in `task.md` together. Keep line IDs stable for cached voice takes.
